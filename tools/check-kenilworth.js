// Run with node tools/check-kenilworth.js on a Mac with Chrome. Uses an
// isolated file URL and a unique test-save key shared by two launches.
// Set the heading like a waypoint follower. Every metre after fast travel
// goes through the game's own walk, sprint, collision and room update.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','idris');
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
function checkCastle(resume){
  const S=window.game,done=[],gl=S.renderer.gl;
  const castle=rooms.all.find(a=>a.name==='Kenilworth Castle');
  function check(ok,label){
    if(!ok)throw Error(label+' at '+[S.p.x,S.p.z,S.spot?.title,S.panel].join(', '));
    done.push(label)
  }
  function frame(){
    if(S.panel)return;
    S.update(1/60);S.render();
    if(gl.getError()||!S.stats.parts)throw Error('Kenilworth render')
  }
  function key(code){
    document.dispatchEvent(new KeyboardEvent('keydown',{code,key:code.slice(-1),bubbles:true}));
    frame();document.dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}))
  }
  function click(text,scope='#sheet'){
    const button=[...document.querySelectorAll(scope+' button')].find(b=>b.textContent.includes(text));
    if(!button)throw Error('Missing button '+text+' at '+S.spot?.title);
    button.click();frame()
  }
  function go(x,z){
    const target=rooms.worldPoint(castle,x,z);
    S.keys.add('ShiftLeft');S.keys.add('KeyW');
    for(let i=0;i<600&&world.dist(target,S.p)>.14;i++){
      S.yaw=Math.atan2(target.x-S.p.x,S.p.z-target.z);S.update(1/60)
    }
    S.keys.clear();
    check(world.dist(target,S.p)<=.14,'reach '+x+','+z)
  }
  function record(){
    frame();key('KeyF');click('Record for Kit')
  }
  function listen(){
    frame();key('KeyF');click('Play the three sounds');
    check(document.querySelector('#sheet h1')?.textContent==='A postcard without a picture','playback card');
    check(document.querySelector('#sheet .passage')?.textContent.includes('washing up'),'fountain ending');
    click('Pocket the tape')
  }
  check(castle?.openAir&&castle.seamless,'outdoor site');
  if(!resume){
    key('KeyM');
    const field=S.$('search');field.value=castle.name;field.dispatchEvent(new Event('input'));
    click(castle.name,'#results');click('Fast travel','.directions');
    check(!S.panel&&!S.room&&world.dist(S.p,castle)<3,'map arrival')
  }else{
    check(!S.room&&world.dist(S.p,castle)<3,'restore outside gate');
    check(S.jobs.castlePostcard&&S.jobs.kenilworth.join(',')==='Spoon,Echo,Water','restore recording')
  }
  go(0,10.5);go(1.55,10.5);frame();
  check(S.room===castle,'walk through Mortimer’s Tower');
  if(!resume){
    key('KeyF');click('Go exploring');
    go(-18,13);go(-24,23.2);record();
    go(0,30);go(6,37);go(21.67,36.6);record();
    go(4,37);go(4,68.8);record();
    go(4,38);go(0,34);go(0,10.45);go(1.55,10.45);
    check(S.jobs.kenilworth.join(',')==='Spoon,Echo,Water','recording order')
  }
  listen();
  check(S.readSave()?.jobs?.castlePostcard,'saved');
  go(0,10.12);go(0,-1.7);frame();check(!S.room,'return to street');
  document.body.dataset.castle=done.length
}

fs.mkdirSync(work,{recursive:true});
const page=path.join(work,'castle.html'),html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8');
const address=pathToFileURL(page).href+'?test=1&save&castle='+Date.now();
for(const stage of ['record','resume']){
  const launcher=html.replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
    .replace('try{game.start()}',()=> 'window.runTests=()=>('+checkCastle+')('+(stage==='resume')+');try{game.start()}');
  if(!launcher.includes('window.runTests=()=>(function checkCastle'))throw Error('Missing launcher hook');
  fs.writeFileSync(page,launcher);
  const result=spawnSync(chrome,['--headless','--user-data-dir='+path.join(work,'castle-profile'),
    '--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking','--disable-component-update',
    '--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync','--disable-breakpad',
    '--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800',
    '--virtual-time-budget=1500','--dump-dom',address],{encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024});
  if(result.error)throw result.error;
  const checks=result.stdout.match(/data-castle="(\d+)"/)?.[1];
  if(result.status!==0||!checks||!result.stdout.includes('id="fault" hidden'))
    throw Error(stage+' '+(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-400)||result.signal));
  console.log('Kenilworth',stage,checks,'checks passed')
}
