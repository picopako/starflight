// WebXR joint positions are relative to the tracking origin, in metres.
export function pointFlight(T){
  const axis=new T.Vector3(),direction=new T.Vector3(),palm=new T.Vector3(),segment=new T.Vector3()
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
      const reach=Math.hypot(hand.x-eye.x,hand.z-eye.z),drop=eye.y-hand.y
      const raised=reach>=.16&&drop<=(reach>.30?.55:.36)+(held?.05:0)
      if(boost){left=raised;continue}
      if(s.handedness!=='right')continue
      const middle=point('index-finger-phalanx-intermediate'),knuckle=base||middle
      const tip=point('index-finger-tip')||point('index-finger-phalanx-distal')
      if(!tip||!knuckle){missingRight=true;continue}
      axis.subVectors(tip,knuckle)
      const length=axis.length()
      if(!(length>(base?.034:.017)&&length<.15))continue
      axis.normalize()
      // A bent wrist is not a curled finger. Test the two finger segments
      // independently of the wrist, including when pointing straight down.
      if(base&&middle){
        if(segment.subVectors(middle,base).normalize().dot(axis)<.79||
           segment.subVectors(tip,middle).normalize().dot(axis)<.79)continue
      }else if(w&&palm.subVectors(knuckle,w).normalize().dot(axis)<-.12&&axis.y>-.55)continue
      if(!raised){
        // Descent reduces horizontal reach. Below chest height require a
        // deliberate downward point, not a relaxed hand close to the body.
        const forwardReach=Math.max(reach,w?Math.hypot(w.x-eye.x,w.z-eye.z):0)
        if(drop>.91||forwardReach<(held?.095:.13)||axis.y>(held?-.39:-.53))continue
        if(length<(base?.048:.025))continue
      }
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
  return {sample,reset,get pointing(){return since!=null}}
}
