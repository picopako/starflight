import * as T from 'three'
import {canvasMap} from './models.js'

// Studio-quality 2.5D Stereoscopic Illustrated Storybook Diorama of Guanghan Palace (广寒宫).
// Placed behind the Chang'e 3 / Yutu landing view (x = -4.2, z = 22.8, facing the rover)
// so visitors first inspect the real lunar hardware, then turn around to discover the mythical palace.
export function guanghanPalace(groundHeight){
  const root=new T.Group()
  const gx=-4.2,gz=22.8
  root.position.set(gx,groundHeight(gx,gz),gz)
  root.rotation.y=2.84

  const loader=new T.TextureLoader()
  function artLayer(file,w,h,x,y,z,ry=0,order=1,segX=1,segY=1){
    const map=loader.load('./maps/'+file)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=8
    const mat=new T.MeshBasicMaterial({
      map,transparent:true,alphaTest:.08,side:T.DoubleSide,
      color:0xfffcf5
    })
    const geo=new T.PlaneGeometry(w,h,segX,segY)
    const mesh=new T.Mesh(geo,mat)
    mesh.position.set(x,y+h/2,z)
    mesh.rotation.y=ry
    mesh.renderOrder=order
    root.add(mesh)
    return {mesh,geo,basePos:new Float32Array(geo.attributes.position.array)}
  }

  // 0. Soft radial warm-jade ground light pool (gentle opacity so it never creates a hard quad seam)
  const glowMap=canvasMap(512,512,c=>{
    const g=c.createRadialGradient(256,256,12,256,256,245)
    g.addColorStop(0,'rgba(255,232,170,0.32)')
    g.addColorStop(.42,'rgba(176,228,238,0.14)')
    g.addColorStop(.78,'rgba(120,175,215,0.03)')
    g.addColorStop(1,'rgba(80,120,170,0)')
    c.fillStyle=g;c.fillRect(0,0,512,512)
  })
  const groundPool=new T.Mesh(
    new T.PlaneGeometry(16,12),
    new T.MeshBasicMaterial({map:glowMap,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending})
  )
  groundPool.rotation.x=-Math.PI/2
  groundPool.position.set(.4,.12,1.1)
  groundPool.renderOrder=0
  root.add(groundPool)

  // Warm palace lantern light spilling softly onto the real 3D lunar soil in front
  const palaceLight=new T.PointLight(0xffcf82,3.2,16,1.6)
  palaceLight.position.set(0,2.6,3.2)
  root.add(palaceLight)

  // 1. Back Layer (z = 0): Guanghan Palace Main Hall with Small Seal Script (小篆) plaque 「宮 寒 廣」
  const palaceW=9.4,palaceH=palaceW*(695/1019)
  artLayer('guanghan_palace.webp',palaceW,palaceH,0,-.06,0,0,1)

  const haloMap=canvasMap(128,128,c=>{
    const g=c.createRadialGradient(64,64,2,64,64,62)
    g.addColorStop(0,'rgba(255,238,175,0.88)')
    g.addColorStop(.45,'rgba(255,186,92,0.32)')
    g.addColorStop(1,'rgba(255,160,60,0)')
    c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  const haloMat=new T.MeshBasicMaterial({map:haloMap,transparent:true,opacity:.48,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
  const moonGateGlow=new T.Mesh(new T.PlaneGeometry(2.4,2.4),haloMat)
  moonGateGlow.position.set(0,2.15,.08)
  moonGateGlow.renderOrder=2
  root.add(moonGateGlow)

  // 2. Right-Mid Layer (z = 1.2): Wu Gang chopping the Ancient Golden Osmanthus Tree (吴刚伐桂)
  // Subdivided mesh so Wu Gang (left half) swings into the trunk while the tree canopy shudders on impact!
  const treeW=5.8,treeH=treeW*(809/919)
  const wugangLayer=artLayer('guanghan_wugang_tree.webp',treeW,treeH,4.45,-.05,1.2,-.24,2,18,14)

  const healMat=new T.MeshBasicMaterial({map:haloMap,transparent:true,opacity:.65,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
  const healSpark=new T.Mesh(new T.PlaneGeometry(1.1,1.1),healMat)
  healSpark.position.set(4.52,1.72,1.42)
  healSpark.rotation.y=-.24
  healSpark.renderOrder=5
  root.add(healSpark)

  // Bursting wood chips & golden bark splinters flying out from the trunk every time Wu Gang's axe strikes!
  const chipCount=32
  const chipPos=new Float32Array(chipCount*3)
  const chipVel=Array.from({length:chipCount},()=>new T.Vector3())
  const chipLife=new Float32Array(chipCount)
  const chipGeo=new T.BufferGeometry()
  chipGeo.setAttribute('position',new T.BufferAttribute(chipPos,3).setUsage(T.DynamicDrawUsage))
  const chipDot=canvasMap(32,32,c=>{
    c.fillStyle='#ffe89c'
    c.beginPath();c.moveTo(16,3);c.lineTo(27,16);c.lineTo(14,29);c.lineTo(5,15);c.closePath();c.fill()
    c.fillStyle='#b86b28';c.fillRect(12,11,8,10)
  })
  const chips=new T.Points(
    chipGeo,
    new T.PointsMaterial({map:chipDot,size:.22,transparent:true,opacity:.95,depthWrite:false})
  )
  chips.renderOrder=6
  root.add(chips)
  function burstChips(){
    for(let i=0;i<chipCount;i++){
      chipPos[i*3]=4.55+(Math.random()-.5)*.22
      chipPos[i*3+1]=1.72+(Math.random()-.5)*.25
      chipPos[i*3+2]=1.44+(Math.random()-.5)*.18
      // Spray outward & upward in 1/6G lunar arc
      const ang=Math.PI*.55+(Math.random()-.5)*1.9
      const spd=1.2+Math.random()*2.4
      chipVel[i].set(Math.cos(ang)*spd-0.55,1.15+Math.random()*1.85,(Math.random()-.2)*1.6)
      chipLife[i]=.75+Math.random()*.65
    }
  }

  // 3. Left-Front Layer (z = 1.65): Chang'e (嫦娥) welcoming visitors with billowing silk ribbons
  const changeH=2.28,changeW=changeH*(476/820)
  const changeBaseY=.52
  const changeLayer=artLayer('guanghan_change.webp',changeW,changeH,-1.72,changeBaseY,1.65,.12,3,16,20)

  // Flowing 3D translucent golden silk ribbons (霓裳披帛) billowing behind & around Chang'e
  const ribbonMat=new T.MeshBasicMaterial({
    map:canvasMap(256,64,c=>{
      const g=c.createLinearGradient(0,0,256,0)
      g.addColorStop(0,'rgba(255,235,168,0)')
      g.addColorStop(.2,'rgba(255,235,168,0.68)')
      g.addColorStop(.5,'rgba(218,248,240,0.78)')
      g.addColorStop(.8,'rgba(255,228,148,0.68)')
      g.addColorStop(1,'rgba(255,228,148,0)')
      c.fillStyle=g;c.fillRect(0,0,256,64)
    }),
    transparent:true,opacity:.52,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending
  })
  const silkRibbons=[]
  for(const s of [-1,1]){
    const rGeo=new T.PlaneGeometry(1.45,.15,20,2)
    const rMesh=new T.Mesh(rGeo,ribbonMat)
    rMesh.position.set(-1.72+s*.56,changeBaseY+1.42,1.42)
    rMesh.rotation.y=.12+s*.28
    rMesh.renderOrder=2
    root.add(rMesh)
    silkRibbons.push({mesh:rMesh,geo:rGeo,base:new Float32Array(rGeo.attributes.position.array),side:s})
  }

  // Floating guofeng welcoming silk banner beside Chang'e: 「广寒宫欢迎你」
  const welcomeMap=canvasMap(512,150,c=>{
    const bg=c.createLinearGradient(0,0,512,0)
    bg.addColorStop(0,'rgba(12,32,52,0)')
    bg.addColorStop(.12,'rgba(14,38,60,0.86)')
    bg.addColorStop(.88,'rgba(14,38,60,0.86)')
    bg.addColorStop(1,'rgba(12,32,52,0)')
    c.fillStyle=bg;c.beginPath();c.roundRect(14,18,484,114,32);c.fill()
    c.strokeStyle='rgba(245,212,130,0.85)';c.lineWidth=3.5
    c.beginPath();c.roundRect(24,26,464,98,26);c.stroke()
    c.fillStyle='#ffefc0';c.font='bold 46px "Songti SC","Noto Serif SC",serif'
    c.textAlign='center';c.textBaseline='middle'
    c.shadowColor='#ffb84d';c.shadowBlur=10
    c.fillText('广寒宫欢迎你',256,77)
  })
  const welcomeBanner=new T.Mesh(
    new T.PlaneGeometry(2.1,.62),
    new T.MeshBasicMaterial({map:welcomeMap,transparent:true,depthWrite:false,side:T.DoubleSide})
  )
  welcomeBanner.position.set(-1.72,changeBaseY+changeH+.42,1.72)
  welcomeBanner.rotation.y=.12
  welcomeBanner.renderOrder=6
  root.add(welcomeBanner)

  // 4. Center-Front Layer (z = 2.45): Jade Rabbit continuously pounding rice cake / elixir (玉兔捣药)
  const rabbitH=1.28,rabbitW=rabbitH*(450/640)
  const rabbitBaseY=.02
  const rabbitLayer=artLayer('guanghan_rabbit.webp',rabbitW,rabbitH,.78,rabbitBaseY,2.45,-.12,4,10,12)

  // Swirling warm mist & steam wisps rising continuously from the Jade Rabbit's celadon mortar!
  const steamMap=canvasMap(128,128,c=>{
    const g=c.createRadialGradient(64,64,6,64,64,60)
    g.addColorStop(0,'rgba(255,246,214,0.62)')
    g.addColorStop(.45,'rgba(220,248,242,0.28)')
    g.addColorStop(1,'rgba(200,235,240,0)')
    c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  const steamPuffs=[]
  for(let i=0;i<14;i++){
    const sm=new T.Mesh(
      new T.PlaneGeometry(.46,.46),
      new T.MeshBasicMaterial({map:steamMap,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
    )
    sm.renderOrder=5
    root.add(sm)
    steamPuffs.push({mesh:sm,phase:i/14,seed:i*2.17})
  }

  // 5. Traditional Chinese Scroll Lore Stele explaining Yutu's name origin (玉兔之名 · 广寒传说)
  const stele=new T.Group()
  stele.position.set(-4.85,0,2.15)
  stele.rotation.y=.34
  const goldMat=new T.MeshStandardMaterial({color:0xe8be62,metalness:.65,roughness:.3,emissive:0x4a3108,emissiveIntensity:.35})
  const frame=new T.Mesh(new T.BoxGeometry(2.12,2.34,.1),goldMat)
  frame.position.set(0,1.42,0);stele.add(frame)
  const roofCap=new T.Mesh(new T.BoxGeometry(2.34,.14,.2),new T.MeshStandardMaterial({color:0x1f6c7a,roughness:.55}))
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
  loreFace.renderOrder=5
  stele.add(loreFace)
  root.add(stele)

  // 6. 80 Luminous Golden Osmanthus Petals drifting slowly in 3D space across all depth layers
  const petalCount=80
  const petalPos=new Float32Array(petalCount*3)
  const petalSeed=Array.from({length:petalCount},(_,i)=>({
    x:-4.6+(i*1.61803%1)*11.8,
    y:(i/petalCount)*5.6,
    z:-.4+(i*.731%1)*4.0,
    phase:i*2.399,
    spd:.14+(i*.29%1)*.18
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
    new T.PointsMaterial({map:petalDot,size:.19,transparent:true,opacity:.92,depthWrite:false,blending:T.AdditiveBlending,color:0xffe47a})
  )
  petals.renderOrder=6
  root.add(petals)

  let time=0,lastChopCycle=-1
  function update(dt){
    time+=dt

    // 1. Chang'e graceful welcoming nod/sway + billowing silk ribbons vertex wave
    const greet=Math.sin(time*1.6)
    changeLayer.mesh.position.y=changeBaseY+changeH/2+Math.sin(time*1.35)*.04
    changeLayer.mesh.rotation.z=greet*.026
    {
      const p=changeLayer.geo.attributes.position,base=changeLayer.basePos
      for(let i=0;i<p.count;i++){
        const bx=base[i*3],by=base[i*3+1]
        // Outer ribbon/sleeve edges wave gently like lunar-silk wind
        const edge=Math.min(1,Math.abs(bx)/(changeW*.48))
        const wave=Math.sin(time*2.8+by*3.2+bx*2.1)*.085*edge*edge
        p.setXYZ(i,bx+wave*.35,by+wave*.2,wave*1.1)
      }
      p.needsUpdate=true
    }
    for(const r of silkRibbons){
      const p=r.geo.attributes.position,base=r.base
      for(let i=0;i<p.count;i++){
        const bx=base[i*3],by=base[i*3+1]
        const u=(bx+0.725)/1.45
        const dy=Math.sin(time*2.6-u*4.5+r.side)*.18*u
        const dz=Math.cos(time*2.2-u*3.8+r.side)*.16*u
        p.setXYZ(i,bx,by+dy,dz)
      }
      p.needsUpdate=true
    }
    welcomeBanner.position.y=changeBaseY+changeH+.42+Math.sin(time*1.8)*.045

    // 2. Jade Rabbit continuous rhythmic pounding + swirling rising mist wisps
    const poundPhase=time*4.2
    const strike=Math.pow(Math.max(0,-Math.sin(poundPhase)),2)
    rabbitLayer.mesh.position.y=rabbitBaseY+rabbitH/2+(1-strike)*.055
    rabbitLayer.mesh.rotation.z=Math.sin(poundPhase)*.045
    {
      const p=rabbitLayer.geo.attributes.position,base=rabbitLayer.basePos
      for(let i=0;i<p.count;i++){
        const bx=base[i*3],by=base[i*3+1]
        // Upper body & pestle dip forward into the mortar on each pound
        const upper=Math.max(0,(by+rabbitH*.18)/(rabbitH*.7))
        p.setXYZ(i,bx-strike*.045*upper,by-strike*.065*upper,strike*.05*upper)
      }
      p.needsUpdate=true
    }
    for(const sp of steamPuffs){
      const life=(time*.34+sp.phase)%1
      const swirl=Math.sin(time*1.9+sp.seed)*(.08+life*.26)
      sp.mesh.position.set(.54+swirl,.46+life*1.28,2.54+Math.cos(time*1.4+sp.seed)*.12)
      const s=.45+life*1.35
      sp.mesh.scale.setScalar(s)
      sp.mesh.rotation.z=time*.45+sp.seed
      sp.mesh.material.opacity=Math.sin(life*Math.PI)*.58
    }

    // 3. Wu Gang chopping cycle + trunk impact shudder + bursting wood splinters
    const chopRate=1.85
    const chopT=(time*chopRate)%1
    const chopCycle=Math.floor(time*chopRate)
    // Wind-up (0..0.62) -> fast strike (0.62..0.76) -> impact recoil (0.76..1.0)
    const swing=chopT<.62?-Math.sin(chopT/.62*Math.PI*.5):chopT<.76?T.MathUtils.lerp(-1,1,(chopT-.62)/.14):Math.cos((chopT-.76)/.24*Math.PI*.5)
    const impact=chopT>=.74&&chopT<.96?Math.sin((chopT-.74)/.22*Math.PI):0
    if(chopT>=.74&&lastChopCycle!==chopCycle){
      lastChopCycle=chopCycle
      burstChips()
    }
    {
      const p=wugangLayer.geo.attributes.position,base=wugangLayer.basePos
      for(let i=0;i<p.count;i++){
        const bx=base[i*3],by=base[i*3+1]
        if(bx<0.05&&by<0.35){
          // Wu Gang + axe region: lean back on windup, lunge forward into the trunk on strike
          const hFactor=Math.max(0,(by+treeH*.5)/(treeH*.55))
          p.setXYZ(i,bx+swing*.19*hFactor,by+Math.abs(swing)*.04*hFactor,swing*.08*hFactor)
        }else{
          // Osmanthus tree canopy: subtle impact shudder + gentle breeze sway
          const top=Math.max(0,(by+treeH*.2)/(treeH*.7))
          const shudder=impact*Math.sin(time*42)*.075*top
          const breeze=Math.sin(time*1.5+bx)*.035*top
          p.setXYZ(i,bx+shudder+breeze,by,shudder*.5)
        }
      }
      p.needsUpdate=true
    }
    healSpark.material.opacity=.18+.82*impact
    healSpark.scale.setScalar(.65+.78*impact)

    // Update bursting wood chips in 1/6G lunar gravity
    let anyChip=false
    for(let i=0;i<chipCount;i++){
      if(chipLife[i]>0){
        anyChip=true
        chipLife[i]=Math.max(0,chipLife[i]-dt)
        chipPos[i*3]+=chipVel[i].x*dt
        chipPos[i*3+1]+=chipVel[i].y*dt
        chipPos[i*3+2]+=chipVel[i].z*dt
        chipVel[i].y-=1.62*dt
        if(chipPos[i*3+1]<.02){chipPos[i*3+1]=.02;chipLife[i]=0}
      }else{
        chipPos[i*3+1]=-999
      }
    }
    chips.visible=anyChip
    if(anyChip)chipGeo.attributes.position.needsUpdate=true

    // 4. Lantern glow breath & drifting 1/6G golden osmanthus petals
    moonGateGlow.material.opacity=.42+.12*Math.sin(time*1.8)
    palaceLight.intensity=2.8+.6*Math.sin(time*1.8)
    for(let i=0;i<petalCount;i++){
      const s=petalSeed[i]
      const y=((s.y-time*s.spd)%5.6+5.6)%5.6+.25
      petalPos[i*3]=s.x+Math.sin(time*.9+s.phase)*.36
      petalPos[i*3+1]=y
      petalPos[i*3+2]=s.z+Math.cos(time*.7+s.phase)*.22
    }
    petalGeo.attributes.position.needsUpdate=true
  }
  update(0)
  return {group:root,update}
}
