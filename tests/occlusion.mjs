// Run against Vite. Put a luminous screen behind Earth and compare both eye views.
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
    const {T,createWorld,byId:{earth,sun,moon},catalog}=window.modules
    for(const b of catalog)b.d=Infinity
    const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.036,6000)
    const renderer=new T.WebGLRenderer({logarithmicDepthBuffer:true})
    renderer.setSize(256,256)
    const world=createWorld(scene,cam,window.modules.tiers.smooth)
    async function approach(distance,width){
      earth.d=distance
      earth.delta.set(0,0,-earth.d)
      world.draw(earth,0)
      const deadline=performance.now()+6000
      while(earth.obj.userData.maps.some(t=>!t.image)||earth.obj.userData.maps[0].image.width<width){
        if(performance.now()>deadline)throw Error('Earth maps not loaded')
        await new Promise(requestAnimationFrame)
      }
      renderer.render(scene,cam)
      return earth.obj.userData.maps[0].image.width
    }
    if(await approach(400000,768)!==768)throw Error('Unexpected distant texture')
    await approach(19000,2048)
    for(const obj of scene.children)obj.visible=obj===earth.obj||obj===cam
    cam.children.forEach(o=>o.visible=false)
    const screen=new T.Mesh(new T.PlaneGeometry(4000,4000),
      new T.MeshBasicMaterial({color:0xff00ff,transparent:true,depthWrite:false}))
    screen.position.z=-2600
    scene.add(screen)
    const gl=renderer.getContext()
    function read(visible){
      screen.visible=visible
      renderer.render(scene,cam)
      const data=new Uint8Array(256*256*4)
      gl.readPixels(0,0,256,256,gl.RGBA,gl.UNSIGNED_BYTE,data)
      return data
    }
    const eyes=[-.032,.032]
    const results=eyes.map(x=>{
      cam.position.x=x
      const a=read(false),b=read(true)
      let leaks=0,outside=0
      for(let i=0;i<256*256;i++){
        if(a[i*4]===b[i*4]&&a[i*4+2]===b[i*4+2])continue
        const r=Math.hypot(i%256-127.5,Math.floor(i/256)-127.5)
        if(r<74)leaks++
        if(r>90)outside++
      }
      return {leaks,outside,name:'screen'}
    })
    // Align discs explicitly to exercise full and partial eclipses, independent
    // of the optional scale changes used in nearby planetary views.
    function check(name,front,back,offset,radius){
      for(const b of [earth,moon,sun])if(b.obj)b.obj.visible=false
      const distance=earth.d
      if(back===sun)earth.d=Infinity
      back.delta.set(offset,0,-1).setLength(back.d)
      world.draw(back,2)
      earth.d=distance
      front.obj.visible=true
      for(const x of eyes){
        cam.position.x=x
        back.obj.visible=false
        const a=read(false)
        back.obj.visible=true
        const b=read(false)
        let leaks=0,outside=0
        for(let i=0;i<256*256;i++){
          if(a[i*4]===b[i*4]&&a[i*4+1]===b[i*4+1]&&a[i*4+2]===b[i*4+2])continue
          const r=Math.hypot(i%256-127.5,Math.floor(i/256)-127.5)
          if(r<radius)leaks++
          if(r>radius+5)outside++
        }
        results.push({name,leaks,outside})
      }
    }
    sun.d=2.2e6
    check('total',earth,sun,0,75)
    check('partial',earth,sun,.28,75)
    // Keep both bodies outside each other's close-view scale transition.
    earth.d=35500
    moon.d=18600
    moon.delta.set(0,0,-moon.d)
    world.draw(moon,2)
    check('lunar transit',moon,earth,-.17,19)
    return results
  })
  for(const eye of results){
    assert.equal(eye.leaks,0)
    assert.ok(eye.outside>({screen:35000,total:50,partial:3000,'lunar transit':3200})[eye.name],JSON.stringify(eye))
  }
  console.log('Earth occlusion passed',results)
}finally{await browser.close()}
