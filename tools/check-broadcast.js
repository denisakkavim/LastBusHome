// Semantic check of the public broadcast with a clock and a recorder stub.
// Audio levels, actual pointer navigation and portable saves have separate tests.
'use strict'
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const rows=[],heard=[],seen=[],timers=new Map()
let card,id=0
const paper={
  append:r=>rows.push(r),
  querySelector(q){
    if(q==='button')return rows[0]
    return rows.find(r=>r.dataset.take===Number(q.match(/\d+/)?.[0]))
  }
}
const document={createElement(){return{dataset:{}}},querySelector(){return paper}}
const hud={task:{},target:{},prompt:{innerHTML:'E Leave'}},pixo={attempt:1,running:false}
const S={stage:9,choices:{},discovered:[],jobs:{},journal:[],
  $:id=>hud[id],p:{},focus(){return this.car||this.p},
  ui:{card:(kind,sub,title,body,actions)=>{rows.length=0;card={kind,body,actions}},
      mark:row=>assert.equal(row,rows[0],'Select the first recording in a journal without the desk')},
  say:m=>seen.push(m),audio:{snippet:k=>heard.push(k)}}
const context={
  game:S,atlas:{pois:[]},world:{parked:[pixo],dist:()=>100},document,clearTimeout:i=>timers.delete(i),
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
    rows.find(r=>r.textContent.includes(chapters[8].title)).onclick()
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

// Turn the key before the Cathedral, then compare a player who takes the bus.
S.panel=null;S.stage=7;S.car=pixo
function tick(){S.story.update(1/60)}
function tape(){
  S.story.journal()
  return rows.find(r=>r.textContent.includes('Pixo tape'))
}
tick();assert(!tape(),'A failed start is only half the take')
pixo.attempt=2;tick();assert(!tape(),'Still cranking')
pixo.running=true;tick();tick()
assert.equal(S.finds.length,1)
assert.match(chapters[7].scene(),/your tape of the Pixo/)
assert.match(tape().textContent,/Your Pixo tape/)
heard.length=0;tape().onclick();assert.deepEqual(heard,['car'])
// Continue rebuilds the field book before restoring the car.
S.finds=JSON.parse(JSON.stringify(S.finds));S.car=null;pixo.attempt=0;pixo.running=false
S.stage=8;assert.match(chapters[7].scene(),/your tape of the Pixo/)
S.finds=[];assert.match(chapters[7].scene(),/last winter/)
S.car=pixo;pixo.attempt=2;pixo.running=true;tick()
assert.match(tape().textContent,/Immy’s Pixo tape/,'A later drive must not replace Immy’s take')

// The Union has multiple doors. Mal stays by the Piazza, including if Jo
// enters via another door or walks to another floor of the building.
const pin={name:'The Copper Rooms'}
context.atlas.pois.push(pin)
S.car=null;S.stage=5;S.room={anchors:[{pin}]};S.gate={pin:{name:'The Dirty Duck'}}
tick();S.story.paint()
assert.match(hud.task.innerHTML,/Mal outside the Piazza doors/)
assert.equal(hud.prompt.innerHTML,'E Leave')
assert(!S.canRecord&&hud.target.hidden)
S.room.anchors=[];S.story.paint();assert.equal(hud.task.innerHTML,'')
S.gate={pin};S.story.paint();assert.match(hud.task.innerHTML,/Mal outside/)
S.free=true;S.story.paint();assert.equal(hud.task.innerHTML,'')
console.log('Pixo take and archive, replay, late ignition and indoor story directions passed')
