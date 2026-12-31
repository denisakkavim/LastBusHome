// node chronicles/experiments/tamsinp-bridge.js .work/old.js
// Supply a project-local copy of game/buildings.js from 766d135.
// Compare the previous saints() body only, without loading an earlier world.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=process.cwd(),home=path.join(root,'.work','saint-study')
fs.mkdirSync(home,{recursive:true})
const file=fs.realpathSync(path.resolve(process.argv[2]))
if(!file.startsWith(root+path.sep))throw Error('Supply an older local game/buildings.js from this project.')
const old=fs.readFileSync(file,'utf8'),start=old.indexOf('  function saints()'),end=old.indexOf('  function glasshouse()',start)
if(start<0||end<start)throw Error('No former saints() at that location')
const legacy=old.slice(start,end).replace('function saints()','function beforeSaints()')
const art=fs.readFileSync('game/buildings.js','utf8').replace('  function saints() {',()=>legacy+'  function saints() {\n    if(window.comparingOld)return beforeSaints()')
const clock=fs.readFileSync('game/details.js','utf8').replace('  allSaintsHands(hour,a)','  if(!window.comparingOld)allSaintsHands(hour,a)')
function pair(){
  const S=game,gl=S.renderer.gl,d=gl.getExtension('WEBGL_debug_renderer_info')
  const church=atlas.buildings.find(b=>b.type==='saints')
  const cell=[...world.cells.values()].find(c=>c.models.some(x=>x.plot===church))
  const data={gpu:d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):'not reported',method:'Alternating S.render + synchronous one-pixel readback in headless Chrome, 12 warm-up and 36 measured pairs per view. Milliseconds. Browser UI updates included. World held at the same instant.',results:[]}
  const lods=[[],[]],pixel=new Uint8Array(4)
  function render(mode){
    window.comparingOld=mode===0
    cell.lods=lods[mode]
    const t=performance.now()
    S.render()
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
    return +(performance.now()-t).toFixed(3)
  }
  const median=v=>v.slice().sort((a,b)=>a-b)[v.length>>1]
  for(const [name,x,z,yaw,pitch,hour,rain,detail] of [
    ['road',-46,-85,2.643,.073,15.67,.3,1],
    ['bridge',-4,4,2.467,.163,14.5,.11,1],
    ['north',23,35,2.53,.28,13.67,.02,1],
    ['night',12,83,1.157,.086,23.63,.21,2],
    ['clock',63,32,Math.PI,.33,14.1,.1,2],
    ['rain',-17,-27,2.555,.162,19.4,.88,1]
  ]){
    S.warp({x,z},yaw)
    Object.assign(S,{first:true,pitch,hour,detail,rain,rainTarget:rain,autoRain:false})
    S.update(.001)
    const row={name,pose:[x,z,yaw,pitch,hour,rain,detail],samples:[]}
    for(let i=-12;i<36;i++){
      const times=[]
      for(const m of [i&1,1-(i&1)]){
        times[m]=render(m)
        if(i===0)row[m?'updated':'baseline']=[S.stats.parts,S.stats.calls]
      }
      if(i>=0)row.samples.push(times)
    }
    row.size=[S.view.w,S.view.h]
    row.medians=[median(row.samples.map(x=>x[0])),median(row.samples.map(x=>x[1]))]
    row.delta=+median(row.samples.map(x=>x[1]-x[0])).toFixed(3)
    row.gl=gl.getError()
    if(row.gl||gl.isContextLost()||row.updated[0]<=row.baseline[0])throw Error('Invalid pass at '+name)
    data.results.push(row)
  }
  document.body.dataset.pairs=encodeURIComponent(JSON.stringify(data))
}
const page=path.join(home,'compare.html')
let html=fs.readFileSync('Last Bus Home.html','utf8')
html=html.replace('<head>','<head><base href="'+pathToFileURL(root+path.sep).href+'">')
  .replace('<script src="game/buildings.js"></script>',()=>'<script>'+art+'</script>')
  .replace('<script src="game/details.js"></script>',()=>'<script>'+clock+'</script>')
  .replace('try{game.start()}',()=> 'window.runTests='+pair+';try{game.start()}')
fs.writeFileSync(page,html)
const launch=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(home,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
  '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
  '--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800',
  '--dump-dom',pathToFileURL(page).href+'?test=1&rose'
],{encoding:'utf8',timeout:90000,maxBuffer:8*1024*1024})
if(launch.error)throw launch.error
const data=launch.stdout.match(/data-pairs="([^"]+)"/)?.[1]
if(!data||launch.status)throw Error(launch.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||launch.stderr.slice(-300))
const out=JSON.parse(decodeURIComponent(data))
console.log(out.gpu)
for(const row of out.results)console.log(row.name,row.size,row.medians,row.delta,row.gl)
fs.writeFileSync(path.join(home,'results.json'),JSON.stringify(out,null,2)+'\n')
