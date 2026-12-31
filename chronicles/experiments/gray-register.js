// Recreate the attendance check with the same scene compiler used at launch.
// From the project root, run node chronicles/experiments/gray-register.js
'use strict'
const assert=require('node:assert/strict')
require('../../tools/test-world')
const m=rooms.all.find(a=>a.name==='Mathematics')
const S=global.game={room:m}
assert.deepEqual(m.theatres.map(w=>[w.reservedSeat.row,w.reservedSeat.col]),[[3,6],[3,7]])
function count(w,h,offset=0){
  S.hour=h
  const r=rooms.worldPoint(w,offset,1)
  S.view={...rooms.worldPoint(m,r.x,r.z),w:1280,h:800,yaw:m.yaw+w.yaw+Math.PI,fov:1.18,pitch:.1,y:1.72}
  G.begin()
  m.animate(15)
  let parts=0
  for(const q of Object.values(G.end())){
    assert.ok(q.every(Number.isFinite))
    parts+=q.length/16
  }
  return parts
}
const samples=[6,7,8,9,11.9,13,17,19,22]
assert.deepEqual(samples.map(m.timetable),['closed','quiet','revision','lecture','revision','lecture','revision','quiet','closed'])
for(const w of m.theatres){
  const n={}
  for(const hour of samples){
    const parts=count(w,hour),key=m.timetable(hour)
    if(key in n)assert.equal(parts,n[key])
    n[key]=parts
  }
  assert.ok(n.closed<n.quiet&&n.quiet<n.revision&&n.revision<n.lecture)
  // The class remains in view across the end of the session until
  // you pass through the door, or manually step to a later hour.
  assert.equal(count(w,11.83),n.lecture)
  assert.equal(count(w,11.84),n.lecture)
  count(w,11.84,-12)
  assert.equal(count(w,11.84),n.revision)
  console.log(w.name,'dynamic parts at the lectern',n)
}
