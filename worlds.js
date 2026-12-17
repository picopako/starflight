import * as T from 'three'
import {V,LY,AU,byId} from './universe.js'
import {canvasMap,station,suit,voyager} from './models.js'

const loader=new T.TextureLoader(), textures=new Map()
function texture(key){
  if(!textures.has(key)){
    const t=loader.load('./maps/'+key)
    t.colorSpace=T.SRGBColorSpace
    t.wrapS=T.RepeatWrapping
    t.anisotropy=4
    textures.set(key,t)
  }
  return textures.get(key)
}
const map=id=>texture('2k_'+id+'.jpg')
const sphere=new T.SphereGeometry(1,112,72)
const plane=new T.PlaneGeometry(2,2)
const add={transparent:true,depthWrite:false,blending:T.AdditiveBlending}
const time={value:0}
function mesh(parent,geo,m){
  const obj=new T.Mesh(geo,m)
  parent.add(obj)
  return obj
}
const vertex=`
varying vec2 vUv;
varying vec3 N,E;
void main(){
  vUv=uv;
  vec4 world=modelMatrix*vec4(position,1.);
  N=normalize(mat3(modelMatrix)*normal);
  E=cameraPosition-world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`
function shader(uniforms,body,options={}){
  return new T.ShaderMaterial({uniforms:{time,...uniforms},vertexShader:vertex,fragmentShader:`
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${body}
  `,...options})
}
const radial=canvasMap(256,256,c=>{
  const g=c.createRadialGradient(128,128,0,128,128,128)
  ;[ [0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0] ].forEach(([x,a])=>g.addColorStop(x,'rgba(255,255,255,'+a+')'))
  c.fillStyle=g;c.fillRect(0,0,256,256)
})
function glow(parent,color,size,strength=1){
  const g=new T.Sprite(new T.SpriteMaterial({...add,map:radial,color,opacity:strength}))
  g.scale.setScalar(size);parent.add(g)
  return g
}
function random(seed=837){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}
function points(parent,pos,col,size){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  const dots=new T.Points(geo,new T.PointsMaterial({...add,vertexColors:true,map:radial,size,sizeAttenuation:false}))
  parent.add(dots)
  return dots
}

