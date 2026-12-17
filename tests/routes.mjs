import assert from 'node:assert/strict'
import {catalog,byId,V} from '../universe.js'
import {Flight,solid} from '../flight.js'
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
