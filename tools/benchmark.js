// Run with Node on the target Mac. No servers, external modules, or remote debugging.
// The instrumented local launcher lives in .work and loads the actual game scripts.
'use strict';
const fs=require('node:fs'), path=require('node:path');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..');
const work=path.join(root,'.work');
const exe='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const stem='LBH_TRACK';
const presets=['Economy','Balanced','Fine'];
const mode=process.argv[2]||'parade';
const modes=['parade','wet','campus','drive','tour','memory','union','gallery','mall','vialli','letters','arts','broadgate','storage'];
if(!modes.includes(mode))throw Error('Choose one of '+modes.join(', ')+'.');
const single=mode==='tour'||mode==='memory'||mode==='letters';
fs.mkdirSync(work,{recursive:true});
// This code runs in the sample page. Keep the production animation loop, including the HUD.
function measure(){
  const S=game, q=S.query, level=Number(q.get('preset')), mode=q.get('walk');
  const send=data=>console.info('LBH_TRACK'+JSON.stringify(data)+'END_TRACK');
  function advance(){
    if(level<2&&mode!=='tour'){
      const u=new URL(location.href);u.searchParams.set('preset',level+1);location.replace(u)
    }
  }
  window.addEventListener('error',e=>send({failure:e.message}));
  S.title.open=()=>{}; S.save=()=>false; S.load=()=>{}; S.autosave=()=>{}; S.detail=level;
  S.autoRain=false; S.rain=S.rainTarget=mode==='wet'?.84:.17;
  if(mode==='wet')S.hour=17.4;
  let storage;
  try{
    if(mode==='storage')storage=window.measureStorage(()=>S.start());
    else S.start()
  }catch(e){return send({failure:e.stack||e.message})}
  const gl=S.renderer.gl, ext=gl.getExtension('WEBGL_debug_renderer_info');
  const model=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);
  if(storage){
    send({level,mode,model,pixels:[gl.drawingBufferWidth,gl.drawingBufferHeight],stats:S.stats,...storage});
    return advance()
  }
  if(mode==='letters'){
    try{return send({level,mode,model,...window.probeLettering(S)})}
    catch(e){return send({failure:e.stack||e.message})}
  }
  const mb=n=>n?+(n/1048576).toFixed(2):0;
  const start=performance.now();
  if(mode==='campus')S.warp(atlas.pois.find(p=>p.name==='The Piazza'),1.38);
  // Walk north through the rain towards the Arts Centre or Broadgate.
  const night={arts:['Warwick Arts Centre',2,24,.115,19,.24],broadgate:['Broadgate',0,29,.12,19.2,.55]}[mode];
  if(night){
    const [name,dx,dz,pitch,hour,rain]=night,p=atlas.pois.find(p=>p.name===name);
    if(!p)throw Error('Missing landmark '+name);
    S.warp({x:Math.round(p.x)+dx,z:Math.round(p.z)+dz},0);
    S.first=true;S.pitch=pitch;S.hour=hour;S.rain=S.rainTarget=rain
  }
  // Walk in through the same public door used by the player. The upper
  // route starts at the lift on the first floor and follows the gallery.
  const roomName={union:'Students’ Union',gallery:'Students’ Union',mall:'Cannon Park Shopping Centre',vialli:"Vialli's"}[mode];
  if(roomName){
    if(mode==='vialli')S.hour=22;
    const gate=rooms.gates.find(g=>g.name===roomName);
    if(!gate)throw Error('Missing entrance for '+roomName);
    S.warp(gate,gate.yaw+Math.PI);S.nearDoor=gate;rooms.use(S);
    if(S.room!==gate.room)throw Error('Entry failed for '+roomName);
    if(mode==='gallery'){
      unionInterior.lift(1);
      S.p.yaw=S.yaw=S.room.yaw-Math.PI/2
    }
    S.update(.001)
  }
  if(mode==='drive'){
    S.enter(world.parked[0]);
    Object.assign(S.car,{running:true,fail:false,crank:0,lights:true})
  }
  const result={
    level,mode,model,ua:navigator.userAgent,screen:[innerWidth,innerHeight,devicePixelRatio],
    pixels:[gl.drawingBufferWidth,gl.drawingBufferHeight],
    heapBeforeMiB:mb(performance.memory?.usedJSHeapSize),
    heapPeakMiB:0,instanceBufferPeakMiB:0,callsMax:0,intervals:[],distance:0
  };
  // A separate, accelerated load test. Advance the production simulation in
  // 50 ms increments, drawing one frame per simulated second of the commute.
  // Long retention measured in render frames exaggerates streaming pressure.
  if(mode==='memory'){
    S.free=true;
    const legs=[],peaks={},checkpoints=[];
    let frames=0;
    function sample(name){
      const {bytes,movingBytes,movingMeshes,labels}=S.stats;
      const snapshot={staticMiB:mb(bytes),movingMiB:mb(movingBytes),movingMeshes,
        instancesMiB:mb(bytes+movingBytes),labels,heapMiB:mb(performance.memory?.usedJSHeapSize)};
      for(const [k,v] of Object.entries(snapshot)){
        if(!Number.isFinite(v))throw Error('Missing renderer measurement '+k);
        peaks[k]=Math.max(peaks[k]||0,v)
      }
      if(name)checkpoints.push({name,frame:frames,...snapshot})
    }
    sample('Start');
    for(const [origin,destination] of [['Parade','University Interchange'],['University Interchange','Pool Meadow']]){
      S.board(origin,destination);
      const c=S.passenger;
      if(!c)throw Error('No bus from '+origin);
      const start=c.s;
      let ticks=0,stop;
      while(S.passenger&&ticks<30000){
        for(let i=0;i<20&&S.passenger;i++){S.update(.05);ticks++}
        S.render();frames++;
        if(c.stopName&&c.stopName!==stop){stop=c.stopName;sample(stop)}
        else sample()
      }
      if(S.passenger||c.stopName!==destination)throw Error('Bus stalled before '+destination);
      legs.push({line:c.route,origin,destination,metres:Math.round(c.s-start),seconds:ticks/20})
    }
    // Let old cell buffers expire after arriving in Coventry.
    for(let i=0;i<160;i++){S.update(1/60);S.render();frames++;sample()}
    sample('Settled');
    if(gl.isContextLost()||gl.getError()||!S.$('fault').hidden)throw Error('Renderer fault');
    return send({level,mode,model,pixels:result.pixels,frames,legs,peaks,checkpoints})
  }
  let then,epoch,previous,origin,segment=-1;
  const duration=mode==='tour'?7300:2600;
  function observe(){
    const now=performance.now();
    if(now-start<550){requestAnimationFrame(observe);return}
    if(!epoch){
      epoch=then=now; previous=S.frames;origin={x:S.focus().x,z:S.focus().z};
      S.keys.add('KeyW');if(!roomName&&!night)S.keys.add('ShiftLeft');
    }else{
      if(S.frames!==previous+1)return send({failure:'Expected one game frame per animation callback'});
      result.intervals.push(+(now-then).toFixed(3)); then=now;previous=S.frames;
    }
    let elapsed=now-epoch;
    result.heapPeakMiB=Math.max(result.heapPeakMiB,mb(performance.memory?.usedJSHeapSize));
    result.instanceBufferPeakMiB=Math.max(result.instanceBufferPeakMiB,mb(S.stats.bytes));
    result.callsMax=Math.max(result.callsMax,S.stats.calls);
    if(roomName){
      if(S.room?.name!==roomName)return send({failure:'Lost the room on '+mode});
      if(mode==='gallery'&&S.p.y<3)return send({failure:'Left the gallery'});
      result.partsMax=Math.max(result.partsMax||0,S.stats.parts)
    }
    if(mode==='tour'){
      if(!result.stream)result.stream=[];
      const i=Math.floor(elapsed/1450);
      if(i!==segment&&i<4){
        segment=i;
        result.stream.push({i,at:result.intervals.length,bytes:S.stats.bytes,heap:mb(performance.memory?.usedJSHeapSize)});
        let place=['Royal Pump Rooms','Kenilworth','The Piazza','Broadgate'][i];
        const p=atlas.pois.find(q=>q.name===place);
        S.warp(p,i===2?-.7:Math.PI);
      }
    }
    if(elapsed<duration){requestAnimationFrame(observe);return}
    S.keys.clear();
    if(document.hidden||gl.isContextLost()||gl.getError()||!S.$('fault').hidden)return send({failure:'Window hidden or rendering failed'});
    result.distance=+Math.hypot(S.focus().x-origin.x,S.focus().z-origin.z).toFixed(2);
    if(mode==='tour')delete result.distance;
    if(roomName&&result.distance<(mode==='vialli'?3.2:7))return send({failure:'Interior route blocked after '+result.distance+' m'});
    if(night){
      if(!S.first||S.room||result.distance<7)return send({failure:'Interrupted night walk after '+result.distance+' m'});
      result.lightField=window.evening?.origin(S.view);
      if(!result.lightField?.[3])return send({failure:'Missing evening light field at '+night[0]})
    }
    if(mode!=='tour'&&result.distance<1)return send({failure:'No movement detected'});
    const frames=result.intervals.length, sorted=[...result.intervals].sort((a,b)=>a-b);
    const pct=p=>sorted[Math.ceil(p*frames)-1];
    Object.assign(result,{count:frames,durationMs:+elapsed.toFixed(1),fps:+(frames*1000/elapsed).toFixed(2),
      medianMs:pct(.5),p95Ms:pct(.95),worstMs:pct(1),over25:sorted.filter(t=>t>25).length,
      over40:sorted.filter(t=>t>40).length,heapEndMiB:mb(performance.memory?.usedJSHeapSize),instanceBufferEndMiB:mb(S.stats.bytes)});
    send(result);advance()
  }
  requestAnimationFrame(observe)
}
const page=path.join(work,'ray-track.html');
const original=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8');
const probe={letters:'atlas',storage:'storage'}[mode];
const extra=probe?'<script src="tools/'+probe+'-probe.js"></script>':'';
const html=original.replace('<head>','<head><base href="../">')
  .replace("<script>try{game.start()}catch(e){window.onerror(e.message,'Startup',0,0,e)}</script>",()=>extra+'<script>('+measure.toString()+')()</script>');
