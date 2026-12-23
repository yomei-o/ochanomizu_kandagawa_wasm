// The Kanda River gorge at Ochanomizu: the water, the old revetments on both banks
// (the south one under the JR tracks, the north one under the Marunouchi Line and the
// road), and the ivy that covers them. Shapes follow the OSM river outline; heights the
// GSI DEM and the photos.
import * as T from 'three'
import { SEASON } from './season'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Path, sweep, type P2 } from './path'
import type { Lines } from './osm'
import type { Ground } from './ground'
import { WATER, JR } from './frame'
import { canvasMat, paintPatina, random, concrete } from '../scene/kit'

// ---- noise
function hsh(i:number,j:number){let h=(Math.imul(i,1597334677)^Math.imul(j,3812015801))>>>0;h^=h>>>16;h=Math.imul(h,2246822519)>>>0;h^=h>>>13;return (h&65535)/65535}
export function vnoise(x:number,y:number){
  const i=Math.floor(x),j=Math.floor(y);let fx=x-i,fy=y-j;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy)
  const a=hsh(i,j),b=hsh(i+1,j),c=hsh(i,j+1),d=hsh(i+1,j+1)
  return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy
}
export const fbm=(x:number,y:number)=>vnoise(x,y)*.55+vnoise(x*2.1+7,y*2.1+3)*.3+vnoise(x*4.3+1,y*4.3+11)*.15

// Rail top heights of the lines (T.P.), by x.
export const jrRail=(x:number)=>JR-.0006*Math.max(0,x-60)
// The Chuo-Sobu local climbs east of the station to fly over the Chuo rapid's north track and
// cross the river high, then on over the green arch toward Akihabara's upper platforms.
export const sobuRail=(x:number)=>{
  const j=jrRail(Math.min(x,60))
  if(x<60)return j
  if(x<190){const t=(x-60)/130;return j+4.4*t*t*(3-2*t)}
  return j+4.4+Math.min(3.5,(x-190)*.0075)
}
export const MARU=6.3                 // Marunouchi rail top on the bridge and the north bank
export const MARU_PORTAL_N=28         // x where the line is in under Sotobori-dori (a skewed mouth: x 23 south track, 34 north track)
export const SB_EDGE=6.2           // Sotobori-dori's south edge: lateral offset from its centre line (the portal face)
export const MARU_PORTAL_S=86         // x where the line enters the south bank

// Arc length along the Marunouchi north track (maruB) of the north portal's face.
export function maruPortalS(L:Lines){
  const A=L.maruA;let lo=0,hi=A.len
  for(let k=0;k<40;k++){const m=(lo+hi)/2;if(A.at(m).x<MARU_PORTAL_N)lo=m;else hi=m}
  const pa=A.at(lo),pb=L.maruB.at(L.maruB.project(pa.x,pa.z).s)
  return L.maruB.project((pa.x+pb.x)/2,(pa.z+pb.z)/2).s
}

