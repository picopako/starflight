import {t as translate} from './locales.js'
import {lightPaths,lensShader} from './blackhole.js'
import {weather,auroras,prominences} from './activity.js'
import {asteroidBelt,ringField} from './rocks.js'
import {solarDepth} from './depth.js'
import {clock,landmarks,planets,apparentScale,stationFrame,galaxyFrames} from './orbits.js'
import * as T from 'three'
import {V,LY,orbitScale,byId,catalog} from './universe.js'
import {reflect} from './environment.js'
import {solid} from './flight.js'
import {canvasMap,station,suit,voyager,cabinSuit,cabin,observer} from './models.js'

let anisotropy=4
const loader=new T.TextureLoader(), textures=new Map()
// Keep faraway planets cheap and give nearby ones a surface while large maps stream in.
const previews={
  '8k_earth_daymap.jpg':'earth_daymap','4k_earth_daymap.jpg':'earth_daymap','2k_earth_daymap.jpg':'earth_daymap',
  'clouds.webp':'earth_clouds','2k_earth_clouds.jpg':'earth_clouds',
  '2k_moon.jpg':'moon','jupiter-opal.jpg':'jupiter','sun-detail.jpg':'sun'
}
const upgrades=new Map()
function sharpen(maps){
  for(const t of maps||[])upgrades.get(t)?.()
}
function texture(key){
  if(!textures.has(key)){
    const small=previews[key],url='./maps/'+key
    const t=small?new T.Texture():loader.load(url)
    if(small){
      let requested=false,ready=false
      const install=image=>{
        if(t.image)t.dispose()
        t.image=image
        t.needsUpdate=true
      }
      const upgrade=()=>{
        requested=true
        if(!ready)return
        upgrades.delete(t)
        const image=new Image()
        image.fetchPriority='low'
        image.onload=()=>install(image)
        image.src=url
      }
      upgrades.set(t,upgrade)
      const preview=new Image()
      preview.fetchPriority='high'
      preview.onload=()=>{install(preview);ready=true;if(requested)upgrade()}
      preview.onerror=()=>{ready=true;upgrade()}
      preview.src='./maps/preview/'+small+'.webp'
    }
    t.colorSpace=T.SRGBColorSpace
    t.wrapS=T.RepeatWrapping
    t.anisotropy=anisotropy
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
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;
varying vec3 N,E;
void main(){
  vUv=uv;
  vec4 world=modelMatrix*vec4(position,1.);
  N=normalize(mat3(modelMatrix)*normal);
  E=cameraPosition-world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
  #include <logdepthbuf_vertex>
}`
function shader(uniforms,body,options={}){
  return new T.ShaderMaterial({uniforms:{time,...uniforms},vertexShader:vertex,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${body}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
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

// Large soft sprites cost fill rate. Cheaper tiers draw fewer of them, each
// proportionally brighter, so the total light stays the same.
function haze(parent,pos,col,count,size,quality){
  const n=Math.round(count*quality.haze)*3
  return points(parent,pos.slice(0,n),col.slice(0,n).map(x=>x/quality.haze),size)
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
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,add))
    cloud.position.set(x,y,z).setLength(3000);cloud.lookAt(0,0,0);cloud.scale.set(w*3000,h*3000,1)
    cloud.renderOrder=-4
  }
  // Composite the sky first. No sky layer can blend over an opaque foreground.
  sky.renderOrder=-100
  sky.traverse(obj=>{
    if(!obj.material)return
    obj.material.transparent=false
    obj.material.depthTest=false
    obj.material.depthWrite=false
  })
  return sky
}

// Level-of-detail shading in sphere space keeps the fine patterns continuous at the seam.
const terrain=`
  float hash3(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);
  }
  float rockNoise(vec3 p){
    vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    vec3 e=vec3(1,0,0);
    return mix(mix(mix(hash3(i),hash3(i+e),f.x),mix(hash3(i+e.yxy),hash3(i+e+e.yxy),f.x),f.y),
      mix(mix(hash3(i+e.yyx),hash3(i+e+e.yyx),f.x),mix(hash3(i+e.yzz+vec3(0,1,1)),hash3(i+1.),f.x),f.y),f.z);
  }
  float turbulence(vec3 q){
    return .52*rockNoise(q)+.27*rockNoise(2.37*q)+.14*rockNoise(5.2*q)+.07*rockNoise(q*15.);
  }
  float crater(vec2 p){
    p+=vec2(.27*sin(p.y*1.7),.34*sin(p.x*1.9));
    vec2 cell=floor(p),s=fract(p)-.5;
    float seed=hash3(vec3(cell,13));
    s+=vec2(seed-.5,hash3(vec3(cell,4))-.5)*.26;
    float d=length(s)/(.075+.226*seed);
    float rim=1.-smoothstep(.01,.21,abs(d-.91));
    return step(.32,hash3(vec3(cell,1)))*(rim*(.31-s.x*1.6)+(1.-smoothstep(.50,.96,d))*(-.29+2.8*s.x));
  }
`
// Limb colour of each atmosphere. Airless worlds are absent, so their edge
// falls straight to black as it does in spacecraft photographs.
const air={
  mars:[.40,.23,.13],venus:[.62,.50,.27],titan:[.85,.47,.12],uranus:[.16,.44,.50],
  neptune:[.10,.24,.68],pluto:[.05,.11,.22],saturn:[.27,.22,.13]
}
const cratered=['moon','mercury','callisto'],rocky=['mars','ganymede','pluto','ceres','eris','makemake','haumea']
const lunarRadius=.132
function orbitLines(parent){
  const vertices=[]
  for(const id of planets){
    const path=byId[id].orbit,rad=Math.hypot(path.offset.x,path.offset.z)/orbitScale
    for(let i=0;i<192;i++)for(const k of [i,i+1]){
      const a=k*Math.PI/96
      vertices.push(rad*Math.cos(a),path.offset.y/orbitScale,rad*Math.sin(a))
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  const lines=new T.LineSegments(geo,new T.LineBasicMaterial({color:0x80c3ed,transparent:true,opacity:.43,depthWrite:false}))
  parent.add(lines)
  const orbit=new T.RingGeometry(.991,1.01,128)
  const moon=new T.Mesh(orbit,new T.MeshBasicMaterial({side:T.DoubleSide,color:0xafdef4,transparent:true,opacity:.56,depthWrite:false}))
  moon.rotation.x=-Math.PI/2
  parent.add(moon)
  return moon
}
function planet(g,b,quality){
  const {id}=b,earth=id==='earth'
  const tint={haumea:0xffedd7,eris:0xe2edff,makemake:0xf4ab84,titan:0xffbb60}
  let day
  if(id==='tris')day=map('mercury')
  else if(id==='jupiter')day=texture('jupiter-opal.jpg')
  else if(earth)day=texture(quality.earth)
  else if(['io','europa','ganymede','callisto','ceres','titan','pluto'].includes(id))day=texture(id+'.webp')
  else day=map(({venus:'venus_atmosphere',haumea:'moon',makemake:'mercury',eris:'moon'})[id]||id)
  const m=shader({polarNight:{value:false},nearby:{value:0},moon:{value:cratered.includes(id)},rocky:{value:rocky.includes(id)},ice:{value:id==='uranus'||id==='neptune'},
    air:{value:V(...(air[id]||[0,0,0]))},rings:{value:id==='saturn'?texture('2k_saturn_ring_alpha.png'):null},tris:{value:id==='tris'},
    io:{value:id==='io'},europa:{value:id==='europa'},
    sunA:{value:V(1,0,0)},sunB:{value:V(-1,0,0)},sunC:{value:V(0,1,0)},
    day:{value:day},night:{value:earth?map('earth_nightmap'):null},clouds:{value:earth?texture(quality.clouds):null},
    tint:{value:new T.Color(tint[id]||0xffffff)},earth:{value:earth},saturn:{value:id==='saturn'},jupiter:{value:id==='jupiter'}},`
    ${terrain}
    uniform bool moon,rocky,ice,tris,io,europa; uniform vec3 air; uniform sampler2D rings; uniform float nearby;
    uniform vec3 sunA,sunB,sunC;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${weather}
    uniform vec3 tint;
    void paintSurface(){
      vec3 n=normalize(N),eye=normalize(E);
      vec3 light=normalize(vec3(-.83,.6,polarNight?-.71:.52));
      float sun=dot(n,light);
      float fresnel=1.-max(0.,dot(n,eye));
      vec2 uv=vUv;

      if(jupiter){
        uv.y=clamp(.5+(uv.y-.5)*1.116,.005,.995);
        vec2 p=(uv-vec2(.647,.358))/vec2(.022,.035);
        float drift=.0034*sin(time*.73+uv.y*95.)+.0016*sin(uv.y*210.-time*.4);
        uv.x+=drift*smoothstep(1.,1.75,length(p));
      }
      vec3 albedo=texture2D(day,uv).rgb*tint;
      if(jupiter){
        albedo=redStorm(uv,albedo);
        float relief=texture2D(day,uv+vec2(.00035,-.0006)).g;
        albedo=max(vec3(0.),albedo*1.2+(albedo.g-relief)*.46);
      }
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
      }else if(jupiter){
        // Warm golden-amber upper-troposphere haze + subtle polar blue scatter
        float polarHaze=smoothstep(.45,.95,abs(n.y));
        atmosphere=mix(vec3(.24,.18,.10),vec3(.12,.22,.42),polarHaze)*pow(fresnel,3.2)*smoothstep(-.25,.5,sun);
      }else if(io){
        // Volcanic sulfur plumes and glowing lava calderas visible on the night side
        float hotspot=smoothstep(.76,.92,turbulence(n*16.))*smoothstep(.55,.85,albedo.r-albedo.b);
        float pulse=.75+.25*sin(time*2.2+n.x*20.);
        atmosphere=vec3(.22,.16,.04)*pow(fresnel,3.5)*max(0.,sun)+vec3(1.6,.34,.04)*hotspot*pulse*(.35+1.1*(1.-smoothstep(-.15,.25,sun)));
      }else if(europa){
        // Specular icy crust glint and faint blue water-vapor rim
        float iceSpec=pow(max(0.,dot(reflect(-light,n),eye)),32.)*.32;
        atmosphere=vec3(.18,.34,.54)*pow(fresnel,3.4)*max(0.,sun)+vec3(.78,.88,1.)*iceSpec*smoothstep(.25,.7,albedo.g);
      }else{
        // Haze scatters a little past the terminator, then fades into night.
        atmosphere=air*pow(fresnel,3.)*smoothstep(-.16,.42,sun);
      }
      if(saturn){
        vec3 axis=normalize(vec3(-.18,.92,.34));
        float d=-dot(n,axis)/dot(light,axis);
        float r=length(n+light*d);
        // Project the real ring profile, including the Cassini Division.
        if(d>0.&&r>1.18&&r<2.3)sun*=1.-.82*texture2D(rings,vec2((r-1.18)/1.12,.5)).a;
      }
      vec3 lit=albedo*(vec3(.023,.033,.057)+1.32*pow(max(0.,sun),.73))+atmosphere;
      if(tris){
        // Real-time trinary illumination from Alpha, Beta and Proxima:
        // scorching chaotic-era day side, icy obsidian night side with crisp polar circuitry.
        float sA=max(0.,dot(n,normalize(sunA)));
        float sB=max(0.,dot(n,normalize(sunB)));
        float sC=max(0.,dot(n,normalize(sunC)));
        float relief=turbulence(n*10.5);
        float crust=smoothstep(.34,.68,relief);
        vec3 rock=mix(vec3(.07,.08,.11),vec3(.24,.22,.20),albedo.g)*(.65+.7*crust);
        vec3 trinary=vec3(1.15,.92,.66)*pow(sA,.8)+vec3(1.05,.52,.19)*pow(sB,.85)+vec3(.92,.2,.08)*pow(sC,.9);
        float heat=clamp(sA*.7+sB*.65+sC*.4,0.,1.4);
        vec3 atmo=(vec3(.12,.38,.78)+vec3(.88,.42,.12)*smoothstep(.35,1.1,heat))*pow(fresnel,2.6)*(.25+.85*heat);
        vec2 grid=abs(fract(uv*vec2(140.,70.))-.5);
        float trace=pow(1.-min(grid.x,grid.y),42.);
        float nightMask=1.-smoothstep(.04,.35,heat);
        float polar=smoothstep(.65,.94,abs(n.y));
        float pulse=pow(.5+.5*sin(uv.x*90.+time*1.5-uv.y*42.),10.);
        lit=rock*(vec3(.025,.035,.06)+trinary*1.38)+atmo;
        lit+=vec3(.18,.78,.98)*trace*(.16+.55*nightMask+.75*polar)*crust;
        lit+=vec3(1.,.64,.24)*trace*pulse*(.28*nightMask+.65*polar);
      }
      if(nearby>.001){
        vec3 q=normalize(N);
        vec3 local=vec3(cos(uv.x*6.283),sin(uv.x*6.283),uv.y*3.1416);
        float f=turbulence(local*342.);
        if(earth){
          float height=turbulence(local*92.+f*1.6);
          float shore=smoothstep(.016,.112,albedo.b-albedo.r);
          float w=texture2D(clouds,uv+vec2(time*.00031,0.)).r;
          vec3 water=vec3(.008,.046,.088)*(.2+f)*(.6+.4*sin(q.y*4300.+time+f*39.));
          vec2 detailUV=uv*23.+.0016*vec2(f,height);
          float banks=texture2D(clouds,detailUV).r;
          float wisps=texture2D(clouds,uv*71.+.003*height).r;
          float cover=smoothstep(.27,.87,1.15*sqrt(w)+.30*sqrt(banks)+.18*sqrt(wisps)+.57*(f-.53));
          float foam=smoothstep(.52,.91,height+.29*banks+.2*f);
          vec3 ground=mix(max(vec3(.007,.027,.05),albedo*(1.-.84*w))*(.42+.9*height),vec3(.004,.052,.143)+water,shore);
          vec3 layer=mix(ground,vec3(.87,.92,1.)*(.51+.58*f+.33*foam),cover);
          lit=mix(lit,layer*max(.02,sun)*1.43+atmosphere,.88*nearby);

        }else if(moon){
          float pits=crater(uv*vec2(124.,62.)+f*.21)+.57*crater(uv*vec2(598.,299.))+.33*crater(uv*vec2(1812.,906.));
          lit*=max(.17,1.+nearby*(pits+(f-.5)*1.1));
        }else if(rocky){
          float grit=turbulence(local*1480.);
          lit*=max(.3,1.+nearby*((f-.5)*.95+(grit-.5)*.5));
        }else if(ice){
          float streak=turbulence(local*vec3(9.,9.,150.)+vec3(time*.05,turbulence(local*21.)*3.,0.));
          lit*=1.+nearby*(streak-.5)*.42;
          lit+=nearby*vec3(.72,.86,1.)*smoothstep(.62,.84,streak)*max(0.,sun)*.3;
        }else if(jupiter||saturn){
          vec3 bands=local*vec3(76.,76.,285.);
          float billow=turbulence(bands+turbulence(local*37.)*12.+vec3(time*.19,f*2.,0.));
          lit*=1.+nearby*(billow-.46)*1.23;
          lit+=nearby*vec3(1.,.89,.69)*smoothstep(.55,.83,billow)*max(.08,sun)*.54;
        }
      }
      if(earth){
        lit=cyclone(lit,uv,vec2(.903,.605),.048,1.,sun);
        lit=cyclone(lit,uv,vec2(.332,.591),.037,4.31,sun);
        lit=cyclone(lit,uv,vec2(.748,.404),.042,7.6,sun);
      }
      gl_FragColor=vec4(max(vec3(0.),lit),1.);
      #include <colorspace_fragment>
    }`)
  m.transparent=false;m.depthTest=true;m.depthWrite=true;m.blending=T.NoBlending
  g.userData.maps=[day,m.uniforms.night.value,m.uniforms.clouds.value].filter(Boolean)
  const body=mesh(g,sphere,m)
  body.rotation.y=({earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31})[id]??.75
  if(id==='jupiter'){
    body.rotation.x=-.205
    body.scale.y=.935
  }
  if(id==='haumea')body.scale.set(1.38,.65,.84)
  if(earth){
    body.rotation.x=1.03
    const shell=mesh(g,sphere,shader({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...add,side:T.BackSide}))
    shell.scale.setScalar(1.021)
  }
  let stones
  if(['saturn','uranus','haumea'].includes(id)){
    const wide=id==='saturn', r=wide?1.18:1.72, R=wide?2.3:1.86
    const geo=new T.RingGeometry(r,R,240,1),pos=geo.attributes.position
    for(let i=0;i<pos.count;i++)geo.attributes.uv.setXY(i,(Math.hypot(pos.getX(i),pos.getY(i))-r)/(R-r),.5)
    const ring=mesh(g,geo,shader({rings:{value:texture('2k_saturn_ring_alpha.png')},strength:{value:wide?1:.42}},`
      uniform sampler2D rings;
      uniform float strength; uniform mat4 modelMatrix;
      void paintSurface(){
        vec4 c=texture2D(rings,vUv);
        vec3 pos=cameraPosition-E;
        vec3 l=normalize(vec3(-.83,.6,.52));
        vec3 p=(pos-modelMatrix[3].xyz)/length(modelMatrix[0].xyz);
        float shadow=dot(p,l)<0.?smoothstep(.92,1.04,length(cross(p,l))):1.;
        gl_FragColor=vec4(c.rgb*1.45*(.2+.8*shadow),c.a*strength);
        #include <colorspace_fragment>
      }`,{transparent:true,side:T.DoubleSide,depthWrite:false}))
    ring.rotation.x=-1.24
    if(wide)stones=ringField(ring,b,points,map('moon'))
    g.rotation.z=id==='uranus'?1.33:.2
  }
  const unfold=id==='tris'?protonShell(g):null
  const curtains=earth?auroras(body,time):null
  const spin=id==='jupiter'?.022:earth?.014:id==='moon'?.003:.011
  let pitch=body.rotation.x,start=body.rotation.y
  g.userData.tick=()=>{
    m.uniforms.nearby.value=1-T.MathUtils.smoothstep(b.d/b.r,1.035,1.68)
    body.rotation.y=start+clock.time*spin
    body.rotation.x=pitch
    if(curtains){
      curtains.visible=b.d/b.r<7
      m.uniforms.polarNight.value=g.userData.focus?.[1]>.8
    }
    if(g.userData.focus){
      const [u,v]=g.userData.focus
      body.rotation.set(Math.atan(Math.tan((v-.5)*Math.PI)*body.scale.y),(.25-u)*Math.PI*2,0)
      if(g.userData.approachFrom){
        const {rotation,path}=g.userData.approachFrom
        if(path.p>=.43)g.userData.approachFrom=null
        else body.quaternion.slerp(rotation,1-T.MathUtils.smootherstep(path.p,0,.43))
      }
      if(!g.userData.approachFrom&&(id==='mars'||id==='jupiter'||!g.userData.holdFocus)){
        pitch=body.rotation.x
        start=body.rotation.y-clock.time*spin
        if(!g.userData.holdFocus)g.userData.focus=null
      }
    }
    if(id==='tris'){
      m.uniforms.sunA.value.subVectors(byId.alpha.p,b.p)
      m.uniforms.sunB.value.subVectors(byId.beta.p,b.p)
      m.uniforms.sunC.value.subVectors(byId.proxima.p,b.p)
    }
    stones?.()
    unfold?.(time.value)
  }
}

// Cache the periodic granulation field once. Surface flow distorts this
// field in the shader, instead of searching nine neighbours per eye pixel.
let cells
function granulation(){
  if(cells)return cells
  const rand=random(412),jitter=Float32Array.from({length:2048},()=>.09+.82*rand())
  const data=new Uint8Array(256*256)
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
    let first=5,second=5
    for(let j=(y>>3)-1;j<=(y>>3)+1;j++)for(let i=(x>>3)-1;i<=(x>>3)+1;i++){
      const k=((j&31)*32+(i&31))*2
      const d=(i+jitter[k]-x/8)**2+(j+jitter[k+1]-y/8)**2
      second=Math.min(second,Math.max(first,d));first=Math.min(first,d)
    }
    data[y*256+x]=255*Math.min(1,(Math.sqrt(second)-Math.sqrt(first))*2.8)
  }
  cells=new T.DataTexture(data,256,256,T.RedFormat)
  cells.generateMipmaps=true
  cells.wrapS=cells.wrapT=T.RepeatWrapping
  cells.minFilter=T.LinearMipmapLinearFilter;cells.magFilter=T.LinearFilter
  cells.needsUpdate=true
  return cells
}

function star(g,b,quality){
  const solar=b.id==='sun'
  const color=({alpha:0xffe0b2,beta:0xff8541,proxima:0xff3c12,sirius:0x9accff,vega:0x9fc6ff})[b.id]||0xff7618
  glow(g,color,6.8,1.0)
  const glare=glow(g,0xffdfac,19,.59)
  const detail=solar?texture('sun-detail.jpg'):map('sun')
  if(solar){detail.anisotropy=1;detail.wrapT=T.MirroredRepeatWrapping;g.userData.maps=[detail]}
  const spots=Array.from({length:11},()=>new T.Vector4())
  const face=mesh(g,sphere,shader({spots:{value:spots},cells:{value:solar?granulation():null},closeUp:{value:0},pic:{value:detail},tint:{value:new T.Color(color)},solar:{value:solar}},`
    uniform sampler2D pic;
    ${terrain}
    uniform vec4 spots[11];uniform sampler2D cells;uniform float closeUp;uniform vec3 tint;
    uniform bool solar;
    // Irregular umbra and radially stretched penumbral fibrils. Filter the
    // thin strands when the whole penumbra occupies only a handful of pixels.
    float spot(vec2 q,float seed,float pixel){
      float r=length(q);
      if(r>1.5)return 1.;
      float a=atan(q.y,q.x);
      float edge=.064*sin(a*3.+seed)+.043*sin(7.*a+seed*.7)+.03*cos(a*13.-time*.16);
      float f=rockNoise(vec3(q*5.,seed+time*.064));
      vec2 spoke=normalize(q+.025*(f-.5)+vec2(.0001));
      float rays=rockNoise(vec3(spoke*65.,r*8.-time*.13));
      rays=mix(rays,rockNoise(vec3(spoke*139.,r*11.-time*.21)),.4);
      float band=(r+edge+.16*(f-.5))*(1.+.14*q.y);
      float fibril=(rays-.5)*(1.-smoothstep(.035,.25,pixel));
      float pen=.052+.27*band+fibril*.51;
      float core=smoothstep(.42-pixel,.54+pixel,band+.18*fibril);
      float light=mix(.004+.011*f,pen,core);
      return mix(light,1.,smoothstep(.89-pixel,1.07+pixel,band+.27*fibril));
    }
    void paintSurface(){
      vec2 uv=vUv;
      float mu=clamp(dot(normalize(N),normalize(E)),0.,1.);
      vec3 convection=texture2D(pic,uv).rgb;
      if(!solar){
        vec2 flow=uv+vec2(time*.012,-time*.008)+.008*vec2(sin(uv.y*22.+time*.7),cos(uv.x*26.-time*.5));
        float g1=texture2D(pic,flow*1.8).g;
        float g2=texture2D(pic,flow*4.3-vec2(time*.018,0.)).r;
        float plasma=clamp(.42*convection.g+.38*g1+.35*g2,0.,1.);
        vec3 core=mix(tint*.35,tint*1.38+vec3(.45,.36,.22),smoothstep(.15,.85,plasma));
        float limb=pow(1.-mu,3.2);
        vec3 c=core*(.55+.52*pow(mu,.55))+tint*limb*1.35+vec3(1.,.94,.82)*pow(plasma,4.)*.65;
        gl_FragColor=vec4(vec3(1.)-exp(-1.15*c),1.);
      }else{
        vec2 q=uv+vec2(sin(uv.y*49.+time*.21),cos(uv.x*66.-time*.13))*.00087;
        float medium=texture2D(pic,vec2(q.x*3.+.001*time,.5+.31*sin(q.y*8.+q.x*4.))).g;
        float grains=texture2D(pic,vec2(q.x*10.+medium*.0025,.5+.29*sin(q.y*25.+q.x*7.))).g;
        float flux=clamp(.47*convection.g+.31*medium+.38*grains,0.,1.);
        if(closeUp>.001){
          vec2 flow=texture2D(pic,uv*14.+vec2(.002,-.004)*time).rg;
          vec2 cell=uv*vec2(257.,129.)+.06*flow+.018*vec2(grains,medium);
          float granule=texture2D(cells,cell).r;
          float plasma=texture2D(pic,uv*4.+.043*flow+time*.001).g;
          float ridge=texture2D(cells,cell*.41+flow*.1).r;
          flux=mix(flux,.055+.27*granule+.46*plasma+.12*ridge+.21*grains,closeUp);
        }
        float activity=pow(convection.g,3.);
        float dark=1.,blaze=0.;
        float pixel=length(fwidth(uv));
        for(int k=0;k<11;k++){
          float i=float(k);
          vec2 center=spots[k].xy;
          float seed=spots[k].z,age=spots[k].w;
          vec2 d=uv-center;
          d.x=fract(d.x+.5)-.5;
          if(dot(d,d)<.0025){
            float life=smoothstep(.015,.24,age)*(1.-smoothstep(.69,1.,age));
            float radius=(k==0?.0125:.0085+.0095*fract(i*.339+.61))*(.62+.38*life);
            float a=.51*sin(seed);
            vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*(d*vec2(1.87,1.))/radius;
            float px=min(.26,pixel/radius);
            float cluster=spot(p,seed,px)*spot((p-vec2(1.57,.37))/.63,seed+3.,px);
            cluster*=spot((p+vec2(.64,.82))/.38,seed+1.,px)*spot((p-vec2(2.01,-.37))/.31,seed+2.,px);
            dark*=mix(1.,cluster,life);
            // Bright magnetic faculae halo around active sunspot groups
            float faculae=exp(-length(p-vec2(.6,.1))*.95)*smoothstep(.35,.85,cluster)*life;
            blaze+=faculae*.32;
            // Paired flare ribbons brighten rapidly, separate and then decay.
            float t=(age-.46)*18.;
            float burst=smoothstep(-.23,.02,t)*exp(-max(t,0.)*1.25);
            vec2 v=p-vec2(.81,.06);
            float braid=rockNoise(vec3(v*6.,seed+time*.6));
            float curl=v.y+.27*sin(v.x*2.+seed)+.19*sin(v.x*4.+seed)+.26*(braid-.5)+.08*(grains-.4);
            float ribbons=abs(abs(curl)-(.24+.23*clamp(t,0.,2.)));
            float kern=exp(-abs(v.x)*.94);
            blaze+=burst*(exp(-ribbons*13.)*kern*(8.5+braid*20.)+
              exp(-length(v)*1.41)*1.45+exp(-.68*length(v))*.88);
          }
        }
        vec3 c=mix(vec3(.43,.023,.001),vec3(1.5,.54,.042),smoothstep(.06,.73,flux));
        c+=vec3(.98,.77,.35)*(activity*.88+smoothstep(.65,1.,flux));
        c=mix(c,vec3(1.28,.78,.24)*(.29+.95*flux)*(.59+flux),closeUp*.76);
        c*=dark*(.38+.62*pow(mu,.67));
        c+=vec3(1.,.57,.21)*blaze+vec3(.38,.68,1.)*max(0.,blaze-1.02);
        c+=vec3(1.,.49,.12)*pow(1.-mu,10.)*(.52+medium);
        // Filmic roll-off prevents harsh yellow clipping while preserving fiery plasma contrast
        c=vec3(1.)-exp(-1.12*c);
        gl_FragColor=vec4(c,1.);
      }
      #include <colorspace_fragment>
    }`))
  if(!solar){
    const corona=mesh(g,plane,shader({tint:{value:new T.Color(color)}},`
      uniform vec3 tint;
      void paintSurface(){
        vec2 p=(vUv-.5)*4.2;
        float r=length(p);
        if(r<.92||r>2.05)discard;
        float a=atan(p.y,p.x);
        float h=max(0.,r-1.);
        float rays=.62+.24*sin(a*7.+time*.9)+.16*cos(a*13.-time*1.3)+.12*sin(a*23.+time*2.1);
        float e=(exp(-h*9.5)*.95+exp(-h*3.2)*.26)*rays;
        vec3 c=mix(tint,vec3(1.,.96,.88),exp(-h*14.));
        gl_FragColor=vec4(c,min(1.,e)*smoothstep(.92,1.,r)*(1.-smoothstep(1.62,2.05,r)));
      }`,add))
    g.userData.tick=t=>{
      face.rotation.y=t*.024
      const range=g.position.length()/Math.max(1e-6,g.scale.x)
      glare.visible=b.d>38*b.r
      corona.visible=range<48
      if(corona.visible){
        corona.lookAt(0,0,0)
        corona.scale.setScalar(2.05/Math.sqrt(Math.max(.04,1-1/(range*range))))
      }
    }
    return
  }
  const halo=mesh(g,plane,shader({pic:{value:map('sun')}},`
    uniform sampler2D pic;
    void paintSurface(){
      vec2 p=(vUv-.5)*3.8;
      float r=length(p);
      if(r<.94||r>1.88)discard;
      float a=atan(p.y,p.x)/6.2831853+.5;
      float h=max(0.,r-1.);
      float f=texture2D(pic,vec2(3.*a+.004*time,.41+.22*h)).g;
      float n=texture2D(pic,vec2(a+.004*f,.54-h*.07+sin(time*.3)*.02)).g;
      float rays=.31+.95*n+1.4*f;
      float energy=exp(-h*12.)*rays*.62+exp(-h*4.5)*rays*rays*.067+exp(-h*58.)*1.07;
      gl_FragColor=vec4(1.,.36+.17*exp(-h*20.),.092,min(1.,energy)*smoothstep(.94,1.,r)*(1.-smoothstep(1.58,1.88,r)));
    }`,add))
  const loops=prominences(g,time)
  g.userData.tick=t=>{
    for(let i=0;i<spots.length;i++){
      const phase=t*(.041+.025*((.37*i)%1))+i*.287,k=Math.floor(phase),seed=i*5+k
      spots[i].set(i?(.15+i*.141+k*.381)%1:.25+.003*Math.sin(seed),
        i?.49+.131*Math.sin(seed):.503+.001*Math.cos(seed),seed,phase-k)
    }
    // Match the tangent cone of the sphere as drawn, including during
    // cinematic changes of scale and the transition to the orbit diagram.
    const range=g.position.length()/g.scale.x
    const near=range<19
    glare.visible=!near
    face.material.uniforms.closeUp.value=1-T.MathUtils.smoothstep(range,1.05,1.7)
    face.rotation.y=.14*Math.sin(clock.time*.026)+clock.time*.004
    halo.lookAt(0,0,0)
    halo.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-1/(range*range))))
    loops.material.uniforms.samples.value=quality.loops[range<1.65?0:1]
    loops.visible=near
    loops.rotation.y=face.rotation.y
  }
}

function blackHole(g){
  const unit={value:1}
  const lens=mesh(g,sphere,shader({paths:{value:lightPaths()},noise:{value:map('sun')},
    sky:{value:map('stars_milky_way')},origin:{value:g.position},unit},lensShader,
    {transparent:true,side:T.BackSide,depthWrite:false}))
  lens.scale.setScalar(12.1)
  lens.renderOrder=80
  g.userData.tick=()=>{
    unit.value=g.scale.x
    // Keep the ray proxy inside the camera frustum even at the collision
    // boundary. Only the proxy moves. The lens still uses the real centre.
    const extent=Math.min(12.1*unit.value,3200)
    lens.scale.setScalar(extent/unit.value)
    lens.position.copy(g.position).multiplyScalar((extent/(12.1*unit.value)-1)/unit.value)
  }
}
// A separate, illustrative deep field. Position is a reversible function of
// heliocentric coordinates, so reversing a burn retraces the same background.
function deepField(scene){
  const field=new T.Group(),eye=V(),fade={value:0}
  const rand=random(97241),dummy=new T.Object3D()
  scene.add(field)
  function init(){
    for(const [id,aspect] of [['m31',1],['heic0602a',.78],['heic0506a',.694],['opo0328a',.56]]){
      const uniforms={pic:{value:texture(id+'.jpg')},eye:{value:eye},fade,tilt:{value:id==='m31'}}
      const material=new T.ShaderMaterial({...add,side:T.BackSide,uniforms,vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        uniform vec3 eye;
        varying vec2 st;
        varying vec3 tint;
        varying float visibility;
        void main(){
          vec3 center=instanceMatrix[3].xyz;
          float span=instanceMatrix[2].z;
          vec3 p=mod(center-eye+span*.5,span)-span*.5;
          float d=length(p)/span;
          visibility=(1.-smoothstep(.35,.50,d))*smoothstep(.13,.265,d);
          st=uv;
          tint=instanceColor;
          vec3 n=normalize(p);
          vec3 side=normalize(cross(vec3(0.,1.,0.),n));
          vec3 up=cross(n,side);
          vec2 q=mat2(instanceMatrix)*position.xy;
          vec3 world=normalize(p*8./span+side*q.x+up*q.y)*4120.;
          gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <logdepthbuf_pars_fragment>
        uniform sampler2D pic;
        uniform bool tilt;
        uniform float fade;
        varying vec2 st;
        varying vec3 tint;
        varying float visibility;
        void main(){
          vec2 p=2.*st-1.;
          float mask=1.-smoothstep(.47,.96,length(p));
          if(tilt)mask*=1.-smoothstep(.18,.49,abs(p.x*.83+p.y*.56));
          vec3 c=max(texture2D(pic,st).rgb-.003,vec3(0.));
          float lum=dot(c,vec3(.26,.64,.1));
          gl_FragColor=vec4(c*tint*1.38,fade*visibility*mask*smoothstep(.002,.045,lum));
          #include <colorspace_fragment>
          #include <logdepthbuf_fragment>
        }`})
      const cloud=new T.InstancedMesh(plane,material,128)
      cloud.frustumCulled=false
      for(let i=0;i<cloud.count;i++){
        const span=i<25?320:i<65?880:2400
        const size=(i<25?.055:i<65?.027:.014)*(.5+rand()*.75)
        dummy.position.set(rand()*span,rand()*span,rand()*span)
        dummy.rotation.z=rand()*6.28
        dummy.scale.set(size,size*aspect*(.38+.62*rand()),span)
        dummy.updateMatrix()
        cloud.setMatrixAt(i,dummy.matrix)
        cloud.setColorAt(i,new T.Color().setHSL(rand()<.52?.55+.16*rand():.04+.08*rand(),.51,.74))
      }
      field.add(cloud)
    }
  }
  return warp=>{
    const sun=byId.sun
    const radius=Math.log1p(sun.d/2e9)
    const gain=T.MathUtils.smoothstep(radius,.012,1.8)
    field.visible=gain>0
    if(!field.visible)return
    if(!field.children.length)init()
    eye.copy(sun.delta).multiplyScalar(-radius*1.14/sun.d)
    fade.value=gain*(.59+.14*warp)
  }
}

