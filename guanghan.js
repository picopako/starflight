import * as T from 'three'
import {canvasMap} from './models.js'

// Curved Chinese hip-and-gable roof with graceful upturned flying eaves (飞檐翘角).
function flyingRoof(w,d,h,eaveLift=.42){
  const seg=24
  const geo=new T.PlaneGeometry(w,d,seg,seg).rotateX(-Math.PI/2)
  const p=geo.attributes.position
  const hw=w/2,hd=d/2
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i)
    const nx=Math.abs(x)/hw,nz=Math.abs(z)/hd
    const ridge=Math.max(0,nx-.22)/.78
    const s=Math.max(ridge,nz)
    // Concave pagoda slope + pronounced upward sweep at the four corners
    const slope=h*Math.pow(1-Math.min(1,s),1.55)
    const corner=Math.pow(nx*nz,1.6)*eaveLift
    const flare=Math.pow(Math.max(nx,nz),3)*.12
    p.setY(i,slope+corner+flare)
  }
  geo.computeVertexNormals()
  return geo
}

// Hand-crafted authentic Small Seal Script (小篆) plaque reading RIGHT-TO-LEFT: 宮 寒 廣
function sealScriptPlaque(){
  return canvasMap(1024,360,c=>{
    // Deep celestial indigo-jade lacquer background
    const bg=c.createLinearGradient(0,0,0,360)
    bg.addColorStop(0,'#0c2032');bg.addColorStop(.5,'#14324a');bg.addColorStop(1,'#091928')
    c.fillStyle=bg;c.fillRect(0,0,1024,360)
    // Double gilded ornamental frame + classical corner fretwork
    c.strokeStyle='#e8be63';c.lineWidth=14;c.strokeRect(14,14,996,332)
    c.strokeStyle='#f8df9c';c.lineWidth=4;c.strokeRect(32,32,960,296)
    for(const x of [48,976])for(const y of [48,312]){
      c.strokeStyle='#f8df9c';c.lineWidth=3.5
      c.strokeRect(x-10,y-10,20,20)
    }
    // Small Seal Script (小篆): elongated tall proportion, uniform iron-wire stroke width,
    // rounded shoulders, symmetrical balanced curves.
    c.strokeStyle='#ffebb0';c.lineWidth=10.5;c.lineCap='round';c.lineJoin='round'
    c.shadowColor='#ffb84d';c.shadowBlur=9
    const line=(x1,y1,x2,y2)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
    const arch=(cx,topY,rx,ry,botY)=>{
      c.beginPath()
      c.moveTo(cx-rx,botY);c.lineTo(cx-rx,topY+ry)
      c.ellipse(cx,topY+ry,rx,ry,0,Math.PI,0,false)
      c.lineTo(cx+rx,botY);c.stroke()
    }
    const oval=(cx,cy,rx,ry)=>{c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);c.stroke()}

    // RIGHT character: 廣 (Small Seal Script, cx = 775)
    {
      const cx=775
      // 广 tall curved shelter
      line(cx,58,cx,84)
      c.beginPath()
      c.moveTo(cx-84,296);c.quadraticCurveTo(cx-82,118,cx-60,92)
      c.quadraticCurveTo(cx+10,80,cx+82,92);c.stroke()
      // 黃 symmetrical Xiaozhuan interior (廿 + 田 + 八)
      const hx=cx+10
      line(hx-48,128,hx+48,128)
      c.beginPath();c.moveTo(hx-26,104);c.lineTo(hx-26,144);c.quadraticCurveTo(hx-26,154,hx-12,154);c.lineTo(hx+12,154);c.quadraticCurveTo(hx+26,154,hx+26,144);c.lineTo(hx+26,104);c.stroke()
      // Rounded 田 chamber
      oval(hx,200,44,34)
      line(hx,166,hx,234)
      line(hx-44,200,hx+44,200)
      // Outward-sweeping Xiaozhuan lower legs
      c.beginPath();c.moveTo(hx-18,242);c.quadraticCurveTo(hx-28,274,hx-52,292);c.stroke()
      c.beginPath();c.moveTo(hx+18,242);c.quadraticCurveTo(hx+28,274,hx+52,292);c.stroke()
    }

    // CENTER character: 寒 (Small Seal Script, cx = 512)
    {
      const cx=512
      // 宀 tall rounded roof
      line(cx,56,cx,84)
      arch(cx,84,82,28,136)
      // 艸/井 symmetrical interlaced Xiaozhuan grid
      line(cx-54,132,cx+54,132)
      line(cx-50,162,cx+50,162)
      line(cx-58,192,cx+58,192)
      for(const dx of [-34,-12,12,34]){
        c.beginPath();c.moveTo(cx+dx,112);c.lineTo(cx+dx,192);c.stroke()
      }
      // Curved 人 arch embracing 冫 ice marks
      c.beginPath();c.moveTo(cx-68,266);c.quadraticCurveTo(cx-42,216,cx,204);c.quadraticCurveTo(cx+42,216,cx+68,266);c.stroke()
      // 冫 twin curved ice strokes in Xiaozhuan
      c.beginPath();c.moveTo(cx-24,250);c.quadraticCurveTo(cx,238,cx+24,250);c.stroke()
      c.beginPath();c.moveTo(cx-28,284);c.quadraticCurveTo(cx,272,cx+28,284);c.stroke()
    }

    // LEFT character: 宮 (Small Seal Script, cx = 250)
    {
      const cx=250
      // 宀 tall rounded roof
      line(cx,58,cx,86)
      arch(cx,86,80,30,144)
      // 呂 twin rounded Xiaozhuan chambers linked by curved spine
      oval(cx,168,42,28)
      c.beginPath();c.moveTo(cx+4,196);c.quadraticCurveTo(cx-12,210,cx+2,224);c.stroke()
      oval(cx,256,50,32)
    }

    // Vermilion traditional artist seal stamp on far left
    c.shadowBlur=0
    c.fillStyle='#c9342d'
    c.beginPath();c.roundRect(72,228,44,64,4);c.fill()
    c.strokeStyle='#ffd6c8';c.lineWidth=2.5
    c.strokeRect(77,233,34,54)
    c.beginPath();c.moveTo(84,248);c.lineTo(104,248);c.moveTo(94,240);c.lineTo(94,280);c.moveTo(84,266);c.lineTo(104,266);c.stroke()
  })
}

