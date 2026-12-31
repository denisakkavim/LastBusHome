// A two-launch offline journey. Exercise the title, controls and map in the game,
// rather than moving the player with warp(), mutating saves or calling room logic.
'use strict';
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..'), work=path.join(root,'.work','etta');
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(work,{recursive:true});
function journey(){
  const S=window.game,$=selector=>document.querySelector(selector);
  const fail=[],notes=[];
  let count=0;
  function expect(ok,label,got){
    count++;
    if(!ok)fail.push(label+(got==null?'':' → '+String(got)));
  }
  function check(ok,label,got){
    expect(ok,label,got);
    if(!ok)throw Error('Lost the player at '+label);
  }
  function step(n=1){
    for(let i=0;i<n&&!S.panel;i++)S.update(1/60);
  }
  function key(code,ticks=0){
    const send=kind=>(document.activeElement||document).dispatchEvent(new KeyboardEvent(kind,{code,key:code,bubbles:true,cancelable:true}));
    send('keydown');step(ticks);send('keyup');
  }
  function click(label,selector='button'){
    const b=[...document.querySelectorAll(selector)].find(e=>e.textContent.trim().startsWith(label));
    if(!b)throw Error('No '+label+' in '+selector);
    b.click();
  }
  function search(name){
    key('KeyM');key('Slash');
    const field=$('#search');
    check(field&&field===document.activeElement,'Map search focus for '+name,S.panel);
    field.value=name;field.dispatchEvent(new Event('input',{bubbles:true}));key('Enter');
    return $('#pin h2')?.textContent
  }
  function trip(name,selector){
    const first=search(name);
    if(!selector)expect(first===name,'First match for '+name,first);
    click(name,selector||'#results button');
    key('KeyF');step(2);
    check(!S.panel,'Fast travel to '+name,S.panel)
  }
  function route(name,selector){
    search(name);click(name,selector||'#results button');click('Set route','#pin button');
    check(S.goal?.name===name,'Route set to '+name,S.goal?.name)
  }
  function resume(){
    S.save();S.load();step(2)
  }
  const title='#openingList button', actions='#sheet .actions button';
  try{
    check(S.menu&&S.frames,'Title rendered');
    if(S.query.has('seedJourney')){
      check($('#openingList button')?.textContent==='New game','Fresh title');
      click('Settings',title);click('Sound',title);click('Back',title);
      key('Enter');check(!S.menu&&!S.free&&S.stage===0,'New game');
      const start={...S.p};key('KeyW',36);step(12);
      expect(world.dist(start,S.p)>1,'Walk from the opening position',world.dist(start,S.p));
      trip('Royal Pump Rooms');
      key('KeyS',260);step(12);
      const metres=world.dist(S.p,S.story.dest()),lastSteps=S.guide.directions();
      expect(metres>10&&metres<16&&lastSteps.includes('↑  '+Math.round(metres)+' m on foot'),
        'Short approach to Immy gets a direct distance and bearing',lastSteps);
      key('KeyW',246);step(12);
      key('Space',125);
      check(S.panel==='chapter','Record by the river',S.panel);
      key('ArrowDown');key('Enter');step();
      check(S.stage===1&&S.journal.length===1,'First answer');
      key('KeyJ');click('Free roam',actions);step();
      check(S.free&&!S.goal,'Switch to free roam');
      trip('The Benjamin Satchwell');
      key('KeyW',58);step(3);
      check(S.room?.name==='The Benjamin Satchwell','Walk across pub threshold',S.nearDoor?.name);
      S.render();key('KeyE');step(2);
      check(!S.room&&!S.blocked(S.p.x,S.p.z,.25,true),'Leave the pub');
      trip('My red Pixo');key('KeyE');step(80);
      check(S.car===world.parked[0]&&!S.car.running&&S.car.crank<=0,'Pixo first failed start',S.car?.crank);
      resume();
      check(S.car===world.parked[0]&&!S.car.running&&S.car.crank<=0,'Reload cannot start a failed engine');
      key('KeyI');step(74);check(S.car.running,'Pixo second start');
      const origin={...S.car};
      key('KeyW',90);S.render();
      expect(world.dist(origin,S.car)>1,'Pixo moved',world.dist(origin,S.car));
      key('Space',150);key('KeyE');step(3);
      check(!S.car&&!S.blocked(S.p.x,S.p.z,.25,true),'Park and leave the Pixo');
      route('Gibbet Hill','#results .stopRow');
      check(S.save(),'Save before process exit');
      localStorage.setItem('etta:expected',JSON.stringify({answer:S.journal[0].answer,volume:S.volume,p:S.p,parked:{x:world.parked[0].x,z:world.parked[0].z}}));
    }else{
      const before=JSON.parse(localStorage.getItem('etta:expected'));
      check(before&&$('#openingList button')?.textContent==='Continue','Continue offered');
      key('Enter');step(2);
      check(!S.menu&&S.free&&S.stage===1,'Continue in free roam');
      expect(S.volume===before.volume,'Volume survived process exit',S.volume);
      expect(S.journal[0]?.answer===before.answer,'Journal answer survived process exit');
      expect(world.dist(S.p,before.p)<.2,'Player position survived process exit');
      expect(world.dist(world.parked[0],before.parked)<.2,'Pixo position survived process exit');
      const chosen=bus.platforms.find(p=>p.name==='Gibbet Hill');
      expect(S.goal===chosen,'Continue restores Gibbet Hill stop',S.goal&&Math.round(world.dist(S.goal,chosen))+'m off');
      key('KeyJ');click('Resume story',actions);step();
      check(!S.free&&S.goal===S.story.dest(),'Resume story');
      route('Old Milverton Lane');
      const road={...S.goal};resume();
      expect(S.goal?.name===road.name&&world.dist(S.goal,road)<.1,'Restore street route',S.goal?.name);
      key('KeyM');click('Clear','#tools button');resume();
      expect(!S.goal,'Restore cleared route',S.goal?.name);
      trip('Parade','#results .stopRow');
      search('Gourmet Food Kitchen');click('Find bus','#pin button');step();
      expect(S.busGoal?.name==='Gourmet Food Kitchen','Find bus remembers the destination');
      route('The Library');key('KeyE');
      check(S.panel==='buses','Parade stop opens timetable');
      click('U1  ·  University Interchange',actions);
      step(120);check(S.passenger,'Ride U1');
      key('KeyE');step(3);check(!S.passenger&&S.nearStop?.name==='University Interchange','Alight on campus');
      expect(S.goal?.name==='The Library'&&!S.busGoal,'New route supersedes old bus destination',S.goal?.name);
      trip('Parade','#results .stopRow');
      search('Gourmet Food Kitchen');click('Find bus','#pin button');step();
      expect(S.guide.directions().includes('Board U1 to University Interchange'),'First boarding instruction');
      key('KeyE');click('U1  ·  University Interchange',actions);step(80);key('KeyE');step(3);
      expect(S.guide.directions().includes('Board 11 to Pool Meadow'),'Change buses on campus',S.guide.directions());
      resume();
      expect(S.guide.directions().includes('Board 11 to Pool Meadow'),'Continue between buses',S.guide.directions());
      key('KeyE');click('11  ·  Pool Meadow',actions);step(80);key('KeyE');step(3);
      check(S.nearStop?.name==='Pool Meadow'&&!S.busGoal&&S.goal?.name==='Gourmet Food Kitchen',
        'Resume walking route after the second bus',S.goal?.name);
      if(S.query.has('all')){
        const doors=atlas.pois.filter(p=>p.entry);
        for(const stop of bus.platforms){
          trip(stop.name,'#results .stopRow');key('KeyE');
          check(S.panel==='buses'&&S.nearStop===stop,'Open departures at '+stop.name,S.nearStop?.name);
          key('Escape');
        }
        for(const door of doors){
          trip(door.name,'#results .doorRow');key('KeyE');step(2);
          check(S.room&&S.gate.pin===door,'Map to interior of '+door.name,S.nearDoor?.name||S.gate?.name);
          key('KeyE');step(2);
          expect(!S.room&&!S.blocked(S.p.x,S.p.z,.25,true),'Outside '+door.name);
        }
        notes.push(doors.length+' mapped entrances, '+bus.platforms.length+' bus stops');
      }
      for(const name of ['The Copper Rooms','The Dirty Duck','Students’ Union','The Library','Sherbourne','Mathematical Sciences Building','Computer Science','Coventry Cathedral','Gourmet Food Kitchen']){
        trip(name,'#results .doorRow');
        check(S.nearDoor?.name===name,'Arrive at '+name,S.nearDoor?.name);
        key('KeyE');step(2);
        check(S.room&&S.gate.name===name,'Enter '+name,S.room?.name);
        if(['The Copper Rooms','Sherbourne','Coventry Cathedral'].includes(name))S.render();
        key('KeyE');step(2);
        expect(!S.room&&!S.blocked(S.p.x,S.p.z,.25,true),'Leave '+name);
      }
      const lookups={
        'The Copper Rooms':['Copper Rooms'],'The Dirty Duck':['The Dirty Duck'],
        'Students’ Union':['SU','The SU'],'Rootes':['Rootes'],'Mathematical Sciences Building':['New stats'],
        'The Benjamin Satchwell':['Wetherspoons'],"Vialli's":['Viallis'],
        'The Piazza':['University of Warwick','Warwick Uni','Warwick University','Central Campus','Campus'],
        'Royal Leamington Spa station':['Leamington Station','Train Station'],'Broadgate':['City Centre']
      };
      for(const [target,queries] of Object.entries(lookups)){
        for(const query of queries){
          const first=search(query);
          expect(first===target,'Search '+query,first);
          key('Escape');
        }
      }
      const position={...S.p},goal=S.goal;
      search('No such club zxyx');key('Enter');key('KeyF');step();
      expect(S.panel==='map'&&!$('#pin button')&&S.goal===goal&&!world.dist(position,S.p),
        'A failed search cannot confirm the previous destination');
      if(S.panel)key('Escape');
      key('KeyF');click('Take a delivery',actions);
      check(S.jobs.run==='Pool Meadow','Pick up lunch in FarGo');
      key('KeyM');click('Clear','#tools button');key('KeyM');click('Delivery','#shortcuts button');
      expect($('#pin h2')?.textContent==='Pool Meadow'&&!$('#pin button.travel'),'Recover paid route with no teleport');
      click('Set route','#pin button');
      expect(S.goal?.name===S.jobs.run,'Re-select delivery after Clear');
    }
    S.render();
    expect($('#fault').hidden,'Page errors',$('#fault').textContent);
    expect(S.renderer.gl.getError()===0,'WebGL errors');
  }catch(e){fail.push(e.stack)}
  document.body.dataset.experience=encodeURIComponent(JSON.stringify({count,fail,notes}));
}
const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8');
const instrument=html.replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
  .replace('try{game.start()}',()=>`if(game.query.has('seedJourney')){for(const k of ['millweir:lastbus:3:checks:restart','millweir:lastbus:3:checks:restart:options','etta:expected'])localStorage.removeItem(k)}window.runTests=${journey};try{game.start()}`);
if(!instrument.includes('window.runTests=function journey'))throw Error('Missing launcher hook');
const page=path.join(work,'experience.html');
fs.writeFileSync(page,instrument);
for(const mode of ['seedJourney','resumeJourney']){
  const result=spawnSync(chrome,['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions',
    '--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800',
    '--hide-scrollbars','--virtual-time-budget=1500','--screenshot='+path.join(work,mode+'.png'),'--dump-dom',pathToFileURL(page).href+'?test=1&'+mode+(process.argv.includes('--all')?'&all':'')],
    {encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024});
  if(result.error)throw result.error;
  const data=result.stdout.match(/data-experience="([^"]+)"/)?.[1];
  if(!data||result.status!==0)throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500)||'Browser exit '+result.signal);
  const {count,fail,notes}=JSON.parse(decodeURIComponent(data));
  console.log(mode,count,'checks',fail.length,'failures',...notes);
  if(fail.length){
    console.error(fail.join('\n'));process.exitCode=1;
    if(fail.some(item=>item.includes('Error:')))break
  }
}
