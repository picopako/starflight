import * as T from 'three'
import {V} from './universe.js'
import {landmarks,stops} from './orbits.js'
import {canvasMap} from './models.js'
import {t} from './locales.js'
import {labelDistance} from './xr/target.mjs'

// Anchor each pin to the rotating mesh. Keep the text on a common plane
// facing the pilot so looking at a label never moves it out of reach.
export function surfaceMarkers(scene,camera,visit){
  const entries=Object.entries(landmarks).map(([key,[u,v]])=>{
    const lat=(v-.5)*Math.PI,lon=u*2*Math.PI
    const normal=V(-Math.cos(lon)*Math.cos(lat),Math.sin(lat),Math.sin(lon)*Math.cos(lat))
    return {key,body:stops[key][1],title:t(stops[key][0]),normal}
  })
  entries.push(
    {key:'cabin',body:'station',title:t(stops.cabin[0]),local:V(0,0,9.02)},
    {key:'record',body:'voyager',title:t('近看唱片'),local:V(0,.05,1.119)},
    {key:'rings',body:'saturn',title:t(stops.rings[0]),local:V(1.7,0,0)}
  )
  const center=V(),right=V(),up=V(),eye=V(),toward=V(),axis=V(0,1,0),point=V()
  const visible=[],group=new T.Group()
  scene.add(group)
  const plane=new T.PlaneGeometry(1,1)
  const overlay={transparent:true,depthTest:false,depthWrite:false,toneMapped:false}
  const gold=new T.MeshBasicMaterial({...overlay,color:0xffd690})
  const circle=new T.CircleGeometry(.14,16)
  function createPin(item){
    const map=canvasMap(512,122,c=>{
      c.fillStyle='#071625ef';c.strokeStyle='#ffd690';c.lineWidth=4
      c.beginPath();c.roundRect(3,3,506,116,38);c.fill();c.stroke()
      c.fillStyle='#fff4da';c.textBaseline='middle';c.font='600 54px system-ui'
      c.fillText(item.title,28,59,377)
      c.beginPath();c.moveTo(430,79);c.lineTo(468,41);c.moveTo(436,41);c.lineTo(468,41);c.lineTo(468,73);c.stroke()
    })
    const name=new T.Mesh(plane,new T.MeshBasicMaterial({...overlay,map}))
    name.name='site-'+item.key
    name.scale.set(.49,.117,1)
    const dot=new T.Mesh(circle,gold)
    dot.scale.set(.04,.04,1)
    const line=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),new T.LineBasicMaterial({...overlay,color:0xffdb9a,opacity:.78}))
    line.frustumCulled=false
    line.renderOrder=8001;dot.renderOrder=8002;name.renderOrder=8003
    group.add(line,dot,name)
    Object.assign(item,{line,dot,name})
  }
  function desktop(item,x,y,side,index){
    if(!item.tag){
      const tag=document.createElement('button')
      tag.dataset.landmark=item.key
      const text=document.createElement('span')
      text.textContent=item.title+'  ↗'
      tag.append(text)
      tag.onclick=()=>visit(item.key)
      document.getElementById('markers').append(tag)
      item.tag=tag
    }
    const tag=item.tag
    const w=innerWidth,h=innerHeight
    const dx=side*Math.min(w*.15,158)
    const tx=T.MathUtils.clamp(x+dx,68,w-68)
    const ty=T.MathUtils.clamp(Math.min(y-20,index.last-39),104,h-(w<690?288:188))
    if(ty>index.last-35)return
    index.last=ty
    tag.hidden=false
    tag.style.transform='translate('+tx+'px,'+ty+'px) translate(-50%,-50%)'
    tag.style.setProperty('--length',Math.hypot(x-tx,y-ty)+'px')
    tag.style.setProperty('--angle',Math.atan2(y-ty,x-tx)+'rad')
  }
  function draw(b,xr){
    visible.length=0
    for(const item of entries){
      if(item.tag)item.tag.hidden=true
      if(item.name)item.name.visible=item.dot.visible=item.line.visible=false
    }
    if(!b?.obj?.visible||b.d>7*b.r||b.d<b.r*1.38||!entries.some(item=>item.body===b.id))return
    const globe=b.id==='saturn'?b.obj:b.obj.children[0]
    center.copy(b.obj.position).normalize()
    if(xr.active&&xr.source==='controller'&&center.dot(xr.rayDirection)<.76)return
    right.crossVectors(center,axis)
    if(right.lengthSq()<1e-6)right.set(1,0,0)
    else right.normalize()
    up.crossVectors(right,center)
    globe.updateWorldMatrix(true,false)
    eye.copy(xr.active?xr.head:camera.position)
    globe.worldToLocal(eye)
    if(!xr.active)camera.updateMatrixWorld()
    for(const item of entries){
      if(item.body!==b.id)continue
      if(item.normal){
        if(eye.dot(item.normal)<=1.01)continue
      }else if(item.key==='rings'){
        // Discard a section of the ring hidden by the planet.
        toward.subVectors(item.local,eye)
        if(point.copy(eye).addScaledVector(toward,T.MathUtils.clamp(-eye.dot(toward)/toward.lengthSq(),0,1)).lengthSq()<1)continue
      }else if(eye.z<item.local.z||item.key==='record'&&b.d<.0025)continue
      point.copy(item.normal||item.local).applyMatrix4(globe.matrixWorld)
      if(xr.active){
        point.sub(xr.head).normalize()
        if(point.dot(xr.look)<.38||point.dot(center)<.15)continue
        const scale=2.5/point.dot(center)
        item.x=point.dot(right)*scale;item.y=point.dot(up)*scale
        if(!item.side||Math.abs(item.x)>.035)item.side=item.x<0?-1:1
      }else{
        toward.subVectors(point,camera.position)
        if(toward.transformDirection(camera.matrixWorldInverse).z>=0)continue
        point.project(camera)
        if(Math.abs(point.x)>.99||Math.abs(point.y)>.99||point.z>1)continue
        item.x=(1+point.x)*innerWidth/2;item.y=(1-point.y)*innerHeight/2
        if(!item.side||Math.abs(point.x)>.03)item.side=point.x<0?-1:1
      }
      visible.push(item)
    }
    visible.sort((a,b)=>xr.active?a.y-b.y:b.y-a.y)
    let hit=Infinity,selected
    for(const side of [-1,1]){
      const row={last:Infinity}
      let last=-Infinity
      for(const item of visible){
        if(item.side!==side)continue
        if(!xr.active){desktop(item,item.x,item.y,side,row);continue}
        if(!item.name)createPin(item)
        const {name,dot,line,x,y}=item
        name.visible=dot.visible=line.visible=true
        dot.position.copy(xr.head).addScaledVector(center,2.5).addScaledVector(right,x).addScaledVector(up,y)
        dot.lookAt(xr.head)
        const ty=Math.max(last+.154,y+.053)
        last=ty
        name.position.copy(dot.position).addScaledVector(right,side*.39).addScaledVector(up,ty-y)
        name.lookAt(xr.head)
        const pos=line.geometry.attributes.position
        pos.setXYZ(0,...dot.position);pos.setXYZ(1,...name.position);pos.needsUpdate=true
        name.material.color.setHex(0xffffff)
        if(!xr.trackingLabel)continue
        const d=Math.min(labelDistance(name,xr.rayOrigin,xr.rayDirection,.009),
          labelDistance(dot,xr.rayOrigin,xr.rayDirection))
        if(d<hit){hit=d;selected=item}
      }
    }
    if(selected){
      selected.name.material.color.setHex(0x76ffe0)
      xr.placeCursor(hit)
    }
    return selected?.key
  }
  return draw
}
