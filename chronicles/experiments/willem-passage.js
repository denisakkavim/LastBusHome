// From the repository root run node chronicles/experiments/willem-passage.js
// Use the installed Mac Chrome and a separate profile under this project.
// The test builds its own launcher page. No server or network is needed.
'use strict'
const fs=require('node:fs'), path=require('node:path')
const {spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'../..')
const work=path.join(root,'.work','willem-walk')
function passage(){
  const S=game, gl=S.renderer.gl, names=['Coventry Cathedral','Cathedral ruins']
  const finds=['Bethlehem stone','Order of service','Look back']
  const check=(v,m)=>{if(!v)throw Error(m)}
  const tick=n=>{for(let i=0;i<n&&!S.panel;i++)S.update(1/60)}
  function frame(where){
    S.render()
    check(!gl.isContextLost()&&!gl.getError()&&S.stats.parts>100,where+' renderer')
    check(document.querySelector('#fault').hidden,where+' page error')
  }
  const send=(code,t)=>(document.activeElement||document).dispatchEvent(
    new KeyboardEvent(t,{code,bubbles:true,cancelable:true,key:code.slice(-1)}))
  function hit(code,n=1){
    send(code,'keydown');tick(n);send(code,'keyup')
  }
  function press(txt){
    const b=[...document.querySelectorAll('#sheet button')].find(e=>e.textContent.trim().startsWith(txt))
    check(b,'No button '+txt+' on '+S.panel)
    b.click()
  }
  function map(name){
    hit('KeyM');hit('Slash')
    const box=document.querySelector('#search')
    box.value=name;box.dispatchEvent(new Event('input',{bubbles:true}));hit('Enter')
    press(name);hit('KeyF');tick(3)
    check(S.nearDoor?.name===name,'Fast travel at '+name+' says '+S.nearDoor?.name)
  }
  function walk(x,z){
    let code
    for(let i=0;i<1200;i++){
      const q=rooms.local(S.room,S.p), u=x-q.x, v=z-q.z
      const next=Math.abs(u)>.048?u>0?'KeyA':'KeyD':Math.abs(v)>.048?v>0?'KeyW':'KeyS':null
      if(code!==next){
        if(code)send(code,'keyup')
        if(!next){tick(2);return}
        send(next,'keydown');code=next
      }
      tick(1)
    }
    throw Error('Stuck approaching '+[x,z]+' at '+JSON.stringify(rooms.local(S.room,S.p)))
  }
  function inspect(title){
    frame(title)
    check(S.spot?.title===title,'Expected '+title+', found '+S.spot?.title)
    hit('KeyF')
    check(S.panel==='souvenir'&&document.querySelector('#sheet').textContent.includes(title),'No card for '+title)
    press('Put it back')
    check(S.finds.includes(names[0]+'/'+title),'Missing '+title)
  }
  try {
    // The save slot includes a unique test query. Check the actual page
    // restart so a stale in-memory state cannot make this test pass.
    const marker='willem-walk', prior=sessionStorage.getItem(marker)
    if(prior){
      tick(3);frame('reloaded')
      check(!S.room&&S.nearDoor?.name===names[0],'Wrong reload position')
      check(finds.every(t=>S.finds.includes(names[0]+'/'+t)),'Lost object after reload')
      check(S.first,'Changed camera after reload')
      document.body.dataset.passage='Passed '+prior+' returns, three objects and page reload'
      return
    }
    let trips=0
    for(let level=0;level<3;level++)for(const name of names)for(const first of [false,true]){
      S.detail=level
      map(name)
      if(S.first!==first)hit('KeyV')
      S.autoRain=false;S.rain=S.rainTarget=level===0?0:.62;S.hour=level===1?19:13
      tick(3);frame('arrival')
      check(S.first===first,'Camera before '+name)
      if(level===1)hit('KeyE')
      else hit('KeyW',51)
      check(S.room?.name===name,'Failed to enter '+name)
      check(S.first===first,'View switched on entry at '+name)
      tick(4);frame('inside')
      hit('KeyV')
      check(S.first!==first,'View switch ignored')
      hit('KeyS',64);tick(4);frame('back outside')
      check(!S.room,'Failed to leave '+name)
      check(S.first!==first,'View switched on exit at '+name)
      check(!world.blocked(S.p.x,S.p.z,.22),'Exit trapped '+name)
      trips++
    }
    map(names[0])
    if(!S.first)hit('KeyV')
    hit('KeyE');check(S.room?.name===names[0],'No nave')
    walk(0,5.36);walk(-6.99,5.36);inspect(finds[0])
    walk(0,5.36);walk(0,14.16);walk(5.5,14.16);inspect(finds[1])
    walk(0,14.16);walk(0,33.19);inspect(finds[2])
    walk(0,1.38);check(S.nearDoor,'No exit after return walk')
    check(S.save(),'Save from the nave')
    sessionStorage.setItem(marker,String(trips))
    location.reload()
  }catch(e){document.body.dataset.passage=e.message;throw e}
}
fs.mkdirSync(work,{recursive:true})
const page=path.join(work,'passage.html')
const original=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
const html=original.replace('<head>','<head><base href="../../">')
  .replace('try{game.start()}',()=>`window.runTests=${passage};try{game.start()}`)
if(!html.includes('window.runTests=function passage'))throw Error('Launcher hook missing')
fs.writeFileSync(page,html)
const url=pathToFileURL(page).href+'?test=1&save&passage='+Date.now()
const r=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
   '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
   '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
   '--disable-features=OptimizationHints,MediaRouter','--window-size=960,600','--virtual-time-budget=2500',
   '--dump-dom',url],{timeout:60000,encoding:'utf8',maxBuffer:8*1024*1024})
if(r.error)throw r.error
const status=r.stdout.match(/data-passage="([^"]+)"/)?.[1]
if(r.status!==0||!status?.startsWith('Passed 12 returns')){
  throw Error(status||r.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||r.stderr.slice(-500))
}
console.log(status)
