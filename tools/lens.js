window.runTests=function capture(){
  const S=game,q=S.query;
  let pair=q.get('view')?.split(',').map(Number);
  if(pair){
    // This one-shot lens stops on frame two. Wait for the asynchronous
    // glass upload here only. Ordinary play keeps drawing while it decodes.
    const image=S.renderer.atlasImage
    if(image&&!image.complete){
      image.addEventListener('load',capture,{once:true})
      image.addEventListener('error',capture,{once:true})
      return
    }
    document.body.dataset.foyer=image?.naturalWidth?'ready':'degraded'
    let [x,z,yaw,pitch,hour,rain,first,detail]=pair;
    S.warp({x,z},yaw);S.pitch=pitch;S.hour=hour;S.rain=rain;S.autoRain=false;S.rainTarget=rain;S.first=!!first;S.detail=detail??1;
    S.update(.001);S.render()
  }
  if(q.has('clean'))document.getElementById('hud').hidden=true;
  const gl=S.renderer.gl;
  document.body.dataset.check=JSON.stringify({...S.stats,error:gl.getError(),frame:S.frames,foyer:document.body.dataset.foyer});
}
if(game.query.has('smoke')){
  const capture=runTests;
  window.runTests=()=>{
    let S=game,pass=[],step=(n,key)=>{if(key)S.keys.add(key);for(let i=0;i<n;i++)S.update(1/60);S.keys.clear()};
    function assert(ok,label){if(!ok)throw Error('Check failed: '+label);pass.push(label)}
    assert(S.frames===1&&S.stats.parts>1000,'startup');
    step(58,'KeyW');assert(S.p.z>atlas.start.z+2&&S.nearCar===world.parked[0],'walk to Pixo');
    S.use();assert(S.car?.type==='pixo','enter');
    step(70);assert(!S.car.running,'cold click');
    S.startEngine();step(70);assert(S.car.running,'retry');
    step(88,'KeyW');assert(S.car.speed>2&&S.car.z>atlas.pixo.z+2,'drive');
    step(60,'Space');assert(Math.abs(S.car.speed)<.1,'brake');
    S.exit();assert(!S.car,'exit');
    let to=atlas.pois.find(p=>p.name==='The Piazza');
    S.navigate(to);assert(S.path.length>10,'routing');
    S.warp(to);step(3);S.render();assert(S.stats.parts>1000,'campus');
    S.warp(atlas.pois.find(p=>p.name==='Broadgate'));step(5);S.render();assert(S.stats.parts>1000,'city');
    S.board(bus.platforms.find(p=>p.name==='Pool Meadow'),'University Interchange');
    assert(S.passenger?.boarded,'boarding');step(120);S.use();assert(!S.passenger&&world.dist(S.p,to)<200,'alight');
    S.ui.map();assert(S.panel==='map','map');S.ui.close();S.render();capture();
    document.body.dataset.result=pass.join(' | ')
  }
}
// Approach a real, paused Parade walker. Angle the line between the
// statue and the parked bicycle so a hard obstacle cannot stop the car.
if(game.query.has('impactWalker')){
  const capture=runTests;
  window.runTests=()=>{
    const S=game,c=world.parked[0],dt=1/60;
    const p=cast.people.find(o=>o.e.road.name==='The Parade'&&o.rest>2&&world.dist(c,o)<15);
    if(!p)throw Error('Missing paused Parade walker near the Pixo');
    p.rest=10;
    const yaw=Math.PI-.26,dx=Math.sin(yaw),dz=-Math.cos(yaw);
    const start={x:p.x,z:p.z},along=()=>(c.x-start.x)*dx+(c.z-start.z)*dz;
    Object.assign(c,{x:p.x-5.5*dx,z:p.z-5.5*dz,yaw});
    S.enter(c);
    for(let i=0;i<140;i++){
      if(i===70)S.startEngine();
      S.update(dt)
    }
    if(!c.running)throw Error('Pixo failed to start');
    // The same fixed kerbside camera for each phase of the encounter.
    const stage=S.query.get('impactWalker');
    function still(label){
      S.portrait={x:start.x-4.6,y:5.3,z:start.z+.92,yaw:1.57,pitch:-.76,fov:1.01};
      S.render();capture();
      document.body.dataset.result='Parade walker · '+label
    }
    if(stage==='approach')return still(stage);
    let hit;
    S.key({code:'KeyW',preventDefault(){}});
    for(let i=0;i<180&&along()<2.5;i++){
      const previous=c.speed;
      S.update(dt);
      if(c.brake||c.speed<=previous)throw Error('Unexpected braking on the Parade at step '+i);
      const active=cast.fallen(p);
      if(hit&&active!==hit)throw Error('Repeated or lost contact under power');
      if(active&&!hit){
        hit=active;
        const gap=-along()-cast.size(c.type)[1]/2;
        if(gap<.16||gap>.36||hit.speed<3)throw Error('Unexpected first contact at gap '+gap);
      }
      if(stage==='fall'&&hit&&hit.age>=hit.land*.55)return still(stage);
    }
    S.keys.delete('KeyW');
    if(!hit||along()<2.5)throw Error('Pixo did not pass the impact point');
    S.key({code:'Space',preventDefault(){}});
    for(let i=0;i<120&&c.speed>0;i++)S.update(dt);
    S.keys.delete('Space');
    if(c.speed!==0||along()<4||!c.brake)throw Error('Handbrake failed beyond the walker');
    if(cast.fallen(p)!==hit||!(hit.age>=hit.land&&hit.age<hit.rise&&world.dist(hit,start)>.1))
      throw Error('Missing grounded reaction on the Parade');
    if(S.walkerHits!==1)throw Error('Unexpected contact count '+S.walkerHits);
    if(stage==='down')return still(stage);
    for(let i=0;i<900&&cast.fallen(p);i++){
      S.update(dt);
      if(stage==='rise'&&hit.age>=(hit.rise+hit.stand)/2)return still(stage);
    }
    if(cast.fallen(p)||!cast.people.includes(p)||!Number.isFinite(p.x+p.z))
      throw Error('Parade walker failed to recover');
    still('impact at '+hit.speed.toFixed(2)+' m/s · stopped '+along().toFixed(2)+' m beyond · recovered')
  }
}
if(game.query.has('audio')){
  const initial=runTests;
  window.runTests=async()=>{
    initial();
    const offline=new OfflineAudioContext(1,48000*3,48000);
    game.audio.unlock(offline);game.audio.update(.02);game.audio.start(true);game.audio.snippet('water');
    const samples=(await offline.startRendering()).getChannelData(0);
    const rms=Math.sqrt(samples.reduce((t,s)=>t+s*s,0)/samples.length);
    const peak=samples.reduce((t,s)=>Math.max(t,Math.abs(s)),0);
    document.body.dataset.result='audio '+samples.length+' samples, rms '+rms+' peak '+peak;
    if(!(rms>0&&peak<1))throw Error('audio range')
  }
}
if(game.query.has('story')){
  const initial=runTests;
  window.runTests=()=>{
    let S=game,results=[];
    for(let branch of [0,1]){
      S.stage=0;S.journal=[];S.choices={};S.story.resume();
      for(let i=0;i<9;i++){
        const q=S.story.dest();
        if(!q)throw Error('Missing story place at '+i);
        S.warp(q);
        S.update(.02);
        if(S.story.current().clip){
          S.keys.add('Space');for(let j=0;j<119&&!S.panel;j++)S.update(1/60);S.keys.clear()
        }else S.story.interact();
        if(S.panel!=='chapter')throw Error('No chapter at '+q.name);
        if(i===+S.query.get('stop')&&S.query.has('stop')){initial();return}
        let buttons=document.querySelectorAll('#sheet button');(buttons[branch]||buttons[0]).click();
        if(S.stage!==i+1)throw Error('Scene did not advance')
      }
      if(S.panel!=='final'||S.journal.length!==9)throw Error('No ending');
      results.push(S.journal.length+' scenes: '+JSON.stringify(S.choices));S.ui.close()
    }
    initial();document.body.dataset.result='Story '+results.join(' / ')
  }
}
if(game.query.has('save')){
  const initial=runTests;
  window.runTests=()=>{
    const S=game;
    S.stage=4;S.journal=[];S.choices={rent:1};S.hour=18.45;S.jobs.pay=27;S.enter(world.parked[0]);
    S.car.z+=1;const value=S.car.z;
    if(!S.save())throw Error('Local save failed');
    S.stage=0;S.jobs={};S.choices={};S.hour=8;S.car=null;
    S.load();
    if(S.stage!==4||S.journal.length!==4||S.hour!==18.45||S.jobs.pay!==27||S.car?.z!==value||S.journal[3].name!=="Kelsey's")throw Error('Save read failed');
    // Simulate loading a pre-rebuild save. A new footprint now covers the
    // old pavement. We must still be able to choose Continue and keep the tape.
    const old=atlas.pois.find(o=>o.name==='Mathematics');
    // The previous run saved first-person. Exercise V from the same
    // starting view each time, even with a reused browser profile.
    S.walkView=false;
    S.warp(old,1.2);
    S.key(new KeyboardEvent('keydown',{code:'KeyV'}));S.keys.clear();
    if(!S.first||!S.save())throw Error('Pre-rebuild save failed');
    S.key(new KeyboardEvent('keydown',{code:'KeyV'}));S.keys.clear();
    world.addBlock(old.x,old.z,13,13,0);
    if(!S.readSave()?.recovered)throw Error('Save lost after map revision');
    S.stage=0;S.jobs={};S.load();
    if(!S.first||S.stage!==4||S.jobs.pay!==27||S.car||world.dist(S.p,old)>150||world.blocked(S.p.x,S.p.z,.4))throw Error('Map relocation failed');
    if(!S.save()||S.readSave()?.recovered)throw Error('Repeated save relocation');
    initial();document.body.dataset.result='car, clock, rent choice, pay, scene and journal restored · resumed beside a changed footprint'
  }
}
if(game.query.has('map')){
  const initial=runTests;
  window.runTests=()=>{
    initial();game.ui.map();let search=document.querySelector('#search');
    if(game.query.get('map')){
      search.value=game.query.get('map');search.oninput();document.querySelector('#results button').click()
    }
  }
}
if(game.query.has('bench')){
  const initial=runTests;
  window.runTests=()=>{
    const S=game,gl=S.renderer.gl,t=[],n=Number(S.query.get('bench'))||60;
    const ext=gl.getExtension('WEBGL_debug_renderer_info');
    let pixel=new Uint8Array(4),now;
    const gpu=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);
    S.detail=Number(S.query.get('quality')??1);
    S.keys.add('KeyW');
    const start=performance.now();
    for(let j=0;j<n+4;j++){
      now=performance.now();
      S.update(1/30);S.render();
      gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
      if(j>=4)t.push(performance.now()-now)
    }
    t.sort((a,b)=>a-b);
    initial();
    document.body.dataset.result=JSON.stringify({gpu,frames:n,width:gl.drawingBufferWidth,height:gl.drawingBufferHeight,median:t[Math.floor(n*.5)],p95:t[Math.floor(n*.95)],avg:t.reduce((a,b)=>a+b)/n,heap:performance.memory?.usedJSHeapSize});
  }
}
if(game.query.has('room')||game.query.has('interiors')){
  const capture=runTests;
  window.runTests=()=>{
    const S=game,q=S.query;
    const step=n=>{for(let i=0;i<n;i++)S.update(1/60)};
    let done=[];
    for(let g of rooms.gates){
      if(q.has('room')&&!g.name.toLowerCase().includes(q.get('room').toLowerCase()))continue;
      S.warp(rooms.worldPoint(g,0,-1.9),g.yaw+Math.PI);S.autoRain=false;S.rainTarget=S.rain=.94;step(1);
      if(!S.nearDoor)throw Error('Unmarked entrance '+g.name);
      const first=q.has('room')?!q.has('third'):done.length%2===1;
      S.first=first;
      if(q.has('room'))S.use();else{S.keys.add('KeyW');step(51);S.keys.clear()}
      if(S.room!==g.room)throw Error('Outside '+g.name+' '+JSON.stringify(S.p));
      if(S.first!==first)throw Error('Door changed view entering '+g.name);
      let a=g.room;
      if(q.has('room')){
        const [u,v,yaw,pitch]=(q.get('at')||'').split(',').map(Number);
        if(q.has('at')){Object.assign(S.p,rooms.worldPoint(a,u,v),{y:a.floor(u,v)});S.yaw=a.yaw+(yaw??Math.PI);S.pitch=pitch??-.08}
        if(a.walkDeck&&q.has('up')){unionInterior.select(1);S.p.y=4.62}
        if(q.has('hour'))S.hour=Number(q.get('hour'));
        S.detail=2;step(3);S.render();capture();return
      }
      S.render();
      if(!S.stats.parts||!a.openAir&&S.view.rain||S.renderer.gl.getError())throw Error('Failed scene '+a.name);
      S.key(new KeyboardEvent('keydown',{code:'KeyV'}));S.keys.clear();
      if(S.first===first)throw Error('Indoor V ignored at '+g.name);
      S.yaw=g.back??a.yaw;S.keys.add('KeyW');step(65);S.keys.clear();
      if(S.room)throw Error('No exit '+a.name);
      if(S.first===first)throw Error('Door reset view leaving '+g.name);
      done.push(g.name)
    }
    if(!done.length)throw Error('No matching room');
    S.render();capture();document.body.dataset.result=done.length+' passages · '+done.join(' | ')
  }
}
// One continuous session. All travel uses the same controls as a player.
// No warp, direct story advancement, fixture car, mocked bus, or stub storage.
if(game.query.has('journey')){
 const capture=runTests;
 window.runTests=()=>{
  const S=game,passes=[],gl=S.renderer.gl;
  const check=(ok,msg)=>{if(!ok)throw Error('Journey: '+msg+' after '+passes.join(', '));passes.push(msg)};
  const press=(code,held=1)=>{
    document.dispatchEvent(new KeyboardEvent('keydown',{code,key:code.slice(-1),bubbles:true}));
    tick(held);document.dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}))
  };
  function tick(n=1){for(let i=0;i<n&&!S.panel;i++)S.update(1/60);if(!S.panel){S.render();if(gl.getError())throw Error('Journey GL fault')}}
  function button(label,scope='#sheet'){
    const all=[...document.querySelectorAll(scope+' button')];
    const b=all.find(b=>b.textContent===label)||all.find(b=>b.textContent.includes(label));
    if(!b)throw Error('No button '+label+' in '+scope+' / '+all.map(b=>b.textContent).join(', ').slice(0,270));
    b.click();tick()
  }
  function travel(term,label){
    press('KeyM');
    let field=S.$('search');field.value=term;field.dispatchEvent(new Event('input'));
    button(label,'#results');button('Fast travel','.directions');
    check(!S.panel&&!S.car&&!S.passenger&&!S.room,'travel '+term)
  }
  check(S.frames===1&&S.stats.parts>1000,'launch');
  let yaw=S.yaw;
  S.$('screen').dispatchEvent(new PointerEvent('pointermove',{movementX:22,movementY:1}));
  check(S.yaw>yaw,'free look');press('KeyQ');
  press('KeyW',57);press('KeyE',74);check(S.car&&!S.car.running,'Pixo click');
  press('KeyF');check(S.panel==='souvenir'&&S.$('sheet').textContent.includes('071628'),'glovebox');
  button('Shut the glovebox')
  press('KeyI',70);press('KeyW',82);check(S.car.speed>2,'drive');
  press('KeyF');check(!S.panel,'wait for a safe stop')
  press('Space',75);press('KeyF')
  check(S.panel==='souvenir'&&S.jobs.pixoLog?.miles>0,'record miles')
  button('Reset trip counter')
  const distance=S.jobs.pixoLog.miles
  check(S.jobs.pixoLog.zero===distance,'reset only trip')
  button('Shut the glovebox')
  press('KeyE');check(!S.car,'brake and exit');
  travel('Pump Rooms','Royal Pump Rooms');press('Space',125);
  check(S.panel==='chapter','field recording');press('Digit2');
  check(S.stage===1&&S.choices.mop===1,'story choice');
  travel('Wetherspoons','Benjamin Satchwell');press('KeyW',55);
  check(S.room?.seamless,'pub on foot');press('KeyE');check(!S.room,'return to street');
  travel('Parade','ParadeBus stop');if(!S.nearStop)throw Error('Not on platform');
  press('KeyE');button('University Interchange');check(S.passenger?.boarded,'U1');
  press('KeyV',65);press('KeyE');check(!S.passenger&&S.p.z< -4100,'alight');
  travel('Students','Union');press('KeyE');check(S.room?.name.includes('Union'),'SU');
  press('KeyR');press('KeyT');tick(120);check(S.rain>.45&&S.view.rain===0,'inside during rain');
  const hour=S.hour;check(S.save(),'save indoors');
  travel('Broadgate','Broadgate');check(S.p.x>900&&S.p.z< -5000&&S.view.rain>.45,'wet Coventry');
  press('KeyT');S.load();tick();
  check(Math.abs(S.hour-hour)<.01&&S.p.x< -900&&S.nearDoor&&S.journal.length===1&&S.choices.mop===1,'restore at entrance');
  travel('Pixo','red Pixo');check(S.nearCar===world.parked[0],'return to moved car');
  check(S.jobs.pixoLog.zero===distance&&S.jobs.pixoLog.miles===distance,'skip bus mileage');
  capture();document.body.dataset.result=passes.join(' → ')
 }
}
if(game.query.has('pool')){const c=runTests;window.runTests=()=>{game.activities.check();c()}}
if(game.query.has('seedJourney')||game.query.has('resumeJourney')){
 const initial=runTests;
 window.runTests=()=>{
   const S=game,seed=S.query.has('seedJourney');
   if(!S.menu||S.save())throw Error('Unprotected title screen');
   function button(label){
     const b=[...document.querySelectorAll('#opening button')].find(el=>el.textContent===label);
     if(!b)throw Error('Missing option '+label);b.click()
   }
   if(seed){
     button('New game');if(S.menu)button('Replace save');
     S.fastTravel(atlas.pois.find(o=>o.name==='Sherbourne'));S.update(.016);S.use();
     if(S.room?.name!=='Sherbourne')throw Error('Not in flat');
     S.hour=20.73;S.jobs.pay=27;
     if(!S.save())throw Error('Write failed');
     S.render()
   }else{
     button('Continue');
     if(S.menu||S.jobs.pay!==27||S.nearDoor?.name!=='Sherbourne'||Math.abs(S.hour-20.73)>.01)throw Error('Restart lost position or progress');
     S.clearCheck()
   }
   initial();document.body.dataset.result=seed?'New game → Sherbourne → saved':'Continue → Sherbourne position, clock and pay restored'
 }
}
if(game.query.has('photo')){const c=runTests;window.runTests=()=>{game.darkroom.check();c()}}
if(game.query.has('orders')){const c=runTests;window.runTests=()=>{game.orders.check();c()}}
if(game.query.has('rail')){
  const initial=runTests;
  window.runTests=()=>{
    const S=game,labels=['Leamington Spa','Kenilworth','Coventry'];
    const names=['Royal Leamington Spa station','Kenilworth railway station','Coventry railway station'];
    const pins=names.map(name=>atlas.pois.find(p=>p.name===name));
    const check=(ok,why)=>{if(!ok)throw Error('Rail test · '+why)};
    function platform(from){
      check(S.fastTravel(pins[from]),'approach '+names[from]);S.update(.016);S.use();
      check(S.room?.name===names[from],'enter '+names[from]);
      S.keys.add('KeyW');
      for(let i=0;!S.spot&&i<760;i++)S.update(1/60);
      S.keys.clear();check(S.spot,'walk to platform');S.render()
    }
    const buttons=()=>[...S.$('sheet').querySelectorAll('button')];
    function book(to){
      S.key({code:'KeyF'});
      const b=buttons().find(b=>b.textContent.includes(labels[to]));
      check(b,'ticket for '+names[to]);b.click()
    }
    // The game's main loop is off in test mode. Advance only the ride's
    // scheduled frames, then restore the browser clock before returning.
    const browserRAF=window.requestAnimationFrame;
    let step;
    try{
      window.requestAnimationFrame=fn=>{step=fn};
      platform(0);S.jobs.run={};book(1);
      check(!S.panel&&S.room?.name===names[0],'delivery must block rail');delete S.jobs.run;
      book(2);check(S.panel==='railway','board');
      S.key({code:'Escape'});step(performance.now()+200);
      check(!S.panel&&S.room?.name===names[0]&&!S.jobs.rail,'escape midway');
      for(let [a,b] of [[0,1],[1,2],[2,0],[0,2],[2,1],[1,0]]){
        platform(a);const h=S.hour,stage=S.stage;
        book(b);check(S.panel==='railway','boarding');
        const now=performance.now();step(now+125);
        check(S.$('railCall').textContent.includes(labels[a+Math.sign(b-a)]),'next stop');
        buttons()[1].click();step(now+250);
        check(!S.renderer.gl.getError(),'window render');
        buttons()[0].click();S.update(.016);S.render();
        check(!S.panel&&!S.room&&S.nearDoor?.name===names[b],'exit at '+names[b]);
        check(Math.abs(S.hour-h-8*Math.abs(a-b)/60)<.004&&S.stage===stage,'elapsed time and story')
      }
      check(S.jobs.rail===6,'ride counter')
    }finally{window.requestAnimationFrame=browserRAF}
    initial();document.body.dataset.result='3 station walks · 6 routes · delivery lock · cancel · window swap · skip · arrival · clock'
  }
}
// Jo's kitchen and the house hunt. Test-save namespace only.
if(game.test&&game.query.has('houseCheck')){
  const initial=runTests;
  window.runTests=()=>{
    const S=game,pass=[],home='Jo’s house';
    const step=()=>{S.update(.016);S.keys.clear()};
    function ok(x,t){if(!x)throw Error('House check · '+t);pass.push(t)}
    function click(tag){
      const buttons=[...document.querySelectorAll('#sheet button')];
      const b=buttons.find(o=>o.textContent.includes(tag));
      if(!b)throw Error('No '+tag+' from '+buttons.map(o=>o.textContent).join(' • '));
      b.click()
    }
    function key(code){S.key({code:'Key'+code,preventDefault(){}});S.keys.clear()}
    function visit(tag){
      S.fastTravel(atlas.pois.find(o=>o.name===tag));step();
      if(S.near?.name!==tag)throw Error('Missing '+tag)
    }
    function enter(){
      key('E');step();
      if(S.room?.name!==home||!S.spot?.title.startsWith('Six'))throw Error('Front door or noticeboard')
    }
    // Jo uses the ordinary movement and collision update throughout the house.
    function walk(x,z){
      const p=rooms.worldPoint(S.room,x,z);
      for(let i=0;i<250;i++){
        if(world.dist(p,S.p)<.07)return;
        S.yaw=Math.atan2(p.x-S.p.x,S.p.z-p.z);S.keys.add('KeyW');step()
      }
      throw Error('Obstruction at '+JSON.stringify(rooms.local(S.room,S.p))+' towards '+x+','+z)
    }
    function at(x,z,label){
      walk(x,z);
      if(!S.spot?.title.startsWith(label))throw Error('Found '+S.spot?.title+' expected '+label);
      key('F')
    }
    function through(){walk(.133,1.715);walk(.133,6.816)}
    function fridge(){at(1.465,6.785,'Fridge')}
    function hob(){at(-1.42,7.704,'Hob')}
    function table(){at(-1.118,9.52,'Kitchen')}
    S.jobs={};
    if(S.query.has('payday')){
      const phase=S.query.get('payday')
      const finish=()=>{S.render();ok(S.renderer.gl.getError()===0,'Draw');initial();document.body.dataset.result=pass.join(' / ')}
      key('J');click('Home  ·');click('Route home')
      ok(S.goal?.name===home,'Find Lower Avenue')
      key('B');click('Home  ·');click('Fast travel');step()
      enter();through();walk(-1.42,7.704);table()
      ok(!S.$('sheet').textContent.includes('Spend £9'),'No unearned spend')
      click('Get up')
      visit("Vialli's");key('F');click('Take a delivery')
      ok(S.jobs.run==='Victoria Park','Take paid shift')
      for(const p of [...S.path,S.goal]){
        let i=0
        while(S.jobs.run&&world.dist(S.p,p)>.15&&i++<2800){
          S.yaw=Math.atan2(p.x-S.p.x,S.p.z-p.z)
          S.keys.add('KeyW');S.update(1/30)
        }
        S.keys.clear();step()
        if(i>=2800)throw Error('Food stuck at '+JSON.stringify([S.p.x,S.p.z,p.x,p.z]))
        if(!S.jobs.run)break
      }
      ok(S.jobs.pay===9&&!S.jobs.run,'Paid on foot')
      key('B');click('Home  ·');click('Fast travel');step()
      enter();through();walk(-1.42,7.704);table()
      if(phase==='offer')return finish()
      click('Spend £9');ok(S.jobs.house.takeaway===1,'Buy once')
      if(phase==='meal')return finish()
      click('Let me think');ok(S.save(),'Save receipt')
      S.load();step();ok(S.jobs.house.takeaway===1&&S.jobs.pay===9&&!S.room,'Restore order')
      enter();through();walk(-1.42,7.704);table()
      click('Finish the note');click('Look for the Pixo')
      ok(S.jobs.house.takeaway===4,'Leave directions')
      if(phase==='reply')return finish()
      click('Leave it under');table()
      ok(!S.$('sheet').textContent.includes('Spend £9'),'No second charge')
      click('Read the receipt');click('Leave it under')
      walk(-1.42,7.704);walk(.133,6.816);fridge();click('Bread');hob();click('Toasties');table()
      click('Pass the pan');click('Wash up')
      ok(S.readSave()?.jobs.house.takeaway===4&&S.jobs.house.recipes===1,'Kept family recipe')
      return finish()
    }
    key('M');
    const field=S.$('search');
    for(const [query,label] of [['21 Clemens Street','Tara & Co StudentHomes'],['StudentHomes','Tara & Co StudentHomes'],['Lower Avenue',home]]){
      field.value=query;field.dispatchEvent(new Event('input'));
      ok([...document.querySelectorAll('#results .doorRow')].some(b=>b.textContent.includes(label)),'map '+query)
    }
    S.ui.close();visit(home);enter();
    at(-1.367,1.672,'Ring');click('Close binder');
    at(-1.236,2.427,'Sleep');click('Morning');ok(S.hour===8,'nap');
    S.jobs.run='Victoria Park';S.jobs.left=200;
    at(-1.236,2.427,'Sleep');click('Get up');ok(S.hour<8.1,'delivery guarded');S.jobs.run=null;
    through();
    for(const [ingredient,method,end] of [['Bread','Toasties','Keep a portion'],['Red lentils','Soup','Pass the pan'],['Potatoes','Bubble','Keep a portion']]){
      fridge();click(ingredient);hob();click(method);
      if(ingredient==='Bread'){
        ok(S.save(),'save at hob');S.jobs.house={};S.load();step();
        ok(S.jobs.house.ready&&!S.room,'reload outside');enter();through();walk(-1.42,7.704)
      }
      table();click(end);click('Wash up');walk(-1.42,7.704)
    }
    ok(S.jobs.house.saved===2&&S.jobs.house.recipes===7,'three correct requests');
    walk(.133,6.816);walk(.133,1.715);
    at(-1.367,1.672,'Ring');click('Play the home recording');
    through();hob();click('Make a brew');ok(S.jobs.house.teas===1,'tea');
    fridge();click('Potatoes');hob();click('Mash');table();click('Pass the pan');click('Wash up');
    ok(S.jobs.house.plates===4,'different dish');
    function start(){
      key('B');click('House hunt');click(S.jobs.letting?'Record another':'Start the clock');
      if(S.jobs.letting.scene!==1)throw Error('Start the clock')
    }
    for(const [a,b,result] of [['Four','Take the show','shift'],['Two','Take the single','split'],['Four','Let Bea','dusk'],['Two','Turn both','rebel']]){
      start();visit('Tara & Co StudentHomes');
      if(result==='shift'){
        key('E');step();
        ok(S.room?.name==='Tara & Co StudentHomes','studio set');
        at(0,3.25,'Desk bell');click('Record sound');
        at(2.663,3.26,'Photocopier');click('Record sound');
        at(-3.26,3.55,'Key board');click('Record sound');
        at(0,3.25,'Desk bell');click('Play the three cues');
        ok(S.jobs.foley.join('')==='012','prop recording order');
        key('F');click('House hunt')
      }else key('F');
      click(a+'.');
      if(result==='shift'){
        ok(S.save(),'save at Tara');S.jobs.letting={};S.load();step();
        ok(S.jobs.letting.scene===2&&S.jobs.letting.route==='four'&&S.jobs.foley.length===3,'load at Tara')
      }
      visit('Charlotte Street');key('F');click(b);
      visit(home);enter();key('F');click('House hunt');click('Read your ending');click('Leave it');
      ok(S.jobs.letting.result===result,result)
    }
    start();S.time+=241;key('B');click('House hunt');ok(S.jobs.letting.result==='late','deadline');
    S.ui.close();key('E');step();ok(!S.room,'exit');
    S.render();initial();document.body.dataset.result=pass.join(' | ')
  }
}
if(game.query.has('after')){
  const capture=runTests;
  window.runTests=()=>{
    const S=game,q=S.query,goal=S.goal,before={...S.p},record=S.stage;
    const tap=code=>S.key({code,preventDefault(){}});
    const check=(x,t)=>{if(!x)throw Error('Sherbourne / '+t);results.push(t)};
    let results=[];
    const button=t=>{
      const b=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent.includes(t));
      check(b,t);b.click()
    };
    const step=n=>{for(let i=0;i<n;i++)S.update(1/60);S.render()};
    const walk=(x,z)=>{
      S.yaw=Math.atan2(x-S.p.x,S.p.z-z);S.keys.add('ShiftLeft');S.keys.add('KeyW');
      for(let i=0;i<2800&&Math.hypot(S.p.x-x,S.p.z-z)>.16;i++)S.update(1/60);
      S.keys.clear();step(1);
      check(Math.hypot(S.p.x-x,S.p.z-z)<.2,'walk '+x+' '+z+' via '+S.p.x.toFixed(2)+' '+S.p.z.toFixed(2))
    };
    tap('KeyB');button('Sherbourne');button('Go to');step(30);
    check(S.episode&&!S.save()&&S.hour>21,'start with save protected');
    if(q.get('after')==='view')return capture();
    tap('Escape');button('Return');check(!S.episode&&S.goal===goal&&S.stage===record&&world.dist(S.p,before)<.1,'cancel');
    tap('KeyB');button('Sherbourne');button('Go to');step(3);tap('KeyF');button('phone');
    const follow=()=>{
      const route=world.route(S.p,S.goal,false);
      check(route.length>1,'route to '+S.goal.name);
      for(const node of route.slice(1))walk(node.x,node.z)
    };
    if(atlas.courts)follow();else walk(-1517,-4509);
    tap('KeyF');button('number');
    if(atlas.courts)follow();else{walk(-1478,-4513);walk(-1414,-4497);walk(-1394,-4478)}
    if(q.get('after')==='lake')return capture();
    tap('KeyF');button('kettle');
    check(!S.episode&&S.goal===goal&&S.stage===record&&world.dist(S.p,before)<.1&&S.hour<16,'return');
    check(S.jobs.sherbourne.kept==='tea'&&S.jobs.sherbourne.message==='call','decisions');
    document.body.dataset.result=results.join(' · ');capture()
  }
}
// In a paused test the initial browser viewport may grow to the capture
// size after the query completes. Redraw at the new aspect without ticking.
if(game.test){
  let width=innerWidth,height=innerHeight;
  window.addEventListener('resize',()=>{
    if(!game.frames||width===innerWidth&&height===innerHeight)return;
    width=innerWidth;height=innerHeight;game.render()
  })
}

