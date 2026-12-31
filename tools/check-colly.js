// A full loop round the two-storey Kasbah. All steps measured in the real
// collider, travel from the public gate, inspect each object with the room API.
'use strict'
require('./test-world.js')
const assert=require('node:assert/strict')
const gate=rooms.gates.find(g=>g.name==='Kasbah'),hall=gate.room
let actions,saved,checks=0
const S=global.game={p:{},nearDoor:gate,jobs:{},discovered:[],hour:23,say(){},
 save(){saved=JSON.stringify(this.jobs)},
 ui:{card(type,area,title,body,choices){actions=choices}}}
rooms.use(S)
assert.equal(S.room,hall)
assert.equal(gate.pin.kind,'club')
const start={x:0,z:1.25},dirs=[[0,1],[1,0],[-1,0],[0,-1]]
let pos=start,walked=0,highest=0
function step(p){
 const q=rooms.worldPoint(hall,p.x,p.z)
 assert(!rooms.wall(hall,q.x,q.z,.25))
 Object.assign(S.p,q)
 const h=rooms.walk(S,true)
 assert(h>=.119&&h<=3.321)
 assert(Math.abs(h-hall.floor(pos.x,pos.z))<=.13,'Step too high')
 highest=Math.max(highest,h)
 pos=p;walked++
}
function reach(x,z){
 const queue=[pos],key=(x,z)=>x*1e5+z
 let seen=new Set([key(pos.x,pos.z)])
 for(let i=0;i<queue.length;i++){
   const p=queue[i]
   if(Math.hypot(p.x-x,p.z-z)<.25){
     const route=[]
     for(let j=i;j>0;j=queue[j].prev)route.push(queue[j])
     route.reverse().forEach(step)
     return
   }
   for(let [u,v] of dirs){
     const x=p.x+u/4,z=p.z+v/4,k=key(x,z)
     if(seen.has(k)||z<.25||Math.abs(x)>16||z>48)continue
     seen.add(k)
     const q=rooms.worldPoint(hall,x,z)
     if(!rooms.wall(hall,q.x,q.z,.25))queue.push({x,z,prev:i})
   }
 }
 assert.fail('No walk to '+x+' '+z)
}
function act(title,n=0){
 const p=hall.spots.find(o=>o.title===title)
 assert(p,'Missing '+title)
 reach(p.x,p.z)
 assert.equal(S.spot?.title,title)
 rooms.inspect(S)
 actions[n][1]?.()
 checks++
}
step(start)
act('One copy each')
act('Under the till')
assert.equal(S.jobs.colly,1)
reach(-12,34.25)
act('Onions?')
reach(11,34.25)
reach(11,24.25)
act('A show of hands')
assert.equal(JSON.parse(saved).colly,3)
assert(highest>3.31,'No staircase')
reach(11.5,3.5)
act('One copy each')
assert.equal(JSON.parse(saved).colly,4)
act('At the barrier')
act('One copy each',1)
assert.equal(JSON.parse(saved).colly,5)
for(let hour of [11,23]){
 S.hour=hour
 G.begin();hall.draw();hall.animate(17)
 for(let data of Object.values(G.end()))assert(data.every(Number.isFinite),'Nonfinite model')
}
reach(0,1.25)
assert.equal(S.nearDoor,gate)
rooms.use(S)
assert(!S.room&&!world.blocked(S.p.x,S.p.z,.25))
console.log('Kasbah ·',walked,'steps ·',checks,'inspections · both stairs, both photos, garden and exit')
