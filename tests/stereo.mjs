// Synthetic WebXR runtime, using actual browser WebGL for both eyes.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
  const page=await browser.newPage({viewport:{width:1440,height:720},locale:'zh-CN'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error'||m.type()==='warning'&&!/ReadPixels|readPixels/.test(m.text()))errors.push(m.text())})
  await page.addInitScript(benchmark=>{
    delete window.XRWebGLBinding
    WebGL2RenderingContext.prototype.makeXRCompatible=async()=>{}
    window.XRWebGLLayer=class{
      constructor(session,gl){window.gl=gl}
      framebufferWidth=1440
      framebufferHeight=720
      framebuffer=null
      getViewport(v){return {x:v.eye==='left'?0:720,y:0,width:720,height:720}}
    }
    const pose=x=>({matrix:[1,0,0,0,0,1,0,0,0,0,1,0,x,0,0,1],position:{x,y:0,z:0},orientation:{x:0,y:0,z:0,w:1}})
    const views=['left','right'].map((eye,i)=>({eye,transform:pose((i-.5)*.064),projectionMatrix:[1,0,0,0,0,1,0,0,0,0,-1.000015,-1,0,0,-.0900007,0]}))
    const pad={targetRayMode:'tracked-pointer',handedness:'left',targetRaySpace:{},gamepad:{buttons:Array.from({length:6},()=>({pressed:false})),axes:[0,0,0,0]}}
    window.pad=pad
    const frame={getViewerPose:()=>({views,transform:pose(0)}),getPose:()=>({transform:pose(0)})}
    Object.defineProperty(navigator,'xr',{value:{isSessionSupported:async()=>true,requestSession:async()=>{
      const session=Object.assign(new EventTarget(),{
        visibilityState:'visible',renderState:{},inputSources:[pad],supportedFrameRates:[72,90],
        async updateTargetFrameRate(hz){window.rate=hz},
        updateRenderState(state){Object.assign(this.renderState,state)},
        requestReferenceSpace:async()=>new EventTarget(),
        requestAnimationFrame:fn=>requestAnimationFrame(t=>{
          if(!benchmark)return fn(t,frame)
          const before=performance.now()
          fn(t,frame)
          const gl=window.gl
          gl.readPixels(720,360,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
          ;(window.trace??=[]).push(performance.now()-before)
        }),
        cancelAnimationFrame:id=>cancelAnimationFrame(id),
        async end(){this.dispatchEvent(new Event('end'))}
      })
      window.session=session
      return session
    }}})
  },!!process.env.BENCH)
  await page.goto('http://localhost:5286/')
  await page.click('.pico-enter')
  await page.waitForTimeout(1300)
  assert.equal(await page.evaluate(()=>window.rate),90)
  if(process.env.BENCH){
    await page.evaluate(()=>window.trace=[])
    await page.waitForTimeout(5000)
    console.log(await page.evaluate(()=>{
      const a=window.trace.sort((a,b)=>a-b)
      return {samples:a.length,p50:a[Math.floor(a.length*.5)],p95:a[Math.floor(a.length*.95)],overBudget:a.filter(t=>t>1000/90).length}
    }))
  }
  await page.screenshot({path:'/tmp/sg-stereo.jpg'})
  await page.evaluate(()=>window.pad.gamepad.buttons[4].pressed=true)
  await page.waitForTimeout(500)
  await page.screenshot({path:'/tmp/sg-menu.jpg'})
  await page.evaluate(()=>window.session.end())
  await page.waitForSelector('#hud:not([hidden])',{timeout:2000})
  assert.deepEqual(errors,[])
  console.log('Stereo render, 90 Hz request, controller menu and desktop return passed')
}finally{await browser.close()}