if(game.query.has('cabDesk')){
  const capture=runTests;
  window.runTests=()=>{
    dispatch();
    document.body.dataset.result=document.body.dataset.dispatch+' cab checks';
    capture()
  };
  function dispatch(){
    const S=game,$=q=>document.querySelector(q),stage=S.query.get('cabDesk')
    let n=0
    function check(ok,text){
      if(!ok)throw Error(text+' at '+S.p.x+', '+S.p.z+' / '+S.panel+' / '+S.hire.trip?.phase)
      n++
    }
    function tap(code){
      const target=document.activeElement||document
      for(const type of ['keydown','keyup'])target.dispatchEvent(new KeyboardEvent(type,{key:code,code,bubbles:true,cancelable:true}))
    }
    function search(q){
      tap('Slash')
      const field=$('#search')
      field.value=q;field.dispatchEvent(new Event('input',{bubbles:true}));tap('Enter')
    }
    function step(count=1){
      for(let i=0;i<count;i++)S.update(1/30)
      S.render()
    }
    function done(){
      check(S.renderer.gl.getError()===0,'WebGL error')
      document.body.dataset.dispatch=n
    }
    // The previous dispatch exercise ends on a simulated paid shift.
    // It must not disable the quote controls on the next isolated run.
    if(S.jobs.run){S.jobs.run=null;S.jobs.left=0;S.navigate(S.story.dest())}
    const original=S.goal,stop='The Piazza'
    tap('KeyM');search(stop)
    check(S.panel==='map'&&$('#pin h2').textContent===stop&&$('#pin .callCab'),'Meter & Meteor appears on a selected map pin')
    tap('KeyH')
    check(S.panel==='cab'&&$('.mmAccount')&&$('.mmPlate'),'Quote appears')
    const plate=$('.mmPlate').textContent
    check($('.mmAccount').textContent.includes('£'),'Price displayed')
    if(stage==='quote')return done()
    tap('Escape')
    check(!S.hire.trip&&S.goal===original,'Reading the quote should leave the route alone')
    tap('KeyM');search('The Parade');$('#pin .callCab').click()
    check($('.paper h1').textContent==='No car booked','Same-street trip rejected')
    tap('Enter');check(S.panel==='map','Return to the map for another destination')
    search(stop);$('#pin .callCab').click();tap('Enter');step(4)
    check(S.hire.trip?.phase==='coming'&&$('#dispatch .mmPlate'),'Car en route')
    check($('#dispatch .mmPlate').textContent===plate,'Plate matches the quote')
    tap('KeyH');check(S.panel==='cab','Review booking')
    tap('ArrowDown');tap('Enter');step(2)
    check(!S.hire.trip&&!$('#dispatch')&&S.goal===original,'Cancel via arrow keys, restore prior goal')
    tap('KeyM');search(stop);tap('KeyH');tap('Enter');step()
    const t=S.hire.trip
    check(t&&t.plate===plate,'Rebook')
    // Turn the camera towards the pickup, then move through the ordinary
    // collision code over the Parade. Never teleport the player or the cab.
    S.yaw=Math.atan2(t.pickup.x-S.p.x,S.p.z-t.pickup.z)
    S.keys.add('KeyW')
    for(let i=0;i<390&&world.dist(t.pickup,S.p)>1;i++)S.update(1/30)
    S.keys.clear()
    check(world.dist(t.pickup,S.p)<3.7,'Reach pickup on foot')
    for(let i=0;i<2200&&t.phase!=='waiting';i++)S.update(1/30)
    check(S.hire.trip?.phase==='waiting','Car arrives')
    S.yaw=Math.atan2(t.car.x-S.p.x,S.p.z-t.car.z)
    step(4)
    check($('#prompt').textContent.includes('Get in')&&$('#dispatch').textContent.includes('Waiting'),'Pickup prompt')
    if(stage==='pickup')return done()
    tap('KeyE');step(70)
    check(S.focus()===t.car&&S.hire.riding&&$('#prompt').textContent.includes('Skip')&&$('.mmProgress i'),'Get in')
    if(stage==='ride')return done()
    tap('KeyM')
    check($('#pin small').textContent.includes('by cab')&&$('#pin p').textContent.includes(t.drop.street),'Map uses hired route')
    tap('Escape')
    tap('KeyV');step(16)
    check(S.first&&S.view.interior,'Switch to the passenger seat')
    if(stage==='inside')return done()
    tap('KeyH');check(S.panel==='cab'&&$('.paper h1').textContent===stop,'En-route fare slip')
    tap('Escape');tap('KeyE');step()
    check(S.hire.trip===null&&S.goal?.name===stop&&!$('#dispatch'),'Skip and retain route to the door')
    check(!world.blocked(S.p.x,S.p.z,.25)&&world.dist(S.p,t.drop)<7,'Arrive on the kerb')
    check(S.readSave()?.jobs.cabStop===stop,'Saved last booking')
    S.navigate(null);S.render()
    tap('KeyH');check(S.panel==='cab'&&$('.paper h1').textContent==='Where to?','H without a pin')
    tap('Escape');tap('KeyM');search('houndsbrooke');tap('KeyH')
    check(S.panel==='map'&&!$('#pin .callCab'),'Do not book after empty results')
    tap('Escape');S.jobs.run='Victoria Park';tap('KeyM');search(stop)
    check(!$('#pin .callCab'),'Timed shift blocks new bookings')
    tap('Escape');done()
  }
}
// Start from fast travel. All motion after arrival uses ordinary walking,
// including both doors and the stairs. Test saves are URL-isolated.
if(game.query.has('theatres')||game.query.has('aisle')){
  const capture=runTests
  window.runTests=()=>{
    const S=game,g=rooms.gates.find(g=>g.name==='Mathematics'),a=g.room,passed=[]
    function check(ok,what){
      if(!ok)throw Error(what+' after '+passed.join(' / ')+' at '+JSON.stringify(rooms.local(a,S.p)))
      passed.push(what)
    }
    function tick(n=1){for(let i=0;i<n;i++)S.update(1/30)}
    function frame(){
      S.render()
      if(S.renderer.gl.getError())throw Error('Theatre rendering failed')
    }
    function tap(code){
      for(let type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,{code,key:code.slice(-1),bubbles:true}))
    }
    function walk(x,z){
      const to=rooms.worldPoint(a,x,z)
      S.keys.add('KeyW')
      for(let i=0;i<380&&world.dist(to,S.p)>.093;i++){
        S.yaw=Math.atan2(to.x-S.p.x,S.p.z-to.z)
        tick()
      }
      S.keys.clear()
      if(world.dist(to,S.p)>.1)throw Error('No route to '+[x,z]+' from '+JSON.stringify(rooms.local(a,S.p)))
    }
    function inspect(title,n){
      frame()
      check(S.spot?.title===title,title)
      tap('KeyF')
      check(S.panel==='souvenir','Inspect')
      tap('Digit'+n)
      check(!S.panel,'Choose')
      tick();frame()
    }
    function entrance(){
      check(S.nearDoor===g,'At gate')
      const selectedView=S.first
      walk(0,1.5);frame()
      check(S.room===a&&S.first===selectedView&&!S.view.rain,'Walk inside')
    }
    function approach(){
      walk(0,28);walk(-7.56,30.37)
    }
    S.fastTravel(g.pin);tick();entrance()
    if(S.query.has('aisle')){
      const stop=S.query.get('aisle')
      delete S.jobs.aisle
      function finish(){frame();capture();document.body.dataset.result=passed.join(' / ')}
      function row(w,r){
        const b=-w.angle*.35
        const p=rooms.worldPoint(w,r*Math.sin(b),r*Math.cos(b)-15)
        walk(p.x,p.z)
      }
      function visit(w,n){
        const clear=rooms.worldPoint(w,0,3.44)
        walk(clear.x,clear.z);row(w,18.7);row(w,22.55);frame()
        const before={...S.p},first=S.first
        inspect(w.name+' · The aisle seat',1)
        check(S.aisle?.active&&S.first===first,'Sit '+w.name)
        if(stop==='third')return true
        tap('KeyV');tick();frame()
        check(S.first!==first&&S.aisle.active,'Switch seated camera')
        if(stop==='first')return true
        const y=S.yaw;S.yaw+=2.1;frame()
        check(S.yaw-y<1.39&&S.yaw-y>1.3,'Turn in chair')
        tap('KeyQ');tap('KeyF')
        check(S.panel==='chapter','Read paper')
        if(stop==='note')return true
        tap('Digit'+n);check(S.panel==='chapter','Reply')
        if(stop==='together'&&n===2)return true
        tap('Digit1');tap('KeyE');tick();frame()
        check(!S.aisle.active&&!S.panel&&S.first!==first&&world.dist(S.p,before)<.08,'Back in aisle')
        row(w,18.7);walk(clear.x,clear.z)
        return false
      }
      walk(0,10.64);walk(-5.53,10.53);walk(-5.88,11.64);walk(-5.44,13.16);walk(-7.81,17.56)
      if(visit(a.theatres[0],1))return finish()
      walk(-7.81,17.56);walk(-5.44,13.16);walk(-5.88,11.64);walk(-5.53,10.53);walk(0,10.64);approach()
      walk(-9.09,29.98);walk(-9.01,31.77);walk(-7.89,33.4);walk(-7.89,39)
      if(visit(a.theatres[1],2))return finish()
      const replies=S.readSave()?.jobs.aisle
      check(replies?.one===0&&replies.two===1,'Saved both answers')
      S.load();tick();check(!S.room&&!S.aisle.active&&S.jobs.aisle.two===1,'Reload outside')
      return finish()
    }
    walk(0,10.64);walk(-5.53,10.53);walk(-5.88,11.64);walk(-5.44,13.16);walk(-7.81,17.56)
    inspect('The squeaky board',1)
    check(S.jobs.campus?.includes('Mathematics'),'Campus reel')
    walk(-5.44,13.16);walk(-5.88,11.64);walk(-5.53,10.53);walk(0,10.64);approach()
    // Restore the initial state if a previous interrupted test left a mark.
    if(S.jobs.ms02)inspect('MS.02',2)
    inspect('MS.02',2)
    check(S.readSave()?.jobs.ms02,'Stored')
    S.load();tick()
    check(!S.room&&S.jobs.ms02,'Load outside')
    entrance();approach()
    inspect('MS.02',2)
    check(S.readSave()?.jobs.ms02===false,'Replaced')
    walk(-9.09,29.98);walk(-9.01,31.77);walk(-7.89,33.4);walk(-7.89,39)
    inspect('Sliding boards',1)
    for(let i=0;i<8;i++){tick(3);frame()}
    check(a.theatres[1].slide>.95,'Counterweight')
    walk(-10.03,41.86);walk(-24.6,44.17);tick(6);frame()
    check(S.p.y>4,'Back row')
    walk(-10.03,41.86);walk(-7.89,39);walk(-7.89,33.4);walk(-9.01,31.77);walk(-9.09,29.98)
    walk(-7.56,30.37);walk(0,28);walk(0,1.2)
    tap('KeyE');tick();frame()
    check(!S.room&&S.nearDoor===g,'Back outside')
    capture()
    document.body.dataset.result=passed.join(' / ')
  }
}
if(game.query.has('concourse')){
  const capture=runTests
  window.runTests=()=>{
    const S=game,[x,z,yaw]=atlas.central.bridge,b={x,z,yaw},p=S.p,mode=S.query.get('concourse')
    let tests=0
    function local(){return rooms.local(b,p)}
    function check(ok,msg){if(!ok)throw Error(msg+' at '+JSON.stringify(local())+' y='+p.y+' room='+S.room?.name);tests++}
    function arrive(x,z,face=0){S.warp(rooms.worldPoint(b,x,z),yaw+face);S.update(1/60)}
    function drive(angle,when,limit=600,key='KeyW'){
      S.keys.clear();S.keys.add(key);S.yaw=yaw+angle
      for(let i=0;i<limit&&!when();i++)S.update(1/30)
      S.keys.clear();for(let i=0;i<4;i++)S.update(1/30)
    }
    function done(){
      S.render();check(S.renderer.gl.getError()===0,'render')
      document.body.dataset.result=tests+' checks on the Library bridge';capture()
    }
    const east=Math.PI/2,south=Math.PI
    arrive(0,5,south)
    drive(south,()=>S.room)
    check(!S.p.onBridge&&S.room?.name==='The Library','Ground lobby')
    S.use()
    check(!S.p.onBridge&&!S.room&&p.y<.5,'Ground exit')
    arrive(-19,12.79,east);drive(east,()=>local().x> -11.9)
    check(S.p.onBridge&&p.y>2.5&&p.y<3,'First flight')
    if(mode==='stair')return done()
    drive(0,()=>false,15)
    check(local().z>11.7,'Stair rail')
    drive(south,()=>local().z>12.76)
    drive(east,()=>local().x>-.1)
    check(S.p.onBridge&&p.y>5.3&&!S.room,'Top landing')
    if(mode==='gate'){S.first=true;S.yaw=yaw;return done()}
    check(S.nearDoor?.name==='The Library','Upper Library prompt')
    S.use();S.update(1/30);check(!S.p.onBridge&&S.room?.name==='The Library','Upper Library entry')
    S.use();check(S.p.onBridge&&!S.room&&p.y>5,'Return to bridge from Library')
    drive(0,()=>local().z<.05)
    check(S.p.onBridge&&p.y>5.3&&!S.nearDoor&&!S.ctx.player,'Stay above traffic')
    drive(east,()=>false,36)
    check(local().x<2.19,'Deck railing')
    S.first=true;S.yaw=yaw+east
    if(mode==='view')return done()
    check(S.save(),'Save on deck')
    const resume=S.bridge.position()
    arrive(-8,0,east)
    check(!S.p.onBridge&&p.y<.5,'Warp down to road')
    S.load()
    check(S.p.onBridge&&world.dist(resume,local())<.01&&p.y>5.3,'Resume on deck')
    drive(-east,()=>local().x<.1)
    if(mode==='science'){S.yaw=yaw;S.first=false;return done()}
    drive(0,()=>S.room)
    check(!S.p.onBridge&&S.room?.name==='Sciences','Science Concourse entry')
    S.use();check(S.p.onBridge&&!S.room&&p.y>5,'Return from Sciences')
    drive(south,()=>local().z>12.78)
    drive(-east,()=>!S.p.onBridge)
    check(!S.p.onBridge&&local().x< -17.69&&p.y<.3,'Down the same stair')
    arrive(0,0)
    check(!S.p.onBridge&&p.y<.1,'Street remains below')
    done()
  }
}
// From the Piazza to three halls and the crossing. The first leg must
// avoid walking up the main bus lane. Keep the actual cars and buses live.
if(game.query.has('lakewalk')){
  const capture=runTests
  window.runTests=()=>{
    const S=game,find=name=>atlas.pois.find(p=>p.name===name)
    const places=['Lakeside','Heronbank','Campus lakes','Sherbourne']
    const passed=[]
    if(S.query.get('lakewalk'))S.hour=Number(S.query.get('lakewalk'))
    function check(ok,name){
      if(!ok)throw Error(name+' at '+[S.p.x,S.p.z].map(x=>x.toFixed(2))+' after '+passed.join(' → '))
    }
    function draw(){
      S.render()
      check(!S.renderer.gl.getError(),'Rendering failed')
    }
    function walk(step){
      S.keys.add('KeyW')
      S.keys.add('ShiftLeft')
      for(let t=0;t<1800&&world.dist(S.p,step)>.13;t++){
        S.yaw=Math.atan2(step.x-S.p.x,S.p.z-step.z)
        S.update(1/30)
      }
      S.keys.clear()
      check(world.dist(S.p,step)<.14,'Obstructed walk to '+[step.x,step.z].map(x=>x.toFixed(2)))
    }
    S.fastTravel(find('The Piazza'))
    S.update(1/30)
    for(const name of places){
      const goal=find(name),route=world.route(S.p,goal,false)
      check(route.length>0,'No walking route to '+name)
      for(const step of [...route,goal])walk(step)
      draw()
      if(name!=='Campus lakes'){
        check(S.nearDoor?.name===name,'No front door at '+name)
        S.use();S.update(1/30);draw()
        check(S.room?.name===name,'Cannot enter '+name)
        S.use();S.update(1/30);draw()
        check(!S.room,'Cannot leave '+name)
      }
      passed.push(name)
    }
    document.body.dataset.result=passed.join(' → ')
    capture()
  }
}
// One unbroken SU visit, including both unrelated stairs. Set a compass
// bearing at each bend and use the game's own walking and interaction code.
if(game.query.has('unionWalk')){
 const capture=runTests
 window.runTests=()=>{
  const S=game,a=unionInterior.room,log=[],gl=S.renderer.gl
  const pos=()=>rooms.local(a,S.p)
  function check(ok,msg){if(!ok)throw Error(msg+' at '+JSON.stringify(pos())+' y='+S.p.y+' '+S.zone?.name+' '+S.spot?.title)}
  const tick=(n=1)=>{for(let i=0;i<n&&!S.panel;i++)S.update(1/60)}
  function shot(name){
    S.render();check(!gl.getError()&&S.stats.parts>1000,'Bad render at '+name)
    log.push(name)
  }
  function key(code){
    document.dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true}))
    tick()
    document.dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}))
  }
  function walk(...goals){
    S.keys.add('KeyW');S.keys.add('ShiftLeft')
    for(const [x,z] of goals){
      for(let i=0;;i++){
        const p=pos(),dx=x-p.x,dz=p.z-z
        if(Math.hypot(dx,dz)<.11)break
        check(i<540&&S.room===a,'Stuck walking to '+[x,z])
        S.yaw=a.yaw+Math.atan2(dx,dz);tick()
      }
    }
    S.keys.clear();tick(3)
  }
  function act(label,title){
    check(S.spot?.title===title,'Not at '+title)
    key('KeyF')
    const b=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent===label)
    check(b,'No option for '+label);b.click();tick();shot(label)
  }
  S.hour=15
  key('KeyM')
  const search=S.$('search')
  search.value='Curiositea';search.dispatchEvent(new Event('input'))
  const result=[...document.querySelectorAll('#results button')].find(b=>b.textContent.startsWith('Curiositea'))
  check(result,'Missing café destination');result.click()
  const travel=[...document.querySelectorAll('.directions button')].find(b=>b.textContent.includes('Fast travel'))
  check(travel,'Missing fast travel');travel.click();tick()
  check(S.nearDoor?.name==='Curiositea','Café door')
  const first=S.first
  S.keys.add('KeyW');tick(55);S.keys.clear()
  check(S.room===a&&S.first===first,'Café entry')
  walk([-12.5,7.56])
  act('Two hot chocolates','The second cup')
  walk([-7,8.4],[-7,18.5],[7.6,18.5],[7.6,5],[12.5,5],[12.5,18.5])
  check(a.deck===1&&S.p.y>4.5,'Public staircase')
  shot('gallery')
  walk([-7,18.5],[-7,1.65],[-8.12,1.62])
  act('Keep the cups','Headphones on the rail')
  check(S.jobs.twoCups.take==='mug','Balcony recording')
  key('KeyV')
  walk([-7,1.7],[-7,18.5],[16,18.5],[16,26])
  check(a.deck===1&&S.zone?.name==='The Dirty Duck','Pub')
  shot('pub')
  walk([16,18.5],[20,18.5],[20,20])
  act('Ground floor','Atrium lift')
  check(a.deck===0&&S.p.y<.2,'Lift')
  walk([-7,18.5],[-7,24.04],[1.17,24.04],[1.78,27.7])
  check(S.spot?.title==='A check ticket','Room 1')
  shot('Room 1')
  walk([-.4,28],[-.4,35.82],[0,40],[0,45],[-14.6,45],[-14.6,47.42],[-21.85,47.42])
  check(a.deck===1&&S.spot?.title==='The set list','Room 2')
  shot('Room 2')
  walk([-14.6,47.42],[-14.6,45],[0,45],[0,40],[-.4,35.82],[-.4,24.04],[-7,24.04],[-7,18.5],[7.6,18.5],[7.6,5],[14,5],[14,1.5])
  check(S.nearDoor?.name==='Students’ Union','Piazza door')
  S.yaw=a.yaw;S.keys.add('KeyW');tick(55);S.keys.clear()
  check(!S.room&&S.first!==first&&world.dist(S.p,atlas.union.main)<5,'Exit with chosen camera')
  shot('Piazza');capture();document.body.dataset.result=log.join(' → ')
 }
}
if(game.query.has('northWalk')){
 const capture=runTests
 window.runTests=()=>{
  const S=game,g=rooms.gates.find(g=>g.name==='SUHQ'),a=g.room,passed=[],step=()=>S.update(1/60)
  S.warp(rooms.worldPoint(g,0,-1.9),g.yaw+Math.PI)
  S.first=false;step()
  if(S.nearDoor!==g)throw Error('No HQ door')
  S.keys.add('KeyW')
  for(let i=0;!S.room&&i<125;i++)step()
  if(S.room!==a||S.first)throw Error('Threshold')
  passed.push('Entered')
  function walk(x,z,note){
   for(let i=0;i<500;i++){
    const q=rooms.local(a,S.p),dx=x-q.x,dz=z-q.z
    if(Math.hypot(dx,dz)<.13){
     S.render()
     if(S.view.rain||S.renderer.gl.getError()||!S.stats.parts||S.first)throw Error('Render at '+note)
     if(note&&S.spot?.title!==note)throw Error(note+' at '+JSON.stringify(q)+' '+S.spot?.title)
     if(note)passed.push(note)
     return
    }
    S.yaw=a.yaw+Math.atan2(dx,-dz);step()
   }
   throw Error('Blocked '+JSON.stringify(rooms.local(a,S.p))+' to '+x+','+z)
  }
  walk(0,10.4)
  if(Math.abs(S.p.y-a.floor(0,10.4))>.03)throw Error('Stair')
  passed.push('Up 3.74m')
  walk(-4,12.5,'A pile of A3')
  walk(0,11)
  walk(5.14,11.4,'Room booking')
  walk(0,11)
  walk(0,17.42,'Three copies of The Boar')
  walk(8.2,16.48)
  walk(10.14,16.48)
  walk(11.05,17.76,'Two for one')
  walk(10.14,16.48);walk(8.2,16.48);walk(0,16.48);walk(0,1.5)
  for(let i=0;S.room&&i<100;i++)step()
  S.keys.clear();if(S.room||S.first)throw Error('Exit')
  passed.push('Street')
  S.render();capture();document.body.dataset.result=passed.join(' → ')
 }
}

