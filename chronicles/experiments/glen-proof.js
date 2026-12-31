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
// Derive all cameras and tests from the transformed bank. Never test
// the old lake position simply because it still has a clear path.
const {point,toLocal}=atlas.academic;
const us=pool.map(p=>toLocal(...p)[0]),vs=pool.map(p=>toLocal(...p)[1]);
const l=Math.min(...us),r=Math.max(...us),n=Math.min(...vs),s=Math.max(...vs);
let edges=0,water=0,walk=0;
for(let i=0;i<pool.length;i++){
  const [x,z]=pool[i],[u,v]=pool[(i+1)%pool.length];
  const length=Math.hypot(u-x,v-z),steps=Math.ceil(length/.18);
  for(let j=0;j<steps;j++){
    const p=x+(u-x)*(j+.5)/steps,q=z+(v-z)*(j+.5)/steps;
    for(const d of [-.23,.23]){
      const inside=[p-(v-z)*d/length,q+(u-x)*d/length];
      if(!wet(...inside))continue;
      assert(world.blocked(...inside,.25),'Shallow water passable');
      edges++
    }
  }
}
for(let i=l;i<=r;i+=.28)for(let j=n;j<=s;j+=.28){
  const [x,z]=point(i,j);if(!wet(x,z))continue;
  assert(world.blocked(x,z,.25),'Can walk into water '+[x,z]);water++
}
assert(water>5000&&edges>850);
const paths=new Set();
for(const road of world.segments.filter(q=>q.path)){
  for(let t=0;t<road.l;t+=.21){
    const p=world.point(road,0,t-road.l/2);
    const [u,v]=toLocal(p.x,p.z);
    if(u<l-16||u>r+16||v<n-25||v>s+15)continue;
    assert(!world.blocked(p.x,p.z,.3),'Path blocked beside water');
    walk++;
    if(v>=n&&v<=s){if(u<l)paths.add('west');if(u>r)paths.add('east')}
    if(u>=l&&u<=r){if(v<n)paths.add('north');if(v>s)paths.add('south')}
  }
}
assert.equal(paths.size,4);assert(!world.fittings.some(f=>f.kind==='Maths footbridge'));
function look(u,v){const [x,z]=point(u,v);return {x,z}}
const camera=look((l+r)/2,(n+s)/2);
let trees=world.fittings.filter(f=>f.kind==='sweetgum');
assert(trees.length>=6);assert(trees.every(({x,z})=>!wet(x,z)));
function frame(time,hour=14,view=camera){
  G.begin();pond.draw({view,p:look((l+r)/2,n-5),time,hour});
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
console.log({edges,water,walk,trees:trees.length,wetBirds,dryBirds,closest,peak});
