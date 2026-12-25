import {language,t as translate} from './locales.js'
import * as T from 'three'
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {V} from './universe.js'
import {canvasMap,parts} from './models.js'
import './shadows.js'
import {guanghanPalace,palaceSite,palaceBlock} from './guanghan.js'

// Signed, east-positive selenographic degrees. The local scene depicts the
// working mission, before crew ascent, rather than the remains as seen today.
export const sites=[
  ['a11','阿波罗 11 号','静海',1969,.67416,23.47314,1,'鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。'],
  ['ce3','玉兔号','雨海',2013,44.1214,-19.5116,1.4,'嫦娥三号释放了中国第一辆月球车。名称源自中国古代“嫦娥奔月、玉兔捣药”的传统神话；沿两排车辙即可找到停驻在雨海上的玉兔号。'],
  ['ce4','玉兔二号','冯·卡门撞击坑',2019,-45.4446,177.5991,3.3,'嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。'],
  ['a12','阿波罗 12 号','风暴洋',1969,-3.0128,-23.4219,.85,'无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。'],
  ['a14','阿波罗 14 号','弗拉·毛罗高地',1971,-3.64589,-17.47194,2,'安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。'],
  ['a15','阿波罗 15 号','哈德利月溪',1971,26.13239,3.6333,4.5,'猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。'],
  ['a16','阿波罗 16 号','笛卡尔高地',1972,-8.9734,15.5011,2.8,'猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。'],
  ['a17','阿波罗 17 号','陶拉斯－利特罗谷',1972,20.1911,30.7723,5.2,'挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。']
].map(([id,name,kind,year,lat,lon,relief,info],i)=>({
  id,name,kind,lat,lon,year,relief,info,seed:362+i*31,china:id.startsWith('ce'),rover:i>=5,
  coords:Math.abs(lat).toFixed(3)+'°'+(lat<0?'S':'N')+'  '+Math.abs(lon).toFixed(3)+'°'+(lon<0?'W':'E')
}))
const pi=Math.PI,clamp=T.MathUtils.clamp,smooth=T.MathUtils.smoothstep
export function lunarPoint(lat,lon){
  lat=clamp(lat,-90,90)
  lon=clamp(lon,-180,180)
  const seed=Math.imul(Math.round((lat+90)*10000),73856093)^Math.imul(Math.round((lon+180)*10000),19349663)
  return {id:'wild',custom:true,name:'自由着陆点',kind:'月面探测',lat,lon,seed,relief:1.4+((seed>>>0)%310)/100,
    coords:Math.abs(lat).toFixed(3)+'°'+(lat<0?'S':'N')+'  '+Math.abs(lon).toFixed(3)+'°'+(lon<0?'W':'E'),
    info:'点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。'}
}
// Great-circle distance and initial bearing on the Moon, measured from north.
export function signpost(from,to){
  const a=from.lat*pi/180,b=to.lat*pi/180,l=(to.lon-from.lon)*pi/180
  const y=Math.sin(l)*Math.cos(b),x=Math.cos(a)*Math.sin(b)-Math.sin(a)*Math.cos(b)*Math.cos(l)
  const km=1737*Math.atan2(Math.hypot(x,y),Math.sin(a)*Math.sin(b)+Math.cos(a)*Math.cos(b)*Math.cos(l))
  const deg=(360+Math.atan2(y,x)*180/pi)%360
  const compass=language.startsWith('zh')?['北','东北','东','东南','南','西南','西','西北']:['N','NE','E','SE','S','SW','W','NW']
  const dir=compass[Math.round(deg/45)%8]
  return {km,deg,text:km<.001?translate('当前地点'):dir+' '+Math.round(deg)%360+'° · '+(km<1?Math.round(km*1000)+' m':km.toFixed(1)+' km')}
}

