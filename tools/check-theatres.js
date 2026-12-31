// Walkable routes in the two Zeeman theatres. No browser or game save required.
'use strict'
require('./test-world.js')
const assert=require('node:assert/strict')
const gate=rooms.gates.find(g=>g.name==='Mathematics'), hall=gate.room
let actions,saved
const S=global.game={p:{},nearDoor:gate,discovered:[],jobs:{},say(){},
  ui:{card(type,area,title,body,buttons){actions=buttons}},
  save(){saved=JSON.stringify(this.jobs)}}
rooms.use(S)
assert.equal(S.room,hall)
const theatres=[
  {name:'MS.01',x:-7,z:18,yaw:2.06,board:'The squeaky board'},
  {name:'MS.02',x:-7,z:39,yaw:Math.PI/2,board:'Sliding boards'}
]
const plate=hall.spots.find(o=>o.title==='MS.02')
assert.ok(plate,'Missing MS.02 interaction')
assert.deepEqual(hall.theatres.map(t=>[t.name,t.seats.length]),[['MS.01',270],['MS.02',370]])
for(const t of hall.theatres){
  // Allow a person through behind the tutor, or in front of the lectern.
  for(let z of [.87,1.1,3.25])for(let x=-4;x<=0;x+=.1){
    const p=rooms.worldPoint(t,x,z),q=rooms.worldPoint(hall,p.x,p.z)
    assert.ok(!rooms.wall(hall,q.x,q.z,.25),t.name+' lectern pinch at '+[x,z])
  }
  // A flood test can find a winding path around staggered desks. Each
  // aisle should also support an uninterrupted walk along its centre.
  for(const side of [-1,1])for(const outer of [false,true]){
    let prev=.128
    for(let r=19.14;r<t.back-.52;r+=.1){
      const angle=side*(outer?t.angle-.64/r:t.angle*.35)
      const p=rooms.worldPoint(t,r*Math.sin(angle),r*Math.cos(angle)-15)
      const q=rooms.worldPoint(hall,p.x,p.z),y=hall.floor(p.x,p.z)
      assert.ok(!rooms.wall(hall,q.x,q.z,.25),t.name+' blocked aisle at '+r)
      assert.ok(y>=prev&&y-prev<.16,t.name+' uneven stair')
      prev=y
    }
    assert.ok(prev>3.3)
  }
}
const start={x:0,z:1.25}, queue=[start], seen=new Set()
function step(p){
  Object.assign(S.p,rooms.worldPoint(hall,p.x,p.z))
  S.p.y=rooms.walk(S,true)
  assert.ok(Number.isFinite(S.p.y),'Missing floor at '+[p.x,p.z])
}
// Reject cliffs when tracing the parent path to the door. A point beyond
// a side wall on the same radius must not count as the top of the rake.
let near
for(let p of queue){
  const key=p.x+','+p.z
  if(p.z<=0||seen.has(key))continue
  const w=rooms.worldPoint(hall,p.x,p.z)
  if(rooms.wall(hall,w.x,w.z,.25)){seen.add(key);continue}
  step(p)
  p.y=S.p.y
  if(p.prev&&Math.abs(p.prev.y-p.y)>.34)continue
  seen.add(key)
  if(S.spot===plate){
    assert.ok(world.dist(p,plate)<plate.radius&&plate.radius<=1.3,'MS.02 interaction visible too far away')
    near??=p
  }
  for(const t of theatres){
    const {x,z}=rooms.local(t,p)
    if(Math.hypot(x,z-2.1)<1.5&&p.y<.4)t.stage=true
    if(S.spot?.title===t.board&&Math.hypot(x,z-.68)<1.6)t.front=true
    if(p.y>3.3&&z>10&&z<20&&Math.abs(x)<9)t.top??=p
  }
  for(const dx of [-.25,.25])queue.push({x:p.x+dx,z:p.z,prev:p},{x:p.x,z:p.z+dx,prev:p})
}
function visit(end,act){
  const path=[]
  for(let p=end;p;p=p.prev)path.push(p)
  for(let i=path.length-1;i>=0;i--)step(path[i])
  act()
  path.forEach(step)
  assert.equal(S.nearDoor,gate)
}
for(const t of theatres){
  assert.ok(t.stage&&t.front,'Cannot approach stage and use board in '+t.name)
  assert.ok(t.top,'No route to upper rows of '+t.name)
  visit(t.top,()=>assert.ok(S.p.y>3.3))
}
assert.ok(near,'Cannot approach MS.02 interaction')
for(const expected of [true,false]){
  visit(near,()=>{
    assert.equal(S.spot,plate)
    rooms.inspect(S)
    actions[1][1]()
    S.jobs=JSON.parse(saved)
    assert.equal(!!S.jobs.ms02,expected,'State did not persist')
  })
  rooms.use(S)
  assert.equal(S.room,null)
  rooms.walk(S,false)
  rooms.use(S)
  assert.equal(S.room,hall)
}
console.log('Zeeman · both stages, boards, upper rows and return visits passed')
