// Geometry is rescaled to fit WebXR's frustum. Undo that scale *per fragment*
// before encoding depth. This includes sprites, lines, atmospheres and rings.
export function solarDepth(group){
  const kmPerUnit={value:1}
  group.traverse(obj=>{
    const m=obj.material
    if(!m||!m.depthTest)return
    m.onBeforeCompile=program=>{
      program.uniforms.kmPerUnit=kmPerUnit
      program.fragmentShader='uniform float kmPerUnit;\n'+program.fragmentShader.replace(
        '#include <logdepthbuf_fragment>',`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)
    }
  })
  return kmPerUnit
}