const steel=0xb7b8b9,black=0x191c22,white=0xede9dc,grey=0x727983
function hardware(site,rand){
  const {box,rod,ball,cyl,put,end}=parts()
  const foil=canvasMap(256,256,c=>{
    c.fillStyle='#cd872a';c.fillRect(0,0,256,256)
    for(let i=0;i<3100;i++){
      const x=rand()*256,y=rand()*256,r=2+rand()*28
      c.fillStyle=rand()<.5?'#ffea8366':'#5e210756'
      c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*r,y+rand()*r);c.lineTo(x-r,y+3);c.fill()
    }
  })
  foil.wrapS=foil.wrapT=T.RepeatWrapping;foil.repeat.set(3,2)
  const gold=new T.MeshStandardMaterial({map:foil,bumpMap:foil,bumpScale:.068,metalness:.58,roughness:.34})
  const panel=new T.MeshStandardMaterial({map:canvasMap(512,256,c=>{
    c.fillStyle='#bac1cb';c.fillRect(0,0,512,256)
    for(let x=0;x<512;x+=32)for(let y=0;y<256;y+=32){
      c.fillStyle=rand()<.5?'#152855':'#243970';c.fillRect(x+1,y+1,31,31)
      c.fillStyle='#779ade';c.fillRect(x+16,y,1,32)
    }
  }),metalness:.35,roughness:.28,side:T.DoubleSide})
  const flagMap=canvasMap(384,240,c=>{
    c.fillStyle=site.china?'#d92222':'#a82432';c.fillRect(0,0,384,240)
    function star(x,y,r,angle=0){
      c.beginPath()
      for(let i=0;i<10;i++){
        const a=i*pi/5+angle,d=i%2?r*.39:r
        c.lineTo(x+Math.sin(a)*d,y-Math.cos(a)*d)
      }
      c.fill()
    }
    if(site.china){
      c.fillStyle='#f6de48';star(64,60,36)
      for(const [x,y] of [[128,24],[154,48],[154,84],[128,108]])star(x,y,12,Math.atan2(64-x,y-60))
    }else{
      c.fillStyle='#ebe8df'
      for(let i=1;i<13;i+=2)c.fillRect(0,240*i/13,384,240/13)
      c.fillStyle='#193566';c.fillRect(0,0,159,130)
      c.fillStyle='#ebe8df'
      for(let i=0;i<9;i++)for(let j=0;j<6-i%2;j++)star(13+26*j+13*(i%2),7+14.4*i,5.6)
    }
  })
  const flag=new T.MeshStandardMaterial({side:T.DoubleSide,map:flagMap,roughness:.84,metalness:.04})
  function dish(x,y,z,r){
    rod(steel,.022,[x,y-.77,z],[x,y,z])
    put(new T.SphereGeometry(r,24,8,0,2*pi,0,1.25).scale(1,.43,1),white,x,y,z,-2.36)
    ball(grey,r*.75,r*.08,r*.75,x,y+.09*r,z+.09*r,.79)
    for(let k=0;k<3;k++){
      const a=k*2*pi/3
      rod(black,.009,[x+r*.79*Math.cos(a),y+r*.6*Math.sin(a),z-r*.6*Math.sin(a)],[x,y+r*.64,z+r*.64])
    }
    ball(gold,.055,.05,.055,x,y+r*.64,z+r*.64)
  }
  const cn=site.china
  const R=cn?1.05:2.08,H=cn?1.32:2.35
  put(new T.CylinderGeometry(R,R,cn?1.04:1.72,8),gold,0,H,0,0,pi/8)
  for(const s of [-1,1])for(const t of [-1,1]){
    const x=s*R*1.5,z=t*R*1.5
    cyl(gold,cn?.24:.46,.1,x,.068,z)
    cyl(grey,cn?.13:.31,.07,x,.15,z)
    put(new T.CylinderGeometry(cn?.105:.18,cn?.24:.46,.09,22),gold,x,.124,z)
    for(const q of [.165,.29,.63,.72]){
      const axle=u=>[x*(1-.58*u),.18+u*(H+.10),z*(1-.58*u)]
      rod(q>.5?black:steel,cn?.089:.118,axle(q),axle(q+.039))
    }
    for(const j of [-1,1]){
      rod(steel,.025,[x,.16,z],[x*.48+j*.16,H*.71,z*.48-j*.16])
      rod(black,.019,[x*.75,.52*H,z*.75],[x*.39+j*.34,H*.86,z*.39-j*.34])
    }
    rod(steel,.068,[x,.18,z],[x*.42,H+.28,z*.42])
    rod(gold,.105,[x*.8,H*.32,z*.8],[x*.5,H,z*.5])
    for(const k of [0,1])rod(black,.045,[x,.19,z],[k?0:x*.55,H*.68,k?z*.55:0])
    box(black,.13,H*.67,.13,s*.65*R,H,t*.65*R)
  }
  put(new T.CylinderGeometry(.21*R,.43*R,H*.41,24),grey,0,H*.49,0)
  if(cn){
    box(steel,1.92,.12,1.92,0,1.89,0)
    for(const s of [-1,1]){
      box(black,1.56,.055,1.39,1.83*s,1.89,0,.25)
      box(panel,1.49,.059,1.34,1.83*s,1.9,0,.25)
      for(const z of [-.55,.55])rod(steel,.026,[.8*s,1.21,z],[2*s,1.83,z])
      rod(steel,.022,[.79*s,1.89,-.68],[.79*s,2.83,-.68])
      box(steel,.28,.075,3.82,.44*s,.73,2.64,.395)
      for(let i=0;i<21;i++)box(grey,.31,.05,.035,.44*s,1.48-i*.068,1.02+i*.164,.395)
    }
    for(const s of [-1,1]){
      for(let i=0;i<4;i++){
        box(steel,.052,.055,1.41,s*(1.059+i*.513),1.912,0,.25)
        box(black,.043,.09,.07,s*.44,1.43-i*.48,1.12+i*1.15,.395)
      }
      box(white,.39,.51,.14,s*.61,1.45,.818)
      for(let k=0;k<7;k++)box(grey,.304,.023,.057,s*.61,1.265+k*.057,.894)
      box(gold,.21,.146,.264,s*.81,2.01,.624)
      cyl(black,.058,.102,s*.81,2.01,.778,pi/2)
      for(const k of [0,1,2])rod(white,.011,[s*.79,2.74-k*.08,-.68],[s*(1.09-k*.06),2.74-k*.08,-.68])
    }
    for(let i=0;i<19;i++)box(steel,.029,.028,.25,-.86+i*.095,1.971,.816)
    box(white,.53,.48,.68,-.44,2.13,0);dish(.45,2.68,-.13,.44)
    box(flag,.53,.32,.01,0,1.64,.975)
  }else{
    put(new T.CylinderGeometry(1.85,2.17,.26,8),black,0,3.26,0,0,pi/8)
    box(grey,2.3,2.1,2.6,0,4.48,-.36)
    const skin=canvasMap(512,512,c=>{
      c.fillStyle='#b8b9b2';c.fillRect(0,0,512,512)
      for(let y=0;y<512;y+=128)for(let x=0;x<512;x+=86){
        c.fillStyle=rand()<.5?'#d5d5ca':'#b9bcb9'
        c.fillRect(x+1,y+1,84,126)
        c.strokeStyle='#676965';c.strokeRect(x+1,y+1,84,126)
        for(let j=0;j<8;j++){
          c.fillStyle='#565752'
          c.fillRect(x+4+j*11,y+4,2,2);c.fillRect(x+4+j*11,y+122,2,2)
        }
      }
    })
    const alloy=new T.MeshStandardMaterial({map:skin,bumpMap:skin,bumpScale:.014,metalness:.19,roughness:.51})
    put(new T.CylinderGeometry(1.43,1.43,1.75,8),alloy,0,4.64,.74,pi/2,0,pi/8)
    for(const s of [-1,1]){
      box(black,.99,1.53,1.75,1.37*s,4.46,-.69)
      ball(s<0?gold:steel,.53,.74,.69,1.54*s,4.8,.35)
      box(grey,.62,.9,.66,s*.93,5.48,-.48)
      for(const z of [-.95,.56])cyl(black,.11,.37,s*1.91,4.27,z)
      rod(steel,.021,[s*.72,5.43,0],[s*.72,6.98,0])
      rod(white,.025,[s*.52,6.83,0],[s*.92,6.83,0])
      rod(steel,.037,[s*.27,3.38,2.11],[s*.27,.28,3.58])
    }
    for(let i=0;i<6;i++){
      box(black,.033,1.57,.045,-1.36+i*.54,2.38,1.93)
      box(steel,.28,.114,.12,-.74+i*.296,5.56,1.42)
    }
    for(const side of [-1,1]){
      for(let i=0;i<4;i++)box(steel,.024,.91,.04,side*(1.2+i*.11),4.41,.96)
      rod(white,.024,[side*.54,3.51,2.39],[side*.54,4.06,2.39])
      rod(white,.024,[side*.54,4.06,2.39],[side*.54,4.28,1.61])
      rod(steel,.039,[side*.6,3.51,2.39],[side*.6,3.02,1.91])
    }
    box(black,1.01,1.14,.14,0,4.05,1.675)
    box(white,.93,1.06,.14,0,4.05,1.68)
    box(flag,.56,.32,.025,0,4.17,1.77)
    box(steel,1.34,.12,1.06,0,3.46,2.01)
    for(let i=0;i<10;i++)box(steel,.53,.044,.095,0,.43+i*.305,3.5-i*.145)
    dish(-.75,6.35,-.48,.57)
    // Sun shades and the offset communications antenna above the cabin.
    dish(-1.43,6.76,.41,.53)
    rod(steel,.033,[-1.43,6.76,.41],[-.74,5.78,.11])
    rod(black,.023,[-1.43,6.76,.41],[-1.5,4.9,.41])
    box(black,.71,.143,.17,.27,5.86,1.527)
    for(let i=0;i<6;i++)box(steel,.043,.14,.038,.012+.099*i,5.86,1.621)
    for(const s of [-1,1]){
      box(black,1.09,.072,.41,s*.7,5.412,1.778,0,0,-s*.149)
      box(steel,1.113,.026,.408,s*.7,5.461,1.775,0,0,-s*.149)
      box(black,.16,.78,.26,s*1.228,4.976,1.55,0,0,s*.21)
      box(gold,.225,.62,.25,s*1.183,4.12,1.41)
      for(let j=0;j<7;j++)box(j%2===0?grey:black,.031,.55,.33,s*(.46+.132*j),5.691,.787)
      rod(steel,.021,[s*.18,5.56,1.652],[s*.14,4.68,1.659])
      box(black,.36,.22,.1,s*.69,4.303,1.68)
      for(let j=0;j<4;j++)box(steel,.31,.017,.028,s*.69,4.227+j*.05,1.74)
    }
    // Faceted pressure cabin, recessed triangular panes and hatch hardware.
    const glass=new T.MeshStandardMaterial({color:0x0f2839,roughness:.16,metalness:.45,emissive:0x03101b})
    for(const s of [-1,1]){
      const pane=[[.22,5.34],[1.16,5.21],[.63,4.71],[.26,4.86]]
      const outline=pane.map(([x,y])=>new T.Vector2(s*x,y))
      put(new T.ShapeGeometry(new T.Shape(outline)),glass,0,0,1.686)
      for(let i=0;i<4;i++){
        const a=outline[i],b=outline[(i+1)%4]
        rod(black,.055,[a.x,a.y,1.68],[b.x,b.y,1.68])
        rod(grey,.016,[a.x,a.y,1.734],[b.x,b.y,1.734])
      }
      for(let i=0;i<4;i++)box(grey,.035,.31,.043,s*(.71+.095*i),4.24,1.646)
      rod(white,.024,[s*.46,4.59,1.78],[s*1.21,4.53,1.68])
      box(grey,.13,.44,.06,s*.49,4.04,1.764)
      for(const y of [3.69,4.39])box(steel,.21,.09,.065,s*.45,y,1.80)
      rod(black,.045,[s*.44,3.34,2.42],[s*.44,.32,3.76])
      for(const z of [-1.12,.86]){
        box(gold,.43,.4,.52,s*1.91,4.55,z)
        for(const j of [-1,1]){
          put(new T.CylinderGeometry(.079,.145,.24,12),grey,s*2.15,4.55+j*.11,z,0,0,s*pi/2)
          cyl(black,.14,.01,s*2.276,4.55+j*.11,z,0,0,pi/2)
          put(new T.CylinderGeometry(.065,.133,.24,12),black,s*1.89,4.55+.31*j,z,0,0,j>0?pi:0)
        }
      }
      for(let i=0;i<3;i++){
        box(i===1?black:gold,.49,.51,.19,s*1.26,1.77+i*.55,1.62)
        box(grey,.54,.03,.22,s*1.26,1.54+i*.55,1.62)
      }
    }
    for(let k=0;k<11;k++)box(grey,.7,.021,.018,0,3.535,1.65+.084*k)
    box(black,.34,.107,.049,0,3.782,1.77)
    rod(steel,.02,[-.126,3.786,1.808],[.126,3.786,1.808])
    put(new T.CylinderGeometry(.55,.71,.31,24),black,0,6.01,.74)
    cyl(steel,.56,.065,0,6.195,.74)
    cyl(black,.41,.067,0,6.206,.74)
    for(let i=0;i<24;i++){
      const a=i*pi/12
      cyl(white,.021,.048,.497*Math.cos(a),6.24,.74+.497*Math.sin(a))
    }
    // Foil-wrapped seismic package, splayed feet and a cable on the regolith.
    const lead=[]
    for(let i=0;i<30;i++)lead.push(V(-3.76-.097*i,.016,5+.36*Math.sin(i*.41)))
    put(new T.TubeGeometry(new T.CatmullRomCurve3(lead),54,.014,5),black,0,0,0)
    put(new T.CylinderGeometry(.28,.56,.17,12),white,-6.64,.11,4.78)
    cyl(gold,.24,.34,-6.64,.36,4.78)
    cyl(steel,.26,.057,-6.64,.55,4.78)
    for(let i=0;i<3;i++){
      const a=i*pi*2/3
      rod(black,.018,[-6.64,.31,4.78],[-6.64+.63*Math.sin(a),.015,4.78+.63*Math.cos(a)])
    }
    const fabric=new T.PlaneGeometry(1.52,.94,32,6),p=fabric.attributes.position
    for(let i=0;i<p.count;i++)p.setZ(i,.067*Math.sin(14*p.getX(i)+p.getY(i)*3)+.04*Math.cos(p.getX(i)*8))
    put(fabric,flag,5.49,1.91,3)
    cyl(steel,.022,2.48,4.72,1.24,3)
    box(steel,1.57,.025,.025,5.49,2.39,3)
    // Laser reflector / field instrumentation.
    box(white,.85,.08,.63,-3.8,.41,5,.7)
    for(let i=0;i<10;i++)for(let j=0;j<6;j++)box(0xb2d6eb,.06,.04,.062,-4.16+.08*i,.61-.062*j,4.85+.074*j,.7)
    for(const s of [-1,1])rod(steel,.026,[-3.8+s*.34,0,5.29],[-3.8+s*.34,.46,4.93])
    // Apollo TV camera on tripod, S-band umbrella high-gain antenna, Solar Wind Collector & sample box.
    const camX=-5.2,camZ=7.8
    for(let i=0;i<3;i++){
      const a=i*pi*2/3+.3
      rod(steel,.014,[camX+.42*Math.cos(a),0,camZ+.42*Math.sin(a)],[camX,1.18,camZ])
    }
    box(white,.28,.22,.44,camX,1.3,camZ,0,.45)
    cyl(black,.065,.14,camX+.11,1.3,camZ-.21,pi/2,0,-.45)
    // Solar Wind Composition (SWC) foil collector
    const swcX=3.3,swcZ=6.4
    cyl(steel,.014,1.65,swcX,.82,swcZ)
    box(steel,.36,.016,.016,swcX,1.62,swcZ,0,.35)
    const swcFoil=new T.MeshStandardMaterial({color:0xedf2f7,metalness:.38,roughness:.28,side:T.DoubleSide})
    put(new T.PlaneGeometry(.32,1.22),swcFoil,swcX,.98,swcZ,0,.35)
    // S-band deployable umbrella antenna
    const antX=-6.8,antZ=-1.8
    for(let i=0;i<3;i++){
      const a=i*pi*2/3
      rod(steel,.018,[antX+.62*Math.cos(a),0,antZ+.62*Math.sin(a)],[antX,1.42,antZ])
    }
    put(new T.SphereGeometry(.86,20,8,0,2*pi,0,1.08).scale(1,.36,1),new T.MeshStandardMaterial({color:0xc9c2b2,metalness:.55,roughness:.42,wireframe:true}),antX,1.92,antZ,-2.25)
    rod(gold,.026,[antX,1.42,antZ],[antX,2.24,antZ+.34])
    // Sample return container near the ladder
    box(steel,.48,.22,.32,1.65,.11,4.85,0,-.22)
    box(black,.46,.04,.3,1.65,.23,4.85,0,-.22)
  }
  if(site.id==='a12'){
    // Surveyor 3, with its three landing legs and elevated solar array.
    const x=8,z=-7
    for(let i=0;i<3;i++){
      const a=i*pi*2/3,dx=Math.cos(a),dz=Math.sin(a)
      cyl(white,.28,.09,x+dx*1.9,.05,z+dz*1.9)
      rod(white,.05,[x+1.9*dx,.1,z+1.9*dz],[x,1.48,z])
      rod(white,.038,[x+1.9*dx,.1,z+1.9*dz],[x,.71,z])
    }
    box(white,1.05,.58,.92,x,1.04,z)
    cyl(white,.052,2.07,x,2.02,z)
    dish(x+.41,1.93,z,.47)
    box(panel,1.97,.08,1.06,x,3.04,z,.75)
  }
  if(site.id==='a14'){
    for(const s of [-1,1]){
      cyl(black,.26,.134,6.4+.48*s,.263,5,0,0,pi/2)
      cyl(steel,.17,.14,6.4+.48*s,.263,5,0,0,pi/2)
      rod(steel,.022,[6.4+.41*s,.34,5],[6.4+.28*s,.89,6.28])
    }
    box(steel,.58,.04,.04,6.4,.89,6.28)
    box(white,.94,.26,1.16,6.4,.52,5)
    for(let i=0;i<4;i++)cyl(grey,.07,.72,6.08+i*.17,.91,4.57)
    box(gold,.61,.34,.51,6.48,.79,5.11)
  }
  if(cn||site.rover){
    const x=cn?4:6.7,z=cn?5.4:6.5,w=cn?.58:.92
    const n=cn?3:2
    for(const s of [-1,1])for(let k=0;k<n;k++){
      const dz=(k/(n-1)-.5)*(cn?1.03:2.26),r=cn?.165:.39
      cyl(black,r,.19,x+w*s,r,z+dz,0,0,pi/2)
      cyl(cn?gold:grey,r*.65,.2,x+w*s,r,z+dz,0,0,pi/2)
      for(let j=0;j<18;j++){
        const a=j*pi/9
        box(steel,.205,.02,.024,x+w*s,r+r*Math.cos(a),z+dz+r*Math.sin(a),a)
      }
      rod(steel,.032,[x+w*s,r,z+dz],[x,.48,z+dz*.61])
    }
    box(gold,w*1.58,.36,cn?1.38:2.65,x,.5,z)
    if(cn){
      for(const s of [-1,1]){
        box(panel,.71,.038,1.28,x+.86*s,.72,z,.0,0,.12*s)
        box(black,.71,.025,1.29,x+.86*s,.687,z,0,0,.12*s)
      }
      box(white,.85,.055,1.29,x,.71,z)
      box(flag,.39,.23,.01,x,.5,z+.695)
      cyl(steel,.038,.72,x,1.03,z+.38)
      box(white,.4,.16,.18,x,1.41,z+.38)
      // Stereo cameras, insulated mast, instrument tray and optical heads.
      box(black,.47,.18,.123,x,1.416,z+.45)
      for(const s of [-1,1]){
        const lens=x+.134*s
        for(const [r,d,c] of [[.087,.53,steel],[.073,.55,black],[.047,.564,0x29516c],[.029,.57,black]])
          cyl(c,r,.02,lens,1.414,z+d,pi/2)
        box(grey,.045,.39,1.42,x+.454*s,.51,z)
        box(white,.146,.104,.092,x+.332*s,.606,z+.713)
        cyl(black,.035,.056,x+.332*s,.606,z+.78,pi/2)
        for(const d of [-.64,0,.64])box(steel,.697,.046,.019,x+.86*s,.723,z+d,0,0,.12*s)
        for(const u of [.51,1.21])box(steel,.017,.052,1.303,x+u*s,.718+(u-.86)*.12,z)
        for(let k=0;k<3;k++){
          const axle=x+w*s,offset=(k-1)*.515
          rod(white,.036,[axle,.17,z+offset],[x+.51*s,.42,z+offset*.54])
          rod(grey,.022,[axle,.184,z+offset],[x+.51*s,.39,z+offset*.54-.18])
          cyl(steel,.062,.253,axle,.165,z+offset,0,0,pi/2)
          for(let j=0;j<8;j++){
            const a=j*pi/4
            rod(grey,.009,[axle+s*.106,.165,z+offset],[axle+s*.106,.165+.136*Math.sin(a),z+offset+.136*Math.cos(a)])
          }
        }
      }
      for(let k=0;k<9;k++)cyl(k%3?steel:black,.048,.027,x,.784+k*.063,z+.38)
      const cable=[V(x-.13,.75,z+.25),V(x-.059,.86,z+.42),V(x-.071,1.2,z+.42),V(x,1.376,z+.39)]
      put(new T.TubeGeometry(new T.CatmullRomCurve3(cable),14,.013,6),black,0,0,0)
      cyl(white,.155,.079,x,.77,z+.38)
      box(grey,.42,.095,.31,x+.18,.781,z-.27)
      for(let k=0;k<8;k++)box(black,.022,.021,.265,x+.028+k*.044,.836,z-.27)
      cyl(steel,.011,.643,x+.326,1.053,z-.49)
      ball(white,.03,.03,.03,x+.326,1.37,z-.49)
      dish(x-.2,1.12,z-.37,.24)
      // Yutu robotic sampling arm & APXS spectrometer head at the front
      rod(steel,.024,[x-.22,.46,z+.68],[x-.34,.52,z+1.04])
      rod(gold,.019,[x-.34,.52,z+1.04],[x-.26,.34,z+1.28])
      cyl(black,.052,.09,x-.26,.28,z+1.31,.4)
      // Terrain camera turret on Chang'e lander top deck
      cyl(steel,.04,.44,-.32,2.52,.36)
      box(white,.24,.16,.2,-.32,2.78,.36)
      cyl(black,.048,.06,-.32,2.78,.48,pi/2)
    }else{
      for(const s of [-1,1])box(white,.55,.64,.1,x+s*.39,1,z-.34,-.21)
      dish(x+.58,1.71,z+.9,.42)
      cyl(grey,.023,2,x-.62,1.37,z+.94)
    }
  }
  const group=end()
  for(const obj of group.children)obj.castShadow=obj.receiveShadow=true
  return group
}

