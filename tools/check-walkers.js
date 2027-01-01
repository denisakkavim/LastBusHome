// Compare each player vehicle to a second run of the same inputs on an
// empty road. The street-level case in tools/lens.js uses a Parade walker.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {sin,cos,abs}=Math
const free=()=>false
const clear=()=>cast.init({signals:[],pois:[],stops:[]},[])
let hits=0
for(const type of ['pixo','hatch','estate','taxi','van']){
  for(const hz of [12,30,60])for(const speed of [0,1,13,29,-1,-7]){
    clear()
    const label=type+' at '+speed+' m/s, '+hz+' Hz'
    const dir=speed<0?-1:1, yaw=.87, dx=sin(yaw)*dir,dz=-cos(yaw)*dir
    const car={type,x:0,z:0,yaw,speed,wet:hz===30?1:0}
    const empty={...car},input={gas:dir>0,brake:dir<0}
    const [w,l]=cast.size(type),distance=l/2+(abs(speed)>5?19:4)
    const person={x:dx*distance,z:dz*distance}
    const miss={x:person.x+cos(yaw)*(w/2+.44),z:person.z+sin(yaw)*(w/2+.44)}
    const gap=()=>distance-car.x*dx-car.z*dz-l/2
    let impact
    for(let i=0;i<5*hz&&gap()>-l-.5;i++){
      const before=gap()
      cast.drive(empty,input,1/hz,free)
      const count=cast.drive(car,{...input,walkers:[person,miss]},1/hz,free)
      for(const k of ['x','z','speed','yaw','brake'])assert.equal(car[k],empty[k],label+' changed '+k)
      assert(!cast.fallen(miss),label+' hit a bystander outside the lane')
      const state=cast.fallen(person)
      assert.equal(count,!impact&&state?1:0,label+' incorrect number of new contacts')
      if(!impact&&state){
        assert(before>=.32-1e-7&&gap()<=.32+1e-7,label+' contact outside the bumper crossing step')
        assert(state.speed>0&&state.land>0&&state.land<state.rise&&state.rise<state.stand,label+' invalid fall')
        impact=state
      }
      if(impact)assert.equal(state,impact,label+' repeated hit during one pass')
    }
    assert(impact&&gap()<=-l-.5,label+' failed to contact and drive fully past, gap '+gap()+' m')
    hits++
  }
}
console.log(hits+' forward and reverse impacts with unchanged speed and path, and as many near misses')

// Swing a corner across someone outside the straight path. Then try a
// stationary car, a separating move and a step the wall test rejects.
const pixo={type:'pixo',x:0,z:0,yaw:0,speed:0}
for(const dir of [1,-1]){
  // Both axes reach the margin one tick before the rounded corner does.
  const [w,l]=cast.size(pixo.type)
  const edge={x:w/2+.26,z:-dir*(l/2+.3)}
  const straight={...pixo,speed:dir*6}
  const creep=()=>cast.drive(straight,{walkers:[edge]},1/60,free)
  creep()
  assert(!cast.fallen(edge),'Hit the empty space outside a rounded corner')
  creep()
  assert(cast.fallen(edge),'Missed the edge of the bumper')
  for(const side of [1,-1]){
    const c={...pixo,speed:4*dir,steer:.6*side}
    const p={x:1.17*side,z:-1.74*dir}
    for(let i=0;i<8;i++)cast.drive(c,{gas:dir>0,brake:dir<0,right:side>0,left:side<0,walkers:[p]},1/30,free)
    assert(cast.fallen(p)&&!c.brake,'Missed a turning bumper')
  }
  const overlap={x:0,z:-1.95*dir}
  const stationary={...pixo}
  cast.drive(stationary,{walkers:[overlap]},1/30,free)
  assert(!cast.fallen(overlap),'A stationary bumper caused a fall')
  cast.drive(stationary,{gas:dir<0,brake:dir>0,walkers:[overlap]},1/30,free)
  assert(!cast.fallen(overlap)&&stationary.z*dir>0,'Hit a walker while moving away')
  const beyond={x:0,z:-2.16*dir},blocked={...pixo,speed:12*dir}
  cast.drive(blocked,{walkers:[beyond]},1/60,()=>true)
  assert(blocked.brake&&!blocked.z&&!cast.fallen(beyond),'Rejected move hit a walker behind a wall')
}

