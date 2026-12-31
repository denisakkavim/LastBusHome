// Replay the University Road crossing in isolation. Changing a distant road
// changes the spawn stream, so the four full commutes cannot guard this alone.
'use strict'
const assert=require('node:assert/strict')
global.window=global
require('../game/geometry')
require('../game/cast')
require('../game/bus')
const {abs,sin,cos}=Math

// Separating axis test on the actual bodies, not just the centres.
function separated(a,b){
  for(const angle of [a.yaw,b.yaw])for(const axis of [angle,angle+Math.PI/2]){
    const reach=o=>{
      const [w,l]=cast.size(o.type)
      return .5*(w*abs(cos(o.yaw-axis))+l*abs(sin(o.yaw-axis)))
    }
    if(abs((b.x-a.x)*cos(axis)+(b.z-a.z)*sin(axis))>reach(a)+reach(b))return true
  }
  return false
}

function run(dt){
  // Keep the left lane, approach angle and right-turn curve of the original
  // side road. Generate a motorist in the real traffic model on this small
  // network, with no passing pedestrians or unrelated spawn locations.
  const nodes=[]
  function node(x,z){const n={id:nodes.length,x,z,edges:[]};nodes.push(n);return n}
  function edge(a,to,width){a.edges.push({to,len:Math.hypot(a.x-to.x,a.z-to.z),road:{width,kind:'street'}})}
  const from=node(-75,4),junction=node(0,0)
  const south=node(0,19),north=node(0,-19)
  edge(from,junction,8);edge(junction,south,10);edge(junction,north,10);edge(junction,from,8)
  edge(north,junction,10);edge(south,junction,10)
  // The U1 only needs a short straight run through this junction. Segments
  // below the vehicle spawn length leave the western link as the only source
  // of new cars. Both drivers use the production lane and steering code.
  const line=[node(0,57),node(0,38),south,junction,north,node(0,-38),node(0,-57)]
  for(const i of [0,1,4,5]){
    edge(line[i],line[i+1],10);edge(line[i+1],line[i],10)
  }
  const origin=line[0],target=line.at(-1)
  origin.name='Rootes';target.name='Interchange'
  global.atlas={signals:[],pois:[],stops:[origin,target],
    lines:[{name:'U1',stops:[origin.name,target.name]}]}
  cast.init(atlas,nodes)
  const ctx={x:junction.x,z:junction.z,rain:.05,hour:23.4,nearby:[],player:null,blocked:()=>true}
  let car
  for(let i=0;i<40&&!car;i++){
    cast.traffic.length=0
    cast.update(i===0?0:.7,ctx)
    car=cast.traffic.find(o=>o.e.a.n===from&&o.next.b.n===south)
  }
  assert.ok(car,'A driver for the right turn')
  const e=car.e,s=49.93097
  Object.assign(car,{x:from.x+e.dx*s+e.dz*e.lane,z:from.z+e.dz*s-e.dx*e.lane,s,type:'hatch',temper:1.055951,
    yaw:car.e.yaw,speed:9.2236,arrival:0,offset:0})
  cast.traffic.splice(0,cast.traffic.length,car)
  bus.init(nodes,a=>a===origin?line:line.slice().reverse())
  const u=bus.call(origin,target)
  bus.cars.splice(0,bus.cars.length,u)
  const at=u.run.points.find(p=>p.z<=35)
  assert.ok(at,'U1 from Rootes')
  Object.assign(u,{s:at.s,x:at.x,z:at.z,speed:11.6,yaw:0,limit:at.v,hold:0,
    boarded:true,next:u.run.calls.indexOf(u.target)})
  let held=false,cleared=false
  for(let i=0;i<12/dt;i++){
    cast.update(dt,{...ctx,nearby:[u]})
    cast.traffic.splice(0,cast.traffic.length,car)
    bus.update(dt,ctx)
    assert.ok(separated(u,car),'Hatchback overlaps the U1 at '+((i+1)*dt).toFixed(2)+' s')
    if(car.speed<.4&&car.x<junction.x-9)held=true
    if(car.z>junction.z+7&&u.z<junction.z-8){cleared=true;break}
  }
  assert.ok(held,'Driver must give way before the turn')
  assert.ok(cleared,'Both vehicles must clear the junction')
}
for(const fps of [20,30,60])run(1/fps)
console.log('U1 · side road yields, both vehicles clear without overlap at 20, 30 and 60 Hz')

