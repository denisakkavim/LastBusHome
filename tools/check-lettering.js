// Run the whole walk on one atlas. Checking buildings and rooms in separate
// processes can miss a shop losing its name late in an exploration session.
'use strict';
const assert=require('node:assert/strict');
require('./test-world');
global.location={search:'?test'};
require('../game/core');
cast.init(atlas,world.nodes);
bus.init(world.nodes,world.route);
life.init();

let signs=0,panels=0;
function check(where,draw){
  const requested=G.labelRequests,seen=signs;
  G.begin();draw();
  const {sign}=G.end();
  if(!sign)return assert.equal(G.labelRequests,requested,'Lost all signs at '+where);
  for(let i=15;i<sign.length;i+=16){
    // G.sign records a plain panel if it cannot allocate a lettering slot.
    const packed=sign[i],index=Math.floor(packed/32);
    // A non-lettered panel can be wood, glass or plain. Look for the
    // sign material, then reconcile the count with actual G.sign calls.
    if(packed%32!==18){panels++;continue}
    assert(G.labels[index]&&index<G.labelCapacity,where+' has an invalid lettering index '+index);
    signs++
  }
  assert.equal(signs-seen,G.labelRequests-requested,where+' lost lettering after '+G.labels.length+' labels');
}
for(const level of [0,1,2])for(const cell of world.cells.values()){
  check('Cell '+cell.x+', '+cell.z,()=>{for(const draw of cell.models)draw(level)})
}
const outdoors=G.labels.length;
for(const room of rooms.all){
  check(room.name,()=>{room.draw(0);room.animate?.(18)})
}
const indoors=G.labels.length-outdoors;
for(const vehicle of [...world.parked,...bus.cars]){
  check(vehicle.type+' at '+vehicle.x+', '+vehicle.z,()=>cast.car(vehicle,0))
}
const view=rooms.worldPoint(atlas.piazzaArt.rootes,0,-19.5),before=signs;
for(let i=0;i<112;i++)check('Big Screen',()=>piazza.draw({view,time:i/4}));
assert(panels>0,'Missing architectural panels');
assert(signs>before,'Missing Big Screen lettering');
assert(signs>0&&outdoors>0&&indoors>0,'Missing outdoor or interior lettering');
console.log(signs+' labelled surfaces, '+outdoors+' outdoor and '+indoors+' additional indoor labels.');
console.log(G.labels.length+' of '+G.labelCapacity+' slots used including vehicles and the Big Screen.');
// Exercise packed float32 IDs through all four layers, including the last
// valid entry, one deliberate overflow and a lookup after the atlas fills.
function sample(i){
  G.begin();
  G.sign(0,1,0,1,1,'Test plate '+i,0,0xffffff);
  return G.end().sign[15]
}
const first=G.labels.length;
for(let i=first;i<G.labelCapacity;i++)assert.equal(sample(i),32*i+18);
assert.equal(sample(G.labelCapacity),0,'Overwriting a previously used tile');
assert.equal(sample(first),32*first+18,'Lost a cached label');

assert.throws(()=>check('overflow',()=>G.sign(0,1,0,1,1,'overflow check',0,0xffffff)),/lost lettering/);
