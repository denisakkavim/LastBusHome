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
function outward(b,d){
  return [b.x+(b.d/2+d)*Math.sin(b.yaw), b.z-(b.d/2+d)*Math.cos(b.yaw)]
}
assert(Math.cos(slate.yaw)>.6&&inside(...outward(slate,7)),'Glass wall faces north over the water')
{
  const b=site('Heronbank') // Other blocks return around the court.
  assert(Math.sin(b.yaw)<-.35&&Math.cos(b.yaw)>.35,'Heronbank must face northwest')
  assert(Array.from({length:70},(_,i)=>inside(...outward(b,i))).some(Boolean),'Heronbank faces the lake')
}
for(const hall of atlas.buildings.filter(b=>['Heronbank','Lakeside','The Slate'].includes(b.name))){
  for(let i=0;i<4;i++)for(let j=-10;j<=10;j++){
    const k=i<2?1:-1,u=hall.w/2*(i%2?k:j/10),v=hall.d/2*(i%2?j/10:k)
    assert(!inside(hall.x+u*Math.cos(hall.yaw)-v*Math.sin(hall.yaw),hall.z+u*Math.sin(hall.yaw)+v*Math.cos(hall.yaw)),hall.name+' footprint crosses the water')
  }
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
const paths=new Set(['Lakeside Walk','Lakeside Court','Lakeside terrace','Lakeside reception','Sherbourne Walk','Sherbourne Green','Sherbourne Court','Heron Walk','Heronbank'])
const bridge='Heron footbridge',jetty='Lake jetty'
const crossed=new Set()
if(atlas.fit){
  paths.add(bridge);paths.add(jetty)
  assert(inside(...atlas.fit.p(470,829)),'The fountain needs to be in the lake')
  for(const name of [bridge,jetty]){
    const r=atlas.roads.find(r=>r.name===name)
    assert(r,'Missing '+name)
    const [x0,z0]=r.points[0],[x1,z1]=r.points[r.points.length-1]
    const d=Math.hypot(x1-x0,z1-z0),u=(x1-x0)/d,v=(z1-z0)/d
    for(const t of world.trees){
      const x=t.x-x0,z=t.z-z0
      assert(Math.abs(x*v-z*u)>r.width/2+.19||Math.abs(x*u+z*v-d/2)>d/2+.4,'Tree growing through '+name)
    }
  }
  const rails=world.fittings.filter(f=>f.kind==='lake handrail')
  assert.equal(rails.length,5,'Both bridge rails and all three edges of the platform')
  for(const f of rails)assert(world.blocked(f.x,f.z,.19),'Missing collision at lake railing')
}
const present=new Set()
for(const s of world.segments){
  if(!s.path||s.x>0||!paths.has(s.road.name))continue
  present.add(s.road.name)
  for(let v=-s.l/2;v<s.l/2;v+=.23){
    for(const u of [-.62,0,.62]){
      const p=world.point(s,u,v)
      if(inside(p.x,p.z)){
        assert(s.road.name===bridge||s.road.name===jetty,s.road.name+' crosses the lake')
        crossed.add(s.road.name)
      }
      assert(!world.blocked(p.x,p.z,.28),s.road.name+' is obstructed near '+[p.x.toFixed(1),p.z.toFixed(1)])
      count++
    }
  }
}
assert.deepEqual(present,paths,'Missing west campus paths')
if(atlas.fit)assert.deepEqual(crossed,new Set([bridge,jetty]),'Wooden spans should be over water')
assert(count>10000,'Missing lake loop')
assert(world.fittings.some(f=>f.kind==='lake seat'&&world.blocked(f.x,f.z,.18)),'Check bench installation')
console.log('West campus · three hall approaches and',count,'clear path samples,',crossed.size,'timber crossings')
