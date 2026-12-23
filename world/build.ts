// Everything on the real ground, shared by the WebGL viewer and the WASM page:
// GSI elevation and aerial photo, OSM buildings and railways, the modelled gorge,
// the bridges and the trains. `io` hides fetch (browser) versus files (Node).
import * as T from 'three'
import { loadSurfaces, record, walkways, obstacles, setSeason } from '../scene/kit'
import { Ground, parseDem, buildGround, processPhoto } from './ground'
import { lines, type Osm, type Lines } from './osm'
import { banks, canyonHole, buildCanyon, jrRail, MARU, MARU_PORTAL_N, SB_EDGE } from './canyon'
import { buildRail } from './rail'
import { buildTown } from './town'
import { buildBridge } from './bridge'
import { buildGreen } from './green'
import { setWorldSeason, type WorldSeason } from './season'
import { buildRoads, WIDTH } from './roads'
import { carModel, timetable, placeCars, type CarModel } from './trains'
import { PHOTO_VIEW, HB, WATER } from './frame'

export type IO={
  bin:(name:string)=>Promise<ArrayBuffer>
  json:(name:string)=>Promise<any>
  image:(name:string)=>Promise<HTMLCanvasElement>
  texture:(name:string)=>Promise<T.Texture>
}

export { PHOTO_VIEW }

// The levelled railway beds over the DEM.
function override(L:Lines){
  return (x:number,z:number,h:number)=>{
    if(x>-160&&x<300){
      const s=L.riverS.project(x,z)
      if(s.lat<0&&s.dist<80){
        const c=L.chuoS.project(x,z)
        if(c.lat>-4&&c.dist<60)return jrRail(x)-.6
      }
    }
    // The Marunouchi north portal is the south edge of Sotobori-dori, which crosses the line at a
    // shallow angle: south of the edge the open cutting (down to the bridge), north of it the
    // street; under the street, where the tracks run, the tunnel's floor (the road is its roof).
    if(x>-20&&x<82){
      const r=L.sotobori.project(x,z),a=L.maruA.project(x,z),b=L.maruB.project(x,z)
      const corridor=a.lat>-8.5&&b.lat<8.5&&a.dist<30
      if(r.dist<10&&r.lat>=-SB_EDGE-1&&r.lat<SB_EDGE+2.5&&corridor&&x>8)return Math.min(h,MARU-.5)   // (to behind the tunnel's walls: no ground pokes in)
      if(r.dist<10&&r.lat>=-SB_EDGE+1.5&&r.lat<SB_EDGE+1)return L.sbY!(x,z)
      const n=L.riverN.project(x,z)
      // the cutting's floor, easing down to the revetment's top (4.6) over the last 2 m: one smooth
      // surface, no ridges between the grid's cells
      if(x>8&&r.lat<-SB_EDGE+1.5&&n.lat>0&&n.dist<40&&a.lat>-11&&b.lat<9&&a.dist<30)return Math.min(h,MARU-.5,4.6+Math.max(0,n.lat-.8)*.6)
    }
    return h
  }
}

