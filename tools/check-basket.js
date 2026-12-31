// Run with node tools/check-basket.js. Only storage and the card surface
// stand in for the browser. Collision, room triggers, B and saves use game code.
'use strict'
const assert=require('node:assert/strict')
require('./test-world.js')
const gate=rooms.gates.find(g=>g.room.kitty)
assert(gate,'Cannon Park absent from launcher')
const hall=gate.room
const storage=new Map()
global.localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
global.addEventListener=()=>{}
let card
const S=global.game={p:{},jobs:{pay:27},hour:15,time:1,stage:0,choices:{},discovered:[],
  query:new URLSearchParams(),say(){},story:{afterDark:[],story:[],current(){},dest(){}},
  warp(point,yaw){rooms.reset(this);this.p={...point,yaw}},
  focus(){return this.p},navigate(p){this.goal=p},
  ui:{time:()=>'15.00',card(kind,kicker,title,body,actions){card={title,body,actions}}}}
require('../game/save.js')
require('../game/activities.js')
function choose(label){
  const entry=card.actions.find(([name])=>name.includes(label))
  assert(entry,'Missing '+label+' in '+card.actions.map(([n])=>n))
  card=null
  entry[1]?.()
}
const buyable=()=>card.actions.some(([name])=>name.startsWith('Pay '))
function walk(x,z){
  const p=rooms.local(hall,S.p)
  const steps=Math.ceil(Math.hypot(p.x-x,p.z-z)/.15)
  for(let i=1;i<=steps;i++){
    const q=rooms.worldPoint(hall,p.x+(x-p.x)*i/steps,p.z+(z-p.z)*i/steps)
    assert(!rooms.wall(hall,q.x,q.z,.25),'blocked on the way to '+x+', '+z+' at '+JSON.stringify(rooms.local(hall,q)))
    Object.assign(S.p,q);rooms.walk(S,true)
    assert(S.room===hall)
  }
}
function checkPlan(target){
  let last,end
  const ctx={save(){},restore(){},beginPath(){},stroke(){},fillRect(){},setLineDash(){},
    moveTo(x,z){last=[x,z]},arc(x,z){end=[x,z]},lineTo(x,z){
      const [u,v]=last
      const steps=Math.ceil(Math.hypot(x-u,z-v)/.125)
      for(let i=0;i<=steps;i++){
        const t=i/(steps||1),p=rooms.worldPoint(hall,u+(x-u)*t,v+(z-v)*t)
        assert(!rooms.wall(hall,p.x,p.z,.25),'room plan through a shelf at '+JSON.stringify(rooms.local(hall,p)))
      }
      last=[x,z]
    }}
  hall.floorPlan(ctx)
  assert.deepEqual(end,target)
}
function toMain(){
  const p=rooms.local(hall,S.p)
  if(Math.abs(p.x-hall.kitty.till[0])<.1)walk(-18.5,p.z)
  walk(rooms.local(hall,S.p).x,11.5)
}
function aisle(id,what){
  const [x,z]=hall.kitty[id]
  toMain()
  const lane=id==='till'?-18.5:x
  walk(lane,11.5);walk(lane,z);walk(x,z)
  assert(S.spot?.title.startsWith('The kitty'),id+' is masked by '+S.spot?.title)
  rooms.inspect(S)
  if(what)choose(what)
}
function enter(){
  S.nearDoor=gate;rooms.use(S)
  assert(S.room===hall)
}
function resume(){
  const old=S.jobs
  S.jobs={};S.load()
  assert.deepEqual(S.jobs,old)
  assert(!S.room)
}
S.activities.open()
choose('The kitty')
assert(card.actions.some(([n])=>n.startsWith('Route to Cannon Park')))
choose('Read the list')
assert(card.body.includes('Pasta'))
enter()
checkPlan(hall.kitty.veg)
aisle('till')
assert(!buyable())
aisle('veg','Cherry')
aisle('dry','Spaghetti')
aisle('chill','cheddar')
resume()
enter()
aisle('till')
assert(!buyable()&&card.body.includes('only covers 2'))
aisle('veg','peppers')
aisle('dry','Lasagne')
aisle('chill','mozzarella')
aisle('till')
assert(!buyable()&&card.body.includes('£1.41 OVER'))
S.hour=18
aisle('veg','★ Six tomatoes')
checkPlan(hall.kitty.dry)
aisle('dry','Spaghetti')
checkPlan(hall.kitty.till)
aisle('chill','★ Grated cheddar')
checkPlan(hall.kitty.till)
resume()
S.hour=9
enter()
aisle('till','Pay £2.57')
assert(card.body.includes('£2.43'))
choose('Next list')
assert(card.body.includes('Wraps'))
aisle('till')
assert(!buyable())
aisle('dry','Six wraps')
aisle('veg','lettuce')
checkPlan(hall.kitty.chill)
aisle('chill','houmous')
aisle('till','Pay £3.79')
aisle('chill','Four pints')
aisle('veg','bananas')
aisle('dry','Oats')
aisle('till','Pay £3.33')
choose('Read the blue slips')
assert(card.body.includes('The light above the hob'))
choose('room for six')
assert(card.body.includes('your handwriting'))
checkPlan([hall.kitty.mugs.x,hall.kitty.mugs.z])
resume()
assert.equal(S.jobs.pay,27)
assert.deepEqual(S.jobs.kitty,{round:3,cart:{},best:[257,379,333],change:681,answer:1})
S.activities.open();choose('The kitty')
choose('Read the list')
assert(card.body.includes('Pasta'))
enter()
aisle('chill','mozzarella')
aisle('dry','Spaghetti')
aisle('veg','Six tomatoes')
aisle('till','Pay £4.00')
assert.equal(S.jobs.kitty.round,4)
assert.equal(S.jobs.kitty.best[0],257)
assert.equal(S.jobs.kitty.change,781)
const mugs=hall.kitty.mugs
toMain();walk(mugs.x,11.5);walk(mugs.x,mugs.z)
assert(S.spot===mugs)
rooms.inspect(S)
choose('Six mugs · £6')
assert(card.body.includes('tiny church'))
assert.equal(S.jobs.kitty.change,181)
rooms.inspect(S)
assert(!card.actions.some(([name])=>name.startsWith('Six mugs')))
resume()
assert.equal(S.jobs.kitty.mugs,true)
assert.equal(S.jobs.pay,27)
enter()
walk(0,11.5);walk(0,1.35)
rooms.use(S)
assert(!S.room)
console.log('PASS • Cannon Park • B, room plan, room walks, short portions, overspend, markdowns, save/resume, 3 meals, reply, replay, Wilko, exit')

