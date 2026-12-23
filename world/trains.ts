// The three trains of the view, as plain models (no operator marks or logos):
//   chuo  — a stainless commuter EMU with an orange band (JR Chuo Line rapid)
//   sobu  — a stainless EMU with a canary-yellow band (Chuo-Sobu local)
//   maru  — a red subway car with a white wave line (Marunouchi Line)
// Each model is one car in its own frame: x across, y up (0 = rail top), z along (+z front).
// trainCars(t) places every car on its line at time t (seconds; t = 0 is the photo's moment).
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { random, mat, canvasMat, paintPatina, FONT } from '../scene/kit'
import type { Path } from './path'
import type { Lines } from './osm'
import { jrRail, sobuRail, MARU, MARU_PORTAL_N, MARU_PORTAL_S } from './canyon'

export type CarModel={name:string,kind:'chuo'|'sobu'|'maru',cab:boolean,len:number,group:T.Group}

// ---- the car bodies (after hida_platform_wasm's train): a half cross-section swept along the car
// (tumblehome sides, the roof curving into them), windows, doors and bands painted on a canvas
// laid over the profile; real-scale bogies, underfloor equipment and roof kit as small parts.
type Kind='chuo'|'sobu'|'maru'
// Half profiles (x, y over the rail): the JR wide bodies (E231/E233: 2.95 m, the sides bulge out
// above the floor) and the Marunouchi's narrower, straighter 2.8 m body with a lower roof.
const PROF:Record<'jr'|'maru',[number,number][]>={
  jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3.0],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],
  maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1.0,3.44],[.6,3.5],[.25,3.53],[0,3.535]],
}
const ROOF_Y={jr:3.22,maru:3.18}
const profOf=(k:Kind)=>k==='maru'?PROF.maru:PROF.jr
function profLen(P:[number,number][]){let s=0;for(let i=1;i<P.length;i++)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
const BAND={chuo:'#e8601a',sobu:'#f3c418'}

// the side canvas: u along the car (0 = rear end, 1 = front end, as seen from the right side),
// v up the profile
function sideMat(kind:Kind,cab:boolean){
  const P=profOf(kind),L=profLen(P),len=kind==='maru'?18:20
  return canvasMat(2048,512,(c,W,H)=>{
    const r=random(kind.length*13+(cab?5:0))
    const vy=(y:number)=>{let s=0;for(let i=1;i<P.length;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i],sg=Math.hypot(x1-x0,y1-y0);if(y<=y1){s+=sg*Math.max(0,Math.min(1,(y-y0)/(y1-y0)));break}s+=sg}return H-s/L*H}
    const ux=(z:number)=>(z/len+.5)*W           // z: -len/2 (rear) .. +len/2 (front)
    const roofY=ROOF_Y[kind==='maru'?'maru':'jr']
    if(kind==='maru'){
      const g=c.createLinearGradient(0,vy(3.1),0,vy(1.0));g.addColorStop(0,'#d42a22');g.addColorStop(.5,'#c4231c');g.addColorStop(1,'#a81d18')
      c.fillStyle=g;c.fillRect(0,0,W,H)
      c.fillStyle='#5a3a33';c.fillRect(0,0,W,vy(roofY))                // the dark, weathered roof
    }else{
      // brushed stainless: fine horizontal grain, a soft sheen band, the beads of the panels
      const g=c.createLinearGradient(0,vy(3.2),0,vy(1.0));g.addColorStop(0,'#d3d6d8');g.addColorStop(.42,'#bfc3c6');g.addColorStop(.55,'#ced1d4');g.addColorStop(1,'#a6aaad')
      c.fillStyle=g;c.fillRect(0,0,W,H)
      for(let i=0;i<1400;i++){c.fillStyle=`rgba(${r()<.5?'255,255,255':'70,72,74'},${.03+r()*.05})`;c.fillRect(r()*W,r()*H,30+r()*160,1)}
      for(let z=-len/2;z<len/2;z+=1.25){c.fillStyle='rgba(60,62,64,.12)';c.fillRect(ux(z),vy(3.15),1.5,vy(1.05)-vy(3.15))}
      c.fillStyle='#7c8083';c.fillRect(0,0,W,vy(roofY))
    }
    c.fillStyle='rgba(30,30,30,.35)';c.fillRect(0,vy(roofY),W,3)        // the gutter line
    const doors=kind==='maru'?[-5.9,0,5.9]:[-7.0,-2.35,2.35,7.0]
    const dw=kind==='maru'?.65:.67
    const wy0=kind==='maru'?2.95:2.86,wy1=kind==='maru'?1.86:1.92
    // a window with the inside showing: the far side's windows lighter, the ceiling's light
    // strip, straps and poles, seat backs; the sky's reflection over the top
    const pane=(a:number,b:number,y0:number,y1:number,rad:number)=>{
      const x0=Math.min(ux(a),ux(b)),x1=Math.max(ux(a),ux(b)),t=vy(y0),bt=vy(y1)
      c.fillStyle='#101416';c.beginPath();c.roundRect(x0-5,t-5,x1-x0+10,bt-t+10,rad+4);c.fill()
      c.save();c.beginPath();c.roundRect(x0,t,x1-x0,bt-t,rad);c.clip()
      const g=c.createLinearGradient(0,t,0,bt);g.addColorStop(0,'#3a4448');g.addColorStop(.5,'#2a3236');g.addColorStop(1,'#1c2326')
      c.fillStyle=g;c.fillRect(x0,t,x1-x0,bt-t)
      c.fillStyle='rgba(150,170,175,.35)';c.fillRect(x0,t+(bt-t)*.18,x1-x0,(bt-t)*.45)     // the windows across the car
      c.fillStyle='rgba(255,250,235,.55)';c.fillRect(x0,t+2,x1-x0,4)                         // ceiling lights
      for(let x=x0+8;x<x1-4;x+=14){c.fillStyle='rgba(20,22,24,.7)';c.fillRect(x,t+8,1.5,10);c.beginPath();c.arc(x+.7,t+21,3,0,7);c.strokeStyle='rgba(30,30,30,.7)';c.lineWidth=1.2;c.stroke()}
      c.fillStyle=kind==='maru'?'rgba(150,40,50,.8)':kind==='chuo'?'rgba(170,60,40,.75)':'rgba(60,90,140,.75)';c.fillRect(x0,bt-(bt-t)*.22,x1-x0,(bt-t)*.22)   // seat backs
      const sg=c.createLinearGradient(0,t,0,t+(bt-t)*.5);sg.addColorStop(0,'rgba(220,232,240,.35)');sg.addColorStop(1,'rgba(220,232,240,0)')
      c.fillStyle=sg;c.fillRect(x0,t,x1-x0,(bt-t)*.5)
      c.restore()
    }
    // windows between the doors (two panes a bay, a pillar between), small ones at the ends
    const ends=[-len/2+(cab?2.6:.7),len/2-(cab?2.6:.7)]
    const edges=[ends[0],...doors.flatMap(d=>[d-dw-.35,d+dw+.35]),ends[1]]
    for(let i=0;i<edges.length;i+=2){
      const a=edges[i]+.25,b=edges[i+1]-.25;if(b-a<.5)continue
      const n=Math.max(1,Math.round((b-a)/1.7))
      for(let k=0;k<n;k++){const pa=a+(b-a)*k/n+(k?.08:0),pb=a+(b-a)*(k+1)/n-(k<n-1?.08:0);pane(pa,pb,wy0,wy1,kind==='maru'?10:5)}
    }
    // doors: leaves with a seam and tall narrow windows
    for(const d of doors){
      const x0=Math.min(ux(d-dw),ux(d+dw)),x1=Math.max(ux(d-dw),ux(d+dw))
      c.fillStyle=kind==='maru'?'#c0221c':'#b9bdc0';c.fillRect(x0,vy(3.08),x1-x0,vy(1.0)-vy(3.08))
      c.strokeStyle='rgba(25,25,25,.75)';c.lineWidth=3;c.strokeRect(x0,vy(3.08),x1-x0,vy(1.0)-vy(3.08))
      c.beginPath();c.moveTo((x0+x1)/2,vy(3.08));c.lineTo((x0+x1)/2,vy(1.0));c.stroke()
      for(const s of [-1,1])pane(d+s*dw*.5-.2,d+s*dw*.5+.2,kind==='maru'?2.9:2.8,kind==='maru'?1.75:1.85,6)
    }
    if(kind==='maru'){
      // the white line under the roof with its thin sine wave, the round windows at the ends
      c.fillStyle='#f4f2ec';c.fillRect(0,vy(3.12),W,vy(3.0)-vy(3.12))
      c.strokeStyle='#c4231c';c.lineWidth=2.2;c.beginPath()
      for(let x=0;x<=W;x+=3){const y=(vy(3.12)+vy(3.0))/2+Math.sin(x/W*Math.PI*18)*(vy(3.0)-vy(3.12))*.28;x?c.lineTo(x,y):c.moveTo(x,y)}
      c.stroke()
      for(const z of [-len/2+1.25,...(cab?[]:[len/2-1.25])]){const cx=ux(z),cy=vy(2.45),rr=(vy(2.2)-vy(2.7))/2;c.fillStyle='#101416';c.beginPath();c.arc(cx,cy,rr+5,0,7);c.fill();c.fillStyle='#2c3538';c.beginPath();c.arc(cx,cy,rr,0,7);c.fill();c.fillStyle='rgba(220,232,240,.3)';c.beginPath();c.arc(cx-rr*.2,cy-rr*.3,rr*.5,0,7);c.fill()}
      // behind the cab, the white line sweeps down to the skirt
      if(cab){c.strokeStyle='#f4f2ec';c.lineWidth=12;c.beginPath();c.moveTo(ux(len/2-3.6),vy(3.06));c.bezierCurveTo(ux(len/2-3.1),vy(2.4),ux(len/2-3.4),vy(1.6),ux(len/2-4.2),vy(1.05));c.stroke()}
    }else{
      const band=BAND[kind]
      c.fillStyle=band;c.fillRect(0,vy(1.86),W,vy(1.62)-vy(1.86))      // under the windows
      if(kind==='chuo'){c.fillStyle=band;c.fillRect(0,vy(3.06),W,vy(2.98)-vy(3.06))}
      else{c.fillStyle=band;c.fillRect(0,vy(3.1),W,vy(3.02)-vy(3.1))}
      // the destination display by the door (blank amber)
      c.fillStyle='#17191a';c.fillRect(ux(doors[1]+1.2),vy(3.02),60,vy(2.9)-vy(3.02))
    }
    // the floor line, brake dust and grime low down, streaks from the gutter
    c.fillStyle='rgba(25,25,25,.4)';c.fillRect(0,vy(1.02),W,4)
    const d=c.createLinearGradient(0,vy(1.5),0,vy(.98));d.addColorStop(0,'rgba(70,58,48,0)');d.addColorStop(1,'rgba(70,58,48,.38)');c.fillStyle=d;c.fillRect(0,vy(1.5),W,vy(.98)-vy(1.5))
    paintPatina(c,W,H,{streaks:.8,stains:.5,rust:.15,seed:71+kind.length})
  },{rough:kind==='maru'?.4:.32,metal:kind==='maru'?.1:.55,clean:true})
}

