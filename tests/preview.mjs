import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome',args:['--enable-webgl','--ignore-gpu-blocklist'],headless:true})
try{
const p=await browser.newPage({viewport:{width:1440,height:900},locale:'zh-CN'})
p.on('console',m=>{if(m.type()!=='debug')console.log(m.type(),m.text().slice(0,1800))})
p.on('pageerror',e=>console.log(e.stack))
await p.goto(process.env.URL||'http://localhost:5286/')
await p.waitForTimeout(2000)
await p.screenshot({path:'/tmp/sg-home.jpg',quality:91})
console.log((await p.locator('body').innerText()).slice(0,300))
for(const id of process.argv.slice(2)){
  await p.click('#atlas',{timeout:2000})
  await p.click('[data-id="'+id+'"]',{timeout:2000})
  await p.click('#go')
  await p.waitForSelector('#path[hidden]',{state:'attached',timeout:24000})
  await p.waitForTimeout(550)
  await p.screenshot({path:'/tmp/sg-'+id+'.jpg',quality:89})
  console.log(id,await p.locator('#meta').innerText())
}
} finally{await browser.close()}
