// node tools/check-croft.js
// On the Mac, node tools/check-butts.js --browser --croft exercises the
// Pixo cameras and isolates this site's callbacks in actual WebGL frames.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {plots,fixtures,surfaces}=atlas.croft
assert.equal(plots.length,1)
const [store]=plots
assert.equal(store.name,'IKEA')
assert.equal(store.h,37)
const callbacks=[...world.cells.values()].flatMap(c=>c.models)
assert.equal(callbacks.filter(f=>f.plot===store).length,1)
const labels=G.labels.length,cost=[],caps=[550,280,100]
const point=rooms.worldPoint
for(let lod=0;lod<3;lod++){
  let n=0
  for(const draw of surfaces){
    assert(callbacks.includes(draw),'Lost Croft Road feature')
    G.begin();draw(lod)
    const b=G.end()
    G.begin();draw(lod)
    assert.deepEqual(G.end(),b,'Geometry changed on return')
    if(draw.plot){
      G.begin();building(draw.plot,lod)
      assert.deepEqual(G.end(),b,'Pub window and street disagree')
      // Check 2010 sign sizes on the skyline copy. The two sets
      // of silver letters have a thin second outline at nearer LODs.
      if(lod===2){
        const m=b.croftLetters
        assert.equal(m.length,16*10)
        let small=0,west=0,north=0,east=0
        for(let i=0;i<m.length;i+=16){
          const w=Math.hypot(...m.slice(i,i+3)),h=Math.hypot(...m.slice(i+4,i+7))
          if(w>20){
            assert(Math.abs(w-28)<.01&&Math.abs(h-5)<.01)
            west+=Number(m[i+12]<1008)
            north+=Number(m[i+14]<-5892)
          }else if(w>10){
            assert(m[i+12]>1076&&Math.abs(w-17)<.01&&Math.abs(h-2)<.01)
            east++
          }else if(Math.abs(w-8.6)<.01&&Math.abs(h-1.5)<.01)small++
        }
        assert.deepEqual([small,west,north,east],[7,1,1,1])
      }
    }
    for(const [key,m] of Object.entries(b)){
      assert(G.meshes[key].every(Number.isFinite)&&m.every(Number.isFinite))
      n+=m.length/16
    }
  }
  assert(n<=caps[lod],'Croft detail budget exceeded '+lod+' · '+n)
  cost.push(n)
}
assert(G.labels.length-labels<20,'Unexpected lettering variants')
assert.equal(fixtures.filter(f=>f.w===.655).length,18,'Flagpoles')
for(const o of [store,...fixtures]){
  assert(world.blocked(o.x,o.z,.06),'Missing solid')
  for(const p of [...world.trees,...world.fittings,...world.parked]){
    if(Math.abs(o.x-p.x)>54||Math.abs(o.z-p.z)>54)continue
    const q=rooms.local(o,p)
    assert(Math.abs(q.x)>o.w*.5+.3||Math.abs(q.z)>o.d*.5+.3,'Prior object intersects '+[o.x,o.z])
  }
}
// Keep the shop front, shopping trolleys, parking shutter, raised
// brick bed and both supporting pillars occupied at ground level.
for(let [x,z] of [[1060,-5821.47],[1016,-5821.6],[1048,-5819.6],[1005,-5914],
    [1056.413,-5818.783],[1078.632,-5818.783]])assert(world.blocked(x,z,.051))
let samples=0
function walk(x,z,u,v,r=.374){
  const length=Math.ceil(Math.hypot(u-x,v-z)*8)
  for(let i=0;i<=length;i++){
    const a=x+(u-x)*i/length,b=z+(v-z)*i/length
    assert(!world.blocked(a,b,r),'Obstruction at '+[a,b])
    samples++
  }
}
// One complete lap, including the narrow walk at the old mulberry.
walk(1006.97,-5918.37,1006.97,-5817.51)
walk(1006.97,-5817.51,1077.39,-5817.51)
walk(1077.39,-5817.51,1077.39,-5918.37)
walk(1077.39,-5918.37,1006.97,-5918.37)
walk(1060.87,-5802,1060.87,-5820.48)
walk(1016.13,-5804,1016.13,-5820.57)
walk(990,-5921.7,1087,-5921.7)
walk(995,-5890,995,-5921.7)
for(const s of world.segments){
  if(s.road.name!=='Croft Road'&&!(s.road.kind==='motorway'&&s.a.x===986))continue
  const width=s.w*.25
  for(let k of [-1,1]){
    const a=world.point(s,width*k,-s.l*.5),b=world.point(s,width*k,s.l*.5)
    walk(a.x,a.z,b.x,b.z,1.217)
  }
}
// Engine already running. Real production drivetrain, steering and
// swept collision, with parked vehicles, no moving actors or signals.
const parked=world.parked.filter(p=>p.x>943&&p.x<1111&&p.z< -5765&&p.z> -5965)
function blocked(x,z,r){
  if(world.blocked(x,z,r))return true
  for(const p of parked){
    const [w,d]=cast.size(p.type),q=rooms.local(p,{x,z})
    if(Math.abs(q.x)<w*.5+r&&Math.abs(q.z)<d*.5+r)return true
  }
  return false
}
let ticks=0,metres=0
function drive(car,input){
  cast.drive(car,input,1/60,blocked)
  ticks++
}
for(const [x,z,u,v,lane] of [[986,-5800,1094,-5789,1.146],[1094,-5789,1094,-5940,1.146],[986,-5800,956,-5940,3.42]]){
  const l=Math.hypot(u-x,v-z),line={x,z,yaw:Math.atan2(v-z,u-x)}
  for(let k of [-1,1]){
    const origin=k>0?8:l-8
    const car={type:'pixo',...point(line,origin,-k*lane),yaw:line.yaw+k*Math.PI/2,speed:5,wet:k>0?.846:0}
    for(let n=0;n<960;n++){
      drive(car,{gas:car.speed<11.83})
      const here=rooms.local(line,car)
      assert(!car.bump&&Math.abs(here.z+k*lane)<.03,'Pixo contact at '+[car.x,car.z])
      if(k*(here.x-origin)>=l-16)break
    }
    const d=(rooms.local(line,car).x-origin)*k
    assert(d>=l-16,'Short run')
    metres+=d
  }
}
// A deliberate low speed contact. Ensure reverse escapes the shutter.
const c={type:'pixo',x:1016.33,z:-5811,yaw:0,speed:0,wet:.72}
for(let i=0;i<240&&!c.bump;i++)drive(c,{gas:c.speed<3.27})
assert(c.bump&&c.z> -5820.1&&c.z< -5819.13,'Garage shutter bypass')
const hit=c.z
for(let i=0;i<97;i++)drive(c,{brake:true})
assert(c.z>hit+2,'Pixo trapped')
console.log('Croft Road · '+cost.join(' / ')+' instances · '+(G.labels.length-labels)+' labels · '+samples+' clearance samples')
console.log('Pixo · '+ticks+' ticks at 60 Hz · '+Math.round(metres)+' m on six approaches · shutter contact and reverse')