if(game.query.has('northShops')){
 const capture=runTests
 window.runTests=()=>{
   const S=game,passed=[],step=()=>S.update(1/60)
   function check(ok,message){
     if(!ok)throw Error(message)
     passed.push(message)
   }
   const names=['Rootes Grocery Store','SUHQ','Rootes Building']
   for(const title of names){
     const g=rooms.gates.find(g=>g.name===title)
     check(g?.pin?.entry,'pin '+title)
     for(const first of [true,false]){
       S.walkView=first
       check(S.fastTravel(g.pin),'fast travel '+title)
       step()
       check(S.nearDoor===g&&S.first===first,'arrival')
       S.render()
       S.keys.add('KeyW')
       for(let i=0;!S.room&&i<120;i++)step()
       check(S.room===g.room&&S.first===first,'auto-entry')
       S.render()
       check(!S.view.rain&&!S.renderer.gl.getError()&&S.stats.parts,'scene')
       S.yaw=g.yaw
       for(let i=0;S.room&&i<100;i++)step()
       S.keys.clear()
       check(!S.room&&S.first===first,'return to street')
     }
   }
   S.ui.map()
   for(let [term,name] of [
    ['grocery',names[0]],['post office',names[0]],['su north',names[1]],['xananas',names[1]],
    ['rootes building',names[2]],['costa',names[2]],['learning grid rootes',names[2]],
    ['big screen','The Piazza'],['su','Students’ Union'],['union south','Students’ Union']
   ]){
     const box=document.querySelector('#search')
     box.value=term
     box.dispatchEvent(new Event('input'))
     const label=document.querySelector('#results button span')?.firstChild?.nodeValue
     check(label===name,term+' → '+name+' ('+label+')')
   }
   S.ui.close()
   S.render()
   capture()
   document.body.dataset.result=passed.length+' North shop checks'
 }
}
// Full controls, both directions and both edits. No position resets indoors.
if(game.query.has('rootesWalk')){
 const capture=runTests
 window.runTests=()=>{
  const S=game,g=rooms.gates.find(g=>g.name==='Rootes Building'),a=g.room,passed=[],step=()=>S.update(1/60)
  S.warp(rooms.worldPoint(g,0,-1.9),g.yaw+Math.PI)
  S.first=false;step()
  if(S.nearDoor!==g)throw Error('No Rootes door')
  S.keys.add('KeyW')
  for(let i=0;!S.room&&i<125;i++)step()
  if(S.room!==a||S.first)throw Error('Threshold')
  passed.push('Entered')
  function walk(x,z,note){
   S.keys.add('KeyW')
   for(let i=0;i<640;i++){
    const q=rooms.local(a,S.p),dx=x-q.x,dz=z-q.z
    if(Math.hypot(dx,dz)<.127){
     S.render()
     if(S.view.rain||S.renderer.gl.getError()||!S.stats.parts||S.first)throw Error('Render at '+note)
     if(note&&S.spot?.title!==note)throw Error(note+' at '+JSON.stringify(q)+' '+S.spot?.title)
     if(note)passed.push(note)
     return
    }
    S.yaw=a.yaw+Math.atan2(dx,-dz);step()
   }
   throw Error('Blocked '+JSON.stringify(rooms.local(a,S.p))+' to '+x+','+z)
  }
  function press(label,bits){
    S.keys.clear();S.key(new KeyboardEvent('keydown',{code:'KeyF'}))
    const buttons=[...document.querySelectorAll('#sheet .actions button')]
    const b=buttons.find(b=>b.textContent.includes(label))
    if(!b)throw Error('Missing '+label+' at '+S.spot?.title)
    b.click()
    if(S.panel||S.jobs.rootes!==bits)throw Error(label+' failed '+S.jobs.rootes)
    step()
  }
  walk(0,3.635)
  walk(-7.353,3.635);walk(-7.353,8.485)
  walk(-12.31,8.51,'Milk for two');press('Record',1)
  walk(-7.353,8.485);walk(-7.353,3.635);walk(0,3.635)
  walk(1.649,10.046,'Tap in');press('Record',3)
  walk(0,13);walk(0,22.506)
  if(Math.abs(S.p.y-a.floor(0,22.506))>.03)throw Error('Stair')
  passed.push('Up 3.74m')
  walk(-13.889,22.506,'Four burners');press('Record',7)
  walk(0,22.506);walk(0,9.22)
  walk(5.174,9.22);walk(5.174,17.452);walk(4.24,17.971);walk(4.24,23.49)
  walk(8.041,24.391,'The silent rushes');press('steam',7);press('noodles',15)
  walk(4.24,23.49);walk(4.24,17.971);walk(5.174,17.452);walk(5.174,15.267)
  walk(12.28,15.267);walk(12.756,17.456);walk(12.756,22.131)
  walk(16,22.1,'The screening');press('08:30',31)
  S.yaw=a.yaw+Math.PI;S.pitch=.086
  for(let i=0;i<80;i++)step()
  S.render()
  if(!S.query.has('dayOnly'))press('00:08',47)
  for(let i=0;i<80;i++)step()
  S.render()
  passed.push('Screening '+S.jobs.rootes)
  if(S.query.has('screen')){
    S.key(new KeyboardEvent('keydown',{code:'KeyV'}));S.keys.clear();step()
  }else{
    walk(12.756,22.131);walk(12.756,17.456);walk(12.28,15.267)
    walk(4.026,15.267);walk(4.026,9.22);walk(0,9.22);walk(0,1.5)
    for(let i=0;S.room&&i<100;i++)step()
    S.keys.clear();if(S.room||S.first)throw Error('Exit')
    passed.push('Street')
  }
  S.render();capture();document.body.dataset.result=passed.join(' → ')
 }
}
// A clear path to the top is insufficient if the steps hide Jo on the
// way back. Check both slopes and hold the same camera on the descent.
if(game.query.has('unionSteps')){
  const capture=runTests
  window.runTests=()=>{
    const S=game,log=[]
    S.rain=S.rainTarget=0; S.autoRain=false; S.hour=16.3
    const check=(ok,msg)=>{if(!ok)throw Error(msg)}
    function walk(frame,from,to,first,name){
      const sign=Math.sign(to-from),q=()=>rooms.local(frame,S.p).z
      S.warp(rooms.worldPoint(frame,0,from),frame.yaw+(sign>0?Math.PI:0))
      S.first=first; S.pitch=-.13
      S.keys.add('KeyW');S.keys.add('ShiftLeft')
      let probe=0
      for(let j=0;sign*(q()-to)<0;j++){
        check(j<470&&!S.room,'Stuck on '+name+' at '+q())
        S.update(1/60)
        if(j%12!==0)continue
        S.render()
        check(S.first===first&&S.renderer.gl.getError()===0&&S.stats.parts>500,'View lost on '+name)
        const ground=world.surface(S.view.x,S.view.z)
        check(S.view.y>ground+.4,'Camera in '+name+' at '+q())
        probe++
      }
      S.keys.clear()
      check(probe>3,'Path too short')
      log.push(name+' '+probe)
    }
    walk(atlas.union.main,-10.6,-1.61,false,'Atrium up')
    walk(atlas.union.main,-1.63,-10.5,false,'Atrium down')
    walk(atlas.union.duck,-13,-1.73,false,'Duck up')
    walk(atlas.union.duck,-1.74,-12.7,true,'Duck first')
    walk(atlas.union.duck,-1.75,-12.5,false,'Duck third')
    document.body.dataset.result=log.join(' → ')
    capture()
  }
}
if(game.query.has('grocerWalk')){
 const capture=runTests
 window.runTests=()=>{
   const S=game,g=rooms.gates.find(g=>g.name==='Rootes Grocery Store'),a=g.room
   const passed=[],step=()=>S.update(1/60)
   function check(test,label){
     if(!test)throw Error(label+' at '+JSON.stringify(rooms.local(a,S.p)))
     passed.push(label)
   }
   S.first=false
   S.warp(g.pin,g.yaw+Math.PI)
   S.first=false
   step()
   S.keys.add('KeyW')
   for(let i=0;!S.room&&i<120;i++)step()
   check(S.room===a&&!S.first,'Entrance')
   function walk(x,z,title){
     S.keys.add('KeyW')
     for(let i=0;i<450;i++){
       const q=rooms.local(a,S.p),dx=x-q.x,dz=z-q.z
       if(Math.hypot(dx,dz)<.117){
         S.keys.clear()
         if(title)check(S.spot?.title===title,title)
         return
       }
       S.yaw=a.yaw+Math.atan2(dx,-dz)
       step()
     }
     check(false,'Blocked '+x+','+z)
   }
   function button(label){
     const b=[...document.querySelectorAll('#sheet .actions button')].find(x=>x.textContent.includes(label))
     if(!b)throw Error('No '+label)
     b.click()
   }
   walk(-18.94,2.15);walk(-18.94,4.55,'Second class')
   S.use();button('Check your post');button('recipe')
   check(S.jobs.letterHome===2,'Postcard')
   button('Pocket')
   walk(-18.94,2.15);walk(-10.56,2.15);walk(-10.56,8.63,'A single onion')
   S.use();button('Record')
   check(S.jobs.campus?.includes(a.name),'Campus reel')
   walk(-10.56,5.86);walk(-1.935,5.86,'Please wait for assistance')
   walk(.38,5.86);walk(.38,10,'Two sachets')
   S.render();check(!S.renderer.gl.getError(),'Rendering')
   walk(.38,5.86);walk(-10.56,5.86);walk(-10.56,2.15);walk(g.u,2.15)
   S.yaw=g.yaw;S.keys.add('KeyW')
   for(let i=0;S.room&&i<100;i++)step()
   S.keys.clear();check(!S.room&&!S.first,'Pavement')
   S.render();capture();document.body.dataset.result=passed.join(' → ')
 }
}
// Carry one real chapter, a moved Pixo and an interrupted free roam through
// the same JSON encoder and storage swap as the file panels. No picker opens.
if(game.query.has('vault')){
  const capture=runTests
  window.runTests=async()=>{
    const S=game,D=S.journeyStore,V=S.vault.check,passed=[]
    const ok=(v,label)=>{if(!v)throw Error('Journey file · '+label);passed.push(label)}
    const button=name=>[...document.querySelectorAll('#sheet button')].find(b=>b.textContent===name).click()
    try{
      S.ui.help();button('Options');button('Journey files')
      ok(S.panel==='vault'&&document.querySelector('#sheet').textContent.includes('Export journey'),'pause')
      button('Back');S.ui.close()
      S.story.resume();S.warp(S.story.dest(),0);S.update(.01)
      S.keys.add('Space');for(let i=0;i<125&&!S.panel;i++)S.update(1/60);S.keys.clear()
      ok(S.panel==='chapter','record')
      document.querySelectorAll('#sheet button')[1].click()
      S.enter(world.parked[0]);S.car.z+=1;S.jobs.dips=2;S.mix=[0]
      const file=V.encode(D.current()),story=V.read(file)
      ok(story.stage===1&&story.choices.mop===1&&!story.free&&story.engine.crank>0&&story.mix[0]===0,'story file')
      ok(!('detail' in story)&&!('volume' in story),'device settings stay')
      const bridge=window.webkit?.messageHandlers?.journeyFile
      if(bridge){
        const reply=await bridge.postMessage({operation:'export',data:file})
        ok(reply.status==='cancel','native panel suppressed')
      }
      S.fastTravel(atlas.pois.find(p=>p.name==='Broadgate'));S.story.free();S.jobs.dips=3
      S.save()
      const free=V.read(V.encode(D.current()))
      ok(free.free&&free.car===-1&&free.p.x>900,'free roam')
      let rejected=0
      for(const bad of ['{',JSON.stringify({...JSON.parse(file),version:999}),file.replace('"dips":2','"dips":-2')]){
        try{V.read(bad)}catch{rejected++}
      }
      ok(rejected===3&&S.readSave().free,'rejected copies')
      ok(D.replace(story)&&!S.save()&&!S.readSave().free,'no stale save')
      ok(D.previous().free&&D.previous().jobs.dips===3,'undo copy')
      S.load()
      ok(S.car===world.parked[0]&&S.stage===1&&S.journal.length===1&&!S.free&&S.jobs.dips===2,'resume')
      S.update(.01);S.render();capture()
      document.body.dataset.result=passed.join(' → ')
    }catch(e){window.onerror(e.message,'Journey file',0,0,e)}
  }
}

