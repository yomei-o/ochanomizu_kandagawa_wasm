// The three trains of the view, as plain models (no operator marks or logos):
//   chuo  — a stainless commuter EMU with an orange band (JR Chuo Line rapid)
//   sobu  — a stainless EMU with a canary-yellow band (Chuo-Sobu local)
//   maru  — a red subway car with a white wave line (Marunouchi Line)
// Each model is one car in its own frame: x across, y up (0 = rail top), z along (+z front).
// trainCars(t) places every car on its line at time t (seconds; t = 0 is the photo's moment).
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { random } from '../scene/kit'
import type { Path } from './path'
import type { Lines } from './osm'
import { jrRail, sobuRail, MARU, MARU_PORTAL_N, MARU_PORTAL_S } from './canyon'

export type CarModel={name:string,kind:'chuo'|'sobu'|'maru',cab:boolean,len:number,group:T.Group}

function sideTexture(kind:'chuo'|'sobu'|'maru',cab:boolean){
  const c=document.createElement('canvas');c.width=1024;c.height=128
  const g=c.getContext('2d')!
  const W=1024,H=128,r=random(kind.length*7+(cab?1:0))
  // v: 0 = floor level (y .95+.1), 1 = roof edge (y 3.6). Map y→px: H*(1-(y-1.05)/2.55)
  const Y=(y:number)=>H*(1-(y-1.05)/2.55)
  const len=kind==='maru'?18:20
  const X=(z:number)=>(z/len+.5)*W
  if(kind==='maru'){
    g.fillStyle='#b8231d';g.fillRect(0,0,W,H)
    // a slight sheen gradient and dirt along the bottom
    const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(255,255,255,.08)');gr.addColorStop(.7,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(30,15,10,.35)');g.fillStyle=gr;g.fillRect(0,0,W,H)
  }else{
    // brushed stainless
    g.fillStyle='#b9bcbb';g.fillRect(0,0,W,H)
    for(let i=0;i<500;i++){g.fillStyle=`rgba(${r()<.5?'255,255,255':'60,60,60'},${.04+r()*.05})`;g.fillRect(r()*W,r()*H,20+r()*120,1)}
    // corrugation-free modern body: panel seams
    for(let z=-len/2;z<len/2;z+=2.5){g.fillStyle='rgba(80,80,80,.15)';g.fillRect(X(z),0,1,H)}
  }
  // doors: 4 per side (JR 20 m), 3 per side (subway 18 m)
  const doors=kind==='maru'?[-5.8,0,5.8]:[-6.9,-2.3,2.3,6.9]
  const winY0=Y(3.05),winY1=Y(1.95)
  // windows between doors
  const edges=[-len/2+(cab?2.4:.9),...doors.flatMap(d=>[d-.75,d+.75]),len/2-(cab?2.4:.9)]
  for(let i=0;i<edges.length;i+=2){
    const a=edges[i]+.25,b=edges[i+1]-.25
    if(b-a<.5)continue
    g.fillStyle='#1c2428';g.fillRect(X(a),winY0,X(b)-X(a),winY1-winY0)
    // interior: seats, the light of the car, passengers' shapes avoided (no people)
    g.fillStyle='rgba(210,220,215,.18)';g.fillRect(X(a),winY0,X(b)-X(a),(winY1-winY0)*.25)
    // window pillars
    const n=Math.max(1,Math.round((b-a)/1.6))
    for(let k=1;k<n;k++){g.fillStyle=kind==='maru'?'#8c1d18':'#9fa3a2';g.fillRect(X(a+(b-a)*k/n)-2,winY0,4,winY1-winY0)}
  }
  for(const d of doors){
    g.fillStyle=kind==='maru'?'#a71f1a':'#aeb1b0';g.fillRect(X(d-.68),Y(3.15),X(d+.68)-X(d-.68),Y(1.05)-Y(3.15))
    g.fillStyle='rgba(30,30,30,.7)';g.fillRect(X(d),Y(3.15),2,Y(1.05)-Y(3.15))
    for(const s of [-1,1]){g.fillStyle='#1c2428';g.fillRect(X(d+s*.36)-14,Y(2.95),28,Y(1.9)-Y(2.95))}
    g.strokeStyle='rgba(20,20,20,.6)';g.lineWidth=2;g.strokeRect(X(d-.68),Y(3.15),X(d+.68)-X(d-.68),Y(1.05)-Y(3.15))
  }
  if(kind==='chuo'||kind==='sobu'){
    const band=kind==='chuo'?'#e8641c':'#f2c21a'
    g.fillStyle=band;g.fillRect(0,Y(1.92),W,Y(1.6)-Y(1.92))   // below the windows
    if(kind==='chuo'){g.fillStyle=band;g.fillRect(0,Y(3.42),W,Y(3.3)-Y(3.42))}
    // the doors keep the band (as the real cars' door stripes)
    for(const d of doors){g.fillStyle=band;g.fillRect(X(d-.68),Y(1.92),X(d+.68)-X(d-.68),Y(1.6)-Y(1.92))}
  }else{
    // the white wave line through the windows' lower edge, silver roof edge
    g.strokeStyle='#f4f1ea';g.lineWidth=7;g.beginPath()
    for(let x=0;x<=W;x+=4){const y=Y(1.82)+Math.sin(x/W*Math.PI*4)*6;x?g.lineTo(x,y):g.moveTo(x,y)}
    g.stroke()
    g.fillStyle='#9a9c9c';g.fillRect(0,0,W,Y(3.45))
  }
  // grime: brake dust low down, streaks from the roof
  for(let i=0;i<120;i++){g.fillStyle=`rgba(50,40,30,${.04+r()*.06})`;g.fillRect(r()*W,Y(1.25)+r()*10,30+r()*80,6+r()*12)}
  for(let i=0;i<60;i++){const x=r()*W,l=10+r()*40,gr=g.createLinearGradient(0,0,0,l);gr.addColorStop(0,'rgba(40,40,40,.18)');gr.addColorStop(1,'rgba(40,40,40,0)');g.fillStyle=gr;g.fillRect(x,0,2+r()*4,l)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  return t
}

