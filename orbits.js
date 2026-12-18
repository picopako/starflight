import {V,byId,orbitScale} from './universe.js'
export const clock={rate:1,time:0}
export const rates=[0,.25,1,4,12,36]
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
const bary=cluster.reduce((sum,s)=>sum.add(s.p),V()).divideScalar(3)
const origin=byId.tris.p.clone().sub(bary)
const lab=byId.tri.p.clone().sub(byId.tris.p)
const stars=cluster.map(s=>s.p.clone().sub(bary))
export function advance(dt){
  const t=clock.time+=dt*clock.rate
  for(const b of paths){
    const a=b.orbit
    a.angle=t*a.omega
    b.p.copy(a.offset).applyAxisAngle(up,a.angle).add(a.center)
  }
  for(const [i,b] of cluster.entries())b.p.copy(stars[i]).applyAxisAngle(up,t*.022).add(bary)
  byId.tris.p.copy(origin).multiplyScalar(.93+.07*Math.cos(t*.05)).applyAxisAngle(up,t*.008).add(bary)
  byId.tri.p.copy(byId.tris.p).add(lab)
}
export const stops={
 cabin:['进入天和核心舱','station',()=>V(0,0,.003)],
 system:['俯瞰太阳系','sun',()=>V(0,7.5,3.6).multiplyScalar(orbitScale)],
 earthMoon:['地月公转','earth',()=>V(0,89500,24000)],
 rings:['穿入土星环','saturn',()=>V(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*byId.saturn.r).applyAxisAngle(V(0,0,1),.2)],
 arm:['深入涡状星系','heic0506a',()=>V(-.21,.046,.085).multiplyScalar(byId.heic0506a.r)],
 lab:['进入智子实验场','tri'],
 galaxy:['银河与猎户臂','milky'],
 core:['银心黑洞','hole'],
 home:['返回舱外','station']
}
for(const id of ['sun','earth','moon','saturn','jupiter','tris']){
  stops[id]=['近看'+byId[id].name,id,()=>V(0,0,byId[id].r*1.055)]
}
