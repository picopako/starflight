import * as T from 'three'
import {V,LY,C,distance} from './universe.js'
import {canvasMap} from './models.js'

export const itinerary=[
  ['station','从天宫出舱，沿太阳翼寻找地球的蓝色边缘。'],
  ['moon','越过月海，看看远处的蓝色地球。'],
  ['sun','注意日面上的黑子，以及边缘升起的日珥。'],
  ['sun','向下看八大行星的轨道，地球外面的小圆环是月球的轨道。','system'],
  ['mars','赤道附近的深色裂谷横贯数千公里。'],
  ['belt','穿过火星和木星之间的岩石群。'],
  ['jupiter','云带之间的橙色漩涡就是大红斑。'],
  ['saturn','寻找土星环中的暗线，它叫卡西尼环缝。'],
  ['saturn','进入环面，近处的冰岩和远处的细粒以不同速度掠过。','rings'],
  ['voyager','追上旅行者 1 号，与它并肩飞行。'],
  ['voyager','靠近金唱片，看看人类为星际来客留下的说明。',true],
  ['tris','光网沿三体星的山脊延伸，轨道实验场就在极地上空。'],
  ['tri','观测者用光信号同步磁环，开始展开质子。'],
  ['milky','金色信标指向猎户臂上的太阳，银心就在前方。'],
  ['hole','背面的吸积盘被引力弯折，出现在黑洞上方。'],
  ['m31','离开银河系，穿过仙女座星系的蓝色星环。'],
  ['heic0506a','循着旋臂，找找涡状星系旁的小伴星系。'],
  ['heic0506a','进入旋臂，向身后看也能看到近处的星团。','arm'],
  ['opo0328a','从侧面看，草帽星系有一条狭长的尘埃带。'],
  ['station','穿过圆形舱门，看看天和核心舱的设备柜和工作台。','cabin'],
  ['station','回到天宫。现在可以自由飞行，重新拜访喜欢的地方。']
]
export function speedText(v){
  if(v>LY)return Number((v/LY).toPrecision(3))+' 光年/s'
  if(v>C)return Number((v/C).toPrecision(3)).toLocaleString('en-US')+' c'
  return v<1?(v*1000).toFixed(1)+' m/s':distance(v)+'/s'
}
const local=V(),inverse=new T.Quaternion()
export function bearing(vec,rot){
  local.copy(vec).normalize().applyQuaternion(inverse.copy(rot).invert())
  const angle=Math.atan2(local.x,local.y)
  return {angle,behind:local.z>0,aligned:local.z<-.988}
}
export function phase(flight){
  return flight.route?(flight.route.p<.5?'加速':'减速'):flight.speed?'推进':'悬停'
}

// Keep the direction cue within the central binocular field, even for a target behind the viewer.
export function visor(scene){
  const paint=canvasMap(1024,154,()=>{})
  paint.generateMipmaps=false
  paint.minFilter=T.LinearFilter
  const ctx=paint.image.getContext('2d')
  const group=new T.Group()
  scene.add(group)
  const material={transparent:true,depthTest:false,depthWrite:false}
  const strip=new T.Mesh(new T.PlaneGeometry(1.12,.168),new T.MeshBasicMaterial({...material,map:paint}))
  strip.position.set(0,.59,-1.62)
  strip.renderOrder=8090
  const arrow=new T.Mesh(new T.ConeGeometry(.023,.07,4),new T.MeshBasicMaterial({...material,color:0xffc26b}))
  arrow.renderOrder=8091
  group.add(strip,arrow)
  let last='',due=0
  return function update(time,xr,flight,target,tour,paused){
    group.visible=xr.active&&!xr.menu&&xr.source!=='controller'&&(tour>=0||!!flight.route)
    if(!group.visible)return
    group.position.copy(xr.head)
    group.quaternion.copy(xr.orientation)
    const {angle,behind,aligned}=bearing(target.delta,xr.orientation)
    arrow.visible=!aligned
    arrow.rotation.z=-angle
    arrow.position.set(.53*Math.sin(angle),.37*Math.cos(angle),-1.35)
    if(time<due)return
    due=time+.16
    const yaw=(Math.round(Math.atan2(xr.look.x,-xr.look.z)*180/Math.PI)+360)%360
    const line=(tour>=0?(tour+1)+' / '+itinerary.length+'   ':'')+target.name+(behind?' · 身后':'')+'    '+yaw+'°   '+(paused?'暂停':phase(flight))+'  '+speedText(paused?0:flight.speed)
    const hint=tour>=0&&!flight.route?itinerary[tour][1]:flight.route?'距目标 '+distance(target.d):
      xr.source==='controller'?'扳机前进  ·  B / Y 查看  ·  A / X 导航':'右捏飞行  ·  左捏选取  ·  翻掌导航'
    const key=line+hint
    if(key===last)return
    last=key
    ctx.clearRect(0,0,1024,154)
    ctx.fillStyle='#031423ce'
    ctx.beginPath();ctx.roundRect(0,0,1024,154,36);ctx.fill()
    ctx.textAlign='center';ctx.fillStyle='#9fffe7';ctx.font='600 43px system-ui'
    ctx.fillText(line,512,59,958)
    ctx.fillStyle='#e6f3ff';ctx.font='38px system-ui'
    ctx.fillText(hint,512,119,960)
    paint.needsUpdate=true
  }
}
