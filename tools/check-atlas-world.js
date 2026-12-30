// Run against the actual world compiler, including its collision shapes,
// nearest-node snapping, generated trees and motorway cost preference.
'use strict';
global.window=global;
for(const f of ['geometry','atlas','buildings','town','campus','venues'])require('../game/'+f+'.js');
require('../game/geometry.js');
require('../game/world.js');
require('../game/details.js');
const problems=[];
function issue(...args){problems.push(args)}
for(const p of atlas.pois) {
  const n=world.nearest(p,false), d=world.dist(p,n);
  const route=world.route(atlas.start,p,false);
  if(!route.length||world.blocked(p.x,p.z,.6))issue('Bad point',p.name,route.length?'blocked':'disconnected');
  for(let i=0;i<d;i++){
    if(world.blocked(p.x+(n.x-p.x)*i/d,p.z+(n.z-p.z)*i/d,.35)){
      issue('Last leg obstructed',p.name);break;
    }
  }
  if(d>45)issue('Long walk from last node',p.name,d.toFixed(1),n.x,n.z);
}
let samples=0;
for(const s of world.segments){
  if(s.rail)continue;
  for(const dir of s.path||s.road.kind==='roundabout'?[0]:[-1,1]){
    for(let u=0;u<s.l;u++){
      const p=world.point(s,dir*s.w*.25,u-s.l*.5);
      samples++;
      if(world.blocked(p.x,p.z,s.path?.35:1)){
        issue('Obstructed',s.road.name,dir,Math.round(p.x),Math.round(p.z));break;
      }
    }
  }
}
for(const l of atlas.lines)for(const stops of [l.stops,l.stops.slice().reverse()]){
  let prev=null,total=0;
  for(let i=1;i<stops.length;i++){
    const nodes=world.route(...stops.slice(i-1,i+1).map(name=>atlas.stops.find(s=>s.name===name)),true);
    if(prev===nodes[1]||!nodes.length)issue('Missing route or immediate U-turn',l.name,stops[i-1],stops[i]);
    prev=nodes.at(-2);
    total+=nodes.slice(1).reduce((v,n,j)=>v+world.dist(nodes[j],n),0);
  }
  console.log('Graph',l.name,stops[0],'to',stops.at(-1),Math.round(total),'m');
}
console.log({samples,pois:atlas.pois.length,fields:atlas.fields.length,trees:world.trees.length,issues:problems.length});
if(problems.length){for(const err of problems.slice(0,20))console.error(...err);process.exitCode=1}
