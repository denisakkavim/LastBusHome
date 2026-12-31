// node tools/check-driving.js [--bays]
// Companion to check-cast (individual models), check-bus (long commutes)
// and check-tour (closed roads). All times here are simulated, never FPS.
'use strict';
const assert=require('node:assert/strict');
require('./test-world');
const mph=1609.344/3600;
const {abs,sin,cos,PI}=Math;
const hzList=[30,60,120],types=['pixo','hatch','estate','taxi','van'];
const free=()=>false;
function measure(type,hz){
  const c={type,x:0,z:0,yaw:0,speed:0};
  let ticks=0;
  function until(input,done){
    while(!done()){
      cast.drive(c,input,1/hz,free);
      assert(++ticks<hz*60,'Vehicle failed to reach target speed: '+type);
    }
    return ticks/hz;
  }
  const thirty=until({gas:true},()=>c.speed>=30*mph);
  const sixty=until({gas:true},()=>c.speed>=60*mph);
  const [dry,wet]=[0,1].map(wet=>{
    Object.assign(c,{z:0,speed:30*mph,wet});
    until({brake:true},()=>c.speed<=0);
    return -c.z;
  });
  assert(dry>5&&dry<16&&wet>dry*1.1);
  return {thirty,sixty,dry,wet};
}
let sweeps=0,maxClip=0;
function barrier(type,hz,angle,direction){
  const [w,l]=cast.size(type),yaw=angle*PI/180;
  const c={type,x:0,z:0,yaw,speed:direction*6};
  const extent=(w*abs(sin(yaw))+l*abs(cos(yaw)))/2;
  const wall=(x,z,r)=>z*direction-r< -5;
  for(let i=0;i<3*hz&&!c.bump;i++){
    cast.drive(c,direction>0?{gas:true}:{brake:true},1/hz,wall);
    const clip=extent-c.z*direction-5;
    maxClip=Math.max(maxClip,clip);
    assert(clip<.085,type+' clipped '+clip+' m at '+angle+'°');
  }
  assert(c.bump>0&&c.brake,'No bumper contact: '+type);
  const z=c.z;
  for(let i=0;i<hz;i++)cast.drive(c,direction>0?{brake:true}:{gas:true},1/hz,wall);
  assert((c.z-z)*direction>.25,'Stuck against wall: '+type);
  sweeps++;
}
const table={};
for(const type of types){
  const baseline=measure(type,60);
  table[type]=Object.fromEntries(Object.entries(baseline).map(([key,n])=>[key,n.toFixed(2)]));
  for(const hz of hzList){
    const v=measure(type,hz);
    for(const k in v)assert(abs(v[k]-baseline[k])<.1,type+' frame dependence '+k);
    for(const a of [-60,-45,-30,0,30,45,60])for(const d of [-1,1])barrier(type,hz,a,d);
  }
}
console.table(table);
console.log(sweeps,'front and rear wall approaches. Maximum corner intrusion',maxClip.toFixed(3),'m');

// An oncoming traffic body takes the impact too. A reverse input must
// separate the bumpers even while the other driver is holding position.
for(const hz of hzList){
  const van={type:'van',x:0,z:-18,yaw:PI,speed:1};
  const c={type:'pixo',x:0,z:0,yaw:0,speed:18};
  cast.traffic.push(van);
  for(let i=0;i<hz&&!c.bump;i++)cast.drive(c,{gas:true},1/hz,free);
  const gap=world.dist(c,van);
  assert(c.bump&&c.brake&&van.hold>0&&van.speed===0);
  assert(gap>=(cast.size(c.type)[1]+cast.size(van.type)[1])/2);
  for(let i=0;i<hz;i++)cast.drive(c,{brake:true},1/hz,free);
  assert(world.dist(c,van)>gap+1);
  cast.traffic.pop();
}

