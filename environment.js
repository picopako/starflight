import * as T from 'three'

// Polished metal has no diffuse colour of its own. Without something to
// reflect it renders black, so give spacecraft a small baked surrounding:
// the Sun, sunlit Earth below, and dark sky everywhere else.
export function spaceReflections(renderer){
  const scene=new T.Scene()
  const dome=new T.Mesh(new T.SphereGeometry(10,48,32),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:'varying vec3 dir;void main(){dir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`
      varying vec3 dir;
      void main(){
        vec3 d=normalize(dir);
        float sun=dot(d,normalize(vec3(-.55,.75,.5)));
        vec3 c=vec3(.012,.018,.034);
        c+=vec3(.12,.3,.62)*smoothstep(-.05,-.75,d.y);
        c+=vec3(.42,.66,.95)*exp(-pow((d.y+.12)*11.,2.))*.7;
        c+=vec3(1.,.93,.8)*(14.*smoothstep(.985,.995,sun)+.5*pow(max(0.,sun),24.));
        gl_FragColor=vec4(c,1.);
      }`
  }))
  scene.add(dome)
  const baker=new T.PMREMGenerator(renderer)
  const map=baker.fromScene(scene,.02).texture
  baker.dispose();dome.geometry.dispose();dome.material.dispose()
  return map
}
export function reflect(root,map,strength=.5){
  if(!map)return
  root.traverse(o=>{
    if(!o.material?.isMeshStandardMaterial)return
    o.material.envMap=map
    o.material.envMapIntensity=strength
  })
}
