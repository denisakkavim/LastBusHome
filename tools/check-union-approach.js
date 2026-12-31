// Sample a corridor, not just the line down its middle. In particular the
// café tables, chalkboard and ramp handrails must stay out of the way.
'use strict'
require('./test-world.js')
const assert=require('node:assert/strict')
const {main,copper,tea,duck,tables,hq,grocery}=atlas.union
const {worldPoint:point}=rooms
const {surface,blocked}=world
let samples=0,solids=0
for(const [name,frame] of [['Students’ Union',main],['The Copper Rooms',copper],['The Dirty Duck',duck],['Curiositea',tea],['SUHQ',hq],['Rootes Grocery Store',grocery]]){
  const gate=rooms.gates.find(g=>g.name===name)
  assert(world.dist(gate,frame)<.01,name+' gate has left the door')
  assert(!blocked(gate.pin.x,gate.pin.z,.35),name+' cannot be approached')
}
function lane(name,frame,x,z,X,Z,width,rise){
  const length=Math.hypot(X-x,Z-z),dx=(X-x)/length,dz=(Z-z)/length,n=Math.ceil(length/.06)
  for(let strip=-8;strip<=8;strip++){
    const offset=strip*width/16
    let start,prev
    for(let j=0;j<=n;j++){
      const s=length*j/n
      const p=point(frame,x+dx*s-dz*offset,z+dz*s+dx*offset)
      const h=surface(p.x,p.z)
      assert(Number.isFinite(h)&&!blocked(p.x,p.z,.278),name+' obstructed at '+[s,offset])
      if(!j)start=h
      else assert(Math.abs(h-prev)<.152,name+' unexpected drop at '+[s,offset])
      prev=h
      samples++
    }
    assert(Math.abs(prev-start-rise)<.12,name+' elevation changed')
  }
}
lane('Whitefields stair',duck,0,-12.61,0,-.1,6.8,3.36)
lane('Atrium stair',main,0,-12.23,0,-.1,2.7,1.5)
lane('Club stair',copper,0,-9.63,0,-.1,3,1.5)
lane('University Road ramp',main,16.61,-3.5,5,-3.5,3.1,1.5)
lane('Curiositea',tea,0,-12,0,-.1,1.27,0)
function solid(frame,x,z){
  const p=point(frame,x,z)
  assert(blocked(p.x,p.z,.14),'No collision at '+[p.x,p.z])
  solids++
}
for(const x of tables)solid(main,x,-10)
for(const x of [-3.9,-10.6,-17.4,-24.3])solid(main,x,-6.3)
for(const x of [-4.13,4.13])solid(duck,x,-7.62)
solid(main,-14.912,-5.05)
solid(main,10.279,-8.117)
solid(duck,12.136,-5.598)
console.log(samples+' approach positions across five corridors, '+solids+' fixtures and six thresholds')
