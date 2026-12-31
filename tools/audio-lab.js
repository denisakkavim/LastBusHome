/* node tools/audio-lab.js [--drive]
   Measure the offline signal, independently of speaker gain or microphone.
   Use the same geography and audio scripts as the local launcher. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work/nia');
const drive=process.argv.includes('--drive');
const page=path.join(work,'lab.html'),log=path.join(work,'signals.json');
fs.mkdirSync(work,{recursive:true});
const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8');
const prefix=html.slice(html.indexOf('<script src="game/geometry.js">'),html.indexOf('<script src="game/core.js">'));
if(!prefix.includes('game/world.js'))throw Error('Update the launcher cut points');
async function measure(){
  const result={},trip={},failures=[];
  const print=data=>console.info('NIA_BEGIN'+JSON.stringify(data)+'NIA_END');
  try{
    const hz=48000,sec=1.25;
    function read(data,start=0,end=data.duration,peakStart=start){
      let l=0,r=0,peak=0,diff=0;
      const x=data.getChannelData(0),y=data.getChannelData(1);
      const from=Math.round(hz*start),to=Math.round(hz*end);
      for(let j=Math.round(hz*peakStart);j<to;j++){
        peak=Math.max(peak,Math.abs(x[j]),Math.abs(y[j]));
        if(j>=from){l+=x[j]**2;r+=y[j]**2;diff+=(x[j]-y[j])**2}
      }
      const rms=v=>+Math.sqrt(v/(to-from)).toFixed(6);
      return {peak:+peak.toPrecision(7),left:rms(l),right:rms(r),difference:rms(diff)}
    }
    async function scene(mode){
      const ac=new OfflineAudioContext(2,hz*(mode==='trip'?11:sec),hz);
      const p={...atlas.start,yaw:0,speed:0,phase:1};
      const s=window.game={time:7,volume:mode==='muted'?0:mode==='stress'?1:.55,keys:new Set(),yaw:0,
        hour:15.4,rain:0,trainDistance:500,first:false,p,focus:()=>s.car||s.passenger||s.hire?.riding||p};
      await new Promise((resolve,reject)=>{
        const script=document.createElement('script');script.src='game/sound.js';
        script.onload=resolve;script.onerror=()=>reject(Error('Missing game/sound.js'));document.head.append(script)
      });
      cast.traffic.length=0;bus.cars.length=0;s.audio.unlock(ac);
      return {ac,p,s,a:s.audio}
    }
    const cases=['muted','parade','river','lakeside','rain','reading','pub','left','right','pixo','bus','starter','stress',
      'titleMute','titleUnmute','pileup','dispatch','taxi','platform','kettle','takeaway'];
    for(const mode of cases){
      const {ac,p,s,a}=await scene(mode);
      if(mode==='river')Object.assign(p,atlas.pois.find(o=>o.name==='River Leam'));
      if(mode==='lakeside')Object.assign(p,atlas.pois.find(o=>o.name==='Campus lakes'));
      if(mode==='rain'||mode==='stress')s.rain=1;
      if(mode==='reading'||mode==='pub')s.room={sound:mode==='pub'?'pub':'quiet'};
      if(mode==='left'||mode==='right'||mode==='stress')
        bus.cars.push({x:p.x+(mode==='right'?6:-6),z:p.z,yaw:0,speed:12,type:'bus'});
      if(mode==='pixo'||mode==='stress')s.car={...p,type:'pixo',running:true,speed:16};
      if(mode==='bus')s.passenger={...p,type:'bus',speed:10};
      if(mode==='dispatch'||mode==='taxi'){
        const car={...p,x:p.x+5,speed:13,type:'taxi',running:true};
        s.hire={car};
        if(mode==='taxi'){s.hire.riding=car;s.first=true;s.rain=.35}
      }
      if(mode==='platform'){s.room={sound:'hall',name:'Coventry railway station'};s.trainDistance=13}
      if(mode==='kettle'){
        s.room={name:'Sherbourne',sound:'quiet',spots:[{title:'The kettle'}]};
        s.zone={name:'Sherbourne kitchen',sound:'cafe'};a.snippet('mug')
      }
      if(mode==='takeaway')s.room={name:"Vialli's",sound:'cafe'};
      if(mode==='muted'||mode==='stress'||mode==='starter'){
        a.click();a.start(true)
      }
      if(mode==='muted'||mode==='stress'){
        a.horn();a.bump();a.snippet('bell');a.snippet('water');a.start(false);
      }
      if(mode==='pileup'){
        s.volume=1;
        for(let i=0;i<12;i++)a.horn()
      }
      if(mode.startsWith('title')){
        s.menu=true;s.volume=mode==='titleMute'?1:0;
        a.unlock();a.click();s.volume=mode==='titleMute'?0:.25;
        await Promise.resolve()
      }else a.update(.02);
      const {peak}=result[mode]=read(await ac.startRendering(),.45,sec,0);
      if(!(peak<1))failures.push(mode+' non-finite or clipped');
      if(mode==='muted'||mode==='titleMute'){
        if(peak!==0)failures.push(mode+' leaked')
      }else if(!(peak>.0001))failures.push(mode+' silent')
    }
    if(result.rain.left<result.parade.left*1.25)failures.push('rain contrast');
    if(result.pub.left<result.reading.left*1.3)failures.push('indoor contrast');
    if(result.left.left<result.left.right*1.5||result.right.right<result.right.left*1.5)failures.push('traffic direction');
    if(result.river.difference<.0005)failures.push('river width');
    if(result.river.left+result.river.right<=result.lakeside.left+result.lakeside.right)failures.push('water contrast');
    if(result.bus.left===result.pixo.left)failures.push('vehicle contrast');
    if(result.dispatch.right<result.dispatch.left*1.5)failures.push('approaching hire car');
    if(result.taxi.left<result.parade.left*2)failures.push('cab occupant');
    if(result.platform.left<result.reading.left*2)failures.push('train through station');
    if(result.kettle.right<result.reading.right*2)failures.push('kettle');
    // Keep one graph alive through movement, a doorway, the Pixo and a pause.
    // Real audio time advances between steps, so fades and tails are exercised.
    const {ac,p,s,a}=await scene('trip');
    const coach={...p,x:p.x-10,z:p.z-3,yaw:Math.PI/2,type:'bus',speed:10};
    bus.cars.push(coach);a.update(.05);
    const ticks=Array.from({length:219},(_,i)=>ac.suspend((i+1)/20));
    const render=ac.startRendering();
    for(let i=1;i<=ticks.length;i++){
      await ticks[i-1];
      s.time+=.05;
      if(i<=32)coach.x+=.5;
      if(i===32){coach.speed=0;coach.hold=3}
      if(i===42)s.yaw=Math.PI;
      if(i===60){bus.cars.length=0;s.rain=1}
      if(i===80)s.room={sound:'quiet'};
      if(i===100){s.room={sound:'hall'};p.speed=2}
      if(i>=100&&i<120)p.phase+=.4;
      if(i===120){s.room=null;s.car={...p,type:'pixo',speed:0};a.start(false)}
      if(i===144){s.car.running=true;s.keys.add('KeyW');s.first=true}
      if(i>=144&&i<=165)s.car.speed+=.75;
      if(i===165){a.snippet('water');a.horn()}
      if(i===170){s.volume=0;s.panel='options';a.pause()}
      if(i===184){s.volume=.55;s.panel=null;s.keys.clear()}
      if(i===195)s.car.speed=0;
      if(i===200){s.car=null;s.first=false;p.speed=0}
      if(!s.panel)a.update(.05);
      await ac.resume()
    }
    const data=await render;
    for(const [name,t,u] of [['approach',.3,.75],['pass',1.35,1.6],['turn',2.47,2.95],
      ['downpour',3.52,3.99],['shelter',4.61,4.99],['hall',5.1,5.99],['start',6,7.2],
      ['drive',7.5,8.2],['muted',8.57,9.18],['resume',9.5,9.75],
      ['entry',6.16,6.27],['turnKey',6.4,6.63],['exit',10.27,10.38],['outside',10.62,10.97]]){
      trip[name]=read(data,t,u);
      if(name!=='muted'&&!(trip[name].peak>.0001))failures.push(name+' silent')
    }
    if(!(read(data).peak<1))failures.push('trip non-finite or clipped');
    if(!(trip.approach.left>trip.approach.right*1.25&&trip.pass.right>trip.pass.left*1.25
       &&trip.turn.left>trip.turn.right*1.25))failures.push('moving bus or camera direction');
    if(trip.shelter.left>trip.downpour.left*.45)failures.push('door transition');
    if(trip.muted.peak!==0)failures.push('active mute leaked');
    if(trip.entry.peak<trip.outside.peak*1.25||trip.exit.peak<trip.outside.peak*1.25)failures.push('door lost in rain');
    print({hz,sec,result,trip,failures})
  }catch(e){print({failures:[e.message,e.stack]})}
}
// Morgan's ten-second route drives the actual title and keyboard handlers.
// Downmix to the same small mono WAV as the first review for direct comparison.
function driveTrace(){
  const S=game;
  const send=(code,type='keydown')=>document.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}));
  const tap=code=>{send(code);send(code,'keyup')};
  const print=data=>console.info('NIA_BEGIN'+JSON.stringify(data)+'NIA_END');
  window.runTests=async()=>{
    try{
      const ac=new OfflineAudioContext(2,240000,24000);
      S.audio.unlock(ac);tap('Enter');
      const ticks=Array.from({length:199},(_,i)=>ac.suspend((i+1)/20));
      const render=ac.startRendering(),failures=[];
      for(let i=1;i<=ticks.length;i++){
        await ticks[i-1];
        if(i===6)send('KeyW');
        if(i===40){send('KeyW','keyup');tap('KeyE')}
        if(i===67)tap('KeyI');
        if(i===97)send('KeyW');
        if(i===132)tap('KeyR');
        if(i===147){send('KeyW','keyup');send('Space')}
        if(i===175){send('Space','keyup');tap('KeyE')}
        for(let j=0;j<3;j++)S.update(1/60);
        if(i===65&&(S.car?.type!=='pixo'||S.car.running))failures.push('failed first start');
        if(i===95&&!S.car?.running)failures.push('ignition retry');
        if(i===142&&!(S.car?.speed>2))failures.push('moving');
        if(i===190&&(S.car||S.rain<.4))failures.push('exit in rain');
        await ac.resume()
      }
      const data=await render,x=data.getChannelData(0),y=data.getChannelData(1);
      let pcm='',peak=0;
      for(let i=0;i<x.length;i+=2){
        const m=(x[i]+y[i]+x[i+1]+y[i+1])/4,n=Math.round(m*32767);
        peak=Math.max(peak,Math.abs(m));
        pcm+=String.fromCharCode(n&255,(n>>8)&255)
      }
      if(!(peak>.001&&peak<1))failures.push('mono output');
      const encoded=btoa(pcm);
      for(let n=0;n<encoded.length;n+=1600)console.info('NIA_PCM'+encoded.slice(n,n+1600)+'NIA_STOP');
      print({peak,failures})
    }catch(e){print({failures:[e.message,e.stack]})}
  }
}
function saveTrace(pcm){
  if(pcm.length!==240000)throw Error('Truncated route WAV');
  const h=Buffer.alloc(44);
  h.write('RIFF');h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);
  h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(12000,24);h.writeUInt32LE(24000,28);
  h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);
  const file=path.join(work,'drive.wav');
  fs.writeFileSync(file,Buffer.concat([h,pcm]));console.log(file)
}
fs.writeFileSync(page,drive?
  html.replace('<head>','<head><base href="../../">').replace('try{game.start()', '('+driveTrace.toString()+')();try{game.start()'):
  '<!doctype html><base href="../../"><meta charset="utf-8">'+prefix+'<script>('+measure.toString()+')()</script>');
const child=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
  '--disable-background-networking','--disable-component-update','--disable-extensions','--disable-sync',
  '--disable-breakpad','--disable-crash-reporter','--no-first-run','--no-default-browser-check','--enable-logging=stderr',
  pathToFileURL(page).href+(drive?'?test=1&title':'')
],{cwd:root,stdio:['ignore','ignore','pipe']});
let tail='',done=false;
function finish(error){
  if(done)return;done=true;clearTimeout(timeout);
  if(error){process.exitCode=1;console.error(error)}
  if(child.exitCode===null)child.kill('SIGTERM')
}
const timeout=setTimeout(()=>finish('Timed out '+tail.slice(-500)),25000);
child.on('error',e=>finish(e.message));
child.on('exit',()=>finish('Early exit: '+tail.slice(-500)));
child.stderr.on('data',buf=>{
  tail=(tail+buf.toString()).slice(drive?-700000:-16000);
  const m=/NIA_BEGIN(.+?)NIA_END/.exec(tail);
  if(!m)return;
  const data=JSON.parse(m[1]);
  if(drive){
    if(!data.failures.length){
      try{saveTrace(Buffer.from(Array.from(tail.matchAll(/NIA_PCM(.+?)NIA_STOP/g),m=>m[1]).join(''),'base64'))}
      catch(e){data.failures.push(e.message)}
    }
    console.log('Route peak',data.peak);finish(data.failures.join(', '));return
  }
  fs.writeFileSync(log,JSON.stringify(data,null,2)+'\n');
  if(data.result)console.table(data.result);
  if(data.trip)console.table(data.trip);
  finish(data.failures.join(', '));
});
