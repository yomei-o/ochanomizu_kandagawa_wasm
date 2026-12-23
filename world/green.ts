// Trees and shrubs: street trees along the north-bank road and Hijiri-bashi's approaches,
// the shrubs on the slope above the Marunouchi tracks, the station's planting. Crowns are
// clumps of leaf cards (never spheres), with trunks and a few branches.
import * as T from 'three'
import { leafy, leafMat, random, at as place, bunch, canvasMat } from '../scene/kit'
import { SEASON } from './season'
import type { Lines } from './osm'
import type { Ground } from './ground'
import { MARU } from './canyon'
import { WATER } from './frame'
import { roofTrees } from './town'

export const greenStats:{kept:number,dropped:number,trees:[number,number][]}={kept:0,dropped:0,trees:[]}
type Tree={x:z,z:number,h:number,w:number,tone:'green'|'autumn'|'dark',y?:number}
type z=number

// Cherry blossom (somei-yoshino in full bloom): clusters of small five-petalled flowers, very pale
// pink, almost white, pinker at the centre; lit through (the blossom glows against the light).
const blossomMats=new Map<number,T.MeshStandardMaterial>()
function blossomMat(tone:number){
  let m=blossomMats.get(tone)
  if(m)return m
  const col={r:(tone>>16)&255,g:(tone>>8)&255,b:tone&255}
  m=canvasMat(128,128,(c,w,h)=>{
    const r=random(77)
    c.clearRect(0,0,w,h)
    for(let k=0;k<22;k++){
      const cx=14+r()*100,cy=14+r()*100
      for(let i=0;i<11;i++){
        const x=cx+(r()-.5)*22,y=cy+(r()-.5)*22,R=2.6+r()*2.2,sh=.8+r()*.35
        c.fillStyle=`rgb(${Math.min(255,col.r*sh)|0},${Math.min(255,col.g*sh)|0},${Math.min(255,col.b*sh)|0})`
        for(let p=0;p<5;p++){const a=p*1.2566+r()*.3;c.beginPath();c.arc(x+Math.cos(a)*R*.7,y+Math.sin(a)*R*.7,R*.62,0,7);c.fill()}
        c.fillStyle=`rgba(200,90,120,.55)`;c.beginPath();c.arc(x,y,R*.3,0,7);c.fill()
      }
    }
  },{rough:.9})
  m.alphaTest=.5;m.side=T.DoubleSide;m.userData.organic=true;m.userData.gain=1.35
  m.map!.generateMipmaps=false;m.map!.minFilter=T.LinearFilter
  blossomMats.set(tone,m)
  return m
}

