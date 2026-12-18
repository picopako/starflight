import * as T from 'three'

export const weather=`
  mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  // Elliptical differential rotation. Advect the interior independently of
  // the rim so the source map does not wind into a singular spiral over time.
  vec2 vortex(vec2 q,vec2 center,vec2 axes,float speed){
    vec2 p=(q-center)/axes;
    float r=length(p);
    if(r>1.7)return q;
    float a=time*speed+1.6*sin(4.1*r-time*.59)+.21*sin(10.*r+time);
    return center+spin(a)*p*axes;
  }
  vec3 redStorm(vec2 q,vec3 base){
    vec2 center=vec2(.647,.358),axes=vec2(.022,.035);
    vec2 p=(q-center)/axes;
    float r=length(p);
    if(r<1.68){
      vec2 flow=vortex(q,center,axes,.49);
      float cloud=turbulence(vec3((flow-center)*230.,time*.14));
      vec3 scarlet=texture2D(day,flow+.0013*(cloud-.5)).rgb;
      float a=atan(p.y,p.x)-time*.42;
      float curl=sin(a*4.-r*27.+9.*cloud);
      float stream=smoothstep(.53,.89,r);
      scarlet=scarlet*(.66+.74*cloud+.19*curl)+vec3(.26,.117,.037)*pow(max(0.,curl),3.)*stream;
      scarlet+=vec3(.13,.027,.003)*(1.-smoothstep(.08,.4,r));
      base=mix(base,scarlet,1.-smoothstep(.84,1.49,r));
    }
    return base;
  }
  vec3 cyclone(vec3 lit,vec2 uv,vec2 center,float scale,float seed,float light){
    vec2 p=(uv-center)*vec2(1.9,1.)/scale;
    float d=length(p);
    if(d>1.35)return lit;
    float a=atan(p.y,p.x)-time*.36*sign(center.y-.5);
    vec2 flow=spin(a-5.1*sqrt(d))*vec2(d,0.);
    float cloudsFine=turbulence(vec3(flow*16.,seed+time*.075));
    float arms=.5+.5*sin(4.*a-19.*sqrt(d)+3.*cloudsFine);
    float wall=exp(-pow(abs(d-.155)*12.,2.));
    float cover=(1.-smoothstep(.25,1.27,d))*(.53+.51*arms+.65*(cloudsFine-.48))+wall*.62;
    float eye=smoothstep(.046,.124,d);
    vec3 white=vec3(.92,.97,1.)*(.44+.71*cloudsFine+.11*wall+.14*arms)*max(.21,light*1.45);
    lit=mix(lit,vec3(.009,.052,.124),1.-smoothstep(.07,.3,d));
    lit=mix(lit,white,eye*clamp(cover,0.,1.));
    // Separate short return strokes illuminate a localized cloud bank.
    float t=time*.54+seed;
    vec2 strike=.42*vec2(cos(floor(t)*2.4),sin(floor(t)*2.4));
    vec2 q=p-strike;
    float phase=fract(t);
    float flash=exp(-49.*phase)+.75*exp(-87.*abs(phase-.083))+.45*exp(-72.*abs(phase-.167));
    float bolt=abs(q.x+.057*sin(41.*q.y)+.026*sin(129.*q.y)+.017*sin(284.*q.y));
    lit+=vec3(.62,.75,1.)*flash*(exp(-12.*length(q))*2.3+exp(-190.*bolt)*(1.-smoothstep(.095,.24,abs(q.y)))*3.);
    return lit;
  }
`

