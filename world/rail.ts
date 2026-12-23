// The railways on the OSM lines: JR Chuo (rapid) and Chuo-Sobu (local) through
// Ochanomizu station on the south bank, the Marunouchi Line's open-air crossing of the
// river, the Sobu Line's river bridge, viaduct and the green arch (松住町架道橋), and the
// Chuo Line's brick viaduct toward Manseibashi. Catenary, platforms, canopies, fences.
import * as T from 'three'
import { Path, sweep, along, type P2 } from './path'
import type { Lines } from './osm'
import { mergeInto, jrRail, sobuRail, MARU, MARU_PORTAL_N, MARU_PORTAL_S, MARU_CLEAR_H, MARU_TUBE, MOUTH_FACE, maruMouth, vnoise, SB_EDGE, masonryMat, southBatter } from './canyon'
import { PLAT, WATER } from './frame'
import { mat, concrete, canvasMat, random, paintPatina, paintedSteel, walkedAsphalt, siding, worldUV } from '../scene/kit'

const sx=(p:Path,x:number)=>{   // arc length where the path passes x (paths run eastward)
  let lo=0,hi=p.len
  for(let k=0;k<40;k++){const m=(lo+hi)/2;if(p.at(m).x<x)lo=m;else hi=m}
  return (lo+hi)/2
}

type Acc=Map<T.Material,T.BufferGeometry[]>
const put=(acc:Acc,m:T.Material,g:T.BufferGeometry)=>{if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));let l=acc.get(m);if(!l){l=[];acc.set(m,l)}l.push(g)}
const boxAt=(w:number,h:number,d:number,x:number,y:number,z:number,ry=0,rx=0,rz=0)=>{
  const g=new T.BoxGeometry(w,h,d);g.rotateZ(rz);g.rotateX(rx);g.rotateY(ry);g.translate(x,y,z);return g}
const tube=(a:T.Vector3,b:T.Vector3,r:number,sides=4)=>{
  const v=new T.Vector3().subVectors(b,a),g=new T.CylinderGeometry(r,r,v.length(),sides,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize()))
  g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);return g}
const yawOf=(dx:number,dz:number)=>Math.atan2(dx,dz)   // rotation about y that maps +z to (dx,dz)
// a box from a to b, w wide along `side` (made square to the axis) and h deep across both
function beam(a:T.Vector3,b:T.Vector3,w:number,h:number,side:T.Vector3){
  const z=new T.Vector3().subVectors(b,a),len=z.length();z.divideScalar(len)
  const x=side.clone().addScaledVector(z,-side.dot(z));if(x.lengthSq()<1e-6)x.set(0,1,0).addScaledVector(z,-z.y);x.normalize()
  const yv=new T.Vector3().crossVectors(z,x)
  const g=new T.BoxGeometry(w,h,len)
  g.applyMatrix4(new T.Matrix4().makeBasis(x,yv,z).setPosition((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2));return g}
// the green arch: centre x and half span (松住町架道橋, over the Shoheibashi junction at x 312)
const ARCH_X=312,ARCH_HALF=36

// ---- materials
const M=()=>({
  ballast:mat(0xa88e7a,{map:'ballast_light',rough:.95}),   // rust-brown gravel (the map is mid grey: a near-white tint keeps the albedo ~.15)
  ballastDark:mat(0x4a423b,{map:'ballast',rough:.95}),
  sleeper:concrete('#7a756e',false),
  rail:mat(0x5d3a28,{rough:.8,metal:.3}),
  head:mat(0xb8b6b0,{rough:.25,metal:.9}),
  steel:paintedSteel('#7c8480'),
  galv:mat(0xd4d6d2,{rough:.45,metal:.25}),   // the gantries are painted white-grey
  wire:mat(0x2a2622,{rough:.5,metal:.6}),
  copper:mat(0x5b4a38,{rough:.45,metal:.7}),
  insul:mat(0x6b4a3a,{rough:.4}),
  fence:mat(0x6c706c,{rough:.6,metal:.4}),
  conc:concrete('#a19d95'),
  concDark:concrete('#7c7871',false),
  // the Marunouchi's box girder: clean, near-white smooth panels, a faint joint every 3 m
  girder:(()=>{const m=canvasMat(256,256,(c,w,h)=>{c.fillStyle='#f3f2ee';c.fillRect(0,0,w,h)
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,.05)');g.addColorStop(1,'rgba(90,86,80,.06)');c.fillStyle=g;c.fillRect(0,0,w,h)
    paintPatina(c,w,h,{stains:.06,streaks:.08,rust:0,seed:71})
    c.fillStyle='rgba(60,55,50,.16)';c.fillRect(0,0,1.5,h);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(2,0,1,h)},{repeat:true,rough:.3});m.userData.weather=.08;m.userData.gain=1.7;return m})(),
  // the arch's paint: a muted mid green, kept up (the photo's sunlit rib reads about rgb 90 128 97)
  archGreen:(()=>{const m=canvasMat(128,128,(c,w,h)=>{c.fillStyle='#4f8c62';c.fillRect(0,0,w,h);paintPatina(c,w,h,{stains:.4,rust:.15,streaks:.3,seed:13})},{repeat:true,rough:.5,metal:.15});m.userData.weather=.1;return m})(),
  blue:canvasMat(128,128,(c,w,h)=>{c.fillStyle='#4f6b80';c.fillRect(0,0,w,h);paintPatina(c,w,h,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:true,rough:.65,metal:.2}),
  brick:canvasMat(256,256,(c,w,h)=>{
    const r=random(33);c.fillStyle='#5b3a2e';c.fillRect(0,0,w,h)
    for(let y=0;y<16;y++)for(let x=-1;x<9;x++){const v=r();c.fillStyle=`rgb(${120+v*50|0},${62+v*30|0},${48+v*20|0})`;c.fillRect(x*32+(y%2)*16+1,y*16+1,30,14)}
    paintPatina(c,w,h,{stains:2.5,streaks:2,seed:35})},{repeat:true,rough:.9}),
  asphalt:walkedAsphalt('#bcae98'),
  // platform tops: paving slabs (about 31 cm), worn to a warm brown-grey (the photo: ~125 104 90 under the canopy)
  paving:(()=>{const m=canvasMat(512,512,(c,w,h)=>{const r=random(57);c.fillStyle='#ab9686';c.fillRect(0,0,w,h)
    for(let i=0;i<16;i++)for(let j=0;j<16;j++){const v=r();c.fillStyle=`rgba(${v<.5?'255,255,255':'70,66,60'},${.02+r()*.05})`;c.fillRect(i*32,j*32,32,32)}
    for(let k=0;k<4000;k++){c.fillStyle=`rgba(${r()<.5?'255,255,255':'40,38,34'},${r()*.08})`;c.fillRect(r()*w,r()*h,1.5,1.5)}
    paintPatina(c,w,h,{stains:.5,gum:.35,seed:58})
    for(let i=0;i<=16;i++){c.fillStyle='rgba(70,68,64,.35)';c.fillRect(i*32-.75,0,1.5,h);c.fillRect(0,i*32-.75,w,1.5)}},{repeat:true,rough:.85});m.userData.weather=.25;return m})(),
  platSide:concrete('#8d8981'),
  white:mat(0xe4e2dc,{rough:.8}),
  yellow:mat(0xdcb22c,{rough:.75}),
  canopyRoof:mat(0x4f5152,{rough:.6,metal:.3}),
  canopyUnder:mat(0xd9d6cc,{rough:.8}),
  column:mat(0xd8c98a,{rough:.6,metal:.1}),
  lamp:(()=>{const m=mat(0xfffbef,{emissive:0xfff4dc,glow:1.6,rough:.5});m.userData.clean=true;return m})(),
  red:mat(0x9a3b2c,{rough:.7}),
  dark:mat(0x0c0d0e,{rough:.95}),
})
type Mats=ReturnType<typeof M>

// ---- a track: ballast, sleepers, rails; `y(s)` = rail top.
function track(acc:Acc,m:Mats,p:Path,s0:number,s1:number,y:(s:number)=>number,o:{ballast?:boolean,sleepers?:boolean,third?:number,detail?:boolean,gauge?:number}={}){
  const half=(o.gauge??1.067)/2+.0,sl=o.gauge&&o.gauge>1.3?2.4:2.0   // rail centres; sleeper length
  if(o.ballast!==false)put(acc,m.ballast,sweep(p,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],y,{s0,s1,step:3,tile:3}))
  const near=o.detail!==false
  if(o.sleepers!==false&&near){
    // (s0 > s1 on some lines: walk the span either way; the sleeper's length lies across the track)
    for(const a of along(p,.62,Math.min(s0,s1)+.3,Math.max(s0,s1))){
      const g=boxAt(sl,.16,.24,a.x,y(a.s)-.24,a.z,yawOf(a.dx,a.dz))
      put(acc,m.sleeper,g)
    }
  }
  for(const sd of [half,-half]){
    put(acc,m.rail,sweep(p,([[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]] as P2[]).map(([l,h])=>[l+sd,h] as P2),y,{s0,s1,step:4,tile:4}))
    put(acc,m.head,sweep(p,([[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]] as P2[]).map(([l,h])=>[l+sd,h] as P2),y,{s0,s1,step:4,tile:4,closed:false}))
  }
  if(o.third)   // Marunouchi third rail on its insulators, with the guard board
  {put(acc,m.steel,sweep(p,([[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]] as P2[]).map(([l,h])=>[l+o.third!,h] as P2),y,{s0,s1,step:4}))
    // the protective cover over it (a board on brackets) and the insulator brackets every 5 m
    put(acc,m.sleeper,sweep(p,([[.16,.2],[.16,.24],[-.14,.24],[-.14,.2]] as P2[]).map(([l,h])=>[l+o.third!,h] as P2),y,{s0,s1,step:4,closed:true}))
    if(near)for(const a of along(p,5,s0+1,s1))put(acc,m.steel,boxAt(.08,.4,.12,a.x+a.dz*o.third!,y(a.s)+.02,a.z-a.dx*o.third!,yawOf(a.dx,a.dz)))}
}

