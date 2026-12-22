// The town from OpenStreetMap building outlines (© OpenStreetMap contributors) with their
// height or number of storeys where mapped (Ochanomizu, Awajicho, Akihabara towers), a
// guess from the footprint otherwise. Facades by kind: glass curtain walls on the towers,
// punched windows on offices, balconies on flats, old tiled mixed-use buildings; all aged.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Ground } from './ground'
import type { OsmBuilding } from './osm'
import { paintPatina, random } from '../scene/kit'

function ringArea(r:[number,number][]){let s=0;for(let i=0;i<r.length-1;i++)s+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return s/2}
const hash=(x:number,z:number,k=0)=>Math.abs(Math.sin(x*12.9898+z*78.233+k*37.719)*43758.5453)%1

// Facade textures: one tile = 4 bays x 4 storeys (u: 4 bays, v: 4 storeys).
type Kind='glass'|'office'|'flats'|'old'|'tile'
// Vertical sign boards: eight in a strip, coloured boards with abstract white marks (like
// lettering seen from afar, never real names).
function signMaterial(){
  const c=document.createElement('canvas');c.width=512;c.height=256
  const g=c.getContext('2d')!,r=random(77)
  const cols=['#f2f0ea','#b8312a','#1f4f8a','#e8c330','#2f6a3c','#eeeeee','#d8641f','#3a3a3a']
  for(let i=0;i<8;i++){
    const x=i*64
    g.fillStyle=cols[i];g.fillRect(x+3,2,58,252)
    g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=3;g.strokeRect(x+4,3,56,250)
    const ink=i===0||i===5||i===3?'#2a2a2a':'#f4f2ea'
    g.fillStyle=ink
    for(let y=18;y<236;y+=30){   // a 'character' per cell: a few strokes
      const n=3+Math.floor(r()*4)
      for(let k=0;k<n;k++){if(r()<.5)g.fillRect(x+14+r()*24,y+r()*18,14+r()*14,3);else g.fillRect(x+16+r()*28,y+r()*6,3,10+r()*14)}
    }
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
  const m=new T.MeshStandardMaterial({map:t,roughness:.6,side:T.DoubleSide});m.userData.weather=.6
  return m
}

function facade(kind:Kind,seed:number){
  const S=512
  const c=document.createElement('canvas');c.width=S;c.height=S
  const g=c.getContext('2d')!
  const r=random(seed)
  const W=S,H=S,sh=H/4          // 4 storeys a tile
  // window glass: the overcast sky and the room behind, mid grey-blue (never black)
  const glass=()=>{const v=r();return v<.15?`rgb(${150+r()*30|0},${158+r()*30|0},${168+r()*30|0})`:`rgb(${62+v*40|0},${72+v*40|0},${84+v*42|0})`}
  if(kind==='glass'){
    // curtain wall: near-uniform tinted glass (the reflections do the work), thin mullions,
    // a faint spandrel line per floor, an odd pane with blinds
    g.fillStyle='#38434b';g.fillRect(0,0,W,H)
    for(let f=0;f<4;f++)for(let b=0;b<8;b++){
      const x=b*W/8,y=f*sh,v=r()
      g.fillStyle=`rgb(${52+v*8|0},${63+v*8|0},${72+v*9|0})`
      g.fillRect(x+2,y+3,W/8-4,sh-6)
      if(r()<.06){g.fillStyle='rgba(190,188,178,.35)';g.fillRect(x+2,y+3,W/8-4,(sh-6)*(.3+r()*.5))}
    }
    // the floor bands: opaque spandrel panels, matt and lighter than the glass
    for(let f=0;f<4;f++){g.fillStyle='rgb(96,106,112)';g.fillRect(0,f*sh+sh-14,W,12)}
    for(let b=0;b<=8;b++){g.fillStyle='rgba(120,128,134,.55)';g.fillRect(b*W/8-1.5,0,3,H)}
  }else{
    const base=kind==='tile'?'#d8cfbe':kind==='old'?'#d2ccbf':kind==='flats'?'#e6e3dc':'#dcd9d2'
    g.fillStyle=base;g.fillRect(0,0,W,H)
    if(kind==='tile'||kind==='old')for(let y=0;y<H;y+=6){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,y,W,1)}
    for(let i=0;i<4000;i++){g.fillStyle=`rgba(${r()<.5?'0,0,0':'255,255,255'},${r()*.05})`;g.fillRect(r()*W,r()*H,2,2)}
    for(let f=0;f<4;f++){
      const y=f*sh
      if(kind==='flats'){
        // balconies: the slab edge and a solid parapet (white), the dark recess behind with
        // sliding windows, partition panels, AC units on the floor
        g.fillStyle='#5c6268';g.fillRect(0,y+6,W,sh-40)
        for(let b=0;b<4;b++){const x=b*W/4;g.fillStyle=glass();g.fillRect(x+14,y+12,W/4-28,sh-56)
          g.fillStyle='rgba(230,230,225,.8)';g.fillRect(x+W/8-2,y+12,4,sh-56)
          if(r()<.35){g.fillStyle='rgba(235,230,215,.85)';g.fillRect(x+14,y+12,(W/4-28)*.5,sh-56)}
          g.fillStyle='#d9d6ce';g.fillRect(x,y+6,6,sh-40)}
        g.fillStyle='#f0eee8';g.fillRect(0,y+sh-36,W,32)
        g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,y+sh-36,W,3);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y+sh-4,W,4)
        for(let b=0;b<4;b++)if(r()<.5){g.fillStyle='#cfcdc6';g.fillRect(b*W/4+W/4-46,y+sh-58,34,22)}
      }else if(kind==='office'){
        // ribbon windows with mullions every 1.6 m, a spandrel band
        const wy=y+sh*.28,wh=sh*.5
        g.fillStyle='#8c9196';g.fillRect(0,wy-3,W,wh+6)
        g.fillStyle='rgba(20,22,24,.4)';g.fillRect(0,wy-3,W,8)
        for(let b=0;b<8;b++){g.fillStyle=glass();g.fillRect(b*W/8+3,wy+5,W/8-6,wh-5)
          if(r()<.3){g.fillStyle='rgba(235,232,222,.75)';g.fillRect(b*W/8+3,wy,W/8-6,wh*(.15+r()*.5))}}
        g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,wy,W,4)
        g.fillStyle='rgba(60,55,50,.15)';g.fillRect(0,y+sh-5,W,5)
      }else{
        // punched windows with aluminium frames, AC units, a few vents
        for(let b=0;b<4;b++){
          if(kind==='old'&&r()<.1)continue
          const ww=W/4*.58,x=b*W/4+(W/4-ww)/2,wy=y+sh*.24,wh=sh*.48
          g.fillStyle='#a9aca9';g.fillRect(x-4,wy-4,ww+8,wh+8)
          g.fillStyle=glass();g.fillRect(x,wy,ww,wh)
          g.fillStyle='#b9bcba';g.fillRect(x+ww/2-2,wy,4,wh)
          // the reveal: the window sits back in the wall (shadow under the head and one jamb), a lit sill
          g.fillStyle='rgba(20,22,24,.45)';g.fillRect(x,wy,ww,wh*.16);g.fillRect(x,wy,ww*.06,wh)
          g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-5,wy+wh+4,ww+10,4)
          if(r()<.3){g.fillStyle='rgba(235,230,215,.8)';g.fillRect(x,wy,ww,wh*(.2+r()*.5))}
          if(r()<.35){g.fillStyle='#c4c3bd';g.fillRect(x+ww+8,wy+wh*.55,30,20);g.fillStyle='#8a8985';g.fillRect(x+ww+10,wy+wh*.55+4,12,12)}
          // rust run from the AC/railing
          if(r()<.25){const gr=g.createLinearGradient(0,wy+wh,0,wy+wh+60);gr.addColorStop(0,'rgba(90,70,50,.25)');gr.addColorStop(1,'rgba(90,70,50,0)');g.fillStyle=gr;g.fillRect(x+r()*ww,wy+wh,3,60)}
        }
        g.fillStyle='rgba(60,55,50,.12)';g.fillRect(0,y+sh-5,W,5)
      }
    }
    paintPatina(g,W,H,{streaks:kind==='old'?1.2:.6,stains:kind==='old'?.9:.4,cracks:.2,seed:seed+3})
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
  return t
}

