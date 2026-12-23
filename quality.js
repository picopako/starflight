// Rendering tiers. Each one matches a headset generation, not a taste:
//   smooth    PICO 4 / 4 Pro / Neo 3 and other Adreno 6xx devices (XR2 Gen 1)
//   balanced  PICO 4 Ultra and other Adreno 7xx devices (XR2 Gen 2)
//   high      PICO Space Pro and desktop GPUs
// `smooth` stays close to the single setting headsets used before tiers existed.
export const tiers={
  smooth:{
    label:'流畅',scale:.81,foveation:.8,msaa:false,
    earth:'2k_earth_daymap.jpg',clouds:'2k_earth_clouds.jpg',keep:4,anisotropy:2,
    loops:[4,8],galaxySteps:6,haze:.6,shadow:1024,reflections:false
  },
  balanced:{
    label:'均衡',scale:.9,foveation:.6,msaa:true,
    earth:'4k_earth_daymap.jpg',clouds:'2k_earth_clouds.jpg',keep:8,anisotropy:4,
    loops:[5,9],galaxySteps:8,haze:1,shadow:1024,reflections:true
  },
  high:{
    label:'精细',scale:1,foveation:.4,msaa:true,
    earth:'8k_earth_daymap.jpg',clouds:'clouds.webp',keep:12,anisotropy:8,
    loops:[7,12],galaxySteps:14,haze:1,shadow:2048,reflections:true
  }
}
export const modes=['auto',...Object.keys(tiers)]
const key='starflight.quality'

function fromGpu(gpu,headset){
  const adreno=+(/Adreno\D*(\d{3})/i.exec(gpu||'')?.[1]||0)
  if(adreno>=800)return headset?'high':'balanced'
  if(adreno>=700)return 'balanced'
  return 'smooth'
}
// Model names come first. A headset that shipped after this list was written
// is placed by its GPU, and anything unrecognised gets the cheapest tier.
export function detectTier({userAgent='',mobile=false,gpu=()=>''}){
  if(!mobile)return 'high'
  if(/PICO\s*Space\s*Pro/i.test(userAgent))return 'high'
  if(/PICO\s*4\s*Ultra|Quest\s*3/i.test(userAgent))return 'balanced'
  if(/PICO\s*(4|Neo|G3)|Quest\s*(2|Pro)/i.test(userAgent))return 'smooth'
  return fromGpu(gpu(),/PICO|Quest|\bVR\b|XR|X11; Linux/i.test(userAgent))
}
// MSAA is fixed when the main context is created, so ask a throwaway one.
export function probeGpu(){
  try{
    const gl=document.createElement('canvas').getContext('webgl2')
    const info=gl.getExtension('WEBGL_debug_renderer_info')
    const name=gl.getParameter(info?info.UNMASKED_RENDERER_WEBGL:gl.RENDERER)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return String(name)
  }catch{return ''}
}
function readMode(){
  let saved
  try{saved=localStorage.getItem(key)}catch{}
  const asked=new URLSearchParams(globalThis.location?.search).get('quality')
  return [asked,saved].find(x=>modes.includes(x))||'auto'
}
export function saveMode(mode){
  try{localStorage.setItem(key,mode)}catch{}
}
export function chooseQuality(mobile){
  const mode=readMode()
  const auto=detectTier({userAgent:navigator.userAgent,mobile,gpu:probeGpu})
  const tier=mode==='auto'?auto:mode
  return {...tiers[tier],mode,auto,tier,mobile,loops:tiers[tier].loops.slice()}
}

// Watch real frame intervals inside a headset session and give up detail in
// order of how little it is noticed: edge resolution, volumetric samples, then
// refresh rate. It only steps down, so quality never oscillates mid-flight.
export function governor(quality,apply){
  let period=0,count=0,late=0,strikes=0,level=0,settle=0
  const steps=[
    ()=>apply.foveation(Math.max(quality.foveation,.8)),
    ()=>{quality.loops=[3,5];apply.foveation(1)},
    ()=>apply.frameRate(72)
  ]
  return {
    get level(){return level},
    start(hz){
      period=1000/(hz||90);count=late=strikes=level=0;settle=180
      quality.loops=tiers[quality.tier].loops.slice()
    },
    rate(hz){if(hz)period=1000/hz},
    // `busy` marks loading and arrival, when a hitch says nothing about load.
    sample(ms,busy=false){
      if(level>=steps.length||!period)return
      if(busy||ms>250){settle=90;count=late=0;return}
      if(settle>0){settle--;return}
      count++
      if(ms>period*1.4)late++
      if(count<120)return
      strikes=late>count*.2?strikes+1:0
      count=late=0
      if(strikes<2)return
      steps[level++]();strikes=0;settle=120
    }
  }
}