const sobuY=(x:number)=>sobuRail(x)
// ---- catenary: portal masts with a beam across all tracks, and the wires over each.
function catenary(acc:Acc,m:Mats,tracks:Path[],s0:number,s1:number,y:(x:number)=>number,spacing:number,ref:Path,poles:'both'|'beam'){
  const r=random(41)
  const span=along(ref,spacing,s0,s1)
  const supports:{x:number,z:number}[][]=[]
  for(const a of span){
    // across: the line through the support perpendicular to the reference track
    const nx=a.dz,nz=-a.dx    // left
    // lateral positions of each track here
    const lats=tracks.map(t=>{const p=t.project(a.x,a.z);return (p.dist<12)?((t.at(p.s).x-a.x)*nx+(t.at(p.s).z-a.z)*nz):NaN}).filter(v=>v===v)
    if(!lats.length)continue
    const lo=Math.min(...lats)-3.1,hi=Math.max(...lats)+3.1,base=y(a.x)-.4
    const H=7.0
    const P=(l:number,h:number)=>new T.Vector3(a.x+nx*l,base+h,a.z+nz*l)
    // two lattice masts (H-section steel, drawn as channels with lacing)
    const inArch=Math.abs(a.x-ARCH_X)<ARCH_HALF-2&&ref.project(a.x,a.z).dist<12&&y===sobuY
    for(const l of inArch?[]:[lo,hi]){
      put(acc,m.galv,boxAt(.32,H,.22,a.x+nx*l,base+H/2,a.z+nz*l,yawOf(a.dx,a.dz)))
      put(acc,m.concDark,boxAt(.7,.5,.7,a.x+nx*l,base+.1,a.z+nz*l,yawOf(a.dx,a.dz)))
      for(let h=.6;h<H-.4;h+=.55)put(acc,m.galv,tube(P(l-.14,h),P(l+.14,h+.5),.018))
    }
    // the beam: two chords and diagonals (a light truss)
    for(const h of [H-.15,H-.85])put(acc,m.galv,tube(P(lo,h),P(hi,h),.05,5))
    for(let l=lo;l<hi-.6;l+=.7)put(acc,m.galv,tube(P(l,H-.85),P(l+.7,H-.15),.02))
    supports.push(lats.map(l=>({x:a.x+nx*l,z:a.z+nz*l})))
    // drop brackets and insulators over each track
    for(const l of lats){
      put(acc,m.galv,tube(P(l+.2,H-.85),P(l+.2,5.95),.03))
      put(acc,m.insul,tube(P(l+.2,6.2),P(l+.2,5.85),.05,6))
      put(acc,m.galv,tube(P(l+.2,5.85),P(l,5.25),.022))
      void r
    }
    if(poles==='both'){}
  }
  // wires: messenger (sagging) and contact wire on each track, droppers
  for(const t of tracks){
    const a0=t.project(ref.at(s0).x,ref.at(s0).z).s,a1=t.project(ref.at(s1).x,ref.at(s1).z).s
    const step=2.5
    let prev:T.Vector3|null=null,prevC:T.Vector3|null=null
    for(let s=a0;s<=a1;s+=step){
      const a=t.at(s),yy=y(a.x)
      // sag of the messenger between supports
      const ph=((s-a0)%spacing)/spacing,sag=4*ph*(1-ph)*.55
      const zig=Math.sin((s-a0)/spacing*Math.PI)*.2
      const d=t.dir(s),nx=d.dz,nz=-d.dx
      const P=new T.Vector3(a.x+nx*zig*.3,yy+6.35-sag,a.z+nz*zig*.3)
      const C=new T.Vector3(a.x+nx*zig,yy+5.1,a.z+nz*zig)
      if(prev){put(acc,m.wire,tube(prev,P,.014,3));put(acc,m.copper,tube(prevC!,C,.012,3))}
      if(Math.round(s/step)%2===0)put(acc,m.wire,tube(P,C,.005,3))
      prev=P;prevC=C
    }
  }
  void supports
}

