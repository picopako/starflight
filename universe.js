import {Vector3} from 'three'
export const V=(...a)=>new Vector3(...a), AU=149597870.7, LY=9.46073e12, C=299792.458
// Distances for the tour, in km. Keep physical radii and the deep-space scale.
export const orbitScale=4.4e6
// Leave clearance for the enlarged lunar orbit and adjacent planet discs.
const innerRadii=new Map([[.387,.51],[.723,.75],[1.52,1.25]])
export const orbitRadius=au=>orbitScale*(innerRadii.get(au)??au**.43)
export const catalog=[], byId={}
export const categories=['近地轨道','太阳系','卫星与矮行星','星际航程','银河与河外']
let section=0
function add(id,name,kind,r,p,info,view=3.05) {
  const item={id,name,kind,r,p,info,section,view,delta:V()}
  catalog.push(item)
  byId[id]=item
  return p
}
add('station','天宫空间站','空间站',.022,V(),'天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。',2.55)
const earth=add('earth','地球','行星',6371,V(1740,-6420,-1320),'薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。')
add('moon','月球','卫星',1737,earth.clone().add(V(-.72,-.25,1).setLength(35500)),'月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。')
section++
const sun=add('sun','太阳','恒星',696340,earth.clone().add(V(-.48,0,-1).setLength(orbitScale)),'黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。',3.15)
function orbit(au,a,h=0) {return V(Math.cos(a),h,Math.sin(a)).setLength(orbitRadius(au)).add(sun)}
add('mercury','水星','行星',2440,orbit(.387,-.7,.04),'最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。')
add('venus','金星','行星',6052,orbit(.723,2.6),'浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。')
add('mars','火星','行星',3390,orbit(1.52,-.28),'氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。')
add('belt','小行星带','岩石群',.6,orbit(2.68,1.2),'火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。',4)
const j=add('jupiter','木星','行星',69911,orbit(5.2,-1.95),'浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。',2.78)
const s=add('saturn','土星','行星',58232,orbit(9.58,2.2,.06),'无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。',4.35)
add('uranus','天王星','行星',25362,orbit(19.2,-.96),'自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。')
add('neptune','海王星','行星',24622,orbit(30,1.45),'太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。')
section++
function sat(id,name,r,host,d,x,y,info){add(id,name,'卫星',r,V(x,y,1).setLength(d).add(host),info)}
sat('io','木卫一',1822,j,115000,-.69,.26,'木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。')
sat('europa','木卫二',1561,j,126000,.58,.24,'交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。')
sat('ganymede','木卫三',2634,j,140000,-.45,-.24,'太阳系最大的卫星，比水星还大，也拥有自己的磁场。')
sat('callisto','木卫四',2410,j,148000,.42,-.28,'古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。')
sat('titan','土卫六',2575,s,176000,.7,.24,'金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。')
add('ceres','谷神星','矮行星',470,orbit(2.77,.2),'小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。')
add('pluto','冥王星','矮行星',1188,orbit(39.5,-2.7,.2),'心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。')
add('haumea','妊神星','矮行星',800,orbit(43.2,.42,-.33),'高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。')
add('makemake','鸟神星','矮行星',715,orbit(45.7,1.9,.44),'位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。')
add('eris','阋神星','矮行星',1163,orbit(67.8,-1.5,-.6),'它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。')
section++
add('voyager','旅行者 1 号','探测器',.003,V(.31,.52,-1).setLength(C*86400).add(sun),'1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。',2.45)
const tri=add('tris','三体星','行星',8440,V(-.53,.13,-1).setLength(4.37*LY),'虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。')
add('tri','智子实验场','科幻场景',.012,tri.clone().add(V(0,8480,0)),'在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。',2.35)
for(const [id,name,r] of [['alpha','南门二 A',850000],['beta','南门二 B',600000],['proxima','比邻星',107000]]){
 add(id,name,'恒星',r,tri.clone(),'半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。')
}
add('sirius','天狼星','恒星',1190000,V(.82,.47,-1).setLength(8.6*LY),'大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。')
add('vega','织女星','恒星',1640000,V(-.19,.38,1).setLength(25*LY),'天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。')
section++
const center=V(-26000*LY,0,0)
add('milky','银河系','棒旋星系',50000*LY,center,'太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。',2.35)
add('hole','人马座 A*','超大质量黑洞',1.27e7,center,'银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。',9.1)
add('m31','仙女座星系','M31',105000*LY,V(.52,-.23,-1).setLength(2.5e6*LY),'与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。')
add('heic0506a','涡状星系','M51',38000*LY,V(-.34,.26,-1).setLength(23e6*LY),'蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。')
add('opo0328a','草帽星系','M104',25000*LY,V(.87,.12,.44).setLength(29e6*LY),'我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。')
add('heic0602a','风车星系','M101',85000*LY,V(-.67,-.32,.98).setLength(21e6*LY),'从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。')
add('horizon','宇宙的尽头','空间形态想象',1e6*LY,V(.05,.03,-1).setLength(46e9*LY),'可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。')
export function distance(km){
  for(const [n,u] of [[LY*1e6,'百万光年'],[LY,'光年'],[C*86400,'光日'],[AU,'AU'],[1e4,'万公里'],[1,'km'],[.001,'m']]){
    if(km>=n*.99999||n===.001)return (km/n).toLocaleString('en-US',{maximumFractionDigits:km/n<10?2:1})+' '+u
  }
}