function stellarDiscs(g,pos,cols,rand){
  // Camera-facing, antialiased stellar discs retain depth and parallax
  // without exposing triangular silhouettes when flying through an arm.
  const n=Math.min(1350,pos.length/3)
  const geo=new T.InstancedBufferGeometry().copy(plane)
  geo.instanceCount=n
  const attr=(key,data,k)=>geo.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(data),k))
  attr('center',pos.slice(0,n*3),3);attr('tint',cols.slice(0,n*3),3)
  attr('radius',Array.from({length:n},()=>.00024+.001*rand()**6),1)
  const suns=mesh(g,geo,new T.ShaderMaterial({...add,uniforms:{gain:{value:0}},vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    attribute vec3 center,tint;
    attribute float radius;
    varying vec2 point;
    varying vec3 hue;
    void main(){
      point=position.xy;hue=tint;
      vec4 view=modelViewMatrix*vec4(center,1.);
      view.xy+=point*radius*length(modelMatrix[0].xyz)*3.;
      gl_Position=projectionMatrix*view;
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 point;
    varying vec3 hue;
    uniform float gain;
    void main(){
      float r=length(point);
      float edge=clamp(fwidth(r),.008,.34);
      float intensity=1.-smoothstep(.29-edge,.33+edge,r)+.49*exp(-r*r*6.);
      gl_FragColor=vec4(hue*1.8,gain*intensity);
      #include <logdepthbuf_fragment>
    }`}))
  suns.frustumCulled=false
  return suns
}

// Integrate a luminous spheroid and a thin, dusty stellar disc in galaxy space.
// Each eye sees a different chord, including when the observer is inside.
function inclinedGalaxy(g,b,pic,rand,quality){
  const blue=b.id==='m31'
  const field=new T.Group()
  field.rotation.copy(galaxyFrames[b.id])
  g.add(field)
  const volume=mesh(field,new T.SphereGeometry(1.38,36,22),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.BackSide,
    defines:{STEPS:quality.galaxySteps},uniforms:{survey:{value:pic},blue:{value:blue}},
    vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 eye,ray;
      void main(){
        eye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
        ray=position-eye;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 eye,ray;
      uniform sampler2D survey;
      uniform bool blue;
      float bell(float x){return exp(-x*x);}
      void main(){
        vec3 d=normalize(ray);
        float center=-dot(eye,d);
        float r=length(eye+d*max(0.,center));
        float core=blue?.114:.32;
        float inside=1.-smoothstep(.72,1.8,length(eye));
        float halo=(bell(r/core)+.32*bell(r/(core*1.88)))*(1.-smoothstep(.85,1.29,r));
        halo*=smoothstep(-.89,.29,center);
        vec3 light=(blue?vec3(.73,.48,.23):vec3(.74,.68,.71))*halo*.58;
        light+=vec3(1.,.89,.65)*(.67*bell(r/.054)+1.48*bell(r/.015));
        float opacity=min(.98,halo*1.35);
        float slope=abs(d.z);
        float mid=-eye.z/(abs(d.z)<.00001?.00001:d.z);
        float span=blue?.076:.039;
        float a=max(0.,max(center-1.27,mid-span/max(slope,.00001)));
        float z=min(center+1.27,mid+span/max(slope,.00001));
        float stepLen=max(0.,z-a)/float(STEPS);
        if(stepLen>0.){
          for(int i=0;i<STEPS;i++){
            float t=z-(float(i)+.5)*stepLen;
            vec3 p=eye+d*t;
            float radius=length(p.xy);
            float height=bell(p.z/(blue?.033:.014));
            float edge=1.-smoothstep(.84,1.13,radius);
            float phase=atan(p.y,p.x)*2.+radius*13.;
            float ripple=sin(phase)+.4*sin(3.*phase+radius*14.);
            float ring=radius+.033*ripple;
            // Read survey colours in the original projection at each depth.
            vec2 plane=vec2(p.x,blue?.34*p.y+.94*p.z:.127*p.y+.992*p.z);
            vec2 uv=blue?vec2(.456,.51)+mat2(.56,-.83,.83,.56)*plane/2.64:
                         vec2(.50,.5)+mat2(.995,-.1,.1,.995)*plane/vec2(2.64,1.478);
            vec3 obs=texture2D(survey,uv).rgb;
            float scatter=height*edge*stepLen;
            float grain=sin(243.*ring+8.*ripple+3.*sin(30.*p.x+17.*p.y));
            float density=blue?.14+bell((ring-.59)/.074)+.36*bell((ring-.85)/.068):
                            .29+.6*bell((radius-.76)/.21);
            float lane=blue?bell((ring-.47)/.049):bell((radius-.77)/.127);
            float dust=lane*(1.+.42*grain)*scatter*(blue?6.:34.)*smoothstep(-.04,.12,center-t);
            vec3 trans=exp(-vec3(.76,1.,1.33)*dust);
            light*=trans;
            opacity=1.-(1.-opacity)*trans.g;
            vec3 stars=blue?vec3(.06,.13,.29)*density*(1.+.27*grain)+min(obs,vec3(.32))*2.1:
                            (vec3(.76,.64,.53)+obs)*density*(1.+.24*grain)*.23;
            light+=scatter*stars*(blue?3.3:4.2)*mix(1.,.35,inside);
          }
        }
        light*=mix(1.,.56,inside);
        gl_FragColor=vec4(1.-exp(-light),opacity);
        #include <colorspace_fragment>
        #include <logdepthbuf_fragment>
      }`,
    blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor
  }))
  volume.renderOrder=-2
  const pos=[],cols=[],c=new T.Color()
  for(let i=0;i<56000;i++){
    const bulge=rand()<(blue?.13:.39)
    const a=rand()*Math.PI*2
    const width=rand()+rand()+rand()-1.5
    const radius=bulge?rand()**1.6*(blue?.29:.54):blue?
      (rand()<.63?.59:.85)+width*.118-.035*Math.sin(2*a+width+7.7):.24+rand()*.73
    const h=(rand()+rand()+rand()-1.5)*(bulge?.045+.69*radius:blue?.048:.027)
    pos.push(Math.cos(a)*radius,Math.sin(a)*radius,h)
    c.setHex(bulge||!blue?(rand()<.35?0xffcc92:0xfff3ea):rand()<.13?0xf6bbff:rand()<.46?0xb5deff:0x487dfe)
    cols.push(...c.multiplyScalar(.14+.85*rand()**4))
  }
  const stars=points(field,pos,cols,3.1)
  const clouds=haze(field,pos,cols,11250,16,quality)
  const suns=stellarDiscs(field,pos,cols,rand)
  g.userData.tick=()=>{
    const distance=g.position.length()/g.scale.x
    const close=1-T.MathUtils.smoothstep(distance,.56,2.9)
    const fade=T.MathUtils.smoothstep(1/distance,.035,.36)
    stars.material.opacity=(blue?.43:.17)*fade+.98*close
    clouds.material.opacity=(blue?.11:.028)*fade+.125*close
    clouds.material.size=15+36*close
    suns.visible=close>.01
    suns.material.uniforms.gain.value=close
  }
}

