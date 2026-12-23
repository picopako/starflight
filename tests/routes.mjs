import './remarks.mjs'
import assert from 'node:assert/strict'
import {catalog,byId,V} from '../universe.js'
import {apparentScale} from '../orbits.js'
import {Flight,solid,port} from '../flight.js'
const f=new Flight()
let count=0
for(const a of catalog)for(const b of catalog){
  f.goto(a);f.cruise(20);f.goto(b)
  while(f.route){
    f.cruise(.05)
    for(const body of catalog)if(solid(body))assert(body.d>=body.r,a.id+' → '+b.id+' crosses '+body.id)
  }
  assert(Math.abs(b.d/b.r-b.view)<1e-10)
  count++
}
f.goto(byId.tri);f.cruise(20)
const before=byId.tri.d
f.move(V(0,0,-1),.01,false)
assert(byId.tri.d<before)
f.goto(byId.voyager,true);f.cruise(20)
assert(Math.abs(byId.voyager.delta.z+.00169)<1e-10)
const old=byId.voyager.p.clone()
f.tick(1)
assert(Math.abs(byId.voyager.p.distanceTo(old)-17)<.0001)
assert(Math.abs(byId.voyager.delta.z+.00169)<1e-10)
f.goto(byId.earth);f.cruise(20)
f.throttle=1e4;f.move(V(0,0,-1),.05,true)
assert(byId.earth.d>byId.earth.r)
console.log(count,'routes plus close approach, precision and high-speed braking passed')
const {travelled}=await import('../flight.js')
assert.equal(travelled(0),0)
assert.equal(travelled(.5),.5)
assert.equal(travelled(1),0)
for(const id of ['station','moon','jupiter','milky','voyager']){
  f.goto(byId[id])
  const duration=f.route.duration
  let last=0
  for(let i=1;i<=100;i++){
    f.cruise(duration/100)
    if(i<=50)assert(f.speed>=last)
    else assert(f.speed<=last)
    last=f.speed
  }
  if(f.route)f.cruise(1)
  assert.equal(f.speed,0)
  if(id==='moon'){
    const earth=byId.earth
    const diameter=2*Math.asin(earth.r*apparentScale(earth)/earth.d)*180/Math.PI
    assert(diameter>1&&diameter<2)
    assert(earth.delta.z<0)
  }
}
console.log('Earthrise and accelerating/braking speed profiles passed')

const {clock,multiplier,stops,planets}=await import('../orbits.js')
const initial=byId.earth.p.clone()
clock.rate=0
f.tick(10)
assert.equal(byId.earth.p.distanceTo(initial),0)
for(const f of [0,.187,.5,.573,1]){
  multiplier.set(f)
  assert(Math.abs(multiplier.fraction-f)<1e-8)
  multiplier.pause();assert.equal(clock.rate,0)
  multiplier.pause();assert.equal(clock.rate,10**(4*f-2))
}
for(const n of [0,.01,.378,1,4.68,100,1]){
  clock.rate=n
  const t=clock.time
  f.tick(.5)
  assert.equal(clock.time,t+.5*n)
  for(const id of [...planets,'moon','io','titan']){
    const b=byId[id]
    assert.ok(Math.abs(b.p.distanceTo(b.orbit.center)-b.orbit.offset.length())<1e-5)
  }
}
assert.ok(initial.distanceTo(byId.earth.p)>1e6)
for(const star of [byId.alpha,byId.beta,byId.proxima]){
  const {points,next,count}=star.trail
  assert.equal(count,points.length)
  let previous=star.p
  for(let i=1;i<=count;i++){
    const sample=points[(next-i+count)%count]
    assert(previous.distanceTo(sample)<3e5,'discontinuous trail at high speed')
    previous=sample
  }
}
for(const [key,[,id,view]] of Object.entries(stops)){
  const b=byId[id]
  f.goto(b,view?key:false)
  const t=clock.time
  while(f.route){
    f.tick(.05);f.cruise(.05)
    for(const body of catalog)if(solid(body))assert(body.d>=body.r,key+' intersects '+body.id)
  }
  assert.equal(clock.time,t)
  if(view)assert.ok(b.delta.clone().add(view()).length()<1e-5,key+' missed')
  if(key==='cabin'){
    assert.ok(f.cabin)
    f.move(V(1,0,0),1,true)
    assert.ok(f.cabin)
  }
}
console.log('Orbital rates, moving anchors, overview and close encounters passed')