// Hand-painted Chinese celadon roof-tile texture (青玉琉璃瓦)
function roofTileMap(){
  const map=canvasMap(512,512,c=>{
    const g=c.createLinearGradient(0,0,0,512)
    g.addColorStop(0,'#2d8a96');g.addColorStop(.5,'#1f6c7a');g.addColorStop(1,'#144f5c')
    c.fillStyle=g;c.fillRect(0,0,512,512)
    for(let x=0;x<512;x+=32){
      const tg=c.createLinearGradient(x,0,x+32,0)
      tg.addColorStop(0,'#113f4a');tg.addColorStop(.35,'#44b0bd');tg.addColorStop(.7,'#217482');tg.addColorStop(1,'#0f3842')
      c.fillStyle=tg;c.fillRect(x,0,30,512)
    }
    c.strokeStyle='rgba(255,234,170,0.22)';c.lineWidth=3
    for(let y=28;y<512;y+=36){
      c.beginPath();c.moveTo(0,y);c.lineTo(512,y);c.stroke()
    }
  })
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(3,3)
  return map
}

// Refined storybook-anime Chang'e face mapped accurately to SphereGeometry UV
// (512 px spans 360° horizontally, so front face occupies ~210..302 px around 256).
function changeFaceMap(){
  return canvasMap(512,512,c=>{
    const bg=c.createRadialGradient(256,250,18,256,256,256)
    bg.addColorStop(0,'#fff3ea');bg.addColorStop(.55,'#ffe3d0');bg.addColorStop(1,'#f2c9b0')
    c.fillStyle=bg;c.fillRect(0,0,512,512)
    // Delicate crimson forehead huadian (花钿)
    c.fillStyle='#e8485c'
    c.beginPath();c.moveTo(256,236);c.lineTo(260,244);c.lineTo(256,250);c.lineTo(252,244);c.closePath();c.fill()
    c.beginPath();c.arc(249,244,2.2,0,Math.PI*2);c.arc(263,244,2.2,0,Math.PI*2);c.fill()
    // Slender willow-leaf eyebrows
    c.strokeStyle='#2a1d28';c.lineWidth=2.6;c.lineCap='round'
    c.beginPath();c.moveTo(222,260);c.quadraticCurveTo(234,254,246,259);c.stroke()
    c.beginPath();c.moveTo(290,260);c.quadraticCurveTo(278,254,266,259);c.stroke()
    // Expressive anime phoenix eyes with bright catchlights
    for(const s of [-1,1]){
      const ex=256+s*22,ey=276
      c.fillStyle='#ffffff';c.beginPath();c.ellipse(ex,ey,10.5,9.5,0,0,Math.PI*2);c.fill()
      const iris=c.createRadialGradient(ex,ey+2,1.5,ex,ey,9)
      iris.addColorStop(0,'#523d6e');iris.addColorStop(.55,'#231836');iris.addColorStop(1,'#0d0816')
      c.fillStyle=iris;c.beginPath();c.ellipse(ex,ey+1,7.6,8.2,0,0,Math.PI*2);c.fill()
      c.fillStyle='#ffffff';c.beginPath();c.arc(ex-2.4,ey-2.8,2.7,0,Math.PI*2);c.fill()
      c.fillStyle='#c4f6ff';c.beginPath();c.arc(ex+2.8,ey+3.2,1.5,0,Math.PI*2);c.fill()
      // Delicate upper eyelash curve
      c.strokeStyle='#1b1224';c.lineWidth=3.2
      c.beginPath();c.moveTo(ex-s*10,ey+1);c.quadraticCurveTo(ex,ey-11,ex+s*12.5,ey-3);c.stroke()
    }
    // Soft peach-pink blush
    for(const s of [-1,1]){
      const bl=c.createRadialGradient(256+s*33,294,1,256+s*33,294,12)
      bl.addColorStop(0,'rgba(255,130,150,0.46)');bl.addColorStop(1,'rgba(255,130,150,0)')
      c.fillStyle=bl;c.fillRect(256+s*33-14,280,28,28)
    }
    // Tiny nose shadow & gentle smiling crimson lips
    c.fillStyle='rgba(190,120,100,0.35)';c.beginPath();c.arc(256,292,1.6,0,Math.PI*2);c.fill()
    c.fillStyle='#e45a6e'
    c.beginPath();c.moveTo(248,308);c.quadraticCurveTo(256,304,264,308);c.quadraticCurveTo(256,316,248,308);c.fill()
  })
}