// ---- platforms from the OSM outlines, with edges, tactile strips and canopies.
function platforms(acc:Acc,m:Mats,L:Lines,g:T.Group){
  for(const ring of L.platforms){
    const pts=ring.slice(0,-1)
    const shape=new T.Shape(pts.map(p=>new T.Vector2(p[0],-p[1])))
    const geo=new T.ExtrudeGeometry(shape,{depth:PLAT-(jrRail(0)-1.2),bevelEnabled:false})
    geo.rotateX(-Math.PI/2);geo.translate(0,jrRail(0)-1.2,0)
    // UVs in metres
    const p=geo.attributes.position,uv=geo.attributes.uv,n=geo.attributes.normal
    for(let i=0;i<p.count;i++){
      if(Math.abs(n.getY(i))>.5)uv.setXY(i,p.getX(i)/5,p.getZ(i)/5);else uv.setXY(i,(p.getX(i)+p.getZ(i))/3,p.getY(i)/3)
    }
    // top in asphalt, sides concrete: two meshes from the same geometry by groups
    const top=geo.clone(),side=geo.clone()
    const keep=(gg:T.BufferGeometry,up:boolean)=>{const nn=gg.toNonIndexed();const P=nn.attributes.position,N=nn.attributes.normal,U=nn.attributes.uv
      const pos:number[]=[],nr:number[]=[],uu:number[]=[]
      for(let t=0;t<P.count;t+=3){const y=N.getY(t);if((y>.5)!==up)continue;for(let k=0;k<3;k++){pos.push(P.getX(t+k),P.getY(t+k),P.getZ(t+k));nr.push(N.getX(t+k),N.getY(t+k),N.getZ(t+k));uu.push(U.getX(t+k),U.getY(t+k))}}
      const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(pos,3));o.setAttribute('normal',new T.Float32BufferAttribute(nr,3));o.setAttribute('uv',new T.Float32BufferAttribute(uu,2));return o}
    void top;g.add(new T.Mesh(keep(side,false),m.platSide))
    // the long axis of the platform: the two longest edges' midline
    let best=0,ax=1,az=0
    for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>best){best=l;ax=(b[0]-a[0])/l;az=(b[1]-a[1])/l}}
    let cx=0,cz=0;for(const q of pts){cx+=q[0];cz+=q[1]}cx/=pts.length;cz/=pts.length
    // extent along the axis
    let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9
    for(const q of pts){const u=(q[0]-cx)*ax+(q[1]-cz)*az,v=-(q[0]-cx)*az+(q[1]-cz)*ax;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
    const ry=yawOf(ax,az)
    const at=(u:number,v:number)=>({x:cx+ax*u-az*v,z:cz+az*u+ax*v})
    const len=u1-u0,w=v1-v0
    // white edge lines and tactile strips on both long edges
    for(const sv of [v0,v1]){
      const e=at((u0+u1)/2,sv-Math.sign(sv)*.15),t=at((u0+u1)/2,sv-Math.sign(sv)*.9)
      put(acc,m.white,boxAt(.18,.02,len-1,e.x,PLAT+.01,e.z,ry))
      put(acc,m.yellow,boxAt(.3,.02,len-1,t.x,PLAT+.012,t.z,ry))
    }
    // The platform is not straight (it bends where the two OSM ways meet): its centre and width
    // across it at each u, from the outline, so the canopy follows it instead of a straight box
    // that left the near half of the bend uncovered.
    const across=(u:number):[number,number]=>{
      let lo=1e9,hi=-1e9
      for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length]
        const ua=(a[0]-cx)*ax+(a[1]-cz)*az,ub=(b[0]-cx)*ax+(b[1]-cz)*az
        if((ua-u)*(ub-u)>0||ua===ub)continue
        const t=(u-ua)/(ub-ua),va=-(a[0]-cx)*az+(a[1]-cz)*ax,vb=-(b[0]-cx)*az+(b[1]-cz)*ax,vv=va+(vb-va)*t
        lo=Math.min(lo,vv);hi=Math.max(hi,vv)}
      return lo<hi?[(lo+hi)/2,hi-lo]:[(v0+v1)/2,w]
    }
    // The top as a fine grid (1.5 m along, 6 strips across), not one polygon 200 m long: the light
    // from the sky is kept per vertex, and only a fine grid can show the deep shade under the
    // canopy (the photo: dark under the roof, bright paving out at the open ends).
    {
      const pos:number[]=[],nr:number[]=[],uu:number[]=[],NS=6,DU=1.5
      const P=(u:number,v:number)=>{const q=at(u,v);return [q.x,PLAT,q.z]}
      for(let u=u0;u<u1-1e-3;u+=DU){
        const ue=Math.min(u1,u+DU),[ca,wa]=across(u+.01),[cb,wb]=across(ue-.01)
        for(let k=0;k<NS;k++){
          const a0=ca-wa/2+wa*k/NS,a1=ca-wa/2+wa*(k+1)/NS,b0=cb-wb/2+wb*k/NS,b1=cb-wb/2+wb*(k+1)/NS
          const q=[P(u,a0),P(ue,b0),P(ue,b1),P(u,a1)]
          for(const t of [0,2,3,0,1,2]){pos.push(...q[t]);nr.push(0,1,0);uu.push(q[t][0]/5,q[t][2]/5)}
        }
      }
      // wind the triangles to face up
      const g0=new T.BufferGeometry();g0.setAttribute('position',new T.Float32BufferAttribute(pos,3));g0.setAttribute('normal',new T.Float32BufferAttribute(nr,3));g0.setAttribute('uv',new T.Float32BufferAttribute(uu,2))
      {const P2=g0.attributes.position;const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
       for(let t=0;t<P2.count;t+=3){a.fromBufferAttribute(P2,t);b.fromBufferAttribute(P2,t+1);c.fromBufferAttribute(P2,t+2)
         const ny=(b.z-a.z)*(c.x-a.x)-(b.x-a.x)*(c.z-a.z);if(ny<0){P2.setXYZ(t+1,c.x,c.y,c.z);P2.setXYZ(t+2,b.x,b.y,b.z)}}}
      g.add(new T.Mesh(g0,m.paving))
    }
    const cu0=u0+3,cu1=u1-3
    const roofM=siding('#8a725c',10,{roof:true})   // (the photo: weathered warm grey from above, rgb ~115 108 103)
    const SEG=4.5
    for(let u=cu0;u<cu1-.1;u+=SEG){
      const ue=Math.min(cu1,u+SEG),um=(u+ue)/2
      const [va,wa]=across(u),[vb,wb]=across(ue),[vm,wm]=across(um)
      const A=at(u,va),B=at(ue,vb),dx=B.x-A.x,dz=B.z-A.z,sl=Math.hypot(dx,dz),ry2=yawOf(dx/sl,dz/sl)
      const C={x:(A.x+B.x)/2,z:(A.z+B.z)/2},ww=Math.max(2.5,Math.min(wa,wb,wm))
      // the roof: two halves of ribbed grey sheet falling gently to a gutter over the columns,
      // steel fascias at the eaves, a pale ceiling under it (a little overlap between segments)
      for(const sd of [-1,1]){
        const hw=(ww-.1)/2,g2=new T.BoxGeometry(hw,.1,sl+.05);g2.translate(sd*hw/2,0,0);g2.rotateZ(sd*.07);g2.translate(0,PLAT+3.62,0)
        worldUV(g2,2);g2.rotateY(ry2);g2.translate(C.x,0,C.z);put(acc,roofM,g2)
        const ox=Math.cos(ry2)*sd*hw,oz=-Math.sin(ry2)*sd*hw
        put(acc,m.steel,boxAt(.1,.38,sl+.05,C.x+ox,PLAT+3.7,C.z+oz,ry2))
      }
      put(acc,m.canopyUnder,boxAt(ww-.4,.04,sl+.05,C.x,PLAT+3.46,C.z,ry2))
      for(const v of [-ww*.22,ww*.22]){const ox=Math.cos(ry2)*v,oz=-Math.sin(ry2)*v;put(acc,m.lamp,boxAt(.12,.05,1.2,C.x+ox,PLAT+3.42,C.z+oz,ry2))}
      // columns every other segment (9 m), on the local centre line
      const k=Math.round((u-cu0)/SEG)
      if(k%2===0){
        const c=at(u,va)
        put(acc,m.column,boxAt(.3,3.4,.3,c.x,PLAT+1.7,c.z,ry2))
        put(acc,m.red,boxAt(.34,.5,.34,c.x,PLAT+.25,c.z,ry2))
        put(acc,m.steel,boxAt(wa-.6,.25,.2,c.x,PLAT+3.35,c.z,ry2))
        // red benches in most bays (the photo: low red benches in a row along the platform),
        // a pair back to back, a seat and a back each
        if(k%8!==6){for(const sd of [-1,1]){const cv=across(u+3.2)[0]+sd*.45,b=at(u+3.2,cv),ox=Math.cos(ry2)*sd*.2,oz=-Math.sin(ry2)*sd*.2
          put(acc,m.red,boxAt(.42,.08,2.2,b.x,PLAT+.42,b.z,ry2));put(acc,m.red,boxAt(.06,.4,2.2,b.x-ox,PLAT+.66,b.z-oz,ry2))
          put(acc,m.steel,boxAt(.3,.38,.06,b.x,PLAT+.19,b.z,ry2))}}
        if(k%4===2){const q=at(u+2,across(u+2)[0]);put(acc,m.white,boxAt(.08,.45,1.8,q.x,PLAT+2.95,q.z,ry2));put(acc,m.dark,boxAt(.09,.1,1.8,q.x,PLAT+3.1,q.z,ry2))}
        if(k%8===4){put(acc,m.yellow,boxAt(.42,1.1,.06,c.x,PLAT+1.9,c.z,ry2))}
      }
    }
    void ax
  }
}

