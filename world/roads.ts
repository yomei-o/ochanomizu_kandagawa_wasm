// Streets from OpenStreetMap (© OpenStreetMap contributors): asphalt ribbons on the ground
// with worn white edge lines, and the white guard fence along the road on the north bank of
// the gorge (the far left of the photo).
import * as T from 'three'
import { Path, sweep, along, type P2 } from './path'
import type { Osm, Lines } from './osm'
import type { Ground } from './ground'
import { mat, walkedAsphalt, floor } from '../scene/kit'
import { mergeInto } from './canyon'

export const WIDTH:Record<string,number>={trunk:15,primary:14,secondary:12,tertiary:9,unclassified:6,residential:5.5,living_street:4.5,service:3.5,pedestrian:5}

export function buildRoads(osm:Osm,L:Lines,ground:Ground,skip:(x:number,z:number)=>boolean){
  const g=new T.Group()
  const asph=mat(0xeeece6,{map:'asphalt_02',rough:.92})
  const line=mat(0xbdbab2,{rough:.8})
  const fence=mat(0xd8d8d2,{rough:.5,metal:.3})
  const roads:T.BufferGeometry[]=[],lines:T.BufferGeometry[]=[],fences:T.BufferGeometry[]=[],kerbs:T.BufferGeometry[]=[],holes:T.BufferGeometry[]=[]
  for(const r of osm.roads){
    const w=WIDTH[r.k];if(!w||r.bridge)continue
    const pts=(r.id===254325088?L.sotobori.pts:r.g).filter(p=>Math.hypot(p[0],p[1])<700)
    if(pts.length<2)continue
    const P=new Path(pts as P2[])
    if(P.len<4)continue
    // follow the ground, a hair above it; leave out what is over the gorge
    // (Sotobori-dori stays at street level over the Marunouchi portal's box)
    const sbd=r.id===254325088
    const y=(s:number)=>{const a=P.at(s),gh=ground.height(a.x,a.z);return (sbd&&a.x>-15&&a.x<85?L.sbY!(a.x,a.z):gh)+.06}
    let s0=-1
    const flush=(s1:number)=>{if(s0>=0&&s1-s0>2){
      roads.push(sweep(P,[[w/2,0],[-w/2,0]],y,{s0,s1,step:3,tile:6}))
      if(w>=9)for(const sd of [w/2-.4,-(w/2-.4)])lines.push(sweep(P,[[sd+.08,.01],[sd-.08,.01]],y,{s0,s1,step:3}))
      // the centre line: dashes 5 m on, 5 m off (two lanes and more)
      if(w>=8)for(let d=s0+2;d+5<s1;d+=10)lines.push(sweep(P,[[.07,.012],[-.07,.012]],y,{s0:d,s1:d+5,step:2.5}))
      // granite kerbs, 15 cm up, both sides (streets with sidewalks)
      if(w>=6)for(const sd of [1,-1]){const e=sd*w/2
        const sec:P2[]=sd>0?[[e+.22,-.05],[e+.22,.15],[e,.15],[e,-.05]]:[[e,-.05],[e,.15],[e-.22,.15],[e-.22,-.05]]
        kerbs.push(sweep(P,sec,y,{s0,s1,step:3}))}
      // manholes (cast iron discs) now and then in the lanes
      for(let d=s0+7;d<s1;d+=23+((d*7.3)%11)){const a=P.at(d),o=((d*3.1)%1-.5)*w*.5,disc=new T.CylinderGeometry(.32,.32,.02,14)
        disc.translate(a.x+a.dz*o,y(d)+.012,a.z-a.dx*o);holes.push(disc.toNonIndexed())}
      // zebra crossings where the street ends at a junction (both ends of a mapped way)
      if(w>=6)for(const [d0,dir] of [[s0,1],[s1,-1]] as [number,number][]){if(s1-s0<30)continue
        for(let k=-w/2+.6;k<w/2-.5;k+=.9)lines.push(sweep(P,[[k+.225,.013],[k-.225,.013]],y,{s0:d0+dir*3.5-1.5,s1:d0+dir*3.5+1.5,step:1.5}))}
    }s0=-1}
    for(let s=0;s<=P.len;s+=2){const a=P.at(s);const bad=skip(a.x,a.z);if(bad)flush(s);else if(s0<0)s0=s}
    flush(P.len)
    // walking: square tiles along the street at the ground's height (track frame: x = -z, z = x)
    for(let s=0;s<=P.len;s+=2){
      const a=P.at(s);if(Math.hypot(a.x,a.z)>300||skip(a.x,a.z))continue
      const hw=Math.min(w,8)/2,yy=r.id===254325088&&a.x>-15&&a.x<85?L.sbY!(a.x,a.z):ground.height(a.x,a.z)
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
  mergeInto(g,mat(0x9c9890,{rough:.8}),kerbs,300);mergeInto(g,mat(0x3a3936,{rough:.6,metal:.4}),holes,300)
  g.traverse(o=>{if(o instanceof T.Mesh){o.receiveShadow=true;o.castShadow=false}})
  void walkedAsphalt
  return g
}
