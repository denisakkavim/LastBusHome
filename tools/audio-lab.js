/* node tools/audio-lab.js
   Measure the offline signal, independently of speaker gain or microphone.
   Use the same geography and audio scripts as the local launcher. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work/nia');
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
      return {peak:+peak.toFixed(6),left:rms(l),right:rms(r),difference:rms(diff)}
    }
    async function scene(mode){
      const ac=new OfflineAudioContext(2,hz*(mode==='trip'?10:sec),hz);
      const p={...atlas.start,yaw:0,speed:0,phase:1};
      const s=window.game={time:7,volume:mode==='muted'?0:mode==='stress'?1:.55,keys:new Set(),yaw:0,
        hour:15.4,rain:0,trainDistance:500,first:false,p,focus:()=>s.car||s.passenger||p};
      await new Promise((resolve,reject)=>{
        const script=document.createElement('script');script.src='game/sound.js';
        script.onload=resolve;script.onerror=()=>reject(Error('Missing game/sound.js'));document.head.append(script)
      });
      cast.traffic.length=0;bus.cars.length=0;s.audio.unlock(ac);
      return {ac,p,s,a:s.audio}
    }
    const cases=['muted','parade','river','lakeside','rain','reading','pub','left','right','pixo','bus','starter','stress',
      'titleMute','titleUnmute','pileup'];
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
    // Keep one graph alive through movement, a doorway, the Pixo and a pause.
    // Real audio time advances between steps, so fades and tails are exercised.
    const {ac,p,s,a}=await scene('trip');
    const coach={...p,x:p.x-10,z:p.z-3,yaw:Math.PI/2,type:'bus',speed:10};
    bus.cars.push(coach);a.update(.05);
    const ticks=Array.from({length:199},(_,i)=>ac.suspend((i+1)/20));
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
      if(!s.panel)a.update(.05);
      await ac.resume()
    }
    const data=await render;
    for(const [name,t,u] of [['approach',.3,.75],['pass',1.35,1.6],['turn',2.47,2.95],
      ['downpour',3.52,3.99],['shelter',4.61,4.99],['hall',5.1,5.99],['start',6,7.2],
      ['drive',7.5,8.2],['muted',8.57,9.18],['resume',9.5,10]]){
      trip[name]=read(data,t,u);
      if(name!=='muted'&&!(trip[name].peak>.0001))failures.push(name+' silent')
    }
    if(!(read(data).peak<1))failures.push('trip non-finite or clipped');
    if(!(trip.approach.left>trip.approach.right*1.25&&trip.pass.right>trip.pass.left*1.25
       &&trip.turn.left>trip.turn.right*1.25))failures.push('moving bus or camera direction');
    if(trip.shelter.left>trip.downpour.left*.45)failures.push('door transition');
    if(trip.muted.peak!==0)failures.push('active mute leaked');
    print({hz,sec,result,trip,failures})
  }catch(e){print({failures:[e.message,e.stack]})}
}
fs.writeFileSync(page,'<!doctype html><base href="../../"><meta charset="utf-8">'+prefix+'<script>('+measure.toString()+')()</script>');
const child=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
  '--disable-background-networking','--disable-component-update','--disable-extensions','--disable-sync',
  '--disable-breakpad','--disable-crash-reporter','--no-first-run','--no-default-browser-check','--enable-logging=stderr',
  pathToFileURL(page).href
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
  tail=(tail+buf.toString()).slice(-16000);
  const m=/NIA_BEGIN(.+?)NIA_END/.exec(tail);
  if(!m)return;
  const data=JSON.parse(m[1]);
  fs.writeFileSync(log,JSON.stringify(data,null,2)+'\n');
  if(data.result)console.table(data.result);
  if(data.trip)console.table(data.trip);
  finish(data.failures.join(', '));
});
