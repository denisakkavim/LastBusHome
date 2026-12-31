// Independent observations from the Piazza inset. Verify the placement,
// the radar footprint and the actual walk to each threshold separately.
'use strict'
require('./test-world.js')
const assert=require('node:assert/strict')
const {arts,rootes,su,oculus}=atlas.piazzaPlan
function inset({x,z}){
  const [u,v]=atlas.fit.inv(x,z)
  return [(u-588.8)*3/.64,(v-880)*3/.64]
}
const entry=name=>rooms.gates.find(g=>g.name===name)
const places=['Warwick Arts Centre','Students’ Union','The Dirty Duck','The Copper Rooms','SUHQ','Curiositea','Rootes Building','Rootes Grocery Store','The Oculus'].map(entry)
const poi=name=>atlas.pois.find(p=>p.name===name)
const blocks=[arts,rootes,su,oculus,...['concertWing','studioWing','unionWing'].map(t=>atlas.buildings.find(b=>b.type===t))]
const covered=(b,{x,z})=>{
  const ps=b.outline
  let yes=false
  for(let i=0,j=ps.length-1;i<ps.length;j=i++){
    const [u,v]=ps[i],[w,h]=ps[j]
    if((v>z)!==(h>z)&&x<(w-u)*(z-v)/(h-v)+u)yes=!yes
  }
  return yes
}
const near=(b,x,y,tolerance)=>{
  const [u,v]=inset(b)
  assert(Math.hypot(u-x,v-y)<tolerance,b.name+' moved to '+[u,v])
}
// The print has perspective and is partly obscured by labels. These
// tolerances protect the building order and spacing, not exact dimensions.
near(arts,410,325,28)
near(rootes,508,805,25)
near(su,692,495,28)
near(oculus,1004,244,21)
near(blocks[6],676,650,31)
const roofAngle=-Math.atan2(91,112)
for(const b of [su,rootes,oculus]){
  assert(Math.abs(Math.sin(roofAngle-b.yaw))<.1,'Unrotated '+b.name)
}
const [screenX,screenY]=inset(atlas.piazzaArt.screen)
const [meetX,meetY]=inset(poi('The Piazza'))
assert(screenX>meetX&&screenY>meetY,'Screen must be SE of the meeting point')
const doorNames=places.map(g=>g.name)
const west=poi('University Interchange')
let n=0,walks=0
for(const b of blocks){
  assert(b.outline?.length>=6,b.name+' lost its map outline')
  assert(covered(b,b),b.name+' centre missing from map')
  for(const p of [...world.nodes,...atlas.pois,...rooms.gates]){
    assert(!covered(b,p),(p.name||'Node')+' is inside the roof of '+b.name)
  }
}
for(const from of [west,poi('The Piazza'),poi('The Library')])for(const g of places){
  const route=world.route(from,g.pin,false)
  assert(route.length>0,'No route from '+from.name+' to '+g.name)
  const path=[from,...route,g.pin,g]
  for(let j=1;j<path.length;j++){
    const p=path[j-1],q=path[j],length=Math.ceil(world.dist(p,q)*3)
    for(let i=0;i<length;i++){
      const x=p.x+(q.x-p.x)*i/length,z=p.z+(q.z-p.z)*i/length
      assert(!world.blocked(x,z,.253),from.name+' to '+g.name+' obstructed at '+[x,z])
      n++
    }
  }
  walks++
}
console.log(blocks.length+' Piazza footprints, '+doorNames.length+' doors, '+walks+' routes, '+n+' samples')
