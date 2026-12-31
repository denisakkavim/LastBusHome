// The Croft crossing, both sides of medieval Spon Street and Court 7.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {plots,fixtures,surfaces,watch}=atlas.spon
// The pocket watch is a sign with two faces. It should agree with
// the clock on St John's, including the half hour.
function hands(hour,x=watch.x){
  G.begin();leam.draw({view:{x,z:watch.z},time:0,hour,rain:.8})
  const b=G.end().box||[],angles=[]
  for(let i=0;i<b.length;i+=16){
    if(Math.abs(b[i+12]-watch.x)<.23&&Math.abs(b[i+14]-watch.z)<.24&&Math.abs(b[i+13]-2.984)<.22)
      angles.push(b[i+5])
  }
  return angles
}
const noon=hands(12),half=hands(15.5)
assert(noon.length===4&&half.length===4&&hands(12,850).length===0)
for(const i of [0,2]){
  assert(noon[i]>.27&&noon[i+1]>.39)
  assert(half[i]<-.068&&half[i+1]<-.39)
}
const labels=G.labels.length,cost=[],caps=[1110,525,184]
const callbacks=[...world.cells.values()].flatMap(c=>c.models)
for(let lod=0;lod<3;lod++){
  let n=0
  for(const draw of surfaces){
    assert(callbacks.includes(draw),'Missing street cell')
    G.begin();draw(lod)
    const b=G.end()
    for(const v of Object.values(b)){
      assert(v.every(Number.isFinite))
      n+=v.length/16
    }
    G.begin();draw(lod);assert.deepEqual(G.end(),b,'Non-repeatable geometry')
    if(draw.plot){
      G.begin();building(draw.plot,lod)
      assert.deepEqual(G.end(),b,'Plot and street disagree')
    }
  }
  assert(n<=caps[lod]&&n>110,'Spon street draw budget '+n)
  cost.push(n)
}
const place=name=>plots.find(p=>p.name===name)
assert(place('The Old Windmill').x<place('TRUTH  &  ALIBI').x)
assert(place("SAMOAN JOE'S").x<watch.x&&place('16  SPON').x>watch.x)
assert(place('TURMERIC GOLD').z< -5950&&place('ARABELLA').z< -5950)
for(const o of [...plots,...fixtures]){
  assert(world.blocked(o.x,o.z,.08),'Floating '+o.name)
  const r=world.nearestRoad(o.x,o.z,false)
  assert(r.gap>Math.min(o.w,o.d)*.5)
  for(const p of [...world.parked,...world.trees,...world.fittings]){
    if(world.dist(o,p)>Math.hypot(o.w,o.d)*.5+2)continue
    const q=rooms.local(o,p)
    assert(Math.abs(q.x)>o.w*.5+.22||Math.abs(q.z)>o.d*.5+.22,'Conflict '+[o.x,o.z,p.x,p.z])
  }
}
let count=0
function walk(x,z,X,Z,r=.37){
  const n=Math.ceil(Math.hypot(X-x,Z-z)*12)
  for(let i=0;i<=n;i++){
    const px=x+(X-x)*i/n,pz=z+(Z-z)*i/n
    assert(!world.blocked(px,pz,r),'Blocked at '+[px,pz])
    count++
  }
}
// Two pavements, centre lane, door-to-door and through the alley.
for(const z of [-5945.4,-5950,-5954.8])walk(983.24,z,1088.71,z)
for(const x of [1022.39,1023.732])walk(x,-5952,x,-5925.9)
walk(1023.05,-5925.9,1086,-5925.9)
walk(1054,-5949,1054,-5991)
walk(1054,-5991,1043,-5991)
walk(985,-5950,1092,-5950,1.29)
walk(991,-5953.88,991,-5943.889)
walk(1017,-5950,1017,-5956.124)
walk(1094,-5940,1086,-5940)
walk(1086,-5940,1086,-5950)
assert(G.labels.slice(labels).some(row=>row[0]==='SPON STREET'))
console.log('Spon Street · '+plots.length+' plots · '+fixtures.length+' fixtures · '+cost.join('/')+' instances · '+count+' clearance samples')
if(process.argv.includes('--browser'))browser()