// ---- Marunouchi Line structures
function marunouchi(acc:Acc,m:Mats,L:Lines,ground:(x:number,z:number)=>number){
  const A=L.maruA,B=L.maruB
  // the open section between the portals
  const a0=sx(A,MARU_PORTAL_N)-12,a1=sx(A,MARU_PORTAL_S)+24,b0=sx(B,MARU_PORTAL_N)-12,b1=sx(B,MARU_PORTAL_S+4)+22
  // the bridge span: where the track is over the water
  const mid=new Path(A.pts.map((p,i)=>{const q=B.at(B.project(p[0],p[1]).s);void i;return [(p[0]+q.x)/2,(p[1]+q.z)/2] as P2})).smooth(1.5,3)
  const onBridge=(x:number,z:number)=>{const n=L.riverN.project(x,z),s=L.riverS.project(x,z);return n.lat<.5&&s.lat>-.5}
  const y=()=>MARU
  // decks: ballast on the bank, the bridge has its own deck
  for(const [P,s0,s1] of [[A,a0,a1],[B,b0,b1]] as [Path,number,number][]){
    track(acc,m,P,s0,s1,y,{third:-1.45,gauge:1.435})   // standard gauge, the third rail outside it
  }
  // the strip between the north revetment's coping and the ballast: one even concrete apron
  // (the terrain's cells under it step along the gorge's outline)
  // ballast between the two tracks too (one bed, as in the photo), not the ground
  {const s0=mid.project(A.at(a0).x,A.at(a0).z).s,s1=mid.project(A.at(a1).x,A.at(a1).z).s
   put(acc,m.ballast,sweep(mid,[[3.2,-.44],[-3.2,-.44]] as P2[],()=>MARU,{s0:Math.min(s0,s1),s1:Math.max(s0,s1),step:2,tile:3}))}
  // The photo: from the fence beside the river-side track a battered bank of dressed stone falls
  // to the coping of the wall, its width the gap between the ballast and the river.
  {const N=L.riverN,sa=N.project(12,-30).s,sb=N.project(76,0).s,s0=Math.min(sa,sb),s1=Math.max(sa,sb)
   const pos:number[]=[],uv:number[]=[],tops:{x:number,z:number,y:number}[]=[]
   const ring=(s:number)=>{const a=N.at(s),nx=a.dz,nz=-a.dx
     const dA=Math.min(A.project(a.x,a.z).dist,B.project(a.x,a.z).dist)
     const W=Math.max(1.2,Math.min(13,dA-2.2))
     return [{x:a.x+nx*(W+.8),z:a.z+nz*(W+.8),y:MARU-.42},{x:a.x+nx*W,z:a.z+nz*W,y:MARU-.42},{x:a.x-nx*.05,z:a.z-nz*.05,y:4.64}]}
   let prev=ring(s0),ps=s0
   tops.push(prev[1])
   for(let s=s0+1.5;s<=s1+1e-6;s+=1.5){const cur=ring(s)
     for(let k=0;k<2;k++){const a0=prev[k],a1=prev[k+1],b0=cur[k],b1=cur[k+1]
       const l0=Math.hypot(a1.x-a0.x,a1.y-a0.y,a1.z-a0.z)/3,v0=k?.27:0
       pos.push(a0.x,a0.y,a0.z,b0.x,b0.y,b0.z,a1.x,a1.y,a1.z, a1.x,a1.y,a1.z,b0.x,b0.y,b0.z,b1.x,b1.y,b1.z)
       uv.push(ps/3,v0,s/3,v0,ps/3,v0+l0, ps/3,v0+l0,s/3,v0,s/3,v0+l0)}
     tops.push(cur[1]);prev=cur;ps=s}
   const g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute(pos,3));g2.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g2.computeVertexNormals()
   // the face should look up (toward the sky): flip if the winding came out downward
   if(g2.attributes.normal.getY(0)<0){const P2=g2.attributes.position;for(let i=0;i<P2.count;i+=3){for(const c of [0,1,2]){const t=P2.getComponent(i+1,c);P2.setComponent(i+1,c,P2.getComponent(i+2,c));P2.setComponent(i+2,c,t)}const u=g2.attributes.uv;for(const c of [0,1]){const t=u.getComponent(i+1,c);u.setComponent(i+1,c,u.getComponent(i+2,c));u.setComponent(i+2,c,t)}}g2.computeVertexNormals()}
   put(acc,masonryMat(),g2)
   // the guard fence along the top: pale grey steel posts, rails and a mesh-like lower rail
   // (the photo: the posts weathered mid grey, the mesh a thin dark haze the bank shows through)
   const pale=mat(0x9a9d99,{rough:.55,metal:.3})
   const meshM=canvasMat(64,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='rgba(104,108,106,1)';c.lineWidth=1.3
     for(let i=-w;i<w*2;i+=11){c.beginPath();c.moveTo(i,0);c.lineTo(i+h,h);c.stroke();c.beginPath();c.moveTo(i,h);c.lineTo(i+h,0);c.stroke()}},{repeat:true})
   meshM.transparent=true;meshM.alphaTest=.3;meshM.side=T.DoubleSide
   const mp:number[]=[],mu:number[]=[];let u0=0
   for(let i=0;i+1<tops.length;i++){const a=tops[i],b=tops[i+1],l=Math.hypot(b.x-a.x,b.z-a.z),ry=yawOf(b.x-a.x,b.z-a.z)
     for(const h of [1.6,.12])put(acc,pale,boxAt(.05,.05,l+.02,(a.x+b.x)/2,a.y+h,(a.z+b.z)/2,ry))
     put(acc,pale,boxAt(.07,1.62,.07,a.x,a.y+.81,a.z))
     const y0=a.y+.15,y1=a.y+1.58,u1=u0+l/.45
     mp.push(a.x,y0,a.z,b.x,y0,b.z,a.x,y1,a.z, a.x,y1,a.z,b.x,y0,b.z,b.x,y1,b.z);mu.push(u0,0,u1,0,u0,3.2, u0,3.2,u1,0,u1,3.2);u0=u1}
   const mg=new T.BufferGeometry();mg.setAttribute('position',new T.Float32BufferAttribute(mp,3));mg.setAttribute('uv',new T.Float32BufferAttribute(mu,2));mg.computeVertexNormals();put(acc,meshM,mg)}
  // bridge: from the north to the south revetment, along the mid line
  let m0=-1,m1=-1
  for(let s=0;s<mid.len;s+=.5){const a=mid.at(s);if(onBridge(a.x,a.z)){if(m0<0)m0=s;m1=s}}
  m0-=2.5;m1+=2.5
  // the box girder: (the photo) a clean, near-white box about 1.7 m deep, its sides rising to the
  // rails' level (the ballasted deck inside), smooth panels, the bottom edges rounded, both ends rounded in plan; the deck slab over it
  {const gt=.12,gb=-1.85,gw=4.4,fr=.4,sec:P2[]=[[gw,gt]]
   for(let k=0;k<=5;k++){const a=k/5*Math.PI/2;sec.push([gw-fr+fr*Math.cos(a),gb+fr-fr*Math.sin(a)])}
   for(let k=0;k<=5;k++){const a=Math.PI/2+k/5*Math.PI/2;sec.push([-(gw-fr)+fr*Math.cos(a),gb+fr-fr*Math.sin(a)])}
   sec.push([-gw,gt])
   put(acc,m.girder,sweep(mid,[...sec].reverse(),()=>MARU,{s0:m0+.3,s1:m1-.3,step:1,tile:3}))
   put(acc,m.concDark,sweep(mid,[[4.3,-.42],[4.3,-.6],[-4.3,-.6],[-4.3,-.42],[4.3,-.42]].reverse() as P2[],()=>MARU,{s0:m0-.9,s1:m1+.9,step:2,tile:3}))
   // the ends: rounded in plan (a capsule end) below the deck, over the abutments
   for(const s of [m0,m1]){const a=mid.at(s),d=mid.dir(s),R=1.0,hw=gw,hl=1.0
     const sh=new T.Shape();sh.moveTo(-hw+R,-hl);sh.lineTo(hw-R,-hl);sh.absarc(hw-R,-hl+R,R,-Math.PI/2,0,false);sh.lineTo(hw,hl-R);sh.absarc(hw-R,hl-R,R,0,Math.PI/2,false);sh.lineTo(-hw+R,hl);sh.absarc(-hw+R,hl-R,R,Math.PI/2,Math.PI,false);sh.lineTo(-hw,-hl+R);sh.absarc(-hw+R,-hl+R,R,Math.PI,Math.PI*1.5,false)
     const eg=new T.ExtrudeGeometry(sh,{depth:-.5-gb,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:10})
     eg.rotateX(-Math.PI/2);eg.translate(0,MARU+gb,0);eg.rotateY(yawOf(d.dx,d.dz));eg.translate(a.x,0,a.z)
     const uv=eg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/3,uv.getY(i)/3)
     put(acc,m.girder,eg.toNonIndexed())}
   // abutments down to the water, under the girder's ends
   for(const s of [m0+.4,m1-.4]){const a=mid.at(s),d=mid.dir(s),top=MARU+gb-.12;put(acc,m.concDark,boxAt(9.0,top-WATER+1.5,1.8,a.x,(top+WATER-1.5)/2,a.z,yawOf(d.dx,d.dz)+Math.PI/2))}
  }
  // handrails and posts along both sides of the open section, a cable trough
  for(const sd of [4.5,-4.5]){
    const rail=mid.offset(sd,1)
    const sr=m0-14,r0=rail.project(mid.at(sr).x,mid.at(sr).z).s,r1=rail.project(mid.at(m1).x,mid.at(m1).z).s
    for(const h of [1.05,.55])put(acc,m.fence,sweep(rail,[[.025,h-.025],[.025,h+.025],[-.025,h+.025],[-.025,h-.025]] as P2[],y,{s0:r0,s1:r1,step:3,closed:true}))
    for(const a of along(rail,2.0,r0,r1))put(acc,m.fence,boxAt(.05,1.1,.05,a.x,MARU+.55-.4,a.z))
    // the cable trough on the bank; over the river the girder's white coping takes its place
    const rb=rail.project(mid.at(m0+.3).x,mid.at(m0+.3).z).s
    put(acc,m.concDark,sweep(rail,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]] as P2[],()=>MARU-.35,{s0:r0,s1:Math.min(r1,rb),step:3}))
    put(acc,m.girder,sweep(rail,[[.16,-.1],[.16,.05],[-.16,.05],[-.16,-.1]] as P2[],()=>MARU+.12,{s0:Math.min(r1,rb),s1:r1,step:2}))
  }
  // The south portal (world/canyon.ts maruMouth): a concrete frame around the skewed mouth in
  // the revetment, a slim pillar between the tracks; behind it a dark box follows each track in,
  // its walls and roof at the mouth's size, out of sight before the tracks part.
  {
    const M=maruMouth(L),F=L.riverS,head=concrete('#8a867e'),CH=MARU_CLEAR_H
    const behind=(x:number,z:number)=>F.project(x,z).lat<MOUTH_FACE+.35
    // a box with its width along the face from s=f0 to f1, from lat la (river side) to lb
    const faceBox=(f0:number,f1:number,y0:number,y1:number,la=MOUTH_FACE+.4,lb=MOUTH_FACE-3)=>{
      const c=F.at((f0+f1)/2),d=F.dir((f0+f1)/2),nx=d.dz,nz=-d.dx,l=(la+lb)/2
      put(acc,head,boxAt(Math.abs(la-lb),y1-y0,f1-f0,c.x+nx*l,(y0+y1)/2,c.z+nz*l,yawOf(d.dx,d.dz)))
    }
    const top=jrRail(F.at(M.h0).x)-.6     // the revetment's top here (world/canyon.ts banks)
    faceBox(M.h0-1.2,M.h0,MARU-.9,MARU+CH)
    faceBox(M.h1,M.h1+1.2,MARU-.9,MARU+CH)
    faceBox(M.p0-.1,M.p1+.1,MARU-.9,MARU+CH,MOUTH_FACE+.2,MOUTH_FACE-2.5)
    faceBox(M.h0-1.2,M.h1+1.2,MARU+CH,Math.max(top,MARU+CH+.6)+.5)
    // inside: walls, roof and floor of a box round each track, only behind the face
    const D=26
    for(const P of [A,B]){
      for(const off of [-MARU_TUBE,MARU_TUBE]){
        const s0=M.cross(P,off)-.2
        for(const sec of [[[off,MARU-.7],[off,MARU+CH]],[[off,MARU+CH],[off,MARU-.7]]] as P2[][])put(acc,m.dark,sweep(P,sec,()=>0,{s0,s1:s0+D,step:1}))
      }
      const sc=M.cross(P,0)
      for(const [yy,up] of [[MARU+CH,false],[MARU-.47,true]] as [number,boolean][]){
        const pos:number[]=[]
        const s0=sc-6
        for(let s=s0;s<sc+D;s+=.5)for(let j=-MARU_TUBE;j<MARU_TUBE-1e-3;j+=MARU_TUBE/6){
          const q=(ss:number,jj:number)=>{const a=P.at(ss);return [a.x+a.dz*jj,a.z-a.dx*jj]}
          const c=[q(s,j),q(s+.5,j),q(s+.5,j+MARU_TUBE/6),q(s,j+MARU_TUBE/6)]
          if(!c.every(([x,z])=>behind(x,z)))continue
          const v=c.map(([x,z])=>[x,yy,z])
          const tri=up?[0,3,2,0,2,1]:[0,1,2,0,2,3]
          for(const t of tri)pos.push(...v[t])
          for(const t of [...tri].reverse())pos.push(...v[t])
        }
        const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals()
        put(acc,m.dark,g)
      }
      const e=P.at(sc+D),ed=P.dir(sc+D)
      put(acc,m.dark,boxAt(2*MARU_TUBE,CH+1,.3,e.x,MARU-.7+(CH+1)/2,e.z,yawOf(ed.dx,ed.dz)))
    }
  }
  // The north portal: the line goes under Sotobori-dori, which crosses it at a shallow angle, so
  // the mouth is the road's south edge, skewed across the tracks. Along that edge: a wall down to
  // the cutting where no track passes, the deck edge (a lintel) where one does; under the road a
  // dark soffit and, at its far side, the dark of the tunnel. On top the parapet and the guard
  // fence that keeps people out of the gorge, on along the road above the river.
  {
    const R=L.sotobori,edge=R.offset(-SB_EDGE,1)
    // (the inside under the road: grimy dark concrete, not a black hole: the daylight from the
    // mouth still shows its walls and soffit near the opening)
    const inner=concrete('#2b2926',false)
    const head=concrete('#a29d94'),street=(x:number,z:number)=>L.sbY!(x,z)
    const clear=(x:number,z:number)=>{const a=A.project(x,z),b=B.project(x,z);return Math.min(Math.abs(a.lat),Math.abs(b.lat))>2.6||a.dist>30}
    const e0=edge.project(-8,-40).s,e1=edge.project(76,22).s
    let c0=-1,c1=-1
    for(let s=e0;s<e1;s+=1){
      const a=edge.at(s),d=edge.dir(s),ry=yawOf(d.dx,d.dz)+Math.PI/2
      if(a.x<14)continue                                  // west of here the street is on the ground
      const free=clear(a.x,a.z)
      if(!free){if(c0<0)c0=s;c1=s}
      // over the open cutting / the mouth only (the wall stands on the cutting's floor)
      const bA=A.project(a.x,a.z),bB=B.project(a.x,a.z)
      const overCut=bA.lat<12&&bB.lat>-12&&bA.dist<30
      if(!overCut)continue
      const lo=free?MARU-.6:MARU+MARU_CLEAR_H+.2
      const st=street(a.x,a.z)
      put(acc,head,boxAt(1.05,st+.2-lo,.7,a.x,(st+.2+lo)/2,a.z,ry))
    }
    if(c0>=0){
      const r0=R.project(edge.at(c0).x,edge.at(c0).z).s-3,r1=R.project(edge.at(c1).x,edge.at(c1).z).s+3
      for(const sec of [[[-SB_EDGE,MARU+MARU_CLEAR_H+.2],[SB_EDGE,MARU+MARU_CLEAR_H+.2]],[[SB_EDGE,MARU+MARU_CLEAR_H+.2],[-SB_EDGE,MARU+MARU_CLEAR_H+.2]]])put(acc,inner,sweep(R,sec as P2[],()=>0,{s0:r0,s1:r1,step:1}))
      for(const sec of [[[SB_EDGE,MARU+MARU_CLEAR_H+.3],[SB_EDGE,MARU-.7]],[[SB_EDGE,MARU-.7],[SB_EDGE,MARU+MARU_CLEAR_H+.3]]])put(acc,inner,sweep(R,sec as P2[],()=>0,{s0:r0,s1:r1,step:1}))
    }
    // the tunnel's side walls under the street (dark concrete), outside both tracks
    for(const [P,off] of [[A,-4.9],[B,4.9]] as [Path,number][]){
      let s0=-1,s1=-1
      // (measured on the wall's own line: the mouth is skewed, so each wall starts at its own s)
      for(let s=0;s<P.len;s+=.5){const a0=P.at(s),a={x:a0.x+a0.dz*off,z:a0.z-a0.dx*off};if(a.x<-20||a.x>70)continue;const r=R.project(a.x,a.z);if(r.lat>-SB_EDGE-.5&&r.lat<SB_EDGE+.5&&r.dist<12){if(s0<0)s0=s;s1=s}}
      if(s0>=0){const secs=[[[off,MARU+MARU_CLEAR_H+.3],[off,MARU-.7]],[[off,MARU-.7],[off,MARU+MARU_CLEAR_H+.3]]];if(off<0)secs.reverse()
        put(acc,inner,sweep(P,secs[0] as P2[],()=>0,{s0,s1:s1+1,step:1}));put(acc,head,sweep(P,secs[1] as P2[],()=>0,{s0,s1:s1+1,step:1,tile:3}))}
    }
    // parapet and guard fence (white posts, two rails, a mesh panel) along the road's south edge
    const fm=mat(0xe2e2dc,{rough:.5,metal:.3}),f=R.offset(-SB_EDGE+.25,1)
    const f0=f.project(-8,-40).s,f1=f.project(76,22).s
    const gy=(s:number)=>{const a=f.at(s);return a.x>-15&&a.x<85?street(a.x,a.z):ground(a.x,a.z)}
    put(acc,head,sweep(f,[[.15,0],[.15,.45],[-.15,.45],[-.15,0],[.15,0]] as P2[],gy,{s0:f0,s1:f1,step:1.5,tile:3}))
    for(const hh of [1.15,.8])put(acc,fm,sweep(f,[[.035,hh-.035],[.035,hh+.035],[-.035,hh+.035],[-.035,hh-.035]] as P2[],gy,{s0:f0,s1:f1,step:1.5,closed:true}))
    for(const a of along(f,2,f0,f1))put(acc,fm,boxAt(.07,.75,.07,a.x,gy(a.s)+.45+.37,a.z))
  }
}

