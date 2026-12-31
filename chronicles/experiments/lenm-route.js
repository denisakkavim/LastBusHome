/* From the project root, node chronicles/experiments/lenm-route.js
   Radius .25 m. Explicit world-coordinate walk samples, no simulation of keys.
   A side trip starts separately at the foot of the club stair. */

const assert=require('node:assert/strict')
require('../../tools/test-world')
const m=unionInterior.room, S=global.game={p:{y:.12},hour:22,time:100,room:m,say:console.log}
unionInterior.select(0)
const route=[[-7,21],[-7,24.04],[1.17,24.04],[1.78,27.7,'A check ticket'],[-.4,28],[-.4,35.82],[-12.8,35.82,'The video wall'],[-.4,35.82],[0,40],[0,45],[-13,45],[-14.6,45],[-14.6,47.42],[-21.85,47.42,'The set list']]
const rouge=[[0,45],[0,51],[-7.32,52.09,'Last of the purple']]
let steps=0,high=0
function go(route){
 for(let i=1;i<route.length;i++){
  const [from,z]=route[i-1],[to,t,key]=route[i],n=Math.ceil(Math.hypot(to-from,t-z)/.041)
  for(let k=0;k<=n;k++){
   const x=from+(to-from)*k/n,y=z+(t-z)*k/n, p=rooms.worldPoint(m,x,y)
   assert(!rooms.wall(m,p.x,p.z,.25),'blocked '+[x,y,m.deck])
   Object.assign(S.p,p);const h=rooms.walk(S,false)
   assert(Math.abs(S.p.y-h)<.17,'step too tall')
   S.p.y=h;high=Math.max(high,h);steps++
  }
  if(key)assert.equal(S.spot?.title,key)
 }
}
go(route);assert.equal(m.deck,1)
go(route.slice().reverse());assert.equal(m.deck,0)
go(rouge);go(rouge.slice().reverse())
function blocked(x,z){const p=rooms.worldPoint(m,x,z);assert(rooms.wall(m,p.x,p.z,.25),'missing wall '+[x,z,m.deck])}
for(let level of [0,1]){
 unionInterior.select(level);S.p.y=.12+4.5*level
 blocked(-6,43.468);blocked(-6,46.502);blocked(level?-3.5:-12.8,45)
}
G.begin();m.draw();m.animate(45);const list=Object.values(G.end())
assert(list.every(ar=>ar.every(Number.isFinite)))
console.log({steps,high,parts:list.reduce((s,a)=>s+a.length/16,0)})
