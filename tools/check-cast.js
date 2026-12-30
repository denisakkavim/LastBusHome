// node tools/check-cast.js [--pinch | --bus]
// Headless model budgets, fixed-step driving and an accelerated traffic run.
// The optional pinch test parks a pair of cars opposite each other midway
// along every urban segment over 28 metres. It replaces the usual parking.
'use strict';
global.window=global;
const assert=require('node:assert/strict');
for(const name of ['geometry','atlas','buildings','town','campus','venues','world','details','cast'])require('../game/'+name+'.js');
const pinch=process.argv.includes('--pinch'), buses=process.argv.includes('--bus');
if(buses){require('../game/bus.js');bus.init(world.nodes,world.route)}
function counts(){
  let parts=0,tris=0;
  for(const [key,buffer] of Object.entries(G.end())){
    assert(buffer.every(Number.isFinite),'Invalid '+key+' instance');
    parts+=buffer.length/16;tris+=buffer.length/16*G.meshes[key].length/18;
  }
  return {parts,tris};
}
const vehicles=['pixo','hatch','estate','taxi','van'];
const budget={};
for(const type of ['ped','hero',...vehicles,'medical','bus']){
  const row=budget[type]={};
  for(let lod=0;lod<3;lod++){
    const c={type,x:0,z:0,seed:4123,umbrella:true,phase:.5,speed:3,player:type==='hero'};
    if(type==='medical'){c.type='van';c.service='medical'}
    G.begin();
    if(c.player||type==='ped')cast.person(c,lod);else cast.car(c,lod);
    const {parts,tris}=counts();
    row[['near','middle','far'][lod]]=parts;
    if(!lod)row.triangles=tris;
    assert(parts>0&&parts<=[160,45,10][lod],type+' exceeds budget');
    if(!lod&&vehicles.includes(type)){
      G.begin();cast.car({...c,interior:true},0);counts();
    }
  }
}
console.table(budget);
const drive={};
for(const type of vehicles){
  const row=drive[type]={};
  for(const fps of [30,60,120]){
    let c={x:0,z:0,yaw:0,type};
    function go(seconds,input,block=()=>false){
      for(let i=0;i<seconds*fps;i++)cast.drive(c,input,1/fps,block);
    }
    go(5,{gas:true});assert(c.z< -28&&c.speed>8);
    const speed=c.speed,z=c.z;
    go(4,{brake:true});assert(c.speed<0&&c.z<z+5);
    go(2,{gas:true,right:true});assert(c.yaw>0);
    c={x:0,z:0,yaw:0,type};
    go(9,{gas:true},(x,z,r)=>z-r< -30);
    const nose=c.z-cast.size(type)[1]/2;
    assert(nose>=-30.0001&&nose< -29.85,'Barrier test '+type);
    row[fps+' steps/s']=speed.toFixed(2)+' m/s';
    row['nose at '+fps]=nose.toFixed(3);
  }
}
console.table(drive);
// A southbound hatch clipped the Pixo mid-turn and blocked even reverse.
// Reproduce the contact independently of traffic timings.
const trapped={type:'pixo',x:3.93589,z:-125.22766,yaw:3.53587885,speed:0};
cast.traffic.push({type:'hatch',x:2.05,z:-126.74614,yaw:Math.PI,speed:0});
for(let i=0;i<60;i++)cast.drive(trapped,{gas:true,left:true},1/30,()=>false);
assert(trapped.speed>1&&trapped.x>4.5,'Overlapping car prevented steering clear');
const nose={type:'pixo',x:2.05,z:-130.48,yaw:Math.PI,speed:0};
for(let i=0;i<45;i++)cast.drive(nose,{brake:true},1/30,()=>false);
assert(nose.speed< -1&&nose.z< -131,'Front contact prevented reversing away');
cast.traffic.length=0;
let parking=world.parked;
if(pinch){
  parking=[{x:-4.55,z:-136,speed:0,yaw:0,type:'hatch',parked:true}];
  for(const s of world.segments){
    if(s.road.kind!=='street'||s.l<=28)continue;
    for(const k of [1,-1]){
      parking.push({...world.point(s,k*(s.w/2-.75),0),yaw:k<0?s.yaw:s.yaw+Math.PI,type:'hatch',parked:true});
    }
  }
}
function run(x,z,hour=16,seconds=120){
  cast.init(atlas,world.nodes);
  const nearby=parking.filter(c=>Math.hypot(c.x-x,c.z-z)<255);
  if(buses)nearby.push(...bus.cars);
  const ctx={x,z,hour,rain:.34,nearby,blocked:world.blocked};
  const rings=new Set(),delays=new Set(),wait=new WeakMap();
  let min=Infinity,crossing=0,longest=0;
  for(let tick=0;tick<seconds*30;tick++){
    ctx.hour=hour+tick/(30*360);
    if(buses)bus.update(1/30,ctx);
    cast.update(1/30,ctx);
    if(tick%30)continue;
    for(const c of cast.traffic){
      assert([c.x,c.z,c.speed,c.yaw].every(Number.isFinite));
      const stopped=c.speed<.25?(wait.get(c)||0)+1:0;
      wait.set(c,stopped);
      longest=Math.max(stopped,longest);
      if(stopped>=30)delays.add(c.seed);
      if(c.e.ring)rings.add(c.seed);
      else if(c.s<c.cut)assert((c.x-c.e.a.x)*c.e.dz-(c.z-c.e.a.z)*c.e.dx>=0,'Wrong side of road');
      for(const o of cast.traffic)if(o!==c)min=Math.min(min,Math.hypot(c.x-o.x,c.z-o.z));
    }
    for(const p of cast.people){
      assert([p.x,p.z,p.phase,p.speed].every(Number.isFinite));
      if(p.crossing&&!p.wait)crossing++;
    }
    if(tick%900===0){
      G.begin();cast.draw(ctx);counts();
    }
  }
  return {cars:cast.traffic.length,walkers:cast.people.length,roundabout:rings.size,
    crossingSamples:crossing,longWaits:delays.size,longestWait:longest,minCentreGap:min.toFixed(2)};
}
const sites={Parade:[6,-137],Blackdown:[-60,-823],Kenilworth:[-870,-2350],
  Thickthorn:[-600,-1820],Campus:[-1050,-4350],Broadgate:[1400,-5940],
  Earlsdon:[760,-5470],Coventry:[1362,-5486],Overnight:[6,-137,2]};
const data={};
for(const [name,where] of Object.entries(sites))data[name]=run(...where);
console.log('120 simulated seconds at each site, one sample per second. Roundabout counts unique driver seeds.');
console.log('Long waits track 30 consecutive samples below 0.25 m/s. Centre distances are diagnostics, not contact tests.');
console.table(data);
assert(data.Blackdown.roundabout>0&&data.Thickthorn.roundabout>0);
assert(data.Parade.crossingSamples>0);
assert(data.Overnight.walkers<data.Parade.walkers&&data.Overnight.cars<data.Parade.cars);