// Seven seconds · drive the menu and the nine scenes, then walk back to
// the table with a cut. Never write a story stage, choice or coordinate.
// The Mac app uses a disposable data store for the compound query.
// check-postscript.js also quits Chrome and opens Continue on the same save.
if(game.test&&game.query.has('seven')&&(game.query.has('seedJourney')||game.query.has('resumeJourney')))window.runTests=()=>{
 const S=game,g=unionInterior.room,route=S.query.get('path'),stopAt=S.query.get('stop')
 const $=s=>document.querySelector(s),act='#sheet .actions button',state=()=>S.jobs.postscript
 const report={n:0,route}
 function check(ok,msg){
   if(!ok)throw Error(msg+' '+S.panel+' '+S.spot?.title+' '+JSON.stringify(rooms.local(g,S.p)))
   report.n++
 }
 function step(n=1){for(let i=0;i<n&&!S.panel;i++)S.update(1/60)}
 function send(type,code){document.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,key:code.at(-1)}))}
 function key(code,n){send('keydown',code);step(n);send('keyup',code)}
 function click(name,selector=act){
   const b=[...document.querySelectorAll(selector)].find(b=>b.textContent.trim().startsWith(name))
   check(b,'Button '+name)
   b.click();step(2)
 }
 function shot(stage){
   S.render();check(!S.renderer.gl.getError()&&S.stats.parts>1000,'Render '+stage)
   report.stage=stage
   return stage===stopAt
 }
 function turn(angle){
   for(let i=0;i<7;i++){
     const d=Math.atan2(Math.sin(angle-S.yaw),Math.cos(angle-S.yaw))
     if(Math.abs(d)<.002)break
     $('#screen').dispatchEvent(new PointerEvent('pointermove',{movementX:Math.round(d/.00345)}))
   }
 }
 function walk(...legs){
   send('keydown','ShiftLeft');send('keydown','KeyW')
   for(const [x,z] of legs){
     let n=0
     for(;;){
       const q=rooms.local(g,S.p),dx=x-q.x,dz=q.z-z
       if(Math.hypot(dx,dz)<.118)break
       if(S.room!==g||S.panel||++n>520)throw Error('Failed walk to '+x+','+z+' from '+q.x+','+q.z)
       turn(g.yaw+Math.atan2(dx,dz));step()
     }
     check(S.room===g,'Inside SU')
   }
   send('keyup','KeyW');send('keyup','ShiftLeft');step(6)
 }
 function seven(){
   function portable(){
     const v=S.vault.check,t=v.read(v.encode(S.journeyStore.current())).jobs.postscript
     check(['start','source','keys','sent'].every(k=>t[k]===state()[k]),'Portable save')
   }
   check(S.menu,'Title')
   const fresh=S.query.has('seedJourney')
   click(fresh?'New game':'Continue','#openingList button')
   if(fresh&&S.menu)click('Replace save','#openingList button')
   if(!fresh){
     check(S.stage===9&&S.journal.length===9&&state().sent,'Ending saved')
     check(S.free===(route==='pixo'),'Free roam saved')
     check(state().source===(route==='mug'?1:2),'Source saved')
     check(state().keys===(route!=='mug'),'Keys saved')
     check(!S.room&&S.nearDoor?.room===g,'Outside the Union')
     key('KeyJ');click('Seven seconds')
     check($('#sheet').textContent.includes(route==='pause'?'key in the door':route==='mug'?'lift went ding':'corridor'),'Saved message')
     click('Play Immy');check($('#sheet canvas'),'Reopen Immy recording')
     click('Play your reply');check($('#sheet canvas'),'Reopen Jo recording')
     if(shot('reply'))return
     key('Escape')
     check(!S.panel&&!S.portrait,'Close postscript')
     key('KeyJ');click('5   /   Outside broadcast','.journalRows button')
     click('Use in edit')
     check(S.mix.length===1&&S.journal[S.mix[0]].clip==='bus','Keep the Piazza in the public edit')
     click('Play the edit')
     check(!S.panel&&S.journal.length===9,'Original edit remains playable')
     return
   }
   check(unionInterior.floors[0].spots.some(o=>o.title==='The RaW sign-up sheet'&&!o.actions.some(([label])=>label==='Talk to Ruth')),'Sign-up before broadcast')
   key('KeyJ');check(!$('#sheet').textContent.includes('Seven seconds'),'Locked before broadcast')
   key('Escape')
   for(let stage=0;stage<9;stage++){
     const dest=S.story.dest()
     key('KeyM');click('Story','#shortcuts button')
     check($('#pin h2').textContent===dest.name,'Stage '+stage+' shortcut')
     key('KeyF');step(2)
     check(!S.panel&&!S.room&&S.story.here(),'Reach '+dest.name)
     if(S.canRecord)key('Space',125);else key('KeyF')
     check(S.panel==='chapter','Scene '+stage)
     const second=route==='pixo'||(route==='pause'&&stage===1)
     if(second&&document.querySelectorAll(act).length>1)key('ArrowDown')
     key('Enter');step(2)
     check(S.stage===stage+1&&S.journal.at(-1).name===dest.name,'Log chapter '+stage)
   }
   check(S.panel==='final'&&S.journal.length===9,'Complete Side B')
   if(route==='pixo'){
     click('Keep exploring');key('KeyJ')
     check(S.free,'Free roam after Side B')
   }
   click('Seven seconds')
   check($('#sheet').textContent.includes(S.choices.mop?'postcode':'Mop expenses'),'Opening callback')
   click('Fast travel')
   check(S.nearDoor?.room===g,'Travel to Union')
   const first=S.first
   key('KeyW',48);walk([14,4],[19,4],[20.38,7.12])
   turn(g.yaw+1.08)
   check(S.spot?.title==='Ruth  /  RaW 1251 AM','Desk cue')
   if(shot('desk'))return
   key('KeyF');click('Read the rota')
   check($('#sheet').textContent.includes('cereal, yes'),'Original rota preserved')
   key('Escape');key('KeyF');click('Talk to Ruth')
   check(S.panel==='chapter'&&S.portrait,'Ruth portrait')
   check($('#sheet').textContent.includes(route==='mug'?'mug':route==='pixo'?'car':'bell'),'Heard chosen ending')
   if(shot('ruth'))return
   click('Play Immy');check($('#sheet canvas'),'Immy recording')
   if(shot('message'))return
   click('Make a private')
   check(!state().sent&&!state().source,'Reply started')
   portable()
   walk([19,7.12],[19,18.5],[20,19.95])
   check(S.spot?.title==='Atrium lift','Reach lift')
   key('KeyF')
   if(route==='mug')click('Record the lift')
   else{
     click('First floor')
     walk([4.53,18.55]);check(g.deck===1&&S.spot?.title==='The landing','Gallery')
     key('KeyF');click('Record the gallery')
   }
   const canvas=$('#sheet canvas'),value=()=>Number(canvas.getAttribute('aria-valuenow'))
   check(canvas&&value()===0,'First cut')
   key('ArrowRight');check(value()===1,'Move cut with keyboard')
   key('End');check(value()===30,'End stop')
   key('Home');check(value()===0,'First stop')
   const rect=canvas.getBoundingClientRect()
   canvas.dispatchEvent(new PointerEvent('pointerdown',{clientX:rect.left+.55*rect.width}))
   check(value()>=19&&value()<=21,'Choose start with pointer')
   key('Space');key('Space')
   if(shot('editor'))return
   if(route==='mug')key('Home')
   if(route==='pause'){
     document.dispatchEvent(new KeyboardEvent('keydown',{code:'ArrowLeft',shiftKey:true,bubbles:true}))
     check(value()>=14&&value()<=16,'Trim a partial key jangle')
   }
   click('Keep these')
   check(state().keys===(route!=='mug')&&!state().sent,'Take saved')
   portable()
   if(route!=='mug'){
     key('KeyV')
     walk([12.5,18.5],[12.5,5.23],[19,5.23])
     check(g.deck===0,'Return by the public stairs')
   }
   else walk([19,18.5])
   walk([19,7.12],[20.38,7.12])
   key('KeyF');click('Show Ruth')
   check($('#sheet canvas')&&S.portrait,'Final listen')
   check($('#sheet').textContent.includes(S.choices.title?'Bills Extra':'Last Bus Home'),'Programme title')
   check($('#sheet').textContent.includes(route==='pause'?'headphones giving up':route==='mug'?'managed to keep':'familiar rattle'),'Cut determines line')
   if(shot('review'))return
   click('Change the cut');check($('#sheet canvas'),'Reopen editor')
   key('Escape');check(!S.panel&&!S.portrait&&!state().sent,'Esc leaves take intact')
   key('KeyF');click('Show Ruth');click('Reply to Immy')
   check(state().sent&&S.journal.length===9,'Reply sent privately')
   if(shot('sent'))return
   click('Keep both');click('Play your reply');key('Escape')
   check(S.free===(route==='pixo'),'Keep story mode')
   check(S.first===(route==='mug'?first:!first),'Camera preserved')
   check(S.save(),'Save on the ground floor')
   portable();shot('finished')
 }
 try{
   seven()
   document.body.dataset.check=JSON.stringify({...S.stats,error:S.renderer.gl.getError(),frame:S.frames})
   document.body.dataset.result=JSON.stringify(report)
   document.body.dataset.postscript=encodeURIComponent(JSON.stringify(report))
 }catch(e){window.onerror(e.message,'Seven seconds',0,0,e)}
}

