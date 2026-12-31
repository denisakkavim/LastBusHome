// Four real Chrome launches. In the same disposable profile, use a full
// roll, pause a jump, start over, and lose one strip at a time on the fridge.
// Use --webkit on Mac for four page loads in an isolated native player.
// Stop on the photo after Continue with --magnet or on the menu with --bread.
// All writes stay in the project's hidden work area. No JPEG download.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..'),base=path.join(root,'.work','contact')
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const launcher=path.join(root,'Last Bus Home.html')
fs.mkdirSync(base,{recursive:true})
const stop=process.argv.includes('--bread')?'&bread':process.argv.includes('--magnet')?'&magnet':''
const work=fs.mkdtempSync(base+'/run-')
console.log('Evidence in',path.relative(root,work))
async function trip(){
  const S=window.game,player=S.p,$=s=>document.querySelector(s), notes=[]
  let checks=0,error
  const phase=+S.query.get('phase')
  const key='millweir:lastbus:prints:1:checks'
  const roll=()=>JSON.parse(localStorage.getItem(key)||'[]')
  const strips=()=>roll().filter(s=>s.setting==='Immy’s phone · Burst')
  // Record ordinary photos separately to catch an accidental roll reorder,
  // even if the total and the two Immy pictures are correct.
  const loose=()=>JSON.stringify(roll().filter(s=>s.setting!=='Immy’s phone · Burst'))
  const unchanged=phase?loose():null
  function ok(q,label){
    if(!q)throw Error(label+'  @ '+[S.panel,S.room?.name,S.message,$('#prompt')?.textContent,$('#sheet')?.textContent.slice(-160)].join(' / '))
    checks++
  }
  function send(code,down,target=document.activeElement||document){
    target.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key:code,cancelable:true,bubbles:true}))
  }
  function step(n=1){while(n-->0&&!S.menu&&!S.panel)S.update(1/60)}
  function tap(code,n=0){send(code,true);step(n);send(code,false)}
  function frame(){
    S.render()
    ok($('#fault').hidden&&!S.renderer.gl.getError(),'WebGL frame')
  }
  function travel(name,open=false){
    if(!open)tap('KeyM')
    const search=$('#search')
    // An offscreen frame inside WebKit cannot take keyboard focus. Use
    // the real input directly there. Check the keyboard shortcut in Chrome.
    if(S.query.has('contactChild'))ok(search&&!search.disabled,'Search available')
    else{tap('Slash');ok(search&&search===document.activeElement,'Search focused')}
    search.value=name;search.dispatchEvent(new Event('input',{bubbles:true}))
    send('Enter',true,search);send('Enter',false,search)
    const item=Array.from(document.querySelectorAll('#results button')).find(b=>b.textContent.trim().startsWith(name))
    ok(item,'Find '+name)
    item.click();tap('KeyF');step(3)
    ok(!S.panel&&!S.wading&&world.dist(player,atlas.pois.find(p=>p.name===name))<10,'Dry at '+name)
  }
  function bank(){
    travel('Maths Pond')
    if(S.first)tap('KeyV')
    tap('KeyW',84);frame()
    ok($('#prompt').textContent.includes('Immy'),'Immy available')
  }
  function choose(reject=false){
    tap('KeyF');ok(S.panel==='souvenir','Offer')
    document.querySelectorAll('#sheet button')[+reject].click()
    step(1)
    ok(!S.panel&&S.contact.watching()!==reject,reject?'Dry shoes':'Agreed')
  }
  function up(){
    send('KeyW',true);tap('Space')
    step(2);frame();step(12);frame()
    ok(player.air>.15&&S.contact.watching(),'Airborne')
  }
  function pause(){
    const t=S.time
    tap('KeyM');ok(S.panel==='map'&&player.air>0,'Map in the air')
    step(120)
    ok(t===S.time&&S.contact.watching(),'Map pauses Immy')
  }
  function land(){
    const n=strips().length
    for(let i=0;i<8&&!S.wading;i++){step(5);frame()}
    send('KeyW',false)
    ok(S.wading,'In pond')
    step(10);frame();step(2);frame()
    ok(!S.contact.watching()&&strips().length===n+1,'One strip per splash')
    tap('KeyE');step(175);ok(!S.wading,'Dry bank')
  }
  function erase(){
    const n=roll().length
    tap('Delete');tap('Escape')
    ok(roll().length===n,'Keep')
    tap('Backspace');tap('Enter');ok(roll().length===n-1,'One erased')
  }
  function walk(x,z){
    const pt=rooms.worldPoint(S.room,x,z)
    send('KeyW',true)
    for(let i=0;i<210&&world.dist(pt,S.p)>.069;i++){
      S.yaw=Math.atan2(pt.x-S.p.x,S.p.z-pt.z);step()
    }
    send('KeyW',false);ok(world.dist(pt,S.p)<.078,'Walk to kitchen')
  }
  function fridge(){
    travel('Jo’s house');tap('KeyE');step(2)
    ok(S.room?.name==='Jo’s house','Enter house')
    walk(.133,1.715);walk(.133,6.816);walk(1.31,6.645)
    step(8)
    if(!S.first)tap('KeyV')
    S.pitch=-.85;S.yaw=S.room.yaw+Math.PI/2;frame()
  }
  async function tick(){await new Promise(resolve=>setTimeout(resolve,30))}
  async function magnet(old){
    const strip=strips().at(-1)
    frame()
    if(!strip){
      ok(!G.print,'No stale texture')
      tap('KeyF')
      ok(S.panel&&!action(),'No stale fridge command')
      tap('Escape');frame()
      notes.push('bare fridge')
      return
    }
    const img=new Image()
    img.src=strip.img;await img.decode()
    ok(img.naturalWidth===1200&&img.naturalHeight===576,'Strip resolution')
    for(let i=0;i<8&&(!G.print||G.print.src===old);i++){await tick();frame()}
    ok(G.print?.src?.width===256&&G.labels[G.print.slot][0]==='IMM / 400'&&G.print.src!==old,'Visible magnet changed')
    const can=document.createElement('canvas');can.width=256;can.height=64
    const c=can.getContext('2d')
    c.imageSmoothingQuality='high';c.drawImage(img,0,0,256,64)
    const wanted=c.getImageData(0,0,256,64).data,got=G.print.src.getContext('2d').getImageData(0,0,256,64).data
    const diff=wanted.reduce((s,x,i)=>s+Math.abs(x-got[i]),0)
    ok(diff<=wanted.length,'Magnet matches JPEG, mean error '+diff/wanted.length)
    notes.push('magnet '+strip.time+' mean Δ '+(diff/wanted.length).toFixed(3))
  }
  const action=()=>[...document.querySelectorAll('#sheet button')].find(b=>b.textContent.includes('photo strip'))
  async function album(){
    tap('KeyF');ok(action(),'View fridge strip')
    action().click()
    const shot=strips().at(-1)
    ok(S.panel==='album'&&$('#darkroom .print img').src===shot.img,'Selected exact strip')
    tap('KeyP')
    const canvas=$('#postcard canvas')
    for(let i=0;i<20&&canvas.hidden;i++)await tick()
    ok(!canvas.hidden&&canvas.width===1800,'Day return')
    tap('ArrowRight');ok(canvas.width===1800&&$('#postcard strong').textContent==='Last bus','Last bus')
    tap('ArrowRight');ok(canvas.width===1200&&canvas.height===576,'Original')
    tap('Escape');ok($('#darkroom .print img').src===shot.img,'Back from postcard')
  }
  try{
    ok(S.menu&&$('#openingList button').textContent===(phase?'Continue':'New game'),'Correct title')
    if(phase===2){
      tap('ArrowDown');tap('Enter');tap('ArrowDown')
      ok($('#openingList .chosen').textContent==='Replace save','Replace from menu')
    }
    tap('Enter');step(3)
    ok(!S.menu&&S.stage===0&&!S.free,'Story')
    if(!phase){
      bank();choose(true);choose();tap('KeyF');ok(!S.contact.watching()&&!roll().length,'Cancel from bank')
      choose();up();pause();send('KeyW',false)
      travel('Royal Pump Rooms',true);frame()
      ok(!player.air&&!player.jump&&!S.contact.watching()&&!roll().length,'Warp discards exposures')
      notes.push('dry shoes, F cancel, airborne warp')
      bank();choose();up();pause();tap('Escape')
      send('KeyW',true);land()
      const first=strips()[0].img
      tap('KeyC')
      for(let n=1;n<12;n++){tap('Enter');frame();ok(roll().length===n+1,'Fill slot '+(n+1))}
      const full=localStorage.getItem(key)
      tap('Enter');frame();tap('KeyC')
      ok(!S.darkroom.space()&&localStorage.getItem(key)===full,'Full roll protected')
      bank();tap('KeyF')
      ok(!S.contact.watching()&&!S.panel&&/Full roll/.test(S.message)&&localStorage.getItem(key)===full,'Full roll refuses offer')
      tap('KeyX');erase();erase();tap('Escape')
      ok(S.darkroom.space()&&strips()[0].img===first,'First strip intact')
      tap('KeyT');tap('KeyT');tap('KeyT');tap('KeyT')
      choose();up();land()
      ok(strips().length===2&&strips()[1].img!==first&&strips()[0].img===first,'Two different strips')
      tap('KeyC');tap('Enter');frame();tap('KeyC')
      ok(roll().length===12&&strips().length===2&&S.jobs.dips===2,'Ordinary print after last strip')
      notes.push('map resumes, 12 full, 2 removed, 2 new, '+localStorage.getItem(key).length+' chars')
    }else{
      const count=3-phase
      ok(strips().length===count&&roll().length===10+count,'Album on restart')
      ok((S.jobs.dips||0)===(phase===1?2:0),'Continue and New game dip counts')
      fridge();await magnet()
      if(phase===1&&S.query.has('magnet')){
        document.body.dataset.trip=encodeURIComponent(JSON.stringify({checks,notes}))
        return
      }
      if(count){
        await album()
        if(phase===1){
          tap('Escape');tap('KeyF');$('#sheet button').click();step()
          tap('KeyF');notes.push('with ingredients '+[...document.querySelectorAll('#sheet button')].map(b=>b.textContent).join(', '))
          ok(action(),'Strip accessible while carrying ingredients')
          if(S.query.has('bread')){
            document.body.dataset.trip=encodeURIComponent(JSON.stringify({checks,notes}))
            return
          }
          tap('Escape');await album();tap('Escape')
          ok(S.jobs.house.food===1,'Retain bread while viewing')
          walk(-1.522,6.294);walk(-1.42,7.704)
          tap('KeyF');$('#sheet button').click();step()
          ok(S.jobs.house.ready,'Cook toasties')
          walk(-1.522,6.294);walk(1.31,6.645)
          S.pitch=-.85;S.yaw=S.room.yaw+Math.PI/2;frame()
          await album()
        }
        const prior=G.print.src
        erase();tap('Escape');step(1);await magnet(prior)
        if(phase===1){
          ok(S.jobs.house.ready,'Dinner still ready after removing strip')
          walk(-1.522,6.294);walk(-1.42,7.704);walk(-1.118,9.52)
          tap('KeyF');$('#sheet button').click()
          ok(S.jobs.house.plates===1&&S.jobs.house.recipes===1,'Dinner served')
          tap('Escape');notes.push('cooked and served toasties')
        }
        ok(strips().length===count-1&&roll().length===9+count&&loose()===unchanged,'Other prints untouched')
      }else{
        tap('KeyX')
        for(let i=0;i<10;i++)erase()
        ok($('#darkroom .first-shot')&&S.darkroom.space()&&!roll().length,'Depleted album')
        tap('Enter');ok(S.photo&&!S.panel,'Empty album opens camera')
        tap('Enter');frame();tap('KeyC')
        ok(roll().length===1&&!strips().length&&!S.photo,'New roll')
        await magnet();notes.push('10 removed, empty album, camera reloaded')
      }
    }
    ok(S.save(),'Journey saved')
    frame()
  }catch(e){error=(e.stack?.includes(e.message)?'':e.message+'\n')+e.stack}
  document.body.dataset.trip=encodeURIComponent(JSON.stringify({checks,notes,error}))
}
// Keep a single nonpersistent WKWebView and load four games in sequence.
// The real app's postcard self-test already waits for an asynchronous
// result. A private launcher hosts the local document in a fresh child
// frame on each load, keeping the app's main page available to that poll.
// Its URL path, native code, navigation policy and save bridge are unchanged.
function pageTest(trip){
  if(game.query.has('contactChild')){
    window.runTests=async()=>{
      await new Promise(resolve=>setTimeout(resolve,40))
      await trip()
      parent.postMessage(document.body.dataset.trip,'*')
    }
    return
  }
  if(!game.query.has('contactHost'))return
  window.runTests=()=>{
    const frame=document.createElement('iframe'),reports=[]
    const stop=game.query.has('bread')?'&bread':game.query.has('magnet')?'&magnet':''
    frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:999'
    const next=()=>{
      const n=reports.length
      const suffix=(n?'resumeJourney':'seedJourney')+'&phase='+n+stop
      frame.src='Last Bus Home.html?test=1&contactChild&'+suffix
    }
    addEventListener('message',event=>{
      if(event.source!==frame.contentWindow||typeof event.data!=='string')return
      const entry=JSON.parse(decodeURIComponent(event.data))
      reports.push(entry)
      if(!entry.error&&reports.length<(stop?2:4))return next()
      document.body.dataset.check=JSON.stringify({frame:game.frames,error:game.renderer.gl.getError()})
      document.body.dataset.result='postcard '+JSON.stringify(reports)
    })
    next();document.body.append(frame)
  }
}
function webkit(){
  // Only staged resources live here. In particular, never ask build-app
  // to replace the playable title or pass a persistent Journey test mode.
  function copy(dir,files){
    fs.mkdirSync(path.join(work,dir))
    for(const file of files)fs.copyFileSync(path.join(root,dir,file),path.join(work,dir,file))
  }
  copy('tools',['lens.js','build-app'])
  copy('native',['main.m','icon.m','Info.plist'])
  copy('game',fs.readdirSync(path.join(root,'game')).filter(n=>/\.(js|css)$/.test(n)))
  const html=fs.readFileSync(launcher,'utf8').replace('try{game.start()}',()=> '('+pageTest+')('+trip+');try{game.start()}')
  if(!html.includes('async function trip'))throw Error('Missing launcher hook')
  fs.writeFileSync(path.join(work,'Last Bus Home.html'),html)
  function run(program,args=[]){
    const job=spawnSync(program,args,{cwd:work,encoding:'utf8',timeout:120000})
    if(job.error)throw job.error
    if(job.status!==0)throw Error(job.stderr.slice(-2000)||job.stdout.slice(-900)||'App exit '+job.signal)
    return job.stdout
  }
  run('tools/build-app')
  const out=run('./Last Bus Home.app/Contents/MacOS/LastBusHome',['--self-test','postcard&contactHost'+stop])
  const answer=JSON.parse(out.split('\n').find(line=>line.startsWith('{'))||'{}').result
  if(!answer?.startsWith('postcard ['))throw Error('Missing contact proof')
  const reports=JSON.parse(answer.slice(9))
  reports.forEach((report,i)=>verify(report,i))
  if(!process.exitCode&&reports.length!==(stop?2:4))throw Error('Incomplete native run')
}
function verify({checks,notes,error},n){
  console.log(['Seed','Continue','Replace','Continue'][n],checks,'checks',...notes)
  if(error){console.error(error);process.exitCode=1}
}
if(process.argv.includes('--webkit'))return webkit()
const page=path.join(work,'journey.html')
let html=fs.readFileSync(launcher,'utf8').replace('<head>','<head><base href="'+pathToFileURL(root+'/').href+'">')
html=html.replace('try{game.start()}',()=> 'window.runTests='+trip+';try{game.start()}')
if(!html.includes('window.runTests=async function trip'))throw Error('Missing launcher hook')
fs.writeFileSync(page,html)
for(let n=0;n<(stop?2:4);n++){
  const mode=n?'resumeJourney':'seedJourney'
  const result=spawnSync(chrome,['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions',
    '--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
    '--window-size=1280,800','--virtual-time-budget=4500','--screenshot='+path.join(work,n+'.png'),'--dump-dom',pathToFileURL(page).href+'?test=1&'+mode+'&phase='+n+stop],
    {encoding:'utf8',timeout:120000,maxBuffer:8*1024*1024})
  if(result.error)throw result.error
  const data=result.stdout.match(/data-trip="([^"]+)"/)?.[1]
  if(!data||result.status!==0)throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500)||'Browser exit '+result.signal)
  verify(JSON.parse(decodeURIComponent(data)),n)
  if(process.exitCode)break
}
