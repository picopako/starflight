// Synthetic WebXR runtime, using actual browser WebGL for both eyes.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{await checkStereo()}finally{await browser.close()}
async function checkStereo(){
  const page=await browser.newPage({viewport:{width:1440,height:720},locale:'zh-CN'})
  const errors=[]
  page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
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
    window.captions=[]
    window.titles=[]
    const fill=CanvasRenderingContext2D.prototype.fillText
    CanvasRenderingContext2D.prototype.fillText=function(text,...args){
      if(this.canvas.width===1024&&this.canvas.height===232)window.captions.push(text)
      if(this.canvas.width===1712&&[61,102].includes(args[1]))window.titles.push(text)
      return fill.call(this,text,...args)
    }
    const frame={getJointPose:position=>({transform:{position}}),getViewerPose:()=>({views,transform:pose(0)}),getPose:()=>({transform:window.handRay||pose(0)})}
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
  if(process.env.PINS||process.env.HANDS||process.env.PALACE)await page.route('**/main.js*',async r=>{
    const source=await (await r.fetch()).text()
    await r.fulfill({contentType:'text/javascript',body:source+'\nwindow.run={startAt,eyelid,camera,get surface(){return surface},get tour(){return tour},T,xr,scene,flight,get aimed(){return aimedSite},enter(id){lesson=-1;goto(byId[id]);flight.route.duration=.1}}'})
  })
  await page.goto(process.env.URL||'http://localhost:5286/')
  async function choose(guided,hands=false){
    await page.click('.pico-enter')
    await page.waitForFunction(()=>window.titles.includes('选择飞行模式'))
    await page.waitForTimeout(250)
    await page.screenshot({path:'/tmp/choice11.jpg'})
    await page.evaluate(([guided,hands])=>{
      const x=guided?-.4:.4,w=Math.hypot(x,1.25)+1.25,d=Math.hypot(x,w)
      window.handRay={position:{x:0,y:0,z:0},orientation:{x:0,y:-x/d,z:0,w:w/d}}
      if(hands)window.session.inputSources=[{targetRayMode:'gaze',targetRaySpace:{}}]
      else window.pad.gamepad.buttons[1].touched=true
    },[guided,hands])
    if(!hands){
      await page.waitForTimeout(260)
      await page.evaluate(()=>window.pad.gamepad.buttons[0].pressed=true)
      await page.waitForTimeout(220)
      await page.evaluate(()=>window.pad.gamepad.buttons[0].pressed=false)
    }
    await page.waitForFunction(term=>window.captions.some(s=>s.includes(term)),guided?'星际漫游':'飞行教学')
    await page.evaluate(()=>{window.handRay=null;window.titles=[]})
    await page.waitForTimeout(160)
  }
  if(process.env.PINS){
    await choose(false,true)
    for(const [body,key,pad] of [['earth','typhoon',false],['moon','ce3',true]]){
      await page.evaluate(([body,pad])=>{
        if(pad){window.session.inputSources=[window.pad];window.pad.gamepad.buttons[1].touched=true}
        window.run.enter(body)
      },[body,pad])
      await page.waitForFunction(()=>!window.run.flight.route)
      await page.waitForTimeout(300)
      await page.evaluate(([key,pad])=>{
        const {xr,scene,T}=window.run
        const tag=scene.getObjectByName('site-'+key)
        if(!tag?.visible)throw Error('No visible label for '+key)
        const d=tag.position.clone().sub(xr.head).normalize().applyQuaternion(xr.orientation.clone().invert())
        const yaw=Math.atan2(-d.x,-d.z)
        const pitch=Math.asin(d.y)/(pad?1:2)
        const {x,y,z,w}=new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'))
        window.handRay={position:{x:0,y:0,z:0},orientation:{x,y,z,w}}
      },[key,pad])
      await page.waitForFunction(key=>window.run.aimed===key,key,{timeout:3000})
      await page.screenshot({path:'/tmp/sf16-xr-'+body+'.jpg',quality:94})
      await page.evaluate(pad=>{
        if(pad)window.pad.gamepad.buttons[5].pressed=true
        else{
          const p={x:-.1,y:-.3,z:-.38}
          window.session.inputSources.push({handedness:'left',hand:new Map([
            ['wrist',{...p,z:-.22}],['middle-finger-phalanx-proximal',{...p,z:-.31}],
            ['thumb-tip',p],['index-finger-tip',p]
          ])})
        }
      },pad)
      await page.waitForFunction(key=>window.run.flight.route?.detail===key,key,{timeout:4000})
      console.log('Direct flight',key,pad?'controller':'pinch')
    }
    await page.evaluate(()=>window.session.end())
    assert.deepEqual(errors,[])
    return
  }
  if(process.env.GAZE){
    await choose(true,true)
    // Simulate physical gaze elevations. The reticle traverses twice
    // that angle in the central field, in either direction.
    const aim=async(col,row)=>{
      await page.evaluate(([col,row])=>{
        const x=((col-1)*364+280)*1.08/1152,y=(456-[167,307,581][row])*1.08/1152
        const yaw=-Math.atan2(x,1.25)/2,pitch=Math.atan2(y,Math.hypot(x,1.25))/4
        const a=Math.sin(yaw),b=Math.cos(yaw),c=Math.sin(pitch),d=Math.cos(pitch)
        window.handRay={position:{x:0,y:0,z:0},orientation:{x:b*c,y:a*d,z:-a*c,w:b*d}}
      },[col,row])
    }
    const openPalm=async()=>{
      await page.evaluate(()=>{
        const pos=(x,z)=>({x,y:-.28,z})
        window.titles=[];window.handRay=null
        window.session.inputSources.push({handedness:'left',hand:new Map(Object.entries({
          wrist:pos(0,-.23),'middle-finger-phalanx-proximal':pos(0,-.31),
          'index-finger-phalanx-proximal':pos(-.035,-.31),'index-finger-tip':pos(-.035,-.39),
          'pinky-finger-phalanx-proximal':pos(.035,-.31),'middle-finger-tip':pos(0,-.39)
        }))})
      })
      await page.waitForFunction(()=>window.titles.length>0)
      await page.evaluate(()=>window.session.inputSources.splice(1))
    }
    await openPalm()
    await aim(2,0)
    await page.waitForTimeout(520)
    await page.screenshot({path:'/tmp/xr-upper.jpg'})
    await page.waitForFunction(()=>window.titles.includes('自由飞行'))
    await aim(0,2)
    await page.waitForTimeout(520)
    await page.screenshot({path:'/tmp/xr-lower.jpg'})
    await page.waitForFunction(()=>document.querySelector('#journey').hidden)
    // A left pinch, a system select event and ordinary flight are not
    // invitations to resume a saved tour.
    await page.evaluate(()=>{
      window.handRay=null
      const tip={x:-.12,y:-.3,z:-.4}
      window.session.inputSources.push({handedness:'left',hand:new Map(Object.entries({
        wrist:{...tip,z:-.24},'middle-finger-phalanx-proximal':{...tip,z:-.32},
        'thumb-tip':tip,'index-finger-tip':tip
      }))})
    })
    await page.waitForTimeout(450)
    await page.evaluate(()=>{
      window.session.inputSources.splice(1)
      const pose={position:{x:0,y:0,z:0},orientation:{x:0,y:0,z:0,w:1}}
      window.session.dispatchEvent(Object.assign(new Event('selectstart'),{
        inputSource:{targetRayMode:'transient-pointer'},frame:{getPose:()=>({transform:pose})}
      }))
    })
    await page.waitForTimeout(1300)
    assert(await page.evaluate(()=>document.querySelector('#journey').hidden),'unprompted tour restart')
    await openPalm()
    await aim(0,2)
    await page.waitForFunction(()=>!document.querySelector('#journey').hidden)
    await page.evaluate(()=>window.session.end())
    assert.deepEqual(errors,[])
    console.log('Upper and lower gaze, free flight, stray pinch/select and explicit resume passed')
    return
  }
  if(process.env.PALACE){
    // In the headset the tour faces the palace with a blink, never a swing.
    await choose(false,true)
    await page.evaluate(()=>{
      window.run.startAt(4);window.yaws=[]
      const step=()=>{const {surface,eyelid,xr,camera}=window.run
        if(surface&&!surface.descent)window.yaws.push([camera.rotation.y+xr.turn,eyelid.visible?eyelid.material.opacity:0,surface.rise])
        requestAnimationFrame(step)}
      step()
    })
    await page.waitForFunction(()=>window.yaws.some(y=>y[2]!=null)&&window.yaws.at(-1)[1]===0&&window.yaws.filter(y=>y[2]!=null).length>120,null,{timeout:60000})
    const yaws=await page.evaluate(()=>window.yaws)
    const jumps=yaws.map((y,i)=>i?[Math.abs(Math.atan2(Math.sin(y[0]-yaws[i-1][0]),Math.cos(y[0]-yaws[i-1][0]))),y[1]]:[0,1]).filter(j=>j[0]>.002)
    assert.equal(jumps.length,2,'one turn to the palace and one back')
    assert(jumps.every(j=>j[0]>1.8&&j[1]>.98),'the view only turns while dark')
    assert.equal(yaws.at(-1)[1],0)
    await page.evaluate(()=>window.session.end())
    assert.deepEqual(errors,[])
    console.log('Palace blink in the headset passed')
    return
  }
  if(process.env.HANDS){
    await choose(false,true)
    await page.screenshot({path:'/tmp/xr-pointing.jpg'})
    await page.evaluate(()=>{
      const joint=(x,z)=>({x,y:-.46,z:z-.17})
      const hand=new Map(Object.entries({
        wrist:joint(.16,-.23),'middle-finger-phalanx-proximal':joint(.16,-.31),
        'index-finger-phalanx-proximal':joint(.19,-.31),'index-finger-tip':joint(.19,-.39),
        'pinky-finger-phalanx-proximal':joint(.13,-.31),'middle-finger-tip':joint(.16,-.28),
        'thumb-tip':joint(.24,-.31)
      }))
      window.session.inputSources=[{handedness:'right',hand}]
    })
    await page.waitForFunction(()=>window.captions.some(s=>s.includes('抬起左手')))
    // Keep flying as the arm drops and the index points vertically down.
    await page.evaluate(()=>{
      const hand=window.session.inputSources[0].hand
      for(const p of hand.values())p.y=-.69
      hand.set('index-finger-phalanx-intermediate',{x:.19,y:-.726,z:-.48})
      hand.set('index-finger-tip',{x:.19,y:-.77,z:-.48})
    })
    await page.waitForTimeout(1250)
    assert(!await page.evaluate(()=>window.titles.includes('飞行教学')))
    await page.evaluate(()=>window.session.inputSources.push({handedness:'left',hand:new Map([['wrist',{x:-.17,y:-.28,z:-.34}]])}))
    await page.waitForFunction(()=>window.captions.some(s=>s.includes('摊开手掌')))
    await page.evaluate(()=>{
      const hand=window.session.inputSources[0].hand
      window.session.inputSources.splice(1)
      for(const p of hand.values())p.y=-.29
      hand.delete('index-finger-phalanx-intermediate')
      hand.get('index-finger-tip').z=hand.get('middle-finger-tip').z=-.56
    })
    await page.waitForFunction(()=>window.titles.includes('教学完成'))
    await page.waitForTimeout(1250)
    await page.screenshot({path:'/tmp/xr-palm.jpg'})
    // A raised palm, left or right, leaves the guided tour for free flight and opens the panel.
    for(const side of ['left','right']){
      await page.evaluate(()=>{window.session.inputSources=[];window.run.xr.menu=false;window.run.startAt(2)})
      await page.waitForFunction(()=>window.run.tour===2)
      await page.waitForTimeout(700)
      await page.evaluate(side=>{
        const m=side==='right'?1:-1,joint=(x,z)=>({x:x*m,y:-.29,z})
        window.session.inputSources=[{handedness:side,hand:new Map(Object.entries({
          wrist:joint(.16,-.40),'middle-finger-phalanx-proximal':joint(.16,-.48),
          'index-finger-phalanx-proximal':joint(.19,-.48),'index-finger-tip':joint(.19,-.56),
          'pinky-finger-phalanx-proximal':joint(.13,-.48),'middle-finger-tip':joint(.16,-.56),
          'thumb-tip':joint(.24,-.48)}))}]
      },side)
      await page.waitForFunction(()=>window.run.tour===-1&&window.run.xr.menu,null,{timeout:8000})
      assert(await page.evaluate(()=>!window.run.flight.route&&document.querySelector('#journey').hidden),side+' palm leaves the tour')
    }
    await page.evaluate(()=>window.session.end())
    assert.deepEqual(errors,[])
    console.log('Gaze choice, pointing, vertical descent, two hands and palm menu passed')
    return
  }
  if(process.env.AUTO){
    await choose(true)
    assert(await page.evaluate(()=>!document.querySelector('#journey').hidden))
    await page.evaluate(()=>window.session.end())
    assert.deepEqual(errors,[])
    console.log('Direct tour entry passed')
    return
  }
  if(process.env.RECORD){
    await page.click('#tour');await page.click('#legs');await page.click('[data-leg="20"]')
    await page.waitForSelector('#caption:text("唱片封套")',{timeout:60000})
    await choose(true)
    await page.evaluate(()=>{
      const joint=(x,z)=>({x,y:-.28,z})
      const hand=new Map(Object.entries({
        wrist:joint(.16,-.23),'middle-finger-phalanx-proximal':joint(.16,-.31),
        'index-finger-phalanx-proximal':joint(.13,-.31),'index-finger-tip':joint(.13,-.39),
        'thumb-tip':joint(.13,-.39)
      }))
      window.session.inputSources=[{handedness:'right',hand}]
    })
    await page.waitForTimeout(600)
    await page.evaluate(()=>window.session.inputSources[0].hand.get('thumb-tip').x=.05)
    await page.waitForTimeout(600)
    await page.evaluate(()=>window.session.inputSources=[])
    await page.waitForTimeout(150)
    assert(await page.evaluate(()=>!document.querySelector('#journey').hidden&&window.captions.some(t=>t.includes('金唱片'))))
    await page.screenshot({path:'/tmp/stereo-record.jpg'})
    await page.evaluate(()=>window.session.end())
    assert.deepEqual(errors,[])
    console.log('Stereo record close-up passed')
    return
  }
  await choose(false)
  await page.screenshot({path:'/tmp/lesson11.jpg'})
  await page.evaluate(()=>window.pad.gamepad.buttons[0].pressed=true)
  await page.waitForFunction(()=>window.captions.some(s=>s.includes('侧键加速')))
  await page.evaluate(()=>window.pad.gamepad.buttons[1].pressed=true)
  await page.waitForFunction(()=>window.captions.some(s=>s.includes('打开控制面板')))
  await page.evaluate(()=>{
    const b=window.pad.gamepad.buttons
    b[0].pressed=b[1].pressed=false
    b[4].pressed=true
  })
  await page.waitForFunction(()=>window.titles.includes('教学完成'))
  await page.evaluate(()=>{
    window.pad.gamepad.buttons[4].pressed=false
    const x=-84*1.08/1152,y=289*1.08/1152,w=Math.hypot(x,y,1.25)+1.25,d=Math.hypot(x,y,w)
    window.handRay={position:{x:0,y:0,z:0},orientation:{x:y/d,y:-x/d,z:0,w:w/d}}
  })
  await page.waitForTimeout(220)
  await page.evaluate(()=>window.pad.gamepad.buttons[0].pressed=true)
  await page.waitForTimeout(230)
  await page.evaluate(()=>{window.pad.gamepad.buttons[0].pressed=false;window.titles=[];window.handRay=null})
  await page.waitForTimeout(360)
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
  // Grip is below and to the right of the eyes. Select the station itself without a floating label.
  await page.evaluate(()=>{
    const position={x:.26,y:-.34,z:-.18}
    const a=-.26,b=.34,c=-3+.18
    const w=Math.hypot(a,b,c)-c,len=Math.hypot(a,b,w)
    window.handRay={position,orientation:{x:b/len,y:-a/len,z:0,w:w/len}}
    window.pad.gamepad.buttons[1].touched=true
  })
  await page.waitForTimeout(300)
  await page.screenshot({path:'/tmp/sg-ray.jpg'})
  await page.evaluate(()=>window.pad.gamepad.buttons[0].pressed=true)
  await page.waitForTimeout(440)
  assert.deepEqual(await page.evaluate(()=>window.titles),[])
  await page.evaluate(()=>window.pad.gamepad.buttons[0].pressed=false)
  await page.waitForTimeout(120)
  await page.evaluate(()=>window.pad.gamepad.buttons[5].pressed=true)
  await page.waitForFunction(()=>window.titles.some(t=>t.includes('天宫空间站  /  空间站')),null,{timeout:2500})
  await page.evaluate(()=>{
    window.pad.gamepad.buttons[5].pressed=false
    window.handRay=null
  })
  await page.waitForTimeout(150)
  await page.evaluate(()=>window.pad.gamepad.buttons[4].pressed=true)
  await page.waitForTimeout(200)
  await page.evaluate(()=>window.pad.gamepad.buttons[4].pressed=false)
  await page.waitForTimeout(200)
  await page.evaluate(()=>window.pad.gamepad.buttons[4].pressed=true)
  await page.waitForTimeout(500)
  await page.screenshot({path:'/tmp/sg-menu.jpg'})
  const pick=async (col,row,title)=>{
    await page.evaluate(([c,r])=>{
      const x=((c-1)*364+280)*1.08/1152,y=(456-[167,307,581][r])*1.08/1152
      const w=Math.hypot(x,y,1.25)+1.25,d=Math.hypot(x,y,w)
      window.handRay={position:{x:0,y:0,z:0},orientation:{x:y/d,y:-x/d,z:0,w:w/d}}
      window.titles=[]
      window.pad.gamepad.buttons[4].pressed=false
    },[col,row])
    await page.waitForTimeout(210)
    await page.evaluate(()=>window.pad.gamepad.buttons[0].pressed=true)
    if(!title){
      await page.waitForTimeout(650)
    }else await page.waitForFunction(title=>window.titles.some(s=>s.includes(title)),title,{timeout:4000})
    // Let the XR loop consume button-up before reusing the trigger to fly.
    await page.evaluate(()=>new Promise(resolve=>{
      window.pad.gamepad.buttons[0].pressed=false
      requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))
    }))
  }
  if(process.env.GUIDED){
    await pick(1,2,'自转与公转')
    await page.screenshot({path:'/tmp/sg-rate.jpg'})
    await pick(.45,0,'自转与公转')
    await page.evaluate(()=>window.pad.gamepad.buttons[0].pressed=true)
    await page.waitForTimeout(150)
    await page.evaluate(()=>{
      const x=(280+195)*1.08/1152,y=(456-167)*1.08/1152
      const w=Math.hypot(x,y,1.25)+1.25,d=Math.hypot(x,y,w)
      window.handRay.orientation={x:y/d,y:-x/d,z:0,w:w/d}
    })
    await page.waitForTimeout(270)
    assert(await page.evaluate(()=>parseFloat(window.titles.at(-1).split('转').at(-1))>10))
    await page.evaluate(()=>window.pad.gamepad.buttons[0].pressed=false)
    await pick(1,1,'1×')
    await pick(2,1,'天宫空间站')
    await pick(0,2,'行程目录')
    await page.screenshot({path:'/tmp/sg-legs.jpg'})
    await pick(0,1,null)
    await page.waitForFunction(()=>window.captions.some(t=>t.includes('月海')))
    await page.screenshot({path:'/tmp/sg-narration.jpg'})
    const toggle=async()=>{
      await page.evaluate(()=>window.pad.gamepad.buttons[4].pressed=true)
      await page.waitForTimeout(280)
      await page.evaluate(()=>window.pad.gamepad.buttons[4].pressed=false)
      await page.waitForTimeout(180)
    }
    await toggle()
    await pick(0,0,null)
    await page.waitForFunction(()=>window.captions.some(t=>t.includes('已暂停')))
    await toggle()
    await pick(2,0,null)
    assert.equal(await page.evaluate(()=>localStorage.getItem('starflight.route8')),'2')
    const press=async i=>{
      await page.evaluate(i=>window.pad.gamepad.buttons[i].pressed=true,i)
      await page.waitForTimeout(260)
      await page.evaluate(i=>window.pad.gamepad.buttons[i].pressed=false,i)
      await page.waitForTimeout(220)
    }
    const inFreeFlight=()=>page.evaluate(()=>document.querySelector('#journey').hidden)
    await press(3)
    assert(await inFreeFlight(),'clicking the stick after leaving must stay in free flight')
    await toggle();await pick(0,2,null)
    assert(!await inFreeFlight(),'explicit resume from the menu')
    await press(0)
    assert(await inFreeFlight(),'manual takeover')
    await press(3)
    assert(!await inFreeFlight(),'quick resume for a temporary takeover')
    await toggle()
    await pick(2,0,null)
    await toggle()
    console.log('XR slider drag, tour, captions, pause, interrupt and resume passed')
  }
  await pick(2,0,'操作帮助')
  await pick(0,0,'37 个地点')
  await page.screenshot({path:'/tmp/sg-xr-map.jpg'})
  await pick(1,1,'银河与河外')
  await pick(1,0,'人马座 A*')
  await page.screenshot({path:'/tmp/sg-xr-detail.jpg'})
  if(process.env.LUNAR){
    await pick(2,0,'天宫空间站')
    await pick(2,1,'8 处任务现场')
    await page.screenshot({path:'/tmp/sg-sites.jpg'})
    await pick(2,2,'自由选址')
    await pick(0,1,'自由选址')
    await page.screenshot({path:'/tmp/sg-chart.jpg'})
    await pick(2,2,'8 处任务现场')
    await pick(1,0,null)
    await page.waitForTimeout(13000)
    await page.screenshot({path:'/tmp/sg-landing.jpg'})
    await page.evaluate(()=>window.pad.gamepad.buttons[4].pressed=true)
    await page.waitForFunction(()=>window.titles.some(t=>t.includes('月面漫游')&&t.includes('雨海')),null,{timeout:3000})
    await page.screenshot({path:'/tmp/sg-surface.jpg'})
    await pick(1,0,'月面路标')
    await page.screenshot({path:'/tmp/sg-signs.jpg'})
    await pick(2,2,'自由选址')
    await pick(0,2,null)
  }
  await page.evaluate(()=>window.session.end())
  await page.waitForSelector('#hud:not([hidden])',{timeout:2000})
  assert.deepEqual(errors,[])
  console.log('Stereo render, 90 Hz request, controller menu and desktop return passed')
}