function sky(scene){
  scene.background=new T.Color(0x020510)
  const sky=new T.Group()
  scene.add(sky)
  const dome=mesh(sky,sphere,new T.MeshBasicMaterial({map:map('stars_milky_way'),side:T.BackSide,depthWrite:false,color:0xabbffb}))
  dome.scale.setScalar(4900);dome.rotation.set(.16,1.1,-.48)
  dome.renderOrder=-100
  const rand=random(), pos=[],col=[]
  for(let i=0;i<17500;i++){
    pos.push(...V().setFromSphericalCoords(4250,Math.acos(2*rand()-1),rand()*6.283))
    let b=.15+Math.pow(rand(),6)*1.8
    col.push(b*(.55+rand()*.55),b*.85,b*(.65+rand()*.8))
  }
  points(sky,pos,col,3.25)
  points(sky,pos.slice(0,651),col.slice(0,651),7)
  for(const [key,x,y,z,w,h,alpha] of [['eso1208a',-.43,.31,-1,1.17,.78,.32],['heic0910e',.8,.15,.7,.75,.5,.6],['heic0515a',-.98,-.4,.35,.65,.65,.4]]){
    const cloud=mesh(sky,plane,shader({pic:{value:texture(key+'.jpg')},opacity:{value:alpha}},`
      uniform sampler2D pic;
      uniform float opacity;
      void main(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,add))
    cloud.position.set(x,y,z).setLength(3000);cloud.lookAt(0,0,0);cloud.scale.set(w*3000,h*3000,1)
    cloud.renderOrder=-4
  }
  return sky
}

function planet(g,b,mobile){
  const {id}=b,earth=id==='earth'
  const tint={haumea:0xffedd7,eris:0xe2edff,makemake:0xf4ab84,titan:0xffbb60}
  let day
  if(earth)day=mobile?map('earth_daymap'):texture('8k_earth_daymap.jpg')
  else if(['io','europa','ganymede','callisto','ceres','titan','pluto'].includes(id))day=texture(id+'.webp')
  else day=map(({venus:'venus_atmosphere',haumea:'moon',makemake:'mercury',eris:'moon'})[id]||id)
  const m=shader({day:{value:day},night:{value:earth?map('earth_nightmap'):null},clouds:{value:earth?(mobile?map('earth_clouds'):texture('clouds.webp')):null},
    tint:{value:new T.Color(tint[id]||0xffffff)},earth:{value:earth},saturn:{value:id==='saturn'}},`
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn;
    uniform vec3 tint;
    void main(){
      vec3 n=normalize(N),eye=normalize(E);
      vec3 light=normalize(vec3(-.83,.6,.52));
      float sun=dot(n,light);
      float fresnel=1.-max(0.,dot(n,eye));
      vec2 uv=vUv;

      vec3 albedo=texture2D(day,uv).rgb*tint;
      vec3 atmosphere=vec3(0.);
      if(earth){
        vec2 wind=vec2(time*.00031,0.);
        float cloud=texture2D(clouds,uv+wind).r;
        float shadow=texture2D(clouds,uv+wind+vec2(-.0007,.0008)).r;
        albedo=albedo*vec3(.85,1.17,1.5)*(1.-.38*shadow);
        float ocean=smoothstep(.01,.09,albedo.b-albedo.r);
        float spec=pow(max(0.,dot(reflect(-light,n),eye)),48.);
        albedo+=ocean*spec*vec3(.82,.88,.93);
        albedo=mix(albedo,vec3(1.03),min(1.,cloud*1.18));
        atmosphere+=vec3(.035,.24,.64)*pow(fresnel,2.8)+vec3(.52,1.32,1.75)*pow(fresnel,13.);
        atmosphere*=smoothstep(-.42,.32,sun);
        atmosphere+=texture2D(night,uv).rgb*(1.-smoothstep(-.27,.1,sun))*1.6;
      }else{
        atmosphere=vec3(.08,.12,.2)*pow(fresnel,4.)*max(0.,sun);
      }
      if(saturn){
        vec3 axis=normalize(vec3(-.18,.92,.34));
        float d=-dot(n,axis)/dot(light,axis);
        float r=length(n+light*d);
        if(d>0.&&r>1.23&&r<2.26)sun*=.36;
      }
      vec3 lit=albedo*(vec3(.023,.033,.057)+1.32*pow(max(0.,sun),.73))+atmosphere;
      gl_FragColor=vec4(lit,1.);
      #include <colorspace_fragment>
    }`)
  g.userData.maps=[day,m.uniforms.night.value,m.uniforms.clouds.value].filter(Boolean)
  const body=mesh(g,sphere,m)
  body.rotation.y=({earth:-.72,jupiter:-.74,mars:-1.1,pluto:2.31})[id]??.75
  if(id==='haumea')body.scale.set(1.38,.65,.84)
  if(earth){
    body.rotation.x=1.03
    const shell=mesh(g,sphere,shader({},`
      void main(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...add,side:T.BackSide}))
    shell.scale.setScalar(1.021)
  }
  if(['saturn','uranus','haumea'].includes(id)){
    const wide=id==='saturn', r=wide?1.18:1.72, R=wide?2.3:1.86
    const geo=new T.RingGeometry(r,R,240,1),pos=geo.attributes.position
    for(let i=0;i<pos.count;i++)geo.attributes.uv.setXY(i,(Math.hypot(pos.getX(i),pos.getY(i))-r)/(R-r),.5)
    const ring=mesh(g,geo,shader({rings:{value:texture('2k_saturn_ring_alpha.png')},strength:{value:wide?1:.42}},`
      uniform sampler2D rings;
      uniform float strength; uniform mat4 modelMatrix;
      void main(){
        vec4 c=texture2D(rings,vUv);
        vec3 pos=cameraPosition-E;
        vec3 l=normalize(vec3(-.83,.6,.52));
        vec3 p=(pos-modelMatrix[3].xyz)/length(modelMatrix[0].xyz);
        float shadow=dot(p,l)<0.?smoothstep(.92,1.04,length(cross(p,l))):1.;
        gl_FragColor=vec4(c.rgb*1.45*(.2+.8*shadow),c.a*strength);
        #include <colorspace_fragment>
      }`,{transparent:true,side:T.DoubleSide,depthWrite:false}))
    ring.rotation.x=-1.24
    g.rotation.z=id==='uranus'?1.33:.2
  }
  const start=body.rotation.y
  g.userData.tick=t=>{body.rotation.y=start+t*(earth?.00042:.004)}
}