// A repeatable sequence at the mapped pond in the Mac app and the browser.
// Use regular keys from the travel arrival. No assignment to the avatar,
// jump, the wading state or the camera. The browser restart is in check-splash.
if(game.query.has('dip')){
  const capture=runTests
  window.runTests=()=>{
    const S=game,p=S.p,mode=S.query.get('dip'),passed=[]
    const send=(code,down)=>document.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,bubbles:true}))
    const tap=code=>{send(code,true);send(code,false)}
    const tick=(n,until)=>{for(let i=0;i<n&&!until?.();i++)S.update(1/60)}
    function test(ok,label){
      if(!ok)throw Error('Maths Pond / '+label+' '+JSON.stringify([p.x,p.y,p.z]))
      passed.push(label)
    }
    function frame(label){
      S.render()
      test(!S.renderer.gl.getError()&&!S.renderer.gl.isContextLost(),label)
      if(mode!==label)return false
      capture()
      document.body.dataset.result=passed.join(' / ')
      return true
    }
    const count=S.jobs.dips||0
    S.fastTravel(atlas.pois.find(p=>p.name==='Maths Pond'));tick(3)
    if(S.first)tap('KeyV')
    send('KeyW',true);tick(84)
    test(!S.wading&&pond.prompt(S).includes('Space'),'At the bank')
    if(frame('edge'))return
    tap('Space');tick(20)
    test(p.air>.26&&!S.wading,'Jump')
    if(frame('air'))return
    tick(40,()=>S.wading);send('KeyW',false);tick(10)
    test(S.wading&&pond.contains(p.x,p.z)&&p.y<-.2&&(S.jobs.dips||0)===count+1,'Land')
    if(frame('splash'))return
    send('KeyW',true);tick(45);send('KeyW',false)
    test(!!S.wading&&S.view.y>0&&pond.bank(S)&&!pond.contains(pond.bank(S).x,pond.bank(S).z),'Dry recovery')
    if(frame('wade'))return
    tap('KeyV');tick(3);test(S.first,'First person')
    if(frame('eyes'))return
    tap('KeyV');tap('KeyE');const bank=S.wading.out;tick(250,()=>!S.wading);tick(26)
    test(bank&&world.dist(bank,p)<.15,'Both feet on dry land')
    test(!S.wading&&!pond.contains(p.x,p.z)&&!S.blocked(p.x,p.z,.25,true)&&!S.first,'Climb out')
    if(frame('out'))return
    capture()
    document.body.dataset.result=passed.join(' / ')
  }
}