// Fallen petals (spring): drifts on the water by the banks (hanaikada, the petal rafts), and a
// thin pink line along the kerbs and gutters of the streets under the cherries.
function petalMat(){
  const m=canvasMat(256,128,(c,w,h)=>{
    const r=random(31)
    c.clearRect(0,0,w,h)
    for(let i=0;i<900;i++){
      // denser along the middle of the strip, thinning to its edges
      const x=r()*w,v=(r()+r()+r())/3,y=v*h,R=1.6+r()*1.6,sh=.82+r()*.3
      c.fillStyle=`rgb(${Math.min(255,206*sh)|0},${Math.min(255,158*sh)|0},${Math.min(255,172*sh)|0})`
      c.beginPath();c.ellipse(x,y,R,R*.6,r()*3.14,0,7);c.fill()
    }
  },{rough:.85})
  m.alphaTest=.5;m.side=T.DoubleSide
  m.map!.generateMipmaps=false;m.map!.minFilter=T.LinearFilter
  return m
}
// a raft of petals on the water (hanaikada): an irregular soft patch, dense in its middle (the
// petals overlapping into a pale mat), loosening and scattering to single petals at its rim
function raftMat(){
  const m=canvasMat(256,256,(c,w,h)=>{
    const r=random(43)
    c.clearRect(0,0,w,h)
    // a few lobes give each tile an irregular outline
    const lobes=Array.from({length:5},()=>({x:w*(.3+r()*.4),y:h*(.3+r()*.4),R:w*(.14+r()*.14)}))
    const dens=(x:number,y:number)=>{let d=0;for(const l of lobes){const q=Math.hypot(x-l.x,y-l.y)/l.R;d=Math.max(d,Math.exp(-q*q*1.4))}return d}
    for(let i=0;i<12000;i++){
      const x=r()*w,y=r()*h,d=dens(x,y)
      if(r()>d*.62+.035)continue   // (even the middle has gaps of dark water)
      const R=1.3+r()*1.3,sh=.74+r()*.3-.1*(1-d)
      c.fillStyle=`rgb(${Math.min(255,210*sh)|0},${Math.min(255,164*sh)|0},${Math.min(255,176*sh)|0})`
      c.beginPath();c.ellipse(x,y,R,R*.62,r()*3.14,0,7);c.fill()
    }
  },{rough:.85})
  m.alphaTest=.5;m.side=T.DoubleSide
  m.map!.generateMipmaps=false;m.map!.minFilter=T.LinearFilter
  return m
}
function fallenPetals(g:T.Group,L:Lines,ground:Ground){
  const rafts:T.BufferGeometry[]=[]
  const r=random(57),quads:T.BufferGeometry[]=[]
  const strip=(x:number,y:number,z:number,dx:number,dz:number,len:number,wid:number)=>{
    const q=new T.PlaneGeometry(len,wid);q.rotateX(-Math.PI/2);q.rotateY(-Math.atan2(dz,dx))
    q.translate(x,y,z);q.userData.keepUV=true
    const na=q.attributes.normal;for(let i=0;i<na.count;i++)na.setXYZ(i,0,1,0)
    quads.push(q)
  }
  const raft=(x:number,z:number,dx:number,dz:number,len:number,wid:number)=>{strip(x,WATER+.02,z,dx,dz,len,wid);rafts.push(quads.pop()!)}
  // rafts on the water: along both banks, in patches, a metre or three out from the wall
  for(const [B,O] of [[L.riverN,L.riverS],[L.riverS,L.riverN]] as const){
    const s0=B.project(-40,-10).s,s1=B.project(260,140).s
    for(let s=Math.min(s0,s1);s<Math.max(s0,s1);s+=1.2+r()*1.8){
      if(Math.sin(s*.11+B.len)*.5+.5<.25)continue
      const a=B.at(s),nx=a.dz,nz=-a.dx
      const sg=O.project(a.x+nx*3,a.z+nz*3).dist<O.project(a.x-nx*3,a.z-nz*3).dist?1:-1
      const o=.6+r()*2.6
      const ang=(r()-.5)*.5,ca=Math.cos(ang),sa=Math.sin(ang)
      if(r()<.35)continue
      raft(a.x+nx*o*sg,a.z+nz*o*sg,a.dx*ca-a.dz*sa,a.dz*ca+a.dx*sa,1.6+r()*2.4,.9+r()*1.1)
    }
  }
  // small rafts drifting over the water between: clumps of a few overlapping patches
  {const N=L.riverN,S0=N.project(-40,-10).s,S1=N.project(260,140).s
   for(let i=0;i<45;i++){
     const s=Math.min(S0,S1)+r()*Math.abs(S1-S0),a=N.at(s),o=L.riverS.project(a.x,a.z).dist
     const nx=a.dz,nz=-a.dx,sg=L.riverS.project(a.x+nx*3,a.z+nz*3).dist<o?1:-1,f=.15+r()*.7
     // one soft patch drawn out along the current, now and then a second beside it
     const cx=a.x+nx*o*f*sg,cz=a.z+nz*o*f*sg,k=r()<.35?2:1
     for(let j=0;j<k;j++){
       const ang=(r()-.5)*.7,ca=Math.cos(ang),sa=Math.sin(ang),sz=.8+r()*1.4
       raft(cx+(r()-.5)*1.6*j,cz+(r()-.5)*1.6*j,a.dx*ca-a.dz*sa,a.dz*ca+a.dx*sa,sz*(1.6+r()*.8),sz)
     }
   }}
  // the kerbs of Sotobori-dori and the street along the north bank
  for(const [P,off] of [[L.sotobori,7.3],[L.sotobori,-7.3],[L.riverN,17.4]] as const){
    const K=P.offset(off,2)
    for(let s=0;s<K.len;s+=1.5){
      const a=K.at(s);if(a.x<-60||a.x>260||Math.abs(a.z)>200)continue
      if(r()<.3)continue
      // on the carriageway's surface (world/roads.ts: Sotobori-dori over the Marunouchi deck at L.sbY)
      const gy=P===L.sotobori&&L.sbY&&a.x>-15&&a.x<85?L.sbY(a.x,a.z):ground.height(a.x,a.z)
      strip(a.x,gy+.09,a.z,a.dx,a.dz,1.6,.25+r()*.2)
    }
  }
  bunch(g,petalMat(),quads)
  bunch(g,raftMat(),rafts)
}