function dressPatternMap(){
  return canvasMap(512,512,c=>{
    const g=c.createLinearGradient(0,0,0,512)
    g.addColorStop(0,'#f5fbff');g.addColorStop(.45,'#c9eef0');g.addColorStop(.82,'#77cfc9');g.addColorStop(1,'#4da6b8')
    c.fillStyle=g;c.fillRect(0,0,512,512)
    // Subtle gilded cloud motifs on skirt hem
    c.strokeStyle='rgba(248,215,128,0.58)';c.lineWidth=4
    for(let x=36;x<512;x+=92){
      c.beginPath();c.arc(x,438,22,Math.PI,0);c.arc(x+28,438,16,Math.PI,0);c.stroke()
      c.beginPath();c.arc(x+14,474,18,Math.PI,0);c.stroke()
    }
  })
}

function wugangFaceMap(){
  return canvasMap(512,512,c=>{
    c.fillStyle='#f4cfb4';c.fillRect(0,0,512,512)
    c.strokeStyle='#1f1920';c.lineWidth=4;c.lineCap='round'
    // Bold heroic sword eyebrows (correctly spaced for 360° sphere UV)
    c.beginPath();c.moveTo(220,240);c.lineTo(246,246);c.stroke()
    c.beginPath();c.moveTo(292,240);c.lineTo(266,246);c.stroke()
    for(const s of [-1,1]){
      const ex=256+s*22,ey=258
      c.fillStyle='#fff';c.beginPath();c.ellipse(ex,ey,9,6.5,0,0,Math.PI*2);c.fill()
      c.fillStyle='#1d1824';c.beginPath();c.arc(ex,ey,5,0,Math.PI*2);c.fill()
      c.fillStyle='#fff';c.beginPath();c.arc(ex-1.8,ey-1.8,1.8,0,Math.PI*2);c.fill()
    }
    c.strokeStyle='#8c4a3c';c.lineWidth=3
    c.beginPath();c.moveTo(246,288);c.quadraticCurveTo(256,292,266,288);c.stroke()
  })
}