// ---- the Sobu Line: river bridge, viaduct, the green arch over Shoheibashi-dori
function sobuStructures(acc:Acc,m:Mats,L:Lines){
  const A=L.sobuA,B=L.sobuB
  const mid=new Path(A.pts.map(p=>{const q=B.at(B.project(p[0],p[1]).s);return [(p[0]+q.x)/2,(p[1]+q.z)/2] as P2})).smooth(2,3)
  const y=(s:number)=>sobuRail(mid.at(s).x)
  const s0=sx(mid,196),s1=sx(mid,640)
  // deck girders (blue-grey steel plate girders on the river bridge, concrete beyond)
  put(acc,m.blue,sweep(mid,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse() as P2[],y,{s0,s1:sx(mid,262),step:2,tile:3}))
  const as0=sx(mid,ARCH_X-ARCH_HALF),as1=sx(mid,ARCH_X+ARCH_HALF)
  put(acc,m.concDark,sweep(mid,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse() as P2[],y,{s0:sx(mid,262),s1:as0,step:3,tile:3}))
  put(acc,m.concDark,sweep(mid,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse() as P2[],y,{s0:as1,s1,step:3,tile:3}))
  put(acc,m.concDark,sweep(mid,[[3.9,-.6],[3.9,-1.2],[-3.9,-1.2],[-3.9,-.6],[3.9,-.6]].reverse() as P2[],y,{s0:as0,s1:as1,step:3,tile:3}))
  // parapets
  for(const sd of [4.5,-4.5])for(const [q0,q1] of [[s0,as0],[as1,s1]])put(acc,m.concDark,sweep(mid.offset(sd,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse() as P2[],y,{s0:q0,s1:q1,step:3,tile:3}))
  // piers every ~16 m on the viaduct (not in the river)
  for(const a of along(mid,16,sx(mid,262),s1)){
    if(Math.abs(a.x-ARCH_X)<ARCH_HALF+3)continue
    const top=y(a.s)-2.6
    put(acc,m.concDark,boxAt(8,top-3,1.6,a.x,(top+3)/2,a.z,yawOf(a.dx,a.dz)+Math.PI/2))
  }
  // the green arch (松住町架道橋, 1932): a double-track through braced-rib tied arch over the
  // Shoheibashi junction (外堀通り x 昌平橋通り), span 71.96 m, the ribs 8.5 m apart, rail 12.8 m
  // over the road and the top of the ribs 22.4 m (Wikipedia). Each rib is a truss: upper and
  // lower chords (parabolas meeting the tie girders at the ends), verticals and diagonals;
  // vertical hangers down to the tie girders; lateral X bracing and struts between the ribs
  // above the wires, portal struts; stone-faced abutment piers at the ends.
  {
    const sc=sx(mid,ARCH_X),half=ARCH_HALF,R=y(sc),HW=4.25
    const a0=mid.at(sc-half),a1=mid.at(sc+half)
    const ux=(a1.x-a0.x)/(2*half),uz=(a1.z-a0.z)/(2*half),nx=uz,nz=-ux   // along, left
    const P=(t:number,l:number,h:number)=>new T.Vector3(a0.x+ux*2*half*t+nx*l,R+h,a0.z+uz*2*half*t+nz*l)
    const side=new T.Vector3(nx,0,nz)
    const g=m.archGreen
    const pb=(t:number)=>4*t*(1-t)
    const lowH=(t:number)=>.4+6.3*pb(t),upH=(t:number)=>.4+1.5+7.6*pb(t)
    const N=16
    for(const l of [HW,-HW]){
      // tie girder: a deep plate girder, top 1.2 m over the rail, with stiffeners
      put(acc,g,beam(P(-.012,l,-.8),P(1.012,l,-.8),.6,2.4,side))
      put(acc,g,beam(P(-.012,l,.42),P(1.012,l,.42),.85,.1,side))
      for(let k=0;k<=N*2;k++){const t=k/(N*2);put(acc,g,beam(P(t,l+Math.sign(l)*.33,-1.95),P(t,l+Math.sign(l)*.33,.35),.12,.08,side))}
      for(let k=0;k<N;k++){
        const t0=k/N,t1=(k+1)/N
        put(acc,g,beam(P(t0,l,upH(t0)),P(t1,l,upH(t1)),.62,.62,side))
        put(acc,g,beam(P(t0,l,lowH(t0)),P(t1,l,lowH(t1)),.58,.55,side))
        // diagonal (Warren, alternating) and the next vertical
        const [ta,tb]=k%2?[t0,t1]:[t1,t0]
        put(acc,g,beam(P(ta,l,upH(ta)-.2),P(tb,l,lowH(tb)+.2),.32,.22,side))
        if(k>0)put(acc,g,beam(P(t0,l,lowH(t0)),P(t0,l,upH(t0)),.36,.26,side))
        // hanger from the lower chord down to the tie
        if(k>0)put(acc,g,beam(P(t0,l,.45),P(t0,l,lowH(t0)-.2),.22,.18,side))
      }
      // the end posts: the rib springs from a heavy shoe on the girder
      for(const t of [0,1])put(acc,g,beam(P(t,l,-.6),P(t,l,upH(t)+.3),.8,.9,side))
    }
    // lateral bracing between the ribs where they clear the wires (lower chord above 5.6 m)
    for(let k=1;k<N;k++){
      const t0=k/N,t1=(k+1)/N
      if(lowH(t0)<5.6)continue
      put(acc,g,beam(P(t0,HW,upH(t0)),P(t0,-HW,upH(t0)),.4,.45,side.clone().set(ux,0,uz)))
      put(acc,g,beam(P(t0,HW,lowH(t0)),P(t0,-HW,lowH(t0)),.3,.35,side.clone().set(ux,0,uz)))
      if(lowH(t1)>=5.6){
        put(acc,g,beam(P(t0,HW,upH(t0)),P(t1,-HW,upH(t1)),.2,.18,side.clone().set(ux,0,uz)))
        put(acc,g,beam(P(t0,-HW,upH(t0)),P(t1,HW,upH(t1)),.2,.18,side.clone().set(ux,0,uz)))
      }else{
        // portal: a deep strut with knee braces down the ribs at the last braced panel point
      }
    }
    for(const t of [3/N,1-3/N]){
      const d=new T.Vector3(ux,0,uz)
      put(acc,g,beam(P(t,HW,lowH(t)-.6),P(t,-HW,lowH(t)-.6),.35,1.1,d))
      for(const l of [HW,-HW])put(acc,g,beam(P(t,l,lowH(t)-2.2),P(t,l-Math.sign(l)*1.6,lowH(t)-.6),.25,.2,d))
    }
    // floor beams under the deck between the girders
    for(let k=0;k<=N;k++){const t=k/N;put(acc,g,beam(P(t,HW,-1.4),P(t,-HW,-1.4),.3,1.0,new T.Vector3(ux,0,uz)))}
    // abutment piers at both ends: stone-faced, down to the street, with a cornice
    const stone=concrete('#8f877b',false)
    for(const [t,o] of [[0,-1],[1,1]] as [number,number][]){
      const c=P(t,0,0),ry=yawOf(ux,uz)+Math.PI/2
      const bx=c.x+ux*o*1.6,bz=c.z+uz*o*1.6
      put(acc,stone,boxAt(11.2,R-2.6,4.4,bx,(R-2.6)/2,bz,ry))
      put(acc,stone,boxAt(11.8,.5,5,bx,R-2.6+.1,bz,ry))
    }
  }
  // tracks
  for(const P of [A,B])track(acc,m,P,sx(P,60),sx(P,640),s=>sobuRail(P.at(s).x),{detail:true})
  // the viaduct climbing from the station to the river bridge: a deck girder on piers
  {
    const v0=sx(mid,70),v1=sx(mid,196)
    put(acc,m.concDark,sweep(mid,[[4.4,-.6],[4.4,-1.7],[-4.4,-1.7],[-4.4,-.6],[4.4,-.6]].reverse() as P2[],y,{s0:v0,s1:v1,step:2,tile:3}))
    for(const sd of [4.5,-4.5])put(acc,m.concDark,sweep(mid.offset(sd,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse() as P2[],y,{s0:v0,s1:v1,step:3,tile:3}))
    for(const a of along(mid,14,v0+10,v1-4)){const top=y(a.s)-1.7,bot=jrRail(a.x)-1;if(top-bot>.5)put(acc,m.concDark,boxAt(1.4,top-bot,1.4,a.x,(top+bot)/2,a.z))}
  }
}

// ---- Chuo Line brick viaduct toward Manseibashi (from the street up to the tracks)
// A wall with an arched opening, as geometry: width w, height h; opening ow x oh with a
// round head of radius r; extruded by depth (centred), in a local frame (x across, y up).
function archGeo(w:number,h:number,ow:number,spring:number,rise:number,depth:number,tile=1.5){
  const c=ow/2,R=(c*c+rise*rise)/(2*rise),cy=spring+rise-R
  const sh=new T.Shape()
  sh.moveTo(-w/2,0);sh.lineTo(-ow/2,0);sh.lineTo(-ow/2,spring)
  sh.absarc(0,cy,R,Math.atan2(spring-cy,-c),Math.atan2(spring-cy,c),true)
  sh.lineTo(ow/2,0);sh.lineTo(w/2,0);sh.lineTo(w/2,h);sh.lineTo(-w/2,h);sh.closePath()
  const g=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false,curveSegments:12})
  g.translate(0,0,-depth/2)
  const p=g.attributes.position,uv=g.attributes.uv,n=g.attributes.normal
  for(let i=0;i<p.count;i++){const az=Math.abs(n.getZ(i));uv.setXY(i,(az>.5?p.getX(i):p.getX(i)+p.getZ(i))/tile,p.getY(i)/tile)}
  return g
}
const place=(g:T.BufferGeometry,x:number,y:number,z:number,ry:number)=>{g.rotateY(ry);g.translate(x,y,z);return g}

