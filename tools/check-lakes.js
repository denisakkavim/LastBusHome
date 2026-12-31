// Bearings against Warwick's plan plus unsnapped shoreline checks. The normal
// collision helper permits paths to cross water, so also test the raw polygon.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {points:bank}=atlas.water.find(w=>w.name==='Lakeside')
function inside(x,z){
  let wet=false
  for(let j=0;j<bank.length;j++){
    const [u,v]=bank[j],[a,b]=bank[(j+1)%bank.length]
    if((z>v)!==(z>b)&&x<u+(z-v)*(a-u)/(b-v))wet=!wet
  }
  return wet
}
function site(name){return atlas.buildings.find(b=>b.name===name)}
function pin(name){return atlas.pois.find(p=>p.name===name)}
const slate=site('The Slate')
assert(site('Scarman').z<slate.z&&slate.z<site('Radcliffe').z,'Conference centres north to south')
assert(inside(slate.x,slate.z-slate.d/2-7),'Glass wall faces north over the water')
for(const b of atlas.buildings.filter(b=>b.name==='Heronbank')){
  assert(inside(b.x-34,b.z-34),'Heronbank is on the southeast side of the lake')
}
for(const name of ['Heronbank','Lakeside','Sherbourne']){
  const p=pin(name)
  assert(p.entry&&world.route(pin('The Piazza'),p,false).length,'Missing open hall '+name)
  const n=world.nearest(p,false),d=world.dist(p,n)
  assert(d<13,name+' has no nearby path')
  for(let t=0;t<1;t+=.02)assert(!world.blocked(p.x+(n.x-p.x)*t,p.z+(n.z-p.z)*t,.29),name+' entrance blocked')
}
for(const name of ['Campus lakes','Heronbank','Lakeside']){
  assert(world.route(pin('Sherbourne'),pin(name),false).length,'No path to '+name)
}
let count=0
for(const s of world.segments){
  if(s.x> -1300||s.x< -1590||s.z> -4250||s.z< -4550||!s.path)continue
  for(let v=-s.l/2;v<s.l/2;v+=.23){
    for(const u of [-.62,0,.62]){
      const p=world.point(s,u,v)
      assert(!inside(p.x,p.z),s.road.name+' crosses the lake')
      assert(!world.blocked(p.x,p.z,.28),s.road.name+' is obstructed')
      count++
    }
  }
}
assert(count>10000,'Missing lake loop')
assert(world.fittings.some(f=>f.kind==='lake seat'&&world.blocked(f.x,f.z,.18)),'Check bench installation')
console.log('West campus · three hall approaches and',count,'path samples clear of water and fixtures')
