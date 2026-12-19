import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {sites} from '../lunar.js'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const page=await browser.newPage({viewport:{width:1360,height:860},locale:'zh-CN'})
 const errors=[]
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 page.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(0,400));errors.push(m.text())}})
 await page.addInitScript(()=>{
   const raf=window.requestAnimationFrame.bind(window)
   let previous=-1,ms=0
   window.requestAnimationFrame=fn=>raf(t=>{if(previous!==t){previous=t;ms+=50}fn(ms)})
 })
 await page.goto(process.env.URL||'http://localhost:5286/',{waitUntil:'domcontentloaded'})
 const shot=async id=>page.screenshot({path:'/tmp/'+id+'.jpg',quality:92})
 for(const s of sites){
   if(process.argv.length>2&&!process.argv.includes(s.id))continue
   await page.click('#atlas')
   await page.click('[data-stop="landing"]')
   assert.equal(await page.locator('[data-site]').count(),8)
   await shot('landings')
   await page.click('[data-site="'+s.id+'"]')
   await page.waitForFunction(name=>document.querySelector('#place').textContent===name,s.name)
   await page.waitForSelector('#state:text("悬停")')
   await page.waitForSelector('#message[hidden]',{state:'attached'})
   await shot(s.id)
   console.log(s.id,await page.innerText('#meta'))
   if(s.id==='ce3'){
     const bookmark=await page.evaluate(()=>localStorage.getItem('starflight.route8'))
     await page.click('#special button:text("月面地出")')
     await page.waitForTimeout(450)
     assert(await page.evaluate(()=>document.querySelector('#journey').hidden))
     assert.equal(await page.evaluate(()=>localStorage.getItem('starflight.route8')),bookmark)
   }
   await page.keyboard.down('e')
   await page.waitForTimeout(350)
   await page.keyboard.up('e')
   await page.waitForTimeout(210)
   assert.ok(!(await page.innerText('#meta')).includes('高度 1.6 m'))
   await page.click('#special button:text("返回月轨")')
   await page.waitForSelector('#place:text("月球")')
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
