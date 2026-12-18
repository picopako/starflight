import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {V} from './universe.js'

const white=0xe4e6e8, silver=0x919eae, dark=0x172232, gold=0xc89045, red=0xdd3024
export function canvasMap(w,h,paint){
  const el=document.createElement('canvas')
  el.width=w;el.height=h
  paint(el.getContext('2d'),w,h)
  const map=new T.CanvasTexture(el)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}
const basic=color=>new T.MeshBasicMaterial({color})
export function parts(){
  const batches=new Map(), group=new T.Group()
  function put(geo,m,x,y,z,rx=0,ry=0,rz=0){
    const g=geo.index?geo.toNonIndexed():geo
    g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
    if(!batches.has(m))batches.set(m,[])
    batches.get(m).push(g)
  }
  const box=(m,w,h,d,...a)=>put(new T.BoxGeometry(w,h,d),m,...a)
  const pad=(m,w,h,d,r,...a)=>put(new RoundedBoxGeometry(w,h,d,2,r),m,...a)
  const cyl=(m,r,h,...a)=>put(new T.CylinderGeometry(r,r,h,24),m,...a)
  const ball=(m,w,h,d,...a)=>put(new T.SphereGeometry(1,24,16).scale(w,h,d),m,...a)
  function rod(m,r,p,q){
    const a=V(...p),b=V(...q),dir=b.clone().sub(a)
    const g=new T.CylinderGeometry(r,r,dir.length(),8)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1),dir.normalize()))
    put(g,m,...a.lerp(b,.5))
  }
  function end(){
    for(const [key,list] of batches){
      const m=key.isMaterial?key:new T.MeshStandardMaterial({color:key,roughness:key===gold?.31:.59,metalness:key===gold?.45:.16})
      group.add(new T.Mesh(mergeGeometries(list),m))
    }
    return group
  }
  return {put,box,pad,cyl,ball,rod,end}
}
const half=Math.PI/2
function flag(c,x,y,w){
  c.fillStyle='#eb2119';c.fillRect(x,y,w,w*2/3)
  c.fillStyle='#ffdf41'
  for(const [u,v,r] of [[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){
    c.beginPath()
    for(let i=0;i<10;i++){
      let a=i*Math.PI/5-half,k=w*r*(i%2?.42:1)
      c.lineTo(x+u*w+Math.cos(a)*k,y+v*w+Math.sin(a)*k)
    }
    c.fill()
  }
}
export function station(){
  const {box,cyl,ball,rod,put,end}=parts()
  const cells=new T.MeshStandardMaterial({map:canvasMap(256,512,c=>{
    c.fillStyle='#8590b7';c.fillRect(0,0,256,512)
    for(let i=0;i<12;i++)for(let j=0;j<40;j++){
      c.fillStyle=['#243874','#263992','#1b2861','#304783'][(i*17+j*3)%4]
      c.fillRect(i*21+2,j*12.7+2,20.4,11.8)
    }
    c.fillStyle='#c7b68c'
    for(let j=1;j<5;j++)c.fillRect(0,j*102,256,3)
  }),metalness:.26,roughness:.42,emissive:0x0b1744})
  const emblem=new T.MeshBasicMaterial({map:canvasMap(512,128,c=>{
    c.fillStyle='#e5e5e4';c.fillRect(0,0,512,128);flag(c,8,11,156)
    c.fillStyle='#161c35';c.font='bold 59px sans-serif';c.fillText('中国空间站',189,72)
    c.font='21px sans-serif';c.fillText('C H I N A   S P A C E   S T A T I O N',190,108,290)
  })})
  const lamps=basic(0x67efff)
  function barrel(x,r,l,m=white){
    cyl(m,r,l,x,0,0,0,0,half)
    for(let sign of [-1,1]){
      for(let d of [.07,.24,.46])cyl(d===.24?dark:silver,r+.04,.085,x+sign*(l/2-d),0,0,0,0,half)
    }
    for(let k=0;k<12;k++){
      const a=k*Math.PI/6
      box(silver,l,.035,.045,x,r*Math.cos(a),r*Math.sin(a),a)
    }
  }
  barrel(0,1.74,4)
  for(const sign of [-1,1]){
    barrel(sign*6.25,1.63,8)
    barrel(sign*11.12,1.36,1.8,gold)
    barrel(sign*13.1,1.03,2.3)
    barrel(sign*15.1,.65,1.7,dark)
    cyl(dark,.4,5,sign*17,0,0,0,0,half)
    for(let i=0;i<7;i++){
      box(i%3?white:silver,.88,.14,1.52,sign*(2.8+i),1.56,0)
      box(i%2?0xd2d6db:white,.94,1.1,.13,sign*(2.7+i),.07,1.6)
      box(gold,.07,.07,1.2,sign*(3+i),1.9,.3)
      rod(silver,.045,[sign*(2.5+i),1.6,0],[sign*(3+i),1.9,.3])
    }
    put(new T.PlaneGeometry(3.8,.95),emblem,sign*6.1,.12,1.7)
    for(const side of [-1,1]){
      const x=sign*17.3
      for(let k=0;k<3;k++){
        let y=side*(3.94+5.8*k)
        box(cells,4.15,5.68,.07,x,y,0)
        for(const edge of [-1,1])box(silver,.047,5.76,.095,x+edge*2.08,y,0)
        box(gold,4.2,.065,.1,x,y+side*2.87,0)
      }
      box(silver,.15,18,.15,x,side*9.7,-.12)
      box(gold,.46,1.3,.55,x,side*.6,0)
      ball(lamps,.095,.095,.095,x,side*18.47,.11)
    }
    cyl(silver,.23,2,sign*9,2.2,0)
    ball(white,.84,.22,.84,sign*9,3.24,0,.61)
  }
  for(const [z,r,l,m] of [[-5.6,1.6,8,white],[-11,2.07,5.4,white],[-14.2,1.55,1.3,gold],[-17,1.1,4,silver],[2.5,1,2,gold],[4.4,1.26,2.3,white],[6.7,1.05,2.5,dark],[8.4,.98,1,white]]){
    cyl(m,r,l,0,0,z,half)
    for(let d of [-.47,-.39,.4,.47])cyl(silver,r+.07,.105,0,0,z+l*d,half)
  }
  for(const sign of [-1,1]){
    for(const z of [-17,4.5]){
      box(silver,7,.09,.12,sign*3.8,0,z)
      box(cells,4.6,1.77,.05,sign*4.2,0,z,.5)
    }
    for(let k=0;k<2;k++)box(cells,4.3,.08,3.56,sign*(4.6+k*4.46),0,-11)
    cyl(silver,.22,12,sign*6,0,-11,0,0,half)
    rod(white,.15,[0,1,-4],[sign*3,3,-6])
    rod(white,.15,[sign*3,3,-6],[sign*7,2,-7])
  }
  const group=end()
  group.rotation.set(.40,-.51,.3,'ZYX')
  return group
}

export function suit(){
  const {pad,cyl,ball,rod,box,end}=parts()
  const strip=basic(0x78faff)
  const patch=new T.MeshBasicMaterial({map:canvasMap(192,128,c=>flag(c,0,0,192))})
  pad(white,.54,.64,.37,.14,0,.1,0)
  ball(white,.26,.265,.265,0,.57,0)
  ball(dark,.255,.215,.24,0,.57,-.065)
  ball(gold,.249,.195,.24,0,.57,-.081)
  cyl(silver,.235,.07,0,.36,0)
  pad(dark,.54,.7,.28,.055,0,.07,.21)
  pad(white,.495,.65,.26,.05,0,.08,.265)
  pad(silver,.4,.27,.04,.015,0,.212,.399)
  box(patch,.25,.16,.012,0,.225,.426)
  for(let i=0;i<5;i++)box(dark,.29,.014,.012,0,-.055-i*.026,.401)
  for(const s of [-1,1]){
    ball(white,.146,.155,.16,s*.29,.24,0)
    rod(white,.115,[.31*s,.23,0],[.457*s,-.06,-.08])
    rod(red,.119,[.34*s,.17,-.017],[.36*s,.13,-.028])
    ball(silver,.111,.108,.11,.46*s,-.06,-.08)
    rod(white,.104,[.46*s,-.06,-.08],[.59*s,-.15,-.305])
    ball(white,.09,.092,.145,s*.6,-.16,-.34)
    pad(white,.24,.46,.25,.096,.148*s,-.336,0,0,0,s*.12)
    ball(silver,.116,.12,.12,s*.18,-.534,.025)
    pad(white,.212,.37,.21,.067,.20*s,-.67,.135,-.55,0,s*.1)
    cyl(red,.11,.045,s*.2,-.71,.16,-.55)
    pad(white,.216,.19,.34,.045,s*.22,-.85,.17,-.5)
    pad(dark,.22,.05,.35,.015,s*.22,-.94,.202,-.5)
    cyl(silver,.077,.53,.302*s,.04,.25)
    cyl(dark,.085,.125,.302*s,-.187,.25)
    cyl(strip,.089,.03,.302*s,-.237,.25)
    box(strip,.048,.022,.03,.173*s,-.164,.405)
    for(let i=0;i<5;i++)cyl(0xc3c6c7,.125,.018,s*.149,-.32-i*.035,0)
  }
  return end()
}

export function voyager(texture){
  const {put,box,cyl,rod,end}=parts()
  // Trussed boom, segmented instrument bus, ribbed reflector and feed assembly.
  const foil=0xb38844,black=0x252839
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12,x=Math.cos(a),y=Math.sin(a)
    const dishPoint=r=>[r*x,.82+.523*r*r*.205-.852*r*y,.852*r*r*.205+.523*r*y]
    rod(silver,.009,dishPoint(.16),dishPoint(.9))
    rod(silver,.009,dishPoint(.9),dishPoint(1.84))
    if(i%6===3)rod(silver,.025,dishPoint(1.80),[0,1.69,1.53])
    box(i%3?foil:black,.216,.39,.076,.93*x,.038,.93*y,0,half-a)
    for(let k=0;k<3;k++)box(silver,.17,.015,.02,.975*x,.22-k*.06,.975*y,0,half-a)
    cyl(silver,.006,.01,.224*x,.05+.224*y,1.119,half)
  }
  put(new T.TorusGeometry(1.84,.026,8,88),silver,0,1.183,.592,1.02-half)
  for(let i=0;i<4;i++)cyl(i%2?gold:black,.094-i*.01,.085,0,1.747+i*.046,1.624+i*.073,1.02)
  for(let s of [-1,1]){
    for(let j=0;j<3;j++){
      const point=(i,k)=>[s*(.83+i*.21),.19*Math.sin(k*2.094),.19*Math.cos(k*2.094)]
      for(let i=0;i<11;i++){
        rod(silver,.012,point(i,j),point(i+1,j))
        rod(foil,.011,point(i,j),point(i+1,j+1))
      }
      box(black,.24,.23,.31,s*3.54,.27-j*.195,.24)
      cyl(silver,.09,.17,s*3.54,.27-j*.195,.45,half)
      cyl(0x061029,.073,.018,s*3.54,.27-j*.195,.54,half)
    }
    for(let k=0;k<9;k++)box(k%2?silver:foil,.14,.022,.012,s*.345,-.155+k*.048,1.077)
    for(let k=0;k<4;k++)rod(k%2?silver:gold,.007,[s*.46,.19-k*.027,1.02],[s*.675,-.26,.78])
  }
  for(let k=0;k<3;k++){
    const x=-2.98-k*.49
    cyl(black,.189,.46,x,0,0,0,0,half)
    for(let i=0;i<10;i++)box(silver,.442,.025,.55,x,0,0,i*.314)
  }
  for(let i=0;i<32;i++){
    const pt=(k,h)=>[-.7-k*.262,.23+k*.127+h*.074,-k*.0625]
    rod(silver,.009,pt(i,1),pt(i+1,1))
    rod(silver,.007,pt(i,i%2),pt(i+1,1-i%2))
  }
  const dish=[]
  for(let k=0;k<24;k++)dish.push(new T.Vector2(k*.08,(k*.08)**2*.205))
  put(new T.LatheGeometry(dish,72),new T.MeshStandardMaterial({color:white,side:T.DoubleSide}),0,.82,0,1.02)
  cyl(dark,.92,.67,0,.05,0)
  cyl(gold,.96,.12,0,.36,0)
  cyl(gold,.96,.08,0,-.28,0)
  box(dark,.93,.55,.52,0,.04,.805)
  cyl(gold,.232,.07,0,.05,1.08,half)
  const disc=new T.CircleGeometry(.214,64),uv=disc.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,.238+(uv.getX(i)-.5)*.456,.51+(uv.getY(i)-.5)*.807)
  put(disc,new T.MeshBasicMaterial({map:texture}),0,.05,1.119)
  for(let s of [-1,1]){
    rod(white,.032,[s*1.4,1.13,.54],[0,1.69,1.53])
    rod(silver,.016,[s*.53,-.19,0],[s*4,-3.55,.5])
    for(let i=0;i<3;i++)rod(silver,.018,[s*.8,.21*Math.cos(i*2),.19*Math.sin(i*2)],[s*3.14,0,0])
    for(let i=0;i<12;i++)rod(silver,.013,[s*(.92+.18*i),-.13,0],[s*(1.13+.18*i),.13,0])
  }
  cyl(gold,.115,.26,0,1.69,1.53,1.02)
  for(let i=0;i<15;i++)cyl(dark,.21,.079,-2.73-.098*i,0,0,0,0,half)
  for(let i=0;i<3;i++)box(gold,.31,.25,.56,2.82+i*.32,0,0)
  rod(silver,.025,[-.7,.23,0],[-9.1,4.3,-2])
  return end()
}

