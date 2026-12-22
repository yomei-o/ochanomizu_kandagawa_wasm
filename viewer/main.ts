// three.js (WebGL) viewer of the Kanda River gorge from Hijiri-bashi: the same scene the
// WASM software renderer draws (world/), here with WebGL as the reference look.
import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { loadWorld, PHOTO_VIEW } from '../world/build'
import { placeCars } from '../world/trains'
import { browserIO } from '../web/io'
import { base } from '../web/surfaces'
import { viewDir, WATER } from '../world/frame'

const params=new URLSearchParams(location.search)
const status=document.getElementById('status')!
const say=(s:string)=>{status.textContent=s}
const bin=async(u:string)=>{const r=await fetch(u);if(!r.ok)throw Error(u);return r.arrayBuffer()}

// An RGBE panorama (bake/sky.mjs) as a float texture.
function skyTexture(b:ArrayBuffer){
  const dv=new DataView(b),w=dv.getUint32(4,true),h=dv.getUint32(8,true),q=new Uint8Array(b,12)
  const f=new Float32Array(w*h*4)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,o=((h-1-y)*w+x)*4,e=q[i*4+3],s=e?Math.pow(2,e-136):0
    f[o]=(q[i*4]+.5)*s;f[o+1]=(q[i*4+1]+.5)*s;f[o+2]=(q[i*4+2]+.5)*s;f[o+3]=1
  }
  const t=new T.DataTexture(f,w,h,T.RGBAFormat,T.FloatType)
  t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.LinearSRGBColorSpace
  t.magFilter=t.minFilter=T.LinearFilter;t.generateMipmaps=false;t.wrapS=T.RepeatWrapping;t.needsUpdate=true
  return t
}