function frontTexture(kind:'chuo'|'sobu'|'maru'){
  const c=document.createElement('canvas');c.width=256;c.height=256
  const g=c.getContext('2d')!
  if(kind==='maru'){
    g.fillStyle='#b8231d';g.fillRect(0,0,256,256)
    g.fillStyle='#141618';g.beginPath();g.roundRect(18,34,220,118,26);g.fill()     // the big black mask with the windscreen
    g.fillStyle='#2e3a40';g.fillRect(36,46,184,70)
    g.fillStyle='rgba(255,255,255,.18)';g.fillRect(36,46,184,18)
    g.fillStyle='#f4f1ea';g.fillRect(0,190,256,7)
    for(const x of [52,204]){g.fillStyle='#fff6dd';g.beginPath();g.arc(x,170,9,0,7);g.fill()}
  }else{
    g.fillStyle='#1a1d1f';g.fillRect(0,0,256,256)       // black front mask
    g.fillStyle='#2c3a42';g.fillRect(24,30,208,92)
    g.fillStyle='rgba(255,255,255,.16)';g.fillRect(24,30,208,22)
    g.fillStyle='#14181a';g.fillRect(120,30,16,92)
    g.fillStyle=kind==='chuo'?'#e8641c':'#f2c21a';g.fillRect(0,150,256,26)
    g.fillStyle='#b9bcbb';g.fillRect(0,176,256,80)
    for(const x of [48,208]){g.fillStyle='#fff6dd';g.fillRect(x-14,186,28,12)}
    g.fillStyle='#2a1810';g.fillRect(96,8,64,16)   // destination sign, blank
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
  return t
}

const mats=new Map<string,T.Material>()
function m(key:string,make:()=>T.Material){let x=mats.get(key);if(!x){x=make();mats.set(key,x)}return x}

export function carModel(kind:'chuo'|'sobu'|'maru',cab:boolean):CarModel{
  // JR (Chuo rapid / Chuo-Sobu local): 20 m, 2.95 m wide body, roof ~3.65 m over the rail, 1,067 mm gauge.
  // Marunouchi: 18 m, 2.78 m, a lower roof (~3.5 m), 1,435 mm gauge, third rail (no pantograph).
  const len=kind==='maru'?18:20,w=kind==='maru'?2.78:2.95,rh=kind==='maru'?3.45:3.6,g=new T.Group()
  const body=m('side'+kind+cab,()=>{const x=new T.MeshStandardMaterial({map:sideTexture(kind,cab),roughness:kind==='maru'?.35:.3,metalness:kind==='maru'?.1:.6});x.userData.clean=true;return x})
  const front=m('front'+kind,()=>{const x=new T.MeshStandardMaterial({map:frontTexture(kind),roughness:.35,metalness:.2});x.userData.clean=true;return x})
  const roof=m('roof'+kind,()=>new T.MeshStandardMaterial({color:kind==='maru'?0x55585a:0x6a6d6d,roughness:.7,metalness:.3}))
  const under=m('under',()=>new T.MeshStandardMaterial({color:0x26282a,roughness:.8,metalness:.3}))
  const wheel=m('wheel',()=>new T.MeshStandardMaterial({color:0x3a3430,roughness:.6,metalness:.6}))
  const pant=m('pant',()=>new T.MeshStandardMaterial({color:0x4a4d4f,roughness:.5,metalness:.6}))
  const geo:Map<T.Material,T.BufferGeometry[]>=new Map()
  const add=(mm:T.Material,gg:T.BufferGeometry)=>{if(!gg.attributes.uv)gg.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(gg.attributes.position.count*2),2));let l=geo.get(mm);if(!l){l=[];geo.set(mm,l)}l.push(gg.index?gg.toNonIndexed():gg)}
  // body sides: slightly tumbled-in panels, UV across the car length
  const side=(sd:number)=>{
    const pos:number[]=[],uv:number[]=[]
    const nZ=12
    for(let i=0;i<nZ;i++){
      const z0=-len/2+len*i/nZ,z1=-len/2+len*(i+1)/nZ
      const quad=(ya:number,yb:number,xa:number,xb:number)=>{
        const va=(ya-1.05)/2.55,vb=(yb-1.05)/2.55,ua=i/nZ,ub=(i+1)/nZ
        const P=[[xa*sd,ya,z0,ua,va],[xa*sd,ya,z1,ub,va],[xb*sd,yb,z1,ub,vb],[xb*sd,yb,z0,ua,vb]]
        const tri=sd>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]
        for(const k of tri){pos.push(P[k][0],P[k][1],P[k][2]);uv.push(sd>0?P[k][3]:1-P[k][3],P[k][4])}
      }
      quad(1.05,1.9,w/2-.06,w/2)
      quad(1.9,rh-.15,w/2,w/2-.1)
      quad(rh-.15,rh,w/2-.1,w/2-.25)
    }
    const g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute(pos,3));g2.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g2.computeVertexNormals()
    return g2
  }
  add(body,side(1));add(body,side(-1))
  // roof: a shallow arc
  {
    const pos:number[]=[],n=8
    for(let k=0;k<n;k++){
      const a0=-1+2*k/n,a1=-1+2*(k+1)/n,x0=a0*(w/2-.25),x1=a1*(w/2-.25),y0=rh+.22*(1-a0*a0),y1=rh+.22*(1-a1*a1)
      pos.push(x0,y0,-len/2,x1,y1,len/2,x1,y1,-len/2, x0,y0,-len/2,x0,y0,len/2,x1,y1,len/2)
    }
    const g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute(pos,3));g2.computeVertexNormals();add(roof,g2)
  }
  // ends: cab front (textured) or a plain gangway end
  for(const e of [-1,1]){
    const isCab=cab&&e>0
    const f=new T.PlaneGeometry(w,2.75);f.translate(0,1.05+2.75/2,0)
    if(e<0)f.rotateY(Math.PI)
    f.translate(0,0,e*len/2)
    if(isCab){
      // a slightly raked nose: push the top back
      const p=f.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>2.5)p.setZ(i,p.getZ(i)-e*.35)
      f.computeVertexNormals();add(front,f)
    }else{
      add(roof,f)
      add(under,new T.BoxGeometry(1.1,2.1,.3).translate(0,2.1,e*(len/2+.12)))   // gangway bellows
    }
  }
  // AC units and pantograph (on some JR cars)
  add(roof,new T.BoxGeometry(1.8,.3,3.6).translate(0,rh+.3,kind==='maru'?0:-4))
  if(kind!=='maru')add(roof,new T.BoxGeometry(1.8,.38,3.6).translate(0,3.95,4))
  if(kind!=='maru'&&!cab){
    add(pant,new T.BoxGeometry(1.6,.08,.9).translate(0,4.05,-6.5))
    for(const sd of [-1,1]){const a=new T.CylinderGeometry(.03,.03,1.3,4);a.rotateX(.9*sd);a.translate(0,4.5,-6.5+sd*.35);add(pant,a)}
    add(pant,new T.BoxGeometry(1.9,.05,.08).translate(0,4.95,-6.5))
  }
  // underframe: equipment boxes, skirts, bogies with wheels
  add(under,new T.BoxGeometry(w-.4,.55,len-6).translate(0,.72,0))
  for(const bz of [-len/2+2.6,len/2-2.6]){
    add(under,new T.BoxGeometry(kind==='maru'?2.2:1.9,.45,2.6).translate(0,.5,bz))
    for(const dz of [-1.05,1.05])for(const sd of kind==='maru'?[-.75,.75]:[-.56,.56]){   // wheel treads on the rails: 1,435 / 1,067 mm

      const wh=new T.CylinderGeometry(.42,.42,.13,12);wh.rotateZ(Math.PI/2);wh.translate(sd,.42,bz+dz);add(wheel,wh)
    }
  }
  for(const [mm,list] of geo){const mg=mergeGeometries(list,false);if(mg)g.add(new T.Mesh(mg,mm))}
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  return {name:kind+(cab?'_cab':''),kind,cab,len,group:g}
}

