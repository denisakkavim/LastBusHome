/*
 * Steering regression for the Pixo, through the actual world graph.
 * node tools/check-tour.js
 *
 * Dry daylight. Closed roads, parked vehicles left in place. The car starts
 * with the engine already running. No moving actors, signals, time-of-day,
 * missions, rendering, keyboard or engine-start logic are exercised here.
 */
'use strict';
global.window=global;
const assert=require('node:assert/strict');
for(const fn of ['geometry','atlas','buildings','town','campus','venues','world','details','cast'])require('../game/'+fn+'.js');
const parked=world.parked.find(c=>c.type==='pixo'),car={...parked,parked:false};
const stops=['Parade','University Interchange','Coventry Station'].map(name=>atlas.stops.find(p=>p.name===name));
const north=world.nodes.filter(n=>n.x===-72&&n.z<parked.z).sort((a,b)=>b.z-a.z)[0];
const route=[...world.route(north,stops[1],true).slice(0,-1),...world.route(stops[1],stops[2],true)];
// The car starts between vertices, facing south. Join the graph northbound.
const road=north.edges.find(e=>e.to===route[1]).road;
route.unshift({x:north.x,z:parked.z,edges:[{to:north,road,len:Math.abs(north.z-parked.z)}]});
const points=[];
let len=0;
for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i],e=a.edges.find(e=>e.to===b);
  const {kind,width,name}=e.road,ring=kind==='roundabout',motor=kind==='motorway',rural=kind==='rural',d=e.len;
  const dx=(b.x-a.x)/d,dz=(b.z-a.z)/d,trim=Math.min(d*.18,1.1);
  const lane=ring?0:motor?width*.365:rural?1.8:1.1;
  for(let j=0;j<d;j+=.75){
    if((j<trim&&i>1)||(j>d-trim&&i!==route.length-1))continue;
    points.push({x:a.x+dx*j+lane*dz,z:a.z+dz*j-lane*dx,yaw:Math.atan2(dx,-dz),name,
      limit:ring?5.35:motor?19:rural?17:10,s:len+j});
  }
  len+=d;
}
const angle=x=>Math.atan2(Math.sin(x),Math.cos(x));
const nearby=()=>world.parked.filter(o=>o!==parked&&world.dist(o,car)<32);
let local=nearby(),dt=1/30,current=0,campus=Infinity,metres=0,tick=0,prev;
function blocked(x,z,r){
  if(world.blocked(x,z,r))return true;
  for(const o of local){
    const dx=x-o.x,dz=z-o.z, [w,l]=cast.size(o.type),ca=Math.cos(o.yaw),sa=Math.sin(o.yaw);
    if(Math.abs(dx*ca+dz*sa)<r+w/2&&Math.abs(dz*ca-dx*sa)<r+l/2)return true;
  }
  return false;
}
function drive(input){
  if(tick%30===0)local=nearby();
  cast.drive(car,input,dt,blocked);
  metres+=car.speed*dt;tick++;
  const where=' at x '+car.x.toFixed(2)+', z '+car.z.toFixed(2);
  assert(!car.bump,'Contact'+where);
  assert(world.nearestRoad(car.x,car.z,false).gap<=0,'Car centre left the tarmac'+where);
}
while(tick<180&&car.yaw<Math.PI*2-.174)drive({gas:car.speed<3.4,right:true});
assert(tick<180,'Could not turn around');
while(tick<30*1800){
  let closest=current,best=Infinity;
  for(let i=current;i<Math.min(points.length,current+9);i++){
    const d=world.dist(car,points[i]);
    if(d<best){best=d;closest=i}
  }
  current=closest;
  let p=points[current],aim=p,speed=p.limit;
  // Pure pursuit with a shorter lookahead for tight turns.
  for(let i=current;i<points.length&&points[i].s-p.s<48;i++){
    const q=points[i],s=q.s-p.s;
    if(s<5.7+.24*car.speed)aim=q;
    const turn=Math.abs(angle(q.yaw-p.yaw));
    const curve=Math.min(q.limit,turn>.82?3:turn>.46?6:turn>.29?8:q.limit);
    speed=Math.min(speed,Math.sqrt(curve*curve+Math.max(0,s-4)*7));
  }
  if(p.name!==prev)console.log(metres.toFixed(0)+'m',p.name);
  prev=p.name;
  campus=Math.min(campus,world.dist(car,stops[1]));
  if(current>=points.length-2)break;
  const delta=angle(Math.atan2(aim.x-car.x,car.z-aim.z)-car.yaw);
  const steer=Math.atan2(2*2.36*Math.sin(delta),world.dist(car,aim));
  drive({gas:car.speed<speed,brake:car.speed>speed+.3,
    right:steer>.007&&steer>=car.steer-.01,left:steer<-.007&&steer<=car.steer+.01});
}
assert(campus<=4,'Missed University Interchange');
assert(world.dist(car,stops[2])<4,'Missed Coventry Station');
console.log('Pixo reached Coventry via campus in',tick,'simulation steps over',metres.toFixed(1),'game metres.');
