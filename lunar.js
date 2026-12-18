import {language,t as translate} from './locales.js'
import * as T from 'three'
import {V} from './universe.js'
import {canvasMap,parts} from './models.js'

// Signed, east-positive selenographic degrees. The local scene depicts the
// working mission, before crew ascent, rather than the remains as seen today.
export const sites=[
  ['a11','阿波罗 11 号','静海',1969,.67416,23.47314,1,'鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。'],
  ['ce3','玉兔号','雨海',2013,44.1214,-19.5116,1.4,'嫦娥三号释放了中国第一辆月球车。沿着两排车辙回望，可以看到着陆器和放车坡道。'],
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
  const gold=new T.MeshStandardMaterial({map:foil,bumpMap:foil,bumpScale:.055,metalness:.24,roughness:.49})
  const panel=new T.MeshStandardMaterial({map:canvasMap(512,256,c=>{
    c.fillStyle='#bac1cb';c.fillRect(0,0,512,256)
    for(let x=0;x<512;x+=32)for(let y=0;y<256;y+=32){
      c.fillStyle=rand()<.5?'#152855':'#243970';c.fillRect(x+1,y+1,31,31)
      c.fillStyle='#779ade';c.fillRect(x+16,y,1,32)
    }
  }),roughness:.38,side:T.DoubleSide})
  const flag=new T.MeshBasicMaterial({side:T.DoubleSide,map:canvasMap(384,240,c=>{
    c.fillStyle=site.china?'#eb2020':'#b42131';c.fillRect(0,0,384,240)
    function star(x,y,r,angle=0){
      c.beginPath()
      for(let i=0;i<10;i++){
        const a=i*pi/5+angle,d=i%2?r*.39:r
        c.lineTo(x+Math.sin(a)*d,y-Math.cos(a)*d)
      }
      c.fill()
    }
    if(site.china){
      c.fillStyle='#ffe950';star(64,60,36)
      for(const [x,y] of [[128,24],[154,48],[154,84],[128,108]])star(x,y,12,Math.atan2(64-x,y-60))
    }else{
      c.fillStyle='white'
      for(let i=1;i<13;i+=2)c.fillRect(0,240*i/13,384,240/13)
      c.fillStyle='#18386c';c.fillRect(0,0,159,130)
      c.fillStyle='white'
      for(let i=0;i<9;i++)for(let j=0;j<6-i%2;j++)star(13+26*j+13*(i%2),7+14.4*i,5.6)
    }
  })})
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
    box(white,.53,.48,.68,-.44,2.13,0);dish(.45,2.68,-.13,.44)
    box(flag,.53,.32,.01,0,1.64,.975)
  }else{
    put(new T.CylinderGeometry(1.85,2.17,.26,8),black,0,3.26,0,0,pi/8)
    box(grey,2.3,2.1,2.6,0,4.48,-.36)
    put(new T.CylinderGeometry(1.43,1.43,1.75,8),steel,0,4.64,.74,pi/2,0,pi/8)
    for(const s of [-1,1]){
      box(black,.99,1.53,1.75,1.37*s,4.46,-.69)
      ball(s<0?gold:steel,.53,.74,.69,1.54*s,4.8,.35)
      box(black,.8,.61,.14,s*.72,5.01,1.64,0,0,-s*.34)
      box(0x1f384b,.61,.43,.15,s*.72,5.01,1.655,0,0,-s*.34)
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
    const fabric=new T.PlaneGeometry(1.52,.94,32,6),p=fabric.attributes.position
    for(let i=0;i<p.count;i++)p.setZ(i,.067*Math.sin(14*p.getX(i)+p.getY(i)*3)+.04*Math.cos(p.getX(i)*8))
    put(fabric,flag,5.49,1.91,3)
    cyl(steel,.022,2.48,4.72,1.24,3)
    box(steel,1.57,.025,.025,5.49,2.39,3)
    // Laser reflector / field instrumentation.
    box(white,.85,.08,.63,-3.8,.41,5,.7)
    for(let i=0;i<10;i++)for(let j=0;j<6;j++)box(0xb2d6eb,.06,.04,.062,-4.16+.08*i,.61-.062*j,4.85+.074*j,.7)
    for(const s of [-1,1])rod(steel,.026,[-3.8+s*.34,0,5.29],[-3.8+s*.34,.46,4.93])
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
      for(const s of [-1,1])cyl(black,.064,.11,x+s*.116,1.41,z+.51,pi/2)
      dish(x-.2,1.12,z-.37,.24)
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
    for(let i=0;i<104;i++){
      const t=i/104,a=t*pi,r=x*.5
      for(const s of [-1,1]){
        const d=r+s*(site.china?.58:.92)
        p.box(0x535252,.185,.007,.038,r-d*Math.cos(a),.008,z-1+d*Math.sin(a),0,a)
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
    return h*(site.custom?smooth(d,2,6):smooth(d,14,32))+site.relief*peaks*3.7*smooth(d,75+17*Math.sin(8*a),212+16*Math.sin(19*a))
  }
  const g=new T.PlaneGeometry(520,520,244,244).rotateX(-pi/2)
  const pos=g.attributes.position,colors=[]
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i),h=height(x,z)
    pos.setY(i,h)
    g.attributes.uv.setXY(i,x/8,z/8)
    const v=(site.id==='a16'?1:.82)*(.89+.14*rand()+.08*Math.sin(.43*x)*Math.cos(.25*z))
    colors.push(v,v*.968,v*.95)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  const soil=canvasMap(768,768,(c,w,h)=>{
    const im=c.createImageData(w,h)
    for(let i=0;i<im.data.length;i+=4){
      const k=132+68*rand()+31*rand()
      im.data.set([k,k,k,255],i)
    }
    c.putImageData(im,0,0)
    for(let i=0;i<14000;i++){
      const x=rand()*w,y=rand()*h,r=.4+rand()**8*5
      c.fillStyle='#25252859';c.beginPath();c.ellipse(x+r*.61,y,r*1.24,r*.68,-.3,0,2*pi);c.fill()
      c.fillStyle='#e3dfda6b';c.beginPath();c.arc(x,y,r*.71,0,2*pi);c.fill()
    }
  })
  soil.wrapT=soil.wrapS=T.RepeatWrapping
  const soilMat=new T.MeshStandardMaterial({vertexColors:true,map:soil,bumpMap:soil,bumpScale:.026,roughness:1})
  if(site.id==='a17'){
    const patch=new T.Mesh(new T.CircleGeometry(1.2,29),new T.MeshStandardMaterial({map:soil,color:0xb16841}))
    patch.rotation.x=-pi/2;patch.position.set(-5.6,.003,2.7);patch.scale.y=.57
    patch.receiveShadow=true;group.add(patch)
  }
  const ground=new T.Mesh(g,soilMat)
  ground.receiveShadow=true;group.add(ground)
  const pebble=new T.DodecahedronGeometry(1,1)
  const rock=new T.InstancedMesh(pebble,new T.MeshStandardMaterial({roughness:1,flatShading:true}),3400)
  const pose=new T.Object3D(),color=new T.Color()
  for(let i=0;i<rock.count;i++){
    const a=rand()*pi*2,d=1+rand()**2*103
    const x=Math.cos(a)*d,z=Math.sin(a)*d
    const s=.018+rand()**7*(d<11?.14:d<21?.42:1.56)
    pose.position.set(x,height(x,z)-s*.18,z)
    pose.scale.set(s*(1+rand()*.88),s*.77,s)
    pose.rotation.set(rand(),rand()*6,rand()*.7)
    pose.updateMatrix()
    rock.setMatrixAt(i,pose.matrix)
    rock.setColorAt(i,color.setScalar(.082+rand()*.27))
  }
  rock.castShadow=rock.receiveShadow=true;group.add(rock)
  return height
}
export function lunarSurface(scene,renderer,site,mobile){
  let seed=site.seed
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const group=new T.Group()
  scene.add(group)
  const height=landscape(group,site,rand)
  if(!site.custom)group.add(hardware(site,rand),tracks(site))
  const sun=new T.DirectionalLight(0xfff5e7,3.48)
  sun.position.set(-33,17,13)
  sun.castShadow=true
  const shadow=sun.shadow
  shadow.mapSize.setScalar(mobile?1024:2048)
  Object.assign(shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89})
  shadow.camera.updateProjectionMatrix()
  shadow.bias=-.00015;shadow.normalBias=.023
  shadow.autoUpdate=false;shadow.needsUpdate=true
  renderer.shadowMap.enabled=true
  group.add(sun,sun.target,new T.HemisphereLight(0xa5b2d6,0xc4bdb2,.39))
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
    earth=new T.Mesh(new T.SphereGeometry(28,48,32),new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x748ebe}))
    earth.position.set(.35*Math.cos(elevation),Math.sin(elevation),-.94*Math.cos(elevation)).setLength(1580)
    earth.rotation.set(.46,-.74,-.3)
    sky.add(earth)
  }
  const eye=V(),previous=V(),start=site.custom?0:site.china?10.9:site.rover?17:14
  const state={site,location:site,altitude:0,speed:0,descent:0,eye,reset,update,dispose}
  // A deliberately time-compressed, imaginary earthrise above the rover.
  state.earthrise=t=>{
    if(!earth)return
    const a=-.04+.32*smooth(t,0,9)
    earth.position.set(-.24,Math.sin(a),-Math.cos(a)).setLength(1580)
    earth.scale.setScalar(1.52)
  }
  function reset(){
    if(earth){earth.scale.setScalar(1);earth.position.set(.35*Math.cos(elevation),Math.sin(elevation),-.94*Math.cos(elevation)).setLength(1580)}
    state.descent=4
    eye.set(site.custom?0:site.china?1.8:site.rover?2.93:1.74,8,start+14)
    update(0,V(),1)
  }
  function update(dt,motion,rate){
    previous.copy(eye)
    if(motion.lengthSq())state.descent=0
    if(state.descent){
      state.descent=Math.max(0,state.descent-dt)
      const t=smooth(state.descent,0,4)
      eye.z=start+14*t;eye.y=1.64+(site.custom?22:6.36)*t
    }else{
      if(state.guided&&motion.lengthSq()===0){
        const k=smooth(state.guided,4,10)
        eye.z=start-(site.china?2.25:5.7)*k
        eye.x=site.china?1.8+1.06*k:1.74-1.96*k
      }
      eye.addScaledVector(motion,dt*clamp(rate*1.9,.06,18)/Math.max(1,motion.length()))
      const dist=Math.hypot(eye.x,eye.z)
      if(dist>108){eye.x*=108/dist;eye.z*=108/dist}
      const hull=site.china?1.46:2.41
      if(!site.custom&&eye.y<(site.china?3.2:6.6)&&Math.hypot(eye.x,eye.z)<hull){
        const a=Math.atan2(eye.z,eye.x)
        eye.x=Math.cos(a)*hull;eye.z=Math.sin(a)*hull
      }
      eye.y=clamp(eye.y,height(eye.x,eye.z)+1.64,52)
    }
    // Local -Z is selenographic north and +X is east.
    const lat=site.lat*pi/180,arc=Math.hypot(eye.x,eye.z-start)/1737000
    const heading=Math.atan2(eye.x,start-eye.z)
    const phi=Math.asin(clamp(Math.sin(lat)*Math.cos(arc)+Math.cos(lat)*Math.sin(arc)*Math.cos(heading),-1,1))
    const lon=site.lon+Math.atan2(Math.sin(heading)*Math.sin(arc)*Math.cos(lat),Math.cos(arc)-Math.sin(lat)*Math.sin(phi))*180/pi
    state.location={lat:phi*180/pi,lon:(lon+540)%360-180}
    state.altitude=eye.y-height(eye.x,eye.z)
    state.speed=dt?previous.distanceTo(eye)/dt/1000:0
    group.position.copy(eye).negate()
    group.updateMatrixWorld()
    shadow.updateMatrices(sun)
  }
  function dispose(){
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
