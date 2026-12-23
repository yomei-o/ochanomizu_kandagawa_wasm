// three.js (WebGL) viewer of the Kanda River gorge from Hijiri-bashi: the same scene the
// WASM software renderer draws (world/), here with WebGL as the reference look.
import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { loadWorld, PHOTO_VIEW } from '../world/build'
import { fovFor } from '../world/frame'
import { placeCars } from '../world/trains'
import { browserIO } from '../web/io'
import { base } from '../web/surfaces'
import { viewDir, WATER } from '../world/frame'
import { parseGI, applyGI } from '../world/gi'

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

// The backdrop as the WASM page draws it: the baked cloud layer (tools/overcast.cpp) over
// the sky under it, the panorama above the layer; skyView / skySat as src/scene.cpp.
async function cloudSky(pano:T.Texture,sun:T.Vector3,name:string,view:number,sat:number,zen=0){
  const meta=await (await fetch(`../data/clouds_${name}.json`)).json()
  const layer=await new T.TextureLoader().loadAsync(`../data/clouds_${name}.webp`)
  layer.colorSpace=T.NoColorSpace;layer.premultiplyAlpha=false;layer.generateMipmaps=false
  layer.minFilter=layer.magFilter=T.LinearFilter;layer.wrapS=T.RepeatWrapping
  const cb=await bin(`../data/clouds_${name}_clear.bin`),dv=new DataView(cb)
  const qw=dv.getUint32(4,true),qh=dv.getUint32(8,true),q=new Float32Array(cb,12,qw*qh*3)
  const qa=new Float32Array(qw*qh*4);for(let i=0;i<qw*qh;i++){qa[i*4]=q[i*3];qa[i*4+1]=q[i*3+1];qa[i*4+2]=q[i*3+2];qa[i*4+3]=1}
  const clear=new T.DataTexture(qa,qw,qh,T.RGBAFormat,T.FloatType)
  clear.magFilter=clear.minFilter=T.LinearFilter;clear.wrapS=T.RepeatWrapping;clear.needsUpdate=true
  const m=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,fog:false,
    uniforms:{pano:{value:pano},layer:{value:layer},clear:{value:clear},sun:{value:sun},
      e0:{value:meta.e0},e1:{value:meta.e1},S:{value:meta.scale},view:{value:view},sat:{value:sat},zen:{value:zen}},
    vertexShader:`varying vec3 vDir;void main(){vDir=(modelMatrix*vec4(position,0.)).xyz;
      vec4 p=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader:`precision highp float;varying vec3 vDir;
      uniform sampler2D pano,layer,clear;uniform vec3 sun;uniform float e0,e1,S,view,sat,zen;
      void main(){
        vec3 d=normalize(vDir);float el=asin(clamp(d.y,-1.,1.));
        float u=fract(.5+(atan(d.z,d.x)-atan(sun.z,sun.x))/6.2831853);
        vec3 v=texture2D(pano,vec2(u,.5+el/3.14159265)).rgb;
        float wt=smoothstep(e1-.06,e1,el);
        if(d.y>0.&&wt<1.)v=mix(texture2D(clear,vec2(u,1.-el/1.5707963)).rgb,v,wt);
        if(el>=e0&&el<=e1){
          float f=(el-e0)/(e1-e0);
          vec3 c=texture2D(layer,vec2(u,.5+.5*f)).rgb;float a=texture2D(layer,vec2(u,.5*f)).r;
          float k=1.-wt;
          v=v*(1.-a*k)+pow(c,vec3(2.2))*S*k;
        }
        float l=dot(v,vec3(.2126,.7152,.0722));
        v=(vec3(l)+(v-vec3(l))*sat)*view;
        // the upper sky toward lavender-grey (Era::zenith in src/scene.cpp: the autumn photo)
        if(zen>0.){float l2=dot(v,vec3(.2126,.7152,.0722));v+=(vec3(1.,.8,1.15)*l2-v)*zen*smoothstep(.08,.55,d.y);}
        gl_FragColor=vec4(v,1.);
      }`})
  const mesh=new T.Mesh(new T.SphereGeometry(8000,64,32),m)
  mesh.frustumCulled=false;mesh.renderOrder=-1
  return mesh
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
  // as the WASM page: spring (the cherries in bloom) unless ?season=autumn; ?sky=overcast
  const SKY=params.get('sky')==='overcast'?'overcast':'clear'
  const WSEASON:'spring'|'autumn'=params.get('season')==='autumn'?'autumn':'spring'
  const SPRING=SKY==='clear'&&WSEASON==='spring'
  const SKYN=SKY==='overcast'?'overcast':SPRING?'spring':'clear'
  const skyB=await bin(`../data/sky_${SKYN}.bin`)
  const {world,models,timetable}=await loadWorld(browserIO,s=>say('組み立て中: '+s),{normals:true,season:WSEASON})
  const scene=new T.Scene()
  const sky=skyTexture(skyB)
  scene.environment=sky;scene.environmentIntensity=1
  // overcast: a faint, high sun from the south-west through the cloud (clear: low, bright)
  // spring: high (about 52 deg) in the south-west (src/scene.cpp)
  const sunDir=SPRING?new T.Vector3(-.6,1,.5).normalize():SKY==="clear"?new T.Vector3(-.7,.4,.58).normalize():new T.Vector3(-.45,.75,.48).normalize()
  // the panorama's columns start at the sun's azimuth (u = .5 there): turn the environment to match
  scene.environmentRotation.set(0,Math.atan2(sunDir.z,sunDir.x),0)
  const skyDome=await cloudSky(sky,sunDir,SKYN,SPRING?.9:SKY==='clear'?1.15:.62,SPRING?3.2:SKY==='clear'?2.2:1.3,!SPRING&&SKY==='clear'?.85:0)
  scene.add(skyDome)
  const sun=new T.DirectionalLight(0xfff2e0,SKY==='clear'?3.2:.6)
  sun.castShadow=true;sun.shadow.mapSize.set(4096,4096)
  const S=220;Object.assign(sun.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:1,far:1200})
  sun.shadow.bias=-.0004;sun.shadow.normalBias=.06;sun.shadow.radius=6
  scene.add(sun,sun.target)
  scene.fog=SPRING?new T.FogExp2(0xb4bccb,.00045):new T.FogExp2(0xb8bcc4,.0006)   // spring: the haze (kasumi)
  scene.add(world)
  if(params.get('gi')!=='0'){
    try{const gi=parseGI(await bin(`../data/gi_${SKY==='overcast'?(WSEASON==='spring'?'overcast_spring':'overcast'):SKYN}.bin`));console.log('gi materials',applyGI(world,gi,Number(params.get('gis')??.87)))}catch(e){console.warn('no gi',e)}
  }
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
  // curtain walls mirror the city round them, not just the sky: one cube map rendered
  // among the towers (the WASM renderer marches the reflected ray through a city grid)
  {
    const glass:T.MeshStandardMaterial[]=[]
    world.traverse(o=>{if(o instanceof T.Mesh&&(o.material as T.Material).name==='facade_glass')glass.push(o.material as T.MeshStandardMaterial)})
    if(glass.length){
      const rt=new T.WebGLCubeRenderTarget(512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
      const cc=new T.CubeCamera(4,4000,rt);cc.position.set(40,55,25);scene.add(cc)
      world.traverse(o=>{if(o instanceof T.Mesh&&(o.material as T.Material).name==='facade_glass')o.visible=false})
      cc.update(renderer,scene)
      world.traverse(o=>{if(o instanceof T.Mesh&&(o.material as T.Material).name==='facade_glass')o.visible=true})
      for(const m of glass){
        m.envMap=rt.texture;m.envMapIntensity=.4
        // as render.cpp: the panes (dark in the texture) a tinted mirror, the frames paint
        const prev=m.onBeforeCompile,pk=m.customProgramCacheKey()
        m.onBeforeCompile=(sh,r)=>{
          prev?.call(m,sh,r)
          sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`
            float glassPane=1.-clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))*6.,0.,.85);
            #include <color_fragment>
            { vec3 tn=vColor.rgb;float mx=max(tn.r,max(tn.g,tn.b))+1e-4;
              float tb=clamp(.38+dot(tn,vec3(.2126,.7152,.0722))*1.2,.38,1.15);
              diffuseColor.rgb=mix(diffuseColor.rgb,(.5+.5*tn/mx)*tb*.38,glassPane); }`)
            .replace('#include <metalness_fragment>','#include <metalness_fragment>\nmetalnessFactor=mix(.1,1.,glassPane);')
            // the Fresnel sheen at a slant keeps the glass's tint (a coated pane)
            .replace('#include <opaque_fragment>',`{ vec3 tn=vColor.rgb;float mx=max(tn.r,max(tn.g,tn.b))+1e-4;float tl=dot(tn,vec3(.2126,.7152,.0722));
              outgoingLight*=mix(vec3(1.),(.25+.75*tn/mx)*mix(.6,1.,clamp(tl*2.5,0.,1.)),glassPane); }
            #include <opaque_fragment>`)
        }
        m.customProgramCacheKey=()=>pk+'|glass'
        m.needsUpdate=true
      }
    }
  }
  // windows: the room behind each pane (interior mapping), as render.cpp does for the WASM page
  // (the facade's alpha marks the glass): back wall, side walls, floor and ceiling of a room one
  // bay wide and winDepth bays deep, a few rooms lit, some with their blinds half down.
  world.traverse(o=>{
    if(!(o instanceof T.Mesh))return
    const m=o.material as T.MeshStandardMaterial
    if(!m||!m.map||!m.userData?.winBays||m.userData.winPatched)return
    m.userData.winPatched=true
    const ud=m.userData,prev=m.onBeforeCompile,pk=m.customProgramCacheKey()
    m.onBeforeCompile=(sh,r)=>{
      prev?.call(m,sh,r)
      sh.uniforms.winLit={value:ud.winLit??.1};sh.uniforms.winDepth={value:ud.winDepth??1.5};sh.uniforms.winBlind={value:ud.winBlind??.4}
      sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWinP;')
        .replace('#include <project_vertex>','#include <project_vertex>\nvWinP=(modelMatrix*vec4(transformed,1.)).xyz;')
      sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWinP;uniform float winLit,winDepth,winBlind;')
        .replace('#include <map_fragment>',`#include <map_fragment>
          float roomK=0.;vec3 roomCol=vec3(0.),roomEm=vec3(0.);
          {
            float ga=texture2D(map,vMapUv).a;
            vec3 dpx=dFdx(vWinP),dpy=dFdy(vWinP);vec2 dux=dFdx(vMapUv),duy=dFdy(vMapUv);
            float det=dux.x*duy.y-dux.y*duy.x;
            if(ga<.74&&abs(det)>1e-14){
              vec3 dpdu=(dpx*duy.y-dpy*dux.y)/det,dpdv=(dpy*dux.x-dpx*duy.x)/det;
              float bayM=length(dpdu)*.25,stM=length(dpdv)*.25;
              vec3 tu=normalize(dpdu),tv=normalize(dpdv),nn=normalize(cross(tu,tv));
              vec3 vd=normalize(vWinP-cameraPosition);
              if(dot(nn,vd)>0.)nn=-nn;
              vec2 cell=vMapUv*4.,id=floor(cell),f=fract(cell);
              vec3 p=vec3(f,0.),d=vec3(dot(vd,tu)/bayM,dot(vd,tv)/stM,max(1e-4,dot(vd,-nn))/(bayM*winDepth));
              vec3 tt=(step(0.,d)-p)/d;
              float t=min(min(tt.x,tt.y),tt.z);vec3 h=p+d*t;
              float hs=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453);
              vec3 wall=mix(vec3(.62,.58,.52),vec3(.5,.52,.54),fract(hs*5.7));
              vec3 c=t==tt.z?wall*.75:(t==tt.y?(d.y>0.?vec3(.8,.79,.76):vec3(.32,.27,.22)):wall*.6);
              c*=1.-.55*h.z;
              float lit=step(hs,winLit);
              roomEm=lit*c*vec3(1.,.86,.66)*.55;
              // blinds: some panes covered from the top
              float blind=step(fract(hs*7.31),winBlind)*step(1.-(.25+.6*fract(hs*3.17)),f.y);
              c=mix(c*.35,vec3(.78,.76,.7)*.6,blind);roomEm*=1.-blind*.7;
              roomCol=c;roomK=.6;
            }
          }`)
        .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,roomCol*.5,roomK);')
        .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=roomEm*roomK;')
    }
    m.customProgramCacheKey=()=>pk+'|win'
    m.needsUpdate=true
  })
  // trains
  const proto=new Map<string,T.Group>();for(const mm of models)proto.set(mm.name,mm.group)
  const trainGroup=new T.Group();scene.add(trainGroup)
  let tTrain=Number(params.get('t')??-30)   // the JR trains standing at the platforms; T = the photo's moment
  const placeTrains=()=>{
    trainGroup.clear()
    for(const c of placeCars(timetable,tTrain)){
      const g=proto.get(c.kind+(c.cab?'_cab':''))!.clone()
      g.matrixAutoUpdate=false;g.matrix.copy(c.m);trainGroup.add(g)
    }
  }
  placeTrains()

  const camFov=()=>params.get('fov')?Number(params.get('fov')):fovFor(innerWidth/innerHeight)
  const camera=new T.PerspectiveCamera(camFov(),innerWidth/innerHeight,.1,9000)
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
  // the grade of the WASM page (src/render.cpp): warm light, a gentle S-curve, a soft vignette
  composer.addPass(new ShaderPass({
    uniforms:{tDiffuse:{value:null},warm:{value:SKY==='clear'?new T.Vector3(1.035,1,.95):new T.Vector3(1,1,1)},curve:{value:SKY==='clear'?.35:.15}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 warm;uniform float curve;varying vec2 vUv;
      void main(){vec4 c=texture2D(tDiffuse,vUv);vec3 v=clamp(c.rgb*warm,0.,1.);v+=(v*v*(3.-2.*v)-v)*curve;
        vec2 d=vUv-.5;v*=1.-.35*dot(d,d);gl_FragColor=vec4(v,c.a);}`}))
  composer.addPass(new SMAAPass())
  addEventListener('resize',()=>{
    camera.aspect=innerWidth/innerHeight;camera.fov=camFov();camera.updateProjectionMatrix()
    renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight)
  })
  const keys=new Set<string>()
  addEventListener('keydown',e=>{keys.add(e.code);if(e.code==='KeyT'){tTrain=0;placeTrains()}
    if(e.code==='KeyY'){const p=new URLSearchParams(location.search);if(SKY==='clear')p.set('sky','overcast');else p.delete('sky');location.search=p.toString()}
    if(e.code==='KeyK'){const p=new URLSearchParams(location.search);if(WSEASON==='spring')p.set('season','autumn');else p.delete('season');location.search=p.toString()}})
  addEventListener('keyup',e=>keys.delete(e.code))
  renderer.domElement.addEventListener('click',()=>renderer.domElement.requestPointerLock?.())
  addEventListener('mousemove',e=>{
    if(document.pointerLockElement!==renderer.domElement)return
    look.yaw+=e.movementX*.0022;look.pitch=Math.max(-1.4,Math.min(1.4,look.pitch-e.movementY*.0022))
  })
  // Cherry petals drifting in the air (spring; as src/render.cpp petals): a sparse drift in a
  // 40 m box of air that follows the camera and wraps, falling slowly and turning. ?petals=0: off
  const petals=WSEASON==='spring'&&params.get('petals')!=='0'?(()=>{
    const N=1400,a=new Float32Array(N*4)
    for(let i=0;i<N*4;i++)a[i]=Math.random()
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));g.setAttribute('seed',new T.BufferAttribute(a,4))
    const m=new T.ShaderMaterial({transparent:true,depthWrite:false,
      uniforms:{time:{value:0},scale:{value:renderer.domElement.height*.5/Math.tan(camera.fov*Math.PI/360)}},
      vertexShader:`attribute vec4 seed;uniform float time,scale;varying float vFace,vFade,vAng;
        void main(){
          float B=40.,BY=20.,ph=seed.w*40.,vy=.35+.3*seed.w;
          vec3 p=vec3(seed.x*B+.6*sin(time*(.5+seed.w*.6)+ph)+.55*time,seed.y*BY-vy*time+.15*sin(time*1.7+ph),seed.z*B+.5*cos(time*(.4+seed.w*.5)+ph*1.3)+.2*time);
          vec3 w=p-cameraPosition;w-=vec3(B,BY,B)*floor(w/vec3(B,BY,B)+.5);
          vec4 mv=viewMatrix*vec4(cameraPosition+w,1.);
          gl_Position=projectionMatrix*mv;
          float z=-mv.z;vFade=clamp((B*.5-length(w))/5.,0.,1.)*clamp((z-.4)/.6,0.,1.);
          vFace=.25+.75*abs(sin(time*(2.2+2.5*seed.x)+ph*3.));vAng=ph+time*(.8+seed.y);
          gl_PointSize=clamp(2.*(.006+.003*seed.w)*scale/max(z,.1),1.,12.);
        }`,
      fragmentShader:`varying float vFace,vFade,vAng;
        void main(){
          vec2 u=gl_PointCoord*2.-1.;float c=cos(vAng),s=sin(vAng);u=vec2(u.x*c+u.y*s,-u.x*s+u.y*c);
          u/=vec2(.55+.45*vFace,1.1-.3*vFace);float d2=dot(u,u);if(d2>=1.)discard;
          vec3 col=vec3(246.-14.*(1.-vFace),228.-30.*(1.-vFace),234.-22.*(1.-vFace))/255.;
          gl_FragColor=vec4(col,.9*vFade*(1.-d2*d2));
        }`})
    const pts=new T.Points(g,m);pts.frustumCulled=false;pts.renderOrder=5;scene.add(pts);return pts
  })():null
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
    skyDome.position.copy(camera.position)
    if(petals){petals.position.copy(camera.position);(petals.material as T.ShaderMaterial).uniforms.time.value=now/1000}
    composer.render(dt)
    if(++frames===4){document.body.classList.add('ready');(window as any).__ready=true}
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
main().catch(e=>{console.error(e);say('エラー: '+(e?.message??e))})
