import assert from 'node:assert/strict'
import {detectTier,governor,tiers} from '../quality.js'
const ua=device=>`Mozilla/5.0 (X11; Linux x86_64; ${device} OS5.20.0 like Quest) AppleWebKit/537.36 PicoBrowser/14.74.82 Chrome/125.0 VR Safari/537.36 OculusBrowser/7.0`
const tier=(userAgent,gpu='')=>detectTier({userAgent,mobile:true,gpu:()=>gpu})
assert.equal(tier(ua('PICO 4')),'smooth')
assert.equal(tier(ua('PICO Neo 3')),'smooth')
assert.equal(tier(ua('PICO 4 Ultra')),'balanced')
assert.equal(tier(ua('PICO Space Pro')),'high')
// Models without a known name fall back to the GPU, then to the cheapest tier.
assert.equal(tier(ua('PICO Next'),'Adreno (TM) 830'),'high')
assert.equal(tier(ua('PICO Next'),'Adreno (TM) 740'),'balanced')
assert.equal(tier(ua('PICO Next')),'smooth')
assert.equal(tier('Mozilla/5.0 (Linux; Android 15) Mobile','Adreno (TM) 830'),'balanced','phones never get the headset high tier')
assert.equal(detectTier({mobile:false}),'high')

function watch(name='balanced'){
  const calls=[],quality={...tiers[name],tier:name,loops:tiers[name].loops.slice()}
  const g=governor(quality,{foveation:x=>calls.push(['fov',x]),frameRate:x=>calls.push(['hz',x])})
  g.start(90)
  return {g,calls,quality,run(ms,n,busy){for(let i=0;i<n;i++)g.sample(typeof ms==='function'?ms(i):ms,busy)}}
}
let w=watch();w.run(11.1,5000);assert.deepEqual(w.calls,[],'steady 90 Hz keeps full detail')
w=watch();w.run(i=>i%20?11.1:30,5000);assert.deepEqual(w.calls,[],'occasional hitches are ignored')
w=watch();w.run(22.2,5000,true);assert.deepEqual(w.calls,[],'loading is ignored')
w=watch();w.run(22.2,5000)
assert.deepEqual(w.calls,[['fov',.8],['fov',1],['hz',72]],'sustained load sheds detail in order')
assert.deepEqual(w.quality.loops,[3,5])
w.g.start(90);assert.deepEqual(w.quality.loops,tiers.balanced.loops,'a new session starts at full detail')
assert.equal(w.g.level,0)
for(const {loops,galaxySteps,scale} of Object.values(tiers))assert(loops[0]<=loops[1]&&galaxySteps>0&&scale<=1)
console.log('Tier detection and frame-rate governor passed')
