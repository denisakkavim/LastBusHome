// node tools/check-flyloft.js [--stats] [--browser [--cue]]
// One unbroken walk from the Albany Road pavement. Follow both aisles,
// run the cues, try a poor run, load the saved game, then leave via E.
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

function trip(browser){
  const S=game,g=rooms.gates.find(q=>q.name==='The Albany Theatre'),a=g.room,{read,encode}=S.vault.check
  let actions=[],steps=0
  const assert=(ok,msg)=>{if(!ok)throw Error(msg)}
  if(!browser)S.ui={card(type,area,title,content,buttons){actions=buttons}}
  function tap(code){
    if(!browser&&code.startsWith('Digit'))return a.flyloft.call(S,+code.slice(-1))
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
  function step(dt){
    if(browser)S.update(dt)
    else{S.time+=dt;rooms.walk(S,false)}
  }
  function walk(x,z){
    const target=rooms.worldPoint(a,x,z),before=S.room
    if(browser){
      const key=type=>document.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',key:'w',bubbles:true,cancelable:true}))
      key('keydown')
      for(let i=0;i<920&&world.dist(S.p,target)>.12;i++){
        S.yaw=Math.atan2(target.x-S.p.x,S.p.z-target.z);step(1/30);steps++
      }
      key('keyup');step(.01)
      assert(world.dist(S.p,target)<.121,'Stopped at '+JSON.stringify(rooms.local(a,S.p))+' aiming at '+x+','+z)
    }else{
      const p=rooms.local(a,S.p),n=Math.max(1,Math.ceil(world.dist(p,{x,z})*10))
      for(let j=1;j<=n;j++){
        const q=rooms.worldPoint(a,p.x+(x-p.x)*j/n,p.z+(z-p.z)*j/n)
        assert(!(S.room?rooms.wall(a,q.x,q.z,.26):world.blocked(q.x,q.z,.26)),'Blocked on the way to '+x+','+z)
        Object.assign(S.p,q);steps++;step(1/30)
      }
    }
    assert(S.room===before,'Unexpected threshold')
  }
  function render(){
    if(browser){
      S.render();assert(!S.renderer.gl.getError()&&!S.view.rain,'Failed interior frame')
    }else{
      G.begin();a.draw(0);a.animate(S.time)
      const groups=G.end()
      for(const data of Object.values(groups))assert(data.every(Number.isFinite),'Non-finite geometry')
      assert(groups.albanyVelvet.length/16===620,'Lost a seat')
    }
  }
  function enter(){
    step(.01)
    const first=S.first
    assert(S.nearDoor===g,'Missing theatre door')
    tap('KeyE');step(.01)
    assert(S.room===a&&S.first===first,'Door changed perspective')
    walk(0,1.74)
  }
  function inspect(title,label='Put it back'){
    assert(S.spot?.title===title,'Expected '+title+', got '+S.spot?.title)
    tap('KeyF');choose(label)
  }
  function take(rate,quality){
    inspect('The missing cue',rate===1?'Call the cues':'Rehearse at half speed')
    const start=S.time
    const until=beat=>{
      const end=start+beat/rate
      while(S.time<end-.0001)step(Math.min(.08,end-S.time))
    }
    const press=(beat,n)=>{until(beat);tap('Digit'+n)}
    if(quality==='missed'){
      press(1.86,1);press(6.33,3)
      // Deliberately late on cue three. A crew member must cover it.
      until(11.12)
    }else{
      press(2.92,1);render()
      press(6.48,2);render()
      press(9.887,3);render()
    }
    until(13.34)
    assert(S.jobs.flyloft===(quality==='missed'?0:3),'Bad '+quality+' take, score '+S.jobs.flyloft)
  }
  assert(g.pin.entry&&world.route(atlas.start,g.pin,false).length,'No route to Albany Road')
  if(browser){
    // Start on the Parade with a keyboard map search. Take the cab to
    // the real kerb, skip the ride, and follow the pavement to the gate.
    const key=code=>{
      for(const type of ['keydown','keyup'])(document.activeElement||document).dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
    }
    key('KeyM');key('Slash')
    const field=document.querySelector('#search')
    field.value=g.name;field.dispatchEvent(new Event('input',{bubbles:true}));key('Enter')
    assert(document.querySelector('#pin h2').textContent===g.name,'Map lost the pin')
    key('KeyH');key('Enter');step(.03)
    const t=S.hire.trip
    assert(t?.phase==='coming','No cab coming')
    S.yaw=Math.atan2(t.pickup.x-S.p.x,S.p.z-t.pickup.z)
    S.keys.add('KeyW')
    for(let j=0;j<390&&world.dist(t.pickup,S.p)>1;j++)step(1/30)
    S.keys.clear()
    for(let j=0;j<2100&&t.phase!=='waiting';j++)step(1/30)
    assert(t.phase==='waiting','No cab waiting')
    key('KeyE');step(.05);assert(S.hire.riding,'Cannot board')
    key('KeyE');step(.05)
    assert(!S.hire.trip&&S.goal?.name===g.name&&S.readSave()?.jobs.cabStop===g.name,'No saved address or onward route')
    const kerb=rooms.local(g,S.p)
    walk(kerb.x,-6.73)
  }else{
    S.warp(g.pin,g.pin.yaw)
    step(.01);walk(-4,-2.25)
  }
  // Reach the threshold via the opening in the rail.
  walk(-4,-6.73);walk(-4,-2.25);walk(0,-1.92)
  enter();render()
  walk(6,1.74);inspect('A ticket with no price')
  walk(-6,1.74);inspect('Half-time oranges')
  walk(0,1.74);walk(0,8.31)
  inspect('The missing cue','Call the cues');walk(5.42,8.31)
  assert(S.jobs.flyloft===undefined,'A cancelled run advanced the record')
  walk(0,8.31);take(1,'missed');take(.5,'perfect')
  if(browser){
    const first=S.first;tap('KeyV')
    assert(first!==S.first,'No first-person toggle')
  }
  walk(5.42,8.31);walk(5.42,29.78);walk(5.98,29.78)
  walk(5.98,33.15);walk(2.2,33.15);inspect('The last page');render()
  walk(-5.98,33.15);walk(-5.98,29.78);walk(-5.42,29.78);walk(-5.42,8.31)
  walk(0,8.31)
  assert(S.spot.text.includes('cardboard'),'Torn page never returned to the book')
  take(1,'perfect')
  const copy=read(encode(S.journeyStore.current()))
  assert(!copy.recovered&&world.dist(copy.p,g.pin)<3&&copy.jobs.flyloft===3,'Bad portable score or pavement')
  S.save();S.jobs={};S.load()
  assert(!S.room&&S.jobs.flyloft===3,'Continue failed')
  if(browser)assert(S.jobs.cabStop===g.name,'Continue lost the booked destination')
  enter();walk(0,8.31)
  assert(S.spot.text.includes('cardboard'),'Continue lost the ending')
  // An entirely missed encore must not overwrite a better result.
  inspect('The missing cue','Call the cues')
  for(let i=0;i<172;i++)step(.08)
  assert(S.jobs.flyloft===3,'Encore downgraded the record')
  walk(0,1.68)
  const first=S.first
  tap('KeyE')
  assert(!S.room&&S.first===first&&!world.blocked(S.p.x,S.p.z,.26)&&world.dist(S.p,g.pin)<3,'Bad theatre exit')
  if(browser){
    assert(S.fastTravel(g.pin),'Fast travel to Albany Road failed')
    step(.03);assert(S.nearDoor===g,'Lost entrance on fast travel')
    if(S.query.has('cue')){
      enter();walk(0,8.39)
      if(!S.first)tap('KeyV')
      inspect('The missing cue','Call the cues')
      for(let i=1;i<=200;i++){
        step(.05)
        if(i===54)tap('Digit1')
        if(i===126)tap('Digit2')
      }
      assert(S.message.includes('GO'),'No green lamp on the last cue')
      render()
    }
  }
  return steps
}
console.log('Albany · '+trip(false)+' capsule samples · 620 seats, 2 aisles, 4 takes, 1 cancellation, cue cover, saves and exit passed')
if(process.argv.includes('--stats')){
  const room=rooms.all.find(r=>r.name==='The Albany Theatre')
  const names='plain brick stone slate wood glass metal lit lamp darkglass cloth leaf bark grass road paving water sash sign shade rail display lacquer vehicle skin wool'.split(' ')
  function count(draw){
    G.begin();draw()
    const out={instances:0,triangles:0,instanceBytes:0,meshes:0,materials:{}}
    for(const [name,items] of Object.entries(G.end())){
      const n=items.length/16
      out.meshes++;out.instances+=n;out.triangles+=n*G.meshes[name].length/18
      out.instanceBytes+=items.byteLength
      for(let i=15;i<items.length;i+=16){
        const mat=names[items[i]%32]
        out.materials[mat]=(out.materials[mat]||0)+1
      }
    }
    return out
  }
  console.log(JSON.stringify({static:count(()=>room.draw(0)),idle:count(()=>room.animate(2))},null,2))
}
if(process.argv.includes('--browser')){
  const dir=path.join(root,'.work','flyloft-check'),page=path.join(dir,'check.html')
  const url=pathToFileURL(path.join(root,'Last Bus Home.html'))
  const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>','<head><base href="'+new URL('.',url).href+'">')
    .replace('try{game.start()}',()=>trip+';window.runTests=()=>{try{document.body.dataset.flyloft=trip(true)}catch(e){document.body.dataset.reason=encodeURIComponent(e.stack)}};try{game.start()}')
  fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(page,html)
  const cue=process.argv.includes('--cue')
  const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  const result=require('node:child_process').spawnSync(chrome,['--headless','--user-data-dir='+path.join(dir,'profile'),
    '--disable-background-networking','--disable-component-update','--host-resolver-rules=MAP * ~NOTFOUND',
    '--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
    '--disable-breakpad','--disable-crash-reporter','--window-size=1320,840','--virtual-time-budget=1800','--dump-dom',
    ...(cue?['--hide-scrollbars','--screenshot='+path.join(dir,'go.png')]:[]),
    pathToFileURL(page).href+'?test=1&vault&flyloft='+Date.now()+(cue?'&cue':'')],{encoding:'utf8',timeout:50000,maxBuffer:4e6})
  if(result.error)throw result.error
  if(result.status!==0||!result.stdout.match(/data-flyloft="[0-9]+"/))
    throw Error(decodeURIComponent(result.stdout.match(/data-reason="([^"]+)"/)?.[1]||'Browser test failed'))
  console.log('Albany · offline Chrome · '+result.stdout.match(/data-flyloft="([0-9]+)"/)[1]+' forward steps, cab from the Parade, saved address, fast travel, E/F keys, buttons, resume and WebGL passed')
}
