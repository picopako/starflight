import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {itinerary} from '../navigation.js'
const browser=await chromium.launch({channel:'chrome',headless:true})
try {
  const p=await browser.newPage({viewport:{width:1080,height:720},locale:'zh-CN'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  p.on('requestfailed',r=>errors.push(r.url()))
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  // Advance by one supported 50 ms simulation step per browser frame.
  await p.addInitScript(()=>{
    const raf=window.requestAnimationFrame.bind(window)
    let previous=-1,ms=0
    window.requestAnimationFrame=fn=>raf(t=>{
      if(previous!==t){previous=t;ms+=50}
      fn(ms)
    })
  })
  await p.goto(process.env.URL||'http://localhost:5286/')
  await p.click('#tour')
  const names=await p.evaluate(async()=>{
    const stages=[]
    let last='',everMoving=false
    while(!document.querySelector('#journey').hidden){
      const stage=document.querySelector('#stage').innerText
      const state=document.querySelector('#state').innerText
      if(state==='减速')everMoving=true
      if(last!==stage){
        last=stage
        stages.push(stage);console.log(stage)
      }
      await new Promise(requestAnimationFrame)
    }
    if(!everMoving)throw Error('No deceleration')
    return stages
  })
  assert.equal(names.length,itinerary.length)
  assert.equal(await p.innerText('#place'),'宇宙的尽头')
  assert.deepEqual(errors,[])
  console.log('Full guided route passed',names)
}finally{await browser.close()}
