// node tools/check-bus.js [--traffic] [--commute]. Uses the game's route planner.
'use strict';
global.window=global;
const assert=require('node:assert/strict');
for(const file of ['geometry','atlas','buildings','town','campus','venues','cast','world','details','bus'])require('../game/'+file+'.js');
const init=()=>{bus.init(world.nodes,world.route);cast.init(atlas,world.nodes)};
const commute=process.argv.includes('--commute'),traffic=process.argv.includes('--traffic')||commute;
init();
const legs=new Set();
let pairs=0;
for(const {name,stops} of atlas.lines){
  for(const a of stops)for(const b of stops){
    if(a===b)continue;
    const p=bus.platforms.find(o=>o.name===a);
    assert(p&&p.lines.includes(name));
    assert.equal(bus.nearest(p.x,p.z),p);
    const c=bus.call(p,b);
    assert.equal(c.route,name);assert.equal(c.stopName,a);
    assert(c.waiting&&!c.boarded&&c.remaining>10);
    c.boarded=true;
    assert(bus.finish(c));
    assert.equal(c.remaining,0);assert.equal(c.stopName,b);assert.equal(c.exit.name,b);
    assert(c.arrived);assert(!world.blocked(c.exit.x,c.exit.z,.29),b+' exit blocked');
    c.boarded=false;
    pairs++;legs.add(c.run);
  }
}
assert.equal(bus.call('Bath Street','Pool Meadow'),null);
assert.equal(bus.call('Parade','Parade'),null);
console.log('Valid pairs:',pairs,'unique directions:',legs.size,'platforms:',bus.platforms.length,'vehicles:',bus.cars.length);
for(const run of legs)for(const hour of commute?[8.1,15.1,17.6,23.4]:[13.2]){
  assert(run.points.every(p=>p.v>0&&Number.isFinite(p.s)&&!world.blocked(p.x,p.z,1.26)));
  init();
  const outbound=run.calls.at(-1).name==='Westwood';
  const subset=commute&&run.line==='U1';
  const origin=subset?(outbound?'Parade':'University Interchange'):run.calls[0].name;
  const destination=subset?(outbound?'University Interchange':'Parade'):run.calls.at(-1).name;
  const c=bus.call(origin,destination);
  c.boarded=true;
  const ctx={x:c.x,z:c.z,player:null,nearby:[],blocked:world.blocked,rain:commute?(hour===17.6?.95:.05):.23,hour};
  const dt=1/20;
  let elapsed=0,moved=0,longest=0,delay=0,next=0;
  const seen=[];
  while(elapsed<1500&&!c.arrived){
    ctx.x=c.x;ctx.z=c.z;ctx.hour=(hour+elapsed/360)%24;
    if(traffic){
      if((next++%20)===0)ctx.nearby=world.parked.filter(o=>Math.hypot(ctx.x-o.x,ctx.z-o.z)<225);
      cast.update(dt,{...ctx,nearby:ctx.nearby.concat(bus.cars)});
    }
    const prev=c.s;
    bus.update(dt,ctx);
    if(c.stopName&&seen.at(-1)!==c.stopName)seen.push(c.stopName);
    elapsed+=dt;
    assert(c.s>=prev&&c.s-prev<=20*dt);
    assert([c.x,c.z,c.yaw,c.speed,c.remaining].every(Number.isFinite));
    if(c.s===prev)delay+=dt;else{moved++;delay=0}
    longest=Math.max(longest,delay);
    if(delay>40){
      console.log({x:c.x,z:c.z,s:c.s,yaw:c.yaw,waitingFor:c.nextStop,time:elapsed},'near vehicles',cast.traffic.concat(bus.cars).filter(o=>o!==c&&Math.hypot(c.x-o.x,c.z-o.z)<18).map(o=>[o.type,o.x,o.z,o.speed,o.yaw]));
      break;
    }
  }
  console.log(c.route,hour,origin,'→',destination,'|',(c.s-run.calls.find(o=>o.name===origin).s).toFixed(1),'m in',elapsed.toFixed(1),'s. Moving',Math.round(moved*dt/elapsed*100)+'%. Longest halt',longest.toFixed(1),'s.');
  assert(c.arrived,'journey stalled');
  const names=run.calls.map(o=>o.name);
  assert.deepEqual(seen,names.slice(names.indexOf(origin),names.indexOf(destination)+1));
  assert.equal(c.stopName,destination);
  for(const interior of [true,false]){
    c.interior=interior;G.begin();bus.draw(c);
    for(const data of Object.values(G.end()))assert(data.every(Number.isFinite));
  }
  c.boarded=false;bus.update(.2,ctx);assert(!c.arrived);
}
