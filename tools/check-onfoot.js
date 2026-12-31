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
// Approaching from the road by the Piazza, or stepping off one of
// these buses, used to turn a parked vehicle into the last waypoint.
cast.init(atlas,world.nodes)
bus.init(world.nodes,world.route)
life.init()
let nearCars=0
function checkKerb(start,goal){
  const route=[start,...world.footRoute(start,goal),goal]
  for(let j=1;j<route.length;j++){
    const a=route[j-1],b=route[j],n=Math.ceil(world.dist(a,b)/.11)
    for(let k=1;k<=n;k++){
      const p={x:a.x+(b.x-a.x)*k/n,z:a.z+(b.z-a.z)*k/n}
      assert(!world.blocked(p.x,p.z,.25),goal.name+' obstruction')
      for(const car of world.parked){
        if(Math.abs(car.x-p.x)>6||Math.abs(car.z-p.z)>6)continue
        const {x,z}=rooms.local(car,p),[w,l]=cast.size(car.type)
        assert(Math.abs(x)>w/2+.25||Math.abs(z)>l/2+.25,goal.name+' through '+car.type)
        nearCars++
      }
    }
  }
}
// Follow the far side of the estate. Replanning here used to point
// back to the roundabout after a few centimetres of forward motion.
for(const [x,z] of [[-1176.7,-4115.1],[-1175.5,-4104.6],[-1175.4,-4104],[-1175.26,-4103.2]]){
  const start={x,z},goal=at('The Piazza')
  checkKerb(start,goal)
  assert(world.footRoute(start,goal)[0].z>=z,'Sent back towards the roundabout')
}
checkKerb({x:9,z:89},at("Vialli's"))
checkKerb({x:-102,z:-399},at('Warwick Street'))
for(let name of ['The Albany Theatre','Abbey Fields','Kenilworth Clock Tower','Mathematical Sciences Building']){
  const q=at(name)
  checkKerb(bus.nearest(q.x,q.z),q)
}
console.log(nearCars+' shoulder clearances at the kerb and on approaches from bus stops')