// ---- the Chuo Line's red-brick arch viaduct (1912) along the south bank toward Manseibashi:
// bays of round arches between pilasters, stone imposts and a cornice, the arches filled in.
function chuoViaduct(acc:Acc,m:Mats,L:Lines,ground:(x:number,z:number)=>number){
  const mid=new Path(L.chuoN.pts.map(p=>{const q=L.chuoS.at(L.chuoS.project(p[0],p[1]).s);return [(p[0]+q.x)/2,(p[1]+q.z)/2] as P2})).smooth(2,3)
  const y=(s:number)=>jrRail(mid.at(s).x)
  const s0=sx(mid,300),s1=sx(mid,560)
  const stone=concrete('#9a9286',false),infill=mat(0x2b2622,{rough:.8})
  // the deck: a brick box under the tracks (seen from above and at the ends)
  put(acc,m.brick,sweep(mid,[[5.2,-.4],[5.2,-1.2],[-5.2,-1.2],[-5.2,-.4],[5.2,-.4]].reverse() as P2[],y,{s0,s1,step:3,tile:4}))
  const bay=10.5
  for(const a of along(mid,bay,s0+bay/2,s1-bay/2)){
    const top=y(a.s)-1.2,base=Math.min(ground(a.x,a.z),top-4)-.3,h=top-base
    const ry=yawOf(a.dx,a.dz)+Math.PI/2   // the face's local x runs along the viaduct
    for(const sd of [5.3,-5.3]){
      const cx=a.x+a.dz*sd,cz=a.z-a.dx*sd
      put(acc,m.brick,place(archGeo(bay,h,7.2,Math.min(h-1,5.4)-3.6,3.6,.9),cx,base,cz,ry))
      put(acc,infill,place(new T.BoxGeometry(7.2,Math.min(h-1,5.4),.2),cx-a.dz*Math.sign(sd)*.6,base+Math.min(h-1,5.4)/2,cz+a.dx*Math.sign(sd)*.6,ry))
      // pilaster, impost band, cornice
      put(acc,m.brick,place(new T.BoxGeometry(1.2,h,.5),cx+a.dx*bay/2+a.dz*Math.sign(sd)*.35,base+h/2,cz+a.dz*bay/2-a.dx*Math.sign(sd)*.35,ry))
      put(acc,stone,place(new T.BoxGeometry(bay,.25,1.1),cx,base+Math.min(h-1,5.4)-3.6,cz,ry))
      put(acc,stone,place(new T.BoxGeometry(bay,.4,1.3),cx,top-.1,cz,ry))
    }
  }
}