const TONES:Record<Kind,number[]>={
  glass:[0xa8bcbc,0x8fb0b0,0xb0b6b8,0x98a8b8,0x8da0b8,0xa0b4b0],
  office:[0xd2cfc6,0xb9b6ae,0xa9a59b,0xc8c0b0,0x9c9a95,0xdad6cc,0xa8b0b8,0xbfc6c8],
  flats:[0xe0dcd2,0xcfc9bc,0xbdb8ad,0xd8cfbf,0xa4b0c0,0xc8b8a8,0xb8c4cc,0xe0d0c0],
  old:[0xc4bba8,0xb0a896,0x9f9a8e,0xc9c2b2,0x8f8a80,0xb9ad98,0xa8b4bc,0xc0a890,0x9aa4a8],
  tile:[0xc9bda8,0xb7a58a,0xa8a092,0xd6cdbd,0x8e877b,0xa88c78,0x9c7a64,0xc8b4a0],
}

export function buildTown(list:OsmBuilding[],ground:Ground,skip:(x:number,z:number)=>boolean,o:{radius:number,keep:(x:number,z:number)=>boolean}){
  const geos:Record<string,T.BufferGeometry[]>={}
  for(const k of ['glass','office','flats','old','tile'])for(let v=0;v<3;v++)geos[k+v]=[]
  const signs:T.BufferGeometry[]=[]
  const roofs:T.BufferGeometry[]=[],clutter:T.BufferGeometry[]=[]
  // parts replace their outline
  const parts=list.filter(b=>b.part)
  const outlineHasParts=new Set<number>()
  const inside=(p:[number,number],ring:[number,number][])=>{let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
  for(const p of parts){
    let cx=0,cz=0;for(const q of p.g){cx+=q[0];cz+=q[1]}cx/=p.g.length;cz/=p.g.length
    for(const b of list)if(!b.part&&Math.abs(b.g[0][0]-cx)<300&&Math.abs(b.g[0][1]-cz)<300&&inside([cx,cz],b.g as [number,number][]))outlineHasParts.add(b.id)
  }
  const col=new T.Color()
  let count=0
  for(const b of list){
    if(!b.part&&outlineHasParts.has(b.id))continue
    const ring=b.g as [number,number][]
    if(ring.length<4)continue
    let cx=0,cz=0;for(const p of ring){cx+=p[0];cz+=p[1]};cx/=ring.length;cz/=ring.length
    const d=Math.hypot(cx,cz)
    if(d>o.radius||!o.keep(cx,cz)||skip(cx,cz))continue
    const area=Math.abs(ringArea(ring))
    if(area<8)continue
    // the ground under it: a low corner, but not one that falls into the gorge or a cutting
    const hs=ring.map(p=>ground.height(p[0],p[1])).sort((a,b)=>a-b);let y0=hs[Math.floor(hs.length/4)]
    // one building cut by the tiles keeps one look: hash its id
    const hk=b.key?((()=>{let h=7;for(let i=0;i<b.key.length;i++)h=(h*31+b.key.charCodeAt(i))|0;return h})()):0
    const hx=b.key?hk*.0137:cx,hz=b.key?hk*.0071:cz
    const hr=hash(hx,hz)
    let h=b.h??(b.lv?b.lv*3.35+1.2:0)
    if(!h){
      // unmapped: small lots 2-4 storeys, mid 4-8, large 6-12 (central Tokyo)
      const st=area<60?2+Math.floor(hr*3):area<250?3+Math.floor(hr*5):area<900?5+Math.floor(hr*6):6+Math.floor(hr*7)
      h=st*3.3+1
    }
    const minH=b.mh??(b.ml?b.ml*3.35:0)
    if(h-minH<1)continue
    // curtain walls are the towers; the mid-rises are tiled, painted or panelled with windows and balconies
    const kind:Kind=h>85?'glass':h>55?(hr<.6?'glass':'office'):h>24?(hr<.4?'office':hr<.75?'flats':'tile'):area<200?(hr<.5?'old':hr<.75?'tile':'flats'):(hr<.35?'office':hr<.65?'tile':hr<.85?'flats':'old')
    let pts=ring.slice(0,-1)
    if(ringArea(ring)<0)pts=[...pts].reverse()
    const variant=Math.floor(hash(hx,hz,8)*3)
    const storey=(kind==='glass'?3.9:kind==='office'?3.8:3.1)*(kind==='glass'?1:.95+.12*hash(hx,hz,6))
    const bay=(kind==='glass'?1.6:kind==='office'?3.2:kind==='flats'?3.4:2.6)*(kind==='glass'?1:.85+.35*hash(hx,hz,5))
    const tones=TONES[kind],tone=tones[Math.floor(hash(hx,hz,2)*tones.length)]
    // age: most buildings decades old
    col.setHex(tone).lerp(new T.Color(0x8a857b),.1+.35*hash(hx,hz,3))
    const rc=new T.Color(kind==='glass'?0x55585a:0x77736c).multiplyScalar(.8+.3*hash(cx,cz,4))
    const top=y0+h,base=y0+minH-(minH>0?0:.5)
    // walls from base to top on the footprint pts (x,z), and the roof cap
    const extrude=(pp:[number,number][],b0:number,b1:number)=>{
      const shape=new T.Shape()
      shape.moveTo(pp[0][0],-pp[0][1]);for(const p of pp.slice(1))shape.lineTo(p[0],-p[1])
      const wg=new T.ExtrudeGeometry(shape,{depth:b1-b0,bevelEnabled:false})
      wg.rotateX(-Math.PI/2);wg.translate(0,b0,0)
      const p=wg.attributes.position,n=wg.attributes.normal,uv=wg.attributes.uv
      for(let i=0;i<p.count;i++){
        const nx=n.getX(i),nz=n.getZ(i)
        if(Math.abs(n.getY(i))>.5){uv.setXY(i,0,0);continue}
        const along=Math.abs(nx)>Math.abs(nz)?p.getZ(i)*Math.sign(nx):-p.getX(i)*Math.sign(nz)
        uv.setXY(i,along/(bay*4),(p.getY(i)-y0-.8)/(storey*4))
      }
      const ng=wg.toNonIndexed(),P=ng.attributes.position,N=ng.attributes.normal,U=ng.attributes.uv
      const wp:number[]=[],wn:number[]=[],wu:number[]=[],rp:number[]=[]
      for(let t=0;t<P.count;t+=3){
        const up=N.getY(t)
        if(Math.abs(up)>.5){if(up>0)for(let k=0;k<3;k++)rp.push(P.getX(t+k),P.getY(t+k),P.getZ(t+k));continue}
        for(let k=0;k<3;k++){wp.push(P.getX(t+k),P.getY(t+k),P.getZ(t+k));wn.push(N.getX(t+k),N.getY(t+k),N.getZ(t+k));wu.push(U.getX(t+k),U.getY(t+k))}
      }
      const W=new T.BufferGeometry()
      W.setAttribute('position',new T.Float32BufferAttribute(wp,3));W.setAttribute('normal',new T.Float32BufferAttribute(wn,3));W.setAttribute('uv',new T.Float32BufferAttribute(wu,2))
      W.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(wp.length).map((_,i)=>[col.r,col.g,col.b][i%3]),3))
      geos[kind+variant].push(W)
      const R=new T.BufferGeometry();R.setAttribute('position',new T.Float32BufferAttribute(rp,3));R.computeVertexNormals()
      R.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(rp.length).map((_,i)=>[rc.r,rc.g,rc.b][i%3]),3))
      R.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(rp.length/3*2),2))
      roofs.push(R)
    }
    // a setback: the top floors stepped in (many mid-rises keep the slant-line limit this way)
    const setback=kind!=='glass'&&h>17&&area>150&&!b.part&&hash(hx,hz,7)<.45
    if(setback){
      const sb=storey*(1+Math.floor(hash(hx,hz,9)*2)),rad=Math.sqrt(area/Math.PI),k=Math.max(.55,1-1.8/rad)
      extrude(pts,base,top-sb)
      extrude(pts.map(p=>[cx+(p[0]-cx)*k,cz+(p[1]-cz)*k] as [number,number]),top-sb,top)
    }else extrude(pts,base,top)
    // pipes down the face toward the gorge and, on some, an external steel stair
    if(d<380&&kind!=='glass'&&!b.part&&h<40&&area>40){
      let best=-1,bi=0
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],ex=c2[0]-a[0],ez=c2[1]-a[1],l=Math.hypot(ex,ez);if(l<5)continue
        const nx=ez/l,nz=-ex/l,vx=10-a[0],vz=-8-a[1],dt=(nx*vx+nz*vz)/Math.hypot(vx,vz);if(dt>best){best=dt;bi=i}}
      if(best>0){
        const a=pts[bi],c2=pts[(bi+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]),tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx
        const cbox=(w:number,hh:number,dd:number,x:number,y:number,z:number,hex:number)=>{
          const bx=new T.BoxGeometry(w,hh,dd);bx.rotateY(Math.atan2(tx,tz)-Math.PI/2);bx.translate(x,y,z)
          bx.deleteAttribute('uv');bx.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*2),2))
          const cc=new T.Color(hex);bx.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*3).map((_,i)=>[cc.r,cc.g,cc.b][i%3]),3))
          clutter.push(bx)}
        for(const f of [.15+hash(hx,hz,15)*.2,.6+hash(hx,hz,16)*.3]){
          const px=a[0]+tx*l*f+nx*.18,pz=a[1]+tz*l*f+nz*.18
          cbox(.12,h,.12,px,y0+h/2,pz,hash(hx,hz,17)<.5?0x8c8c86:0x6e706c)
        }
        if(hash(hx,hz,18)<.4&&h<26){
          // the stair hangs off the end of the face: landings, posts, solid balustrades
          const ex=a[0]+tx*(l-1.3)+nx*1.0,ez=a[1]+tz*(l-1.3)+nz*1.0,col2=hash(hx,hz,19)<.5?0x6f7a74:0x8a8880
          const nst=Math.max(1,Math.floor(h/3.1))
          for(let k=1;k<=nst;k++){const yy=y0+k*3.1;cbox(2.4,.12,1.6,ex,yy,ez,col2);cbox(2.4,1.0,.06,ex+nx*.8,yy+.55,ez+nz*.8,col2)}
          for(const [u,v] of [[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])cbox(.1,h,.1,ex+tx*u+nx*v,y0+h/2,ez+tz*u+nz*v,col2)
        }
      }
    }
    // a vertical sign board on the corner facing the gorge (blank boards and abstract marks,
    // no real names), on the older mid-rises near the view
    if(d<480&&h<45&&kind!=='glass'&&!b.part&&hash(hx,hz,12)<.38){
      let best=-1,bi=0
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],ex=c2[0]-a[0],ez=c2[1]-a[1],l=Math.hypot(ex,ez);if(l<4)continue
        const nx=ez/l,nz=-ex/l,vx=10-a[0],vz=-8-a[1],dt=(nx*vx+nz*vz)/Math.hypot(vx,vz);if(dt>best){best=dt;bi=i}}
      if(best>.2){
        const a=pts[bi],c2=pts[(bi+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]),tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx
        const len=Math.min(h-5,3+hash(hx,hz,13)*5),sy=y0+3.2+len/2,px=a[0]+tx*.7+nx*.55,pz=a[1]+tz*.7+nz*.55
        const sg=new T.PlaneGeometry(.9,len);sg.rotateY(Math.atan2(tx,tz));sg.translate(px,sy,pz)
        const slot=Math.floor(hash(hx,hz,14)*8),uv=sg.attributes.uv
        for(let i=0;i<uv.count;i++)uv.setXY(i,(slot+uv.getX(i))/8,uv.getY(i))
        signs.push(sg.toNonIndexed())
      }
    }
    // roof clutter near the view: plant rooms, AC units, water tanks, a parapet rail
    if(d<700&&area>40&&!b.part){
      const nb=Math.min(6,1+Math.floor(area/150))
      for(let k=0;k<nb;k++){
        const q=pts[Math.floor(hash(cx,cz,10+k)*pts.length)],t=.25+.5*hash(cx,cz,20+k)
        const x=cx+(q[0]-cx)*t,z=cz+(q[1]-cz)*t
        const big=k===0&&area>200
        const w=big?3+hash(cx,cz,30)*4:.8+hash(cx,cz,31+k)*1.2,hh=big?2.4+hash(cx,cz,32)*1.5:.7+hash(cx,cz,33+k)*.6
        const bx=new T.BoxGeometry(w,hh,big?w*.8:w*.6);bx.rotateY(hash(cx,cz,34)*3);bx.translate(x,top+hh/2,z)
        const cc=new T.Color(big?0xa09c94:0xc2c0b8).multiplyScalar(.85+.2*hash(cx,cz,35+k))
        bx.deleteAttribute('uv');bx.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*2),2))
        bx.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*3).map((_,i)=>[cc.r,cc.g,cc.b][i%3]),3))
        clutter.push(bx)
      }
    }
    const cbox=(w:number,hh:number,dd:number,x:number,y:number,z:number,ry:number,hex:number|T.Color)=>{
      const bx=new T.BoxGeometry(w,hh,dd);bx.rotateY(ry);bx.translate(x,y,z)
      bx.deleteAttribute('uv');bx.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*2),2))
      const cc=hex instanceof T.Color?hex:new T.Color(hex);bx.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*3).map((_,i)=>[cc.r,cc.g,cc.b][i%3]),3))
      clutter.push(bx)}
    const cyl=(r1:number,hh:number,x:number,y:number,z:number,hex:number)=>{
      const c3=new T.CylinderGeometry(r1,r1,hh,10);c3.translate(x,y,z)
      c3.deleteAttribute('uv');c3.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(c3.attributes.position.count*2),2))
      const cc=new T.Color(hex);c3.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(c3.attributes.position.count*3).map((_,i)=>[cc.r,cc.g,cc.b][i%3]),3))
      clutter.push(c3.toNonIndexed())}
    if(d<900&&!b.part){
      // the parapet round the roof (glass towers: a metal crown)
      const roofPts=setback?pts.map(p=>{const rad=Math.sqrt(area/Math.PI),k=Math.max(.55,1-1.8/rad);return [cx+(p[0]-cx)*k,cz+(p[1]-cz)*k] as [number,number]}):pts
      const pc=kind==='glass'?new T.Color(0x6a7074):col.clone().multiplyScalar(.9)
      const ph=kind==='glass'?2.2:.9+.4*hash(hx,hz,40)
      for(let i=0;i<roofPts.length;i++){const a=roofPts[i],c2=roofPts[(i+1)%roofPts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l<.5)continue
        cbox(l+.2,ph,.22,(a[0]+c2[0])/2,top+ph/2,(a[1]+c2[1])/2,Math.atan2(c2[0]-a[0],c2[1]-a[1])+Math.PI/2,pc)}
      if(kind!=='glass'&&area>40&&area<500&&hash(hx,hz,41)<.4){   // an elevated water tank
        const x=cx+(hash(hx,hz,42)-.5)*2,z=cz+(hash(hx,hz,43)-.5)*2
        cyl(.85,1.5,x,top+1.2+.75,z,0xb8b6ae);for(const [u,v] of [[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])cbox(.1,1.2,.1,x+u,top+.6,z+v,0,0x6c6c68)
      }
      if(h>24&&hash(hx,hz,44)<.35){const x=cx+(hash(hx,hz,45)-.5)*3,z=cz+(hash(hx,hz,46)-.5)*3,ah=3+hash(hx,hz,47)*6;cyl(.05,ah,x,top+ah/2,z,0x8a8a86)}
      if(kind!=='glass'&&d<600&&h<40&&hash(hx,hz,48)<.12){   // a rooftop billboard frame (blank panel)
        const ry=hash(hx,hz,49)*3;cbox(5.5,2.4,.15,cx,top+2.6,cz,ry,[0xe8e6e0,0xb83a2e,0x2a5a8a][Math.floor(hash(hx,hz,50)*3)])
        for(const u of [-2.2,0,2.2])cbox(.12,1.4,.12,cx+Math.cos(ry)*u,top+.7,cz-Math.sin(ry)*u,ry,0x5a5a56)
      }
    }
    // balconies with solid parapets and clutter on the flats facing the gorge
    if(kind==='flats'&&d<360&&!b.part){
      let best=-1,bi=0
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],ex=c2[0]-a[0],ez=c2[1]-a[1],l=Math.hypot(ex,ez);if(l<5)continue
        const nx=ez/l,nz=-ex/l,vx=10-a[0],vz=-8-a[1],dt=(nx*vx+nz*vz)/Math.hypot(vx,vz);if(dt>best){best=dt;bi=i}}
      if(best>0){
        const a=pts[bi],c2=pts[(bi+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]),tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx
        const ry=Math.atan2(tx,tz)-Math.PI/2,mx=(a[0]+c2[0])/2,mz=(a[1]+c2[1])/2
        const nf=Math.floor((top-y0)/storey)
        for(let f=1;f<nf;f++){
          const yy=y0+.8+f*storey
          cbox(l-.4,.16,1.0,mx+nx*.5,yy,mz+nz*.5,ry,0xd8d6d0)
          cbox(l-.4,1.0,.1,mx+nx*1.0,yy+.55,mz+nz*1.0,ry,col.clone().lerp(new T.Color(0xf0eee8),.5))
          for(let u=-l/2+1;u<l/2-1;u+=bay){if(hash(hx+u,hz+f,51)<.35)cbox(.8,.55,.3,mx+tx*u+nx*.35,yy+.36,mz+tz*u+nz*.35,ry,0xd0cec6)}
        }
      }
    }
    count++
  }
  const group=new T.Group()
  const add=(list:T.BufferGeometry[],m:T.Material)=>{
    for(let i=0;i<list.length;i+=500){
      const g=mergeGeometries(list.slice(i,i+500),false)
      if(!g)continue
      const mesh=new T.Mesh(g,m);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh)
    }
  }
  const kinds:Kind[]=['glass','office','flats','old','tile']
  kinds.forEach((k,i)=>{for(let v=0;v<3;v++){
    const m=new T.MeshStandardMaterial({vertexColors:true,map:facade(k,11+i*7+v*101),roughness:k==='glass'?.1:.85,metalness:k==='glass'?.1:0})
    m.name='facade_'+k;m.userData.weather=.35
    add(geos[k+v],m)
  }})
  add(signs,signMaterial())
  add(roofs,new T.MeshStandardMaterial({vertexColors:true,roughness:.9}))
  add(clutter,new T.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:.1}))
  console.log('town:',count,'buildings')
  return group
}
