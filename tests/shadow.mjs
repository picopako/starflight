// Detect a clipped black-hole lens by switching the sky behind it for each eye.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true})
try {
  const p=await browser.newPage()
  await p.route('**/main.js*',async r=>{
   const imports=(await (await r.fetch()).text()).split('const $=')[0]
   return r.fulfill({contentType:'text/javascript',body:imports+'window.modules={tiers,T,createWorld,Flight,byId,catalog}'})
 })
  await p.goto(process.env.URL||'http://localhost:5286/')
  const results=await p.evaluate(async()=>{
    const {T,createWorld,byId:{hole},catalog}=window.modules
    for(const b of catalog)b.d=Infinity
    const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.036,6000)
    const renderer=new T.WebGLRenderer({logarithmicDepthBuffer:true})
    renderer.setSize(64,64)
    const gl=renderer.getContext(),world=createWorld(scene,cam,window.modules.tiers.smooth)
    for(const child of scene.children)child.visible=false
    function center(color){
      scene.background=new T.Color(color)
      renderer.render(scene,cam)
      const pixels=new Uint8Array(8*8*4)
      gl.readPixels(28,28,8,8,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
      return pixels
    }
    const leaks=[]
    for(const ratio of [9.1,5,4,3,2,1.18]){
      hole.d=ratio*hole.r
      hole.delta.set(0,0,-hole.d)
      world.draw(hole,0)
      for(const eye of [-.032,.032]){
        cam.position.x=eye
        const a=center(0xff00ff),b=center(0x00ff00)
        if(a.some((n,i)=>n!==b[i]))leaks.push([eye,ratio])
      }
    }
    renderer.dispose()
    return leaks
  })
  assert.deepEqual(results,[])
  console.log('Black-hole centre occludes both backgrounds at all six approach distances in both eyes')
}finally{await browser.close()}
