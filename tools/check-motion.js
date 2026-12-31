// Run with node tools/check-motion.js.
// Simulated input at fixed timesteps. No renderer or disk saves. These rates are not measured FPS.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const slots=new Map()
global.localStorage={getItem:k=>slots.get(k)??null,setItem:(k,v)=>slots.set(k,v)}
global.location={search:'?test=1&title'}
global.addEventListener=()=>{}
for(const s of ['core','concourse','ui','story','atlas-ui','save','hire'])require('../game/'+s)
const S=game,p=S.p,[x,z,yaw]=atlas.central.bridge,span={x,z,yaw},g=rooms.gates.find(g=>g.name==="Vialli's")
const q=(frame=span)=>rooms.local(frame,p),pi=Math.PI,E=pi/2,errors=[]
cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init()
S.story.init();S.update(.001);S.story.resume();S.update(.001)

for(const hz of [30,60,120]){
  const dt=1/hz,measure={hz}
  function check(ok,why){if(!ok)errors.push(hz+' Hz — '+why)}
  function move(keys,seconds,until){
    S.keys.clear()
    if(keys)for(const k of keys.split(' '))S.keys.add(k)
    for(let i=0;i<Math.round(seconds*hz)&&!until?.();i++)S.update(dt)
    S.keys.clear()
  }
  function arrive(b,u,v,heading){S.warp(rooms.worldPoint(b,u,v),b.yaw+heading);move('',.1)}
  function press(code){S.key({code,preventDefault(){}});S.keys.delete(code)}
  const sprint='KeyW ShiftLeft'
  // Step from the road onto the kerb beside the starting pavement.
  S.warp({x:atlas.start.x-1.7,z:atlas.start.z},E)
  check(p.y===0,'start on road')
  move('KeyW',.6);move('',.2)
  check(Math.abs(p.y-.12)<.01&&Math.abs(p.x-atlas.start.x)<.32,'step onto kerb')
  // Clip the jamb, slide sideways into the opening, back out without E.
  arrive(g,1.04,-1.8,pi);move(sprint,.65)
  check(!S.room&&q(g).z<-.34&&q(g).z>-.65,'stopped outside jamb')
  move('KeyW KeyD',.85,()=>q(g).x<.18);move('KeyW KeyZ',.9,()=>q(g).z>.48)
  check(S.room===g.room&&Math.abs(q(g).x)<.61,'slide into takeaway')
  move('KeyS',.75);check(!S.room&&q(g).z<-.42,'back out through door')
  // Take the two flights, test the first rail and turn on the landing.
  arrive(span,-19,12.79,E);move('KeyW',3,()=>q().x>-11.94);move('',.16)
  check(p.onBridge&&p.y>2.5&&p.y<3,'first landing')
  S.yaw=yaw;move('KeyW',.6)
  check(q().z>=11.78&&q().z<12,'rail holds')
  S.yaw=yaw+pi;move('KeyW',.8,()=>q().z>12.6)
  S.yaw=yaw+E;move('KeyW',5,()=>q().x>-.15)
  check(p.onBridge&&p.y>5.3&&S.nearDoor?.name==='The Library','upper doorway')
  S.yaw=yaw;move('KeyW',10,()=>S.room)
  check(S.room?.name==='Sciences','cross to Sciences')
  if(S.room){
    const entry=q(S.room);move('KeyW',.1)
    check(Math.abs(q(S.room).x-entry.x)<.01&&q(S.room).z>entry.z,'sideways drift after changing door orientation')
  }
  press('KeyE');move('',.2)
  check(p.onBridge&&!S.room&&p.y>5&&Math.abs(q().z+11.74)<.01,'exit to bridge')
  // Reset to the centre line of the clear deck with the camera pointing along its length.
  function deck(){S.warp(span,yaw);S.bridge.restore({x:0,z:5,yaw})}
  deck();move('KeyW ArrowRight',E/1.92)
  check(Math.abs(S.yaw-yaw-E)<.04&&q().x>1.1&&q().x<1.9&&q().z>3.1&&q().z<3.9,'quarter turn with arrow key')
  const stop={...p};move('',.3)
  check(world.dist(stop,p)<.18,'coasted past stop')
  deck();S.keys.add('KeyW');press('Space');move('KeyW',.25)
  check(p.air>.35&&q().z<4.66&&q().z>4,'simultaneous W and jump')
  deck();move('KeyW',.5)
  const launchZ=q().z
  S.keys.add('KeyS');S.keys.add('ShiftLeft');press('Space');move('KeyS ShiftLeft',dt)
  check(q().z<launchZ,'standing boost replaced forward speed on a running jump')
  function launch(){
    deck();move(sprint,.5);press('Space');move(sprint,5/60)
    check(p.air>.1&&p.speed>5,'running takeoff')
    return q().z
  }
  let start=launch()
  const phase=p.phase
  move('',.36)
  measure.glideM=+(start-q().z).toFixed(3)
  check(p.air>.48&&measure.glideM>1.55&&measure.glideM<2.55,'lost momentum on airborne release')
  check(p.phase>phase&&p.phase-phase<1.75,'legs cycling in mid-air')
  start=launch();move('KeyD',.25)
  check(start-q().z>1.1&&q().x>.025&&q().x<.75,'side input should steer slightly in the air')
  start=launch();move('KeyS',.25)
  measure.brakeM=+(start-q().z).toFixed(3)
  check(measure.brakeM>1&&measure.brakeM<1.85,'flipped mid-flight')
  const turn=angle=>{
    deck();move(sprint,.5);S.yaw+=angle;move(sprint,.1)
    return q().x
  }
  check(Math.abs(turn(E)+turn(-E))<.01,'right and left quarter turns differ')
  // Reverse by whipping the camera around while holding W.
  deck();move(sprint,.5)
  start=q().z;S.yaw+=pi;move(sprint,dt)
  measure.turnMps=+((start-q().z)*hz).toFixed(3)
  check(measure.turnMps>0,'one-tick ground reversal')
  move(sprint,.33)
  check(q().z>start+.25,'reversal takes too long')
  S.warp(atlas.start,pi);move('',.2)
  check(world.dist(p,atlas.start)<.001,'residual drift after warp')
  if(hz===60){
    move('KeyW',.96);press('KeyE')
    const car=S.car,parked={...car}
    assert.equal(car?.type,'pixo')
    move('KeyW',4)
    check(!car.running&&car.attempt===1&&car.crank<=0&&world.dist(parked,car)<.01,'accelerator retried a failed ignition')
    press('KeyV');move('ArrowRight',1)
    const offset=()=>Math.abs(Math.atan2(Math.sin(S.yaw-car.yaw),Math.cos(S.yaw-car.yaw)))
    check(S.first&&offset()>1.9,'could not glance right')
    let peak=0
    for(let i=0;i<3.5*hz;i++){
      const before=offset();move('',dt)
      peak=Math.max(peak,Math.abs(before-offset()))
    }
    measure.glanceStepDeg=+(peak*180/pi).toFixed(3)
    check(peak<4.1*dt&&offset()<.001,'view snapped back or never reached centre')
    move('ArrowLeft',.4);press('KeyQ')
    check(offset()<.001,'Q did not recenter immediately')
    press('KeyI');move('KeyW',2.6)
    check(car.running&&car.attempt===2&&car.speed>2,'manual retry did not drive')
    const heading=car.yaw
    move('KeyW KeyA',.45)
    check(Math.abs(heading-car.yaw)>.03&&offset()<.001,'driver view detached on bend')
    move('Space',1.5);press('KeyE')
    check(!S.car&&!p.speed,'brake and exit')
  }
  console.log(measure)
}
assert.deepEqual(errors,[])