function star(g,b){
  const color=({alpha:0xffe0b2,beta:0xff8541,proxima:0xff3c12,sirius:0x9accff,vega:0x9fc6ff})[b.id]||0xff7618
  glow(g,color,6.2,1.3)
  const glare=glow(g,0xffdfac,36,.62)
  const face=mesh(g,sphere,shader({pic:{value:map('sun')},tint:{value:new T.Color(color)}},`
    uniform sampler2D pic;
    uniform vec3 tint;
    float spot(vec2 uv,vec2 xy,float r){
      float f=length((uv-xy)*vec2(1.85,1.))/r;
      return smoothstep(.24,1.,f);
    }
    void main(){
      float noise=texture2D(pic,vUv*vec2(3.,1.)+vec2(.002*time,0.)).r;
      float v=texture2D(pic,vUv+.002*vec2(noise,sin(time*.4))).r;
      vec2 p=vUv+noise*.003;
      float s=spot(p,vec2(.28,.58),.016)*spot(p,vec2(.289,.566),.009)*spot(p,vec2(.184,.42),.012)*spot(p,vec2(.178,.429),.006);
      vec3 c=tint*(.15+1.4*v*v)+vec3(.58,.29,.076)*pow(v,6.)+vec3(.23,.037,.018)*noise;
      c/=1.+.65*max(0.,max(c.g,c.b)-.68);
      gl_FragColor=vec4(c*(.024+.976*s),1.);
      #include <colorspace_fragment>
    }`))
  const rand=random(),flares=[]
  for(let i=0;i<13;i++){
    const a=i*2.4
    const amp=.04+rand()*.18
    const path=[]
    for(let j=0;j<=20;j++){
      const v=j/20,u=a+(v-.5)*amp*1.4,r=.984+Math.sin(Math.PI*v)*amp
      path.push(V(Math.cos(u)*r,Math.sin(u)*r,.025*Math.sin(v*5)))
    }
    const loop=mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(path),24,.002+rand()*.004,5),new T.MeshBasicMaterial({...add,color}))
    const light=glow(g,color,amp*4)
    light.position.copy(path[6])
    flares.push([loop,light])
  }
  g.userData.tick=t=>{
    const near=b.d<b.r*38
    glare.visible=!near
    face.rotation.y=t*.009
    flares.forEach(([arc,light],i)=>{
      arc.visible=light.visible=near
      if(!near)return
      arc.material.opacity=.62+.32*Math.cos(i+t*1.2)
      light.material.opacity=.3+1.7*Math.pow(.5+.5*Math.sin(t*1.7+i*9),8)
    })
  }
}

function blackHole(g){
  // Screen-facing gravitational lens with two views of the far side of the disk.
  const disk=mesh(g,plane,shader({noise:{value:map('sun')},sky:{value:map('stars_milky_way')}},`
    uniform sampler2D noise,sky;
    float bands(float r,float a){
      float n=texture2D(noise,vec2(a*.08-time*.03,fract(r*.14))).r;
      return .46+.33*sin(98.*r+3.*n+sin(5.*a-time))+.21*cos(r*153.+time+n)+.36*n;
    }
    void main(){
      vec2 p=(vUv-.5)*10.;
      p=mat2(.989,.148,-.148,.989)*p;
      float r=length(p), a=atan(p.y,p.x);
      float ring=abs(r-1.);
      float warp=1.-1.08/max(.01,r*r);
      vec3 bg=texture2D(sky,fract(.5+p*.145*warp)).rgb;
      vec3 c=bg*3.+vec3(.21,.105,.045)*exp(-ring*2.);
      float doppler=clamp(1.-p.x*.22,.14,1.6);
      float lensed=length(vec2(p.x*.61,p.y*(p.y>0.?1.:1.55)));
      float arc=(lensed-1.)*1.85+1.;
      float diskR=length(vec2(p.x,(p.y+.16/max(.8,r)) * 7.6));
      float back=smoothstep(.0,.2,abs(p.y))*smoothstep(.94,1.05,r)*exp(-max(0.,arc-1.)*2.6)*smoothstep(.93,1.,arc);
      float front=smoothstep(1.13,1.32,diskR)*exp(-max(0.,diskR-1.45)*.81)*(1.-smoothstep(-.1,.04,p.y)*(1.-smoothstep(.82,1.02,r)));
      vec3 gold=vec3(1.,.43,.119);
      float band=back*bands(arc,a)*1.45+front*bands(diskR,a);
      float power=doppler*(band*2.55+.16*exp(-abs(p.y)*3.));
      c*=smoothstep(.98,1.,r);
      c+=gold*power+vec3(.48,.61,.77)*pow(max(0.,power*.52),3.);
      c+=vec3(1.,.69,.38)*(.044/(ring+.014))*smoothstep(.94,1.,r);
      gl_FragColor=vec4(c,1.-smoothstep(3.35,5.,r));
      #include <colorspace_fragment>
    }`,{transparent:true}))
  disk.scale.setScalar(5)
  g.userData.tick=()=>disk.lookAt(0,0,0)
}

