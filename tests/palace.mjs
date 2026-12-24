// Guanghan Palace: hidden on approach, revealed midway through the tour stop,
// released by any manual look, turned back for the earthrise and freed on leaving.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true})
const errors=[]
async function open(){
  const page=await browser.newPage({viewport:{width:960,height:600},locale:'zh-CN'})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(['error','warning'].includes(m.type())&&!/ReadPixels/i.test(m.text()))errors.push(m.text())})
  await page.addInitScript(()=>{
    const raf=window.requestAnimationFrame.bind(window)
    let previous=-1,ms=0
    window.requestAnimationFrame=fn=>raf(t=>{if(previous!==t){previous=t;ms+=50}fn(ms)})
  })
  await page.route('**/main.js*',async r=>{
    // Keep hold of the surface while it is still only a preview of the landing.
    const source=(await (await r.fetch()).text()).replace('const content=site?','const content=staged=site?')
    await r.fulfill({contentType:'text/javascript',body:'let staged;'+source+`
;window.run={get surface(){return surface},get turning(){return !!surfaceTurn},get tour(){return tour},camera,renderer,flight,
 get aim(){return azimuth({x:palaceSite.x-surface.eye.x,z:palaceSite.z-surface.eye.z})},wrap}
;{const step=()=>{const s=surface||staged,p=s?.palace;if(p){const visible=p.group.children.some(o=>o.name!==''&&o.visible||o.type==='Group'&&o.visible)
  ;(window.log??=[]).push({flying:!surface,ready:p.ready,visible,yaw:camera.rotation.y,descent:s.descent})}requestAnimationFrame(step)};requestAnimationFrame(step)}`})
  })
  await page.goto(process.env.URL||'http://localhost:5286/',{waitUntil:'domcontentloaded'})
  await page.waitForSelector('#hud:not([hidden])')
  return page
}
const arrive=async page=>{
  await page.click('#tour');await page.click('#legs')
  await page.click('[data-leg]:has-text("玉兔号")')
  await page.waitForFunction(()=>run.surface?.palace?.ready&&!run.flight.route&&!run.surface.descent,null,{timeout:60000})
}
const away=page=>page.evaluate(()=>Math.abs(run.wrap(run.aim-run.camera.rotation.y)))
async function guided(){
  const page=await open()
  await arrive(page)
  assert(await away(page)>1.8,'the landing view faces away from the palace')
  await page.waitForFunction(()=>run.turning,null,{timeout:30000})
  await page.waitForFunction(()=>!run.turning&&run.surface.rise==null,null,{timeout:30000})
  assert(await away(page)<.02,'the tour turns to face the palace')
  await page.waitForFunction(()=>run.surface?.rise!=null,null,{timeout:30000})
  await page.waitForFunction(()=>!run.turning,null,{timeout:30000})
  assert(Math.abs(await page.evaluate(()=>run.wrap(run.camera.rotation.y)))<.02,'the earthrise faces home again')
  const log=await page.evaluate(()=>window.log)
  assert(log.some(l=>l.flying)&&log.some(l=>!l.flying&&l.descent),'the approach was observed')
  assert(!log.some(l=>(l.flying||l.descent)&&l.visible),'the palace stays hidden until touchdown')
  assert(log.some(l=>l.visible),'the palace appears on the surface')
  await page.waitForFunction(()=>!run.surface,null,{timeout:60000})
  await page.close()
}
async function manual(){
  const page=await open()
  await arrive(page)
  await page.waitForFunction(()=>run.turning,null,{timeout:30000})
  await page.mouse.move(480,250);await page.mouse.down();await page.mouse.move(520,250,{steps:3});await page.mouse.up()
  assert(!await page.evaluate(()=>run.turning),'a drag cancels the turn')
  const yaw=await page.evaluate(()=>run.camera.rotation.y)
  await page.waitForTimeout(500)
  assert.equal(await page.evaluate(()=>run.camera.rotation.y),yaw,'the view stays where the visitor left it')
  // Coming and going must not leave geometry or textures behind.
  const memory=[]
  for(let i=0;i<3;i++){
    await page.click('#atlas');await page.click('[data-stop="landing"]');await page.click('[data-site="ce3"]')
    await page.waitForFunction(()=>run.surface?.palace?.shown&&run.surface.palace.ready&&!run.flight.route&&!run.surface.descent,null,{timeout:60000})
    await page.waitForTimeout(200)
    await page.click('#special button:text("返回月轨")')
    await page.waitForFunction(()=>!run.surface&&!run.flight.route,null,{timeout:60000})
    await page.waitForTimeout(200)
    memory.push(await page.evaluate(()=>[run.renderer.info.memory.geometries,run.renderer.info.memory.textures]))
  }
  console.log('Geometries and textures after each visit',JSON.stringify(memory))
  assert(memory[2][0]<=memory[1][0]&&memory[2][1]<=memory[1][1],'leaving frees the palace')
  await page.close()
}
try{
  await Promise.all([guided(),manual()])
  assert.deepEqual(errors,[])
  console.log('Palace reveal, takeover, return and release passed')
}finally{await browser.close()}