function galaxy(g,b,quality){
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
    haze(g,pos,cols,21000,17,quality).material.opacity=.085
    glow(g,0xffd6a2,.79,1.45);glow(g,0xffeda8,.24,1.3)
    const pin=glow(g,0xffb145,.092,2)
    pin.position.x=.52
    const marker=mesh(g,new T.TorusGeometry(.026,.0024,6,36),new T.MeshBasicMaterial({color:0xffbd43}))
    marker.position.x=.52
    const caption=canvasMap(512,88,c=>{
      c.fillStyle='#ffdc88';c.font='bold 54px system-ui';c.textAlign='center'
      c.fillText(translate('太阳 · 猎户臂'),256,64,478)
    })
    const tag=new T.Sprite(new T.SpriteMaterial({map:caption,transparent:true,depthWrite:false}))
    g.add(tag);tag.scale.set(.42,.073,1);tag.position.set(.52,.111,.05)
    g.rotation.x=-.79
    g.userData.tick=()=>{
      const dist=byId.sun.d/LY
      const gain=Math.max(g.userData.approach||0,T.MathUtils.smoothstep(Math.log10(1+dist),1.1,4.63))
      pin.visible=marker.visible=gain>.34
      tag.visible=gain>.52&&!g.userData.quiet
      for(const child of g.children)if(child.isPoints)child.material.opacity=(child.material.size>5?.19:1.7)*gain
      for(const child of g.children)if(child.isSprite&&child!==tag&&child!==pin)child.visible=gain>.12
    }
    return
  }
  const pic=texture(b.id+'.jpg')
  if(galaxyFrames[b.id])return inclinedGalaxy(g,b,pic,rand,quality)
  const photo=mesh(g,plane,shader({mixPhoto:{value:1},pic:{value:pic}},`
    uniform sampler2D pic;
    uniform float mixPhoto;
    void paintSurface(){
      vec2 p=abs(vUv*2.-1.);
      float alpha=(1.-smoothstep(.44,1.,length(p*.89)))*(1.-smoothstep(.65,1.,max(p.x,p.y)));
      vec3 rgb=texture2D(pic,vUv).rgb;
      float lum=dot(rgb,vec3(.23,.68,.09));
      float reveal=smoothstep(.002,.043,lum);
      rgb=max(vec3(0.),rgb-.002);
      gl_FragColor=vec4(rgb*2.1,alpha*mixPhoto*mix(.12,1.,reveal));
      #include <colorspace_fragment>
    }`,{...add,side:T.DoubleSide}))
  const ratio=({heic0506a:.694,heic0602a:.782})[b.id]
  photo.scale.set(1.32,1.32*ratio,1)
  // Place a second, volumetric layer of stars sampled from the actual observation.
  const build=()=>{
    const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
    c.canvas.width=c.canvas.height=256
    c.drawImage(pic.image,0,0,256,256)
    const pixels=c.getImageData(0,0,256,256).data
    for(let i=0;i<196000;i++){
      const u=rand(),v=rand(),k=4*((u*256|0)+(v*256|0)*256)
      const edge=Math.hypot(u-.5,v-.5)
      if(edge>.47||rand()<Math.max(0,(edge-.30)*5.9))continue
      if(pixels[k+1]<rand()*265+15) continue
      pos.push((u-.5)*2.64,(.5-v)*2.64*ratio,(rand()+rand()-1)*.14)
      cols.push(pixels[k]/255,pixels[k+1]/255,pixels[k+2]/220)
    }
    const stars=points(g,pos,cols,3.2)
    const clouds=haze(g,pos,cols,18000,20,quality)
    const nodes=points(g,pos.slice(0,4200),cols.slice(0,4200),7)
    const suns=stellarDiscs(g,pos,cols,rand)
    g.userData.tick=()=>{
      const close=1-T.MathUtils.smoothstep(g.position.length()/g.scale.x,.82,2.21)
      photo.material.uniforms.mixPhoto.value=1-close
      photo.visible=close<1
      stars.material.opacity=.68+close*1.7
      clouds.material.opacity=.045+.23*close
      clouds.material.size=18+65*close
      nodes.material.opacity=close*1.65
      suns.visible=close>.01
      suns.material.uniforms.gain.value=close
    }
  }
  if(pic.image)build()
  else pic.onUpdate=()=>{pic.onUpdate=null;build()}
}

