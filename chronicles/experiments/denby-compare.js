// Paired model comparison on the local renderer. Put game/albany.js
// from commit 3151b4b at .work/albany/original.js. The rest of the
// current launcher is used for both sides of each pair.
// Run with node chronicles/experiments/denby-compare.js from the project.
// The result in .work/albany/pair.json is one pass of denby-frames.json.
// The scripts must emit the same 32 model closures in the same order.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'../..'),home=path.join(root,'.work','albany'),file=path.join(home,'pair.html')
if(!fs.existsSync(path.join(home,'original.js')))throw Error('Put game/albany.js from 3151b4b in .work/albany/original.js')
const tag='<script src="game/albany.js"></script>'
function inspect(){
  const S=game,R=S.renderer,g=R.gl,frame=R.frame,report=[]
  const check=(ok,msg)=>{if(!ok)throw Error(msg)}
  check(oldAlbany.length===atlas.albany.surfaces.length,'Different parcel counts')
  const models=new Map(atlas.albany.surfaces.map((f,i)=>[f,oldAlbany[i]]))
  const touched=[]
  for(let c of world.cells.values())if(c.models.some(f=>models.has(f)))
    touched.push([c,c.models.map(f=>models.get(f)||f),c.models,c.lods])
  check(touched.length>0,'No Albany models')
  const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)]
  R.frame=(v,groups,dynamic)=>{
    const w=v.w,h=v.h,pixel=new Uint8Array(4)
    const row={size:[w,h],detail:v.detail,eye:[v.x,v.z],hour:v.hour,geometry:[]}
    // Cold means rebuilding just the affected 58 m cells, including the
    // other models that share those cells. It is not a browser launch.
    const cache=[],stats=[]
    function generate(k){
      for(let [c,b,a] of touched){c.models=k?a:b;c.lods=[]}
      return world.visible(v)
    }
    function draw(k,cold){
      const start=performance.now()
      const list=cold?generate(k):cache[k],mid=performance.now()
      stats[k]=frame(v,list,dynamic)
      g.readPixels(w/2|0,h/2|0,1,1,g.RGBA,g.UNSIGNED_BYTE,pixel)
      const end=performance.now()
      check(w===g.drawingBufferWidth&&h===g.drawingBufferHeight,'Unexpected render scale')
      check(!g.getError()&&!g.isContextLost(),'WebGL')
      return [end-start,mid-start]
    }
    for(const k of [0,1]){
      cache[k]=generate(k)
      // Count triangle submissions outside the timed draws.
      const indexed=g.drawElementsInstanced,plain=g.drawArraysInstanced
      let count=0
      g.drawElementsInstanced=function(m,n,t,o,j){count+=n*j;return indexed.call(g,m,n,t,o,j)}
      g.drawArraysInstanced=function(m,o,n,j){if(m===g.TRIANGLES)count+=n*j;return plain.call(g,m,o,n,j)}
      draw(k,false)
      g.drawElementsInstanced=indexed;g.drawArraysInstanced=plain
      const {calls,parts}=stats[k]
      row.geometry.push({calls,parts,triangles:count/3})
    }
    function sample(cold,settle,repeat){
      const times=[[],[]],generate=[[],[]],deltas=[]
      for(let i=0;i<repeat+settle;i++){
        const a=i%2,t=[]
        t[a]=draw(a,cold);t[1-a]=draw(1-a,cold)
        if(i>=settle){
          for(const k of [0,1]){times[k].push(t[k][0]);generate[k].push(t[k][1])}
          deltas.push(t[1][0]-t[0][0])
        }
      }
      return {repeat,settle,medians:times.map(median),paired:median(deltas),build:generate.map(median),times}
    }
    row.warm=sample(false,10,32)
    row.cold=sample(true,2,8)
    report.push(row)
    for(const [c,b,a,list] of touched){c.models=a;c.lods=list}
    return stats[1]
  }
  for(const [x,z,yaw,hour,rain,detail] of [[849,-5714,1.082,15.35,.17,1],[849,-5714,1.082,18.1,.74,1],[650,-5540,.395,16.2,.14,0],[937,-5771,2.101,16.8,.121,2],[862,-5726,5.76,14.88,.12,1]]){
    S.warp({x,z},yaw);S.pitch=x===862?.21:-.112;S.hour=hour;S.rain=S.rainTarget=rain
    S.autoRain=false;S.first=true;S.detail=detail;S.update(.001);S.render()
  }
  R.frame=frame
  document.body.dataset.albany=encodeURIComponent(JSON.stringify(report))
}
fs.mkdirSync(home,{recursive:true})
// Evaluate the earlier script as a model library only. Discard its
// temporary plots, restore the world and load the real game once.
const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
  .replace(tag,()=>'<script>const oldBlocks=atlas.buildings.length,oldWorld={...world};world.addBlock=world.feature=()=>{};world.furniture=()=>false;</script><script src=".work/albany/original.js"></script><script>const oldAlbany=atlas.albany.surfaces;atlas.buildings.length=oldBlocks;Object.assign(world,oldWorld)</script>'+tag)
  .replace('try{game.start()}',()=>'window.runTests='+inspect+';try{game.start()}')
fs.writeFileSync(file,html)
const res=require('node:child_process').spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(home,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
  '--disable-background-networking','--disable-component-update','--disable-extensions','--no-first-run',
  '--no-default-browser-check','--disable-sync','--disable-breakpad','--disable-crash-reporter',
  '--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800','--dump-dom',
  pathToFileURL(file).href+'?test=1&clean'
],{encoding:'utf8',timeout:110000,maxBuffer:4*1024*1024})
if(res.error)throw res.error
const raw=res.stdout.match(/data-albany="([^"]+)"/)?.[1]
if(!raw||res.status||!res.stdout.includes('id="fault" hidden'))throw Error(res.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||res.stderr.slice(-180))
const report=JSON.parse(decodeURIComponent(raw))
fs.writeFileSync(path.join(home,'pair.json'),JSON.stringify(report,null,2)+'\n')
for(let row of report)console.log(row.eye,row.geometry,'warm',row.warm.medians,row.warm.paired.toFixed(2),'cold',row.cold.medians,row.cold.paired.toFixed(2))
