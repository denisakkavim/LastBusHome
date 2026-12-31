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
  function send(kind,code){
    (document.activeElement||document).dispatchEvent(new KeyboardEvent(kind,{code,key:code,bubbles:true,cancelable:true}));
  }
  function key(code,ticks=0,until){
    send('keydown',code);
    for(let i=0;i<ticks&&!S.panel&&!until?.();i++)step();
    send('keyup',code);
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
  // Sprint along the same graph the route book uses. Steer through canvas
  // deltas, never write player coordinates or advance the quest ourselves.
  function sprint(target){
    const path=[...world.route(S.p,target,false),target],canvas=$('#screen');
    // A vehicle waiting for Jo to clear a crossing can straddle a waypoint.
    // Try small deviations on either side before taking a step into its flank.
    let flank=0;
    function steer(point){
      const direct=Math.atan2(point.x-S.p.x,S.p.z-point.z),reach=Math.min(2.6,world.dist(point,S.p));
      for(let i=0;i<=22;i++){
        const turn=flank?flank*(i<=11?i:11-i):(i%2?-1:1)*Math.ceil(i/2);
        const angle=direct+turn*Math.PI/12;
        // The controller tests X and Z independently before committing the step.
        const step=(S.p.speed+(6.45-S.p.speed)*14/30)/30;
        const x=S.p.x+step*Math.sin(angle),z=S.p.z-step*Math.cos(angle);
        if(S.blocked(x,S.p.z,.25,true)||S.blocked(x,z,.25,true))continue;
        let clear=true;
        for(let j=1;j<=8;j++){
          const d=j*reach/8;
          if(S.blocked(S.p.x+d*Math.sin(angle),S.p.z-d*Math.cos(angle),.25,true)){clear=false;break}
        }
        if(clear){flank=Math.sign(turn);return angle}
      }
      return direct
    }
    send('keydown','ShiftLeft');send('keydown','KeyW');
    try{
      for(const point of path){
        const radius=point===target ? .24 : 1.25;
        let remaining=Math.ceil(30*(world.dist(point,S.p)/5+5));
        while(world.dist(point,S.p)>radius&&remaining-->0&&!S.panel){
          const yaw=steer(point);
          for(let i=0;i<6;i++){
            const angle=Math.atan2(Math.sin(yaw-S.yaw),Math.cos(yaw-S.yaw));
            if(Math.abs(angle)<.002)break;
            const movementX=Math.round(angle/(.00345*(S.sensitivity||1)));
            canvas.dispatchEvent(new PointerEvent('pointermove',{movementX}))
          }
          S.update(1/30)
        }
        if(world.dist(point,S.p)>radius){
          const near=[...bus.cars,...S.local,...cast.traffic].filter(o=>world.dist(o,S.p)<8);
          notes.push('Blocked at '+S.p.x+','+S.p.z+' speed '+S.p.speed+' room '+S.room?.name+' keys '+[...S.keys]+' blocked '+S.blocked(S.p.x,S.p.z,.25,true));
          for(const v of near)notes.push([v.type,v.x,v.z,v.yaw,v.speed,cast.size(v.type),rooms.local(v,S.p)]);
        }
        check(world.dist(point,S.p)<=radius,'On foot to '+target.name+' via '+point.x+','+point.z,
          S.p.x.toFixed(1)+','+S.p.z.toFixed(1))
      }
    }finally{send('keyup','KeyW');send('keyup','ShiftLeft')}
    step(8);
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
      if(S.query.has('south')){
        const home='Jo’s house',hunt=()=>S.jobs.letting;
        trip(home,'#results .doorRow');
        key('KeyE');step(2);key('KeyF');click('House hunt',actions);click('Start the clock',actions);
        const started=S.time;
        check(hunt()?.scene===1&&S.goal?.name==='Tara & Co StudentHomes','Start the hunt at the hall board');
        key('KeyE');step(2);
        sprint(S.goal);S.render();key('KeyF');click('Four. Find a fourth',actions);
        check(hunt().scene===2&&S.goal?.name==='Charlotte Street','Read the windows in Clemens Street');
        resume();
        check(hunt().scene===2&&S.goal?.name==='Charlotte Street','Reload in the middle of the hunt');
        sprint(S.goal);S.render();key('KeyF');click('Let Bea host',actions);
        check(hunt().scene===3&&S.goal?.name===home,'Find the board in Charlotte Street');
        sprint(S.goal);S.render();
        check(S.nearDoor?.name===home,'Return to Lower Avenue');
        key('KeyE');step(2);key('KeyF');click('House hunt',actions);click('Read your ending',actions);
        check(hunt().result==='dusk'&&S.time-started<240,'Get back before the deadline');
        notes.push('House hunt in '+Math.round(S.time-started)+' simulated seconds');
        key('Escape');resume();
        check(hunt().result==='dusk'&&S.nearDoor?.name===home,'Outcome survives reload at front door');
        key('KeyE');step(2);
        const beforeWalk={room:S.room,gate:S.gate,p:{...S.p},time:S.time,stage:S.stage,goal:S.goal};
        key('KeyB');click('One year later',actions);click('Go to Sherbourne',actions);step(45);
        check(S.episode&&!S.room&&!S.save(),'Leave the house for the separate Sherbourne episode');
        key('KeyM');click('Return to 2018',actions);step(2);
        check(!S.episode&&S.room===beforeWalk.room&&S.gate===beforeWalk.gate&&
          world.dist(S.p,beforeWalk.p)<.01&&Math.abs(S.time-beforeWalk.time)<.1&&S.stage===beforeWalk.stage&&
          S.goal===beforeWalk.goal&&hunt().result==='dusk','Return to the same room and clock after interruption');
        key('KeyE');step(2);
        check(S.nearDoor?.name===home&&!S.room,'Leave the restored room');
      }
      if(S.query.has('story')){
        for(let chapter=2;chapter<=9;chapter++){
          const destination=S.story.dest();
          key('KeyM');click('Story','#shortcuts button');
          check($('#pin h2')?.textContent===destination.name,'Story shortcut for chapter '+chapter);
          key('KeyF');step(2);
          check(!S.panel&&!S.room&&S.story.here(),'Reach chapter '+chapter+' outside '+destination.name);
          if(S.canRecord)key('Space',125);else key('KeyF');
          check(S.panel==='chapter','Open chapter '+chapter,S.panel);
          if(document.querySelectorAll(actions).length>1)key('ArrowDown');
          key('Enter');step(2);
          check(S.stage===chapter&&S.journal.at(-1)?.name===destination.name,'Journal for chapter '+chapter);
        }
        check(S.panel==='final'&&S.journal.length===9,'Complete the broadcast');
        const lines=()=>S.journal.map(j=>j.answer+' '+j.page).join('\n');
        const edit=lines();
        click('Keep exploring',actions);
        resume();
        check(S.stage===9&&S.free&&lines()===edit,'Restore the finished story and chosen answers');
        key('KeyJ');click('Play the edit',actions);step();
        check(!S.panel,'Play the edit from the field book');
      }
      if(S.query.has('all')){
        const doors=atlas.pois.filter(p=>p.entry);
        for(const stop of bus.platforms){
          trip(stop.name,'#results .stopRow');key('KeyE');
          check(S.panel==='buses'&&S.nearStop===stop,'Open departures at '+stop.name,S.nearStop?.name);
          key('Escape');
        }
        for(const door of doors){
          trip(door.name,'#results .doorRow');
          key('KeyW',75,()=>S.room);step(2);
          expect(S.room&&S.gate.pin===door,'Walk into '+door.name,S.nearDoor?.name||S.gate?.name);
          if(S.room){
            key('KeyS',75,()=>!S.room);step(2);
            check(!S.room&&S.nearDoor?.pin===door,'Walk back out of '+door.name,S.nearDoor?.name);
          }
          key('KeyE');step(2);
          check(S.room&&S.gate.pin===door,'Map to interior of '+door.name,S.nearDoor?.name||S.gate?.name);
          key('KeyE');step(2);
          expect(!S.room&&!S.blocked(S.p.x,S.p.z,.25,true),'Outside '+door.name);
          key('KeyE');step(2);
          check(S.gate?.pin===door,'Re-enter '+door.name);
          resume();
          expect(!S.room&&S.nearDoor?.pin===door&&!S.blocked(S.p.x,S.p.z,.25,true),
            'Saved interior returns to the right entrance for '+door.name,S.nearDoor?.name);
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
        'Computer Science':['cs','dcs','comp sci'],'Mathematics':['maths','zeeman'],
        'Maths Pond':['maths pond','zeeman pond','academic square pond'],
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
          if(['Computer Science','Mathematics','Maths Pond'].includes(target)){
            key('KeyF');step(2);
            expect(!S.panel&&(target==='Maths Pond'?S.near?.name:S.nearDoor?.name)===target,
              'Travel to '+query,S.near?.name);
          }else key('Escape');
        }
      }
      trip('Gourmet Food Kitchen','#results .doorRow');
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
const flags=['all','south','story'].filter(f=>process.argv.includes('--'+f)).map(f=>'&'+f).join('');
for(const mode of ['seedJourney','resumeJourney']){
  const result=spawnSync(chrome,['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions',
    '--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800',
    '--hide-scrollbars','--virtual-time-budget=1500','--screenshot='+path.join(work,mode+'.png'),'--dump-dom',pathToFileURL(page).href+'?test=1&'+mode+flags],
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
