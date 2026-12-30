// Mill Weir Studio · Len's queue test, run with Node from this checkout.
// Isolate the first U1. No moving traffic, player input, graphics or sound.
'use strict';
global.window=global;
const assert=require('node:assert/strict');
for(const f of ['geometry','atlas','buildings','town','campus','venues','cast','streets','foliage','world','details','bus','life'])require('../../game/'+f+'.js');
cast.init(atlas,world.nodes);
bus.init(world.nodes,world.route);
life.init();
const stop=bus.platforms.find(p=>p.name==='Parade');
const focus={...stop,x:stop.x-1.01,z:stop.z+12};
const scene={view:{...focus,yaw:0},focus:()=>focus,hour:15,time:0,rain:.2,local:world.parked};
const ctx={...focus,player:focus,hour:15,rain:.2,nearby:world.parked};
const draw=cast.person,log=[];
let active;
cast.person=(p,lod)=>{
  if(p.bus===stop)active.push([p.rank,p.speed]);
  draw(p,lod)
};
const service=bus.cars.find(c=>c.nextStop===stop.name&&world.dist(c,focus)<140);
assert(service,'No approaching bus');
for(let i=0;i<540;i++){
  scene.time+=1/30;
  bus.update(1/30,ctx);
  active=[];
  G.begin();
  life.draw(scene);
  for(const data of Object.values(G.end())) assert(data.every(Number.isFinite));
  const moving=active.filter(p=>p[1]>0).map(p=>p[0]).join(',');
  const sample={seconds:scene.time.toFixed(2),atStop:service.hold>0,count:active.length,moving};
  if(!i||sample.atStop!==log.at(-1).atStop||moving!==log.at(-1).moving)console.log(sample);
  log.push(sample)
}
assert(log.some(p=>p.atStop&&p.moving),'Nobody approached the door');
assert(log[0].count>log.at(-1).count,'Queue did not thin');
