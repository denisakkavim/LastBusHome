// node tools/check-vault.js. No browser profile, OS picker or player data.
// Load the actual level, story, save serializer and strict import checks.
'use strict'
require('./test-world')
const assert=require('node:assert/strict'),fixtures=require('./journey-cases')
const S=global.game={test:true,query:new URLSearchParams('vault'),frames:1,
  hour:15.37,time:.12,autoRain:true,first:false,volume:.25,detail:2,stage:0,
  discovered:[],free:false,choices:{},jobs:{},miles:0,rain:.12,car:null,
  focus(){return this.car||this.p},p:{...atlas.start,yaw:Math.PI}}
global.location={search:'?test=1&vault'}
const events={},disk=new Map()
global.addEventListener=(name,fn)=>events[name]=fn
let reject=0
global.localStorage={
  getItem:k=>disk.get(k)??null,
  setItem(k,v){if(reject>0&&--reject===0)throw Error('Synthetic storage limit');disk.set(k,v)},
  removeItem:k=>disk.delete(k)
}
require('../game/story')
require('../game/save')
require('../game/vault')
const {read,encode}=S.vault.check,store=S.journeyStore
const fs=require('node:fs'),path=require('node:path')
const gameDir=path.join(__dirname,'..','game')
const mentioned=new Set()
for(const file of fs.readdirSync(gameDir).filter(f=>f.endsWith('.js'))){
  const source=fs.readFileSync(path.join(gameDir,file),'utf8')
  for(const m of source.matchAll(/\bjobs\??\.(\w+)/g))mentioned.add(m[1])
}
assert.deepEqual([...mentioned].filter(key=>!S.vault.check.activities.includes(key)),[],
  'Describe newly persisted activities in game/vault.js')
const original=encode(store.current()),base=read(original)
assert(!('volume' in base)&&!('detail' in base))
const {valid,invalid}=fixtures(base)
const envelope=JSON.parse(original)
function wrap(journey){return JSON.stringify({...envelope,journey})}
for(const [label,j] of Object.entries(valid))assert.deepEqual(read(encode(j)),j,label)
const moved=structuredClone(valid['lived-in'])
moved.jobs={...moved.jobs,kitty:{round:4,cart:{},answer:1,mugs:true,best:[311,480,587],change:21},
  nightlight:{step:1,drink:'coffee'},vialli:{orders:1,shared:1,ticket:1,ready:300},
  aisle:{one:0,two:1},rootes:31,imcFit:1,letterHome:1,waveStart:21560,idlPass:false}
assert.deepEqual(read(encode(moved)),moved)
for(const [label,j] of Object.entries(invalid))assert.throws(()=>read(wrap(j)),Error,label)
let extra=0
for(const patch of [
  {stage:-1},{hour:24},{p:{x:0,z:0}},{p:{x:1e10,z:0,yaw:0}},{p:{...base.p,yaw:Infinity}},
  {moves:[[1]]},{moves:[null]},{jobs:{unexpected:true}},{jobs:{poolBest:[-1]}},
  {jobs:{run:'Pool Meadow'}},{jobs:{dips:null}},{jobs:{vialli:{orders:0,shared:3}}},
  {jobs:{nightlight:{step:2,drink:'orange'}}},{jobs:{twoCups:{order:'<menu>'}}},
  {goalRef:{kind:'point',name:'<i>',x:1,z:1}},{choices:{mop:1}},{stage:1,choices:{}},
  {visits:['Duplicate','Duplicate']},{finds:[true]},{visits:['x'.repeat(256)]},
  {engine:{running:true,lights:1,fail:false,crank:500}},{car:0},{deck:{x:0,z:25,yaw:1}},
  {volume:1},{jobs:JSON.parse('{"__proto__":{}}')},{constructor:0}
]){
  assert.throws(()=>read(wrap({...base,...patch})),Error,JSON.stringify(patch));extra++
}
for(const s of ['{}','[',JSON.stringify({...envelope,version:2}),original.replace('Last Bus Home','Other'), 'ģ'.repeat(600000)]){
  assert.throws(()=>read(s));extra++
}
assert.equal(disk.size,0)
const blocked=atlas.buildings.find(b=>world.dist(atlas.start,b)<75&&world.blocked(b.x,b.z,.25))
const recovered=read(wrap({...moved,p:{x:blocked.x,z:blocked.z,yaw:0}}))
assert(recovered.recovered&&recovered.stage===moved.stage&&!world.blocked(recovered.p.x,recovered.p.z,.25))
S.save()
const key=[...disk.keys()].find(k=>!k.endsWith(':options'))
disk.set(key+':previous',JSON.stringify(valid['delivery in free roam']))
const pristine=new Map(disk)
for(const n of [1,2]){
  reject=n
  assert(!store.replace(moved))
  assert.deepEqual(disk,pristine,'state after failed write '+n)
}
S.episode=true;assert(!store.replace(moved));S.episode=false
assert(store.replace(moved))
assert.deepEqual(read(encode(store.previous())),base)
events.pagehide()
assert.deepEqual(S.readSave(),moved)
console.log('Journey files · '+Object.keys(valid).length+' lived-in cases, '+(extra+Object.keys(invalid).length)+' rejections, map recovery, two interrupted writes, episode, backup and pagehide passed')
if(process.argv.includes('--browser'))require('./journey-reload')()
