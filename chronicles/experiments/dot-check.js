'use strict';
require('../../tools/test-world');
// Run against the compiled world. Vehicle centreline tests alone don't catch
// the extreme tips of vegetation at an acute fork.
const assert=require('node:assert/strict');
const dims={},types=['verge marker','field gate','hedge','field oak'];
let samples=0;
for(const p of world.fittings){
  if(!types.includes(p.kind))continue;
  const label=p.kind+' near '+p.x+', '+p.z;
  assert(world.blocked(p.x,p.z,.25),'Invisible to collisions: '+label);
  const d=dims[p.kind]??={count:0,clearance:Infinity};
  d.count++;
  for(const u of [-p.w,p.w])for(let j=0;j<=8;j++){
    const v=(j/4-1)*p.d,x=p.x+p.c*u-p.s*v,z=p.z+p.s*u+p.c*v;
    const gap=world.nearestRoad(x,z).gap;
    d.clearance=Math.min(gap,d.clearance);
    assert(gap>.35,'Too close to a travel surface: '+label);
    samples++
  }
}
for(const kind of types)assert(dims[kind]?.count>0,'Missing '+kind);
console.table(dims);
console.log(samples+' roadside samples clear');
