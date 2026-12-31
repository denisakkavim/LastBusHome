// From the project root, node chronicles/experiments/jas-canopy.js
'use strict'
require('../../tools/test-world.js')
const assert=require('node:assert/strict')
const wood=world.trees.filter(t=>t.grove)
const hedges=world.fittings.filter(t=>t.kind==='hawthorn')
assert(wood.length>=80&&hedges.length>=30,'Campus planting missing')
const models=[]
let walk=Infinity,drive=Infinity,gate=Infinity,stop=Infinity
for(const b of [...wood,...hedges]){
  const pos=[b.x,b.z].join(', ')
  assert(world.blocked(b.x,b.z,.07),'Missing collision at '+pos)
  if(b.grove)assert(world.blocked(b.x,b.z,.22,true),'Camera passes through a trunk at '+pos)
  walk=Math.min(walk,world.nearestRoad(b.x,b.z).gap)
  drive=Math.min(drive,world.nearestRoad(b.x,b.z,false).gap)
  for(const g of rooms.gates)gate=Math.min(gate,world.dist(b,g))
  for(const q of atlas.stops)stop=Math.min(stop,world.dist(b,q))
  const cell=world.cells.get(Math.floor(b.x/58)*10000+Math.floor(b.z/58))
  const at=cell.models.filter(f=>f.location?.x===b.x&&f.location.z===b.z)
  assert.equal(at.length,1,'Plant must occur once in its own cell at '+pos)
  models.push(at[0])
}
assert(walk>=2.25&&drive>=4&&gate>=4&&stop>=11,'Check door, stop and footway clearances')
const counts=[]
for(const lod of [0,1,2]){
  G.begin()
  for(const model of models)model(lod)
  const group=G.end()
  let instances=0
  for(const [name,batch] of Object.entries(group)){
    assert.equal(batch.length%16,0,'Instance stride on '+name)
    assert(batch.every(Number.isFinite),'Invalid geometry in '+name)
    instances+=batch.length/16
  }
  if(lod===0)assert(group.coppice&&group.bracken,'Close planting missing')
  if(lod===1)assert(group.bough&&!group.bracken,'Middle-distance planting changed')
  if(lod===2)assert(!group.coppice&&!group.bough&&group.tri,'Check far crown budget')
  counts.push(instances)
}
assert(counts[0]>counts[1]&&counts[1]>counts[2],'Check levels of detail')
const margins={walk,drive,gate,stop}
console.log({trees:wood.length,hedges:hedges.length,margins,counts})
