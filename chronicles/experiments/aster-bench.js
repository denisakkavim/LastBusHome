// Reproduce the paired static doorway test in Chrome.
// Render + one synchronising pixel readback, not a game-loop frame rate.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url'),root=path.resolve(__dirname,'../..')
const second=process.argv.includes('--materials')
const tmp=path.join(root,'.work',second?'aster-bench-materials':'aster-bench')
fs.mkdirSync(tmp,{recursive:true})
const source=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
function probe(){
  const S=game,gl=S.renderer.gl,rgba=new Uint8Array(4)
  S.detail=1
  const metrics=[]
  S.walkView=true
  const doors=location.search.includes('materials')?
    ['IIPSI','Advanced Materials Manufacturing Centre','Materials Engineering Centre','IINM']:
    ['WMG · International Manufacturing Centre','Physics','Medical Teaching Centre',
      'International Digital Laboratory','Warwick Medical School','Gibbet Hill']
  for(const name of doors){
    const gate=rooms.gates.find(g=>g.name===name)
    S.fastTravel(gate.pin)
    S.update(1/60);S.use();S.update(1/60)
    if(S.room!==gate.room)throw Error(name)
    let samples=[]
    for(let i=0;i<28;i++){
      S.update(1/60)
      const start=performance.now()
      S.render()
      gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,rgba)
      if(i>=7)samples.push(+(performance.now()-start).toFixed(2))
    }
    if(gl.getError())throw Error('WebGL '+name)
    const sorted=samples.slice().sort((a,b)=>a-b)
    metrics.push({name,parts:S.stats.parts,median:sorted[10],p90:sorted[18],calls:S.stats.calls,
      target:[gl.drawingBufferWidth,gl.drawingBufferHeight],samples})
    S.use()
  }
  document.body.dataset.readback=encodeURIComponent(JSON.stringify(metrics))
}
const runs=[]
const replacements=second?/<script src="game\/(?:iipsi|materials)\.js"><\/script>/g:/<script src="game\/(?:labs|idl|gibbet)\.js"><\/script>/g
if(source.match(replacements)?.length!==(second?2:3))throw Error('Missing room script')
for(const mode of ['before','after','after','before']){
  const raw=mode==='before'?source.replace(replacements,''):source
  const html=raw.replace('<head>','<head><base href="../../">').replace('try{game.start()}',()=>'window.runTests='+probe+';try{game.start()}')
  if(!html.includes('window.runTests=function probe'))throw Error('Launcher changed')
  const page=path.join(tmp,'measure.html')
  fs.writeFileSync(page,html)
  const result=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(tmp,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter','--window-size=1280,800',
    '--force-device-scale-factor=1','--hide-scrollbars','--dump-dom',pathToFileURL(page).href+'?test=1&readback'+(second?'&materials':'')
  ],{encoding:'utf8',timeout:90000,maxBuffer:4*1024*1024})
  if(result.error)throw result.error
  const data=result.stdout.match(/data-readback="([^"]+)"/)?.[1]
  if(!data||result.status!==0)throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-400))
  const metrics=JSON.parse(decodeURIComponent(data))
  runs.push({mode,metrics})
  console.log(mode,metrics[0].target,metrics.map(m=>m.name+' '+m.parts+' parts at '+m.median+' ms').join(', '))
}
fs.writeFileSync(path.join(tmp,'samples.json'),JSON.stringify(runs,null,2)+'\n')
