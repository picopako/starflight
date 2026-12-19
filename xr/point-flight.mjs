// WebXR joint positions are relative to the tracking origin, in metres.
export function pointFlight(T){
  const axis=new T.Vector3(),direction=new T.Vector3(),palm=new T.Vector3()
  let since=null,boostSince=null,lastRight=-Infinity,lastLeft=-Infinity
  function reset(){since=boostSince=null;lastRight=lastLeft=-Infinity}
  function sample(now,frame,ref,sources,eye){
    let right=false,left=false,missingRight=false,missingLeft=false
    for(const s of sources){
      if(!s.hand)continue
      const point=name=>{
        const joint=s.hand.get(name)
        return joint&&frame.getJointPose(joint,ref)?.transform.position
      }
      const w=point('wrist'),base=point('index-finger-phalanx-proximal')
      const hand=base||point('middle-finger-phalanx-proximal')||w
      const boost=s.handedness==='left',held=(boost?boostSince:since)!=null
      if(!hand){
        if(boost)missingLeft=true
        else if(s.handedness==='right')missingRight=true
        continue
      }
      // A fully extended arm can be well below eye level when seated.
      const reach=Math.hypot(hand.x-eye.x,hand.z-eye.z)
      if(reach<.16||eye.y-hand.y>(reach>.30?.55:.36)+(held?.05:0))continue
      if(boost){left=true;continue}
      if(s.handedness!=='right')continue
      const knuckle=base||point('index-finger-phalanx-intermediate')
      const tip=point('index-finger-tip')||point('index-finger-phalanx-distal')
      if(!tip||!knuckle){missingRight=true;continue}
      axis.subVectors(tip,knuckle)
      const length=axis.length()
      if(!(length>(base?.034:.017)&&length<.15))continue
      axis.normalize()
      if(w&&palm.subVectors(knuckle,w).normalize().dot(axis)<-.12)continue
      if(since==null||now-lastRight>110)direction.copy(axis)
      else direction.lerp(axis,.48).normalize()
      right=true
    }
    // Do not thrust on a missing sample. Keep the dwell clock briefly so a
    // single occluded joint doesn't require the pilot to start over.
    if(!right){
      if(!missingRight||now-lastRight>110)reset()
      return null
    }
    lastRight=now
    since??=now
    if(left){boostSince??=now;lastLeft=now}
    else if(!missingLeft||now-lastLeft>110)boostSince=null
    if(now-since<180)return null
    return {direction,boost:left&&boostSince!=null&&now-boostSince>=180}
  }
  return {sample,reset}
}
