// The complete walk runs from the works sign to the end of Linden Avenue.
// --browser adds keyboard, map, weather and reading the notice in Chrome.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {pin,work,lamps,limes,beds,rushes}=atlas.spaGardens
assert.equal(lamps.length,8)
assert.equal(beds.length,2)
assert(world.blocked(work.x,work.z,.31))
assert(!world.blocked(pin.x,pin.z,.77))
assert.equal(world.fittings.filter(f=>f.kind==='Linden arch').length,16)
for(let p of [...beds,...limes])assert(world.blocked(p.x,p.z,.14))
for(let p of rushes)assert(world.nearestRoad(p.x,p.z).gap>5,'Reeds on the carriageway')
let probes=0
for(const p of lamps){
  assert(world.lights.some(([x,y,z])=>x===p.x&&z===p.z&&y>3))
  for(let sign of [-1,1]){
    const leg=rooms.worldPoint(p,2.127*sign,0)
    assert(world.blocked(leg.x,leg.z,.033))
    for(let i=0;i<=120;i++){
      const q=rooms.worldPoint(p,1.23*sign,i/30-2)
      assert(!world.blocked(q.x,q.z,.404),'Narrow gate at '+JSON.stringify(p))
      probes++
    }
  }
}
const gate=atlas.pois.find(p=>p.name==='Royal Pump Rooms')
for(const [start,end] of [[gate,pin],[pin,gate]]){
  const route=world.footRoute(start,end)
  assert(route.pavement&&route.length>3,'Fell back to the road')
  let last=start
  for(const p of [...route,end]){
    assert(world.walkable(last,p),'Blocked garden path near '+[p.x,p.z])
    last=p
  }
}
const stops=[[-118.66,-98.73],[-107,-96],[-93,-67],[-107,-96],[-188,-115],[-257,-119]]
let prev=pin
for(let [x,z] of stops){
  assert(world.walkable(prev,{x,z}),'Blocked route to '+[x,z])
  prev={x,z}
}
console.log('Pump Room Gardens ·',probes,'arch probes,',limes.length,'new trunks,',rushes.length,'bank clumps')
if(process.argv.includes('--browser'))launch()
function walk(stops){
  const S=game,{pin,lamps}=atlas.spaGardens
  const through=new Set()
  let steps=0
  const ok=(v,s)=>{if(!v)throw Error(s)}
  const tick=(n=1)=>{for(let i=0;i<n;i++){S.update(1/60);steps++}}
  const press=code=>{
    for(let type of ['keydown','keyup'])(document.activeElement||document).dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
  }
  function move(x,z){
    const distance=()=>Math.hypot(x-S.p.x,z-S.p.z)
    S.keys.add('KeyW')
    for(let i=0;i<2500&&distance()>.094;i++){
      S.yaw=Math.atan2(x-S.p.x,S.p.z-z)
      tick()
      for(const lamp of lamps)if(world.dist(lamp,S.p)<.39)through.add(lamp)
    }
    S.keys.clear();tick(4)
    ok(distance()<.54,'Stuck at '+[S.p.x,S.p.z]+' before '+[x,z])
    S.render()
    ok(!S.renderer.gl.getError(),'GL at '+[x,z])
  }
  try{
    const gate=atlas.pois.find(p=>p.name==='Royal Pump Rooms')
    ok(S.fastTravel(gate),'Royal Pump Rooms')
    tick(5)
    S.navigate(pin)
    for(const p of [...world.footRoute(gate,pin),pin])move(p.x,p.z)
    ok(S.near===pin,'Walk to the gardens')
    through.clear()
    ok(S.fastTravel(gate),'Return to the Pump Rooms')
    tick(5)
    press('KeyM');press('Slash')
    const field=document.getElementById('search')
    field.value='Bandstand'
    field.dispatchEvent(new Event('input',{bubbles:true}))
    press('Enter')
    const row=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent.trim().startsWith(pin.name))
    ok(row,'Find by bandstand')
    row.click();press('KeyF');tick(5);S.render()
    ok(S.near===pin&&S.discovered.includes(pin.name),'Landed beside the notice')
    const read=word=>{
      press('KeyF')
      ok(document.getElementById('sheet').textContent.includes(word),'Notice missing '+word)
      press('Escape')
    }
    read('Wigan')
    for(let i=0;i<4;i++)press('KeyT')
    tick(18);S.render()
    ok(S.hour>18.2,'Evening')
    if(S.rain<.36)read('globes')
    else read('Rain')
    if(S.rainTarget<.5)press('KeyR')
    tick(209);S.render()
    read('percussion')
    press('KeyV')
    for(let p of stops)move(...p)
    ok(through.size===lamps.length,'Passed under '+through.size+' arches')
    ok(document.getElementById('fault').hidden,'Visible game error')
    document.body.dataset.walk='Passed '+through.size+' arches in '+steps+' updates'
  }catch(e){document.body.dataset.walk=String(e);throw e}
}
function launch(){
  const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
  const {pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','tessd-arches')
  fs.mkdirSync(work,{recursive:true})
  const page=path.join(work,'gardens.html')
  const text=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>','<head><base href="'+pathToFileURL(root+'/').href+'">')
    .replace('try{game.start()}',()=> 'window.runTests=()=>('+walk+')('+JSON.stringify(stops)+');try{game.start()}')
  fs.writeFileSync(page,text)
  const url=pathToFileURL(page).href+'?test=1'
  const result=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    ['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--disable-features=OptimizationHints,MediaRouter','--window-size=1080,675','--virtual-time-budget=1500',
    '--dump-dom',url],{timeout:90000,encoding:'utf8',maxBuffer:8*1024*1024})
  if(result.error)throw result.error
  const msg=result.stdout.match(/data-walk="([^"]+)"/)?.[1]
  if(result.status!==0||!msg?.startsWith('Passed '))throw Error(msg||result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500))
  console.log(msg)
}
