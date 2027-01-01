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
  const contacts=life.nearby(S)
  for(const q of contacts)assert(q.streetId&&Number.isInteger(q.seed),'Contact missing identity or costume')
  assert.equal(new Set(contacts.map(p=>p.streetId)).size,contacts.length,'Repeated street identity')
  return contacts
}
const contains=(list,p)=>list.some(q=>world.dist(q,p)<.001&&
  (!p.streetId||p.streetId===q.streetId&&p.seed===q.seed))
function hit(p){
  const c={type:'pixo',yaw:0,speed:9,x:p.x,z:p.z+2.3}
  assert.equal(cast.drive(c,{walkers:[p]},.08,()=>false),1)
  assert(cast.fallen({...p}),'Fresh pose lost the street identity')
}
function match(draw,count,filter=()=>true){
  const contacts=life.nearby(S),seen=[]
  const saved=cast.person
  cast.person=p=>{if(filter(p))seen.push(p)}
  try{G.begin();draw(S);G.end()}finally{cast.person=saved}
  assert.equal(seen.length,count)
  for(const p of seen)assert(p.streetId&&contains(contacts,p),'Missing rendered actor '+p.seed)
}
at(S.story.dest())
match(S.story.draw,1)
const immy=S.story.friend()
hit(immy)
assert(cast.fallen(S.story.friend()))
S.car=null;S.p={...S.story.dest()}
assert(!S.story.here(),'Cannot start a portrait until the speaker recovers')
cast.clearFalls()
assert(S.story.here(),'Story available again after recovery')
at(immy)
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
// Each admission transfers a ticket to the preceding queue position.
const guest=life.nearby(S).find(p=>p.union&&p.queue&&p.rank===3)
hit(guest)
S.time+=10.5
const next=life.nearby(S).find(p=>p.union&&p.queue&&p.rank===2)
assert.equal(next.seed,guest.seed)
assert(cast.fallen(next),'Impact must follow guest, not queue slot')
assert(!cast.fallen(life.nearby(S).find(p=>p.union&&p.queue&&p.rank===3)))
cast.clearFalls()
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
S.jobs={orders:{step:1,bias:0,leg:1,progress:.5,metres:4,elapsed:0}}
const pair=at(rooms.all.find(a=>a.name==="Kelsey's"),23)
for(const p of S.orders.walkers())assert(contains(pair,p))
hit(S.orders.walkers()[0])
S.car=null;S.orders.update(.1)
assert.equal(S.jobs.orders.progress,.5,'Both friends wait during a fall')
cast.clearFalls()
S.orders.update(.1)
assert(S.jobs.orders.progress>.5,'Crossing resumes after recovery')
const [x,z]=atlas.academic.point(-40.76,52.33)
assert(contains(at({x,z}),{x,z}))
S.rain=.8
assert(!contains(life.nearby(S),{x,z}),'Disc game cancelled in the rain')
assert.deepEqual(life.nearby({...S,car:null}),[])
console.log('Outdoor contacts matched the Pump Rooms, Kasbah, Cannon Park, bus queue, Union, three deliveries, pub crossing and Maths lawn.')
