// node tools/check-albany.js [--browser] [--bench]
// This runs against the offline launcher, including other studio edits.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {plots,fixtures,surfaces,door}=atlas.albany
const P=rooms.worldPoint
for(const name of ['The Albany','The Albany Theatre','Coventry Technical College','Ramada','69 Albany Road','Nexus Institute of Creative Arts']){
  assert.equal(plots.filter(p=>p.name===name).length,1,'Missing Albany landmark '+name)
}
const models=[...world.cells.values()].flatMap(c=>c.models)
for(const lot of plots)assert.equal(models.filter(f=>f.plot===lot).length,1,'Unregistered lot '+lot.name)
// Test the projected intervals on all four axes. The diagonal street
// meets the straight tower block at a particularly tight angle.
function depth(a,b){
  const p=rooms.local(a,b),theta=(a.yaw||0)-(b.yaw||0)
  const c=Math.abs(Math.cos(theta)),s=Math.abs(Math.sin(theta))
  return Math.min((a.w+c*b.w+s*b.d)/2-Math.abs(p.x),(a.d+c*b.d+s*b.w)/2-Math.abs(p.z))
}
const obstructions=[...world.trees,...world.fittings,...world.parked]
for(const o of [...plots,...fixtures]){
  assert(world.blocked(o.x,o.z,.1),'Missing collision at '+[o.x,o.z])
  for(const q of atlas.buildings){
    if(o===q||Math.abs(o.x-q.x)>120||Math.abs(o.z-q.z)>120)continue
    assert(Math.min(depth(o,q),depth(q,o))<.01,'Lot overlap '+[o.x,o.z,q.name])
  }
  for(const q of obstructions){
    const {x,z}=rooms.local(o,q)
    if(Math.abs(x)<o.w*.5+.31&&Math.abs(z)<o.d*.5+.31)
      throw Error('Intruding '+(q.kind||q.type||'tree')+' at '+[o.x,o.z])
  }
}
// The temporary ramp and low gate must leave the approaching player
// space to turn, step through and get back to the Ring Road junction.
const pin=P(door,0,-1.9),node=world.nearest(pin,false)
assert(world.dist(pin,node)<45&&world.walkable(pin,node))
assert(!world.blocked(pin.x,pin.z,.61)&&!world.blocked(door.x,door.z,.25))
for(let i=0;i<=700;i++)assert(!world.blocked(pin.x+(node.x-pin.x)*i/700,pin.z+(node.z-pin.z)*i/700,.44),'Theatre approach '+i)
let positions=0
for(let s of world.segments.filter(s=>['Albany Road','Earlsdon Avenue North','The Butts'].includes(s.road.name))){
  for(let k of [-1,1])for(let v=0;v<s.l;v+=.25){
    const p=world.point(s,k*s.w*.25,v-s.l*.5)
    assert(!world.blocked(p.x,p.z,1.15),'Lane blocked '+s.road.name)
    positions++
  }
}
// Panes reuse the indexed sign quad without allocating a sign, writing
// to the label atlas or losing the outward-facing -Z basis.
const labels=G.labels.length
G.begin()
G.panel(0,2,3,1.5,2.25,0xffffff,'sash')
G.panel(0,2,5,1.5,2.25,0xffffff,'sash',Math.PI)
const panes=G.end().sign
assert.equal(G.labels.length,labels)
assert.equal(panes.length,32)
assert.equal(panes[15],17)
assert.equal(panes[31],17)
assert(panes[10]===1&&panes[26]===-1)
assert.equal(G.meshes.sign.length,6*6)
const tally=[]
for(let lod=0;lod<3;lod++){
  let parts=0
  for(let f of surfaces){
    G.begin();f(lod);const model=G.end()
    G.begin();f(lod);assert.deepEqual(G.end(),model,'Changed after streaming')
    if(f.plot){
      G.begin();building(f.plot,lod)
      assert.deepEqual(G.end(),model,'Plot rendering differs from street')
    }
    for(let [key,m] of Object.entries(model)){
      assert(m.every(Number.isFinite)&&m.length%16===0)
      for(let i=0;i<m.length;i+=16)for(let j=i;j<i+12;j+=4)assert(Math.hypot(...m.slice(j,j+3))>.0001,'Zero extent '+key)
      parts+=m.length/16
    }
  }
  tally.push(parts)
}
assert(tally[2]<tally[1]&&tally[1]<tally[0])
console.log('Albany Road · '+plots.length+' plots · '+fixtures.length+' fixtures · '+positions+' lane samples · 701 theatre approach samples · '+tally.join(' / ')+' model instances')