const add={transparent:true,depthWrite:false,blending:T.AdditiveBlending}
const pre=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`
function lightMaterial(time,code){
  return new T.ShaderMaterial({...add,side:T.DoubleSide,forceSinglePass:true,uniforms:{time},
    vertexShader:pre+code+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,
    fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})
}
export function auroras(body,time){
  const material=lightMaterial(time,`
    attribute vec3 polar;
    void main(){
      float a=polar.x,h=polar.y,k=polar.z;
      float tide=a*7.+time*.35;
      float lat=.305+.047*sin(tide)+.014*sin(22.*a-time*.42)+.006*cos(59.*a+time)+.024*abs(k);
      float wave=.5+.5*cos(13.*a-time*.42);
      float ray=.5+.5*sin(197.*a+3.*sin(18.*a)+time*1.3);
      float r=1.003+h*(.015+.041*wave+.009*ray);
      vec3 p=r*vec3(cos(a)*sin(lat),sign(k)*cos(lat),sin(a)*sin(lat));
      emission=mix(vec3(.027,1.,.57),vec3(.54,.19,1.),smoothstep(.23,.81,h));
      opacity=(.32+.5*ray+.29*wave)*pow(1.-h,1.75)*(.54+.42*sin(4.*a-time*.4));
    `)
  const geo=new T.BufferGeometry(),angles=[],index=[]
  for(const k of [-2,-1,1,2]){
    for(let i=0;i<=800;i++){
      const n=angles.length/3
      for(let h=0;h<=3;h++){
        const v=n+h
        if(i&&h)index.push(v-5,v-4,v-1,v-1,v-4,v)
        angles.push(i*Math.PI/400,h/3,k)
      }
    }
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(angles,3))
  geo.setAttribute('polar',geo.attributes.position)
  geo.setIndex(index)
  const ribbons=new T.Mesh(geo,material)
  ribbons.frustumCulled=false
  body.add(ribbons)
  return ribbons
}
// Both the braided plasma and the luminous ejecta use the same rotating
// surface frame. Fragments behind the photosphere are hidden by its depth.
export function prominences(g,time){
  const group=new T.Group()
  g.add(group)
  const eruption=`
    void main(){
      float i=position.x,u=position.y,j=position.z;
      float cycle=time*(.078+.054*fract(i*.618))+i*.392;
      float age=fract(cycle),event=floor(cycle);
      float seed=event*2.17+i*73.2;
      float a=i*2.4+event*1.754;
      float major=1.-step(6.,i);
      float tilt=mix(1.26*sin(seed),.34+.086*sin(seed+3.),major);
      vec3 radial=vec3(cos(a)*cos(tilt),sin(a)*cos(tilt),sin(tilt));
      vec3 tangent=vec3(-sin(a),cos(a),0.);
      vec3 across=cross(radial,tangent);
      float strength=mix(.057+.14*fract(i*.37+event*.723),.32+.126*fract(seed*.72),major);
      float width=.053+.55*strength;
      float wave=6.28318*j+sin(u*8.-time*.8+seed);
      float rise=smoothstep(.02,.57,age);
      float life=smoothstep(.01,.19,age)*(1.-smoothstep(.59,1.,age));
      vec3 p;
  `
  const arcs=lightMaterial(time,eruption+`
      float arch=sin(3.14159*u);
      float flow=u*20.-age*36.+wave;
      float twist=wave+u*10.+age*4.;
      float span=(u-.5)*2.*width;
      float h=arch*(.034+strength*(.61+.52*j)*rise);
      h*=1.-.83*smoothstep(.61,1.,age);
      h+=.008*sin(flow)+arch*.026*sin(twist);
      float angle=span*(.74+.28*j)+.011*cos(j*86.)+arch*.04*sin(seed+age*6.);
      p=(.994+h)*(cos(angle)*radial+sin(angle)*tangent)
        +across*(.021*cos(j*49.)+.08*arch*sin(twist)+.017*sin(flow));
      float heat=pow(.5+.5*cos(flow+.9*sin(u*16.)),4.);
      emission=mix(vec3(1.,.075,.004),vec3(1.,.79,.25),heat);
      opacity=life*(.081+.19*j+.21*heat);
    `)
  // A second population follows a ballistic path. Cooler strands rain back
  // down while faster packets escape radially and spread into the corona.
  const stream='attribute float tail;'+eruption+`
      float launch=.14+.34*j;
      float t=max(0.,(age-launch)*1.86-tail*.115);
      float speed=.72+.7*fract(j*71.+i*.312);
      float h=strength*max(0.,t*(speed*3.6-3.48*t));
      float sweep=(u-.5)*2.;
      float drift=.31*sin(seed)+.16*sweep+.09*sin(t*5.+seed);
      float x=width*(.29*sweep+.23*sin(j*57.))+h*(drift+.28*sweep*t);
      float y=width*.18*cos(j*41.)+h*(.15*sin(j*17.)+.15*sin(seed+t*6.));
      p=radial*(.987+h)+tangent*x+across*y;
      float heat=.5+.5*sin(seed+u*19.+j*38.+age*5.);
      emission=mix(vec3(1.,.055,.008),vec3(1.,.51,.095),heat*heat);
      opacity=life*smoothstep(.006,.046,h)*(.09+.33*heat)*(1.-smoothstep(.47,1.,t))*(1.-tail);
      gl_PointSize=clamp((3.+heat*6.)*length(modelMatrix[0].xyz)*2.8/
        max(1.,-(modelViewMatrix*vec4(p,1.)).z),1.,26.);
    `
  const threads=lightMaterial(time,stream)
  const gas=lightMaterial(time,stream)
  gas.fragmentShader=gas.fragmentShader.replace('vec4(emission,opacity)','vec4(emission,opacity*.45*pow(max(0.,1.-length(gl_PointCoord*2.-1.)),2.))')
  const lines=[],idx=[],particles=[],tails=[],trails=[],paths=[]
  for(let i=0;i<28;i++){
    const n=i<6?37:16
    for(let j=0;j<n;j++)for(let k=0;k<=42;k++){
      const v=lines.length/3
      if(k)idx.push(v-1,v)
      lines.push(i,k/42,j/n)
    }
    const count=i<6?1700:230
    for(let j=0;j<count;j++){
      const u=(j*.618033989)%1
      particles.push(i,u,j/count)
      if(j%5===0)for(let k=0;k<6;k++){
        const v=tails.length
        if(k)paths.push(v-1,v)
        trails.push(i,u,j/count)
        tails.push(k/5)
      }
    }
  }
  for(const [data,m] of [[lines,arcs],[particles,gas],[trails,threads]]){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(data,3))
    if(m===arcs)geo.setIndex(idx)
    if(m===gas)geo.setAttribute('tail',new T.BufferAttribute(new Float32Array(particles.length/3),1))
    if(m===threads){
      geo.setIndex(paths)
      geo.setAttribute('tail',new T.Float32BufferAttribute(tails,1))
    }
    const obj=m===gas?new T.Points(geo,m):new T.LineSegments(geo,m)
    obj.frustumCulled=false;group.add(obj)
  }
  return group
}
