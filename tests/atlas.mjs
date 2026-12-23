import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
  const p=await browser.newPage({viewport:{width:1280,height:800},locale:'zh-CN'})
  p.setDefaultTimeout(20000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await p.goto(process.env.URL||'http://localhost:5286/',{waitUntil:'domcontentloaded'})
  await p.waitForSelector('#hud:not([hidden])')
  // Photos keep the rendered frame and leave the interface out.
  const [download]=await Promise.all([p.waitForEvent('download'),p.keyboard.press('p')])
  assert.equal(download.suggestedFilename(),'starflight-station.png')
  const png=await readFile(await download.path())
  assert(png.length>200000,'photo looks blank: '+png.length+' bytes')
  await p.keyboard.press('m')
  assert.match(await p.innerText('#explored'),/0 \/ 37/)
  await p.click('#search')
  await p.keyboard.type('mars')
  assert.equal(await p.locator('.row:visible').count(),1,'letters typed in the search box must not trigger shortcuts')
  assert.equal(await p.locator('#content h3:visible').count(),1)
  await p.fill('#search','矮行星')
  assert.equal(await p.locator('.row:visible').count(),5)
  await p.fill('#search','zzz')
  assert.equal(await p.locator('.row:visible').count(),0)
  await p.fill('#search','')
  assert.equal(await p.locator('.row:visible').count(),37)
  await p.fill('#search','月球');await p.keyboard.press('Enter')
  await p.waitForSelector('#portrait canvas')
  const lit=await p.evaluate(()=>{
    const c=document.querySelector('#portrait canvas'),d=c.getContext('2d').getImageData(0,0,192,192).data
    return {middle:d[(96*192+96)*4],corner:d[3]}
  })
  assert(lit.middle>30&&lit.corner===0,JSON.stringify(lit))
  // The page styles its main canvas full screen. The portrait must not inherit that.
  assert((await p.locator('#portrait canvas').boundingBox()).width<=112)
  await p.click('#go')
  await p.waitForFunction(()=>/^剩余 \d+ s · /.test(document.querySelector('#eta').textContent))
  await p.waitForSelector('#path[hidden]',{state:'attached'})
  await p.reload({waitUntil:'domcontentloaded'})
  await p.waitForSelector('#hud:not([hidden])')
  await p.click('#atlas')
  assert.match(await p.innerText('#explored'),/1 \/ 37/)
  assert.equal(await p.locator('[data-id="moon"] .seen').count(),1)
  assert.deepEqual(errors,[])
  console.log('Search, visited marks, portrait, remaining time and photo passed')
}finally{await browser.close()}
