// Vite only. Time solar rendering and a synchronized pixel readback.
import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await browser.newPage()
 await p.route('**/main.js*',async r=>{
   const imports=(await (await r.fetch()).text()).split('const $=')[0]
   return r.fulfill({contentType:'text/javascript',body:imports+'window.modules={tiers,T,createWorld,Flight,byId,catalog}'})
 })
 await p.goto(process.env.URL||'http://localhost:5299/')
 console.log(await p.evaluate(async()=>{
   const {T,createWorld,byId:{sun},catalog}=window.modules
   for(const b of catalog)b.d=Infinity
   const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.036,6000)
   const r=new T.WebGLRenderer({logarithmicDepthBuffer:true})
   r.setSize(1024,1024)
   const w=createWorld(scene,cam,window.modules.tiers.smooth)
   for(const child of scene.children)child.visible=false
   const gl=r.getContext(),pixel=new Uint8Array(4)
   const results=[]
   for(const ratio of [2.75,1.4,1.055]){
     sun.d=sun.r*ratio;sun.delta.set(0,0,-sun.d)
     w.draw(sun,0)
     await new Promise(resolve=>setTimeout(resolve,400))
     for(const cloud of [true,false]){
       const times=[]
       for(let i=0;i<34;i++){
         w.draw(sun,i/30)
         for(const o of sun.obj.children)if(o.isInstancedMesh)o.visible=cloud
         const t=performance.now()
         r.render(scene,cam)
         gl.readPixels(512,512,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
         if(i>=4)times.push(performance.now()-t)
       }
       times.sort((a,b)=>a-b)
       results.push({ratio,cloud,ms:times[15].toFixed(2),pixel:[...pixel]})
     }
   }
   return results
 }))
}finally{await browser.close()}
