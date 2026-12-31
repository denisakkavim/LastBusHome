// node tools/check-pedestrians.js
// Count travelling walkers. The fixed conversations and queues in life.js
// have their own shifts and are deliberately outside this test.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const slots=new Map()
global.localStorage={getItem:k=>slots.get(k)??null,setItem:(k,v)=>slots.set(k,v)}
global.location={search:'?test=1&title'}
global.addEventListener=()=>{}
for(const name of ['core','ui','story','atlas-ui','save','hire'])require('../game/'+name)
const S=game,start={...S.p},poi=name=>atlas.pois.find(p=>p.name===name)
bus.init(world.nodes,world.route)
life.init()
S.story.init()

function jump(hour){
  for(let i=0;i<24&&Math.floor(S.hour)!==hour;i++){
    S.key({code:'KeyT',preventDefault(){}})
    S.keys.delete('KeyT')
  }
  assert.equal(Math.floor(S.hour),hour)
}
function count(place){
  cast.init(atlas,world.nodes)
  S.warp(place);S.time=0;S.hour=15.35;S.rain=.17;S.autoRain=true
  S.update(.001)
  assert(cast.people.every(p=>world.dist(p,S.p)>6.35),'Walker between Jo and the chase camera on arrival')
  const rows={}
  for(const h of [7,9,12,15,17,18,20,23,3]){
    jump(h)
    for(let i=0;i<450;i++)S.update(1/30)
    const people=cast.people
    for(const p of people)assert(Number.isFinite(p.x+p.z+p.speed+p.yaw+p.phase))
    rows[h]={all:people.length,near:people.filter(p=>world.dist(p,S.p)<75).length,
      transit:people.filter(p=>p.goal?.kind==='travel').length,
      goingOut:people.filter(p=>['pub','club','late'].includes(p.goal?.kind)).length}
  }
  assert(rows[3].all<rows[12].all*.4,'Skipped hours kept a daytime crowd')
  assert(rows[3].near<rows[12].near,'More walkers before dawn than at lunchtime')
  assert(rows[23].all>rows[3].all,'Missing late walkers')
  assert(rows[9].transit+rows[17].transit>rows[3].transit)
  assert(rows[23].goingOut>rows[3].goingOut)
  return rows
}
for(const place of [start,poi('University Interchange'),poi("Vialli's")]){
  const rows=count(place)
  console.log(place.name||'Parade','· noon and 03 within 75 m',rows[12].near,rows[3].near)
  if(process.argv.includes('--trace'))console.table(rows)
}

// Natural midnight is one short step. It must leave the people on screen.
const ctx={...start,hour:23.99999,rain:0,nearby:[],blocked:world.blocked}
cast.init(atlas,world.nodes)
cast.update(.01,ctx)
const old=cast.people.filter(p=>world.dist(p,ctx)<100)
assert(old.length>0)
ctx.hour=.00002
cast.update(.01,ctx)
for(const p of old)assert(cast.people.includes(p),'Midnight replaced a nearby walker')
ctx.hour=12
cast.update(.01,ctx)
const lunch=cast.people.length
ctx.rain=1
cast.init(atlas,world.nodes)
cast.update(.01,ctx)
assert(cast.people.length<lunch&&cast.people.some(p=>p.umbrella))
console.log('Midnight kept',old.length,'nearby walkers · dry and wet lunch',lunch,cast.people.length)

// Compress a continuous evening to 40 seconds per game hour. Check that
// the cast thins out without releasing someone beside the camera.
ctx.rain=.17;S.view={...start,yaw:Math.PI}
let tea,visits=0
const arrivals=new Set()
cast.init(atlas,world.nodes)
for(let i=0;i<=4400;i++){
  ctx.hour=(16.5+i/400)%24
  const close=cast.people.filter(p=>world.dist(p,ctx)<40)
  cast.update(.1,ctx)
  if(!i)tea=cast.people.length
  for(const p of close){
    assert(cast.people.includes(p),'Nearby walker vanished on a continuous tick')
    if(p.rest>0&&Number.isFinite(p.facing))arrivals.add(p.seed)
    visits++
  }
}
assert(arrivals.size>0&&cast.people.length<tea*.45)
console.log('Continuous evening · tea and 03:30',tea,cast.people.length,'·',visits,'nearby positions retained ·',arrivals.size,'walkers paused at goals')

// One controlled length of footpath. Observe the same lateral displacement
// as cast.person, while checking that the underlying route never shifts.
function pass(hz,kind){
  const post=kind==='post',runner=kind==='runner',rain=kind==='umbrellas' ? .9 : 0
  const pair=kind==='oncoming'||rain>0
  const player=post||pair?null:{x:0,z:runner?-6:0,speed:runner?6.45:0,yaw:Math.PI}
  const ctx={x:0,z:0,hour:9,rain,nearby:[],player,blocked:(x,z,r)=>post&&Math.hypot(x,z)<.14+r}
  cast.init({signals:[],pois:[],stops:[]},[])
  cast.update(0,ctx)
  const p={x:0,y:.03,z:5,ux:0,uz:-1,dist:13,pace:1.45,phase:0,yaw:0,k:1,threshold:.3,e:{path:true}}
  const q={...p,z:-5,uz:1,yaw:Math.PI,k:-1}
  cast.people.push(p)
  if(pair)cast.people.push(q)
  let min=Infinity
  for(let i=0;i<7*hz;i++){
    if(player)player.z+=player.speed/hz
    cast.update(1/hz,ctx)
    const x=pair?q.x+q.avoid*q.uz:0,z=pair?q.z:(player?.z||0)
    min=Math.min(min,Math.hypot(p.x+p.avoid*p.uz-x,p.z-z))
  }
  assert(min>(post ? .44 : rain ? .89 : .55),kind+' clearance at '+hz+' Hz was '+min)
  assert(Math.abs(p.avoid)<.01&&p.z< -4&&Math.abs(p.x)<.01,'Did not return to line')
  return min
}
for(const kind of ['post','player','runner','oncoming','umbrellas']){
  const min=Math.min(...[20,30,60].map(hz=>pass(hz,kind)))
  console.log(kind,'· minimum centre gap',min.toFixed(2),'m across 20, 30 and 60 Hz')
}

// A pedestrian reaches a free crossing just as the 11 approaches. Check
// the rear overhang as well as the nose and make sure they set off again.
for(const hz of [20,30,60]){
  const coach={x:-18,z:-3,yaw:Math.PI/2,type:'bus',speed:8}
  const road={x:0,z:0,rain:0,hour:16,nearby:[coach]}
  cast.init({signals:[],pois:[],stops:[]},[])
  cast.update(0,road)
  const p={x:0,y:.12,z:0,ux:0,uz:-1,dist:10,pace:1.3,phase:0,yaw:0,k:1,e:{b:{}},
    join:true,crossing:true,wait:true}
  cast.people.push(p)
  for(let i=0;i<4*hz;i++){
    coach.x+=coach.speed/hz
    cast.update(1/hz,road)
    if(coach.x<cast.size(coach.type)[1]/2)assert(p.wait&&p.z===0,'Stepped into bus')
  }
  assert(!p.wait&&p.z< -1,'Did not leave kerb')
}
console.log('Pedestrian waits for the back of the bus at 20, 30 and 60 Hz')
