import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
Object.defineProperty(globalThis,'navigator',{value:{languages:['zh-CN']},configurable:true})
const {guidebook,itinerary}=await import('../navigation.js')
const browser=await chromium.launch({channel:'chrome'})
try{
  const p=await browser.newPage({viewport:{width:1200,height:750},locale:'zh-CN'})
  const errors=[]
  p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await p.addInitScript(()=>{
    const raf=window.requestAnimationFrame.bind(window)
    let last=-1,ms=0
    window.requestAnimationFrame=fn=>raf(t=>{if(t!==last){last=t;ms+=50}fn(ms)})
  })
  await p.goto(process.env.URL||'http://localhost:5299/',{waitUntil:'domcontentloaded'})
  p.setDefaultTimeout(90000)
  const shot=async name=>p.screenshot({path:'/tmp/eight-'+name+'.jpg',quality:91})
  await p.click('#tour')
  for(const n of [4,5,6,22,23,24,25,27,32]){
    const i=n-1
    await p.click('#legs')
    await p.click('[data-leg="'+i+'"]')
    await p.waitForFunction(([hint,last])=>document.querySelector('#caption').textContent.includes(last?'猜想一':hint),[itinerary[i][1],n===32])
    console.log(guidebook[i][0])
    const advance=async frames=>p.evaluate(async f=>{for(let j=0;j<f;j++)await new Promise(requestAnimationFrame)},frames)
    await advance(n===6?140:n===4||n===5?188:62)
    await shot(n)
    if(n===32)for(const [j,text] of [[2,'猜想二'],[3,'猜想三']]){
      await p.waitForFunction(t=>document.querySelector('#caption').textContent.includes(t),text)
      await advance(70);await shot('end'+j)
    }
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
