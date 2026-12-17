import {Vector3,Quaternion} from 'three'
const ray=new Vector3(),local=new Vector3(),inverse=new Quaternion()

// Labels are actual planes. Intersect their local rectangle, including controller parallax.
export function labelDistance(label,origin,direction,padding=0){
  inverse.copy(label.quaternion).invert()
  local.subVectors(origin,label.position).applyQuaternion(inverse)
  ray.copy(direction).applyQuaternion(inverse)
  if(ray.z>=-.001||local.z<=0)return Infinity
  const d=-local.z/ray.z
  local.addScaledVector(ray,d)
  return Math.abs(local.x)<=label.scale.x/2+padding&&Math.abs(local.y)<=label.scale.y/2+padding?d:Infinity
}
