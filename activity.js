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
export function prominences(g,time){
  // Each filament has two rooted footpoints. The top lifts, bends with the
  // plasma flow and cools before the next eruption at a new longitude.
  const material=lightMaterial(time,`
    void main(){
      float i=position.x,u=position.y,j=position.z;
      float t=time*(.095+.055*fract(i*.618))+i*.37;
      float age=fract(t);
      float life=smoothstep(.0,.24,age)*(1.-smoothstep(.58,1.,age));
      float a=i*2.4+floor(t)*1.754;
      float strength=.065+.223*fract(i*.37+floor(t)*.723);
      float loop=sin(3.14159*u);
      float phi=a+(u-.5)*(.075+.7*strength)+.016*sin(j*73.)+.032*loop*sin(age*5.+j);
      float height=.982+loop*(.026+strength*(.75+.38*j)*smoothstep(.0,.85,age))+.005*cos(u*27.+j*30.);
      float tilt=mod(i,3.)<.5?.31+.18*sin(i+floor(t)):1.38*sin(i*73.2+floor(t)*2.17);
      vec3 radial=vec3(cos(a)*cos(tilt),sin(a)*cos(tilt),sin(tilt));
      vec3 tangent=vec3(-sin(a),cos(a),0.);
      vec3 across=cross(radial,tangent);
      vec3 p=height*(cos(phi-a)*radial+sin(phi-a)*tangent)
            + across*(.018*sin(j*14.)+.075*loop*sin(a+age));
      float ejection=smoothstep(.43,.92,age)*loop*loop;
      p+=radial*ejection*(.035+.095*fract(j*7.96));
      emission=mix(vec3(1.,.09,.005),vec3(1.,.89,.28),pow(.5+.5*cos(u*9.-age*23.+j),5.));
      opacity=life*(.16+.42*j);
    `)
  const lines=[]
  for(let i=0;i<46;i++)for(let j=0;j<15;j++)for(let k=0;k<32;k++){
    lines.push(i,k/32,j/15,i,(k+1)/32,j/15)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(lines,3))
  const arcs=new T.LineSegments(geo,material)
  arcs.frustumCulled=false;g.add(arcs)
  return arcs
}