// The south portal. The tracks come off the bridge straight into the south revetment, which
// meets them at about 33 degrees: the mouth is a skewed opening in the wall's face, 4.1 m above
// rail to the lintel (the JR trackbed is only 4.8 m over the rails) and from 2.1 m outside one
// track to 2.1 m outside the other (the cars are 2.8 m wide), a slim pillar between the tracks.
export const MARU_CLEAR_H=4.1
export const MARU_TUBE=2.1             // the tunnel walls: this far each side of a track
export const MOUTH_FACE=-1.3           // the face of the south revetment at rail height (lateral off L.riverS)
// How far the south bank's top leans back from the water line (m), along L.riverS. The GSI 5 m
// DEM has the bank rising from the water to the trackbed over 8-10 m: a battered ivy slope, not a
// wall; the top comes back as far as the near track allows (3.4 m short of it), up to 5.5 m, and
// stays 1.6 m round the Marunouchi's mouth (x 62-112), whose face is cut for that.
const sbCache=new WeakMap<Lines,(s:number)=>number>()
export function southBatter(L:Lines){
  let f=sbCache.get(L);if(f)return f
  const P=L.riverS,n=Math.ceil(P.len/2)+1,raw=new Float32Array(n)
  for(let i=0;i<n;i++){
    const a=P.at(i*2),d=L.chuoN.project(a.x,a.z).dist
    const far=Math.min(5.5,Math.max(1.6,d-3.4))
    const m=a.x<62?Math.min(1,(62-a.x)/14):a.x>112?Math.min(1,(a.x-112)/14):0
    raw[i]=a.x<-60||a.x>210?1.6:1.6+(far-1.6)*m*m*(3-2*m)
  }
  const sm=raw.map((_,i)=>{let a=0,c=0;for(let k=-3;k<=3;k++){const j=i+k;if(j>=0&&j<n){a+=raw[j];c++}}return a/c})
  f=(s:number)=>{const t=Math.max(0,Math.min(n-1.001,s/2)),i=Math.floor(t);return sm[i]+(sm[i+1]-sm[i])*(t-i)}
  sbCache.set(L,f);return f
}
export type Mouth={h0:number,h1:number,p0:number,p1:number,cross:(P:Path,off:number)=>number}
export function maruMouth(L:Lines):Mouth{
  const F=L.riverS
  // arc length on P where its line at `off` passes the face
  const cross=(P:Path,off:number)=>{
    const lat=(s:number)=>{const a=P.at(s);return F.project(a.x+a.dz*off,a.z-a.dx*off).lat-MOUTH_FACE}
    let lo=0,hi=P.len
    for(let k=0;k<50;k++){const m=(lo+hi)/2;if(P.at(m).x<70)lo=m;else hi=m}
    let s=lo;while(s<P.len&&lat(s)>0)s+=.5
    let a=s-.5,b=s;for(let k=0;k<30;k++){const m=(a+b)/2;if(lat(m)>0)a=m;else b=m}
    return (a+b)/2
  }
  const at=(P:Path,off:number)=>{const s=cross(P,off),q=P.at(s);return F.project(q.x+q.dz*off,q.z-q.dx*off).s}
  const ends=[at(L.maruA,-MARU_TUBE),at(L.maruB,MARU_TUBE)],mids=[at(L.maruA,MARU_TUBE),at(L.maruB,-MARU_TUBE)]
  return {h0:Math.min(...ends),h1:Math.max(...ends),p0:Math.min(...mids),p1:Math.max(...mids),cross}
}
// Where no ivy may hang: the mouth with its frame and a metre around, and the cars' clearance
// (2.8 m wide, 3.7 m to the roof kit, plus 0.3 m) along both tracks; half a card more, as `p`
// is a card's centre.
export function maruKeepOut(L:Lines){
  const M=maruMouth(L),A=L.maruA,B=L.maruB,F=L.riverS
  return (p:T.Vector3)=>{
    if(p.x<-40||p.x>140)return false
    const y=p.y-MARU
    const f=F.project(p.x,p.z)
    if(f.s>M.h0-2.8&&f.s<M.h1+2.8&&f.lat>-8&&f.lat<4&&y>-2&&y<MARU_CLEAR_H+.85+1.6)return true
    if(y>-1&&y<3.7+.5+.6)for(const P of [A,B]){const q=P.project(p.x,p.z);if(q.dist<1.4+.3+.5)return true}
    return false
  }
}

export type Banks={
  north:(s:number)=>number,south:(s:number)=>number,      // revetment top heights along riverN / riverS
}

// Heights of the revetment tops along each bank (smoothed DEM a few metres back, with the
// railway levels where the tracks run along the edge).
export function banks(L:Lines,g:Ground):Banks{
  const table=(p:Path,side:number,fix:(x:number,h:number,z:number)=>number)=>{
    const n=Math.ceil(p.len/2)+1,h=new Float32Array(n)
    for(let i=0;i<n;i++){
      const s=i*2,a=p.at(s),d=p.dir(s)
      let v=0;for(const o of [7,9,11])v+=g.raw(a.x+d.dz*o*side,a.z-d.dx*o*side)
      h[i]=fix(a.x,Math.max(WATER+2.2,Math.min(16,v/3)),a.z)
    }
    const sm=new Float32Array(n)
    for(let i=0;i<n;i++){let s=0,c=0;for(let k=-4;k<=4;k++){const j=i+k;if(j>=0&&j<n){s+=h[j];c++}}sm[i]=s/c}
    return (s:number)=>{const f=Math.max(0,Math.min(n-1.001,s/2)),i=Math.floor(f);return sm[i]+(sm[i+1]-sm[i])*(f-i)}
  }
  // North: the Marunouchi ledge from the portal to the bridge.
  // West of the portal the line is under the street, whose edge is the revetment top.
  // the Marunouchi's open cutting runs along the north bank from where it leaves Sotobori-dori
  const north=table(L.riverN,1,(x,h)=>x<74&&x>10?4.6:h)
  // South: the JR trackbed from the station to the Sobu bridge, then the Chuo viaduct / street.
  const south=table(L.riverS,-1,(x,h)=>x<205?jrRail(x)-.6:x<285?Math.max(h,9.6):h)
  return {north,south}
}