function tracks(site){
  const p=parts()
  if(!site.china){
    for(let i=0;i<39;i++){
      const t=i/38
      const x=t<.47?t*10:4.7+(t-.47)*5
      const z=3.84+Math.sin(t*pi)*1.65+(i%2?.11:-.11)+Math.max(t-.48,0)*11
      const a=t<.47?-.33:-1.12
      for(let k=0;k<9;k++)p.box(0x494744,.023,.006,.119,x+(k-4)*.032*Math.cos(a),.006,z-(k-4)*.032*Math.sin(a),0,a)
    }
  }
  if(site.rover||site.china){
    // Sample a turn with zero lateral velocity where it meets the rover.
    const x=site.china?4:6.7,z=site.china?5.4:6.5
    if(site.china)for(let i=0;i<12;i++)for(const s of [-1,1]){
      p.box(0x686362,.17,.004,.026,(.46+i*.01)*s,.0045,4.4+i*.05)
    }
    for(let i=0;i<104;i++){
      const t=i/104,a=t*pi,r=x*.5
      for(const s of [-1,1]){
        const d=r+s*(site.china?.58:.92)
        p.box(i%3?0x64625f:0x54504e,.169,.004,.023,r-d*Math.cos(a),.0045,z-.4+d*Math.sin(a),0,a)
      }
    }
  }
  return p.end()
}
function landscape(group,site,rand){
  const craters=Array.from({length:37},()=>{
    const a=rand()*pi*2,r=2+rand()**2*28,d=22+r+rand()*114
    return [d*Math.sin(a),d*Math.cos(a),r]
  })
  if(site.custom){
    craters.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9])
    for(let i=0;i<22;i++){
      const a=rand()*2*pi,r=1.9+5*rand(),d=13+r+rand()*47
      craters.push([Math.sin(a)*d,Math.cos(a)*d,r])
    }
  }
  function height(x,z){
    const d=Math.hypot(x,z)
    if(!site.custom&&d<14)return 0
    let h=.28*Math.sin(x*.43+z*.16)*Math.sin(z*.25)+.082*Math.sin(x*1.18-z*1.31)
    h+=site.relief*.47*Math.sin(x*.082)*Math.cos(z*.046)
    for(const [cx,cz,r] of craters){
      const q=((x-cx)**2+(z-cz)**2)/(r*r)
      if(q<2.25)h+=r*(.075*Math.exp(-12*(q-1)**2)-.24*(1-smooth(q,0,1)))
    }
    const a=Math.atan2(x,z),o=site.seed
    const peaks=1.7+.58*Math.sin(7*a+o)+.32*Math.cos(a*21)+.13*Math.cos(a*49+o)+.06*Math.cos(133*a)
    const court=site.id==='ce3'?smooth(Math.hypot(x-palaceSite.x,z-palaceSite.z),palaceSite.clear,palaceSite.clear+8):1
    return court*h*(site.custom?smooth(d,2,6):smooth(d,14,32))+site.relief*peaks*3.7*smooth(d,75+17*Math.sin(8*a),212+16*Math.sin(19*a))
  }
  const g=new T.PlaneGeometry(520,520,244,244).rotateX(-pi/2)
  const pos=g.attributes.position,colors=[]
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i),h=height(x,z)
    pos.setY(i,h)
    g.attributes.uv.setXY(i,x/8,z/8)
    const plume=site.custom?0:Math.exp(-.087*(x*x+z*z))
    const v=(site.id==='a16'?1:.82)*(.9-.37*plume+.17*rand()+.13*Math.sin(.43*x)*Math.cos(.25*z))
    colors.push(v,v*.968,v*.95)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  const soil=canvasMap(1024,1024,(c,w,h)=>{
    const im=c.createImageData(w,h)
    for(let i=0;i<im.data.length;i+=4){
      const k=124+74*rand()+34*rand()
      im.data.set([k,k*.985,k*.97,255],i)
    }
    c.putImageData(im,0,0)
    // Soft patches of compacted lunar mare dust & bright highland ejecta streaks.
    for(let j=0;j<620;j++){
      const x=rand()*w,y=rand()*h,r=rand()*84+8
      const gradient=c.createRadialGradient(x,y,0,x,y,r)
      gradient.addColorStop(0,rand()<.52?'#2c2a2e28':'#ebe5db24')
      gradient.addColorStop(1,'#88888800')
      c.fillStyle=gradient;c.fillRect(x-r,y-r,2*r,2*r)
    }
    // Crisp micro-impact craters with dark shadowed bowls and sunlit raised rims.
    for(let j=0;j<190;j++){
      const x=rand()*w,y=rand()*h,r=3+rand()**2.4*22
      const rim=c.createRadialGradient(x-r*.22,y-r*.22,r*.35,x,y,r*1.25)
      rim.addColorStop(0,'rgba(28,28,34,0.34)')
      rim.addColorStop(.68,'rgba(110,108,105,0.06)')
      rim.addColorStop(.86,'rgba(242,238,230,0.28)')
      rim.addColorStop(1,'rgba(140,140,140,0)')
      c.fillStyle=rim;c.beginPath();c.arc(x,y,r*1.25,0,2*pi);c.fill()
    }
    // Sharp sunlit regolith grit & tiny pebble shadows.
    for(let i=0;i<18000;i++){
      const x=rand()*w,y=rand()*h,r=.45+rand()**7.5*5.2
      c.fillStyle='#20212662';c.beginPath();c.ellipse(x+r*.62,y,r*1.28,r*.66,-.3,0,2*pi);c.fill()
      c.fillStyle='#ece8e178';c.beginPath();c.arc(x,y,r*.72,0,2*pi);c.fill()
    }
  })
  soil.wrapT=soil.wrapS=T.RepeatWrapping;soil.anisotropy=8
  const soilMat=new T.MeshStandardMaterial({vertexColors:true,map:soil,bumpMap:soil,bumpScale:.052,roughness:.96})
  if(site.id==='a17'){
    const patch=new T.Mesh(new T.CircleGeometry(1.2,29),new T.MeshStandardMaterial({map:soil,color:0xb16841}))
    patch.rotation.x=-pi/2;patch.position.set(-5.6,.003,2.7);patch.scale.y=.57
    patch.receiveShadow=true;group.add(patch)
  }
  const ground=new T.Mesh(g,soilMat)
  ground.receiveShadow=true;group.add(ground)
  // Most stones cover a few pixels. Give each only the facets its size can show.
  const stone=detail=>{
    let pebble=new T.IcosahedronGeometry(1,detail)
    // Shared corners shade the simpler stones smoothly and are cheaper to draw.
    if(detail<2){pebble.deleteAttribute('normal');pebble=mergeVertices(pebble)}
    const v=pebble.attributes.position
    for(let i=0;i<v.count;i++){
      const x=v.getX(i),y=v.getY(i),z=v.getZ(i)
      const k=.86+.15*Math.sin(5*x+3*z)*Math.cos(7*y)+.084*Math.cos(11*z-3*y)
      v.setXYZ(i,x*k+.21*y,Math.min(.61,y*k),z*k)
    }
    pebble.computeVertexNormals()
    return pebble
  }
  const piles=[[],[],[]]
  const pose=new T.Object3D()
  for(let i=0;i<2700;i++){
    const a=rand()*pi*2,d=1+rand()**2*103
    let x=Math.cos(a)*d,z=Math.sin(a)*d
    const s=.018+rand()**7*(d<11?.14:d<21?.42:1.56)
    // The palace court is swept clear of all but pebbles.
    const swept=site.id==='ce3'&&Math.hypot(x-palaceSite.x,z-palaceSite.z)<palaceSite.clear?Math.min(1,.05/s):1
    pose.position.set(x,height(x,z)-s*.18,z)
    pose.scale.set(s*(1+rand()*.88),s*.77,s).multiplyScalar(swept)
    pose.rotation.set(rand(),rand()*6,rand()*.7)
    pose.updateMatrix()
    piles[s*swept>.16?2:s*swept>.035?1:0].push([pose.matrix.clone(),.22+rand()*.48])
  }
  const color=new T.Color(),granite=new T.MeshStandardMaterial({map:soil,bumpMap:soil,bumpScale:.085,roughness:.94})
  piles.forEach((pile,detail)=>{
    if(!pile.length)return
    const rock=new T.InstancedMesh(stone(detail),granite,pile.length)
    pile.forEach(([matrix,tone],i)=>{rock.setMatrixAt(i,matrix);rock.setColorAt(i,color.setScalar(tone))})
    // Gravel this fine throws no shadow the map could resolve.
    rock.castShadow=detail>0;rock.receiveShadow=true;group.add(rock)
  })
  return height
}
export function lunarSurface(scene,renderer,site,quality){
  let seed=site.seed
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const group=new T.Group()
  scene.add(group)
  const height=landscape(group,site,rand)
  if(!site.custom)group.add(hardware(site,rand),tracks(site))
  const palace=site.id==='ce3'?guanghanPalace(height(palaceSite.x,palaceSite.z),model=>{
    // Build shaders and upload the atlas during the approach, not on touchdown.
    renderer.compileAsync?.(model,new T.PerspectiveCamera(),group).catch(()=>{})
  }):null
  if(palace)group.add(palace.group)
  const sun=new T.DirectionalLight(0xfff6ea,3.62)
  sun.position.set(-33,17,13)
  sun.castShadow=true
  const shadow=sun.shadow
  shadow.mapSize.setScalar(quality.shadow)
  Object.assign(shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89})
  // Reach far enough to seat the palace on the regolith behind the lander.
  if(palace)Object.assign(shadow.camera,{right:32,top:29,far:98})
  shadow.camera.updateProjectionMatrix()
  shadow.bias=-.00015;shadow.normalBias=.023
  shadow.autoUpdate=false;shadow.needsUpdate=true
  renderer.shadowMap.enabled=true
  // Subtle cool blue Earthshine fill light opposite the Sun for cinematic lunar shadow depth
  const earthshine=new T.DirectionalLight(0x78b2ff,.44)
  earthshine.position.set(22,28,-24)
  group.add(sun,sun.target,earthshine,new T.HemisphereLight(0x9fb4de,0xbeb7ac,.36))
  const sky=new T.Group()
  scene.add(sky)
  const stars=[]
  for(let i=0;i<3000;i++)stars.push(...V().setFromSphericalCoords(2700,Math.acos(rand()),rand()*pi*2))
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(stars,3))
  sky.add(new T.Points(g,new T.PointsMaterial({color:0x8188a1,size:1.1,sizeAttenuation:false})))
  const elevation=Math.asin(Math.cos(site.lat*pi/180)*Math.cos(site.lon*pi/180))
  let earth
  if(elevation>0){
    const map=new T.TextureLoader().load('./maps/2k_earth_daymap.jpg')
    map.colorSpace=T.SRGBColorSpace
    earth=new T.Group()
    const globe=new T.Mesh(new T.SphereGeometry(28,48,32),new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x7c97c8,roughness:.72}))
    const halo=new T.Mesh(new T.SphereGeometry(29.8,36,24),new T.MeshBasicMaterial({color:0x4da8ff,transparent:true,opacity:.26,side:T.BackSide,blending:T.AdditiveBlending,depthWrite:false}))
    earth.add(globe,halo)
    earth.position.set(.35*Math.cos(elevation),Math.sin(elevation),-.94*Math.cos(elevation)).setLength(1580)
    globe.rotation.set(.46,-.74,-.3)
    sky.add(earth)
  }
  // Regolith dust particle system for landing engine plume & astronaut lunar-hop footprints
  const dustCount=180
  const dustPos=new Float32Array(dustCount*3),dustVel=new Float32Array(dustCount*3),dustLife=new Float32Array(dustCount)
  const dustGeo=new T.BufferGeometry()
  dustGeo.setAttribute('position',new T.BufferAttribute(dustPos,3).setUsage(T.DynamicDrawUsage))
  const dustDot=canvasMap(64,64,c=>{
    const g=c.createRadialGradient(32,32,0,32,32,32)
    g.addColorStop(0,'rgba(225,220,210,0.65)');g.addColorStop(.5,'rgba(175,170,162,0.22)');g.addColorStop(1,'rgba(140,136,130,0)')
    c.fillStyle=g;c.fillRect(0,0,64,64)
  })
  const dustMat=new T.PointsMaterial({map:dustDot,size:.42,transparent:true,opacity:.55,depthWrite:false,color:0xdad4c8})
  const dustMesh=new T.Points(dustGeo,dustMat)
  dustMesh.frustumCulled=false
  group.add(dustMesh)
  let dustCursor=0
  function emitDust(ox,oy,oz,n,spread,upSpeed){
    for(let k=0;k<n;k++){
      const i=(dustCursor++)%dustCount,j=i*3
      const a=rand()*pi*2,r=.15+rand()*spread
      dustPos[j]=ox+Math.cos(a)*r;dustPos[j+1]=oy+.05;dustPos[j+2]=oz+Math.sin(a)*r
      const out=.6+rand()*1.8
      dustVel[j]=Math.cos(a)*out*spread;dustVel[j+1]=upSpeed*(.45+rand()*.75);dustVel[j+2]=Math.sin(a)*out*spread
      dustLife[i]=.65+rand()*.55
    }
  }
  function stepDust(dt){
    let active=false
    for(let i=0;i<dustCount;i++){
      const j=i*3
      if(dustLife[i]>0){
        active=true
        dustLife[i]=Math.max(0,dustLife[i]-dt)
        dustPos[j]+=dustVel[j]*dt
        dustPos[j+1]+=dustVel[j+1]*dt
        dustPos[j+2]+=dustVel[j+2]*dt
        dustVel[j+1]-=1.62*dt // Real lunar 1/6G gravity on kicked regolith
        const floor=height(dustPos[j],dustPos[j+2])+.02
        if(dustPos[j+1]<floor){dustPos[j+1]=floor;dustLife[i]=0}
      }else{
        dustPos[j+1]=-999
      }
    }
    dustMesh.visible=active
    if(active)dustGeo.attributes.position.needsUpdate=true
  }
  const eye=V(),previous=V(),start=site.custom?0:site.china?10.9:site.rover?17:14
  const state={site,group,sky,palace,location:site,altitude:0,speed:0,descent:0,stepped:false,eye,reset,update,dispose}
  // Lunar 1/6G astronaut hop ("bunny hop") state
  let hopH=0,hopV=0,landDip=0,stepPhase=0,wasAirborne=false,flew=false
  // A deliberately time-compressed, imaginary earthrise above the rover.
  state.earthrise=t=>{
    if(!earth)return
    const a=-.04+.32*smooth(t,0,9)
    earth.position.set(-.24,Math.sin(a),-Math.cos(a)).setLength(1580)
    earth.scale.setScalar(1.52)
  }
  function reset(){
    if(earth){earth.scale.setScalar(1);earth.position.set(.35*Math.cos(elevation),Math.sin(elevation),-.94*Math.cos(elevation)).setLength(1580)}
    state.rise=null;state.descent=4;state.stepped=false
    hopH=hopV=landDip=stepPhase=0;wasAirborne=flew=false
    dustLife.fill(0)
    eye.set(site.custom?0:site.china?1.8:site.rover?2.93:1.74,8,start+14)
    update(0,V(),1)
  }
  function update(dt,motion,rate,xrComfort=false){
    previous.copy(eye)
    state.stepped=false
    if(motion.lengthSq())state.descent=0
    if(state.descent){
      const prevD=state.descent
      state.descent=Math.max(0,state.descent-dt)
      const t=smooth(state.descent,0,4)
      eye.z=start+14*t;eye.y=1.64+(site.custom?22:6.36)*t
      // Engine retro-plume kicks up a radial sheet of lunar dust as we approach touchdown
      if(dt>0&&state.descent>0&&state.descent<2.6&&!site.custom){
        emitDust(0,height(0,0),0,Math.ceil(3+4*(1-state.descent/2.6)),2.4,.55)
      }
      if(prevD>0&&state.descent===0)emitDust(eye.x,height(eye.x,eye.z),eye.z,18,1.5,.7)
    }else{
      if(state.guided&&motion.lengthSq()===0){
        const k=smooth(state.guided,4,10)
        eye.z=start-(site.china?2.25:5.7)*k
        eye.x=site.china?1.8+1.06*k:1.74-1.96*k
        // Gentle slow-motion 1/6G lunar hop arc during guided tour (attenuated in XR for comfort)
        const walking=state.guided>4&&state.guided<10
        hopH=walking?Math.pow(Math.abs(Math.sin((state.guided-4)*1.55)),.75)*(xrComfort?.16:.36):T.MathUtils.damp(hopH,0,7,dt)
      }else{
        const mag=motion.length()
        const moveScale=dt*clamp(rate*1.9,.06,18)/Math.max(1,mag)
        const horiz=Math.hypot(motion.x,motion.z)
        const baseFloor=height(eye.x,eye.z)+1.64
        const jetpack=motion.y>.22||(eye.y-hopH-landDip)>baseFloor+.95
        if(jetpack){
          // Free jetpack flight above the lunar surface (E / pointing up)
          hopH=T.MathUtils.damp(hopH,0,10,dt);hopV=0;landDip=T.MathUtils.damp(landDip,0,10,dt);wasAirborne=false;flew=true
          eye.addScaledVector(motion,moveScale)
        }else{
          if(flew){
            // Releasing the jetpack near the ground falls gently instead of snapping down.
            flew=false;wasAirborne=true;hopV=0
            hopH=Math.max(0,eye.y-baseFloor-landDip)
          }
          // Authentic 1/6G Lunar Hop gait (g = 1.62 m/s²): slow-motion floaty arc & gentle descent.
          // In XR, keep vertical arc comfortable (~0.42 m) and disable lateral sway.
          eye.x+=motion.x*moveScale
          eye.z+=motion.z*moveScale
          if(motion.y<-.22)eye.y+=motion.y*moveScale
          if(horiz>.04&&dt>0){
            stepPhase+=dt*1.9
            if(hopH<=.001&&hopV<=0){
              hopV=xrComfort?clamp(1.16+Math.log1p(rate)*.12,1.12,1.36):clamp(1.56+Math.log1p(rate)*.20,1.50,1.98)
              wasAirborne=true
            }
          }
          if(hopH>0||hopV>0){
            hopV-=1.62*dt
            hopH+=hopV*dt
            if(hopH<=0){
              hopH=0;hopV=0
              if(wasAirborne){
                wasAirborne=false
                landDip=xrComfort?-.03:-.09
                state.stepped=true
                emitDust(eye.x,height(eye.x,eye.z),eye.z,12,.52,.55)
              }
            }
          }
          landDip=T.MathUtils.damp(landDip,0,8,dt)
          const groundY=height(eye.x,eye.z)+1.64
          eye.y=groundY+hopH+landDip
        }
      }
      const dist=Math.hypot(eye.x,eye.z)
      if(dist>108){eye.x*=108/dist;eye.z*=108/dist}
      const hull=site.china?1.46:2.41
      if(!site.custom&&eye.y<(site.china?3.2:6.6)&&Math.hypot(eye.x,eye.z)<hull){
        const a=Math.atan2(eye.z,eye.x)
        eye.x=Math.cos(a)*hull;eye.z=Math.sin(a)*hull
      }
      if(palace?.shown&&motion.lengthSq())palaceBlock(eye,height(eye.x,eye.z))
      eye.y=clamp(eye.y,height(eye.x,eye.z)+1.52,52)
    }
    if(dt>0)stepDust(dt)
    // The descent passes close by, so the palace waits for touchdown.
    if(palace?.update(state.descent?0:dt))shadow.needsUpdate=true
    // Local -Z is selenographic north and +X is east.
    const lat=site.lat*pi/180,arc=Math.hypot(eye.x,eye.z-start)/1737000
    const heading=Math.atan2(eye.x,start-eye.z)
    const phi=Math.asin(clamp(Math.sin(lat)*Math.cos(arc)+Math.cos(lat)*Math.sin(arc)*Math.cos(heading),-1,1))
    const lon=site.lon+Math.atan2(Math.sin(heading)*Math.sin(arc)*Math.cos(lat),Math.cos(arc)-Math.sin(lat)*Math.sin(phi))*180/pi
    state.location={lat:phi*180/pi,lon:(lon+540)%360-180}
    state.altitude=Math.max(1.64,eye.y-height(eye.x,eye.z))
    state.speed=dt?previous.distanceTo(eye)/dt/1000:0
    // Subtle lateral stride sway during lunar hop (disabled in XR for vestibular comfort)
    const sway=!xrComfort&&hopH>0?Math.sin(stepPhase)*.045*Math.min(1,hopH*4):0
    group.position.set(-(eye.x+sway),-eye.y,-eye.z)
    group.updateMatrixWorld()
    shadow.updateMatrices(sun)
  }
  function dispose(){
    palace?.dispose()
    const materials=new Set()
    for(const root of [group,sky]){
      root.removeFromParent()
      root.traverse(o=>{o.geometry?.dispose();if(o.material)materials.add(o.material)})
    }
    for(const m of materials){m.map?.dispose();m.dispose()}
    shadow.dispose()
    renderer.shadowMap.enabled=false
  }
  reset()
  return state
}
