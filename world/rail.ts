// The railways on the OSM lines: JR Chuo (rapid) and Chuo-Sobu (local) through
// Ochanomizu station on the south bank, the Marunouchi Line's open-air crossing of the
// river, the Sobu Line's river bridge, viaduct and the green arch (松住町架道橋), and the
// Chuo Line's brick viaduct toward Manseibashi. Catenary, platforms, canopies, fences.
import * as T from 'three'
import { Path, sweep, along, type P2 } from './path'
import type { Lines } from './osm'
import { mergeInto, jrRail, MARU, MARU_PORTAL_N, MARU_PORTAL_S, vnoise } from './canyon'
import { PLAT, WATER } from './frame'
import { mat, concrete, canvasMat, random, paintPatina, paintedSteel, walkedAsphalt } from '../scene/kit'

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

// ---- materials
const M=()=>({
  ballast:mat(0x6f6458,{map:'ballast_light',rough:.95}),
  ballastDark:mat(0x4a423b,{map:'ballast',rough:.95}),
  sleeper:concrete('#6d6760',false),
  rail:mat(0x5d3a28,{rough:.8,metal:.3}),
  head:mat(0xb8b6b0,{rough:.25,metal:.9}),
  steel:paintedSteel('#7c8480'),
  galv:mat(0x8e9493,{rough:.5,metal:.6}),
  wire:mat(0x2a2622,{rough:.5,metal:.6}),
  copper:mat(0x5b4a38,{rough:.45,metal:.7}),
  insul:mat(0x6b4a3a,{rough:.4}),
  fence:mat(0x6c706c,{rough:.6,metal:.4}),
  conc:concrete('#a19d95'),
  concDark:concrete('#7c7871',false),
  girder:canvasMat(256,256,(c,w,h)=>{c.fillStyle='#c9c8c0';c.fillRect(0,0,w,h);paintPatina(c,w,h,{stains:1.5,streaks:2.2,rust:.6,seed:71})
    for(let y=0;y<h;y+=64){c.fillStyle='rgba(60,55,50,.18)';c.fillRect(0,y,w,2)}},{repeat:true,rough:.7}),
  green:canvasMat(128,128,(c,w,h)=>{c.fillStyle='#3e7a55';c.fillRect(0,0,w,h);paintPatina(c,w,h,{stains:1,rust:.8,streaks:.8,seed:13})},{repeat:true,rough:.6,metal:.2}),
  blue:canvasMat(128,128,(c,w,h)=>{c.fillStyle='#4f6b80';c.fillRect(0,0,w,h);paintPatina(c,w,h,{stains:1,rust:1.2,streaks:1,seed:19})},{repeat:true,rough:.65,metal:.2}),
  brick:canvasMat(256,256,(c,w,h)=>{
    const r=random(33);c.fillStyle='#5b3a2e';c.fillRect(0,0,w,h)
    for(let y=0;y<16;y++)for(let x=-1;x<9;x++){const v=r();c.fillStyle=`rgb(${120+v*50|0},${62+v*30|0},${48+v*20|0})`;c.fillRect(x*32+(y%2)*16+1,y*16+1,30,14)}
    paintPatina(c,w,h,{stains:2.5,streaks:2,seed:35})},{repeat:true,rough:.9}),
  asphalt:walkedAsphalt('#c7bfb0'),
  platSide:concrete('#8d8981'),
  white:mat(0xcfccc3,{rough:.85}),
  yellow:mat(0xc9a23c,{rough:.8}),
  canopyRoof:mat(0x9a9892,{rough:.6,metal:.3}),
  canopyUnder:mat(0xd9d6cc,{rough:.8}),
  column:mat(0xb89b48,{rough:.6,metal:.2}),
  lamp:(()=>{const m=mat(0xfffbef,{emissive:0xfff4dc,glow:1.6,rough:.5});m.userData.clean=true;return m})(),
  red:mat(0x9a3b2c,{rough:.7}),
  dark:mat(0x0c0d0e,{rough:.95}),
})
type Mats=ReturnType<typeof M>

