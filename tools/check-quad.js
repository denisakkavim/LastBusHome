// node tools/check-quad.js
// Read the people and the actual disc instance emitted by the outdoor pass.
// Nothing here advances the release or calls a private choreography helper.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init()
const {point:g,toLocal:uv,yaw}=atlas.academic
const at=(u,v)=>{const [x,z]=g(u,v);return {x,z}}
const {abs,hypot,min,max,sin,cos}=Math
const position=at(-36,55),focus=()=>position,p=position
const S={p,focus,hour:15.35,rain:.13,time:0,view:{...p,yaw},jobs:{},say(){}}
const real=cast.person
let visitors=[],frames=0
cast.person=(q,lod)=>{
  const [u,v]=uv(q.x,q.z)
  if(u>=-80&&u<5&&v>26&&v<62)visitors.push(q)
  return real(q,lod)
}
function sample(time,where=position,look=yaw){
  S.time=time;S.view={...where,yaw:look}
  visitors=[]
  G.begin();life.draw(S)
  const data=G.end(),pieces=data.cyl||[],disc=[]
  frames++
  for(let j=0;j<pieces.length;j+=16){
    if(Math.round(pieces[j+3]*255)!==234||Math.round(pieces[j+7]*255)!==74||Math.round(pieces[j+11]*255)!==22)continue
    disc.push({x:pieces[j+12],y:pieces[j+13],z:pieces[j+14]})
  }
  assert(disc.length<=1,'Duplicate orange rim at '+time)
  const team=visitors.filter(q=>q.customer)
  const bench=visitors.filter(q=>q.seated)
  return {visitors,team,bench,rim:disc[0]}
}
function onePass(h,r){
  S.hour=h;S.rain=r
  const west=sample(0,p,yaw-1.34),east=sample(0,p,yaw+1.34)
  return Array.from(new Map([...west.visitors,...east.visitors].map(o=>[o.seed,o])).values())
}
assert.equal(onePass(4,0).length,0,'No class yet')
const rain=onePass(14,.88)
assert(rain.length>=4&&rain.every(q=>!q.seated&&!q.customer),'Friends shelter or walk in rain')
const students=onePass(15,.13)
const seats=world.fittings.filter(b=>b.kind==='waterside seat')
assert(students.length>=12&&students.filter(q=>q.seated).length===2,'Pairs, occupied benches and throwers')
for(const [i,s] of students.entries()){
  if(s.seated)assert(seats.some(b=>abs(world.dist(s,b)-.44)<.01&&b.yaw===s.yaw),'Real seat anchor')
  else assert(!world.blocked(s.x,s.z,.28),'Foot inside a fixture')
  assert(!pond.contains(s.x,s.z))
  for(const t of students.slice(0,i))assert(world.dist(s,t)>1.06,'Overlapping students')
  // Neither door, either landing, nor Jo’s approach from the south bank.
  for(const key of ['Computer Science','Mathematics','Maths Pond']){
    const q=atlas.pois.find(q=>q.name===key)
    assert(world.dist(q,s)>4.6,'Too close to '+key)
  }
}
const sep=(a,b)=>hypot(a.x-b.x,a.y-b.y,a.z-b.z)
let high=0,low=10,step=0,prev
for(let j=0;j<=470;j++){
  const {team,rim}=sample(j/60)
  assert(team.length===2&&rim,'Disc missing at '+j)
  high=max(high,rim.y);low=min(low,rim.y)
  if(prev)step=max(step,sep(prev,rim))
  prev=rim
}
assert(high>1.94&&high<2.76&&low>.63&&step<.245,'Flight or catch discontinuity '+[high,low,step])
// Compare the freely travelling disc to the grip on each side. The actor
// is at full detail and between two and three metres from the lens.
let seam=0
for(const [u,v,t] of [[-27,56,.9],[-27,56,2.66],[-39,54,4.49],[-39,54,6.25]]){
  const lens=at(u,v)
  const a=sample(t-.0001,lens),b=sample(t+.0001,lens)
  assert(a.team.some(q=>q.grip)!==b.team.some(q=>q.grip),'No change of hands at '+t)
  seam=max(seam,sep(a.rim,b.rim))
}
assert(seam<.064,'Visible gap between hand and rim '+seam)
Object.assign(p,at(-38,69))
S.time=9.34
assert(pond.land(S)&&S.wading,'Jump from the dry side')
let turned=0,resumed=0
prev=null
for(let i=0;i<=264;i++){
  const t=S.p.pondKit.in+i/30
  const {team,bench,rim}=sample(t)
  assert(rim&&team.length===2)
  if(i%30===0)assert.deepEqual(sample(t).rim,rim,'Repeated render for a picture changed motion')
  if(team.some(q=>q.hail>.97)){
    assert(team.filter(q=>q.grip).length===1,'Disc stranded while waving')
    for(const q of team){
      const dot=((p.x-q.x)*sin(q.yaw)-(p.z-q.z)*cos(q.yaw))/world.dist(p,q)
      assert(dot>.99,'Wave the wrong way')
    }
    turned++
  }
  if(turned&&rim.y>1.75)resumed++
  if(prev)assert(sep(prev,rim)<.495,'Jump broke a catch')
  prev=rim
}
assert(turned>25&&resumed>15,'Did the throwers notice the splash and carry on?')
console.log(students.length,'on the dry afternoon,',rain.length,'in rain,',frames,'draws, maximum handoff',Math.round(seam*1000),'mm')
console.log(turned,'wave frames,',resumed,'airborne after the splash')

// Step through the middle and stop for longer than a full exchange.
// The current flight should finish. Nobody should throw a second disc
// through Jo, even if the camera renders twice for every tick.
pond.reset(S)
Object.assign(p,at(-34,53.4))
let held=0
for(let i=0;i<330;i++){
  const t=20+i/30,{rim,team}=sample(t)
  assert(rim,'Lost the disc on a crossing')
  if(i>112){
    assert(rim.y<1.17&&team.some(q=>q.grip),'Threw at a spectator')
    assert.deepEqual(sample(t).rim,rim,'Repeated picture prolonged a wait')
    held++
  }
}
Object.assign(p,at(-35,46))
assert(Array.from({length:90},(_,i)=>sample(31+i/30).rim.y).some(y=>y>1.82),'Never restarted play')
console.log(held,'observations, waited for Jo and resumed after she left')
