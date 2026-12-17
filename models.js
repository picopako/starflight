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
function parts(){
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
    const back=.345*lean
    torso.position.x+=back*Math.sin(torso.rotation.y)
    torso.position.z+=back*Math.cos(torso.rotation.y)
    torso.rotation.x=.24+thrust*.085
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
        wrist.set(.323*s,-.39+thrust*.024,-.464-.16*lean)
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
