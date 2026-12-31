/* Last Bus Home • single local session, shared by narrative and free roam */
(() => {
'use strict'
const {sin,cos,PI,abs,min,max,hypot,atan2}=Math;
const {dist}=world, $=id=>document.getElementById(id);
const p={x:6.7,y:.12,z:-132,...atlas.start,seed:18,player:true,yaw:PI,phase:1,speed:0};
const keys=new Set(),query=new URLSearchParams(location.search),test=query.has('test');
const S=window.game={p,keys,query,test,detail:1,car:null,passenger:null,hour:15.35,rain:.17,time:0,
 yaw:PI,pitch:-.12,first:false,free:false,volume:.55,autoRain:true,headlights:0,
 goal:null,path:[],panel:null,frames:0,look:0,message:'',discovered:[],journal:[],stage:0,choices:{},jobs:{},miles:0};
let last=0,lastRoute=-1,renderer;
const down=(...codes)=>codes.some(c=>keys.has(c)),angle=t=>atan2(sin(t),cos(t));
const focus=()=>S.car||S.passenger||S.hire?.riding||p;
function say(text,duration=3){S.message=text;S.until=S.time+duration}
function navigate(q){
  S.redraw=true;S.goal=q;S.path=[];lastRoute=-1;
  if(q)reroute()
}
function reroute(){
  let a=focus();if(!S.goal)return;
  S.path=S.guide?.finalWalk?.(a,S.goal)?[]:world.route(a,S.goal,!!S.car);
  if(S.path.length>1&&dist(a,S.path[1])<dist(S.path[0],S.path[1]))S.path.shift();
  lastRoute=S.time
}
function area(o){
  if(atlas.fit){
    const [x,y]=atlas.fit.inv(o.x,o.z);
    if(x>88&&x<926&&y>164&&y<1230||x>823&&x<1200&&y>=1200&&y<1410)return 'University of Warwick'
  }
  if(o.z> -660)return 'Royal Leamington Spa';
  if(o.z> -1900)return 'Warwickshire';
  if(o.z> -3000&&o.x<-570)return 'Kenilworth';
  if(o.z< -4960||o.x>200&&o.z< -4480)return 'Coventry';
  return o.z< -3750&&o.x< -494?'University of Warwick':'Warwickshire'
}
function blocked(x,z,r,walking=false){
  if(S.room&&walking)return rooms.wall(S.room,x,z,r);
  if(world.blocked(x,z,r)||S.episode&&S.after.blocked(x,z,r))return true;
  for(let list of [S.local||[],bus.cars,S.hire?.car?[S.hire.car]:[],walking?cast.traffic:[]])for(let o of list){
    if(o===S.car&&!walking)continue;
    let dx=x-o.x,dz=z-o.z;if(abs(dx)>9||abs(dz)>9)continue;
    let [w,l]=cast.size(o.type);
    if(abs(dx*cos(o.yaw)+dz*sin(o.yaw))<w/2+r&&abs(dz*cos(o.yaw)-dx*sin(o.yaw))<l/2+r)return true
  }
  return false
}
function startEngine(){
  let c=S.car;if(!c||c.running||c.crank>0)return;
  c.attempt=(c.attempt||0)+1;
  c.crank=c.type==='pixo'?1.12:.22;
  c.fail=c.type==='pixo'&&c.attempt%4===1;
  S.audio?.start(c.fail)
}
function enter(c){
  S.car=c;c.parked=false;c.speed=0;c.running=false;S.yaw=c.yaw;S.pitch=-.18;S.look=0;
  S.first=false;S.headlights=0;S.nearCar=null;lastRoute=-1;startEngine()
}
function exit(){
  let c=S.car;if(!c)return;
  if(abs(c.speed)>1.8){say('Brake before getting out');return}
  for(let r of [1.42,2,3.4,4.7])for(let i of [0,PI,.82,-.82,PI/2,-PI/2]){
    let x=c.x+cos(c.yaw+i)*r,z=c.z+sin(c.yaw+i)*r;
    if(blocked(x,z,.265,true))continue;
    Object.assign(c,{speed:0,running:false,crank:0,parked:true,brake:false,lights:false,interior:false});
    Object.assign(p,{x,z,yaw:c.yaw,speed:0,y:world.surface(x,z)});
    S.car=null;S.first=false;S.look=0;lastRoute=-1;return
  }
  say('Pull forwards a little. The door is blocked.')
}
function board(stop,dest){
  let c=bus.call(stop,dest);if(!c)return;
  c.boarded=true;S.passenger=c;S.yaw=c.yaw;S.pitch=-.22;S.first=false;
  say(c.route+'  /  '+dest)
}
// The platform normal points into the road. Look along the kerb to leave
// the camera clear of the shelter, the bus and the cycle racks behind Jo.
function stopView(o){
  if(o.name==='University Interchange')return sin(o.yaw)<0?PI-.106:.75;
  // On the return kerb the shop awnings can overhang most of the pavement.
  return o.yaw+(o.shelter?Math.sign(o.shelter.dx)*1.04:-1.38)
}
function arrive(){
  let c=S.passenger;
  c.boarded=false;S.passenger=null;
  p.x=c.exit.x;p.z=c.exit.z;p.yaw=stopView(c.exit);p.y=world.surface(p.x,p.z);p.speed=0;
  S.redraw=true;
  if(S.busGoal){
    const target=bus.nearest(S.busGoal.x,S.busGoal.z);
    // A U1 ↔ 11 change still needs the next boarding instruction at the interchange.
    const transfer=c.stopName==='University Interchange'&&target&&!target.lines.includes(c.route);
    S.navigate(S.busGoal);
    if(!transfer)S.busGoal=null
  }
  S.yaw=p.yaw;S.first=false;S.pitch=-.13;lastRoute=-1;say(c.stopName)
}
function warp(o,yaw=PI){
  S.hire?.reset();
  rooms.reset(S);
  if(S.passenger){Object.assign(S.passenger,{boarded:false,waiting:false,target:null,interior:false});S.passenger=null}
  if(S.car){S.car.speed=0;S.car.parked=true;S.car.interior=false;S.car.running=false;S.car.crank=0;S.car.lights=false;S.car=null}
  Object.assign(p,{x:o.x,z:o.z,yaw,speed:0,jump:0,air:0,y:world.surface(o.x,o.z)});
  Object.assign(S,{yaw,redraw:true,pitch:-.12,first:false,look:0});lastRoute=-1
}
function fastTravel(o){
  if(S.jobs.run)return say('Finish the delivery to fast travel');
  const car=o===world.parked[0],square=o.name==='The Piazza',yaw=square?1.64+(atlas.piazzaPlan?atlas.academic.yaw:0):o.lines?stopView(o):o.yaw??(o.area==='Warwick'?-.2:PI);
  const base=square?(atlas.piazzaPlan?rooms.worldPoint({...o,yaw:atlas.academic.yaw},-7.5,1):{x:o.x-8,z:o.z+1.2}):car?{x:o.x+cos(yaw)*1.66,z:o.z+sin(yaw)*1.66}:o;
  function clear(x,z){
    if(world.blocked(x,z,.3))return false;
    for(let v of [...world.parked,...cast.traffic,...bus.cars]){
      let d=rooms.local(v,{x,z}),[w,l]=cast.size(v.type);
      if(abs(d.x)<w/2+.29&&abs(d.z)<l/2+.29)return false
    }
    return true
  }
  for(let r of [0,.9,1.65,2.35,3.65,5.4,7.25])for(let j=0;j<(r?12:1);j++){
    let x=base.x+r*sin(j*PI/6),z=base.z-r*cos(j*PI/6);
    if(!clear(x,z)||rooms.all.some(a=>{
      if(!a.seamless)return false;
      const q=rooms.local(a,{x,z});
      return Math.abs(q.x)<a.w/2&&q.z>0&&q.z<a.d
    }))continue;
    warp({x,z},yaw);S.busGoal=null;S.nearCar=S.nearStop=S.near=S.nearDoor=null;
    S.navigate(S.story.dest()||null);
    S.say(car?'Back at the Pixo':o.name,2);return true
  }
  say('No clear space here. Pick a nearby pavement.',4);return false
}
function use(){
  if(S.hire?.use())return;
  if(S.car)return exit();
  if(S.passenger){bus.finish(S.passenger);return arrive()}
  if(S.room||S.nearDoor)return rooms.use(S);
  if(S.nearCar)return enter(S.nearCar);
  if(S.nearStop)return S.ui.buses(S.nearStop);
  S.story?.interact()
}
function key(e){
  if(S.menu||e.metaKey||e.altKey||e.ctrlKey)return;
  if(S.darkroom?.key(e)||S.after?.key(e)||S.cab?.key(e)||S.orders?.key(e)||S.activities?.key(e))return;
  if(e.target?.tagName==='INPUT'&&e.code!=='Escape')return;
  if(S.panel&&e.code!=='Escape'){
    if(!e.repeat&&/^Digit[1-9]$/.test(e.code))document.querySelectorAll('#sheet button')[+e.key-1]?.click();
    if(e.code==='KeyM'&&S.panel==='map')S.ui.close();
    return
  }
  if(['Space','Tab','ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
  if(e.repeat)return;
  S.audio?.unlock();
  if(S.ui.handle(e))return;
  let k=e.code;keys.add(k);
  if(k==='KeyB')S.activities.open();
  if(k==='KeyE')use();
  if(k==='KeyF'&&focus()===p)S.room?rooms.inspect(S):S.story?.interact();
  if(k==='Space'&&focus()===p&&!S.canRecord&&!S.story.here()&&!p.air&&!p.jump){
    p.jump=3.95;S.audio?.pulse(164,71,.082,.06)
  }
  if(k==='KeyI')startEngine();
  if(k==='KeyV'){S.first=!S.first;S.pitch=S.first?-.045:-.15}
  if(k==='KeyL'&&S.car){S.headlights=(S.headlights+1)%3;say(['Lights · Auto','Lights · On','Lights · Off'][S.headlights])}
  if(k==='KeyG')S.audio?.horn();
  if(k==='KeyP')$('hud').hidden=!$('hud').hidden;
  if(k==='KeyR'){S.autoRain=false;S.rainTarget=S.rain>.5?0:1}
  if(k==='KeyT')S.hour=(S.hour+1)%24;
  if(k==='KeyQ'){S.yaw=focus().yaw;S.pitch=S.first?-.04:-.15;S.look=0}
}
function update(dt){
  S.time+=dt;S.hour=(S.hour+dt/360)%24;
  if(S.autoRain)S.rainTarget=max(0,min(1,.32-.68*cos(S.time/73)));
  S.rain+=((S.rainTarget??.17)-S.rain)*min(1,dt*.29);
  const a=focus(),c=S.car;
  if(a!==p){p.jump=0;p.air=0}
  S.local=world.parked.filter(o=>abs(a.x-o.x)<233&&abs(a.z-o.z)<233);
  const ctx={x:a.x,z:a.z,hour:S.hour,rain:S.rain,player:a===p?p:null,nearby:S.local,blocked:world.blocked};
  let gas=down('KeyW'),reverse=down('KeyS'),left=down('KeyA'),right=down('KeyD');
  const pan=+down('ArrowRight')-down('ArrowLeft');
  S.yaw+=pan*dt*1.92;S.pitch+=dt*(+down('ArrowUp')-down('ArrowDown'));
  S.pitch=min(.91,max(-1.21,S.pitch));
  S.look=pan?1.8:max(0,S.look-dt);
  if(c){
    if(c.crank>0&&(c.crank-=dt)<=0){
      c.running=!c.fail;
      if(c.fail)say('Just a click. Try the ignition again.  [I]',3);
      else if(c.type==='pixo')say('There we go.',1.3)
    }
    if(gas&&!c.running&&c.crank<=0)startEngine();
    c.offroad=world.nearestRoad(c.x,c.z,false).gap>1.6;
    c.wet=S.rain;c.lights=S.headlights===1||!S.headlights&&(S.hour>16.35||S.hour<7.2||S.rain>.56);
    cast.drive(c,{gas:gas&&c.running,brake:reverse&&c.running,left,right,handbrake:!c.running||down('Space')},dt,blocked);
    S.miles+=abs(c.speed)*dt/1609.34;
    if(c.bump>.2&&!S.bump)S.audio?.bump();
    S.bump=c.bump>.2;
  } else if(a===p){
    let u=+right-left,v=+gas-reverse;
    let shift=down('ShiftLeft','ShiftRight'),walking=down('KeyZ');
    const ox=p.x,oz=p.z;
    let target=(u||v)?(walking?1.55:shift?6.45:3.04):0;
    p.speed+=(target-p.speed)*min(1,dt*14);
    if(target){
      let aim=S.yaw+atan2(u,v);
      p.yaw+=angle(aim-p.yaw)*min(1,dt*18);
      let x=p.x+sin(aim)*p.speed*dt,z=p.z-cos(aim)*p.speed*dt;
      if(!blocked(x,p.z,.25,true))p.x=x;
      if(!blocked(p.x,z,.25,true))p.z=z
    }
    const moved=hypot(p.x-ox,p.z-oz);
    if(target&&dt>0)p.speed=min(p.speed,moved/dt);
    p.phase+=2*PI*moved/(1.55+.25*max(0,p.speed-2));
    const floor=S.episode?null:rooms.walk(S,gas);
    p.y+=((floor??world.surface(p.x,p.z))-p.y)*min(1,dt*19);
    if(p.jump||p.air){
      p.jump-=dt*10.4;p.air=Math.max(0,(p.air||0)+p.jump*dt);
      if(!p.air){p.jump=0;S.audio?.pulse(192,73,.135,.22,'noise')}
    }
    p.umbrella=(!S.room||S.room.openAir)&&S.rain>.62&&p.speed<4
  }
  if(S.hire?.car)ctx.nearby=S.local.concat(S.hire.car);
  bus.update(dt,ctx);
  S.hire?.update(dt,ctx);
  cast.update(dt,{...ctx,nearby:ctx.nearby.concat(bus.cars.filter(o=>dist(o,a)<250))});
  S.ctx=ctx;
  if(S.passenger?.arrived)arrive();
  else if(a!==p&&!S.look){
    S.yaw+=angle(a.yaw-S.yaw)*min(1,dt*(S.first?18:5.8));
    if(S.first)S.yaw=a.yaw
  }
  S.nearCar=null;S.nearStop=null;
  if(a===p&&!S.room){
    let d=3.9;
    for(let o of S.local)if(dist(o,p)<d){S.nearCar=o;d=dist(o,p)}
    let stop=bus.nearest(p.x,p.z);
    if(stop&&dist(stop,p)<9)S.nearStop=stop
  }
  if(S.goal&&S.time-lastRoute>.6||lastRoute===-1)reroute();
  if(S.episode)S.after.update(dt);else {S.story?.update(dt);S.orders?.update(dt)}S.audio?.update(dt);S.autosave?.();
}
function camera(){
  let a=focus(),c=S.car||S.hire?.riding,Y=S.yaw,F=S.first;
  let x=a.x,z=a.z,y=c?1.23:S.passenger?3.05:p.y+1.43;
  let distance=F?0:c?7.85:S.passenger?13:S.room?2.72:4.48;
  if(F){
    if(c){
      let [w,l,h]=cast.size(c.type);
      const seat=(S.car?.355:-.355)*w/1.75;
      x+=seat*cos(c.yaw);z+=seat*sin(c.yaw);y=1.14*h/1.46
    }else if(S.passenger){
      x+=-.56*cos(a.yaw)+3.93*sin(a.yaw);z+=-.56*sin(a.yaw)-3.93*cos(a.yaw);y=3.48
    }else y=p.y+1.58+.026*sin(2*p.phase)*min(1,p.speed)
  }else{
    // Entrance surrounds project forward of the building collision box.
    if(!S.room&&a===p)for(const g of rooms.gates){
      const d=dist(p,g);if(d>6.6)continue;
      const q=rooms.local(g,p),dot=cos(Y-g.yaw);
      if(abs(q.x)<2.9&&q.z<0&&dot>.12)distance=min(distance,max(.14,(-q.z-.44)/dot))
    }
    for(let i=.32;i<distance;i+=.24)if(S.room?rooms.wall(S.room,x-sin(Y)*i,z+cos(Y)*i,.19,true):world.blocked(x-sin(Y)*i,z+cos(Y)*i,.22,true)){
      distance=max(.1,i-.33);break
    }
    let back=distance*cos(S.pitch);
    x-=sin(Y)*back;z+=cos(Y)*back;y=max(.46,y-sin(S.pitch)*distance+(c?.78:S.passenger?.91:.34))
  }
  if(a===p)y+=p.air||0;
  const scale=min(max(devicePixelRatio||1,S.detail===2?1.4:1),[.8,1.12,1.65][S.detail],Math.sqrt([920000,1800000,3500000][S.detail]/(innerWidth*innerHeight)));
  let v={x,y,z,yaw:Y,interior:F&&a!==p,pitch:S.pitch,hour:S.hour,rain:S.rain,time:S.time,detail:S.detail,
    w:Math.round(innerWidth*scale),h:Math.round(innerHeight*scale),far:[238,332,465][S.detail],
    fov:F?1.18:1.015+min(.14,abs(a.speed||0)*.005)};
  if(c?.lights)v.headlights=[c.x,c.z,c.yaw,cast.size(c.type)[1]/2];
  if(S.hour>15.9||S.hour<8){
    let d=o=>(o[0]-x)**2+(o[2]-z)**2;
    let lights=world.lights.filter(o=>d(o)<10000);
    for(const o of [...cast.traffic,...bus.cars])if(o.lights&&dist(o,a)<42){
      let offset=cast.size(o.type)[1]/2+2.9;
      lights.push([o.x+sin(o.yaw)*offset,1.42,o.z-cos(o.yaw)*offset,.88])
    }
    v.lights=lights.sort((a,b)=>d(a)-d(b)).slice(0,12)
  }
  rooms.view(S,v);
  if(S.menu)return S.title.view(v);
  S.after?.view(v);S.darkroom?.view(v);
  return S.portrait?Object.assign(v,S.portrait):v
}
function render(){
  const v=S.view=camera(),a=focus();
  const inside=S.room&&!S.room.seamless;
  const groups=inside?rooms.groups(S.room):world.visible(v);
  G.begin();
  if(!inside){
  if(v.z< -160&&v.z> -4350){
    for(let j=-58;j<=58;j++)G.box(v.x,-.224,Math.floor(v.z/9)*9+j*9,1200,.20,9.009,0x808941,'grass');
  }else G.box(v.x,-.208,v.z,1200,.20,1200,0x808941,'grass');
  G.box(1400,-.101,-5940,123,.132,106,0xa19487,'paving');
  for(let o of world.fixtures)if(dist(o,a)<110)worldArt.signalPost(o,S.hour);
  for(let c of S.local){
    let d=dist(c,a);
    if(d<167){c.interior=c===S.car&&S.first;cast.car(c,d<30?0:d<73?1:2)}
  }
  for(let c of bus.cars)c.interior=S.passenger===c&&S.first;
  bus.draw(S.ctx);cast.draw(S.ctx);S.hire?.draw(S.ctx);life.draw(S);window.leam?.draw(S);window.pond?.draw(S);window.primrose?.draw(S);window.piazza?.draw(S);S.after?.draw();
  S.story?.draw();county.trains(S);window.details?.tick(S.hour)
  }
  if(!S.menu&&a===p&&!S.portrait&&!S.first&&dist(p,v)>.52)cast.person(p,0);
  rooms.actors(S);if(!S.episode)S.orders?.draw();window.kenilworth?.hands(S);
  S.stats=renderer.frame(v,groups,G.end());
  if(!S.menu){S.ui.paint();S.markers.paint(v);if(S.episode)S.after.paint();else {S.orders?.paint();S.cab?.paint()}S.darkroom?.paint()}S.frames++
}
function loop(now){
  if(S.menu&&now-last<41)return void requestAnimationFrame(loop);
  if(S.limit&&now-last<31)return void requestAnimationFrame(loop);
  const dt=min(.085,max(0,(now-last)/1000));last=now;
  if(S.menu){S.title.tick(dt);render()}else if(!S.panel){
    update(dt);render()
  }
  requestAnimationFrame(loop)
}
function start(){
  renderer=createRenderer($('screen'));S.renderer=renderer;
  cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init();
  rooms.setup();window.kenilworth?.init?.();S.ui.init();S.story?.init();
  if(!test||query.has('title')||query.has('seedJourney')||query.has('resumeJourney'))S.title.open();
  else S.load();
  document.addEventListener('keydown',key);
  document.addEventListener('keyup',e=>keys.delete(e.code));
  window.addEventListener('blur',()=>{keys.clear();S.save?.()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){keys.clear();S.save?.()}});
  update(.001);render();
  last=performance.now();
  if(!test)requestAnimationFrame(loop);
  else if(window.runTests)window.runTests()
}
Object.assign(S,{start,focus,area,blocked,update,render,navigate,reroute,say,enter,exit,board,arrive,warp,fastTravel,use,key,startEngine,$});
})();