// Where a tree may stand: not on a carriageway (centreline + half its width + the margin),
// a track (3 m + margin from any rail), the river between its banks, or in a building.
export function treeClear(osm:Osm,L:Lines,blds:{g:[number,number][]}[]){
  const roads=osm.roads.filter(r=>WIDTH[r.k]&&!r.bridge).map(r=>({w:WIDTH[r.k],g:r.g}))
  const segDist=(x:number,z:number,g:[number,number][])=>{let d=1e9;for(let i=1;i<g.length;i++){const ax=g[i-1][0],az=g[i-1][1],bx=g[i][0]-ax,bz=g[i][1]-az,l=bx*bx+bz*bz||1;const t=Math.max(0,Math.min(1,((x-ax)*bx+(z-az)*bz)/l));d=Math.min(d,Math.hypot(x-ax-bx*t,z-az-bz*t))}return d}
  const inside=(x:number,z:number,g:[number,number][])=>{let c=false;for(let i=0,j=g.length-1;i<g.length;j=i++){const [xi,zi]=g[i],[xj,zj]=g[j];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c}return c}
  const near=blds.filter(b=>Math.hypot(b.g[0][0],b.g[0][1])<900)
  return (x:number,z:number,m:number)=>{
    for(const r of roads)if(segDist(x,z,r.g as [number,number][])<r.w/2+m)return false
    for(const r of osm.rails)if(segDist(x,z,r.g as [number,number][])<3+m)return false
    const n=L.riverN.project(x,z),s=L.riverS.project(x,z)
    if(n.dist<60&&s.dist<60&&n.lat<m&&s.lat>-m)return false
    for(const b of near)if(Math.abs(b.g[0][0]-x)<150&&Math.abs(b.g[0][1]-z)<150&&inside(x,z,b.g as [number,number][]))return false
    return true
  }
}

// Sotobori-dori falls gently east (about 3 %) past the Marunouchi portal: its surface is the
// DEM along the centreline, smoothed over +-24 m, lifted just enough over the tunnel's roof
// (MARU+4.5) with a long, soft ramp either side, so the street is one slope with no steps.
function sotoboriProfile(L:Lines,ground:Ground){
  const R=L.sotobori,step=2,n=Math.ceil(R.len/step)+1
  const raw:number[]=[];for(let i=0;i<n;i++){const a=R.at(i*step);raw.push(ground.raw(a.x,a.z))}
  const k=12,sm=raw.map((_,i)=>{let a=0,c=0;for(let j=-k;j<=k;j++){const q=raw[Math.min(n-1,Math.max(0,i+j))];const w=1-Math.abs(j)/(k+1);a+=q*w;c+=w}return a/c})
  // the lift: full where the deck spans the tracks (x 14-42), fading over 30 m
  const need=MARU+4.6
  let lift=0;for(let i=0;i<n;i++){const x=R.at(i*step).x;if(x>14&&x<42)lift=Math.max(lift,need-sm[i])}
  const prof=sm.map((v,i)=>{const x=R.at(i*step).x;const d=x<14?14-x:x>42?x-42:0;const t=Math.max(0,1-d/30);return v+lift*t*t*(3-2*t)})
  return (x:number,z:number)=>{const s=Math.max(0,Math.min(R.len,R.project(x,z).s))/step,i=Math.min(n-2,Math.floor(s)),f=s-i;return prof[i]*(1-f)+prof[i+1]*f}
}

