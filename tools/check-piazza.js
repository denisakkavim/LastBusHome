// Run from the project root with node tools/check-piazza.js.
// This uses the launcher's real script order, gates and collision index.
'use strict'
require('./test-world.js')
const assert=require('node:assert/strict')
const doors=['Students’ Union','The Dirty Duck','The Copper Rooms','SUHQ','Curiositea','Rootes Building','The Library',
  'Warwick Arts Centre','The Oculus','Rootes Grocery Store']
let samples=0
for(const name of doors){
  const gate=rooms.gates.find(g=>g.name===name)
  assert.ok(gate,'Missing gate for '+name)
  assert.ok(world.route(atlas.start,gate.pin,false).length>0,'No route to '+name)
  const node=world.nearest(gate.pin,false)
  // Most furniture regressions happen between the last node and the door.
  for(const [a,b] of [[node,gate.pin],[gate.pin,gate]]){
    const count=Math.max(1,Math.ceil(world.dist(a,b)/.1))
    for(let i=0;i<=count;i++){
      const x=a.x+(b.x-a.x)*i/count,z=a.z+(b.z-a.z)*i/count
      assert.ok(!world.blocked(x,z,.35),name+' blocked at '+x+', '+z)
      samples++
    }
  }
}
const {bays,rootes,sail,benches}=atlas.piazzaArt
assert.equal(bays.length,6,'Expected six Interchange bays')
assert.equal(benches.length,6,'Expected six seating locations')
for(const bay of bays){
  const back=rooms.worldPoint(bay,0,.47)
  assert.ok(world.blocked(back.x,back.z,.15),'Missing shelter seat at '+JSON.stringify(bay))
  for(let end of [-3,0,3]){
    const p=rooms.worldPoint(bay,end,0)
    assert.ok(world.nearestRoad(p.x,p.z,false).gap>0,'Shelter in road at '+JSON.stringify(p))
  }
}
for(const bench of benches)assert.ok(world.blocked(bench.x,bench.z,.15),'Open bench')
for(let s of [-1,1])for(let t of [-1,1]){
  const p=rooms.worldPoint(sail,14*s,12*t)
  assert.ok(world.blocked(p.x,p.z,.1),'Missing mast at '+JSON.stringify(p))
}
const atScreen=time=>{
  G.begin()
  piazza.draw({view:rooms.worldPoint(rootes,0,-19.5),time})
  return G.end()
}
// Animated material must reuse its limited set of glyph atlas slots.
const before=G.labels.length
let slots
for(let step=0;step<336;step++){
  const data=atScreen(step*.25)
  for(let group of Object.values(data))assert.ok(group.every(Number.isFinite),'Invalid screen geometry')
  assert.ok(data.sign?.length,'Big Screen is blank')
  if(step===112)slots=G.labels.length
  if(step>112)assert.equal(G.labels.length,slots,'Screen keeps accumulating labels')
}
assert.notDeepEqual(atScreen(0),atScreen(10),'Frozen Big Screen')
G.begin()
piazza.draw({view:{x:0,z:0},time:1})
assert.deepEqual(G.end(),{},'Screen still drawing in town')
let batches=0
for(let c of world.cells.values())if(world.dist(c,rootes)<260){
  for(const lod of [0,1,2]){
    const draw=()=>{G.begin();for(let f of c.models)f(lod);return G.end()}
    const initial=draw()
    for(let group of Object.values(initial))assert.ok(group.every(Number.isFinite),'Invalid campus mesh')
    assert.deepEqual(draw(),initial,'Campus changed on return at '+c.x+', '+c.z+' level '+lod)
    batches++
  }
}
assert.ok(batches>0,'No campus cells tested')
console.log({doors:doors.length,samples,screenLabels:slots-before,batches})
