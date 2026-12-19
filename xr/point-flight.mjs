// WebXR joint positions are relative to the tracking origin, in metres.
export function pointFlight(T){
  const axis=new T.Vector3(),direction=new T.Vector3()
  let since=null,boostSince=null
  function reset(){since=boostSince=null}
  function sample(now,frame,ref,sources,eye){
    let right=false,left=false
    for(const s of sources){
      if(!s.hand)continue
      const point=name=>{
        const joint=s.hand.get(name)
        return joint&&frame.getJointPose(joint,ref)?.transform.position
      }
      const w=point('wrist'),base=point('index-finger-phalanx-proximal'),tip=point('index-finger-tip')
      if(!w||!base||!tip)continue
      const held=s.handedness==='right'?since:boostSince
      if(!(base.y>eye.y-(held==null?.32:.39))||Math.hypot(base.x-eye.x,base.z-eye.z)<.16)continue
      if(s.handedness==='left'){left=true;continue}
      if(s.handedness!=='right')continue
      const size=Math.hypot(w.x-base.x,w.y-base.y,w.z-base.z)
      axis.subVectors(tip,base)
      if(!(size>.03&&size<.16&&axis.length()>size*(held==null?.56:.45)))continue
      axis.normalize()
      if(since==null)direction.copy(axis)
      else direction.lerp(axis,.48).normalize()
      right=true
    }
    if(!right){reset();return null}
    since??=now
    if(left)boostSince??=now
    else boostSince=null
    if(now-since<180)return null
    return {direction,boost:boostSince!=null&&now-boostSince>=180}
  }
  return {sample,reset}
}
