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
function facade(kind:Kind,seed:number){
  const c=document.createElement('canvas');c.width=256;c.height=256
  const g=c.getContext('2d')!
  const r=random(seed)
  const W=256,H=256,bw=W/4,sh=H/4
  if(kind==='glass'){
    // curtain wall: tinted glass with mullions, spandrel bands, some panels lighter (sky) or
    // darker (interior), blinds in a few
    g.fillStyle='#fff';g.fillRect(0,0,W,H)
    for(let f=0;f<4;f++)for(let b=0;b<8;b++){
      const v=.55+r()*.45,x=b*W/8,y=f*sh
      g.fillStyle=`rgb(${v*235|0},${v*240|0},${v*245|0})`;g.fillRect(x+2,y+5,W/8-4,sh-10)
      if(r()<.2){g.fillStyle='rgba(240,235,220,.5)';g.fillRect(x+2,y+5,W/8-4,(sh-10)*r())}
    }
    for(let f=0;f<4;f++){g.fillStyle='rgba(40,45,50,.6)';g.fillRect(0,f*sh,W,5)}
    for(let b=0;b<8;b++){g.fillStyle='rgba(60,65,70,.7)';g.fillRect(b*W/8,0,2,H)}
  }else{
    const base=kind==='tile'?'#d9d3c4':kind==='old'?'#cfc8b8':'#e2ded6'
    g.fillStyle=base;g.fillRect(0,0,W,H)
    if(kind==='tile')for(let y=0;y<H;y+=4){g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,y,W,1)}
    for(let f=0;f<4;f++){
      const y=f*sh
      if(kind==='flats'){
        // balcony slab and parapet, sliding windows behind, AC units and laundry poles hidden
        g.fillStyle='rgba(70,75,80,.85)';g.fillRect(0,y+8,W,sh-26)
        for(let b=0;b<4;b++){g.fillStyle=r()<.3?'rgba(210,205,190,.9)':'rgba(40,48,55,.9)';g.fillRect(b*bw+6,y+12,bw-12,sh-34)}
        g.fillStyle='#ece9e2';g.fillRect(0,y+sh-22,W,20)
        g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y+sh-22,W,2)
        for(let b=0;b<4;b++)if(r()<.5){g.fillStyle='#c9c7c0';g.fillRect(b*bw+bw-22,y+sh-38,16,14)}
      }else{
        for(let b=0;b<4;b++){
          if(kind==='old'&&r()<.12)continue
          const ww=kind==='office'?bw-14:bw*.55,x=b*bw+(bw-ww)/2,hh=kind==='office'?sh*.55:sh*.5,yy=y+sh*.2
          g.fillStyle='rgba(80,82,80,.9)';g.fillRect(x-2,yy-2,ww+4,hh+4)
          const dk=r();g.fillStyle=dk<.25?'#5d6a72':dk<.6?'#2b333a':'#3e4850';g.fillRect(x,yy,ww,hh)
          g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x,yy,ww,hh*.3)
          if(r()<.3){g.fillStyle='rgba(235,230,215,.75)';g.fillRect(x,yy,ww,hh*(.2+r()*.5))}   // blinds
          g.fillStyle='rgba(180,180,175,.9)';g.fillRect(x+ww/2-1,yy,2,hh)
          if(kind==='old'&&r()<.3){g.fillStyle='#bdbbb4';g.fillRect(x+ww+4,yy+hh*.5,16,12)}   // AC unit
        }
        g.fillStyle='rgba(60,55,50,.18)';g.fillRect(0,y+sh-4,W,4)
      }
    }
    paintPatina(g,W,H,{streaks:kind==='old'?2.5:1.4,stains:kind==='old'?2:1,cracks:.4,seed:seed+3})
    // grime under each sill
    for(let i=0;i<40;i++){const x=r()*W,y=Math.floor(r()*4)*sh+sh*.78,gr=g.createLinearGradient(0,y,0,y+30);gr.addColorStop(0,'rgba(30,28,24,.22)');gr.addColorStop(1,'rgba(30,28,24,0)');g.fillStyle=gr;g.fillRect(x,y,3+r()*6,30)}
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
  return t
}

const TONES:Record<Kind,number[]>={
  glass:[0x3c4a55,0x34434c,0x485862,0x2c3840,0x40505a],
  office:[0xd2cfc6,0xb9b6ae,0xa9a59b,0xc8c0b0,0x9c9a95,0xdad6cc],
  flats:[0xe0dcd2,0xcfc9bc,0xbdb8ad,0xd8cfbf],
  old:[0xc4bba8,0xb0a896,0x9f9a8e,0xc9c2b2,0x8f8a80,0xb9ad98],
  tile:[0xc9bda8,0xb7a58a,0xa8a092,0xd6cdbd,0x8e877b],
}