async function main(){
  const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.setSize(innerWidth,innerHeight)
  renderer.toneMapping=T.AgXToneMapping
  renderer.toneMappingExposure=Number(params.get('exposure')??1.6)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  document.body.prepend(renderer.domElement)
  say('地形と建物のデータを読み込み中')
  base.path='../'
  const skyB=await bin('../data/sky_overcast.bin')
  const {world,models,timetable}=await loadWorld(browserIO,s=>say('組み立て中: '+s),{normals:true})
  const scene=new T.Scene()
  const sky=skyTexture(skyB)
  scene.background=sky;scene.environment=sky
  scene.backgroundIntensity=1;scene.environmentIntensity=1
  // overcast: a faint, high sun from the south-west through the cloud
  const sunDir=new T.Vector3(-.45,.75,.48).normalize()
  const sun=new T.DirectionalLight(0xfff2e0,.6)
  sun.castShadow=true;sun.shadow.mapSize.set(4096,4096)
  const S=220;Object.assign(sun.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:1,far:1200})
  sun.shadow.bias=-.0004;sun.shadow.normalBias=.06;sun.shadow.radius=6
  scene.add(sun,sun.target)
  scene.fog=new T.FogExp2(0xb8bcc4,.0006)
  scene.add(world)
  // the river as a mirror (the WASM renderer draws a reflection pass the same way)
  world.traverse(o=>{if(o instanceof T.Mesh&&(o.material as any).userData?.water){
    const rg=o.geometry.clone();rg.translate(0,-WATER,0);rg.rotateX(Math.PI/2)
    const refl=new Reflector(rg,{textureWidth:innerWidth,textureHeight:innerHeight,color:0x9aa3a0,clipBias:.003})
    const m=refl.material as T.ShaderMaterial
    m.fragmentShader=m.fragmentShader.replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );',
      'vec3 body=vec3(.028,.036,.03);gl_FragColor=vec4(mix(body,base.rgb*color,.82),1.);')
    refl.rotation.x=-Math.PI/2;refl.position.y=WATER
    o.visible=false;o.parent!.add(refl)
  }})
  // trains
  const proto=new Map<string,T.Group>();for(const mm of models)proto.set(mm.name,mm.group)
  const trainGroup=new T.Group();scene.add(trainGroup)
  let tTrain=Number(params.get('t')??0)
  const placeTrains=()=>{
    trainGroup.clear()
    for(const c of placeCars(timetable,tTrain)){
      const g=proto.get(c.kind+(c.cab?'_cab':''))!.clone()
      g.matrixAutoUpdate=false;g.matrix.copy(c.m);trainGroup.add(g)
    }
  }
  placeTrains()

  const camera=new T.PerspectiveCamera(Number(params.get('fov')??PHOTO_VIEW.fov),innerWidth/innerHeight,.1,9000)
  const look={yaw:PHOTO_VIEW.yaw,pitch:PHOTO_VIEW.pitch}
  camera.position.set(PHOTO_VIEW.x,PHOTO_VIEW.y,PHOTO_VIEW.z)
  const views:Record<string,{x:number,y:number,z:number,yaw:number,pitch:number}>={
    photo:PHOTO_VIEW,
    aerial:{x:-120,y:160,z:-160,yaw:.7,pitch:-.6},
    bank:{x:120,y:14,z:-20,yaw:2.6,pitch:-.15},
    platform:{x:30,y:13.8,z:32,yaw:.35,pitch:0},
  }
  const v=views[params.get('view')??'photo']??PHOTO_VIEW
  camera.position.set(v.x,v.y,v.z);look.yaw=v.yaw;look.pitch=v.pitch
  if(params.get('yaw'))look.yaw=Number(params.get('yaw'));if(params.get('pitch'))look.pitch=Number(params.get('pitch'))

  const composer=new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene,camera))
  const gtao=new GTAOPass(scene,camera,innerWidth,innerHeight)
  gtao.updateGtaoMaterial({radius:1.2,distanceExponent:1.4,thickness:1.2,scale:1.0,samples:16})
  gtao.blendIntensity=.9
  if(params.get('ao')!=='0')composer.addPass(gtao)
  composer.addPass(new OutputPass())
  composer.addPass(new SMAAPass())
  addEventListener('resize',()=>{
    camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
    renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight)
  })
  const keys=new Set<string>()
  addEventListener('keydown',e=>{keys.add(e.code);if(e.code==='KeyT'){tTrain=0;placeTrains()}})
  addEventListener('keyup',e=>keys.delete(e.code))
  renderer.domElement.addEventListener('click',()=>renderer.domElement.requestPointerLock?.())
  addEventListener('mousemove',e=>{
    if(document.pointerLockElement!==renderer.domElement)return
    look.yaw+=e.movementX*.0022;look.pitch=Math.max(-1.4,Math.min(1.4,look.pitch-e.movementY*.0022))
  })
  const animate=params.get('still')===null
  let last=performance.now(),frames=0
  function frame(now:number){
    const dt=Math.min(.05,(now-last)/1000);last=now
    const sp=(keys.has('ShiftLeft')?14:4)*dt
    const f=viewDir(look.yaw,0),r=new T.Vector3(-f.z,0,f.x)
    if(keys.has('KeyW'))camera.position.addScaledVector(f,sp)
    if(keys.has('KeyS'))camera.position.addScaledVector(f,-sp)
    if(keys.has('KeyD'))camera.position.addScaledVector(r,sp)
    if(keys.has('KeyA'))camera.position.addScaledVector(r,-sp)
    if(keys.has('KeyE'))camera.position.y+=sp
    if(keys.has('KeyQ'))camera.position.y-=sp
    camera.lookAt(camera.position.clone().add(viewDir(look.yaw,look.pitch)))
    if(animate&&frames>4){tTrain+=dt;placeTrains()}
    const c=camera.position.clone().addScaledVector(f,S*.6)
    sun.target.position.copy(c);sun.position.copy(c).addScaledVector(sunDir,500)
    composer.render(dt)
    if(++frames===4){document.body.classList.add('ready');(window as any).__ready=true}
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
main().catch(e=>{console.error(e);say('エラー: '+(e?.message??e))})
