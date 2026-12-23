// Node bake: build the scene and write it as one TKPS file, plus the cars at t (CARS_T, s)
// next to it (cars.bin: n x 13 floats) for the native tools.
import { writeFileSync, readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { readTexture } from './stubs/surfaces'
import { loadWorld, wasmLayout, carFloats, type IO } from '../world/build'
import { placeCars } from '../world/trains'
import { walkScene, FileSink } from './export'

const data=resolve(__dirname,'../../assets/data')   // __dirname is bake/.cache
const io:IO={
  bin:async n=>{const b=readFileSync(resolve(data,n));return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)},
  json:async n=>JSON.parse(readFileSync(resolve(data,n),'utf8')),
  image:async n=>{const im=await loadImage(readFileSync(resolve(data,n)));const c=createCanvas(im.width,im.height);c.getContext('2d').drawImage(im,0,0);return c as any},
  texture:readTexture,
}

export async function bake(out:string) {
  const t0=Date.now()
  const log=(s:string)=>console.log(((Date.now()-t0)/1000).toFixed(1)+'s',s)
  // SKY=spring: the spring day (the page's default; the cherries in bloom); SKY=clear: the clear
  // late-autumn afternoon of the photo; else the overcast 'day' (WSEASON=spring|autumn, autumn default)
  const SKY=process.env.SKY,season=SKY==='spring'?'spring':SKY==='clear'?'autumn':process.env.WSEASON==='spring'?'spring':'autumn'
  const {world,models,timetable,walkways,obstacles}=await loadWorld(io,log,{season})
  const eras:Record<string,any>={[SKY==='clear'||SKY==='spring'?SKY:'day']:world}
  for(const m of models)eras['car:'+m.name]=m.group
  const sink=new FileSink()
  await walkScene(eras,{obstacles,walkways,layout:wasmLayout()},sink)
  const bytes=sink.bytes()
  writeFileSync(out,bytes)
  const cars=carFloats(models,placeCars(timetable,Number(process.env.CARS_T??0)))
  writeFileSync(resolve(dirname(out),'cars.bin'),Buffer.from(cars.buffer))
  log(`written: ${sink.nMesh} meshes, ${sink.stats.vertices} vertices, ${sink.stats.triangles} triangles, `+
    `${sink.nTex} textures, ${sink.nMat} materials, ${(bytes.length/1048576).toFixed(1)} MiB, ${cars.length/13} cars`)
}
