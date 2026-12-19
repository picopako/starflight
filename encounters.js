import * as T from 'three'
import {canvasMap} from './models.js'
import {V} from './universe.js'

export const visions=[
  '猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。',
  '猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。',
  '猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。'
]

// Keep the full photograph in the browser, uploading only a headset-sized
// canvas. The locator is separate and fades out to leave the original view.
let image
export function preloadDot(){
  if(image)return
  image=new Image()
  image.src='./maps/pale-blue-dot.jpg'
}
export function encounter(scene,mode){
  const root=new T.Group()
  scene.add(root)
  const travel=V()
  let elapsed=0,tick
  if(mode==='pale'){
    preloadDot()
    const picture=canvasMap(1584,1568,()=>{})
    const photo=new T.Mesh(new T.PlaneGeometry(10.1,10),new T.MeshBasicMaterial({map:picture}))
    root.add(photo)
    photo.position.set(0,.64,-11)
    const locator=new T.Mesh(new T.RingGeometry(.13,.142,64),new T.MeshBasicMaterial({transparent:true,color:0xffdf9e}))
    locator.position.set(.95,.44,-10.97)
    root.add(locator)
    const label=canvasMap(1024,92,c=>{
      c.fillStyle='white';c.font='500 31px system-ui';c.textAlign='center'
      c.fillText('VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech',512,60)
    })
    const credit=new T.Mesh(new T.PlaneGeometry(6.9,.62),new T.MeshBasicMaterial({map:label,transparent:true}))
    credit.position.set(0,4.49,-10.98)
    root.add(credit)
    let loaded=false
    tick=t=>{
      if(!loaded&&image.naturalWidth){
        const c=picture.image.getContext('2d')
        c.drawImage(image,0,0,1584,1568)
        picture.needsUpdate=true;loaded=true
      }
      locator.visible=loaded&&t<9
      locator.material.opacity=Math.min(1,Math.max(0,(t-1)*.8),Math.max(0,9-t))
      locator.scale.setScalar(1+2.2*Math.exp(-t*.85))
      root.scale.setScalar(.99)
    }
  }else{
    let seed=3432
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
    const stamp=canvasMap(64,64,c=>{
      const f=c.createRadialGradient(32,32,0,32,32,32)
      for(const [a,b] of [[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])f.addColorStop(a,'rgba(255,255,255,'+b+')')
      c.fillStyle=f;c.fillRect(0,0,64,64)
    })
    function stars(p,c,size,period){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(p,3))
      g.setAttribute('color',new T.Float32BufferAttribute(c,3))
      const cloud=new T.Points(g,new T.PointsMaterial({map:stamp,size,vertexColors:true,
        blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
      // Repeat in world axes. Wrapping before projection preserves stereo
      // parallax, and the edge fade hides points as they cross between cells.
      cloud.frustumCulled=false
      cloud.material.onBeforeCompile=s=>{
        s.uniforms.travel={value:travel}
        s.uniforms.period={value:period}
        s.uniforms.center={value:cloud.position}
        s.vertexShader='uniform vec3 travel,period,center;\n'+s.vertexShader
          .replace('#include <begin_vertex>',`
            mat3 spin=mat3(modelMatrix);
            vec3 delta=mod(spin*position+center-travel+.5*period,period)-.5*period;
            vec3 transformed=transpose(spin)*(delta-center);
            vec3 edge=abs(delta)/period;
            vColor*=1.-smoothstep(.37,.499,max(edge.x,max(edge.y,edge.z)));
          `).replace('#include <logdepthbuf_vertex>',`
            gl_PointSize=min(gl_PointSize,92.);
            #include <logdepthbuf_vertex>
          `)
      }
      root.add(cloud)
      return cloud
    }
    const p=[],c=[],dust=[],light=[]
    const nodes=Array.from({length:382},()=>V(rand()-.5,rand()-.5,rand()-.5).multiplyScalar(110)).filter(p=>p.length()<55)
    nodes.push(V(0,1,-31),V(-9,5,-38),V(7,-5,-40),V(12,9,-45),V(-6,-8,-25))
    for(const a of nodes){
      const near=nodes.slice().sort((b,d)=>b.distanceToSquared(a)-d.distanceToSquared(a))
      for(const b of near.slice(1,5)){
        const tint=rand()
        for(let k=0;k<54;k++){
          const u=rand(),spread=.12+rand()**3*2.7
          const v=a.clone().lerp(b,u)
          v.y+=Math.sin(Math.PI*u)*.087*a.distanceTo(b)
          v.addScaledVector(V(rand()-.5,rand()-.5,rand()-.5),spread)
          p.push(...v)
          c.push(.25+.57*tint,.35+.21*tint,1.-.46*tint)
        }
      }
      dust.push(...a);light.push(1,.55,.18)
    }
    const web=stars(p,c,.43,V(110,110,110)),knots=stars(dust,light,3.3,V(110,110,110))
    const arcs=[],spectrum=[],cells=[],hue=[]
    for(let i=0;i<34000;i++){
      const k=i%24,t=rand()*Math.PI*2
      const v=V(Math.cos(t),Math.sin(t),0).multiplyScalar(8+rand()**5*.42)
      v.applyAxisAngle(V(0,1,0),k*Math.PI/24).applyAxisAngle(V(0,0,1),.49)
      arcs.push(...v)
      spectrum.push(.21+.72*Math.abs(Math.cos(t)),.78,.99)
    }
    const globe=stars(arcs,spectrum,.126,V(78,78,78))
    // One spiral repeated periodically in three dimensions.
    const template=Array.from({length:850},(_,i)=>{
      const r=rand()**1.55*2.2,t=r*3.2+i%2*Math.PI+rand()*.53
      return V(r*Math.cos(t),r*Math.sin(t),.14*(rand()-.5)).applyAxisAngle(V(1,0,0),.93)
    })
    for(let x=-2;x<=2;x++)for(let y=-1;y<=1;y++)for(let z=-2;z<=1;z++){
      for(const v of template){
        cells.push(v.x+x*8,v.y+y*6,v.z+z*9)
        const f=v.length()*.45
        hue.push(1-.65*f,.64,.34+.66*f)
      }
    }
    const repeat=stars(cells,hue,.16,V(40,18,36))
    tick=t=>{
      const a=t%34
      const sphere=T.MathUtils.smoothstep(a,11,13)*(1-T.MathUtils.smoothstep(a,21,23))
      const lattice=T.MathUtils.smoothstep(a,21,23)*(1-T.MathUtils.smoothstep(a,32,34))
      for(const o of [web,knots]){
        o.position.z=6+Math.sin(t*.1)*9
        o.rotation.y=t*.026
        o.material.opacity=.19+.81*(1-sphere-lattice)
      }
      globe.visible=sphere>0;globe.material.opacity=sphere
      globe.position.set(0,.9,-23);globe.rotation.set(.14+t*.06,t*.19,t*.04)
      repeat.visible=lattice>0;repeat.material.opacity=lattice
      repeat.position.set(0,0,-8+(a-21)*.83)
      repeat.rotation.z=.32
    }
  }
  return {mode,fly(motion,dt,rate){
      const speed=Math.min(1,motion.length())*T.MathUtils.clamp(4*rate,.24,31)
      if(speed)travel.addScaledVector(motion,speed*dt/motion.length())
      return speed/1000
    },
    update(dt){
      elapsed+=dt
      tick(elapsed)
      const a=elapsed%34
      return a<4?-1:a<12?0:a<22?1:2
    },
    dispose(){
      root.removeFromParent()
      root.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})
    }}
}
