import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {lunarPoint,signpost} from '../lunar.js'
const a=lunarPoint(0,179)
assert.equal(Math.round(signpost(a,lunarPoint(0,-179)).deg),90)
assert(Math.abs(signpost(a,lunarPoint(0,-179)).km-60.63)<.1)
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const page=await browser.newPage({viewport:{width:1360,height:860},locale:'zh-CN'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto(process.env.URL||'http://localhost:5299/',{waitUntil:'domcontentloaded'})
 await page.click('#atlas');await page.click('[data-stop="landing"]')
 const {x,y,width,height}=await page.locator('.lunarMap').boundingBox()
 await page.mouse.click(x+width*.83,y+height*.28)
 const start=await page.innerText('#coordinates')
 assert.match(start,/N.*E/)
 await page.screenshot({path:'/tmp/chart.jpg'})
 await page.click('#choosePoint')
 await page.waitForSelector('#place:text("自由着陆点")')
 await page.waitForSelector('#state:text("悬停")')
 await page.screenshot({path:'/tmp/wild.jpg'})
 await page.click('#special button:text("月面路标")')
 assert.match(await page.innerText('[data-site="ce3"]'),/km/)
 await page.screenshot({path:'/tmp/signs.jpg'})
 await page.click('[data-site="ce3"]')
 await page.waitForSelector('#place:text("玉兔号")')
 assert.deepEqual(errors,[])
 console.log('Lunar map, bearing, custom descent and navigation passed',start)
}finally{await browser.close()}
