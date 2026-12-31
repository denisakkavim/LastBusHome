// The 2018 hotel, Liberty Park and the path to the pub quiz.
// The critical location is the north side of the short stretch before
// the ring road. Keep the old skyline from returning to the wrong verge.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {butts}=atlas.albany
const {door,plots,fixtures,surfaces}=atlas.butts
const local=p=>rooms.local(butts,p)
const at=(u,v)=>rooms.worldPoint(butts,u,v)
const lot=name=>atlas.buildings.find(b=>b.name===name)
const north=local(lot('Ramada')),south=local(lot('Liberty Park'))
const deck=local(lot('Queens Road car park')),kitchen=local(lot('Queens Road Mediterranean Kitchen'))
assert(north.z>0&&south.z<0&&deck.z>north.z&&kitchen.x>north.x)
assert(local(lot('Blue Orchid')).x<deck.x&&local(lot('The Aardvark')).x<local(lot('Blue Orchid')).x)
assert(local(lot('The Butts · 3–21')).z<0)
assert(Math.abs(local(door).x-local(lot('The Aardvark')).x)<.01)
const pin=rooms.worldPoint(door,0,-1.9),junction=world.nearest(pin,false)
assert(world.dist(pin,junction)<45&&world.walkable(pin,junction),'Pub pin disconnected')
let count=0
function path(a,b,r,n){
  for(let i=0;i<=n;i++){
    const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n
    assert(!world.blocked(x,z,r),'Blocked on The Butts at '+[x,z])
    count++
  }
}
// Ring road to door, both footways, both moving lanes, service approach
// by the car park and a walk up to the front of the hotel.
path(junction,pin,.431,720)
path(pin,door,.333,90)
for(const k of [-1,1]){
  path(at(24,k*6.165),at(156,k*6.165),.36,1320)
  path(at(0,k*2.25),at(160,k*2.25),1.13,1600)
}
path(at(68.436,6.15),at(68.436,48),.541,400)
path(at(111,6.15),at(111,14.655),.562,101)
path(at(87.8,-6.15),at(87.8,-29.8),.481,202)
// Check the new plots against every neighbouring footprint on both axes.
function margin(a,b){
  const q=rooms.local(a,b),t=(a.yaw||0)-(b.yaw||0)
  const c=Math.abs(Math.cos(t)),s=Math.abs(Math.sin(t))
  return Math.min((a.w+c*b.w+s*b.d)/2-Math.abs(q.x),(a.d+c*b.d+s*b.w)/2-Math.abs(q.z))
}
const existing=[...world.fittings,...world.parked,...world.trees]
for(let o of [...plots,...fixtures]){
  assert(world.blocked(o.x,o.z,.07),'No solid at '+[o.x,o.z])
  for(let b of atlas.buildings)if(o!==b&&world.dist(o,b)<100)
    assert(Math.min(margin(o,b),margin(b,o))<.01,'Intersects '+[b.name,o.x,o.z])
  for(let q of existing){
    const p=rooms.local(o,q)
    if(Math.abs(p.x)<o.w*.5+.36&&Math.abs(p.z)<o.d*.5+.36)
      throw Error('Existing '+(q.kind||q.type||'tree')+' inside '+[o.x,o.z])
  }
}
const budget=[]
for(let lod=0;lod<3;lod++){
  let size=0
  for(let draw of surfaces){
    G.begin();draw(lod)
    const current=G.end()
    G.begin();draw(lod)
    assert.deepEqual(G.end(),current)
    for(let [key,data] of Object.entries(current)){
      assert(G.meshes[key]&&data.length%16===0&&data.every(Number.isFinite))
      size+=data.length/16
    }
  }
  budget.push(size)
}
assert(budget[2]<budget[1]&&budget[1]<budget[0])
// Liberty Park. Verify the footways around the hall, the intercom and
// the corner by the service box. Work from its final position in the atlas.
{
  const hall=atlas.buildings.find(b=>b.name==='Liberty Park')
  assert(hall&&hall.w<=27&&hall.d<=9.2)
  const o={...hall,...rooms.worldPoint(hall,0,-hall.d*.5)}
  const blocked=(x,z,r)=>{
    const p=rooms.worldPoint(o,x,z)
    return world.blocked(p.x,p.z,r)
  }
  assert(blocked(-1.317,-.191,.041),'Doorway collision')
  for(const [x,z,u,v] of [
    [-14.37,-1.684,14.37,-1.684],[-14.37,-1.684,-14.37,9.827],
    [14.37,-1.684,14.37,9.827],[-14.37,9.827,14.37,9.827]
  ])for(let j=0;j<=400;j++)
    assert(!blocked(x+(u-x)*j/400,z+(v-z)*j/400,.35),'Liberty Park footway')
  const caps=[350,159,79]
  for(let lod=0;lod<3;lod++){
    G.begin();building(hall,lod)
    const n=Object.values(G.end()).reduce((sum,b)=>sum+b.length/16,0)
    assert(n>0&&n<=caps[lod],'Liberty Park LOD '+lod+' cost '+n)
  }
}
console.log('The Butts · '+plots.length+' plots, '+fixtures.length+' fixtures, '+(count+1604)+' street samples and '+budget.join(' / ')+' instances')
// Continuous motion against the static collisions. For repeatability the
// separate browser run visits fixed Pixo cameras with live traffic.
for(let k of [-1,1]){
  const c={type:'pixo',...at(k>0?14:146,-k*1.6),yaw:butts.yaw+k*Math.PI/2,speed:8,wet:k>0?.86:0}
  for(let i=0;i<700;i++){
    cast.drive(c,{gas:c.speed<12.4},1/60,world.blocked)
    assert(!c.bump&&Math.abs(local(c).z+k*1.6)<.1,'Pixo left its lane')
  }
  assert(k>0?local(c).x>150:local(c).x<10,'Incomplete Pixo crossing')
}
console.log('Pixo · dry and wet crossings with 1,400 physics steps')
if(process.argv.includes('--browser'))launch()
function run(){
  const S=game,R=S.renderer,g=R.gl,frame=R.frame
  const check=(ok,m)=>{if(!ok)throw Error(m)}
  function tick(n){while(n--)S.update(1/60)}
  S.keys.add('KeyW');tick(58);S.keys.clear()
  for(const type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,{code:'KeyE',bubbles:true,cancelable:true}))
  tick(73)
  check(S.car===world.parked[0],'Cannot enter Pixo')
  const road=atlas.albany.butts,site=S.query.has('croft')?atlas.croft:atlas.butts
  const cost=S.query.has('timing'),frames=[],pixel=new Uint8Array(4)
  const omit=new Set(site.surfaces),cells=[]
  for(let c of world.cells.values())if(c.models.some(m=>omit.has(m)))
    cells.push([c,c.models,c.models.filter(m=>!omit.has(m)),[]])
  check(cells.length>0,'Missing site')
  const middle=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)]
  R.frame=(v,list,dynamic)=>{
    // Cache each alternative LOD in the same cells. Nothing else moves
    // between compared draws. The tower and skyline remain in both.
    const old=cells.map(([c])=>c.lods)
    for(const [cell,,sparse,lods] of cells){cell.models=sparse;cell.lods=lods}
    const base=world.visible(v)
    cells.forEach(([c,models],i)=>{c.models=models;c.lods=old[i]})
    const stats=[],pairs=[]
    function draw(k){
      const start=performance.now()
      stats[k]=frame(v,k?list:base,dynamic)
      g.readPixels(v.w>>1,v.h>>1,1,1,g.RGBA,g.UNSIGNED_BYTE,pixel)
      const t=performance.now()-start
      check(!g.isContextLost()&&!g.getError(),'WebGL')
      check(v.w===g.drawingBufferWidth&&v.h===g.drawingBufferHeight,'Buffer scale')
      return t
    }
    for(let i=0;i<(cost?29:1);i++){
      const k=i%2,t=[]
      t[k]=draw(k);t[1-k]=draw(1-k)
      if(i>=6)pairs.push(t)
    }
    const row={x:v.x,z:v.z,inside:S.first,detail:v.detail,rain:v.rain,size:[v.w,v.h],
      calls:stats.map(q=>q.calls),parts:stats.map(q=>q.parts)}
    if(cost)Object.assign(row,{paired:middle(pairs.map(([a,b])=>b-a)),pairs})
    frames.push(row)
    return stats[1]
  }
  for(const [way,first,time,rain,quality] of [[-1,false,15.2,.04,1],[1,true,17.6,.74,1],[-1,false,16.3,.19,0]]){
    S.hour=time;S.rain=S.rainTarget=rain;S.autoRain=false;S.first=first;S.detail=quality
    for(const u of [12,47,82,117,148]){
      const p=rooms.worldPoint(road,way>0?u:160-u,-way*1.6)
      S.yaw=road.yaw+way*Math.PI/2;S.look=0;S.pitch=-.144
      Object.assign(S.car,p,{speed:10,yaw:S.yaw,lights:time>16,running:true})
      S.update(1/60);S.render()
      check(S.car&&Number.isFinite(S.view.y),'Camera lost the driver')
    }
  }
  R.frame=frame
  check(frames.some(r=>r.parts[1]>r.parts[0]),'Site never drawn')
  document.body.dataset.butts=encodeURIComponent(JSON.stringify(frames))
}
function launch(){
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),dir=path.join(root,'.work','butts-check')
  const file=path.join(dir,'drive.html'),html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
    .replace('try{game.start()}',()=>'window.runTests='+run+';try{game.start()}')
  fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(file,html)
  const cost=process.argv.includes('--timing'),croft=process.argv.includes('--croft')
  const res=require('node:child_process').spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(dir,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--disable-extensions','--no-first-run',
    '--no-default-browser-check','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800','--dump-dom',
    pathToFileURL(file).href+'?test=1'+(cost?'&timing':'')+(croft?'&croft':'')
  ],{encoding:'utf8',timeout:120000,maxBuffer:4*1024*1024})
  if(res.error)throw res.error
  const raw=res.stdout.match(/data-butts="([^"]+)"/)?.[1]
  if(!raw||res.status)throw Error(res.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||res.stderr.slice(-200))
  const rows=JSON.parse(decodeURIComponent(raw))
  assert.equal(rows.length,15)
  if(cost)fs.writeFileSync(path.join(dir,croft?'croft.json':'butts.json'),JSON.stringify(rows)+'\n')
  console.log('Pixo · '+rows.length+' WebGL views · '+(croft?'Croft Road':'The Butts')+
    ' · peak additional parts '+Math.max(...rows.map(r=>r.parts[1]-r.parts[0]))+
    (cost?' · paired ms '+rows.map(r=>r.paired.toFixed(1)).join(', '):''))
}