function galaxy(g,b){
  const rand=random(369),pos=[],cols=[]
  if(b.id==='milky'){
    for(let i=0;i<54000;i++){
      const r=rand()**.84
      const a=i%4*Math.PI/2+(r-.52)*5.6+(rand()+rand()-1)*(.57+.22/r)+.085*Math.sin(48*r+i%4)
      const h=(rand()+rand()-1)*(.046+.2*Math.exp(-12*r))
      pos.push(r*Math.cos(a),r*Math.sin(a),h)
      const c=new T.Color(r<.21?0xffdfa5:rand()<.09?0xff7799:rand()<.33?0xcfeaff:0x799ffa)
      cols.push(...c.multiplyScalar(.35+rand()*.8))
    }
    points(g,pos,cols,3.3)
    points(g,pos.slice(0,21000),cols.slice(0,21000),17).material.opacity=.085
    glow(g,0xffd6a2,.79,1.45);glow(g,0xffeda8,.24,1.3)
    const pin=glow(g,0xffb145,.092,2)
    pin.position.x=.52
    g.rotation.x=-.58
    return
  }
  const pic=texture(b.id+'.jpg')
  const photo=mesh(g,plane,shader({pic:{value:pic},andromeda:{value:b.id==='m31'}},`
    uniform sampler2D pic;
    uniform bool andromeda;
    void main(){
      vec2 p=abs(vUv*2.-1.);
      float alpha=1.-smoothstep(.70,1.,max(p.x,p.y));
      vec2 q=2.*vUv-1.;
      if(andromeda)alpha*=1.-smoothstep(.2,.49,abs(q.x*.83+q.y*.56));
      gl_FragColor=vec4(texture2D(pic,vUv).rgb*1.55,alpha);
      #include <colorspace_fragment>
    }`,{...add,side:T.DoubleSide}))
  const ratio=({m31:1,heic0506a:.694,heic0602a:.782,opo0328a:.56})[b.id]
  photo.scale.set(1.32,1.32*ratio,1)
  // Place a second, volumetric layer of stars sampled from the actual observation.
  const build=()=>{
    const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
    c.canvas.width=c.canvas.height=256
    c.drawImage(pic.image,0,0,256,256)
    const pixels=c.getImageData(0,0,256,256).data
    for(let i=0;i<54000;i++){
      const u=rand(),v=rand(),k=4*((u*256|0)+(v*256|0)*256)
      if((b.id==='m31'&&Math.abs((u-.5)*.83-(v-.5)*.56)>.19)||pixels[k+1]<rand()*265+15) continue
      pos.push((u-.5)*2.64,(.5-v)*2.64*ratio,(rand()+rand()-1)*.14)
      cols.push(pixels[k]/255,pixels[k+1]/255,pixels[k+2]/220)
    }
    points(g,pos,cols,3.2).material.opacity=.75
  }
  if(pic.image)build()
  else pic.onUpdate=()=>{pic.onUpdate=null;build()}
}

