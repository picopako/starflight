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
 const shot=async id=>page.screenshot({path:'/tmp/'+id+'.jpg',quality:89})
 await page.click('#atlas')
 assert.equal(await page.locator('.row').count(),37)
 await shot('atlas')
 await page.click('#close')
 for(const id of process.argv.slice(2)){
   await page.click('#atlas')
   if(id==='suns')await page.click('[data-id="tris"]')
   if(await page.locator('[data-stop="'+id+'"]').count())await page.click('[data-stop="'+id+'"]')
   else{
     await page.click('[data-id="'+id.replace('near-','')+'"]')
     assert.ok((await page.innerText('#content p')).length>18)
     await page.click(id.startsWith('near-')?'[data-stop="'+id.slice(5)+'"]':'#go')
   }
   if(id==='galaxy'){
     await page.waitForFunction(()=>document.querySelector('progress').value>.42)
     await shot('deep-flight')
   }
   await page.waitForSelector('#path[hidden]',{state:'attached'})
   await page.waitForTimeout(470)
   await shot(id)
   console.log(id,await page.innerText('#place'))
   if(['activeSun','storm','aurora','typhoon'].includes(id)){
     // Read the actual WebGL buffer with orbital motion paused, excluding DOM
     // overlays, the pilot and the background. Reject a static surface.
     const changed=await page.evaluate(async()=>{
       const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl2')
       const w=canvas.width,h=canvas.height
       function sample(){
         const a=new Uint8Array(w*h*4)
         gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a)
         return a
       }
       await new Promise(requestAnimationFrame)
       const a=sample()
       for(let i=0;i<30;i++)await new Promise(requestAnimationFrame)
       if(canvas.width!==w||canvas.height!==h)return -1
       const b=sample()
       let n=0,total=0
       for(let y=Math.floor(h*.32);y<h*.68;y++)for(let x=Math.floor(w*.4);x<w*.6;x++){
         const i=(y*w+x)*4
         if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>12)n++
         total++
       }
       return n/total
     })
     assert.ok(changed>.003,id+' static surface or viewport changed '+changed)
     console.log(id,'changed pixels',Math.round(changed*1000)/10+'%')
   }
   if(id==='voyager'){
     await page.click('#special button:last-child')
     await page.click('#zoom')
     await page.waitForSelector('#path[hidden]',{state:'attached'})
     await page.waitForTimeout(300)
     await shot('record')
   }
   if(id==='lab'){
     await page.click('#special button:first-child')
     await page.waitForFunction(()=>document.querySelector('#special button:nth-child(2)'))
     await page.waitForTimeout(4000)
     await shot('foil')
     await page.click('#special button:nth-child(2)')
     await page.waitForSelector('#path[hidden]',{state:'attached'})
     await page.waitForTimeout(600);await shot('wrapped')
   }
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
