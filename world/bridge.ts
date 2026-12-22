// Hijiri-bashi (聖橋, 1927): a reinforced-concrete arch over the Kanda River gorge. The
// deck the walker stands on, its balustrades and lamps, and the arch below.
import * as T from 'three'
import { HB, DECK, WATER } from './frame'
import { concrete, mat, floor } from '../scene/kit'
import { mergeInto } from './canyon'

export function buildBridge(){
  const g=new T.Group()
  const c=concrete('#b3aea4'),cd=concrete('#8f8a82',false)
  const asph=mat(0x4b4a47,{map:'asphalt_02',rough:.9}),paveM=concrete('#8a857c')
  const acc=new Map<T.Material,T.BufferGeometry[]>()
  const put=(m:T.Material,x0:number,y0:number,z0:number,x1:number,y1:number,z1:number)=>{
    const bx=new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0),Math.max(1,Math.ceil(Math.abs(x1-x0)/3)),1,Math.max(1,Math.ceil(Math.abs(z1-z0)/3)))
    bx.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)
    const p=bx.attributes.position,n=bx.attributes.normal,uv=bx.attributes.uv
    for(let i=0;i<p.count;i++){const ay=Math.abs(n.getY(i)),ax=Math.abs(n.getX(i));uv.setXY(i,(ay>.5?p.getX(i):ax>.5?p.getZ(i):p.getX(i))/3,(ay>.5?p.getZ(i):p.getY(i))/3)}
    let l=acc.get(m);if(!l){l=[];acc.set(m,l)}l.push(bx.toNonIndexed())
  }
  const z0=HB.z0-14,z1=HB.z1+4
  // deck slab, road and the two sidewalks
  put(cd,HB.x0,DECK-1.6,z0,HB.x1,DECK-.25,z1)
  put(asph,HB.x0+3.6,DECK-.3,z0,HB.x1-3.6,DECK-.1,z1)
  for(const [a,b] of [[HB.x0,HB.x0+3.6],[HB.x1-3.6,HB.x1]])put(paveM,a,DECK-.3,z0,b,DECK,z1)
  // balustrades: a solid rail on posts with an open band (as the bridge's concrete rail)
  for(const x of [HB.x0+.15,HB.x1-.15]){
    put(c,x-.22,DECK,z0,x+.22,DECK+.35,z1)               // base
    put(c,x-.25,DECK+.95,z0,x+.25,DECK+1.18,z1)          // rail
    for(let z=z0+.6;z<z1;z+=1.25)put(c,x-.16,DECK+.35,z-.18,x+.16,DECK+.95,z+.18)   // balusters
    for(let z=z0+4;z<z1;z+=18){put(c,x-.4,DECK,z-.45,x+.4,DECK+1.5,z+.45)}          // piers in the rail
  }
  // lamps on the piers
  const pole=mat(0x2f3133,{rough:.5,metal:.5})
  for(let z=z0+4;z<z1;z+=36)for(const x of [HB.x0+.15,HB.x1-.15]){
    const p=new T.CylinderGeometry(.09,.12,4.2,8);p.translate(x,DECK+1.5+2.1,z);let l=acc.get(pole);if(!l){l=[];acc.set(pole,l)}l.push(p.toNonIndexed())
    const h=new T.BoxGeometry(.5,.5,.5);h.translate(x,DECK+5.9,z);l.push(h.toNonIndexed())
  }
  // the arch: a broad barrel under the deck spanning the gorge, spandrel walls with
  // openings over the haunches
  {
    const span=64,rise=11,zc=0,yb=WATER+3.2
    const pos:number[]=[],idx:number[]=[],uv:number[]=[]
    const n=32
    for(let i=0;i<=n;i++){
      const t=i/n,z=zc-span/2+span*t,y=yb+rise*(1-Math.pow(2*t-1,2))
      for(const x of [HB.x0+.6,HB.x1-.6]){pos.push(x,y,z);uv.push(x/3,z/3)}
    }
    for(let i=0;i<n;i++){const a=i*2,b=a+1,cc=a+2,d=a+3;idx.push(a,cc,b,b,cc,d)}
    const ag=new T.BufferGeometry();ag.setAttribute('position',new T.Float32BufferAttribute(pos,3));ag.setAttribute('uv',new T.Float32BufferAttribute(uv,2));ag.setIndex(idx);ag.computeVertexNormals()
    const m2=c.clone();m2.side=T.DoubleSide
    g.add(new T.Mesh(ag,m2))
    // arch ring faces and spandrel columns
    for(const x of [HB.x0+.6,HB.x1-.6]){
      for(let i=0;i<n;i++){
        const t=(i+.5)/n,z=zc-span/2+span*t,y=yb+rise*(1-Math.pow(2*t-1,2))
        put(c,x-.5,y-1.2,z-span/n/2-.05,x+.5,y+.3,z+span/n/2+.05)
        if(i%3===1&&y<DECK-3)put(c,x-.45,y,z-.5,x+.45,DECK-1.6,z+.5)
      }
    }
    for(const z of [zc-span/2,zc+span/2])put(cd,HB.x0,WATER-1,z-3,HB.x1,DECK-1.6,z+3)
  }
  for(const [m,l] of acc)mergeInto(g,m,l,400)
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  // walking: the east sidewalk, the west one, and the road between (whole deck)
  floor(-(HB.z1+4),HB.x0+.5,-(HB.z0-14),HB.x1+.1,DECK)
  return g
}
