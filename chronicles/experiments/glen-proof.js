'use strict';
const assert=require('node:assert/strict');
require('../../tools/test-world.js');
assert(window.pond,"Pond absent from launch script");
const pool=atlas.water.find(p=>p.name==='Maths Pond').points;
function wet(x,z){
  let result=false;
  for(let j=0;j<pool.length;j++){
    const [a,b]=pool[j],[c,d]=pool[(j+1)%pool.length];
    if((z<b)!==(z<d)&&x<a+(z-b)*(c-a)/(d-b))result=!result
  }
  return result
}
const rail=world.fittings.filter(f=>f.kind==='Maths footbridge');
assert.equal(rail.length,2);
let sides=0,deck=0;
for(const r of rail)for(let j=0;j<=150;j++){
  assert(world.blocked(r.x,r.z-r.d+2*r.d*j/150,.25));
  sides++
}
for(let j=0;j<=360;j++)for(const d of [-1.25,0,1.25]){
  assert(!world.blocked(-987+d,-4582-42*j/360,.29));
  deck++
}
let trees=world.fittings.filter(f=>f.kind==='sweetgum');
assert(trees.length>=6);assert(trees.every(({x,z})=>!wet(x,z)));
function frame(time,hour=14,view={x:-958,z:-4601}){
  G.begin();pond.draw({view,p:{x:-987,z:-4601},time,hour});
  const parts=G.end();
  for(let c of Object.values(parts))assert(c.every(Number.isFinite));
  return parts
}
assert.deepEqual(frame(12,8,atlas.start),{});
assert(frame(12,8).cone);
assert(!frame(12,15).cone);
let wetBirds=0,dryBirds=0,closest=10000,peak=0;
for(let t=0;t<=140;t+=.25){
  const batch=frame(t),a=batch.ball;
  peak=Math.max(peak,Object.values(batch).reduce((sum,k)=>sum+k.length/16,0));
  let centres=[];
  for(let j=0;j<a.length;j+=16){
    if(Math.round(255*a[j+3])!==0xba||Math.round(255*a[j+7])!==0xac||Math.round(255*a[j+11])!==0x92)continue;
    const [x,y,z]=a.slice(j+12,j+15);
    assert.equal(wet(x,z),y<.21);
    if(y<.21)wetBirds++;else dryBirds++;
    for(const [u,v] of centres)closest=Math.min(closest,Math.hypot(u-x,v-z));
    centres.push([x,z])
  }
  assert.equal(centres.length,10);
}
assert(closest>.66);
console.log({sides,deck,trees:trees.length,wetBirds,dryBirds,closest,peak});
