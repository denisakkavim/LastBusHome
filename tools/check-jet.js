// Enter The Jet from the kerb, walk to each item, solve three ways and reload.
// Headless Node provides disposable storage and only the DOM of a dialogue card.
'use strict'
const assert=require('node:assert/strict')
require('./test-world.js')
const slots=new Map(),buttons=[]
global.localStorage={getItem:k=>slots.get(k)??null,setItem:(k,v)=>slots.set(k,v)}
global.location={search:'?test=jet&save'}
global.addEventListener=()=>{}
const classList={add(){},remove(){},toggle(){},contains(){return false}}
const list={append:b=>buttons.push(b),get firstElementChild(){return buttons[0]}}
const sheet={dataset:{},querySelector:()=>list,replaceChildren(){buttons.length=0}}
global.document={body:{classList},getElementById:()=>sheet,querySelector:()=>null,
  createElement:()=>({dataset:{},classList})}
for(const script of ['core','ui','story','atlas-ui','save'])require('../game/'+script)
const S=game,gate=rooms.gates.find(g=>g.name==='The Jet')
assert(gate,'Wire game/jet.js after game/academic.js')
cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init();S.story.init()
function walk(x,z){
  const p=rooms.worldPoint(gate,x,z)
  S.key({code:'KeyW'})
  for(let i=0;i<450&&world.dist(S.p,p)>.086;i++){
    S.yaw=Math.atan2(p.x-S.p.x,S.p.z-p.z)
    S.update(1/60)
  }
  S.keys.clear()
  assert(world.dist(S.p,p)<.1,'Blocked going to '+x+','+z)
}
function inspect(spot,button=0){
  assert.equal(S.spot,gate.room.spots[spot])
  S.key({code:'KeyF'})
  assert.equal(S.panel,'souvenir')
  buttons[button].onclick()
}
for(let ending=1;ending<=3;ending++){
  S.jobs={}
  assert(S.fastTravel(gate.pin))
  S.update(.016)
  assert.equal(S.nearDoor,gate)
  walk(0,7.7);assert.equal(S.room,gate.room)
  inspect(0)
  walk(0,1.69);walk(5.94,1.69)
  inspect(1)
  walk(6.17,9.82);walk(8.18,9.82)
  inspect(3)
  walk(6.37,9.81);walk(6.37,7.07);walk(-6.44,7.07)
  walk(-6.44,9.82);walk(-8.16,9.82)
  inspect(2)
  assert.equal(S.jobs.jet.bits,7)
  walk(-6.33,9.81);walk(-6.33,7.03);walk(0,7.03)
  inspect(0,ending-1)
  assert.equal(S.jobs.jet.ending,ending)
  buttons[0].onclick()
  walk(0,-1.8)
  assert.equal(S.room,null)
  S.jobs={};S.load()
  assert.equal(S.jobs.jet.ending,ending)
  assert.equal(S.room,null);assert(world.dist(S.p,gate.pin)<.18)
}
console.log('The Jet · 3 walks from kerb to bar, 9 clues, 3 outcomes, 3 save restores')
