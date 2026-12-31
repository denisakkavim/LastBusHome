// Inspect recorded geometry. No browser, network or local save needed.
'use strict'
require('./test-world')
const assert=require('node:assert/strict')
const church=atlas.buildings.find(b=>b.type==='saints')
const close=(a,b,e=.0001)=>Math.abs(a-b)<e
assert(church&&close(church.yaw,-Math.PI*.5),'Revisit orientation of north-facing clock')
let anchor,parts=[]
for(let lod=0;lod<3;lod++){
  G.begin();building(church,lod);const mesh=G.end()
  const count=Object.values(mesh).reduce((n,g)=>n+g.length/16,0)
  parts.push(count)
  // A long-range simplification once removed every clerestory and nave bay.
  const openings=mesh.parishLight
  assert(openings?.length>=40*16,'Reduced profile lost its openings')
  if(lod<2)assert.equal(mesh.parishRose.length/16,2)
  const dial=mesh.parishDial
  let found
  for(let i=0;i<dial.length;i+=16){
    const [x,y,z]=dial.slice(i+12,i+15)
    if(y>18&&z<church.z-15&&x>church.x){
      if(!found||z<found.z)found={x,y,z}
    }
  }
  assert(found,'Missing dial')
  if(!anchor)anchor=found
  assert.deepEqual(found,anchor,'Clock moves on a detail change')
}
const onlooker={x:anchor.x,z:anchor.z-20}
global.game={focus:()=>onlooker}
for(let minute=0;minute<1440;minute++){
  G.begin();details.tick(minute/60)
  const {box:hands,cyl:pivot}=G.end()
  assert.equal(hands?.length,32)
  assert(close(pivot[12],anchor.x)&&close(pivot[13],anchor.y)&&pivot[14]<anchor.z)
  for(let hand=0;hand<2;hand++){
    // North face seen from the north. Earlier trial ran backwards.
    const i=hand*16,clockwise=2*Math.PI*minute/(hand?720:60)
    const dx=hands[i+12]-anchor.x,dy=hands[i+13]-anchor.y
    assert(Math.abs(Math.sin(clockwise)*dy+Math.cos(clockwise)*dx)<.00003)
    assert(Math.cos(clockwise)*dy-Math.sin(clockwise)*dx>.25)
    assert(hands[i+14]<anchor.z)
  }
}
onlooker.x+=200
G.begin();details.tick(12)
assert.deepEqual(G.end(),{},'Hands should disappear away from church')
console.log('All Saints · 1440 clock readings and three elevations passed · '+parts.join(' / ')+' instances')
