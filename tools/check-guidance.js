// Navigation regression. The data pass samples approach lanes on the real
// graph. The optional browser pass exercises the HUD, minimap and route
// book in a parked Pixo repositioned to fixed points around Coventry.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const S=global.game={ui:{fmt:n=>Math.round(n)+' m'},focus(){return this.car}}
require('../game/atlas-ui')
const place=name=>atlas.pois.find(p=>p.name===name)
const {guide}=S
function read(c,q){
  S.goal=q;S.car=c;S.path=guide.carRoute(c,q)
  const cue=guide.directions()
  S.yaw=Math.PI+c.yaw
  assert.equal(guide.directions(),cue,'Looking backwards changed the driving directions')
  return cue
}
const pixo=world.parked[0],piazza=place('The Piazza'),broad=place('Broadgate')
const edges=world.nodes.map(n=>n.edges.length)
let walks=0,turns=0
for(const q of atlas.pois){
  const path=guide.carRoute(pixo,q),park=path.at(-1),leg=path.walk
  assert(park&&park===leg[0]&&leg.at(-1)===q,q.name+' incomplete route')
  assert(!park.edges?.some(e=>e.road.kind==='roundabout'),q.name+' ends on an island')
  assert(!park.via||['street','rural'].includes(park.via.kind),q.name+' road end')
  for(let i=1;i<path.length;i++){
    assert(path[i].via||path[i-1].edges.some(e=>e.to===path[i]&&e.road.kind!=='path'),
      q.name+' invalid or backwards road segment')
  }
  for(let i=1;i<leg.length;i++){
    assert(world.walkable(leg[i-1],leg[i]),q.name+' final leg obstructed')
    walks++
  }
}
assert.deepEqual(world.nodes.map(n=>n.edges.length),edges,'Routing mutated the world graph')
assert(guide.carRoute(pixo,place('Houses for Visiting Mathematicians')).metres<400,'Wrong side of Gibbet Hill')
assert.match(read(pixo,piazza),/↷.*34 m/)
for(let d=34;d>=-2;d--){
  const car={...pixo,z:pixo.z+34-d,speed:4.4}
  const text=read(car,piazza)
  assert(text.includes('↷'),text)
  if(d>6)assert(text.includes(d+' m · '),text)
  if(d<=21&&d>6)assert(text.includes('10 mph'),text)
  if(d<=6){
    assert(text.includes('Turn when clear'),text)
    assert(read({...car,speed:11},piazza).includes('Brake'))
  }
  assert(!read(car,place('Royal Pump Rooms')).includes('↷'))
}
assert.match(read({...pixo,yaw:0},piazza),/2nd exit.*Kenilworth Road/)
// Follow the last three Coventry junctions through the once-disappearing
// middle of each approach. Use bearings and lengths from the atlas.
const trip=world.route(place('Mathematics'),broad,true)
const road=(a,b)=>a.edges.find(e=>e.to===b).road
const lane=(a,b,d)=>{
  const l=world.dist(a,b),dx=(b.x-a.x)/l,dz=(b.z-a.z)/l
  return {x:b.x-dx*d+1.54*dz,z:b.z-dz*d-1.54*dx,yaw:Math.atan2(dx,-dz)}
}
// The driver must leave the straight branch of Stoneleigh Road for
// the identically named right fork on the way to Gibbet Hill.
const dale=world.nodes.find(n=>n.edges.some(e=>e.road.name==='Dalehouse Lane')&&n.edges.filter(e=>e.road.name==='Stoneleigh Road').length===3)
const approach=dale.edges.find(e=>e.to.x>dale.x+50).to
for(const d of [164,92,35,14,7,4]){
  const cue=read(lane(approach,dale,d),piazza)
  assert.match(cue,/↱.*Stoneleigh Road/)
  if(d<8)assert(cue.includes('now'))
  turns++
}
for(const [from,to,turn] of [
  ['Albany Road','A4053 • Ring Road','↰'],['A4053 • Ring Road','Corporation Street','↱'],
  ['Corporation Street','Bishop Street','↱']
]){
  const j=trip.findIndex((b,i)=>i&&i<trip.length-1&&road(trip[i-1],b).name===from&&road(b,trip[i+1]).name===to)
  assert(j>0,from+' → '+to)
  const a=trip[j-1],b=trip[j]
  for(let d=4;d<world.dist(a,b)-4;d+=2){
    const cue=read(lane(a,b,d),broad)
    assert(cue.includes(turn)&&cue.includes(to),from+' with '+d+' m left · '+cue)
    if(d<8)assert(cue.includes('now'))
    turns++
  }
}
assert.match(read(lane(trip.at(-2),trip.at(-1),4),broad),/Find parking.*on foot/)
const pumps=place('Royal Pump Rooms')
for(const [x,z,yaw] of [[-32,-713,158],[-8,-638,168],[-49,-562,-123]]){
  assert.doesNotMatch(read({x,z,yaw:yaw*Math.PI/180},pumps),/[↱↰↶↷]/,'Unnecessary bend cue')
}
console.log(atlas.pois.length+' destinations, '+walks+' walk segments, '+turns+' turn samples, Parade and Kenilworth Road passed')
if(process.argv.includes('--browser'))launch()