// ---- timetable
export type Run={kind:'chuo'|'sobu'|'maru',path:Path,y:(s:number)=>number,cars:number,len:number,gap:number,
  visible?:(s:number)=>boolean,   // cars deep in a tunnel are not drawn
  head:(t:number)=>number|null}   // arc length of the front at time t, or null (not in view)

// Accelerate/brake profile: position along a run that stops at sStop for `dwell` seconds.
function stopping(sIn:number,sStop:number,sOut:number,v:number,a:number,tArr:number,dwell:number){
  // tArr: time the train comes to rest at sStop
  const dBrake=v*v/(2*a),tBrake=v/a
  return (t:number)=>{
    const u=t-tArr
    if(u< -tBrake){const s=sStop-dBrake+(u+tBrake)*v;return s<sIn?null:s}
    if(u<0){const q=u+tBrake;return sStop-dBrake+v*q-.5*a*q*q}
    if(u<dwell)return sStop
    // pull away, accelerating to 22 m/s
    const q=u-dwell,vm=22,tq=vm/a
    const s=q<tq?sStop+.5*a*q*q:sStop+.5*a*tq*tq+vm*(q-tq)
    return s>sOut?null:s
  }
}

// Both directions on every line, each on its own track (left-hand running, as in Japan:
// eastbound on the north track of each pair). Every train comes round once a period; t = 0 (and
// every period after) is the photos' moment, with all three lines in view (T jumps there).
export function timetable(L:Lines):{runs:Run[],period:number}{
  const period=150
  const sx=(p:Path,x:number)=>{let lo=0,hi=p.len;for(let k=0;k<40;k++){const mm=(lo+hi)/2;if(p.at(mm).x<x)lo=mm;else hi=mm}return (lo+hi)/2}
  const sxR=(p:Path,x:number)=>{let lo=0,hi=p.len;for(let k=0;k<40;k++){const mm=(lo+hi)/2;if(p.at(mm).x>x)lo=mm;else hi=mm}return (lo+hi)/2}
  // Marunouchi: westbound (to Ikebukuro) on the south track out of the south portal (just left
  // Ochanomizu station: gathering speed); eastbound (to Ogikubo via Tokyo) on the north track,
  // braking for the station beyond the south portal.
  const mW=L.maruA.reversed(),mE=L.maruB
  const mWn=sxR(mW,MARU_PORTAL_N),mWs=sxR(mW,MARU_PORTAL_S),mEn=sx(mE,MARU_PORTAL_N),mEs=sx(mE,MARU_PORTAL_S)
  // The photos: an eastbound train on the north track, its rear cab on the north bank and its
  // front already in the south portal (t = 0).
  const mE0=sx(mE,51)+6*18+5*.5
  const maruE=(t:number)=>{const s=mE0+11*t;return s<mEn-30||s>mEs+150?null:s}
  const maruW=(t:number)=>{const u=t-78,s=mWs-20+(u>0?8*u+.12*u*u:8*u);return s<mWs-150||s>mWn+150?null:s}   // ~8 -> 13 m/s
  // JR: stop at Ochanomizu's platforms (heads at the platform ends), 25-45 s dwell
  const cE=L.chuoN,cW=L.chuoS.reversed(),sE=L.sobuA,sW=L.sobuB.reversed()
  const jy=(P:Path)=>(s:number)=>jrRail(P.at(s).x),sy=(P:Path)=>(s:number)=>sobuRail(P.at(s).x)
  const base:Run[]=[
    {kind:'maru',path:mW,y:()=>MARU,cars:6,len:18,gap:.5,visible:s=>s>mWs-16&&s<mWn+16,head:maruW},
    {kind:'maru',path:mE,y:()=>MARU,cars:6,len:18,gap:.5,visible:s=>s>mEn-16&&s<mEs+16,head:maruE},
    // Chuo rapid eastbound: left platform 4 at t=-20, pulling away east along the gorge at t=0 (the
    // platform by the river clear, as in the photo)
    {kind:'chuo',path:cE,y:jy(cE),cars:10,len:20,gap:.5,head:stopping(sx(cE,-420),sx(cE,64),sx(cE,1200),16,1.0,-55,35)},
    // Chuo rapid westbound: from the brick viaduct, stops at platform 1 (t=55..90)
    {kind:'chuo',path:cW,y:jy(cW),cars:10,len:20,gap:.5,head:stopping(sxR(cW,900),sxR(cW,-128),sxR(cW,-700),16,1.0,55,35)},
    // Chuo-Sobu local eastbound: standing at platform 3 from t=-62, leaves at t=-27, over the river and the arch at t=0
    {kind:'sobu',path:sE,y:sy(sE),cars:10,len:20,gap:.5,head:stopping(sx(sE,-420),sx(sE,62),sx(sE,1500),16,.9,-62,35)},
    // Chuo-Sobu local westbound: down from the arch, over the river, stops at platform 2 (t=100)
    {kind:'sobu',path:sW,y:sy(sW),cars:10,len:20,gap:.5,head:stopping(sxR(sW,1100),sxR(sW,-128),sxR(sW,-700),15,.9,100,30)},
  ]
  // Never empty for long: every JR train has a follower half a period later (a train every 75 s
  // each way, shorter than the real headway); the Marunouchi alternates every 75 s.
  const runs:Run[]=[...base]
  for(const r of base)if(r.kind!=='maru'){const h=r.head;runs.push({...r,head:(t:number)=>h(t-period/2)})}
  return {runs,period}
}

