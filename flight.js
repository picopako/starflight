import {catalog,byId,V,LY} from './universe.js'
import {advance,stops,stationFrame,stationAxis} from './orbits.js'
import {MathUtils} from 'three'

// From rest to peak velocity at the midpoint. The mirrored second half brakes to rest.
// Evaluate the short remaining distance directly to keep the last metres of a long flight.
export function travelled(phase){
  const s=2*Math.min(phase,1-phase)
  return s<=0?0:.5*Math.exp(2-2/s)
}
export const solid=b=>['行星','卫星','矮行星','恒星','超大质量黑洞'].includes(b.kind)
// Centre of the external port, in the same frame as the tilted station.
export const port=stationAxis.clone().multiplyScalar(.00902)
const inverseStation=stationFrame.clone().invert()
// Intersect a swept move with a finite cylinder in the station frame.
// The open collar is handled first so a pilot can still enter through it.
function hullDistance(p,v,r,lo,hi){
  const a=v.x*v.x+v.y*v.y,b=p.x*v.x+p.y*v.y,c=p.x*p.x+p.y*p.y-r*r
  const disc=b*b-a*c
  if(disc<0||a<1e-12&&c>0)return Infinity
  let entry=a<1e-12?-Infinity:(-b-Math.sqrt(disc))/a
  let exit=a<1e-12?Infinity:(-b+Math.sqrt(disc))/a
  if(Math.abs(v.z)<1e-9){
    if(p.z<lo||p.z>hi)return Infinity
  }else{
    const x=(lo-p.z)/v.z,y=(hi-p.z)/v.z
    entry=Math.max(entry,Math.min(x,y))
    exit=Math.min(exit,Math.max(x,y))
  }
  return entry>=0&&entry<=exit?Math.max(0,entry-.00005):Infinity
}
const outbound=byId.voyager.p.clone().sub(byId.sun.p).setLength(17)
export class Flight {
  stationLocal=V()
  anchor=byId.station
  offset=V(0,0,this.anchor.r*this.anchor.view)
  heading=V(0,0,-1)
  velocity=V()
  speed=0
  throttle=1
  nearest=this.anchor
  route=null
  constructor(){this.locate()}
  stopMotion(){this.velocity.setScalar(0);this.speed=0}
  tick(dt){
    // Moving anchor keeps a metre-scale rendezvous stable at interstellar coordinates.
    byId.voyager.p.addScaledVector(outbound,dt)
    if(!this.route)advance(dt)
    this.locate()
  }
  locate(){
    let best=Infinity
    for(const b of catalog){
      b.delta.subVectors(b.p,this.anchor.p).sub(this.offset)
      b.d=b.delta.length()
      let gap=solid(b)?b.d-b.r:b.d
      if(b.id==='milky'&&b.d<b.r*.75)continue
      if(gap<best){best=gap;this.nearest=b}
    }
    const local=this.stationLocal.copy(byId.station.delta).negate().applyQuaternion(inverseStation)
    this.cabin=local.z<.00902&&local.z>-.0118&&Math.hypot(local.x,local.y)<(local.z>.00568?.00086:.0015)
    if(this.nearest.section===4&&this.nearest!==byId.hole)best=Math.max(best,this.nearest.r*.058)
    this.stepSpeed=Math.max(.00018,best*.26)*this.throttle
    if(this.nearest===byId.saturn){
      const b=byId.saturn
      const height=Math.abs(b.delta.x*-.188+b.delta.y*.927+b.delta.z*.325)/b.r
      const radial=Math.hypot(b.delta.x,b.delta.y,b.delta.z)/b.r
      if(radial>1.14&&radial<2.39)this.stepSpeed*=.061+.939*MathUtils.smoothstep(height,.035,.31)
    }
    if(this.cabin)this.stepSpeed=.001*this.throttle
    else if(this.nearest.id==='voyager'||this.nearest.id==='station'||this.nearest.id==='tri'){
      this.stepSpeed*=.52
    }
  }
  goto(target,detail=false){
    const end=detail?.custom?V(0,0,target.r*1.008):stops[detail]?.[2]?.()??(detail===true?V(0,.00005,.00169):V(0,0,target.r*target.view))
    // Approach the Moon from the Earth-facing composition even after its orbit advances.
    const yaw=target.id==='moon'&&!detail?target.orbit.angle:0
    if(yaw)end.applyAxisAngle(V(0,1,0),yaw)
    if(detail==='undock'||detail==='cabin'&&target.d<.15){
      const exit=detail==='undock'
      if(exit)end.copy(stationAxis).multiplyScalar(.022)
      const from=this.stationLocal.clone()
      const distance=from.distanceTo(V(0,0,exit?.022:.003))
      this.route={target,detail,end,from,dock:true,yaw:Math.atan2(end.x,end.z),p:0,
        duration:MathUtils.clamp(distance*92+2.5,3,7),length:distance}
      return
    }
    const D=target.d

    const avoid=body=>solid(body)||body===byId.station&&target===body&&D>.026&&detail!=='cabin'
    const span=Math.max(D,end.length())
    const start=Math.min(span,Math.max(.0005,this.nearest.d*.19))
    const chord=target.delta.clone().add(end)
    const mid=chord.clone().multiplyScalar(.5)
    const finish=V()
    // Test in each endpoint's own reference frame. Subtracting an intergalactic
    // position at the end of a flight would erase a metre-scale arrival.
    const safe=(leg,relative)=>{
      const unit=leg.clone().normalize(),len=leg.length()
      for(const body of catalog){
        if(!avoid(body))continue
        const to=relative?V().subVectors(body.p,target.p).sub(end):body.delta.clone()
        const edge=body.r*(body.id==='haumea'?1.4:1.002)
        if(to.addScaledVector(unit,-MathUtils.clamp(to.dot(unit),0,len)).length()<edge*.999999)return false
      }
      return true
    }
    const axis=chord.clone().normalize()
    const normal=V().crossVectors(axis,Math.abs(axis.y)<.9?V(0,1,0):V(1,0,0)).normalize()
    // Try the direct path first, then search sideways with increasing clearance.
    for(let i=0;i<256;i++){
      finish.subVectors(mid,chord)
      if(safe(mid,false)&&safe(finish,true))break
      const radius=span*.035*1.77**Math.floor(i/32)
      mid.copy(chord).multiplyScalar(.5).addScaledVector(normal.clone().applyAxisAngle(axis,i*2.4),radius)
    }
    finish.subVectors(mid,chord)
    const a=mid.length(),b=finish.length(),u=mid.normalize(),v=finish.normalize().negate()
    // The whole rounded corner lies inside this obstacle-free ball (convex
    // hull of its three Bezier controls). Both straight joins are tangent.
    let cut=Math.min(a,b)*.91
    for(const body of catalog)if(avoid(body)){
      const gap=body.delta.clone().addScaledVector(u,-a).length()-body.r*(body.id==='haumea'?1.4:1.002)
      cut=Math.min(cut,Math.max(0,gap*.97))
    }
    const arc=[0]
    for(let i=0;i<80;i++){
      const t=(i+.5)/80
      arc.push(arc[i]+2*cut/80*V().lerpVectors(u,v,t).length())
    }
    const first=a-cut,last=b-cut,length=first+arc[80]+last
    const orders=Math.log10(1+length/Math.min(start,end.length()))
    this.route={detail,yaw,target,end,origin:this.anchor,from:this.offset.clone(),u,v,arc,cut,first,last,length,
      duration:MathUtils.clamp(3.1+orders*.36,3.1,10.5),p:0}
  }
  cruise(dt){
    const f=this.route
    f.p=Math.min(1,f.p+dt/f.duration)
    const part=travelled(f.p)
    const dist=(f.p<.5?part:1-part)*f.length
    const remaining=(f.p>=.5?part:1-part)*f.length
    if(f.dock){
      this.anchor=f.target
      const u=MathUtils.smoothstep(f.p,0,1)
      const exit=f.detail==='undock'
      const align=MathUtils.smoothstep(f.p,0,exit?.32:.52)
      // Finish lateral alignment outside the hatch. Only axial motion
      // remains as the eye passes the illuminated collar and inner ring.
      const alignOutside=Math.hypot(f.from.x,f.from.y)>.00065&&!exit
      const z=MathUtils.lerp(f.from.z,exit?.022:.003,u)
      const axial=alignOutside?MathUtils.lerp(MathUtils.lerp(f.from.z,Math.min(.013,f.from.z),align),.003,MathUtils.smoothstep(f.p,.52,1)):z
      this.offset.set(f.from.x*(1-align),f.from.y*(1-align),axial).applyQuaternion(stationFrame)
      this.heading.copy(stationAxis).multiplyScalar(exit?1:-1)
    }else if(remaining<=f.last||f.p===1){
      this.anchor=f.target
      this.offset.copy(f.end).addScaledVector(f.v,-remaining)
      this.heading.copy(f.v)
    }else{
      this.anchor=f.origin
      this.offset.copy(f.from).addScaledVector(f.u,Math.min(dist,f.first))
      this.heading.copy(f.u)
      if(dist>f.first){
        const x=dist-f.first
        let i=0
        while(i<79&&f.arc[i+1]<x)i++
        const t=(i+(x-f.arc[i])/(f.arc[i+1]-f.arc[i]||1))/80
        this.offset.addScaledVector(f.u,f.cut*t*(2-t)).addScaledVector(f.v,f.cut*t*t)
        this.heading.lerp(f.v,t).normalize()
      }
    }
    const s=2*Math.min(f.p,1-f.p)
    this.speed=s>0?4*part*f.length/(f.duration*s*s):0
    this.locate()
    if(f.p===1){
      this.route=null;this.stopMotion()
      return f.target
    }
  }
  move(direction,dt,boost){
    const hasInput=direction.lengthSq()>0
    if(!hasInput&&this.velocity.lengthSq()<1e-12){this.stopMotion();return}
    this.route=null
    if(this.anchor!==this.nearest){
      this.anchor=this.nearest
      this.offset.copy(this.anchor.delta).negate()
    }
    const maxSpeed=this.stepSpeed*(boost?12:1)
    let dir,speed
    if(hasInput){
      dir=direction.clone().normalize()
      const targetSpeed=maxSpeed*Math.min(1,direction.length())
      // Responsive thrust ramp on continuous frames; immediate thrust on single-step moves.
      const prev=this.velocity.length()
      const blend=dt>0&&dt<.06&&prev>0?1-Math.exp(-dt*12):1
      this.velocity.lerp(dir.clone().multiplyScalar(targetSpeed),blend)
      speed=this.velocity.length()
      dir.copy(this.velocity).divideScalar(Math.max(1e-12,speed))
    }else{
      // Crisp inertial coast-down (~0.18s) so stopping feels weightless, never abrupt or drifty.
      const decay=Math.exp(-dt*16)
      this.velocity.multiplyScalar(decay)
      speed=this.velocity.length()
      if(speed<maxSpeed*.015||speed<1e-6){this.stopMotion();return}
      dir=this.velocity.clone().divideScalar(speed)
    }
    this.heading.copy(dir)
    let length=Math.min(speed*dt,LY*2e7)
    for(const b of catalog){
      if(!solid(b))continue
      const forward=b.delta.dot(dir)
      if(forward<=0)continue
      const edge=b.r*(b.id==='hole'?1.18:b.id==='haumea'?1.4:1.002)
      const perp=b.delta.lengthSq()-forward*forward
      if(perp<edge*edge)length=Math.min(length,Math.max(0,forward-Math.sqrt(edge*edge-perp)))
    }
    if(!this.cabin&&this.anchor===byId.station){
      const toPort=port.clone().sub(this.offset)
      const along=toPort.dot(dir)
      if(along>0&&this.stationLocal.z>.00902&&toPort.addScaledVector(dir,-Math.min(length,along)).length()<.00075){
        this.offset.addScaledVector(dir,Math.min(length,Math.max(0,along-.00075)));this.stopMotion();this.locate()
        return 'board'
      }
      const localDir=dir.clone().applyQuaternion(inverseStation)
      length=Math.min(length,hullDistance(this.stationLocal,localDir,.0022,-.0137,.0058),
        hullDistance(this.stationLocal,localDir,.00118,.0057,.00902))
    }
    this.offset.addScaledVector(dir,length)
    if(this.cabin&&this.anchor===byId.station){
      this.offset.applyQuaternion(inverseStation)
      this.offset.x=MathUtils.clamp(this.offset.x,-.000735,.000735)
      this.offset.y=MathUtils.clamp(this.offset.y,-.00108,.00108)
      this.offset.z=Math.max(-.0105,this.offset.z)
      const clearance=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568))
      const limit=this.offset.z>.0054?.00062:.00075+.0006*MathUtils.smoothstep(clearance,.00024,.00095)
      const scale=limit/Math.hypot(this.offset.x,this.offset.y)
      if(scale<1){this.offset.x*=scale;this.offset.y*=scale}
      this.offset.applyQuaternion(stationFrame)
    }
    this.speed=length/(dt||1)
    if(length<1e-9&&!hasInput)this.stopMotion()
    this.locate()
  }
}