function belt(g){
  const rand=random()
  const rock=new T.IcosahedronGeometry(1,1),p=rock.attributes.position
  for(let i=0;i<p.count;i++){
    const v=V().fromBufferAttribute(p,i)
    v.multiplyScalar(1+.19*Math.sin(v.x*7+v.y*14-v.z*6));p.setXYZ(i,...v)
  }
  rock.computeVertexNormals()
  const field=new T.InstancedMesh(rock,new T.MeshStandardMaterial({color:0xbfad9b,flatShading:true}),1100)
  const o=new T.Object3D()
  for(let i=0;i<field.count;i++){
    const size=.008+.14*rand()**5
    o.position.set(rand()*14-7,rand()*2-1,rand()*13-9)
    o.rotation.set(rand()*6,rand()*6,rand()*6)
    o.scale.set(size,size*(.4+rand()*.6),size*.81);o.updateMatrix()
    field.setMatrixAt(i,o.matrix)
  }
  g.add(field)
  g.rotation.z=.24
  g.userData.tick=t=>field.rotation.y=t*.014
}
function laboratory(g){
  const jade=new T.MeshStandardMaterial({color:0x284953,metalness:.63})
  const light=new T.MeshBasicMaterial({color:0x60fff2}),purple=new T.MeshBasicMaterial({color:0xc2a6ff})
  mesh(g,new T.CylinderGeometry(1.36,1,.11,8),jade).position.y=-.55
  for(const r of [.34,.42,1.28]){
    const band=mesh(g,new T.TorusGeometry(r,.006,6,72),light)
    band.rotation.x=Math.PI/2;band.position.y=-.488
  }
  for(let i=-1;i<=1;i++){
    const x=i*.73,z=i===0?-.68:.12
    const alien=new T.Group();g.add(alien);alien.position.set(x,-.49,z);alien.rotation.y=-i*1.4
    const robe=mesh(alien,new T.ConeGeometry(.139,.53,6),jade)
    robe.position.y=.25
    const head=mesh(alien,new T.OctahedronGeometry(.124,1),purple)
    head.position.y=.51;head.scale.y=1.65
    for(let j=-1;j<=1;j++){
      mesh(alien,new T.SphereGeometry(.025,8,6),light).position.set(j*.061,.5+Math.abs(j)*.032,.113)
      const arm=mesh(alien,new T.CylinderGeometry(.007,.019,.25,5),light)
      arm.position.set(j*.1,.29,.1);arm.rotation.x=1.15;arm.rotation.z=j*.55
    }
  }
  const deck=mesh(g,new T.CylinderGeometry(.29,.36,.15,8),jade)
  deck.position.y=-.41
  const beam=mesh(g,new T.CylinderGeometry(.07,.26,.49,32,1,true),new T.MeshBasicMaterial({...add,color:0x36ffff,opacity:.1}))
  beam.position.y=-.095
  const orbit=new T.Group()
  g.add(orbit);orbit.position.y=.16
  for(let i=0;i<3;i++){
    const axis=mesh(orbit,new T.TorusGeometry(.28,.002,4,56),i?light:purple)
    axis.rotation.set(i*1.18,.8+i*.66,0)
    mesh(axis,new T.SphereGeometry(.018,10,8),purple).position.x=.28
  }
  const orb=mesh(g,new T.IcosahedronGeometry(.1,2),light)
  orb.position.y=.16
  glow(orb,0x7afafa,.75)
  const lattice=mesh(orb,new T.IcosahedronGeometry(.19,1),new T.MeshBasicMaterial({...add,color:0x56fcec,wireframe:true}))
  const grid=mesh(g,new T.PlaneGeometry(1.36,1.35,48,48),shader({},`
    void main(){
      vec2 p=vUv*26.;
      vec2 f=abs(fract(p)-.5);
      vec2 cell=floor(p);
      float parity=step(.5,fract(sin(dot(cell,vec2(13.13,87.93)))*4375.));
      float trace=abs(mix(f.x,f.y,parity)-.21);
      float l=step(.47,max(f.x,f.y))+.9*(1.-smoothstep(.02,.065,trace))+.7*step(length(f-.21),.115);
      gl_FragColor=vec4(.15,.84,1.,.08+l*.61*(.6+.4*sin(time+p.y*.49)));
    }`,{...add,side:T.DoubleSide}))
  grid.position.y=.31
  g.userData.tick=t=>{
    const progress=Math.min(1,Math.max(0,(t-(g.userData.start??Infinity))/3))
    orbit.rotation.y=t*.62;orbit.rotation.z=t*.19
    orbit.visible=progress<.64
    orb.rotation.y=t*.5;lattice.rotation.x=t
    orb.scale.setScalar(1-progress*.965)
    grid.visible=progress>0
    grid.scale.set(Math.min(1,progress*2),Math.max(.003,progress*2-1),1)
    grid.rotation.y=.39*Math.sin(t*.52)
  }
}