// First-person suit uses metres. The head can pitch independently of the torso.
export function cabinSuit(){
  const {box,pad,cyl,ball,rod,end}=parts()
  const cyan=basic(0x51ecff)
  pad(white,.46,.54,.31,.10,0,-.455,.10)
  pad(dark,.39,.20,.145,.04,0,-.36,-.075)
  pad(silver,.36,.165,.135,.023,0,-.36,-.097)
  pad(dark,.228,.15,.092,.019,0,-.335,-.14)
  for(let i=0;i<6;i++)box(cyan,.021,.006,.034,(i-2.5)*.031,-.257,-.15)
  for(const s of [-1,1]){
    cyl(dark,.029,.038,s*.154,-.275,-.118)
    cyl(s===1?red:cyan,.025,.012,s*.154,-.252,-.118)
    ball(white,.115,.12,.12,s*.235,-.275,.049)
    rod(white,.105,[s*.111,-.625,.06],[s*.174,-1.014,-.163])
    for(let i=0;i<6;i++)cyl(i===4?red:silver,.109,.015,s*(.14+i*.005),-.82-i*.03,-.045-i*.016,.52)
    ball(dark,.10,.123,.118,s*.175,-1.022,-.17)
    pad(white,.215,.17,.162,.047,s*.174,-1.02,-.222,.24)
    rod(white,.097,[s*.176,-1.06,-.163],[s*.21,-1.38,-.46])
    cyl(red,.1,.044,s*.202,-1.31,-.399,.74)
    pad(white,.218,.204,.348,.063,s*.216,-1.445,-.525,.34)
    pad(dark,.227,.057,.354,.018,s*.216,-1.547,-.542,.34)
    for(let i=0;i<4;i++)box(silver,.14,.014,.014,s*.216,-1.324-i*.008,-.54-i*.023)
  }
  const torso=end()
  const geo=new T.CylinderGeometry(1,1,1,16)
  const sleeves=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.7}),12)
  sleeves.frustumCulled=false
  sleeves.instanceMatrix.setUsage(T.DynamicDrawUsage)
  torso.add(sleeves)
  const hands=[-1,1].map(s=>{
    const {pad,ball,end}=parts()
    pad(white,.104,.083,.12,.037,0,0,0)
    pad(dark,.082,.013,.064,.006,0,.043,0)
    for(let i=0;i<4;i++)ball(white,.014,.028,.052,.023*(i-1.5),-.006,-.078+.007*Math.abs(i-1.5))
    ball(white,.026,.026,.047,-s*.05,-.01,-.024,.2,s*.5)
    const hand=end()
    torso.add(hand)
    return hand
  })
  const temp=new T.Object3D(),c=new T.Color(),up=V(0,1),axis=V()
  const wrist=V(),elbow=V(),shoulder=V(),joint=V()
  let n=0
  function segment(a,b,r,color){
    temp.position.lerpVectors(a,b,.5)
    temp.quaternion.setFromUnitVectors(up,axis.subVectors(b,a).normalize())
    temp.scale.set(r,a.distanceTo(b)+.012,r)
    temp.updateMatrix()
    sleeves.setMatrixAt(n,temp.matrix);sleeves.setColorAt(n++,c.setHex(color))
  }
  torso.userData.pose=(head,look,gloves,thrust)=>{
    torso.position.copy(head)
    if(Math.hypot(look.x,look.z)>.15)torso.rotation.y=Math.atan2(-look.x,-look.z)
    const lean=T.MathUtils.smoothstep(-look.y,.32,.99)
    const back=.155+.25*lean
    torso.position.x+=back*Math.sin(torso.rotation.y)
    torso.position.z+=back*Math.cos(torso.rotation.y)
    torso.rotation.x=.085+thrust*.045
    torso.rotation.order='YXZ'
    torso.updateMatrixWorld(true)
    n=0
    for(let i=0;i<2;i++){
      const s=i===0?-1:1,glove=gloves?.children[i]
      shoulder.set(s*.235,-.27,.048)
      hands[i].visible=!glove?.visible
      if(glove?.visible){
        wrist.copy(glove.userData.wrist)
        torso.worldToLocal(glove.localToWorld(wrist))
      }else{
        wrist.set((.42+.135*lean)*s,-.60+thrust*.028,-.28+.125*lean)
        hands[i].position.copy(wrist);hands[i].position.z-=.04
        hands[i].rotation.set(-.18,s*.32,s*-.46)
      }
      elbow.lerpVectors(shoulder,wrist,.51)
      const bend=Math.sqrt(Math.max(0,.31**2-.25*shoulder.distanceToSquared(wrist)))
      elbow.y-=bend*.88;elbow.x+=bend*.46*s
      segment(shoulder,elbow,.083,white)
      segment(shoulder,joint.lerpVectors(shoulder,elbow,.30),.085,silver)
      segment(joint.lerpVectors(shoulder,elbow,.35),tempEnd.lerpVectors(shoulder,elbow,.43),.086,red)
      segment(elbow,wrist,.069,white)
      segment(joint.lerpVectors(elbow,wrist,.79),wrist,.075,dark)
      segment(joint.lerpVectors(elbow,wrist,.82),tempEnd.lerpVectors(elbow,wrist,.88),.076,red)
    }
    sleeves.instanceMatrix.needsUpdate=sleeves.instanceColor.needsUpdate=true
  }
  const tempEnd=V()
  return torso
}

