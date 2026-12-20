import {Euler,Quaternion} from 'three'
import {triple} from './three-body.js'
import {sites} from './lunar.js'
import {V,byId,orbitScale} from './universe.js'
export const clock={rate:1,time:0}
let savedRate=1
export const multiplier={
  get value(){return clock.rate||savedRate},
  get label(){return Number(this.value.toPrecision(4))+'×'},
  get fraction(){return (Math.log10(this.value)+2)/4},
  set(f){clock.rate=savedRate=10**(Math.max(0,Math.min(1,f))*4-2)},
  nudge(dir){this.set(this.fraction+dir/400)},
  pause(){clock.rate=clock.rate?0:savedRate}
}
export const planets=['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune']
const up=V(0,1,0)
const paths=[]
function track(ids,parent,periods){
  for(const [i,id] of ids.entries()){
    const b=byId[id],center=byId[parent].p
    const offset=b.p.clone().sub(center)
    b.orbit={center,offset,angle:0,omega:2*Math.PI/periods[i]}
    paths.push(b)
  }
}
track(planets,'sun',[45,67,98,130,178,242,311,402])
track(['station','moon'],'earth',[Infinity,32])
track(['io','europa','ganymede','callisto'],'jupiter',[37,48,62,78])
track(['titan'],'saturn',[65])
const cluster=['alpha','beta','proxima'].map(id=>byId[id])
const bary=byId.tris.p.clone().add(V(0,3.8e6,-12.5e6))
const origin=byId.tris.p.clone().sub(bary)
const lab=byId.tri.p.clone().sub(byId.tris.p)
const system=triple(),tilt=new Quaternion().setFromEuler(new Euler(.82,-.22,.13))
const planetYaw=()=>clock.time*.008
// Sample once every four integration steps, independent of screen refresh
// and time multiplier. Even at 100x the trails contain no skipped turns.
for(const star of cluster)star.trail={points:Array.from({length:72},()=>V()),next:0,count:0}
function placeStar(out,point){
  out.copy(point).applyQuaternion(tilt).multiplyScalar(4.45e6).add(bary)
}
function record(points){
  for(let i=0;i<3;i++){
    const trail=cluster[i].trail
    placeStar(trail.points[trail.next],points[i])
    trail.next=(trail.next+1)%trail.points.length
    trail.count=Math.min(trail.count+1,trail.points.length)
  }
}
function threeSuns(dt){
  system.advance(dt*2.6,record)
  // A single rigid orientation and distance scale for the whole system.
  for(let i=0;i<3;i++)placeStar(cluster[i].p,system.p[i])
}
threeSuns(0)

export function advance(dt){
  const t=clock.time+=dt*clock.rate
  for(const b of paths){
    const a=b.orbit
    a.angle=t*a.omega
    b.p.copy(a.offset).applyAxisAngle(up,a.angle).add(a.center)
  }
  byId.tris.p.copy(origin).applyAxisAngle(up,planetYaw()).multiplyScalar(.93+.07*Math.cos(t*.05)).add(bary)
  byId.tri.p.copy(byId.tris.p).add(lab)
  threeSuns(dt*clock.rate)
}
// The collar, tunnel, cabin, pilot bounds and flight path share one rigid frame.
export const stationFrame=new Quaternion().setFromEuler(new Euler(.40,-.51,.3,'ZYX'))
export const stationAxis=V(0,0,1).applyQuaternion(stationFrame)
export const galaxyFrames={
  m31:new Euler(-Math.acos(.34),0,-.976,'ZYX'),
  opo0328a:new Euler(-Math.acos(.127),0,-.10,'ZYX')
}
// Shared texture coordinates for arrival framing and surface pins.
export const landmarks={aurora:[.865,.879],typhoon:[.903,.605],storm:[.647,.373]}
for(const site of sites)landmarks[site.id]=[.5+site.lon/360,.5+site.lat/180]
export const stops={
 blueRing:['进入蓝色星环','m31',()=>V(.19,-.57,.114).applyEuler(galaxyFrames.m31).multiplyScalar(byId.m31.r)],
 dustLane:['穿越尘埃带','opo0328a',()=>V(-.25,-.71,.066).applyEuler(galaxyFrames.opo0328a).multiplyScalar(byId.opo0328a.r)],
 m31View:['星系全景','m31'],
 hatView:['星系全景','opo0328a'],
 landing:['月面着陆','moon'],
 orbit:['返回月轨','moon'],
 reset:['回到着陆点','moon'],
 activeSun:['太阳活动','sun',()=>V(0,0,byId.sun.r*2.75)],
 storm:['大红斑风暴','jupiter',()=>V(0,0,byId.jupiter.r*1.32)],
 typhoon:['台风与雷暴','earth',()=>V(0,0,byId.earth.r*1.36)],
 aurora:['极地极光','earth',()=>V(0,0,byId.earth.r*1.44)],
 cabin:['进入天和核心舱','station',()=>stationAxis.clone().multiplyScalar(.003)],
 system:['俯瞰太阳系','sun',()=>V(0,7.5,3.6).multiplyScalar(orbitScale)],
 earthMoon:['地月公转','earth',()=>V(0,89500,24000)],
 rings:['穿入土星环','saturn',()=>V(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*byId.saturn.r).applyAxisAngle(V(0,0,1),.2)],
 arm:['深入涡状星系','heic0506a',()=>V(-.21,.046,.085).multiplyScalar(byId.heic0506a.r)],
 outside:['从轨道看','tris'],
 suns:['三日共舞','tris',()=>V(0,0,byId.tris.r*9.5).applyAxisAngle(up,planetYaw())],
 pale:['回望暗淡蓝点','voyager',()=>V(0,0,.008)],
 rise:['月面地出','moon',()=>V(0,0,byId.moon.r*1.008)],
 lab:['进入智子实验场','tri'],
 galaxy:['银河与猎户臂','milky'],
 core:['银心黑洞','hole'],
 photon:['靠近光子环','hole',()=>V(0,0,byId.hole.r*5.1)],
 disk:['俯瞰吸积盘','hole',()=>V(0,4.3,6.3).multiplyScalar(byId.hole.r)],
 home:['返回舱外','station']
}
for(const site of sites)stops[site.id]=[site.name,'moon',()=>V(0,0,byId.moon.r*1.008)]
for(const id of ['sun','earth','moon','saturn','jupiter','tris']){
  stops[id]=['近看'+byId[id].name,id,()=>V(0,0,byId[id].r*1.055)]
}

// Overview sizes are illustrative. Ease out of them when the observer enters a
// planetary neighbourhood, without moving the physical centre or the flight path.
export function apparentScale(b,range=o=>o.d){
  const fade=(d,inner,outer)=>{
    const x=Math.max(0,Math.min(1,(d-inner)/(outer-inner)))
    return 1-x*x*(3-2*x)
  }
  if(b===byId.earth||b===byId.moon){
    const earth=b===byId.earth,other=earth?byId.moon:byId.earth
    return 1-(earth?.922:.72)*fade(range(other),other.r*3.2,other.r*3.2+12500)
  }
  if(b!==byId.sun)return 1
  let weight=0,limit=1
  for(const id of planets){
    const host=byId[id]
    const influence=fade(range(host),Math.max(76000,host.r*6),Math.max(760000,host.r*18))
    if(influence>weight){
      weight=influence
      limit=Math.min(1,.015*Math.sqrt(orbitScale*range(b))/b.r)
    }
  }
  return 1-(1-limit)*weight
}
