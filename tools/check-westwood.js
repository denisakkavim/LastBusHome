// node tools/check-westwood.js [--browser [--ride]]
// Actual exterior lots, blocked objects and the three relief-bus exercises.
'use strict'
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'..')
require(path.join(root,'tools/test-world.js'))
const A=atlas,{arden,emb,house}=A.westwood
const point=rooms.worldPoint
const place=b=>A.pois.find(p=>p.name===b.name)
const stop=A.stops.find(p=>p.name==='Westwood')
const blocked=(b,u,v)=>{const p=point(b,u,v);return world.blocked(p.x,p.z,.25)}
let sampled=0
function pathTest(a,b){
  const steps=Math.ceil(world.dist(a,b)*10)
  for(let j=0;j<=steps;j++){
    const t=j/steps,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t
    assert(!world.blocked(x,z,.30),'Blocked near '+x+', '+z)
    sampled++
  }
}
for(const b of A.buildings.filter(o=>o.west)){
  assert(blocked(b,0,0),'Hollow collision hull '+b.west)
  for(const n of [0,1,2]){
    G.begin();building(b,n)
    const shapes=Object.values(G.end())
    assert(shapes.length&&shapes.every(a=>a.every(Number.isFinite)),'Invalid mesh at '+b.west)
  }
}
assert(arden.x<emb.x&&house.z<emb.z,'Theatre, conference and office wings reversed')
assert(arden.x>Math.min(...A.buildings.filter(b=>b.name==='Tennis Centre').map(b=>b.x)))
for(const [b,u,v] of [[arden,1.77,-2.84],[arden,-1.77,-2.84],[arden,5.7,-2.27],[arden,-3.09,-2.09],
  [emb,3.34,-2.12],[emb,-3.34,-2.12],[emb,-7.3,-1.14],[emb,7.3,-1.14]]){
  assert(blocked(b,u,-b.d/2+v),'Walk-through furniture at '+b.name)
}
for(const b of [arden,emb,house]){
  const q=place(b)
  assert(q?.area==='Warwick','Bad region for '+b.name)
  const start=[stop,place(arden),place(emb),place(house),A.pois.find(o=>o.name==='Westwood')]
  for(const a of start)if(a!==q){
    const route=world.route(a,q,false)
    assert(route.length,'No playable path from '+a.name+' to '+q.name)
    const pts=[a,...route,q]
    for(let j=1;j<pts.length;j++)pathTest(pts[j-1],pts[j])
  }
  if(b===house)continue
  const gate=rooms.gates.find(g=>g.pin===q)
  assert(gate&&q.entry&&Math.abs(gate.yaw-b.yaw)<.001,'Door mismatch '+b.name)
  for(let d=-.65;d<=.65;d+=.13)pathTest(point(gate,d,-2.8),point(gate,d,-.304))
}
console.log('Westwood · 12 local routes, 8 fixtures and two doorways ·',sampled,'samples')
function challenge(){
  const S=game,step=n=>{for(let i=0;i<n;i++)S.update(1/30)}
  const check=(ok,msg)=>{if(!ok)throw Error(msg);count++}
  let count=0,ticks=0,ride=0
  // Use the movement controller and collision world. Turn the camera towards
  // each waypoint but let the real W key set every step of the walk.
  function walk(q){
    const key=type=>document.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',key:'w',bubbles:true,cancelable:true}))
    const limit=Math.ceil(world.dist(S.p,q)*15+230)
    key('keydown')
    for(let i=0;i<limit&&world.dist(S.p,q)>.124;i++){
      S.yaw=Math.atan2(q.x-S.p.x,S.p.z-q.z)
      step(1);ticks++
    }
    key('keyup');step(1)
    check(world.dist(S.p,q)<.132,'Stuck at '+S.p.x+', '+S.p.z+' going to '+q.x+', '+q.z)
  }
  function approach(name){
    const door=atlas.pois.find(o=>o.name===name)
    const path=world.route(S.p,door,false)
    check(path.length>1,'No route to '+name)
    // From the U1, stay on the pavement beside the stop instead of
    // retracing the road centreline beneath the stationary bus.
    if(S.nearStop?.name==='Westwood'&&world.dist(path[0],S.p)<9)path.shift()
    for(const q of path)walk(q)
    check(S.nearDoor?.name===name,'On-foot arrival at '+name)
    tap('KeyE');step(2)
    check(S.room?.name===name,'Walking in at '+name)
    tap('KeyE');step(2)
    check(!S.room,'Walking out of '+name)
  }
  function tap(code){
    const el=document.activeElement||document
    for(const type of ['keydown','keyup'])el.dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
  }
  function locate(query,name){
    tap('KeyM')
    const search=document.getElementById('search')
    search.focus();search.value=query;search.dispatchEvent(new Event('input',{bubbles:true}))
    tap('Enter')
    check(document.querySelector('#pin h2')?.textContent===name,'Map search for '+query)
    tap('KeyF')
    step(2)
    check(S.nearDoor?.name===name,'Fast travel to '+query)
    tap('KeyE');step(2)
    check(S.room?.name===name,'Door for '+query)
  }
  S.jobs={}
  const station=bus.platforms.find(o=>o.name==='University Interchange'&&o.lines.includes('U1'))
  check(S.fastTravel(station),'Interchange')
  step(2);S.board(station,'Westwood')
  check(S.passenger?.route==='U1','Board U1')
  if(new URLSearchParams(location.search).has('ride')){
    for(;ride<8500&&S.passenger;ride++)step(1)
  }else tap('KeyE')
  step(3);check(!S.passenger&&S.nearStop?.name==='Westwood','Arrive in Westwood')
  approach('Arden')
  approach('Engineering Management Building')
  locate('Arden','Arden')
  tap('KeyE');step(2)
  check(!S.room,'Arden exit')
  locate('EMB','Engineering Management Building')
  const a=S.room
  function stand(x,z){
    const p=rooms.worldPoint(a,x,z)
    check(!rooms.wall(a,p.x,p.z,.3),'Stand by switch')
    walk(p);S.yaw=a.yaw+Math.PI;S.first=true;S.pitch=-.17
    step(2)
  }
  function run(i,n,pass){
    stand((1-i)*3.11,3.78)
    check(S.spot?.title===['Bath Street switch','Parade switch','Upper Parade switch'][i],'Wrong switch')
    tap('KeyF')
    const el=document.querySelector('#sheet .actions button')
    check(el?.textContent.includes('Send spare'),'Missing dispatch option')
    el.click();step(78);S.render()
    check((S.jobs.relief||0)===n,'Relief score')
    if(!pass||n<3){
      step(157);S.render()
      check(S.message.includes(pass?'All aboard':'left behind'),'Model result')
    }
  }
  run(0,0,false);run(1,1,true);run(1,1,false);run(0,2,true);run(0,2,false);run(2,3,true)
  step(160);S.render()
  check(S.message.includes('Brass'),'Final award')
  tap('KeyF')
  check(document.querySelector('.passage')?.textContent.includes('little brass'),'Award card')
  document.querySelector('#sheet .actions button').click()
  step(16)
  check(S.jobs.relief===3,'Replay duplicate completion')
  const saved=S.readSave()
  check(saved?.jobs?.relief===3,'No saved relief score')
  const {read,encode}=S.vault.check
  check(read(encode(saved)).jobs.relief===3,'No score on journey import')
  stand(0,1.45);tap('KeyE');step(2)
  check(!S.room&&S.nearDoor?.name===a.name,'EMB exit')
  tap('KeyE');step(2);stand(-3.55,3.637);S.yaw=a.yaw+2.351
  check(S.jobs.relief===3&&S.room===a,'Revisit')
  document.getElementById('hud').hidden=true
  S.render();check(S.renderer.gl.getError()===0,'WebGL fault')
  document.body.dataset.westwood=[count,ticks,ride].join(',')
}
if(process.argv.includes('--browser')){
  const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
  const work=path.join(root,'.work','westwood-tests'),page=path.join(work,'dispatch.html')
  fs.mkdirSync(work,{recursive:true})
  const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8').replace('<head>',()=>'<head><base href="'+pathToFileURL(root+path.sep).href+'">')
    .replace('try{game.start()}',()=> 'window.runTests='+challenge+';try{game.start()}')
  fs.writeFileSync(page,html)
  const s=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
    '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync','--disable-crash-reporter',
    '--virtual-time-budget=1800','--window-size=1360,900','--hide-scrollbars','--screenshot='+path.join(work,'dispatch.png'),
    '--dump-dom',pathToFileURL(page).href+'?test=1&save&westwood='+Date.now()+(process.argv.includes('--ride')?'&ride':'')
  ],{timeout:55000,encoding:'utf8',maxBuffer:4*1024*1024})
  if(s.error)throw s.error
  const [n,ticks,ride]=(s.stdout.match(/data-westwood="([\d,]+)"/)?.[1]||'').split(',').map(Number)
  assert(!s.status&&n&&s.stdout.includes('id="fault" hidden'),s.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||s.stderr.slice(-310))
  console.log('Westwood · '+(ride?ride+' U1 ticks':'U1 express')+', '+ticks+' walking ticks, '+n+' Chrome checks of map selection, room actions, replay, saves and return')
}