function browser(){
  const S=game,$=s=>document.querySelector(s),mode=S.query.get('viewpoint')
  let n=0
  function check(ok,name){if(!ok)throw Error(name);n++}
  function tick(m){for(let i=0;i<m;i++)S.update(1/60)}
  function key(code){
    for(const type of ['keydown','keyup'])(document.activeElement||document).dispatchEvent(
      new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
  }
  function finish(){
    check(!S.renderer.gl.getError(),'WebGL')
    document.body.dataset.guidance=n
  }
  function frame(x,z,deg){
    Object.assign(S.car,{x,z,yaw:deg*Math.PI/180,speed:0})
    S.yaw=S.car.yaw;S.pitch=-.19;S.redraw=true
    S.reroute();tick(1);S.render()
    return $('#next').textContent
  }
  S.keys.add('KeyW');tick(58);S.keys.clear();key('KeyE');tick(73)
  check(S.car===world.parked[0],'Enter Pixo')
  key('KeyM');key('Slash')
  const box=$('#search')
  box.value='Broadgate';box.dispatchEvent(new Event('input',{bubbles:true}));key('Enter')
  check($('#pin h2').textContent==='Broadgate','Select Broadgate')
  if(mode==='map')return finish()
  check(/by road.+on foot/.test($('#pin small').textContent),'Split distances on preview')
  $('#pin .setRoute').click()
  check(S.goal.name==='Broadgate'&&!S.panel,'Set route')
  // Stay on the live road through the first manoeuvre. Read the same
  // cue used in the HUD and slow down before starting the U-turn.
  key('KeyI');tick(80)
  check(S.car.running,'Restart Pixo')
  let slowing=false,turning=false
  for(let i=0;i<900&&S.car.yaw<Math.PI*2-.18;i++){
    const cue=S.guide.directions()
    if(cue.includes('10 mph'))slowing=true
    if(slowing&&cue.includes('Turn when clear'))turning=true
    S.keys.clear()
    if(!slowing||S.car.speed<4.38)S.keys.add('KeyW')
    else if(S.car.speed>4.54)S.keys.add('KeyS')
    if(turning)S.keys.add('KeyD')
    tick(1)
    if(S.bump||world.nearestRoad(S.car.x,S.car.z,false).gap>0)throw Error('Turn left the road')
  }
  S.keys.clear()
  check(turning&&S.car.yaw>6.1&&S.car.x< -72,'Join northbound traffic')
  const arrival=frame(849,-5714,62)
  if(mode==='approach')return finish()
  check(/↰.*Ring Road/.test(arrival),'Early left on Albany')
  check(/↱.*Corporation Street/.test(frame(955,-5943,4)),'Turn off Ring Road')
  check(/↱.*Bishop Street/.test(frame(1315,-6066,90)),'Last right')
  const parking=frame(1401,-6018,180)
  check(/Find parking.*on foot/.test(parking),'Bishop Street walking leg')
  if(mode==='end')return finish()
  key('KeyE');tick(3);S.render()
  check(!S.car&&!S.path.walk&&S.goal.name==='Broadgate','Street to footpath')
  check(!$('#next').textContent.includes('parking'),'Clear car instruction')
  finish()
}
function launch(){
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const {spawnSync}=require('node:child_process')
  const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','guidance')
  const mode=['approach','end','map'].find(v=>process.argv.includes('--'+v))||'full'
  const file=path.join(work,'drive.html')
  fs.mkdirSync(work,{recursive:true})
  fs.writeFileSync(file,fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>','<head><base href="'+pathToFileURL(root+path.sep).href+'">')
    .replace('</body>',()=>'<script>('+browser+')()</script></body>'))
  const args=['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--window-size=1280,800','--virtual-time-budget=1400','--hide-scrollbars','--dump-dom']
  if(mode!=='full')args.push('--screenshot='+path.join(work,mode+'.png'))
  args.push(pathToFileURL(file).href+'?test=1&viewpoint='+mode)
  const run=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args,
    {encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024})
  if(run.error)throw run.error
  const count=run.stdout.match(/data-guidance="(\d+)"/)?.[1]
  if(run.status||!count)throw Error(run.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||run.stderr.slice(-240))
  console.log('Navigation in Chrome · '+mode+' · '+count+' passed')
}
