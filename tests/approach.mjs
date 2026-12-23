// Vite only. Sample actual geometry (including overview scale and orbit changes).
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await browser.newPage()
 await p.route('**/main.js*',async r=>{
   const imports=(await (await r.fetch()).text()).split('const $=')[0]
   return r.fulfill({contentType:'text/javascript',body:imports+'window.modules={tiers,T,createWorld,Flight,byId,catalog}'})
 })
 await p.goto(process.env.URL||'http://localhost:5299/')
 const results=await p.evaluate(async()=>{
   const {T,createWorld,Flight,byId}=window.modules
   const f=new Flight(),scene=new T.Scene(),cam=new T.PerspectiveCamera()
   const w=createWorld(scene,cam,window.modules.tiers.smooth)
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
       if(id==='sun'){
         const halo=b.obj.children.find(o=>o.isMesh&&o.geometry.type==='PlaneGeometry')
         const limb=1/Math.sqrt(1-sizes.at(-1)**2)
         if(Math.abs(halo.scale.x/1.9-limb)>1e-6)throw Error('Detached solar corona')
       }
     }
     results.push({id,reverse:sizes.some((x,i)=>i>0&&x<sizes[i-1]-.000001),end:sizes.at(-1)})
   }
   f.goto(byId.sun,'system');f.cruise(20)
   for(let i=0;i<320;i++){
     f.tick(.25)
     w.update(0,{},null,.01,0,0,f.heading,0,null)
     const {sun,venus,earth,moon,mars}=byId
     for(const b of [sun,venus,earth,moon,mars])w.draw(b,0)
     const radius=b=>b.obj.position.distanceTo(sun.obj.position)
     const orbit=moon.obj.position.distanceTo(earth.obj.position)+moon.obj.scale.x
     if(radius(earth)-orbit<=radius(venus)+venus.obj.scale.x||
        radius(earth)+orbit>=radius(mars)-mars.obj.scale.x)throw Error('Lunar orbit crosses a neighbour')
   }
   return results
 })
 console.log(results)
 for(const x of results)assert(!x.reverse&&x.end>.1&&x.end<.6,x.id)
}finally{await browser.close()}