export function buildGreen(L:Lines,ground:Ground,clear:(x:number,z:number,r:number)=>boolean=()=>true){
  const r=random(91)
  const trees:Tree[]=[]
  // the road along the north bank (外堀通り): zelkova and ginkgo, some turning
  const road=L.riverN.offset(19,2)
  for(let s=road.project(-60,-50).s;s<road.project(330,120).s;s+=13+r()*9){
    const a=road.at(s)
    trees.push({x:a.x,z:a.z,h:7+r()*3,w:2.3+r()*1.1,tone:r()<.3?'autumn':'green'})
  }
  // Sotobori-dori's north sidewalk: a row of street trees (the south side is the gorge's fence)
  {const sw=L.sotobori.offset(7.5+2.3,2)
   for(let s=sw.project(-10,-40).s;s<sw.len;s+=12+r()*6){const a=sw.at(s);if(a.x>330)break
     trees.push({x:a.x,z:a.z,h:7+r()*3,w:2.3+r()*1.1,tone:r()<.3?'autumn':'green'})}}
  // the bank between the Marunouchi cutting and Sotobori-dori's fence (the photo's left): a steep
  // wooded slope, shrubs thick on it and a few trees, not a lawn
  for(let x=-5;x<110;x+=3.2)for(let z=-45;z<30;z+=3.2){
    const jx=x+(r()-.5)*2.4,jz=z+(r()-.5)*2.4
    const b=L.maruB.project(jx,jz),a=L.maruA.project(jx,jz),sb=L.sotobori.project(jx,jz)
    if(b.dist>40||sb.dist>40)continue
    const outside=Math.min(Math.abs(a.lat),Math.abs(b.lat))>4.5&&(b.lat>0)===(a.lat>0)
    const n=L.riverN.project(jx,jz)
    if(!outside||sb.lat>-6.5||n.lat<1.5||ground.height(jx,jz)<4.5)continue   // not down in the gorge
    const big=r()<.12
    trees.push({x:jx,z:jz,h:big?6+r()*4:1.4+r()*1.8,w:big?2.6+r()*1.5:1.4+r()*1.4,tone:r()<.2?'autumn':big?'green':'dark'})
  }
  // the slope between the Marunouchi tracks and the road: shrubs and small trees
  const slope=L.maruB.offset(7,2)
  for(let s=slope.project(40,-14).s;s<slope.project(75,25).s;s+=9+r()*8){
    const a=slope.at(s)
    trees.push({x:a.x,z:a.z,h:1.2+r()*1.5,w:1.5+r()*1.5,tone:r()<.25?'autumn':'dark'})
  }
  // a few trees at the station's east end and on the south street
  for(const [x,z] of [[-30,62],[-18,66],[40,70],[70,78],[100,92]])trees.push({x,z,h:7+r()*4,w:3+r()*2,tone:'green'})
  // the photo's big round tree on the left (left bank, beside the street down to the Marunouchi
  // bridge) and the reddening one beyond it: the nearest clear spots to where the photo has them
  for(const [tx,tz,h,w,tone] of [[85,-6,10,3.6,'green'],[66,-12,8,3.6,'autumn']] as [number,number,number,number,Tree['tone']][]){
    let best:[number,number]|null=null,bd=1e9
    for(let dx=-12;dx<=12;dx+=1.5)for(let dz=-12;dz<=12;dz+=1.5){const d=Math.hypot(dx,dz);if(d<bd&&clear(tx+dx,tz+dz,1.5)){bd=d;best=[tx+dx,tz+dz]}}
    if(best)trees.push({x:best[0],z:best[1],h,w,tone})
  }
  // only where a tree can stand: off the carriageways, the tracks, the river and the buildings
  // (the crown's trunk clear by a metre; world/build.ts treeClear)
  const n0=trees.length
  for(let i=trees.length-1;i>=0;i--)if(!clear(trees[i].x,trees[i].z,1))trees.splice(i,1)
  // spring: the cherries stand out among the trees in bloom: more of the big trees on the left
  // bank and the street trees are cherries (a hash of the place, so nothing else moves)
  if(SEASON==='spring')for(const t of trees){
    const hsh=Math.abs(Math.sin(t.x*12.9898+t.z*78.233)*43758.5453)%1
    if(t.h>=5&&t.tone!=='autumn'&&hsh<.4&&!(Math.abs(t.x-85)<13&&Math.abs(t.z+6)<13))t.tone='autumn'
  }
  trees.push(...roofTrees)
  // the dressed-stone bank between the Marunouchi tracks and the river (world/rail.ts): weeds and
  // a few shrubs rooted in its joints (the photo: a big green bush low on it, tufts along it)
  {const N=L.riverN,sa=N.project(14,-28).s,sb=N.project(72,0).s
   for(let s=Math.min(sa,sb);s<Math.max(sa,sb);s+=2.5+r()*4){
     const a=N.at(s),nx=a.dz,nz=-a.dx
     const dA=Math.min(L.maruA.project(a.x,a.z).dist,L.maruB.project(a.x,a.z).dist),W=Math.max(1.2,Math.min(13,dA-2.2))
     const f=.15+r()*.7,big=r()<.25
     trees.push({x:a.x+nx*W*f,z:a.z+nz*W*f,y:4.64+(MARU-.42-4.64)*f,h:big?1.6+r()*1.2:.6+r()*.7,w:big?1.6+r()*1.2:.8+r()*.8,tone:r()<.15?'autumn':r()<.6?'dark':'green'})}}
  greenStats.kept=trees.length;greenStats.dropped=n0-trees.length;greenStats.trees=trees.map(t=>[t.x,t.z])
  const out:T.BufferGeometry[][]=[[],[],[],[]]
  const outA:T.BufferGeometry[][]=[[],[],[],[]]
  const trunks:T.BufferGeometry[]=[]
  const tr=new T.CylinderGeometry(.09,.16,1,6);tr.translate(0,.5,0)
  const CARD=new T.PlaneGeometry(1,1);CARD.userData.keepUV=true
  for(const t of trees){
    const y=t.y!==undefined?t.y:t.x>-12&&t.x<82&&t.h<7?MARU-.4+Math.max(0,ground.height(t.x,t.z)-MARU)*.5:ground.height(t.x,t.z)
    trunks.push(place(tr,t.x,y,t.z,1.6,t.h*.55,1.6))
    const SPR=SEASON==='spring'
    const tgt=t.tone==='autumn'&&(!SPR||t.h>=5)?outA:out
    if(t.h>=5){
      // A full, rounded crown (zelkova, cherry): a dome of many small leaf cards over a shell
      // of the crown's ellipsoid, thick at the skin and thinning inside, the inner ones dark and
      // the sunlit skin bright; lit as one crown (normals from its centre). A few main limbs show
      // under it. Autumn crowns: thinner, the twigs between.
      const R=t.w,ch=t.h*.62,cy=y+t.h-ch*.55,cx=t.x,cz=t.z
      // autumn: the reddening crowns thin; spring: the cherries a dense cloud of blossom, the
      // other trees' new leaves lighter and thinner than in summer
      const keep=SPR?(t.tone==='autumn'?1.05:.8):t.tone==='autumn'?.6:1
      const nCard=Math.round(R*R*ch*5.5*keep)
      const sun=new T.Vector3(.45,.75,.48).normalize()
      if(SPR&&t.tone==='autumn'){
        // Cherry in bloom: the blossom hangs in soft rounded clumps along the limbs, not one even
        // skin: each clump a ball of flower cards (its sunlit top white, its underside and the
        // inside of the crown shadowed pink-grey), dark gaps between the clumps where the dark
        // limbs and branches show through
        const nClump=Math.round(11+R*1.8),per=Math.max(8,Math.round(nCard*1.5/nClump))
        for(let j=0;j<nClump;j++){
          const a=r()*6.283,u=-.35+r()*1.25,sb=Math.sqrt(Math.max(0,1-u*u)),rr=.62+r()*.3
          const cdx=Math.cos(a)*sb*rr,cdy=Math.min(.95,u)*rr,cdz=Math.sin(a)*sb*rr
          const CX=cx+cdx*R,CY=cy+cdy*ch*.55,CZ=cz+cdz*R,cr=R*(.28+r()*.14),crN=new T.Vector3(cdx,cdy*1.3+.15,cdz).normalize()
          // the branch out to the clump: from the trunk top, a little kinked, thinning
          {const y0=y+t.h*.42,mxp=cx+cdx*R*.5+(r()-.5)*.6,myp=y0+(CY-y0)*.55+(r()-.2)*.5,mzp=cz+cdz*R*.5+(r()-.5)*.6
           for(const [ax,ay,az,bx,by,bz,ra,rb] of [[cx,y0,cz,mxp,myp,mzp,.1,.065],[mxp,myp,mzp,CX,CY-cr*.2,CZ,.065,.03]]){
             const len=Math.hypot(bx-ax,by-ay,bz-az),br=new T.CylinderGeometry(rb,ra,len,5);br.translate(0,len/2,0)
             br.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(bx-ax,by-ay,bz-az).normalize()));br.translate(ax,ay,az);trunks.push(br)}}
          for(let k=0;k<per;k++){
            const v=new T.Vector3(r()*2-1,r()*2-1,r()*2-1);if(v.lengthSq()>1||v.lengthSq()<1e-3){k--;continue}
            v.normalize();const dep=Math.pow(r(),.3)
            const X=CX+v.x*cr*dep,Y=CY+v.y*cr*.78*dep,Z=CZ+v.z*cr*dep
            const nrm=v.clone().multiplyScalar(.65).add(crN.clone().multiplyScalar(.45)).add(new T.Vector3(0,.12,0)).normalize()
            const lit=nrm.dot(sun)
            // inside the clump or on its underside: dark; the crown's shaded side: mid; the top: white
            // (by where the card sits on its clump, smoothly: top and sun side white, the lower half and
            // the crown's far side shaded, so a clump reads as one soft ball, not salt and pepper)
            const tone=v.y*.55+v.dot(sun)*.35+crN.dot(sun)*.35
            const cls=dep<.4||tone<-.3?0:tone<.05?1:tone<.35?2:3
            const sz=.38+r()*.28
            for(const extra of [0,1.5708]){
              const q=place(CARD,X,Y,Z,sz,sz,sz,r()*6.283+extra,(r()-.5)*1.4,(r()-.5)*1.4)
              const na=q.attributes.normal;for(let i=0;i<na.count;i++)na.setXYZ(i,nrm.x,nrm.y,nrm.z)
              tgt[cls].push(q)
            }
          }
        }
        trunks.push(place(tr,t.x,y+t.h*.3,t.z,1.3,t.h*.25,1.3))
        continue
      }
      for(let k=0;k<nCard;k++){
        // lumpy ellipsoid: radius modulated by a few lobes
        const a=r()*6.283,u=1-r()*1.75,sb=Math.sqrt(Math.max(0,1-u*u))
        const lobe=.86+.14*Math.sin(a*3+t.x)*Math.cos(u*4+t.z)
        const depth=Math.pow(r(),.35)            // most cards near the skin
        const rr=(.55+.45*depth)*lobe
        const dx=Math.cos(a)*sb*rr,dy=u*rr,dz=Math.sin(a)*sb*rr
        const X=cx+dx*R,Y=cy+dy*ch*.55,Z=cz+dz*R
        const nrm=new T.Vector3(dx,dy*1.3+.15,dz).normalize()
        const lit=nrm.dot(sun)
        const cls=depth<.55?0:lit<-.1?1:lit<.45?2:3
        const sz=.55+r()*.45
        for(const extra of [0,1.5708]){
          const q=place(CARD,X,Y,Z,sz,sz,sz,r()*6.283+extra,(r()-.5)*1.4,(r()-.5)*1.4)
          const na=q.attributes.normal;for(let i=0;i<na.count;i++)na.setXYZ(i,nrm.x,nrm.y,nrm.z)
          tgt[cls].push(q)
        }
      }
      // main limbs from the trunk top into the crown
      for(let k=0;k<6;k++){
        const a=r()*6.283,reach=R*(.4+r()*.35),up=ch*(.2+r()*.3)
        const len=Math.hypot(reach,up)
        const b=new T.CylinderGeometry(.05,.11,len,5);b.translate(0,len/2,0)
        trunks.push(place(b,t.x,y+t.h*.42,t.z,1,1,1,-a,-Math.atan2(reach,up)))
      }
      continue
    }
    // shrubs: a few clumps
    const nb=3+Math.floor(r()*3)
    for(let k=0;k<nb;k++){
      const a=r()*6.283,reach=t.w*(.2+r()*.4)
      const bx=t.x+Math.cos(a)*reach,bz=t.z+Math.sin(a)*reach,by=y+t.h*(.3+r()*.4)
      const cw=t.w*(.4+r()*.3),ch=t.h*(.4+r()*.3)
      leafy(tgt,r,bx,by-ch*.3,bz,cw,ch,cw*(.7+r()*.5))
    }
  }
  const g=new T.Group()
  const SPR=SEASON==='spring'
  const greens=SPR?[0x2e4220,0x48622a,0x66843a,0x86a24c]:[0x24331c,0x3a4f2a,0x4f6636,0x67784a],autumns=[0x4a3626,0x6e4c30,0x8a6638,0x7a7046]
  const blossom=[0x93767e,0xc8a6b2,0xe8c8d4,0xf8e8ee]   // the clumps' shadowed insides darker than their lit tops
  out.forEach((l,i)=>bunch(g,leafMat(greens[i]),l))
  outA.forEach((l,i)=>bunch(g,SPR?blossomMat(blossom[i]):leafMat(autumns[i]),l))
  bunch(g,new T.MeshStandardMaterial({color:0x3b3128,roughness:.9}),trunks)
  if(SPR)fallenPetals(g,L,ground)
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  return g
}
