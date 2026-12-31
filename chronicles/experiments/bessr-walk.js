// Quarter-metre four-way walk from the Atrium. Exercise the union's actual
// colliders, spot lookup, quiz callbacks and job serialisation without a GL context.
'use strict'
const assert = require('node:assert/strict')
require('../../tools/test-world')
const room = unionInterior.room
unionInterior.select(1)
function blocked(x,z) {
  const p=rooms.worldPoint(room,x,z)
  return rooms.wall(room,p.x,p.z,.25)
}
const queue=[[16,22.5]],seen=new Set()
for(const [x,z] of queue){
  const k=x+','+z
  if(x<5||x>26||z<22||z>56||seen.has(k)||blocked(x,z))continue
  seen.add(k)
  queue.push([x-.25,z],[x+.25,z],[x,z-.25],[x,z+.25])
}
const targets=[[24.75,45],[25.75,45],[9.5,27],[11,51.5],[11,54],[20.5,51.5],[20.5,54]]
for(const p of targets)assert(seen.has(p.join(',')),'Inaccessible from the Atrium — '+p)
const spots=room.spots.filter(p=>p.x>5&&p.z>22)
assert.equal(spots.length,5)
for(let p of spots){
  assert(!blocked(p.x,p.z),'blocked — '+p.title)
  assert(seen.has([p.x,p.z].map(a=>Math.round(a*4)/4).join(',')),'unreachable — '+p.title)
}
assert(blocked(8,39)&&blocked(7,49.5)&&blocked(7,54)&&blocked(14.75,51.5)&&blocked(16,55.7),'bar, bench, glazing, rail')
G.begin()
room.draw(0)
room.animate(18)
for(const mesh of Object.values(G.end()))assert(mesh.every(Number.isFinite))
let buttons,heading,saved
const questions=new Set()
const g=global.game={room,spot:spots.find(o=>o.title.startsWith('Cleverducks')),jobs:{},
 save(){saved=JSON.stringify(g.jobs)},
 ui:{card(kind,name,h,text,actions){
   buttons=actions;heading=h
   if(h==='Local knowledge')questions.add(text.match(/<strong>(.*?)<\/strong>/)[1])
 }}}
rooms.inspect(g)
assert.equal(buttons[0][0],'Take the pencil')
buttons[0][1]()
for(const k of [1,2,0,1,2])buttons[k][1]()
assert.equal(heading,'5 out of five')
g.jobs=JSON.parse(saved)
buttons[1][1]()
for(const k of [2,2,2,1,0])buttons[k][1]()
assert.equal(heading,'0 out of five')
assert.deepEqual(JSON.parse(saved).ducks,{best:5,played:2})
for(const sheet of [[0,2,1,2,0],[1,0,2,0,1]]){
  buttons[1][1]()
  for(const k of sheet)buttons[k][1]()
  assert.equal(heading,'5 out of five')
}
assert.equal(questions.size,20)
console.log(seen.size+' reachable quarter-metre grid points, both balcony routes, the Graduate, Whitefields, five spots, finite geometry and four rounds passed.')
