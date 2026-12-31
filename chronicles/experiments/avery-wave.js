// Run with node chronicles/experiments/avery-wave.js from a build with IDL.
// Compare the moving bus in the wall graphic with the one on the table
// by reading their transforms as recorded by G, before world rotation.
'use strict'
const assert=require('node:assert/strict')
require('../../tools/test-world')
const gate=rooms.gates.find(g=>g.name==='International Digital Laboratory')
const room=gate.room
assert(gate.pin.entry)
assert(atlas.signals.some(([x,z])=>x===1205&&z===-6065))
assert(atlas.signals.some(([x,z])=>x===1400&&z===-6065))
assert(atlas.signals.some(([x,z])=>x===1596&&z===-6065))
let actions,saved
const S=global.game={time:100,jobs:{},room,p:{},say(){},save(){saved=JSON.stringify(S.jobs)},
  ui:{card(kind,area,title,body,items){actions=items}}}
const before=G.labels.length
G.begin()
room.draw()
const objects=G.end()
const parts=Object.values(objects).reduce((n,p)=>n+p.length/16,0)
for(const values of Object.values(objects))assert(values.every(Number.isFinite))
let total=0,geometry=0
const open=(x,z)=>{
  const p=rooms.worldPoint(room,x,z)
  return !rooms.wall(room,p.x,p.z,.25)
}
function inspect(title){
  const spot=room.spots.find(o=>o.title===title)
  assert(spot&&open(spot.x,spot.z))
  Object.assign(S.p,rooms.worldPoint(room,spot.x,spot.z))
  rooms.walk(S,false)
  assert.equal(S.spot,spot)
  rooms.inspect(S)
}
inspect('After the demo')
actions[0][1]()
inspect('The little battery')
for(const trial of [0,30,20]){
  inspect('A green wave')
  actions.find(([name])=>name===trial+' seconds')[1]()
  assert.equal(S.jobs.idlWave,trial)
  assert.equal(!!S.jobs.idlPass,trial===20)
  for(let i=0;i<1000;i++){
    G.begin();room.animate(100+i/60)
    const out=G.end()
    for(const values of Object.values(out)){
      assert(values.every(Number.isFinite))
      geometry+=values.length/16
    }
    const table=out.box.findIndex((value,j)=>j%16===13&&Math.abs(value-1.055)<.001)
    const screen=out.box.findIndex((value,j)=>j%16===13&&Math.abs(value-1.441)<.001)
    assert(screen>0&&table>0)
    const dx=out.box[table-1]/.0043
    assert(Math.abs(dx-out.box[screen-1]/.01285)<.001)
    // At the 25 second mark only one trial has cleared the middle light.
    if(i===250)assert.equal(dx<-.1,trial===20)
    total++
  }
}
assert(JSON.parse(saved).campus.includes(room.name)&&JSON.parse(saved).idlPass)
let samples=0
for(let z=1.3;z<19;z+=.057){
  if(z<=15.2)assert(open(-5.1,z),'flight at '+z)
  if(z>=2.67)assert(!open(-3.92,z),'balustrade at '+z)
  if(z<=9.68)assert(open(0,z),'reel at '+z)
  samples++
}
assert.equal(room.floor(-5.1,14.14),4.4)
console.log({poses:total,geometry,staticParts:parts,labels:G.labels.length-before,samples})