// One world-space shell for both views: from the polar laboratory and from orbit.
// A two-dimensional proton unfolding: silver-mirror dimensional membrane, thin-film
// iridescence, wafer-scale etched circuits, and a fleeting geometric "giant eye"
// interference pattern across the sky before locking into a planetary sophon lattice.
function protonShell(g){
  const amount={value:0},exterior={value:0}
  const shell=mesh(g,sphere,shader({amount,exterior},`
    uniform float amount,exterior;
    float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float lineMask(float d,float w){
      return 1.-smoothstep(w,w+max(.0003,fwidth(d)),abs(d));
    }
    // Crisp hexagonal quantum logic lattice (matching Sophon unfolding concept art)
    float hexLattice(vec2 p){
      vec2 r=vec2(1.,1.7320508);
      vec2 h=r*.5;
      vec2 a=mod(p,r)-h;
      vec2 b=mod(p-h,r)-h;
      vec2 gv=dot(a,a)<dot(b,b)?a:b;
      float d=max(abs(gv.x),dot(abs(gv),normalize(r)));
      return lineMask(d-.46,.018);
    }
    void paintSurface(){
      vec3 n=normalize(N);
      float theta=acos(clamp(n.y,-1.,1.));
      float az=atan(n.z,n.x);
      float front=3.34*amount*amount;
      float curtain=1.-smoothstep(front-.04,front+.02,theta);
      if(curtain<.001)discard;
      float arc=theta*mix(7.8,2.2,exterior);
      vec2 chart=vec2(cos(az),sin(az))*arc;
      // Silver-white unfolding wavefront tearing across the dome
      float waveFront=exp(-abs(front-theta)*48.);
      float afterGlow=exp(-max(0.,front-theta)*8.5)*smoothstep(0.,.06,front-theta);
      // Multi-scale wafer-grade orthogonal + diagonal + hexagonal quantum circuits
      vec2 g1=chart*6.2;
      vec2 f1=abs(fract(g1)-.5);
      float bus=lineMask(min(f1.x,f1.y),.0085);
      vec2 g2=mat2(.7071,-.7071,.7071,.7071)*chart*13.5;
      vec2 f2=abs(fract(g2)-.5);
      float micro=lineMask(min(f2.x,f2.y),.006);
      float hex=hexLattice(chart*4.8);
      float cellId=hash2(floor(g1));
      float subId=hash2(floor(g2));
      float litCell=step(.50,cellId);
      float pad=lineMask(length(f1)-.14,.01)*litCell;
      float via=(1.-smoothstep(.02,.055,length(f1)))*step(.66,cellId);
      // High-speed golden & cyan data currents racing along etched tracks
      float signal=pow(.5+.5*sin(arc*18.-time*4.2+cellId*12.),12.);
      float microPulse=pow(.5+.5*cos((g2.x+g2.y)*3.5-time*3.1+subId*9.),9.);
      // Sweeping iridescent liquid-silver higher-dimensional folds (Calabi-Yau caustics)
      float mu=abs(dot(n,normalize(E)));
      float foldA=sin(az*5.+arc*2.6-time*.48+sin(az*3.-arc*1.4)*.8);
      float foldB=cos(az*9.-arc*3.2+time*.35);
      float caustic=pow(max(0.,1.-abs(foldA*.65+foldB*.35)*1.4),3.5);
      vec3 irid=.5+.5*cos(6.283*(vec3(.0,.14,.32)+mu*.72+foldA*.22+time*.04));
      vec3 mirror=mix(vec3(.06,.11,.19),vec3(.48,.58,.72),pow(1.-mu,1.65))*mix(vec3(.84,.92,1.),irid,.42);
      // Blinding solar light-beams piercing through the dimensional fold seam
      float seam=exp(-abs(az-.42)*3.2)*exp(-abs(theta-.72)*2.6)*(1.-exterior)*smoothstep(.25,.85,amount);
      // Fleeting iconic "Giant Eye" mirror-fold interference in mid-unfolding (amount ~0.35..0.85)
      float eyeWindow=smoothstep(.26,.48,amount)*(1.-smoothstep(.76,.96,amount))*(1.-exterior);
      vec2 eyePos=vec2(atan(n.x,-n.z),n.y-.34);
      float eyeR=length(eyePos*vec2(1.05,1.85));
      float iris=exp(-abs(eyeR-.36)*26.)*.95+exp(-abs(eyeR-.19)*34.)*1.2;
      float pupil=exp(-eyeR*eyeR*42.)*smoothstep(.02,.11,eyeR);
      float lids=exp(-abs(eyePos.y-.22*cos(clamp(eyePos.x*2.4,-1.57,1.57)))*28.)+
                 exp(-abs(eyePos.y+.22*cos(clamp(eyePos.x*2.4,-1.57,1.57)))*28.);
      float eyeMask=eyeWindow*(iris+lids*.85+pupil*.6)*smoothstep(1.1,.2,abs(eyePos.x));
      // Combine: liquid-silver mirror dome + iridescent folds + golden/cyan hexagonal quantum circuits
      vec3 silver=vec3(.88,.95,1.),cyan=vec3(.34,.88,1.),gold=vec3(1.,.78,.38);
      vec3 c=mirror*(.46+.36*afterGlow)+mix(silver,irid,.48)*caustic*.62;
      c+=silver*(bus*.48+micro*.22+waveFront*2.5+seam*1.4);
      c+=cyan*(hex*.42+micro*microPulse*.95+pad*.6+afterGlow*.45);
      c+=gold*(bus*signal*1.55+hex*signal*.85+via*1.15+waveFront*.95+seam*.55);
      c+=mix(silver,gold,.35)*eyeMask*1.35;
      c=vec3(1.)-exp(-1.12*c);
      gl_FragColor=vec4(c,curtain*mix(.88,.50,exterior));
    }`,{...add,side:T.DoubleSide}))
  shell.material.forceSinglePass=true
  shell.scale.setScalar(1.083)
  return t=>{
    const start=byId.tri.obj?.userData.start
    shell.visible=start!=null&&t>start+.85
    exterior.value=T.MathUtils.smoothstep(byId.tris.d/byId.tris.r,1.1,1.7)
    if(shell.visible)amount.value=Math.min(1,(t-start-.85)/5.8)
  }
}
function laboratory(g){
  const rand=random(417)
  // Cold polar megastructure skyline: faceted obsidian monoliths with subtle vertical light slits
  const towerGeo=new T.BoxGeometry(.18,1,.18)
  const city=new T.InstancedMesh(towerGeo,new T.MeshStandardMaterial({color:0x101a28,metalness:.72,roughness:.32}),220)
  const o=new T.Object3D(),lines=[],cols=[]
  for(let i=0;i<220;i++){
    const angle=(i/220)*Math.PI*2+(rand()-.5)*.08
    const dist=2.35+rand()**1.3*3.4
    const x=Math.cos(angle)*dist,z=Math.sin(angle)*dist
    const cluster=Math.sin(angle*5+1.2)*.5+.5
    const h=.32+rand()**2.1*(.85+cluster*1.35)
    const w=.45+rand()*.9
    o.position.set(x,h*.5-.62,z)
    o.rotation.set(0,-angle,0)
    o.scale.set(w,h,w*.72)
    o.updateMatrix();city.setMatrixAt(i,o.matrix)
    if(rand()<.55){
      const top=h-.62
      lines.push(x,top+.02,z);cols.push(rand()<.28?1:.45,rand()<.28?.72:.88,rand()<.28?.38:1)
    }
  }
  g.add(city);points(g,lines,cols,3.6)
  // Subtle cold polar atmospheric horizon glow behind the accelerator
  const mist=glow(g,0x1d4278,3.6,.24)
  mist.position.set(0,-.15,-1.6)
  // Stepped obsidian & brushed-titanium accelerator platform
  const obsidian=new T.MeshStandardMaterial({color:0x0e1824,metalness:.78,roughness:.22})
  const titanium=new T.MeshStandardMaterial({color:0x2b3e52,metalness:.7,roughness:.28})
  const cyan=new T.MeshBasicMaterial({color:0x78e8ff})
  const gold=new T.MeshBasicMaterial({color:0xffca78})
  const whiteBeam=new T.MeshBasicMaterial({...add,color:0xd8f4ff,opacity:.32})
  const deck=mesh(g,new T.CylinderGeometry(1.62,1.88,.14,64),obsidian)
  deck.position.y=-.54
  const innerDeck=mesh(g,new T.CylinderGeometry(1.18,1.28,.06,64),titanium)
  innerDeck.position.y=-.45
  // Three architectural magnetic-confinement pylons framing the back & sides (open toward +Z viewer)
  for(const a of [-Math.PI*.5,Math.PI*.15,Math.PI*.85]){
    const arch=mesh(g,new T.TorusGeometry(1.38,.026,8,36,Math.PI*.36),titanium)
    arch.rotation.set(0,-a,.18)
    arch.position.set(Math.cos(a)*.72,-.46,Math.sin(a)*.72)
    const trim=mesh(g,new T.TorusGeometry(1.35,.006,6,36,Math.PI*.34),cyan)
    trim.rotation.copy(arch.rotation);trim.position.copy(arch.position)
  }
  // Five glowing cyan magnetic-confinement cooling towers & radial obsidian catwalks framing back/sides (open toward +Z viewer)
  const cyanCoil=new T.MeshBasicMaterial({color:0x4ce4ff,transparent:true,opacity:.86})
  const violetHolo=new T.MeshBasicMaterial({...add,color:0xa882ff,opacity:.55,side:T.DoubleSide})
  const cyanHolo=new T.MeshBasicMaterial({...add,color:0x5ce8ff,opacity:.62,side:T.DoubleSide})
  for(const a of [-Math.PI*5/6,-Math.PI/2,-Math.PI/6,Math.PI/6,Math.PI*5/6]){
    const tx=Math.cos(a)*1.76,tz=Math.sin(a)*1.76
    const baseCap=mesh(g,new T.CylinderGeometry(.11,.135,.14,16),obsidian)
    baseCap.position.set(tx,-.42,tz)
    const topCap=mesh(g,new T.CylinderGeometry(.11,.11,.10,16),obsidian)
    topCap.position.set(tx,.12,tz)
    const core=mesh(g,new T.CylinderGeometry(.082,.082,.46,16),cyanCoil)
    core.position.set(tx,-.14,tz)
    for(let k=0;k<4;k++){
      const band=mesh(g,new T.TorusGeometry(.094,.013,6,24),titanium)
      band.rotation.x=Math.PI/2;band.position.set(tx,-.30+k*.11,tz)
    }
    const bridge=mesh(g,new T.BoxGeometry(.11,.04,.95),titanium)
    bridge.position.set(Math.cos(a)*1.38,-.44,Math.sin(a)*1.38)
    bridge.rotation.y=-a+Math.PI/2
  }
  // Concentric precision calibration rings on the deck
  for(let i=0;i<7;i++){
    const tor=mesh(g,new T.TorusGeometry(.28+.185*i,.0028,6,96),i%3===0?gold:cyan)
    tor.rotation.x=Math.PI/2;tor.position.y=-.418
  }
  // Five tall liquid-mirror Trisolaran observers arranged in synchronized formation around the confinement well
  const scientists=[]
  const observerSpecs=[
    [-.92,.28,1.76,0x7cf5ff],[-.48,-.68,1.86,0xa892ff],[0,-.86,1.98,0x7cf5ff],
    [.48,-.68,1.86,0xffcb74],[.92,.28,1.76,0x92f0ff]
  ]
  for(const [idx,[ox,oz,sc,tint]] of observerSpecs.entries()){
    const s=observer(tint,idx)
    s.position.set(ox,-.46,oz)
    s.scale.setScalar(sc)
    g.add(s);scientists.push(s)
  }
  // Central particle emitter well + blinding vertical cyan-white energy column & stacked holographic telemetry rings
  const emitter=mesh(g,new T.CylinderGeometry(.24,.38,.22,24),obsidian)
  emitter.position.y=-.34
  const collar=mesh(g,new T.TorusGeometry(.245,.012,8,48),gold)
  collar.rotation.x=Math.PI/2;collar.position.y=-.23
  const beam=mesh(g,new T.CylinderGeometry(.032,.11,3.2,32,1,true),whiteBeam)
  beam.position.y=1.28
  const beamCore=mesh(g,new T.CylinderGeometry(.012,.038,3.6,24,1,true),new T.MeshBasicMaterial({...add,color:0xe8fbff,opacity:.72}))
  beamCore.position.y=1.48
  const holoRings=[]
  for(let i=0;i<5;i++){
    const r=.32+i*.19
    const hr=mesh(g,new T.RingGeometry(r,r+.018,64),i%2?violetHolo:cyanHolo)
    hr.rotation.x=Math.PI/2
    hr.position.y=.12+i*.34
    holoRings.push(hr)
  }
  // Precision gimbaled confinement rings surrounding the micro-proton
  const orbit=new T.Group()
  g.add(orbit);orbit.position.set(0,.26,.22)
  const gimbals=[]
  for(let i=0;i<4;i++){
    const axis=mesh(orbit,new T.TorusGeometry(.16+i*.036,.0032,6,72),i%2?cyan:gold)
    axis.rotation.set(i*1.12,.7+i*.62,0)
    mesh(axis,new T.SphereGeometry(.012,10,8),gold).position.x=.16+i*.036
    gimbals.push(axis)
  }
  const orb=mesh(g,new T.IcosahedronGeometry(.065,2),new T.MeshBasicMaterial({color:0xf2fbff}))
  orb.position.copy(orbit.position)
  glow(orb,0x9be8ff,.75,1.35)
  const lattice=mesh(orb,new T.IcosahedronGeometry(.112,1),new T.MeshBasicMaterial({...add,color:0xffcf7a,wireframe:true}))
  // Focused dimensional beam shooting to the zenith when unfolding triggers
  const rays=[],colors=[]
  for(let k=0;k<72;k++){
    const a=k*2.4
    for(let i=0;i<32;i++)for(const j of [i,i+1]){
      const u=j/32
      const r=.012+u*u*(1.25+Math.sin(a*2)*.55)
      rays.push(r*Math.cos(a+u*1.6),u*5.2,r*Math.sin(a+u*1.6))
      colors.push(.65+.35*u,.88,1)
    }
  }
  const fanGeometry=new T.BufferGeometry()
  fanGeometry.setAttribute('position',new T.Float32BufferAttribute(rays,3))
  fanGeometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const fan=new T.LineSegments(fanGeometry,new T.LineBasicMaterial({...add,vertexColors:true}))
  g.add(fan);fan.position.set(0,.26,.22)
  g.userData.tick=t=>{
    const age=t-(g.userData.start??Infinity)
    const progress=T.MathUtils.smoothstep(age,0,2.2)
    scientists.forEach((s,i)=>{
      const baseYaw=Math.atan2(-s.position.x,-s.position.z)
      s.rotation.y=baseYaw+.02*Math.sin(t*.38+i)
      s.userData.animate(t,progress)
    })
    holoRings.forEach((hr,i)=>{
      hr.rotation.z=t*(i%2?.45:-.38)+i
      hr.position.y=.12+i*.34+Math.sin(t*1.2+i)*.035+progress*.45
      hr.scale.setScalar(1+.12*Math.sin(t*1.6+i)+progress*.35)
    })
    const spinBoost=1+progress*3.2
    gimbals.forEach((r,i)=>{
      r.rotation.x+=.008*(i+1)*spinBoost
      r.rotation.y+=.01*(i%2?1:-1)*spinBoost
    })
    orbit.scale.setScalar(1+Math.sin(progress*Math.PI)*.85-progress*.82)
    orb.rotation.y=t*.7;lattice.rotation.set(t*1.2,t*.8,0)
    orb.position.y=.26+2.6*progress*progress
    orb.scale.setScalar(1-progress*.975)
    beam.material.opacity=.28+.48*Math.sin(progress*Math.PI)
    beamCore.material.opacity=.55+.4*Math.sin(t*3.2)
    fan.visible=progress>0
    fan.scale.setScalar(.02+.98*progress)
    fan.rotation.y=t*.55
    fan.material.opacity=(.18+.72*Math.sin(progress*Math.PI))*progress
  }
}

