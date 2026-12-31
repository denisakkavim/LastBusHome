// From the repository root, node chronicles/experiments/jas-walk.js.
// Exercise the current launcher geometry, independently of the frozen render trial.
'use strict'
require('../../tools/test-world.js')
const assert=require('node:assert/strict')
const positions=require('./jas-plants.json').positions
const trunk=world.fittings.filter(b=>b.kind==='tree'&&(b.w===.16||b.w===.175))
assert.ok(trunk.length,'Missing verge trees')
let margin=Infinity
for(const t of trunk){
  assert.ok(world.blocked(t.x,t.z,.25),'Passable trunk at '+[t.x,t.z])
  margin=Math.min(margin,world.nearestRoad(t.x,t.z).gap)
}
assert.ok(margin>=4.2,'Verge tree inside path margin')
const shapes=['sward','michaelmas','windrow']
let checks=0
for(const [name,[x,z,yaw]] of Object.entries(positions))for(const detail of [0,1,2]){
  const view={x,z,yaw,detail,far:[238,332,465][detail]}
  const inventory=()=>{
    const result={sward:0,michaelmas:0,windrow:0}
    for(const group of world.visible(view))for(const key of shapes){
      const batch=group[key]
      if(!batch)continue
      assert.equal(batch.length%16,0)
      assert.ok(batch.every(Number.isFinite))
      result[key]+=batch.length/16
    }
    return result
  }
  const sample=inventory()
  assert.deepEqual(sample,inventory())
  if(name==='walk')assert.ok(sample.michaelmas>0)
  if(name==='green'||name==='lawn'||name==='hill')assert.ok(sample.sward>0&&sample.windrow>0)
  checks++
}
console.log(trunk.length,'solid trunks. Narrowest path clearance',margin.toFixed(2),'m.',checks,'camera and quality checks passed.')
