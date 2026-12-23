import * as T from 'three'
import {canvasMap} from './models.js'

// Stylized, storybook/cartoon Guanghan Palace placed beside the Chang'e 3 / Yutu site:
// palace pavilion, Chang'e with flowing silk ribbons, Jade Rabbit pounding elixir,
// golden osmanthus tree with drifting blossoms, Wu Gang chopping the tree, and a
// lore stele explaining how China's Yutu rover received its name from the legend.
export function guanghanPalace(groundHeight){
  const root=new T.Group()
  const gx=-9.6,gz=1.2
  root.position.set(gx,groundHeight(gx,gz),gz)
  root.rotation.y=.66

  const toon=(color,emissive=0x000000,ei=0)=>new T.MeshToonMaterial({color,emissive,emissiveIntensity:ei})
  const jade=toon(0xf2f4f8,0x1d2d44,.18)
  const marble=toon(0xe6ebf2,0x142236,.12)
  const crimson=toon(0xc93636,0x330808,.16)
  const tealRoof=toon(0x2e8c99,0x0c3442,.28)
  const gold=toon(0xf5c85b,0x5a3c08,.28)
  const warmDoor=toon(0xffdf99,0xffaa38,.55)
  const skin=toon(0xffdfc8,0x2a140c,.08)
  const hair=toon(0x1f2230)
  const dress=toon(0xe9f6ff,0x1c3a56,.22)
  const aqua=toon(0x63d6cc,0x124a4a,.25)
  const wood=toon(0x704832,0x1a0c06,.1)
  const leaf=toon(0x3a9464,0x0c2e1c,.2)
  const blossom=toon(0xffd24d,0x8a5a08,.45)
  const rabbitWhite=toon(0xffffff,0x253048,.22)
  const pink=toon(0xffa7b8,0x3a101a,.15)
  const tunic=toon(0x4f789c,0x102236,.15)
  const iron=toon(0xc5d2df,0x1c2838,.18)

  function add(parent,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0){
    const m=new T.Mesh(geo,mat)
    m.position.set(x,y,z);m.rotation.set(rx,ry,rz)
    m.castShadow=m.receiveShadow=true
    parent.add(m)
    return m
  }

  // 1. Palace Pavilion (two-tier curved eaves + jade terrace + plaque + lanterns)
  add(root,new T.BoxGeometry(5.6,.34,4.2),marble,0,.17,0)
  add(root,new T.BoxGeometry(4.8,.28,3.5),jade,0,.48,0)
  // Front steps
  for(let i=0;i<3;i++)add(root,new T.BoxGeometry(1.7,.12,.36),jade,0,.06+i*.15,2.24-i*.28)
  // Balustrade posts
  for(const x of [-2.55,-1.55,1.55,2.55])add(root,new T.CylinderGeometry(.06,.07,.62,10),jade,x,.64,1.95)
  for(const s of [-1,1])add(root,new T.BoxGeometry(1.1,.08,.08),jade,s*2.05,.86,1.95)
  // Warm moonlit hall walls & pillars
  add(root,new T.BoxGeometry(3.7,2.15,2.45),jade,0,1.68,-.18)
  add(root,new T.PlaneGeometry(1.42,1.62),warmDoor,0,1.45,1.06)
  // Lattice door bars
  for(let i=-2;i<=2;i++)add(root,new T.BoxGeometry(.045,1.62,.04),crimson,i*.32,1.45,1.07)
  for(let j=0;j<4;j++)add(root,new T.BoxGeometry(1.42,.045,.04),crimson,0,.85+j*.42,1.07)
  for(const x of [-1.95,-.98,.98,1.95])for(const z of [-1.35,1.22]){
    add(root,new T.CylinderGeometry(.11,.12,2.25,14),crimson,x,1.72,z)
    add(root,new T.CylinderGeometry(.16,.18,.12,14),gold,x,.66,z)
  }
  // Curved upturned two-tier roof
  add(root,new T.ConeGeometry(3.75,1.15,4),tealRoof,0,3.26,-.06,0,Math.PI/4)
  add(root,new T.BoxGeometry(3.2,.82,2.05),jade,0,3.56,-.06)
  add(root,new T.ConeGeometry(2.75,1.05,4),tealRoof,0,4.42,-.06,0,Math.PI/4)
  add(root,new T.SphereGeometry(.18,14,12),gold,0,4.98,-.06)
  add(root,new T.ConeGeometry(.09,.36,12),gold,0,5.24,-.06)
  // Decorative golden corner upturned finials
  for(const [rx,ry,rz,s] of [[2.55,2.85,2.55,1],[-2.55,2.85,2.55,1],[2.55,2.85,-2.65,1],[-2.55,2.85,-2.65,1]]){
    add(root,new T.SphereGeometry(.12*s,10,8),gold,rx,ry,rz)
  }
  // Calligraphy plaque: 廣寒宮
  const plaqueMap=canvasMap(512,176,c=>{
    c.fillStyle='#1b3a4b';c.fillRect(0,0,512,176)
    c.strokeStyle='#f5c85b';c.lineWidth=12;c.strokeRect(10,10,492,156)
    c.fillStyle='#ffe28a';c.font='bold 92px "Songti SC","Noto Serif SC",serif'
    c.textAlign='center';c.textBaseline='middle'
    c.fillText('廣 寒 宮',256,92)
  })
  add(root,new T.BoxGeometry(1.56,.54,.08),gold,0,3.58,1.02)
  add(root,new T.PlaneGeometry(1.46,.46),new T.MeshBasicMaterial({map:plaqueMap}),0,3.58,1.07)
  // Glowing red lanterns under the eaves
  const lanterns=[]
  for(const s of [-1,1]){
    const lan=new T.Group()
    lan.position.set(s*1.58,2.58,1.45)
    add(lan,new T.CylinderGeometry(.015,.015,.26,6),gold,0,-.12,0)
    add(lan,new T.SphereGeometry(.2,14,12),toon(0xff4a3d,0xff6b2b,.75),0,-.36,0)
    add(lan,new T.CylinderGeometry(.09,.09,.06,10),gold,0,-.18,0)
    add(lan,new T.CylinderGeometry(.08,.08,.06,10),gold,0,-.54,0)
    root.add(lan);lanterns.push(lan)
  }

  // 2. Cartoon Chang'e (graceful fairy standing on the jade terrace)
  const change=new T.Group()
  change.position.set(-1.05,.62,1.62)
  change.rotation.y=.22
  add(change,new T.ConeGeometry(.44,1.25,18),dress,0,.62,0)
  add(change,new T.ConeGeometry(.34,.72,18),aqua,0,.92,0)
  add(change,new T.CylinderGeometry(.17,.22,.16,14),gold,0,.86,0)
  // Cute cartoon head with painted eyes & rosy cheeks
  const faceMap=canvasMap(256,256,c=>{
    c.fillStyle='#ffdfc8';c.fillRect(0,0,256,256)
    c.strokeStyle='#241c24';c.lineWidth=6;c.lineCap='round'
    // Smiling cartoon eyes
    c.beginPath();c.arc(92,136,14,Math.PI*1.12,Math.PI*1.88);c.stroke()
    c.beginPath();c.arc(164,136,14,Math.PI*1.12,Math.PI*1.88);c.stroke()
    // Rosy cheeks & gentle smile
    c.fillStyle='rgba(255,130,150,0.45)'
    c.beginPath();c.ellipse(72,158,16,9,0,0,Math.PI*2);c.fill()
    c.beginPath();c.ellipse(184,158,16,9,0,0,Math.PI*2);c.fill()
    c.fillStyle='#e26678'
    c.beginPath();c.arc(128,172,7,0,Math.PI);c.fill()
  })
  add(change,new T.SphereGeometry(.26,18,16),new T.MeshToonMaterial({map:faceMap}),0,1.46,0,0,-Math.PI/2,0)
  // Traditional twin-bun hairstyle + golden hairpin
  add(change,new T.SphereGeometry(.27,16,14,0,Math.PI*2,0,Math.PI*.55),hair,0,1.5,-.03,-.25,0,0)
  for(const s of [-1,1])add(change,new T.SphereGeometry(.11,12,10),hair,s*.18,1.68,-.04)
  add(change,new T.CylinderGeometry(.014,.014,.42,6),gold,0,1.72,-.04,0,0,1.35)
  // Wide flowing sleeves
  for(const s of [-1,1])add(change,new T.ConeGeometry(.14,.48,12),dress,s*.28,1.02,.1,.45,0,s*.45)
  // Floating golden silk ribbons behind Chang'e
  const ribbonCurve=new T.CatmullRomCurve3([
    new T.Vector3(-.38,.75,.12),new T.Vector3(-.52,1.25,-.18),
    new T.Vector3(0,1.92,-.36),new T.Vector3(.52,1.25,-.18),new T.Vector3(.38,.75,.12)
  ])
  const ribbon=add(change,new T.TubeGeometry(ribbonCurve,32,.042,8,false),gold)
  root.add(change)

  // 3. Cartoon Jade Rabbit pounding elixir beside Chang'e
  const rabbit=new T.Group()
  rabbit.position.set(-.18,.62,1.88)
  rabbit.rotation.y=-.25
  // Stone mortar
  add(rabbit,new T.CylinderGeometry(.21,.16,.34,14),toon(0x7c8a99),0,.17,.36)
  add(rabbit,new T.CylinderGeometry(.16,.16,.05,14),toon(0xffe082,0xffc247,.55),0,.33,.36)
  // Plump white cartoon rabbit body & head
  add(rabbit,new T.SphereGeometry(.24,16,14),rabbitWhite,0,.24,0)
  add(rabbit,new T.SphereGeometry(.21,16,14),rabbitWhite,0,.56,.04)
  add(rabbit,new T.SphereGeometry(.09,10,8),rabbitWhite,0,.18,-.22) // Fluffy tail
  for(const s of [-1,1]){
    add(rabbit,new T.CapsuleGeometry(.052,.22,6,10),rabbitWhite,s*.09,.84,.02,-.15,0,s*-.18)
    add(rabbit,new T.CapsuleGeometry(.026,.16,4,8),pink,s*.09,.84,.05,-.15,0,s*-.18)
    add(rabbit,new T.SphereGeometry(.032,8,8),toon(0xd92638,0x660810,.4),s*.085,.59,.22) // Ruby eyes
  }
  const pestle=new T.Group()
  pestle.position.set(0,.42,.22)
  add(pestle,new T.CylinderGeometry(.034,.042,.42,10),gold,0,-.04,.12,.18)
  for(const s of [-1,1])add(pestle,new T.SphereGeometry(.058,10,8),rabbitWhite,s*.09,.02,.04)
  rabbit.add(pestle)
  root.add(rabbit)

  // 4. Golden Osmanthus Tree (桂花树) to the right of the palace
  const tree=new T.Group()
  tree.position.set(3.55,0,.35)
  const trunkCurve=new T.CatmullRomCurve3([
    new T.Vector3(0,0,0),new T.Vector3(-.18,1.1,.05),new T.Vector3(.22,2.15,-.1),new T.Vector3(.05,3.05,0)
  ])
  add(tree,new T.TubeGeometry(trunkCurve,18,.26,10,false),wood)
  // Fluffy stylized green foliage clouds dotted with golden osmanthus blossoms
  const canopies=[[0,3.25,0,1.25],[-1.05,2.75,.45,.92],[1.02,2.85,-.32,.95],[.35,3.75,.35,.86],[-.45,3.55,-.55,.82]]
  for(const [cx,cy,cz,r] of canopies){
    add(tree,new T.SphereGeometry(r,16,14),leaf,cx,cy,cz)
    for(let k=0;k<9;k++){
      const a=k*2.399,el=.25+(k%3)*.3
      add(tree,new T.SphereGeometry(.11,8,8),blossom,
        cx+Math.cos(a)*Math.cos(el)*r*.95,cy+Math.sin(el)*r*.92,cz+Math.sin(a)*Math.cos(el)*r*.95)
    }
  }
  root.add(tree)

  // Drifting golden osmanthus petals (gentle 1/6G fall)
  const petalCount=36
  const petalPos=new Float32Array(petalCount*3)
  const petalSeed=Array.from({length:petalCount},(_,i)=>({
    a:i*2.399,r:.4+(i*.37%1)*1.6,y:(i/petalCount)*3.2,spd:.22+(i*.19%1)*.18
  }))
  const petalGeo=new T.BufferGeometry()
  petalGeo.setAttribute('position',new T.BufferAttribute(petalPos,3).setUsage(T.DynamicDrawUsage))
  const petalDot=canvasMap(32,32,c=>{
    c.fillStyle='#ffd54f';c.beginPath();c.arc(16,16,11,0,Math.PI*2);c.fill()
  })
  const petals=new T.Points(petalGeo,new T.PointsMaterial({map:petalDot,size:.16,transparent:true,opacity:.92,depthWrite:false,color:0xffe066}))
  petals.position.copy(tree.position)
  root.add(petals)

  // 5. Cartoon Wu Gang chopping the osmanthus tree
  const wugang=new T.Group()
  wugang.position.set(2.35,0,1.05)
  wugang.rotation.y=1.18
  add(wugang,new T.CylinderGeometry(.24,.3,.95,14),tunic,0,.68,0)
  for(const s of [-1,1])add(wugang,new T.CylinderGeometry(.085,.095,.46,10),toon(0x2a3342),s*.13,.23,0)
  add(wugang,new T.CylinderGeometry(.26,.26,.11,14),gold,0,.62,0)
  add(wugang,new T.SphereGeometry(.24,16,14),skin,0,1.36,0)
  add(wugang,new T.SphereGeometry(.25,14,12,0,Math.PI*2,0,Math.PI*.52),hair,0,1.42,-.02)
  add(wugang,new T.CylinderGeometry(.07,.08,.14,10),hair,0,1.68,-.02)
  add(wugang,new T.TorusGeometry(.075,.018,6,14),gold,0,1.63,-.02,Math.PI/2)
  // Pivoting arms + crescent axe
  const axePivot=new T.Group()
  axePivot.position.set(0,1.04,.16)
  add(axePivot,new T.CylinderGeometry(.032,.032,1.15,8),wood,0,.22,.22,.35)
  add(axePivot,new T.BoxGeometry(.05,.34,.28),iron,0,.66,.44,.35)
  for(const s of [-1,1])add(axePivot,new T.CapsuleGeometry(.062,.24,6,8),tunic,s*.16,.02,.12,.65)
  wugang.add(axePivot)
  root.add(wugang)

  // 6. Lore Stele explaining how Yutu rover got its name
  const steleMap=canvasMap(512,640,c=>{
    c.fillStyle='#102234';c.fillRect(0,0,512,640)
    c.strokeStyle='#f5c85b';c.lineWidth=10;c.strokeRect(14,14,484,612)
    c.fillStyle='#ffe28a';c.font='bold 46px "Songti SC","Noto Serif SC",serif'
    c.textAlign='center';c.fillText('玉兔之名 · 广寒传说',256,88)
    c.fillStyle='#76f5de';c.fillRect(96,120,320,3)
    c.fillStyle='#edf6ff';c.font='29px "PingFang SC","Noto Sans SC",sans-serif'
    c.textAlign='left'
    const lines=[
      '古传嫦娥奔月，居于广寒宫，',
      '白玉兔常伴左右捣药长生，',
      '吴刚则在月宫金桂树下伐桂不止。',
      '',
      '2013 年，中国探月工程向全球征名，',
      '首辆月球车正式定名「玉兔号」，',
      '随「嫦娥三号」稳稳落月雨海，',
      '让千年神话与现代航天在此相逢。'
    ]
    lines.forEach((l,i)=>c.fillText(l,38,184+i*52,436))
  })
  const stele=new T.Group()
  stele.position.set(-3.28,0,1.72)
  stele.rotation.y=.22
  add(stele,new T.BoxGeometry(1.48,.22,.46),marble,0,.11,0)
  add(stele,new T.BoxGeometry(1.36,1.68,.16),jade,0,1.02,0)
  add(stele,new T.PlaneGeometry(1.24,1.55),new T.MeshBasicMaterial({map:steleMap}),0,1.02,.085)
  root.add(stele)

  // Gentle warm glow around the palace so it stands out warmly on the lunar regolith
  const glow=new T.PointLight(0xffdca0,3.2,15,1.6)
  glow.position.set(0,3.1,2.2)
  root.add(glow)

  let elapsed=0
  function update(dt){
    elapsed+=dt
    ribbon.rotation.z=Math.sin(elapsed*1.4)*.08
    ribbon.position.y=Math.sin(elapsed*1.9)*.05
    pestle.rotation.x=Math.sin(elapsed*4.2)*.34-.15
    axePivot.rotation.x=-.45+.58*Math.pow(.5+.5*Math.sin(elapsed*2.5),2)
    for(let i=0;i<lanterns.length;i++)lanterns[i].rotation.z=Math.sin(elapsed*1.3+i)*.06
    for(let i=0;i<petalCount;i++){
      const s=petalSeed[i]
      const y=((s.y-elapsed*s.spd)%3.2+3.2)%3.2
      const swirl=elapsed*.45+s.a
      petalPos[i*3]=Math.cos(swirl)*s.r
      petalPos[i*3+1]=y+.12
      petalPos[i*3+2]=Math.sin(swirl)*s.r
    }
    petalGeo.attributes.position.needsUpdate=true
  }
  update(0)
  return {group:root,update}
}
