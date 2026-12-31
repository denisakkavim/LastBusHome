// Independent checks of the assembled launcher. Keep topological facts
// separate from the map's adjustable local coordinates.
'use strict';
const assert=require('node:assert/strict');
require('./test-world');
const poi=name=>{const p=atlas.pois.find(o=>o.name===name&&o.area==='Leamington');assert(p,'Missing '+name);return p};
const junction=(...streets)=>world.nodes.find(n=>n.z>0&&streets.every(name=>n.edges.some(e=>e.road.name===name)));
const left=junction('Charlotte Street','Tachbrook Road'),right=junction('Charlotte Street','Brunswick Street');
assert(left&&right,'Charlotte must connect both main roads');
assert(left.x<right.x&&left.z>right.z,'Charlotte rises to the northeast');
assert(junction('Clemens Street','High Street','Bath Street'),'Missing Old Town crossing');
assert(junction('Lower Avenue','High Street','Tachbrook Road','Old Warwick Road'),'Missing station junction');
assert(junction('Claremont Road','Charlotte Street'),'Claremont turn');
const pixo=world.parked[0];assert.equal(pixo.type,'pixo');assert(world.dist(pixo,atlas.pixo)<.01);
let samples=0,connections=0;
function clear(a,b,r,label){
  const n=Math.ceil(world.dist(a,b)/.2);
  for(let i=0;i<=n;i++){
    const t=n?i/n:0,x=a.x+t*(b.x-a.x),z=a.z+t*(b.z-a.z);
    assert(!world.blocked(x,z,r),label+' blocked at '+x+','+z);
    samples++
  }
}
// The previous pin landed in the carriageway of Bury Road. Check the
// pavement and the short walk to it from the Charlotte Street junction.
const tach=poi('Tachbrook Road'),kerb=world.nearestRoad(tach.x,tach.z,false);
assert.equal(kerb.road.road.name,'Tachbrook Road');
assert(kerb.gap>.5&&world.surface(tach.x,tach.z)>0,'Tachbrook pin off pavement');
assert(!world.blocked(tach.x,tach.z,.5),'Obstructed Tachbrook pin');
clear(left,tach,.3,'Charlotte to Tachbrook pin');
function via(start,end,drive,required){
  const path=world.route(poi(start),poi(end),drive),names=[];
  for(let i=1;i<path.length;i++){
    const {road}=path[i-1].edges.find(e=>e.to===path[i]);
    clear(path[i-1],path[i],drive?1:.25,road.name);
    if(drive)assert.notEqual(road.kind,'path');
    if(names.at(-1)!==road.name)names.push(road.name)
  }
  let index=-1;
  for(const name of required){
    index=names.indexOf(name,index+1);
    assert(index!==-1,'Missing '+name+' on '+names.join(' → '))
  }
  connections++
}
for(const drive of [true,false]){
  via('Royal Leamington Spa station','Charlotte Street',drive,['Old Warwick Road','Tachbrook Road','Charlotte Street']);
  via('Sicilian Pizza','The Jet',drive,['High Street','Clemens Street','Brunswick Street']);
  via('The Jet','Tachbrook Road',drive,['Brunswick Street','Charlotte Street']);
  via('Spicy Bites','The Parade',drive,['Clemens Street','Bath Street','Victoria Bridge','The Parade'])
}
for(const [name,street,fx,fz] of [["Kelsey's",'High Street',0,1],['Shades','High Street',0,-1],['Sicilian Pizza','High Street',0,1],['Spicy Bites','Clemens Street',1,0],['The Jet','Brunswick Street',-1,0],['Procaffeinate','Clemens Street',1,0]]){
  const p=poi(name),g=rooms.gates.find(o=>o.name===name);
  assert(g&&p.entry,'Missing door '+name);
  assert(Math.sin(g.yaw)*fx-Math.cos(g.yaw)*fz>.86,'Wrong side of street at '+name);
  assert.equal(world.nearestRoad(p.x,p.z,false).road.road.name,street,name);
  clear(world.nearest(p,false),p,.25,name);
  clear(p,rooms.worldPoint(g,0,-.61),.25,name)
}
for(const s of world.segments.filter(s=>s.road.kind==='bridge'&&s.z>315)){
  for(const k of [-1,1]){
    const p=world.point(s,k*(s.w/2+2.52),0);
    assert(world.blocked(p.x,p.z,.15),'Missing parapet on '+s.road.name);
    clear(world.point(s,k*(s.w/2+1.26),-s.l*.37),world.point(s,k*(s.w/2+1.26),s.l*.37),.25,s.road.name)
  }
}
console.log('South Leam • '+connections+' itineraries, six doors and '+samples+' clear centre-line and approach samples');
