import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {canvasMap} from './models.js'

// True 3D Blender-modeled Guanghan Palace (广寒宫) loaded from ./models/guanghan.glb
// with articulated rigid-joint animations (Wu Gang chopping + 3D tumbling wood splinters,
// Jade Rabbit pounding + swirling elixir steam, Chang'e welcoming + 3D flowing silk ribbons).
// Placed behind the Chang'e 3 / Yutu landing view (x = -4.2, z = 22.8, facing the rover).
export function guanghanPalace(groundHeight){
  const root=new T.Group()
  const gx=-4.2,gz=22.8
  root.position.set(gx,groundHeight(gx,gz),gz)
  root.rotation.y=2.84

  // Warm palace lantern illumination spilling onto the lunar surface & 3D architecture
  const palaceLight=new T.PointLight(0xffcf82,4.2,18,1.5)
  palaceLight.position.set(0,3.2,3.6)
  root.add(palaceLight)
  const frontFill=new T.PointLight(0xd4eaff,1.8,16,1.6)
  frontFill.position.set(-1.5,2.4,5.4)
  root.add(frontFill)

  // Articulated 3D node handles populated once guanghan.glb finishes loading
  const rig={
    wgTorso:null,wgArms:null,notch:null,
    rabUpper:null,rabPestle:null,
    ceRoot:null,ceHead:null,ceArmL:null,ceArmR:null,
    ribbons:[],lanterns:[]
  }

  let model=null,disposed=false
  const loader=new GLTFLoader()
  loader.load('./models/guanghan.glb',gltf=>{
    if(disposed)return
    model=gltf.scene
    // Stay hidden during orbital approach preview; revealed as soon as lunar surface updates run.
    model.visible=false
    model.traverse(o=>{
      if(o.isMesh){
        o.castShadow=o.receiveShadow=true
        if(o.name==='OsmanthusFoliage'){
          o.material.alphaTest=.22
          o.material.transparent=false
          o.material.side=T.DoubleSide
          o.castShadow=false
        }else if(o.name.startsWith('ChangE_Ribbon')){
          o.material=o.material.clone()
          o.material.side=T.DoubleSide
          o.material.transparent=true
          o.material.opacity=.88
          rig.ribbons.push({mesh:o,base:new Float32Array(o.geometry.attributes.position.array)})
        }
      }
      if(o.name==='WuGang_Torso')rig.wgTorso=o
      else if(o.name==='WuGang_Arms')rig.wgArms=o
      else if(o.name==='AxeNotchGlow')rig.notch=o
      else if(o.name==='Rabbit_Upper')rig.rabUpper=o
      else if(o.name==='Rabbit_Pestle')rig.rabPestle=o
      else if(o.name==='ChangE')rig.ceRoot=o
      else if(o.name==='ChangE_Head')rig.ceHead=o
      else if(o.name==='ChangE_ArmL')rig.ceArmL=o
      else if(o.name==='ChangE_ArmR')rig.ceArmR=o
      else if(o.name.startsWith('Lantern_'))rig.lanterns.push(o)
    })
    root.add(model)
  })

  // 1. Real 3D Sculpted Tumbling Wood Splinters & Golden Bark Shards (bursting from tree trunk on axe strike)
  const splinterCount=28
  const splinterGeo=new T.CylinderGeometry(.012,.042,.19,5)
  splinterGeo.scale(1.3,1,.45) // Flat irregular wood-chip wedge
  const splinterMat=new T.MeshStandardMaterial({
    color:0xd89a4a,roughness:.58,metalness:.1,emissive:0x6b3d0a,emissiveIntensity:.45
  })
  const splinters=new T.InstancedMesh(splinterGeo,splinterMat,splinterCount)
  splinters.castShadow=true
  splinters.frustumCulled=false
  root.add(splinters)
  const sData=Array.from({length:splinterCount},()=>({
    pos:new T.Vector3(0,-99,0),vel:new T.Vector3(),rot:new T.Euler(),ang:new T.Vector3(),scale:1,life:0
  }))
  const dummy=new T.Object3D()
  function burstSplinters(){
    // Trunk notch in Three.js Y-up space: Blender (5.25 - 0.30, -1.85 - 0.02, 1.18) -> Three (4.95, 1.18, 1.87)
    for(let i=0;i<splinterCount;i++){
      const s=sData[i]
      s.pos.set(4.94+(Math.random()-.5)*.16,1.18+(Math.random()-.5)*.18,1.87+(Math.random()-.5)*.16)
      const spread=(Math.random()-.5)*1.7
      const spd=1.35+Math.random()*2.35
      s.vel.set(-Math.cos(spread)*spd*.9-.4,1.25+Math.random()*1.85,Math.sin(spread)*spd*.9+.35)
      s.rot.set(Math.random()*6,Math.random()*6,Math.random()*6)
      s.ang.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14)
      s.scale=.65+Math.random()*.85
      s.life=1.15+Math.random()*.75
    }
  }

  // 2. Swirling Warm Elixir Steam & Mist Wisps rising continuously from the Jade Rabbit's 3D mortar
  const steamMap=canvasMap(128,128,c=>{
    const g=c.createRadialGradient(64,64,6,64,64,60)
    g.addColorStop(0,'rgba(255,244,204,0.58)')
    g.addColorStop(.45,'rgba(216,248,242,0.26)')
    g.addColorStop(1,'rgba(200,235,240,0)')
    c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  const steamPuffs=[]
  for(let i=0;i<14;i++){
    const sm=new T.Mesh(
      new T.PlaneGeometry(.44,.44),
      new T.MeshBasicMaterial({map:steamMap,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
    )
    sm.renderOrder=4
    root.add(sm)
    steamPuffs.push({mesh:sm,phase:i/14,seed:i*2.17})
  }

  // 3. Floating Guofeng Welcoming Calligraphy Banner above Chang'e: 「广寒宫欢迎你」
  const welcomeMap=canvasMap(512,140,c=>{
    const bg=c.createLinearGradient(0,0,512,0)
    bg.addColorStop(0,'rgba(12,32,52,0)')
    bg.addColorStop(.12,'rgba(14,38,60,0.86)')
    bg.addColorStop(.88,'rgba(14,38,60,0.86)')
    bg.addColorStop(1,'rgba(12,32,52,0)')
    c.fillStyle=bg;c.beginPath();c.roundRect(14,16,484,108,30);c.fill()
    c.strokeStyle='rgba(245,212,130,0.85)';c.lineWidth=3.5
    c.beginPath();c.roundRect(24,24,464,92,24);c.stroke()
    c.fillStyle='#ffefc0';c.font='bold 44px "Songti SC","Noto Serif SC",serif'
    c.textAlign='center';c.textBaseline='middle'
    c.shadowColor='#ffb84d';c.shadowBlur=10
    c.fillText('广寒宫欢迎你',256,72)
  })
  const welcomeBanner=new T.Mesh(
    new T.PlaneGeometry(1.95,.54),
    new T.MeshBasicMaterial({map:welcomeMap,transparent:true,depthWrite:false,side:T.DoubleSide})
  )
  welcomeBanner.position.set(-1.32,2.82,2.38)
  welcomeBanner.rotation.y=.24
  root.add(welcomeBanner)

  // 4. Traditional Chinese Scroll Lore Stele explaining Yutu's name origin (玉兔之名 · 广寒传说)
  const stele=new T.Group()
  stele.position.set(-4.95,0,2.1)
  stele.rotation.y=.34
  const goldMat=new T.MeshStandardMaterial({color:0xe8be62,metalness:.68,roughness:.28,emissive:0x4a3108,emissiveIntensity:.35})
  const frame=new T.Mesh(new T.BoxGeometry(2.12,2.34,.1),goldMat)
  frame.position.set(0,1.42,0);stele.add(frame)
  const roofCap=new T.Mesh(new T.BoxGeometry(2.34,.14,.22),new T.MeshStandardMaterial({color:0x1f6c7a,roughness:.45}))
  roofCap.position.set(0,2.62,0);stele.add(roofCap)
  for(const s of [-1,1]){
    const post=new T.Mesh(new T.CylinderGeometry(.045,.055,.4,8),goldMat)
    post.position.set(s*.82,.2,0);stele.add(post)
  }
  const loreMap=canvasMap(640,720,c=>{
    const bg=c.createLinearGradient(0,0,0,720)
    bg.addColorStop(0,'#0d2236');bg.addColorStop(1,'#091726')
    c.fillStyle=bg;c.fillRect(0,0,640,720)
    c.strokeStyle='#e8be63';c.lineWidth=10;c.strokeRect(14,14,612,692)
    c.strokeStyle='#f8df9c';c.lineWidth=2.5;c.strokeRect(28,28,584,664)
    c.fillStyle='#ffeaad';c.font='bold 42px "Songti SC","Noto Serif SC",serif'
    c.textAlign='center';c.fillText('玉兔之名 · 广寒传说',320,96)
    c.strokeStyle='#e8be63';c.lineWidth=2;c.beginPath();c.moveTo(86,126);c.lineTo(554,126);c.stroke()
    c.fillStyle='#e8f3ff';c.font='28px system-ui,sans-serif';c.textAlign='left'
    const lines=[
      '古传嫦娥奔月，居于广寒宫，',
      '白玉兔常伴左右捣制长生药。',
      '吴刚则在月宫金桂树下挥斧不止，',
      '桂树随砍随合，清香万里。',
      '',
      '2013 年，中国探月工程全球征名，',
      '首辆月球车正式定名「玉兔号」，',
      '随「嫦娥三号」软着陆于雨海，',
      '让千年神话与现代航天在此相逢。'
    ]
    lines.forEach((line,i)=>c.fillText(line,56,186+i*52))
  })
  const loreFace=new T.Mesh(new T.PlaneGeometry(1.98,2.2),new T.MeshBasicMaterial({map:loreMap}))
  loreFace.position.set(0,1.42,.058)
  stele.add(loreFace)
  root.add(stele)

  // 5. 70 Luminous Golden Osmanthus Petals drifting slowly in 3D space under 1/6G lunar gravity
  const petalCount=70
  const petalPos=new Float32Array(petalCount*3)
  const petalSeed=Array.from({length:petalCount},(_,i)=>({
    x:2.2+(i*1.61803%1)*5.4,
    y:(i/petalCount)*5.2,
    z:-1.2+(i*.731%1)*4.6,
    phase:i*2.399,
    spd:.14+(i*.29%1)*.16
  }))
  const petalGeo=new T.BufferGeometry()
  petalGeo.setAttribute('position',new T.BufferAttribute(petalPos,3).setUsage(T.DynamicDrawUsage))
  const petalDot=canvasMap(32,32,c=>{
    const g=c.createRadialGradient(16,16,1,16,16,14)
    g.addColorStop(0,'#fff7c2');g.addColorStop(.55,'#ffd54f');g.addColorStop(1,'rgba(255,213,79,0)')
    c.fillStyle=g;c.fillRect(0,0,32,32)
  })
  const petals=new T.Points(
    petalGeo,
    new T.PointsMaterial({map:petalDot,size:.18,transparent:true,opacity:.9,depthWrite:false,blending:T.AdditiveBlending,color:0xffe47a})
  )
  root.add(petals)

  let time=0,lastChopCycle=-1
  function update(dt){
    if(dt>0&&model&&!model.visible)model.visible=true
    time+=dt

    // 1. Articulated 3D Wu Gang chopping cycle (wind-up -> crisp strike -> recoil) + 3D tumbling wood splinters
    const chopRate=1.55
    const chopT=(time*chopRate)%1
    const chopCycle=Math.floor(time*chopRate)
    // Smooth natural overhead/side woodchopping arc
    const swing=chopT<.58
      ?-Math.sin(chopT/.58*Math.PI*.5) // wind back
      :chopT<.74
        ?T.MathUtils.lerp(-1,1,(chopT-.58)/.16) // fast chop strike
        :Math.cos((chopT-.74)/.26*Math.PI*.5) // recoil
    const impact=chopT>=.73&&chopT<.95?Math.sin((chopT-.73)/.22*Math.PI):0
    if(chopT>=.73&&lastChopCycle!==chopCycle){
      lastChopCycle=chopCycle
      burstSplinters()
    }
    if(rig.wgTorso){
      rig.wgTorso.rotation.z=swing*.22
      rig.wgTorso.rotation.y=-swing*.18
    }
    if(rig.wgArms){
      // Clean rigid-joint pivot around Z (Three.js Z-rotation swings arms up/back and down into +X trunk!)
      rig.wgArms.rotation.z=.22-swing*.82
    }
    if(rig.notch){
      rig.notch.scale.setScalar(.85+.45*impact)
    }

    // Step 3D tumbling wood splinters with 1/6G lunar gravity & ground bounce
    for(let i=0;i<splinterCount;i++){
      const s=sData[i]
      if(s.life>0){
        s.life=Math.max(0,s.life-dt)
        s.pos.addScaledVector(s.vel,dt)
        s.vel.y-=1.62*dt
        if(s.pos.y<.04){
          s.pos.y=.04
          s.vel.y*=-.35
          s.vel.x*=.65;s.vel.z*=.65
        }
        s.rot.x+=s.ang.x*dt;s.rot.y+=s.ang.y*dt;s.rot.z+=s.ang.z*dt
        const sc=s.scale*Math.min(1,s.life*2.5)
        dummy.position.copy(s.pos)
        dummy.rotation.copy(s.rot)
        dummy.scale.setScalar(sc)
      }else{
        dummy.position.set(0,-99,0);dummy.scale.setScalar(0)
      }
      dummy.updateMatrix()
      splinters.setMatrixAt(i,dummy.matrix)
    }
    splinters.instanceMatrix.needsUpdate=true

    // 2. Articulated 3D Jade Rabbit rhythmic pounding + swirling elixir steam wisps
    const poundPhase=time*4.0
    const strike=Math.sin(poundPhase)
    if(rig.rabUpper)rig.rabUpper.rotation.x=.08+strike*.14
    if(rig.rabPestle){
      rig.rabPestle.rotation.x=strike*.34
      rig.rabPestle.position.y=.20-strike*.04
    }
    // Mortar center in Three.js space: JadeRabbit (0.68, 0.02, 3.18) + offset (0, 0.48, 0.44) rotated -0.24
    for(const sp of steamPuffs){
      const life=(time*.34+sp.phase)%1
      const swirl=Math.sin(time*1.9+sp.seed)*(.07+life*.24)
      sp.mesh.position.set(.58+swirl,.52+life*1.25,3.58+Math.cos(time*1.4+sp.seed)*.12)
      sp.mesh.scale.setScalar(.42+life*1.32)
      sp.mesh.rotation.z=time*.42+sp.seed
      sp.mesh.material.opacity=Math.sin(life*Math.PI)*.54
    }

    // 3. Articulated 3D Chang'e welcoming gesture + flowing 3D silk ribbons
    if(rig.ceHead)rig.ceHead.rotation.y=Math.sin(time*.9)*.10
    if(rig.ceArmL)rig.ceArmL.rotation.x=Math.sin(time*1.4)*.14
    if(rig.ceArmR)rig.ceArmR.rotation.x=-.15+Math.sin(time*1.6+.5)*.22
    for(const r of rig.ribbons){
      const p=r.mesh.geometry.attributes.position,base=r.base
      for(let i=0;i<p.count;i++){
        const bx=base[i*3],by=base[i*3+1],bz=base[i*3+2]
        const dist=Math.hypot(bx,by-1.35)
        const wave=Math.sin(time*2.6-dist*4.2)*.075*Math.min(1,dist)
        p.setXYZ(i,bx+wave*.4,by+wave*.35,bz+wave)
      }
      p.needsUpdate=true
    }
    welcomeBanner.position.y=2.82+Math.sin(time*1.8)*.045

    // 4. Gentle lantern sway & drifting 1/6G golden osmanthus petals
    for(let i=0;i<rig.lanterns.length;i++){
      rig.lanterns[i].rotation.z=Math.sin(time*1.4+i*1.3)*.06
    }
    palaceLight.intensity=3.8+.5*Math.sin(time*1.8)
    for(let i=0;i<petalCount;i++){
      const s=petalSeed[i]
      const y=((s.y-time*s.spd)%5.2+5.2)%5.2+.25
      petalPos[i*3]=s.x+Math.sin(time*.9+s.phase)*.38
      petalPos[i*3+1]=y
      petalPos[i*3+2]=s.z+Math.cos(time*.7+s.phase)*.26
    }
    petalGeo.attributes.position.needsUpdate=true
  }
  update(0)
  return {group:root,update,dispose:()=>{disposed=true}}
}
