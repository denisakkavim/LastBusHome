// Test the actual local clock normals, all four hands and both civic
// approaches. Compare scene counters separately from timing real frames.
'use strict'
require('./test-world')
const assert=require('node:assert/strict')
const {PI,sin,cos,hypot,abs}=Math
const hall=atlas.buildings.find(b=>b.type==='townhall')
const pump=atlas.buildings.find(b=>b.type==='pump')
let ticks=0,steps=0,walks=0
for(let minute=0;minute<12*60;minute++){
  G.begin();paradeCivic.hands(minute/60,hall)
  const a=G.end().box
  assert.equal(a.length,16*8)
  for(let i=0;i<8;i++){
    const v=i*16,yaw=hall.yaw+Math.floor(i/2)*PI/2
    // Standing outside, the rightward screen direction is -local X.
    const right=-a[v+4]*cos(yaw)-a[v+6]*sin(yaw),up=a[v+5],angle=minute*2*PI/(i%2?720:60)
    assert(abs(right/hypot(right,up)-sin(angle))<1e-5&&abs(up/hypot(right,up)-cos(angle))<1e-5)
    assert.equal(a[v+12]<-35,true)
    ticks++
  }
}
G.begin();paradeCivic.hands(8,{x:500,z:500});assert.deepEqual(G.end(),{})
for(const b of [hall,pump]){
  const gate=rooms.gates.find(g=>g.name===b.name)
  const width=b===pump?19.7:2.62
  for(let u=-width;u<=width;u+=.179){
    let y=-.09
    for(let v=-1.264;v<-.24;v+=.023){
      const q=rooms.worldPoint(b,u,v-b.d*.5)
      let level=paradeCivic.stair(q.x,q.z)
      assert(level>=y&&level<.65,'Broken stair at '+b.name+' '+u+'/'+v)
      assert.equal(world.surface(q.x,q.z),level)
      assert(!world.blocked(q.x,q.z,.224),'Blocked stair at '+b.name+' '+u+'/'+v)
      y=level;steps++
    }
    assert(y>.365)
  }
  assert.equal(paradeCivic.stair(gate.pin.x,gate.pin.z),undefined)
  for(const lamp of b.floodlights)assert(world.lights.includes(lamp))
  const stats=[]
  for(let lod=0;lod<3;lod++){
    G.begin();building(b,lod)
    const branch=G.end()
    const cost=Object.values(branch).reduce((a,c)=>a+c.length/16,0)
    assert(cost<[1100,386,185][lod],b.name+' lod '+lod+' has '+cost)
    assert(branch.spaFan&&(lod===2||branch.spaRing),'Lost round openings at '+lod)
    if(b===pump){
      const columns=Array.from({length:branch.cyl.length/16},(_,i)=>i*16).filter(i=>abs(branch.cyl[i+5]-4.883)<.001)
      assert.equal(columns.length,16,'Missing sandstone shaft at '+lod)
    }
    stats.push(cost)
  }
  console.log(b.name,'·',stats.join(' / '),'static parts')
}
global.location={search:'?test=1'}
require('../game/core')
cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init()
game.story={dest:()=>null,update(){}}
for(let b of [hall,pump])for(let first of [true,false]){
  const gate=rooms.gates.find(g=>g.name===b.name)
  game.walkView=first
  assert(game.fastTravel(gate.pin))
  game.keys.add('KeyW')
  for(let i=0;i<90&&!game.room;i++)game.update(1/60)
  game.keys.clear()
  assert.equal(game.room?.name,b.name)
  assert.equal(game.first,first)
  rooms.use(game)
  assert(!game.room&&!world.blocked(game.p.x,game.p.z,.251))
  walks++
}
console.log('Civic frontages ·',ticks,'hand bearings,',steps,'tread samples and',walks,'visits')