// Supply a card's list of buttons and a disposable storage origin. Use the
// game's actual ticket callbacks, input routing, story, save and simulation.
const slots=new Map(),buttons=[];
global.localStorage={getItem:k=>slots.get(k)??null,setItem:(k,v)=>slots.set(k,v)};
global.location={search:'?test=driving&save'};
global.addEventListener=()=>{};
const classList={add(){},remove(){},toggle(){},contains(){return false}};
const list={append:b=>buttons.push(b),get firstElementChild(){return buttons[0]}};
const sheet={dataset:{},querySelector:()=>list,replaceChildren(){buttons.length=0}};
global.document={body:{classList},getElementById:()=>sheet,querySelector:()=>null,
  createElement:()=>({dataset:{},classList})};
for(const script of ['core','ui','story','atlas-ui','save','activities'])require('../game/'+script);
const S=game,pixo=world.parked[0];
cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init();S.story.init();
const bays=process.argv.includes('--bays');
function depart(parked){
  const road=world.nearestRoad(parked.x,parked.z,false).road;
  const right=(parked.x-road.x)*cos(parked.yaw)+(parked.z-road.z)*sin(parked.yaw)<0;
  // Try pulling into the road and straight ahead, then backing out.
  for(const gas of [true,false])for(const turn of [true,false]){
    const c={...parked},input={gas,brake:!gas,left:turn&&!right,right:turn&&right};
    for(let i=0;i<75;i++){
      cast.drive(c,input,1/30,S.blocked);
      if(c.bump||!c.speed)break;
      if(world.dist(c,parked)>3.4)return true;
    }
  }
  return false;
}
// Detect a base wedged between a parked car and the kerb. Preserve the
// parked records and restore the normal session before walking to the car.
for(const parked of world.parked){
  S.car=parked;S.local=world.parked.filter(o=>world.dist(o,parked)<15);
  const forward={...parked},back={...parked};
  cast.drive(forward,{gas:true},1/30,S.blocked);
  cast.drive(back,{brake:true},1/30,S.blocked);
  assert(forward.speed>0||back.speed<0,'Immobile '+parked.type+' at '+parked.x+', '+parked.z);
  if(bays)assert(depart(parked),'Cannot move 3.4 m from bay at '+parked.x+', '+parked.z);
}
if(bays)console.log('All bays cleared a 3.4 m departure.');
S.car=null;S.local=[];
const lamp=world.fittings.filter(f=>f.kind==='lamp').sort((a,b)=>world.dist(a,pixo)-world.dist(b,pixo))[0];
const street=world.nearestRoad(lamp.x,lamp.z,false).road;
const lateral=(lamp.x-street.x)*street.cos+(lamp.z-street.z)*street.sin;
for(const hz of hzList){
  const c={type:'pixo',speed:12,x:lamp.x-lateral*street.cos,z:lamp.z-lateral*street.sin,
    yaw:street.yaw+Math.sign(lateral)*PI/2};
  for(let i=0;i<hz&&!c.bump;i++)cast.drive(c,{gas:true},1/hz,world.blocked);
  const gap=world.dist(c,lamp)-cast.size(c.type)[1]/2;
  assert(c.bump&&gap>=0&&gap<.4,'Missed lamp on '+street.road.name);
}
console.log(world.parked.length,'parked vehicles can move. Traffic contact and lamp tests passed.');
function step(n=1,hz=60){for(let i=0;i<n;i++)S.update(1/hz)}
function press(code,ticks=0){
  S.key({code,preventDefault(){}});
  step(ticks);
  S.keys.delete(code);
}
function resumeEngine(){
  // Erase the live values so tests cannot pass on stale state.
  const {running,crank,fail,attempt,x,z}=pixo,lights=S.headlights;
  assert(S.save());
  Object.assign(pixo,{running:!running,crank:99,fail:!fail,attempt:0,x:x+5});
  S.car=null;S.headlights=-1;S.load();
  assert.equal(S.car,pixo);
  assert.deepEqual([pixo.running,pixo.crank,pixo.fail,pixo.attempt,pixo.x,pixo.z,S.headlights],
    [running,Math.max(0,crank),fail,attempt,x,z,lights]);
}
step();press('KeyW',58);
assert.equal(S.nearCar,pixo,'Cannot walk from the starting pavement to the Pixo');
press('KeyE');step(21);
assert(S.car===pixo&&pixo.crank>0&&pixo.fail);
resumeEngine();step(50);
assert(!pixo.running&&pixo.attempt===1&&pixo.speed===0);
resumeEngine();press('KeyI');step(70);
assert(pixo.running&&pixo.attempt===2&&!pixo.lights);
press('KeyV');assert(S.first);press('KeyV');
press('KeyL');step();assert(pixo.lights);resumeEngine();
press('KeyL');step();assert(!pixo.lights);
press('KeyL');press('KeyT');press('KeyT');press('KeyR');
const start=pixo.z;
press('KeyW',240);
assert(pixo.speed>8&&pixo.z-start>17&&S.miles>.01&&!pixo.bump);
assert(pixo.lights&&pixo.wet>.55&&cast.traffic.length>0);
assert(cast.traffic.every(o=>o.lights)&&bus.cars.every(o=>o.lights));
press('KeyE');assert.equal(S.car,pixo,'Exited while moving');
press('Space',130);assert(pixo.brake&&pixo.speed===0);
press('KeyS',60);assert(pixo.speed< -1);
press('Space',60);press('KeyE');
assert(!S.car&&pixo.parked&&!pixo.running&&!S.blocked(S.p.x,S.p.z,.25,true));
console.log('Pixo on the Parade: ignition, Continue, lights, rain, moving exit, stop, reverse, park.');

