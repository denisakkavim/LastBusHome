// Run from a Git checkout with the existing local Chrome. Read the older
// two cathedrals and office lots from the recorded pre-survey milestone.
// Other buildings and systems use the launcher's scripts from this checkout.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {spawnSync,execFileSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'../..'),work=path.join(root,'.work','joel')
const baseline='cb42c48:game/buildings.js'
fs.mkdirSync(work,{recursive:true})
fs.writeFileSync(path.join(work,'previous.js'),execFileSync('git',['show',baseline],{cwd:root}))
function sample(){
  const S=game,gl=S.renderer.gl,pixel=new Uint8Array(4)
  const ext=gl.getExtension('WEBGL_debug_renderer_info')
  const gpu=gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER)
  const report={gpu,ua:navigator.userAgent,pixels:[gl.drawingBufferWidth,gl.drawingBufferHeight],preset:'Balanced',
    columns:'x,z,yaw,pitch,hour,rain,optional eye height',pairing:'old, current. AB BA interleaved. Entries in milliseconds. 8 discarded pairs.',
    cases:{}}
  const scenes={
    gate:[1443,-5927,1.571,.125,14,.01],wet:[1443,-5927,1.571,.125,18,.7],
    north:[1482,-5960,2.978,.057,13,.123],modern:[1580,-5959,-1.033,.17,18,.129],
    broadgate:[1400,-5940,1.241,.151,16,.067],skyline:[1466.1,-5927,-1.47,-.382,16.9,.03,44.086]}
  const lamps=world.lights,added=new Set(atlas.buildings.flatMap(b=>b.floodlights||[]))
  const lighting=[lamps.filter(l=>!added.has(l)),lamps]
  const typical=xs=>{
    const vs=[...xs].sort((a,b)=>a-b),h=vs.length/2
    return +(0.5*(vs[h-1]+vs[h])).toFixed(3)
  }
  const visible=world.visible
  for(const [scene,view] of Object.entries(scenes)){
    const [x,z,yaw,pitch,hour,rain,y]=view
    S.warp({x,z},yaw)
    Object.assign(S,{pitch,hour,rain,rainTarget:rain,first:true,autoRain:false,detail:1,portrait:y?{y}:null})
    S.update(.015)
    const copies=[true,false].map(flag=>{
      window.earlier=flag
      for(const cell of world.cells.values())cell.lods=[]
      return visible(S.view={...S.view,x,z,yaw,pitch,detail:S.detail,far:332})
    })
    const pairs=[],parts=[],calls=[]
    for(let i=-8;i<28;i++){
      S.update(1/60)
      const pair=[]
      for(let j of i%2?[1,0]:[0,1]){
        world.visible=()=>copies[j]
        world.lights=lighting[j]
        const start=performance.now()
        S.render();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
        pair[j]=+(performance.now()-start).toFixed(3)
        parts[j]=S.stats.parts;calls[j]=S.stats.calls
      }
      if(i>=0)pairs.push(pair)
    }
    if(gl.getError()||gl.isContextLost()||!S.$('fault').hidden)throw Error('Renderer failure at '+scene)
    report.cases[scene]={view,parts,calls,medians:[0,1].map(i=>typical(pairs.map(a=>a[i]))),delta:typical(pairs.map(a=>a[1]-a[0])),pairs}
    world.visible=visible;world.lights=lamps
  }
  document.body.dataset.result=JSON.stringify(report)
}
const page=path.join(work,'pairs.html')
const old='<script src="game/buildings.js"></script>'
const h=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  .replace('<head>','<head><base href="../../">').replace(old,()=>`
    <script src=".work/joel/previous.js"></script><script>window.previousLots=window.building</script>
    ${old}
    <script>
      const newLots=window.building
      window.building=(b,lod)=>window.earlier&&(
        b.type==='cathedral'||b.type==='ruins'||(b.type==='office'||b.type==='slab')&&!b.name&&
        b.z< -5560&&b.z> -6390&&b.x>1050&&b.x<1685
      )?previousLots(b,lod):newLots(b,lod)
    </script>
  `).replace('try{game.start()}',()=> 'window.runTests='+sample+';try{game.start()}')
if(!h.includes('window.previousLots=')||!h.includes('window.runTests=function sample'))throw Error('Check launcher hooks')
fs.writeFileSync(page,h)
const r=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
 ['--headless','--user-data-dir='+path.join(work,'pair-profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
 '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
 '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
 '--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800',
 '--dump-dom',pathToFileURL(page).href+'?test=1&save&pairs='+Date.now()],{timeout:120000,encoding:'utf8',maxBuffer:8*1024*1024})
if(r.error)throw r.error
const text=r.stdout.match(/data-result="([^"]+)"/)?.[1]
if(!text)throw Error(r.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||r.stderr.slice(-400))
const report=JSON.parse(text.replaceAll('&quot;','"').replaceAll('&amp;','&'))
report.time=new Date().toISOString()
report.baseline=baseline
report.current=execFileSync('git',['hash-object','game/buildings.js'],{cwd:root,encoding:'utf8'}).trim()
fs.writeFileSync(path.join(work,'pairs.json'),JSON.stringify(report,null,1)+'\n')
console.log(report.time,report.gpu,report.pixels)
for(let [name,t] of Object.entries(report.cases))console.log(name,t.parts,t.medians,t.delta+'ms')
