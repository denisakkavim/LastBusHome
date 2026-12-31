// node tools/check-leam.js · public routes and the animated Leam layer.
'use strict';
const assert=require('node:assert/strict');
require('./test-world.js');
const core=require('node:fs').readFileSync(__dirname+'/../game/core.js','utf8');
assert(window.leam&&/\bleam(?:\?\.|\.)draw\(S\)/.test(core),'The launcher must load and draw the Leam');
let steps=0;
const path=world.segments.filter(s=>s.path&&s.road.name==='Mill Bridge');
assert(path.length&&path.some(s=>s.a.z<0&&s.b.z>=0),'Missing river crossing');
for(const s of path)for(const side of [-.58,0,.58])for(let k=0;k<=s.l;k+=.15){
  const p=world.point(s,side,k-s.l/2);
  assert(!world.blocked(p.x,p.z,.31),'Walking corridor blocked at '+JSON.stringify(p));
  steps++
}
for(const name of ['Leam Boat Centre','Victoria Colonnade','The Aviary','Bowls pavilion']){
  const b=atlas.buildings.find(b=>b.name===name);
  assert(b&&world.blocked(b.x,b.z,.35),'Missing map footprint or collision at '+name);
  for(let tree of world.trees){
    let x=tree.x-b.x,z=tree.z-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw);
    assert(Math.abs(x*c+z*s)>b.w/2||Math.abs(z*c-x*s)>b.d/2,'Tree growing inside '+name)
  }
}
for(const name of ['Mill Bridge','Leam Boat Centre','Davis Clock Tower']){
  const p=atlas.pois.find(p=>p.name===name);
  assert(p&&world.route(atlas.start,p,false).length&&!world.blocked(p.x,p.z,.6),'Unreachable '+name)
}
// Compile the real nearby cells, including adjoining buildings, at each LOD.
for(const [x,z] of [[121,-18],[-6,1],[211,-98],[-450,-16]]){
  const cells=[...world.cells.values()].filter(c=>Math.hypot(x-c.x,z-c.z)<52);
  for(let lod of [0,1,2]){
    G.begin();
    for(const cell of cells)for(const model of cell.models)model(lod);
    const batches=Object.values(G.end());
    assert(batches.length&&batches.every(a=>a.every(Number.isFinite)),'Static geometry at '+[x,z,lod])
  }
}
function frame(x,z,time=0,hour=12){
  G.begin();leam.draw({view:{x,z},time,hour});
  const batch=G.end();
  for(const values of Object.values(batch))assert(values.length%16===0&&values.every(Number.isFinite),'Invalid geometry');
  return batch
}
// The first two model matrices are the short hand and long hand of the
// front dial. The clockwise angle must advance twelve times as quickly.
const face=(h)=>frame(212,-99,0,h).box;
const noon=face(12),later=face(12.25);
for(const [idx,angle] of [[0,Math.PI/24],[16,Math.PI/2]]){
  assert(Math.abs(later[idx+5]/noon[idx+5]-Math.cos(angle))<.0001,'Clock rate')
}
function wet(x,z,poly){
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    let [a,b]=poly[i],[u,v]=poly[j];
    if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)inside=!inside
  }
  return inside
}
const pond=atlas.water.find(o=>o.name==='Mill Gardens boating pond').points;
let bankSamples=0;
for(let i=0;i<pond.length;i++){
  const [x,z]=pond[i],[u,v]=pond[(i+1)%pond.length],l=Math.hypot(u-x,v-z);
  for(let j=0;j<=100;j++){
    const a=x+(u-x)*j/100,b=z+(v-z)*j/100;
    assert(world.blocked(a-(v-z)*.16/l,b+(u-x)*.16/l,.31),'Unprotected pond edge');
    assert(!world.blocked(a+(v-z)*.86/l,b-(u-x)*.86/l,.31),'Obstructed path around the pond');
    bankSamples++
  }
}
assert(!world.trees.some(p=>wet(p.x,p.z,pond)),'Tree in the pond');
let centres=0;
// At these two cameras all ball instances in the river layer belong
// to swimming swans. Check every part over a whole orbit at each site.
for(let [x,z,name] of [[21,-1,'River Leam'],[137,-89,'Jephson lake']]){
  const poly=atlas.water.find(p=>p.name===name).points;
  const start=frame(x,z).ball,end=frame(x,z,11).ball;
  assert(start?.length>0&&Math.hypot(start[12]-end[12],start[14]-end[14])>1,'Stationary birds');
  for(let t=0;t<=96;t++){
    const data=frame(x,z,t).ball;
    for(let j=0;j<data.length;j+=16){
      assert(wet(data[j+12],data[j+14],poly),'Waterfowl leaving '+name);
      centres++
    }
  }
}
assert.notDeepEqual(frame(105,2,0).box,frame(105,2,2).box,'Moored hulls frozen');
assert.notDeepEqual(frame(184,-12,0).ball,frame(184,-12,2).ball,'Pedalos frozen');
assert.deepEqual(frame(-1000,-4400),{},'Leam animations drawn on campus');
console.log({steps,centres,bankSamples,clock:'12:00 and 12:15',boats:'moving',issues:0});