// Where the terrain mesh is left out: the river and a margin behind the revetment faces.
// The north bank along the old riverside row (x STEP_X0-STEP_X1) is stepped: the wall up to a
// planted ledge 1.3 m under the walk, then a parapet wall 1.7 m back (the photo: dry grass and
// weeds on the ledge, the row's backs right above).
export const STEP_X0=90,STEP_X1=300,STEP_DROP=1.3,STEP_BACK=1.75
export function canyonHole(L:Lines){
  const sb=southBatter(L)
  return (x:number,z:number)=>{
    if(x<-120||x>700)return false
    const n=L.riverN.project(x,z),s=L.riverS.project(x,z)
    // between the banks: right of the north line and left of the south one
    const nl=x>STEP_X0-2&&x<STEP_X1+2?STEP_BACK+1.6:1.2
    if(!(n.lat<nl&&n.dist<120&&s.dist<120))return false
    return s.lat>-Math.max(1.2,sb(s.s)-.2)
  }
}

// ---- textures
// Old revetment: grey concrete and dressed stone, rust-black runs from the top, damp
// patches and moss low down, the coursing of the blocks.
function wallMat(tone:string,seed:number,blocks:boolean){
  return canvasMat(512,512,(c,w,h)=>{
    const r=random(seed)
    c.fillStyle=tone;c.fillRect(0,0,w,h)
    for(let i=0;i<9000;i++){const v=r();c.fillStyle=v<.5?`rgba(0,0,0,${.04+r()*.06})`:`rgba(255,255,255,${.03+r()*.05})`;c.fillRect(r()*w,r()*h,1+r()*2.5,1+r()*2.5)}
    if(blocks){
      // dressed stone (間知石) laid on the diagonal-ish: rows of blocks 0.45 m, staggered
      const bh=h/8,bw=w/5
      for(let y=0;y<8;y++)for(let x=-1;x<6;x++){
        const ox=(y%2)*bw/2,v=r()
        c.fillStyle=`rgba(${v<.5?'30,28,25':'235,230,220'},${.05+r()*.08})`;c.fillRect(x*bw+ox+2,y*bh+2,bw-4,bh-4)
        c.fillStyle='rgba(20,18,16,.45)';c.fillRect(x*bw+ox,y*bh,bw,2.5);c.fillRect(x*bw+ox,y*bh,2.5,bh)
      }
    }else{
      // board-formed concrete: lifts every 0.5 m, tie holes
      for(let y=0;y<h;y+=h/8){c.fillStyle='rgba(25,22,20,.25)';c.fillRect(0,y,w,2)}
      for(let i=0;i<40;i++){c.fillStyle='rgba(30,28,26,.5)';c.beginPath();c.arc(r()*w,Math.floor(r()*8)*h/8+h/16,2.5,0,7);c.fill()}
    }
    paintPatina(c,w,h,{stains:3,streaks:3.5,cracks:1.5,moss:1.5,rust:.6,seed:seed+5})
    // black runs of decades of rain from the top
    for(let i=0;i<70;i++){const x=r()*w,len=h*(.2+r()*.9),g=c.createLinearGradient(0,0,0,len)
      g.addColorStop(0,`rgba(18,18,16,${.18+r()*.25})`);g.addColorStop(1,'rgba(18,18,16,0)');c.fillStyle=g;c.fillRect(x,0,2+r()*7,len)}
  },{repeat:true,rough:.92})
}

// the dressed-stone face, shared (one texture) with the battered bank above the north wall
let masonry:T.MeshStandardMaterial|null=null
// Kenchi-ishi laid in the valley pattern (谷積み, the photo): squarish dark-grey stones set on
// their corners, every face a little domed (lit along its upper edges, dark toward the foot),
// deep dark joints between them, soot and lichen. 512 px = 3 m: a stone about 38 cm.
function kenchiMat(seed:number){
  return canvasMat(512,512,(c,w,h)=>{
    const r=random(seed),S=64
    c.fillStyle='#1d1c1a';c.fillRect(0,0,w,h)
    for(let i=0;i<h/S*2;i++)for(let j=0;j<w/S;j++){
      const cx=j*S+(i%2)*S/2+(r()-.5)*9,cy=i*S/2+(r()-.5)*9,d=S/2-2-r()*6,v=r(),sk=(r()-.5)*.5,q=.1+r()*.2
      const base=58+v*30,warm=(r()-.5)*6
      for(const [ox,oy] of [[0,0],[w,0],[-w,0],[0,h],[0,-h]]){
        const x=cx+ox,y=cy+oy;if(x<-S||x>w+S||y<-S||y>h+S)continue
        c.save();c.translate(x,y);c.rotate(sk*.4);c.beginPath();c.moveTo(0,-d);c.quadraticCurveTo(d*q,-d*q,d*(1+sk*.3),0);c.quadraticCurveTo(d*q,d*q,0,d)
        c.quadraticCurveTo(-d*q,d*q,-d*(1-sk*.3),0);c.quadraticCurveTo(-d*q,-d*q,0,-d);c.closePath();c.restore()
        const g=c.createLinearGradient(x,y-d,x,y+d)
        g.addColorStop(0,`rgb(${base+26+warm|0},${base+25|0},${base+22-warm|0})`)
        g.addColorStop(.45,`rgb(${base+warm|0},${base-1|0},${base-4-warm|0})`)
        g.addColorStop(1,`rgb(${base*.62+warm|0},${base*.6|0},${base*.58|0})`)
        c.fillStyle=g;c.fill()
        // pitting and the odd chipped corner
        for(let k=0;k<14;k++){c.fillStyle=`rgba(${r()<.5?'0,0,0':'220,216,205'},${.05+r()*.08})`;c.fillRect(x+(r()-.5)*d,y+(r()-.5)*d,1.5+r()*3,1.5+r()*3)}
      }
    }
    paintPatina(c,w,h,{stains:2,streaks:2.5,moss:.8,seed:seed+5})
    for(let i=0;i<50;i++){const x=r()*w,len=h*(.2+r()*.8),g=c.createLinearGradient(0,0,0,len)
      g.addColorStop(0,`rgba(14,14,12,${.15+r()*.2})`);g.addColorStop(1,'rgba(14,14,12,0)');c.fillStyle=g;c.fillRect(x,0,2+r()*6,len)}
  },{repeat:true,rough:.93})
}
export function masonryMat(){return masonry??=kenchiMat(12)}

