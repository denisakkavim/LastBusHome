// node tools/check-claycroft.js [--walk] · Brook crossings and the walk for milk.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const W=world,{p}=atlas.fit
const at=(x,y)=>{const [a,b]=p(x,y);return {x:a,z:b}}
const test=(point,r=.32)=>assert(!W.blocked(point.x,point.z,r),'Obstruction at '+JSON.stringify(point))
const isSolid=point=>assert(W.blocked(point.x,point.z,.089),'Missing collision at '+JSON.stringify(point))
let probes=0
for(const [x,y,yaw] of [[880.2,656,0],[868.4,701.8,-Math.atan2(2,14)]]){
  const centre={...at(x,y),yaw}
  for(let u=-3.91;u<=3.91;u+=.083)for(let v=-1.25;v<1.28;v+=.25){
    const point=rooms.worldPoint(centre,u,v)
    test(point)
    assert(W.surface(point.x,point.z)>=.03,'Wet feet on deck')
    probes++
  }
  for(const s of [-1,1])isSolid(rooms.worldPoint(centre,0,1.83*s))
}
const island={...at(952,515),yaw:-.195}
for(const s of [-1,1])isSolid(rooms.worldPoint({...island,yaw:s<0?-Math.atan2(5,17):-Math.atan2(5,43)},s*2.25,0))
for(let u=-1.42;u<=1.42;u+=.14)for(let z=-6.1;z<6.1;z+=.12){
  test(rooms.worldPoint(island,u,z))
  probes++
}
const sign=W.fittings.filter(o=>o.kind==='Claycroft directions')
assert(sign.length===3)
for(const f of [...sign,...W.fittings.filter(o=>o.kind==='Stray trolley'||o.kind==='Claycroft tree'||o.kind==='Claycroft lamp')])isSolid(f)
assert(W.fittings.some(o=>o.kind==='Stray trolley'))
const halls=atlas.pois.find(o=>o.name==='Claycroft')
const shop=atlas.cannon.pin
const gate=atlas.buildings.find(o=>o.name==='Lynchgate Car Park')
isSolid(gate)
for(let lod=0;lod<3;lod++){
  G.begin();building(gate,lod)
  for(const group of Object.values(G.end()))assert(group.every(Number.isFinite),'Invalid parking screen')
}
const source=at(895,546),end=at(866,656)
const route=W.route(source,end,true)
assert(route.length>1&&route.every(q=>q.edges.some(e=>e.road.name==='Lynchgate Link')))
const testRoutes=[[halls,shop],[shop,halls],[source,halls],[end,shop],[end,halls],[halls,atlas.stops.find(s=>s.name==='Cannon Park')]]
for(const [a,b] of testRoutes){
  const walk=W.route(a,b,false)
  assert(walk.length>1)
  for(let i=1;i<walk.length;i++){
    const p0=walk[i-1],p1=walk[i],n=Math.ceil(W.dist(p0,p1)*10)
    for(let j=0;j<=n;j++){
      test({x:p0.x+(p1.x-p0.x)*j/n,z:p0.z+(p1.z-p0.z)*j/n})
      probes++
    }
  }
}
console.log(probes+' samples on two bridges, the refuge and six public walks')
if(process.argv.includes('--walk')){
  const slots=new Map()
  global.localStorage={getItem:k=>slots.get(k)??null,setItem:(k,v)=>slots.set(k,v)}
  global.location={search:'?test=1&title'}
  global.addEventListener=()=>{}
  for(const module of ['core','ui','story','atlas-ui','save','hire'])require('../game/'+module)
  const S=game
  cast.init(atlas,W.nodes);bus.init(W.nodes,W.route);life.init()
  S.story.init();S.update(.001);S.story.resume();S.update(.001)
  assert(S.fastTravel(halls))
  let ticks=0
  for(const dest of [shop,halls]){
    const nodes=W.route(S.p,dest,false)
    for(const q of nodes){
      const max=Math.ceil(W.dist(S.p,q)*15+300)
      S.keys.add('KeyW')
      for(let step=0;step<max&&W.dist(S.p,q)>.127;step++){
        S.yaw=Math.atan2(q.x-S.p.x,S.p.z-q.z)
        S.update(1/30)
        ticks++
      }
      S.keys.clear();S.update(1/30)
      assert(W.dist(S.p,q)<.14,'Stuck at '+S.p.x+', '+S.p.z+' walking to '+q.x+', '+q.z)
    }
    assert.equal(S.nearDoor?.name,dest.name)
    S.use();S.update(1/30)
    assert.equal(S.room?.name,dest.name)
    S.use();S.update(1/30)
    assert(!S.room)
  }
  console.log('From Claycroft, through the shop doors and home again in '+ticks+' forward steps')
}