export function createWorld(scene,camera,mobile){
  const dome=sky(scene)
  const sun=new T.DirectionalLight(0xfff2dc,3.45)
  sun.position.set(-4,6,4)
  const rim=new T.DirectionalLight(0x88baff,2)
  rim.position.set(3,-4,-1)
  scene.add(new T.HemisphereLight(0xcddfff,0x5f7bab,1.17),sun,rim,camera)
  const pilot=suit()
  camera.add(pilot)
  pilot.scale.setScalar(.58)
  const jets=[-1,1].map(side=>{
    const jet=glow(pilot,0x45ceff,.5,1)
    jet.position.set(side*.3,-.34,.26)
    return jet
  })
  const streaks=new T.BufferGeometry(), speeds=new Float32Array(180*6)
  streaks.setAttribute('position',new T.BufferAttribute(speeds,3).setUsage(T.DynamicDrawUsage))
  const trails=new T.LineSegments(streaks,new T.LineBasicMaterial({...add,color:0x99ceff,opacity:.4}))
  trails.frustumCulled=false
  camera.add(trails)
  const macro=new T.Group()
  scene.add(macro)
  const rand=random(),pos=[],col=[]
  for(let i=0;i<4600;i++){
    const a=6.28*rand(),r=2.1+1.18*rand()
    pos.push(Math.cos(a)*r,(rand()-.5)*.26,Math.sin(a)*r);col.push(.7,.55,.45)
  }
  points(macro,pos,col,2.7)
  function load(b){
    const g=new T.Group()
    if(b.id==='station')g.add(station())
    else if(b.id==='voyager')g.add(voyager(texture('record.jpg')))
    else if(b.id==='tri')laboratory(g)
    else if(b.id==='hole')blackHole(g)
    else if(b.id==='belt')belt(g)
    else if(b.section===4)galaxy(g,b)
    else if(b.kind==='恒星')star(g,b)
    else planet(g,b,mobile)
    b.obj=g;scene.add(g)
  }
  // Release GPU copies after leaving a planet. Reuse the browser-cached image on return.
  const resident=new Map()
  function draw(b,t){
    let {d,r,id}=b
    const visible=(r/d>.0012 || (b.kind==='恒星'&&r/d>.00014)) && !(id==='milky'&&d<r*.06)
    if((b.section===4&&id!=='hole'&&r/d<.074)||!visible){if(b.obj)b.obj.visible=false;return}
    if(!b.obj)load(b)
    const g=b.obj
    g.visible=true
    if(g.userData.maps)for(const map of g.userData.maps)resident.set(map,t)
    // Preserve angular size and metre-scale parallax. Keep planetary depth in the GPU's useful range.
    const scale=Math.min(1000,(1250+14*Math.log1p(d))/Math.max(d,r))
    g.position.copy(b.delta).multiplyScalar(scale)
    g.scale.setScalar(scale*(id==='station'||id==='voyager'?.001:r))
    g.userData.tick?.(t)
  }
  return {draw,load,update(t,xr,thrust,warp){
    trails.visible=!xr&&warp>.01
    if(trails.visible){
      trails.material.opacity=warp*.48
      for(let i=0;i<180;i++){
        const a=i*2.4,len=(i*.61803+t*1.28)%1
        for(let k=0;k<2;k++){
          const radius=.21+(len+k*.1*warp)**2*.99,j=i*6+k*3
          speeds[j]=Math.cos(a)*radius
          speeds[j+1]=Math.sin(a)*radius*.79
          speeds[j+2]=-1
        }
      }
      streaks.attributes.position.needsUpdate=true
    }
    for(const [map,last] of resident){
      if(t-last>(mobile?4:12)){
        map.dispose()
        resident.delete(map)
      }
    }
    time.value=t
    const d=byId.sun.d/AU
    dome.visible=byId.sun.d<LY*90000
    macro.visible=d>1.65&&d<52
    if(macro.visible){
      macro.scale.setScalar(1200/Math.max(d,4))
      macro.position.copy(byId.sun.delta).multiplyScalar(macro.scale.x/AU)
    }
    const ratio=Math.min(1,camera.aspect/1.26)
    pilot.position.set(-1.42*camera.aspect,-.644+.026*Math.sin(t*1.4),-3.6)
    pilot.scale.setScalar(.58*ratio)
    pilot.rotation.set(-.35-thrust*.44,.6,-.32+.045*Math.sin(t*.97))
    pilot.visible=!xr&&camera.userData.suit
    jets.forEach(j=>{j.scale.set(.38,.52+thrust*.82,1);j.material.opacity=.72+thrust*.95})
  }}
}
