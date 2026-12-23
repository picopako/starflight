import assert from 'node:assert/strict'
import {remarks,factSheet} from '../journey.js'
import {itinerary} from '../navigation.js'
import {catalog} from '../universe.js'
assert.equal(remarks.length,itinerary.length-1,'one remark for every stop but the last')
// The headset caption fits two 952 px lines at 46 px. Estimate glyph widths.
const width=s=>[...s].reduce((w,c)=>w+(/[ᄀ-￯]/u.test(c)?46:24),0)
for(const [i,row] of remarks.entries()){
  assert.equal(row.length,7,'stop '+(i+1)+' needs 7 languages')
  for(const text of row){
    assert(text.trim(),'empty remark at stop '+(i+1))
    assert(width(text)<=2*952*1.04,'too long at stop '+(i+1)+': '+text)
  }
}
for(const b of catalog)for(const [name,value] of factSheet(b.id))assert(name&&value&&!/undefined|NaN/.test(value))
// The tour draws true radii, so the published diameters must agree with it.
for(const b of catalog){
  const [first]=factSheet(b.id)
  if(first)assert(Math.abs(+first[1].replace(/[^\d.]/g,'')/(2*b.r)-1)<.03,b.id+' diameter')
}
console.log('Remarks in seven languages and fact sheets passed')
