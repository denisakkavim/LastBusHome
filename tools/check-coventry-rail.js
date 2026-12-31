// Coventry, 1962 booking hall to the south side of the line.
// Run with --browser to walk down both stairs, take the wallet,
// meet Clive and ride away from the Platform 4 marker.
'use strict'
const assert=require('node:assert/strict')
require('./test-world.js')
const station=rooms.all.find(a=>a.name==='Coventry railway station')
const pos=(x,z)=>rooms.worldPoint(station,x,z)
let count=0
function free(x,z){
  const p=pos(x,z)
  return !rooms.wall(station,p.x,p.z,.25)
}
const close=(a,b,t=.01)=>Math.abs(a-b)<t
// Compare the actual profile against each accessible quarter-metre
// neighbour. A gap in a balustrade would let you step into the sky.
for(let x=-15.5;x<15.51;x+=.25)for(let z=.25;z<60;z+=.25){
  if(!free(x,z))continue
  count++
  const y=station.floor(x,z)
  assert(Number.isFinite(y)&&y>=.12&&y<5.53,'Invalid floor '+[x,z,y])
  for(const [u,v] of [[x+.25,z],[x,z+.25]]){
    if(!free(u,v))continue
    assert(close(y,station.floor(u,v),.151),'Cliff at '+[x,z,y,u,v,station.floor(u,v)])
  }
  if([27.5,31.5,45.5,49.5].includes(z))
    assert(close(y,5.52)&&Math.abs(x)<2.5,'Strayed on to the railway at '+[x,z])
}
for(const [x,z] of [[0,1.35],[0,17.38],[1.993,17.347],[-8.42,3.495],[2.88,6.94],[9.415,52.92]])
  assert(free(x,z),'Could not stand at '+[x,z])
