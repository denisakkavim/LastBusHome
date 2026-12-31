// Check actual actor placement and animation in the outdoor render pass.
'use strict'
require('./test-world')
const assert=require('node:assert/strict')
cast.init(atlas,world.nodes); bus.init(world.nodes,world.route); life.init()
const {main,duck,height}=atlas.union
const foyer=rooms.worldPoint(main,6,-12)
const real=cast.person
let seen=[]
cast.person=p=>{if(p.union)seen.push({...p})}
function sample(hour,time,focus=foyer){
  seen=[]
  G.begin()
  life.draw({hour,time,rain:0,focus:()=>focus,view:{...focus,yaw:main.yaw+Math.PI}})
  G.end()
  return seen
}
const line=(h,t)=>sample(h,t).filter(p=>p.queue)
const lunch=sample(13,4)
assert.equal(lunch.filter(p=>p.queue||p.staff).length,0)
assert(lunch.filter(p=>p.cup).length>=1,'No one at Curiositea')
assert.equal(lunch.filter(p=>world.dist(duck,p)<5).length,2)
assert.equal(lunch.filter(p=>p.meet).length,2)
for(const t of [0,.75,1.5,2.5,4,22,28,29,30,41,41.5,42]){
  for(const p of sample(13,t).filter(p=>p.meet)){
    assert(!world.blocked(p.x,p.z,.235),'Obstructed visitor on landing')
    assert.equal(p.y,height(p.x,p.z))
  }
}
assert.equal(sample(13,32).filter(p=>p.meet).length,1)
const night=sample(22.5,4)
assert.equal(night.filter(p=>p.staff).length,1)
assert.equal(night.filter(p=>world.dist(duck,p)<5).length,4)
assert.equal(line(4,4).length,0)
assert(line(20,4).length>=3&&line(20,4).length<line(22.5,4).length)
assert(line(.5,4).length>line(1.5,4).length)
assert.equal(line(22.5,4).length,12)
assert.equal(line(22.5,10.499).map(p=>p.seed).join(),line(22.5,10.5).map(p=>p.seed).join())
let probes=0,uphill=0,downhill=0,minGap=Infinity,high=0,low=3
for(let i=0;i<=315;i++){
  const now=.1*i
  const visitors=sample(22.5+now/360,now)
  for(const [index,p] of visitors.entries()){
    const q=rooms.local(main,p)
    assert(!world.blocked(p.x,p.z,.235),'Visitor obstructed '+JSON.stringify(q))
    if(!p.queue)continue
    const y=height(p.x,p.z)
    assert(Number.isFinite(y)&&Math.abs(p.y-y)<.001,'Passenger off the ramp')
    assert(q.x>5&&q.x<19&&q.z<0&&q.z>-3.3,'Guest in the doorway or on the wrong side of the ramp')
    for(const b of visitors.slice(0,index))minGap=Math.min(minGap,world.dist(p,b))
    if(p.speed>.2&&q.x>8){
      if(Math.sin(p.yaw-main.yaw)<0)uphill++
      else downhill++
    }
    high=Math.max(high,y);low=Math.min(low,y)
    probes++
  }
}
assert(minGap>.57&&high-low>1&&uphill&&downhill===0)
// Check arrivals as well as the steady peak. Guests should never swap places
// at a turn boundary, even when two new arrivals joined in the previous turn.
let previous=new Map(),pairs=0,closest=Infinity
for(let i=0;i<25200;i++){
  const time=i*.1,group=sample((19+time/360)%24,time).filter(p=>p.queue||p.staff)
  const current=new Map()
  for(let j=0;j<group.length;j++){
    const p=group[j]
    if(p.queue){
      const old=previous.get(p.seed)
      if(old)assert(world.dist(p,old)<.25,'Queue jumped')
      current.set(p.seed,p)
    }
    for(let k=0;k<j;k++){
      closest=Math.min(closest,world.dist(p,group[k]))
      pairs++
    }
  }
  previous=current
}
assert(closest>.57)
console.log('Seven game hours · '+pairs+' spacing checks · closest approach '+closest.toFixed(2)+' m')
cast.person=real
for(const [hour,focus] of [[13,foyer],[22,foyer],[14,atlas.union.grocery]]){
  G.begin()
  life.draw({hour,time:7,rain:hour===22?.97:0,focus:()=>focus})
  const geometry=G.end()
  for(const batch of Object.values(geometry))assert(batch.every(Number.isFinite))
}
console.log('Union life · '+probes+' ramp poses · '+uphill+' uphill · closest pair '+minGap.toFixed(2)+' m · sampled rise '+(high-low).toFixed(2)+' m')
// Route followers shift sideways to pass each other. Their foot shadows
// must remain on the incline at the actual drawn x,z; preserve the flat
// simulation height for when they rejoin the pavement.
const shadows=[],shadow=G.shadow
G.shadow=(x,y,z)=>shadows.push({x,y,z})
for(const [frame,u,v] of [[main,1,-7],[main,12,-4],[main,6,-2],[duck,0,-8],[duck,1,-1],[main,0,-23]]){
  const q=rooms.worldPoint(frame,u,v)
  cast.people.push({...q,y:.032,e:{path:true},avoid:.23,ux:.6,uz:.8})
}
G.begin()
cast.draw(foyer)
G.end()
G.shadow=shadow
assert.equal(shadows.length,cast.people.length)
for(const [i,s] of shadows.entries()){
  const y=height(s.x,s.z)
  assert(Math.abs(s.y-(i===5?.032:y)-.014)<.001,'Path follower above or below the walkway')
  assert.equal(cast.people[i].y,.032)
}
cast.people.length=0
console.log(shadows.length+' path followers · shadows on the raised landings, sloped ramp, steps and flat walk')
// Repeat the diary's three-minute lunchtime sample with pedestrians who
// choose their own routes. Population and pass counts vary with the graph.
if(process.argv.includes('--commute')){
  const ctx={...main,hour:13,rain:.04,nearby:[],blocked:world.blocked}
  const routes=['Atrium ramp','Union steps','Whitefields steps']
  let samples=0,below=0
  const feet=new Map(),key=(x,z)=>x.toFixed(7)+' '+z.toFixed(7)
  G.shadow=(x,y,z)=>{
    const k=key(x,z),h=feet.get(k)
    if(h===undefined)return
    assert(Math.abs(y-.014-h)<.0001,'Rendered pedestrian missed the walkway')
    feet.delete(k)
    samples++
  }
  for(let frame=0;frame<1800;frame++){
    cast.update(.1,ctx)
    for(const p of cast.people){
      if(!routes.includes(p.e.road.name))continue
      const x=p.x+(p.avoid||0)*p.uz,z=p.z-(p.avoid||0)*p.ux
      const y=atlas.union.level(x,z)
      if(y===undefined)continue
      if(p.y<y-.21)below++
      feet.set(key(x,z),y)
    }
    if(!feet.size)continue
    G.begin()
    cast.draw(ctx)
    G.end()
    assert.equal(feet.size,0,'No shadow for one or more people on the walkway')
  }
  G.shadow=shadow
  assert(samples>0,'No pedestrians chose the route')
  console.log('Lunchtime · '+samples+' drawn positions matched · '+below+' would have been below the walkway')
}