// Photograph the actual Pixo, prepare both cards and recover the original.
// Intercept browser downloads in memory. WebKit's test host validates the
// data before it declines to open a save panel, as it does for journey files.
if(game.test&&game.query.has('postcard')){
  const capture=runTests
  window.runTests=()=>{
    const S=game,native=window.webkit?.messageHandlers?.journeyFile
    const passed=[],key='millweir:lastbus:prints:1:checks'
    const check=(test,label)=>{if(!test)throw Error(label);passed.push(label)}
    const tap=(code,node=document)=>{
      node.dispatchEvent(new KeyboardEvent('keydown',{code,cancelable:true,bubbles:true}))
      node.dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}))
    }
    const delay=()=>new Promise(done=>setTimeout(done,8))
    const get=q=>document.querySelector('#postcard '+q)
    async function wait(test){
      for(let i=0;i<130&&!test();i++)await delay()
      if(!test())throw Error('Timeout '+test)
    }
    let blob,filename,bytes
    async function journey(){
      localStorage.removeItem(key)
      const mode=S.query.get('postcard')
      const stop=mode==='pond'?'Maths Pond':mode==='city'?'Broadgate':null
      if(stop){S.fastTravel(atlas.pois.find(p=>p.name===stop));S.update(1/60)}
      tap('KeyC')
      if(!stop)S.yaw=Math.PI+.43
      if(mode==='city'){
        const horse=atlas.buildings.find(b=>b.type==='godiva')
        S.yaw=Math.atan2(horse.x-S.p.x,S.p.z-horse.z);S.pitch=.23
      }
      tap('Enter');S.render();tap('KeyX')
      const data=localStorage.getItem(key)
      check(!!data&&S.panel==='album','Roll')
      const p=JSON.parse(data)[0]
      check(stop?!!p:p?.subject==='Pixo','Photograph')
      check(p.district===(mode==='pond'?'University of Warwick':mode==='city'?'Coventry':'Royal Leamington Spa'),'District')
      tap('Enter');tap('KeyP')
      await wait(()=>get('canvas')&&!get('canvas').hidden)
      const canvas=get('canvas')
      const displays=()=>get('strong').textContent
      check(canvas.width===1800&&displays()==='Day return','Day return')
      tap('Enter')
      const main=get('main'),offset=main.scrollLeft
      tap('ArrowLeft')
      check(offset>main.scrollLeft&&displays()==='Day return','Pan')
      tap('Escape');check(!main.classList.contains('closeup'),'Fit')
      tap('KeyF')
      const line=get('input')
      line.value=mode==='city'?'Meet me by the horse. I’ll be wearing your coat.':
        mode==='pond'?'I thought you said it was shallow.':'Here’s hoping she starts in the morning.'
      line.dispatchEvent(new Event('input'));tap('Enter',line)
      check(line.value.length>12&&line!==document.activeElement,'Caption')
      const day=canvas.toDataURL('image/jpeg',.94)
      if(native){
        let invalid=false
        try{await native.postMessage({operation:'postcard',data:'YWJj'})}catch{invalid=true}
        check(invalid,'Reject non-image')
      }
      const save=async(expected,label)=>{
        filename=blob=bytes=null
        tap('KeyS')
        await wait(()=>!get('[data-post="KeyS"]').disabled)
        check(get('[role=status]').textContent===(native?'Save cancelled':'Check browser downloads'),label)
        if(native)return
        check(filename?.endsWith('.jpg')&&blob?.type==='image/jpeg','JPG')
        const original=atob(expected.split(',')[1])
        check(blob.size===original.length&&bytes.every((b,i)=>b===original.charCodeAt(i)),'Identical bytes')
      }
      await save(day,'First card')
      get('[data-post="ArrowRight"]').click()
      const night=canvas.toDataURL('image/jpeg',.94)
      check(displays()==='Last bus'&&night!==day,'Last bus')
      await save(night,'Second card')
      tap('ArrowRight');check(displays()==='Original'&&get('label').hidden,'Unframed')
      await save(p.img,'Original JPEG')
      tap('ArrowRight');check(canvas.toDataURL('image/jpeg',.94)===day,'Return to caption')
      tap('Escape')
      check(document.querySelector('#darkroom.enlarge')&&localStorage.getItem(key)===data,'Unchanged album')
      tap('Escape');tap('Escape')
      check(S.photo&&!S.panel,'Return to finder')
      tap('KeyC');check(!S.photo&&!S.panel,'Back outside')
      tap('KeyX');tap('KeyP')
      await wait(()=>get('canvas')&&!get('canvas').hidden)
      check(!get('input').value,'No note retained')
      if(S.query.get('postcard')==='night')tap('ArrowRight')
      localStorage.removeItem(key)
      capture();document.body.dataset.result='postcard '+passed.join(' / ')
    }
    const click=HTMLAnchorElement.prototype.click,NativeBlob=window.Blob
    if(!native){
      HTMLAnchorElement.prototype.click=function(){filename=this.download}
      window.Blob=class extends NativeBlob{
        constructor(parts,options){super(parts,options);blob=this;bytes=parts[0]}
      }
    }
    journey().catch(e=>{
      const f=S.$('fault');f.hidden=false;f.textContent='Postcard · '+e.message
    }).finally(()=>{
      if(!native){HTMLAnchorElement.prototype.click=click;window.Blob=NativeBlob}
    })
  }
}

