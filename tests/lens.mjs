import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {lightPaths} from '../blackhole.js'
import {DataUtils} from 'three'
const {data,width,height}=lightPaths().image
const read=(i,j,k)=>DataUtils.fromHalfFloat(data[(j*width+i)*4+k])
for(let i=0;i<width;i++){
  const end=read(i,0,2)
  assert(end>0&&end<=4*Math.PI)
  if(i>width/2){
    assert(end>Math.PI)
    assert(Math.abs(read(i,height-1,1)*2-end)<.05)
  }
}
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await browser.newPage({viewport:{width:1360,height:860},locale:'zh-CN'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await p.goto(process.env.URL||'http://localhost:5299/',{waitUntil:'domcontentloaded'})
 await p.click('#labels')
 for(const id of ['core','photon','disk']){
   await p.click('#atlas')
   if(id!=='core')await p.click('[data-id="hole"]')
   await p.click('[data-stop="'+id+'"]')
   await p.waitForSelector('#path[hidden]',{state:'attached'})
   await p.waitForTimeout(720)
   await p.screenshot({path:'/tmp/lens-'+id+'.jpg',quality:94})
   console.log(id,await p.innerText('#place'))
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
