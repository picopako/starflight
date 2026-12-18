import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const page=await browser.newPage({viewport:{width:1360,height:860},locale:'zh-CN'})
 const errors=[]
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 page.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(0,350));errors.push(m.text())}})
 await page.addInitScript(()=>{
   const raf=window.requestAnimationFrame.bind(window)
   let previous=-1,ms=0
   window.requestAnimationFrame=fn=>raf(t=>{if(previous!==t){previous=t;ms+=50}fn(ms)})
 })
 await page.goto(process.env.URL||'http://localhost:5286/',{waitUntil:'domcontentloaded'})
 await page.waitForSelector('#hud:not([hidden])')
 await page.click('#settings');await page.click('[data-rate="0"]');await page.click('#close')
 const shot=async id=>page.screenshot({path:'/tmp/sf3/'+id+'.jpg',quality:89})
 await page.click('#atlas')
 assert.equal(await page.locator('.row').count(),36)
 await shot('atlas')
 await page.click('#close')
 for(const id of process.argv.slice(2)){
   await page.click('#atlas')
   if(await page.locator('[data-stop="'+id+'"]').count())await page.click('[data-stop="'+id+'"]')
   else{
     await page.click('[data-id="'+id.replace('near-','')+'"]')
     assert.ok((await page.innerText('#content p')).length>18)
     await page.click(id.startsWith('near-')?'[data-stop="'+id.slice(5)+'"]':'#go')
   }
   await page.waitForSelector('#path[hidden]',{state:'attached'})
   await page.waitForTimeout(470)
   await shot(id)
   console.log(id,await page.innerText('#place'))
   if(id==='voyager'){
     await page.click('#special button')
     await page.click('#zoom')
     await page.waitForSelector('#path[hidden]',{state:'attached'})
     await page.waitForTimeout(300)
     await shot('record')
   }
   if(id==='lab'){
     await page.click('#special button')
     await page.waitForTimeout(2300)
     await shot('foil')
   }
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
