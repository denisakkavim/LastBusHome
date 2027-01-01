// Player vehicle and passer-by clearances. The street-level test in
// tools/lens.js also drives the Pixo at a live walker on the Parade.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {sin,cos,abs}=Math
const free=()=>false
let stops=0,minimum=Infinity
for(const type of ['pixo','hatch','estate','taxi','van']){
  for(const hz of [12,30,60])for(const speed of [0,1,13,29,-1,-7]){
    const dir=speed<0?-1:1, yaw=.87, dx=sin(yaw)*dir,dz=-cos(yaw)*dir
    const car={type,x:0,z:0,yaw,speed,wet:hz===30?1:0}
    const half=cast.size(type)[1]/2, distance=half+(abs(speed)>5?19:4)
    const person={x:dx*distance,z:dz*distance}
    const drive=way=>cast.drive(car,{gas:way>0,brake:way<0,walkers:[person]},1/hz,free)
    const gap=()=>(person.x-car.x)*dx+(person.z-car.z)*dz-half
    for(let i=0;i<5*hz;i++){
      drive(dir)
      minimum=Math.min(minimum,gap())
      assert(gap()>.719,type+' crossed a walker at '+speed+' m/s, '+hz+' Hz')
      if(i>=4*hz)assert(car.yielding&&car.brake&&abs(car.speed)<1e-7,'Hold at the kerb')
    }
    assert(gap()<.73,'Stopped too soon')
    for(let i=0;i<hz;i++)drive(-dir)
    assert(!car.yielding&&gap()>1.2,'Cannot drive away in the opposite gear')
    stops++
  }
}
console.log(stops+' approaches, holds and departures · minimum bumper gap '+minimum.toFixed(2)+' m')

// Start outside the straight braking corridor and turn the front corner
// towards a bystander. Check the entire sweep, including sideways motion.
for(const side of [-1,1]){
  const c={type:'pixo',x:0,z:0,yaw:0,speed:4}
  const bystander={x:1.4*side,z:-1.7}
  for(let i=0;i<24;i++){
    cast.drive(c,{gas:true,right:side>0,left:side<0,walkers:[bystander]},1/30,free)
    const x=bystander.x-c.x,z=bystander.z-c.z
    assert(abs(x*cos(c.yaw)+z*sin(c.yaw))>=1.26,'Corner crossed the bystander')
  }
  assert(c.brake&&c.yielding&&c.speed===0,'Failed to hold through a turn')
}

// The underlying route stays on the pavement when the walker steps aside.
// Check both directions of displacement and release when the road clears.
const car={type:'pixo',x:0,z:0,yaw:0,speed:0}
const walker={x:2,z:-4,avoid:2,ux:0,uz:-1}
cast.people.push(walker)
const gas=()=>cast.drive(car,{gas:true},1/30,free)
for(let i=0;i<90;i++)gas()
assert(car.yielding&&car.z> -1.6,'Missed the visible position')
walker.x=0
for(let i=0;i<90;i++)gas()
assert(!car.yielding&&car.z< -7,'Invisible route blocked the driver')

// Check the visible feet against a stationary car. If no path is free,
// wait and acknowledge the driver before starting again.
for(const hz of [12,30,60])for(const wall of [true,false]){
  const c={x:0,z:0,yaw:0,type:'pixo',speed:0}
  const ctx={x:0,z:0,hour:12,rain:0,nearby:[c],car:c,blocked:x=>wall&&abs(x)>.6}
  cast.init({signals:[],pois:[],stops:[]},[])
  cast.update(0,ctx)
  const p={x:0,z:6,y:.03,ux:0,uz:-1,dist:25,pace:1.4,phase:0,yaw:0,k:1,threshold:.3,e:{path:true}}
  cast.people.push(p)
  const [w,l]=cast.size(c.type)
  for(let i=0;i<hz*9;i++){
    cast.update(1/hz,ctx)
    assert(Math.max(abs(p.x-p.avoid)-w/2,abs(p.z)-l/2)>.459,'Walker passed through the body')
  }
  if(wall){
    assert(!p.speed&&p.hail>.5&&p.z>l/2,'No space to pass')
    c.x=10
    for(let i=0;i<hz*5;i++)cast.update(1/hz,ctx)
  }
  assert(p.z< -3&&abs(p.avoid)<.01,'Walker failed to continue')
}
console.log('Drawn offsets, walking around a parked Pixo, waiting and resuming passed')

// Reduced from a diagonal crossing at the end of a junction in Canley.
// Before projection of the shoulder margin, both parties waited forever
// 1.23 metres short of the end of this leg.
for(const hz of [12,30,60]){
  const c={type:'pixo',x:0,z:0,yaw:0,speed:0}
  const ctx={x:0,z:0,car:c,nearby:[c],hour:12,rain:0,blocked:free}
  cast.init({signals:[],pois:[],stops:[]},[])
  cast.update(0,ctx)
  const next={path:true,road:{width:2},len:22,a:{x:1.43,z:-1.24},dx:1,dz:0}
  const p={x:.768,z:-2.274,ux:.54,uz:Math.sqrt(1-.54**2),y:0,dist:1.23,pace:1.8,
    phase:0,yaw:0,avoid:.05,k:1,threshold:.3,e:{path:false},next,join:true,margin:.64}
  cast.people.push(p)
  const [w,l]=cast.size(c.type)
  let previous
  for(let i=0;i<3*hz;i++){
    cast.update(1/hz,ctx)
    const x=p.x+p.uz*p.avoid,z=p.z-p.ux*p.avoid
    assert(Math.max(abs(x)-w/2,abs(z)-l/2)>.459,'Clipped the corner on a short crossing')
    if(previous)assert(Math.hypot(x-previous.x,z-previous.z)<3/hz,'Jumped sideways on turn')
    previous={x,z}
  }
  assert(p.e===next&&p.x>4,'Car and walker both waited for the other to move')
}
console.log('Diagonal detour reached the next path without cutting the corner')
