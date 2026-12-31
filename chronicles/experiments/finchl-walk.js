// Run node chronicles/experiments/finchl-walk.js after the departmental
// interiors have been connected. Isolated local storage and offline Chrome.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {pathToFileURL}=require('node:url')
const {spawnSync}=require('node:child_process')
const root=path.resolve(__dirname,'../..'),out=path.join(root,'.work','finchl-walk')
fs.mkdirSync(out,{recursive:true})
function checks(){
// Optional regression for both ground floors. Entry and doors use the same
// walking radius as the launched game. No teleports after each fast travel.
window.runTests=()=>{
  const S=game,scope=S.query.get('hillwalk')
  const wms=scope.startsWith('med'),n=+scope.at(-1),name=wms?'Warwick Medical School':'Gibbet Hill'
  const key=wms?'gibbetCup':'tocilPrint',activity=wms?'Tenth one free':'A wet leaf',exhibit=wms?'Three knocks':'The other hill'
  const gameGate=rooms.gates.find(g=>g.name===name),a=gameGate.room

  const p=()=>JSON.stringify(rooms.local(a,S.p))
  const check=(ok,msg)=>{if(!ok)throw Error(msg+' '+p())}
  let steps=0,paths=0
  function tick(){S.update(1/60);steps++}
  function frame(){
    tick()
    S.render()
    check(!S.renderer.gl.getError(),'Render')
  }
  function tap(code){
    for(const kind of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(kind,{code,key:code.slice(-1),bubbles:true}))
  }
  function walk(x,z){
    const goal=rooms.worldPoint(a,x,z)
    S.keys.add('KeyW')
    for(let j=0;j<625&&world.dist(goal,S.p)>.065;j++){
      S.yaw=Math.atan2(goal.x-S.p.x,S.p.z-goal.z)
      tick()
    }
    S.keys.clear();paths++
    check(world.dist(goal,S.p)<=.073,'Blocked '+x+','+z)
    frame()
  }
  function inspect(title,choice){
    frame()
    check(S.spot?.title===title,title+' got '+S.spot?.title)
    tap('KeyF');check(S.panel==='souvenir','Inspect')
    tap('Digit'+choice);check(!S.panel,'Choose')
    frame()
  }
  function enter(){
    check(S.nearDoor?.name===name,'At gate '+name)
    walk(0,1.65);check(S.room===a,'Enter room')
  }
  function approach(){
    walk(0,12.115);walk(2.856,12.115)
    if(wms)walk(4,13.2)
    else walk(4.8,12.8)
  }
  delete S.jobs[key]
  S.fastTravel(gameGate.pin)
  frame();enter()
  walk(0,9.68);inspect(exhibit,1)
  check(S.jobs.campus?.includes(name),'Campus reel')
  walk(0,17.71);inspect('On the board',1)
  approach()
  inspect(activity,3)
  check(!S.jobs[key],'No change')
  inspect(activity,n)
  check(S.jobs[key]===n,'Entry survey')
  check(S.readSave()?.jobs[key]===n,'Persistence')
  walk(3.024,12.115);walk(0,12.115);walk(0,1.27);tap('KeyE');frame()
  check(!S.room,'Exit')
  S.jobs={};S.load();frame()
  check(!S.room&&S.jobs[key]===n&&S.jobs.campus?.includes(name),'Restore')
  tap('KeyV');frame()
  enter();approach()
  if(wms)inspect(activity,1)
  else {inspect(activity,3);inspect(activity,3-n);check(S.jobs[key]===3-n,'Second choice');inspect(activity,n)}
  check(S.jobs[key]===n,'Retained choice')
  S.detail=2;S.first=true
  if(wms){walk(3.79,11.754);S.yaw=a.yaw+2.818;S.pitch=-.201}
  else{walk(4.8,11.55);S.yaw=a.yaw+Math.PI;S.pitch=-.133}
  S.$('hud').hidden=true
  frame()
  document.body.dataset.check=JSON.stringify({...S.stats,error:S.renderer.gl.getError(),frame:S.frames})
  document.body.dataset.result=[name,'choice '+n,'steps '+steps,'legs '+paths,'arrivals 2','load 1'].join(' · ')
}
}
const source=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
const page=source.replace('<head>','<head><base href="../../">')
  .replace('<script>try{game.start()',()=>'<script>('+checks.toString()+')()</script><script>try{game.start()')
const sample=path.join(out,'walk.html')
fs.writeFileSync(sample,page)
for(const id of ['med1','med2','life1','life2']){
  const run=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(out,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--disable-extensions','--disable-breakpad',
    '--disable-crash-reporter','--disable-sync','--no-first-run','--no-default-browser-check','--window-size=1280,800',
    '--hide-scrollbars','--screenshot='+path.join(out,id+'.png'),'--virtual-time-budget=1500','--dump-dom',
    pathToFileURL(sample).href+'?test=1&journey&hillwalk='+id
  ],{encoding:'utf8',timeout:60000,maxBuffer:2048000})
  if(run.error)throw run.error
  const result=run.stdout.match(/data-result="([^"]+)"/)?.[1]
  if(run.status!==0||!result?.includes('arrivals 2')||!run.stdout.includes('error&quot;:0')||!run.stdout.includes('id="fault" hidden')){
    fs.writeFileSync(path.join(out,id+'.html'),run.stdout)
    throw Error('See .work/finchl-walk/'+id+'.html')
  }
  console.log(result)
}
