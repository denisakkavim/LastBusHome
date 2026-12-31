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
