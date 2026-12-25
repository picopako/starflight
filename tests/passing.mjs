// Between Earth and the Moon the two globes may cross on screen, but one must
// always be wholly in front, and the order may only change while they are apart.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true}),errors=[]
let crossings=0
async function fly(phase){
  const page=await browser.newPage({viewport:{width:320,height:200},locale:'zh-CN'})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.addInitScript(()=>{
    const raf=window.requestAnimationFrame.bind(window);let previous=-1,ms=0
    window.requestAnimationFrame=fn=>raf(t=>{if(previous!==t){previous=t;ms+=40}fn(ms)})
  })
  await page.route('**/main.js*',async r=>{
    const source=await (await r.fetch()).text()
    await r.fulfill({contentType:'text/javascript',body:source+`
;window.run={goto,flight,byId};window.log=[]
;{const step=()=>{const a=byId.earth,b=byId.moon
  if(a.obj?.visible&&b.obj?.visible){
    const [x,y]=[a,b].map(o=>{const d=o.obj.position.length();return {km:o.obj.userData.kmPerUnit.value*d,sin:Math.min(1,o.obj.scale.x/d)}})
    const gap=a.obj.position.angleTo(b.obj.position)-Math.asin(x.sin)-Math.asin(y.sin)
    window.log.push({gap,cut:gap<0&&Math.abs(x.km-y.km)<x.km*x.sin+y.km*y.sin,front:x.km<y.km})
  }
  requestAnimationFrame(step)};requestAnimationFrame(step)}`})
  })
  await page.goto(process.env.URL||'http://localhost:5286/',{waitUntil:'domcontentloaded'})
  await page.waitForSelector('#hud:not([hidden])')
  for(const id of ['moon','earth','moon']){
    await page.evaluate(([id,phase])=>{if(phase!=null)run.byId.moon.orbit.angle=phase;window.log=[];run.goto(run.byId[id])},[id,id==='moon'?phase:null])
    await page.waitForFunction(()=>!run.flight.route,null,{timeout:60000})
    await page.waitForTimeout(700)
    const log=await page.evaluate(()=>window.log)
    assert(!log.some(l=>l.cut),`globes intersect on the way to ${id} at phase ${phase}`)
    for(let i=1;i<log.length;i++)if(log[i].gap<0&&log[i-1].gap<0)
      assert.equal(log[i].front,log[i-1].front,`order flips mid-crossing on the way to ${id} at phase ${phase}`)
    crossings+=log.some(l=>l.gap<0)
  }
  await page.close()
}
try{
  await Promise.all([[0,5.25],[2.1,5.6],[4.2,5.8]].map(async phases=>{for(const p of phases)await fly(p)}))
  assert(crossings>0,'the scan includes real crossings')
  assert.deepEqual(errors,[])
  console.log('Earth and Moon pass without intersecting,',crossings,'crossings')
}finally{await browser.close()}
