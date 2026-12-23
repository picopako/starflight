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
// Thermal blankets and access panels, drawn once and shared by every module.
function hullPanels(){
  return new T.MeshStandardMaterial({roughness:.5,metalness:.12,map:canvasMap(1024,512,c=>{
    c.fillStyle='#e6e8ea';c.fillRect(0,0,1024,512)
    for(let i=0;i<16;i++)for(let j=0;j<6;j++){
      const k=(i*37+j*61)%11,x=i*64,y=j*512/6,h=512/6
      c.fillStyle=k<2?'#d3d8dd':k<4?'#dfe2e4':k===5?'#f2f2ef':'#e6e8ea'
      c.fillRect(x,y,64,h)
      c.strokeStyle='#9aa4af';c.lineWidth=2;c.strokeRect(x,y,64,h)
      c.fillStyle='#a9b2bb'
      for(const u of [7,57])for(const v of [8,h-8])c.fillRect(x+u-1,y+v-1,3,3)
      if(k===7){c.strokeStyle='#77828e';c.strokeRect(x+15,y+20,34,h-40)}
      if(k===9){c.fillStyle='#c39a4e';c.fillRect(x+12,y+26,40,9)}
    }
  })})
}
export function station(){
  const {box,cyl,ball,rod,put,end}=parts(),hull=hullPanels()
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
  function barrel(x,r,l,m=hull){
    cyl(m,r,l,x,0,0,0,0,half)
    for(let sign of [-1,1]){
      for(let d of [.07,.24,.46])cyl(d===.24?dark:silver,r+.04,.085,x+sign*(l/2-d),0,0,0,0,half)
    }
    for(let k=0;k<12;k++){
      const a=k*Math.PI/6
      box(silver,l,.035,.045,x,r*Math.cos(a),r*Math.sin(a),a)
    }
  }
  // Open-ended pressure shell. Solid cylinder end caps would close the aisle.
  const shell=(m,r,l,z)=>put(new T.CylinderGeometry(r,r,l,56,1,true),m,0,0,z,half)
  shell(hull,2.12,17.5,-3.06)
  for(const d of [-1,1])barrel(d*2.01,1.56,.44)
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
  for(const [z,r,l,m] of [[-5.6,1.6,8,hull],[-11,2.07,5.4,hull],[-14.2,1.55,1.3,gold],[-17,1.1,4,silver],[2.5,1,2,gold],[4.4,1.26,2.3,white],[6.7,1.05,2.5,dark],[8.4,.98,1,white]]){
    if(z<-12)cyl(m,r,l,0,0,z,half)
    else if(z>5.6)shell(m,r,l,z)
    for(let d of [-.47,-.39,.4,.47])shell(silver,z<5.6&&z>-12?2.16:r+.07,.105,z+l*d)
  }
  for(const sign of [-1,1]){
    for(const z of [-17,4.5]){
      box(silver,5.4,.09,.12,sign*4.6,0,z)
      box(cells,4.6,1.77,.05,sign*4.2,0,z,.5)
    }
    for(let k=0;k<2;k++)box(cells,4.3,.08,3.56,sign*(4.6+k*4.46),0,-11)
    cyl(silver,.22,8,sign*8,0,-11,0,0,half)
    rod(white,.15,[sign*1.58,1.48,-4],[sign*3,3,-6])
    rod(white,.15,[sign*3,3,-6],[sign*7,2,-7])
  }
  // Front docking collar and illuminated approach marks.
  for(let i=0;i<3;i++)put(new T.TorusGeometry(.91+i*.133,.058,8,48),i===1?lamps:silver,0,0,9.02)
  put(new T.RingGeometry(.855,1.18,64),silver,0,0,9.01)
  put(new T.RingGeometry(.87,2.12,64),white,0,0,5.697)
  const lining=new T.MeshStandardMaterial({color:0x72829c,side:T.BackSide})
  shell(lining,.875,3.38,7.335)
  for(let j=0;j<7;j++){
    put(new T.TorusGeometry(.852,.024,8,64),j%3?dark:lamps,0,0,8.89-j*.49)
  }
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    box(i%2?basic(0xd3f6ff):silver,.033,.048,3.22,.836*Math.cos(a),.836*Math.sin(a),7.33,0,0,a)
  }
  for(let i=0;i<4;i++){
    const a=i*half
    box(lamps,.44,.09,.06,1.48*Math.cos(a),1.48*Math.sin(a),9.06,0,0,a)
  }
  // Red to port, green to starboard, and a white double flash on the spine.
  const craft=end(),bulb=new T.SphereGeometry(.13,10,8)
  const beacons=[[0xff3b30,-19.6,0,0,0],[0x38ff7a,19.6,0,0,0],[0xffffff,0,2.35,-9,1],[0xffffff,0,-2.35,-9,1]].map(([color,x,y,z,flash])=>{
    const lamp=new T.Mesh(bulb,basic(color))
    lamp.position.set(x,y,z);craft.add(lamp)
    return {lamp,flash}
  })
  craft.userData.tick=t=>{
    const strobe=t%1.6
    for(const {lamp,flash} of beacons)lamp.scale.setScalar(flash?(strobe<.07||strobe>.2&&strobe<.27?1.5:.35):.8+.25*Math.sin(t*2.6))
  }
  return craft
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
    // Subtle thermal glow along the RTG radioisotope thermoelectric generator fins
    cyl(basic(0x521808),.193,.12,x,0,0,0,0,half)
    for(let i=0;i<10;i++)box(silver,.442,.025,.55,x,0,0,i*.314)
  }
  for(let i=0;i<32;i++){
    const pt=(k,h)=>[-.7-k*.262,.23+k*.127+h*.074,-k*.0625]
    rod(silver,.009,pt(i,1),pt(i+1,1))
    rod(silver,.007,pt(i,i%2),pt(i+1,1-i%2))
  }
  const dish=[]
  for(let k=0;k<24;k++)dish.push(new T.Vector2(k*.08,(k*.08)**2*.205))
  put(new T.LatheGeometry(dish,72),new T.MeshStandardMaterial({color:white,roughness:.58,metalness:.14,side:T.DoubleSide}),0,.82,0,1.02)
  cyl(dark,.92,.67,0,.05,0)
  cyl(gold,.96,.12,0,.36,0)
  cyl(gold,.96,.08,0,-.28,0)
  box(dark,.93,.55,.52,0,.04,.805)
  // Beveled gold mounting collar + 16 perimeter fasteners around the Golden Record
  const brass=new T.MeshStandardMaterial({color:0xd8a848,metalness:.84,roughness:.24})
  cyl(brass,.236,.072,0,.05,1.08,half)
  put(new T.TorusGeometry(.226,.014,10,64),brass,0,.05,1.116)
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8
    cyl(silver,.0065,.018,.227*Math.cos(a),.05+.227*Math.sin(a),1.124,half)
  }
  // Custom brushed gold-plated copper shader: keeps NASA cover engravings razor-sharp
  // while adding realistic anisotropic specular sheen and fine concentric micro-grooves.
  const disc=new T.CircleGeometry(.214,72),uv=disc.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,.238+(uv.getX(i)-.5)*.456,.51+(uv.getY(i)-.5)*.807)
  const recordTime={value:0}
  const recordMat=new T.ShaderMaterial({
    uniforms:{pic:{value:texture},time:recordTime},
    vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv,vLocal;
      varying vec3 vNorm,vEye;
      void main(){
        vUv=uv;
        vLocal=position.xy/.214;
        vec4 w=modelMatrix*vec4(position,1.);
        vNorm=normalize(mat3(modelMatrix)*normal);
        vEye=cameraPosition-w.xyz;
        gl_Position=projectionMatrix*viewMatrix*w;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D pic;
      uniform float time;
      varying vec2 vUv,vLocal;
      varying vec3 vNorm,vEye;
      void main(){
        vec3 base=texture2D(pic,vUv).rgb;
        vec3 n=normalize(vNorm),e=normalize(vEye);
        float r=length(vLocal);
        float a=atan(vLocal.y,vLocal.x);
        // Subtle anisotropic brushed-gold sheen & concentric micro-grooves
        vec3 light=normalize(vec3(-.55,.62,.56));
        vec3 h=normalize(light+e);
        float aniso=pow(abs(sin(a*2.+.65+e.x*1.8-e.y*1.2)),5.);
        float spec=pow(max(0.,dot(n,h)),28.)*(.38+.62*aniso);
        float groove=.96+.04*sin(r*210.);
        float rim=pow(1.-max(0.,dot(n,e)),3.);
        vec3 col=base*groove*(.96+.16*dot(n,light))+vec3(1.,.86,.48)*(spec*.48+rim*.16);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
        #include <logdepthbuf_fragment>
      }`
  })
  put(disc,recordMat,0,.05,1.119)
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
  const craft=end()
  // Expanding telemetry pulse ring emitted from the high-gain feed horn when pinging
  const pulseMat=new T.MeshBasicMaterial({color:0x7cf5ff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})
  const pulseRing=new T.Mesh(new T.RingGeometry(.22,.28,48),pulseMat)
  pulseRing.position.set(0,1.78,1.68);pulseRing.rotation.x=1.02-half
  craft.add(pulseRing)
  const beacon=new T.Mesh(new T.SphereGeometry(.032,12,8),basic(0x78f5ff))
  beacon.position.set(0,1.84,1.76)
  craft.add(beacon)
  craft.userData.pingAt=-Infinity
  craft.userData.tick=t=>{
    recordTime.value=t
    beacon.scale.setScalar(.8+.35*Math.sin(t*3.2))
    const age=t-craft.userData.pingAt
    pulseRing.visible=age>=0&&age<2.4
    if(pulseRing.visible){
      const u=age/2.4
      pulseRing.scale.setScalar(1+u*14)
      pulseRing.position.set(0,1.78+u*1.8,1.68+u*2.8)
      pulseMat.opacity=(1-u)*(1-u)*.85
    }
  }
  return craft
}

// First-person suit uses metres. The head can pitch independently of the torso.
export function cabinSuit(){
  const {box,pad,cyl,ball,end}=parts()
  const cyan=basic(0x51ecff)
  pad(white,.46,.54,.31,.10,0,-.455,.10)
  pad(silver,.43,.58,.24,.046,0,-.45,.31)
  for(const s of [-1,1]){
    cyl(white,.079,.49,.236*s,-.47,.32)
    cyl(dark,.06,.062,.236*s,-.742,.32)
  }
  pad(dark,.39,.20,.145,.04,0,-.36,-.075)
  pad(silver,.36,.165,.135,.023,0,-.36,-.097)
  pad(dark,.228,.15,.092,.019,0,-.335,-.14)
  for(let i=0;i<6;i++)box(cyan,.021,.006,.034,(i-2.5)*.031,-.257,-.15)
  for(const s of [-1,1]){
    cyl(dark,.029,.038,s*.154,-.275,-.118)
    cyl(cyan,.025,.012,s*.154,-.252,-.118)
    ball(white,.115,.12,.12,s*.235,-.275,.049)
  }
  const torso=end()
  const legs=parts()
  for(const s of [-1,1]){
    const {rod,cyl,ball,pad,box}=legs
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
  const hips=legs.end()
  hips.position.set(0,-.625,.06)
  for(const part of hips.children)part.position.sub(hips.position)
  torso.add(hips)
  const geo=new T.CylinderGeometry(1,1,1,16)
  const sleeves=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.7}),12)
  sleeves.frustumCulled=false
  sleeves.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const joints=new T.InstancedMesh(new T.SphereGeometry(1,16,12),sleeves.material,4)
  joints.frustumCulled=false
  joints.instanceMatrix.setUsage(T.DynamicDrawUsage)
  torso.add(sleeves,joints)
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
  function swivel(i,at,r,color){
    temp.position.copy(at)
    temp.scale.setScalar(r)
    temp.updateMatrix()
    joints.setMatrixAt(i,temp.matrix)
    joints.setColorAt(i,c.setHex(color))
  }
  const pivot=V(),inverse=new T.Quaternion(),localLook=V(),drive=V(),reach=V(),pole=V(),direction=V()
  const bendAxes=[V(-.75,-1,.45).normalize(),V(.75,-1,.45).normalize()]
  const attitude=new T.Euler(0,0,0,'YXZ')
  let yaw=0,pitch=0,bank=0,tuck=0
  torso.userData.pose=(head,look,gloves,thrust,rotation,dt=0,heading)=>{
    // Dampen only the suit relative to the rig. Never filter the eyes or hands.
    if(rotation)torso.quaternion.copy(rotation)
    else torso.quaternion.identity()
    inverse.copy(torso.quaternion).invert()
    localLook.copy(look).applyQuaternion(inverse)
    const lean=T.MathUtils.smoothstep(-localLook.y,.22,.96)
    const flying=thrust&&heading
    if(flying)drive.copy(heading).applyQuaternion(inverse)
    const aim=flying?drive:localLook
    // Azimuth is undefined at the poles. Hold the last torso bearing there
    // and blend turning back in only as the horizontal intent becomes clear.
    const steering=T.MathUtils.smoothstep(Math.hypot(aim.x,aim.z),.32,.62)
    const angle=Math.atan2(-aim.x,-aim.z)
    const target=flying||!rotation?angle:angle*T.MathUtils.smoothstep(Math.abs(angle),.23,1.36)
    const follow=1-Math.exp(-dt*5)
    const turn=Math.atan2(Math.sin(target-yaw),Math.cos(target-yaw))*follow
    yaw+=(flying?T.MathUtils.clamp(turn,-2.4*dt,2.4*dt):turn)*steering
    pitch+=((flying?-.48+.53*drive.y:-.13*lean)-pitch)*follow
    tuck+=((flying?0:lean)-tuck)*follow
    hips.rotation.x=.51*tuck
    hips.visible=localLook.y<-.18
    bank+=((flying?-.15*drive.x*steering:0)-bank)*follow
    // Pitch about the shoulder girdle so an outstretched hand stays in reach.
    torso.position.set(0,-.27,.062+.234*tuck).applyAxisAngle(up,yaw).applyQuaternion(torso.quaternion).add(head)
    torso.quaternion.multiply(inverse.setFromEuler(attitude.set(pitch,yaw,bank)))
    torso.position.sub(pivot.set(0,-.27,.048).applyQuaternion(torso.quaternion))
    for(const child of torso.children)if(child.isMesh&&child!==sleeves&&child!==joints)child.visible=localLook.y<-.18
    torso.updateMatrixWorld(true)
    inverse.copy(torso.quaternion).invert()
    n=0
    for(let i=0;i<2;i++){
      const s=i===0?-1:1,glove=gloves?.children[i]
      shoulder.set(s*.235,-.27,.048)
      hands[i].visible=!glove?.visible
      if(glove?.visible){
        wrist.copy(glove.userData.wrist)
        torso.worldToLocal(glove.localToWorld(wrist))
        direction.copy(glove.userData.toward).transformDirection(glove.matrixWorld).applyQuaternion(inverse)
      }else{
        wrist.set((.42+.09*lean)*s,-.61,-.29+.095*lean)
        hands[i].rotation.set(-.18,s*.32,s*-.46)
        direction.set(0,0,-1).applyQuaternion(hands[i].quaternion)
        hands[i].position.copy(wrist).addScaledVector(direction,.045)
      }
      // Two-link IK. Intersect the upper-arm and forearm spheres. The palm
      // steers the elbow around their common axis without moving the wrist.
      reach.subVectors(wrist,shoulder)
      const distance=reach.length()
      if(distance<1e-5)reach.set(0,0,-1)
      else reach.divideScalar(distance)
      shoulder.addScaledVector(reach,.065*T.MathUtils.smoothstep(distance,.49,.71))
      const d=Math.max(.00001,shoulder.distanceTo(wrist))
      const upper=.33,lower=Math.max(.30,upper-d*.5)
      const along=d>upper+lower?d*upper/(upper+lower):(upper**2-lower**2+d*d)/(2*d)
      const bend=Math.sqrt(Math.max(0,upper**2-along**2))
      const normal=bendAxes[i]
      pole.set(s*.89,-.97,.59).addScaledVector(direction,-.65)
      pole.addScaledVector(reach,-pole.dot(reach)).normalize()
      normal.lerp(pole,1-Math.exp(-dt*18))
      normal.addScaledVector(reach,-normal.dot(reach)).normalize()
      if(normal.lengthSq()<.01)normal.crossVectors(reach,Math.abs(reach.y)<.9?up:axis.set(0,0,1)).normalize()
      elbow.copy(shoulder).addScaledVector(reach,along).addScaledVector(normal,bend)
      segment(shoulder,elbow,.083,white)
      segment(shoulder,joint.lerpVectors(shoulder,elbow,.30),.085,silver)
      segment(joint.lerpVectors(shoulder,elbow,.35),tempEnd.lerpVectors(shoulder,elbow,.43),.086,0x657890)
      swivel(i*2,elbow,.085,silver)
      segment(elbow,wrist,.067,white)
      segment(joint.lerpVectors(elbow,wrist,.76),tempEnd.lerpVectors(elbow,wrist,.94),.071,dark)
      segment(joint.lerpVectors(elbow,wrist,.80),tempEnd.lerpVectors(elbow,wrist,.85),.072,silver)
      swivel(i*2+1,wrist,.068,dark)
    }
    sleeves.instanceMatrix.needsUpdate=joints.instanceMatrix.needsUpdate=true
    if(sleeves.instanceColor.version===0)
      sleeves.instanceColor.needsUpdate=joints.instanceColor.needsUpdate=true
  }
  const tempEnd=V()
  return torso
}

// A walkable interpretation of Tianhe. Model dimensions are in metres.
// One shared atlas for the equipment faces. Labels, vents and inset panel
// shadows stay sharp at arm's length without a mesh per switch or screw.
function fittings(put){
  const map=canvasMap(2048,2048,c=>{
    function rect(x,y,w,h,color){
      c.fillStyle=color;c.fillRect(x,y,w,h)
    }
    function words(str,x,y,n,color){
      c.fillStyle=color;c.font='bold '+n+'px system-ui';c.fillText(str,x,y)
    }
    function vent(x,y,w,count){
      for(let i=0;i<count;i++){
        rect(x,y+9*i,w,6,'#63717e');rect(x,y+9*i,w,2,'#2a3544')
        for(let k=32;k<w;k+=44)rect(x+k,y+9*i,4,6,'#acb9bf')
      }
    }
    function panel(x,y,w,h){
      rect(x,y,w,h,'#71808c')
      rect(x+2,y+3,w-4,h-5,'#faf9f5')
      const grad=c.createLinearGradient(0,y,0,y+h)
      for(const [a,col] of [[0,'#aebbc5'],[.05,'#f5f5ef'],[.88,'#dfe4e6'],[1,'#a9b5c2']])grad.addColorStop(a,col)
      rect(x+4,y+6,w-8,h-9,grad)
      for(const a of [x+12,x+w-12])for(const b of [y+13,y+h-14]){
        c.beginPath();c.arc(a,b,4,0,Math.PI*2)
        c.fillStyle='#869298';c.fill();rect(a-2,b-1,5,2,'#40505b')
      }
    }
    const names=['环境控制','热控系统','在轨维护','空间材料','生物培养','科学载荷','应急设备','通信系统','饮水装置','医监医保','食品储存','乘组用品']
    for(let i=0;i<16;i++){
      c.save();c.translate(i%4*512,Math.floor(i/4)*512)
      rect(0,0,512,512,'#647684')
      if(i<12){
        panel(2,2,508,508)
        const color=i===6?'#c43d29':i>7?'#167d84':'#215b96'
        rect(21,23,470,52,color)
        words('TH  '+(i+1).toString().padStart(2,'0')+'   /   '+names[i],31,60,28,'white')
        if(i%3===0){
          for(let j=0;j<3;j++){
            panel(19,88+j*121,306,115)
            vent(45,114+j*121,110,6)
            rect(188,133+j*121,85,20,'#536778')
            rect(192,136+j*121,77,9,'#aec4d3')
          }
        }else if(i%3===1){
          rect(32,96,291,337,'#8a959e')
          for(let j=0;j<4;j++)for(let k=0;k<3;k++){
            const x=44+j*69,y=116+k*102
            rect(x,y,55,69,'#1e3043');rect(x+9,y+14,38,14,k===2?'#e6a13b':'#68ecc6')
            words('K'+(k*4+j+1),x+9,y+55,18,'#dcecf6')
          }
        }else{
          panel(19,91,306,346)
          rect(55,130,214,172,'#f6f6ef')
          words('操作规程',73,165,22,color)
          for(let j=0;j<8;j++)rect(75,179+j*14,164-j%3*20,4,'#94a2ad')
          vent(60,337,211,7)
        }
        panel(337,91,154,348)
        vent(359,122,106,9)
        for(let j=0;j<2;j++){
          const y=263+j*102
          rect(355,y,118,50,'#4a5a69');rect(363,y+8,102,16,'#adbabe')
          words(j?'备用':'电源',396,y-8,17,'#314763')
        }
        for(let k=0;k<53;k++)rect(346+k*2.4,456,k%3===0?3:1,25,'#354656')
        words('CSS  /  '+(i+21)+'B',31,485,18,'#536377')
      }else if(i<14){
        for(let j=0;j<3;j++){
          panel(2+j*170,2,168,508)
          for(const y of [41,370])vent(20+j*170,y,131,11)
          rect(32+j*170,223,106,56,'#a0acb8')
          rect(44+j*170,234,82,23,'#4d5e6d')
          rect(44+j*170,247,82,16,'#dbe3e5')
        }
        if(i===13)for(let k=0;k<32;k++)rect(0,k*16,512,7,'#72879d70')
      }else if(i===14){
        rect(0,0,512,512,'#dddace')
        for(let k=0;k<512;k+=12){
          rect(k,0,1,512,'#c9c6ba');rect(0,k,512,2,'#e9e6d8')
        }
        rect(74,105,364,306,'#f6f4ed')
        rect(82,113,348,290,'#2d5481')
        rect(88,121,336,273,'#f6f4ed')
        words('天和   /   TIANHE',116,190,32,'#1e4774')
        words('在轨物资',116,273,56,'#1e4774')
        for(let k=0;k<69;k++)rect(118+k*4,300,k%3===0?5:2,60,'#26394d')
      }else{
        rect(0,0,512,512,'#d1dae2')
        for(let j=0;j<6;j++)for(let k=0;k<14;k++){
          const x=k*36+5,y=j*79+24
          rect(x,y,32,66,'#1d2c3a');rect(x+2,y+2,28,56,'#455361')
          words(String.fromCharCode(65+(j*14+k)%26),x+7,y+36,18,'white')
        }
      }
      c.restore()
    }
  })
  const face=new T.MeshBasicMaterial({map})
  return (i,w,h,...pose)=>{
    const geo=new T.PlaneGeometry(w,h),uv=geo.attributes.uv
    for(let k=0;k<uv.count;k++)uv.setXY(k,(i%4+.008+.984*uv.getX(k))/4,(3-Math.floor(i/4)+.008+.984*uv.getY(k))/4)
    put(geo,face,...pose)
  }
}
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
  const face=fittings(put),orange=0xe2742e,pipe=0x5b687b,cloth=0xd8d5c7
  const monitor=new T.MeshBasicMaterial({map:canvasMap(768,480,c=>{
    c.fillStyle='#092438';c.fillRect(0,0,768,480)
    c.fillStyle='#17799e';c.fillRect(0,0,768,60)
    c.font='bold 30px sans-serif';c.fillStyle='#fff';c.fillText('轨道跟踪     /     TIANHE     +  410 km',26,42)
    for(let i=0;i<23;i++)for(let j=0;j<11;j++){
      c.fillStyle='#16526c';c.fillRect(22+32*i,80+32*j,30,30)
    }
    for(let i=0;i<720;i++){
      const y=240-126*Math.sin(i*.012)
      c.fillStyle='#ffca60';c.fillRect(22+i,y,4,5)
      c.fillStyle='#7bdcd0';c.fillRect(22+i,240-126*Math.sin(i*.012+1.7),3,4)
    }
    c.fillStyle='white';c.fillRect(367,337,19,19)
    c.fillText('遥测正常        7.67 km/s       41.5°',26,460)
  })})
  const wire=(m,r,...points)=>put(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),22,r,6,false),m,0,0,0)
  for(const side of [-1,1]){
    box(pipe,.08,3.28,18,side*1.74,0,-3)
    box(pipe,3.46,.08,18,0,side*1.61,-3)
    for(const h of [-1,1]){
      box(silver,.52,.54,18,side*1.49,h*1.37,-3,0,0,Math.PI/4)
      for(let j=0;j<3;j++){
        const x=side*(1.19+j*.064),y=h*(1.14-j*.054)
        rod([blue,white,pipe][j],.023,[x,y,6],[x,y,-12])
      }
    }
    for(let i=0;i<10;i++){
      const z=5-i*1.69
      const bay=i<2?0:i<5?1:2
      const bag=i===1&&side===1||i===3&&side>0||i===6&&side<0||i===9
      const laptop=side<0?i===2||i===8:i===4||i===6
      for(let j=0;j<3;j++){
        const y=(j-1)*.76
        for(let k=0;k<2;k++){
          const a=z+(k-.5)*.807
          box(white,.14,.738,.795,side*1.59,y,a)
          face(4*bay+(i+j+2*k+(side===1?1:0))%4,.783,.722,side*1.517,y,a,0,-side*half)
          for(const d of [-1,1])box(silver,.084,.037,.035,side*1.476,y+d*.095,a+.29)
          box(blue,.04,.224,.04,side*1.424,y,a+.29)
        }
        if(j===1){
          box(silver,.11,.235,.38,side*1.462,y+.095,z-.40)
          box(dark,.04,.20,.34,side*1.392,y+.095,z-.40)
          for(let k=0;k<4;k++){
            box(k===3?led:orange,.033,.029,.043,side*1.363,y+.155,z-.50+k*.068)
            cyl(silver,.02,.04,side*1.355,y+.058,z-.5+k*.068,0,0,half)
          }
        }
      }
      box(0xc7d3d9,2.16,.07,1.61,0,side*1.535,z)
      face(side>0?12:13,2.14,1.626,0,side*1.496,z,side*half)
      for(const h of [-1,1]){
        box(h>0?lit:blue,.158,.06,1.59,side*1.07,h*1.394,z,0,0,-side*h*.6)
        box(white,.115,.10,.065,side*1.19,h*1.15,z-.58)
        rod(blue,.023,[side*.88,h*1.356,z-.5],[side*.88,h*1.356,z+.5])
        for(const d of [-1,1])rod(silver,.025,[side*.88,h*1.355,z+d*.49],[side*.88,h*1.50,z+d*.49])
      }
      if(bag){
        for(let k=0;k<(i===3?2:1);k++){
          const y=-.78+k*.625
          pad(cloth,.39,.6,.80,.055,side*1.298,y,z)
          face(14,.63,.44,side*1.1,y,z,0,-side*half)
          face(14,.304,.38,side*1.30,y,z+.401)
          for(const a of [-1,1])box(white,.42,.61,.055,side*1.298,y,z+.265*a)
          box(blue,.032,.08,.38,side*1.081,y+.22,z)
        }
      }
      if(side<0&&i===3){
        // A clear growth chamber with seed trays and a blue inspection lamp.
        pad(white,.415,.77,1.18,.044,-1.303,-.23,z)
        box(0x17344b,.061,.56,1.03,-1.091,-.21,z)
        box(lit,.23,.034,1.03,-1.015,.065,z)
        for(const d of [-1,1])box(silver,.25,.61,.033,-1.01,-.216,z+d*.517)
        for(let j=0;j<5;j++){
          const a=z+(j-2)*.187
          cyl(blue,.079,.115,-.976,-.419,a)
          for(let k=0;k<4;k++){
            const t=k*1.571+j
            const tip=[-.977+Math.cos(t)*.05,-.175+.067*Math.sin(j*3+k),a+.07*Math.sin(t)]
            rod(0x6fa347,.007,[-.976,-.36,a],tip)
            put(new T.SphereGeometry(1,8,5).scale(.055,.014,.033),k%2?0x8ec85f:0x57ad69,...tip,0,t,.53)
          }
        }
        box(white,.258,.063,1.08,-1.01,-.51,z)
        box(blue,.026,.039,1.07,-.884,-.356,z)
      }
      if(laptop){
        const rot=-side*.83
        box(dark,.62,.423,.046,side*1.192,.102,z,0,rot)
        put(new T.PlaneGeometry(.58,.373),side>0?monitor:panel,side*1.173,.105,z+.019,0,rot)
        box(silver,.61,.034,.362,side*1.051,-.124,z+.13,0,rot)
        face(15,.551,.22,side*1.042,-.104,z+.131,-half,rot)
        wire(dark,.012,[side*1.29,-.12,z+.2],[side*1.305,-.38,z+.42],[side*1.22,-.48,z+.21],[side*1.397,.06,z-.42])
      }
      if(i%3!==0)for(let j=0;j<3;j++){
        wire([pipe,white,orange][j],.014,[side*1.32,1.07,z+.805],[side*(1.21+j*.05),.89-j*.08,z+.29],
          [side*(1.22+j*.06),.72-j*.084,z-.17],[side*1.45,.906-j*.074,z-.58])
      }
      if(i===2&&side>0||i===7&&side<0){
        // Service manifold, quick disconnects and restrained flexible hoses.
        pad(white,.19,.63,.88,.028,side*1.395,.20,z)
        for(let k=0;k<3;k++){
          const a=z+.235*(k-1)
          cyl(pipe,.085,.17,side*1.276,.26,a,0,0,half)
          cyl([blue,orange,silver][k],.078,.10,side*1.181,.26,a,0,0,half)
          wire(k===1?blue:cloth,.033,[side*1.13,.26,a],[side*1.03,.18,a],[side*1.07,-.33-k*.07,a-.18],[side*1.43,-.57,a-.22])
        }
      }
      if(i===7&&side<0){
        // Soft sleeping berth with sewn restraint webbing.
        pad(0x6184ab,.31,1.72,1.27,.117,-1.316,-.104,z)
        pad(white,.18,.38,.79,.08,-1.17,.467,z)
        for(let k=0;k<7;k++){
          pad(0xc5d1db,.18,.149,.83,.045,-1.15,.169-k*.157,z)
        }
        for(const d of [-1,1]){
          box(blue,.04,1.3,.062,-1.042,-.246,z+d*.313)
          box(orange,.039,.095,.113,-1.02,-.15,z+d*.313)
        }
      }
      if(i===4&&side<0||i===7&&side>0){
        // Folding work surface, sample canisters and retaining bands.
        pad(white,.55,.063,.98,.019,side*1.236,-.36,z)
        for(let j=0;j<4;j++){
          const a=z+(j-1.5)*.207
          cyl(silver,.074,.24,side*1.21,-.20,a)
          cyl(j%2?blue:orange,.078,.039,side*1.21,-.065,a)
          cyl(white,.075,.097,side*1.21,-.195,a)
        }
        rod(blue,.015,[side*1.103,-.17,z-.46],[side*1.103,-.17,z+.46])
      }
    }
  }
  for(const z of [5.68,-3.2,-11.6]){
    for(const d of [-1,1]){
      box(white,.64,3.2,.18,d*1.41,0,z)
      box(white,2.42,.57,.18,0,d*1.37,z)
    }
    for(let j=0;j<4;j++)put(new T.TorusGeometry(1.05+j*.075,.061,8,56),[blue,white,silver,white][j],0,0,z)
    for(let j=0;j<24;j++){
      const a=j*Math.PI/12,x=Math.cos(a),y=Math.sin(a)
      cyl(pipe,.035,.17,1.136*x,1.136*y,z+.063,half)
      cyl(white,.019,.025,1.136*x,1.136*y,z+.154,half)
      if(j%3===1){
        box(silver,.095,.139,.151,1.024*x,1.024*y,z+.071,0,0,a)
        box(orange,.058,.109,.074,1.017*x,1.017*y,z+.175,0,0,a)
      }
    }
    for(const d of [-1,1]){
      put(new T.TorusGeometry(.932,.028,6,19,.66),blue,0,0,z+.216,0,0,d===1?-.33:Math.PI-.33)
      for(const y of [-.297,.297])rod(silver,.022,[.89*d,y,z+.216],[1.06*d,y,z+.08])
      for(let j=0;j<3;j++)box(j===2?led:lit,.065,.09,.04,d*(1.07+j*.093),.74,z+.11)
    }
    put(new T.PlaneGeometry(1.13,.219),sign,0,1.285,z+.16)
  }
  cyl(silver,1.7,.08,0,0,-11.81,half)
  cyl(blue,.7,.09,0,0,-11.7,half)
  cyl(dark,.6,.1,0,0,-11.64,half)
  put(new T.PlaneGeometry(.78,.48),monitor,0,0,-11.565)
  for(let i=0;i<2;i++){
    // A pair of foot restraints ahead of the workstations.
    const z=i?-5.61:.54
    for(const side of [-1,1]){
      const x=side*.24
      box(pipe,.32,.078,.52,x,-1.442,z)
      wire(blue,.034,[x-.13,-1.4,z],[x-.12,-1.27,z],[x+.12,-1.27,z],[x+.13,-1.4,z])
    }
  }
  const interior=end()
  const status=new T.Mesh(new T.SphereGeometry(.014,8,6),led)
  interior.add(status)
  interior.userData.tick=t=>{
    const x=(t*.052%1)*720
    status.position.set((x-362)*.78/768,.126*Math.sin(x*.012),-11.549)
  }
  return interior
}

// Tall, austere Trisolaran observers: mirror-obsidian and brushed platinum
// silhouettes floating above the deck, with transparent electromagnetic
// thought-waves pulsing inside a sleek visor and a suspended quantum prism.
export function observer(tint,variant){
  const root=new T.Group(),{put,ball,cyl,rod,end}=parts()
  const chrome=new T.MeshStandardMaterial({color:0xdce8f2,roughness:.14,metalness:.88,side:T.DoubleSide})
  const obsidian=new T.MeshStandardMaterial({color:[0x0c1724,0x141728,0x111a26][variant],metalness:.78,roughness:.18,side:T.DoubleSide})
  const titanium=new T.MeshStandardMaterial({color:0x8fa3b8,metalness:.72,roughness:.28})
  const gold=new T.MeshStandardMaterial({color:0xd8b97c,metalness:.82,roughness:.22})
  const glow=new T.MeshBasicMaterial({color:tint})
  const pulse=new T.MeshBasicMaterial({color:tint,transparent:true,opacity:.48,blending:T.AdditiveBlending,depthWrite:false})
  function sweep(batch,material,points,radii){
    const curve=new T.CatmullRomCurve3(points.map(p=>V(...p)))
    const n=4*(radii.length-1),geo=new T.TubeGeometry(curve,n,1,10,false)
    const pos=geo.attributes.position,normal=geo.attributes.normal
    const centre=V(),v=V()
    for(let i=0;i<=n;i++){
      curve.getPointAt(i/n,centre)
      const k=Math.min(radii.length-2,Math.floor(i/4))
      const r=T.MathUtils.lerp(radii[k],radii[k+1],i/4-k)
      for(let j=i*11;j<i*11+11;j++){
        v.fromBufferAttribute(normal,j).multiplyScalar(r).add(centre)
        pos.setXYZ(j,v.x,v.y,v.z)
      }
    }
    geo.computeVertexNormals()
    batch.put(geo,material,0,0,0)
  }
  const body={put},arms=parts()
  function lathe(profile,m,sx=1,sz=.76){
    put(new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),40).scale(sx,1,sz),m,0,0,0)
  }
  // Slender, floating obsidian torso tapering to a magnetic suspension point
  lathe([[.002,.04],[.028,.075],[.062,.16],[.054,.29],[.046,.39],[.078,.46],[.056,.495],[.024,.515]],obsidian)
  // High architectural collar & mirror shoulder carapace
  lathe([[.034,.475],[.095,.46],[.106,.488],[.066,.525],[.036,.548],[.022,.56]],chrome,1.06,.78)
  // Vertical reflective rib fins & electromagnetic thought-channels along the torso
  for(const side of [-1,1]){
    for(const [k,mat,rad] of [[.14,chrome,.0032],[.36,gold,.0022],[.62,titanium,.0028]]){
      const rib=[.08,.18,.31,.42,.49].map(y=>{
        const r=.038+.048*Math.sin((y-.04)*5.1)
        const a=.18+k*1.15
        return [side*r*Math.sin(a),y,r*.78*Math.cos(a)]
      })
      sweep(body,mat,rib,[.0005,rad,rad,.0008])
    }
    const vein=[.12,.22,.33,.43,.48].map(y=>{
      const r=.041+.047*Math.sin((y-.04)*5.1)
      return [side*r*.38,y,r*.79]
    })
    sweep(body,glow,vein,[.0003,.0018,.0022,.0012,.0004])
    // Long, elegant articulated arms suspended forward in a ritual posture
    const shoulder=[side*.098,.462,-.005],elbow=[side*.136,.332,.038],wrist=[side*.076,.368,.168]
    sweep(body,obsidian,[shoulder,[side*.126,.398,.014],elbow],[.015,.019,.015,.011])
    ball(gold,.013,.013,.013,...elbow)
    sweep(arms,chrome,[elbow,[side*.118,.344,.106],wrist],[.011,.015,.013,.009,.008])
    sweep(arms,glow,[[side*.142,.344,.052],[side*.122,.356,.108],[side*.084,.376,.162]],[.0003,.0015,.0004])
    arms.ball(gold,.011,.01,.008,...wrist,0,-side*.45)
    // Three slender, elongated digits with luminous tips
    for(const k of [-1,0,1]){
      const thumb=k===-1,x=.064+.014*k,z=.182+.006*k
      const joints=[
        [side*x,.368,z-.008],[side*(x-.005),.374,z+.009],
        [side*(x-.012+.005*k),thumb?.39:.381,z+.026],
        [side*(x-.021+.007*k),thumb?.398:.395-.005*k,z+(thumb?.032:.046-.005*k*k)]
      ]
      sweep(arms,obsidian,joints,[.0038,.0042,.003,.0016])
      sweep(arms,chrome,joints.slice(0,3),[.0042,.0048,.0034])
      arms.ball(glow,.0028,.0032,.0028,...joints[3])
    }
  }
  // Core sternum electromagnetic resonator
  put(new T.OctahedronGeometry(.016,0),glow,0,.432,.064)
  put(new T.TorusGeometry(.032,.0018,6,32),gold,0,.432,.061)
  // Levitation rings under the tapered base
  const levRings=[]
  for(let i=0;i<2;i++){
    const r=new T.Mesh(new T.TorusGeometry(.052+i*.028,.0022,6,48),i?pulse:glow)
    r.rotation.x=Math.PI/2;r.position.y=.026-i*.016
    root.add(r);levRings.push(r)
  }
  const forearms=arms.end(),gesture=new T.Group()
  gesture.position.set(0,.332,.038)
  forearms.position.copy(gesture.position).negate()
  gesture.add(forearms);root.add(gesture)
  // Floating multi-ring quantum prism between the hands
  const signal=new T.Group()
  signal.position.set(0,.415,.225).sub(gesture.position)
  const prismCore=new T.Mesh(new T.OctahedronGeometry(.017,0),glow)
  const prismRingA=new T.Mesh(new T.TorusGeometry(.034,.0016,6,36),gold)
  const prismRingB=new T.Mesh(new T.TorusGeometry(.044,.0013,6,36),pulse)
  prismRingB.rotation.x=Math.PI/2.4
  signal.add(prismCore,prismRingA,prismRingB)
  gesture.add(signal)
  root.add(end())
  // Sleek, elongated mirror-helm head with luminous thought-wave bands & floating halo
  const head=parts()
  head.ball(chrome,.051,.086,.058,0,.012,0)
  head.ball(obsidian,.044,.068,.038,0,.008,.031)
  for(const side of [-1,1]){
    for(let j=0;j<3;j++){
      const pts=[.006,.016,.027,.036].map((x,i)=>{
        const y=.014+.005*i-.011*j
        return [side*x,y,.032+.038*Math.sqrt(Math.max(.02,1-(x/.046)**2-((y-.008)/.068)**2))]
      })
      sweep(head,glow,pts,[.0003,j===0?.0024:.0012,.0008,.0002])
    }
  }
  // Minimalist vertical brow sensor & floating orbital halo behind the head
  head.ball(gold,.004,.028,.006,0,.066,.042)
  head.ball(glow,.0022,.018,.004,0,.065,.047)
  const crown=new T.Mesh(new T.TorusGeometry(.082,.0022,6,48),gold)
  crown.position.set(0,.032,-.024);crown.rotation.x=.32
  const face=head.end()
  face.add(crown)
  face.position.y=.575
  root.add(face)
  const glowColor=new T.Color(tint)
  root.userData.animate=(t,progress)=>{
    const phase=t*.78+variant*2.1
    root.position.y=-.46+.018*Math.sin(phase)+.065*progress
    gesture.rotation.x=-.08*Math.sin(phase)-.44*progress
    prismCore.rotation.set(phase*1.3,phase*2.1,0)
    prismRingA.rotation.set(phase*1.6,phase*.9,0)
    prismRingB.rotation.set(-phase*1.1,phase*1.8,0)
    signal.position.y=.083+.012*Math.sin(phase*2)+.03*progress
    signal.scale.setScalar(1+.45*progress)
    face.rotation.set(.12-.48*progress+.02*Math.sin(phase),.09*Math.sin(phase*.45),0)
    crown.rotation.z=t*.35+variant
    for(let i=0;i<levRings.length;i++){
      levRings[i].scale.setScalar(1+.08*Math.sin(phase*2+i)+.25*progress)
    }
    glow.color.copy(glowColor).multiplyScalar(.85+.18*Math.sin(phase*1.5)+progress*1.1)
  }
  return root
}
