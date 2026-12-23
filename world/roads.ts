// Streets from OpenStreetMap (© OpenStreetMap contributors): asphalt ribbons on the ground
// with worn white edge lines, and the white guard fence along the road on the north bank of
// the gorge (the far left of the photo).
import * as T from 'three'
import { Path, sweep, along, type P2 } from './path'
import type { Osm, Lines } from './osm'
import type { Ground } from './ground'
import { mat, walkedAsphalt, floor } from '../scene/kit'
import { mergeInto } from './canyon'

const WIDTH:Record<string,number>={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5}

export function buildRoads(osm:Osm,L:Lines,ground:Ground,skip:(x:number,z:number)=>boolean){
  const g=new T.Group()
  const asph=mat(0x5b5a56,{map:'asphalt_02',rough:.92})
  const line=mat(0xbdbab2,{rough:.8})
  const fence=mat(0xd8d8d2,{rough:.5,metal:.3})
  const roads:T.BufferGeometry[]=[],lines:T.BufferGeometry[]=[],fences:T.BufferGeometry[]=[]
  for(const r of osm.roads){
    const w=WIDTH[r.k];if(!w||r.bridge)continue
    const pts=(r.id===254325088?L.sotobori.pts:r.g).filter(p=>Math.hypot(p[0],p[1])<700)
    if(pts.length<2)continue
    const P=new Path(pts as P2[])
    if(P.len<4)continue
    // follow the ground, a hair above it; leave out what is over the gorge
    // (Sotobori-dori stays at street level over the Marunouchi portal's box)
    const sbd=r.id===254325088
    const y=(s:number)=>{const a=P.at(s),gh=ground.height(a.x,a.z);return (sbd&&a.x>0&&a.x<80?Math.max(gh,10.8):gh)+.06}
    let s0=-1
    const flush=(s1:number)=>{if(s0>=0&&s1-s0>2){
      roads.push(sweep(P,[[w/2,0],[-w/2,0]],y,{s0,s1,step:3,tile:6}))
      if(w>=9)for(const sd of [w/2-.4,-(w/2-.4)])lines.push(sweep(P,[[sd+.08,.01],[sd-.08,.01]],y,{s0,s1,step:3}))
    }s0=-1}
    for(let s=0;s<=P.len;s+=2){const a=P.at(s);const bad=skip(a.x,a.z);if(bad)flush(s);else if(s0<0)s0=s}
    flush(P.len)
    // walking: square tiles along the street at the ground's height (track frame: x = -z, z = x)
    for(let s=0;s<=P.len;s+=2){
      const a=P.at(s);if(Math.hypot(a.x,a.z)>300||skip(a.x,a.z))continue
      const hw=Math.min(w,8)/2,yy=r.id===254325088&&a.x>0&&a.x<80?Math.max(ground.height(a.x,a.z),10.8):ground.height(a.x,a.z)
      floor(-a.z-hw,a.x-hw,-a.z+hw,a.x+hw,yy)
    }
  }
  // the guard fence along the north-bank road above the gorge (white posts and two rails)
  {
    const f=L.riverN.offset(13.5,2),s0=f.project(-60,-40).s,s1=f.project(-8,-40).s   // on east: world/rail.ts (along Sotobori-dori)
    const y=(s:number)=>{const a=f.at(s);return ground.height(a.x,a.z)}
    for(const h of [.75,.4])fences.push(sweep(f,[[.04,h-.05],[.04,h+.05],[-.04,h+.05],[-.04,h-.05]],y,{s0,s1,step:2,closed:true}))
    for(const a of along(f,2,s0,s1)){const p=new T.BoxGeometry(.08,.85,.08);p.translate(a.x,y(a.s)+.42,a.z);fences.push(p.toNonIndexed())}
  }
  mergeInto(g,asph,roads,300);mergeInto(g,line,lines,300);mergeInto(g,fence,fences,300)
  g.traverse(o=>{if(o instanceof T.Mesh){o.receiveShadow=true;o.castShadow=false}})
  void walkedAsphalt
  return g
}
