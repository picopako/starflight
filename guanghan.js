import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import {storybook} from './storybook.js'

// Guanghan Palace, modelled and rigged in Blender by scripts/guanghan. It stands
// behind the visitor at the Chang'e 3 site, facing the lander and the rover.
export const palaceSite={x:-4.2,z:22.8,yaw:2.68,clear:9,scale:.76}
const gravity=1.62/palaceSite.scale,impact=38/30,chop=2.2
const {smoothstep,clamp}=T.MathUtils

// Local position of a world point, used to keep visitors out of the masonry.
export function palaceLocal(x,z){
  const dx=x-palaceSite.x,dz=z-palaceSite.z,c=Math.cos(palaceSite.yaw),s=Math.sin(palaceSite.yaw)
  return [(dx*c-dz*s)/palaceSite.scale,(dx*s+dz*c)/palaceSite.scale]
}
export function palaceBlock(eye,floor){
  if(eye.y-floor>9.6*palaceSite.scale)return
  const [x,z]=palaceLocal(eye.x,eye.z),w=6.9,front=6.5,back=-5.1
  if(Math.abs(x)>=w||z>=front||z<=back)return
  const out=[[w-x,w,z],[w+x,-w,z],[front-z,x,front],[z-back,x,back]].sort((a,b)=>a[0]-b[0])[0]
  const c=Math.cos(palaceSite.yaw)*palaceSite.scale,s=Math.sin(palaceSite.yaw)*palaceSite.scale
  eye.x=palaceSite.x+out[1]*c+out[2]*s
  eye.z=palaceSite.z-out[1]*s+out[2]*c
}

