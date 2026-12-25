// Run from a project where three is installed. The simulated poses use metres.
// This covers state and timing. See references/xr-controls.md for physical-device checks.
import * as T from 'three'
import {pointFlight} from '../xr/point-flight.mjs'
import {labelDistance} from '../xr/target.mjs'
import {cabinSuit} from '../models.js'
import {createGloves} from '../xr/gloves.mjs'
let buttonElement
const ctx=new Proxy({createRadialGradient:()=>({addColorStop(){}}),measureText:()=>({width:0})},{get:(o,k)=>o[k]??(()=>{})})
globalThis.window={isSecureContext:true}
Object.defineProperty(globalThis,'navigator',{value:{language:'zh-CN'}})
globalThis.Path2D=class {}
globalThis.document={
  body:{append(el){buttonElement=el}},
  createElement:()=>({style:{},setAttribute(){},getContext:()=>ctx}),
  querySelector:()=>buttonElement,
}
const {installXR,pinch}=await import('../xr/pico.mjs')
let session,ref=new EventTarget(),hits=0,renders=0
const checks=[]
const assert=(value,label)=>{if(!value)throw Error(label);checks.push(label)}
Object.defineProperty(navigator,'xr',{value:{isSessionSupported:async()=>true,requestSession:async()=>{
  session=Object.assign(new EventTarget(),{visibilityState:'visible',inputSources:[],end:async()=>{session.dispatchEvent(new Event('end'))}})
  return session
}}})
const r={xr:{setReferenceSpaceType(){},setFramebufferScaleFactor(){},async setSession(){},getReferenceSpace:()=>ref},getRenderTarget(){return null},render(){renders++}}
const scene=new T.Scene(),base=new T.PerspectiveCamera()
let guided=false,practising=false
const config={guided:()=>guided,practising:()=>practising,title:'戏台',hint:'手势',icon:'M-30 30 L0 -20 L30 30 Z',colors:['#221607','#f9dd98','#fff8e8'],actions:[['第一景',()=>hits++],['第二景',()=>{}],['第三景',()=>{}]]}
let v=installXR(T,r,scene,base,config)
const start=async()=>{await new Promise(resolve=>setTimeout(resolve,0));await document.querySelector('.pico-enter').onclick({stopPropagation(){}})}
await start()
const origin=new T.Vector3(),front=new T.Vector3(0,0,-1)
const ray=(x=0,y=0,z=-1)=>({position:origin,orientation:new T.Quaternion().setFromUnitVectors(front,new T.Vector3(x,y,z).normalize())})
const seal=ray(.87,-.56,-1.26),button=ray(-.341,.127,-1.25),exit=ray(.341,-.112,-1.25),center=ray(),away=ray(2)
let target=seal,head=center,now=1000
const frame={getViewerPose:()=>({transform:head}),getPose:()=>({transform:target}),getJointPose:j=>({transform:{position:j}})}
function tick(delta=0){now+=delta;if(v.begin(now,frame))v.draw()}
function hold(ms){tick();while(ms>0){const part=Math.min(100,ms);tick(part);ms-=part}}
const gaze={targetRayMode:'gaze'}
session.inputSources=[gaze]
hold(990);assert(!v.menu,'0.99s seal')
target=center;tick(2);target=seal;hold(990);assert(!v.menu,'cancel seal')
tick(10);assert(v.menu&&v.source==='gaze','gaze open')
target={position:origin,orientation:seal.orientation.clone().multiply(button.orientation)};hold(990);assert(hits===0,'0.99s button');tick(10);hold(1500);assert(hits===1,'button fires once')
target=seal;hold(1500);assert(v.menu,'blank stays open')
target=away;hold(990);assert(v.menu,'0.99s away')
target=seal;tick(2);target=away;hold(990);assert(v.menu,'away cancel')
tick(10);assert(!v.menu,'auto hide')
target=seal;hold(800);session.visibilityState='hidden';tick(2);session.visibilityState='visible';hold(300);assert(!v.menu,'interrupt clears timer')
const joint=(x,z)=>({x,y:-.28,z})
function hand(side){
const sign=side==='right'?1:-1
const joints={'wrist':joint(0,-.23),'middle-finger-phalanx-proximal':joint(0,-.31),'index-finger-phalanx-proximal':joint(.035*sign,-.31),'pinky-finger-phalanx-proximal':joint(-.035*sign,-.31),'middle-finger-tip':joint(0,-.39),'index-finger-tip':joint(.035*sign,-.39),'thumb-tip':joint(.09*sign,-.32)}
return {handedness:side,hand:new Map(Object.entries(joints))}
}
let left=hand('left'),right=hand('right')
session.inputSources=[left];hold(850);assert(!v.menu&&scene.children[0].children.some(o=>o.visible&&o.renderOrder===10010),'palm countdown visible')
session.inputSources=[right];hold(990);assert(!v.menu,'switch hands resets timer')
tick(10);assert(v.menu,'right palm opens')
head=away;hold(1000);head=center;hold(1300);assert(!v.menu&&!v.thrust,'held palm neither reopens nor flies after closing')
session.inputSources=[];tick(10);head=seal;hold(1000);assert(v.menu&&v.source==='head','head dwell')
head=center;session.inputSources=[gaze];target=away;hold(1000)
session.inputSources=[left];hold(1000);assert(v.menu,'left palm opens')
session.inputSources=[gaze];target=exit;hold(1000);assert(!v.active&&scene.children.length===0,'exit and detach')
await start()
const pad={targetRayMode:'tracked-pointer',handedness:'left',gamepad:{buttons:Array.from({length:6},()=>({pressed:false})),axes:[0,0,0,0]}}
session.inputSources=[pad];target=center;tick(10)
pad.gamepad.axes[3]=-1;tick(16);assert(v.y===1,'controller move')
pad.gamepad.buttons[4].pressed=true;tick(16);assert(v.menu&&!v.y,'menu blocks game')
pad.gamepad.axes[3]=0;pad.gamepad.buttons[4].pressed=false;tick(16)
target=button;pad.gamepad.buttons[0].pressed=true;tick(16)
assert(v.menu&&!v.thrust&&hits===2&&!v.pressed,'trigger selects in panel')
hold(1250);assert(v.menu&&!v.thrust&&hits===2,'held trigger cannot repeat')
pad.gamepad.buttons[0].pressed=false;tick(16)
target=center;pad.gamepad.buttons[0].pressed=true;tick(16)
assert(v.menu&&!v.thrust&&hits===2,'empty panel does not propel')
pad.gamepad.buttons[4].pressed=true;tick(16)
pad.gamepad.buttons[4].pressed=false;hold(800)
assert(!v.menu&&!v.thrust,'must release after closing menu')
pad.gamepad.buttons[0].pressed=false;tick(16)
pad.gamepad.buttons[0].pressed=true;target=seal;hold(1400)
assert(!v.menu&&v.thrust===1&&!v.pressed,'trigger keeps moving across the seal')
pad.gamepad.buttons[0].pressed=false;tick(16)
assert(!v.thrust&&!v.menu,'trigger release stops without opening')
pad.gamepad.buttons[4].pressed=true;tick(16)
pad.gamepad.buttons[4].pressed=false;tick(16)
pad.gamepad.buttons[5].pressed=true;target=button;tick(16);assert(hits===3,'controller confirm')
hold(1200);assert(hits===3,'controller latch')
pad.gamepad.buttons[5].pressed=false;tick(16);target=exit;pad.gamepad.buttons[5].pressed=true;tick(16);assert(!v.active,'controller exit')
await start()
let heldRay=center,jointsRead=0,gazeRead=0
pad.targetRaySpace={}
gaze.targetRaySpace={}
frame.getPose=space=>{
 if(space===pad.targetRaySpace)return heldRay&&{transform:heldRay}
 gazeRead++
 return {transform:target}
}
frame.getJointPose=j=>{jointsRead++;return {transform:{position:j}}}
pad.gamepad.buttons[5].pressed=false
session.inputSources=[gaze,pad];target=seal;hold(900)
assert(!v.menu&&v.source==='gaze','idle controller leaves gaze active')
heldRay={...center,position:new T.Vector3(0,.05,0)}
session.inputSources.push(right)
gazeRead=jointsRead=0
hold(1250)
assert(!v.menu&&v.source==='controller'&&!gazeRead&&!jointsRead,'lift suppresses gaze and palm, cancels dwell')
pad.gamepad.buttons[4].pressed=true;tick(16)
assert(v.menu,'face button opens from outside')
pad.gamepad.buttons[4].pressed=false
target=away;heldRay=button;hold(1150)
assert(v.menu&&hits===3&&!gazeRead&&!jointsRead,'controller hover ignores gaze and requires a click')
pad.gamepad.buttons[5].pressed=true;tick(16)
assert(hits===4,'only controller confirms')
pad.gamepad.buttons[5].pressed=false
session.inputSources=[gaze,pad];target=exit;heldRay=away;hold(1010)
assert(v.active&&!v.menu,'only controller dismisses')
heldRay={...center,position:new T.Vector3(.25,-.30,-.25)}
target=seal;hold(5500)
assert(v.source==='controller'&&!v.menu&&!gazeRead,'held controller blocks gaze even when stationary')
heldRay={...center,position:new T.Vector3(.25,-.62,-.25)}
tick(16);hold(2820)
assert(!v.menu&&v.source==='gaze','stationary controller returns to gaze with a fresh timer')
hold(1000)
assert(v.menu,'dwell works after putting controller down')
heldRay=center;pad.gamepad.buttons[1].touched=true;tick(10)
assert(v.source==='controller','touch resumes controller')
heldRay=null;tick(16)
assert(v.source==='gaze','lost tracking releases controller')
session.inputSources=[right];target=center;hold(1100)
assert(v.source==='head','hand with no gaze uses head')
await session.end()
const handInput=hand('right')
const thumb=handInput.hand.get('thumb-tip')
Object.assign(thumb,joint(.045,-.39))
assert(pinch(frame,handInput,ref,false),'pinch start')
thumb.x=.062
assert(pinch(frame,handInput,ref,true)&&!pinch(frame,handInput,ref,false),'pinch hysteresis')
thumb.x=.09
assert(!pinch(frame,handInput,ref,true),'release')
const gloves=createGloves()
handInput.hand.set('middle-finger-metacarpal',joint(0,-.26))
gloves.draw(frame,ref,[handInput],null)
const [l,rHand]=gloves.group.children
assert(!l.visible&&rHand.visible&&rHand.count>3,'joint poses render the right glove')
assert([...rHand.instanceMatrix.array].every(Number.isFinite),'valid glove transforms')
gloves.draw(frame,ref,[],[])
assert(!l.visible&&!rHand.visible,'lost hand removes glove')
await start()
session.inputSources=[handInput]
head=center;target=center
hold(100)
thumb.x=.04
tick(16)
assert(!v.thrust&&!v.pressed,'right pinch never flies')
thumb.x=.09
tick(16)
assert(v.thrust===0,'release stops flying')
const lifted=hand('right'),boost=hand('left')
lifted.hand.get('pinky-finger-phalanx-proximal').x=.105
lifted.hand.get('middle-finger-tip').z=-.28
lifted.hand.get('index-finger-tip').x=.075
boost.hand.get('pinky-finger-phalanx-proximal').x=-.105
session.inputSources=[lifted,boost]
guided=true;hold(500);assert(!v.thrust,'hands cannot interrupt guided tour')
guided=false;session.inputSources=[lifted];hold(150);assert(!v.thrust,'transient gesture ignored')
hold(100);assert(v.thrust&&!v.grip&&v.rayDirection.x>.4,'raised index steers independently of gaze')
session.inputSources.push(boost);hold(230);assert(v.grip&&v.thrust,'raised hands boost')
session.inputSources=[boost];tick(12);assert(!v.thrust&&!v.grip,'lowering right stops immediately')
const openHand=hand('right')
openHand.hand.get('middle-finger-tip').z=-.28
for(const p of openHand.hand.values()){p.y=-.48;p.z-=.22}
session.inputSources=[openHand]
practising=true
hold(1100)
assert(v.thrust&&!v.menu,'pointing at seated chest height advances pointing lesson')
const tip=openHand.hand.get('index-finger-tip')
openHand.hand.delete('index-finger-tip');tick(16)
assert(!v.thrust,'lost tip does not drive')
openHand.hand.set('index-finger-tip',tip);tick(16)
assert(v.thrust,'one missing sample retains dwell')
openHand.hand.delete('index-finger-phalanx-proximal')
openHand.hand.set('index-finger-phalanx-intermediate',joint(.035,-.57))
openHand.hand.get('index-finger-phalanx-intermediate').y=-.48
tick(16)
assert(v.thrust&&v.rayDirection.z<-.95,'middle joint substitutes for obscured knuckle')
for(const p of openHand.hand.values())p.y=-.72
tick(16)
assert(!v.thrust,'lowering hand cuts thrust immediately')
for(const p of openHand.hand.values())p.y=-.4
tip.z=-.49;hold(350)
assert(!v.thrust,'curled index does not engage')
practising=false
const leftInput=hand('left')
session.inputSources=[leftInput]
tick(16)
Object.assign(leftInput.hand.get('thumb-tip'),joint(-.04,-.39))
tick(16)
assert(v.pressed&&!v.thrust,'left pinch selects without flying')
tick(16)
assert(!v.pressed,'held pinch does not repeat')
await session.end()
// Whole hands with every joint, posed the way a wearer would hold them.
await start()
head=target=center
function wholeHand(side,curls,{at=[.18,-.34,-.34],palmUp=false,yaw=0,thumb=1}={}){
  const m=side==='right'?1:-1,joints=new Map(),turn=new T.Quaternion().setFromEuler(new T.Euler(0,yaw,palmUp?Math.PI:0,'YXZ'))
  const put=(name,x,y,z)=>joints.set(name,new T.Vector3(x,y,z).applyQuaternion(turn).add(new T.Vector3(at[0]*m,at[1],at[2])))
  put('wrist',0,0,0)
  // Palm down, fingers forward; the thumb is on the inner side.
  ;['index','middle','ring','pinky'].forEach((name,i)=>{
    const x=(i-1)*.021*m;let y=0,z=-.092,bend=0
    put(name+'-finger-phalanx-proximal',x,y,z)
    for(const [part,length] of [['phalanx-intermediate',.043],['phalanx-distal',.026],['tip',.021]]){
      bend+=curls[i]*(part==='tip'?.7:1.45)
      y-=Math.sin(bend)*length;z-=Math.cos(bend)*length
      put(name+'-finger-'+part,x,y,z)
    }
  })
  put('thumb-tip',-.045*m*thumb,-.02,-.075)
  return {handedness:side,hand:joints}
}
const pointHand=o=>wholeHand('right',[.04,1,1,1],o),fistHand=o=>wholeHand('right',[1,1,1,1],o)
const openUp=(side,o)=>wholeHand(side,[.12,.1,.12,.15],{palmUp:true,at:[.16,-.36,-.36],...o})
const free=()=>{session.inputSources=[];hold(400)}
session.inputSources=[pointHand()];hold(400)
assert(v.thrust===1&&v.rayDirection.z<-.95&&!v.menu,'pointing index flies')
session.inputSources=[pointHand({yaw:.6})];hold(400)
assert(v.rayDirection.x<-.4,'flight follows the finger')
free();const before=v.turn
session.inputSources=[fistHand()];hold(200)
assert(!v.thrust&&!v.pressed,'a fist neither flies nor selects')
for(let i=1;i<=12;i++){session.inputSources=[Object.assign(session.inputSources[0],fistHand({at:[.18-.01*i,-.34,-.34]}))];tick(16)}
assert(v.turn-before>.15&&!v.thrust,'dragging a fist left turns the view')
const heldTurn=v.turn
const lost=session.inputSources[0].hand;session.inputSources[0].hand=new Map();tick(16)
session.inputSources[0].hand=lost;tick(16)
assert(Math.abs(v.turn-heldTurn)<.06&&!v.thrust,'a dropped sample does not jerk the view')
free()
session.inputSources=[fistHand({thumb:.3})];hold(300)
assert(!v.thrust&&!v.pressed&&!v.menu,'thumb folded over a fist is not a pinch')
free()
session.inputSources=[wholeHand('right',[.12,.1,.12,.15])];hold(1500)
assert(!v.thrust&&!v.menu,'a flat hand facing down is idle')
for(const side of ['left','right']){
  free();session.inputSources=[openUp(side)];hold(800);assert(!v.menu&&!v.thrust,side+' palm waits for the full second')
  hold(400);assert(v.menu,side+' palm opens the menu')
  session.inputSources=[];head=away;hold(1300);head=center;hold(200);assert(!v.menu,side+' menu closes')
}
for(const [name,right] of [['relaxed',wholeHand('right',[.45,.5,.55,.6],{at:[.2,-.6,-.2],thumb:.5})],['pinched',Object.assign(wholeHand('right',[.5,.5,.5,.5],{at:[.2,-.6,-.2]}))]]){
  if(name==='pinched')right.hand.get('thumb-tip').copy(right.hand.get('index-finger-tip'))
  free();session.inputSources=[right,openUp('left')];hold(1250)
  assert(v.menu,'left palm opens the menu beside a '+name+' right hand')
  session.inputSources=[];head=away;hold(1300);head=center;hold(200)
}
free();const wavering=openUp('right'),joints=wavering.hand
session.inputSources=[wavering];hold(600);wavering.hand=new Map();tick(60);wavering.hand=joints;hold(480)
assert(v.menu,'a brief tracking gap does not restart the palm countdown')
session.inputSources=[];head=away;hold(1300);head=center;hold(200)
// Turning a pointing hand over into an open palm must stop flight and open the menu.
free();const turning=pointHand();session.inputSources=[turning];hold(400);assert(v.thrust,'flying before the palm turns')
turning.hand=openUp('right').hand;hold(300);assert(!v.thrust,'opening the hand stops flight')
hold(1300);assert(v.menu,'the same hand then opens the menu')
session.inputSources=[];head=away;hold(1300);head=center;hold(200)
guided=true;session.inputSources=[openUp('left')];hold(1200);assert(v.menu,'palm opens the menu during a guided tour')
guided=false;session.inputSources=[];head=away;hold(1300);head=center
await session.end()
await start()
const flat={x:0,y:0,z:0,w:1}
head={position:{x:.11,y:.2,z:-.05},orientation:flat}
session.inputSources=[pad]
const plane=new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial())
plane.position.set(.4,.3,-3)
plane.scale.set(.68,.14,1)
plane.lookAt(0,0,0)
for(const hand of [-1,1]){
  const offset=new T.Vector3(hand*.29,-.38,-.26)
  for(const [x,y,expected] of [[0,0,true],[.317,.056,true],[-.32,-.06,true],[0,-.089,false],[.372,0,false]]){
    const point=new T.Vector3(x,y,0).applyQuaternion(plane.quaternion).add(plane.position)
    const q=new T.Quaternion().setFromUnitVectors(front,point.clone().sub(offset).normalize())
    heldRay={position:offset.clone().add(head.position),orientation:{x:q.x,y:q.y,z:q.z,w:q.w}}
    pad.gamepad.buttons[1].touched=true;tick(16)
    const d=labelDistance(plane,v.rayOrigin,v.rayDirection)
    assert(Number.isFinite(d)===expected,'ray hits only within the rendered label')
    if(expected){
      v.placeCursor(d)
      assert(v.rayOrigin.clone().addScaledVector(v.rayDirection,d).distanceTo(point)<1e-6,'cursor matches offset controller ray')
    }
  }
}
assert(v.look.distanceTo(front)<1e-6,'DOMPoint orientation stays finite')
await session.end()
await start()
const stick={...pad,handedness:'right'}
session.inputSources=[stick]
stick.gamepad.axes=[0,0,.51,-.46]
tick(16);hold(300)
assert(v.turn<0&&v.turn>-.22&&v.pitch>0&&v.pitch<.2,'partial right stick smoothly rotates both axes')
assert(!v.thrust&&!v.steer,'right stick alone is not translation')
const angle=v.turn
hold(200)
assert(v.turn<angle,'holding stick keeps rotating')
stick.gamepad.axes=[0,0,0,0]
const released=[v.turn,v.pitch]
tick(12)
assert(v.turn===released[0]&&v.pitch===released[1],'stick release stops rotation immediately')
hold(900)
const pausedTurn=v.turn
hold(500)
assert(Math.abs(v.turn-pausedTurn)<.0001,'released stick settles')
const body=cabinSuit()
const poseSuit=()=>body.userData.pose(v.head,v.look,null,0,v.suitRotation)
poseSuit()
const suit=body.quaternion.clone(),reference=v.suitRotation.clone()
const foot=body.localToWorld(new T.Vector3(.216,-1.445,-.525))
head={...ray(.7,-.2),position:head.position};tick(20);poseSuit()
assert(body.quaternion.angleTo(suit)<1e-6&&v.look.angleTo(front.clone().applyQuaternion(reference))>.3,'head can look around independently')
stick.gamepad.axes=[0,0,.75,-.86];hold(600);poseSuit()
const correction=v.suitRotation.clone().multiply(reference.invert())
assert(body.quaternion.angleTo(suit.premultiply(correction))<1e-6,'suit shares yaw and pitch')
assert(body.localToWorld(new T.Vector3(.216,-1.445,-.525)).distanceTo(foot.applyQuaternion(correction))<1e-5,'boots pivot with rig')
assert(v.stickFlight&&front.clone().applyQuaternion(v.suitRotation).y>.1,'stick movement follows pitched rig')
await session.end()
// The simulated wrist is always the end of the sleeve, including near the visor.
const avatar=cabinSuit(),identity=new T.Quaternion(),down=new T.Vector3(0,-1,0)
const behind=new T.Vector3(.1,0,1).normalize()
const stepBody=(look,heading)=>avatar.userData.pose(origin,look,gloves.group,Number(!!heading),identity,1/90,heading)
const torsoLook=()=>front.clone().applyQuaternion(avatar.quaternion)
stepBody(behind)
assert(torsoLook().angleTo(front)<.2,'turning around does not snap the body')
for(let i=0;i<110;i++)stepBody(behind)
assert(torsoLook().angleTo(behind)<.02,'torso catches up when looking back')
for(let i=0;i<130;i++)stepBody(down)
assert(torsoLook().y<-.1&&torsoLook().y>-.2,'looking down bends the waist slightly')
for(let i=0;i<130;i++)stepBody(front,front)
assert(torsoLook().y<-.43&&torsoLook().z<-.8,'forward thrust leans the suit into flight')
for(let i=0;i<100;i++)stepBody(front,down)
assert(torsoLook().y<-.8,'downward thrust pitches the torso farther')
// Sweep a small cone around each pole. The finger wobbles in a circle,
// but there is no intentional change in the pilot's horizontal bearing.
for(const hz of [72,90])for(const sign of [-1,1]){
  const suit=cabinSuit(),input=pointFlight(T),source=hand('right')
  const base=source.hand.get('index-finger-phalanx-proximal')
  const tip=source.hand.get('index-finger-tip')
  if(sign>0)for(const p of source.hand.values()){p.y=.19;p.z+=.22}
  const rig=new T.Quaternion().setFromEuler(new T.Euler(.53,-.81,0,'YXZ'))
  const local=new T.Vector3(),previous=new T.Quaternion(),raw=new T.Vector3()
  let spin=0,drift=0,peak=0
  for(let i=0;i<3*hz;i++){
    const t=i/hz,a=2*Math.PI*t
    raw.set(.16*Math.sin(a),sign*Math.sqrt(1-.16**2),-.16*Math.cos(a))
    tip.x=base.x+raw.x*.08;tip.y=base.y+raw.y*.08;tip.z=base.z+raw.z*.08
    const sample=input.sample(t*1000,frame,ref,[source],origin)
    if(t<.18)continue
    if(!sample)throw Error('lost vertical thrust')
    const dir=sample.direction
    if(sign*dir.y<.999)throw Error("vertical thrust changed direction")
    drift=Math.max(drift,Math.hypot(dir.x,dir.z))
    const heading=dir.clone().applyQuaternion(rig)
    suit.userData.pose(origin,heading,null,1,rig,1/hz,heading)
    local.copy(front).applyQuaternion(suit.quaternion).applyQuaternion(rig.clone().invert())
    const yaw=Math.atan2(-local.x,-local.z)
    spin=Math.max(spin,Math.abs(yaw))
    if(t>.22)peak=Math.max(peak,previous.angleTo(suit.quaternion))
    previous.copy(suit.quaternion)
  }
  assert(spin<.001&&drift<.001&&peak<.085,'stable vertical thrust '+hz+' Hz sign '+sign)
}
// A controller can point almost vertically without any fingertip filter.
// Keep the established yaw, then resume turning when the user flies sideways.
for(const sign of [-1,1]){
  const sideways=new T.Vector3(1,0,0)
  for(let i=0;i<150;i++)stepBody(front,sideways)
  for(let i=0;i<180;i++){
    const jitter=new T.Vector3(.26*Math.sin(i*.04),sign,.26*Math.cos(i*.04)).normalize()
    stepBody(front,jitter)
  }
  assert(Math.abs(torsoLook().z)<.005&&torsoLook().x>.5,'vertical pitch preserves sideways bearing '+sign)
  stepBody(front,front)
  assert(Math.abs(torsoLook().z)<.035,'no snap when returning to level flight')
  for(let i=0;i<150;i++)stepBody(front,front)
  assert(torsoLook().z<-.86,'level steering recovers')
}
const pivots=avatar.children.find(o=>o.isInstancedMesh&&o.count===4)
const pivotAt=index=>{
  const matrix=new T.Matrix4()
  pivots.getMatrixAt(index,matrix)
  return new T.Vector3().setFromMatrixPosition(matrix)
}
rHand.visible=true
rHand.userData.toward.copy(front)
rHand.userData.wrist.set(.23,-.32,-.34)
for(let i=0;i<160;i++)stepBody(front)
const shoulder=new T.Vector3(.235,-.27,.048),elbow=pivotAt(2)
assert(Math.abs(elbow.distanceTo(shoulder)-.33)<.001&&Math.abs(elbow.distanceTo(pivotAt(3))-.30)<.001,'bent sleeves preserve both bone lengths')
assert(elbow.x>shoulder.x&&elbow.y<shoulder.y,'elbow clears the chest')
rHand.userData.toward.copy(down)
for(let i=0;i<30;i++)stepBody(front)
assert(pivotAt(2).distanceTo(elbow)>.02,'wrist direction guides the elbow')
for(const v of [[.23,-.12,.02],[.24,-.62,-.18],[.23,-.23,-.74]]){
  rHand.userData.wrist.set(...v)
  stepBody(front)
  assert(avatar.localToWorld(pivotAt(3)).distanceTo(rHand.userData.wrist)<1e-6,'sleeve stays attached to wrist '+v)
}
// Use the app's actual subtitle angle and full-size navigation panel.
const {subtitlePitch}=await import('../navigation.js')
v=installXR(T,r,scene,base,{...config,atlas:true,aimLimit:Math.abs(subtitlePitch),page:()=>({actions:config.actions,object:{name:'天宫',kind:'空间站',info:'天宫空间站'}})})
await start()
head=target=center
session.inputSources=[]
tick(16)
const pitchRay=a=>ray(0,Math.sin(a),-Math.cos(a))
const limit=Math.abs(subtitlePitch)
for(const mode of ['head','gaze']){
  session.inputSources=mode==='head'?[]:[gaze]
  let previous=-Math.PI
  for(let i=-90;i<=90;i++){
    const pitch=i*Math.PI/180
    head=mode==='head'?pitchRay(pitch):center
    target=pitchRay(pitch);tick(12)
    const angle=Math.atan2(v.rayDirection.y,-v.rayDirection.z)
    if(angle<previous||angle-previous>.036&&i>-90)throw Error(mode+' vertical discontinuity at '+i)
    previous=angle
    if(Math.abs(i)<=20&&Math.abs(angle-pitch*2)>1e-6)throw Error(mode+' proportional error at '+i)
    if(v.look.angleTo(front.clone().applyQuaternion(head.orientation))>1e-6)throw Error('camera pitch changed')
  }
  for(const a of [-limit,0,limit]){
    head=mode==='head'?pitchRay(a):center
    target=pitchRay(a);tick(12)
    assert(v.rayDirection.angleTo(front.clone().applyQuaternion(pitchRay(2*a).orientation))<1e-6,mode+' symmetric offset '+a)
  }
}
head=center
target=pitchRay(.1)
tick(12)
const highlighted=v.rayDirection.clone()
session.dispatchEvent(Object.assign(new Event('selectstart'),{
  inputSource:{targetRayMode:'transient-pointer'},frame:{getPose:()=>({transform:away})}
}))
tick(12)
assert(v.pressed&&v.rayDirection.angleTo(highlighted)<1e-6,'a transient pinch confirms the visible gaze target')
target=center;tick(12)
const horizontal=ray(.87,0,-1.26)
const sealAim={position:origin,orientation:horizontal.orientation.clone().multiply(pitchRay(-Math.atan2(.56,Math.hypot(.87,1.26))/2).orientation)}
target=horizontal;hold(1200)
assert(!v.menu,'a level glance to the right misses the lower emblem')
target=sealAim
hold(850)
session.dispatchEvent(Object.assign(new Event('selectstart'),{inputSource:{targetRayMode:'transient-pointer'},frame}))
tick(12)
assert(!v.menu,'a transient selection cannot bypass seal dwell')
target=center;tick(12)
const dive=hand('right')
for(const q of dive.hand.values()){q.y=-.71;q.z+=.11}
dive.hand.get('middle-finger-tip').z=-.17
const knuckle=dive.hand.get('index-finger-phalanx-proximal')
const jointAt=(y,z)=>({x:knuckle.x,y,z})
dive.hand.set('index-finger-phalanx-intermediate',jointAt(-.744,-.20))
dive.hand.set('index-finger-tip',jointAt(-.79,-.20))
session.inputSources=[dive,gaze];target=sealAim
hold(1200)
assert(v.thrust&&v.rayDirection.y<-.999&&!v.menu,'a low hand can start a vertical dive across the seal')
session.inputSources.push(left)
hold(1400)
assert(v.thrust&&v.grip&&!v.menu,'an upturned boost palm does not open navigation')
// Reverse the pointing direction with a raised hand and no middle joint.
const overheadHand=hand('right')
for(const p of overheadHand.hand.values()){p.y=.20;p.z+=.22}
const highTip=overheadHand.hand.get('index-finger-tip')
highTip.y=.28;highTip.z=-.09
overheadHand.hand.get('middle-finger-tip').z=-.06
session.inputSources=[overheadHand,left]
hold(400)
assert(v.thrust&&v.grip&&v.rayDirection.y>.999&&!v.menu,'overhead pointing with boost climbs vertically')
session.inputSources=[dive]
hold(300)
assert(v.thrust&&!v.grip&&v.rayDirection.y<-.999,'reversing straight down keeps steering stable')
const tipDown=dive.hand.get('index-finger-tip')
tipDown.y=-.744;tipDown.z=-.156
hold(300)
assert(!v.thrust,'curling the finger brakes a dive')
session.inputSources=[]
target=center
hold(400)
session.inputSources=[lifted,left]
hold(1150)
assert(v.thrust&&v.grip&&!v.menu,'starting both hands together boosts without opening the panel')
session.inputSources=[lifted]
hold(240)
assert(v.thrust,'normal flight starts')
lifted.hand.set('index-finger-tip',jointAt(-.36,-.31))
hold(320)
assert(v.thrust&&v.rayDirection.y<-.99,'bend the wrist downward without losing thrust')
session.inputSources=[]
hold(400)
session.inputSources=[left]
for(const q of left.hand.values())q.y=-.62
hold(1150)
assert(!v.menu,'a relaxed palm in the lap cannot open navigation')
session.inputSources=[]
head=sealAim
hold(980)
assert(!v.menu,'lower emblem requires the entire dwell')
tick(20)
assert(v.menu,'half the downward tilt hits the seal')
const initialHits=hits
hold(1400)
assert(v.menu&&hits===initialHits,'resting reticle does not act on a new panel')
head=ray(-1);hold(1000);assert(!v.menu,'looking away dismisses full panel')
head=sealAim;hold(1200)
assert(!v.menu,'the seal must be left before a second activation')
await session.end()
for(const useGaze of [true,false]){
  await start()
  head=target=center
  session.inputSources=useGaze?[gaze]:[]
  tick(16)
  if(useGaze)target=seal
  else head=seal
  hold(990)
  assert(!v.menu,'direct emblem gaze requires one second')
  tick(10)
  assert(v.menu,'direct emblem gaze opens menu with assisted pitch enabled')
  await session.end()
}
await start()
head=target=center;session.inputSources=[];tick(16)
const grabHand=hand('right')
const fistTo=(x,y,closed=true)=>{
  const w=grabHand.hand.get('wrist'),m=grabHand.hand.get('middle-finger-phalanx-proximal')
  w.x=x;w.y=y;w.z=-.38
  m.x=x;m.y=y;m.z=-.46
  const tipZ=closed?-.41:-.55
  for(const name of ['index-finger-tip','middle-finger-tip','ring-finger-tip','pinky-finger-tip']){
    const j=grabHand.hand.get(name)
    if(j){j.x=x;j.y=y;j.z=tipZ}
    else grabHand.hand.set(name,{x,y,z:tipZ})
  }
  tick(12)
}
session.inputSources=[grabHand,gaze]
fistTo(.1,-.2);fistTo(.105,-.205)
assert(!v.turn&&!v.pitch&&!v.thrust,'stationary fist ignores jitter')
session.dispatchEvent(Object.assign(new Event('selectstart'),{inputSource:{targetRayMode:'transient-pointer'},frame}))
fistTo(.13,-.17)
assert(v.turn<0&&v.pitch>0&&!v.pressed&&!v.thrust,'fist drag changes both axes without a system click')
hold(1200)
const grabYaw=v.turn,grabPitch=v.pitch
hold(300)
assert(Math.abs(v.turn-grabYaw)<1e-4&&Math.abs(v.pitch-grabPitch)<1e-4,'holding still produces no spin')
session.inputSources=[];tick(12)
session.inputSources=[grabHand];fistTo(.29,-.37)
assert(Math.abs(v.turn-grabYaw)<1e-4&&Math.abs(v.pitch-grabPitch)<1e-4,'reappearing hand starts with a fresh anchor')
fistTo(.26,-.4)
assert(v.turn>grabYaw&&v.pitch<grabPitch,'drag down and left')
fistTo(.26,-.4,false)
const releasedYaw=v.turn
fistTo(.38,-.4,false)
assert(v.turn===releasedYaw,'opening fist stops rotation')
// Regression: pointing with extended index while middle/ring/pinky are curled into the palm MUST fly, never rotate view.
const pointWithCurledOthers=hand('right')
pointWithCurledOthers.hand.get('pinky-finger-phalanx-proximal').x=.105
for(const name of ['middle-finger-tip','ring-finger-tip','pinky-finger-tip']){
  pointWithCurledOthers.hand.set(name,{x:0,y:-.28,z:-.27})
}
const preTurn=v.turn,prePitch=v.pitch
session.inputSources=[pointWithCurledOthers]
hold(220)
assert(v.thrust===1&&v.turn===preTurn&&v.pitch===prePitch,'pointing with other fingers curled flies instead of turning')
await session.end()
console.log(checks.length,'checks passed in',renders,'simulated frames')
