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
    step(58,'KeyW');assert(S.p.z>-130&&S.nearCar===world.parked[0],'walk to Pixo');
    S.use();assert(S.car?.type==='pixo','enter');
    step(70);assert(!S.car.running,'cold click');
    S.startEngine();step(70);assert(S.car.running,'retry');
    step(88,'KeyW');assert(S.car.speed>2&&S.car.z>-125,'drive');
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
