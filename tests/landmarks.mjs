import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
  const page=await browser.newPage({viewport:{width:1280,height:800},locale:'zh-CN'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/main.js*',async r=>{
    const source=await (await r.fetch()).text()
    await r.fulfill({contentType:'text/javascript',body:source+'\nwindow.run={goto,flight,byId,clock}'})
  })
  await page.goto(process.env.URL||'http://localhost:5320/')
  await page.waitForFunction(()=>window.run)
  for(const [id,pin] of [['moon','a11'],['earth','aurora'],['jupiter','storm'],['saturn','rings'],['station','cabin'],['voyager','record']]){
    await page.evaluate(id=>{
      const {goto,flight,byId}=window.run
      goto(byId[id])
      flight.route.duration=.1
    },id)
    await page.waitForFunction(()=>!window.run.flight.route)
    await page.waitForTimeout(500)
    const pins=page.locator('[data-landmark]:visible')
    if(id==='moon'){
      assert.equal(await pins.count(),7)
      assert(!await page.isVisible('[data-landmark="ce4"]'))
      await page.evaluate(()=>window.run.clock.time+=Math.PI/.003)
      await page.waitForSelector('[data-landmark="ce4"]',{timeout:3000})
      assert(!await page.isVisible('[data-landmark="a11"]'))
      await page.evaluate(()=>window.run.clock.time-=Math.PI/.003)
      await page.waitForSelector('[data-landmark="a11"]',{timeout:3000})
    }
    console.log(id,await pins.allTextContents())
    await page.screenshot({path:'/tmp/sf16-'+id+'.jpg',quality:91})
    await page.click('[data-landmark="'+pin+'"]',{timeout:2000})
    assert.equal(await page.evaluate(()=>window.run.flight.route?.detail),pin==='record'?true:pin)
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