// Reproject stored positions with the same radial compression as the live stars.
function solarTrails(scene){
  const tracks=['alpha','beta','proxima'].map((id,i)=>{
    const n=byId[id].trail.points.length+1,geo=new T.BufferGeometry(),tint=new T.Color([0xffdc8d,0xff9853,0xff4d37][i])
    const vertices=new T.BufferAttribute(new Float32Array(3*n),3).setUsage(T.DynamicDrawUsage)
    const colors=[]
    for(let j=0;j<n;j++)colors.push(...tint.clone().multiplyScalar((1-j/n)**1.5))
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    geo.setAttribute('position',vertices)
    const line=new T.Line(geo,new T.LineBasicMaterial({...add,vertexColors:true,opacity:.87}))
    line.frustumCulled=false;scene.add(line)
    return {star:byId[id],line,vertices}
  })
  const point=V()
  return ()=>{
    const near=byId.tris.d<2e6
    for(const {star,line,vertices} of tracks){
      line.visible=near
      if(!near)continue
      const {points,next,count}=star.trail
      for(let i=0;i<=count;i++){
        point.copy(star.delta)
        if(i)point.sub(star.p).add(points[(next-i+points.length)%points.length])
        point.setLength(1250+14*Math.log1p(point.length()))
        vertices.setXYZ(i,point.x,point.y,point.z)
      }
      vertices.needsUpdate=true
      line.geometry.setDrawRange(0,count+1)
    }
  }
}

