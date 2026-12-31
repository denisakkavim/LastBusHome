// node tools/check-retail-fit.js · two maps, three shops, four bus directions.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {fit,cannon,petrol}=atlas
const {b,aldi,pin}=cannon
const {x,z,shop}=petrol
function anchor(o,u,v,r){
  const [a,b]=fit.inv(o.x,o.z)
  assert(Math.hypot(a-u,b-v)<=r,o.name+' outside the survey region')
}
anchor(b,973,416,14)
anchor(aldi,976,289,25)
anchor(shop,913,504,8)
anchor(atlas.buildings.find(o=>o.name==='Lynchgate Car Park'),856,630,12)
const argent=atlas.buildings.find(o=>o.name==='Argent Court')
const stop=atlas.stops.find(o=>o.name==='Cannon Park')
const clay=atlas.pois.find(o=>o.name==='Claycroft')
assert(argent.x<shop.x&&shop.x<pin.x&&pin.x<b.x,'Front and back of the arcade reversed')
assert(aldi.z<b.z&&b.z<shop.z&&shop.z<stop.z&&stop.z<clay.z,'South approach reversed')
const island=(name,u,v)=>{
  const r=atlas.roads.find(o=>o.name===name+' roundabout')
  const [a,b]=r.points
  assert.deepEqual(a,r.points.at(-1))
  const half=r.points[(r.points.length-1)/2]
  anchor({name,x:(a[0]+half[0])/2,z:(a[1]+half[1])/2},u,v,9)
  assert(b[1]>a[1],name+' traffic must circulate clockwise')
}
island('Lynchgate',893,530)
island('Kirby Corner',922,269)
island('Charter Avenue',957,214)
island('De Montfort Way',1005,509)
const [cx,cz]=fit.p(952,515)
for(const car of world.parked)assert(Math.hypot(car.x-cx,car.z-cz)>20,'Kerbside vehicle at the refuge')
let probes=0
const blocked=(u,v,r=.25)=>world.blocked(x+u,z+v,r)
assert(world.blocked(shop.x,shop.z,.25),'Kiosk has no wall')
assert(blocked(-17.6,-3.7),'Missing price board')
for(const u of [-8.62,0,8.62])for(const v of [-4.62,-3.31,0,3.31,4.62]){
  assert(blocked(u,v),'Missing obstacle in pump bank')
}
for(const hand of [-1,1]){
  for(let j=-30;j<=28;j+=.1){
    assert(!blocked(hand*12.91,j,1.13),'Station through lane obstructed')
    probes++
    if(j<12){
      assert(!blocked(hand*4.31,j,1.13),'Station inner lane obstructed')
      probes++
    }
  }
  // Curve off the inside lane between the end bollard and the kiosk.
  for(let j=0;j<=100;j++){
    const t=j/100
    const u=4.31+8.6*t*t*(3-2*t)
    assert(!blocked(hand*u,6.65+7.91*t,1.13),'No route past payment window')
    probes++
  }
}
console.log('Lynchgate · four islands, four pump lanes and both turns ·',probes,'clear probes')
// A parked car beyond the new island once displaced a returning 11 by
// nearly a metre. Check the shifted running line on both sides of the road.
bus.init(world.nodes,world.route)
cast.init(atlas,world.nodes)
let swept=0
for(const {stops} of atlas.lines)for(const line of [stops,[...stops].reverse()]){
  const service=bus.call(bus.platforms.find(o=>o.name===line[0]),line.at(-1))
  assert(service&&service.run.points.length>1)
  for(const pt of service.run.points){
    assert(!world.blocked(pt.x,pt.z,1.26),line[0]+' bus unsafe at '+pt.x+', '+pt.z)
    swept++
  }
}
console.log('Both U1 and 11 running lines ·',swept,'clear bus points')