// ---- Shohei-bashi (昌平橋, 1928): a low concrete arch faced in stone carrying the
// Shoheibashi-dori over the river, from the OSM bridge outline; and two small steel bridges
// beside it (OSM man_made=bridge, unnamed).
function shoheiBashi(acc:Acc,m:Mats,L:Lines){
  const poly:P2[]=[[299,136],[289,158],[293,162],[301,168],[304,170],[314,147],[311,144],[303,139]]
  let cx=0,cz=0;for(const p of poly){cx+=p[0];cz+=p[1]}cx/=poly.length;cz/=poly.length
  // axis: across the river (north -> south)
  const ax=-10/26,az=24/26,nx=az,nz=-ax
  const deck=4.9,len=34,wid=15
  const ry=Math.atan2(ax,az)
  const stone=concrete('#8a8172',false),granite=concrete('#a39b8e',false)
  const at=(u:number,v:number)=>({x:cx+ax*u+nx*v,z:cz+az*u+nz*v})
  // deck slab and road
  const c=at(0,0)
  put(acc,stone,place(new T.BoxGeometry(wid,1.1,len),c.x,deck-.6,c.z,ry))
  put(acc,mat(0xdcdad4,{map:'asphalt_02',rough:.9}),place(new T.BoxGeometry(wid-5,.12,len),c.x,deck,c.z,ry))
  // the arch barrel: span over the water, springing just above it
  const span=24,rise=2.6,spring=WATER+.4
  for(const sd of [-1,1]){
    const v=sd*(wid/2-.3),q=at(0,v)
    // spandrel face with the arched opening
    put(acc,stone,place(archGeo(span+6,deck-.1-(WATER-.5),span,spring-(WATER-.5),rise,.6,1.2),q.x,WATER-.5,q.z,ry+Math.PI/2))
    // voussoir ring, a band of lighter granite around the opening
    for(let k=0;k<=14;k++){
      const t=k/14,u=-span/2+span*t,yy=spring+rise*(1-Math.pow(2*t-1,2))
      const p=at(u,v+sd*.05)
      put(acc,granite,place(new T.BoxGeometry(.65,.5,1.9),p.x,yy+.25,p.z,ry))
    }
    // balustrade: posts and a rail, granite
    for(let u=-len/2+.6;u<=len/2-.6;u+=1.1){const p=at(u,v);put(acc,granite,place(new T.BoxGeometry(.3,.8,.3),p.x,deck+.4,p.z,ry))}
    {const p=at(0,v);put(acc,granite,place(new T.BoxGeometry(.4,.22,len),p.x,deck+.9,p.z,ry))}
    for(const u of [-len/2+1,len/2-1]){const p=at(u,v);put(acc,granite,place(new T.BoxGeometry(1,1.5,1),p.x,deck+.75,p.z,ry));
      const lp=new T.CylinderGeometry(.07,.1,3.4,8);lp.translate(p.x,deck+1.5+1.7,p.z);put(acc,m.steel,lp)}
  }
  // the barrel soffit (seen in the reflection)
  {
    const pos:number[]=[],idx:number[]=[],n=16
    for(let i=0;i<=n;i++){const t=i/n,u=-span/2+span*t,yy=spring+rise*(1-Math.pow(2*t-1,2))
      for(const v of [-wid/2+.3,wid/2-.3]){const p=at(u,v);pos.push(p.x,yy,p.z)}}
    for(let i=0;i<n;i++){const a2=i*2;idx.push(a2,a2+2,a2+1,a2+1,a2+2,a2+3)}
    const g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute(pos,3));g2.setIndex(idx);g2.computeVertexNormals()
    if(g2.attributes.normal.getY(0)>0){g2.setIndex(idx.map((_,j)=>idx[j-(j%3)+[0,2,1][j%3]]));g2.computeVertexNormals()}
    put(acc,stone,g2.toNonIndexed())
  }
  // two narrow steel bridges (pipes and a walkway) either side
  for(const [p0,p1] of [[[290,131],[283,154]],[[318,149],[309,175]]] as [P2,P2][]){
    const L2=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),mx=(p0[0]+p1[0])/2,mz=(p0[1]+p1[1])/2,r2=Math.atan2(p1[0]-p0[0],p1[1]-p0[1])
    put(acc,m.blue,place(new T.BoxGeometry(2.6,1.1,L2+4),mx,4.2,mz,r2))
    for(const sd of [-1.2,1.2]){const g2=new T.CylinderGeometry(.35,.35,L2+4,10);g2.rotateX(Math.PI/2);put(acc,m.galv,place(g2,mx+Math.cos(r2)*sd,5.1,mz-Math.sin(r2)*sd,r2))}
  }
}