// Inspect the LCD mesh from the driving seat. Optical zoom only.
if(game.query.has('clockface')){
  const capture=runTests
  window.runTests=()=>{
    const S=game,c=world.parked[0]
    S.enter(c)
    for(let i=0;i<168;i++){
      if(i===78)S.startEngine()
      S.update(1/60)
    }
    if(!c.running)throw Error('Starter')
    S.first=true;S.portrait={pitch:-.44,fov:.16}
    S.render();capture();document.body.dataset.result=pixoLog.dial(c)
  }
}
// Ask for the strip from the actual fast-travel arrival. Press the shutter
// only through Jo's F interaction, advancing normal update and render frames.
if(game.query.has('strip')){
 const capture=runTests
 window.runTests=()=>{
  const S=game,mode=S.query.get('strip'),checks=[]
  const ok=(ok,x)=>{if(!ok)throw Error('Burst · '+x);checks.push(x)}
  const emit=(code,down)=>document.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,bubbles:true,cancelable:true}))
  const tap=k=>{emit(k,1);emit(k,0)}
  const tick=n=>{while(n-->0)S.update(1/60)}
  function final(){
    S.render();ok(!S.renderer.gl.getError(),'WebGL')
    capture();document.body.dataset.result=checks.join(' / ')
  }
  const key='millweir:lastbus:prints:1:checks'
  localStorage.removeItem(key)
  S.fastTravel(atlas.pois.find(p=>p.name==='Maths Pond'));tick(3)
  if(S.first)tap('KeyV')
  emit('KeyW',1);tick(84);emit('KeyW',0);S.render()
  ok(S.$('prompt').textContent.includes('Immy'),'ask')
  tap('KeyF')
  ok(S.panel==='souvenir','Immy')
  if(mode==='talk')return final()
  S.$('sheet').querySelector('button').click();S.render()
  ok(S.$('prompt').textContent.includes('Cancel photo'),'arm')
  // The pose can change before Jo presses F again. Test a real turn,
  // including instant camera open/close with no update between events.
  emit('ArrowRight',1);tick(98);emit('ArrowRight',0);S.render()
  ok(S.$('prompt').textContent.includes('Cancel photo')&&!S.$('prompt').textContent.includes('Jump in'),'face away')
  tap('KeyF');S.render()
  ok(!S.panel&&!S.contact.watching(),'cancel facing away')
  emit('ArrowLeft',1);tick(98);emit('ArrowLeft',0);S.render()
  ok(S.$('prompt').textContent.includes('Ask Immy'),'turn back')
  const arm=()=>{tap('KeyF');S.$('sheet').querySelector('button').click()}
  arm();tap('KeyC');tap('KeyC');S.render()
  ok(!S.contact.watching()&&!S.photo&&!S.$('notice').textContent.includes('Immy’s ready'),'instant camera')
  arm()
  if(mode==='first')tap('KeyV')
  const start=S.first
  emit('KeyW',1);tap('Space')
  for(let i=0;i<35&&!S.wading;i++){tick(2);S.render()}
  emit('KeyW',0);ok(S.wading,'splash')
  for(let i=0;i<7;i++){tick(2);S.render()}
  ok(S.first===start,'view retained')
  const film=JSON.parse(localStorage.getItem(key)||'[]')
  ok(film.length===1&&film[0].place==='Maths Pond','one on roll')
  ok(film[0].img.length>5000&&film[0].img.length<=165000,'valid length')
  if(mode==='wet')return final()
  tap('KeyE');tick(175);ok(!S.wading,'dry bank')
  if(mode==='magnet'||mode==='kitchen'||!mode){
    S.fastTravel(atlas.pois.find(o=>o.name==='Jo’s house'));tick(3);tap('KeyE');tick(2)
    ok(S.room?.name==='Jo’s house','back to Lower Avenue')
    function walk(x,z){
      const pt=rooms.worldPoint(S.room,x,z)
      emit('KeyW',true)
      for(let i=0;i<210&&world.dist(pt,S.p)>.069;i++){
        S.yaw=Math.atan2(pt.x-S.p.x,S.p.z-pt.z);tick(1)
      }
      emit('KeyW',false);ok(world.dist(pt,S.p)<.078,'walk')
    }
    walk(.133,1.715);walk(.133,6.816);walk(1.31,6.645)
    tick(8)
    if(!S.first)tap('KeyV')
    S.pitch=-.85;S.yaw=S.room.yaw+Math.PI/2;S.render()
    ok(G.print?.src?.width===256&&G.labels[G.print.slot][0]==='IMM / 400','under the magnet')
    if(mode==='magnet')return final()
    tap('KeyF')
    const action=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent.includes('photo strip'))
    ok(action,'fridge')
    if(mode==='kitchen')return final()
    action.click()
  }else tap('KeyX')
  ok(S.panel==='album','open')
  tap('Enter');final()
 }
}

