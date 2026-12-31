// Walk the actual Old Town waypoints after the shelters and traffic
// islands have loaded. Dynamic traffic is exercised in the browser runs.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
bus.init(world.nodes,world.route)
cast.init(atlas,world.nodes)
life.init()
const W=world,{dist}=W,legs=W.lowerSpans
const degrees=W.nodes.map(n=>n.edges.length)
const points=new Set(legs.flatMap(e=>[e.a,e.b]))
const local=[...points].map(n=>n.edges.length)
const places=['Victoria Park','Jo’s house',"Vialli's",'Neon',"Kelsey's",'Shades','Bath Street','Old Town','High Street','Sicilian Pizza','Royal Pump Rooms','All Saints Church','Royal Leamington Spa station']
const at=name=>atlas.pois.find(p=>p.name===name)
const along=(a,b,t)=>({x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z)})
let probes=0,walks=0,replans=0
for(const {a,b,len,road} of legs){
  const n=Math.ceil(len/.07)
  for(let j=0;j<=n;j++){
    const q=along(a,b,j/n)
    probes++
    if(W.blocked(q.x,q.z,.45))assert.fail(road.name+' blocked at '+q.x+','+q.z)
    for(const c of W.parked){
      if(Math.abs(q.x-c.x)>6||Math.abs(q.z-c.z)>6)continue
      const {x,z}=rooms.local(c,q),[w,l]=cast.size(c.type)
      assert(Math.abs(x)>w*.5+.45||Math.abs(z)>l*.5+.45,road.name+' parked '+c.type)
    }
  }
}
for(const a of places)for(const b of places)if(a!==b){
  const start=at(a),end=at(b)
  const route=W.footRoute(start,end)
  if(!route.pavement)continue
  walks++
  const chain=[start,...route,end]
  for(let i=1;i<chain.length;i++)assert(W.walkable(chain[i-1],chain[i]),a+' to '+b)
}
assert(walks>=136)
const exposure=[]
for(const [a,b,limit] of [
  ["Vialli's",'Victoria Park',22],['Victoria Park','Jo’s house',30],
  ['Victoria Park','Royal Leamington Spa station',14],
  ['Royal Leamington Spa station','Jo’s house',25],
  ["Kelsey's",'Neon',12],['Neon','Royal Pump Rooms',12],
  ['Royal Pump Rooms','All Saints Church',15],['Neon',"Vialli's",11]
]){
  const start=at(a),end=at(b),route=W.footRoute(start,end)
  assert(route.pavement,a+' to '+b)
  const chain=[start,...route,end]
  let street=0
  for(let i=1;i<chain.length;i++){
    const p=chain[i-1],q=chain[i],d=dist(p,q),n=Math.ceil(d/.1)
    for(let j=1;j<=n;j++){
      const u=along(p,q,j/n)
      if(W.nearestRoad(u.x,u.z,false).gap<0)street+=d/n
    }
    const m=Math.ceil(d/4)
    for(let j=0;j<m;j++){
      const u=along(p,q,j/m)
      if(dist(u,end)>68)assert(W.footRoute(u,end).pavement,'Lost pavement on '+a+' to '+b)
      replans++
    }
  }
  exposure.push(+street.toFixed(1))
  assert(street<limit,a+' to '+b+' spent '+street.toFixed(1)+' m in traffic')
}
assert.deepEqual(W.nodes.map(n=>n.edges.length),degrees,'Changed shared navigation')
assert.deepEqual([...points].map(n=>n.edges.length),local,'Leaked temporary exit')
const S=global.game={ui:{fmt:n=>Math.round(n)+' m'},focus(){return this.p}}
require('../game/atlas-ui')
S.goal=at("Vialli's")
for(const [p,paved] of [[at('Neon'),true],[{x:2.6,z:94},false]]){
  S.p=p;S.path=W.footRoute(p,S.goal)
  assert.equal(S.guide.finalWalk(p,S.goal),!paved)
}
console.log({probes,walks,replans,exposure})
