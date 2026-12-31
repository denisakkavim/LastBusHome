// Physics checks from the actual recorded instances. --browser also takes
// the six campus recordings, works the controls and saves the journey.
'use strict'
const assert=require('node:assert/strict'),path=require('node:path')
const root=path.resolve(__dirname,'..')
require(path.join(root,'tools/test-world.js'))
const names=['WMG · International Manufacturing Centre','Physics','Medical Teaching Centre',
  'International Digital Laboratory','Warwick Medical School','Gibbet Hill']
const [factory,lab,theatre,...others]=names.map(n=>rooms.all.find(a=>a.name===n))
const labels=G.labels.length
let instances=0,frames=0
function parts(a,t){
  G.begin()
  if(t===undefined)a.draw()
  else {a.animate(t);frames++}
  const out=G.end()
  for(const data of Object.values(out)){
    assert(data.every(Number.isFinite),'Invalid transform in '+a.name)
    if(t===undefined)instances+=data.length/16
  }
  return out
}
for(const a of [factory,lab,theatre,...others]){
  assert(a&&rooms.academic.includes(a.name))
  assert.equal(a.spots[0].actions[0][0],'Record for the campus reel')
  const blocks=a.solids
  parts(a)
  for(let t=0;t<16;t++)parts(a,t*.25)
  assert.equal(blocks,a.solids)
}
function shape(data,width){
  const out=[]
  for(let j=0;j<data.length;j+=16){
    if(Math.abs(Math.hypot(...data.slice(j,j+3))-width)<1e-5)
      out.push({x:data[j+12],y:data[j+13],z:data[j+14],length:Math.hypot(...data.slice(j+4,j+7))})
  }
  return out
}
const S=global.game={time:6,jobs:{waveStart:6}}
for(let i=0;i<240;i++){
  const sample=parts(factory,i/9).cyl
  for(const [width,length] of [[.255,1.456],[.205,1.57]]){
    const bars=shape(sample,width)
    assert.equal(bars.length,2)
    for(const p of bars)assert(Math.abs(p.length-length)<1e-5,'Arm telescoped')
  }
}
const bobs=t=>shape(parts(lab,6+t).ball,.175)
const release=bobs(0),half=bobs(18)
assert.equal(release.length,15)
assert.deepEqual(release,bobs(36))
assert(release.every((p,i)=>p.z>10&&Math.sign(half[i].z-10)===(i%2?-1:1)))
S.jobs.waveFreeze=true
assert.deepEqual(bobs(31),half)
for(let n=0;n<3;n++){
  S.jobs.labTrace=n
  const screen=parts(lab,0).sign
  assert.equal(G.labels[screen[15]>>5][0],['1   /   1','3   /   2','4   /   3'][n])
}
for(let i=0;i<2;i++){
  S.jobs.mtcStory=i+1
  const screen=parts(theatre,83).sign
  assert.equal(G.labels[screen[15]>>5][0],i?'THE WALK FROM CAMPUS':'THE RED PIXO')
}
let high=0,y=.128
for(let z=1.45;z<17.65;z+=.045){
  const p=rooms.worldPoint(theatre,0,z)
  assert(!rooms.wall(theatre,p.x,p.z,.25),'Theatre aisle blocked at '+z)
  const next=theatre.floor(0,z)
  assert(Math.abs(next-y)<.097,'Missing tread')
  high=Math.max(high,next);y=next
}
assert(Math.abs(high-1.28)<1e-5&&y===.128)
console.log({buildings:names.length,instances,frames,labels:G.labels.length-labels})

