// node tools/check-cannon.js. Check all approaches, doors, fixtures and return journeys.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {at,b,pin,aldi,draw}=atlas.cannon
const mall=rooms.all.find(o=>o.name===pin.name)
assert.equal(rooms.gates.filter(o=>o.name===pin.name).length,1)
assert(pin.entry&&pin.aliases.includes('Tesco')&&pin.aliases.includes('Wilko'))
assert(mall&&mall.w===b.w&&mall.d===b.d&&mall.yaw===b.yaw)
assert(aldi.z<b.z-b.w/2)
const stand=world.fittings.find(o=>o.kind==='cycle hoop'&&world.dist(aldi,o)<30)
assert(stand&&rooms.local(aldi,stand).z< -aldi.d/2,'Aldi must face its own cycle stands and parking')
const [x,z]=at(0,-1.21)
assert(world.dist(mall,{x,z})<.001,'Mismatched door')
const platform=atlas.stops.find(o=>o.name==='Cannon Park')
const north=atlas.roads.find(r=>r.name==='Shultern Lane footway')
assert(north?.points.length>1,'No access from Shultern Lane')
const [nx,nz]=north.points.at(-1)
const aldiWalk={name:'Shultern Lane',x:nx,z:nz}
assert(world.dist(aldi,aldiWalk)<30&&rooms.local(aldi,aldiWalk).z< -aldi.d/2,'Aldi path should reach the front')
const [X,Y]=atlas.fit.inv(b.x,b.z)
assert(Math.hypot(X-973,Y-416)<15,'Cannon Park outside the interpreted 2017 site')
assert(pin.x<b.x-b.d/2&&Math.abs(pin.z-b.z)<8,'Shop doors must face the western forecourt')
assert(platform.z>b.z+b.w/2,'Stop should be on the south approach')
for(const kind of ['north','end','delivery']){
  const lot=atlas.buildings.find(o=>o.type==='cannonRange'&&o.range===kind)
  assert(lot&&world.blocked(lot.x,lot.z,.3),'Missing collision in '+kind+' wing')
}
let samples=0
function path(from,to){
  const nodes=world.route(from,to,false)
  assert(nodes.length>1)
  let m=0
  for(let i=1;i<nodes.length;i++){
    const a=nodes[i-1],b=nodes[i],l=world.dist(a,b)
    m+=l
    for(let j=0;j<=l;j+=.15){
      const x=a.x+(b.x-a.x)*j/l,z=a.z+(b.z-a.z)*j/l
      assert(!world.blocked(x,z,.29),'Blocked approach from '+from.name+' at '+x+', '+z)
      samples++
    }
  }
  return Math.round(m)
}
for(let from of [platform,atlas.pois.find(o=>o.name==='Claycroft'),aldiWalk]){
  const m=path(from,pin)
  assert.equal(path(pin,from),m)
  console.log(from.name+' to '+pin.name+' and back · '+m+' m each way on the game paths')
}
for(let v=-14;v< -1;v+=.1)for(let u of [-.54,0,.54]){
  assert(!world.blocked(...at(u,v),.31),'Door obstructed')
  samples++
}
for(const [k,count] of [['canopy column',6],['cycle hoop',4],['memorial',1],['entrance marker',2],['shop directions',3],['trolley return',5]]){
  const fittings=world.fittings.filter(o=>o.kind===k&&world.dist(b,o)<200)
  assert.equal(fittings.length,count,k)
  for(const p of fittings)assert(world.blocked(p.x,p.z,.1),k)
}
function shoppers(hour){
  G.begin()
  draw({p:pin,hour})
  const meshes=Object.values(G.end())
  for(const m of meshes)assert(m.every(Number.isFinite),'Invalid shopper transform')
  return meshes.reduce((n,m)=>n+m.length/16,0)
}
assert(shoppers(1)===0&&shoppers(8)>0&&shoppers(14)>shoppers(8))
console.log(samples+' approach probes, threshold, northern supermarket, signs, canopy, trolley returns and shopper hours passed.')
