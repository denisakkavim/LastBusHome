// A two-launch, offline Maths Pond regression. Run with node tools/check-splash.js
// or pass a project-relative test launcher. Uses a disposable project-local profile.
'use strict';
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','beauregard');
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const launcher=fs.realpathSync(path.resolve(root,process.argv[2]||'Last Bus Home.html'));
if(!launcher.startsWith(root+path.sep))throw Error('Choose a launcher inside this project');
fs.mkdirSync(work,{recursive:true});

function splash(){
  const S=window.game,grid=atlas.academic,player=S.p;
  const polygon=atlas.water.find(w=>w.name==='Maths Pond').points;
  const notes=[],query=selector=>document.querySelector(selector);
  const uv=(p=player)=>grid.toLocal(p.x,p.z).map(m=>m.toFixed(2)).join(',');
  let count=0,error;
  function check(ok,name){
    if(!ok)throw Error(name+' at '+uv()+'  y='+player.y.toFixed(2)+'  message='+S.message+'  panel='+S.panel);
    count++;
  }
  // Independent of the game's collision exception and player state.
  function inside({x,z}){
    let wet=false;
    for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
      const [a,b]=polygon[i],[c,d]=polygon[j];
      if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)wet=!wet;
    }
    return wet;
  }
  function send(type,code){
    (document.activeElement||document).dispatchEvent(new KeyboardEvent(type,{code,key:code,cancelable:true,bubbles:true}));
  }
  function step(n=1,until){
    for(let i=0;i<n&&!S.panel&&!until?.();i++)S.update(1/60);
  }
  function press(code,n=0,until){
    send('keydown',code);step(n,until);send('keyup',code);
  }
  function travel(name){
    press('KeyM');press('Slash');
    const search=query('#search');
    check(search&&search===document.activeElement,'Search focused');
    search.value=name;search.dispatchEvent(new Event('input',{bubbles:true}));press('Enter');
    const place=[...document.querySelectorAll('#results button')].find(b=>b.textContent.trim().startsWith(name));
    check(place,'Search for '+name);
    place.click();press('KeyF');step(3);
    const target=atlas.pois.find(p=>p.name===name);
    check(!S.panel&&!S.wading&&world.dist(player,target)<10,'Arrive dry at '+name);
  }
  function render(){
    S.render();
    check(query('#fault').hidden,'Game page error');
    check(S.renderer.gl.getError()===0,'WebGL error');
  }
  function dry(label){
    check(!S.wading&&!inside(player)&&!S.blocked(player.x,player.z,.25,true),label);
    check(Math.abs(player.y-world.surface(player.x,player.z))<.13&&!player.air&&!player.jump,'Standing on dry ground');
  }
  function leap(){
    const old={...player},dips=S.jobs.dips||0;
    render();
    check(/W.*Space/i.test(query('#prompt').textContent),'Jump hint on bank');
    send('keydown','KeyW');press('Space',14);
    check(player.air>.15,'Leaves bank');
    step(41);send('keyup','KeyW');step(6);
    check(S.wading&&inside(player),'Entered pond');
    check(player.y<-.18,'Feet underwater');
    check(S.jobs.dips===dips+1,'One dip per landing');
    check(world.blocked(player.x,player.z,.25)&&S.blocked(player.x,player.z,.85,false),'Water remains solid for traffic');
    notes.push(uv(old)+' → '+uv()+' depth '+(-player.y).toFixed(2));
    render();
    check(/E.*climb/i.test(query('#prompt').textContent),'Climb hint while wading');
    check(S.view.y>.5&&(S.first?world.dist(player,S.view)<.1:world.dist(player,S.view)>2),'Camera clear of water');
  }
  function sprint30(){
    // Repeat on larger simulation steps, the case most likely to skip
    // straight through a narrow edge. Frame pacing itself is not measured.
    const tick=n=>{for(let i=0;i<n;i++)S.update(1/30)};
    send('keydown','ShiftLeft');send('keydown','KeyW');tick(12);
    dry('Sprint stays on the bank');
    press('Space');tick(10);
    check(player.air>.1&&inside(player),'Sprint over lip at 30 Hz');
    check(S.save(),'Save can run while airborne');
    const midAir=S.readSave();
    check(midAir&&!midAir.recovered&&!inside(midAir.p)&&world.dist(midAir.p,player)<9,'Safe position while airborne');
    tick(18);send('keyup','KeyW');send('keyup','ShiftLeft');tick(4);
    check(S.wading&&inside(player),'Wet landing at 30 Hz');
    S.load();step(3);
    dry('Loading in place clears wading');
    check(world.dist(midAir.p,player)<.1,'Loaded position matches save');
  }
  function lawn(){
    // The repeat fixture faces the opposite bank from the travel arrival.
    const [x,z]=grid.point(-35,63);
    S.warp({x,z},grid.yaw+Math.PI);step(3);
    press('KeyW',82);step(3);
    dry('Ordinary approach blocked at lawn');
  }
  try{
    const fresh=S.query.has('seedJourney');
    check(S.menu&&S.frames>0,'Title rendered');
    check(query('#openingList button')?.textContent===(fresh?'New game':'Continue'),'Title option');
    press('Enter');step(3);
    check(!S.menu&&!S.free&&S.stage===0,'Story active');
    if(fresh){
      travel('Royal Pump Rooms');
      press('Space',30);
      check(S.canRecord&&S.take>.4&&!player.air&&!player.jump,'Space records at the story cue');
      step(2);
      travel('Maths Pond');
      const arrival={...player};
      press('KeyW',84);step(3);
      check(world.dist(player,arrival)>1.4,'Walked up to the bank');
      dry('No accidental walk into pond');
      check(!S.first,'Default third person');
      press('Space',60);
      dry('Stationary jump lands on bank');
      leap();
      const splash={...player};
      // The optional episode restores the exact player pose from memory.
      // Test it in the water as well as on a pavement.
      function choose(label){
        const b=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent.includes(label));
        check(b,'Select '+label);b.click()
      }
      press('KeyB');choose('Sherbourne');choose('Go to');step(4);
      check(S.episode&&!S.wading&&!player.pondKit,'Episode player dry');
      press('Escape');choose('Return');step(4);render();
      check(!S.episode&&S.wading&&inside(player)&&world.dist(player,splash)<.1,'Resume a wade');
      check(Number.isFinite(player.pondKit?.balance)&&S.jobs.dips===1,'Keep the existing dip');
      press('Space',9);
      check(S.wading&&!player.jump&&!player.air&&S.jobs.dips===1,'No mid-water double jump');
      send('keydown','KeyW');step(30);
      check(S.wading&&world.dist(splash,player)>.15&&world.dist(splash,player)<1.4,'Slower wading');
      press('KeyE');step(210,()=>!S.wading);send('keyup','KeyW');step(35);
      dry('Climb out using E');
      press('KeyV');lawn();
      check(S.first,'First person');
      leap();
      press('KeyW',540,()=>!S.wading);step(45);
      dry('Walk up the far bank');
      check(grid.toLocal(player.x,player.z)[1]>71,'Crossed to the other side');
      lawn();sprint30();
      lawn();leap();travel('Royal Pump Rooms');
      dry('Fast travel cancels wading');
      check(!player.pondKit,'Warp leaves dry clothes');
      lawn();leap();
      check(S.save(),'Save mid-pond');
      const record=S.readSave();
      check(record&&!record.recovered&&!inside(record.p)&&!world.blocked(record.p.x,record.p.z,.25),'Safe saved position');
      check(world.dist(record.p,player)<9,'Save near pond');
      localStorage.setItem('beauregard:bank',JSON.stringify(record.p));
      notes.push('saved '+uv(record.p));
    }else{
      const bank=JSON.parse(localStorage.getItem('beauregard:bank'));
      dry('Continue on the bank');
      check(!player.pondKit,'No wet clothes after Continue');
      check(bank&&world.dist(player,bank)<.1,'Continued from saved location');
      check(S.first,'Camera restored');
      check(S.jobs.dips===4,'Last saved dip count restored');
      press('KeyS',30);step(12);
      check(world.dist(bank,player)>.45,'Controls still work after Continue');
      dry('Free to leave the bank');
      notes.push('continued '+uv(bank)+' → '+uv());
    }
    render();
  }catch(e){error=e.stack}
  document.body.dataset.splash=encodeURIComponent(JSON.stringify({count,notes,error}));
}

