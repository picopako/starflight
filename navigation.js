import {language,t as translate,story} from './locales.js'
import {remarks,extraSeconds} from './journey.js'
import * as T from 'three'
import {V,LY,C,distance} from './universe.js'
import {canvasMap} from './models.js'

// Destination, chapter, approach narration, on-site narration, view, dwell time.
const route=[
 ['station','天宫出舱','欢迎登上星际航班。','从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。'],
 ['station','天和核心舱','穿过对接口，我们要进入航天员的家。','左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。','cabin',9],
 ['moon','月海与地球','跨过地月之间的黑暗，下一站是月球轨道。','深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。'],
 ['moon','静海 · 阿波罗 11 号','我们将降落在静海。1969 年，人类在这里第一次踏上月球。','沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。','a11',13],
 ['moon','雨海 · 玉兔号','飞越月海，前往嫦娥三号的着陆点。','沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。','ce3',13],
 ['moon','回望 · 月面地出','留在雨海，望向远处的山脊。','想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。','rise',11],
 ['sun','太阳活动区','朝太阳靠近。明亮的光球上，有些地方比周围暗。','黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。','activeSun',10],
 ['sun','俯瞰太阳系','我们正在离开黄道面，把太阳系收入眼底。','沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。','system'],
 ['mercury','水星','从最靠近太阳的行星开始。','陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。'],
 ['venus','金星','前方的金色世界有一层厚厚的云。','我们看到的是云顶。金星的自转方向与地球相反。'],
 ['earth','地球','离开金星，回到我们最熟悉的蓝色星球。','看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。'],
 ['mars','火星峡谷','下一站是火星。红色的尘埃下藏着一道巨大的伤痕。','赤道附近的水手峡谷横跨数千公里。'],
 ['belt','小行星带','穿过火星与木星之间的岩石群。','这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。'],
 ['jupiter','木星风暴','前方的气态巨行星能装下一千多个地球。','云带间的红色漩涡是一场持续了数百年的巨大风暴。'],
 ['saturn','土星环缝','远看像一整张唱片的土星环，其实有无数条细环。','注意环上那条深色弧线，它叫卡西尼环缝。'],
 ['saturn','穿越冰环','现在降低高度，看看光环由什么组成。','近处的冰岩和远处的细粒以不同速度掠过。','rings',10],
 ['uranus','天王星','接下来是一颗几乎躺着自转的冰巨星。','沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。'],
 ['neptune','海王星','现在抵达八大行星中最外侧的一颗。','蓝色云层之下是剧烈的大气运动，风速可超过音速。'],
 ['pluto','冥王星','越过海王星，进入柯伊伯带。','在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。'],
 ['voyager','旅行者 1 号','加速追赶一艘在 1977 年离开地球的飞船。','我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。'],
 ['voyager','金唱片','随船出发的还有地球上的声音、音乐和问候。','唱片封套上刻着播放说明。谁会是下一位听众？',true],
 ['voyager','回望 · 暗淡蓝点','让我们调出旅行者 1 号在 1990 年拍下的照片。','光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。','pale',13],
 ['tris','三颗太阳','进入虚构的三体世界。三颗恒星在引力中立体翻滚，牵引出难以预测的乱纪元。','三色阳光交替炙烤行星表面。试着追踪其中一颗，猜猜它下一次转向。','suns',16],
 ['tris','三体星','向下靠近三体星，三颗太阳正同时照亮这颗饱经炙烤与冰封的行星。','高纬极地透出冷冽的信息脉络，观测者正在实验场同步磁约束环。'],
 ['tri','智子实验场','前方是三体极地粒子加速器。镜面观测者正准备启动质子二维展开。','抬头看，银白镜面与蚀刻电路正覆盖整片苍穹，高维褶皱在天顶闪现。','lab',15],
 ['milky','寻找太阳','回望银河系。刚刚启程的地方，已经小到只剩一个光点。','金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。'],
 ['hole','银心黑洞','我们正驶向人马座 A*。留意星光如何绕过中央的阴影。','吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。',false,10],
 ['m31','仙女座星系','从仙女座出发的光，要走约两百五十万年才能到达地球。','穿过明亮的蓝色星环，我们已来到银河系之外。',false,10],
 ['heic0506a','涡状星系','下一站是一对相互牵引的星系。','循着旋臂，找找涡状星系旁的小伴星系。'],
 ['heic0506a','深入旋臂','现在穿进旋臂，蓝色区域聚集着年轻的恒星。','向身后看，星团已将我们包围。','arm',10],
 ['opo0328a','草帽星系','接下来，从侧面接近一个星系。','那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。'],
 ['horizon','宇宙的尽头','我们能看到的最远处，会是宇宙的边缘吗？','光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。',false,34]
]
export const itinerary=route.map(([id,,,hint,detail=false,seconds=7],i)=>[id,story(i,hint),detail,seconds+(remarks[i]?extraSeconds:0)])
export const guidebook=route.map(([,title,pre])=>[translate(title),language.startsWith('zh')?translate(pre):translate('下一站 · ')+translate(title)])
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
export const subtitlePitch=-Math.atan2(.62,1.62)
export function visor(scene){
  const paint=canvasMap(1024,232,()=>{})
  paint.generateMipmaps=false
  paint.minFilter=T.LinearFilter
  const ctx=paint.image.getContext('2d')
  const group=new T.Group()
  scene.add(group)
  const material={transparent:true,depthTest:false,depthWrite:false}
  const strip=new T.Mesh(new T.PlaneGeometry(1.12,.254),new T.MeshBasicMaterial({...material,map:paint}))
  strip.position.set(0,-.62,-1.62)
  strip.rotation.x=subtitlePitch
  strip.renderOrder=8090
  const arrow=new T.Mesh(new T.ConeGeometry(.023,.07,4),new T.MeshBasicMaterial({...material,color:0xffc26b}))
  arrow.renderOrder=8091
  group.add(strip,arrow)
  let last='',due=0
  return function update(time,xr,flight,target,tour,paused,caption,shortcut,lesson,dwellBar=null){
    group.visible=xr.active&&!xr.menu&&(!!lesson||tour>=0||!!shortcut||xr.source!=='controller'&&!!flight.route)
    if(!group.visible)return
    group.position.copy(xr.head)
    group.quaternion.copy(xr.orientation)
    const {angle,behind,aligned}=bearing(flight.route?.sight||target.delta,xr.orientation)
    // The record cover is 1.119 m forward of Voyager's centre. Move
    // the subtitle plane with it, preserving the same retinal size.
    const record=target.id==='voyager'&&tour>=0&&itinerary[tour][2]===true
    const depth=record?T.MathUtils.clamp(-target.delta.z*1000-1.119+xr.head.z,.48,1.62):1.62
    strip.position.set(0,-.62,-1.62).multiplyScalar(depth/1.62)
    strip.scale.setScalar((tour>=0?1.22:1)*depth/1.62)
    arrow.visible=!lesson&&!aligned&&tour<0&&!shortcut
    arrow.rotation.z=-angle
    arrow.position.set(.53*Math.sin(angle),.37*Math.cos(angle),-1.35)
    if(time<due)return
    due=time+(lesson?.progress!=null?.05:.16)
    const yaw=(Math.round(Math.atan2(xr.look.x,-xr.look.z)*180/Math.PI)+360)%360
    const line=lesson?lesson.title:shortcut?'星际漫游  ·  旅程已中断':tour>=0?'星际漫游   '+String(tour+1).padStart(2,'0')+' / '+itinerary.length+'     '+guidebook[tour][0]+'   ·   '+(paused?'已暂停':flight.route?'前往途中':'到站观景'):target.name+(behind?' · 身后':'')+'    '+yaw+'°   '+(paused?'暂停':phase(flight))+'  '+speedText(paused?0:flight.speed)
    const hint=lesson?.hint||shortcut||(tour>=0?(paused?(xr.source==='controller'?'在控制面选择继续或换站，推进即可自由飞行':'翻掌打开控制面，选择继续或自由飞行'):caption):flight.route?'距目标 '+distance(target.d):
      xr.source==='controller'?'扳机前进  ·  B / Y 查看  ·  A / X 导航':'抬右手指向飞行  ·  左捏选取  ·  翻掌导航')
    const title=translate(line),subtitle=caption===hint?hint:translate(hint)
    const bar=lesson?.progress??dwellBar
    const width=Math.round(448*(bar||0))
    const key=title+subtitle+(bar!=null?width:-1)
    if(key===last)return
    last=key
    ctx.clearRect(0,0,1024,232)
    ctx.font='500 46px system-ui'
    const wrap=ctx.measureText(subtitle).width>944
    const top=wrap?0:28
    ctx.fillStyle='#03142358'
    ctx.beginPath();ctx.roundRect(0,top,1024,232-2*top,32);ctx.fill()
    ctx.shadowBlur=6;ctx.shadowColor='#000';ctx.shadowOffsetY=2
    ctx.textAlign='center';ctx.fillStyle='#9fffe7';ctx.font='600 39px system-ui'
    ctx.fillText(title,512,top+56,954)
    ctx.fillStyle='#f5fbff';ctx.font='500 46px system-ui'
    if(wrap){
      let cut=Math.ceil(subtitle.length/2)
      if(subtitle.includes(' ')){
        let best=cut,gap=Infinity
        for(let i=1;i<subtitle.length-1;i++)if(subtitle[i]===' '&&Math.abs(i-cut)<gap){gap=Math.abs(i-cut);best=i+1}
        cut=best
      }else{
        for(let i=cut-3;i<=cut+3;i++)if('。！？，、 '.includes(subtitle[i])){cut=i+1;break}
        if('。！？，、'.includes(subtitle[cut]))cut++
      }
      ctx.fillText(subtitle.slice(0,cut).trimEnd(),512,127,952)
      ctx.fillText(subtitle.slice(cut).trimStart(),512,188,952)
    }else ctx.fillText(subtitle,512,155,952)
    ctx.shadowBlur=0;ctx.shadowOffsetY=0
    if(bar!=null){
      ctx.fillStyle='#ffffff38';ctx.fillRect(288,218-top,448,5)
      ctx.fillStyle='#9fffe7';ctx.fillRect(288,218-top,width,5)
    }
    paint.needsUpdate=true
  }
}
