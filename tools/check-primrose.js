// Keep the last stretch from Pool Meadow recognisable and physically passable.
'use strict'
require('./test-world')
const assert=require('node:assert/strict')
const b=atlas.buildings.find(o=>o.type==='kasbah')
const door=rooms.gates.find(o=>o.name==='Kasbah')
assert(b&&door?.pin.entry&&door.pin.area==='Coventry')
assert(/colly/i.test(door.pin.aliases)&&/colosseum/i.test(door.pin.aliases))
const at=(x,z)=>rooms.worldPoint(b,x,z)
const stop=atlas.stops.find(o=>o.name==='Pool Meadow')
const segments=world.route(stop,door.pin,false)
const drive=world.route(stop,door.pin,true)
assert.deepEqual(segments.map(n=>n.id),drive.map(n=>n.id))
const order=[]
let checks=0,length=0
for(let i=1;i<segments.length;i++){
  const a=segments[i-1],q=segments[i]
  const road=a.edges.find(e=>e.to===q).road.name
  if(order.at(-1)!==road)order.push(road)
  length+=world.dist(a,q)
}
assert.deepEqual(order.slice(-2),['White Street','Primrose Hill Street'])
assert(segments.at(-2).signal,'Missing traffic lights by the junction')
const inside=p=>world.blocked(p.x,p.z,.25)
for(let v=-34;v< -b.d/2-.4;v+=.1){
  for(const u of [-.61,0,.61]){
    assert(!inside(at(u,v)),'Door obstructed '+u+'/'+v)
    checks++
  }
}
for(let u=2.5;u<11;u+=.42){
  assert(inside(at(u,-27.32)),'Missing queue barrier')
  assert(!inside(at(u,-26.15)),'Queue blocked')
  checks+=2
}
for(const [kind,n] of [['pier',8],['abutment',2],['garage',4]]){
  assert.equal(world.fittings.filter(o=>o.kind===kind&&o.x>1400&&o.z< -6200).length,n)
}
function queue(hour){
  G.begin()
  primrose.draw({ctx:b,hour})
  return Object.values(G.end()).reduce((a,g)=>a+g.length/16,0)
}
assert(queue(14)===0&&queue(19)>0&&queue(22)>queue(19))
console.log('Pool Meadow to Kasbah · '+Math.round(length)+' m to road node · '+order.join(' → '))
console.log(checks+' entrance and queue probes. Piers, bus garage, map labels and time-dependent queue passed.')