// the cab faces
function frontMat(kind:Kind){
  return canvasMat(512,512,(c,w,h)=>{
    const hw=kind==='maru'?1.4:1.475
    const X=(x:number)=>(x/(2*hw)+.5)*w,Y=(y:number)=>h-(y-.95)/2.75*h
    if(kind==='maru'){
      c.fillStyle='#c8241d';c.fillRect(0,0,w,h)
      // the big round-cornered windscreen in its black frame, the destination LEDs over it
      c.fillStyle='#0f1113';c.beginPath();c.roundRect(X(-1.18),Y(3.32),X(1.18)-X(-1.18),Y(1.86)-Y(3.32),90);c.fill()
      const g=c.createLinearGradient(0,Y(3.0),0,Y(2.0));g.addColorStop(0,'#5b6a72');g.addColorStop(.4,'#26323a');g.addColorStop(1,'#151b1f')
      c.fillStyle=g;c.beginPath();c.roundRect(X(-1.04),Y(2.98),X(1.04)-X(-1.04),Y(2.0)-Y(2.98),60);c.fill()
      c.fillStyle='#0a0b0c';c.fillRect(X(-.6),Y(3.22),X(.6)-X(-.6),Y(3.02)-Y(3.22))
      c.fillStyle='#ffb43a';c.font=`700 22px ${FONT}`;c.textAlign='center';c.fillText('池袋',X(.2),Y(3.06))
      c.fillStyle='#f4f2ec';c.fillRect(0,Y(1.7),w,Y(1.6)-Y(1.7))
      for(const s of [-1,1]){c.fillStyle='#202224';c.beginPath();c.roundRect(X(s*.95)-26,Y(1.45)-14,52,28,10);c.fill();c.fillStyle='#fff6dc';c.beginPath();c.arc(X(s*.95)-8,Y(1.45),8,0,7);c.fill()}
      const d=c.createLinearGradient(0,Y(1.4),0,Y(.95));d.addColorStop(0,'rgba(60,45,35,0)');d.addColorStop(1,'rgba(60,45,35,.4)');c.fillStyle=d;c.fillRect(0,Y(1.4),w,Y(.95)-Y(1.4))
    }else{
      // stainless below, the black glazed upper face with a band across, lights in the band
      c.fillStyle='#c3c6c9';c.fillRect(0,0,w,h)
      c.fillStyle='#121517';c.fillRect(X(-1.4),Y(3.4),X(1.4)-X(-1.4),Y(1.95)-Y(3.4))
      const g=c.createLinearGradient(0,Y(3.2),0,Y(2.1));g.addColorStop(0,'#55636b');g.addColorStop(.45,'#232d33');g.addColorStop(1,'#14191c')
      c.fillStyle=g;c.fillRect(X(-1.28),Y(3.12),X(1.28)-X(-1.28),Y(2.05)-Y(3.12))
      c.fillStyle='#0b0c0d';c.fillRect(X(-.08),Y(3.12),X(.08)-X(-.08),Y(2.05)-Y(3.12))
      c.fillStyle='#0a0b0c';c.fillRect(X(-.75),Y(3.36),X(.75)-X(-.75),Y(3.16)-Y(3.36))
      c.fillStyle=kind==='chuo'?'#ff8a2a':'#ffd23a';c.font=`700 22px ${FONT}`;c.textAlign='center';c.fillText(kind==='chuo'?'快速':'各駅停車',X(0),Y(3.2))
      c.fillStyle=BAND[kind];c.fillRect(0,Y(1.95),w,Y(1.6)-Y(1.95))
      for(const s of [-1,1]){c.fillStyle='#1d1f21';c.fillRect(X(s*1.0)-30,Y(1.48)-12,60,24);c.fillStyle='#fff6dc';c.fillRect(X(s*1.0)-22,Y(1.48)-7,26,14)}
      const d=c.createLinearGradient(0,Y(1.5),0,Y(.95));d.addColorStop(0,'rgba(60,50,40,0)');d.addColorStop(1,'rgba(60,50,40,.35)');c.fillStyle=d;c.fillRect(0,Y(1.5),w,Y(.95)-Y(1.5))
    }
    paintPatina(c,w,h,{streaks:.6,stains:.4,seed:81})
  },{rough:.35,metal:kind==='maru'?.15:.45,clean:true})
}