export function buildTown(list:OsmBuilding[],ground:Ground,skip:(x:number,z:number)=>boolean,o:{radius:number,keep:(x:number,z:number)=>boolean}){
  const geos:Record<Kind,T.BufferGeometry[]>={glass:[],office:[],flats:[],old:[],tile:[]}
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
    let y0=1e9;for(const p of ring)y0=Math.min(y0,ground.height(p[0],p[1]))
    const hr=hash(cx,cz)
    let h=b.h??(b.lv?b.lv*3.35+1.2:0)
    if(!h){
      // unmapped: small lots 2-4 storeys, mid 4-8, large 6-12 (central Tokyo)
      const st=area<60?2+Math.floor(hr*3):area<250?3+Math.floor(hr*5):area<900?5+Math.floor(hr*6):6+Math.floor(hr*7)
      h=st*3.3+1
    }
    const minH=b.mh??(b.ml?b.ml*3.35:0)
    if(h-minH<1)continue
    const kind:Kind=h>85?'glass':h>55?(hr<.8?'glass':'office'):h>28?(hr<.3?'glass':hr<.75?'office':'flats'):area<200?(hr<.55?'old':hr<.8?'tile':'flats'):(hr<.4?'office':hr<.7?'tile':hr<.85?'flats':'old')
    const shape=new T.Shape()
    const pts=ring.slice(0,-1)
    if(ringArea(ring)<0)pts.reverse()
    shape.moveTo(pts[0][0],-pts[0][1]);for(const p of pts.slice(1))shape.lineTo(p[0],-p[1])
    const top=y0+h,base=y0+minH-(minH>0?0:.5)
    const wg=new T.ExtrudeGeometry(shape,{depth:top-base,bevelEnabled:false})
    wg.rotateX(-Math.PI/2);wg.translate(0,base,0)
    const storey=kind==='glass'?3.9:kind==='office'?3.8:3.1
    const bay=kind==='glass'?1.6:kind==='office'?3.2:kind==='flats'?3.4:2.6
    {
      const p=wg.attributes.position,n=wg.attributes.normal,uv=wg.attributes.uv
      for(let i=0;i<p.count;i++){
        const nx=n.getX(i),nz=n.getZ(i)
        if(Math.abs(n.getY(i))>.5){uv.setXY(i,0,0);continue}
        const along=Math.abs(nx)>Math.abs(nz)?p.getZ(i)*Math.sign(nx):-p.getX(i)*Math.sign(nz)
        // ground floor slightly taller: shift by 0.8 m
        uv.setXY(i,along/(bay*4),(p.getY(i)-y0-.8)/(storey*4))
      }
    }
    // drop the caps (roofs are separate, flat, darker)
    const ng=wg.toNonIndexed(),P=ng.attributes.position,N=ng.attributes.normal,U=ng.attributes.uv
    const wp:number[]=[],wn:number[]=[],wu:number[]=[],rp:number[]=[]
    for(let t=0;t<P.count;t+=3){
      const up=N.getY(t)
      if(Math.abs(up)>.5){if(up>0)for(let k=0;k<3;k++)rp.push(P.getX(t+k),P.getY(t+k),P.getZ(t+k));continue}
      for(let k=0;k<3;k++){wp.push(P.getX(t+k),P.getY(t+k),P.getZ(t+k));wn.push(N.getX(t+k),N.getY(t+k),N.getZ(t+k));wu.push(U.getX(t+k),U.getY(t+k))}
    }
    const tones=TONES[kind],tone=tones[Math.floor(hash(cx,cz,2)*tones.length)]
    // age: most buildings decades old
    col.setHex(tone).lerp(new T.Color(0x8a857b),.1+.35*hash(cx,cz,3))
    const W=new T.BufferGeometry()
    W.setAttribute('position',new T.Float32BufferAttribute(wp,3));W.setAttribute('normal',new T.Float32BufferAttribute(wn,3));W.setAttribute('uv',new T.Float32BufferAttribute(wu,2))
    W.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(wp.length).map((_,i)=>[col.r,col.g,col.b][i%3]),3))
    geos[kind].push(W)
    const R=new T.BufferGeometry();R.setAttribute('position',new T.Float32BufferAttribute(rp,3));R.computeVertexNormals()
    const rc=new T.Color(kind==='glass'?0x55585a:0x77736c).multiplyScalar(.8+.3*hash(cx,cz,4))
    R.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(rp.length).map((_,i)=>[rc.r,rc.g,rc.b][i%3]),3))
    R.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(rp.length/3*2),2))
    roofs.push(R)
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
  kinds.forEach((k,i)=>{
    const m=new T.MeshStandardMaterial({vertexColors:true,map:facade(k,11+i*7),roughness:k==='glass'?.12:.85,metalness:k==='glass'?.35:0})
    m.name='facade_'+k
    add(geos[k],m)
  })
  add(roofs,new T.MeshStandardMaterial({vertexColors:true,roughness:.9}))
  add(clutter,new T.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:.1}))
  console.log('town:',count,'buildings')
  return group
}