// Every car's transform at time t (wrapped into the timetable's period): model kind/cab,
// and a matrix (column-major 4x4 as three.js).
export type CarPlace={kind:'chuo'|'sobu'|'maru',cab:boolean,front:boolean,m:T.Matrix4}
export function placeCars(tt:{runs:Run[],period:number},t:number):CarPlace[]{
  const out:CarPlace[]=[]
  for(const r of tt.runs){
    // this period's train and its neighbours (a run straddles the wrap)
    const t0=((t%tt.period)+tt.period)%tt.period
    for(const tt0 of [t0-tt.period,t0,t0+tt.period]){
    const h=r.head(tt0)
    if(h===null)continue
    for(let i=0;i<r.cars;i++){
      const sf=h-i*(r.len+r.gap)-1.6,sb=sf-r.len+3.2     // bogie centres
      if(sb<-50||sf>r.path.len+50)continue
      if(r.visible&&!r.visible((sf+sb)/2))continue
      const a=r.path.at(sf),b=r.path.at(sb)
      const ya=r.y(sf),yb=r.y(sb)
      const c=new T.Vector3((a.x+b.x)/2,(ya+yb)/2,(a.z+b.z)/2)
      const fwd=new T.Vector3(a.x-b.x,ya-yb,a.z-b.z).normalize()
      const right=new T.Vector3().crossVectors(fwd,new T.Vector3(0,1,0)).normalize()   // car +x
      const up=new T.Vector3().crossVectors(right,fwd)
      // car frame: x across (+x = right of travel? model's +x), y up, z forward
      const mm=new T.Matrix4().makeBasis(right.multiplyScalar(-1),up,fwd).setPosition(c)
      const cabEnd=i===0||i===r.cars-1
      const turn=i===r.cars-1      // the rear cab faces backward
      if(turn)mm.multiply(new T.Matrix4().makeRotationY(Math.PI))
      out.push({kind:r.kind,cab:cabEnd,front:i===0,m:mm})
    }
    }
  }
  return out
}