const url=pathToFileURL(launcher),page=path.join(work,'splash.html');
let html=fs.readFileSync(launcher,'utf8');
const base=html.match(/<base href="([^"]*)">/);
if(base)html=html.replace(base[0],'<base href="'+new URL(base[1],url).href+'">');
else html=html.replace('<head>','<head><base href="'+new URL('.',url).href+'">');
html=html.replace('try{game.start()}',()=>`if(game.query.has('seedJourney'))for(const key of ['millweir:lastbus:3:checks:restart','millweir:lastbus:3:checks:restart:options','beauregard:bank'])localStorage.removeItem(key);window.runTests=${splash};try{game.start()}`);
if(!html.includes('window.runTests=function splash'))throw Error('Missing launcher hook');
fs.writeFileSync(page,html);
for(const mode of ['seedJourney','resumeJourney']){
  const result=spawnSync(chrome,['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions',
    '--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
    '--window-size=1280,800','--virtual-time-budget=1500','--dump-dom',pathToFileURL(page).href+'?test=1&'+mode],
    {encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024});
  if(result.error)throw result.error;
  const data=result.stdout.match(/data-splash="([^"]+)"/)?.[1];
  if(!data||result.status!==0)throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500)||'Browser exit '+result.signal);
  const {count,notes,error}=JSON.parse(decodeURIComponent(data));
  console.log(mode,count,'checks',...notes);
  if(error){console.error(error);process.exitCode=1;break}
}