// Rising elixir vapour: soft tubes that curl up out of the mortar, so each wisp
// keeps its volume in stereo where a flat sprite would not.
function vapour(){
  const geometry=new T.CylinderGeometry(1,1,1,8,14,true).translate(0,.5,0)
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,
    uniforms:{time:{value:0}},
    vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time;varying vec2 vUv;varying vec3 vN,vV;varying float shell;
      void main(){
        vUv=uv;shell=instanceMatrix[3][0];
        float h=position.y,k=mod(shell,2.);
        float a=h*(5.4+k*1.6)-time*(.55+.13*k)+shell*1.257;
        float reach=.03+.17*h+.05*sin(h*7.-time*.9+shell*1.7);
        float r=(.035+.075*h)*(1.+.3*sin(h*11.-time*1.7+shell*2.));
        vec3 p=vec3(position.x*r,h*(.95+.13*shell),position.z*r);
        p.xz+=vec2(cos(a),sin(a))*reach;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vN=normalize(normalMatrix*vec3(position.x,0.,position.z));vV=normalize(-mv.xyz);
        gl_Position=projectionMatrix*mv;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float time;varying vec2 vUv;varying vec3 vN,vV;varying float shell;
      float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        float n=8.;vec2 a=vec2(mod(i.x,n),i.y),b=vec2(mod(i.x+1.,n),i.y);
        return mix(mix(hash(a),hash(b),f.x),mix(hash(a+vec2(0,1)),hash(b+vec2(0,1)),f.x),f.y);}
      void main(){
        #include <logdepthbuf_fragment>
        vec2 p=vec2(vUv.x*8.+vUv.y*2.5,vUv.y*5.6-time*.42+shell*3.);
        float n=noise(p)*.65+noise(p*vec2(1.,2.1)+7.)*.35;
        float facing=abs(dot(normalize(vN),normalize(vV)));
        float body=smoothstep(.22,.66,n)*facing*sqrt(facing);
        body*=smoothstep(0.,.10,vUv.y)*pow(1.-vUv.y,1.25);
        vec3 tint=mix(vec3(1.,.84,.44),vec3(.52,.92,.72),smoothstep(.12,.7,vUv.y));
        gl_FragColor=vec4(tint,body*.62);
        #include <colorspace_fragment>
      }`
  })
  const wisps=5,mesh=new T.InstancedMesh(geometry,material,wisps)
  // The shell index travels in the instance translation; the shader reads it there.
  for(let i=0;i<wisps;i++)mesh.setMatrixAt(i,new T.Matrix4().makeTranslation(i,0,0))
  mesh.frustumCulled=false
  mesh.renderOrder=3
  return mesh
}

export function guanghanPalace(floor,warm){
  const root=new T.Group()
  root.name='guanghan'
  root.position.set(palaceSite.x,floor,palaceSite.z)
  root.rotation.y=palaceSite.yaw
  root.scale.setScalar(palaceSite.scale)
  const state={group:root,ready:false,shown:false,strikes:0,update,dispose,clock:()=>chopping?chopping.time%chop:0}
  let model,mixer,chopping,disposed=false,time=0,lastPhase=0,wound,heal=0
  let mist,chips=[],petals
  const lanterns=[],pose=new T.Object3D(),scroll={mesh:null,y:0}
  const at=new T.Vector3()

  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  loader.load('./models/guanghan.glb',gltf=>{
    if(disposed){release(gltf.scene);return}
    model=gltf.scene
    // Hidden throughout the approach and descent; the first step after touchdown reveals it.
    model.visible=state.shown
    model.updateMatrixWorld(true)
    const templates=[]
    model.traverse(o=>{
      if(!o.isMesh)return
      const name=o.name.replace(/^NoAO_/,'')
      if(name.startsWith('Chip_')||name==='Petal'){templates.push(o);return}
      // Painted surfaces need no reflections, so the cheaper matt model will do.
      const m=o.material=matt(o.material)
      if(m.name!=='Glow')storybook(m)
      if(m.name==='Ribbon')Object.assign(m,{transparent:true,opacity:.78,depthWrite:false})
      if(m.map)m.map.anisotropy=4
      // Site shadows are drawn once, so moving figures cast but do not receive them.
      o.castShadow=m.name!=='Ribbon'&&m.name!=='Glow'
      o.receiveShadow=!o.isSkinnedMesh
      if(o.isSkinnedMesh)o.frustumCulled=false
      if(name==='NotchGlow')wound=o.material=o.material.clone()
      if(name==='WelcomeScroll'){scroll.mesh=o;scroll.y=o.position.y;o.castShadow=false}
    })
    model.traverse(o=>{if(/^Lantern_\d$/.test(o.name))lanterns.push(o)})
    mixer=new T.AnimationMixer(model)
    for(const clip of gltf.animations){
      const action=mixer.clipAction(clip)
      action.play()
      if(clip.name==='WuGang_Chop')chopping=action
    }
    const elixir=model.getObjectByName('Elixir')
    if(elixir){
      mist=vapour()
      elixir.getWorldPosition(at)
      // The model is not attached yet, so its world space is the palace's own space.
      mist.position.copy(at).add(new T.Vector3(-.05,0,.07));mist.scale.setScalar(.8)
      model.add(mist)
    }
    scatter(templates)
    model.add(contact(),hearth())
    root.add(model)
    state.ready=true
    warm?.(model)
  },undefined,e=>console.warn('Guanghan Palace unavailable',e))

  // The GLB shares materials between meshes; keep them shared after the swap.
  const plain=new Map()
  function matt(from){
    if(!plain.has(from)){
      const {name,map,color,emissive,emissiveMap,emissiveIntensity,vertexColors,side,alphaTest,transparent,opacity}=from
      const m=new T.MeshLambertMaterial({map,color,emissive,emissiveMap,emissiveIntensity,vertexColors,side,alphaTest,transparent,opacity})
      m.name=name
      plain.set(from,m);from.dispose()
    }
    return plain.get(from)
  }
  // Lamplight on the court. A real light would be evaluated by every pixel of the Moon.
  function hearth(){
    const size=64,data=new Uint8Array(size*size*4)
    for(let i=0;i<size*size;i++){
      const r=Math.hypot(i%size-31.5,(i/size|0)-31.5)/31.5
      data.set([255,196,122,255*(1-smoothstep(r,0,1))**1.6],i*4)
    }
    const map=new T.DataTexture(data,size,size)
    map.colorSpace=T.SRGBColorSpace;map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
    const pool=new T.Mesh(new T.PlaneGeometry(17,11).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map,transparent:true,opacity:.44,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))
    pool.position.set(0,.02,8.6)
    return pool
  }
  // The palace stands between its court and the low Sun, so the figures need
  // soft contact shade of their own to sit on the ground.
  function contact(){
    const size=64,data=new Uint8Array(size*size*4)
    for(let i=0;i<size*size;i++){
      const r=Math.hypot(i%size-31.5,(i/size|0)-31.5)/31.5
      data[i*4+3]=235*(1-smoothstep(r,.1,1))**1.4
    }
    const map=new T.DataTexture(data,size,size)
    map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
    const spots=[[1.35,6.75,1.5,1.7,.006],[1.1,7.3,.8,.8,.012],[-1.86,4.85,1.15,1.0,.537],[4.75,6.35,1.6,1.3,.006],[6.05,6.85,2.7,2.3,.009],[-6.05,6.35,1.6,.9,.006],[0,2.2,9.6,8.4,.004]]
    const mesh=new T.InstancedMesh(new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),spots.length)
    spots.forEach(([x,z,w,d,y],i)=>{pose.position.set(x,y,z);pose.rotation.set(0,0,0);pose.scale.set(w,1,d);pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix)})
    mesh.frustumCulled=false
    return mesh
  }
  // Wood chips: four sculpted splinters, five of each, on lunar trajectories.
  function scatter(templates){
    for(const t of templates){
      t.removeFromParent()
      const petal=/Petal/.test(t.name),count=petal?28:5
      const mesh=new T.InstancedMesh(t.geometry,storybook(matt(t.material)),count)
      mesh.frustumCulled=false
      mesh.castShadow=false
      model.add(mesh)
      if(petal){
        petals={mesh,items:Array.from({length:count},(_,i)=>({
          a:i*2.399963,r:.5+2.9*Math.sqrt((i*.61803)%1),y:(i*.7548)%1,fall:.13+.07*((i*.33)%1),spin:.5+((i*.47)%1)
        }))}
      }else chips.push({mesh,items:Array.from({length:count},()=>({p:new T.Vector3(),v:new T.Vector3(),q:new T.Quaternion(),axis:new T.Vector3(),rate:0,size:0,life:0}))})
    }
    fly(0)
  }
  // Splinters spray towards the visitor and stay below Wu Gang's face.
  // The wound faces Wu Gang (-X) and slightly towards the visitor (+Z).
  const cut=new T.Vector3(5.52,1.42,6.92),turn=new T.Quaternion()
  function strike(){
    state.strikes++
    heal=1
    for(const {items} of chips)for(const c of items){
      const fan=.35+Math.random()*1.15,speed=1.2+Math.random()*2.4
      c.p.copy(cut).add(at.set(-.06,(Math.random()-.5)*.26,(Math.random()-.5)*.26))
      c.v.set(-Math.cos(fan)*speed,.1+Math.random()*1.3,Math.sin(fan)*speed+.8)
      c.axis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize()
      c.q.setFromAxisAngle(c.axis,Math.random()*6)
      c.rate=4+Math.random()*9
      c.size=.26+Math.random()*.42
      c.life=2.6+Math.random()*1.2
    }
  }
  function fly(dt){
    for(const {mesh,items} of chips){
      items.forEach((c,i)=>{
        if(c.life>0){
          c.life-=dt
          c.v.y-=gravity*dt
          c.p.addScaledVector(c.v,dt)
          if(c.p.y<.03&&c.v.y<0){
            // A lossy bounce on regolith: keep some height, scrub speed and spin.
            c.p.y=.03;c.v.y*=-.38;c.v.x*=.62;c.v.z*=.62;c.rate*=.55
            if(c.v.y<.09){c.v.set(0,0,0);c.rate=0}
          }
          c.q.premultiply(turn.setFromAxisAngle(c.axis,c.rate*dt))
        }
        pose.position.copy(c.p);pose.quaternion.copy(c.q)
        pose.scale.setScalar(c.life>0?c.size*smoothstep(c.life,0,.45):0)
        pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix)
      })
      mesh.instanceMatrix.needsUpdate=true
    }
    if(petals){
      petals.items.forEach((p,i)=>{
        const y=1-((p.y+time*p.fall/4.6)%1),drift=p.a+time*.11
        pose.position.set(6.05+Math.cos(drift)*p.r,.03+y*4.6,6.85+Math.sin(drift)*p.r*.8)
        pose.rotation.set(time*p.spin+p.a,time*p.spin*.7,p.a+Math.sin(time*p.spin))
        pose.scale.setScalar(1.15*smoothstep(y,0,.06)*(1-smoothstep(y,.94,1)))
        pose.updateMatrix();petals.mesh.setMatrixAt(i,pose.matrix)
      })
      petals.mesh.instanceMatrix.needsUpdate=true
    }
  }
  function update(dt){
    if(!(dt>0))return false
    const step=Math.min(dt,.1)
    time+=step
    const first=!state.shown
    state.shown=true
    if(!model)return false
    const appeared=!model.visible||first
    model.visible=true
    mixer.update(step)
    const phase=chopping?chopping.time%chop:0
    if(lastPhase<impact&&phase>=impact)strike()
    lastPhase=phase
    // The cut flares when struck, then closes over before the next blow.
    heal=Math.max(0,heal-step*.85)
    if(wound){
      wound.emissiveIntensity=.25+1.6*heal*heal
      wound.color.setScalar(.7+.3*heal)
    }
    fly(step)
    lanterns.forEach((l,i)=>{l.rotation.z=.055*Math.sin(time*1.25+i*1.3);l.rotation.x=.03*Math.sin(time*.9+i*2.1)})
    if(scroll.mesh){scroll.mesh.position.y=scroll.y+.04*Math.sin(time*1.1);scroll.mesh.rotation.z=.012*Math.sin(time*.8)}
    if(mist)mist.material.uniforms.time.value=time
    return appeared
  }
  function release(tree){
    const seen=new Set()
    tree.traverse(o=>{
      o.geometry?.dispose();o.skeleton?.dispose()
      if(o.isInstancedMesh)o.dispose()
      if(o.material)seen.add(o.material)
    })
    for(const m of seen){m.map?.dispose();m.emissiveMap?.dispose();m.dispose()}
  }
  function dispose(){
    if(disposed)return
    disposed=true
    if(mixer){mixer.stopAllAction();mixer.uncacheRoot(model)}
    if(model){release(model);model.removeFromParent()}
  }
  return state
}
