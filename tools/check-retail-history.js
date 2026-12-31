// Run with node tools/check-retail-history.js. The positions were recorded
// from the launcher's world before 3151b4b, never from a player's save.
'use strict'
const assert=require('node:assert/strict')
const fixtures=require('./journey-cases')
require('./test-world')
bus.init(world.nodes,world.route)
const mall={kind:'place',name:'Cannon Park Shopping Centre',x:-683.723892,z:-4825.277619}
const stop={kind:'stop',name:'Cannon Park',x:-767.848697,z:-4757.434677}
const charter={name:'Charter Avenue',x:-801.831081,z:-4879.398649}
const disk=new Map()
global.location={search:'?test=1&vault'}
global.localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v),removeItem:k=>disk.delete(k)}
global.addEventListener=()=>{}
const S=global.game={
  test:true,query:new URLSearchParams('vault'),frames:1,hour:15,time:79,autoRain:true,
  first:false,volume:.24,detail:2,stage:0,discovered:[],free:false,choices:{},jobs:{},
  miles:0,rain:.12,car:null,p:{...atlas.start,yaw:Math.PI},
  focus(){return this.p},warp(p,yaw){Object.assign(this.p,p,{yaw})},say(){},
  navigate(q){this.goal=q;this.path=world.footRoute(this.p,q)}
}
require('../game/story')
require('../game/save')
require('../game/vault')
const {read,encode}=S.vault.check
const base=read(encode(S.journeyStore.current()))
const history=fixtures(base).valid['lived-in']
assert(S.save())
const key=[...disk.keys()].find(k=>!k.endsWith('options'))
assert(key)
for(const [from,yaw] of [[mall,7.483185],[stop,4.431852],[charter,.1]]){
  const p={x:from.x,z:from.z,yaw}
  const prior={...history,p,goalRef:mall,busGoalRef:stop}
  // Both portable and automatic saves should resolve the old coordinates.
  const portable=read(encode(prior))
  assert(!world.blocked(portable.p.x,portable.p.z,.25))
  disk.set(key,JSON.stringify(prior))
  S.goal=null
  S.busGoal=null
  S.path=null
  S.load()
  assert.equal(S.journal.length,history.stage)
  for(const k of ['visits','finds','discovered','choices','mix'])assert.deepEqual(S[k],history[k])
  assert.deepEqual(S.jobs.kitty,history.jobs.kitty)
  assert.equal(portable.goalRef.name,mall.name)
  assert.equal(portable.busGoalRef.name,stop.name)
  assert.equal(S.goal,atlas.cannon.pin)
  assert.equal(S.busGoal.name,'Cannon Park')
  // The platform index holds one marker per stop. Either kerb is legal.
  assert(S.busGoal.lines.includes('11')&&bus.nearest(S.busGoal.x,S.busGoal.z)===S.busGoal)
  assert(!world.blocked(S.p.x,S.p.z,.25))
  assert(world.dist(portable.p,S.p)<.001)
  if(!world.blocked(from.x,from.z,.25))assert(world.dist(from,S.p)<.001)
  const route=[S.p,...S.path,S.goal]
  for(let i=1;i<route.length;i++)assert(world.walkable(route[i-1],route[i]),from.name+' walking leg '+i)
  console.log(from.name+' · '+(world.dist(from,S.p)>.001?'recovered':'stayed')+' · '+S.path.length+' walking nodes')
}
console.log('Legacy Cannon Park · six scenes, visits, finds, basket, waypoints and walk to the new shops passed.')
