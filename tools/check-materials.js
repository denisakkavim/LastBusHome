// The clip goes upstairs. Test the gates, guarded landings and floor
// changes in data mode, then run the entire four-building visit with
// --browser. This uses the live interactions and an isolated local save.
'use strict'
const assert=require('node:assert/strict'),path=require('node:path')
const root=path.resolve(__dirname,'..')
require(path.join(root,'tools/test-world.js'))
const names=['IIPSI','Advanced Materials Manufacturing Centre','Materials Engineering Centre','IINM']
const gates=names.map(name=>rooms.gates.find(g=>g.name===name))
const S=global.game={p:{},jobs:{},time:0,keys:new Set(),discovered:[],say(){}}
const a=gates[0].room
let samples=0,instances=0,views=0
function geometry(){
  S.view=S.p
  const groups=rooms.groups(S.room)
  assert(Array.isArray(groups)&&groups.length)
  for(const group of groups)for(const data of Object.values(group)){
    assert(data.every(Number.isFinite))
    instances+=data.length/16
  }
  views++
}
function spot(x,z,r=.25){
  const p=rooms.worldPoint(a,x,z)
  return !rooms.wall(a,p.x,p.z,r)
}
for(const g of gates){
  assert(g.pin.entry&&g.room.spots[0].actions[0][0]==='Record for the campus reel')
  S.nearDoor=g
  rooms.use(S)
  assert.equal(S.room,g.room)
  geometry()
  if(S.room===a){
    assert.equal(a.deck,0)
    S.view={...S.p,pitch:0,yaw:a.yaw+Math.PI,fov:1.18,w:1280,h:657}
    assert.equal(rooms.groups(a).length,1,'Exterior still drawn behind the camera')
    for(let i=-8;i<=8;i++){
      S.view.yaw=a.yaw+i*Math.PI/16
      assert.equal(rooms.groups(a).length,2,'Lost the outlook on a turn')
    }
    for(const r of [1.704,2.913,3.723]){
      for(const direction of [1,-1]){
        for(let n=0;n<3;n++){
          const landing=direction===1?n+1:2-n
          for(let j=0;j<=720;j++){
            const t=2*Math.PI*j/720*direction,x=-15.25+r*Math.cos(t),z=5.64+r*Math.sin(t)
            assert(spot(x,z),'Obstruction on turn '+n+' at '+x+', '+z)
            Object.assign(S.p,rooms.worldPoint(a,x,z))
            const y=rooms.walk(S,true)
            assert(Math.abs(y-S.p.y)<.03,'Lost stair at '+x+', '+z)
            S.p.y=y
            if(!(j%6)){
              assert(!spot(-15.25+4.3*Math.cos(t),5.64+4.3*Math.sin(t))||Math.cos(t)>.876,'Escaped tower')
              assert(!spot(-15.25+1.186*Math.cos(t),5.64+1.186*Math.sin(t)),'Hollow central column')
            }
            samples++
          }
          assert.equal(a.deck,landing)
          assert(Math.abs(S.p.y-.128-3.75*landing)<.001)
          assert.equal(spot(0,-.06),landing===0)
          if(direction===1&&r===1.704)geometry()
        }
      }
    }
  }
  rooms.reset(S)
}
// Verify all clear floor cells belong to the same visitor route.
for(const {room:a} of gates.slice(1)){
  const empty=new Set(),q=[[0,13]]
  const solid=(x,z)=>{
    const p=rooms.worldPoint(a,x,z)
    return rooms.wall(a,p.x,p.z,.25)
  }
  for(let x=-5*a.w;x<=5*a.w;x++)for(let z=0;z<10*a.d;z++)if(!solid(x/10,z/10))empty.add(x+','+z)
  for(const p of a.spots)assert(!solid(p.x,p.z),p.title)
  for(const [x,z] of a.blocks)assert(solid(x,z),a.name+' passable exhibit')
  console.log(a.name,empty.size)
  while(q.length){
    const [x,z]=q.pop()
    if(empty.delete(x+','+z))q.push([x-1,z],[x+1,z],[x,z-1],[x,z+1])
  }
  assert.equal(empty.size,0,'Disconnected clear floor in '+a.name)
}
console.log({buildings:names.length,views,instancesIncludingSharedViews:instances,stairSamples:samples})
function practicals(names,stop){
  const S=game
  let checks=0,updates=0,renders=0,a
  function check(ok,label){
    checks++
    if(!ok)throw Error((a?.name||'Start')+' '+label+' at '+JSON.stringify(a&&rooms.local(a,S.p))+' deck '+a?.deck+' height '+S.p.y)
  }
  function tick(n=1){for(let i=0;i<n;i++){S.update(1/60);updates++}}
  function key(code){
    for(const type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,key:code.slice(-1)}))
  }
  function draw(){
    S.render();renders++
    check(S.renderer.gl.getError()===0&&S.stats.parts>340,'WebGL')
    check(!S.view.rain&&Number.isFinite(S.view.y),'Rain or invalid height')
  }
  function capture(name,yaw,pitch){
    if(stop!==name)return false
    S.yaw=a.yaw+yaw;S.pitch=pitch;S.detail=2;S.$('hud').hidden=true
    draw();document.body.dataset.lab=stop+' · '+S.stats.parts+' parts'
    return true
  }
  function enter(name){
    const g=rooms.gates.find(g=>g.name===name)
    a=g.room
    S.fastTravel(g.pin);tick(2)
    check(S.nearDoor===g,'Gate')
    const first=S.first
    key('KeyE');tick()
    check(S.room===a&&first===S.first,'Entry or camera')
    draw()
  }
  function walk(x,z,stair=false){
    const p=rooms.worldPoint(a,x,z)
    S.keys.add('KeyW')
    for(let i=0;i<485&&world.dist(p,S.p)>.056;i++){
      S.yaw=Math.atan2(p.x-S.p.x,S.p.z-p.z)
      tick()
      if(i%64===0&&!stair)draw()
    }
    S.keys.clear();tick(stair?1:6)
    check(world.dist(p,S.p)<.065,'Walk to '+x+', '+z)
    const q=rooms.local(a,S.p)
    check(Math.abs(a.floor(q.x,q.z)-S.p.y)<.115,'Wrong walking height')
  }
  function turn(sign,goal){
    for(let i=0;i<=40;i++){
      const t=i*Math.PI/20*sign
      walk(-15.25+2.935*Math.cos(t),5.64+2.935*Math.sin(t),true)
      if(!(i%6))draw()
      if(sign===1&&i===9&&goal===1&&capture('steps',-Math.PI+1.429,.163))return true
    }
    check(a.deck===goal,'Wrong landing')
    check(Math.abs(S.p.y-.128-3.75*goal)<.041,'Wrong landing height')
  }
  function press(title,answer){
    check(S.spot?.title===title,'Expected '+title+', got '+S.spot?.title)
    key('KeyF')
    check(S.panel==='souvenir','Inspect '+title)
    key('Digit'+answer);tick()
    check(!S.panel,'Choose '+answer)
    draw()
  }
  function record(){
    press(a.spots[0].title,1)
    check(S.jobs.campus.includes(a.name),'Campus recording')
  }
  function leave(){
    walk(0,1.382)
    const first=S.first
    key('KeyE');tick(3)
    check(!S.room&&first===S.first,'Exit')
    key('KeyV')
  }
  const corridor=()=>walk(-7.114,5.649)
  const kiosk=()=>walk(1.984,6.536)
  const lift=()=>walk(-9.448,12.424)
  function reload(){
    check(S.save(),'Save')
    const {read,encode}=S.vault.check
    const transfer=read(encode(S.journeyStore.current()))
    for(const key of ['pixoClip','ammcLevel','ammcStart','iinmScale','mecAcross'])
      check(transfer.jobs[key]===S.jobs[key],'Journey file '+key)
    S.jobs={};S.load();tick()
    check(!S.room&&!S.panel,'Resume on pavement')
  }
  enter(names[0])
  walk(0,9.68);record();press('A noise from the boot',2)
  check(S.jobs.pixoClip===1,'Clip requested')
  walk(2.171,9.68);walk(2.171,13.313);walk(0,17.71);press('On the board',1)
  walk(2.171,13.313);walk(2.171,9.68);walk(0,6.046);corridor()
  if(turn(1,1))return
  corridor();kiosk()
  press('One good side',1);check(S.jobs.pixoClip===1,'Premature progress')
  press('One good side',2);check(S.jobs.pixoClip===2,'Pattern')
  if(capture('profile',Math.PI,-.048))return
  if(stop==='window'){
    walk(2.721,2.825)
    if(capture('window',-.318,-.021))return
  }
  if(stop==='table'){
    walk(2.508,3.138)
    if(capture('table',2.068,-.103))return
  }
  corridor();lift();press('The lift',1);check(a.deck===0,'Lift to lobby')
  press('The lift',1);check(a.deck===1,'Lift to boardroom')
  key('KeyV');tick();corridor()
  turn(1,2);corridor();kiosk()
  press('A bag of shopping',2);check(S.jobs.pixoClip===2,'Too soon')
  press('A bag of shopping',1);check(S.jobs.pixoClip===3,'Observation')
  if(stop==='trial')tick(112)
  if(capture('trial',Math.PI,-.085))return
  corridor();turn(1,3);corridor()
  if(stop==='pond'){
    walk(-6.225,1.455)
    if(capture('pond',-.224,-.288))return
  }
  kiosk()
  press('The missing piece',1);check(S.jobs.pixoClip===4,'New part')
  if(capture('sandpit',Math.PI,-.039))return
  corridor();turn(-1,2);corridor();lift();press('The lift',1)
  check(a.deck===0,'Return to lobby')
  press('The lift',3);check(a.deck===3,'Direct to sandpit')
  reload()
  check(S.jobs.pixoClip===4,'Missing repair')
  enter(names[0]);check(a.deck===0,'Landing not reset')
  walk(0,9.68);press('A noise from the boot',2)
  check(S.jobs.pixoClip===4,'Progress rolled back')
  leave()
  enter(names[1]);walk(0,9.68);record();walk(2.35,9.68)
  press('A lift to the Piazza',1);tick(257)
  check(S.jobs.ammcLevel===1,'Balance release')
  press('A lift to the Piazza',2);check(S.jobs.ammcLevel===1,'Wrong label')
  press('A lift to the Piazza',1);check(S.jobs.ammcLevel===2,'Balance')
  walk(-2.36,9.68);walk(-2.36,14.6);walk(0,14.6);walk(0,16.71);press('On the board',1)
  walk(0,14.6);walk(-2.36,14.6);walk(-2.36,9.68);walk(0,9.68);leave()
  enter(names[2]);walk(0,7.55);walk(-4.5,7.55)
  press('Six across',1);check(!S.jobs.mecAcross,'Wrong clue')
  press('Six across',2);check(S.jobs.mecAcross,'Missing pen')
  walk(0,7.55);walk(0,9.68);record();walk(-2.32,9.68);walk(-2.32,13.1);walk(0,17.71);press('On the board',1)
  walk(-2.32,13.1);walk(-2.32,9.68);walk(0,7.55);leave()
  enter(names[3]);walk(0,9.68);record();walk(2.47,9.38)
  for(let i=1;i<=3;i++){
    press('A very small hill',i)
    check(S.jobs.iinmScale===i,'Projection')
  }
  walk(0,9.68);walk(-2.64,9.68);walk(-2.64,13.3);walk(0,13.3);walk(0,17.71);press('On the board',1)
  walk(0,13.3);walk(-2.64,13.3);walk(-2.64,9.68);walk(0,9.68);leave()
  reload()
  check(names.every(n=>S.jobs.campus.includes(n)),'All recordings restored')
  check(S.jobs.iinmScale===3&&S.jobs.ammcLevel===2&&S.jobs.pixoClip===4&&S.jobs.mecAcross,'Saved interactions')
  S.fastTravel(world.parked[0]);tick(3)
  check(S.nearCar===world.parked[0],'Back at the red Pixo')
  key('KeyE');tick(80)
  check(S.car?.fail&&!S.car.running,'Original starter')
  key('KeyF');check(S.panel==='souvenir'&&S.$('sheet').textContent.includes('Fit the red clip'),'Spare in glovebox')
  key('Digit1');check(S.jobs.pixoLog.fitted&&!S.car.running,'Only parcel shelf repaired')
  key('Digit1');key('KeyI');tick(80)
  check(S.car.running,'Retry ignition')
  key('KeyV');S.render();renders++
  check(S.renderer.gl.getError()===0,'Odometer rendering')
  reload()
  check(S.jobs.pixoLog.fitted&&S.car===world.parked[0],'Clip restored in car')
  key('KeyF');check(!S.$('sheet').textContent.includes('Fit the red clip'),'No duplicate repair')
  key('Escape')
  check(S.$('fault').hidden,'Game fault')
  document.body.dataset.lab=names.length+' buildings, '+checks+' checks, '+updates+' simulated updates, '+renders+' verified frames'
}
if(process.argv.includes('--browser')){
  const fs=require('node:fs'),{spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
  const cwd=path.join(root,'.work','materials-walk')
  fs.mkdirSync(cwd,{recursive:true})
  const sample=['steps','profile','window','table','trial','sandpit','pond'].find(x=>process.argv.includes('--'+x))||'all'
  const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8').replace('<head>','<head><base href="../../">')
    .replace('try{game.start()}',()=>'window.runTests=()=>('+practicals+')('+JSON.stringify(names)+',"'+sample+'");try{game.start()}')
  const page=path.join(cwd,'walk.html')
  fs.writeFileSync(page,html)
  const run=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(cwd,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
    '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
    '--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800',
    '--virtual-time-budget=1500','--hide-scrollbars','--screenshot='+path.join(cwd,sample+'.png'),'--dump-dom',
    pathToFileURL(page).href+'?test=1&save&trial='+Date.now().toString(36)
  ],{encoding:'utf8',timeout:90000,maxBuffer:4*1024*1024})
  if(run.error)throw run.error
  const result=run.stdout.match(/data-lab="([^"]+)"/)?.[1]
  if(!result||run.status||!run.stdout.includes('id="fault" hidden'))
    throw Error(run.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||run.stderr.slice(-350))
  console.log(result)
}
