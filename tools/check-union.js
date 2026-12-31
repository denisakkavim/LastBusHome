// The Atrium and club each have a stair. Simply flooding one plan per
// storey would miss the fact that the upstairs club is a separate island.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {room:a,floors,select,stairs,lift}=unionInterior
const S=global.game={p:{y:.12},keys:new Set(),room:a,say(){},discovered:[]}
const gates=rooms.gates.filter(g=>g.room===a)
assert.deepEqual(gates.map(g=>g.name),['Students’ Union','The Copper Rooms','The Dirty Duck','Curiositea'])
assert.equal(stairs.length,2)
const found=new Set(),zones=new Set(),seen=new Set(),reached=new Set()
const pack=(x,z,l)=>((x+110)*240+z)*2+l, todo=[[56,5,0,.12]]
let n=0
for(let i=0;i<todo.length;i++){
  const [x,z,l,h]=todo[i]
  const key=pack(x,z,l)
  if(seen.has(key)||z<1||z>223||Math.abs(x)>103)continue
  select(l)
  const p=rooms.worldPoint(a,x/4,z/4)
  Object.assign(S.p,p,{y:h})
  if(rooms.wall(a,p.x,p.z,.25))continue
  const y=rooms.walk(S,true)
  if(Math.abs(y-h)>.17)continue
  seen.add(key);n++
  reached.add(pack(x,z,a.deck))
  if(S.zone)zones.add(S.zone.name)
  if(S.spot&&!S.nearDoor)found.add(S.spot)
  for(const [u,v] of [[0,1],[0,-1],[-1,0],[1,0]])todo.push([x+u,z+v,a.deck,y])
}
const spots=floors.flatMap(d=>d.spots)
assert.deepEqual(spots.filter(s=>!found.has(s)).map(s=>s.title),[],'No reachable activation point')
for(const label of ['The Atrium','Curiositea','Terrace Bar','The Dirty Duck','The Copper Rooms','Bar Rouge','Copper Rooms 2'])assert(zones.has(label),label)
for(const g of gates){
  S.room=null;S.nearDoor=g;S.first=g.level===1
  rooms.use(S);assert.equal(S.room,a)
  const q=rooms.local(a,S.p)
  assert.equal(a.deck,g.level)
  assert(reached.has(pack(Math.round(q.x*4),Math.round(q.z*4),a.deck)),'Unreachable '+g.name)
  rooms.walk(S,false);assert.equal(S.nearDoor?.name,g.name)
  rooms.use(S)
  assert(!S.room&&S.first===(g.level===1))
  assert(!world.blocked(S.p.x,S.p.z,.25))
  assert(Math.abs(world.surface(S.p.x,S.p.z)-S.p.y)<.04)
  assert(world.dist(S.p,g.pin)<.2)
}
for(const l of [0,1]){
  S.room=a;select(l);lift(1-l)
  assert.equal(a.deck,1-l)
  assert(Math.abs(S.p.y-4.5*a.deck-.12)<.01)
  assert(!rooms.wall(a,S.p.x,S.p.z,.25))
  assert.equal(S.spot?.title,'Atrium lift')
}
for(const s of stairs)for(const level of [0,1]){
  select(level);S.p.y=.12+4.5*level
  const d=level?.12:s.l-.12
  const p=rooms.worldPoint(a,s.x+s.dx*d,s.z+s.dz*d)
  assert(rooms.wall(a,p.x,p.z,.25),'Could jump between floors')
}
G.begin();a.outlook()
const view=Object.values(G.end())
assert(view.every(ar=>ar.every(Number.isFinite)))
let parts=view.reduce((s,a)=>s+a.length/16,0)
assert(parts>300)
console.log(n+' connected floor samples including both stairs, '+found.size+' activities and '+zones.size+' areas')
console.log('Four entrances, two lifts, four wrong-floor approaches and '+parts+' exterior objects passed')
// A model can cut through the floor visually without becoming a collider.
// Test the horizontal separating axes of every upright exterior box against
// the usable room on both storeys, including the RaW sign-up table.
const centre=rooms.worldPoint(a,0,28)
const intrusions=[]
G.begin();a.outlook()
const boxes=G.end().box||[]
for(let i=0;i<boxes.length;i+=16){
  const m=boxes.subarray(i,i+16)
  const dx=m[12]-centre.x,dz=m[14]-centre.z
  if(m[13]+Math.abs(m[5])*.5<=.125||m[13]-Math.abs(m[5])*.5>=9.18)continue
  if(Math.abs(m[1])+Math.abs(m[9])>.001)continue
  const overlap=[[1,0],[0,1],[m[0],m[2]],[m[8],m[10]]].every(([u,v])=>{
    const outside=(Math.abs(m[0]*u+m[2]*v)+Math.abs(m[8]*u+m[10]*v))*.5
    // In SU South, the X axis points up the printed plan.
    return Math.abs(u*dx+v*dz)<27.62*Math.abs(u)+25.62*Math.abs(v)+outside
  })
  if(overlap)intrusions.push([m[12],m[13],m[14]])
}
assert.deepEqual(intrusions,[],'Exterior solids in the building')
