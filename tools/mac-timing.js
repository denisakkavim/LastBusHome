// Run from a source checkout with Node. Nothing in this file ships in the app.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const args=process.argv.slice(2),[mode,scene='doors',quality='1',revision='work']=args;
if(!['smoke','linked','visible'].includes(mode)||!['doors','walk','u1'].includes(scene)||
   !/^[012]$/.test(quality)||!/^(work|HEAD|[0-9a-f]{7,40})$/.test(revision)||args.length>(mode==='smoke'?1:4)){
  console.log('node tools/mac-timing.js smoke\nnode tools/mac-timing.js linked|visible [doors|walk|u1] [0|1|2] [work|HEAD|commit]');
  process.exit(mode==='--help'?0:2)
}
const root=path.resolve(__dirname,'..'),dir=path.join(root,'.work','timings');
fs.mkdirSync(dir,{recursive:true});
const stage=fs.mkdtempSync(path.join(dir,'test-'));
const env={...process.env,TMPDIR:stage,CLANG_MODULE_CACHE_PATH:path.join(dir,'cache'),GIT_NO_LAZY_FETCH:'1'};
const invoke=(cmd,args,cwd=stage)=>execFileSync(cmd,args,{
  cwd,env,encoding:'utf8',timeout:60000,maxBuffer:32*1024*1024,stdio:['ignore','pipe','inherit']
});
console.log('Test folder',path.relative(root,stage));
fs.mkdirSync(path.join(stage,'.work/mac'),{recursive:true});
if(mode==='smoke'){
  // Use the existing signed player. A single frame is enough to pass.
  const binary=path.join(root,'Last Bus Home.app/Contents/MacOS/LastBusHome');
  const text=invoke(binary,['--self-test','live']);
  fs.writeFileSync(path.join(stage,'smoke.txt'),text);
  console.log(text.trim(),'\nStartup only. No frame pacing measured.');
  process.exit(0)
}
const ref=revision==='work'?null:invoke('git',['rev-parse','--verify',revision+'^{commit}'],root).trim();
const read=file=>ref?invoke('git',['show',ref+':'+file],root):fs.readFileSync(path.join(root,file),'utf8');
const app=path.join(stage,'Timing.app'),contents=path.join(app,'Contents'),resources=path.join(contents,'Resources');
const binary=path.join(contents,'MacOS','LastBusHome');
const write=(name,s)=>{fs.mkdirSync(path.dirname(name),{recursive:true});fs.writeFileSync(name,s)};
const config={mode,scene,quality:+quality,source:ref||'working tree'};
const launcher='Last Bus Home.html',html=read(launcher);
for(const m of html.matchAll(/(?:href|src)="(game\/[\w.-]+\.(?:css|js)|tools\/lens\.js)"/g))write(path.join(resources,m[1]),read(m[1]));
const boot=/<script>try\{game\.start\(\)\}catch[^<]+<\/script>/;
if(!boot.test(html))throw Error('Unexpected launcher. No test started.');
write(path.join(resources,launcher),html.replace(boot,()=>'<script>game.audio.unlock=()=>false;window.runTiming=()=>('+measure+')('+JSON.stringify(config)+')</script>'));
write(path.join(contents,'Info.plist'),read('native/Info.plist')
  .replace('studio.millweir.LastBusHome','studio.millweir.LastBusHome.Timing')
  .replaceAll('Last Bus Home</string>','Timing</string>'));
write(path.join(stage,'main.m'),read('native/main.m'));
write(path.join(stage,'timing.m'),fs.readFileSync(path.join(__dirname,'mac-timing.m')));
fs.mkdirSync(path.dirname(binary),{recursive:true});
invoke('clang',['-O2','-fobjc-arc','-arch','arm64','-mmacosx-version-min=14','-framework','Cocoa',
  '-framework','QuartzCore','-framework','WebKit','-framework','UniformTypeIdentifiers','timing.m','-o',binary]);
invoke('codesign',['--sign','-','--timestamp=none',app]);
invoke('codesign',['--verify','--strict','--deep',app]);
console.log(config);
if(mode==='visible')console.log('Click the title bar of the Timing window in the next 15 seconds. Leave it visible and focused without operating the game.');
const data=JSON.parse(invoke(binary,['--self-test','live',mode]));
write(path.join(stage,'timing.json'),JSON.stringify(data)+'\n');
const nearest=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.ceil(a.length*p)-1];
const number=n=>+n.toFixed(2);
console.log('CSS width, height, DPR',data.size,'raster',data.raster,'busy ticks incl. warmup',data.busyTicksIncludingWarmup);
console.table(data.samples.map(({name,rows,elapsed})=>{
  const gaps=rows.map(r=>r[0]),work=rows.map(r=>r[1]);
  return {name,n:rows.length,seconds:number(elapsed/1000),submissionsPerSecond:number(1000*rows.length/elapsed),
    p50:nearest(gaps,.5),p95:nearest(gaps,.95),max:Math.max(...gaps),workP95:nearest(work,.95),
    peakMiB:number(Math.max(...rows.map(r=>r[3]))/1048576)}
}));
console.log(mode==='visible'?'Foreground WebKit callback times.':'Screen clock into WebKit. Ordinary page callbacks were not used.',
  'Intervals and game work in ms. Displayed frame rate remains unmeasured.');

