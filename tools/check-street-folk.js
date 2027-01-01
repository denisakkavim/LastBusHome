// Gather contacts before any drawing, then compare against actual scene poses.
'use strict'
require('./test-world')
const assert=require('node:assert/strict')
cast.init(atlas,world.nodes)
bus.init(world.nodes,world.route)
life.init()
const S=global.game={stage:0,time:4,jobs:{},p:{x:0,z:0},hour:15,rain:.1,focus(){return this.car||this.p}}
require('../game/story')
require('../game/delivery')
require('../game/orders')
function at(p,hour=15){
  S.car={x:p.x,z:p.z-4,type:'pixo',yaw:Math.PI}
  S.ctx=S.car;S.local=[S.car];S.hour=hour
  S.view={...S.car,z:S.car.z-6}
  return life.nearby(S)
}
const contains=(list,p)=>list.some(q=>world.dist(q,p)<.001)
function match(draw,count,filter=()=>true){
  const contacts=life.nearby(S),seen=[]
  const saved=cast.person
  cast.person=p=>{if(filter(p))seen.push(p)}
  try{G.begin();draw(S);G.end()}finally{cast.person=saved}
  assert.equal(seen.length,count)
  for(const p of seen)assert(contains(contacts,p),'Missing rendered actor '+p.seed)
}
at(S.story.dest())
match(S.story.draw,1)
const immy=S.story.friend()
S.free=true
assert(!contains(life.nearby(S),immy))
const line=primrose.queue(22)
assert.equal(line.length,11)
for(const [hour,n] of [[15,0],[20,5],[22,11],[2,3]]){
  at(line[0],hour)
  match(primrose.draw,n)
}
for(const [hour,n] of [[6,0],[9,2],[16,5],[23,0]]){
  at(atlas.cannon.pin,hour)
  match(atlas.cannon.draw,n)
}
at(bus.platforms[0])
const waiting=life.nearby(S).filter(p=>p.bus)
assert(waiting.length)
match(life.draw,waiting.length,p=>p.bus)
const front=rooms.worldPoint(atlas.union.main,10,-2.4)
at(front,22.5)
match(life.draw,12,p=>p.union&&p.queue)
at(front,13)
match(life.draw,0,p=>p.union&&p.queue)
for(const run of ['Victoria Park','Lakeside','Pool Meadow']){
  S.jobs={run}
  S.delivery.start()
  const customer=S.delivery.customer()
  assert(at(customer).includes(customer))
  match(S.delivery.draw,1)
  S.delivery.finish(true)
  S.time+=10
  S.car.x=customer.x;S.car.z=customer.z+.6
  S.delivery.tick(.02)
  assert.equal(customer.speed,0,'Walking customer waits for the car')
}
S.jobs={orders:{step:1,bias:0,leg:1,progress:.5,metres:4}}
const pair=at(rooms.all.find(a=>a.name==="Kelsey's"),23)
for(const p of S.orders.walkers())assert(contains(pair,p))
const [x,z]=atlas.academic.point(-40.76,52.33)
assert(contains(at({x,z}),{x,z}))
S.rain=.8
assert(!contains(life.nearby(S),{x,z}),'Disc game cancelled in the rain')
assert.deepEqual(life.nearby({...S,car:null}),[])
console.log('Outdoor contacts matched the Pump Rooms, Kasbah, Cannon Park, bus queue, Union, three deliveries, pub crossing and Maths lawn.')
