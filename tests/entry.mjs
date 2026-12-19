// Check the actual WebXR entry hit area with and without touch controls.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
  for(const [hasTouch,locale] of [[true,'zh-CN'],[false,'de-DE']]){
    const page=await browser.newPage({hasTouch,locale})
    await page.addInitScript(()=>Object.defineProperty(navigator,'xr',{value:{isSessionSupported:async()=>true}}))
    await page.goto(process.env.URL||'http://localhost:5299/')
    await page.waitForSelector('.pico-enter')
    for(const [width,height] of [[1280,720],[1024,600],[800,450],[390,844]]){
      await page.setViewportSize({width,height})
      const conflicts=await page.evaluate(()=>{
        const button=document.querySelector('.pico-enter')
        const r=button.getBoundingClientRect()
        const bad=[]
        if(r.top<0||r.left<0||r.right>innerWidth||r.bottom>innerHeight)bad.push('viewport')
        if(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)!==button)bad.push('hit')
        for(const el of document.querySelectorAll('#hud button,#hud input')){
          if(el===button||!el.getClientRects().length)continue
          const b=el.getBoundingClientRect()
          if(b.right>r.left&&b.left<r.right&&b.top<r.bottom&&b.bottom>r.top)bad.push(el.id)
        }
        return bad
      })
      assert.deepEqual(conflicts,[],locale+' '+width+' '+conflicts)
      if(width===1024&&hasTouch)await page.screenshot({path:'/tmp/entry12.jpg'})
    }
    await page.close()
  }
  console.log('VR entry is visible, clickable and clear of other controls across 8 layouts')
}finally{await browser.close()}