// ---- a track: ballast, sleepers, rails; `y(s)` = rail top.
function track(acc:Acc,m:Mats,p:Path,s0:number,s1:number,y:(s:number)=>number,o:{ballast?:boolean,sleepers?:boolean,third?:number,detail?:boolean}={}){
  if(o.ballast!==false)put(acc,m.ballast,sweep(p,[[2.2,-.85],[1.45,-.33],[-1.45,-.33],[-2.2,-.85]],y,{s0,s1,step:3,tile:3}))
  const near=o.detail!==false
  if(o.sleepers!==false&&near){
    for(const a of along(p,.62,s0+.3,s1)){
      const g=boxAt(2.0,.16,.24,a.x,y(a.s)-.24,a.z,yawOf(a.dx,a.dz)+Math.PI/2)
      put(acc,m.sleeper,g)
    }
  }
  for(const sd of [.5335,-.5335]){
    put(acc,m.rail,sweep(p,([[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]] as P2[]).map(([l,h])=>[l+sd,h] as P2),y,{s0,s1,step:4,tile:4}))
    put(acc,m.head,sweep(p,([[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]] as P2[]).map(([l,h])=>[l+sd,h] as P2),y,{s0,s1,step:4,tile:4,closed:false}))
  }
  if(o.third)   // Marunouchi third rail on its insulators, with the guard board
    put(acc,m.steel,sweep(p,([[.05,-.02],[.05,.12],[-.05,.12],[-.05,-.02]] as P2[]).map(([l,h])=>[l+o.third!,h] as P2),y,{s0,s1,step:4}))
}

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
    for(const l of [lo,hi]){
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
    g.add(new T.Mesh(keep(top,true),m.asphalt));g.add(new T.Mesh(keep(side,false),m.platSide))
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
    // canopy: columns on the centre line, a shallow roof, lamps under it
    const cu0=u0+4,cu1=Math.min(u1-4,u0+150)
    for(let u=cu0;u<=cu1;u+=9){
      const c=at(u,(v0+v1)/2)
      put(acc,m.column,boxAt(.3,3.4,.3,c.x,PLAT+1.7,c.z,ry))
      put(acc,m.steel,boxAt(w-.6,.25,.2,c.x,PLAT+3.35,c.z,ry))
      // bench and a vending-machine-like box every other bay (no brands)
      if(Math.round(u/9)%3===0){const b=at(u+3,(v0+v1)/2);put(acc,m.red,boxAt(.5,.45,1.8,b.x,PLAT+.23,b.z,ry))}
    }
    const c=at((cu0+cu1)/2,(v0+v1)/2)
    put(acc,m.canopyRoof,boxAt(w-.2,.12,cu1-cu0+3,c.x,PLAT+3.6,c.z,ry,0,0))
    put(acc,m.canopyUnder,boxAt(w-.4,.04,cu1-cu0+2.8,c.x,PLAT+3.48,c.z,ry))
    for(let u=cu0;u<=cu1;u+=4.5)for(const v of [-w*.22,w*.22]){const q=at(u,(v0+v1)/2+v);put(acc,m.lamp,boxAt(.12,.05,1.2,q.x,PLAT+3.42,q.z,ry))}
    void ax
  }
}

