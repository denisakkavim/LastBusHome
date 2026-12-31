// The same atlas and renderer order as the file launcher.
// Add --browser to compare paired real frames in the local Chrome harness.
'use strict'
require('./test-world')
const assert=require('node:assert/strict')
const map=skyline.plan(),count={},spires=[]
assert.deepEqual(skyline.plan(),map,'second renderer changed the skyline')
for(const cell of map.values())for(const a of [cell.trees,cell.buildings]){
  assert.equal(a.length%12,0)
  assert(a.every(Number.isFinite),'non-finite vertex')
  for(let i=0;i<a.length;i+=12){
    const [x,z,w,h,d,c,s,rise,r,g,b,k]=a.slice(i,i+12)
    assert(w>0&&h>0&&d>=0&&r<=1&&g<=1&&b<=1)
    assert(Math.abs(c*c+s*s-1)<1e-6,'distorted local basis')
    assert.equal(a===cell.trees,k%10===0)
    count[k]=(count[k]||0)+1
    if(k===4)spires.push({x,z,h,rise})
    if(k>=10)assert(world.nearestRoad(x,z).gap>=12,'illustrative centre on road')
  }
}
assert.equal(count[0],world.trees.length,'missing planted trees')
for(const [type,u,depth,h] of [['ruins',0,6.79,89.8],['trinity',1,null,71.25]]){
  const b=atlas.buildings.find(b=>b.type===type),v=depth==null?0:depth-b.d*.5
  const x=b.x+Math.cos(b.yaw)*u-Math.sin(b.yaw)*v,z=b.z+Math.sin(b.yaw)*u+Math.cos(b.yaw)*v
  assert(spires.some(p=>Math.hypot(p.x-x,p.z-z)<.01&&p.h===h&&p.rise>0),type+' spire drifted')
}
console.log({cells:map.size,count,spires:spires.length})

function inspect(){
  const S=game,g=S.renderer.gl,frame=S.renderer.frame
  const use=g.useProgram.bind(g),draw=g.drawArraysInstanced.bind(g)
  function check(ok,message){if(!ok)throw Error(message)}
  let far=false,omit=false,calls=0
  const seen=new Map()
  g.useProgram=p=>{
    use(p)
    if(p&&!seen.has(p))seen.set(p,g.getAttribLocation(p,'anchor')>=0&&g.getAttribLocation(p,'shape')>=0)
    far=seen.get(p)
  }
  g.drawArraysInstanced=(...args)=>{
    if(far){
      if(omit)return
      calls++
    }
    draw(...args)
  }
  const report=[]
  S.renderer.frame=(...args)=>{
    // Reuse the exact moving geometry, eye, sun and animation time.
    const capture=skip=>{
      omit=skip
      const stats=frame(...args)
      const w=g.drawingBufferWidth,h=g.drawingBufferHeight,p=new Uint8Array(w*h*4)
      g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,p)
      check(!g.getError()&&S.$('fault').hidden,'WebGL error')
      return {stats,w,h,p}
    }
    const a=capture(true),b=capture(false),{w,h}=b
    check(calls>0,'skyline never drawn')
    let changed=0,leaks=0
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const k=4*(j*w+i)
      const diff=Math.abs(a.p[k]-b.p[k])+Math.abs(a.p[k+1]-b.p[k+1])+Math.abs(a.p[k+2]-b.p[k+2])
      if(diff>15){
        changed++
        // At the locked dry gallery camera, distant scenery should
        // never surface in the nearer lawn. Readback starts at bottom.
        if(j<h*.62&&i>w*.48&&i<w*.64)leaks++
      }
    }
    check(changed>w*h*.002,'empty skyline on preset '+S.detail)
    check(leaks<8,'skyline broke through the lawn '+leaks)
    report.push([S.detail,changed,leaks]);calls=0
    return b.stats
  }
  S.warp({x:1480,z:-5927},1.45)
  Object.assign(S,{pitch:-.4,first:true,hour:15,rain:.03,rainTarget:.03,autoRain:false,portrait:{y:44.086}})
  S.update(.001)
  for(S.detail of [0,1,2])S.render()
  S.renderer.frame=frame;g.useProgram=use;g.drawArraysInstanced=draw
  document.body.dataset.horizon=JSON.stringify(report)
}
if(process.argv.includes('--browser')){
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),home=path.join(root,'.work','horizon'),file=path.join(home,'test.html')
  fs.mkdirSync(home,{recursive:true})
  const launch=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
    .replace('try{game.start()}',()=>'window.runTests='+inspect+';try{game.start()}')
  fs.writeFileSync(file,launch)
  const result=require('node:child_process').spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(home,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--disable-extensions','--no-first-run',
    '--no-default-browser-check','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--disable-features=OptimizationHints,MediaRouter','--window-size=960,600','--virtual-time-budget=1400',
    '--dump-dom',pathToFileURL(file).href+'?test=1&clean'
  ],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024})
  if(result.error)throw result.error
  const evidence=result.stdout.match(/data-horizon="([^"]+)"/)?.[1]
  if(!evidence||result.status||!result.stdout.includes('id="fault" hidden'))
    throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500))
  console.log(evidence)
}
