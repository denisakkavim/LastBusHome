/* Last Bus Home • single local session, shared by narrative and free roam */
(() => {
'use strict'
const {sin,cos,PI,abs,min,max,hypot,atan2}=Math;
const {dist}=world, $=id=>document.getElementById(id);
const p={x:6.7,y:.12,z:-132,...atlas.start,seed:18,player:true,yaw:PI,phase:1,speed:0};
const keys=new Set(),query=new URLSearchParams(location.search),test=query.has('test');
const S=window.game={p,keys,query,test,detail:1,car:null,passenger:null,hour:15.35,rain:.17,time:0,
 yaw:PI,pitch:-.12,first:false,free:false,volume:.55,autoRain:true,headlights:0,
 goal:null,path:[],panel:null,frames:0,look:0,message:'',discovered:[],journal:[],stage:0,choices:{},jobs:{},miles:0,walkerHits:0};
let last=0,lastRoute=-1,renderer;
const down=S.down=(...codes)=>codes.some(c=>keys.has(c)||S.touch?.held.has(c)),angle=t=>atan2(sin(t),cos(t));
const focus=()=>S.car||S.passenger||S.hire?.riding||p;
function say(text,duration=3){S.message=text;S.until=S.time+duration}
function navigate(q){
  S.redraw=true;S.goal=q;S.path=[];lastRoute=-1;
  if(q)reroute()
}
function reroute(){
  let a=focus();if(!S.goal)return;
  if(S.car&&S.guide?.carRoute)S.path=S.guide.carRoute(a,S.goal);
  else if(S.car){
    S.path=world.route(a,S.goal,true);
    if(S.path.length>1&&dist(a,S.path[1])<dist(S.path[0],S.path[1]))S.path.shift()
  }else S.path=world.footRoute(a,S.goal);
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
  if(world.blocked(x,z,r)&&!(walking&&window.pond?.allows(S,x,z))||S.episode&&S.after.blocked(x,z,r))return true;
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
  S.car=c;c.parked=false;c.speed=0;c.running=false;S.yaw=c.yaw;S.look=0;
  S.first=!!S.driverView;S.pitch=S.first?-.045:-.18;
  S.headlights=0;S.nearCar=null;lastRoute=-1;startEngine()
}
// The driver's door often faces live traffic. Try both sides of the
// vehicle, then a step towards the bonnet or boot to clear a lamp.
// The greatest offset still leaves Jo within reach of the E prompt.
function pavementBy(c,clear){
  const C=cos(c.yaw),D=sin(c.yaw);
  for(const along of [0,1.2,-1.2,2.2,-2.2])for(const side of [1.66,-1.66,2.25,-2.25,2.9,-2.9]){
    const x=c.x+C*side+D*along,z=c.z+D*side-C*along;
    if(world.nearestRoad(x,z,false).gap>.34&&clear(x,z)&&world.walkable(c,{x,z}))return {x,z}
  }
}
function exit(){
  let c=S.car;if(!c)return;
  if(abs(c.speed)>1.8){say('Brake before getting out');return}
  function leave({x,z}){
    Object.assign(c,{speed:0,running:false,crank:0,parked:true,brake:false,lights:false,interior:false});
    Object.assign(p,{x,z,yaw:c.yaw,speed:0,y:world.surface(x,z)});
    S.car=null;S.first=!!S.walkView;S.pitch=S.first?-.045:-.15;S.look=0;lastRoute=-1
  }
  const space=pavementBy(c,(x,z)=>!blocked(x,z,.29,true));
  if(space)return leave(space);
  for(let r of [1.42,2,3.4,4.7])for(let i of [0,PI,.82,-.82,PI/2,-PI/2]){
    let x=c.x+cos(c.yaw+i)*r,z=c.z+sin(c.yaw+i)*r;
    if(!blocked(x,z,.265,true)&&world.walkable(c,{x,z}))return leave({x,z})
  }
  say('Pull forwards a little. The door is blocked.')
}
function board(stop,dest){
  let c=bus.call(stop,dest);if(!c)return;
  c.boarded=true;S.passenger=c;S.deck?.board(c,stop);S.yaw=c.yaw;S.pitch=-.22;S.first=false;
  say(c.route+'  /  '+dest)
}
// The platform normal points into the road. Look along the kerb to leave
// the camera clear of the shelter, the bus and the cycle racks behind Jo.
function stopView(o){
  const west=sin(o.yaw)<0;
  if(o.name==='University Interchange')return west?.26:.42;
  if(o.name==='Cannon Park')return west?.21:bus.cars.some(c=>dist(c,o)<10)?.48:.12;
  if(o.name==='Westwood')return -.13;
  if(o.name==='Pool Meadow')return -.79;
  if(o.name==='Railway Station'&&!west)return -2.68;
  // At these two stops look across the road when the bus has moved on.
  if(o.name==='Gibbet Hill')return west?1.19:bus.cars.some(c=>dist(c,o)<10)?-.25:.74;
  if(o.name==='University House')return !west&&bus.cars.some(c=>dist(c,o)<10)?1.78:2.34;
  // On the return kerb the shop awnings can overhang most of the pavement.
  return o.yaw+(o.shelter?Math.sign(o.shelter.dx)*1.04:-1.38)
}
function arrive(){
  let c=S.passenger;
  c.boarded=false;S.passenger=null;S.deck?.leave();
  p.x=c.exit.x;p.z=c.exit.z;p.yaw=stopView(c.exit);p.y=world.surface(p.x,p.z);p.speed=0;
  S.redraw=true;
  if(S.busGoal){
    const target=bus.nearest(S.busGoal.x,S.busGoal.z);
    // A U1 ↔ 11 change still needs the next boarding instruction at the interchange.
    const transfer=c.stopName==='University Interchange'&&target&&!target.lines.includes(c.route);
    S.navigate(S.busGoal);
    if(!transfer)S.busGoal=null
  }
  S.yaw=p.yaw;S.first=!!S.walkView;S.pitch=S.first?-.045:-.13;lastRoute=-1;say(c.stopName)
}
function warp(o,yaw=PI){
  cast.clearFalls();
  S.contact?.cancel();S.aisle?.stand();window.pond?.reset(S);
  S.hire?.reset();S.p.onBridge=false;
  rooms.reset(S);
  if(S.passenger){S.deck?.leave();Object.assign(S.passenger,{boarded:false,waiting:false,target:null,interior:false});S.passenger=null}
  if(S.car){S.car.speed=0;S.car.parked=true;S.car.interior=false;S.car.running=false;S.car.crank=0;S.car.lights=false;S.car=null}
  Object.assign(p,{x:o.x,z:o.z,yaw,speed:0,jump:0,air:0,y:world.surface(o.x,o.z)});
  Object.assign(S,{yaw,redraw:true,pitch:S.walkView?-.045:-.12,first:!!S.walkView,look:0});lastRoute=-1
}
function fastTravel(o){
  if(S.jobs.run)return say('Finish the delivery to fast travel');
  const car=o===world.parked[0],square=o.name==='The Piazza',forecourt=square&&atlas.piazzaPlan;
  // Stand inside the sail with the Big Screen on the right, the SU on the left,
  // and the outside broadcast still within reach for the story.
  const yaw=forecourt?1.38:square?1.64:o.lines?stopView(o):o.yaw??(o.area==='Warwick'?-.2:PI);
  let base=forecourt?rooms.worldPoint(atlas.piazzaArt.rootes,-9,-22.6):square?{x:o.x-8,z:o.z+1.2}:car?{x:o.x+cos(yaw)*1.66,z:o.z+sin(yaw)*1.66}:o;
  function clear(x,z){
    if(world.blocked(x,z,.3))return false;
    for(let v of [...world.parked,...cast.traffic,...bus.cars]){
      let d=rooms.local(v,{x,z}),[w,l]=cast.size(v.type);
      if(abs(d.x)<w/2+.29&&abs(d.z)<l/2+.29)return false
    }
    return true
  }
  if(car)base=pavementBy(o,clear)||base;
  for(let r of [0,.9,1.65,2.35,3.65,5.4,7.25])for(let j=0;j<(r?12:1);j++){
    let x=base.x+r*sin(j*PI/6),z=base.z-r*cos(j*PI/6);
    if(!clear(x,z)||rooms.all.some(a=>{
      if(!a.seamless)return false;
      const q=rooms.local(a,{x,z});
      return Math.abs(q.x)<a.w/2&&q.z>0&&q.z<a.d
    }))continue;
    warp({x,z},yaw);if(forecourt)S.pitch=.017;
    S.busGoal=null;S.nearCar=S.nearStop=S.near=S.nearDoor=null;
    S.navigate(S.story.dest()||null);
    S.say(car?'Back at the Pixo':o.name,2);return true
  }
  say('No clear space here. Pick a nearby pavement.',4);return false
}
function use(){
  if(S.wading)return window.pond.climb(S);
  if(S.hire?.use())return;
  if(S.car)return exit();
  if(S.passenger){bus.finish(S.passenger);return arrive()}
  if(S.room||S.nearDoor)return rooms.use(S);
  if(S.nearCar)return enter(S.nearCar);
  if(S.nearStop)return S.ui.buses(S.nearStop);
  S.story?.interact()
}
function key(e,fromTouch=false){
  if(S.menu||e.metaKey||e.altKey||e.ctrlKey)return;
  if(S.aisle?.key(e)||S.darkroom?.key(e)||S.after?.key(e)||S.cab?.key(e)||S.orders?.key(e)||S.nightlight?.key(e)||S.activities?.key(e))return;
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
  const k=e.code;
  if(!fromTouch)keys.add(k);
  if(k==='KeyB')S.activities.open();
  if(k==='KeyE')use();
  if(k==='KeyF'&&S.passenger)S.deck?.ask();
  if(k==='KeyF'&&S.car)window.pixoLog?.open();
  if(k==='KeyF'&&S.contact?.offer())return;
  if(k==='KeyF'&&focus()===p)S.room?rooms.inspect(S):S.story?.interact();
  if(k==='Space'&&focus()===p&&!S.wading&&!S.canRecord&&!S.story.here()&&!p.air&&!p.jump){
    p.jump=3.95;S.audio?.pulse(164,71,.082,.06)
  }
  if(k==='KeyI')startEngine();
  if(k==='KeyV'){
    S.first=!S.first;
    if(!S.photo){
      if(focus()===p)S.walkView=S.first;
      else if(S.car)S.driverView=S.first
    }
    S.pitch=S.first?-.045:-.15
  }
  if(k==='KeyL'&&S.car){S.headlights=(S.headlights+1)%3;say(['Lights · Auto','Lights · On','Lights · Off'][S.headlights])}
  if(k==='KeyG')S.passenger?S.deck?.bell():S.audio?.horn();
  if(k==='KeyP')$('hud').hidden=!$('hud').hidden;
  if(k==='KeyR'){S.autoRain=false;S.rainTarget=S.rain>.5?0:1}
  if(k==='KeyT')S.hour=(S.hour+1)%24;
  if(k==='KeyQ'){S.yaw=focus().yaw;S.pitch=S.first?-.04:-.15;S.look=0}
}
// Carry the last *unblocked* stride through a jump. A turn on foot can
// brake much harder than a turn in the air. Let go to plant at a door.
function stride(dt,target,aim){
  const ox=p.x,oz=p.z,from=p.bearing??p.yaw;
  const dx=sin(aim),dz=-cos(aim),tx=dx*target,tz=dz*target;
  let vx=sin(from)*p.speed,vz=-cos(from)*p.speed;
  if(p.air||p.jump){
    // A standing take-off needs a push even when running into the bank.
    if(!p.air&&p.speed<.65&&target){
      vx=.8*tx;vz=.8*tz
    }else if(target){
      const control=min(1,dt*2.5/(hypot(tx-vx,tz-vz)||1));
      vx+=(tx-vx)*control;vz+=(tz-vz)*control
    }else{
      const drag=Math.exp(-.18*dt);
      vx*=drag;vz*=drag
    }
  }else if(target){
    // Plant a walking turn precisely in a narrow aisle. Sprinting or
    // doubling back retains more of the previous direction.
    const dot=cos(from-aim),fast=max(0,p.speed-3.04);
    const plant=max(0,min(1-fast,1.5*(1+dot)));
    vx+=(dx*p.speed-vx)*plant;vz+=(dz*p.speed-vz)*plant;
    const braking=max(0,-dot)*fast;
    const gain=1-Math.exp(-dt*max(8,16-2*braking));
    vx+=(tx-vx)*gain;vz+=(tz-vz)*gain
  }else{
    p.speed=0;return 0
  }
  if(vx||vz){
    const face=p.air||p.jump?atan2(vx,-vz):aim;
    p.yaw+=angle(face-p.yaw)*min(1,dt*18);
    const x=p.x+vx*dt,z=p.z+vz*dt;
    if(!S.bridge?.move(x,z)){
      if(!blocked(x,p.z,.25,true))p.x=x;
      if(!blocked(p.x,z,.25,true))p.z=z
    }
  }
  const moved=hypot(p.x-ox,p.z-oz);
  if(moved)p.bearing=atan2(p.x-ox,oz-p.z);
  if(dt>0)p.speed=moved/dt;
  return moved
}
function update(dt){
  S.time+=dt;S.hour=(S.hour+dt/360)%24;
  if(S.autoRain)S.rainTarget=max(0,min(1,.32-.68*cos(S.time/73)));
  S.rain+=((S.rainTarget??.17)-S.rain)*min(1,dt*.29);
  const a=focus(),c=S.car,heading=a.yaw;
  if(a!==p){p.jump=0;p.air=0}
  S.local=world.parked.filter(o=>abs(a.x-o.x)<233&&abs(a.z-o.z)<233);
  const ctx={x:a.x,z:a.z,hour:S.hour,rain:S.rain,car:c,player:a===p&&!S.p.onBridge?p:null,nearby:S.local,blocked:world.blocked};
  let gas=down('KeyW'),reverse=down('KeyS'),left=down('KeyA'),right=down('KeyD');
  const stick=S.touch?.active?S.touch:null;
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
    if(gas&&!c.fail&&!c.running&&c.crank<=0)startEngine();
    c.offroad=world.nearestRoad(c.x,c.z,false).gap>1.6;
    c.wet=S.rain;c.lights=S.headlights===1||!S.headlights&&(S.hour>16.35||S.hour<7.2||S.rain>.56);
    const previousSpeed=c.speed;
    const impacts=cast.drive(c,{gas:gas&&c.running,brake:reverse&&c.running,left,right,walkers:window.life?.nearby?.(S),
      stopOnly:stick?.stopOnly,handbrake:!c.running||down('Space')},dt,blocked);
    if(impacts){
      S.walkerHits+=impacts;
      const force=min(1,.2+abs(c.speed)*.065);
      c.pitchRate+=Math.sign(c.speed)*force*.24;
      S.audio?.pulse(121,44,.21,.34*force,'sine');
      S.audio?.pulse(425,82,.13,.23*force,'noise');
    }
    const miles=abs(c.speed)*dt/1609.344;
    S.miles+=miles;
    window.pixoLog?.move(c,miles,previousSpeed);
    if(c.bump>.2&&!S.bump)S.audio?.bump();
    S.bump=c.bump>.2;
  } else if(a===p){
    let u=+right-left,v=+gas-reverse;
    let shift=down('ShiftLeft','ShiftRight'),walking=down('KeyZ');
    const out=S.wading?.out;
    let target=out?2.1:(u||v)?S.wading?(shift?1.85:1.26):(walking?1.55:shift?6.45:3.04):0;
    if(!out&&!u&&!v&&stick&&(stick.x||stick.y)){
      u=stick.x;v=stick.y;gas=v>.2;
      const reach=min(1,hypot(u,v));
      // The outer third sprints. Leave plenty of travel for a careful indoor step.
      target=S.wading?1.85*reach:reach<.67?reach*4.54:3.04+(reach-.67)*10.33
    }
    const aim=out?atan2(out.x-p.x,p.z-out.z):S.yaw+atan2(u,v);
    const moved=stride(dt,target,aim);
    // One slow airborne stride, instead of cycling the legs over the gap.
    p.phase+=(p.jump||p.air ? .5 : 2)*PI*moved/(1.55+.25*max(0,p.speed-2));
    const floor=S.episode?null:S.p.onBridge?S.bridge.walk(gas):rooms.walk(S,gas);
    const wet=window.pond?.step(S,dt,moved);
    p.y+=((wet??floor??world.surface(p.x,p.z))-p.y)*min(1,dt*19);
    if(p.jump||p.air){
      p.jump-=dt*10.4;p.air=Math.max(0,(p.air||0)+p.jump*dt);
      if(!p.air){p.jump=0;if(!window.pond?.land(S))S.audio?.pulse(192,73,.135,.22,'noise')}
    }
    p.umbrella=!atlas.priors?.inside(p.x,p.z)&&!S.wading&&(!S.room||S.room.openAir)&&S.rain>.62&&p.speed<4
  }
  if(S.hire?.car)ctx.nearby=S.local.concat(S.hire.car);
  bus.update(dt,ctx);
  S.hire?.update(dt,ctx);
  cast.update(dt,{...ctx,nearby:ctx.nearby.concat(bus.cars.filter(o=>dist(o,a)<250))});
  S.ctx=ctx;
  // A taxi can drop us off during this update. Keep the view toward the destination.
  const aboard=a!==p&&a===focus();
  if(S.passenger?.arrived)arrive();
  else if(aboard&&S.first){
    // Steering carries the driver's head with the cabin. After a glance,
    // ease only the remaining neck angle, limiting a long turn to 4 rad/s.
    S.yaw+=angle(a.yaw-heading);
    if(!S.look){
      const delta=angle(a.yaw-S.yaw);
      S.yaw+=Math.sign(delta)*min(dt*4,abs(delta)*(1-Math.exp(-dt*9)))
    }
  }else if(aboard&&!S.look)S.yaw+=angle(a.yaw-S.yaw)*min(1,dt*5.8);
  S.nearCar=null;S.nearStop=null;
  if(a===p&&!S.room&&!S.p.onBridge){
    let d=3.9;
    for(let o of S.local)if(dist(o,p)<d){S.nearCar=o;d=dist(o,p)}
    let stop=bus.nearest(p.x,p.z);
    if(stop&&dist(stop,p)<9)S.nearStop=stop
  }
  if(S.goal&&S.time-lastRoute>.6||lastRoute===-1)reroute();
  if(S.episode)S.after.update(dt);else {S.story?.update(dt);S.orders?.update(dt);S.nightlight?.update(dt)}S.contact?.update();S.audio?.update(dt);S.autosave?.();
}
// Trace the indoor camera along the actual horizontal part of the boom.
// The halls have very low ceilings. Keep the eye below them when looking
// down, and move over Jo's shoulder where a wall cuts the arm short.
function roomCamera(room,yaw,pitch){
  const C=cos(yaw),D=sin(yaw),slope=Math.tan(pitch);
  const reach=room.openAir?3.88:2.72,rise=room.openAir?2.4:.53;
  let back=min(reach*cos(pitch),slope<0?-rise/slope:1.17/max(.01,slope));
  function hit(d,u){
    const x=p.x-D*d+C*u,z=p.z+C*d+D*u,q=rooms.local(room,{x,z});
    // Recessed doors and their lintels project beyond the collision wall.
    if((!room.seamless&&q.z<.36)||q.z>room.d-.36||abs(q.x)>room.w/2-.36)return true;
    return rooms.wall(room,x,z,.16,!room.seamless)||
      (q.z<0&&world.blocked(x,z,.16,true))
  }
  for(let d=.14;d<back+.2;d+=.2){
    let hi=min(d,back);
    if(!hit(hi,0))continue;
    let lo=max(0,d-.2);
    for(let i=0;i<3;i++){
      const m=(lo+hi)*.5;
      if(hit(m,0))hi=m;else lo=m
    }
    back=lo;break
  }
  const tight=max(0,min(1,(1.75-back)*.85));
  // The ruined cathedral and the castle are open to the rain. Ease to
  // one side before the umbrella opens, without snapping back on a sprint.
  const canopy=room.openAir?min(1,max(0,(S.rain-.32)/.3)):0;
  let side=max(.39*tight,.82*canopy);
  if(side){
    // Keep both the endpoint and the short diagonal within the room.
    for(let i=1;i<=6&&side;i++){
      const t=i/6;
      while(side&&hit(back*t,side*t))side=max(0,side-.065)
    }
  }
  const x=p.x-D*back+C*side,z=p.z+C*back+D*side;
  const q=rooms.local(room,{x,z});
  const y=max(room.floor(q.x,q.z)+.53,p.y+1.71+min(rise,(p.air||0)-back*slope));
  return {x,y,z,widen:.15*tight}
}
// Ease the walking camera out of a passing bus's path before it reaches
// the lens. A fast service needs a longer approach than one at the kerb.
function clearBuses(yaw,reach){
  for(const b of bus.cars){
    if(abs(p.x-b.x)>17||abs(p.z-b.z)>17)continue;
    const q=rooms.local(b,p),[w,l]=cast.size(b.type);
    const dx=sin(b.yaw-yaw),dz=cos(b.yaw-yaw),rate=8/max(2.5,b.speed);
    for(let d=0;d<reach;d+=.1){
      const across=abs(q.x+dx*d)-w*.5-.34,along=abs(q.z+dz*d)-l*.5-.34;
      reach=min(reach,max(.12,d+max(0,3*across,rate*along)))
    }
  }
  return reach
}
function camera(){
  let a=focus(),c=S.car||S.hire?.riding,Y=S.yaw,F=S.first;
  let pitch=S.pitch,x=a.x,z=a.z,y=c?1.23:S.passenger?3.05:p.y+1.43;
  let distance=F?0:S.passenger?13:4.48,widen=0;
  if(F){
    if(c){
      let [w,l,h]=cast.size(c.type);
      const seat=(S.car?.355:-.355)*w/1.75;
      x+=seat*cos(c.yaw);z+=seat*sin(c.yaw);y=1.14*h/1.46
    }else if(S.passenger){
      x+=-.56*cos(a.yaw)+3.93*sin(a.yaw);z+=-.56*sin(a.yaw)-3.93*cos(a.yaw);y=3.48
    }else y=p.y+1.58+.026*sin(2*p.phase)*min(1,p.speed)
  }else if(c){
    ({x,y,z,pitch,widen}=chaseCamera(S,c,Y,pitch))
  }else if(S.room){
    ({x,y,z,widen}=roomCamera(S.room,Y,S.pitch))
  }else{
    // Entrance surrounds project forward of the building collision box.
    if(a===p)for(const g of rooms.gates){
      const d=dist(p,g);if(d>6.6)continue;
      const q=rooms.local(g,p),dot=cos(Y-g.yaw);
      if(abs(q.x)<2.9&&q.z<0&&dot>.12)distance=min(distance,max(.14,(-q.z-.44)/dot))
    }
    for(let i=.32;i<distance;i+=.24)if(S.p.onBridge?S.bridge.camera(x-sin(Y)*i,z+cos(Y)*i):world.blocked(x-sin(Y)*i,z+cos(Y)*i,.22,true)&&!window.pond?.contains(x-sin(Y)*i,z+cos(Y)*i)){
      distance=max(.1,i-.33);break
    }
    if(a===p&&!p.onBridge)distance=clearBuses(Y,distance);
    let back=distance*cos(S.pitch);
    x-=sin(Y)*back;z+=cos(Y)*back;y=max(S.p.onBridge?p.y+.4:.46,y-sin(S.pitch)*distance+(S.passenger?.91:.34))
    // The higher end of a stair can occlude the third-person camera on
    // descent. Raise the eye above the tread and keep Jo in the frame.
    if(a===p&&!p.onBridge){
      const deck=atlas.union.level(x,z)
      if(deck>p.y+.05&&y<deck+1.12){
        y=deck+1.12
        pitch=Math.atan2(p.y+1.77-y,back)
      }
    }
  }
  if(a===p&&(!S.room||F))y+=p.air||0;
  const baseScale=min(max(devicePixelRatio||1,S.detail===2?1.4:1),[.8,1.12,1.65][S.detail],Math.sqrt([920000,1800000,3500000][S.detail]/(innerWidth*innerHeight)));
  const scale=resolution.scale(baseScale);
  let v={x,y,z,yaw:Y,interior:F&&a!==p,pitch,hour:S.hour,rain:S.rain,time:S.time,detail:S.detail,
    w:Math.round(innerWidth*scale),h:Math.round(innerHeight*scale),far:[238,332,465][S.detail],
    fov:F?1.18:1.015+widen+min(.14,abs(a.speed||0)*.005)};
  if(F&&(c||S.passenger))v.pane=cast.pane(c||a,v);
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
  S.aisle?.view(v);rooms.view(S,v);atlas.priors?.view(S,v);
  if(S.menu)return S.title.view(v);
  S.after?.view(v);S.darkroom?.view(v);
  return S.portrait?Object.assign(v,S.portrait):v
}
function render(){
  const v=camera();
  S.contact?.capture(v,scene);
  scene(v);
}
function scene(v,exposure=false){
  const a=focus();S.view=v;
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
  for(let c of bus.cars)c.interior=S.passenger===c&&!!(S.first||S.portrait?.deck);
  bus.draw(S.ctx);cast.draw(S.ctx);S.hire?.draw(S.ctx);life.draw(S);window.leam?.draw(S);worldArt.autumn(S);window.pond?.draw(S);window.primrose?.draw(S);atlas.cannon?.draw?.(S);window.piazza?.draw(S);S.after?.draw();
  if(!exposure)S.contact?.actor();
  S.story?.draw();county.trains(S);window.details?.tick(S.hour)
  }
  if(!S.menu&&a===p&&!S.portrait&&!S.aisle?.active&&(!S.first||exposure)&&dist(p,v)>(S.room ? .275 : .52))cast.person(p,0);
  rooms.actors(S);if(!S.episode){S.orders?.draw();S.nightlight?.draw()}window.kenilworth?.hands(S);
  const stats=renderer.frame(v,groups,G.end());
  if(exposure)return;
  S.stats=stats;
  if(!S.menu){
    S.ui.paint();S.markers.paint(v);
    if(S.episode)S.after.paint();else {S.orders?.paint();S.nightlight?.paint();S.cab?.paint()}
    S.darkroom?.paint();
    if(S.touch?.active){S.touch.paint();S.ui.touchHUD?.()}
  }
  S.frames++
}
// Only the 3D raster changes. Keep the selected scene detail, the HUD and
// the photo canvas intact. Never infer load from the 30 fps cap or a pause.
S.adaptive=false;
const resolution=S.resolution=(()=>{
  let step=0,previous,average=1000/60,slow=0,fast=0,hold=0;
  let width,height,ratio,preset;
  const fixed=()=>!S.adaptive||S.limit||test;
  const suspended=()=>S.menu||S.panel||S.photo||S.portrait;
  function pause(ms){
    previous=undefined;average=1000/60;slow=fast=0;hold=ms
  }
  function observe(now){
    if(fixed()){
      if(previous!==undefined||step)pause(900);
      step=0;return
    }
    if(preset!==S.detail||width!==innerWidth||height!==innerHeight||ratio!==devicePixelRatio){
      width=innerWidth;height=innerHeight;ratio=devicePixelRatio;preset=S.detail;
      step=0;pause(900)
    }
    if(suspended()||document.hidden||!document.hasFocus()||scrollX||scrollY||
        window.visualViewport?.offsetLeft||window.visualViewport?.offsetTop){
      pause(900);return
    }
    if(previous===undefined){previous=now;return}
    const dt=now-previous;previous=now;
    if(dt<=0||dt>100){pause(900);return}
    if(hold>0){hold-=dt;return}
    // Smooth real animation intervals independently of the simulation's
    // clamped dt. A single streaming hitch should never resize the canvas.
    average+=(dt-average)*(1-Math.exp(-dt/640));
    slow=average>20.5?slow+dt:0;
    fast=average<17.8?fast+dt:0;
    if(step<3&&slow>=1600){step++;pause(3000)}
    else if(step>0&&fast>=8500){step--;pause(3000)}
  }
  function scale(base){
    if(!step||fixed()||suspended()||S.detail!==preset)return base;
    if(S.touch?.active)return base*(1-.06*step);
    return min(base,max(base*(1-.06*step),960/innerWidth,540/innerHeight))
  }
  return {observe,scale}
})();
function loop(now){
  resolution.observe(now);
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
