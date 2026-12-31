// Walk the mapped banks without treating the water as a shortcut.
// Probe intermediate coordinates independently of the planner's own samples.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const at=name=>{
  const p=atlas.pois.find(p=>p.name===name)
  assert(p,name)
  return p
}
const destinations=['Mathematics','Computer Science','The Library','International Digital Laboratory'].map(at)
let tested=0,obstructed=0,samples=0
function clear(a,b){
  const d=world.dist(a,b),n=Math.ceil(d/.099)
  for(let i=1;i<=n;i++){
    samples++
    if(world.blocked(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,.25))return false
  }
  return true
}
function walk(a,b){
  const path=[a,...world.footRoute(a,b),b]
  for(let i=1;i<path.length;i++){
    assert(clear(path[i-1],path[i]),'Blocked leg to '+b.name+' '+JSON.stringify(path.map(p=>[p.x,p.z])))
  }
  tested++
}
for(let u=-71;u<=4;u+=.5)for(let v of [63,67,70]){
  const [x,z]=atlas.academic.point(u,v),p={x,z,yaw:0}
  if(!pond.contains(x,z))continue
  const bank=pond.bank({focus:()=>p,p})
  assert(bank&&!world.blocked(bank.x,bank.z,.25))
  if(!clear(bank,world.nearest(bank,false)))obstructed++
  for(const goal of destinations)walk(bank,goal)
}
assert(tested>1200&&obstructed>75,'Shoreline sample no longer covers the wrong-bank regression')
// This is where Morgan landed after holding W while leaving the bank.
const replay={x:-983.5065550935913,z:-4603.345645209644}
assert(!world.blocked(replay.x,replay.z,.25))
walk(replay,destinations[0])
walk(at('Maths Pond'),destinations[0])
walk(at('Mathematics'),at('Maths Pond'))
walk(at('Computer Science'),at('Mathematical Sciences Building'))
console.log(tested+' trips · '+samples+' samples · '+obstructed+' shore positions with blocked nearest junction')