// tools/shoot priors 'priors&save'. The save flag writes to the isolated
// check namespace. The browser keeps its ordinary Continue save intact.
if(game.test&&game.query.has('priors'))window.runTests=()=>{
  const S=game,A=atlas.priors,stage=S.query.get('priors'),gl=S.renderer.gl
  const q=n=>atlas.pois.find(o=>o.name===n),centre=q('Royal Priors'),p=S.p
  let steps=0,checks=0,rides=0,pending=''
  function test(ok,what){
    if(!ok)throw Error('Priors '+what+' near '+[p.x,p.z].map(v=>v.toFixed(2))+' on '+[checks,steps,S.panel,pending])
    checks++
  }
  const step=(n=1)=>{while(n--){S.update(1/30);steps++}}
  function tap(code){
    for(const type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
  }
  function stop(){
    document.body.dataset.check=JSON.stringify({...S.stats,error:gl.getError(),frame:S.frames})
    document.body.dataset.result=JSON.stringify({checks,steps,rides,stage:stage||'walk',state:S.jobs.priors||0})
  }
  function to(x,z){
    const goal={x,z}
    const n=Math.ceil(world.dist(goal,p)*17)+110
    S.keys.add('KeyW')
    for(let j=0;j<n&&world.dist(goal,p)>.125;j++){
      S.yaw=Math.atan2(x-p.x,p.z-z)
      step()
    }
    S.keys.clear();step(2)
    test(world.dist(p,goal)<.16,'walk to '+[x,z])
  }
  function follow(goal){
    const way=[...world.footRoute(p,goal),goal]
    for(const o of way)to(o.x,o.z)
  }
  function ask(title){
    S.render();tap('KeyF')
    test(S.panel==='souvenir'&&S.$('sheet').querySelector('h1')?.textContent===title,'open '+title)
  }
  function select(){
    tap('Enter');step(2);S.render()
  }
  function checkSave(){
    const v=S.vault.check,copy=v.read(v.encode(S.journeyStore.current()))
    test(copy.jobs.priors===S.jobs.priors&&world.dist(copy.p,p)<.001,'portable journey')
    if(!S.query.has('save'))return
    const y=p.y
    test(S.save(),'save');S.warp(atlas.start);S.load()
    test(world.dist(copy.p,p)<.001&&Math.abs(p.y-y)<.11&&S.jobs.priors===copy.jobs.priors,'resume')
  }
  function map(){
    tap('KeyM');test(S.panel==='map','open map')
    const input=S.$('search')
    input.value='Royal Priors';input.dispatchEvent(new Event('input',{bubbles:true}))
    const button=document.querySelector('#results button');test(!!button,'search');button.click()
    test(document.querySelector('#pin h2')?.textContent===centre.name,'pin')
  }
  Object.assign(S,{hour:14.29,rain:1,rainTarget:1,autoRain:false,free:true,first:false,walkView:false,time:0})
  delete S.jobs.priors
  if(stage==='ride'){
    pending='pickup'
    test(S.fastTravel(q('The Piazza')),'start on campus')
    step(2);S.render();map()
    document.querySelector('#pin .callCab').click()
    test(S.panel==='cab'&&document.querySelector('.mmPlate'),'quote')
    select()
    const t=S.hire.trip
    test(!!t&&t.phase==='coming','booking')
    follow(t.pickup)
    for(let i=0;i<2300&&t.phase!=='waiting';i++)step()
    test(t.phase==='waiting','arrival')
    tap('KeyE');test(t.phase==='riding','board');step(30)
    tap('KeyE');step(3)
    test(!S.hire.trip&&world.dist(centre,p)<61,'skip to drop')
    pending='street'
    follow(centre);rides++
  }else test(S.fastTravel(centre),'fast travel')
  step(2);S.render()
  test(!S.first&&!p.umbrella&&S.view.rain===0,'arcade')
  if(stage==='pad'){
    follow(A.spots.camera);S.yaw=-Math.PI/2
    ask('Check the pink pad')
    for(let i=1;i<=3;i++){
      const glyphs=[...S.$('sheet').querySelector('.passage strong').textContent]
      test(glyphs.length===2*i+1,'demo length')
      select()
      for(const glyph of glyphs.reverse()){
        const key='←↑↓→'.indexOf(glyph)
        test(key!==-1,'unknown arrow')
        S.$('sheet').querySelectorAll('button')[key].click()
      }
    }
    test(S.$('sheet').textContent.includes('Both pads work')&&!S.jobs.priors,'pad')
    return stop()
  }
  pending='booth'
  ask('Two frames');select()
  test(S.goal?.name===A.spots.print.name,'booth route')
  follow(A.spots.print);S.yaw=-Math.PI/2;ask('Try to look serious')
  if(stage==='print')return stop()
  select();test(S.jobs.priors===1,'take print')
  pending='stairs'
  to(-38.53,-357.76);to(-38.53,-364.04)
  S.yaw=0;S.pitch=-.157;S.render()
  test(p.y>2.03&&p.y<2.38&&!S.first,'rise and camera')
  if(stage==='steps')return stop()
  checkSave()
  tap('KeyV');step();S.render();test(S.first&&S.view.y>p.y+1.46,'first person')
  tap('KeyV');step();S.render()
  pending='gallery'
  to(-38.53,-370.221);to(-41.31,-370.221)
  test(!S.first&&Math.abs(p.y-A.deck)<.068,'balcony')
  if(stage==='gallery'){S.yaw=2.466;S.pitch=-.189;S.render();return stop()}
  follow(A.spots.camera);S.yaw=-Math.PI/2;step(2);S.render()
  map();if(stage==='map')return stop()
  tap('Escape');test(!S.panel&&p.y>4.06,'back on balcony')
  checkSave();ask('Player two');select();test(S.jobs.priors===2,'controller worked')
  pending='return'
  follow(A.spots.counter);S.yaw=Math.PI/2;step(4);S.render()
  test(p.y<.1&&!S.goal&&world.dist(p,A.spots.counter)<.16,'descend and clear route')
  ask('Two frames')
  if(stage==='pair')return stop()
  select();test(S.jobs.priors===3&&S.panel==='souvenir','reunited')
  select();checkSave()
  pending='courtyard'
  follow({x:-21,z:-330})
  to(-21,-316);S.yaw=0;S.render()
  test(p.umbrella&&S.view.rain===1&&!S.first,'rain and camera outside')
  if(stage==='court')return stop()
  pending='bridge'
  for(const [x,z,yaw] of [[-34.5,-351.834,0],[-34.5,-346.659,Math.PI]]){
    S.warp({x,z},yaw);S.pitch=-1.009;step();S.render()
    test(S.view.y<3.49,'bridge clearance')
  }
  test(gl.getError()===0,'WebGL')
  stop()
}
// A passenger asks for the last hundred metres on four services.
// Wait on the moving vehicle and let the real arrival code drop Jo.
if(game.query.has('bell')){
 const capture=runTests
 window.runTests=()=>{
  const S=game,mode=S.query.get('bell'),passed=[]
  const press=code=>{for(const type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}))}
  const check=(ok,msg)=>{if(!ok)throw Error('Upstairs · '+msg);passed.push(msg)}
  const tick=n=>{for(let j=0;j<n;j++)S.update(1/30)}
  const choose=tag=>{
    const button=[...document.querySelectorAll('#sheet button')].find(el=>el.textContent.includes(tag))
    check(button,'Select '+tag);button.click()
  }
  function shot(name){
    S.render();check(!S.renderer.gl.getError(),name)
    if(mode!==name&&name!=='tickets')return false
    capture();document.body.dataset.result=passed.join(' / ');return true
  }
  const trips=[['Parade','Upper Parade','Ruth'],['High Street','Pool Meadow','Dev'],['Pool Meadow','High Street','Mal'],['Upper Parade','Parade','Immy']]
  function getOn(from,to){
    S.fastTravel(bus.platforms.find(o=>o.name===from));tick(4)
    check(S.nearStop?.name===from,'kerb '+from)
    press('KeyE');check(S.panel==='buses','timetable')
    choose(to);tick(8)
    check(S.passenger?.target.name===to,'board for '+to)
  }
  getOn(...trips[0]);press('KeyF');choose('watch for it')
  press('KeyG');check(S.panel==='chapter'&&!S.deck.total(),'early bell')
  choose('Keep riding');press('KeyE');tick(10)
  check(!S.passenger&&!S.deck.total(),'skip')
  for(let i=0;i<trips.length;i++){
    const [from,to,who]=trips[i]
    getOn(from,to)
    press('KeyV');tick(3)
    if(shot('up'+i))return
    const first=S.first,yaw=S.yaw
    press('KeyF')
    check(S.panel==='chapter'&&S.$('sheet').textContent.includes(who),'talk to '+who)
    if(shot('ask'+i))return
    choose('watch for it')
    check(S.first===first&&S.yaw===yaw&&!S.portrait,'same camera')
    let count=0
    while(S.passenger&&S.passenger.remaining>59&&count++<4500)tick(1)
    check(S.passenger?.remaining<60,'within range '+to)
    if(mode==='sleep'+i){S.yaw+=1.87;S.pitch=-.075}
    if(shot('sleep'+i))return
    press('KeyG')
    check(S.jobs.deck?.[i]>0&&S.jobs.deck[i]<=60,'ticket '+to)
    if(shot('ring'+i))return
    choose('Keep the ticket')
    if(shot('lamp'+i))return
    while(S.passenger&&count++<5500)tick(1)
    check(!S.passenger,'arrive '+to)
  }
  const {read,encode}=S.vault.check
  const data=read(encode(S.journeyStore.current()))
  check(data.jobs.deck.every(d=>d>0&&d<=60),'all four saved')
  press('KeyB');choose('Upstairs')
  check(S.$('sheet').textContent.includes('concertina'),'collection')
  check(document.querySelectorAll('.wallet .pen svg').length===4,'ballpoint drawings')
  if(mode==='backs'){shot('backs');return}
  choose('Turn them over')
  for(const [i,t] of [...document.querySelectorAll('.wallet .printed')].entries()){
    const [from,to]=trips[i]
    check(t.textContent.includes(from)&&t.textContent.includes(to),'both stops for '+from)
    check(data.jobs.singles[i].at<1440,'issue time in save')
  }
  check(document.querySelectorAll('.wallet .printed').length===4,'all tickets')
  if(mode==='fronts'){shot('fronts');return}
  choose('Read the notes')
  shot('tickets')
 }
}
// Choose an edit, capture its samples without saving a download on this Mac.
// Native self-test validates the actual message before cancelling the picker.
if(game.test&&game.query.has('tape')){
 const capture=runTests
 window.runTests=()=>{
  const S=game,mode=S.query.get('tape'),checklist=[]
  const native=window.webkit?.messageHandlers?.journeyFile
  const click=HTMLAnchorElement.prototype.click,maker=URL.createObjectURL
  const check=(ok,what)=>{if(!ok)throw Error('Tape · '+what);checklist.push(what)}
  const tap=code=>{for(const type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,{code,cancelable:true,bubbles:true}))}
  const current=()=>S.tape.test()
  const action=words=>[...document.querySelectorAll('#sheet button')].find(b=>b.textContent.includes(words))
  let blob,name
  async function test(){
    if(!native){
      HTMLAnchorElement.prototype.click=function(){name=this.download}
      URL.createObjectURL=function(b){blob=b;return maker.call(URL,b)}
    }
    S.stage=0;S.choices={};S.journal=[];S.story.resume()
    tap('KeyJ');check(!action('WAV'),'empty desk');tap('Escape')
    for(let i=0;i<9;i++){
      S.warp(S.story.dest());S.update(.02)
      if(i===8)S.story.interact()
      else{
        S.keys.add('Space')
        for(let j=0;j<119&&!S.panel;j++)S.update(1/60)
        S.keys.clear()
      }
      const choices=document.querySelectorAll('#sheet button')
      if(S.panel!=='chapter')throw Error('Recording '+i)
      const option=i===7&&mode!=='mug'&&mode!=='bell'||i===1&&mode==='bell'||i===4&&mode==='bills'
      choices[option&&choices.length>1?1:0].click()
      if(!i){
        tap('KeyJ');action('Copy field').click()
        check(current().list.length===1,'first recording only')
        tap('Escape');check(S.panel==='journal','cancel while copying');tap('Escape')
      }
    }
    check(S.stage===9&&S.panel==='final','all nine');S.ui.close()
    S.mix=[0,2,5];tap('KeyJ');tap('KeyK')
    const d=current()
    check(S.panel==='aircheck','open desk')
    check(d.root.querySelector('h1').textContent===(mode==='bills'?'Bills Extra':'Last Bus Home'),'chosen title')
    await d.ready
    const m=d.mix
    if(!m)throw Error('No bounce')
    const expected=mode==='mug'?'mug':mode==='bell'?'bell':'car'
    check(m.order.map(q=>q.clip).join(',')==='water,shutter,queue,bus,'+expected,'cue order '+expected)
    const w=new DataView(m.pcm.buffer)
    check(w.getUint32(4,true)===m.pcm.length-8&&w.getUint32(40,true)===m.pcm.length-44&&
      w.getUint32(24,true)===24000&&w.getUint16(22,true)===1&&w.getUint16(34,true)===16,'24k mono PCM')
    let peak=0
    for(let i=0;i<m.samples.length;i++){
      if(w.getInt16(44+i*2,true)!==32768*m.samples[i])throw Error('PCM discrepancy at '+i)
      peak=Math.max(peak,Math.abs(m.samples[i]))
    }
    check(peak>.8&&peak<.82,'headroom '+peak.toFixed(3))
    for(const take of m.order){
      let power=0
      for(let i=Math.floor(take.at*24000);i<(take.at+take.duration)*24000;i++)power+=m.samples[i]**2
      check(power>1,'signal '+take.clip)
    }
    tap('Digit2');check(d.source&&d.offset===m.order[1].at,'shutter audition')
    tap('Space');check(!d.source,'paused')
    tap('Space');check(d.source,'resumed')
    tap('KeyS');await d.saving
    if(!native){
      check(blob?.type==='audio/wav'&&name?.endsWith('.wav'),'local WAV request')
      check(blob.size===m.pcm.length,'size')
    }else check(d.note.textContent==='Save cancelled','native validated')
    check(!d.source&&!d.busy,'idle')
    capture();document.body.dataset.result='tape '+checklist.join(' / ')
    if(S.query.has('clockTest'))console.info('TAPE_RESULT '+JSON.stringify({mode,count:checklist.length,seconds:m.length,expected})+' TAPE_END')
  }
  test().catch(e=>{if(S.query.has('clockTest'))console.info('TAPE_RESULT '+JSON.stringify({error:e.message||String(e)})+' TAPE_END');S.$('fault').hidden=false;S.$('fault').textContent=String(e.stack||e)})
    .finally(()=>{HTMLAnchorElement.prototype.click=click;URL.createObjectURL=maker})
 }
}

// Reproducible U1 sightlines over the shop fascias on the Parade.
if(game.query.has('upperTrip')){
  const prev=runTests
  window.runTests=()=>{
    const S=game,Z=Number(S.query.get('upperTrip'))
    if(!Number.isFinite(Z)||Z> -80||Z< -475)throw Error('Use upperTrip=-263 or another Parade z between -80 and -475')
    const p=bus.platforms.find(q=>q.name==='Bath Street')
    S.warp(p);S.hour=game.query.has('dark')?17.15:15.485;S.rain=.12;S.rainTarget=.12;S.autoRain=false;S.detail=game.query.has('low')?0:2
    S.update(.001);S.board(p,'University Interchange')
    const c=S.passenger
    if(!c?.boarded)throw Error('Bus')
    S.first=true
    let ticks=0
    while(c.z>Z&&ticks<5300){S.update(1/30);ticks++}
    S.yaw=Number(S.query.get('bearing')||-1.331);S.pitch=Number(S.query.get('tilt')||.209)
    S.render()
    if(!S.first||S.view.y!==3.48||!S.passenger||ticks===5300)throw Error('Upper deck')
    document.body.dataset.result=JSON.stringify([ticks,c.x,c.z,S.view.x,S.view.z,S.view.yaw,S.view.pitch,S.detail])
    prev()
  }
}
