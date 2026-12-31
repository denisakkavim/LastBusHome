'use strict'
// Integration check against the launcher's actual scripts. Use map, E, WASD,
// F, choice buttons and in-game save/load. No direct player-position changes.
function visit(){
 const s=window.game, notes=[]
 const ok=(v,msg)=>{if(!v)throw Error(msg)}
 const step=(n=1)=>{for(let j=0;j<n&&!s.panel;j++)s.update(1/60)}
 function key(code,ticks=0){
   for(let t of ['keydown','keyup']){
     const e=new KeyboardEvent(t,{code,key:code,bubbles:true,cancelable:true})
     ;(document.activeElement||document).dispatchEvent(e)
     if(t==='keydown')step(ticks)
   }
 }
 const press=label=>{
   const b=[...document.querySelectorAll('#sheet button')].find(e=>e.textContent.trim().startsWith(label))
   ok(b,'No button '+label+' at '+s.panel)
   b.click()
 }
 const arrive=place=>{
   key('KeyM');key('Slash')
   const box=document.querySelector('#search')
   box.value=place;box.dispatchEvent(new Event('input',{bubbles:true}));key('Enter')
   press(place);key('KeyF');step(3)
   ok(s.nearDoor?.name===place,'Fast travel at '+place+' says '+s.nearDoor?.name)
   key('KeyE');step(5);ok(s.room?.name===place,'Enter '+place)
 }
 const move=(x,z)=>{
   const change=(code,t)=>document.dispatchEvent(new KeyboardEvent(t,{code,key:code,bubbles:true}))
   let held
   for(let i=0;i<420;i++){
     const p=rooms.local(s.room,s.p)
     if(Math.abs(x-p.x)<.059&&Math.abs(z-p.z)<.059){if(held)change(held,'keyup');return}
     const code=Math.abs(x-p.x)>.059?(x>p.x?'KeyA':'KeyD'):(z>p.z?'KeyW':'KeyS')
     if(code!==held){if(held)change(held,'keyup');change(code,'keydown');held=code}
     step()
   }
   throw Error('Stuck before '+[x,z]+', ended at '+JSON.stringify(rooms.local(s.room,s.p)))
 }
 const spots=[
  ['Royal Pump Rooms', [[0,13.02]],'The bathing chair'],
  ['All Saints Church',[[-8.12,1.36],[-8.12,5.42]],'The café dresser'],
  ['Town Hall',[[0,10.68],[7.53,10.68],[7.53,13.95],[12.68,13.95]],'The clerk’s desk']
 ]
 try{
   for(let i=0;i<spots.length;i++){
     const [place,points,object]=spots[i]
     arrive(place)
     for(let p of points)move(...p)
     step(14);s.render()
     ok(s.spot?.title===object,'Expected '+object+', found '+s.spot?.title)
     if(i===2)ok(Math.abs(s.p.y-3.12)<.02,'Stair height '+s.p.y)
     key('KeyF');press('Record for Agnes')
     ok(s.jobs.publicRooms.length===i+1,'Clip counter '+i)
     if(i===2)press('Play the three cuts')
     else{
       press('Show me the way')
       ok(s.goal?.name===spots[i+1][0],'Next pin '+s.goal?.name)
     }
     ok(s.save(),'Save '+place);s.load();step(3)
     ok(!s.room&&s.jobs.publicRooms.length===i+1,'Restore outside '+place)
     notes.push(place)
   }
   arrive('Town Hall');move(11.45,1.36);step(4);s.render()
   ok(Math.abs(s.p.y-.142)<.02,'Learning Grid floor '+s.p.y)
   key('KeyF');press('The stamp');press('Hear it again')
   ok(s.save(),'Save edit');s.load();step(3);ok(s.jobs.gridEdit===2,'Restore edit')
   notes.push('Learning Grid')
   arrive('All Saints Church');move(8.14,1.35);move(8.14,3.87);move(6.62,3.87);move(6.62,19.89);move(8.42,19.89)
   key('KeyF');press('Light the candle')
   ok(s.save(),'Save light');s.load();step(3)
   ok(s.jobs.litCandle,'Restore light')
   notes.push('candle')
   ok(!s.renderer.gl.getError(),'GL error')
   ok(document.querySelector('#fault').hidden,'Page error')
   document.body.dataset.result='Passed · '+notes.join(' | ')
 }catch(error){document.body.dataset.result=error.message+' '+error.stack;throw error}
}
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','sal')
const page=path.join(work,'civic.html')
fs.mkdirSync(work,{recursive:true})
const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
const test=html.replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
  .replace('try{game.start()}',()=>`window.runTests=${visit};try{game.start()}`)
if(!test.includes('window.runTests=function visit'))throw Error('Missing launcher hook')
fs.writeFileSync(page,test)
// The fresh query string gives each run its own localStorage save slot.
const url=pathToFileURL(page).href+'?test=1&save&civic='+Date.now()
const result=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
 ['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
 '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
 '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
 '--disable-features=OptimizationHints,MediaRouter','--window-size=960,600','--virtual-time-budget=1500',
 '--dump-dom',url],{timeout:60000,encoding:'utf8',maxBuffer:8*1024*1024})
if(result.error)throw result.error
const desc=result.stdout.match(/data-result="([^"]+)"/)?.[1]
if(result.status!==0||!desc?.startsWith('Passed · ')){
  throw Error(desc||result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500))
}
console.log(desc)
