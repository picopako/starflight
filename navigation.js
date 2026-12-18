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
  ['hole','吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。'],
  ['m31','离开银河系，穿过仙女座星系的蓝色星环。'],
  ['heic0506a','循着旋臂，找找涡状星系旁的小伴星系。'],
  ['heic0506a','进入旋臂，向身后看也能看到近处的星团。','arm'],
  ['opo0328a','从侧面看，草帽星系有一条狭长的尘埃带。'],
  ['station','左边是植物培养架，右侧是管线接头。穿过舱门可到生活区。','cabin'],
  ['station','回到天宫。现在可以自由飞行，重新拜访喜欢的地方。']
]
// Approach narration and on-site observation cues are separate, so the
// traveller can read the destination before its details become visible.
export const guidebook=[
  ['天宫出舱','欢迎登上星际航班。我们从离地几百公里的天宫出发。'],
  ['月海与地球','第一段航程跨过地月之间的黑暗。月海是凝固的熔岩平原。'],
  ['太阳活动区','接下来靠近太阳。暗色的黑子周围，磁场正在积蓄能量。'],
  ['俯瞰太阳系','我们正离开黄道面，把整个太阳系收入眼底。'],
  ['火星峡谷','下一站是火星。红色的尘埃下藏着一条巨大的伤痕。'],
  ['小行星带','前方是太阳系早期遗留下来的岩石。留意从两侧掠过的碎块。'],
  ['木星风暴','接下来会看到一场持续了数百年的风暴。'],
  ['土星环缝','远看像一整张唱片的土星环，由无数条细环组成。'],
  ['穿越冰环','现在降低高度，看看组成光环的冰粒和岩块。'],
  ['追上旅行者','我们正追赶一艘在 1977 年离开地球的飞船。'],
  ['金唱片','随船出发的还有地球上的声音、音乐与问候。'],
  ['三体星','航线进入虚构世界。三颗太阳在这里轮流照亮天空。'],
  ['智子实验场','请留意中央的发光球。它即将展开，覆盖整片天空。'],
  ['寻找太阳','回望银河系。刚刚启程的地方，已经小到只剩一个光点。'],
  ['银心黑洞','我们正驶向人马座 A*。留意星光如何绕过中央的阴影。'],
  ['仙女座星系','从仙女座出发的光，要走约两百五十万年才能到达地球。'],
  ['涡状星系','下一站是一对相互牵引的星系。看一看它们相接的地方。'],
  ['深入旋臂','现在穿进旋臂，明亮的蓝色区域聚集着年轻的恒星。'],
  ['草帽星系','沿着近乎侧面的方向接近星系，尘埃带会遮住部分星光。'],
  ['天和核心舱','返航时我们会进入天宫，看看航天员日常生活的地方。'],
  ['返回天宫','旅程即将结束。你可以随时从行程目录重访任何一站。']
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
  const paint=canvasMap(1024,232,()=>{})
  paint.generateMipmaps=false
  paint.minFilter=T.LinearFilter
  const ctx=paint.image.getContext('2d')
  const group=new T.Group()
  scene.add(group)
  const material={transparent:true,depthTest:false,depthWrite:false}
  const strip=new T.Mesh(new T.PlaneGeometry(1.12,.254),new T.MeshBasicMaterial({...material,map:paint}))
  strip.position.set(0,-.355,-1.62)
  strip.renderOrder=8090
  const arrow=new T.Mesh(new T.ConeGeometry(.023,.07,4),new T.MeshBasicMaterial({...material,color:0xffc26b}))
  arrow.renderOrder=8091
  group.add(strip,arrow)
  let last='',due=0
  return function update(time,xr,flight,target,tour,paused){
    group.visible=xr.active&&!xr.menu&&(tour>=0||xr.source!=='controller'&&!!flight.route)
    if(!group.visible)return
    group.position.copy(xr.head)
    group.quaternion.copy(xr.orientation)
    const {angle,behind,aligned}=bearing(target.delta,xr.orientation)
    strip.scale.setScalar(tour>=0?1.22:1)
    arrow.visible=!aligned&&tour<0
    arrow.rotation.z=-angle
    arrow.position.set(.53*Math.sin(angle),.37*Math.cos(angle),-1.35)
    if(time<due)return
    due=time+.16
    const yaw=(Math.round(Math.atan2(xr.look.x,-xr.look.z)*180/Math.PI)+360)%360
    const line=tour>=0?'星际漫游   '+String(tour+1).padStart(2,'0')+' / '+itinerary.length+'     '+guidebook[tour][0]+'   ·   '+(paused?'已暂停':flight.route?'前往途中':'到站观景'):target.name+(behind?' · 身后':'')+'    '+yaw+'°   '+(paused?'暂停':phase(flight))+'  '+speedText(paused?0:flight.speed)
    const hint=tour>=0?(paused?'在控制面选择继续或换站，推进即可自由飞行':flight.route?guidebook[tour][1]:itinerary[tour][1]):flight.route?'距目标 '+distance(target.d):
      xr.source==='controller'?'扳机前进  ·  B / Y 查看  ·  A / X 导航':'右捏飞行  ·  左捏选取  ·  翻掌导航'
    const key=line+hint
    if(key===last)return
    last=key
    ctx.clearRect(0,0,1024,232)
    ctx.font='500 46px system-ui'
    const wrap=ctx.measureText(hint).width>944
    const top=wrap?0:28
    ctx.fillStyle='#031423e3'
    ctx.beginPath();ctx.roundRect(0,top,1024,232-2*top,32);ctx.fill()
    ctx.textAlign='center';ctx.fillStyle='#9fffe7';ctx.font='600 39px system-ui'
    ctx.fillText(line,512,top+56,954)
    ctx.fillStyle='#f5fbff';ctx.font='500 46px system-ui'
    if(wrap){
      let cut=Math.ceil(hint.length/2)
      for(let i=cut-3;i<=cut+3;i++)if('。！？，、'.includes(hint[i])){cut=i+1;break}
      if('。！？，、'.includes(hint[cut]))cut++
      ctx.fillText(hint.slice(0,cut),512,127,952)
      ctx.fillText(hint.slice(cut),512,188,952)
    }else ctx.fillText(hint,512,155,952)
    paint.needsUpdate=true
  }
}
