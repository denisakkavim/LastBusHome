// node tools/check-mall.js. The dinner puzzle has its own run in check-basket.
// This visit follows the arcade to the other rooms and back to the pavement.
'use strict'
const assert=require('node:assert/strict')
require('./test-world.js')
const name='Cannon Park Shopping Centre'
const gates=rooms.gates.filter(o=>o.name===name)
assert.equal(gates.length,1)
const [gate]=gates, a=gate.room
assert.equal(rooms.academic.filter(n=>n===name).length,1,'Keep the original reel')
let card,clips=0,steps=0
const S=global.game={jobs:{},p:{},nearDoor:gate,discovered:[],say(){},save(){},ui:{
  card(type,where,title,body,actions){card={type,where,title,body,actions}}
},audio:{pulse(){},click(){},snippet(n){assert.equal(n,'mug');clips++}}}
rooms.use(S)
assert.equal(S.room,a)
function walk(x,z){
  const from=rooms.local(a,S.p),count=Math.ceil(Math.hypot(x-from.x,z-from.z)*10)
  for(let i=1;i<=count;i++){
    const p=rooms.worldPoint(a,from.x+(x-from.x)*i/count,from.z+(z-from.z)*i/count)
    assert(!rooms.wall(a,p.x,p.z,.25),'Route obstructed '+JSON.stringify(rooms.local(a,p)))
    Object.assign(S.p,p)
    rooms.walk(S,true)
    assert.equal(S.room,a)
    steps++
  }
}
function visit(title,zone){
  assert.equal(S.spot?.title,title)
  card=null;rooms.use(S)
  assert.equal(card.title,title)
  assert.equal(card.where,zone||name)
  assert(card.body.length>48)
}
walk(0,5.19);walk(-2.22,5.19)
visit('One good wheel')
card.actions[0][1]();card.actions[0][1]()
assert.equal(clips,2)
assert.deepEqual(S.jobs.campus,[name],'Recording twice duplicated the campus reel')
walk(0,5.19);walk(0,11.5)
for(const [x,z,title,zone] of [[-3.67,19.124,'One socket','COSTA'],[32.634,13.416,'Homes'],
  [40.614,19.01,'Twelve minutes','GREGGS'],[61.25,12,'A mug each','Wilko']]){
  walk(x,11.5);walk(x,z);visit(title,zone);walk(x,11.5)
}
walk(-18.5,11.5);walk(-18.5,19.5);walk(-12.666,19.5);walk(-12.666,20.268)
visit('Two for one','Tesco')
walk(-12.666,19.5);walk(-18.5,19.5);walk(-18.5,11.5)
for(const [x,z] of [[-3.26,3.92],[6,16],[24,8],[8,9.43],[32.7,14.74],[-22,6],
  [-15.34,17.77],[-37.969,21],[61.25,5.11],[62.963,12],[-4,21]]){
  const p=rooms.worldPoint(a,x,z)
  assert(rooms.wall(a,p.x,p.z,.25),'Missing collision at '+[x,z])
}
walk(0,11.5);walk(0,1.35)
assert.equal(S.nearDoor,gate)
rooms.use(S)
assert.equal(S.room,null)
assert(!world.blocked(S.p.x,S.p.z,.25))
console.log(steps+' ten-centimetre probes, four shop zones, six discoveries, repeat reel recording, collision and exit passed.')
// A connected room can still leak behind a shop window or into the
// unmodelled stockroom. Compare its reachable space against the actual
// minimap with the player's collision radius at quarter-metre intervals.
const rects=[]
a.floorPlan({fillRect(x,z,w,d){rects.push([x,z,x+w,z+d])}})
assert(rects.length)
const todo=[[0,5]],visited=new Set()
let reachable=0
for(let i=0;i<todo.length;i++){
  const [u,v]=todo[i],k=u*10000+v
  if(visited.has(k)||v<1)continue
  visited.add(k)
  const x=u/4,z=v/4,p=rooms.worldPoint(a,x,z)
  if(rooms.wall(a,p.x,p.z,.25))continue
  assert(rects.some(([l,t,r,b])=>x>=l&&x<=r&&z>=t&&z<=b),'Beyond the floor plan at '+[x,z])
  reachable++
  todo.push([u+1,v],[u-1,v],[u,v+1],[u,v-1])
}
console.log(reachable+' walkable quarter-metre grid points on the interior plan. None outside.')