function inspect(){
  const S=game,R=S.renderer,g=R.gl,frame=R.frame,log=[]
  const full=S.query.has('benchAlbany'),repeat=full?24:1,settle=full?10:1
  const check=(ok,msg)=>{if(!ok)throw Error(msg)}
  const median=a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)]
  // Omit only this script's static model callbacks. Retain the same cell
  // bounds, draw order, sky, dynamic geometry, eye, weather and light.
  const touched=[]
  for(let cell of world.cells.values())if(cell.models.some(f=>albanyModels.has(f)))touched.push([cell,cell.models,cell.lods])
  check(touched.length>0,'No Albany models')
  R.frame=(v,groups,dynamic)=>{
    for(let [cell,list] of touched){
      cell.models=list.filter(f=>!albanyModels.has(f))
      cell.lods=[]
    }
    const other=world.visible(v)
    for(let [cell,list,lods] of touched){
      cell.models=list
      cell.lods=lods
    }
    const w=v.w,h=v.h,pixel=new Uint8Array(4)
    const stats=[],times=[[],[]],delta=[]
    function draw(k){
      const start=performance.now()
      stats[k]=frame(v,k?groups:other,dynamic)
      g.readPixels(w/2|0,h/2|0,1,1,g.RGBA,g.UNSIGNED_BYTE,pixel)
      const ms=performance.now()-start
      check(w===g.drawingBufferWidth&&h===g.drawingBufferHeight,'Unexpected render scale');check(!g.getError()&&!g.isContextLost(),'WebGL')
      return ms
    }
    for(let i=0;i<settle+repeat;i++){
      const a=i%2,t=[]
      t[a]=draw(a);t[1-a]=draw(1-a)
      if(i>=settle){times[0].push(t[0]);times[1].push(t[1]);delta.push(t[1]-t[0])}
    }
    check(stats[1].parts>stats[0].parts,'Albany not drawn')
    const row={size:[w,h],detail:v.detail,eye:[v.x,v.z],calls:stats.map(s=>s.calls),parts:stats.map(s=>s.parts)}
    if(full)Object.assign(row,{settle,repeat,medians:times.map(median),paired:median(delta),delta})
    log.push(row)
    return stats[1]
  }
  for(const [x,z,yaw,hour,rain,detail] of [[849,-5714,1.082,15.35,.17,1],[849,-5714,1.082,18.1,.74,1],[650,-5540,.395,16.2,.14,0],[937,-5771,2.101,16.8,.121,2]]){
    S.warp({x,z},yaw);S.pitch=-.112;S.hour=hour;S.rain=S.rainTarget=rain
    S.autoRain=false;S.first=true;S.detail=detail;S.update(.001);S.render()
  }
  R.frame=frame
  document.body.dataset.albany=encodeURIComponent(JSON.stringify(log))
}
if(process.argv.includes('--browser')||process.argv.includes('--bench')){
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),home=path.join(root,'.work','albany'),file=path.join(home,'visit.html')
  const bench=process.argv.includes('--bench'),tag='<script src="game/albany.js"></script>'
  fs.mkdirSync(home,{recursive:true})
  const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
    .replace(tag,()=>'<script>const albanyModels=new Set(),backupFeature=world.feature;world.feature=(...args)=>{albanyModels.add(args[3]);backupFeature(...args)}</script>'+tag+'<script>world.feature=backupFeature</script>')
    .replace('try{game.start()}',()=>'window.runTests='+inspect+';try{game.start()}')
  fs.writeFileSync(file,html)
  const res=require('node:child_process').spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(home,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--disable-extensions','--no-first-run',
    '--no-default-browser-check','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800','--dump-dom',
    pathToFileURL(file).href+'?test=1&clean'+(bench?'&benchAlbany':'')
  ],{encoding:'utf8',timeout:100000,maxBuffer:4*1024*1024})
  if(res.error)throw res.error
  const raw=res.stdout.match(/data-albany="([^"]+)"/)?.[1]
  if(!raw||res.status||!res.stdout.includes('id="fault" hidden'))throw Error(res.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||res.stderr.slice(-180))
  const report=JSON.parse(decodeURIComponent(raw))
  fs.writeFileSync(path.join(home,bench?'timing.json':'views.json'),JSON.stringify(report,null,2)+'\n')
  for(let row of report)console.log(row.eye,row.size,row.parts,bench?'paired median '+row.paired.toFixed(2)+' ms':'GL 0')
}