// Ivy (and kudzu-like vines): clusters of heart-shaped, three-lobed leaves, some edge-on
// and darker, on a transparent card. Several tints for the depth of the mat.
const ivyMats=new Map<string,T.MeshStandardMaterial>()
export function ivyMat(tone:number,seed=3){
  const key=tone+':'+seed
  let m=ivyMats.get(key)
  if(m)return m
  const col={r:((tone>>16)&255)/255,g:((tone>>8)&255)/255,b:(tone&255)/255}   // sRGB, as the canvas wants
  m=canvasMat(256,256,(c,w,h)=>{
    const r=random(seed)
    c.clearRect(0,0,w,h)
    const shade=(k:number,y=0)=>`rgb(${Math.min(255,col.r*255*k+y*10)|0},${Math.min(255,col.g*255*k+y*6)|0},${Math.min(255,col.b*255*k)|0})`
    // stems
    c.strokeStyle='rgba(70,60,40,.9)';c.lineWidth=1.4
    for(let i=0;i<10;i++){c.beginPath();let x=r()*w,y=r()*h;c.moveTo(x,y);for(let k=0;k<5;k++){x+=(r()-.5)*60;y+=(r()-.5)*60;c.lineTo(x,y)}c.stroke()}
    for(let i=0;i<46;i++){
      const x=22+r()*(w-44),y=22+r()*(h-44),s=10+r()*15,a=r()*6.283
      const k=.55+r()*.75,yel=r()<.15?1:0
      c.save();c.translate(x,y);c.rotate(a);c.scale(1,.55+r()*.45)   // some seen edge-on
      c.fillStyle=shade(k,yel)
      // three-lobed heart
      c.beginPath();c.moveTo(0,s*.9)
      c.bezierCurveTo(-s*1.1,s*.3,-s*1.0,-s*.6,-s*.35,-s*.55)
      c.bezierCurveTo(-s*.2,-s*1.05,s*.2,-s*1.05,s*.35,-s*.55)
      c.bezierCurveTo(s*1.0,-s*.6,s*1.1,s*.3,0,s*.9)
      c.fill()
      // vein and a lit edge
      c.strokeStyle=`rgba(255,255,220,${.12+r()*.12})`;c.lineWidth=1;c.beginPath();c.moveTo(0,s*.8);c.lineTo(0,-s*.6);c.stroke()
      c.restore()
    }
  },{rough:.8})
  m.alphaTest=.5;m.side=T.DoubleSide;m.userData.organic=true
  m.userData.gain=SEASON==='spring'?2.25:2.4   // the ivy mat glows with the light through and between its leaves (the photo); the thin fresh spring leaves less (they washed out to a pale yellow-green where the open sky lights them)
  m.map!.generateMipmaps=false;m.map!.minFilter=T.LinearFilter
  ivyMats.set(key,m)
  return m
}

// A card for foliage (normals set by the caller).
const CARD=new T.PlaneGeometry(1,1)

