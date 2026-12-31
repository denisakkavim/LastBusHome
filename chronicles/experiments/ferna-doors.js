// Run from the root with node chronicles/experiments/ferna-doors.js.
// Compare signs, doors and pins in the same local frame, then cross
// each threshold and insist that the player returns to the right one.
'use strict'
const assert=require('node:assert/strict')
require('../../tools/test-world.js')
cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init()
const gates=[
  ['Students’ Union','Students’ Union',-20,1.3],
  ['Students’ Union','The Copper Rooms',23.5,1.5],
  ['Students’ Union','The Dirty Duck',-11.39,1.5],
  ['Warwick Arts Centre','Warwick Arts Centre',-5,1.4],
  ['Rootes Building','Rootes Grocery Store',0,1.21],
  ['The Oculus','The Oculus',0,1.21]
]
for(const [lot,door,u,v] of gates){
  const b=atlas.buildings.find(o=>o.name===lot)
  const gate=rooms.gates.find(o=>o.name===door),q=rooms.local(b,gate)
  assert.equal(gate.yaw,b.yaw,door+' orientation')
  assert.ok(Math.hypot(q.x-u,q.z+b.d/2+v)<1e-6,door+' position')
  const p=gate.pin
  assert.ok(Math.cos(p.yaw-gate.yaw)<-.999999,door+' behind us')
  for(const side of [-.41,0,.41]){
    const S={p:{},yaw:p.yaw,visits:[],discovered:[],say(){}}
    for(let j=0;j<=20&&!S.room;j++){
      Object.assign(S.p,rooms.worldPoint(gate,side,-1.9+j*.08))
      assert.ok(!world.blocked(S.p.x,S.p.z,.25),door+' collision')
      rooms.walk(S,true)
    }
    assert.equal(S.gate?.name,door,door+' entry')
    assert.equal(S.room?.name,gate.room.name,door+' interior')
    assert.ok(!rooms.wall(S.room,S.p.x,S.p.z,.25),door+' indoor obstacle')
    rooms.walk(S,false);rooms.use(S)
    assert.ok(!S.room&&world.dist(S.p,p)<1e-6,door+' exit')
  }
}
console.log('Six Piazza entrances · 18 walks through doors and back out to the original pin')