export function createWorld(scene,camera,quality,root=scene){
  anisotropy=quality.anisotropy
  const dome=sky(scene),deep=deepField(scene),paths=solarTrails(scene)
  const sun=new T.DirectionalLight(0xfff2dc,3.45)
  sun.position.set(-4,6,4)
  const rim=new T.DirectionalLight(0x88baff,2)
  rim.position.set(3,-4,-1)
  scene.add(new T.HemisphereLight(0xcddfff,0x5f7bab,1.17),sun,rim,camera)
  const body=cabinSuit(),desktopForward=V()
  root.add(body)
  const pilot=suit()
  reflect(pilot,quality.environment,.3)
  const relative=V(),inverseCamera=new T.Quaternion()
  let drive=0
  camera.add(pilot)
  pilot.scale.setScalar(.39)
  const jets=[-1,1].map(side=>{
    const jet=glow(pilot,0x45ceff,.5,1)
    jet.position.set(side*.3,-.34,.26)
    return jet
  })
  const streaks=new T.BufferGeometry(), speeds=new Float32Array(180*6)
  streaks.setAttribute('position',new T.BufferAttribute(speeds,3).setUsage(T.DynamicDrawUsage))
  const trails=new T.LineSegments(streaks,new T.LineBasicMaterial({...add,color:0x99ceff,opacity:.4}))
  trails.frustumCulled=false
  scene.add(trails)
  const flightAxis=V(0,0,-1)
  const macro=new T.Group()
  scene.add(macro)
  const lunar=orbitLines(macro)
  const moonPath=lunar.clone()
  // The overview is only a few pixels across on a headset.
  lunar.geometry=new T.RingGeometry(.954,1.046,128)
  scene.add(moonPath)
  let diagram=0,moonBoost=0,route=null
  const vSize=V(),vPos=V()
  const debris=asteroidBelt(scene,points,map('moon'))
  function load(b){
    const g=new T.Group()
    if(b.id==='station'){
      const outer=station(),inner=cabin()
      reflect(outer,quality.environment)
      outer.quaternion.copy(stationFrame)
      inner.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(V(0,0,1).applyQuaternion(stationFrame),V(),V(0,1,0)))
      g.add(outer,inner)
      g.userData.tick=t=>{
        inner.visible=b.d<.11
        outer.userData.tick(t)
        if(inner.visible)inner.userData.tick(t)
      }
    }
    else if(b.id==='voyager'){
      const probe=voyager(texture('record.jpg'))
      reflect(probe,quality.environment)
      g.add(probe)
      g.userData.tick=t=>probe.userData.tick?.(t)
      g.userData.ping=t=>{probe.userData.pingAt=t}
    }
    else if(b.id==='tri'){laboratory(g);reflect(g,quality.environment,1.35)}
    else if(b.id==='hole')blackHole(g)
    else if(b.id==='horizon')g.name='Observable horizon'
    else if(b.id==='belt')g.name='Main belt waypoint'
    else if(b.section===4)galaxy(g,b,quality)
    else if(b.kind==='恒星')star(g,b,quality)
    else planet(g,b,quality)
    if(b.section<3)g.userData.kmPerUnit=solarDepth(g)
    b.obj=g;scene.add(g)
  }
  // Release GPU copies after leaving a planet. Reuse the browser-cached image on return.
  const resident=new Map()
  let quiet=false
  function draw(b,t){
    let {d,r,id}=b
    const illustrated=diagram>0&&(planets.includes(id)||id==='moon'||id==='sun')
    const companion=route?.presentation&&route.target===byId.tris&&
      (id==='alpha'||id==='beta'||id==='proxima')
    const visible=companion||route?.target===b||!(diagram>.02&&!illustrated&&b.section<3)&&!(id==='milky'&&byId.sun.d<LY*12)&&(illustrated||(r/d>.0012 || (b.kind==='恒星'&&r/d>.00014)) && !(id==='milky'&&d<r*.06))
    if((b.section===4&&id!=='hole'&&r/d<.074&&route?.target!==b)||!visible){if(b.obj)b.obj.visible=false;return}
    if(!b.obj)load(b)
    const g=b.obj
    g.visible=true
    if(r/d>.06)sharpen(g.userData.maps)
    if(g.userData.maps)for(const map of g.userData.maps)resident.set(map,t)
    // Preserve angular size and metre-scale parallax. Keep planetary depth in the GPU's useful range.
    const scale=Math.min(1000,(1250+14*Math.log1p(d))/Math.max(d,r))
    g.position.copy(b.delta).multiplyScalar(scale)
    const actual=b.section<3?apparentScale(b):1
    g.scale.setScalar(scale*(id==='station'||id==='voyager'?.001:r*actual))
    if(id==='moon')g.scale.multiplyScalar(1+.7*moonBoost)
    if(illustrated){
      const enlarged=({sun:.21,jupiter:.16,saturn:.105,earth:.067,moon:.023,venus:.061,mercury:.047,mars:.059,neptune:.109,uranus:.111})[id]
      g.scale.lerp(vSize.setScalar(enlarged*macro.scale.x),diagram)
      if(id==='moon'){
        vPos.subVectors(b.p,byId.earth.p);vPos.y=0
        vPos.setLength(lunarRadius*macro.scale.x).addScaledVector(lunar.position,macro.scale.x).add(macro.position)
      }else vPos.copy(b.delta).multiplyScalar(macro.scale.x/orbitScale)
      g.position.lerp(vPos,diagram)
    }
    if(companion){
      const reveal=T.MathUtils.smoothstep(route.p,.14,1)
      const separation=vPos.subVectors(b.p,byId.tris.p)
      separation.sub(route.end)
      const projected=1250+14*Math.log1p(separation.length())
      g.position.copy(separation).setLength(projected)
      g.scale.setScalar(projected*r*reveal/separation.length())
      g.visible=reveal>0
    }else if(route?.target===b&&route.presentation){
      // Move the actual three-dimensional object down its arrival sightline.
      // Interpolate apparent size separately from astronomical travel distance.
      const {direction,start,end}=route.presentation
      const u=T.MathUtils.smoothstep(route.p,0,1)
      const angle=T.MathUtils.lerp(start,end,u*(.26+.74*u))
      const distance=Math.min(d,Math.max(r,r/angle))
      const projected=Math.min(1000*distance,1250+14*Math.log1p(distance))
      g.position.copy(direction).multiplyScalar(projected)
      g.scale.setScalar(projected*angle*(id==='station'||id==='voyager'?.001/r:1))
    }else if(route?.target===b&&route.disc){
      const s=route.disc
      const travel=T.MathUtils.smoothstep(route.p,0,1)
      const ratio=Math.log(s.initial/d)/s.logDistance
      const k=Number.isFinite(ratio)&&Math.abs(s.logDistance)>.2?T.MathUtils.clamp(ratio,0,1):travel
      s.last=Math.max(s.last,.72*k+.28*travel)
      g.scale.setScalar(g.position.length()*s.start*Math.exp(s.logAngle*s.last))
    }
    if(route?.target===b&&route.sight&&!route.presentation&&!diagram){
      const distance=g.position.length()
      g.position.copy(route.sight).multiplyScalar(distance)
    }
    if(companion&&!g.visible)return
    if(g.userData.kmPerUnit){
      g.userData.kmPerUnit.value=d/Math.max(1e-9,g.position.length())
      b.angularRadius=g.scale.x*(id==='station'?r*1000:1)/g.position.length()
    }
    g.userData.approach=route?.target===b&&route.presentation?T.MathUtils.smoothstep(route.p,.08,.46):0
    g.userData.quiet=quiet
    g.userData.tick?.(t)
  }
  // In transit the destination is drawn along the arrival sightline, while other
  // worlds stay at their true bearings. The discs can then overlap at almost the
  // same depth and slice into each other. Keep whichever was in front in front,
  // as one whole globe, until they separate. If the destination has meanwhile
  // become the nearer one, slide the other world clear so it can set behind it.
  const passing=new Map(),swing=V(),sweep=new T.Quaternion()
  let goal=null
  const reach=o=>Math.asin(Math.min(1,o.angularRadius*(o.id==='saturn'?2.4:1.04)))
  function layer(dt){
    if(route)goal=route.target
    const g=goal?.obj,depth=g?.userData.kmPerUnit
    if(!depth||!g.visible||!solid(goal)){passing.clear();return}
    const far=g.position.length(),mine=reach(goal),actual=depth.value*far
    let km=actual
    for(const o of catalog){
      if(o===goal||!o.obj?.visible||!solid(o)||!o.obj.userData.kmPerUnit){passing.delete(o);continue}
      const pos=o.obj.position,size=reach(o),gap=g.position.angleTo(pos)-size-mine
      const dist=o.obj.userData.kmPerUnit.value*pos.length()
      let s=passing.get(o)
      if(!s){
        if(gap>0||!route)continue
        passing.set(o,s={ahead:actual<dist,shift:0})
      }
      const wrong=!!route&&!s.ahead&&actual<dist
      s.shift=wrong&&gap<=0?T.MathUtils.damp(s.shift,.03-gap,3.2,dt):T.MathUtils.damp(s.shift,0,1.6,dt)
      if(s.shift>1e-4){
        swing.crossVectors(g.position,pos)
        if(swing.lengthSq()<1e-6)swing.set(0,1,0)
        pos.applyQuaternion(sweep.setFromAxisAngle(swing.normalize(),s.shift))
      }
      if(gap+s.shift>0){
        s.ahead=actual<dist
        if(s.shift<1e-4&&gap>0)passing.delete(o)
      }else if(route){
        const edge=Math.sin(size),own=Math.sin(mine)
        km=s.ahead?Math.min(km,dist*Math.max(.01,1-edge)/(1+own)):Math.max(km,dist*(1+edge)/Math.max(.01,1-own))
      }
    }
    if(!route&&!passing.size)goal=null
    depth.value=km/far
  }
  let phase=0
  let tracking
  function prepare(b,detail,path){
    if(path){
      path.diagram=diagram
      path.moonBoost=moonBoost
      if(!path.dock&&detail!=='system'&&b.id!=='belt'&&b.id!=='horizon'&&b.d>path.end.length()*5){
        const range=o=>V().subVectors(o.p,b.p).sub(path.end).length()
        const end=b.r*apparentScale(b,range)/path.end.length()
        path.presentation={direction:path.sight||path.end.clone().normalize().negate(),start:Math.min(end,b.r/b.d),end}
      }
      if(b.section<3&&(planets.includes(b.id)||b.id==='moon'||b.id==='sun')&&detail!=='system'){
        const range=o=>V().subVectors(o.p,b.p).sub(path.end).length()
        const start=b.obj?.visible&&b.angularRadius||apparentScale(b)*b.r/b.d
        const finish=apparentScale(b,range)*b.r/path.end.length()
        path.disc={initial:b.d,start,logAngle:Math.log(finish/start),logDistance:Math.log(b.d/path.end.length()),last:0}
      }
    }
    if(tracking)tracking.userData.focus=null
    if(!b.obj)load(b)
    tracking=b.obj
    if(b.id==='moon'||b.id==='earth'){
      const blend=path&&(path.landing||!detail&&!path.guided)
      tracking.userData.approachFrom=blend?{rotation:b.obj.children[0].quaternion.clone(),path}:null
    }
    tracking.userData.holdFocus=path?.guided||!!detail
    tracking.userData.focus=landmarks[detail]??({jupiter:landmarks.storm,mars:[.284,.45]})[b.id]??
      (!detail&&!path?.guided?({moon:[.5,.54],earth:[.89,.73]})[b.id]:null)
    sharpen(b.obj.userData.maps)
  }
  function pose(xr,gloves,thrust,dt,heading){
    body.visible=!camera.userData.hideBody&&!xr.menu&&(xr.active||!camera.userData.suit)
    if(body.visible)body.userData.pose(xr.active?xr.head:camera.position,
      xr.active?xr.look:camera.getWorldDirection(desktopForward),xr.active?gloves:null,thrust,xr.active?xr.suitRotation:null,dt,heading)
  }
  return {draw,layer,prepare,pose,update(t,xr,gloves,dt,thrust,warp,heading,speed=0,path=null){
    route=path
    quiet=xr.active&&xr.source==='controller'
    const forward=path?relative.set(0,0,-1).applyQuaternion(xr.active?xr.suitRotation:camera.quaternion):heading
    pose(xr,gloves,thrust,dt,forward)
    trails.visible=warp>.012
    if(trails.visible){
      phase=(phase+dt*(.14+warp*1.46))%1
      trails.quaternion.setFromUnitVectors(flightAxis,path?.sight||heading)
      trails.material.opacity=warp*(xr.active?.37:.68)
      for(let i=0;i<180;i++){
        const a=i*2.4,len=(i*.61803+phase)%1
        const radius=1.4+(i*.3781%1)*4.5
        for(let k=0;k<2;k++){
          const j=i*6+k*3
          speeds[j]=Math.cos(a)*radius
          speeds[j+1]=Math.sin(a)*radius
          speeds[j+2]=len*19-15+k*(.04+warp*1.85)
        }
      }
      streaks.attributes.position.needsUpdate=true
    }
    for(const [map,last] of resident){
      if(t-last>(quality.keep)){
        map.dispose()
        resident.delete(map)
      }
    }
    time.value=t
    const d=byId.sun.d/orbitScale
    paths()
    deep(warp)
    dome.visible=true
    const far=byId.sun.d>LY*90000
    dome.children[0].material.color.setHex(0xabbffb).multiplyScalar(1-.91*T.MathUtils.smoothstep(byId.sun.d/LY,1000,38000))
    if(dome.userData.far!==far){
      dome.userData.far=far
      dome.children[0].visible=!far
      for(const l of dome.children.slice(1)){
        if(l.isPoints)l.material.opacity=far?.32:1
        else l.visible=!far
      }
    }
    const targetDiagram=T.MathUtils.smoothstep(Math.abs(byId.sun.delta.y)/orbitScale,.65,3.4)*(1-T.MathUtils.smoothstep(d,16,38))
    // Inclined dwarf-planet orbits can sit high above the ecliptic even
    // when the viewer is only a few radii from the surface.
    let nextDiagram=targetDiagram
    if(nextDiagram>0)for(const b of catalog)if(b.section===2||b.section===1)nextDiagram*=T.MathUtils.smoothstep(b.d/b.r,12,85)
    const earth=byId.earth,mo=byId.moon.orbit.offset
    // A detour above the ecliptic must not turn into a diagram halfway through.
    const nextMoonBoost=T.MathUtils.smoothstep(earth.d,52000,82000)*(1-T.MathUtils.smoothstep(earth.d,250000,420000))*T.MathUtils.smoothstep(Math.abs(earth.delta.y),34000,76000)
    if(route){
      const k=T.MathUtils.smootherstep(route.p,0,1)
      diagram=route.diagram*(1-k)+(route.detail==='system'?k:0)
      moonBoost=route.moonBoost*(1-k)+(route.detail==='earthMoon'?k:0)
    }else{
      // Smoothly damp diagram & moonBoost transitions during free flight so planets never pop or breathe.
      diagram=dt>0?T.MathUtils.damp(diagram,nextDiagram,4.5,dt):nextDiagram
      moonBoost=dt>0?T.MathUtils.damp(moonBoost,nextMoonBoost,4.5,dt):nextMoonBoost
    }
    moonPath.visible=moonBoost>.01
    if(moonPath.visible){
      const u=(1250+14*Math.log1p(earth.d))/earth.d
      moonPath.position.copy(earth.delta);moonPath.position.y+=mo.y
      moonPath.position.multiplyScalar(u)
      moonPath.scale.setScalar(Math.hypot(mo.x,mo.z)*u)
    }
    debris(diagram,speed)
    macro.visible=diagram>.01
    if(macro.visible){
      macro.scale.setScalar(1260/Math.max(d,3))
      lunar.position.subVectors(byId.earth.p,byId.sun.p).divideScalar(orbitScale)
      lunar.position.y+=byId.moon.orbit.offset.y/orbitScale
      lunar.scale.setScalar(lunarRadius)
      macro.position.copy(byId.sun.delta).multiplyScalar(macro.scale.x/orbitScale)
    }
    const ratio=Math.min(1,camera.aspect/1.26)
    pilot.position.set(-1.42*camera.aspect,-.85+.026*Math.sin(t*1.4),-3.6)
    pilot.scale.setScalar(.39*ratio*(route?.landing?1-T.MathUtils.smoothstep(route.p,.28,.56):1))
    pilot.visible=!xr.active&&camera.userData.suit&&!camera.userData.cabin&&!route?.landing?.transfer
    if(pilot.visible){
      drive=T.MathUtils.damp(drive,thrust,6,dt)
      relative.copy(forward).applyQuaternion(inverseCamera.copy(camera.quaternion).invert())
      const turn=thrust*relative.x
      pilot.rotation.x=T.MathUtils.damp(pilot.rotation.x,-.35-drive*.46+thrust*relative.y*.49,6,dt)
      pilot.rotation.y=T.MathUtils.damp(pilot.rotation.y,.6-.9*turn,6,dt)
      pilot.rotation.z=T.MathUtils.damp(pilot.rotation.z,-.32-.38*turn+.045*Math.sin(t*.97),6,dt)
      jets.forEach(j=>{j.scale.set(.38,.52+drive*.82,1);j.material.opacity=.72+drive*.95})
    }
  }}
}
