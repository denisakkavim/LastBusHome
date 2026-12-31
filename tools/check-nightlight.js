// Offline integration. Visit the relocated church entrance and the drink
// stand, walk to the well and back, reload between actions and test both endings.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..'),home=path.join(root,'.work','nightlight')
function walk(){
  const S=game,g=rooms.gates.find(g=>g.name==='All Saints Church')
  let checks=0,cues=0
  function ok(test,reason){
    if(!test)throw Error(reason+' @ '+[S.p.x.toFixed(2),S.p.z.toFixed(2)]+' '+S.panel+' '+S.$('prompt').textContent)
    checks++
  }
  const tick=(n=1)=>{for(let j=0;j<n&&!S.panel;j++)S.update(1/60)}
  const pose=()=>{tick();S.render();ok(!S.renderer.gl.getError()&&S.$('fault').hidden,'render')}
  const key=(code,down)=>(document.activeElement||document).dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key:code,bubbles:true,cancelable:true}))
  const press=code=>{key(code,true);key(code,false);tick()}
  const click=prefix=>{
    const action=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent.startsWith(prefix))
    ok(action,'action '+prefix);action.click();tick()
  }
  function go(x,z){
    S.yaw=Math.atan2(x-S.p.x,S.p.z-z)
    key('KeyW',true)
    for(let t=0;t<400&&Math.hypot(S.p.x-x,S.p.z-z)>.054;t++)tick()
    key('KeyW',false)
    ok(Math.hypot(S.p.x-x,S.p.z-z)<.072,'walk '+[x,z]);tick(3)
  }
  const f=title=>{
    pose();press('KeyF')
    ok(S.panel==='souvenir'&&S.$('sheet').textContent.includes(title),'read '+title)
  }
  const prompt=txt=>{pose();ok(S.$('prompt').textContent.includes(txt),'hint '+txt)}
  const original=S.audio.pulse
  S.audio.pulse=(...args)=>{cues++;return original(...args)}
  const n=world.nearest(g.pin,false)
  for(let j=0;j<=60;j++)ok(!world.blocked(g.pin.x+(n.x-g.pin.x)*j/60,g.pin.z+(n.z-g.pin.z)*j/60,.35),'pavement route')
  for(let [x,z] of [[24.2,79.8],[19.45,77.14],[23.3,94.6],[27.4,89.33],[27.4,82.41]])
    ok(world.blocked(x,z,.25),'solid '+[x,z])
  ok(g.z>85&&g.z<86&&g.pin.z===g.z,'tower entrance')
  press('KeyM');press('Slash')
  const search=S.$('search')
  search.value='All Saints';search.dispatchEvent(new Event('input',{bubbles:true}));press('Enter');click('All Saints Church');press('KeyF')
  ok(S.nearDoor===g,'map arrival')
  S.hour=23
  key('KeyW',true);tick(32);key('KeyW',false)
  ok(S.room===g.room&&!S.first,'walk inside')
  press('KeyV');press('KeyE');pose()
  ok(!S.room&&S.first&&S.nearDoor===g,'exit keeps view')
  const [stage,goal,free]=[S.stage,S.goal,S.free]
  go(21.6,85.87);go(21.6,79.8)
  S.hour=21.93;prompt('note')
  S.jobs.run='Victoria Park';S.jobs.left=121
  f('Back at ten')
  ok(!S.$('sheet').textContent.includes('Wait for'),'no delivery time skip')
  click('Keep walking')
  delete S.jobs.run
  for(const [i,drink] of ['tea','coffee'].entries()){
    delete S.jobs.nightlight
    S.jobs.vialli={orders:1,shared:i}
    if(!i){
      f('Back at ten');click('Wait for the urn')
      ok(S.hour>=22&&S.panel==='souvenir','wait to open')
    }else{
      S.hour=.45;S.rainTarget=S.rain=.97;S.autoRain=false
      prompt('NightLight');f('Two hundred')
    }
    const old=cues
    click(i?'A coffee':'Tea, please')
    ok(cues>old,'cup sound requested')
    const state=()=>S.jobs.nightlight
    ok(state().drink===drink&&state().step===1,'drink saved')
    f('An armful');click('Look for')
    go(20.72,79.8);go(20.72,94.6);prompt('well marker')
    f('outside price')
    ok(S.$('sheet').textContent.includes('Same arrangement')===!!i,'Dev remembers the chips')
    click(i?'Keep this':'Put the microphone')
    ok(state().recorded===!i&&state().step===2,'recording decision')
    ok(S.readSave()?.jobs.nightlight?.step===2,'midpoint save')
    delete S.jobs.nightlight;S.load();pose()
    ok(state()?.step===2&&state()?.recorded===!i,'midpoint resume')
    go(20.72,79.8);f('Keep the change')
    click(i?'Stay for':'Play it back')
    ok(state().step===3&&S.readSave().jobs.nightlight?.step===3,'returned')
    f('The usual')
    ok(S.$('sheet').textContent.includes(drink),'remembers choice')
    click(i?'Take one':'Listen to the paper')
    ok(S.stage===stage&&S.goal?.name===goal?.name&&S.free===free,'story and route')
  }
  S.hour=2;prompt('note')
  S.hour=22;prompt('NightLight')
  go(21.43,85.87);go(24.96,85.87);press('KeyE');pose()
  ok(S.room===g.room&&S.first,'entry after quest')
  document.body.dataset.nightlight=checks
}
fs.mkdirSync(home,{recursive:true})
const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
  .replace('try{game.start()}',()=> 'window.runTests='+walk+';try{game.start()}')
if(!html.includes('window.runTests=function walk'))throw Error('Missing startup hook')
const page=path.join(home,'check.html')
fs.writeFileSync(page,html)
const launch=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(home,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
  '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
  '--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=960,600',
  '--virtual-time-budget=1500','--dump-dom',pathToFileURL(page).href+'?test=1&save&nightlight='+Date.now()
],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024})
if(launch.error)throw launch.error
const passed=Number(launch.stdout.match(/data-nightlight="(\d+)"/)?.[1])
if(!passed||launch.status||!launch.stdout.includes('id="fault" hidden'))
  throw Error(launch.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||launch.stderr.slice(-300))
console.log(passed+' NightLight checks passed in Chrome')
