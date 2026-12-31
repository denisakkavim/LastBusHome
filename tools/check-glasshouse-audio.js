// The two 4.5-second clips are the output of the actual listening table.
// This test uses its callbacks directly. check-glasshouse.js covers the walk.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const root=path.join(__dirname,'..'),work=path.join(root,'.work','temperate-audio')
fs.mkdirSync(work,{recursive:true})
const page=path.join(work,'table.html')
async function listen(){
  const report=data=>console.info('EDIE_REPORT'+encodeURIComponent(JSON.stringify(data))+'EDIE_END')
  try{
    const room=rooms.all.find(a=>a.name==='Jephson Glasshouse')
    const [pond,hive,desk]=room.spots
    pond.actions[0][1]();hive.actions[0][1]()
    if(desk.actions.length!==3)throw Error('Both sounds required')
    const hz=24000,total=hz*10,ac=new OfflineAudioContext(2,total,hz)
    game.audio.unlock(ac)
    desk.actions[0][1]()
    const second=ac.suspend(5),render=ac.startRendering()
    await second
    const start=Math.round(ac.currentTime*hz)
    desk.actions[1][1]()
    await ac.resume()
    const wave=await render,l=wave.getChannelData(0),r=wave.getChannelData(1)
    const clips=[]
    for(const [i,from] of [0,start].entries()){
      let peak=0,energy=0,difference=0,pcm=''
      const length=Math.round(4.5*hz)
      for(let j=from;j<from+length;j++){
        const sample=(l[j]+r[j])*.5
        peak=Math.max(peak,Math.abs(l[j]),Math.abs(r[j]))
        energy+=sample*sample
        if(i)difference+=Math.abs(l[j]-l[j-from])
        const n=Math.round(sample*32767)
        pcm+=String.fromCharCode(n&255,n>>8&255)
      }
      const encoded=btoa(pcm)
      for(let j=0;j<encoded.length;j+=1600)console.info('EDIE_PCM'+i+encoded.slice(j,j+1600)+'EDIE_END')
      const rms=Math.sqrt(energy/length)
      if(!(rms>.0002&&peak<.8&&(!i||difference>10)))throw Error('Mix '+i+' RMS '+rms+' peak '+peak+' difference '+difference)
      clips.push({peak,rms})
    }
    report({clips,hz})
  }catch(e){report({error:e.message})}
}
const src=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  .replace('<head>','<head><base href="../../">')
  .replace('try{game.start()}',()=> 'window.runTests='+listen+';try{game.start()}')
fs.writeFileSync(page,src)
const child=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
  '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
  '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
  '--disable-features=OptimizationHints,MediaRouter','--window-size=1100,720','--enable-logging=stderr',
  pathToFileURL(page).href+'?test=1&listen'
],{stdio:['ignore','ignore','pipe']})
let done=false,log=''
function end(error){
  if(done)return
  done=true;clearTimeout(limit)
  if(error){console.error(error);process.exitCode=1}
  if(child.exitCode===null)child.kill('SIGTERM')
}
const limit=setTimeout(()=>end('Timed out '+log.slice(-248)),60000)
child.on('error',end);child.on('exit',()=>end('Unexpected exit '+log.slice(-248)))
child.stderr.on('data',data=>{
  log=(log+data).slice(-900000)
  const report=log.match(/EDIE_REPORT(.+?)EDIE_END/)?.[1]
  if(!report)return
  try{
    const {error,clips,hz}=JSON.parse(decodeURIComponent(report))
    if(error)throw Error(error)
    for(const [i,name] of ['bees','water'].entries()){
      const pcm=Buffer.from([...log.matchAll(/EDIE_PCM([01])(.+?)EDIE_END/g)].filter(x=>+x[1]===i).map(x=>x[2]).join(''),'base64')
      if(pcm.length!==hz*9)throw Error('Missing samples')
      const h=Buffer.alloc(44)
      h.write('RIFF');h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16)
      h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(hz,24);h.writeUInt32LE(2*hz,28)
      h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40)
      fs.writeFileSync(path.join(work,name+'.wav'),Buffer.concat([h,pcm]))
      console.log(name+' first',clips[i],hz+' Hz')
    }
    end()
  }catch(e){end(e)}
})