const stop=name=>bus.platforms.find(p=>p.name===name);
function ticket(name){
  assert.equal(S.nearStop?.name,name,'No prompt for '+name);
  press('KeyE');
  assert.equal(S.panel,'buses','Wrong E interaction at '+name);
  const options=atlas.lines.filter(l=>l.stops.includes(name))
    .flatMap(l=>l.stops.filter(to=>to!==name).map(to=>l.name+'  ·  '+to));
  assert.deepEqual(buttons.slice(0,-1).map(b=>b.textContent),options);
  assert.equal(S.guide.trip(stop(name)),null,'Map suggested a trip to the opposite kerb');
}
function choose(dest){
  const option=buttons.find(b=>b.textContent.endsWith('·  '+dest));
  assert(option,'Missing destination '+dest);
  option.onclick();assert.equal(S.passenger?.target.name,dest);
  return S.passenger;
}
function go(name){assert(S.fastTravel(stop(name)));step();ticket(name)}
go('Parade');
const abandoned=choose('Westwood'),s0=abandoned.s;
assert(S.fastTravel(pixo));
assert(world.nearestRoad(S.p.x,S.p.z,false).gap>.34,'Pixo return put Jo in a moving lane');
assert(world.dist(S.p,pixo)<3.9,'Pixo return lost the E prompt');
assert(!S.passenger&&!abandoned.waiting&&!abandoned.boarded&&!abandoned.target);
step(180);assert(abandoned.s>s0,'Abandoned bus did not return to service');
go('Parade');
const ride=choose('Upper Parade');
assert(!S.first&&S.driverView===false);press('KeyV');assert(S.first&&S.driverView===false);
for(let i=0;i<1800&&S.passenger;i++){
  const d=ride.remaining;step(1,20);
  assert(ride.remaining<=d&&d-ride.remaining<1.1);
}
assert(!S.passenger&&!S.first,'No automatic arrival on the northbound U1');
step();ticket('Upper Parade');press('Escape');