export function carModel(kind:Kind,cab:boolean):CarModel{
  const P=profOf(kind),L=profLen(P),len=kind==='maru'?18:20,body=len-.5,hz=body/2
  const roofY=ROOF_Y[kind==='maru'?'maru':'jr']
  const g=new T.Group()
  const geo:Map<T.Material,T.BufferGeometry[]>=new Map()
  const add=(mm:T.Material,gg:T.BufferGeometry)=>{if(!gg.attributes.uv)gg.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(gg.attributes.position.count*2),2));let l=geo.get(mm);if(!l){l=[];geo.set(mm,l)}l.push(gg.index?gg.toNonIndexed():gg)}
  const box=(mm:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,rx=0)=>{const b=new T.BoxGeometry(w,h,d);if(rx)b.rotateX(rx);b.translate(x,y,z);add(mm,b)}
  const cyl=(mm:T.Material,x:number,y:number,z:number,r:number,l:number,axis:'x'|'y'|'z',n=12)=>{const c=new T.CylinderGeometry(r,r,l,n);if(axis==='x')c.rotateZ(Math.PI/2);else if(axis==='z')c.rotateX(Math.PI/2);c.translate(x,y,z);add(mm,c)}
  const side=sideMat(kind,cab),roofM=mat(kind==='maru'?0x5a3c35:0x7a7e81,{rough:.7,metal:.3})
  // the cab nose: the face bows forward at the middle and leans back above the waist
  const bow=kind==='maru'?.55:.28,rake=kind==='maru'?.32:.18
  const zEnd=(x:number,y:number,e:number)=>{const hw=P[3][0];const q=Math.min(1,Math.abs(x)/hw);return e*(hz+(cab&&e>0?bow*(1-q*q)-Math.max(0,y-2.1)*rake*(1-.4*q*q)-Math.max(0,1.2-y)*.25:0))}
  // the shell: the profile swept from end to end; at the cab the last ring follows the nose
  {
    const pos:number[]=[],uv:number[]=[],rpos:number[]=[],ruv:number[]=[]
    const nz=14
    const pts:{x:number,y:number,s:number}[]=[];let s=0;pts.push({x:P[0][0],y:P[0][1],s:0})
    for(let i=1;i<P.length;i++){s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);pts.push({x:P[i][0],y:P[i][1],s})}
    for(const sg of [1,-1])for(let i=0;i+1<pts.length;i++){
      const a=pts[i],b=pts[i+1],onRoof=a.y>=roofY-.01
      for(let k=0;k<nz;k++){
        const fa=k/nz,fb=(k+1)/nz
        const zz=(p:{x:number,y:number},f:number)=>f<=0?zEnd(p.x,p.y,-1):f>=1?zEnd(p.x,p.y,1):-hz+body*f
        const Q=[[a,fa],[b,fa],[b,fb],[a,fb]] as [typeof a,number][]
        const ord=sg>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]
        for(const o of ord){const [p,f]=Q[o];const arr=onRoof?rpos:pos,uu=onRoof?ruv:uv
          arr.push(sg*p.x,p.y,zz(p,f))
          uu.push(f,p.s/L)}   // u: rear 0 .. front 1 on both sides (the cab end's details at the cab)
      }
    }
    // every face outward (away from the car's axis): flip the triangles that came out inward
    const mk=(p:number[],u:number[],m:T.Material)=>{
      for(let t=0;t<p.length;t+=9){
        const ax=p[t+3]-p[t],ay=p[t+4]-p[t+1],az=p[t+5]-p[t+2],bx=p[t+6]-p[t],by=p[t+7]-p[t+1],bz=p[t+8]-p[t+2]
        const nx=ay*bz-az*by,ny=az*bx-ax*bz
        const cx=(p[t]+p[t+3]+p[t+6])/3,cy=(p[t+1]+p[t+4]+p[t+7])/3
        if(nx*cx+ny*(cy-2.0)<0){for(let k=0;k<3;k++){const q=p[t+3+k];p[t+3+k]=p[t+6+k];p[t+6+k]=q}const ui=t/9*6;for(let k=0;k<2;k++){const q=u[ui+2+k];u[ui+2+k]=u[ui+4+k];u[ui+4+k]=q}}
      }
      const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(p,3));gg.setAttribute('uv',new T.Float32BufferAttribute(u,2));gg.computeVertexNormals();add(m,gg)}
    mk(pos,uv,side);mk(rpos,ruv,roofM)
  }
  // the ends: the cab face (a fan over the profile, following the nose) or a plain end + bellows
  const endM=mat(kind==='maru'?0xb8231d:0xb4b8bb,{rough:.45,metal:kind==='maru'?.1:.55})
  const front=frontMat(kind)
  for(const e of [-1,1]){
    const isCab=cab&&e>0
    const ring:[number,number][]=[...P.map(([x,y])=>[-x,y] as [number,number]),...[...P].reverse().map(([x,y])=>[x,y] as [number,number])]
    ring.push(ring[0])   // closed across the bottom
    const pos:number[]=[],uv:number[]=[],cx=0,cy=2.2
    const hw=P[3][0]
    for(let i=0;i+1<ring.length;i++){
      const A=ring[i],B=ring[i+1]
      // two rings toward the centre so the bow shows
      for(const [ta,tb] of [[1,.55],[.55,0]] as [number,number][]){
        const pA=[cx+(A[0]-cx)*ta,cy+(A[1]-cy)*ta],pB=[cx+(B[0]-cx)*ta,cy+(B[1]-cy)*ta],qA=[cx+(A[0]-cx)*tb,cy+(A[1]-cy)*tb],qB=[cx+(B[0]-cx)*tb,cy+(B[1]-cy)*tb]
        const quad=[pA,pB,qB,qA],ord=e>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]
        for(const o of ord){const p=quad[o];pos.push(p[0],p[1],zEnd(p[0],p[1],e)+(isCab?0:0));uv.push(p[0]/(2*hw)+.5,(p[1]-.95)/2.75)}
      }
    }
    for(let t=0;t<pos.length;t+=9){
      const ax=pos[t+3]-pos[t],ay=pos[t+4]-pos[t+1],bx=pos[t+6]-pos[t],by=pos[t+7]-pos[t+1]
      if((ax*by-ay*bx)*e<0){for(let k=0;k<3;k++){const q=pos[t+3+k];pos[t+3+k]=pos[t+6+k];pos[t+6+k]=q}const ui=t/9*6;for(let k=0;k<2;k++){const q=uv[ui+2+k];uv[ui+2+k]=uv[ui+4+k];uv[ui+4+k]=q}}
    }
    const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gg.computeVertexNormals()
    add(isCab?front:endM,gg)
    if(isCab){
      // skirt, coupler, wipers, the lit head lamps' lenses
      const skirt=mat(0x2e3032,{rough:.6,metal:.4})
      box(skirt,0,.6,hz+bow*.6,2.4,.5,.1,.3)
      box(mat(0x3a3836,{rough:.5,metal:.6}),0,.82,hz+bow+.15,.3,.22,.55)
      for(const s of [-1,1])box(mat(0x111111),s*.6,2.15,hz+bow*.8,.03,.55,.02)
    }else{
      box(mat(0x1c1d1e,{rough:.9}),0,2.05,e*(hz+.13),1.2,2.15,.28)        // gangway bellows
      for(let k=0;k<5;k++)box(mat(0x2c2d2e,{rough:.8}),0,2.05,e*(hz+.04+k*.05),1.24,2.19,.015)
    }
  }
  // roof kit: AC units (pale grey, two fan grilles), gutters, a single-arm pantograph on JR
  // intermediate cars; no pantograph on the Marunouchi (third rail)
  {
    const ac=mat(kind==='maru'?0xc4c6c6:0xb9bdc0,{rough:.45,metal:.55}),grill=mat(0x4a4e51,{rough:.6,metal:.4}),top=P[P.length-1][1]
    const acs=kind==='maru'?[-4.5,4.5]:[-4.6,4.6]
    for(const z of acs){box(ac,0,top+.13,z,1.9,.28,2.6);for(const s of [-1,1])cyl(grill,s*.45,top+.28,z,.34,.04,'y',16);for(let k=-4;k<=4;k++)box(grill,0,top+.28,z+k*.26,1.5,.015,.08)}
    for(const s of [-1,1])box(mat(0x6e7275,{rough:.5,metal:.6}),s*(P[5][0]-.02),roofY,0,.05,.05,body)
    if(kind!=='maru'&&!cab){
      const pm=mat(0x3c3f41,{rough:.5,metal:.6}),ins=mat(0xd6d2c8,{rough:.4})
      const z0=1.2
      for(const s of [-1,1])cyl(ins,s*.5,top+.12,z0,.08,.22,'y',8)
      box(pm,0,top+.26,z0,1.2,.06,.6)
      // lower arm leaning back, upper arm forward, the pan head across
      const arm=(x0:number,y0:number,z1:number,x1:number,y1:number,z2:number,r:number)=>{const a=new T.Vector3(x0,y0,z1),b=new T.Vector3(x1,y1,z2),l=a.distanceTo(b);const c=new T.CylinderGeometry(r,r,l,6);c.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize()));c.translate((x0+x1)/2,(y0+y1)/2,(z1+z2)/2);add(pm,c)}
      const yH=4.95
      arm(0,top+.3,z0-.3,0,top+.85,z0+.9,.05);arm(0,top+.85,z0+.9,0,yH-.05,z0-.2,.035)
      box(pm,0,yH,z0-.2,1.8,.05,.1);box(pm,0,yH-.06,z0-.2,1.4,.04,.3)
    }
  }
  // underfloor: control boxes in grey along both sides, the dark space under the body
  {
    const black=mat(0x17181a,{rough:.85}),grey=mat(0x5c5f61,{rough:.6,metal:.4}),dark=mat(0x2a2b2c,{rough:.7,metal:.3})
    box(black,0,.94,0,2.5,.1,body-6.4)
    const rr=random(kind.length*3+(cab?1:0))
    for(let z=-hz+4.6;z<hz-4.6;){const d=.8+rr()*1.8,x=(rr()<.5?-1:1)*(.55+rr()*.35);box(rr()<.5?grey:dark,x,.68,z+d/2,.7+rr()*.4,.45+rr()*.15,d);z+=d+.2+rr()*.6}
    if(kind==='maru')box(mat(0x6d7072,{rough:.6,metal:.3}),0,.98,0,P[1][0]*2-.05,.12,body-.4)   // the grey skirt line
  }
  // bogies: side frames, axle boxes with springs, wheels with a bright tread, the bolster;
  // collector shoes on the Marunouchi's (third rail)
  {
    const iron=mat(0x2d2b29,{rough:.6,metal:.5}),wheel=mat(0x3a3430,{rough:.4,metal:.7}),tread=mat(0x9a9896,{rough:.25,metal:.9}),spring=mat(0x4a4744,{rough:.5,metal:.5})
    const gw=kind==='maru'?.7175:.5335
    for(const bz of [-hz+2.6,hz-2.6]){
      for(const s of [-1,1]){
        box(iron,s*(gw+.3),.62,bz,.14,.22,2.5)
        for(const w of [-1.05,1.05]){box(iron,s*(gw+.3),.46,bz+w,.2,.24,.36);cyl(spring,s*(gw+.3),.66,bz+w,.09,.22,'y',8)
          cyl(wheel,s*(gw+.02),.43,bz+w,.43,.1,'x',18);cyl(tread,s*gw,.43,bz+w,.43,.04,'x',18)}
        if(kind==='maru'){box(iron,s*1.25,.45,bz,.5,.08,.35);box(mat(0x5a5650,{rough:.5,metal:.6}),s*1.45,.22,bz,.3,.05,.4)}
      }
      for(const w of [-1.05,1.05])cyl(iron,0,.43,bz+w,.08,2*gw,'x',8)
      box(iron,0,.78,bz,2.0,.16,.5)
    }
  }
  for(const [mm,list] of geo){const mg=mergeGeometries(list,false);if(mg)g.add(new T.Mesh(mg,mm))}
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  return {name:kind+(cab?'_cab':''),kind,cab,len,group:g}
}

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
