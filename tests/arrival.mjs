import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
  const p=await browser.newPage({viewport:{width:1080,height:720},locale:'zh-CN'})
  const errors=[]
  p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
  p.on('console',m=>{if(m.type()==='error'){console.error(m.text().slice(0,420));errors.push(m.text())}})
  await p.route('**/main.js*',async r=>{
    const source=await (await r.fetch()).text()
    await r.fulfill({contentType:'text/javascript',body:source+'\nwindow.run={flight,byId,startAt}'})
  })
  await p.addInitScript(()=>{
    const raf=window.requestAnimationFrame.bind(window)
    let last=-1,ms=0
    window.requestAnimationFrame=fn=>raf(t=>{if(t!==last){last=t;ms+=50}fn(ms)})
  })
  await p.goto(process.env.URL||'http://localhost:5299/')
  await p.waitForFunction(()=>window.run)
  const shot=async name=>p.screenshot({path:'/tmp/arr9-'+name+'.jpg',quality:90})
  const wait=async frames=>p.evaluate(async f=>{for(let j=0;j<f;j++)await new Promise(requestAnimationFrame)},frames)
  const list=process.argv.slice(2).map(Number)
  for(const n of list.length?list:[2,3,4,5,19,21,22,23,25,27,29,30,32]){
    await p.evaluate(i=>window.run.startAt(i-1),n)
    for(const u of n===2?[.5,.7,.82]:[.6,.85]){
      await p.waitForFunction(k=>{const r=window.run.flight.route;return !r||!r.next&&r.p>k},u)
      await shot(n+'-'+u)
    }
    await p.waitForFunction(()=>!window.run.flight.route)
    await wait(n===23?90:28)
    if(n===19)assert(await p.evaluate(()=>window.run.byId.pluto.obj.visible))
    if(n===2)assert(await p.evaluate(()=>window.run.flight.cabin))
    await shot(n)
    console.log('Arrival',n)
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