// Optional real keys, two Chromium processes, same isolated offline save.
// First frame ends at the till before paying. The second resumes and pays.
function shoppingJourney(){
  const S=game
  function press(type,code){
    document.dispatchEvent(new KeyboardEvent(type,{code,key:code.slice(-1),bubbles:true,cancelable:true}))
  }
  function tick(){if(!S.panel)S.update(1/60)}
  function key(code){press('keydown',code);tick();press('keyup',code)}
  function button(label,scope='#sheet'){
    const choices=[...document.querySelectorAll(scope+' button')]
    const b=choices.find(o=>o.textContent.includes(label))
    if(!b)throw Error('Missing '+label+' in '+choices.map(o=>o.textContent))
    b.click();tick()
  }
  const resume=!!S.readSave(),route=S.query.has('basketRoute')
  button(resume?'Continue':'Free roam','#opening')
  if(!resume){
    key('KeyB');button('The kitty');button('Fast travel')
    for(let i=0;i<24&&Math.floor(S.hour)!==18;i++)key('KeyT')
  }
  if(!S.nearDoor)throw Error('No entrance from '+JSON.stringify(S.p))
  key('KeyE')
  const hall=S.room
  if(!hall?.kitty)throw Error('Arrived in '+hall?.name)
  const loc=()=>rooms.local(hall,S.p)
  function walk(axis,dest){
    const sign=Math.sign(dest-loc()[axis])
    const code=axis==='x'?sign>0?'KeyA':'KeyD':sign>0?'KeyW':'KeyS'
    press('keydown',code)
    for(let i=0;sign*(dest-loc()[axis])>.04;i++){
      if(i>900)throw Error('Stuck at '+JSON.stringify(loc())+' moving to '+axis+' '+dest)
      tick()
    }
    press('keyup',code)
  }
  function visit(id,item){
    const [x,z]=hall.kitty[id]
    walk('z',11.5);walk('x',id==='till'?-18.5:x);walk('z',z);walk('x',x)
    if(!S.spot?.title.startsWith('The kitty'))throw Error('Wrong spot '+id+' / '+S.spot?.title)
    S.render()
    key('KeyF')
    if(item)button(item)
  }
  if(route){
    visit('veg','★ Six tomatoes')
    walk('z',11.5);walk('x',-27);S.redraw=true
  }else if(!resume){
    visit('veg','★ Six tomatoes');visit('dry','Spaghetti');visit('chill','★ Grated cheddar')
    visit('till')
    if(!document.querySelector('#sheet').textContent.includes('Pay £2.57'))throw Error('Wrong price')
  }else{
    visit('till','Pay £2.57')
    if(S.jobs.kitty?.change!==243||S.jobs.kitty.round!==1)throw Error('Lost purchase')
  }
  S.render()
  if(S.renderer.gl.getError())throw Error('GL fault after shopping')
  document.body.dataset.kitty=route?'route':resume?'resumed':'shopped'
}

if(process.argv.includes('--browser')){
  const fs=require('node:fs'),path=require('node:path'),url=require('node:url'),{spawnSync}=require('node:child_process')
  const root=path.join(__dirname,'..'),desk=path.join(root,'.work','basket-check')
  fs.mkdirSync(desk,{recursive:true})
  const page=path.join(desk,'test.html')
  const launcher=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  const src=launcher.replace('<head>','<head><base href="../../">')
    .replace('try{game.start()}',()=> 'window.runTests='+shoppingJourney+';try{game.start()}')
  if(!src.includes('window.runTests=function shoppingJourney'))throw Error('No test hook')
  fs.writeFileSync(page,src)
  const tag=Date.now()
  for(const stage of process.argv.includes('--route')?['route','shopped','resumed']:['shopped','resumed']){
    const cmd=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
      '--headless','--user-data-dir='+path.join(desk,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
      '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
      '--disable-extensions','--disable-sync','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
      '--window-size=1280,920','--virtual-time-budget=1500','--hide-scrollbars','--dump-dom',
      '--screenshot='+path.join(desk,stage+'.png'),url.pathToFileURL(page).href+'?test=1&title&save&basketSession='+tag+(stage==='route'?'&basketRoute':'')
    ],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024})
    if(cmd.error)throw cmd.error
    if(!cmd.stdout.includes('data-kitty="'+stage+'"')||cmd.status||!cmd.stdout.includes('id="fault" hidden'))
      throw Error(cmd.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||cmd.stderr.slice(-300))
    console.log('Cannon Park in Chrome •',stage)
  }
}
