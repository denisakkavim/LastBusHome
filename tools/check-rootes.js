// Node, from project root. Test the two places called Rootes independently.
'use strict'
require('./test-world.js')
const assert=require('node:assert/strict')
const {rootes,su}=atlas.piazzaPlan
let samples=0,walks=0
for(const [name,b,offset,automatic] of [
  ['Rootes Grocery Store',su,-11.39,true],
  ['SUHQ',su,-20,false],
  ['Rootes Building',rootes,0,true],
]){
  const g=rooms.gates.find(g=>g.name===name)
  assert(g,name+' missing')
  const local=rooms.local(b,g)
  assert(Math.abs(local.x-offset)<.05&&local.z< -b.d/2,'Wrong entrance for '+name)
  assert.equal(g.pin.name,name)
  assert(!world.blocked(g.pin.x,g.pin.z,.35),name+' pin blocked')
  for(const from of ['University Interchange','The Piazza','The Library']){
    const start=atlas.pois.find(p=>p.name===from)
    const route=world.route(start,g.pin,false)
    assert(route.length,'No route from '+from+' to '+name)
    let prev=start
    for(const next of [...route,g.pin,g]){
      const n=Math.max(1,Math.ceil(world.dist(prev,next)/.13))
      for(let i=1;i<=n;i++){
        const x=prev.x+(next.x-prev.x)*i/n,z=prev.z+(next.z-prev.z)*i/n
        assert(!world.blocked(x,z,.32),from+' to '+name+' stopped at '+x+', '+z)
        samples++
      }
      prev=next
    }
    walks++
  }
  if(!automatic)continue
  // At 1.4 metres above the pavement only the two moving door leaves
  // should occupy the threshold. Measure the gap between their inner edges.
  function gap(time,z){
    const p=rooms.worldPoint(g,0,z)
    G.begin()
    atlas.slideDoors({time,p})
    const {box}=G.end()
    assert(box?.every(Number.isFinite),'No valid door geometry')
    let nearest=Infinity
    for(let i=0;i<box.length;i+=16){
      const centre=rooms.local(g,{x:box[i+12],z:box[i+14]})
      if(Math.abs(centre.z)>1||Math.abs(centre.x)>g.room.door+1)continue
      const half=Math.hypot(box[i],box[i+1],box[i+2])/2
      nearest=Math.min(nearest,Math.abs(centre.x)-half)
    }
    assert(Number.isFinite(nearest),'No leaves for '+name)
    return nearest*2
  }
  const closed=gap(0,-8),opening=gap(.23,-4.52),open=gap(.7,-3.55)
  assert(Math.abs(closed)<.01&&opening>.2&&opening<open&&open>.91*g.room.door,name+' did not open')
  assert(Math.abs(gap(1.35,-8)-open)<.01,name+' closed too soon')
  assert(Math.abs(gap(2.62,-8))<.01,name+' stuck open')
  assert(gap(2.64,-1.9)>.91*g.room.door,name+' fast travel into shut door')
}
G.begin()
atlas.slideDoors({time:50,p:atlas.start})
assert.deepEqual(G.end(),{},'Campus doors appear in town')
console.log({walks,samples,automaticDoors:2})
