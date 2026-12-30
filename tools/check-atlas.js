// node tools/check-atlas.js · pure data checks, no GL context
'use strict';
const assert = require('node:assert/strict');
global.window = global;
for(const f of ['geometry','atlas','buildings','town','campus','venues'])require('../game/'+f+'.js');
const {buildings,roads,stops,signals,pois,lines} = window.atlas;
const pkey=p=>p.join(','), same=(p,q)=>p[0]===q[0]&&p[1]===q[1];
const modes=['street','path','bridge','roundabout','motorway','rural','rail'];
const vector=([x,z],[u,v])=>[u-x,v-z], dot=([x,z],[u,v])=>x*u+z*v;
const turn=([x,z])=>[-z,x], proj=(poly,a)=>poly.map(p=>dot(p,a));
function overlap(a,b){
  for(const p of [a,b]) {
    for (let i=0;i<2;i++){
      const axis=turn(vector(p[i],p[i+1]));
      const aa=proj(a,axis), bb=proj(b,axis);
      if(Math.max(...aa)<=Math.min(...bb)+.001||Math.max(...bb)<=Math.min(...aa)+.001) return false;
    }
  }
  return true;
}
const square=([x,z],w,d,yaw)=>{
  const c=Math.cos(yaw)*.5,s=Math.sin(yaw)*.5;
  return [[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>[x+a*c-b*s,z+a*s+b*c]);
};
const blocks = buildings.map(({x,z,w,d,yaw,name,type})=>{
  assert(w>0&&d>0, 'Invalid building '+type+' '+x+','+z);
  return {desc:(name||type)+'('+x+', '+z+')',x,z,r:Math.hypot(w,d)*.5,poly:square([x,z],w,d,yaw)};
});
let issues=0;
function report(...args){if(++issues<=35) console.error(...args)}
for(const [i,b] of blocks.entries()){
  for(let j=0;j<i;j++){
    const a=blocks[j];
    if(Math.abs(b.x-a.x)>b.r+a.r||Math.abs(b.z-a.z)>b.r+a.r)continue;
    if(overlap(b.poly,a.poly)) report('Two plots overlap',b.desc,a.desc);
  }
}
const graph=new Map(), all=new Map();
function add(dict,a,b){
  if(!dict.has(a))dict.set(a,new Set());
  dict.get(a).add(b);
}
for(const {name,width,kind,points} of roads){
  assert(modes.includes(kind),kind);
  assert(width>0&&points.length>=2,name);
  for(let i=1;i<points.length;i++){
    const a=points[i-1], b=points[i], [x,z]=a, [u,v]=b;
    assert(!same(a,b)&&[x,z,u,v].every(Number.isFinite), name+' zero or invalid segment');
    if(kind!=='rail') {
      for (const dict of kind==='path'?[all]:[all,graph]){
        add(dict,pkey(a),pkey(b));
        if(kind!=='roundabout')add(dict,pkey(b),pkey(a));
      }
    }
    const r=width*.5;
    const polygon=square([(x+u)*.5,(z+v)*.5],width,Math.hypot(u-x,v-z),Math.atan2(x-u,v-z));
    for(const block of blocks){
      if(block.x+block.r<Math.min(x,u)-r||block.x-block.r>Math.max(x,u)+r||block.z+block.r<Math.min(z,v)-r||block.z-block.r>Math.max(z,v)+r)continue;
      if(overlap(block.poly,polygon)) report('Road enters plot',name,block.desc);
    }
  }
}
for(const [name,dict] of [['driving',graph],['walking',all]]){
  const visited=new Set(['-72,-129']);
  for(const at of visited) for(const next of dict.get(at)||[])visited.add(next);
  if(visited.size!==dict.size)report('Disconnected '+name+' nodes', [...dict.keys()].filter(x=>!visited.has(x)).slice(0,15));
}
for (const at of signals)assert(graph.has(pkey(at)),'Bad signal '+at);
for (const {name,x,z} of stops) assert(graph.has(pkey([x,z])),'Bad stop '+name);
assert.equal(new Set(stops.map(s=>s.name)).size,stops.length,'Duplicate stops');
for (const line of lines)for(const name of line.stops)assert(stops.some(s=>s.name===name),'No stop '+name);
for(const {name,x,z} of pois){
  for(const block of blocks)if(Math.hypot(block.x-x,block.z-z)<block.r+1&&overlap(square([x,z],1,1,0),block.poly))report('POI inside plot',name,block.desc);
}
console.log({roads:roads.length,plots:buildings.length,drivingNodes:graph.size,walkingNodes:all.size,stops:stops.length,lines:lines.length,pois:pois.length,issues});
if(issues>0)process.exitCode=1;

// A crossing without a shared vertex would leave walkers or drivers unable to turn.
function cross(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);}
const segments=[];
for(const {name,points,kind} of roads){
  if(kind==='rail')continue;
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i];
    for(const {c,d,other} of segments){
      assert(!(cross(a,b,c)*cross(a,b,d)<-.01&&cross(c,d,a)*cross(c,d,b)<-.01),'Missing turn at '+name+' / '+other);
    }
    segments.push({c:a,d:b,other:name});
  }
}
for(const {name} of stops)assert(lines.some(l=>l.stops.includes(name)),'Unserved stop '+name);