// Cover a wall with ivy. `face(s,t)` gives the point on the wall face at arc length s and
// height fraction t (0 bottom, 1 top) and the face's outward normal (horizontal).
type Face=(s:number,t:number)=>{p:T.Vector3,n:T.Vector3,h:number}
export function ivyCover(out:T.BufferGeometry[][],face:Face,s0:number,s1:number,o:{cover:number,seed:number,density?:number,drape?:number,scale?:number,curtains?:number,avoid?:(p:T.Vector3)=>boolean}){
  const r=random(o.seed)
  const no=o.avoid??(()=>false)
  const dens=o.density??2.6,sc=o.scale??1
  const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),sv=new T.Vector3()
  for(let s=s0;s<s1;s+=.45){
    const f0=face(s,0),H=f0.h
    const nUp=Math.max(1,Math.round(H*dens/2.2))
    for(let k=0;k<nUp;k++){
      const t=Math.min(1.08,(k+r())/nUp*1.08)
      const hh=t*H
      // coverage: big patches, thinning toward the bottom (water line) and with bare stripes
      const c=fbm(s*.07+o.seed,hh*.12)*.75+fbm(s*.3,hh*.3)*.25
      // large-scale variety (the photo): bare grey patches of wall, dark hollows, dry pale drifts
      const big=fbm(s*.022+o.seed*1.3,hh*.05+2),hollow=fbm(s*.05+7+o.seed,hh*.09+5),dry=fbm(s*.06+11,hh*.11+o.seed)
      const lim=o.cover-(t<.15?(.15-t)*2.5:0)-(big>.55?(big-.55)*2.4:0)
      if(c>lim)continue
      const thick=.12+1.0*Math.pow(Math.max(0,(lim-c)/Math.max(.05,lim)),.7)*(.6+.8*fbm(s*.15+3,hh*.2+9))
      const F=face(s+(r()-.5)*.4,t)
      const layers=thick>.55?3:thick>.3?2:1
      for(let L=0;L<layers;L++){
        const d=thick*(L+.4+r()*.6)/layers
        const size=(.55+r()*.65)*sc*(L===layers-1?1.15:.9)
        v.copy(F.p).addScaledVector(F.n,d);v.y+=(r()-.5)*.3
        // facing out with a tilt up, random roll
        const yaw=Math.atan2(F.n.x,F.n.z)+(r()-.5)*1.4
        e.set(-(.2+r()*.9),yaw,(r()-.5)*3,'YXZ');q.setFromEuler(e)
        sv.set(size,size,size);m.compose(v,q,sv)
        const g=CARD.clone().applyMatrix4(m)
        // normals: out of the mat (wall normal, up a little)
        const nn=new T.Vector3().copy(F.n).multiplyScalar(.8).add(new T.Vector3(r()-.5,.55+r()*.3,r()-.5).multiplyScalar(.6)).normalize()
        const na=g.attributes.normal;for(let i=0;i<na.count;i++)na.setXYZ(i,nn.x,nn.y,nn.z)
        g.userData.keepUV=true
        // shade class: inner layers dark, top layer lit, a few yellowing
        let cls=L<layers-1?0:(r()<.12?3:(t>.6||r()<.45)?2:1)
        // hollows and the lower part (in the wall's own shade) deep green; dry drifts pale
        if(L===layers-1){
          if(hollow<.36||(t<.35&&r()<.6-t))cls=r()<.6?4:0
          else if(dry>.64&&r()<.55)cls=5
        }
        if(!no(v))out[cls].push(g)
      }
      // curtains: where the vine has climbed over the fence it falls back in big bright masses
      // a few metres long, bulging out from the face
      if(o.curtains&&k===nUp-1&&fbm(s*.045+o.seed*3,1.7)>1-o.curtains){
        const len=Math.min(H*.7,2.5+fbm(s*.13,4.1)*6)
        for(let j=0;j<len;j+=.32){
          const F3=face(s+(r()-.5)*.8,1-j/H)
          const bulge=.25+.75*Math.sin(Math.PI*Math.min(1,j/len))*(.6+.6*fbm(s*.3,j*.2))
          for(let q2=0;q2<3;q2++){
            v.copy(F3.p).addScaledVector(F3.n,bulge*(.5+r()*.7));v.y+=(r()-.5)*.25
            e.set(-(.1+r()*.6),Math.atan2(F3.n.x,F3.n.z)+(r()-.5)*1.6,(r()-.5)*3,'YXZ');q.setFromEuler(e);sv.setScalar((.6+r()*.5)*sc);m.compose(v,q,sv)
            const g=CARD.clone().applyMatrix4(m);g.userData.keepUV=true
            // (spring: the new leaves of the curtains thinner and less turned to the sky, darker tones:
            // they washed out to a pale yellow-green block in the high sun)
            const SPRc=SEASON==='spring',nn=new T.Vector3(F3.n.x,SPRc?.22+r()*.3:.5+r()*.4,F3.n.z).normalize(),na=g.attributes.normal;for(let i=0;i<na.count;i++)na.setXYZ(i,nn.x,nn.y,nn.z)
            if(!no(v))out[SPRc?(r()<.08?3:r()<.55?2:r()<.85?1:0):(r()<.25?3:r()<.8?2:1)].push(g)
          }
        }
      }
      // drapes over the top edge, hanging down a little in front of the face
      if(o.drape&&t>.92&&r()<o.drape){
        for(let j=0;j<3;j++){
          const F2=face(s+(r()-.5)*.6,1-j*.07-r()*.05)
          v.copy(F2.p).addScaledVector(F2.n,.25+r()*.2)
          e.set(-.1,Math.atan2(F2.n.x,F2.n.z)+(r()-.5),(r()-.5)*2,'YXZ');q.setFromEuler(e);sv.setScalar(.6+r()*.4);m.compose(v,q,sv)
          const g=CARD.clone().applyMatrix4(m);g.userData.keepUV=true
          const na=g.attributes.normal;for(let i=0;i<na.count;i++)na.setXYZ(i,F2.n.x,.3,F2.n.z)
          if(!no(v))out[1].push(g)
        }
      }
    }
  }
}