// A walkable interpretation of Tianhe. Model dimensions are in metres.
export function cabin(){
  const {box,put,rod,cyl,pad,end}=parts()
  const blue=0x205496,lit=basic(0xe2faff),led=basic(0x3bfdd8)
  const panel=new T.MeshBasicMaterial({map:canvasMap(512,320,c=>{
    c.fillStyle='#062241';c.fillRect(0,0,512,320)
    c.fillStyle='#1484c1';c.fillRect(0,0,512,52);c.fillStyle='white';c.font='bold 27px sans-serif'
    c.fillText('天和  /  TIANGONG    ·    01',18,36)
    for(let i=0;i<6;i++){
      c.fillStyle=i%2?'#17456a':'#123657';c.fillRect(10,66+40*i,490,36)
      c.fillStyle='#62ffe3';c.font='23px monospace'
      c.fillText(['O₂    21.0 %','CO₂    0.04 %','TEMP  23.5 °C','CAB   101 kPa','ALT    410 km','LINK   ONLINE'][i],24,92+40*i)
      for(let k=0;k<60;k++)c.fillRect(251+3.8*k,82+40*i+9*Math.sin(.26*k+i),3,3)
    }
  })})
  const sign=new T.MeshBasicMaterial({map:canvasMap(512,100,c=>{
    c.fillStyle='#132d54';c.fillRect(0,0,512,100);flag(c,15,12,110)
    c.fillStyle='white';c.font='bold 42px sans-serif';c.fillText('天和   TIANHE',160,65)
  })})
  for(let side of [-1,1]){
    box(white,.08,3.28,18,side*1.74,0,-3)
    box(white,3.46,.08,18,0,side*1.61,-3)
    for(const h of [-1,1]){
      box(silver,.52,.54,18,side*1.49,h*1.37,-3,0,0,Math.PI/4)
      box(h>0?lit:blue,.14,.06,18,side*1.12,h*1.394,-3,0,0,-side*h*.6)
      rod(blue,.023,[side*1.19,h*1.11,6],[side*1.19,h*1.11,-12])
    }
    for(let i=0;i<10;i++){
      const z=5-i*1.69
      for(let j=0;j<3;j++){
        const y=(j-1)*.76
        box(i%3?white:0xd8e1e7,.14,.727,1.61,side*1.59,y,z)
        box(j===1?blue:silver,.04,.045,1.61,side*1.50,y+.303,z)
        box(dark,.024,.22,.4,side*1.495,y+.10,z-.42)
        for(let k=0;k<5;k++)box(k===3?led:gold,.03,.049,.035,side*1.469,y+.12,z-.55+k*.062)
        for(const d of [-1,1])box(blue,.06,.22,.04,side*1.46,y-.08,z+.45+d*.13)
        box(blue,.05,.035,.27,side*1.43,y-.18,z+.45)
      }
      box(0xc7d3d9,2.16,.07,1.61,0,side*1.535,z)
      for(let k=0;k<6;k++)box(silver,.012,.015,1.56,(k-2.5)*.33,side*1.49,z)
      if(i%3===1){
        pad(0xd4cbbb,.46,.59,.84,.068,side*1.28,-.64,z)
        for(const a of [-1,1])box(white,.48,.60,.045,side*1.28,-.64,z+.22*a)
      }
      if(i%3===2){
        box(dark,.58,.39,.04,side*1.17,.04,z,0,-side*.82)
        put(new T.PlaneGeometry(.54,.35),panel,side*1.15,.04,z+.022,0,-side*.82)
        box(silver,.59,.03,.34,side*1.04,-.19,z+.126,0,-side*.82)
        for(let k=0;k<5;k++)box(dark,.50,.012,.032,side*(1.067-k*.028),-.168,z+.10+k*.027,0,-side*.82)
      }
      for(let j=0;j<2;j++)rod(j?blue:gold,.011,[side*1.27,1.04,z+.8],[side*1.42,.62+j*.08,z-.5])
    }
  }
  for(const z of [5.68,-3.2,-11.6]){
    for(const d of [-1,1]){
      box(white,.64,3.2,.18,d*1.41,0,z)
      box(white,2.42,.57,.18,0,d*1.37,z)
    }
    for(let j=0;j<4;j++)put(new T.TorusGeometry(1.05+j*.075,.061,8,56),[blue,white,silver,white][j],0,0,z)
    for(let j=0;j<12;j++)cyl(dark,.034,.12,1.136*Math.cos(j*.524),1.136*Math.sin(j*.524),z+.055,half)
    put(new T.PlaneGeometry(1.13,.219),sign,0,1.285,z+.16)
  }
  cyl(silver,1.7,.08,0,0,-11.81,half)
  cyl(blue,.7,.09,0,0,-11.7,half)
  cyl(dark,.6,.1,0,0,-11.64,half)
  return end()
}

