// node tools/check-cannon-bus.js [--trace] [--express]
// Reproduce the trip immediately after choosing New Game and fast travelling.
// Use core.update for each tick so the spawning order and original delay at
// the platform match the running browser, including its travelling viewpoint.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const slots=new Map()
global.localStorage={getItem:k=>slots.get(k)??null,setItem:(k,v)=>slots.set(k,v)}
global.location={search:'?test=1&title'}
global.addEventListener=()=>{}
for(const s of ['core','ui','story','atlas-ui','save','hire'])require('../game/'+s)
const S=game
cast.init(atlas,world.nodes)
bus.init(world.nodes,world.route)
life.init()
S.story.init()
S.update(.001)
S.story.resume()
S.update(.001)
const stop=bus.platforms.find(o=>o.name==='University Interchange')
assert(S.fastTravel(stop))
for(let i=0;i<3;i++)S.update(1/60)
S.board(stop,'Cannon Park')
const car=S.passenger
assert.equal(car.route,'11')
if(process.argv.includes('--express'))S.use() // E skips the ride. The default takes the whole journey.
let t=0,still=0,longest=0
while(t<9000&&S.passenger){
  S.update(1/30)
  t++
  still=car.speed<.01?still+1:0
  longest=Math.max(longest,still)
  if(still===900&&process.argv.includes('--trace')){
    const here=o=>world.dist(o,car)<45
    console.log('30 s stationary, after '+(t/30).toFixed(2)+' seconds')
    console.table([...bus.cars,...cast.traffic,...cast.people].filter(here).map(o=>({
      seed:o.seed,type:o.type||'pedestrian',road:o.e?.road.name,
      x:o.x.toFixed(2),z:o.z.toFixed(2),yaw:o.yaw.toFixed(2),
      speed:o.speed.toFixed(2),waiting:o.waited?.toFixed(2),remaining:o.remaining?.toFixed(1)
    })))
  }
}
console.log('Line 11 at '+t+' ticks, '+car.remaining.toFixed(2)+' m left. Longest halt '+(longest/30).toFixed(2)+' simulated seconds.')
assert(!S.passenger,'11 missed the stop at Cannon Park within five simulated minutes')
for(let i=0;i<5;i++)S.update(1/60)
assert.equal(S.nearStop?.name,'Cannon Park')
// The adjoining rooms and basket tests start at the threshold. Close the
// gap using the real forward key, including kerbs and any passing traffic.
const {pin}=atlas.cannon
function walk(q){
  const limit=Math.ceil(world.dist(S.p,q)*15+450)
  S.keys.add('KeyW')
  for(let i=0;i<limit&&world.dist(S.p,q)>.16;i++){
    S.yaw=Math.atan2(q.x-S.p.x,S.p.z-q.z)
    S.update(1/30)
  }
  S.keys.clear()
  S.update(1/30)
  assert(world.dist(S.p,q)<.17,'Stuck at '+S.p.x+', '+S.p.z+' approaching '+q.x+', '+q.z)
}
const way=world.route(S.p,pin,false)
for(const node of way)walk(node)
assert.equal(S.nearDoor?.name,pin.name)
S.use()
assert.equal(S.room?.name,pin.name)
const inside=(x,z)=>walk(rooms.worldPoint(S.room,x,z))
inside(0,11.5)
const [x,z]=S.room.kitty.veg
inside(x,11.5)
inside(x,z)
assert.equal(S.zone?.name,'Tesco')
assert.equal(S.spot?.title,'The kitty · Fruit & veg')
console.log('Walk from the 11, '+way.length+' route nodes, front door, lobby and first shopping prompt passed.')