let legs=0;
for(const line of atlas.lines)for(const sequence of [line.stops,line.stops.slice().reverse()]){
  go(sequence[0]);
  for(const dest of sequence.slice(1)){
    const c=choose(dest);
    assert.equal(c.route,line.name);
    press('KeyE');step();
    assert(!S.passenger&&world.dist(c.exit,S.p)<.01&&!world.blocked(S.p.x,S.p.z,.29));
    const p=bus.nearest(S.p.x,S.p.z);
    assert(Number.isFinite(p.yaw)&&world.dist(p,S.p)<.01,'Wrong kerb at '+dest);
    S.navigate(p);assert(S.save());S.navigate(null);S.load();
    assert.equal(S.goal,p,'Continue lost the kerb at '+dest);
    step();ticket(dest);legs++;
  }
  press('Escape');
}
go('Pool Meadow');choose('University Interchange');press('KeyE');step();
ticket('University Interchange');const onward=choose('Parade');
assert.equal(onward.route,'U1');
S.busGoal=atlas.pois.find(q=>q.name==='Royal Pump Rooms');
assert(S.save());S.busGoal=null;S.load();step();
assert(!S.passenger&&S.busGoal.name==='Royal Pump Rooms');
ticket('University Interchange');choose('Parade');press('KeyE');step();
assert(!S.busGoal&&S.goal.name==='Royal Pump Rooms'&&S.path.length);
console.log(legs,'directed arrivals with ticket menus and saved kerbs. Live U1, cancellation, 11 → U1 transfer and final walk passed.');
if(bays){
  // Exchange places with each parked car. A Pixo return and a real
  // exit should both find a nearby verge without hopping a railing.
  const home={x:pixo.x,z:pixo.z,yaw:pixo.yaw}
  for(const other of world.parked){
    const bay={x:other.x,z:other.z,yaw:other.yaw}
    if(other!==pixo)Object.assign(other,home)
    Object.assign(pixo,bay)
    S.local=world.parked.filter(o=>world.dist(o,pixo)<15)
    const check=mode=>{
      const where=mode+' at '+bay.x+','+bay.z
      assert(!S.car&&!S.blocked(S.p.x,S.p.z,.25,true),'Obstructed '+where)
      assert(world.walkable(pixo,S.p),'Cut a wall '+where)
      assert(world.nearestRoad(S.p.x,S.p.z,false).gap>.34,'In a lane '+where)
      assert(world.dist(pixo,S.p)<3.9,'Outside E range '+where)
    }
    assert(S.fastTravel(pixo));check('return')
    S.enter(pixo);S.exit();check('exit')
    Object.assign(pixo,home)
    Object.assign(other,bay)
  }
  console.log(world.parked.length,'Pixo parking positions passed E and fast travel.')
}

// Save two deliberately different camera choices. V on a bus must
// neither select a car seat nor overwrite the walking preference.
require('../game/vault')
const {read,encode}=S.vault.check
for(const walk of [true,false]){
  assert(S.fastTravel(pixo));step()
  if(S.first!==walk)press('KeyV')
  press('KeyE');assert.equal(S.car,pixo)
  if(S.first===walk)press('KeyV')
  assert(S.save())
  const file=read(encode(S.readSave()))
  assert.deepEqual([file.first,file.driverView],[walk,!walk])
  S.first=walk;S.walkView=!walk;S.driverView=walk;S.car=null;S.load()
  assert.equal(S.car,pixo);assert.equal(S.first,!walk,'Continue in driving view')
  press('KeyE');step();assert(!S.car&&S.first===walk,'Return to walking view')
  assert(S.save());S.driverView=walk;S.load();step()
  press('KeyE');assert(S.car===pixo&&S.first===!walk,'Re-entry after saving on foot')
  // A pre-change file has no independent driving view. Restore the
  // walking preference in that case, as the previous build did.
  assert(S.save())
  const [id,body]=[...slots].find(([id])=>!id.endsWith(':options'))
  const legacy=JSON.parse(body);delete legacy.driverView
  read(encode(legacy));slots.set(id,JSON.stringify(legacy));S.load()
  assert(S.car===pixo&&S.first===walk,'Resume older save')
  press('KeyE');step()
}
console.log('Walking and driving views survived Continue, export, parking and old saves.')
