// Fly through several cells and two cycles of the final exhibit, then leave via the atlas.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
  const p=await browser.newPage({viewport:{width:960,height:640},locale:'zh-CN'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await p.route('**/main.js*',async r=>{
    const source=await (await r.fetch()).text()
    await r.fulfill({contentType:'text/javascript',body:source+'\nwindow.inspectEnd=()=>[exhibit?.mode,vision,flight.speed,flight.anchor.id,space.visible]'})
  })
  await p.addInitScript(()=>{
    const raf=window.requestAnimationFrame.bind(window)
    let last=-1,ms=0
    window.requestAnimationFrame=fn=>raf(t=>{if(t!==last){last=t;ms+=50}fn(ms)})
  })
  await p.goto(process.env.URL||'http://localhost:5299/')
  await p.click('#tour');await p.click('#legs');await p.click('[data-leg="31"]')
  await p.waitForFunction(()=>window.inspectEnd()[0]==='horizon')
  await p.keyboard.down('Shift');await p.keyboard.down('w')
  const states=await p.evaluate(async()=>{
    const changes=[]
    for(let i=0;i<1430;i++){
      await new Promise(requestAnimationFrame)
      const [mode,vision,speed,id,outer]=window.inspectEnd()
      if(mode!=='horizon'||id!=='horizon'||outer||i>3&&speed<=0)throw Error('Left exhibit or stalled at '+i)
      if(changes.at(-1)!==vision)changes.push(vision)
    }
    return changes
  })
  assert.deepEqual(states.slice(0,9),[-1,0,1,2,-1,0,1,2,-1])
  await p.keyboard.up('w');await p.keyboard.up('Shift')
  await p.click('#atlas');await p.click('[data-id="mars"]');await p.click('#go')
  await p.waitForSelector('#place:text("火星")')
  assert(await p.evaluate(()=>window.inspectEnd()[4]))
  assert.deepEqual(errors,[])
  console.log('Two exhibit loops at full thrust and atlas departure passed')
}finally{await browser.close()}
