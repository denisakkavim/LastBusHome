// node tools/check-broadgate.js [--browser [--arrive|--park|--walk]]
// Test the playable last approach to Broadgate, southbound. Start the
// Pixo normally, place it once in the marked lane, drive, walk to the
// square and then come back. All save and test output stays in .work.
'use strict'
const assert=require('node:assert/strict')
require('./test-world.js')
const bay={x:1403,z:-6020},end={x:1400,z:-6012}
const road=world.nearestRoad(bay.x,bay.z,false).road
assert.equal(road?.road.name,'Bishop Street')
assert(road.bays?.[-1]&&!road.bays[1],'Expected marked bay on left and yellow lines on right')
const spheres=world.fittings.filter(o=>o.kind==='granite sphere'&&Math.abs(o.x-1400)<9)
assert.equal(spheres.length,8)
assert(spheres.every(o=>world.blocked(o.x,o.z,.08)))
assert(world.walkable(end,{x:1400,z:-5980}),'The central walk must stay open')
// Try the smallest player car at a crawl, 14 and 24 m/s, from the
// centre of the lane and across the full width of the carriageway.
for(const speed of [3,14,24])for(let i=-30;i<=30;i++){
  const c={x:1400+i*.125,z:-6015,type:'pixo',yaw:Math.PI,speed}
  for(let j=0;j<160&&!c.bump;j++)cast.drive(c,{gas:true},1/60,world.blocked)
  assert(c.bump&&c.z< -6007,'A car could go through the barrier at '+c.x)
}
// Check real stroke colours and geometry, including the missing band from
// the end of the road to the trimmed path, on every detail setting.
for(const lod of [0,1,2]){
  G.begin()
  for(const cell of world.cells.values())if(Math.abs(cell.x-1400)<195&&Math.abs(cell.z+6012)<132)
    for(const draw of cell.models)draw(lod)
  const boxes=G.end().box
  let yellow=0,bayMarks=0
  const slabs=[]
  for(let i=0;i<boxes.length;i+=16){
    const x=boxes[i+12],y=boxes[i+13],z=boxes[i+14],mat=boxes[i+15]
    const sx=Math.abs(boxes[i])+Math.abs(boxes[i+8]),sz=Math.abs(boxes[i+2])+Math.abs(boxes[i+10])
    if(mat===15&&y+boxes[i+5]/2>=-.05&&Math.abs(boxes[i+2])<.001&&Math.abs(boxes[i+8])<.001)
      slabs.push([x,z,sx/2,sz/2])
    if(mat!==0||x<1401.9||x>=1404||z< -6051||z> -6016.2||Math.abs(y-.011)>.004)continue
    if(boxes[i+11]<.4)yellow++
    else if(Math.abs(x-1402.1)<.02)bayMarks++
  }
  if(lod<2)assert(!yellow&&bayMarks>6,'Wrong road markings')
  for(let x=1396.25;x<=1403.75;x+=.25)
    for(let z=-6012;z<=-6007;z+=.125)
      assert(slabs.some(([u,v,w,d])=>Math.abs(u-x)<w+.001&&Math.abs(v-z)<d+.001),'Grass at '+x+', '+z)
}
bus.init(world.nodes,world.route)
const courses=new Set(bus.cars.map(c=>c.run))
let gap=Infinity
for(const {points} of courses)for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],x=b.x-a.x,z=b.z-a.z
  const t=Math.max(0,Math.min(1,((bay.x-a.x)*x+(bay.z-a.z)*z)/(x*x+z*z||1)))
  gap=Math.min(gap,Math.hypot(bay.x-a.x-t*x,bay.z-a.z-t*z))
}
assert(gap>10,'Too close to a service bus')
console.log('Granite apron, yellow lines, eight solid spheres and central walking route passed. Nearest bus centreline',gap.toFixed(1)+' m over',courses.size,'runs.')
if(process.argv.includes('--browser'))launch()
function visit(){
  const S=game,mode=S.query.get('broad'),q=atlas.pois.find(p=>p.name==='Broadgate')
  const log=[]
  const check=(pass,what)=>{if(!pass)throw Error(what);log.push(what)}
  const tick=(n=1)=>{for(let j=0;j<n;j++)S.update(1/60)}
  const key=code=>{
    for(const type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,
      {code,key:code.slice(-1),bubbles:true,cancelable:true}))
  }
  const shot=where=>{
    S.render()
    check(!S.renderer.gl.getError()&&S.stats.parts>1000,'render '+where)
    if(mode!==where)return false
    document.body.dataset.result='Passed '+log.length+' checks at '+where
    return true
  }
  const walk=(x,z)=>{
    const d=()=>Math.hypot(S.p.x-x,S.p.z-z)
    S.keys.add('KeyW')
    for(let i=0;i<900&&d()>.071;i++){
      S.yaw=Math.atan2(x-S.p.x,S.p.z-z)
      tick()
    }
    S.keys.clear();tick(3)
    check(d()<.085,'walk to '+x+','+z+' stopped at '+S.p.x+','+S.p.z+
      ' · gap '+d()+' · nearest '+[...cast.traffic,...world.parked,...bus.cars]
       .filter(o=>world.dist(S.p,o)<6).map(o=>o.type+' '+[o.x.toFixed(2),o.z.toFixed(2),o.speed.toFixed(1)]).join(' / '))
  }
  try{
    S.keys.add('KeyW');tick(58);S.keys.clear()
    key('KeyE');tick(75)
    const car=S.car
    check(car===world.parked[0],'Pixo')
    if(!car.running){key('KeyI');tick(76)}
    check(car.running,'ignition')
    Object.assign(car,{x:1403,z:-6042,yaw:Math.PI,speed:0})
    S.pitch=-.19;S.yaw=Math.PI;S.look=0
    S.navigate(q);tick(3)
    check(S.path.walk[0].z===-6012,'walk starts at Bishop Street')
    if(shot('arrive'))return
    S.keys.add('KeyW')
    for(let i=0;i<600&&car.z< -6025;i++)tick()
    S.keys.clear();S.keys.add('Space');tick(145);S.keys.clear()
    check(car.z> -6025&&car.z< -6018&&Math.abs(car.x-1403)<.12&&Math.abs(car.speed)<.12,
      'bay position '+car.x+', '+car.z+' at '+car.speed)
    if(shot('park'))return
    key('KeyE');tick(3)
    check(!S.car&&car.parked&&!S.path.walk,'walk route replaces car route')
    walk(1400,-6012)
    if(shot('walk'))return
    walk(1400,-5980);walk(1388,-5955);walk(1400,-5940)
    check(world.dist(S.p,q)<.18,'arrive in Broadgate')
    shot('statue')
    walk(1388,-5955);walk(1400,-5980);walk(1400,-6012);walk(car.x-1.42,car.z)
    key('KeyE');tick(2)
    check(S.car===car,'return to Pixo')
    shot('return')
    document.body.dataset.result='Passed '+log.length+' checks · parked z '+car.z.toFixed(2)+' · Broadgate and back'
  }catch(e){document.body.dataset.result=e.message;throw e}
}
function launch(){
  const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
  const {pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','broadgate')
  const mode=['arrive','park','walk'].find(s=>process.argv.includes('--'+s))||'round'
  const file=path.join(work,'broad.html')
  fs.mkdirSync(work,{recursive:true})
  fs.writeFileSync(file,fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>','<head><base href="../../">')
    .replace('try{game.start()}',()=> 'window.runTests='+visit+';try{game.start()}'))
  const result=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    ['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--window-size=1280,800','--virtual-time-budget=1500','--hide-scrollbars','--dump-dom',
    '--screenshot='+path.join(work,mode+'.png'),pathToFileURL(file).href+'?test=1&broad='+mode],
    {encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024})
  if(result.error)throw result.error
  const status=result.stdout.match(/data-result="([^"]+)"/)?.[1]
  if(result.status||!status?.startsWith('Passed '))throw Error(status||result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-320))
  console.log(status)
}
