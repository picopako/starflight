import {language,languages,profiles,t as translate,story,translateTree} from './locales.js'
import {encounter,visions,preloadDot} from './encounters.js'
import {soundtrack} from './music.js'
import {sites,lunarSurface,lunarPoint,signpost} from './lunar.js'
import {palaceSite} from './guanghan.js'
import {clock,multiplier,stops} from './orbits.js'
import * as T from 'three'
import {catalog,byId,V,AU,LY,C,categories,distance} from './universe.js'
import {itinerary,guidebook,speedText,bearing,visor,subtitlePitch,phase} from './navigation.js'
import {Flight,solid} from './flight.js'
import {createWorld} from './worlds.js'
import {canvasMap} from './models.js'
import {portrait} from './portraits.js'
import {createGloves} from './xr/gloves.mjs'
import {remark,factSheet} from './journey.js'
import {surfaceMarkers} from './landmarks.js'
import {labelDistance} from './xr/target.mjs'
import {installXR} from './xr/pico.mjs'
import {spaceReflections} from './environment.js'
import {chooseQuality,governor,saveMode,modes,tiers} from './quality.js'

const $=id=>document.getElementById(id)
document.documentElement.lang=language
document.title=translate(document.title)
translateTree($('hud'))
translateTree($('panel'))
translateTree($('startup'))
if(!language.startsWith('zh')){
  for(const b of catalog){
    const i=itinerary.findIndex(([id])=>id===b.id)
    b.info=profiles[b.id]||itinerary[i][1]
  }
  for(const site of sites)site.info=profiles[site.id]||itinerary.find(row=>row[2]===site.id)[1]
}
const flight=new Flight()
const mobile=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent))
const quality=chooseQuality(mobile)
const renderer=new T.WebGLRenderer({logarithmicDepthBuffer:true,antialias:quality.msaa,powerPreference:'high-performance',alpha:false})
document.body.prepend(renderer.domElement)
if(quality.reflections)quality.environment=spaceReflections(renderer)
const canvas=renderer.domElement,scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.036,6000)
camera.rotation.order='YXZ'
camera.userData.suit=true
let resolution=Math.min(devicePixelRatio,mobile?1:1.6)
function resize(){
  if(renderer.xr.isPresenting)return
  renderer.setPixelRatio(resolution)
  renderer.setSize(innerWidth,innerHeight)
  camera.aspect=innerWidth/innerHeight
  camera.fov=camera.aspect<1?82:60
  camera.updateProjectionMatrix()
}
resize()
window.addEventListener('resize',resize)
const space=new T.Group()
scene.add(space)
const world=createWorld(space,camera,quality,scene)
scene.background=space.background
let surface=null,exhibit=null,vision=-1
const instruments=visor(scene)
let marking=true, drag=null,charging=false,selected,showStats=false,at=byId.station,now=0
const colors={earth:'#6eb8ff',sun:'#ffac54',moon:'#d2d5de',mars:'#ff956c',jupiter:'#ffcd95',saturn:'#f5d890',venus:'#fce49c',neptune:'#557aff',tri:'#c598ff',voyager:'#ffbd61',hole:'#ffb548',io:'#fff489'}
const color=b=>colors[b.id]||['#71f3db','#a5cfec','#bdd3ff','#e5c2ff','#c1acff'][b.section]
const keys=new Set()
function release(){keys.clear();drag=null;charging=false}
window.addEventListener('blur',release)
document.addEventListener('visibilitychange',release)
function adjust(n){
  const slider=$('power')
  slider.value=String(n)
  slider.style.setProperty('--level',(3+Number(slider.value))/7*100+'%')
  flight.throttle=10**slider.value
  flight.locate()
  $('factor').textContent='×'+Number(flight.throttle.toPrecision(2))
}
$('less').onclick=()=>adjust(Number($('power').value)-.5)
$('more').onclick=()=>adjust(Number($('power').value)+.5)
$('power').oninput=e=>adjust(e.target.value)
canvas.onwheel=e=>adjust(Number($('power').value)-Math.sign(e.deltaY)*.18)
canvas.onpointerdown=e=>{
  if(!$('panel').hidden){close();return}
  drag=[e.clientX,e.clientY]
  canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
  if(!drag)return
  surfaceTurn=null
  camera.rotation.y-=(e.clientX-drag[0])*.004
  camera.rotation.x=T.MathUtils.clamp(camera.rotation.x-(e.clientY-drag[1])*.004,-1.57079,1.57079)
  drag=[e.clientX,e.clientY]
}
canvas.onlostpointercapture=()=>drag=null
$('fly').onpointerdown=e=>{charging=true;e.currentTarget.setPointerCapture(e.pointerId)}
$('fly').onlostpointercapture=()=>charging=false
window.onkeydown=e=>{
  if(e.code==='Escape'){close();stop();return}
  if(e.target.id==='orbitRate'||e.repeat)return
  if(e.code==='KeyR'&&$('panel').hidden)quickAction()
  if(e.code==='KeyM')$('panel').hidden?atlas():close()
  if(e.code==='KeyH')$('hud').hidden=!$('hud').hidden
  if(e.code==='KeyF'){showStats=!showStats;updateLocation()}
  if(e.code==='KeyV')toggleSuit()
  if(e.code==='KeyP')photo()
  if(e.code==='Space'){stop();e.preventDefault()}
  if(e.code==='Home')goto(byId.station)
  if($('panel').hidden)keys.add(e.code)
}
window.onkeyup=e=>keys.delete(e.code)
const icon=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'
const paths={
 settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
 labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',
 suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',
 photo:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',
 full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'
}
function tool(id,title,fn,checked=false){
  const button=document.createElement('button')
  button.id=id;button.title=translate(title);button.setAttribute('aria-label',translate(title))
  button.innerHTML=icon(paths[id]);button.onclick=fn;button.classList.toggle('active',checked)
  $('tools').append(button)
}
const qualityName=mode=>translate('画质')+' · '+(mode==='auto'?translate('自动')+' ('+translate(tiers[quality.auto].label)+')':translate(tiers[mode].label))
// Inside a headset, apply what can change live. The rest follows on reload.
function cycleQuality(){
  const mode=quality.mode=modes[(modes.indexOf(quality.mode)+1)%modes.length]
  saveMode(mode)
  const tier=quality.tier=mode==='auto'?quality.auto:mode
  const {scale,foveation,loops}=tiers[tier]
  Object.assign(quality,{scale,foveation,loops:loops.slice()})
  xr.setFoveation(foveation)
}
function toggleSuit(){
  camera.userData.suit=!camera.userData.suit
  $('suit').classList.toggle('active',camera.userData.suit)
}
function toggleLabels(){marking=!marking;$('labels').classList.toggle('active',marking)}
tool('labels','天体标注',toggleLabels,true)
tool('suit','切换第一 / 第三人称 (V)',toggleSuit,true)
tool('photo','拍照 (P)',photo)
tool('sound','背景音乐与音效',sound,true)
tool('settings','飞行设置',()=>{
  open(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`)
  const picker=document.createElement('select')
  picker.id='languages';picker.setAttribute('aria-label','Language')
  for(const [i,name] of ['简体中文','繁體中文','English','Español','Français','Deutsch','日本語','한국어'].entries())picker.add(new Option(name,languages[i]))
  picker.value=language
  picker.onchange=()=>{
    try{localStorage.setItem('picopako.language',picker.value)}catch{}
    const url=new URL(location.href)
    url.searchParams.set('lang',picker.value)
    location.replace(url)
  }
  $('content').prepend(picker)
  const grade=document.createElement('select')
  grade.id='quality';grade.setAttribute('aria-label',translate('画质'))
  for(const mode of modes)grade.add(new Option(qualityName(mode),mode))
  grade.value=quality.mode
  // Textures, geometry and antialiasing are created once, so start afresh.
  grade.onchange=()=>{
    saveMode(grade.value)
    const url=new URL(location.href)
    url.searchParams.delete('quality')
    location.replace(url)
  }
  picker.after(grade)
  const slider=$('orbitRate')
  function sync(){
    slider.value=multiplier.fraction
    slider.style.setProperty('--level',slider.value*100+'%')
    $('rateValue').value=(clock.rate?'':translate('暂停')+' · ')+multiplier.label
    slider.setAttribute('aria-valuetext',$('rateValue').value)
    $('freeze').textContent=translate(clock.rate?'暂停运转':'继续运转')
  }
  slider.oninput=()=>{multiplier.set(+slider.value);sync()}
  $('freeze').onclick=()=>{multiplier.pause();sync()}
  $('normalRate').onclick=()=>{multiplier.set(.5);sync()}
  $('slower').onclick=()=>{multiplier.nudge(-1);sync()}
  $('faster').onclick=()=>{multiplier.nudge(1);sync()}
  sync()
  $('body').onclick=()=>{camera.userData.hideBody=!camera.userData.hideBody;close()}
})
tool('help','操作指南',guide)
tool('full','全屏',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>notify('当前浏览器不支持全屏')))
$('atlas').innerHTML=icon(paths.map)+translate('星图导航')
$('atlas').onclick=atlas
$('here').onclick=()=>surface?open('<small>'+surface.site.coords+'</small><h2>'+surface.site.name+'</h2><p>'+surface.site.info+'</p>'+shortcuts(detailKeys(at))):info(at)
$('stop').onclick=stop
$('close').onclick=close
let music,audible=true
function unlock(){
  if(!audible||!window.AudioContext)return
  if(!music)music=soundtrack()
  music.enable(true)
}
function sound(){
  audible=!audible
  if(audible)unlock()
  else music?.enable(false)
  $('sound').classList.toggle('active',audible)
}
window.addEventListener('pointerdown',e=>{if(!e.target.closest('#sound'))unlock()},{capture:true,once:true})
window.addEventListener('keydown',unlock,{once:true})
document.addEventListener('visibilitychange',()=>music?.enable(!document.hidden&&audible))
document.addEventListener('click',e=>{if(e.target.closest('button'))music?.cue('click')})
function open(html){
  release();$('panel').hidden=false;$('content').innerHTML=html;translateTree($('content'));$('panel').scrollTop=0
  for(const el of document.querySelectorAll('[data-stop]'))el.onclick=()=>visit(el.dataset.stop)
}
function close(){$('panel').hidden=true}
function visit(key){
  if(key==='record')return goto(byId.voyager,true)
  if(key==='landing')return landings()
  if(key==='rise'&&surface?.site.id==='ce3'){
    close();stop();earthrise()
    return
  }
  if(key==='reset'){close();surface.reset();camera.rotation.set(0,0,0);xr.roomYaw=xr.turn=xr.pitch=0;return}
  const [,id,end]=stops[key]
  goto(byId[id],end?key:false)
}
function shortcuts(keys){
  return '<div class="quick">'+keys.map(k=>'<button data-stop="'+k+'">'+stops[k][0]+'</button>').join('')+'</div>'
}
let point=lunarPoint(14,36)
const chartImage=new Image()
function lunarChart(){
  if(!chartImage.src)chartImage.src='./maps/2k_moon.jpg'
  return {image:chartImage,point,sites}
}
function randomLanding(){point=lunarPoint(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}
function landings(){
  open('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p>'+
    '<div class="lunarMap">'+sites.map((s,i)=>'<button data-pin="'+i+'" aria-label="'+s.name+'" style="left:'+(50+s.lon/3.6)+'%;top:'+(50-s.lat/1.8)+'%"></button>').join('')+'</div>'+
    '<div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3>'+
    '<h3>'+(surface?'月面路标 · 按方位飞往任务现场':'历史任务 · 模拟重建')+'</h3>'+
    sites.map((s,i)=>'<button class="mission" data-site="'+s.id+'"><b>'+s.name+'</b>　'+s.kind+'<small>'+(surface?signpost(surface.location,s).text:s.year+'　 ·　 '+s.coords)+'</small></button>').join(''))
  document.querySelector('.back').onclick=atlas
  const chart=document.querySelector('.lunarMap')
  function pin(){
    chart.style.setProperty('--u',(50+point.lon/3.6)+'%')
    chart.style.setProperty('--v',(50-point.lat/1.8)+'%')
    $('coordinates').textContent=translate('选址　'+point.coords)
  }
  pin()
  chart.onclick=e=>{
    if(e.target!==chart)return
    const rect=chart.getBoundingClientRect()
    point=lunarPoint(90-180*(e.clientY-rect.top)/rect.height,360*(e.clientX-rect.left)/rect.width-180)
    pin()
  }
  $('randomPoint').onclick=()=>{randomLanding();pin()}
  $('choosePoint').onclick=()=>land(point)
  sites.forEach((s,i)=>{
    document.querySelector('[data-pin="'+i+'"]').onclick=()=>land(s)
    document.querySelector('[data-site="'+s.id+'"]').onclick=()=>land(s)
  })
}
function land(s){goto(byId.moon,s.custom?s:s.id)}
// Bring local, metre-scale scenes in along the last leg. The same meshes
// continue animating after arrival, including when viewed from either eye.
let preview=null,boarding=false
const backdrop=new T.Mesh(new T.SphereGeometry(460,32,20),new T.MeshBasicMaterial({
  color:0x01030d,transparent:true,side:T.BackSide,depthWrite:false
}))
backdrop.renderOrder=92
function previewScene(site,mode,from){
  const group=new T.Group()
  scene.add(group,backdrop)
  const content=site?lunarSurface(group,renderer,site,quality):encounter(group,mode)
  const range=mode==='pale'?140:680
  const lights=space.children.filter(o=>o.isLight).map(o=>[o,o.intensity])
  function lunarLayers(root){
    const layers=new Map()
    root.traverse(o=>{
      if(o.isGroup)o.renderOrder=100
      if(o.material&&!layers.has(o.material)){
        layers.set(o.material,{transparent:o.material.transparent,opacity:o.material.opacity})
        o.material.transparent=true
      }
    })
    return layers
  }
  const layers=site&&lunarLayers(group)
  if(!site)for(const root of group.children)root.renderOrder=100
  let outgoing,oldLayers
  if(from){
    outgoing=new T.Group()
    outgoing.add(from.group,from.sky)
    scene.add(outgoing)
    oldLayers=lunarLayers(outgoing)
  }
  function releaseOldSite(){
    if(!from)return
    from.dispose()
    outgoing.removeFromParent()
    from=oldLayers=outgoing=null
    renderer.shadowMap.enabled=true
  }
  function approach(p){
    if(site){
      const climb=from?1-T.MathUtils.smootherstep(p,.13,.35):0
      if(from){
        const lift=T.MathUtils.smoothstep(p,0,.41)
        outgoing.position.set(0,-44*lift,-82*lift)
        for(const [m,orig] of oldLayers)m.opacity=orig.opacity*climb
        if(!climb)releaseOldSite()
      }
      const blend=T.MathUtils.smootherstep(p,.47,.74)
      group.visible=blend>0
      const remaining=1-T.MathUtils.smoothstep(p,.42,1)
      const height=-44*remaining**2,depth=-110*remaining**2
      const path=flight.route
      if(path?.landing){
        const dt=path.duration*(p-path.landing.last)
        if(dt>0){
          const localSpeed=Math.hypot(height-group.position.y,depth-group.position.z)/dt/1000
          flight.speed=T.MathUtils.lerp(flight.speed,localSpeed,blend)
        }
        path.landing.last=p
        path.landing.altitude=content.altitude-height
      }
      group.position.set(0,height,depth)
      for(const [light,intensity] of lights)light.intensity=intensity*(1-blend-climb)
      for(const [m,orig] of layers)m.opacity=orig.opacity*blend
      backdrop.material.opacity=climb+T.MathUtils.smoothstep(p,.53,.74)
      // Keep depth intact between orbital bodies. Start a fresh depth layer
      // for the local terrain only after compositing the orbital background.
      backdrop.visible=blend+climb>0
      backdrop.scale.setScalar(11)
      backdrop.material.depthFunc=T.AlwaysDepth
      backdrop.material.depthWrite=true
      return
    }
    const t=T.MathUtils.smoothstep(p,.37,1)
    group.visible=t>0
    group.position.z=-range*(1-t)**2
    backdrop.material.opacity=T.MathUtils.smoothstep(p,.43,.82)
    content.update(0)
    if(mode==='pale')$('aim').hidden=true
  }
  function finish(cancel){
    releaseOldSite()
    if(site){
      backdrop.visible=true
      backdrop.scale.setScalar(1)
      backdrop.material.depthFunc=T.LessEqualDepth
      backdrop.material.depthWrite=false
      for(const [m,orig] of layers){m.transparent=orig.transparent;m.opacity=orig.opacity}
      group.traverse(o=>{if(o.isGroup)o.renderOrder=0})
    }
    for(const [light,intensity] of lights)light.intensity=intensity
    if(cancel)content.dispose()
    else scene.add(...group.children.slice())
    scene.remove(group,backdrop)
    preview=null
    $('aim').hidden=false
    return content
  }
  approach(0)
  return {approach,finish,site}
}
function depart(keepSite=false){
  preview?.finish(true)
  if(!surface&&!exhibit)return
  exhibit?.dispose();exhibit=null;vision=-1
  $('aim').hidden=false
  if(!keepSite)surface?.dispose()
  surface=null
  space.visible=true
  scene.background=space.background
  specialId=''
}
const visited=new Set()
try{
  for(const id of JSON.parse(localStorage.getItem('starflight.visited'))||[])if(byId[id])visited.add(id)
}catch{}
function markVisited(b){
  if(visited.has(b.id))return
  visited.add(b.id)
  try{localStorage.setItem('starflight.visited',JSON.stringify([...visited]))}catch{}
}
// WebGL discards its buffer after compositing, so draw and copy in one task.
function photo(){
  if(xr.active)return
  renderer.render(scene,camera)
  canvas.toBlob(blob=>{
    if(!blob)return notify('照片保存失败')
    const link=document.createElement('a')
    link.href=URL.createObjectURL(blob)
    link.download='starflight-'+(surface?.site.id||at.id)+'.png'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),10000)
    notify('照片已保存')
  },'image/png')
}
function atlas(){
  let html='<small>STAR ATLAS</small><h2>星图导航</h2><p id="explored">'+translate('已到访')+' '+visited.size+' / '+catalog.length+'</p><input id="search" type="search" autocomplete="off" aria-label="'+translate('搜索地点')+'" placeholder="'+translate('搜索地点')+'"><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+shortcuts(['landing','cabin','system','earthMoon','rings','lab','arm','blueRing','dustLane','galaxy','core','storm','aurora','typhoon','activeSun'])
  for(const [i,cat] of categories.entries()){
    html+='<h3>'+cat+'</h3>'
    for(const b of catalog.filter(b=>b.section===i)){
      html+='<button class="row" data-id="'+b.id+'"><i class="orb" style="--dot:'+color(b)+'"></i>'+b.name+(visited.has(b.id)?'<em class="seen" title="'+translate('已到访')+'">✓</em>':'')+'<span>'+distance(b.d)+'</span> ›</button>'
    }
  }
  open(html)
  $('guidebook').onclick=directory
  const rows=[...document.querySelectorAll('.row')]
  $('search').oninput=e=>{
    const query=e.target.value.trim().toLowerCase()
    for(const el of rows){
      const b=byId[el.dataset.id]
      el.hidden=!!query&&![b.name,translate(b.name),translate(b.kind),b.id].some(s=>s.toLowerCase().includes(query))
    }
    // Hide shortcuts and empty section titles while a query is active.
    for(const el of $('content').querySelectorAll('.quick,#guidebook'))el.hidden=!!query
    for(const el of $('content').querySelectorAll('h3')){
      let next=el.nextElementSibling
      while(next?.classList.contains('row')&&next.hidden)next=next.nextElementSibling
      el.hidden=!next?.classList.contains('row')
    }
  }
  $('search').onkeydown=e=>{
    if(e.key==='Enter')rows.find(el=>!el.hidden)?.click()
    if(e.key!=='Escape')e.stopPropagation()
  }
  for(const el of document.querySelectorAll('.row'))el.onclick=()=>info(byId[el.dataset.id])
}
function factCard(b){
  const rows=factSheet(b.id)
  return rows.length?'<dl class="facts">'+rows.map(([name,value])=>'<div><dt>'+name+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>':''
}
function info(b){
  open('<button class="back">‹ 星图导航</button><small>'+b.kind+'</small><h2>'+b.name+'</h2><p>'+b.info+'</p>'+factCard(b)+shortcuts(detailKeys(b))+'<h3>距目标中心</h3>'+distance(b.d)+
    (solid(b)?'<h3>参考半径</h3>'+distance(b.r):'')+
    '<button id="go" class="primary">'+icon(paths.map)+'飞往'+b.name+'</button><button id="look" class="secondary">对准目标</button>')
  const slot=document.createElement('div')
  slot.id='portrait'
  document.querySelector('.back').after(slot)
  portrait(b.id,el=>slot.replaceChildren(el))
  document.querySelector('.back').onclick=atlas
  $('go').onclick=()=>goto(b)
  $('look').onclick=()=>{stop();depart();close();selected=b;camera.lookAt(b.delta);marking=true;$('labels').classList.add('active')}
}
function guide(){
  if(!language.startsWith('zh')){
    open('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 P · 拍照　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达</p><h3>手势</h3><p>右捏拖动转向 · 左捏金色标注直达 · 翻掌或注视徽记一秒开导航</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>')
    $('home').onclick=()=>goto(byId.station)
    return
  }
  open(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率，P 保存当前画面。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。右手握拳拖动转向，左手捏合选取标注，金色箭头可直接飞往。悬停后在胸前翻掌朝上一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标或直达金色标注。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`)
  $('home').onclick=()=>goto(byId.station)
}
let notice
function notify(text){
  $('message').textContent=translate(text);$('message').hidden=false
  clearTimeout(notice);notice=setTimeout(()=>$('message').hidden=true,4000)
}
let tour=-1,elaborated=-1,paused=false,dwell=0,bookmark=0,chapter=0,hasBookmark=false,shortcutUntil=0
const chapters=Math.ceil(itinerary.length/5)
try{
  const saved=localStorage.getItem('starflight.route8')
  bookmark=Number(saved)||0
  hasBookmark=saved!=null&&!!itinerary[bookmark]
}catch{}
if(!Number.isInteger(bookmark)||!itinerary[bookmark])bookmark=0
function remember(i){
  bookmark=i
  try{localStorage.setItem('starflight.route8',String(i))}catch{}
}
function startAt(i){
  close()
  tour=i-1
  nextStop()
}
function directory(){
  open('<small>STARFLIGHT   /   '+itinerary.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(bookmark+1)+' 站 · '+guidebook[bookmark][0]+'</button>'+
    guidebook.map(([name],i)=>'<button class="row" data-leg="'+i+'">'+String(i+1).padStart(2,'0')+'　'+name+'<span>›</span></button>').join(''))
  $('resumeTour').onclick=()=>startAt(bookmark)
  for(const b of document.querySelectorAll('[data-leg]'))b.onclick=()=>startAt(+b.dataset.leg)
}

function refreshTour(){
  $('tour').textContent=translate(hasBookmark?'继续漫游 · '+(bookmark+1):'自动漫游')
}
function canQuickResume(){
  return hasBookmark&&!motion.lengthSq()&&xr.source==='controller'&&now<shortcutUntil&&!flight.route
}
function quickAction(){
  if(tour>=0){pauseTour();return}
  if(hasBookmark){startAt(bookmark);return}
  if(at===byId.station&&!flight.cabin&&!flight.route)visit('cabin')
}
refreshTour()
function endTour(showFreeGuide=false){
  shortcutUntil=0;surfaceTurn=null
  if(tour>=0){
    hasBookmark=true
    if(surface){surface.guided=0;surface.rise=null}
    if(showFreeGuide)freeHintUntil=now+9
  }
  refreshTour()
  tour=-1;paused=false;dwell=0
  $('journey').hidden=true;$('tour').hidden=false
}
function pauseTour(){
  paused=!paused
  $('pause').textContent=translate(paused?'继续':'暂停')
}
// A slow turn of the visitor's rig on the lunar surface. It is added to whatever
// they have already turned, and any look or turn input of their own cancels it.
let surfaceTurn=null
const rigYaw=()=>camera.rotation.y+(xr.active?xr.turn:0)
function beginSurfaceTurn(aim,duration){
  surfaceTurn={aim,duration,t:0,last:0,delta:null,expect:null}
}
function stepSurfaceTurn(dt){
  const turn=surfaceTurn,yaw=rigYaw()
  if(!turn)return
  // Wait for the palace to finish loading rather than turning to face nothing.
  if(turn.palace&&!surface.palace?.ready)return
  if(turn.delta==null){
    turn.delta=wrap(turn.aim()-yaw)
    if(Math.abs(turn.delta)<.01){surfaceTurn=null;return}
  }else if(Math.abs(wrap(yaw-turn.expect))>.004){surfaceTurn=null;return}
  turn.t=Math.min(xr.active?.7:turn.duration,turn.t+dt)
  // Swinging the whole view round a headset wearer is sickening. Blink instead:
  // dim, face the new way while dark, and open again.
  const k=xr.active?+(turn.t>=.3):T.MathUtils.smootherstep(turn.t,0,turn.duration),step=(k-turn.last)*turn.delta
  turn.last=k
  if(xr.active)xr.turn+=step
  else camera.rotation.y+=step
  turn.expect=yaw+step
  if(turn.t>=(xr.active?.7:turn.duration))surfaceTurn=null
}
const eyelid=new T.Mesh(new T.SphereGeometry(.4,16,12),new T.MeshBasicMaterial({color:0,side:T.BackSide,transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false}))
eyelid.renderOrder=9500;eyelid.frustumCulled=false;eyelid.visible=false
scene.add(eyelid)
function blink(){
  const t=surfaceTurn?.t||0
  const dark=xr.active&&t?T.MathUtils.smoothstep(t,0,.26)*(1-T.MathUtils.smoothstep(t,.36,.7)):0
  eyelid.visible=dark>.004
  if(eyelid.visible){eyelid.material.opacity=dark;eyelid.position.copy(xr.head)}
}
function revealPalace(){
  beginSurfaceTurn(()=>azimuth({x:palaceSite.x-surface.eye.x,z:palaceSite.z-surface.eye.z}),2.6)
  surfaceTurn.palace=true
}
function earthrise(){
  surface.guided=0;surface.rise=0;surface.earthrise(0)
  beginSurfaceTurn(()=>0,1.8)
}
function nextStop(){
  if(tour+1===itinerary.length){
    stop(true);hasBookmark=false;bookmark=0;shortcutUntil=0;refreshTour()
    if(exhibit?.mode==='horizon')horizonHint=now+5
    try{localStorage.removeItem('starflight.route8')}catch{}
    return
  }
  if(paused)pauseTour()
  const [id,hint,detail]=itinerary[++tour]
  remember(tour)
  hasBookmark=false;shortcutUntil=0
  const b=byId[id]
  $('journey').hidden=false;$('tour').hidden=true
  $('stage').textContent=(tour+1)+' / '+itinerary.length+'　'+guidebook[tour][0]
  $('caption').textContent=guidebook[tour][1]
  $('skip').textContent=translate(tour===itinerary.length-1?'完成':'下一站')
  $('pause').textContent=translate('暂停')
  dwell=0;elaborated=-1
  if(detail==='rise'&&surface?.site.id==='ce3'&&!flight.route){
    $('caption').textContent=hint
    earthrise();dwell=itinerary[tour][3]
    $('special').replaceChildren();specialId=''
  }else if(tour===0&&at===b&&b.d<.08&&!flight.route&&!flight.cabin){
    $('special').replaceChildren();specialId=''
    selected=b;dwell=itinerary[0][3];$('caption').textContent=hint
  }else goto(b,detail,true)
}
$('tour').onclick=()=>hasBookmark?startAt(bookmark):startAt(0)
$('prev').onclick=()=>startAt(Math.max(0,tour-1))
$('legs').onclick=directory
$('pause').onclick=pauseTour
$('leaveTour').onclick=()=>stop(true)
$('skip').onclick=nextStop
function stop(showFreeGuide=false){
  preview?.finish(true)
  endTour(showFreeGuide)
  flight.route=null;flight.stopMotion();$('path').hidden=true
}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const azimuth=v=>Math.atan2(-v.x,-v.z)
const elevation=v=>Math.atan2(v.y,Math.hypot(v.x,v.z))
function planTurn(route){
  const end=route.end.clone().normalize().negate()
  const aim=route.dock||!route.target.d?end:route.target.delta
  // Capture the room heading just once. Looking around during a leg is free.
  const room=xr.active?xr.roomYaw:0
  const recenter=xr.active?wrap(azimuth(xr.roomLook)-room):0
  const tilt=xr.active?elevation(xr.roomLook):0
  const yaw=camera.rotation.y+(xr.active?xr.turn:0)
  const pitch=xr.active?xr.pitch:camera.rotation.x
  const start=azimuth(aim),lift=elevation(aim)
  const dest=azimuth(end),rise=elevation(end)
  const dy=wrap(dest-yaw-recenter),dp=rise-tilt-pitch
  // Ease into the approach bearing without turning twice when the flight
  // curves around a planet to reach its illuminated side.
  const bend=wrap(start-yaw-recenter-dy*.5)
  route.turn={yaw,pitch,room,recenter,tilt,dy,dp,start,lift,bend,
    sweep:wrap(dest-start),rise:rise-lift}
  if(!route.dock)route.sight=aim.clone().normalize()
  route.duration=Math.max(route.duration,3.3+Math.abs(dy)*1.37)
  if(xr.active){camera.rotation.y=yaw;xr.turn=0}
}
function steer(route){
  const t=route.turn
  const k=T.MathUtils.smootherstep(route.p,0,.46)
  const yaw=t.start+t.sweep*k,pitch=t.lift+t.rise*k
  route.sight?.set(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
  const bank=.38*k*(1-k)
  const y=t.yaw+(t.dy+t.recenter)*k+bank*t.bend
  let x=t.pitch+(t.dp+(route.target===byId.tris?.123:0))*k+bank*(t.lift-t.pitch-t.tilt)
  if(route.landing){
    const descent=T.MathUtils.smoothstep(route.p,.34,.64)
    const level=T.MathUtils.smoothstep(route.p,.64,1)
    x+=descent*T.MathUtils.lerp(-.26,route.landing.pitch,level)
  }
  camera.rotation.set(xr.active?0:x,y,0)
  if(xr.active){
    xr.roomYaw=t.room+t.recenter*k
    // Apply only the route delta, preserving any pinch drag during transit.
    xr.pitch+=x-(t.lastPitch??t.pitch)
    t.lastPitch=x
  }
}
function goto(b,detail=false,guided=false){
  if(!guided)endTour()
  if(b===byId.voyager)preloadDot()
  const destination=detail?.custom?detail:sites.find(s=>s.id===(detail==='rise'?'ce3':detail))
  const from=destination&&surface
  depart(!!from);close();release();selected=b
  music?.cue('launch')
  // Approach from outside even when jumping straight to the cabin chapter.
  const exit=flight.cabin&&detail!=='cabin'
  const approach=detail==='cabin'&&(b.d>=.15||flight.stationLocal.z<.00902&&!flight.cabin)
  const next=exit||approach?[b,detail,guided]:null
  if(next){b=byId.station;detail=exit?'undock':false}
  flight.goto(b,detail)
  settling=now+1.5
  const route=flight.route
  route.next=next
  route.guided=guided
  flight.stopMotion()
  planTurn(route)
  const site=next?null:destination
  if(site||detail==='pale'||b===byId.horizon){
    preview=previewScene(site,detail==='pale'?'pale':'horizon',from)
    route.duration=Math.max(site?8.4:5.8,route.duration)
    if(site)route.landing={pitch:detail==='rise'?.08:site.custom?-.31:site.china?-.063:.045,
      start:from?.9:Math.min(.99,b.r/b.d),last:0,transfer:from?signpost(from.location,site).km:0}
  }
  world.prepare(b,detail,flight.route)
  if(site)b.obj.userData.focus=[.5+site.lon/360,.5+site.lat/180]
  $('path').hidden=guided;$('target').textContent=translate('飞往 '+(site?.name||b.name))
  $('special').replaceChildren();specialId=''
}
function feature(b){
  if(b.id==='tri'){
    const data=b.obj.userData
    data.start=data.start==null?now:null
    if(data.start!=null){music?.cue('unfold');xr.pulse(.35,140)}
    notify(data.start==null?'已收回实验装置':'抬头看 · 智子正从天顶向全球展开')
  }else if(b.id==='voyager'){
    if(xr.active){goto(b,true);return}
    open('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>')
    $('zoom').onclick=()=>goto(b,true)
    $('ping').onclick=()=>ping($('answer'))
  }
}
let lastSignal=''
function ping(output){
  const report=s=>{lastSignal=s;if(output)output.textContent=translate(s);else notify(s)}
  report('上行信号已发送 · 等待模拟回波…')
  const range=distance(byId.voyager.d)
  byId.voyager.obj?.userData.ping?.(now)
  xr.pulse(.22,35)
  music?.cue('ping')
  setTimeout(()=>{report('收到模拟遥测 · 日心速度 17 km/s · 相距 '+range);xr.pulse(.18,28)},1450)
}
let stats='',specialId=''
function updateLocation(){
  const b=at
  const site=surface?.site
  const descending=flight.route?.landing&&flight.route.p>=.65
  if(descending){
    $('region').textContent=translate(byId.moon.name)
    $('place').textContent=translate(preview.site.name)
    $('meta').textContent=translate('高度 '+flight.route.landing.altitude.toFixed(1)+' m')
  }else if(site){
    $('region').textContent=translate(site.custom?'月球  /  自由探索':site.year+'  /  '+site.kind+' · 任务重建')
    $('place').textContent=translate(site.name)
    $('meta').textContent=translate(site.coords+' · 高度 '+surface.altitude.toFixed(1)+' m'+(showStats?' · '+stats:''))
  }else{
    $('region').textContent=translate(categories[b.section]+'  /  '+b.kind)
    $('place').textContent=translate(flight.cabin?'天和核心舱':b.name)
    $('meta').textContent=translate((b.id==='station'?'轨道高度 '+distance(byId.earth.d-byId.earth.r):solid(b)?'距表面 '+distance(Math.max(0,b.d-b.r)):'距中心 '+distance(b.d))+(showStats?' · '+stats:''))
  }
  if(!flight.route){
    const id=tour<0&&!flight.speed?(site?.id||(flight.cabin?'home':b.id)):''
    if(specialId!==id){
      specialId=id
      $('special').replaceChildren()
      if(id)for(const key of detailKeys(b)){
        const el=document.createElement('button');el.textContent=translate(site&&key==='landing'?'月面路标':stops[key][0]);el.onclick=()=>visit(key);$('special').append(el)
      }
      if(id==='voyager'||id==='tri'){
        const a=document.createElement('button');a.textContent=translate(id==='tri'?'展开 / 收回智子':'查看金唱片 · 模拟通信')
        a.onclick=()=>feature(b);$('special').append(a)
        if(id==='tri'){
          const outer=document.createElement('button')
          outer.textContent=translate('从轨道看');outer.onclick=()=>visit('outside');$('special').append(outer)
        }
      }
    }
  }
}

let page='main',index=0,dismiss=false,aimed=null,group=0,offset=0
const show=p=>()=>{page=p}
const choose=b=>()=>{index=catalog.indexOf(b);page='info'}
const leave=fn=>()=>{dismiss=true;fn()}
const jump=k=>k==='landing'?['月面着陆',show('landing')]:[stops[k][0],leave(()=>visit(k))]
const detailKeys=b=>({
  station:[flight.cabin?'home':'cabin'],voyager:['pale'],sun:['activeSun','sun','system'],earth:['aurora','typhoon','earthMoon','earth'],moon:surface?['landing','reset','orbit',...(surface.site.id==='ce3'?['rise']:[])]:['landing','moon','earthMoon'],
  hole:['photon','disk','core'],tris:['suns','lab','tris'],saturn:['rings','saturn'],jupiter:['storm','jupiter'],milky:['core'],heic0506a:['arm'],
  m31:['blueRing','m31View'],opo0328a:['dustLane','hatView']
})[b.id]||[]
let choosing=false,lesson=-1,heldFor=0,horizonHint=0,freeHintUntil=0
function chooseMode(guided){
  choosing=false
  if(guided){
    if(tour<0)startAt(0)
    else if(paused)pauseTour()
  }else{
    stop()
    lesson=0;heldFor=0
  }
}
const lessonHold=.24
function practice(dt){
  if(lesson<0||lesson>=2||xr.menu)return
  const moving=xr.thrust>0&&(xr.source!=='controller'||!xr.stickFlight)
  heldFor=moving&&(!lesson||xr.grip)?heldFor+dt:Math.max(0,heldFor-dt)
  if(heldFor>=lessonHold){
    lesson++
    heldFor=0
    music?.cue('arrive')
  }
}
const horizonHelp='这里可以循环飞行。要离开，请从星图选择目的地。'
function promptForLesson(){
  if(lesson<0){
    if(exhibit?.mode==='horizon'&&now<horizonHint)return {title:at.name,hint:horizonHelp}
    if(tour<0&&now<freeHintUntil&&!xr.menu){
      const control=xr.source==='controller'
      return {
        title:'自由飞行',
        hint:control?'左摇杆或按住扳机飞行，右摇杆转向，按 A / X 打开控制面。':'伸直右手食指指向飞行，右手握拳拖动转向，胸前翻掌一秒打开控制面。'
      }
    }
    return null
  }
  const control=xr.source==='controller'
  const hint=control?['指向前方，按住扳机飞行。松开悬停。','按住扳机飞行，同时握住侧键加速。','松开扳机，按 A 或 X 打开控制面板。']:
    ['伸直右手食指，指哪飞哪。向下指可下降，收起食指悬停。','右手保持指向，同时抬起左手加速。','先悬停，再在胸前摊开手掌，掌心向上保持一秒打开面板。']
  return {title:'飞行教学  '+(lesson+1)+' / 3',hint:hint[lesson],progress:lesson<2?heldFor/lessonHold:null}
}
function menu(){
  const b=catalog[index],pad=x=>Array.from({length:9},(_,i)=>x[i]||['',()=>{}])
  const back=['主菜单',show('main')],map=['星图导航',show('groups')]
  const manual=['操作帮助',show('help')],settings=['飞行设置',show('settings')]
  const local=surface?jump('orbit'):['本站介绍',choose(at)]
  const here=at.id==='tri'?[['展开 / 收回',leave(()=>feature(at))],jump('outside')]:at.id==='voyager'?
    [['近看唱片',leave(()=>feature(at))],['模拟通信',()=>ping()],jump('pale')]:detailKeys(at).map(jump)
  const control=xr.source==='controller'
  const help=control?'按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达':'右手握拳拖动转向 · 左捏金色标注直达 · 胸前翻掌一秒开导航'
  const view=(title,hint,actions,article=false)=>{
    const object=article?b:surface?.site||at
    return {title,hint,actions:pad(actions),article,object,color:color(object.coords?byId.moon:object),portrait:portrait(object.coords?'moon':object.id),range:object.coords||distance(object.d)}
  }
  if(choosing)return {title:'选择飞行模式',choice:['跟随讲解游览 32 站','先练习飞行，再自由探索'],
    actions:pad([['自动漫游',leave(()=>chooseMode(true))],['自由活动',leave(()=>chooseMode(false))]])}
  if(page==='practice'||page==='graduated'){
    const done=page==='graduated'
    const finish=()=>{lesson=-1;heldFor=0}
    return view(done?'教学完成':'飞行教学',done?'从星图选择目的地，点「飞往目标」即可出发。':promptForLesson().hint,[
      [done?'开始探索':'继续练习',leave(()=>{if(done)finish()})],
      done?['星图导航',()=>{finish();page='groups'}]:['跳过教学',leave(finish)],
      ['重新练习',leave(()=>{lesson=0;heldFor=0})]])
  }
  const journey=['自动漫游',()=>{chapter=Math.floor(bookmark/5);page='journey'}]
  const resume=hasBookmark?['继续漫游 · '+(bookmark+1),leave(()=>startAt(bookmark))]:journey
  if(page==='journey'){
    const first=chapter*5,legs=guidebook.slice(first,first+5)
    const rows=legs.map(([name],i)=>[(first+i+1)+' · '+name,leave(()=>startAt(first+i))])
    while(rows.length<5)rows.push(['',()=>{}])
    return view('星际漫游  /  行程目录   '+(chapter+1)+' / '+chapters,'任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。',[
      [hasBookmark||bookmark?'继续第 '+(bookmark+1)+' 站':'从天宫出发',leave(()=>startAt(bookmark))],...rows,
      ['上一页',()=>chapter=(chapter+chapters-1)%chapters],back,['下一页',()=>chapter=(chapter+1)%chapters]])
  }
  if(page==='chart'){
    const chart=lunarChart()
    return {...view('自由选址  /  '+point.coords,'先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。',[
      ['选址',()=>{point=lunarPoint(90-xr.mapY*180,xr.mapX*360-180)}],null,null,null,null,null,
      ['在此着陆',leave(()=>land(point))],['随机选址',randomLanding],['月面路标',show('landing')]]),chart}
  }
  if(page==='landing')return view(surface?'月面路标  /  从当前位置出发':'月面着陆  /  8 处任务现场','选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。',[
    ...sites.map(site=>[site.name+(surface?'\n'+signpost(surface.location,site).text:''),leave(()=>land(site))]),['自由选址',show('chart')]])
  if(page==='groups')return view('星图导航   /   '+catalog.length+' 个地点','点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。',[
    ...categories.map((name,i)=>[name,()=>{group=i;offset=0;page='catalog'}]),jump('system'),jump('galaxy'),jump('core'),back])
  if(page==='catalog'){
    const list=catalog.filter(x=>x.section===group)
    return view(categories[group]+'  /  '+(1+offset/6)+' · '+Math.ceil(list.length/6),'点选任意地点查看完整介绍、距离和飞行选项。',[
      ...pad(list.slice(offset,offset+6).map(x=>[x.name,choose(x)])).slice(0,6),map,
      list.length>6?[offset?'上一页':'下一页',()=>{offset=offset?0:6}]:manual,back])
  }
  if(page==='info')return view(b.name+'  /  '+b.kind+'  ·  '+distance(b.d),b.info,[
    ['飞往目标',leave(()=>goto(b))],map,back,...(b===at?here:detailKeys(b).map(jump))],true)
  if(page==='settings')return {...view('自转与公转   '+(clock.rate?'':'暂停 · ')+multiplier.label,
    '按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。',[
    ['−',()=>multiplier.nudge(-1)],['滑杆',()=>multiplier.set(xr.fraction)],['+',()=>multiplier.nudge(1)],
    [clock.rate?'暂停运转':'继续运转',()=>multiplier.pause()],['恢复 1×',()=>multiplier.set(.5)],back,
    ['推力 ÷ 10',()=>adjust(Number($('power').value)-1)],['背包 ×'+Number(flight.throttle.toPrecision(2))+'\n重置为 1×',()=>adjust(0)],['推力 × 10',()=>adjust(Number($('power').value)+1)]]),slider:multiplier.fraction}
  if(page==='help')return view('操作帮助  /  '+(control?'手柄':'手势'),help+'。从星图选地点看介绍，抵达后再开面板进入近景。',[
    map,journey,settings,[camera.userData.hideBody?'显示身体':'隐藏身体',()=>camera.userData.hideBody=!camera.userData.hideBody],
    [marking?'关闭标注':'开启标注',toggleLabels],back,[audible?'关闭声音':'开启声音',sound],jump('rings'),[qualityName(quality.mode).replace(' · ','\n'),cycleQuality]])
  if(exhibit?.mode==='horizon')return view(at.name,horizonHelp,[
    map,journey,settings,local,manual,tour>=0?[paused?'继续':'暂停',leave(pauseTour)]:[camera.userData.hideBody?'显示身体':'隐藏身体',()=>camera.userData.hideBody=!camera.userData.hideBody]])
  if(page==='leave'&&tour>=0)return view('自由飞行','确认退出漫游？',[
    ['继续漫游',show('main')],null,null,null,null,null,['自由飞行',leave(()=>stop(true))]])
  if(tour>=0)return view('自动漫游  '+(tour+1)+' / '+itinerary.length,itinerary[tour][1],[
    [paused?'继续':'暂停',leave(pauseTour)],[tour===itinerary.length-1?'完成':'下一站',leave(nextStop)],['自由飞行',control?leave(()=>stop(true)):show('leave')],
    ['行程目录',journey[1]],['重游本站',leave(()=>startAt(tour))],settings,map,local,manual])
  if(surface)return view('月面漫游  /  '+surface.site.kind+' · '+(surface.site.year||'自由探索'),'指向目的地推进，向上抬升，向下接近月面。'+help,[
    map,['月面路标',show('landing')],jump('orbit'),jump('reset'),manual,settings,resume,journey,surface.site.id==='ce3'?jump('rise'):jump('system')])
  return view('星图导航  /  '+(flight.cabin?'天和核心舱':at.name),at.id==='voyager'&&lastSignal||help,[
    map,local,manual,here[0]||jump('system'),here[1]||jump('galaxy'),at.id==='milky'?jump('arm'):at.id==='moon'?jump('earthMoon'):jump('landing'),
    flight.route?['停止航行',leave(stop)]:resume,settings,[camera.userData.hideBody?'显示身体':'隐藏身体',()=>camera.userData.hideBody=!camera.userData.hideBody]])
}
const gloves=createGloves()
const xr=installXR(T,renderer,scene,camera,{
  aimLimit:Math.abs(subtitlePitch),entryParent:document.querySelector('header'),practising:()=>lesson===0||lesson===1,
  title:'星海漫游',atlas:true,seal:false,gloves,colors:['#081b2f','#76f5de','#f5faff'],sides:8,
  icon:'M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14',
  hint:'抬右手指向飞行 · 左捏选取',actions:[['星图',atlas],['速度',()=>{}],['互动',()=>{}]],
  choosing:()=>choosing,guided:()=>lesson===2||tour>=0&&exhibit?.mode!=='horizon',page:menu,feedback:()=>music?.cue('click'),
  menuOpen:byPalm=>{
    // A raised palm hands control back: leave the tour where it is, bookmarked.
    if(byPalm&&(tour>=0||flight.route))stop()
    freeHintUntil=0
    page=lesson===2?'graduated':lesson>=0?'practice':'main'
    if(lesson===2)lesson=-1
  },dismiss:()=>{const d=dismiss;dismiss=false;return d},
  enter:()=>{unlock();close();release();choosing=true;page='main';$('hud').hidden=true},
  leave:()=>{choosing=false;lesson=-1;$('hud').hidden=false;resize()},release,
  quality,watch:governor
})
const ticks=[]
for(let i=-12;i<=12;i++){
  const tick=document.createElement('i')
  if(i%3===0)tick.className='major'
  $('ticks').append(tick);ticks.push(tick)
}
for(const b of catalog){
  const btn=document.createElement('button')
  btn.style.setProperty('--dot',color(b))
  btn.innerHTML='<i></i>'+translate(b.name)+'<small></small>';btn.onclick=()=>info(b)
  btn.hidden=true;b.tag=btn;$('markers').append(btn)
}
function label(b){
  const map=canvasMap(512,104,c=>{
    c.fillStyle='#05121ecc';c.beginPath();c.roundRect(0,0,512,104,32);c.fill()
    c.fillStyle=color(b);c.beginPath();c.arc(47,52,12,0,Math.PI*2);c.fill()
    c.fillStyle='white';c.font='600 57px system-ui';c.textBaseline='middle';c.fillText(translate(b.name),84,52,411)
  })
  const sprite=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false}))
  sprite.scale.set(.68,.14,1)
  sprite.renderOrder=8000;scene.add(sprite);b.sprite=sprite
}
const showLandmarks=surfaceMarkers(scene,camera,visit)
let aimedSite
const projected=V(),dir=V(),seen=[],inverse=new T.Quaternion()
function markers(){
  const previous=aimed
  seen.length=0;aimed=null
  let hit=Infinity,nearestDistance=Infinity
  for(const b of catalog){
    b.wasShown=b.show
    b.show=false
  }
  const quiet=xr.active&&xr.source==='controller'
  if(!exhibit&&!surface&&quiet&&xr.trackingLabel&&!flight.cabin){
    for(const b of catalog){
      if(!b.obj?.visible||b.id==='milky'&&byId.sun.d<LY*18000)continue
      dir.subVectors(b.obj.position,xr.rayOrigin)
      const radius=b.obj.scale.x*(b.id==='station'||b.id==='voyager'?b.r*1000:1)
      const forward=dir.dot(xr.rayDirection)
      const off=dir.lengthSq()-forward*forward
      if(forward<=0||off>radius*radius)continue
      const near=forward-Math.sqrt(radius*radius-off)
      const distance=near*b.d/b.obj.position.length()
      if(near>0&&distance<nearestDistance){aimed=b;hit=near;nearestDistance=distance}
    }
    if(aimed)hit=Math.min(3,hit)
  }
  if(tour<0&&!exhibit&&!surface&&!quiet&&marking&&!flight.cabin&&!flight.speed&&!flight.route&&byId.voyager.d>.0025){
    const overview=byId.sun.d>LY*14000
    const list=overview?[selected,at,byId.hole,...catalog]:[selected,at,byId.moon,byId.sun,byId.earth,...catalog]
    inverse.copy(camera.quaternion).invert()
    for(const b of list){
      if(!b||b.show||!b.d||seen.length>=3)continue
      if(overview&&b.id==='sun')continue
      if(b===at&&b.d/b.r<1.45)continue
      if(at===byId.station&&b!==at&&b.r/b.d<.04)continue
      if((at.id==='tri'||at.id==='voyager')&&b!==at)continue
      if(b===at&&at.id==='tri')continue
      if(Math.abs(byId.sun.delta.y)>1.4e6&&byId.sun.d<8e7&&b!==byId.sun)continue
      if(b!==at&&b!==selected){
        if(overview&&b.section<4&&b.id!=='sun')continue
        if(b.id==='milky'&&b.d<b.r*.7)continue
        if(b.d>LY*1000&&at.section<4&&!overview)continue
        if(b.section===3&&b.id!=='voyager'&&byId.sun.d<AU*60)continue
        if(b.section===2&&b.kind==='卫星'&&b.d>AU*.3)continue
        if(b.d>AU*6&&b.r/b.d<1e-6&&at.section<3&&b.id!=='voyager')continue
        if(b.id==='station'&&b.d>10000)continue
      }
      dir.copy(b.delta).normalize()
      if(catalog.some(o=>o!==b&&solid(o)&&o.obj?.visible&&o.d<b.d&&
          o.delta.dot(dir)>o.d*Math.sqrt(Math.max(0,1-(o.angularRadius??o.r/o.d)**2))))continue
      if(xr.active){
        if(b!==selected&&b!==at&&dir.dot(xr.rayDirection)<.98)continue
        if(b===at)dir.y+=.37
        dir.normalize()
        if(xr.menu||dir.dot(xr.look)<(b.wasShown?.28:.37))continue
        if(seen.some(v=>v.dot(dir)>(b.wasShown?.976:.97)))continue
        if(!b.sprite)label(b)
        const labelMesh=b.sprite
        labelMesh.position.copy(dir).multiplyScalar(3).add(xr.head)
        labelMesh.lookAt(xr.head)
        const d=labelDistance(labelMesh,xr.rayOrigin,xr.rayDirection,b===previous?.009:0)
        if(xr.trackingLabel&&d<hit){aimed=b;hit=d}
        b.show=true;seen.push(dir.clone())
      }else{
        projected.copy(dir).applyQuaternion(inverse)
        if(projected.z>=0)continue
        projected.applyMatrix4(camera.projectionMatrix)
        let x=innerWidth*(.5+projected.x*.5)+21,y=innerHeight*(.5-projected.y*.5)-48

        if(b===at||b.d<b.r*5){
          x+=Math.min(106,innerWidth*.095);y-=Math.min(innerHeight*.185,innerHeight*b.r/b.d*.45)
        }
        const width=innerWidth<690?113:184
        if(x<26||y<88||x>innerWidth-40||y>innerHeight-(innerWidth<690?219:165))continue
        x=Math.min(x,innerWidth-width)
        if(seen.some(p=>Math.abs(p.x-x)<202&&Math.abs(p.y-y)<55))continue
        if(seen.length>=(innerWidth<690?3:6))continue
        seen.push({x,y});b.show=true
        b.tag.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'
        const span=b.tag.lastChild,value=translate(distance(b.d))
        if(span.textContent!==value)span.textContent=value
      }
    }
  }
  if(aimed)xr.placeCursor(hit)
  const stopped=marking&&tour<0&&!exhibit&&!surface&&!flight.cabin&&!flight.speed&&!flight.route&&!xr.menu&&lesson<0
  aimedSite=showLandmarks(stopped?at:null,xr)
  if(aimedSite)aimed=null
  for(const b of catalog){
    if(b.sprite){
      b.sprite.visible=xr.active&&b.show
      b.sprite.material.color.setHex(b===aimed?0x85ffdd:0xffffff)
    }
    if(!xr.active)b.tag.hidden=!b.show
  }
}
let settling=0,lastTime=0,lastLabels=0,lastHud=0,period=0,frames=0,slow=0
const motion=V(),landingAxis=V(1,0,0)
function updateHud(){
  const v=flight.speed
  $('speed').textContent=translate(speedText(paused?0:v))
  const target=selected||at
  const {angle,behind,aligned}=bearing(flight.route?.sight||target.delta,camera.quaternion)
  const cue=$('pointer')
  cue.hidden=!!preview||!!exhibit||!!surface||aligned||!marking
  if(!cue.hidden){
    cue.style.left=(50+30*Math.sin(angle))+'%'
    cue.style.top=(49-24*Math.cos(angle))+'%'
    cue.firstElementChild.style.transform='rotate('+(angle-Math.PI/2)+'rad)'
    cue.lastElementChild.textContent=translate(target.name+(behind?' · 身后':''))
  }
  $('state').textContent=translate(surface?.descent?'着陆中':paused?'暂停':!flight.route&&!v&&at.id==='voyager'?'跟飞':phase(flight))
  const yaw=((-camera.rotation.y*180/Math.PI)%360+360)%360
  $('bearing').textContent=String(Math.round(yaw)%360).padStart(3,'0')+'°'
  ticks.forEach((el,i)=>el.style.left=(50+(i-12-(yaw%15)/5)*5)+'%')
  if(flight.route){
    const {p,duration,target:b}=flight.route
    document.querySelector('progress').value=p
    $('eta').textContent=translate('剩余')+' '+Math.max(1,Math.ceil((1-p)*duration))+' s · '+translate(distance(b.d))
  }
  if(tour>=0){
    const total=itinerary[tour][3]||7
    const pct=!flight.route&&dwell>0?Math.max(0,Math.min(100,(1-dwell/total)*100)):0
    $('dwellBar').style.setProperty('--dwell',pct.toFixed(1)+'%')
    $('prev').disabled=tour<=0
  }
  const activeAim=!xr.active&&(!!drag||flight.speed>0||!!motion.lengthSq())&&tour<0&&!flight.route
  $('aim').classList.toggle('idle',!activeAim)
  updateLocation()
}
function frame(ms,frame){
  if(xr.active&&!xr.begin(ms,frame))return
  if(xr.active)xr.governor?.sample(ms-lastTime,now<settling)
  const dt=Math.min(.05,Math.max(0,(ms-lastTime)/1000))
  lastTime=ms;now+=dt
  frames++
  if(ms-period>=1200){
    const fps=frames*1000/(ms-period)
    stats=Math.round(fps)+' FPS'
    if(!xr.active&&fps<49&&frames>10&&resolution>.8&&!document.hidden){
      if(++slow>=2){resolution=Math.max(.8,resolution*.85);resize();slow=0}
    }else slow=0
    period=ms;frames=0
  }
  if(xr.active){
    if(xr.stickFlight)motion.set(xr.steer,0,-xr.thrust).applyQuaternion(xr.suitRotation)
    else motion.copy(xr.rayDirection).multiplyScalar(xr.thrust)
    markers()
    if(tour>=0&&exhibit?.mode!=='horizon'&&xr.source!=='controller')motion.setScalar(0)
    practice(dt)
    if(lesson>=0){
      if(xr.pressed&&xr.source==='controller')xr.openMenu()
      if(lesson===2||xr.menu)motion.setScalar(0)
      else motion.multiplyScalar(.16)
    }else if(xr.quick&&(tour>=0||!hasBookmark||canQuickResume())){
      quickAction()
      motion.setScalar(0)
    }else if(xr.pressed&&aimedSite){
      motion.setScalar(0)
      visit(aimedSite)
    }else if(xr.pressed&&(aimed||xr.source==='controller')){
      index=catalog.indexOf(aimed||at)
      motion.setScalar(0)
      xr.openMenu();page=surface?'main':'info'
    }
  }else{
    const held=key=>Number(keys.has('Key'+key))
    motion.set(held('D')-held('A'),0,held('S')-held('W')-Number(charging)).applyQuaternion(camera.quaternion)
    motion.y+=held('E')-held('Q')
  }
  // A held trigger or raised hand that reached the port must not cancel
  // automatic docking on the next frame. Release to regain manual control.
  if(boarding){
    if(!motion.lengthSq())boarding=false
    else motion.setScalar(0)
  }
  if(motion.lengthSq())freeHintUntil=0
  const horizon=exhibit?.mode==='horizon'
  if(motion.lengthSq()&&!horizon){
    if(flight.route||tour>=0){
      // Only a momentary manual takeover offers the stick shortcut.
      // Leaving via the menu saves the chapter without arming any inputs.
      const takeover=tour>=0&&xr.active&&xr.source==='controller'
      stop()
      if(takeover)shortcutUntil=now+6
    }
    if(exhibit)depart()
  }
  const flying=!xr.menu&&!paused&&$('panel').hidden&&(xr.active||!document.hidden)
  const adjusting=xr.active?xr.menu&&page==='settings':!$('panel').hidden&&!!$('orbitRate')
  if(!surface&&!exhibit&&(flying||adjusting&&!paused&&!flight.route))flight.tick(dt)
  if(flying&&tour>=0&&!flight.route&&(dwell-=dt)<=0)nextStop()
  if(tour>=0&&!flight.route&&elaborated!==tour&&dwell>0&&dwell<=itinerary[tour][3]/2){
    elaborated=tour
    const text=remark(tour)
    if(text)$('caption').textContent=text
    if(surface?.palace&&surface.rise==null)revealPalace()
  }
  if(flight.route&&flying){
    const route=flight.route
    const view=route.detail
    const arrival=flight.cruise(dt)
    if(route.landing?.transfer){
      // Two sites share the Moon's orbital anchor. Measure the surface arc.
      flight.speed=route.landing.transfer*6*route.p*(1-route.p)/route.duration
    }
    steer(route)
    preview?.approach(route.p)
    if(arrival&&route.next){
      goto(...route.next)
      if(xr.active)xr.draw()
      return
    }
    if(arrival){
      music?.cue('arrive')
      settling=now+1.5
      at=arrival;selected=arrival
      markVisited(arrival)
      if(tour>=0){
        $('caption').textContent=itinerary[tour][1]
        dwell=itinerary[tour][3]
        if(arrival===byId.tri){arrival.obj.userData.start=now;music?.cue('unfold');xr.pulse(.35,140)}
      }
      $('path').hidden=true
      if(view==='pale'||arrival===byId.horizon){
        exhibit=preview.finish(false)
        $('aim').hidden=true
        space.visible=false;scene.background=new T.Color(0x01030d)
      }
      const site=view?.custom?view:sites.find(s=>s.id===(view==='rise'?'ce3':view))
      if(site){
        surface=preview.finish(false)
        space.visible=false
        scene.background=new T.Color(0x010206)
        if(view==='rise'){surface.descent=0;surface.eye.set(2.86,1.64,8.65);earthrise()}
        if(!xr.active&&tour<0)notify(site.custom?'自由着陆 · 选择月面路标前往历史任务现场':site.kind+' · '+site.year+' 年任务现场')
      }
    }
  }else if(surface){
    const descending=surface.descent
    if(flying&&tour>=0&&surface.rise==null)surface.guided=(surface.guided||0)+dt
    if(flying&&surface.rise!=null)surface.earthrise(surface.rise+=dt)
    if(motion.lengthSq())surfaceTurn=null
    if(flying)stepSurfaceTurn(dt)
    if(flying)surface.update(dt,motion,flight.throttle*(xr.grip||keys.has('ShiftLeft')||keys.has('ShiftRight')?4:1),xr.active)
    if(descending&&!surface.descent&&surface.altitude<1.7){music?.cue('touchdown');xr.pulse(.45,85)}
    else if(surface.stepped){music?.cue('step');xr.pulse(.16,22)}
    flight.speed=surface.speed
  }else if(horizon){
    const boost=xr.grip||keys.has('ShiftLeft')||keys.has('ShiftRight')
    flight.speed=flying?exhibit.fly(motion,dt,flight.throttle*(boost?4:1)):0
  }else if(flying&&flight.move(motion,dt,xr.grip||keys.has('ShiftLeft')||keys.has('ShiftRight'))==='board'){
    boarding=true
    goto(byId.station,'cabin')
  }
  if(exhibit){
    const index=exhibit.update(flying?dt:0)
    if(exhibit.mode==='horizon'&&index!==vision){
      vision=index
      const text=index<0?itinerary.at(-1)[1]:story(itinerary.length+index,visions[index])
      if(tour>=0)$('caption').textContent=text
      else if(index<0&&!exhibit.helpShown){
        exhibit.helpShown=true
        horizonHint=now+5
        if(!xr.active)notify(horizonHelp)
      }else if(index>=0&&!xr.active)notify(text)
    }
  }
  if(!surface&&!exhibit&&!flight.route&&flight.speed>0&&at.d>at.r*5&&at!==flight.nearest)at=flight.nearest
  const thrust=Number(flying&&flight.speed>0)
  const warp=!flying||flight.route?.dock?0:flight.route?Math.sin(flight.route.p*Math.PI)**2*(preview?1-T.MathUtils.smoothstep(flight.route.p,.32,.67):1):thrust*(.26+.74*Math.min(1,Math.log1p(flight.speed/C)*.25))
  music?.update(warp,T.MathUtils.smoothstep(byId.hole.r/byId.hole.d,.012,.22))
  gloves.group.visible=!camera.userData.hideBody&&!xr.menu
  camera.userData.cabin=flight.cabin
  blink()
  if(!surface&&!exhibit){
    world.update(now,xr,gloves.group,dt,thrust,warp,flight.heading,flight.speed,flight.route)
    for(const b of catalog)world.draw(b,now)
    if(!preview?.site)world.layer(dt)
    if(preview?.site){
      // Let the upper limb of the globe become the local horizon.
      const {p,landing}=flight.route,moon=byId.moon.obj
      const radius=T.MathUtils.lerp(landing.start,.992,T.MathUtils.smootherstep(p,0,.72))
      const below=T.MathUtils.smootherstep(p,.27,.65)+(landing.transfer?1-T.MathUtils.smootherstep(p,.21,.44):0)
      moon.position.setLength(2700).applyAxisAngle(landingAxis,-(Math.asin(radius)+.08)*below)
      moon.scale.setScalar(2700*radius)
    }
    if(preview&&flight.route?.detail==='pale'){
      byId.voyager.obj.position.y-=10*T.MathUtils.smoothstep(flight.route.p,.12,.74)
    }
  }else world.pose(xr,gloves.group,thrust,dt)
  if(!xr.active&&ms-lastLabels>45){markers();lastLabels=ms}
  if(!xr.active&&ms-lastHud>90){updateHud();lastHud=ms}
  const shortcut=canQuickResume()?'按下摇杆继续 · '+guidebook[bookmark][0]:''
  const dwellProgress=tour>=0&&!flight.route&&dwell>0?Math.max(0,Math.min(1,1-dwell/(itinerary[tour][3]||7))):null
  instruments(now,xr,flight,selected||at,tour,paused,$('caption').textContent,shortcut,promptForLesson(),dwellProgress)
  if(xr.active)xr.draw()
  else renderer.render(scene,camera)
}
updateHud()
frame(performance.now())
$('startup').hidden=true;$('hud').hidden=false
renderer.setAnimationLoop(frame)
