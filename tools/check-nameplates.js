// node tools/check-nameplates.js — test the same street layout as the launcher.
// No canvas, WebGL, local save or browser required.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {sin,cos,abs,PI}=Math
const plates=world.nameplates, bases=plates.filter(p=>!p.wall)
const names=new Set(plates.map(p=>p.label))
const towards=p=>({x:sin(p.yaw),z:-cos(p.yaw)})
const key=p=>p.label+' at '+p.x.toFixed(1)+', '+p.z.toFixed(1)
const title=r=>r.name==='The Parade'?'PARADE':r.name.toUpperCase()
const signed=atlas.roads.filter(r=>r.kind==='street'&&!/approach$/i.test(r.name))
const missing=signed.filter(r=>!plates.some(p=>p.label.toUpperCase()===title(r)))
assert(!missing.length,'Unmarked streets: '+missing.map(r=>r.name))
assert(new Set(plates.map(p=>p.style)).size>=5,'Missing a regional family of plates')
assert(new Set(plates.map(p=>p.w)).size>15,'Plate lengths no longer follow names')
assert(plates.some(p=>p.label==='WARWICK STREET'&&p.wall&&plates.some(q=>q.label==='DALE STREET'&&q.wall&&world.dist(p,q)<3)),'Lost the paired plaques on Clarence Terrace')
assert(plates.some(p=>p.label==='Library Road'&&p.directions?.length===4),'Missing campus sign')
const fittings=world.fittings.filter(o=>o.kind==='nameplate')
assert.equal(fittings.length,bases.length,'Missing or duplicate solid base')
for(const p of plates){
  const face=towards(p),k=key(p)
  assert(world.segments.some(s=>{
    if(s.road.kind!=='street'||title(s.road)!==p.label.toUpperCase())return false
    const dx=p.x-s.x,dz=p.z-s.z
    const side=dx*s.cos+dz*s.sin,along=dx*s.sin-dz*s.cos
    return abs(along)<s.l/2&&abs(side)<s.w/2+7.01&&
      (face.x*s.cos+face.z*s.sin)*Math.sign(side)<-.98
  }),'Wrong alignment or street: '+k)
  if(p.wall){
    assert(p.y>2.55&&world.blocked(p.x-face.x*.56,p.z-face.z*.56,.06),'Unsupported plaque: '+k)
    continue
  }
  const b=fittings.find(o=>world.dist(p,o)<.001)
  assert(b&&abs(b.w-p.w/2)<.001&&abs(b.yaw-p.yaw)<.001,'Missing collider: '+k)
  for(const u of [-.46,0,.46])assert(world.blocked(p.x-u*p.w*face.z,p.z+u*p.w*face.x,.02),'Hole in base: '+k)
  assert(!world.blocked(p.x+1.15*face.x,p.z+1.15*face.z,.25),'No access on pavement: '+k)
}

// Stress the walking controller with large steps. A sprint can slide around
// the end of an angled sign. Test in its own frame, not just the final side.
global.location={search:'?test=1'}
require('../game/core')
cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init()
let steps=0
for(const p of bases){
  const {x,z}=towards(p),k=key(p)
  game.warp({x:p.x+x*1.15,z:p.z+z*1.15},p.yaw+PI)
  game.keys.add('ShiftLeft');game.keys.add('KeyW')
  for(let i=0;i<7;i++){
    game.update(.08);steps++
    const dx=game.p.x-p.x,dz=game.p.z-p.z
    const normal=dx*x+dz*z,lateral=dz*x-dx*z
    if(!i)assert(normal<1.14,'Could not approach: '+k)
    const gap=Math.hypot(Math.max(0,abs(normal)-.095),Math.max(0,abs(lateral)-p.w/2))
    assert(gap>=.25-1e-5,'Walked through: '+k)
  }
  game.keys.clear()
}
console.log(names.size,'legends,',plates.length-bases.length,'wall plates,',bases.length,'solid signs including',plates.filter(p=>p.directions).length,'campus guides')
console.log(steps,'sprint positions checked against sign faces and edges')
