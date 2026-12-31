// node tools/check-hire.js [--commute] [--traffic]
// Actual booking, controls, dispatch, taxi and traffic simulation. Only local
// storage and browser event registration are replaced. No rendered FPS here.
'use strict';
const assert=require('node:assert/strict');
require('./test-world');
const slots=new Map();
global.localStorage={getItem:k=>slots.get(k)??null,setItem:(k,v)=>slots.set(k,v)};
global.location={search:'?test=hire&save'};
global.addEventListener=()=>{};
for(const name of ['core','ui','story','atlas-ui','save','hire'])require('../game/'+name);
const traffic=process.argv.includes('--traffic');
const S=game,H=S.hire,commute=traffic||process.argv.includes('--commute');
const poi=name=>{const p=atlas.pois.find(q=>q.name===name);assert(p,name);return p};
const pump=poi('Royal Pump Rooms'),piazza=poi('The Piazza'),station=poi('Coventry railway station');
const pond=poi('Maths Pond'),start={...S.p};
cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init();S.story.init();
const tick=(n=1)=>{for(let i=0;i<n;i++)S.update(.05)};
function press(code){S.key({code,preventDefault(){}});S.keys.delete(code)}
function clearWalk(a,b){
  const n=Math.ceil(world.dist(a,b)/.4);
  for(let i=0;i<=n;i++)if(world.blocked(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,.26))return false;
  return true;
}
function safety(p){
  assert(Number.isFinite(p.x+p.z+p.yaw)&&p.name&&p.street);
  assert(!world.blocked(p.x,p.z,.32),'Obstructed kerb '+p.street);
  const lane=world.nearestRoad(p.x,p.z,false);
  assert(lane.road&&lane.gap<2.1,'Not roadside '+p.street);
}
let n=0,count=0;
for(const origin of commute?[start,piazza,station,pond]:[start]){
  S.warp(origin);
  for(const goal of atlas.pois){
    const q=H.quote(goal);
    if(world.dist(origin,goal)<35){assert(!q.ok);continue}
    assert(q.ok,goal.name+' · '+q.reason);n++;
    safety(q.pickup);safety(q.drop);
    assert(q.fare>0&&q.driver&&q.plate&&q.seconds>0);
    assert(world.dist(q.approach.points.at(-1),q.pickup)<4.5);
    assert(world.dist(q.route.points[0],q.approach.points.at(-1))<.1);
    assert(world.dist(q.route.points.at(-1),q.drop)<4.5);
    assert(clearWalk(q.drop,goal)||clearWalk(q.drop,world.nearest(q.drop,false)),goal.name+' onward walk');
    assert(world.route(q.drop,goal,false).length>0);
    for(const path of [q.route,q.approach]){
      let s=-1;
      for(const p of path.points){
        assert(p.s>s&&p.v>0&&Number.isFinite(p.x+p.z+p.v));
        assert(!world.blocked(p.x,p.z,.94),'Cab body at '+p.x+', '+p.z+' to '+goal.name);
        s=p.s;count++;
      }
    }
  }
}
console.log(n,'routes and',count,'lane samples. Campus pond, Lakeside and Sherbourne kerbs included.');
S.warp(start);tick();
assert(!H.quote(null).ok&&!H.quote({x:15000,z:5000}).ok);
S.jobs.run=pump.name;assert(!H.request(piazza));S.jobs.run=null;
S.enter(world.parked[0]);assert(!H.request(piazza));S.warp(start);tick();
S.navigate(station);S.busGoal=pond;
assert(H.request(pump));assert(!H.request(piazza));assert(H.cancel());
assert(!H.trip&&S.goal===station&&S.busGoal===pond);
assert(H.request(pump));assert(S.fastTravel(pump));assert(!H.trip&&!H.car);
S.warp(start);tick();
assert(H.request(pump));
H.trip.age=999;tick();assert(!H.trip&&!H.car,'Expired pickup leaked');
function board(goal,walk=false){
  const q=H.quote(goal);assert(q.ok);
  assert(H.request(goal),S.message);
  const t=H.trip;
  assert(t.phase==='coming'&&S.goal===t.pickup);
  assert.deepEqual([t.fare,t.plate,t.driver],[q.fare,q.plate,q.driver]);
  assert.equal(t.car.plate,t.plate);
  const old={...t.car};let elapsed=0;
  while(H.trip&&(t.phase==='coming'||walk&&world.dist(S.p,t.pickup)>.54)&&elapsed++<1600){
    if(walk&&world.dist(S.p,t.pickup)>.54){
      S.yaw=Math.atan2(t.pickup.x-S.p.x,S.p.z-t.pickup.z);
      S.keys.add('KeyW');
    }else S.keys.delete('KeyW');
    tick();
  }
  S.keys.clear();
  assert(H.trip&&t.phase==='waiting'&&world.dist(old,t.car)>2,'No arrival at '+t.pickup.street);
  assert(H.prompt().includes('E'),'Cannot board at '+world.dist(S.p,t.pickup).toFixed(1)+' m from pickup');
  press('KeyE');assert(t.phase==='riding'&&S.focus()===t.car&&!H.cancel());
  for(let i=0;i<2;i++){
    press('KeyV');G.begin();H.draw(t.car);
    for(const vertices of Object.values(G.end()))assert(vertices.every(Number.isFinite));
  }
  return t;
}
// Independent footprint check. A yield may turn into a slow pass only
// while the cab and each neighbouring vehicle still have a separating axis.
function separated(a,b){
  function corners(o){
    const [w,l]=cast.size(o.type),u=Math.cos(o.yaw),v=Math.sin(o.yaw);
    return [[1,1],[1,-1],[-1,-1],[-1,1]].map(([h,k])=>[
      o.x+(h*u*w+k*v*l)/2,o.z+(h*v*w-k*u*l)/2]);
  }
  const A=corners(a),B=corners(b);
  for(const P of [A,B])for(let i=0;i<2;i++){
    const x=P[i][0]-P[i+1][0],z=P[i][1]-P[i+1][1];
    const project=([u,v])=>x*u+z*v;
    if(Math.max(...A.map(project))<Math.min(...B.map(project))||
       Math.max(...B.map(project))<Math.min(...A.map(project)))return true;
  }
  return false;
}
function ride(goal,walk){
  const t=board(goal,walk);
  let elapsed=0,maxHalt=0;
  const pixo=world.parked[0],[w,l]=cast.size(t.car.type);
  let mirror=Infinity;
  while(H.riding&&elapsed++<20*(t.seconds*2+120)){
    const prev=t.remaining;tick();
    assert(t.remaining<=prev+.001&&prev-t.remaining<1.13);
    // On the southbound Parade the cab passes the Pixo directly after
    // boarding. Include the extra width of the turning rear quarter.
    if(goal===pump&&Math.abs(t.car.z-pixo.z)<2.5){
      const half=(w*Math.abs(Math.cos(t.car.yaw))+l*Math.abs(Math.sin(t.car.yaw)))/2;
      mirror=Math.min(mirror,Math.abs(t.car.x-pixo.x)-half-cast.size('pixo')[0]/2);
    }
    if(t.easeEnd>t.s){
      assert(t.car.speed<=1.66,'Too fast in a negotiated gap');
      for(const o of [...cast.traffic,...bus.cars])if(world.dist(o,t.car)<10)
        assert(separated(o,t.car),'Contact with '+o.type+' at '+t.car.x+', '+t.car.z);
    }
    maxHalt=Math.max(maxHalt,t.stuck);
    assert(maxHalt<45,'Stopped at '+t.car.x+', '+t.car.z);
  }
  if(goal===pump)assert(Number.isFinite(mirror)&&mirror>.4,'Pixo mirror clearance '+mirror);
  assert(!H.trip&&S.focus()===S.p&&world.dist(S.p,goal)<t.walk+7,'Missing drop on '+t.drop.street);
  assert(!world.blocked(S.p.x,S.p.z,.3)&&!S.first);
  assert(Math.cos(S.yaw-S.p.yaw)>.99999,'Drop-off view pulled back toward the cab');
  assert(S.goal===goal||world.dist(S.p,goal)<6);
  console.log(goal.name,'·',t.distance,'m in',elapsed/20,'simulated seconds · longest halt',maxHalt.toFixed(1),'s');
}
ride(pump,false);
S.warp(start);tick();board(piazza,true);tick(60);assert(S.save());
S.load();assert(!H.trip&&!H.car&&S.goal===piazza&&!world.blocked(S.p.x,S.p.z,.29));
S.warp(start);tick();board(pump);press('KeyE');assert(!H.trip&&S.goal===pump);
tick(280);assert(!H.car,'Departure leaked');
if(commute){
  S.warp(start);S.hour=15.35;tick();ride(piazza,true);
  S.warp(piazza);tick();ride(station,true);
}
// Repeatable sensor fixtures supplement the unmodified full-world drives.
// Keep the rest of the simulation frozen and vary one opposing vehicle.
function giveWay(){
  S.warp(start);tick();const t=board(piazza,true);
  const g=t.path.gates.find(g=>g.entering);assert(g);
  const ctx={hour:15,rain:0},c=t.car;
  const step=n=>{for(let i=0;i<n;i++)H.update(.05,ctx)};
  t.s=g.s-2;c.speed=2;step(1);
  const o={type:'bus',x:g.node.x+9*Math.cos(g.yaw),z:g.node.z+9*Math.sin(g.yaw),
    yaw:g.yaw-Math.PI/2,speed:5};
  bus.cars.push(o);step(80);bus.cars.pop();
  assert(Math.abs(t.s-g.s)<.02,'Failed to yield to the bus');
  Object.assign(o,{type:'estate',e:{ring:true},x:g.node.x,z:g.node.z,speed:4});
  cast.traffic.push(o);step(80);
  assert(Math.abs(t.s-g.s)<.02,'Failed to yield to a circulating car');
  const u=Math.cos(c.yaw),v=Math.sin(c.yaw);
  Object.assign(o,{speed:0,x:c.x+6*v,z:c.z-6*u});
  step(120);
  assert(Math.abs(t.s-g.s)<.02,'Timeout overrode an obstructed turn');
  // The car finishes its right of way and now faces the cab, stationary
  // in the exit lane. The two can pass without making contact.
  Object.assign(o,{yaw:c.yaw+Math.PI,x:c.x+6*v+3.6*u,z:c.z-6*u+3.6*v});
  for(let i=0;i<65;i++){
    step(1);assert(separated(o,c),'Clipped the opposing estate');
    if(t.easeEnd>t.s)assert(c.speed<=1.66);
  }
  assert(t.s>g.s+4,'Two stopped drivers are waiting for each other');
  cast.traffic.pop();H.reset();
  console.log('Give way · timed bus, circulating car, blocked turn and clear exit passed.');
}
if(traffic){
  S.warp(station);tick();ride(poi('The Parade'),true);
  // A fresh morning shift uses a different traffic population and signals.
  S.warp(start);S.hour=8.45;tick(100);ride(piazza,true);
}
giveWay();
console.log('Meter & Meteor · dispatch, fare, cancellation, timeout, first person, skip and mid-ride Continue passed.');