// A floating, radially ribbed mantle. Fins, sensory filaments and hard plates
// share the same local-space travelling wave, so their attachments stay together.
export function observer(tint,variant){
  const {put,ball,end}=parts()
  const pulse={value:0},flare={value:0}
  const shell=new T.MeshStandardMaterial({color:0x244264,metalness:.53,roughness:.29,side:T.DoubleSide})
  const pearl=new T.MeshStandardMaterial({color:0xadc8da,metalness:.49,roughness:.26,side:T.DoubleSide})
  const vein=basic(tint),ember=basic(0xffd693)
  const veil=new T.MeshBasicMaterial({color:tint,transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide})
  for(const mat of [shell,pearl,vein,ember,veil]){
    mat.onBeforeCompile=s=>{
      s.uniforms.phase=pulse;s.uniforms.flare=flare
      s.vertexShader='uniform float phase; uniform float flare; varying vec3 organ; varying float fres;\n'+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float tip=1.-smoothstep(.0,.245,position.y);
        float outer=smoothstep(.048,.18,length(position.xz));
        float ripple=phase*1.7+position.y*24.+position.x*18.;
        transformed.x+=.036*tip*sin(ripple)+position.x*.07*sin(phase*2.4);
        transformed.z+=.021*tip*cos(ripple)+outer*.019*cos(phase+position.x*27.);
        transformed.y+=outer*(.017*sin(ripple)+.041*flare);
        organ=position;
        fres=abs(dot(normalize(normalMatrix*normal),normalize((modelViewMatrix*vec4(transformed,1.)).xyz)));
      `)
      s.fragmentShader='uniform float phase;uniform float flare; varying vec3 organ; varying float fres;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
        float band=phase*3.-organ.y*49.+organ.x*15.;
        vec3 spectrum=.5+.5*cos(vec3(.2,2.5,4.4)+band*.65+fres*4.);
        float flash=pow(.5+.5*cos(band),6.);
        outgoingLight+=spectrum*(.12+.46*pow(1.-fres,2.)+.22*flash);
        outgoingLight+=vec3(.07,.52,.44)*flare*flash;
        ${mat===veil?'diffuseColor.a=.19+.34*(1.-fres)+.18*flash;':''}
        #include <opaque_fragment>
      `)
    }
    mat.customProgramCacheKey=()=>mat===veil?'silk':'scales'
  }
  function limb(path,r,mat,steps=22){
    const curve=new T.CatmullRomCurve3(path)
    const tube=new T.TubeGeometry(curve,steps,r,6,false)
    const p=tube.attributes.position,center=V(),v=V()
    for(let i=0;i<p.count;i++){
      const t=Math.floor(i/7)/steps
      curve.getPointAt(t,center)
      p.setXYZ(i,...v.fromBufferAttribute(p,i).lerp(center,.82*t*t))
    }
    put(tube,mat,0,0,0)
  }
  function membrane(path,mat,res=22){
    const geo=new T.PlaneGeometry(1,1,res,8),p=geo.attributes.position
    for(let i=0;i<p.count;i++)p.setXYZ(i,...path(i%(res+1)/res,Math.floor(i/(res+1))/8))
    geo.computeVertexNormals()
    put(geo,mat,0,0,0)
  }
  const pi=Math.PI
  // Bell and luminous meridians.
  const bell=(u,v)=>{
    const a=u*2*pi,flute=Math.cos(a*12)
    const r=(.006+.12*Math.sin(v*pi*.78)**.67)*(.93+.058*flute)
    return V(r*Math.cos(a),.40-.19*v+.015*flute*v*v,r*.78*Math.sin(a))
  }
  membrane(bell,shell,84)
  for(let k=0;k<12;k++){
    const u=k/12
    limb(Array.from({length:12},(_,i)=>bell(u,i/11).multiply(V(1.016,1,1.016))),.0036,k%3?vein:pearl)
    const a=u*2*pi
    const feeler=Array.from({length:11},(_,j)=>{
      const t=j*.1,r=.085+.018*Math.sin(t*6+k)+.047*t
      return V(r*Math.cos(a+t*1.1),.228-t*(.156+.05*Math.cos(k*4)),r*.78*Math.sin(a+t*1.1))
    })
    limb(feeler,k%3?.006:.014,k%3?vein:pearl)
    ball(ember,.004,.008,.004,...feeler[10])
  }
  // Pearlescent sensory vanes arch around the head and open during the experiment.
  for(const side of [-1,1]){
    for(let k=0;k<5+variant;k++){
      const sweep=(u,v)=>{
        const f=(v-.5)*Math.sin(pi*u)**.63
        const a=k*.36-.48+variant*.043
        return V(side*(.046+u*(.104+.046*Math.sin(3.3*a))+f*.047),
          .269+.18*u*Math.cos(a*1.35)+.033*Math.sin(u*pi)+f*.067,
          -.046-.16*u*Math.sin(a+.59)+.081*f+.017*Math.sin(3*pi*u+k))
      }
      membrane(sweep,k%3?veil:pearl)
      for(const v of [.12,.5,.9])limb(Array.from({length:9},(_,i)=>sweep(i/8,v)),.0018,v===.5?ember:vein,14)
      ball(vein,.004,.007,.004,...sweep(1,.5))
    }
    for(let i=0;i<3;i++){
      const s=.033*i
      const arm=[V(.056*side,.244-s,.038),V(.123*side,.221-s,.097),
        V((.166-s)*side,.155+s,.16),V(.132*side,.223+s,.217),V((.095+s)*side,.26+s,.26)]
      limb(arm,.008-i*.001,pearl)
      limb(arm.map(v=>v.clone().add(V(0,.005,0))),.002,vein)
      ball(ember,.005,.008,.005,...arm[4])
    }
    for(let i=0;i<3;i++){
      const y=.308-i*.027
      ball(pearl,.046-i*.009,.014,.013,side*.057,y,.071,0,side*.44,side*.36)
      ball(vein,.036-i*.009,.006,.011,side*.057,y,.08,0,side*.44,side*.36)
    }
  }
  ball(shell,.044,.062,.03,0,.306,.083)
  ball(ember,.027,.045,.023,0,.307,.099)
  ball(shell,.021,.036,.019,0,.307,.106)
  ball(vein,.005,.026,.01,0,.307,.121)
  const group=end()
  group.userData.animate=(t,progress)=>{
    pulse.value=t+variant*2.08
    flare.value=progress
    group.position.y=-.48+.019*Math.sin(pulse.value*1.4)+progress*.053
    group.rotation.z=Math.sin(pulse.value*1.23)*.047
    group.rotation.x=-.13*progress
  }
  return group
}
