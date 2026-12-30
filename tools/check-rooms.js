'use strict';
require('./test-world.js');
const assert=require('node:assert/strict');
const issues=[];let spots=0,total=0,steps=0;
for(const a of rooms.all){
  G.begin();a.draw(0);a.animate?.(18);
  for(const data of Object.values(G.end())){
    assert(data.every(Number.isFinite),a.name+' invalid transform');total+=data.length/16
  }
  const visited=new Set(),todo=[[Math.round(a.doors[0]*4),5]],points=[];
  // Quarter-metre flood from the foot of the entrance with the player's capsule.
  for(let i=0;i<todo.length;i++){
    let [x,z]=todo[i];const key=x*10000+z;
    if(visited.has(key)||z<1||z>a.d*4||Math.abs(x)>a.w*2)continue;
    visited.add(key);const p=rooms.worldPoint(a,x/4,z/4);
    if(rooms.wall(a,p.x,p.z,.25))continue;
    points.push({x:x/4,z:z/4});steps++;
    todo.push([x+1,z],[x-1,z],[x,z+1],[x,z-1])
  }
  for(let o of a.spots){
    spots++;
    if(!points.some(p=>world.dist(p,o)<2.65&&a.spots.every(b=>b===o||world.dist(p,o)<world.dist(p,b))))issues.push([a.name,'unreachable',o.title])
  }
  for(let g of rooms.gates.filter(g=>g.room===a)){
    for(let i=-1.9;i<-.95;i+=.12){
      const p=rooms.worldPoint(g,0,i);
      if(world.blocked(p.x,p.z,.25)){issues.push([g.name,'blocked entrance',p]);break}
    }
    assert(g.pin.entry&&world.route(atlas.start,g.pin,false).length,'Unroutable '+g.name)
  }
}
console.log({rooms:rooms.all.length,doors:rooms.gates.length,spots,steps,total,labels:G.labels.length});
assert.deepStrictEqual(issues,[]);