// Inject this function after the normal launcher, into a private file URL.
// The players' real save and preferences remain untouched.
function walkTest(names,stop){
  const S=game
  let checks=0,updates=0,renders=0,a
  function check(ok,msg){
    checks++
    if(!ok)throw Error((a?.name||'Start')+' '+msg+' at '+JSON.stringify(a&&rooms.local(a,S.p)))
  }
  function step(n=1){for(let i=0;i<n;i++){S.update(1/60);updates++}}
  function key(code){
    for(const type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,key:code.slice(-1)}))
  }
  function draw(){
    S.render();renders++
    check(S.renderer.gl.getError()===0&&S.stats.parts>400,'WebGL')
    check(!S.view.rain&&Number.isFinite(S.view.y),'Indoor camera')
  }
  function capture(name,yaw,pitch){
    if(stop!==name)return false
    S.yaw=a.yaw+yaw;S.pitch=pitch;S.detail=2;S.$('hud').hidden=true
    draw()
    document.body.dataset.walk='Preview '+name
    return true
  }
  function enter(name){
    const g=rooms.gates.find(g=>g.name===name)
    a=g.room
    S.fastTravel(g.pin);step(3)
    check(S.nearDoor===g,'At gate')
    const first=S.first
    key('KeyE');step()
    check(S.room===a&&first===S.first,'Enter')
    draw()
  }
  function walk(x,z){
    const p=rooms.worldPoint(a,x,z)
    S.keys.add('KeyW')
    for(let i=0;i<490&&world.dist(p,S.p)>.047;i++){
      S.yaw=Math.atan2(p.x-S.p.x,S.p.z-p.z)
      step()
      if(i%61===0)draw()
    }
    S.keys.clear();step(6)
    check(world.dist(p,S.p)<.056,'Walk to '+x+', '+z)
    const q=rooms.local(a,S.p)
    check(Math.abs(a.floor(q.x,q.z)-S.p.y)<.056,'Walking height')
  }
  function press(title,answer){
    check(S.spot?.title===title,'Expected '+title+', got '+S.spot?.title)
    key('KeyF')
    check(S.panel==='souvenir','Interaction')
    key('Digit'+answer);step()
    check(!S.panel,'Choose '+answer)
    draw()
  }
  function record(){
    press(a.spots[0].title,1)
    check(S.jobs.campus.includes(a.name),'Campus reel')
  }
  function leave(){
    walk(0,1.382)
    const first=S.first
    key('KeyE');step(3)
    check(!S.room&&first===S.first,'Return to street')
    key('KeyV')
  }
  enter(names[0])
  walk(0,6.917);record()
  walk(2.546,6.163)
  for(const i of [0,2,1]){
    press('A very particular gap',i+1)
    check(S.jobs.imcFit===i,'Panel fit')
  }
  if(capture('factory',2.809,-.187))return
  walk(0,5.85);leave()
  enter(names[1])
  walk(0,7.58);record()
  press('Fifteen pendulums',3)
  check(S.jobs.waveFreeze,'Halfway')
  if(capture('wave',Math.PI,.12))return
  press('Fifteen pendulums',2)
  check(!S.jobs.waveFreeze&&S.time-S.jobs.waveStart<.1,'Release')
  walk(-2.46,7.58);walk(-2.46,11.93);walk(0,12.17);walk(0,17.215)
  for(let i=0;i<3;i++){
    press('Two leads and a borrowed scope',i+1)
    check(S.jobs.labTrace===i,'Trace')
  }
  if(capture('trace',Math.PI,.128))return
  walk(0,12.09);walk(-2.45,11.938);walk(-2.45,7.73);walk(0,7.59);leave()
  enter(names[2]);walk(2.562,4.339);record()
  walk(0,5.094);walk(0,10.356)
  check(S.p.y>1.24,'Top stair')
  walk(0,12.765)
  for(const i of [1,2]){
    press('The first question',i)
    check(S.jobs.mtcStory===i,'Slide')
    if(capture(i===1?'car':'walk',Math.PI,-.098))return
  }
  walk(0,17.02);walk(-5.643,17.314);press('On the board',1)
  walk(0,17.09);leave()
  enter(names[3]);walk(0,9.68);record();walk(2.32,9.68)
  for(const i of [1,3,2]){
    press('A green wave',i)
    check(S.jobs.idlWave===[0,20,30][i-1],'Middle light')
  }
  check(S.jobs.idlPass,'Signal run')
  walk(0,9.68);walk(0,1.71);walk(-5.1,1.71);walk(-5.1,11.58);walk(-5.345,14.14)
  press('The little battery',1)
  check(S.p.y>4.37,'Gallery')
  walk(-5.1,11.72);walk(-5.1,1.71);walk(0,1.71);leave()
  for(const i of [4,5]){
    enter(names[i]);walk(0,9.68);record();walk(0,17.71);press('On the board',1)
    walk(0,12.115);walk(2.856,12.115)
    if(i===4){walk(4,13.2);press('Tenth one free',1)}
    else {walk(4.8,12.8);press('A wet leaf',2)}
    walk(2.996,12.115);walk(0,12.115);leave()
  }
  check(S.save(),'Local save')
  S.jobs={};S.load();step()
  check(!S.room&&names.every(n=>S.jobs.campus.includes(n)),'All recordings restored')
  check(S.jobs.gibbetCup===1&&S.jobs.tocilPrint===2&&S.jobs.mtcStory===2&&
    S.jobs.imcFit===1&&S.jobs.labTrace===2&&S.jobs.idlPass,'Saved interactions')
  check(S.$('fault').hidden,'Game fault')
  document.body.dataset.walk=names.length+' returns, '+checks+' checks, '+updates+' simulated updates, '+renders+' verified frames'
}
if(process.argv.includes('--browser')){
  const fs=require('node:fs'),{spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
  const cwd=path.join(root,'.work','lab-walk')
  fs.mkdirSync(cwd,{recursive:true})
  const sample=['factory','wave','trace','car','walk'].find(x=>process.argv.includes('--'+x))||'all'
  const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8').replace('<head>','<head><base href="../../">')
    .replace('try{game.start()}',()=>'window.runTests=()=>('+walkTest+')('+JSON.stringify(names)+',"'+sample+'");try{game.start()}')
  const page=path.join(cwd,'walk.html')
  fs.writeFileSync(page,html)
  const run=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(cwd,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
    '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
    '--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800',
    '--virtual-time-budget=1500','--hide-scrollbars','--screenshot='+path.join(cwd,sample+'.png'),'--dump-dom',
    pathToFileURL(page).href+'?test=1&save&trial='+Date.now().toString(36)
  ],{encoding:'utf8',timeout:90000,maxBuffer:4*1024*1024})
  if(run.error)throw run.error
  const result=run.stdout.match(/data-walk="([^"]+)"/)?.[1]
  if(!result||run.status||!run.stdout.includes('id="fault" hidden'))
    throw Error(run.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||run.stderr.slice(-350))
  console.log(result)
}
