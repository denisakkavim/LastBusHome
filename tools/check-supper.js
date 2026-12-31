// Both shop entrances, order/collection, cross-shop callback and a mid-order save.
// node tools/check-supper.js uses the installed Mac Chrome and a private file origin.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=path.join(__dirname,'..'),work=path.join(root,'.work','supper')
fs.mkdirSync(work,{recursive:true})
function supper(){
  const S=game
  let passed=0
  function expect(ok,label){
    if(!ok)throw Error(label+' | '+S.room?.name+' | '+S.spot?.title+' | '+S.p.x+','+S.p.z)
    passed++
  }
  function walk(code,n){
    S.key({code})
    for(let i=0;i<n;i++)S.update(1/60)
    S.keys.clear()
  }
  function go(name){
    const destination=atlas.pois.find(o=>o.name===name)
    expect(destination?.entry&&S.fastTravel(destination),'No clear spot near '+name)
    walk('KeyW',72)
    expect(S.room?.name===name,'Walk inside '+name)
  }
  function inspect(j){
    expect(S.spot===S.room.spots[j],'Reach '+S.room.spots[j].title)
    S.key({code:'KeyF'});S.keys.clear()
    expect(S.panel==='souvenir','Inspect '+S.spot.title)
  }
  function click(i){
    const button=document.querySelectorAll('#sheet button')[i]
    expect(!!button,'Missing option '+i)
    button.click()
  }
  const order=()=>S.jobs.supper
  go('Sicilian Pizza')
  inspect(0);click(0);click(0)
  expect(order().packet===1,'Paneer waiting')
  S.render()
  walk('KeyD',54);inspect(1);click(0);click(0)
  expect(order().shared===1,'Pizza shared')
  go('Spicy Bites')
  inspect(0);click(0)
  expect(document.querySelector('#sheet').innerText.includes('half a garlic bread'),'Earlier choice at table')
  click(0);walk('KeyS',47);walk('KeyA',55);inspect(1);click(0);click(0);click(1);click(2)
  expect(order().perfect===1,'Served chips')
  click(0);walk('KeyD',55);walk('KeyW',47)
  inspect(0);click(0);click(0);walk('KeyS',47);walk('KeyA',55)
  inspect(1);click(0);click(1);click(3);click(0)
  expect(order().cartons.length===1,'Re-reading the chat lost the sauce')
  expect(S.readSave()?.jobs.supper.cartons[0]===1,'First sauce missing from save')
  inspect(1);click(0);click(1);click(1)
  expect(order().perfect===1&&order().chips===2,'Repeat order with mistakes')
  click(0)
  S.render()
  expect(S.renderer.gl.getError()===0,'GL error')
  document.body.dataset.supper=passed
}
const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
  .replace('try{game.start()}',()=> 'window.runTests='+supper+';try{game.start()}')
if(!html.includes('window.runTests=function supper'))throw Error('No startup hook')
const page=path.join(work,'check.html')
fs.writeFileSync(page,html)
const launch=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
  '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
  '--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800',
  '--virtual-time-budget=1500','--dump-dom',pathToFileURL(page).href+'?test=1&journey&supper'
],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024})
if(launch.error)throw launch.error
const passed=Number(launch.stdout.match(/data-supper="(\d+)"/)?.[1])
if(!passed||launch.status||!launch.stdout.includes('id="fault" hidden'))
  throw Error(launch.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||launch.stderr.slice(-300))
console.log(passed+' South Leam order checks passed')
