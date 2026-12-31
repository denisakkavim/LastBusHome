// node tools/check-chase.js [--browser]
// Existing parked fleet, controlled crossing traffic and a through-the-keys
// browser sequence. The crossing vehicles are deliberate test fixtures.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {PI,sin,cos,abs,max,min,hypot}=Math
const car=()=>({x:0,z:400,type:'pixo',yaw:0})
let swept=0,step=0,crossed=0,closest=Infinity,cadence=0
function pan(){
  for(const c of world.parked){
    const S={time:0,local:world.parked.filter(o=>world.dist(o,c)<18)}
    let last
    for(let i=0;i<200;i++){
      S.time=i/60
      const v=chaseCamera(S,c,c.yaw+i/30,-.18)
      assert(!world.blocked(v.x,v.z,.08,true),'Solid at '+JSON.stringify([c.x,c.z,v.x,v.z]))
      if(last)step=max(step,abs(last.pitch-v.pitch))
      last=v;swept++
    }
  }
  assert(step<.113,'Sudden pitch change on a 2 radian/s sweep')
}
// Sample the line from roof centre to lens independently of the chase ray.
// A negative signed clearance would put the sight line inside the vehicle.
function see(c,o,v){
  const [w,l,h]=cast.size(o.type)
  let d=Infinity
  for(let i=0;i<=40;i++){
    const t=i/40,x=c.x+(v.x-c.x)*t-o.x,z=c.z+(v.z-c.z)*t-o.z
    const y=1.47+(v.y-1.47)*t
    d=min(d,max(abs(x*cos(o.yaw)+z*sin(o.yaw))-w/2,abs(z*cos(o.yaw)-x*sin(o.yaw))-l/2,y-h))
  }
  assert(d>0,'Hidden roof behind '+JSON.stringify([o,v]))
  closest=min(closest,d)
  crossed++
}
function passes(){
  for(const type of ['bus','van','taxi']){
    const [w,l]=cast.size(type)
    for(let i=0;i<32;i++){
      const c=car(),yaw=i*PI/32
      const o={type,x:c.x,z:c.z+1.81+abs(cos(yaw))*l/2+abs(sin(yaw))*w/2,yaw}
      see(c,o,chaseCamera({local:[o],time:0},c,0,-.18))
    }
    for(const speed of [5,10,17])for(const gap of [1.9,2.8,4,6]){
      let previous
      for(const hz of [30,60,120]){
        const c=car(),o={type,z:c.z+gap+w/2,yaw:PI/2,speed}
        const S={local:[o],time:0},samples=[]
        for(let i=0;i<=5.5*hz;i++){
          S.time=i/hz
          o.x=(S.time-2.5)*speed
          const v=chaseCamera(S,c,0,-.18)
          see(c,o,v)
          if(i%(hz/10)===0){
            const old=previous?.[samples.length]
            if(old)cadence=max(cadence,hypot(v.x-old.x,v.y-old.y,v.z-old.z))
            samples.push(v)
          }
        }
        previous=samples
        assert(abs(samples.at(-1).pitch+.18)<.01,'Camera did not return '+JSON.stringify([type,gap,speed,hz,samples.at(-1)]))
      }
    }
  }
  assert(cadence<.48,'Chase arc diverged at different frame intervals')
}
function parade(){
  // The lamp, signal and solid frontage behind Town Hall. Nominal camera
  // positions put the lens inside the first two columns and the shop wall.
  for(const [x,z,dir,kind] of [[-70.08,-174,1,'lamp'],[-73.97,-135.6,-1,'signal'],[-79.33,-184,1,'wall']]){
    const c={...car(),x,z,yaw:PI},S={time:0}
    const eye=chaseCamera(S,c,dir*PI/2,-.18)
    const old={x:x-dir*7.85*cos(.18),z}
    if(kind==='wall')assert(world.blocked(old.x,z,.1,true))
    else assert(world.fittings.some(o=>o.kind===kind&&world.dist(o,old)<.1))
    assert(!world.blocked(eye.x,eye.z,.08,true))
    assert(eye.y>4||world.dist(eye,old)>1)
    assert(eye.pitch<-.2)
  }
}
pan();passes();parade()
console.log(swept+' orbit samples, '+crossed+' roof rays, minimum clearance '+closest.toFixed(3)+' m, peak step '+(step*180/PI).toFixed(2)+'°, maximum 30/60/120 Hz discrepancy '+cadence.toFixed(3)+' m')