export function mergeInto(g:T.Group,m:T.Material,geos:T.BufferGeometry[],chunk=1500){
  for(let i=0;i<geos.length;i+=chunk){
    const mg=mergeGeometries(geos.slice(i,i+chunk).map(x=>x.index?x.toNonIndexed():x),false)
    if(mg){const mesh=new T.Mesh(mg,m);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh)}
  }
}

// A revetment face along a bank. side +1: the river is to the right of the path (north
// bank), -1: to the left (south bank). Batter: how far the top leans back (m).
function revetment(p:Path,side:number,top:(s:number)=>number,s0:number,s1:number,bat:number|((s:number)=>number),mat:T.Material,cap:T.Material,yr?:[number,number]){
  const batOf=typeof bat==='number'?()=>bat:bat
  const pos:number[]=[],uv:number[]=[],idx:number[]=[]
  const rows=7
  const n=Math.ceil((s1-s0)/1.5)
  for(let i=0;i<=n;i++){
    const s=s0+(s1-s0)*i/n,a=p.at(s),d=p.dir(s,2)
    const lx=d.dz*side,lz=-d.dx*side          // away from the river (into the bank)
    const H=top(s),batter=batOf(s)
    for(let k=0;k<=rows;k++){
      // (yr: only the part of the face between these heights; the batter as for the whole face)
      const ya=yr?Math.max(WATER-1.5,yr[0]):WATER-1.5,yb=yr?Math.min(H,yr[1]):H
      const y=ya+(yb-ya)*k/rows,t=(y-(WATER-1.5))/(H-(WATER-1.5))
      const back=batter*Math.pow(Math.max(0,t),1.3)
      pos.push(a.x+lx*back,y,a.z+lz*back)
      uv.push(s/4,y/4)
    }
  }
  const M=rows+1
  for(let i=0;i<n;i++)for(let k=0;k<rows;k++){
    const a=i*M+k,b=a+1,c=a+M,d=c+1
    // the face looks toward the river
    if(side>0)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  const grp=new T.Group()
  grp.add(new T.Mesh(g,mat))
  if(yr&&yr[1]<99)return grp
  // a coping strip on top, running back 2.5 m (covers the gap to the terrain)
  const cp:number[]=[],cu:number[]=[],ci:number[]=[]
  for(let i=0;i<=n;i++){
    const s=s0+(s1-s0)*i/n,a=p.at(s),d=p.dir(s,2),lx=d.dz*side,lz=-d.dx*side,H=top(s),batter=batOf(s)
    for(const b of [batter-.05,batter+.45,batter+3]){cp.push(a.x+lx*b,H+(b<batter+.4?.05:.0),a.z+lz*b);cu.push(s/2,b/2)}
  }
  for(let i=0;i<n;i++)for(let k=0;k<2;k++){
    const a=i*3+k,b=a+1,c=a+3,d=c+1
    if(side>0)ci.push(a,c,b,b,c,d);else ci.push(a,b,c,b,d,c)
  }
  const cg=new T.BufferGeometry()
  cg.setAttribute('position',new T.Float32BufferAttribute(cp,3));cg.setAttribute('uv',new T.Float32BufferAttribute(cu,2))
  cg.setIndex(ci);cg.computeVertexNormals()
  grp.add(new T.Mesh(cg,cap))
  return grp
}

export function faceOf(p:Path,side:number,top:(s:number)=>number,bat:number|((s:number)=>number)):Face{
  const batOf=typeof bat==='number'?()=>bat:bat
  return (s:number,t:number)=>{
    const batter=batOf(s)
    const a=p.at(s),d=p.dir(s,2),lx=d.dz*side,lz=-d.dx*side,H=top(s)
    const y0=WATER-.2,y=y0+(H-y0)*Math.min(1,t)
    const back=batter*Math.pow(Math.min(1,(y-(WATER-1.5))/(H-(WATER-1.5))),1.3)
    return {p:new T.Vector3(a.x+lx*back,y,a.z+lz*back),n:new T.Vector3(-lx,0,-lz),h:H-y0}
  }
}

export const WATER_MAT=()=>{
  const m=new T.MeshStandardMaterial({color:0x232a1b,roughness:.04,metalness:0})
  m.userData.water=true;m.name='water'
  return m
}

// The water surface: a strip between the two bank lines.
function waterSurface(L:Lines){
  const N=L.riverN,S=L.riverS
  const pos:number[]=[],uv:number[]=[],idx:number[]=[]
  // walk along the north bank, find the matching south point by projection
  const steps=Math.ceil(N.len/2)
  for(let i=0;i<=steps;i++){
    const a=N.at(N.len*i/steps),pr=S.project(a.x,a.z),b=S.at(pr.s)
    for(const [p,k] of [[a,0],[b,1]] as [{x:number,z:number},number][]){
      // run a little under the revetments
      const cx=(a.x+b.x)/2,cz=(a.z+b.z)/2,dx=p.x-cx,dz=p.z-cz,l=Math.hypot(dx,dz)||1
      pos.push(p.x+dx/l*.6,WATER,p.z+dz/l*.6);uv.push(p.x/8,p.z/8);void k
    }
  }
  for(let i=0;i<steps;i++){const a=i*2,b=a+1,c=a+2,d=a+3;idx.push(a,b,c,b,d,c)}
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  // make sure it faces up
  const n=g.attributes.normal;if(n.getY(0)<0){g.setIndex(idx.map((_,j)=>idx[j-(j%3)+[0,2,1][j%3]]));g.computeVertexNormals()}
  return g
}

export function buildCanyon(L:Lines,B:Banks){
  const g=new T.Group()
  g.add(new T.Mesh(waterSurface(L),WATER_MAT()))
  const wallN=wallMat('#8d8a82',11,true),wallS=wallMat('#7f7c75',23,false)
  const cap=concrete('#8f8b83',false)
  const sN0=L.riverN.project(-110,-45).s,sN1=L.riverN.project(680,300).s
  const sS0=L.riverS.project(-110,-30).s,sS1=L.riverS.project(680,320).s
  const sx=(P:Path,x:number)=>{let lo=0,hi=P.len;for(let k=0;k<40;k++){const m=(lo+hi)/2;if(P.at(m).x<x)lo=m;else hi=m}return lo}
  const sA=sx(L.riverN,STEP_X0),sB=sx(L.riverN,STEP_X1)
  g.add(revetment(L.riverN,1,B.north,sN0,sA,.9,wallN,cap))
  g.add(revetment(L.riverN,1,B.north,sB,sN1,.9,wallN,cap))
  {
    // the stepped part: the lower wall with its coping as the ledge, a parapet wall behind, the
    // walk's edge strip back to the terrain; dry grass, weeds and a few shrubs on the ledge
    const top=(s:number)=>B.north(s)-STEP_DROP
    g.add(revetment(L.riverN,1,top,sA,sB,.25,wallN,concrete('#6f6a60',false)))
    const sec:P2[]=[[STEP_BACK,-STEP_DROP-.05],[STEP_BACK,.55],[STEP_BACK+.3,.55],[STEP_BACK+.3,0],[STEP_BACK+1.8,0]]
    const pw=sweep(L.riverN,sec,s=>B.north(s),{s0:sA,s1:sB,step:1.5,tile:2})
    g.add(new T.Mesh(pw,cap))
    const r=random(91),dry=[0xc4a868,0xa88a52,0xd8c088,0x947e4e],grn=[0x6c7a3c,0x58682e]
    const blades:number[][]=[[],[],[],[],[],[]]
    for(let s=sA+1;s<sB-1;s+=.45+r()*.9){
      if(vnoise(s*.08,3)<.25)continue
      const a=L.riverN.at(s),d=L.riverN.dir(s,2),lat=.55+r()*(STEP_BACK-.8),y=top(s)+.05
      const cx=a.x+d.dz*lat,cz=a.z-d.dx*lat,big=r()<.6
      const nb=big?18+Math.floor(r()*14):7+Math.floor(r()*7),hh=big?1.2+r()*.9:.3+r()*.4
      for(let k=0;k<nb;k++){
        const ang=r()*6.283,lean=(r()*.6+.1)*(big?1:.6),w=.03+r()*.03,hk=hh*(.6+r()*.5)
        const ox=cx+(r()-.5)*.3,oz=cz+(r()-.5)*.3,tx=ox+Math.cos(ang)*hk*lean,tz=oz+Math.sin(ang)*hk*lean
        const px=-Math.sin(ang)*w,pz=Math.cos(ang)*w
        const L2=blades[r()<(big?.8:.4)?Math.floor(r()*4):4+Math.floor(r()*2)]
        const tri=[ox-px,y,oz-pz, ox+px,y,oz+pz, tx,y+hk*(1-lean*lean*.5),tz]
        L2.push(...tri,tri[0],tri[1],tri[2],tri[6],tri[7],tri[8],tri[3],tri[4],tri[5])
      }
    }
    blades.forEach((pos,i)=>{if(!pos.length)return
      const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pos,3));bg.computeVertexNormals()
      bg.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2))
      const m=new T.MeshStandardMaterial({color:i<4?dry[i]:grn[i-4],roughness:.9});m.userData.weather=0
      g.add(new T.Mesh(bg,m))})
  }
  const SB=southBatter(L)
  {// the south one with the Marunouchi's mouth in it: below the track and above the lintel only
    const M=maruMouth(L)
    g.add(revetment(L.riverS,-1,B.south,sS0,M.h0,SB,wallS,cap))
    g.add(revetment(L.riverS,-1,B.south,M.h1,sS1,SB,wallS,cap))
    g.add(revetment(L.riverS,-1,B.south,M.h0,M.h1,1.6,wallS,cap,[WATER-1.5,MARU-.75]))
    g.add(revetment(L.riverS,-1,B.south,M.h0,M.h1,1.6,wallS,cap,[MARU+MARU_CLEAR_H,999]))
  }
  // The south revetment's concrete buttresses (a rib every 5.5 m, the old wall between them),
  // the lower part of the north one in dressed stone with a few drain holes.
  {
    const fS0=faceOf(L.riverS,-1,B.south,SB),list:T.BufferGeometry[]=[]
    for(let s=L.riverS.project(-30,0).s;s<L.riverS.project(215,100).s;s+=5.5){
      const a=fS0(s,0),b=fS0(s,.86)
      const mid=a.p.clone().add(b.p).multiplyScalar(.5).addScaledVector(a.n,.12)
      const len=a.p.distanceTo(b.p)
      const bx=new T.BoxGeometry(1.1,len,.45)
      const up=b.p.clone().sub(a.p).normalize()
      const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3().crossVectors(up,a.n).normalize(),up,a.n))
      bx.applyQuaternion(q);bx.translate(mid.x,mid.y,mid.z)
      const p2=bx.attributes.position,uv=bx.attributes.uv;for(let i=0;i<p2.count;i++)uv.setXY(i,(p2.getX(i)+p2.getZ(i))/4,p2.getY(i)/4)
      list.push(bx.toNonIndexed())
    }
    mergeInto(g,concrete('#a29e95'),list)   // the ribs: paler, newer concrete than the old wall
  }
  // Ivy: dense on the south (station) bank, patchy on the north.
  // (the photo: yellow-green and olive, a few leaves turning; the shade on the wall is blue sky)
  // spring (early April): the vine just leafing out, fresh light green, sparser, the grey wall
  // and the bare stems showing through; no yellowing
  const SPR=SEASON==='spring'
  const tones=SPR?[0x46552a,0x5a7034,0x72883e,0x86984c,0x384622,0x727e56]:[0x606c26,0x7e9432,0xaabc44,0xc8b452,0x3e4c22,0xb4ac78]
  const cv=(c:number)=>SPR?c-.12:c
  const iv:T.BufferGeometry[][]=[[],[],[],[],[],[]]
  const fS=faceOf(L.riverS,-1,B.south,SB),fN=faceOf(L.riverN,1,B.north,.9)
  const keep=maruKeepOut(L)
  ivyCover(iv,fS,L.riverS.project(-40,0).s,L.riverS.project(300,170).s,{cover:cv(.76),seed:5,drape:.6,density:2.6,curtains:.45,avoid:keep})
  ivyCover(iv,fS,L.riverS.project(300,170).s,L.riverS.project(560,320).s,{cover:cv(.42),seed:6,density:1.6,avoid:keep})
  ivyCover(iv,fN,L.riverN.project(-30,-25).s,L.riverN.project(80,15).s,{cover:cv(.55),seed:7,drape:.3,avoid:keep})
  {
    const sx=(P:Path,x:number)=>{let lo=0,hi=P.len;for(let k=0;k<40;k++){const m=(lo+hi)/2;if(P.at(m).x<x)lo=m;else hi=m}return lo}
    const sA=sx(L.riverN,STEP_X0),sB=sx(L.riverN,STEP_X1)
    const fNs=faceOf(L.riverN,1,s=>B.north(s)-STEP_DROP,.25)
    ivyCover(iv,fN,L.riverN.project(80,15).s,sA,{cover:cv(.38),seed:8,density:1.8,avoid:keep})
    ivyCover(iv,fNs,sA,sB,{cover:cv(.3),seed:9,density:1.6,avoid:keep})
    ivyCover(iv,fN,sB,L.riverN.project(560,290).s,{cover:cv(.38),seed:10,density:1.8,avoid:keep})
  }
  console.log('ivy cards',iv.map(l=>l.length).join(' '))
  iv.forEach((list,i)=>mergeInto(g,ivyMat(tones[i],3+i),list))
  g.traverse(o=>{if(o instanceof T.Mesh){o.receiveShadow=true;o.castShadow=true}})
  return g
}

export type { P2 }