// Place the Pixo only once, then drive the normal simulation. This also
// exercises the first failed start, live actors, camera, rain and exit.
if(process.argv.includes('--browser'))browser()
function rehearsal(){
  const S=game,car=world.parked.find(c=>c.type==='pixo')
  const check=(ok,msg)=>{if(!ok)throw Error('Croft Road · '+msg)}
  const tick=(count=1)=>{while(count--)S.update(1/60)}
  const key=(code,n=0)=>{
    const event=type=>document.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}))
    event('keydown');tick(n);event('keyup')
  }
  const log=[]
  function inspect(where){
    S.render()
    check(!S.renderer.gl.getError()&&S.stats.parts>1000&&Number.isFinite(S.view.y),'Frame '+where)
    log.push(where)
  }
  Object.assign(car,{x:1092.77,z:-5801,yaw:0,attempt:0})
  S.warp({x:1091.07,z:car.z},0)
  S.autoRain=false;S.rain=S.rainTarget=.14;S.hour=16.8
  tick(3)
  check(S.nearCar===car,'Pixo not recognised')
  key('KeyE');tick(74)
  check(S.car===car&&car.fail&&!car.running,'First attempt')
  inspect('first start')
  key('KeyI');tick(74)
  check(car.running&&car.lights,'Ignition and lights')
  key('KeyR')
  for(let i=0;i<645&&car.z> -5838;i++){
    if(car.speed<7.3)S.keys.add('KeyW');else S.keys.delete('KeyW')
    tick()
    check(!car.bump,'Contact at '+[car.x,car.z])
    if(i===96){inspect('chase');key('KeyV')}
    if(i===202){check(S.first,'Cabin view');inspect('cab');key('KeyV')}
  }
  S.keys.clear()
  key('Space',100)
  check(car.z< -5837&&car.z> -5848&&car.speed<.1,'Brake at '+[car.x,car.z])
  check(S.rain>.7,'Rain')
  inspect('stopped')
  key('KeyE');tick(4)
  check(!S.car&&!S.first&&car.parked,'Failed exit')
  // The Pixo drops the driver on the right. Clear the bonnet before
  // crossing its lane to the west pavement.
  key('KeyW',89)
  key('ArrowLeft',49)
  key('KeyW',452)
  tick(12)
  check(S.p.x<1078&&S.p.x>1076.44&&!S.room,'East wall at '+[S.p.x,S.p.z])
  inspect('wall')
  document.body.dataset.croft=encodeURIComponent(JSON.stringify({views:log,metres:-5801-car.z,wall:S.p.x}))
}
function browser(){
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),dir=path.join(root,'.work','croft-drive'),file=path.join(dir,'drive.html')
  const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
    .replace('try{game.start()}',()=>'window.runTests='+rehearsal+';try{game.start()}')
  fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(file,html)
  const args=['--headless','--user-data-dir='+path.join(dir,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--disable-extensions','--no-first-run',
    '--no-default-browser-check','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800','--dump-dom',
    pathToFileURL(file).href+'?test=1']
  const p=require('node:child_process').spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args,
    {encoding:'utf8',timeout:90000,maxBuffer:4*1024*1024})
  if(p.error)throw p.error
  const row=p.stdout.match(/data-croft="([^"]+)"/)?.[1]
  if(!row||p.status)throw Error(p.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||p.stderr.slice(-194))
  const r=JSON.parse(decodeURIComponent(row))
  console.log('WebGL · '+r.views.join(', ')+' · '+r.metres.toFixed(1)+' m driven · player stopped at x '+r.wall.toFixed(2))
}