if(!html.includes('LBH_TRACK'))throw Error('Launcher changed. Check insertion point.');
fs.writeFileSync(page,html);
const url=pathToFileURL(page);
url.searchParams.set('walk',mode);url.searchParams.set('preset',single?1:0);
if(mode==='memory'||probe)url.searchParams.set('test',mode);
const chrome=spawn(exe,[
  '--headless','--user-data-dir='+path.join(work,'ray-profile'),
  '--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking','--disable-component-update',
  '--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
  '--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
  '--enable-precise-memory-info','--enable-logging=stderr','--window-size=1512,982','--force-device-scale-factor=2',
  '--hide-scrollbars',url.href
],{cwd:root,stdio:['ignore','ignore','pipe']});
const data=[];
let tail='',finished=false;
function done(message){
  if(finished)return;
  finished=true;
  clearTimeout(timer);
  if(message){console.error(message);process.exitCode=1}
  else{
    const file=path.join(work,'ray-'+mode+'.json');
    fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n');
    const note={memory:'Memory samples',letters:'Lettering samples',storage:'Storage inventory'}[mode]||'Frame intervals';
    console.log(note+' in '+path.relative(root,file))
  }
  if(chrome.exitCode===null)chrome.kill('SIGTERM')
}
const timeout=mode==='memory'?60:25;
const timer=setTimeout(()=>done('No complete sample after '+timeout+' s. '+tail.slice(-400)),timeout*1000);
chrome.on('error',e=>done(e.message));
chrome.on('exit',code=>{if(!finished)done('Chrome exited early ('+code+'). '+tail.slice(-500))});
chrome.stderr.setEncoding('utf8');
chrome.stderr.on('data',s=>{
  tail+=s;
  for(;;){
    const first=tail.indexOf(stem),end=tail.indexOf('END_TRACK',first);
    if(first<0||end<0)break;
    const raw=tail.slice(first+stem.length,end);
    tail=tail.slice(end+9);
    let result;
    try{result=JSON.parse(raw)}catch{return done('Unrecognised benchmark log '+raw.slice(0,120))}
    if(result.failure)return done(result.failure);
    data.push(result);
    const {intervals,images,...summary}=result;
    console.log(presets[result.level],JSON.stringify(summary));
    if(single||result.level===2)return done();
  }
  tail=tail.slice(-64000);
});
process.on('SIGINT',()=>done('Interrupted.'));
process.on('SIGTERM',()=>done('Terminated.'));