export async function loadWorld(io:IO,step:(s:string)=>void|Promise<void>=()=>{},opts:{normals?:boolean,detail?:number,season?:WorldSeason}={}){
  setSeason('summer')
  setWorldSeason(opts.season??'spring')
  const [nearB,farB,osm,plateau,nearP,farP]=await Promise.all([
    io.bin('dem_near.bin'),io.bin('dem_far.bin'),io.json('osm.json') as Promise<Osm>,io.json('plateau.json'),io.image('photo_near.jpg'),io.image('photo_far.jpg')])
  await loadSurfaces(io.texture,opts.normals)
  walkways.length=0;obstacles.length=0
  record(true)
  await step('data')
  const ground=new Ground(parseDem(nearB),parseDem(farB))
  const L=lines(osm)
  // smooth the town's ground, not the gorge, its banks and the wooded slope above the Marunouchi
  ground.flatten((x,z)=>{
    if(x<-250||x>800)return false
    const n=L.riverN.project(x,z),s=L.riverS.project(x,z)
    return (n.dist<28&&n.lat<26)||(s.dist<28&&s.lat>-26)||(n.lat<0&&s.lat>0&&n.dist<200)
  })
  const B=banks(L,ground)
  L.sbY=sotoboriProfile(L,ground)
  ground.override=override(L)
  const hole=canyonHole(L)
  // also leave out the terrain under Hijiri-bashi's deck
  ground.hole=(x,z)=>hole(x,z)||(x>HB.x0+.5&&x<HB.x1-.5&&z>HB.z0-12&&z<HB.z1+2&&ground.raw(x,z)<17)
  const world=new T.Group()
  world.add(buildGround(ground,processPhoto(nearP,640,ground),processPhoto(farP,5000,ground),opts.detail??1))
  await step('ground')
  world.add(buildCanyon(L,B))
  world.add(buildRail(L,(x,z)=>ground.height(x,z)))
  world.add(buildBridge())
  await step('rail')
  // OSM buildings: everything within 450 m, and the view east to 2.5 km
  const keep=(x:number,z:number)=>Math.hypot(x,z)<450||(x>0&&Math.abs(Math.atan2(z,x)-.35)<.75)
  // PLATEAU also has the station's canopies and the deck over the west end of the tracks as
  // 'buildings': the railway corridor is modelled, leave them out
  const skip=(x:number,z:number)=>{
    if(hole(x,z))return true
    if(x>-170&&x<300){const s=L.riverS.project(x,z),c=L.chuoS.project(x,z);if(s.lat<.5&&c.lat>-2.5&&c.dist<70)return true}
    return false
  }
  // PLATEAU footprints with their measured heights (all of them), OSM where PLATEAU has none
  const pb=(plateau.buildings as {id:string,g:[number,number][],h:number}[]).map((b,i)=>({id:-1-i,key:b.id,g:b.g,h:b.h,lv:null,mh:null,ml:null,part:false,k:'yes'}))
  // the row of old wooden houses on the north bank, between the river and the street, east to the arch
  const riverside=(x:number,z:number)=>{
    if(x<40||x>330)return null;const n=L.riverN.project(x,z);if(!(n.lat>0&&n.lat<22&&n.dist<40))return null
    const d=L.riverN.dir(n.s,4),a=L.riverN.at(n.s)
    // the normal pointing away from the water: the side the point is on
    let nx=d.dz,nz=-d.dx;if((x-a.x)*nx+(z-a.z)*nz<0){nx=-nx;nz=-nz}
    return {tx:d.dx,tz:d.dz,nx,nz}
  }
  world.add(buildTown(pb,ground,skip,{radius:2600,keep,riverside}))
  world.add(buildGreen(L,ground,treeClear(osm,L,pb)))
  world.add(buildRoads(osm,L,ground,(x,z)=>ground.hole!(x,z)))
  record(false)
  await step('town')
  const tt=timetable(L)
  const models:CarModel[]=[]
  for(const k of ['chuo','sobu','maru'] as const)for(const cab of [false,true])models.push(carModel(k,cab))
  return {world,ground,lines:L,models,timetable:tt,walkways:[...walkways],obstacles:[...obstacles]}
}

// What the WASM renderer needs besides meshes: where to start, the track frame, the eye
// height and the lens.
export function wasmLayout(){
  const p=PHOTO_VIEW
  // The WASM camera: yaw about y with 0 looking along -z; our yaw: from +x toward +z.
  const dx=Math.cos(p.yaw),dz=Math.sin(p.yaw)
  return {spawn:[p.x,p.z,Math.atan2(-dx,-dz),p.pitch],view:[1,0,p.y,p.fov],region:[-130,-170,660,380,WATER]}
}

// The cars for the WASM renderer: model index (the order of `models`) and a row-major 3x4.
export function carFloats(models:CarModel[],places:ReturnType<typeof placeCars>){
  const out=new Float32Array(places.length*13)
  places.forEach((c,i)=>{
    const k=models.findIndex(m=>m.kind===c.kind&&m.cab===c.cab),e=c.m.elements
    out[i*13]=k
    // three.js is column-major: row r = e[r], e[4+r], e[8+r], e[12+r]
    for(let r=0;r<3;r++)for(let q=0;q<4;q++)out[i*13+1+r*4+q]=e[q*4+r]
  })
  return out
}
