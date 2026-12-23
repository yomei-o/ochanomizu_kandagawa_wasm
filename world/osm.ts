// The OpenStreetMap features the scene is laid out from (bake/data.mjs → osm.json),
// chained into whole tracks and river banks. © OpenStreetMap contributors (ODbL).
import { Path, type P2 } from './path'

export type OsmBuilding={id:number,key?:string,g:P2[],h:number|null,lv:number|null,mh:number|null,ml:number|null,part:boolean,k:string,n?:string}
export type Osm={buildings:OsmBuilding[],rails:{id:number,line:string,tunnel:boolean,bridge:string|null,g:P2[]}[],
  platforms:{id:number,ref:string|null,tunnel:boolean,g:P2[]}[],water:{rel:number,role:string,g:P2[]}[],
  roads:{id:number,k:string,name:string|null,bridge:string|null,layer:number|null,lanes:number|null,g:P2[]}[]}

// Join ways (by id, each optionally reversed with a leading '-') into one polyline.
function chain(osm:Osm,ids:string[]){
  const pts:P2[]=[]
  for(const id of ids){
    const rev=id.startsWith('-'),w=osm.rails.find(r=>r.id===Number(rev?id.slice(1):id))
    if(!w)throw Error('no way '+id)
    const g=rev?[...w.g].reverse():w.g
    for(const p of g)if(!pts.length||Math.hypot(p[0]-pts[pts.length-1][0],p[1]-pts[pts.length-1][1])>.3)pts.push(p)
  }
  return new Path(pts)
}

export type Lines={chuoN:Path,chuoS:Path,sobuA:Path,sobuB:Path,maruA:Path,maruB:Path,
  riverN:Path,riverS:Path,platforms:P2[][],sotobori:Path,
  sbY?:(x:number,z:number)=>number}   // Sotobori-dori's road surface: one smooth slope (world/build.ts)

export function lines(osm:Osm):Lines{
  // All run west → east (toward Akihabara / Kanda).
  const chuoN=chain(osm,['1414342138','645982034','1565065314','638655475','638655473','137964516','171225090','143819527']).smooth(2,4)
  const chuoS=chain(osm,['-211148725','-1565099677','-645982052','-638655476','-638655472','-28728110','-171225087','-171225089']).smooth(2,4)
  const sobuA=chain(osm,['746751547','1433501319','249149387','496678289','137958727','1410539132','1410539131']).smooth(2,4)
  const sobuB=chain(osm,['-171216007','-1433501320','-1565444286','-645982045','-496678290','-181579928','-1410539134','-1410539133']).smooth(2,4)
  // Marunouchi, north-west (Hongo) → over the river → south-east into the tunnel.
  const maruA=chain(osm,['-665043832','-495005748','-171491644','-495005745','171491638']).smooth(2,4)
  const maruB=chain(osm,['184693566','171491642','495005747','171491643','495005746','171491641']).smooth(2,4)
  // River banks: the Kanda River polygon's two long sides, west → east.
  const outer=osm.water.filter(w=>w.role==='outer')
  const pick=(fn:(p:P2[])=>boolean)=>{
    let best:P2[]=[]
    for(const w of outer){const q=w.g.filter(p=>p[0]>-400&&p[0]<1200&&Math.abs(p[1])<600);if(q.length>best.length&&fn(q))best=q}
    return best
  }
  // the north side has the bigger z at x=0 being smaller
  const sides=outer.map(w=>w.g.filter(p=>p[0]>-400&&p[0]<1000&&Math.abs(p[1])<600)).filter(q=>q.length>10)
  const zAt0=(q:P2[])=>{let b=q[0];for(const p of q)if(Math.abs(p[0])<Math.abs(b[0]))b=p;return b[1]}
  sides.sort((a,b)=>zAt0(a)-zAt0(b))
  void pick
  const ord=(q:P2[])=>q[0][0]<q[q.length-1][0]?q:[...q].reverse()
  const riverN=new Path(ord(sides[0])).smooth(2,2)
  const riverS=new Path(ord(sides[sides.length-1])).smooth(2,2)
  const platforms=osm.platforms.filter(p=>!p.tunnel&&(p.ref==='1;2'||p.ref==='3;4')).map(p=>p.g)
  // Sotobori-dori on the north bank (west → east), the street over the Marunouchi portal
  const sb=osm.roads.find(r=>r.id===254325088)
  const sotobori=new Path(sb?[...sb.g].sort((a,b)=>a[0]-b[0]) as P2[]:[[-60,-50],[120,4]]).smooth(2,3)
  return {chuoN,chuoS,sobuA,sobuB,maruA,maruB,riverN,riverS,platforms,sotobori}
}
