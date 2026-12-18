import * as T from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {V,orbitRadius,orbitScale,byId} from './universe.js'
import {clock} from './orbits.js'
import {solarDepth} from './depth.js'

const smooth=T.MathUtils.smoothstep
const axis=V(),eye=V(),pose=new T.Object3D(),shade=new T.Color()
function seed(n){
  return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
}
const shapes=new Map()
function pebble(level,index){
  const key=level*13+index
  if(shapes.has(key))return shapes.get(key)
  const mesh=new T.IcosahedronGeometry(1,level)
  const p=mesh.attributes.position
  const v=V(),rand=seed(71+index),pits=[]
  for(let i=0;i<12;i++)pits.push([V().setFromSphericalCoords(1,Math.acos(2*rand()-1),rand()*6.283),.08+rand()*.32])
  const vertexColor=[]
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i)
    const {x,y,z}=v
    let h=1+.097*Math.sin(4*x+3*z+index)*Math.cos(2*y-1)+.067*Math.sin(6*y-5*z)
    h+=.028*Math.sin(12*x+4*z)*Math.cos(7*y+index)+.014*Math.cos(24*z+13*x)
    for(const [n,r] of pits){
      const d=v.distanceTo(n)/r
      if(d<1.28)h+=r*(.07*(1-smooth(Math.abs(d-1),0,.29))-.24*(1-smooth(d,.26,1)))
    }
    const albedo=Math.max(.26,.76+(h-1)*1.82+.08*Math.sin(22*y+10*z))
    vertexColor.push(albedo,albedo,albedo)
    p.setXYZ(i,...v.multiplyScalar(h))
  }
  mesh.setAttribute('color',new T.Float32BufferAttribute(vertexColor,3))
  mesh.deleteAttribute('normal')
  const geo=mergeVertices(mesh,.0001)
  geo.computeVertexNormals()
  shapes.set(key,geo)
  return geo
}

// The same rough silhouette is sampled at two resolutions. Only close fragments
// pay for the extra vertices, craters and relief shading.
function swarm(group,count,ice,relief){
  const batches=[],material=new T.MeshStandardMaterial({
    vertexColors:true,roughness:ice?.55:.94,metalness:ice?.14:.04,
    bumpMap:relief,bumpScale:ice?.12:.18
  })
  for(const level of [3,10])for(let i=0;i<3;i++){
    const mesh=new T.InstancedMesh(pebble(level,i),material,level===3?count:56)
    mesh.frustumCulled=false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    group.add(mesh);batches.push(mesh)
  }
  return {
    clear(){for(const m of batches)m.count=0},
    draw(i,x,y,z,r,d,orientation){
      const m=batches[i%3+(r>d*.026?3:0)]
      if(m.count>=m.instanceMatrix.count)return
      const k=i*.75487766%1
      pose.position.set(x,y,z)
      pose.quaternion.copy(orientation)
      pose.scale.set(r*(.76+.36*k),r*(.55+.45*(i*.317%1)),r*.92)
      pose.updateMatrix()
      m.setMatrixAt(m.count,pose.matrix)
      shade.setHex(ice?[0xd1dbe2,0x8b9bac,0xffeacc,0xbed3df][i%4]:[0xb4977d,0x918b86,0x746661,0xd0b69d][i%4])
      m.setColorAt(m.count++,shade.multiplyScalar(.66+.38*k))
    },
    flush(){
      for(const m of batches)if((m.visible=m.count>0)){
        m.instanceMatrix.needsUpdate=true
        m.instanceColor.needsUpdate=true
      }
    }
  }
}
function rotation(rand){
  return new T.Quaternion().setFromEuler(new T.Euler(rand()*6,rand()*6,rand()*6))
}
export function ringField(ring,b,points,relief){
  const rand=seed(129),rocks=new T.Group(),dust=[],cols=[],seeds=[]
  const field=swarm(rocks,590,true,relief)
  for(let i=0;i<41000;i++){
    const a=rand()*6.283,r=1.18+rand()*1.12
    if(r>1.93&&r<2.01||Math.sin(r*122)>.83&&rand()<.8)continue
    const p=V(r*Math.cos(a),r*Math.sin(a),(rand()+rand()-1)*.055)
    dust.push(...p);cols.push(.94,.87,.75)
    if(i<19200)seeds.push({p,size:.0014+.013*rand()**6,q:rotation(rand)})
  }
  const grains=points(rocks,dust,cols,2.7)
  ring.add(rocks)
  return ()=>{
    eye.copy(b.delta).multiplyScalar(-1/b.r).applyAxisAngle(axis.set(0,0,1),-.2).applyAxisAngle(axis.set(1,0,0),1.24)
    const radial=Math.hypot(eye.x,eye.y)
    const gap=Math.hypot(eye.z,Math.max(0,1.18-radial,radial-2.3))
    const proximity=1-smooth(gap,.035,.45)
    rocks.visible=proximity>0
    ring.material.uniforms.strength.value=1-proximity*.98
    if(!rocks.visible)return
    grains.material.opacity=.84*proximity
    rocks.rotation.z=clock.time*.006
    eye.applyAxisAngle(axis.set(0,0,1),-rocks.rotation.z)
    field.clear()
    for(let i=0;i<seeds.length;i++){
      const {p,size,q}=seeds[i],d2=p.distanceToSquared(eye)
      if(d2>.48||d2>size*size*42000)continue
      const d=Math.sqrt(d2)
      const scale=proximity*(1-smooth(d,.36,.69))*smooth(d/size,1.05,2.6)
      if(scale>.01)field.draw(i,p.x,p.y,p.z,size*scale,d,q)
    }
    field.flush()
  }
}

