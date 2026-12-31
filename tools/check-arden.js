// node tools/check-arden.js [--browser]
// Exercise the room and portable save file with either slip found first.
// The optional Chrome pass uses fast travel, W motion, E/F events and buttons.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..')
require(root+'/tools/test-world')
const S=global.game={test:true,query:new URLSearchParams('vault'),frames:1,
  hour:16.42,time:.11,autoRain:true,first:false,volume:.25,detail:2,stage:0,
  discovered:[],free:false,choices:{},jobs:{},miles:0,rain:.12,car:null,
  focus(){return this.car||this.p},p:{...atlas.start,yaw:Math.PI},
  say(){},navigate(){},warp(p,yaw){rooms.reset(this);Object.assign(this.p,p,{yaw});this.yaw=yaw}}
global.location={search:'?test=1&vault'}
global.addEventListener=()=>{}
const disk=new Map()
global.localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)}
require(root+'/game/story')
require(root+'/game/save')
require(root+'/game/vault')

function shift(barFirst,browser){
  const S=game,g=rooms.gates.find(q=>q.name==='Arden'),a=g.room,{read,encode}=S.vault.check
  let actions=[],printed=0,steps=0
  const assert=(ok,note)=>{if(!ok)throw Error(note)}
  if(!browser)S.ui={card(type,area,title,content,buttons){actions=buttons}}
  function tap(code){
    if(!browser)return code==='KeyE'?rooms.use(S):rooms.inspect(S)
    for(const type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
  }
  function choose(name){
    if(browser){
      const b=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent===name)
      assert(b,'Missing button '+name);b.click()
    }else{
      const button=actions.find(b=>b[0]===name)
      assert(button,'No action '+name);actions=[];button[1]?.()
    }
  }
  function walk(x,z){
    if(browser){
      const target=rooms.worldPoint(a,x,z)
      const key=type=>document.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',key:'w',bubbles:true,cancelable:true}))
      key('keydown')
      for(let i=0;i<220&&world.dist(S.p,target)>.118;i++){
        S.yaw=Math.atan2(target.x-S.p.x,S.p.z-target.z)
        S.update(1/30);steps++
      }
      key('keyup');S.update(.01)
      assert(S.room===a&&world.dist(S.p,target)<.12,'Stopped at '+JSON.stringify(rooms.local(a,S.p))+' targeting '+x+','+z)
      return
    }
    // A connected path, sampled every 10 cm against the room capsule.
    const start=rooms.local(a,S.p),n=Math.max(1,Math.ceil(Math.hypot(x-start.x,z-start.z)*10))
    for(let j=1;j<=n;j++){
      const p=rooms.worldPoint(a,start.x+(x-start.x)*j/n,start.z+(z-start.z)*j/n)
      assert(!rooms.wall(a,p.x,p.z,.26),'Blocked before '+x+','+z)
      Object.assign(S.p,p);steps++
    }
    rooms.walk(S,false)
    assert(S.room===a,'Unexpected exit')
  }
  function enter(){
    browser?S.update(.01):rooms.walk(S,false)
    assert(S.nearDoor===g,'Lost Westwood door');tap('KeyE');walk(0,3.32)
  }
  function inspect(title,name){
    assert(S.spot?.title===title,'Expected '+title+' at '+JSON.stringify(rooms.local(a,S.p)))
    tap('KeyF');choose(name)
  }
  function checkSave(){
    const copy=read(encode(S.journeyStore.current()))
    assert(JSON.stringify(copy.jobs.arden)===JSON.stringify(S.jobs.arden),'Journey lost the booking')
    assert(!copy.recovered&&world.dist(copy.p,g.pin)<3,'Did not save at the door')
    S.jobs={};S.load()
    assert(JSON.stringify(copy.jobs.arden)===JSON.stringify(S.jobs.arden),'Resume lost the booking')
    enter()
  }
  function slip(bar){
    walk(4.98,3.32)
    if(bar){
      walk(4.98,8.64);inspect('Tea break','Press firmly')
      walk(4.98,12.46);walk(-5.17,12.46);inspect('A change from the studio','Copy it for reception')
      walk(4.98,12.46)
    }else{
      walk(4.98,2.17);inspect('The running order','Print a copy for reception');printed++
    }
    walk(4.98,3.32);walk(0,3.32)
  }
  assert(g.pin.entry&&world.route(atlas.start,g.pin,false).length,'No route to Arden')
  if(browser)assert(S.fastTravel(g.pin),'Fast travel failed')
  else S.warp(g.pin,g.pin.yaw)
  enter()
  inspect('A wake-up call','Have a look')
  slip(barFirst);checkSave();slip(!barFirst)
  inspect('A wake-up call','Work out the call time')
  for(const t of ['06.57','07.03']){
    choose(t);assert(!S.jobs.arden.alarm,'Accepted '+t);choose('Try another time')
  }
  choose('06.53');choose('Test the double ring')
  const j=S.jobs.arden
  assert(j.amended&&j.order&&printed===1&&j.tea&&j.alarm==='06.53','Unfinished night sheet')
  checkSave()
  inspect('The night sheet','Step away')
  if(browser){
    S.render();assert(!S.renderer.gl.getError(),'WebGL error')
  }else{
    G.begin();a.draw(0);a.animate(S.time)
    for(const data of Object.values(G.end()))assert(data.every(Number.isFinite),'Invalid room mesh')
  }
  walk(0,1.3);tap('KeyE')
  assert(!S.room&&!world.blocked(S.p.x,S.p.z,.26)&&world.dist(g.pin,S.p)<3,'Bad exit')
  return steps
}
for(const first of [false,true]){
  S.jobs={};S.visits=[];S.finds=[]
  const n=shift(first,false)
  console.log('Arden · '+(first?'bar':'printer')+' first · '+n+' clear samples, both retries, two portable files, two resumes and exit passed')
}
// The late desk and the two bar shifts follow the clock. The note stays.
{
  const assert=require('node:assert/strict'),room=rooms.all.find(q=>q.name==='Arden')
  const previous=cast.person,seen=[]
  S.jobs={}
  try{
    cast.person=(p,...args)=>{seen.push(p.seed);return previous(p,...args)}
    for(const h of [6.99,7,11.99,12,13.99,14,17.49,17.5,22.99,23]){
      S.hour=h
      const night=h<7||h>=23,serving=(h>=12&&h<14)||h>=17.5
      seen.length=0;G.begin();room.animate(.3);G.end()
      assert.equal(seen.length,serving?4:1,'Bar staff at '+h)
      assert.equal(room.spots[0].text.includes('night porter'),night,'Desk shift at '+h)
      assert.ok(room.spots.find(q=>q.title==='A change from the studio'))
    }
  }finally{cast.person=previous}
  console.log('Arden · ten checks across both bar services and the change to the night porter passed')
}
if(process.argv.includes('--browser')){
  const dir=path.join(root,'.work','arden-check'),page=path.join(dir,'check.html')
  const url=pathToFileURL(path.join(root,'Last Bus Home.html'))
  const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>','<head><base href="'+new URL('.',url).href+'">')
    .replace('try{game.start()}',()=>shift+';window.runTests=()=>{try{document.body.dataset.arden=shift(true,true)}catch(e){document.body.dataset.reason=encodeURIComponent(e.stack)}};try{game.start()}')
  fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(page,html)
  const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  const result=require('node:child_process').spawnSync(chrome,['--headless','--user-data-dir='+path.join(dir,'profile'),
    '--disable-background-networking','--disable-component-update','--host-resolver-rules=MAP * ~NOTFOUND',
    '--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
    '--disable-breakpad','--disable-crash-reporter','--window-size=1320,840','--virtual-time-budget=1800','--dump-dom',
    pathToFileURL(page).href+'?test=1&vault&arden='+Date.now()],{encoding:'utf8',timeout:50000,maxBuffer:4e6})
  if(result.error)throw result.error
  if(result.status!==0||!result.stdout.match(/data-arden="[0-9]+"/))
    throw Error(decodeURIComponent(result.stdout.match(/data-reason="([^"]+)"/)?.[1]||'Browser test failed'))
  console.log('Arden · offline Chrome · '+result.stdout.match(/data-arden="([0-9]+)"/)[1]+' forward steps, fast travel, E/F keys, buttons, resume and WebGL passed')
}
