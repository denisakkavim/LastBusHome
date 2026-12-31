// Dry-run the same lazy geometry the street, map and moving layers use.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const X=644,Z=-5462,turn=Math.PI*2
const sites=atlas.buildings.filter(b=>b.type==='earlsdon')
const find=n=>sites.find(b=>b.name===n)
const ring=world.segments.filter(s=>s.road.name==='Earlsdon roundabout')
const roads=world.segments.filter(s=>s.road.kind==='street'&&[s.a,s.b].some(p=>Math.abs(Math.hypot(p.x-X,p.z-Z)-15)<.02))
assert.equal(ring.length,16)
assert.equal(roads.length,4)
assert.equal(sites.length,6)
assert(!atlas.buildings.some(b=>b.x===662&&b.z===-5491&&b.name==='The Silver Birch'))
assert.deepEqual(['Earlsdon Library','Earlsdon Methodist Church','The City Arms','Former Co-op']
  .map(n=>{const b=find(n);return [Math.sign(b.x-X),Math.sign(b.z-Z)]}),[[-1,-1],[1,-1],[-1,1],[1,1]])
assert.equal(find('Earlsdon Clock').x,X)
for(const b of sites){
  assert(world.blocked(b.x,b.z,.22),b.name+' centre')
  // The world is compiled before these plots are added. All six must
  // register one visible feature, including the old pub replacement.
  const visible=[...world.cells.values()].flatMap(c=>c.models).filter(m=>m.plot===b)
  assert.equal(visible.length,1,b.name+' registration')
  for(let lod=0;lod<3;lod++){
    G.begin();visible[0](lod)
    const batches=G.end()
    assert(Object.keys(batches).length)
    for(let values of Object.values(batches))assert(values.every(Number.isFinite))
  }
}
const posts=world.fittings.filter(f=>f.kind==='Belisha beacon'&&Math.hypot(f.x-X,f.z-Z)<30)
assert.equal(posts.length,6)
for(let p of posts)assert(world.blocked(p.x,p.z,.25))
let checks=0
function clearance(p,r,label){
  assert(!world.blocked(p.x,p.z,r),label+' at '+p.x+','+p.z)
  checks++
}
// Drive either lane of each approach and the bus path around the island.
for(let s of roads)for(let k of [-2,2])for(let d=0;d<=29;d+=.1){
  const v=(s.l*.5-d)*(Math.hypot(s.a.x-X,s.a.z-Z)<16?1:-1)
  clearance(world.point(s,k,v),1.25,s.road.name)
}
for(let i=0;i<1024;i++){
  const a=i*turn/1024
  for(const r of [14.4,15.6,19.7,20.45]){
    clearance({x:X+Math.cos(a)*r,z:Z+Math.sin(a)*r},r<17?1.38:.25,'circulation at radius '+r)
  }
}
function live(hour,time){
  G.begin();leam.draw({view:{x:X,z:Z},hour,time})
  return G.end()
}
const first=live(12,0),later=live(12.25,.8)
assert.equal(first.box.length,8*16)
for(let i=0;i<4;i++){
  const h=i*32+5
  assert(Math.abs(later.box[h]/first.box[h]-Math.cos(Math.PI/24))<.001,'Hour hand '+i)
  assert(Math.abs(later.box[h+16])<.001,'Minute hand '+i)
}
assert.equal(first.ball.length,posts.length*16)
assert.notEqual(first.ball[15],later.ball[15])
console.log('Earlsdon · 6 registered plots, 4 working dials, 6 amber lights, '+checks+' clear road and foot samples')
