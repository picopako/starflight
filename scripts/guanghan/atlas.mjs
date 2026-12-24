// Paints the shared 2048px texture atlas with canvas vectors: node scripts/guanghan/atlas.mjs OUT.png
import {chromium} from 'playwright-core'
import {readFileSync,writeFileSync} from 'node:fs'
const here=new URL('.',import.meta.url),read=f=>readFileSync(new URL(f,here),'utf8')
const cells=JSON.parse(read('cells.json'))
const seals=Object.fromEntries(['gong','han','guang'].map(k=>[k,'data:image/svg+xml;base64,'+Buffer.from(read('seal/'+k+'.svg')).toString('base64')]))
const browser=await chromium.launch({channel:'chrome',headless:true})
const page=await browser.newPage()
page.on('pageerror',e=>{console.error(e);process.exitCode=1})
await page.setContent('<canvas></canvas>')
await page.addScriptTag({content:read('paint.js')})
const url=await page.evaluate(([c,s])=>paint(c,s),[cells,seals])
writeFileSync(process.argv[2],Buffer.from(url.split(',')[1],'base64'))
await browser.close()