// Kirby Corner geometry. The estate leaves a clockwise island via the same
// oblique arm that the van (or service 11) is about to enter. The two drivers
// must clear one another and continue, even without a passenger on board.
function island(dt,coach,booked=false){
  const nodes=[]
  function node(x,z){const n={id:nodes.length,x,z,edges:[]};nodes.push(n);return n}
  function edge(a,to,ring=false){a.edges.push({to,len:Math.hypot(a.x-to.x,a.z-to.z),road:{
    width:ring?7:8,kind:ring?'roundabout':'street',points:[[a.x,a.z],[to.x,to.z]]}})}
  const circle=Array.from({length:16},(_,k)=>node(14.3*sin(k*Math.PI/8),14.3*(1-cos(k*Math.PI/8))))
  circle.forEach((p,k)=>edge(p,circle[(k+1)%16],true))
  const west=node(-76,14.3),north=node(-40,-48)
  edge(west,circle[12]);edge(north,circle[0]);edge(circle[0],north)
  global.atlas={signals:[],pois:[],stops:[]}
  cast.init(atlas,nodes)
  const ctx={x:0,z:0,rain:0,hour:23.4,nearby:[],player:null,blocked:()=>true}
  cast.update(0,ctx)
  const from=n=>cast.traffic.find(o=>o.e.a.n===n)
  const estate=from(west),van=from(north)
  assert(estate&&van)
  function start(o,type,d,speed){
    const e=o.e,s=e.len-d
    Object.assign(o,{x:e.a.x+e.dx*s+e.dz*e.lane,z:e.a.z+e.dz*s-e.dx*e.lane,s,
      type,temper:1,yaw:e.yaw,speed})
  }
  start(estate,'estate',9,6)
  cast.traffic.splice(0,cast.traffic.length,estate)
  for(let i=0;i<6/dt&&estate.x< -10;i++)cast.update(dt,ctx)
  assert(estate.e.ring,'First vehicle must already be circulating')
  if(booked){
    // Hired cabs arrive via ctx.nearby without the ambient car's edge.
    // Pause one on the island where a van's narrow nose sensor misses it.
    const cab={x:estate.x,z:estate.z,yaw:estate.yaw,type:'taxi',speed:0,parked:false}
    start(van,'van',10.5,6)
    const gate=van.e.b
    cast.traffic.splice(0,cast.traffic.length,van)
    ctx.nearby=[cab]
    for(let i=0;i<2/dt;i++)cast.update(dt,ctx)
    assert(van.e.b===gate&&van.e.len-van.s>=cast.roundabout.setback-.01&&van.speed<.1,
      'Van committed while a booked taxi still occupied the island')
    assert(!cast.roundabout.occupied(gate,[{...cab,x:-5,z:-8}]),'Queue mistaken for circulating traffic')
    ctx.nearby=[]
    for(let i=0;i<3/dt&&!van.e.ring;i++)cast.update(dt,ctx)
    assert(van.e.ring,'Did not enter after cab cleared')
    return
  }
  let entrant=van
  if(coach){
    const east=node(76,14.3)
    edge(east,circle[4]);edge(circle[4],east)
    north.name='North';east.name='East'
    atlas.stops=[north,east]
    atlas.lines=[{name:'11',stops:[north.name,east.name]}]
    bus.init(nodes,a=>a===north?[north,...circle.slice(0,5),east]:[east,...circle.slice(4),circle[0],north])
    entrant=bus.call(north,east)
    bus.cars.splice(0,bus.cars.length,entrant)
    const at=entrant.run.points.find(p=>Math.hypot(p.x,p.z)<18)
    Object.assign(entrant,{...at,yaw:van.e.yaw,speed:6,limit:at.v,boarded:true,hold:0})
    ctx.nearby=[entrant]
  }else{
    start(van,'van',10.5,6)
    cast.traffic.push(van)
  }
  let stopped=false,passed=false
  for(let i=0;i<9/dt;i++){
    cast.update(dt,ctx)
    if(coach)bus.update(dt,ctx)
    assert(separated(estate,entrant),entrant.type+' clipped an exiting estate')
    if(entrant.speed<.1&&entrant.z< -7)stopped=true
    if(estate.z< -9&&entrant.x>4){passed=true;break}
  }
  assert(stopped,entrant.type+' must stop on the straight approach')
  assert(passed,'The estate and '+entrant.type+' must clear the island entry')
}
for(const fps of [20,30,60]){
  island(1/fps,false)
  island(1/fps,true)
  island(1/fps,false,true)
}
console.log('Kirby Corner · van and 11 both give way to an exiting estate at 20, 30 and 60 Hz')
console.log('Booked cab on the island holds an approaching van until the arm clears')