// The underlying route stays on the pavement when the walker steps aside.
clear()
const car={...pixo}
const walker={x:2,z:-4,avoid:2,ux:0,uz:-1}
const aside={...walker,x:0}
cast.people.push(walker,aside)
for(let i=0;i<90;i++)cast.drive(car,{gas:true},1/30,free)
assert(cast.fallen(walker)&&!cast.fallen(aside),'Hit the route instead of the visible walker')

// A scene owner can supply fresh poses every tick. Keep one continuous
// reaction through contact and recovery, then permit a new encounter.
clear()
assert(!cast.fallen(walker),'Reset leaked a fall into the next journey')
const ctx={x:0,z:0,hour:12,rain:0,nearby:[],blocked:free}
cast.update(0,ctx)
const actor={streetId:'test-queue',x:0,z:-2.15}
function strike(expected){
  const c={...pixo,speed:8}
  const count=cast.drive(c,{gas:true,walkers:[{...actor},{...actor}]},1/60,free)
  assert.equal(count,expected,'The same scene actor registered twice')
  return cast.fallen(actor)
}
const first=strike(1)
assert(first&&strike(0)===first,'Repeated contact created another fall')
assert(!cast.fallen({...actor,streetId:'test-other'}),'Another actor inherited a fall')
let travel=0
for(let i=0;i<12*60&&cast.fallen(actor);i++){
  const age=first.age
  cast.update(1/60,ctx)
  if(first.age<first.stand){
    assert(first.age>age&&cast.fallen(actor)===first,'Recovery lost track of the actor')
    assert(Number.isFinite(first.x)&&Number.isFinite(first.z),'Invalid reaction position')
    travel=Math.max(travel,actor.z-first.z)
  }
}
assert(travel>.1,'The impact did not displace the actor in the direction of travel')
assert(!cast.fallen(actor),'Actor did not return after the car cleared')
const second=strike(1)
assert(second&&second!==first,'Recovered actor stayed immune')

// Let the second slide come to rest, then leave a parked car over the
// actor beyond the usual recovery time. Moving it away should free them.
for(let i=0;i<60;i++)cast.update(1/60,ctx)
ctx.nearby.push({...pixo,x:second.x,z:second.z,parked:true})
for(let i=0;i<7*60;i++)cast.update(1/60,ctx)
assert(cast.fallen(actor)===second&&second.age<=second.rise,'Stood up under a parked vehicle')
ctx.nearby.length=0
for(let i=0;i<7*60;i++)cast.update(1/60,ctx)
assert(!cast.fallen(actor),'Parked vehicle prevented later recovery')
// The visible person walking back to the kerb can be struck again before
// they reach the original position. Observers should look up, then reset.
const returning=strike(1)
const witness={x:2,z:actor.z,seed:9,yaw:0,social:true}
for(let i=0;i<60;i++)cast.update(1/60,ctx)
assert(cast.witness(witness).yaw<0&&witness.yaw===0,'A glance changed the scheduled bearing')
for(let i=0;i<600&&returning.age<returning.stand;i++)cast.update(1/60,ctx)
assert(returning.age>=returning.stand,'Walker stayed down with nobody nearby')
assert.equal(cast.witness(witness),witness,'Conversation did not resume')
assert(returning.z<actor.z-1)
const again={...pixo,x:returning.x,z:returning.z-2.15,speed:-8}
assert.equal(cast.drive(again,{brake:true,walkers:[actor]},1/60,free),1,'Missed a returning walker')
assert.notEqual(cast.fallen(actor),returning)
cast.update(.01,{...ctx,hour:13})
assert(!cast.fallen(actor),'Time jump kept an old reaction')
console.log('Turning, stationary and blocked contacts, visible offsets, duplicate suppression and recovery passed')

// Check the visible feet against a stationary car. If no path is free,
// wait and acknowledge the driver before starting again.
for(const hz of [12,30,60])for(const wall of [true,false]){
  const c={x:0,z:0,yaw:0,type:'pixo',speed:0}
  const ctx={x:0,z:0,hour:12,rain:0,nearby:[c],car:c,blocked:x=>wall&&abs(x)>.6}
  clear()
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
  clear()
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
