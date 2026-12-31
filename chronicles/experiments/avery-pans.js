// Node check of the two AMMC samples. Run from the installed room register
// with node chronicles/experiments/avery-pans.js after game/materials.js.
'use strict'
const assert=require('node:assert/strict')
require('../../tools/test-world')
const room=rooms.all.find(a=>a.name==='Advanced Materials Manufacturing Centre')
let page,saved
const S=global.game={
  time:11,jobs:{},room,p:{},say(){},save(){saved=JSON.stringify(S.jobs)},
  ui:{card(kind,name,title,body,actions){page={title,body,actions}}}}
function inspect(title,option){
  const spot=room.spots.find(a=>a.title===title)
  assert(spot)
  Object.assign(S.p,rooms.worldPoint(room,spot.x,spot.z))
  assert(!rooms.wall(room,S.p.x,S.p.z,.25))
  rooms.walk(S,false)
  assert.equal(S.spot,spot)
  rooms.inspect(S)
  assert.equal(page.title,title)
  page.actions[option][1]?.()
}
const first=G.labels.length
let maximum=0,swing=0,lowest=2
function record(draw){
  G.begin()
  draw()
  const frames=G.end()
  for(const out of Object.values(frames))assert(out.every(Number.isFinite))
  return frames
}
function size(frames){return Object.values(frames).reduce((n,a)=>n+a.length/16,0)}
const base=size(record(room.draw))
inspect('The heavy one',0)
assert(S.jobs.campus.includes(room.name))
inspect('On the board',0)
assert(page.body.includes('MATERIAL TRIALS'))
inspect('A lift to the Piazza',0)
assert.equal(S.jobs.ammcLevel,1)
function height(t){
  const frames=record(()=>room.animate(t))
  maximum=Math.max(maximum,base+size(frames))
  const pans=frames.ammcChannel
  assert.equal(pans.length,32)
  const [bx,by,ax,ay]=[12,13,28,29].map(i=>pans[i])
  const near=(x,y)=>Math.abs(x-y)<1e-5
  assert(near(ax,-bx)&&near(ay+by,2.616),'Opposite motion about a fixed pivot')
  assert(near(Math.hypot(ax-bx,ay-by),1.668),'Rigid arm')
  assert(near(pans[1],0)&&near(pans[17],0),'Both pans stay horizontal')
  lowest=Math.min(lowest,by-.077,ay-.077)
  return ay-by
}
assert.equal(height(11),0)
for(let i=0;i<360;i++)swing=Math.max(swing,height(11+i/60))
const final=height(17)
assert(final>.32&&final<.33&&swing>final,'Release and damped overshoot')
assert(lowest>.932,'Pan clear of table top')
inspect('A lift to the Piazza',1)
assert.equal(S.jobs.ammcLevel,1)
S.jobs=JSON.parse(saved)
inspect('A lift to the Piazza',0)
assert.equal(JSON.parse(saved).ammcLevel,2)
assert.equal(height(17),final)
const labels=G.labels.length-first
assert(maximum<2800&&labels<10)
console.log({base,maximum,labels,swing,lowest,final})
