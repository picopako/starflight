// Run against Vite so the test can inspect the rendered meshes and the rig.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
  const p=await browser.newPage({viewport:{width:1080,height:720},locale:'zh-CN'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await p.route('**/main.js*',async r=>{
    const source=await (await r.fetch()).text()
    await r.fulfill({contentType:'text/javascript',body:source+'\nwindow.run={T,V,flight,byId,camera,xr,steer,planTurn,startAt}'})
  })
  await p.addInitScript(()=>{
    const raf=window.requestAnimationFrame.bind(window)
    let last=-1,ms=0
    window.requestAnimationFrame=fn=>raf(t=>{if(t!==last){last=t;ms+=50}fn(ms)})
  })
  await p.goto(process.env.URL||'http://localhost:5299/')
  await p.waitForFunction(()=>window.run)
  const xrError=await p.evaluate(()=>{
    const {T,V,xr,camera,planTurn,steer,byId}=window.run
    const front=V(0,0,-1),head=new T.Euler(-.19,2.6,0,'YXZ')
    xr.active=true
    xr.roomLook.copy(front).applyEuler(head)
    xr.turn=-.81;xr.pitch=.27
    const route={target:byId.mars,end:V(.22,.23,.9),p:0}
    planTurn(route)
    route.p=.48;steer(route)
    const view=()=>xr.roomLook.clone().applyAxisAngle(V(0,1,0),-xr.roomYaw)
      .applyEuler(new T.Euler(xr.pitch,camera.rotation.y+xr.turn,0,'YXZ'))
    const first=view().angleTo(route.end.clone().negate())
    route.p=1
    steer(route)
    const last=view().angleTo(route.end.negate())
    xr.active=false
    xr.roomYaw=xr.pitch=xr.turn=0
    return Math.max(first,last)
  })
  assert(xrError<1e-6,'room heading must be accounted for at midpoint and arrival')
  for(const [id,stage] of [['mars',0],['jupiter',0],['mars',12],['jupiter',14],['m31',0],['opo0328a',0]]){
    await p.evaluate(id=>{
      const {camera,byId}=window.run
      camera.lookAt(byId[id].delta.clone().negate())
    },id)
    if(stage)await p.evaluate(n=>window.run.startAt(n-1),stage)
    else{
      await p.click('#atlas')
      await p.click('[data-id="'+id+'"]')
      await p.click('#go')
    }
    const motion=await p.evaluate(async()=>{
      const {flight,camera,V}=window.run,r=flight.route
      const from=flight.offset.clone()
      let moving=false,frames=0,error=0,locked
      while(flight.route){
        const facing=camera.getWorldDirection(V())
        if(r.p<.46&&flight.speed>0&&flight.offset.distanceTo(from)>0)moving=true
        if(r.p>=.46){
          locked??=facing.clone()
          error=Math.max(error,facing.angleTo(r.target.obj.position),facing.angleTo(locked))
        }
        frames++
        await new Promise(requestAnimationFrame)
      }
      return [frames,error,moving,!!locked]
    })
    assert(motion[2]&&motion[3]&&motion[1]<.01,id+' early lock '+motion)
    await p.waitForFunction(()=>!window.run.flight.route)
    const error=await p.evaluate(id=>{
      const {camera,V,byId}=window.run,b=byId[id]
      const dir=camera.getWorldDirection(V())
      const feature=({mars:[.284,.45],jupiter:[.647,.373]})[id]
      if(!feature){
        const field=b.obj.children[0]
        if(!field.children.some(m=>m.geometry.type==='SphereGeometry'))throw Error('Missing galaxy volume')
        const stars=field.children.find(m=>m.isPoints)
        stars.geometry.computeBoundingBox()
        if(stars.geometry.boundingBox.getSize(V()).z<.15)throw Error('Missing depth')
        return dir.angleTo(b.obj.position)
      }
      const [u,v]=feature,x=u*Math.PI*2,y=(v-.5)*Math.PI
      const point=V(-Math.cos(x)*Math.cos(y),Math.sin(y),Math.sin(x)*Math.cos(y))
      return dir.angleTo(b.obj.children[0].localToWorld(point))
    },id)
    assert(error<.01,id+' arrival error '+error)
    console.log(id,stage?'tour':'atlas',motion[0],'flight frames, arrival error',error)
    if(stage)await p.click('#leaveTour')
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
