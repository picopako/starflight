import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {languages,chooseLanguage} from '../locales.js'
assert.equal(chooseLanguage(['zh-HK']),'zh-TW')
assert.equal(chooseLanguage(['zh-SG']),'zh-CN')
assert.equal(chooseLanguage(['pt-PT','es-MX']),'es')
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1360,height:820},locale:'en'})
 const errors=[]
 p.on('pageerror',e=>{console.log(e);errors.push(e.message)})
 p.setDefaultTimeout(18000)
 for(const lang of languages){
   await p.goto((process.env.URL||'http://localhost:5299/')+'?lang='+lang,{waitUntil:'domcontentloaded'})
   await p.waitForSelector('#hud:not([hidden])')
   await p.click('#settings')
   assert.equal(await p.inputValue('#languages'),lang)
   await p.click('#close')
   await p.click('#atlas')
   const namesInMap=await p.innerText('#content')
   if(!lang.startsWith('zh')&&lang!=='ja')assert(!/[一-鿿]/.test(namesInMap),namesInMap)
   await p.click('#guidebook')
   assert.equal(await p.locator('[data-leg]').count(),32)
   const names=await p.innerText('#content')
   if(!lang.startsWith('zh')&&lang!=='ja')assert(!/[一-鿿]/.test(names),names)
   await p.click('[data-leg="0"]')
   await p.waitForTimeout(250)
   const guide=await p.innerText('#journey')
   console.log(lang,guide.replaceAll('\n',' '))
   if(!lang.startsWith('zh')&&lang!=='ja')assert(!/[一-鿿]/.test(guide))
   await p.screenshot({path:'/tmp/i18n-'+lang+'.jpg'})
   await p.click('#leaveTour')
   await p.setViewportSize({width:lang==='fr'?844:1360,height:lang==='fr'?390:820})
 }
 await p.click('#settings')
 await p.selectOption('#languages','fr')
 await p.waitForURL(/lang=fr/)
 await p.goto(process.env.URL||'http://localhost:5299/')
 await p.waitForSelector('#hud:not([hidden])')
 assert.equal(await p.getAttribute('html','lang'),'fr')
 await p.click('#tour')
 assert.match(await p.innerText('#journey'),/Tiangong/)
 assert.deepEqual(errors,[])
}finally{await browser.close()}
