// A real input walk through the Web Audio graph, sampled offline in a
// project-only browser profile. The camera starts on the Library span.
// Two relocations cut to Academic Square, then the lawn beside Maths.
// After ten wet footsteps we position Jo on each bank, turn the camera
// and approach the geese. Output .work/pond-mix/walk.wav is stereo.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const root=path.join(__dirname,'..'),work=path.join(root,'.work','pond-mix')
fs.mkdirSync(work,{recursive:true})
async function renderWalk(){
  const report=data=>console.info('VEE_REPORT'+encodeURIComponent(JSON.stringify(data))+'VEE_END')
  try{
    const S=game,p=S.p,{yaw,point,toLocal}=atlas.academic
    const hz=24000,duration=30,rate=30
    const ac=new OfflineAudioContext(2,hz*duration,hz)
    S.autoRain=false;S.rain=S.rainTarget=0
    S.audio.unlock(ac)
    const check=(ok,what)=>{if(!ok)throw Error(what+' at '+ac.currentTime.toFixed(2)+' s / '+toLocal(p.x,p.z))}
    const key=(code,on)=>document.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,key:code,bubbles:true,cancelable:true}))
    const tap=code=>{key(code,true);key(code,false)}
    const here=(u,v,angle)=>{
      const [x,z]=point(u,v)
      S.warp({x,z},yaw+angle)
    }
    function nearJet(i){
      const [u,v]=toLocal(...pond.outlets[i])
      for(let k=.5;k<10;k+=.15){
        const pt=point(u,v-k)
        if(!world.blocked(...pt,.4)){
          here(u,v-k-.3,Math.PI/2)
          return
        }
      }
      throw Error('No bank by jet '+i)
    }
    const trace=[],wet=[]
    const heel=S.audio.wetHeel
    S.audio.wetHeel=(amount,side)=>{wet.push({amount,side});heel(amount,side)}
    const stamp=what=>trace.push([what,ac.currentTime.toFixed(2),...toLocal(p.x,p.z).map(v=>v.toFixed(1)),world.surface(p.x,p.z),p.pondKit?.steps])
    S.bridge.restore({x:0,z:4.25,yaw})
    const marks=Array.from({length:rate*duration-1},(_,i)=>ac.suspend((i+1)/rate))
    const render=ac.startRendering()
    for(let i=0;i<marks.length;i++){
      await marks[i]
      switch(i){
        case 1:key('KeyW',true);break
        case 78:check(p.onBridge&&S.bridge.position().z< -2,'bridge');stamp('deck');key('KeyW',false);break
        case 90:here(-54.2,38,Math.PI/2);key('KeyW',true);break
        case 167:check(world.surface(p.x,p.z)>0,'paving');stamp('paving');key('KeyW',false);break
        case 180:here(-44.1,55,Math.PI);key('KeyW',true);break
        case 270:check(world.surface(p.x,p.z)<0,'grass');stamp('grass');break
        case 288:stamp('edge');tap('Space');break
        case 305:check(p.air>0,'leap');break
        case 317:check(S.wading&&pond.contains(p.x,p.z),'land');stamp('landing');break
        case 333:key('KeyW',false);tap('KeyE');break
        case 381:check(!S.wading&&p.pondKit,'dry bank');stamp('exit');key('KeyS',true);break
        case 495:key('KeyS',false);check(p.pondKit.steps===10,'ten wet prints');stamp('prints');break
        case 510:nearJet(0);break
        case 567:S.yaw+=Math.PI;break
        case 630:nearJet(1);break
        case 687:S.yaw+=Math.PI;break
        case 750:{
          const [u,v]=toLocal(...pond.flock[1])
          here(u+.8,v-7,Math.PI);key('KeyW',true);break
        }
        case 804:key('KeyW',false);stamp('flock');break
        case 867:S.volume=0;break
      }
      S.update(1/rate)
      await ac.resume()
    }
    const data=await render,l=data.getChannelData(0),r=data.getChannelData(1)
    check(wet.length===10&&wet.every(({amount,side},i)=>!i||wet[i-1].amount>amount&&wet[i-1].side!==side),'alternating wet heels')
    const readings={}
    for(const [name,start,end] of [['bridge',.25,2.6],['square',3.25,5.6],['lawn',6.25,8.6],['splash',10.3,11.1],['socks',12.95,14.6],['dry',15.8,16.5],['right',17.7,18.9],['left',19.6,20.8],['right2',21.7,22.9],['left2',23.6,24.8],['flock',26.1,26.67],['settled',27.5,28.8],['mute',29.5,30]]){
      let peak=0,L=0,R=0
      for(let j=Math.round(start*hz);j<Math.round(end*hz);j++){
        peak=Math.max(peak,Math.abs(l[j]),Math.abs(r[j]));L+=l[j]**2;R+=r[j]**2
      }
      const rms=v=>+Math.sqrt(v/((end-start)*hz)).toFixed(6)
      readings[name]={peak:+peak.toPrecision(5),left:rms(L),right:rms(R)}
      check(name==='mute'?peak===0:peak>.0001&&peak<1,'signal '+name)
    }
    for(const key of ['','2']){
      const r=readings['right'+key],l=readings['left'+key]
      check(r.right>1.24*r.left&&l.left>1.24*l.right,'turn at jet '+key)
    }
    check(readings.splash.peak>readings.bridge.peak,'splash contrast')
    check(readings.flock.peak>1.25*readings.settled.peak,'flock settles down')
    for(let j=0;j<l.length;){
      let s=''
      for(let k=0;k<330&&j<l.length;k++,j++){
        const a=Math.round(l[j]*32767),b=Math.round(r[j]*32767)
        s+=String.fromCharCode(a&255,a>>8&255,b&255,b>>8&255)
      }
      console.info('VEE_PCM'+btoa(s)+'VEE_END')
    }
    report({trace,readings,hz,duration})
  }catch(e){report({error:e.message})}
}
const launcher=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
const page=path.join(work,'soundcheck.html')
fs.writeFileSync(page,launcher.replace('<head>','<head><base href="../../">')
  .replace('try{game.start()}',()=> 'window.runTests='+renderWalk+';try{game.start()}'))
