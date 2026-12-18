import {catalog,byId,V,LY} from './universe.js'
import {advance,stops} from './orbits.js'
import {MathUtils} from 'three'

// From rest to peak velocity at the midpoint. The mirrored second half brakes to rest.
// Evaluate the short remaining distance directly to keep the last metres of a long flight.
export function travelled(phase){
  const s=2*Math.min(phase,1-phase)
  return s<=0?0:.5*Math.exp(2-2/s)
}
export const solid=b=>['行星','卫星','矮行星','恒星','超大质量黑洞'].includes(b.kind)
// Centre of the external port, in the same frame as the tilted station.
export const port=V(0,0,.00902).applyAxisAngle(V(1,0,0),.40).applyAxisAngle(V(0,1,0),-.51).applyAxisAngle(V(0,0,1),.3)
const outbound=byId.voyager.p.clone().sub(byId.sun.p).setLength(17)
export class Flight {
  anchor=byId.station
  offset=V(0,0,this.anchor.r*this.anchor.view)
  heading=V(0,0,-1)
  speed=0
  throttle=1
  nearest=this.anchor
  route=null
  constructor(){this.locate()}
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
    this.cabin=byId.station.d<.014&&Math.abs(byId.station.delta.x)<.0017&&Math.abs(byId.station.delta.y)<.0017&&byId.station.delta.z>-.006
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
    const D=target.d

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
        if(!solid(body))continue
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
    for(const body of catalog)if(solid(body)){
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
    if(remaining<=f.last||f.p===1){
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
      this.route=null;this.speed=0
      return f.target
    }
  }
  move(direction,dt,boost){
    if(direction.lengthSq()===0){this.speed=0;return}
    this.route=null
    if(this.anchor!==this.nearest){
      this.anchor=this.nearest
      this.offset.copy(this.anchor.delta).negate()
    }
    const speed=this.stepSpeed*(boost?12:1)*Math.min(1,direction.length())
    const dir=direction.normalize()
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
      if(along>0&&toPort.addScaledVector(dir,-Math.min(length,along)).length()<.00185){
        this.offset.copy(port);this.speed=0;this.locate()
        return 'board'
      }
    }
    this.offset.addScaledVector(dir,length)
    if(this.cabin&&this.anchor===byId.station){
      this.offset.x=MathUtils.clamp(this.offset.x,-.000735,.000735)
      this.offset.y=MathUtils.clamp(this.offset.y,-.00108,.00108)
      this.offset.z=Math.max(-.0105,this.offset.z)
      const clearance=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568))
      const limit=.00075+.0006*MathUtils.smoothstep(clearance,.00024,.00095)
      const scale=limit/Math.hypot(this.offset.x,this.offset.y)
      if(scale<1){this.offset.x*=scale;this.offset.y*=scale}
    }
    this.speed=length/(dt||1)
    this.locate()
  }
}