// ---- Marunouchi Line structures
function marunouchi(acc:Acc,m:Mats,L:Lines){
  const A=L.maruA,B=L.maruB
  // the open section between the portals
  const a0=sx(A,MARU_PORTAL_N),a1=sx(A,MARU_PORTAL_S),b0=sx(B,MARU_PORTAL_N),b1=sx(B,MARU_PORTAL_S+4)
  // the bridge span: where the track is over the water
  const mid=new Path(A.pts.map((p,i)=>{const q=B.at(B.project(p[0],p[1]).s);void i;return [(p[0]+q.x)/2,(p[1]+q.z)/2] as P2})).smooth(1.5,3)
  const onBridge=(x:number,z:number)=>{const n=L.riverN.project(x,z),s=L.riverS.project(x,z);return n.lat<.5&&s.lat>-.5}
  const y=()=>MARU
  // decks: ballast on the bank, the bridge has its own deck
  for(const [P,s0,s1] of [[A,a0,a1],[B,b0,b1]] as [Path,number,number][]){
    track(acc,m,P,s0,s1,y,{third:-1.25})
  }
  // bridge: from the north to the south revetment, along the mid line
  let m0=-1,m1=-1
  for(let s=0;s<mid.len;s+=.5){const a=mid.at(s);if(onBridge(a.x,a.z)){if(m0<0)m0=s;m1=s}}
  m0-=2.5;m1+=2.5
  // the pale grey box girder (both sides) and the deck slab
  put(acc,m.girder,sweep(mid,[[4.3,-.55],[4.3,-2.4],[3.4,-2.9],[-3.4,-2.9],[-4.3,-2.4],[-4.3,-.55],[4.3,-.55]].reverse() as P2[],()=>MARU,{s0:m0,s1:m1,step:1.5,tile:3}))
  put(acc,m.girder,sweep(mid,[[4.45,-.4],[4.45,-.6],[-4.45,-.6],[-4.45,-.4],[4.45,-.4]].reverse() as P2[],()=>MARU,{s0:m0,s1:m1,step:2,tile:3}))
  // end caps of the box
  for(const s of [m0,m1]){const a=mid.at(s),d=mid.dir(s);put(acc,m.girder,boxAt(8.6,2.4,.3,a.x,MARU-1.7,a.z,yawOf(d.dx,d.dz)+Math.PI/2))}
  // abutments down to the water
  for(const s of [m0+.8,m1-.8]){const a=mid.at(s),d=mid.dir(s);put(acc,m.concDark,boxAt(9.5,MARU-2.9-WATER+1.5,2.2,a.x,(MARU-2.9+WATER-1.5)/2,a.z,yawOf(d.dx,d.dz)+Math.PI/2))}
  // handrails and posts along both sides of the open section, a cable trough
  for(const sd of [4.5,-4.5]){
    const rail=mid.offset(sd,1)
    const r0=rail.project(mid.at(m0-25).x,mid.at(m0-25).z).s,r1=rail.project(mid.at(m1).x,mid.at(m1).z).s
    for(const h of [1.05,.55])put(acc,m.fence,sweep(rail,[[.025,h-.025],[.025,h+.025],[-.025,h+.025],[-.025,h-.025]] as P2[],y,{s0:r0,s1:r1,step:3,closed:true}))
    for(const a of along(rail,2.0,r0,r1))put(acc,m.fence,boxAt(.05,1.1,.05,a.x,MARU+.55-.4,a.z))
    put(acc,m.concDark,sweep(rail,[[.25,-.4],[.25,0],[-.25,0],[-.25,-.4]] as P2[],()=>MARU-.35,{s0:r0,s1:r1,step:3}))
  }
  // the south portal: a concrete headwall in the revetment over the tunnel mouth
  {
    const a=mid.at(sx(mid,MARU_PORTAL_S-1)),d=mid.dir(sx(mid,MARU_PORTAL_S-1)),ry=yawOf(d.dx,d.dz)
    const nx=d.dz,nz=-d.dx
    const head=concrete('#8a867e')
    // two side walls of the mouth and the lintel; behind, a black box
    for(const l of [4.9,-4.9])put(acc,head,boxAt(1.2,5.4,3,a.x+nx*l,MARU-.8+2.7-1,a.z+nz*l,ry))
    put(acc,head,boxAt(11,2.4,3,a.x,MARU+4.2,a.z,ry))
    put(acc,m.dark,boxAt(9.2,5.2,.2,a.x+d.dx*9,MARU+1.4,a.z+d.dz*9,ry))
    put(acc,m.dark,boxAt(.2,5.2,9,a.x+d.dx*4.5+nx*4.5,MARU+1.4,a.z+d.dz*4.5+nz*4.5,ry))
    put(acc,m.dark,boxAt(.2,5.2,9,a.x+d.dx*4.5-nx*4.5,MARU+1.4,a.z+d.dz*4.5-nz*4.5,ry))
    put(acc,m.dark,boxAt(9.2,.2,9,a.x+d.dx*4.5,MARU+3.8,a.z+d.dz*4.5,ry))
  }
  // the north portal, under Hijiri-bashi
  {
    const a=mid.at(sx(mid,MARU_PORTAL_N+1)),d=mid.dir(sx(mid,MARU_PORTAL_N+1)),ry=yawOf(d.dx,d.dz)
    const nx=d.dz,nz=-d.dx
    const head=concrete('#8a867e')
    for(const l of [5.2,-5.2])put(acc,head,boxAt(1.4,6,2.5,a.x+nx*l,MARU+2,a.z+nz*l,ry))
    put(acc,head,boxAt(12,4.5,2.5,a.x,MARU+6.6,a.z,ry))
    put(acc,m.dark,boxAt(9.4,6,.2,a.x-d.dx*8,MARU+2,a.z-d.dz*8,ry))
  }
}

