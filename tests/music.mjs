import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const page=await browser.newPage({locale:'zh-CN'})
 await page.addInitScript(()=>{
   const connect=AudioNode.prototype.connect
   AudioNode.prototype.connect=function(dest,...rest){
     if(dest===this.context.destination){
       window.meter=this.context.createAnalyser()
       connect.call(this,window.meter)
     }
     return connect.call(this,dest,...rest)
   }
 })
 await page.goto(process.env.URL||'http://localhost:5299/',{waitUntil:'domcontentloaded'})
 const volume=async()=>page.evaluate(()=>{
   const a=new Float32Array(meter.fftSize)
   meter.getFloatTimeDomainData(a)
   return Math.sqrt(a.reduce((n,v)=>n+v*v,0)/a.length)
 })
 await page.click('#atlas')
 await page.waitForTimeout(1200)
 const start=await volume()
 await page.click('#close')
 await page.click('#sound')
 await page.waitForTimeout(1300)
 const muted=await volume()
 await page.click('#sound')
 await page.waitForTimeout(900)
 const resumed=await volume()
 console.log({start,muted,resumed})
 assert(start>.001&&muted<.0001&&resumed>.001)
}finally{await browser.close()}