function play(){
  const S=window.game,c=world.parked[0],b=bus.cars[0],passes=[]
  function ok(pass,name){
    if(!pass)throw Error(name)
    passes.push(name)
  }
  const tick=n=>{for(let i=0;i<n;i++)S.update(1/60)}
  function press(code,n=0){
    for(const type of ['keydown','keyup']){
      document.dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
      if(type==='keydown')tick(n)
    }
  }
  function render(){
    S.render()
    ok(S.renderer.gl.getError()===0&&!S.renderer.gl.isContextLost(),'WebGL frame')
  }
  try{
    press('KeyW',58);press('KeyE');tick(70);press('KeyI');tick(70)
    ok(c===S.car&&c.running&&!S.first,'Start the Pixo')
    render()
    const original=S.view
    // For this shot only, move an existing bus to the original eye.
    // Do not detach it from its schedule or collide with the player.
    let old
    for(let i=0;i<6;i++){
      tick(5)
      old={x:b.x,z:b.z,yaw:b.yaw}
      Object.assign(b,{x:original.x,z:original.z,yaw:c.yaw})
      render()
      if(i<5)Object.assign(b,old)
    }
    const at=rooms.local(b,S.view)
    ok(S.view.pitch<original.pitch-.15&&S.pitch===original.pitch,'Lift without writing to look')
    ok(S.view.y>4.45||Math.abs(at.x)>1.4||Math.abs(at.z)>5.6,'Eye clears bus')
    press('KeyV');render()
    ok(S.first&&S.view.interior&&world.dist(S.view,c)<.7,'Right-hand seat')
    Object.assign(b,old)
    press('KeyV');tick(40);render()
    ok(!S.first&&Math.abs(S.view.pitch-S.pitch)<.01,'Return to normal')
    press('ArrowRight',18);render()
    ok(Math.abs(Math.sin(S.view.yaw-original.yaw))>.3,'Look around')
    press('KeyQ');tick(1);render()
    ok(Math.abs(Math.sin(S.view.yaw-c.yaw))<.03,'Re-centre')
    press('KeyW',88);ok(c.speed>2,'Accelerate')
    press('Space',65);press('KeyE');tick(1);render()
    ok(!S.car&&!S.first&&world.dist(S.view,S.p)<4.5,'Exit on foot')
    document.body.dataset.chase='PASS '+passes.length
  }catch(e){document.body.dataset.chase='FAIL '+e.message;throw e}
}
if(process.argv.includes('--browser')){
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const {spawnSync}=require('node:child_process')
  const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','chase')
  fs.mkdirSync(work,{recursive:true})
  const launch=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  const html=launch.replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
    .replace('try{game.start()}',()=>`window.runTests=${play};try{game.start()}`)
  const page=path.join(work,'wheel.html')
  fs.writeFileSync(page,html)
  const r=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    ['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
     '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
     '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
     '--window-size=1280,800','--virtual-time-budget=1500','--dump-dom',pathToFileURL(page).href+'?test=1&chase'],
    {encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024})
  if(r.error)throw r.error
  const result=r.stdout.match(/data-chase="([^"]+)"/)?.[1]
  if(r.status||!result?.startsWith('PASS')||!r.stdout.includes('id="fault" hidden'))
    throw Error(result||r.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||r.stderr.slice(-350))
  console.log(result+' browser checks including ignition, bus, V, arrows, Q, driving and exit')
}
