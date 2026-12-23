// Small lit globes for the info panels, projected from the maps the scene
// already ships. Drawn once per destination, then reused.
const sources={
  earth:'preview/earth_daymap.webp',moon:'preview/moon.webp',jupiter:'preview/jupiter.webp',sun:'preview/sun.webp',
  mercury:'2k_mercury.jpg',venus:'2k_venus_atmosphere.jpg',mars:'2k_mars.jpg',saturn:'2k_saturn.jpg',
  uranus:'2k_uranus.jpg',neptune:'2k_neptune.jpg',io:'io.webp',europa:'europa.webp',ganymede:'ganymede.webp',
  callisto:'callisto.webp',titan:'titan.webp',ceres:'ceres.webp',pluto:'pluto.webp'
}
const size=192,cache=new Map()
function globe(image,sunlit){
  const w=256,h=128
  const flat=document.createElement('canvas')
  flat.width=w;flat.height=h
  const f=flat.getContext('2d',{willReadFrequently:true})
  f.drawImage(image,0,0,w,h)
  const map=f.getImageData(0,0,w,h).data
  const el=document.createElement('canvas')
  el.width=el.height=size
  const c=el.getContext('2d'),out=c.createImageData(size,size),r=size/2-1
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const x=(i+.5-size/2)/r,y=(size/2-j-.5)/r,d=x*x+y*y
    if(d>1.02)continue
    const z=Math.sqrt(Math.max(0,1-d))
    const u=Math.floor((.5+Math.atan2(x,z)/(2*Math.PI))*w)%w
    const v=Math.min(h-1,Math.floor((.5-Math.asin(Math.max(-1,Math.min(1,y)))/Math.PI)*h))
    const light=sunlit?.12+1.1*Math.max(0,-.55*x+.5*y+.67*z):.55+.5*z
    const from=(v*w+u)*4,to=(j*size+i)*4
    for(let k=0;k<3;k++)out.data[to+k]=map[from+k]*light
    out.data[to+3]=255*Math.min(1,Math.max(0,(1.02-d)/.04))
  }
  c.putImageData(out,0,0)
  return el
}
// Returns null until the map arrives. `ready` lets a static page redraw.
export function portrait(id,ready){
  if(!sources[id])return null
  const known=cache.get(id)
  if(known){
    if(known.canvas)ready?.(known.canvas)
    else if(ready)known.waiting.push(ready)
    return known.canvas
  }
  const entry={canvas:null,waiting:ready?[ready]:[]}
  cache.set(id,entry)
  const image=new Image()
  image.onload=()=>{
    entry.canvas=globe(image,id!=='sun')
    for(const fn of entry.waiting)fn(entry.canvas)
    entry.waiting=[]
  }
  image.onerror=()=>cache.delete(id)
  image.src='./maps/'+sources[id]
  return null
}