// Refined storybook-anime Guanghan Palace placed behind the Chang'e 3 / Yutu
// landing view (x = -4.2, z = 22.8, facing the rover) so visitors first admire
// the real mission hardware, then turn around to discover the mythical palace.
export function guanghanPalace(groundHeight){
  const root=new T.Group()
  const gx=-4.2,gz=22.8
  root.position.set(gx,groundHeight(gx,gz),gz)
  root.rotation.y=2.84

  const toon=(color,emissive=0x000000,ei=0)=>new T.MeshToonMaterial({color,emissive,emissiveIntensity:ei})
  const jade=toon(0xf4f7fc,0x1d2d44,.16)
  const marble=toon(0xe5ecf4,0x142236,.12)
  const crimson=toon(0xb82e32,0x330808,.16)
  const gold=new T.MeshStandardMaterial({color:0xf5cb63,metalness:.68,roughness:.28,emissive:0x4a3108,emissiveIntensity:.35})
  const roofMat=new T.MeshToonMaterial({map:roofTileMap(),emissive:0x0a2e38,emissiveIntensity:.26,side:T.DoubleSide})
  const warmGlow=new T.MeshBasicMaterial({color:0xffe6a6})
  const hair=toon(0x1b1e2e)
  const wood=toon(0x633d28,0x180a04,.12)
  const leaf=toon(0x2f875a,0x0c2e1c,.22)
  const leafLight=toon(0x4cb078,0x103824,.22)
  const blossom=toon(0xffd754,0x996508,.55)
  const rabbitWhite=toon(0xffffff,0x2a3852,.22)
  const pink=toon(0xffa4b8,0x3d101c,.18)
  const tunic=toon(0x3a648a,0x102236,.18)
  const iron=new T.MeshStandardMaterial({color:0xd8e4f0,metalness:.82,roughness:.2})

  function add(parent,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0){
    const m=new T.Mesh(geo,mat)
    m.position.set(x,y,z);m.rotation.set(rx,ry,rz)
    m.castShadow=m.receiveShadow=true
    parent.add(m)
    return m
  }

  // 1. Three-tier White-Jade Sumeru Terrace & Balustrades (三层汉白玉须弥座)
  add(root,new T.BoxGeometry(7.2,.28,5.4),marble,0,.14,0)
  add(root,new T.BoxGeometry(6.3,.28,4.6),jade,0,.42,0)
  add(root,new T.BoxGeometry(5.5,.24,3.9),marble,0,.68,0)
  for(let i=0;i<4;i++)add(root,new T.BoxGeometry(1.9,.11,.34),jade,0,.06+i*.19,2.85-i*.28)
  // Carved jade railings & lotus-bud posts
  for(const x of [-3.0,-2.1,-1.2,1.2,2.1,3.0]){
    add(root,new T.CylinderGeometry(.055,.065,.66,10),jade,x,.88,2.2)
    add(root,new T.SphereGeometry(.078,10,8),jade,x,1.24,2.2)
  }
  for(const s of [-1,1]){
    add(root,new T.BoxGeometry(1.9,.07,.07),jade,s*2.1,1.12,2.2)
    add(root,new T.BoxGeometry(1.9,.07,.07),jade,s*2.1,.82,2.2)
  }

  // 2. Palace Hall, Moon-Gate Doorway, Dou-Gong Brackets & Curved Double Flying Roof
  add(root,new T.BoxGeometry(4.4,2.35,2.75),jade,0,1.95,-.2)
  // Moon-gate circular doorway with warm moonlit screen
  add(root,new T.CircleGeometry(.92,32),warmGlow,0,1.72,1.19)
  add(root,new T.TorusGeometry(.94,.075,10,36),crimson,0,1.72,1.19)
  for(let i=-2;i<=2;i++)add(root,new T.BoxGeometry(.038,1.75,.03),crimson,i*.34,1.72,1.2)
  for(let j=-1;j<=1;j++)add(root,new T.BoxGeometry(1.75,.038,.03),crimson,0,1.72+j*.44,1.2)
  // 8 Crimson lacquered pillars with gilded bases & dougong brackets
  for(const x of [-2.35,-1.18,1.18,2.35])for(const z of [-1.52,1.38]){
    add(root,new T.CylinderGeometry(.11,.125,2.45,16),crimson,x,2.02,z)
    add(root,new T.CylinderGeometry(.17,.2,.14,16),gold,x,.86,z)
    add(root,new T.BoxGeometry(.34,.16,.34),gold,x,3.16,z)
  }
  // Curved Lower Flying Roof + Upper Pavilion Story + Curved Upper Flying Roof
  add(root,flyingRoof(6.6,4.8,1.08,.52),roofMat,0,3.12,-.08)
  add(root,new T.BoxGeometry(3.45,.96,2.18),jade,0,3.88,-.08)
  add(root,flyingRoof(4.9,3.55,1.05,.46),roofMat,0,4.34,-.08)
  // Main roof ridge + golden finial + upturned dragon-tail ridge ornaments (吻兽)
  add(root,new T.BoxGeometry(1.85,.14,.14),gold,0,5.42,-.08)
  add(root,new T.SphereGeometry(.2,16,12),gold,0,5.6,-.08)
  add(root,new T.ConeGeometry(.09,.38,12),gold,0,5.9,-.08)
  for(const s of [-1,1])add(root,new T.TorusGeometry(.16,.055,8,16,Math.PI*1.3),gold,s*.95,5.52,-.08,0,0,s>0?-.4:Math.PI+.4)

  // Small Seal Script Plaque (小篆 · 从右往左：宮 寒 廣) mounted clearly on upper facade
  const plaqueMap=sealScriptPlaque()
  add(root,new T.BoxGeometry(2.1,.72,.1),gold,0,4.02,1.06)
  add(root,new T.PlaneGeometry(1.98,.64),new T.MeshBasicMaterial({map:plaqueMap}),0,4.02,1.12)

  // 4 Hexagonal Painted Palace Lanterns hanging from the eaves
  const lanterns=[]
  for(const [lx,ly,lz] of [[-2.45,3.18,1.62],[2.45,3.18,1.62],[-1.55,3.12,1.56],[1.55,3.12,1.56]]){
    const lan=new T.Group()
    lan.position.set(lx,ly,lz)
    add(lan,new T.CylinderGeometry(.012,.012,.28,6),gold,0,-.14,0)
    add(lan,new T.CylinderGeometry(.17,.14,.32,6),toon(0xff523b,0xff7b2e,.85),0,-.42,0)
    add(lan,new T.CylinderGeometry(.2,.17,.05,6),gold,0,-.25,0)
    add(lan,new T.CylinderGeometry(.15,.1,.05,6),gold,0,-.58,0)
    add(lan,new T.CylinderGeometry(.018,.04,.22,6),crimson,0,-.72,0) // Tassel
    root.add(lan);lanterns.push(lan)
  }

  // 3. Refined Anime Chang'e (嫦娥) on the left jade terrace
  const change=new T.Group()
  change.position.set(-1.18,.8,1.72)
  change.rotation.y=.22
  const dressMat=new T.MeshToonMaterial({map:dressPatternMap(),emissive:0x14384e,emissiveIntensity:.22})
  // Flowing layered LatheGeometry Ruqun gown with natural sloping shoulders
  const gownPts=[[0,0],[.54,0],[.46,.32],[.35,.72],[.21,1.04],[.16,1.26],[.13,1.38],[.07,1.42]].map(([r,y])=>new T.Vector2(r,y))
  add(change,new T.LatheGeometry(gownPts,28),dressMat,0,0,0)
  add(change,new T.CylinderGeometry(.06,.07,.16,14),toon(0xffe6d5),0,1.46,0) // Slender neck
  add(change,new T.TorusGeometry(.195,.034,8,24),gold,0,1.05,0,Math.PI/2)
  // Wide sweeping celestial sleeves
  for(const s of [-1,1]){
    const sl=new T.LatheGeometry([[.05,0],[.19,.12],[.13,.38],[.07,.52]].map(([r,y])=>new T.Vector2(r,y)),16)
    add(change,sl,dressMat,s*.27,1.24,.06,.38,0,s*2.32)
  }
  // Refined anime head + Feixian twin hair buns + crescent moon hairpin + flowing back hair
  const head=add(change,new T.SphereGeometry(.235,28,22),new T.MeshToonMaterial({map:changeFaceMap()}),0,1.68,0,0,-Math.PI/2,0)
  head.scale.set(1,1.04,.96)
  add(change,new T.SphereGeometry(.248,22,16,0,Math.PI*2,0,Math.PI*.54),hair,0,1.72,-.02,-.24,0,0)
  // Soft side bangs framing her face
  for(const s of [-1,1])add(change,new T.CapsuleGeometry(.042,.24,6,10),hair,s*.19,1.62,.08,.05,0,s*.16)
  add(change,new T.ConeGeometry(.22,.92,16),hair,0,1.22,-.18,.12) // Long flowing back hair
  for(const s of [-1,1]){
    add(change,new T.TorusGeometry(.10,.042,8,18),hair,s*.18,1.94,-.03,0,s*.35,0) // Feixian loop bun
    add(change,new T.SphereGeometry(.028,8,8),gold,s*.22,1.88,.04)
  }
  add(change,new T.TorusGeometry(.08,.016,6,18,Math.PI*1.3),gold,0,1.95,.04,0,0,.4) // Crescent hairpin
  // Graceful translucent flat silk ribbons (霓裳披帛) floating behind shoulders
  const ribbonMat=new T.MeshBasicMaterial({color:0xffe8a6,transparent:true,opacity:.72,side:T.DoubleSide})
  const ribbonCurve=new T.CatmullRomCurve3([
    new T.Vector3(-.52,.48,-.04),new T.Vector3(-.66,1.18,-.22),
    new T.Vector3(-.28,1.68,-.34),new T.Vector3(0,2.08,-.42),
    new T.Vector3(.28,1.68,-.34),new T.Vector3(.66,1.18,-.22),new T.Vector3(.52,.48,-.04)
  ])
  const ribbon=add(change,new T.TubeGeometry(ribbonCurve,44,.045,8,false),ribbonMat)
  ribbon.scale.set(1,1,.28)
  root.add(change)

  // 4. Refined Cartoon Jade Rabbit (玉兔) pounding elixir
  const rabbit=new T.Group()
  rabbit.position.set(-.05,.8,1.98)
  rabbit.rotation.y=-.2
  // Carved celadon mortar + glowing golden elixir
  const mortarPts=[[0,0],[.17,0],[.21,.18],[.25,.36],[.18,.36],[.15,.22]].map(([r,y])=>new T.Vector2(r,y))
  add(rabbit,new T.LatheGeometry(mortarPts,20),toon(0x528d96,0x103640,.25),0,0,.42)
  add(rabbit,new T.CylinderGeometry(.17,.17,.04,16),toon(0xffe680,0xffc940,.75),0,.35,.42)
  // Soft seated rabbit body & expressive face
  const bodyPts=[[0,0],[.26,.04],[.28,.22],[.22,.42],[.14,.52]].map(([r,y])=>new T.Vector2(r,y))
  add(rabbit,new T.LatheGeometry(bodyPts,20),rabbitWhite,0,0,0)
  add(rabbit,new T.SphereGeometry(.22,20,16),rabbitWhite,0,.64,.04)
  add(rabbit,new T.SphereGeometry(.11,12,10),rabbitWhite,0,.18,-.24) // Fluffy tail
  add(rabbit,new T.TorusGeometry(.14,.025,8,18),crimson,0,.48,.02,Math.PI/2) // Red collar
  add(rabbit,new T.SphereGeometry(.04,10,8),gold,0,.45,.16) // Golden bell
  for(const s of [-1,1]){
    add(rabbit,new T.CapsuleGeometry(.055,.26,8,12),rabbitWhite,s*.095,.96,.0,-.18,0,s*-.22)
    add(rabbit,new T.CapsuleGeometry(.028,.2,6,10),pink,s*.095,.96,.035,-.18,0,s*-.22)
    add(rabbit,new T.SphereGeometry(.042,10,8),toon(0xd92638,0x7a0a16,.45),s*.09,.68,.22) // Ruby eye
    add(rabbit,new T.SphereGeometry(.016,6,6),warmGlow,s*.078,.7,.255) // Eye sparkle
    add(rabbit,new T.SphereGeometry(.028,8,6),pink,s*.135,.61,.195) // Soft pink cheek
  }
  add(rabbit,new T.SphereGeometry(.022,8,6),pink,0,.62,.255) // Cute pink button nose
  const pestle=new T.Group()
  pestle.position.set(0,.46,.22)
  add(pestle,new T.CylinderGeometry(.032,.044,.48,12),gold,0,-.04,.16,.18)
  for(const s of [-1,1])add(pestle,new T.SphereGeometry(.062,12,10),rabbitWhite,s*.1,.02,.04)
  rabbit.add(pestle)
  root.add(rabbit)

  // 5. Ancient Golden Osmanthus Tree (月宫金桂古树)
  const tree=new T.Group()
  tree.position.set(4.65,0,1.35)
  const trunk=new T.CatmullRomCurve3([
    new T.Vector3(0,0,0),new T.Vector3(-.28,1.15,.12),new T.Vector3(.26,2.35,-.14),new T.Vector3(.08,3.45,.04)
  ])
  add(tree,new T.TubeGeometry(trunk,22,.32,12,false),wood)
  // Secondary gnarled branches
  for(const pts of [
    [[.1,2.05,-.08],[-.85,2.72,.45],[-1.45,3.1,.68]],
    [[.18,2.25,-.12],[1.05,2.88,-.38],[1.55,3.22,-.52]],
    [[.12,2.85,-.04],[-.35,3.68,-.58]]
  ]){
    add(tree,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),12,.12,8,false),wood)
  }
  // Layered cloud-like stylized foliage canopies + clusters of golden blossoms
  const canopies=[[0,3.75,0,1.42],[-1.35,3.18,.62,1.08],[1.38,3.26,-.45,1.12],[.48,4.35,.38,.98],[-.58,4.05,-.62,.96],[.78,3.45,.88,.82]]
  for(const [idx,[cx,cy,cz,r]] of canopies.entries()){
    add(tree,new T.SphereGeometry(r,18,14),idx%2?leafLight:leaf,cx,cy,cz)
    for(let k=0;k<12;k++){
      const a=k*2.399+idx,el=.18+(k%4)*.22
      add(tree,new T.SphereGeometry(.095,8,8),blossom,
        cx+Math.cos(a)*Math.cos(el)*r*.96,cy+Math.sin(el)*r*.92,cz+Math.sin(a)*Math.cos(el)*r*.96)
    }
  }
  // Magical self-healing golden flash ring on the trunk where Wu Gang chops
  const healMat=new T.MeshBasicMaterial({color:0xffe484,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})
  const healRing=new T.Mesh(new T.RingGeometry(.18,.42,24),healMat)
  healRing.position.set(-.34,1.18,.12);healRing.rotation.y=-Math.PI/2
  tree.add(healRing)
  root.add(tree)

  // Drifting golden osmanthus blossoms (60 slow 1/6G petals)
  const petalCount=60
  const petalPos=new Float32Array(petalCount*3)
  const petalSeed=Array.from({length:petalCount},(_,i)=>({
    a:i*2.399,r:.45+(i*.37%1)*2.1,y:(i/petalCount)*3.8,spd:.18+(i*.19%1)*.16
  }))
  const petalGeo=new T.BufferGeometry()
  petalGeo.setAttribute('position',new T.BufferAttribute(petalPos,3).setUsage(T.DynamicDrawUsage))
  const petalDot=canvasMap(32,32,c=>{
    const g=c.createRadialGradient(16,16,1,16,16,14)
    g.addColorStop(0,'#fff3a8');g.addColorStop(.6,'#ffd54f');g.addColorStop(1,'rgba(255,213,79,0)')
    c.fillStyle=g;c.fillRect(0,0,32,32)
  })
  const petals=new T.Points(petalGeo,new T.PointsMaterial({map:petalDot,size:.2,transparent:true,opacity:.92,depthWrite:false,color:0xffe270}))
  petals.position.copy(tree.position)
  root.add(petals)

  // 6. Refined Anime Wu Gang (吴刚) chopping the osmanthus tree — unobstructed three-quarter profile
  const wugang=new T.Group()
  wugang.position.set(3.38,0,2.15)
  wugang.rotation.y=.92
  const wgBody=[[0,0],[.34,0],[.29,.52],[.25,.98],[.12,1.12]].map(([r,y])=>new T.Vector2(r,y))
  add(wugang,new T.LatheGeometry(wgBody,18),tunic,0,.38,0)
  for(const s of [-1,1])add(wugang,new T.CapsuleGeometry(.095,.36,6,10),toon(0x232c3b),s*.14,.24,0)
  add(wugang,new T.TorusGeometry(.28,.045,8,20),gold,0,.84,0,Math.PI/2)
  add(wugang,new T.SphereGeometry(.25,20,16),new T.MeshToonMaterial({map:wugangFaceMap()}),0,1.62,0,0,-Math.PI/2,0)
  add(wugang,new T.SphereGeometry(.265,18,14,0,Math.PI*2,0,Math.PI*.55),hair,0,1.68,-.02,-.18,0,0)
  add(wugang,new T.CylinderGeometry(.075,.085,.18,12),hair,0,1.95,-.02)
  add(wugang,new T.TorusGeometry(.085,.02,6,16),gold,0,1.89,-.02,Math.PI/2)
  // Heroic crescent-blade axe
  const axePivot=new T.Group()
  axePivot.position.set(0,1.26,.18)
  add(axePivot,new T.CylinderGeometry(.032,.034,1.32,10),wood,0,.24,.24,.35)
  add(axePivot,new T.CylinderGeometry(.06,.06,.12,10),gold,0,.78,.45,.35)
  add(axePivot,new T.CylinderGeometry(.24,.24,.045,16,1,false,0,Math.PI*.9),iron,0,.78,.58,.35,0,Math.PI/2)
  for(const s of [-1,1])add(axePivot,new T.CapsuleGeometry(.068,.28,6,10),tunic,s*.18,.02,.12,.68)
  wugang.add(axePivot)
  root.add(wugang)

  // 7. Traditional Scroll Stele explaining how China's Yutu rover received its name
  const steleMap=canvasMap(512,680,c=>{
    const g=c.createLinearGradient(0,0,0,680)
    g.addColorStop(0,'#112538');g.addColorStop(1,'#0b1928')
    c.fillStyle=g;c.fillRect(0,0,512,680)
    c.strokeStyle='#f0c462';c.lineWidth=10;c.strokeRect(14,14,484,652)
    c.strokeStyle='#f8df9c';c.lineWidth=2;c.strokeRect(26,26,460,628)
    c.fillStyle='#ffe494';c.font='bold 46px "Songti SC","Noto Serif SC",serif'
    c.textAlign='center';c.fillText('玉兔之名 · 广寒传说',256,92)
    c.fillStyle='#76f5de';c.fillRect(92,124,328,3)
    c.fillStyle='#edf6ff';c.font='28px "PingFang SC","Noto Sans SC",sans-serif'
    c.textAlign='left'
    const lines=[
      '古传嫦娥奔月，居于广寒宫，',
      '白玉兔常伴左右捣药长生，',
      '吴刚则在月宫金桂树下伐桂不止，',
      '桂树随砍随合，清香万里。',
      '',
      '2013 年，中国探月工程全球征名，',
      '首辆月球车正式定名「玉兔号」，',
      '随「嫦娥三号」软着陆于雨海，',
      '让千年神话与现代航天在此相逢。'
    ]
    lines.forEach((l,i)=>c.fillText(l,38,186+i*50,436))
  })
  const stele=new T.Group()
  stele.position.set(-4.1,0,1.65)
  stele.rotation.y=.24
  add(stele,new T.BoxGeometry(1.64,.26,.54),marble,0,.13,0)
  add(stele,new T.BoxGeometry(1.48,1.88,.18),jade,0,1.16,0)
  add(stele,new T.CylinderGeometry(.12,.12,1.64,12),gold,0,2.14,0,0,0,Math.PI/2)
  add(stele,new T.PlaneGeometry(1.34,1.74),new T.MeshBasicMaterial({map:steleMap}),0,1.16,.096)
  root.add(stele)

  // Subtle moonlight aura around the palace
  const glow=new T.PointLight(0xffe0a8,3.8,18,1.5)
  glow.position.set(0,3.4,2.6)
  root.add(glow)

  let elapsed=0
  function update(dt){
    elapsed+=dt
    ribbon.rotation.z=Math.sin(elapsed*1.4)*.09
    ribbon.position.y=Math.sin(elapsed*1.9)*.06
    pestle.rotation.x=Math.sin(elapsed*4.2)*.36-.15
    const swing=Math.pow(.5+.5*Math.sin(elapsed*2.4),2)
    axePivot.rotation.x=-.52+.66*swing
    // Tree self-healing golden flash at axe impact peak
    const hit=Math.max(0,1-Math.abs(swing-.95)*14)
    healMat.opacity=hit*.75
    healRing.scale.setScalar(.8+hit*.7)
    for(let i=0;i<lanterns.length;i++)lanterns[i].rotation.z=Math.sin(elapsed*1.3+i)*.07
    for(let i=0;i<petalCount;i++){
      const s=petalSeed[i]
      const y=((s.y-elapsed*s.spd)%3.8+3.8)%3.8
      const swirl=elapsed*.42+s.a
      petalPos[i*3]=Math.cos(swirl)*s.r
      petalPos[i*3+1]=y+.14
      petalPos[i*3+2]=Math.sin(swirl)*s.r
    }
    petalGeo.attributes.position.needsUpdate=true
  }
  update(0)
  return {group:root,update}
}
