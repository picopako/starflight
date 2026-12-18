// Vite only. Sample actual geometry (including overview scale and orbit changes).
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await browser.newPage()
 await p.route('**/main.js*',async r=>{
   const imports=(await (await r.fetch()).text()).split('const $=')[0]
   return r.fulfill({contentType:'text/javascript',body:imports+'window.modules={T,createWorld,Flight,byId,catalog}'})
 })
 await p.goto(process.env.URL||'http://localhost:5299/')
 const results=await p.evaluate(async()=>{
   const {T,createWorld,Flight,byId}=window.modules
   const f=new Flight(),scene=new T.Scene(),cam=new T.PerspectiveCamera()
   const w=createWorld(scene,cam,true)
   const results=[]
   for(const id of ['moon','earth','jupiter','saturn','sun','venus','mercury','mars','uranus','neptune']){
     const b=byId[id]
     f.goto(b)
     w.prepare(b,false,f.route)
     const sizes=[]
     while(f.route){
       f.cruise(.01)
       w.update(0,{},null,.01,1,0,f.heading,f.speed,f.route)
       w.draw(b,0)
       sizes.push(b.obj.scale.x/b.obj.position.length())
     }
     results.push({id,reverse:sizes.some((x,i)=>i>0&&x<sizes[i-1]-.000001),end:sizes.at(-1)})
   }
   return results
 })
 console.log(results)
 for(const x of results)assert(!x.reverse&&x.end>.1&&x.end<.6,x.id)
}finally{await browser.close()}