// ---- the Sobu Line: river bridge, viaduct, the green arch over Shoheibashi-dori
function sobuStructures(acc:Acc,m:Mats,L:Lines){
  const A=L.sobuA,B=L.sobuB
  const mid=new Path(A.pts.map(p=>{const q=B.at(B.project(p[0],p[1]).s);return [(p[0]+q.x)/2,(p[1]+q.z)/2] as P2})).smooth(2,3)
  const y=(s:number)=>jrRail(mid.at(s).x)
  const s0=sx(mid,196),s1=sx(mid,640)
  // deck girders (blue-grey steel plate girders on the river bridge, concrete beyond)
  put(acc,m.blue,sweep(mid,[[4.4,-.6],[4.4,-2.6],[-4.4,-2.6],[-4.4,-.6],[4.4,-.6]].reverse() as P2[],y,{s0,s1:sx(mid,262),step:2,tile:3}))
  put(acc,m.concDark,sweep(mid,[[4.4,-.6],[4.4,-1.9],[-4.4,-1.9],[-4.4,-.6],[4.4,-.6]].reverse() as P2[],y,{s0:sx(mid,262),s1,step:3,tile:3}))
  // parapets
  for(const sd of [4.5,-4.5])put(acc,m.concDark,sweep(mid.offset(sd,2),[[.15,-.6],[.15,.9],[-.15,.9],[-.15,-.6],[.15,-.6]].reverse() as P2[],y,{s0:s0,s1,step:3,tile:3}))
  // piers every ~16 m on the viaduct (not in the river)
  for(const a of along(mid,16,sx(mid,262),s1)){
    if(Math.abs(a.x-326)<18)continue
    const top=y(a.s)-2.6
    put(acc,m.concDark,boxAt(8,top-3,1.6,a.x,(top+3)/2,a.z,yawOf(a.dx,a.dz)+Math.PI/2))
  }
  // the green bowstring arch: two arch ribs over the street, hangers, a lattice wind brace
  {
    const sc=sx(mid,327),half=21
    for(const sd of [4.6,-4.6]){
      const rib=mid.offset(sd,1)
      const pts:T.Vector3[]=[]
      for(let k=0;k<=24;k++){const t=k/24,s=rib.project(mid.at(sc-half+2*half*t).x,mid.at(sc-half+2*half*t).z).s,a=rib.at(s);pts.push(new T.Vector3(a.x,y(sc)-.6+7.5*Math.sin(Math.PI*t),a.z))}
      for(let k=0;k<24;k++){
        put(acc,m.green,tube(pts[k],pts[k+1],.38,6))
        if(k>0&&k%2===0){const b=pts[k].clone();b.y=y(sc)-.6;put(acc,m.green,tube(pts[k],b,.07,4))}
      }
      // the tie girder
      put(acc,m.green,sweep(rib,[[.3,-.6],[.3,-1.9],[-.3,-1.9],[-.3,-.6],[.3,-.6]].reverse() as P2[],()=>y(sc),{s0:rib.project(mid.at(sc-half).x,mid.at(sc-half).z).s,s1:rib.project(mid.at(sc+half).x,mid.at(sc+half).z).s,step:2}))
    }
    for(let k=3;k<=21;k+=3){
      const t=k/24,a=mid.at(sc-half+2*half*t),d=mid.dir(sc-half+2*half*t),h=y(sc)-.6+7.5*Math.sin(Math.PI*t)
      put(acc,m.green,tube(new T.Vector3(a.x+d.dz*4.6,h,a.z-d.dx*4.6),new T.Vector3(a.x-d.dz*4.6,h,a.z+d.dx*4.6),.16,4))
    }
  }
  // tracks
  for(const P of [A,B])track(acc,m,P,sx(P,60),sx(P,640),s=>jrRail(P.at(s).x),{detail:true})
}

