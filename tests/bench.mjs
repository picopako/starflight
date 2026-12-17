import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--ignore-gpu-blocklist',...(process.env.UNCAP?['--disable-frame-rate-limit','--disable-gpu-vsync']:[])]})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 p.on('pageerror',console.error)
 p.on('console',m=>{if(m.type()==='error')console.error(m.text())})
 await p.goto(process.env.URL||'http://localhost:5286/')
 await p.waitForSelector('#hud:not([hidden])')
 await p.waitForTimeout(2500)
 console.log(await p.evaluate(async()=>{
  const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl2')
  const trace=[],start=performance.now()
  let last=start
  await new Promise(done=>requestAnimationFrame(function step(t){
   if(t>last)trace.push(t-last)
   last=t
   if(t-start>=5000) done()
   else requestAnimationFrame(step)
  }))
  trace.sort((a,b)=>a-b)
  return {renderer:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),width:canvas.width,height:canvas.height,samples:trace.length,fps:trace.length*1000/(last-start),p50:trace[Math.floor(trace.length*.5)],p95:trace[Math.floor(trace.length*.95)]}
 }))
}finally{await browser.close()}
