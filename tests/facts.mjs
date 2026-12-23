import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {remarks} from '../journey.js'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
  await Promise.all([['zh-CN',0],['ko',6],['de',4]].map(async([lang,column])=>{
    const p=await (await browser.newContext({viewport:{width:1280,height:800}})).newPage()
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    await p.goto((process.env.URL||'http://localhost:5286/')+'?lang='+lang,{waitUntil:'domcontentloaded'})
    await p.waitForSelector('#hud:not([hidden])')
    await p.click('#atlas');await p.click('[data-id="mars"]')
    assert.equal(await p.locator('.facts div').count(),5)
    const card=await p.innerText('.facts')
    assert.match(card,/6,779 km/)
    if(lang==='de')assert(!/[一-鿿]/.test(card),card)
    await p.click('#close');await p.click('#tour')
    const first=await p.textContent('#caption')
    await p.waitForFunction(text=>document.querySelector('#caption').textContent===text,remarks[0][column],{timeout:20000})
    assert.notEqual(first,remarks[0][column])
    assert.match(await p.innerText('#stage'),/^1 \/ 32/)
    assert.deepEqual(errors,[])
  }))
  console.log('Fact cards and follow-up remarks passed in three languages')
}finally{await browser.close()}