// ---- the station's small buildings seen across the tracks (the photo, right half):
// (1) the white weatherboarded building on the south island platform by Hijiri-bashi: a tall box
// whose pediment faces north across the tracks, toward the river and the bridge (the photo looks
// almost straight at it): white horizontal boards with pilasters at the corners and the middle, a projecting belt
// course two thirds up, a closed pediment under white rake boards, a grey sheet roof with a short
// overhang, and a plainer grey ground storey (mostly behind the near canopy) with a beige panel.
// (2) the signal cabin at the east end of the near island platform, between its two tracks: two
// storeys of white rendered walls gone grimy, a flat roof slab, a band of windows above a hood,
// air conditioners; (3) a lower cabin with a wide flat roof on the east end of the far platform.
function stationBuildings(acc:Acc,m:Mats,L:Lines){
  // local frame: +z along the tracks (east), +x across them (toward the river)
  const frameAt=(cx:number,cz:number,ry:number)=>(mm:T.Material,g:T.BufferGeometry,lx:number,ly:number,lz:number,uvTile=0)=>{
    g.translate(lx,ly,lz);place(g,cx,0,cz,ry);if(uvTile)worldUV(g,uvTile);put(acc,mm,g)}
  const trackDir=(P:Path,x:number)=>{const d=P.dir(sx(P,x));return yawOf(d.dx,d.dz)}
  const mid=(A:Path,B:Path,x:number)=>{const a=A.at(sx(A,x)),b=B.at(sx(B,x));return {x:(a.x+b.x)/2,z:(a.z+b.z)/2,gap:Math.hypot(b.x-a.x,b.z-a.z)}}
  const trim=mat(0xeeece5,{rough:.7})
  const grime=(tone:string,seed:number)=>canvasMat(128,128,(c,w,h)=>{c.fillStyle=tone;c.fillRect(0,0,w,h);paintPatina(c,w,h,{streaks:1.1,stains:.7,rust:.35,seed})},{repeat:true,rough:.85})
  const glass=mat(0x1c2226,{rough:.15,metal:.4})
  {
    const c=mid(L.sobuB,L.chuoS,45),ry=trackDir(L.chuoS,45)+Math.PI/2,B=frameAt(c.x,c.z,ry)   // (turned: here +z points across the tracks toward the river and the camera)
    // boards about 39 cm (the photo: nine boards between the eaves and the belt)
    const board=canvasMat(128,128,(c2,w,h)=>{c2.fillStyle='#e9e7e0';c2.fillRect(0,0,w,h)
      for(let y=0;y<h;y+=16){c2.fillStyle='rgba(0,0,0,.22)';c2.fillRect(0,y,w,1.6);c2.fillStyle='rgba(0,0,0,.06)';c2.fillRect(0,y+1.6,w,3);c2.fillStyle='rgba(255,255,255,.3)';c2.fillRect(0,y+5,w,1)}
      paintPatina(c2,w,h,{streaks:.5,stains:.3,seed:91})},{repeat:true,rough:.85})
    const lower=grime('#c9c7c0',92),panel=mat(0xcbb688,{rough:.8}),roof=siding('#7d7f7c',10,{roof:true})
    const GD=8,GW=5.6,H=9.2,BELT=5.8,RISE=1.8,y0=PLAT
    const bU=new T.BoxGeometry(GD,H-BELT,GW);{const p=bU.attributes.position,uv=bU.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+p.getZ(i))/4.2,(p.getY(i)+H-BELT)/3.1*1.6)}
    B(board,bU,0,y0+(H+BELT)/2,0)
    B(lower,new T.BoxGeometry(GD-.1,BELT,GW-.1),0,y0+BELT/2,0,3)
    // belt course and eaves cornice all round, white
    B(trim,new T.BoxGeometry(GD+.3,.32,GW+.3),0,y0+BELT,0)
    B(trim,new T.BoxGeometry(GD+.24,.22,GW+.24),0,y0+H-.05,0)
    // pilasters: the corners all round, the middle of the gable ends
    for(const sx2 of [-1,1])for(const sz of [-1,1])B(trim,new T.BoxGeometry(.32,H-BELT,.32),sx2*(GD/2-.1),y0+(H+BELT)/2,sz*(GW/2-.1))
    for(const sz of [-1,1])B(trim,new T.BoxGeometry(.26,H-BELT,.1),0,y0+(H+BELT)/2,sz*(GW/2+.04))
    // the pediments (boards, wound to face out) under white rake boards
    const sl=Math.atan2(RISE,GD/2),rl=Math.hypot(RISE,GD/2)
    for(const sz of [-1,1]){const e=sz*GW/2,a=GD/2
      const gp=sz>0?[-a,0,e, a,0,e, 0,RISE,e]:[a,0,e, -a,0,e, 0,RISE,e]
      const g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute(gp,3));g2.computeVertexNormals()
      g2.setAttribute('uv',new T.Float32BufferAttribute([0,0,GD/4.2,0,GD/8.4,RISE/3.1*1.6],2));B(board,g2,0,y0+H,0)
      for(const sd of [-1,1]){const r=new T.BoxGeometry(rl+.35,.3,.16);r.rotateZ(-sd*sl);B(trim,r,sd*GD/4,y0+H+RISE/2+.12,e+sz*.1)}
      B(trim,new T.BoxGeometry(.24,RISE-.3,.06),0,y0+H+(RISE-.3)/2,e+sz*.03)}
    // the roof: two grey sheets, 45 cm beyond the gables and the eaves
    for(const sd of [-1,1]){const r=new T.BoxGeometry(rl+.45,.09,GW+.9);r.translate(sd*(rl+.45)/2,0,0);r.rotateZ(-sd*sl);worldUV(r,2);B(roof,r,0,y0+H+RISE+.2,0)}
    B(trim,new T.BoxGeometry(.18,.16,GW+.95),0,y0+H+RISE+.25,0)
    // the beige panel and a door on the west ground storey, a few dark vents on the sides
    B(panel,new T.BoxGeometry(1.1,1.7,.05),-GD/2+1.5,y0+BELT-1.5,GW/2+.03)
    B(glass,new T.BoxGeometry(1,2.1,.05),GD/2-1.6,y0+1.05,GW/2+.03)
    for(const sx2 of [-1,1])B(glass,new T.BoxGeometry(.05,.5,.9),sx2*(GD/2+.03),y0+BELT-1.2,0)
  }
  // the signal cabin between the near platform's tracks, past its east end
  {
    const X=70,c=mid(L.chuoN,L.sobuA,X),ry=trackDir(L.chuoN,X),B=frameAt(c.x,c.z,ry),y0=jrRail(X)-.25
    const W=Math.max(3.2,Math.min(5.2,c.gap-3.6)),D=8,F1=2.9,F2=2.8,wall=grime('#dbd8cf',93),dark=grime('#8f8d88',94)
    B(wall,new T.BoxGeometry(W,F1+F2,D),0,y0+(F1+F2)/2,0,2.5)
    // the roof slab with its overhang, a darker parapet edge
    B(wall,new T.BoxGeometry(W+.9,.28,D+.9),0,y0+F1+F2+.14,0,2.5)
    B(dark,new T.BoxGeometry(W+.94,.1,D+.94),0,y0+F1+F2+.02,0,2.5)
    // the upper floor's window band on the river side and both ends, white mullions every 1.1 m
    const wy=y0+F1+1.55
    B(glass,new T.BoxGeometry(.06,1.3,D-1),W/2+.02,wy,0)
    for(const sz of [-1,1])B(glass,new T.BoxGeometry(W-.8,1.3,.06),0,wy,sz*(D/2+.02))
    for(let z=-D/2+.5;z<=D/2-.5+1e-6;z+=1.1)B(trim,new T.BoxGeometry(.1,1.32,.1),W/2+.04,wy,z)
    for(const sz of [-1,1])for(let x=-W/2+.4;x<=W/2-.4+1e-6;x+=1.1)B(trim,new T.BoxGeometry(.1,1.32,.1),x,wy,sz*(D/2+.04))
    // the hood over the lower floor (a thin slab out 60 cm), the lower floor's door and windows
    B(wall,new T.BoxGeometry(W+1.2,.14,D+1.2),0,y0+F1,0,2.5)
    B(glass,new T.BoxGeometry(.06,1.1,1.8),W/2+.02,y0+1.7,-1.6)
    B(glass,new T.BoxGeometry(.06,1.1,1.2),W/2+.02,y0+1.7,1.4)
    B(dark,new T.BoxGeometry(.9,2.05,.06),-W/2+1.1,y0+1.03,-D/2-.03)
    B(glass,new T.BoxGeometry(1.2,.9,.06),W/2-1.1,y0+1.8,-D/2-.03)
    // air conditioners on the river side and on the roof
    for(const z of [-3.2,.1])B(m.galv,new T.BoxGeometry(.32,.6,.85),W/2+.2,y0+.5+(z>0?F1+.2:0),z,1)
    for(const z of [-2,1.5])B(m.galv,new T.BoxGeometry(.8,.65,1),-W/4,y0+F1+F2+.6,z,1)
  }
  // the lower cabin on the far platform's east end: one storey under a wide flat roof
  {
    const X=58,c=mid(L.sobuB,L.chuoS,X),ry=trackDir(L.chuoS,X),B=frameAt(c.x,c.z,ry),y0=PLAT
    const W=Math.max(2.6,Math.min(4,c.gap-4.4)),D=7,Hh=3.4,wall=grime('#d8d5cc',95)
    B(wall,new T.BoxGeometry(W,Hh,D),0,y0+Hh/2,0,2.5)
    B(wall,new T.BoxGeometry(W+1.4,.3,D+1.6),0,y0+Hh+.15,0,2.5)
    B(glass,new T.BoxGeometry(.06,1.2,D-1.4),W/2+.02,y0+1.9,0)
    for(let z=-D/2+.7;z<=D/2-.7+1e-6;z+=1.4)B(trim,new T.BoxGeometry(.1,1.22,.1),W/2+.04,y0+1.9,z)
    B(glass,new T.BoxGeometry(W-.8,1.2,.06),0,y0+1.9,-D/2-.02)
  }
}

export function buildRail(L:Lines,ground:(x:number,z:number)=>number){
  const g=new T.Group(),acc:Acc=new Map(),m=M()
  const jr=(P:Path)=>(s:number)=>jrRail(P.at(s).x)
  // JR tracks: from west of the station to the viaduct
  for(const P of [L.chuoN,L.chuoS]){
    track(acc,m,P,sx(P,-140),sx(P,560),jr(P),{detail:true})
  }
  for(const P of [L.sobuA,L.sobuB])track(acc,m,P,sx(P,-140),sx(P,62),jr(P))
  platforms(acc,m,L,g)
  stationBuildings(acc,m,L)
  catenary(acc,m,[L.chuoN,L.sobuA,L.sobuB,L.chuoS],sx(L.chuoN,-130),sx(L.chuoN,62),x=>jrRail(x),48,L.chuoN,'beam')
  catenary(acc,m,[L.chuoN,L.chuoS],sx(L.chuoN,100),sx(L.chuoN,520),x=>jrRail(x),50,L.chuoN,'beam')
  catenary(acc,m,[L.sobuA,L.sobuB],sx(L.sobuA,100),sx(L.sobuA,600),sobuY,50,L.sobuA,'beam')
  marunouchi(acc,m,L,ground)
  sobuStructures(acc,m,L)
  chuoViaduct(acc,m,L,ground)
  shoheiBashi(acc,m,L)
  // the railing along the top of the south revetment (JR side): dark green steel posts and
  // rails on a concrete kerb, and round steel catenary poles with their feet on the wall top
  {
    const SB=southBatter(L),f=L.riverS.offset(s=>-(SB(s)+.3),1),s0=f.project(-30,8).s,s1=f.project(210,110).s
    const green=mat(0x3d4b44,{rough:.6,metal:.35})
    const yy=(s:number)=>jrRail(f.at(s).x)-.55
    put(acc,m.concDark,sweep(f,[[.2,0],[.2,.35],[-.2,.35],[-.2,0]],yy,{s0,s1,step:3,tile:2}))
    for(const h of [1.15,.75])put(acc,green,sweep(f,[[.03,h-.03],[.03,h+.03],[-.03,h+.03],[-.03,h-.03]],yy,{s0,s1,step:3}))
    for(const a of along(f,1.8,s0,s1))put(acc,green,boxAt(.05,1.15,.05,a.x,yy(a.s)+.35+.4,a.z))
    // poles every ~45 m with a bracket arm over the river-side track
    const pole=mat(0x8c908f,{rough:.45,metal:.55})
    for(const a of along(f,44,s0+10,s1)){
      const y0=yy(a.s)
      const p=new T.CylinderGeometry(.16,.2,8.6,10);p.translate(a.x,y0+4.3,a.z);put(acc,pole,p)
      put(acc,m.concDark,boxAt(.9,.6,.9,a.x,y0+.2,a.z))
      const t=L.chuoN.at(L.chuoN.project(a.x,a.z).s)
      put(acc,pole,tube(new T.Vector3(a.x,y0+7.2,a.z),new T.Vector3(t.x,y0+7.2,t.z),.06,6))
      put(acc,pole,tube(new T.Vector3(a.x,y0+5.8,a.z),new T.Vector3(t.x,y0+7.1,t.z),.04,5))
      put(acc,m.galv,boxAt(.5,.5,.4,a.x,y0+2.2,a.z))   // a small equipment box
    }
  }
  for(const [mm,list] of acc)mergeInto(g,mm,list,800)
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  void vnoise;void WATER
  return g
}
