// Illustration-style response for the Guanghan Palace. The Moon's raw sunlight
// blows out pale silk and leaves shaded colour black, so incoming light is
// compressed and added to a painted base tone. Baked occlusion is in vertex colour.
export function storybook(material,{fill=.6,lit=.46,gain=1.1,shine=.1}={}){
  if(material.userData.storybook)return material
  material.userData.storybook=true
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
      vec3 paint=max(diffuseColor.rgb,vec3(.004));
      vec3 lamp=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/paint;
      lamp=1.-exp(-lamp*${gain.toFixed(3)});
      reflectedLight.directDiffuse=paint*(vec3(1.,.975,.945)*${fill.toFixed(3)}+lamp*${lit.toFixed(3)});
      reflectedLight.indirectDiffuse=vec3(0.);
      reflectedLight.directSpecular*=${shine.toFixed(3)};
      reflectedLight.indirectSpecular*=${shine.toFixed(3)};`)
  }
  material.customProgramCacheKey=()=>'storybook'+[fill,lit,gain,shine]
  return material
}