export const inner=orbitRadius(2.1),outer=orbitRadius(3.28)
export function beltGap(delta){
  const r=Math.hypot(delta.x,delta.z)
  return Math.hypot(delta.y,Math.max(0,inner-r,r-outer))
}
// Persistent heliocentric annulus plus overlapping periodic volumes. The
// coordinate wraps only beyond the fade radius, never on a visible fragment.
export function asteroidBelt(scene,points,relief){
  const rand=seed(837),pos=[],col=[],annulus=new T.Group()
  scene.add(annulus)
  for(let i=0;i<16200;i++){
    const a=6.283*rand(),r=(inner+rand()*(outer-inner))/orbitScale
    pos.push(Math.cos(a)*r,(rand()+rand()-1)*.103,Math.sin(a)*r)
    col.push(.83,.68,.53)
  }
  const dots=points(annulus,pos,col,2.85)
  const depth=solarDepth(annulus)
  const layers=[]
  function layer(radius,i){
    const group=new T.Group(),seeds=[]
    const field=swarm(group,240,false,relief)
    for(let j=0;j<520;j++){
      const p=V(rand()*2-1,rand()*2-1,rand()*2-1)
      seeds.push({p,q:rotation(rand),r:.002+.039*rand()**5})
    }
    scene.add(group)
    const units=Math.min(1000,1060/radius)
    group.scale.setScalar(radius*units)
    solarDepth(group).value=1/units
    layers[i]={group,field,seeds,radius}
  }
  const radii=[1800000,90000,4200,210,11]
  const wrap=x=>x-2*Math.floor((x+1)*.5)
  return (diagram,speed)=>{
    const s=byId.sun,d=s.d/orbitScale
    annulus.visible=d<32
    if(!annulus.visible){for(const l of layers)if(l)l.group.visible=false;return}
    const u=1260/Math.max(3,d)
    annulus.scale.setScalar(u)
    annulus.position.copy(s.delta).multiplyScalar(u/orbitScale)
    depth.value=orbitScale/u
    const gap=beltGap(s.delta)
    dots.material.opacity=(.14+.57*diagram+.66*(1-smooth(gap,130000,1900000)))*(1-smooth(d,17,32))
    for(let i=0;i<radii.length;i++){
      const radius=radii[i]
      const factor=(1-smooth(gap,100000+radius*.09,320000+radius*.47))*
        (1-smooth(speed/radius,.35,2.5))*(1-diagram)
      if(factor<=0){if(layers[i])layers[i].group.visible=false;continue}
      if(!layers[i])layer(radius,i)
      const {field,group,seeds}=layers[i]
      group.visible=true
      eye.copy(s.delta).divideScalar(radius)
      field.clear()
      for(let j=0;j<seeds.length;j++){
        const {p,r,q}=seeds[j]
        const x=wrap(eye.x+p.x),y=wrap(eye.y+p.y),z=wrap(eye.z+p.z)
        const d2=x*x+y*y+z*z
        if(d2>1)continue
        const dist=Math.sqrt(d2)
        const w=(1-smooth(dist,.63,1))*smooth(dist/r,1.2,3.6)
        const fade=i===radii.length-1?1:.48
        if(w>.02)field.draw(j,x,y,z,r*w*factor*fade,dist,q)
      }
      field.flush()
    }
  }
}
