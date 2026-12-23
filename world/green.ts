// Trees and shrubs: street trees along the north-bank road and Hijiri-bashi's approaches,
// the shrubs on the slope above the Marunouchi tracks, the station's planting. Crowns are
// clumps of leaf cards (never spheres), with trunks and a few branches.
import * as T from 'three'
import { leafy, leafMat, random, at as place, bunch } from '../scene/kit'
import type { Lines } from './osm'
import type { Ground } from './ground'
import { MARU } from './canyon'
import { roofTrees } from './town'

export const greenStats:{kept:number,dropped:number,trees:[number,number][]}={kept:0,dropped:0,trees:[]}
type Tree={x:z,z:number,h:number,w:number,tone:'green'|'autumn'|'dark',y?:number}
type z=number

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
    const tgt=t.tone==='autumn'?outA:out
    if(t.h>=5){
      // A full, rounded crown (zelkova, cherry): a dome of many small leaf cards over a shell
      // of the crown's ellipsoid, thick at the skin and thinning inside, the inner ones dark and
      // the sunlit skin bright; lit as one crown (normals from its centre). A few main limbs show
      // under it. Autumn crowns: thinner, the twigs between.
      const R=t.w,ch=t.h*.62,cy=y+t.h-ch*.55,cx=t.x,cz=t.z
      const keep=t.tone==='autumn'?.6:1
      const nCard=Math.round(R*R*ch*5.5*keep)
      const sun=new T.Vector3(.45,.75,.48).normalize()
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
  const greens=[0x24331c,0x3a4f2a,0x4f6636,0x67784a],autumns=[0x4a3626,0x6e4c30,0x8a6638,0x7a7046]
  out.forEach((l,i)=>bunch(g,leafMat(greens[i]),l))
  outA.forEach((l,i)=>bunch(g,leafMat(autumns[i]),l))
  bunch(g,new T.MeshStandardMaterial({color:0x3b3128,roughness:.9}),trunks)
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  return g
}
