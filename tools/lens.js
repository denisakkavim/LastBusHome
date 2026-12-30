window.runTests=()=>{
  const S=game,q=S.query;
  let pair=q.get('view')?.split(',').map(Number);
  if(pair){
    let [x,z,yaw,pitch,hour,rain,first,detail]=pair;
    S.warp({x,z},yaw);S.pitch=pitch;S.hour=hour;S.rain=rain;S.autoRain=false;S.rainTarget=rain;S.first=!!first;S.detail=detail??1;
    S.update(.001);S.render()
  }
  if(q.has('clean'))document.getElementById('hud').hidden=true;
  const gl=S.renderer.gl;
  document.body.dataset.check=JSON.stringify({...S.stats,error:gl.getError(),frame:S.frames});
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
    initial();document.body.dataset.result='car, clock, rent choice, pay, scene and journal restored'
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
      if(q.has('room'))S.use();else{S.keys.add('KeyW');step(51);S.keys.clear()}
      if(S.room!==g.room)throw Error('Outside '+g.name+' '+JSON.stringify(S.p));
      let a=g.room;
      if(q.has('room')){
        const [u,v,yaw,pitch]=(q.get('at')||'').split(',').map(Number);
        if(q.has('at')){Object.assign(S.p,rooms.worldPoint(a,u,v),{y:a.floor(u,v)});S.yaw=a.yaw+(yaw??Math.PI);S.pitch=pitch??-.08}
        S.detail=2;step(3);S.render();capture();return
      }
      S.render();
      if(!S.stats.parts||S.view.rain||S.renderer.gl.getError())throw Error('Failed scene '+a.name);
      S.yaw=a.yaw;S.keys.add('KeyW');step(65);S.keys.clear();
      if(S.room)throw Error('No exit '+a.name);
      done.push(g.name)
    }
    if(!done.length)throw Error('No matching room');
    S.render();capture();document.body.dataset.result=done.length+' passages · '+done.join(' | ')
  }
}