for(const id of ['jupiter','saturn','neptune']){
  f.goto(byId[id]);f.cruise(20)
  const sun=byId.sun,diameter=2*Math.asin(sun.r*apparentScale(sun)/sun.d)*180/Math.PI
  assert(diameter>.4&&diameter<1.6,id+' solar diameter '+diameter)
}

// Sample the steering vector at the intended headset interval, including
// routes crossing the Sun and detours out from behind the Moon.
for(const [start,end] of [['mercury','venus'],['earth','moon'],['jupiter','titan'],['saturn','mars']]){
  f.goto(byId[start]);f.cruise(20)
  f.goto(byId[end])
  const previous=f.route.u.clone()
  while(f.route){
    f.cruise(1/90)
    assert(previous.angleTo(f.heading)<.08,start+' to '+end+' tangent jump')
    previous.copy(f.heading)
  }
}
console.log('Continuous flight tangents passed')

const pilot=new Flight()
let boarded
for(let i=0;i<1200&&!boarded;i++)boarded=pilot.move(port.clone().sub(pilot.offset).normalize(),.01,true)
assert.equal(boarded,'board')
pilot.goto(byId.station,'cabin');pilot.cruise(20)
assert(pilot.cabin)
pilot.goto(byId.tris,'suns');pilot.cruise(20)
const span=()=>byId.alpha.delta.distanceTo(byId.beta.delta)
let minSpan=span(),maxSpan=minSpan
for(let i=0;i<900;i++){
  pilot.tick(.016)
  minSpan=Math.min(minSpan,span());maxSpan=Math.max(maxSpan,span())
  for(const id of ['alpha','beta','proxima'])assert(byId[id].delta.z<0,id+' behind pilot')
}
assert(maxSpan>2*minSpan)
console.log('Direct docking and changing triple-star separation passed')

const shuttle=new Flight()
shuttle.goto(byId.station,'cabin')
let inTunnel=0
while(shuttle.route){
  shuttle.cruise(1/90)
  const {x,y,z}=shuttle.stationLocal
  if(z<.00902&&z>.00568){
    inTunnel++
    assert(Math.hypot(x,y)<.0001,'camera must pass through the open bore')
  }
}
assert(inTunnel>40&&shuttle.cabin)
shuttle.goto(byId.station,'undock')
shuttle.cruise(20)
assert(!shuttle.cabin&&shuttle.stationLocal.z>.00902)
const wall=new Flight()
wall.throttle=1e4;wall.locate()
wall.move(V(0,0,-1),.1,true)
assert(!wall.cabin&&wall.offset.z>0,'hull blocks an off-axis approach')
console.log('Axial hatch transit and high-speed hull collision passed')

const {triple}=await import('../three-body.js')
const system=triple(),{p,v}=system
const energy=()=>v.reduce((e,u)=>e+u.lengthSq()/2,0)-p.reduce((e,x,i)=>e+1/x.distanceTo(p[(i+1)%3]),0)
const momentum=()=>v.reduce((sum,u)=>sum.add(u),V())
const angular=()=>p.reduce((sum,x,i)=>sum.add(V().crossVectors(x,v[i])),V())
const e0=energy(),l0=angular()
for(let i=0;i<1024;i++){
  system.advance(1)
  assert(Math.abs(energy()-e0)<1e-7)
  assert(momentum().length()<1e-10)
  assert(angular().distanceTo(l0)<1e-10)
  for(const x of p)assert(x.length()<1.2)
}
const coarse=triple(),fine=triple()
for(let i=0;i<32;i++)coarse.advance(1)
for(let i=0;i<4096;i++)fine.advance(1/128)
assert.deepEqual(fine.p,coarse.p)
console.log('Three-body energy, linear and angular momentum, and frame independence passed')