// This function travels with the private test page. Use the real loop,
// preserve browser timestamps in visible mode, and never synthesise clicks.
function measure(options){
  const S=game,now=()=>performance.now(),{mode,scene,quality}=options;
  const send=data=>window.webkit.messageHandlers.timing.postMessage(data);
  const linked=mode==='linked',raw=requestAnimationFrame.bind(window);
  const report={...options,ua:navigator.userAgent,size:[innerWidth,innerHeight,devicePixelRatio],
    hidden:document.hidden,columns:['entryMs','workMs','timestampMs','instancesBytes','labels','draws'],samples:[]};
  const doors=[['Leamington',-156.03646,198.03963,Math.PI+.32],['Coventry',1367.375,-5468.4,Math.PI],
    ['Cannon Park',-715.994115,-5010.329427,Math.PI/2]];
  const expected=['Royal Leamington Spa station','Coventry railway station','Cannon Park Shopping Centre'];
  const stops=scene==='doors'?doors:[[scene]];
  const delay=1400,run=scene==='doors'?5000:scene==='walk'?14000:18000;
  let current,callback,started,previous,stampBefore,warm,finished=false;
  const fail=e=>{if(!finished){finished=true;send({error:String(e?.message||e)})}};
  addEventListener('error',e=>fail(e.message));
  if(!linked)document.addEventListener('visibilitychange',()=>{if(document.hidden)fail('Page hidden during test')});
  function next(){
    const [name,x,z,yaw]=stops.shift();
    current={name,rows:[]};report.samples.push(current);
    if(scene==='doors'){
      S.warp({x,z},yaw);
      Object.assign(S,{hour:15,rain:.18,rainTarget:.18,first:true,pitch:.02});
      current.camera=[x,z,yaw]
    }else if(scene==='u1'){
      S.board('Parade','University Interchange');
      const bus=S.passenger,at=bus.s;
      for(let j=0;bus.s-at<4500&&j<25000&&S.passenger;j++)S.update(.05);
      if(!S.passenger||bus.s-at<4500)throw Error('Could not reach campus approach');
      S.hour=17.4;S.yaw=bus.yaw
    }
    started=0;warm=now()
  }
  function frame(draw,timestamp){
    if(finished)return;
    try{
      if((!linked&&document.hidden)||S.panel||S.menu||innerWidth!==report.size[0]||innerHeight!==report.size[1]||
         devicePixelRatio!==report.size[2])throw Error('Page hidden, interrupted or resized');
      const t=now(),n=S.frames;
      if(current.camera)S.yaw=current.camera[2]+.14*Math.sin((t-warm)*.0016);
      draw(timestamp);
      const end=now(),p=S.stats;
      if(n+1!==S.frames)throw Error('Game loop skipped');
      if(t-warm<delay)return;
      if(!started){
        started=previous=t;stampBefore=timestamp;
        if(scene==='walk')S.keys.add('KeyW');
        if(current.camera){
          const image=S.renderer.atlasImage;
          report.foyer=window.foyerAtlas?[image?.naturalWidth||0,image?.naturalHeight||0]:null;
          if(report.foyer&&report.foyer.join('x')!=='1280x1920')throw Error('Door artwork failed to decode');
          current.gate=S.nearDoor?.name;
          if(current.gate!==expected[report.samples.length-1])throw Error('Entrance moved beyond the test camera');
        }
        current.from=[S.focus().x,S.focus().z];
        return
      }
      current.rows.push([t-previous,end-t,timestamp-stampBefore,p.bytes+p.movingBytes,p.labels,p.calls]);
      previous=t;stampBefore=timestamp;
      if(t-started<run)return;
      current.elapsed=t-started;current.to=[S.focus().x,S.focus().z];
      const gl=S.renderer.gl;
      if(gl.getError()||gl.isContextLost()||!S.$('fault').hidden)throw Error('Rendering fault');
      if(current.rows.length<4||!current.camera&&Math.hypot(...current.from.map((v,i)=>v-current.to[i]))<10)
        throw Error('Too few samples or no movement');
      if(stops.length){next();return}
      report.raster=[gl.drawingBufferWidth,gl.drawingBufferHeight];
      finished=true;send(report)
    }catch(e){fail(e)}
  }
  window.stepTiming=()=>{const draw=callback;callback=null;if(draw)frame(draw,now())};
  window.requestAnimationFrame=fn=>{
    if(fn.name!=='loop')return raw(fn);
    if(!linked)return raw(t=>frame(fn,t));
    callback=fn;return 0
  };
  S.title.open=()=>{};S.load=S.autosave=()=>{};S.save=()=>false;
  Object.assign(S,{volume:0,detail:quality,free:true,adaptive:false,limit:false,autoRain:false,hour:17.4,rain:.84,rainTarget:.84});
  S.start();next()
}