// Spawn once at the edge of Lower Precinct, then steer the actual player.
function rehearsal(){
  const S=game,log=[]
  const check=(ok,msg)=>{if(!ok)throw Error('Spon Street · '+msg)}
  const R=S.renderer,g=R.gl,frame=R.frame
  const cost=S.query.has('timing'),frames=[],pixel=new Uint8Array(4)
  const omit=new Set([...atlas.spon.surfaces,...atlas.stjohn.surfaces]),cells=[]
  for(let c of world.cells.values())if(c.models.some(m=>omit.has(m)))
    cells.push([c,c.models,c.models.filter(m=>!omit.has(m)),[]])
  check(cells.length>0,'Missing site')
  const middle=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)]
  if(cost)R.frame=(v,list,dynamic)=>{
    // Cache each alternative LOD in the same cells. Nothing else moves
    // between compared draws. The people and clocks remain in both.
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
    for(let i=0;i<29;i++){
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
  let steps=0
  S.warp({x:1097,z:-5940},-Math.PI*.5)
  S.hour=16.41
  S.autoRain=false;S.rain=S.rainTarget=.24
  for(let i=0;i<3;i++)S.update(1/60)
  function walk(x,z,name){
    S.keys.add('KeyW')
    let d=Infinity
    for(let i=0;i<1800;i++){
      d=Math.hypot(x-S.p.x,z-S.p.z)
      if(d<.115)break
      S.yaw=Math.atan2(x-S.p.x,S.p.z-z)
      S.update(1/60);steps++
    }
    S.keys.clear()
    check(d<.115,'Failed to reach '+name+' at '+[S.p.x,S.p.z])
    S.render()
    check(!S.renderer.gl.getError()&&S.stats.parts>1000&&Number.isFinite(S.view.y),'Frame '+name)
    log.push(name)
  }
  walk(1085,-5940,'Croft')
  walk(1085,-5950,'east')
  walk(1054,-5950,'opening')
  walk(1054,-5991,'St John')
  walk(1054,-5950,'south')
  walk(990,-5950,'Windmill')
  walk(1023,-5950,'Tiki')
  S.hour=17.82;S.rain=S.rainTarget=.79
  walk(1023,-5925.9,'watch')
  walk(1086,-5925.9,'IKEA')
  walk(1086,-5940,'west')
  walk(1097,-5940,'return')
  R.frame=frame
  document.body.dataset.spon=encodeURIComponent(JSON.stringify({views:log,steps,frames}))
}
function browser(){
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),dir=path.join(root,'.work','spon-walk'),file=path.join(dir,'drive.html')
  const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
    .replace('try{game.start()}',()=>'window.runTests='+rehearsal+';try{game.start()}')
  fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(file,html)
  const cost=process.argv.includes('--timing')
  const args=['--headless','--user-data-dir='+path.join(dir,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--disable-extensions','--no-first-run',
    '--no-default-browser-check','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800','--dump-dom',
    pathToFileURL(file).href+'?test=1'+(cost?'&timing':'')]
  const p=require('node:child_process').spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args,
    {encoding:'utf8',timeout:90000,maxBuffer:4*1024*1024})
  if(p.error)throw p.error
  const row=p.stdout.match(/data-spon="([^"]+)"/)?.[1]
  if(!row||p.status)throw Error(p.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||p.stderr.slice(-194))
  const r=JSON.parse(decodeURIComponent(row))
  if(cost){
    assert.equal(r.frames.length,r.views.length)
    fs.writeFileSync(path.join(dir,'walk.json'),JSON.stringify(r)+'\n')
    console.log('Street and court · peak '+Math.max(...r.frames.map(f=>f.parts[1]-f.parts[0]))+' additional parts')
  }
  console.log("WebGL · "+r.views.join(", ")+" · "+r.steps+" walking steps")
}
