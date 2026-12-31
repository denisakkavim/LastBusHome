// Two rooms, one clock. Exercise the actual solids before opening and at
// every minute at which someone could come out onto the dance floor.
'use strict'
require('./test-world')
const assert=require('node:assert/strict')
const S=global.game={p:{},hour:15,time:0}
for(const name of ['Neon','Smack']){
  const a=S.room=rooms.all.find(r=>r.name===name),crowd=name==='Neon'?30:32
  S.p=rooms.worldPoint(a,0,1.5)
  const blocked=(x,z)=>{
    const p=rooms.worldPoint(a,x,z)
    return rooms.wall(a,p.x,p.z,.25)
  }
  const sounds=new Set()
  for(let i=0;i<1440;i++){
    S.hour=(i+.5)/60
    const people=a.onShift()
    if(i<100||i>=1340)assert.equal(people.length,crowd)
    if(i>=180&&i<1140)assert.equal(people.length,2)
    assert.equal(a.solids.length,a.blocks.length+people.length)
    for(const p of people)assert(blocked(p.x,p.z))
    for(let z=1;z<28;z+=.25)assert(!blocked(0,z))
    const quiet=i>=180&&i<1140
    assert.equal(a.sound==='quiet',quiet)
    assert.equal(a.zones[0].sound,a.sound)
    if(i%30===0){
      const calls=[]
      a.venueSound((...args)=>calls.push(args));sounds.add(JSON.stringify(calls))
      assert(a.lighting().flat().every(Number.isFinite))
      G.begin();a.animate(S.hour)
      for(const data of Object.values(G.end()))assert(data.every(Number.isFinite))
    }
  }
  assert.equal(sounds.size,4)
  // A person shouldn't appear on top of the player as the clock changes.
  const guest=a.onShift()[3]
  S.hour=15;S.p=rooms.worldPoint(a,guest.x,guest.z)
  assert(!blocked(guest.x,guest.z))
  S.hour=23
  assert(!blocked(guest.x,guest.z))
  S.p=rooms.worldPoint(a,0,1.5);S.hour+=1/60
  assert(blocked(guest.x,guest.z))
  console.log(name+' · every minute, aisle and guest collisions, four sound cues, finite models')
}
// Asset inspectors can initialise the same graph twice. The second run
// must be able to replace the furniture without duplicating occupants.
const size=()=>rooms.all.filter(a=>a.onShift).map(a=>[a.name,a.solids.length])
const before=size()
rooms.setup()
assert.deepEqual(size(),before)
function journey(){
  const S=game,el=s=>document.querySelector(s),events=[]
  const resume=!!S.readSave(),mode=resume?'resume':'fresh',full=S.query.has('roll')
  const mark=()=>document.body.dataset.shift=mode+' · '+events.join(' → ')
  const check=(ok,text)=>{if(!ok)throw Error(text+' after '+events.join(', '));events.push(text)}
  function frame(){
    S.render()
    if(S.renderer.gl.getError())throw Error('GL fault after '+events.at(-1))
  }
  function tick(){if(!S.panel)S.update(1/60)}
  function input(type,code){document.dispatchEvent(new KeyboardEvent(type,{code,key:code.at(-1),cancelable:true,bubbles:true}))}
  function key(code){input('keydown',code);tick();input('keyup',code)}
  function button(text,scope='#sheet'){
    const list=[...document.querySelectorAll(scope+' button')]
    const b=list.find(b=>b.textContent===text)||list.find(b=>b.textContent.includes(text))
    if(!b)throw Error('Missing '+text+' / '+list.map(o=>o.textContent).join(', '))
    b.click();tick()
  }
  function advance(h){
    for(let j=0;j<24&&Math.floor(S.hour)!==h;j++)key('KeyT')
    check(Math.floor(S.hour)===h,'T '+S.ui.time())
    frame()
  }
  function arrive(name,clue){
    key('KeyM')
    const field=el('#search')
    field.value=name;field.dispatchEvent(new Event('input'))
    button(name,'#results');button('Fast travel','.directions')
    key('KeyF')
    check(el('#sheet').textContent.includes(clue),name+' door note')
    key('Escape');key('KeyE')
    check(S.room?.name===name&&S.room.sound==='quiet',name+' by day')
    frame()
  }
  function move(axis,target){
    const here=()=>rooms.local(S.room,S.p)[axis]
    const plus=here()<target
    const code=axis==='x'?plus?'KeyA':'KeyD':plus?'KeyW':'KeyS'
    input('keydown',code)
    for(let i=0;Math.abs(here()-target)>.055;i++){
      if(i>800)throw Error('Stalled '+code+' '+target+' '+JSON.stringify(rooms.local(S.room,S.p)))
      tick()
    }
    input('keyup',code);tick()
  }
  function album(){
    key('KeyX')
    const print=el('#darkroom .print img')
    check(print?.alt.includes('The three of us')&&print.src.length>1500&&el('#darkroom em').textContent==='0 / 6','extra print')
    key('Enter');frame()
  }
  const id='millweir:lastbus:prints:1:checks'
  check(S.menu,'title')
  button(resume?'Continue':'Free roam','#opening')
  if(!resume){
    localStorage.removeItem(id)
    arrive('Smack','no queue')
    move('z',2.18);move('x',4.21)
    check(S.spot?.title==='The height wall','wall')
    key('KeyF');button('Stand for a photo')
    check(S.portrait?.heightWall&&el('#sheet').textContent.includes('from seven'),'solo')
    key('Escape');check(!S.portrait&&!localStorage.getItem(id),'cancel')
    let prior
    if(full){
      // Fill the first eleven slots with game camera exposures.
      key('KeyV');key('KeyC');key('KeyF');frame()
      for(let n=0;n<11;n++){key('Enter');frame()}
      key('KeyC');frame()
      prior=JSON.parse(localStorage.getItem(id))
      check(prior.length===11&&S.first,'eleven prints')
    }
    advance(22)
    check(S.room.onShift().length===32&&S.room.sound==='club','full house')
    key('KeyF');button('Stand for a photo')
    check(S.portrait?.heightWall&&el('#sheet').textContent.includes('Dev'),'friends')
    frame()
    if(S.query.has('preview'))return mark()
    button('Keep a print');frame()
    const saved=localStorage.getItem(id),roll=JSON.parse(saved)
    check(!S.portrait&&!S.panel&&roll.length===(full?12:1),'stored')
    if(full){
      check(roll[11].setting.includes('Ember')&&S.first,'film and view')
      check(JSON.stringify(roll.slice(0,11))===JSON.stringify(prior),'earlier prints unchanged')
      key('KeyF');button('Stand for a photo');button('Keep a print');frame()
      check(localStorage.getItem(id)===saved&&S.message.includes('Full roll')&&S.first&&!S.panel&&!S.portrait,'full roll')
    }
    album()
  }else{
    if(full)check(JSON.parse(localStorage.getItem(id)).length===12,'all twelve kept')
    check(S.finds.includes('Smack/The height wall')&&S.nearDoor,'saved location')
    album()
    check(el('#darkroom').classList.contains('enlarge'),'enlarge')
    key('Escape');key('Escape');key('KeyE')
    check(S.room?.name==='Smack','night re-entry')
    advance(3)
    check(S.room.sound==='quiet'&&S.room.onShift().length===2,'lights up')
    move('z',11.1);move('x',3.4);key('KeyF');button('Cherry')
    move('x',0);move('z',23.6);frame()
    check(S.zone?.name.includes('LED room')&&S.room.lighting().length===5,'deck test')
    move('z',1.5);key('KeyE')
    advance(15)
    arrive('Neon','navy coats')
    move('x',-3.1);key('KeyF');button('Try it upside down')
    move('x',0);advance(16)
    move('z',10.5);move('x',3.8);key('KeyF');button('Test the rig')
    check(S.room.lighting().length===5,'chandeliers')
    move('x',0);move('z',25.4)
    check(S.zone?.name.includes('Neon upstairs'),'upstairs')
    advance(19);check(!S.room.onShift().length,'doors')
    advance(21);check(S.room.onShift().length>0&&S.room.onShift().length<30,'arrivals')
    advance(0);check(S.room.onShift().length===30,'midnight')
    move('z',1.45);key('KeyE')
    check(!S.room,'street');frame()
  }
  mark()
}
if(process.argv.includes('--browser')){
  const fs=require('node:fs'),path=require('node:path'),url=require('node:url'),{spawnSync}=require('node:child_process')
  const root=path.join(__dirname,'..'),desk=path.join(root,'.work','club-shift')
  fs.mkdirSync(desk,{recursive:true})
  const page=path.join(desk,'test.html')
  const launcher=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  const src=launcher.replace('<head>','<head><base href="../../">')
    .replace('try{game.start()}',()=> 'window.runTests='+journey+';try{game.start()}')
  if(!src.includes('window.runTests=function journey'))throw Error('No input hook')
  fs.writeFileSync(page,src)
  const tag=Date.now(),preview=process.argv.includes('--preview'),full=process.argv.includes('--roll')
  for(const stage of preview?['preview']:['fresh','resume']){
    const cmd=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
      '--headless','--user-data-dir='+path.join(desk,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
      '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
      '--disable-extensions','--disable-sync','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
      '--window-size=1280,800','--virtual-time-budget=1500','--hide-scrollbars','--dump-dom',
      '--screenshot='+path.join(desk,stage+'.png'),
      url.pathToFileURL(page).href+'?test=1&title&save&clubSession='+tag+(preview?'&preview':'')+(full?'&roll':'')
    ],{encoding:'utf8',timeout:60000,maxBuffer:12*1024*1024})
    if(cmd.error)throw cmd.error
    const result=cmd.stdout.match(/data-shift="([^"]+)"/)?.[1]
    if(!result?.startsWith(preview?'fresh':stage)||cmd.status||!cmd.stdout.includes('id="fault" hidden'))
      throw Error(cmd.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result||cmd.stderr.slice(-300))
    console.log('Club shift ·',result)
  }
}