const child=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
  '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
  '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
  '--disable-features=OptimizationHints,MediaRouter','--window-size=1024,768','--enable-logging=stderr',
  pathToFileURL(page).href+'?test=1&pondlisten'
],{stdio:['ignore','ignore','pipe']})
let done=false,log=''
function end(error){
  if(done)return
  done=true;clearTimeout(limit)
  if(error){console.error(error);process.exitCode=1}
  if(child.exitCode===null)child.kill('SIGTERM')
}
const limit=setTimeout(()=>end('Timeout '+log.slice(-218)),60000)
child.on('error',e=>end(e.message));child.on('exit',()=>end('Unexpected exit '+log.slice(-218)))
const blocks=[]
child.stderr.on('data',data=>{
  log+=data
  let m
  while((m=log.match(/VEE_PCM(.+?)VEE_END/))){
    blocks.push(Buffer.from(m[1],'base64'));log=log.slice(m.index+m[0].length)
  }
  const report=log.match(/VEE_REPORT(.+?)VEE_END/)?.[1]
  if(!report)return
  try{
    const {error,trace,readings,hz,duration}=JSON.parse(decodeURIComponent(report))
    if(error)throw Error(error)
    console.log(trace)
    console.table(readings)
    const pcm=Buffer.concat(blocks)
    if(pcm.length!==hz*duration*4)throw Error('Lost some samples')
    const h=Buffer.alloc(44)
    h.write('RIFF');h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16)
    h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(hz,24);h.writeUInt32LE(4*hz,28)
    h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40)
    fs.writeFileSync(path.join(work,'walk.wav'),Buffer.concat([h,pcm]))
    console.log('30 s stereo · ten wet footsteps · both aerators · .work/pond-mix/walk.wav')
    end()
  }catch(e){end(e)}
})
