// Reopen an unfinished takeaway in a fresh, offline browser process.
// No shared save, work directory or network. Run with node tools/check-vialli.js.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const root=path.join(__dirname,'..'),work=path.join(root,'.work','vialli')
fs.mkdirSync(work,{recursive:true})
function run(){
  const S=game, name="Vialli's", g=rooms.gates.find(o=>o.name===name), room=g.room
  const q=()=>rooms.local(room,S.p), order=()=>S.jobs.vialli
  let checks=0
  const expect=(ok,title)=>{
    if(!ok)throw Error(title+' near '+JSON.stringify(q())+' at '+S.hour+' with '+S.spot?.title)
    checks++
  }
  const event=(type,code)=>(document.activeElement||document).dispatchEvent(
    new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
  function wait(n){for(let i=0;i<n;i++)S.update(1/60)}
  function key(code,n=0,stop){
    event('keydown',code)
    for(let i=0;i<n&&!S.panel&&!stop?.();i++)wait(1)
    event('keyup',code)
  }
  function go(code,stop){key(code,160,stop);expect(stop(),'Walk '+code)}
  function click(text){
    const button=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent===text)
    expect(!!button,'Option '+text)
    button.click()
  }
  function inspect(title,choice){
    expect(S.spot?.title===title,'Spot '+title)
    key('KeyF');expect(S.panel==='souvenir','Open '+title);click(choice)
  }
  function frame(){
    S.render()
    expect(S.stats.parts>0&&S.renderer.gl.getError()===0&&document.querySelector('#fault').hidden,'Frame')
  }
  try{
    expect(S.menu&&g.pin.entry&&room.seamless&&g.pin.name===name,'Title and venue')
    const seed=S.query.has('seedJourney')
    expect(document.querySelector('#openingList button')?.textContent===(seed?'New game':'Continue'),'Title option')
    key('Enter');wait(2)
    if(seed){
      key('KeyM');key('Slash')
      const field=document.querySelector('#search')
      field.value='Viallis';field.dispatchEvent(new Event('input',{bubbles:true}));key('Enter')
      expect(document.querySelector('#pin h2')?.textContent===name,'Map match')
      key('KeyF');wait(2)
      expect(!S.panel&&!S.room&&S.nearDoor===g,'Arrive')
      for(let i=0;i<24&&Math.floor(S.hour)!==23;i++)key('KeyT')
      frame()
      expect(S.hour>=23,'Late seating')
      go('KeyW',()=>S.room===room)
      expect(S.room===room&&q().z<.09&&!S.first,'No position jump at shop threshold')
      go('KeyW',()=>q().z>1.28);frame()
      expect(S.markerCount>=2&&room.exitMarks().length===0,'Service visible on entering')
      go('KeyW',()=>q().z>5.58)
      expect(S.spot?.title==='Collection','Arrive at collection before ordering')
      key('KeyF')
      expect(document.querySelector('#sheet').textContent.includes('till on the left'),'Directions to the till')
      click('Look for the till')
      go('KeyA',()=>q().x>.925)
      key('KeyW',80)
      expect(q().z>5.9&&q().z<6.11,'Counter collision')
      frame()
      inspect('Order chips','Cheese')
      expect(order().ticket===1&&order().orders===0,'Cheese ticket')
      inspect('Order chips','Keep the ticket')
      expect(order().ticket===1,'No double booking')
      expect(S.save()&&S.readSave().jobs.vialli.ticket===1,'Save before collection')
    }else{
      expect(S.nearDoor===g&&!S.room&&order()?.ticket===1,'Uncollected order after Continue')
      key('KeyE');wait(2)
      expect(S.room===room,'Use door')
      go('KeyW',()=>q().z>5.4);go('KeyA',()=>q().x>-1.2)
      inspect('Collection','Check your ticket')
      expect(order().ticket===1&&order().box===undefined,'Early collection')
      wait(270);frame()
      inspect('Collection','Collect chips')
      expect(order().box===1&&order().orders===1&&order().ticket===undefined,'Collect once')
      go('KeyS',()=>q().z<2.25);go('KeyA',()=>q().x>.925)
      key('KeyW',1);frame()
      inspect('By the bin','Open your chips')
      expect(document.querySelector('#sheet').textContent.includes('string of cheese'),'Topping remembered')
      click('Leave half for Dev');click('Set a route to All Saints')
      expect(S.goal?.name==='All Saints Church'&&!S.panel,'Tea route')
      expect(!('box' in order())&&order().shared===1&&order().orders===1,'Sharing')
      go('KeyD',()=>q().x<=g.u)
      go('KeyS',()=>!S.room)
      expect(q().z>-.12&&S.nearDoor===null,'Walk out without jumping')
      wait(3)
      expect(S.nearDoor===g&&!S.blocked(S.p.x,S.p.z,.25,true),'Clear exit')
      frame()
      expect(S.readSave()?.jobs.vialli.shared===1,'Share saved')
      // Stay on foot from the door to the marked crossing, then walk
      // north to the hatch. Both events must survive the same save.
      key('ArrowRight',98)
      go('KeyW',()=>S.p.x>1.42)
      key('KeyD',230,()=>S.p.z>97.79)
      expect(Math.abs(S.p.z-97.82)<.11,'Reach crossing on Victoria Terrace')
      key('KeyW',870,()=>S.p.x>=20.58)
      expect(Math.abs(S.p.x-20.6)<.1,'Cross to All Saints')
      key('KeyA',420,()=>S.p.z<79.82)
      frame()
      expect(S.$('prompt').textContent.includes('NightLight'),'Find the tea hatch')
      key('KeyF');click('Tea, please')
      const saved=S.readSave().jobs
      expect(saved.vialli.shared===1&&saved.nightlight?.drink==='tea','Keep both sides of the road in the save')
    }
    document.body.dataset.vialli=checks
  }catch(error){document.body.dataset.vialliError=encodeURIComponent(error.stack)}
}
const filename=path.join(work,'check.html')
const page=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
  .replace('try{game.start()}',()=> "if(game.query.has('seedJourney')){for(const k of ['millweir:lastbus:3:checks:restart','millweir:lastbus:3:checks:restart:options'])localStorage.removeItem(k)}window.runTests="+run+";try{game.start()}")
if(!page.includes('window.runTests=function run'))throw Error('Startup hook missing')
fs.writeFileSync(filename,page)
for(const phase of ['seedJourney','resumeJourney']){
  const result=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
    '--window-size=1280,800','--virtual-time-budget=1500','--dump-dom',pathToFileURL(filename).href+'?test=1&'+phase
  ],{encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024})
  if(result.error)throw result.error
  const n=result.stdout.match(/data-vialli="(\d+)"/)?.[1],error=result.stdout.match(/data-vialli-error="([^"]+)"/)?.[1]
  if(error)throw Error(decodeURIComponent(error))
  if(!n||result.status||!result.stdout.includes('id="fault" hidden'))
    throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500)||phase)
  console.log(phase,n,'Vialli’s checks passed')
}