// ---- Chuo Line brick viaduct toward Manseibashi (from the street up to the tracks)
function chuoViaduct(acc:Acc,m:Mats,L:Lines){
  const mid=new Path(L.chuoN.pts.map(p=>{const q=L.chuoS.at(L.chuoS.project(p[0],p[1]).s);return [(p[0]+q.x)/2,(p[1]+q.z)/2] as P2})).smooth(2,3)
  const y=(s:number)=>jrRail(mid.at(s).x)
  const s0=sx(mid,300),s1=sx(mid,560)
  put(acc,m.brick,sweep(mid,[[5.6,-.4],[5.6,-8.5],[-5.6,-8.5],[-5.6,-.4],[5.6,-.4]].reverse() as P2[],y,{s0,s1,step:3,tile:4}))
  // arch openings: dark recesses on both faces every 12 m
  for(const a of along(mid,12,s0+6,s1-6))for(const sd of [5.62,-5.62]){
    put(acc,m.dark,boxAt(.05,4.5,7,a.x+a.dz*sd,y(a.s)-8.5+2.25,a.z-a.dx*sd,yawOf(a.dx,a.dz)))
  }
}

export function buildRail(L:Lines){
  const g=new T.Group(),acc:Acc=new Map(),m=M()
  const jr=(P:Path)=>(s:number)=>jrRail(P.at(s).x)
  // JR tracks: from west of the station to the viaduct
  for(const P of [L.chuoN,L.chuoS]){
    track(acc,m,P,sx(P,-140),sx(P,560),jr(P),{detail:true})
  }
  for(const P of [L.sobuA,L.sobuB])track(acc,m,P,sx(P,-140),sx(P,62),jr(P))
  platforms(acc,m,L,g)
  catenary(acc,m,[L.chuoN,L.sobuA,L.sobuB,L.chuoS],sx(L.chuoN,-130),sx(L.chuoN,180),x=>jrRail(x),48,L.chuoN,'beam')
  catenary(acc,m,[L.chuoN,L.chuoS],sx(L.chuoN,190),sx(L.chuoN,520),x=>jrRail(x),50,L.chuoN,'beam')
  catenary(acc,m,[L.sobuA,L.sobuB],sx(L.sobuA,190),sx(L.sobuA,600),x=>jrRail(x),50,L.sobuA,'beam')
  marunouchi(acc,m,L)
  sobuStructures(acc,m,L)
  chuoViaduct(acc,m,L)
  // a fence along the top of the south revetment (JR side), mesh panels on posts
  {
    const f=L.riverS.offset(-2.2,1),s0=f.project(-20,10).s,s1=f.project(200,100).s
    for(const a of along(f,2.4,s0,s1))put(acc,m.fence,boxAt(.06,1.6,.06,a.x,jrRail(a.x)-.6+.8,a.z))
    const mesh=canvasMat(64,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#6a6e6a';c.lineWidth=2;for(let i=-w;i<w*2;i+=10){c.beginPath();c.moveTo(i,0);c.lineTo(i+h,h);c.moveTo(i,h);c.lineTo(i+h,0);c.stroke()}},{repeat:true,rough:.6,metal:.4})
    mesh.alphaTest=.5;mesh.side=T.DoubleSide;mesh.map!.generateMipmaps=false;mesh.map!.minFilter=T.LinearFilter
    const geo=sweep(f,[[0,1.5],[0,0]],s=>jrRail(f.at(s).x)-.6,{s0,s1,step:2.4,tile:1.6})
    g.add(new T.Mesh(geo,mesh))
  }
  for(const [mm,list] of acc)mergeInto(g,mm,list,800)
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  void vnoise;void WATER
  return g
}
