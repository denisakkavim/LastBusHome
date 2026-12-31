// The path from Tocil through to the lawn, the U1 and the medical teaching doors.
'use strict'
const assert=require('node:assert/strict')
require('./test-world.js')
const {p}=atlas.fit
const place=n=>atlas.pois.find(o=>o.name===n)
function point(X,Y){
  const [x,z]=p(X,Y)
  return {x,z}
}
const near=(q,X,Y,e=2)=>assert(q&&world.dist(point(X,Y),q)<e,'Approach moved '+q?.name)
const stop=atlas.stops.find(s=>s.name==='Gibbet Hill')
near(stop,1002,1335)
near(atlas.buildings.find(b=>b.name==='Warwick Medical School'),1139,1316)
near(atlas.buildings.find(b=>b.name==='Medical Teaching Centre'),1059,1319)
near(atlas.buildings.find(b=>b.name==='Gibbet Hill'),1105,1298)
assert(world.blocked(...p(1106,1336),.26),'Pool must have a bank')
const houses=atlas.buildings.filter(b=>b.scholarHouse)
assert.equal(houses.length,6)
for(const b of houses){
  const d=world.dist(point(1162,1250),b)
  assert(d>15&&d<16,'Surveyed distance from the lawn')
  assert(world.dist(rooms.worldPoint(b,0,-4),point(1162,1250))<d,'Doors face the lawn')
}
const targets=['Medical Teaching Centre','Gibbet Hill','Warwick Medical School','Houses for Visiting Mathematicians']
let samples=0
for(const name of targets){
  const dst=place(name)
  assert(dst?.entry,'Missing room '+name)
  for(const src of [stop,point(1048,1247),...targets.filter(q=>q!==name).map(place)]){
    const path=world.route(src,dst,false)
    assert(path.length,'No route to '+name)
    let a=src
    for(const b of [...path,dst]){
      const n=Math.max(1,Math.ceil(world.dist(a,b)*10))
      for(let j=0;j<=n;j++){
        const x=a.x+(b.x-a.x)*j/n,z=a.z+(b.z-a.z)*j/n
        assert(!world.blocked(x,z,.27),'Footpath obstruction heading for '+name+' from '+(src.name||'Tocil')+' near '+x+', '+z)
        samples++
      }
      a=b
    }
  }
}
// Exercise the study board without a browser or persistent player save.
const study=rooms.gates.find(q=>q.name===targets[3])
assert(study,'Visitor study missing')
let lastMenu,saved
const S=global.game={p:{},jobs:{},discovered:[],nearDoor:study,say(){},
  save(){saved=JSON.stringify(this.jobs)},
  ui:{card(type,area,title,body,buttons){lastMenu=buttons}}}
const draw=()=>{
  G.begin()
  rooms.actors(S)
  return Object.values(G.end()).reduce((n,v)=>n+v.length/16,0)
}
function visit(){
  S.nearDoor=study
  rooms.use(S)
  assert(S.room===study.room)
  Object.assign(S.p,rooms.worldPoint(S.room,0,4.63))
  rooms.walk(S,true)
  assert.equal(S.spot?.title,'The handshake')
  rooms.inspect(S)
}
visit()
const blank=draw()
lastMenu[0][1]()
assert(!S.jobs.handshake)
lastMenu[1][1]()
assert(saved&&S.jobs.handshake)
rooms.reset(S)
S.jobs=JSON.parse(saved)
visit()
assert.equal(draw()-blank,16,'Fifteen chalk marks and a label')
assert.equal(lastMenu.length,1,'Already completed')
console.log('Gibbet Hill · '+houses.length+' blocks for visiting academics, 20 routes, '+samples+' clear walking samples and a solved return visit')
