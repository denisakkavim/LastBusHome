// Car saves created from the pre-refit map. Simulate both a fresh import
// and Continue without ever opening the player's profile.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
bus.init(world.nodes,world.route)
global.addEventListener=()=>{}
global.location={search:'?test=1&vault'}
const disk=new Map(),origin={...atlas.start,yaw:Math.PI}
global.localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v),removeItem:k=>disk.delete(k)}
const S=global.game={
  test:true,query:new URLSearchParams('vault'),frames:1,hour:15,time:.12,autoRain:true,volume:.2,
  first:false,stage:0,choices:{},jobs:{},discovered:[],free:true,miles:12,rain:.4,car:null,
  p:{...origin},focus(){return this.car||this.p},warp(p,yaw){Object.assign(this.p,p,{yaw})},
  say(message){this.lastMessage=message},navigate(q){this.goal=q}
}
require('../game/story')
require('../game/save')
require('../game/vault')
const {read,encode}=S.vault.check,store=S.journeyStore
const start=store.current()
assert(S.save())
const key=[...disk.keys()].find(k=>!k.endsWith('options'))
const former='hatch/15874344/-778.103/-4906.281',taxi='taxi/17332719/-787.840/-4893.025'
function vehicle(id,p){
  const [type]=id.split('/')
  return {...start,p,car:445,bay:id,moves:[[445,type,p.x,p.z,p.yaw,3,id]],
    engine:{running:true,fail:false,crank:0,lights:2}}
}
function restore(data){
  const incoming=read(encode(data))
  disk.set(key,JSON.stringify(incoming))
  S.load()
}
const n=world.parked.length
const point={x:1403,z:-6020,yaw:Math.PI}
restore(vehicle(former,point))
assert.equal(S.car?.seed,15874344)
assert.equal(S.car.type,'hatch')
assert(S.car.running)
assert.equal(S.headlights,2)
assert.equal(S.car.attempt,3)
assert.equal(S.car.x,point.x)
assert.equal(world.parked.length,n+1)
S.car.z+=1
const next=read(encode(store.current()))
assert.equal(next.car,n)
assert.equal(next.bay,former)
restore(next)
assert.equal(S.car.z,point.z+1)
assert.equal(world.parked.length,n+1)
const pixo=world.parked[0]
restore(vehicle(taxi,{x:pixo.x,z:pixo.z,yaw:pixo.yaw}))
assert(!S.car)
assert(S.lastMessage.includes('on foot'))
assert(world.dist(pixo,S.p)>2)
assert.equal(world.parked.length,n+1)
const both=vehicle(taxi,{x:1403,z:-6042,yaw:Math.PI})
both.moves.push(next.moves[0])
restore(both)
assert.equal(S.car?.seed,17332719)
assert.equal(S.car.type,'taxi')
assert.equal(world.parked.length,n+2)
assert.equal(read(encode(store.current())).moves.length,2)
console.log('Retired bays · restore driver in Coventry twice, preserve vehicle identities, reject occupied space and keep both cars on transfer')
