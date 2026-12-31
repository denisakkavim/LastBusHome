// node tools/check-glasshouse.js [--browser]
// Exercise the Temperate House from the flowerbed to the listening table.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const name='Jephson Glasshouse',g=rooms.gates.find(g=>g.name===name),a=g.room
const b=atlas.buildings.find(b=>b.name===name)
assert.equal(rooms.all.filter(q=>q.name===name).length,1)
assert.equal(rooms.gates.filter(q=>q.name===name).length,1)
assert.equal(g.pin,atlas.pois.find(q=>q.name===name))
assert.ok(g.pin.entry)
assert.ok(g.pin.aliases.includes('Temperate House'))
function stats(draw){
  G.begin();draw()
  const data=G.end()
  let parts=0,faces=0
  for(const [k,d] of Object.entries(data)){
    assert(d.every(Number.isFinite))
    parts+=d.length/16;faces+=G.meshes[k].length*d.length/288
  }
  return {parts,faces}
}
for(let i=0;i<3;i++){
  const draw=()=>building(b,i),shape=stats(draw)
  assert(shape.parts<[1500,560,159][i]&&shape.faces<[21000,6100,885][i])
  assert.deepEqual(stats(draw),shape)
  console.log('Glasshouse elevation',i,shape)
}
const draw=stats(()=>a.draw(0)),motion=stats(()=>a.animate(1)),vista=stats(()=>a.outlook())
assert(draw.parts<2250&&draw.faces<47000)
assert(motion.parts<550&&motion.faces<6900)
for(let i=0;i<60;i++)assert.deepEqual(stats(()=>a.animate(i*.17)),motion)
// Enter through the same doorway as the player and sample the paved
// approach between the ornamental bed and the seat, clear of all fixtures.
for(let k=0;k<260;k++){
  const p=rooms.worldPoint(g,.58*Math.cos(k*.23),-.37-k*.03)
  assert.ok(!world.blocked(p.x,p.z,.25),'Visitor blocked at '+JSON.stringify(p))
}
const blocked=(x,z)=>{
  const p=rooms.worldPoint(a,x,z)
  return rooms.wall(a,p.x,p.z,.26)
}
for(const p of [[5.75,10.95],[-10.17,10.113],[-3.23,5.01],[1.08,12.81],[1.39,5.448]])assert(blocked(...p))
for(const s of a.spots)assert(!blocked(s.x,s.z),s.title)
console.log('Glasshouse room',draw,'animation',motion,'outlook',vista)
function walk(){
  const S=game,doc=document,q=s=>doc.querySelector(s)
  const resume=!!S.readSave(),name='Jephson Glasshouse'
  let checks=0,steps=0
  const pos=()=>S.room?rooms.local(S.room,S.p):S.p
  function check(ok,message){
    if(!ok)throw Error(message+' at '+[pos().x,pos().z].map(n=>n.toFixed(3)).join(', ')+' near '+(S.spot?.title||S.nearDoor?.name)+' after '+checks)
    checks++
  }
  function event(type,code){doc.dispatchEvent(new KeyboardEvent(type,{code,key:code.at(-1),cancelable:true,bubbles:true}))}
  function tick(n=1){for(let i=0;i<n&&!S.panel;i++){S.update(1/60);steps++}}
  function key(code,n=1){event('keydown',code);tick(n);event('keyup',code);tick()}
  function button(name,scope='#sheet'){
    const options=[...doc.querySelectorAll(scope+' button')]
    const b=options.find(x=>x.textContent.includes(name))
    check(b,'Button '+name+' in '+options.map(x=>x.textContent).join('/'));b.click();tick()
  }
  function frame(){
    S.render()
    check(S.renderer.gl.getError()===0&&q('#fault').hidden&&S.stats.parts>0,'Frame')
    if(S.room)check(S.view.rain===0,'Dry inside')
  }
  function go(axis,target){
    const plus=pos()[axis]<target
    const code=axis==='x'?plus?'KeyA':'KeyD':plus?'KeyW':'KeyS'
    event('keydown',code)
    for(let i=0;i<500&&(target-pos()[axis])*(plus?1:-1)>.098;i++)tick()
    event('keyup',code);tick(12)
    check(S.room?.name===name&&Math.abs(pos()[axis]-target)<.28,'Missed '+axis+' '+target)
  }
  function visit(title,choice){
    frame()
    check(S.spot?.title===title,title);key('KeyF')
    check(S.panel==='souvenir','Card');button(choice)
    check(!S.panel,'Back to floor');frame()
  }
  const table='The quietest place'
  check(S.menu,'Title')
  button(resume?'Continue':'Free roam','#openingList')
  if(!resume){
    key('KeyM')
    const field=q('#search')
    field.value='Temperate House';field.dispatchEvent(new Event('input'))
    button(name,'#results');button('Fast travel','.directions')
  }
  check(S.nearDoor?.name===name,'Gate')
  const first=S.first
  key('KeyE')
  check(S.room?.name===name&&S.first===first,'Enter in same view')
  key('KeyV');check(S.first!==first,'V')
  if(!resume){
    go('z',7.815);key('ArrowDown',17)
    visit('Goldfish pond','Record the water')
    check(S.message.includes('Find the hive'),'First take')
    go('z',3.36);key('ArrowUp',17)
    go('x',-10.12);go('z',8.235)
    visit('Observation hive','Record the hive')
    check(S.message.includes('listening table'),'Second take')
    go('z',3.362);go('x',-3.16)
    visit(table,'Start with the bees')
    check(S.message.includes('low hum'),'Water last')
  }else{
    check(S.finds.filter(x=>x.startsWith(name+'/Take ')).length===2,'Both takes on disk')
    go('z',3.36);go('x',-3.16);visit(table,'Start with the pond')
    check(S.message.includes('patter'),'Bees last')
    go('x',6);go('z',1.39)
    key('KeyE');frame();check(!S.room&&S.nearDoor?.name===name&&S.first!==first,'Outside')
  }
  doc.body.dataset.glasshouse=(resume?'resume':'fresh')+' '+checks+' checks, '+steps+' simulation steps'
}
if(process.argv.includes('--browser')){
  const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
  const {pathToFileURL}=require('node:url')
  const root=path.join(__dirname,'..'),work=path.join(root,'.work','glasshouse')
  fs.mkdirSync(work,{recursive:true})
  const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  const page=path.join(work,'walk.html')
  fs.writeFileSync(page,html.replace('<head>','<head><base href="../../">')
    .replace('try{game.start()}',()=> 'window.runTests='+walk+';try{game.start()}'))
  const gameURL=pathToFileURL(page).href+'?test=1&title&save&glasshouse='+Date.now()
  for(const stage of ['fresh','resume']){
    const result=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
      '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
      '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
      '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
      '--window-size=1280,800','--virtual-time-budget=1500','--hide-scrollbars','--dump-dom',
      '--screenshot='+path.join(work,stage+'.png'),gameURL
    ],{encoding:'utf8',timeout:78000,maxBuffer:12e6})
    if(result.error)throw result.error
    const summary=result.stdout.match(/data-glasshouse="([^"]+)"/)?.[1]
    if(!summary?.startsWith(stage)||result.status||!result.stdout.includes('id="fault" hidden'))
      throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||summary||result.stderr.slice(-239))
    console.log('Glasshouse ·',summary)
  }
}
