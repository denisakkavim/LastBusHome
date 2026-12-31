// Geometry is evaluated against the same map and static collision data as play.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const here=atlas.pois.find(q=>q.name==='The Piazza')
const halls=[
 ['Rootes',6,725,1090],['Whitefields',11,776,995],['Jack Martin',11,876,967],
 ['Arthur Vick',10,939,906],['Bluebell',12,800,1113],['Tocil',24,885,838],
 ['Claycroft',10,914,715]
]
let centres=0, samples=0, visits=0
const S={p:{},say(){},discovered:[]}
function clear(a,b,name){
 const n=Math.ceil(world.dist(a,b)/.24)
 for(let i=0;i<=n;i++){
   const t=n?i/n:0
   const x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t
   assert(!world.blocked(x,z,.25),name+' · obstructed at '+x+', '+z)
   samples++
 }
}
for(const [name,count,X,Y] of halls){
 const blocks=atlas.buildings.filter(b=>b.name===name)
 assert.equal(blocks.length,count,name+' wings')
 const centre=k=>blocks.reduce((a,b)=>a+b[k],0)/blocks.length
 const [x,y]=atlas.fit.inv(centre('x'),centre('z'))
 assert(Math.hypot(x-X,y-Y)<6,name+' displaced as a group')
 assert.equal(blocks.filter(b=>b.hallWing===0).length,1,name+' needs one signed door')
 centres+=count
 const gate=rooms.gates.find(g=>g.name===name)
 const walk=world.route(here,gate.pin,false)
 assert(walk.length>1,name+' route missing')
 const points=[here,...walk,gate.pin]
 for(let i=1;i<points.length;i++)clear(points[i-1],points[i],name)
 assert(world.dist(walk.at(-1),gate.pin)<4,name+' path too far from door')
 // Approach from the actual map pin. Traverse the threshold and leave by E.
 const end=rooms.worldPoint(gate,0,-.85)
 clear(gate.pin,end,name)
 S.p={...end};S.yaw=gate.yaw+Math.PI
 rooms.walk(S,true)
 assert.equal(S.room?.name,name)
 assert.equal(S.nearDoor,gate)
 rooms.use(S)
 assert(!S.room&&world.dist(S.p,gate.pin)<.25,name+' exit')
 visits++
}
assert.equal(S.discovered.length,7)
for(const marker of ['Bluebell lake','Tocil lake','Tocil backwater','Tocil pool']){
 const w=atlas.water.find(w=>w.name===marker)
 assert(w?.points.length>=8,marker+' water missing')
}
assert.equal(world.fittings.filter(f=>f.kind==='Woodland sign').length,3)
console.log({centres,visits,samples})
