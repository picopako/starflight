import {Vector3} from 'three'

// Dimensionless units, G = 1. Equal masses with asymmetric velocities and
// a small out-of-plane component. Total momentum is zero.
export function triple(){
  const p=[new Vector3(-.97,.243,0),new Vector3(.97,-.243,0),new Vector3()]
  const v=[new Vector3(.48,.43,.05),new Vector3(.455,.435,-.05),new Vector3(-.935,-.865,0)]
  const delta=new Vector3()
  function kick(h){
    for(let i=1;i<3;i++)for(let j=0;j<i;j++){
      delta.subVectors(p[j],p[i])
      const impulse=h/(delta.lengthSq()*delta.length())
      v[i].addScaledVector(delta,impulse)
      v[j].addScaledVector(delta,-impulse)
    }
  }
  function drift(h){
    for(let i=0;i<3;i++)p[i].addScaledVector(v[i],h)
  }
  // Fourth order symmetric composition of leapfrog steps. Split time
  // independently of display frames so 72 Hz and 90 Hz trace the same orbit.
  const h=1/128,a=h/(2-Math.cbrt(2)),b=h-2*a
  let remainder=0,steps=0
  function advance(dt,sample){
    remainder+=dt
    while(remainder>=h){
      kick(a/2);drift(a);kick((a+b)/2);drift(b)
      kick((a+b)/2);drift(a);kick(a/2)
      remainder-=h
      if(++steps%4===0)sample?.(p)
    }
  }
  return {p,v,advance}
}
