// Coordinates. World: metres, x east, z south, y up = height above sea level (T.P.).
// Origin: the middle of Hijiri-bashi (聖橋), 35.69975 N 139.76554 E.
// The "track frame" of the renderer is the world turned so that u = x and v = -z
// (the WASM walker keeps its walkways in it; view[0..1] = (1, 0)).
import * as T from 'three'

export const D={x:1,z:0}          // along (u)
export const N={x:0,z:-1}         // across (v)
export const toWorld=(u:number,v:number)=>({x:u*D.x+v*N.x,z:u*D.z+v*N.z})
export const toTrack=(x:number,z:number)=>({u:x*D.x+z*D.z,v:x*N.x+z*N.z})

// Levels (T.P. metres), from the GSI 5 m DEM and photos.
export const WATER=1.2            // the Kanda River, tidal, about 1 m
export const JR=11.1              // JR rail top at Ochanomizu station
export const PLAT=JR+1.1          // platform top
export const DECK=18.9            // Hijiri-bashi deck (sidewalk) over the river (both street ends ~18.4)
// Hijiri-bashi: its east railing (the photo is taken leaning on it).
export const HB={x0:-11.5,x1:10.6,z0:-46,z1:50}

// The photographer's view (both reference photos): from the east railing of
// Hijiri-bashi, over the river, looking east-south-east down the canyon.
// yaw: radians from +x toward +z (south); pitch down negative. fov: vertical, 4:3.
export const PHOTO_VIEW={x:10.55,z:-8,y:DECK+1.55,yaw:.49,pitch:-.13,fov:50}

// Indirect light probes (bake/gi.mjs): a grid in the track frame over the canyon.
export const GI={u0:-20,v0:-140,y0:-1,nu:150,nv:110,ny:16,pu:2.5,pv:2.5,py:2}

export function viewDir(yaw:number,pitch:number){
  return new T.Vector3(Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),Math.sin(yaw)*Math.cos(pitch))
}
