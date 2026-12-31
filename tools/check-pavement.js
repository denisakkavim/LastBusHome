// Regression on the actual pedestrian graph between the Interchange and Maths.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const at=(u,v)=>{const [x,z]=atlas.academic.point(u,v);return {x,z}}
const poi=name=>atlas.pois.find(p=>p.name===name)
const interchange=poi('University Interchange')
const corner=at(-157.5,192-16.5/68),kerb=at(-157.5,136),road=at(-152,136)
const same=(p,q)=>world.dist(p,q)<.001
let walks=0,samples=0
for(const name of ['Mathematics','Computer Science','International Digital Laboratory','Maths Pond']){
  const goal=poi(name)
  for(const [a,b] of [[interchange,goal],[goal,interchange]]){
    const nodes=world.footRoute(a,b)
    const seq=a===goal?nodes.reverse():nodes
    const turn=seq.findIndex(n=>same(n,corner))
    assert(turn>0&&same(seq[turn+1],kerb)&&same(seq[turn+2],road),'Wrong crossing for '+name)
    for(let j=1;j<seq.length;j++){
      const p=seq[j-1],q=seq[j],e=p.edges?.find(o=>o.to===q)
      assert(e?.road.kind==='path','Routed along a lane towards '+name)
      assert(q.edges.some(x=>x.to===p&&x.len===e.len),'Missing return from '+name)
      assert(world.walkable(p,q),'Obstacle on the way to '+name)
    }
    walks++
  }
}
// Keep the approach clear of the postbox even just off centre. Sample
// frequently enough to catch the grass seam by the angled Social Sciences path.
for(let i=0;i<=1100;i++){
  const v=136.75+i*.05,p=at(-157.5,v)
  assert(!world.blocked(p.x,p.z,.44),'Furniture on the walking line')
  assert(world.surface(p.x,p.z)>.025,'Pavement gap')
  assert(world.nearestRoad(p.x,p.z,false).gap>1.95,'Foot route in traffic')
  samples++
}
for(const p of [corner,kerb]){
  const n=world.nearest(p,false)
  assert(same(n,p)&&n.edges.every(e=>e.road.kind==='path'),'Bad foot crossing')
  assert(!same(world.nearest(p,true),p),'Drive graph linked to pavement')
}
assert.deepEqual(world.route(at(-152,192),road,true).map(n=>[n.x,n.z]),[atlas.academic.point(-152,192),atlas.academic.point(-152,136)])
console.log({walks,samples})
// The first upcoming turn must survive the next guide refresh. Facing
// backwards while looking around must not alter that turn's handedness.
const S=global.game={ui:{fmt:n=>Math.round(n)+' m'},focus(){return this.p}}
require('../game/atlas-ui')
const cue=(p,goal,yaw)=>{
  S.p=p;S.goal=goal;S.yaw=yaw;S.path=world.footRoute(p,goal)
  return S.guide.directions()
}
for(const [u,v,d,arrow] of [[-220,189,63,'↰'],[-200,190,43,'↰'],[-175,191,18,'↰'],[-157.5,165,29,'↱'],[-157.5,142,6,'↱']]){
  for(const yaw of [-.71,.87,2.435,-2.28]){
    const text=cue(at(u,v),poi('Mathematics'),yaw)
    assert(text.includes(arrow+'  '+d+' m · University Road'),text)
  }
}