for(const [x,z] of [[-11.199,-6.587],[10.994,-6.417],[-14.39,-8.652],[17.39,-7.642],[5.74,-9.491]]){
  const p=pos(x,z)
  assert(world.blocked(p.x,p.z,.25),'No collision at '+[x,z])
}
console.log(count+' walkable samples, ticket hall to Platform 4')
// Check the full night walk with the renderer’s twelve lamp budget.
let prior,changes=0,samples=0
for(const [[a,b],[x,z]] of [[[0,12],[0,56.11]],[[0,56.11],[13.6,56.11]],[[13.6,56.11],[13.6,52.9]],[[13.6,52.9],[9.415,52.9]]]){
  for(let i=0;i<=200;i++){
    const u=a+(x-a)*i/200,v=b+(z-b)*i/200
    const eye={...pos(u,v),y:station.floor(u,v)+1.67}
    const set=station.lighting(eye)
    assert(set.length===12&&set.every(a=>a.every(Number.isFinite)),'Indoor light count')
    const nearest=Math.min(...set.map(p=>Math.hypot(p[0]-eye.x,p[1]-eye.y,p[2]-eye.z)))
    assert(nearest<5,'Unlit location '+[u,v,nearest])
    if(set!==prior)changes++
    prior=set;samples++
  }
}
assert(changes<samples/3,'Repeated full lamp sort')
console.log(samples+' lit positions, '+changes+' lamp selections')
if(!process.argv.includes('--browser'))process.exit(0)
function tour(){
  const S=game,report={n:0,steps:0},$=id=>document.getElementById(id)
  const clip=S.query.get('clip'),pin=name=>atlas.pois.find(a=>a.name===name)
  const ends=['Royal Leamington Spa station','Kenilworth railway station','Coventry railway station']
  const stop=i=>pin(ends[i])
  function check(ok,msg){
    if(!ok)throw Error(msg+' at '+JSON.stringify([S.p.x,S.p.z,S.p.y,S.room?.name,S.spot?.title,S.panel]))
    report.n++
  }
  function tick(n=1){
    for(let j=0;j<n;j++){S.update(1/30);report.steps++}
  }
  const key=c=>{S.key({code:c,key:c.slice(-1),preventDefault(){}});S.keys.clear()}
  function frame(label){
    S.render()
    check(!$('fault').textContent&&!S.renderer.gl.getError(),'Drawing '+label)
    report.stage=label
    return label===clip
  }
  function buttons(part){
    const b=[...$('sheet').querySelectorAll('button')].find(b=>b.textContent.includes(part))
    check(b,'Find '+part)
    b.click()
  }
  function walk(x,z){
    const a=S.room,p=rooms.worldPoint(a,x,z)
    S.keys.add('KeyW')
    for(let n=0;n<625&&world.dist(p,S.p)>.09;n++){
      S.yaw=Math.atan2(p.x-S.p.x,S.p.z-p.z);tick()
      check(S.room===a,'Left the room')
      if(a.name===ends[2]){
        const q=rooms.local(a,S.p)
        check(Math.abs(S.p.y-a.floor(q.x,q.z))<.13,'Stair step at '+[q.x,q.z])
      }
    }
    S.keys.clear();tick(3)
    check(world.dist(p,S.p)<.13,'Walk to '+[x,z])
  }
  function venue(i){
    check(S.fastTravel(stop(i)),'Map to '+ends[i]);tick(3)
    key('KeyE');tick(3)
    check(S.room?.name===ends[i],'Enter '+ends[i])
  }
  function travel(i){
    check(S.panel==='railway','Local service')
    buttons('Change seats');buttons('Skip to');tick(4)
    check(!S.room&&S.nearDoor?.name===ends[i],'Arrive at '+ends[i])
  }
  function wallet(){
    G.begin();S.room.animate(S.time)
    const boxes=G.end().box
    for(let i=0;i<boxes.length;i+=16)if(Math.abs(boxes[i+12]-2.88)<.001&&Math.abs(boxes[i+14]-6.944)<.001)return true
    return false
  }
  function run(){
    venue(0)
    walk(-6.8,2.6);key('KeyF');buttons('Tear off a slip')
    check(S.jobs.clive===1,'Tear off notice')
    venue(1)
    walk(-4.84,1.78);key('KeyF');buttons('Take the stopwatch')
    check(S.jobs.clive===2,'Agree to ride')
    key('KeyF');buttons('Board for Coventry')
    travel(2)
    check(S.jobs.clive===3,'Clive made the journey')
    key('KeyE');tick(3)
    check(!S.first&&S.room?.name===ends[2],'Booking hall')
    walk(0,6.477);walk(2.864,6.542)
    check(wallet(),'Orange wallet visible')
    key('KeyF');buttons('Take the wallet')
    check(!wallet()&&S.jobs.coventryPhoto===1,'Orange wallet in coat')
    walk(0,6.471);walk(0,10)
    if(frame('climb'))return
    walk(0,17.366)
    S.yaw=.14;S.pitch=-.166
    if(frame('clock'))return
    key('KeyF');buttons('Stop with Clive');buttons('time for tea');buttons('Pocket')
    check(S.jobs.clive===4,'Clive at the clock')
    S.yaw=Math.PI;S.pitch=-.123
    if(frame('cross'))return
    walk(0,27.624)
    S.yaw=-1.72;S.pitch=-.311
    if(frame('track'))return
    key('KeyV');tick()
    check(S.first,'Camera change')
    walk(0,38.18);walk(13.68,38.18);walk(13.68,35.18);walk(6,35.18)
    check(S.p.y<.13,'Down to the island')
    S.yaw=-1.197;S.pitch=-.065
    if(frame('island'))return
    walk(13.68,35.18);walk(13.68,38.18);walk(0,38.18);walk(0,48.323)
    check(S.first&&S.p.y>5.5,'Climb back to the bridge')
    S.yaw=1.689;S.pitch=-.319
    if(frame('wire'))return
    key('KeyV');tick()
    walk(0,56.11);walk(8.74,56.11)
    if(frame('descent'))return
    walk(13.68,56.11);walk(13.68,52.94);walk(9.414,52.94)
    check(!S.first&&S.spot?.title==='Platform 4','Reach the local train')
    while((S.time+3)%32<9||(S.time+3)%32>17)tick(3)
    S.yaw=-1.108;S.pitch=-.118
    if(frame('local'))return
    key('KeyV');S.yaw=-.134;S.pitch=-.011
    if(frame('doors'))return
    key('KeyF');buttons('Leamington Spa')
    travel(0)
    check(S.jobs.clive===4&&S.jobs.coventryPhoto===1&&S.jobs.rail===2,'Return with wallet')
    frame('return')
  }
  try{run()}catch(e){report.error=e.stack}
  document.body.dataset.ticket=encodeURIComponent(JSON.stringify(report))
}
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','coventry-rail')
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
fs.mkdirSync(work,{recursive:true})
const source=pathToFileURL(path.join(root,'Last Bus Home.html'))
const text=fs.readFileSync(source,'utf8').replace('<head>',()=>'<head><base href="'+new URL('.',source)+'">')
  .replace('try{game.start()}',()=>'window.runTests='+tour+';try{game.start()}')
const output=path.join(work,'ticket.html')
fs.writeFileSync(output,text)
const shots=process.argv.find(s=>s.startsWith('--clip='))?.slice(7).split(',')||['']
for(const clip of shots){
  assert(/^[a-z]*$/.test(clip),'Invalid shot')
  const p=spawnSync(chrome,['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions',
    '--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
    '--window-size=1280,800','--virtual-time-budget=1500','--hide-scrollbars','--dump-dom',
    ...(clip?['--screenshot='+path.join(work,clip+'.png')]:[]),
    pathToFileURL(output).href+'?test=1&clip='+clip],
    {encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024})
  if(p.error)throw p.error
  const data=p.stdout.match(/data-ticket="([^"]+)"/)?.[1]
  if(!data||p.status!==0)throw Error(p.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||p.stderr.slice(-300)||'Browser exit '+p.signal)
  const row=JSON.parse(decodeURIComponent(data))
  console.log(row.stage,row.n,'checks',row.steps,'updates')
  if(row.error)throw Error(row.error)
  assert.equal(row.stage,clip||'return')
}
