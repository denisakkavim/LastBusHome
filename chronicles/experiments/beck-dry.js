// node chronicles/experiments/beck-dry.js
// Deterministic pose and render-batch checks. See tools/check-splash.js for the actual player walk.
'use strict'
require('../../tools/test-world.js')
const assert=require('node:assert/strict')
const grid=atlas.academic
function point(u,v){const [x,z]=grid.point(u,v);return {x,z}}
const jo={...point(-35,68),player:true,y:-.69,yaw:grid.yaw,seed:18,speed:1.26,phase:1}
let poses=0
function pose(p){
  G.begin();cast.person(p)
  const mesh=G.end()
  assert(Object.values(mesh).every(a=>a.every(Number.isFinite)))
  poses++
  return mesh
}
function span(mesh){
  const a=mesh.palm
  return Math.hypot(a[12]-a[28],a[14]-a[30])
}
function prints(S){
  G.begin();pond.draw(S)
  const shade=G.end().shade||[]
  const marks=[]
  for(let i=0;i<shade.length;i+=16){
    const width=Math.hypot(shade[i],shade[i+2])
    if(width>.32)continue // resident geese
    marks.push({width,x:shade[i+12],z:shade[i+14]})
  }
  return marks
}
for(const hz of [30,60,120]){
  const p={...jo},dt=1/hz, sounds=[]
  const S={p,time:0,view:{...jo},hour:13,detail:2,focus:()=>p,jobs:{},say(){},audio:{pulse(...args){sounds.push(args)}}}
  assert(pond.land(S))
  const dry=pose({...jo})
  let highest=0
  for(let i=0;i<3*hz;i++){
    S.time+=dt;p.phase+=dt*5.1
    pond.step(S,dt,0)
    const wet=pose(p)
    assert(span(wet)<1.68)
    assert(wet.parka[7]<=dry.parka[7]&&wet.ruck[3]<=dry.ruck[3])
    assert(wet.trainer.length===dry.trainer.length)
    highest=Math.max(highest,span(wet))
  }
  assert(highest>span(dry)*1.52&&p.pondKit.damp===1)
  Object.assign(p,point(-35,63),{y:-.04})
  pond.step(S,dt,0)
  assert(!S.wading)
  const out=S.time
  function tread(){p.phase+=Math.PI;S.time+=.25;pond.step(S,dt,.78)}
  sounds.length=0
  S.room={};tread();S.room=null;p.onBridge=true;tread();p.onBridge=false;p.air=.4;tread();p.air=0
  p.y=.34;tread();p.y=-.04
  assert(!prints(S).length&&!sounds.length)
  for(let i=0;i<12;i++){Object.assign(p,point(-35,63-i*.78));tread()}
  assert.equal(p.pondKit.balance,0)
  const stamps=prints(S)
  assert.equal(stamps.length,30)
  assert.equal(sounds.length,20)
  assert(sounds[0][3]>sounds.at(-2)[3])
  for(const mark of stamps)assert(!pond.contains(mark.x,mark.z))
  S.room={};assert.equal(prints(S).length,0);S.room=null
  S.detail=0;assert.equal(prints(S).length,10)
  S.time=out+13;pond.step(S,dt,0);assert(!prints(S).length)
  assert(p.pondKit.damp>0&&p.pondKit.damp<1)
  S.time=out+33;pond.step(S,dt,0)
  assert(!p.pondKit)
  assert.deepEqual(pose(p),pose({...p,pondKit:undefined}))
  console.log(hz+' Hz, maximum hand span '+highest.toFixed(3)+' m. Fabric returns to its dry colour.')
}
console.log(poses+' poses. No new trail indoors, on steps, in the air or on bridges.')
