// Semantic check of the public broadcast with a clock and a recorder stub.
// Audio levels, actual pointer navigation and portable saves have separate tests.
'use strict'
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const rows=[],heard=[],seen=[],timers=new Map()
let card,id=0
const document={createElement(){return{}},querySelector(){return {append:r=>rows.push(r)}}}
const S={stage:9,choices:{},discovered:[],jobs:{},journal:[],
  ui:{card:(kind,sub,title,body,actions)=>{rows.length=0;card={kind,body,actions}}},
  say:m=>seen.push(m),audio:{snippet:k=>heard.push(k)}}
const context={
  game:S,atlas:{pois:[]},document,clearTimeout:i=>timers.delete(i),
  setTimeout(f,delay){assert(delay>=1400);timers.set(++id,f);return id}
}
context.window=context
vm.runInNewContext(fs.readFileSync('game/story.js','utf8'),context)
const chapters=S.story.story
S.journal=chapters.map(({name,title,clip})=>({name,title,clip,page:'previous edit'}))
const orders=[]
function star(a){
  orders.push(a)
  if(a.length===3)return
  for(let i=0;i<8;i++)if(!a.includes(i))star([...a,i])
}
star([])
assert.equal(orders.length,401)
const keys=chapters.flatMap(c=>c.key?[c.key]:[])
assert.equal(keys.length,6)
const clips=['water','bell','shutter','room','bus','queue','shutter','room']
const lines=['the river','the bell across the river','the shutter at Vialli’s','a chair scraping the floor',
  'the hiss of the bus','the queue','the roller doors at FarGo','the quiet in the ruins']
function advance(){
  while(timers.size){
    assert.equal(timers.size,1)
    const [[i,f]]=timers
    timers.delete(i);f()
    assert(heard.length<6,'Playback failed to stop')
  }
}
function open(){
  S.story.journal()
  return card.actions.find(([k])=>k==='Play the edit')[1]
}
for(let branch=0;branch<64;branch++){
  const c=S.choices=Object.fromEntries(keys.map((k,i)=>[k,(branch>>i)&1]))
  const ending=c.ending?'car':c.copy?'bell':'mug'
  assert(chapters[6].scene().includes(c.ticket?'got her ticket back':'the ticket’s Immy’s'))
  assert(chapters[7].scene().includes(c.ticket?'folding the ticket':'You give her the ticket.'))
  for(const order of orders){
    heard.length=seen.length=0
    S.mix=order.slice()
    const expected=(order.length?order:[0,5]).filter(i=>i!==1||ending!=='bell')
    if(!expected.includes(4))expected.push(4)
    const text=chapters[8].scene()
    assert(text.includes('Then '+expected.map(i=>lines[i]).join(', then ')+'.'))
    assert(text.includes(c.title?'Bills Extra':'Last Bus Home'))
    assert(text.includes(c.ending?'Go on, mate.':c.copy?'The bell dies away.':'A mug touches Formica.'))
    const play=open()
    rows[8].onclick()
    assert(card.body.startsWith(text),'Station review differs from Continue')
    play();advance()
    assert.deepEqual(heard,[...expected.map(i=>clips[i]),ending])
    assert.deepEqual(seen.slice(0,-1).map(m=>m.split('<br>')[1]),expected.map(i=>lines[i]))
    assert.deepEqual(S.mix,order)
  }
}
S.mix=[];heard.length=0
const play=open()
play();play();advance()
assert.deepEqual(heard,['water','water','queue','bus','car'])
play();S.story.journal()
assert(!timers.size,'Reopening the field book should cancel the old cue')
heard.length=0;play();S.panel='chapter';advance()
assert.equal(heard.at(-1),'water')
console.log('64 story states × 401 favourite orders passed, including both ticket paths, three endings, captions, review and interrupted playback')
