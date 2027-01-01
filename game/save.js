/* A save follows this file's localStorage origin. Never serialise live graphs. */
(() => {
'use strict'
const S=game,cross=S.query.has('seedJourney')||S.query.has('resumeJourney');
const id='millweir:lastbus:3'+(cross?':checks:restart':S.test?':checks:'+location.search:window.previewBuild?':preview':'');
const testReadOnly=S.test&&!cross&&!['vault','save','journey','houseCheck','cabDesk','theatres','concourse','aisle'].some(k=>S.query.has(k));
const opts=['volume','detail','limit','sensitivity','adaptive','thumbFit'];
S.options=()=>{try{localStorage.setItem(id+':options',JSON.stringify(Object.fromEntries(opts.map(k=>[k,S[k]]))))}catch{}};
S.readOptions=()=>{
  try{const saved=JSON.parse(localStorage.getItem(id+':options'));
    for(const k of opts)if(saved&&k in saved)S[k]=saved[k]
  }catch{}
};
S.readSave=()=>{
  try{return prepare(JSON.parse(localStorage.getItem(id)))}catch{}
};
function prepare(data){
  if(!data||!coordinate(data.p)||!Number.isInteger(data.stage)||data.stage<0||data.stage>9||!Array.isArray(data.moves)||!data.choices||!data.jobs||!Array.isArray(data.discovered)||!Number.isFinite(data.hour))return;
  // A legitimate old pavement may have become a wall or a lake.
  // Recover only the position. Never discard the player's story for a map edit.
  if(!valid(data.p)){
    const replacement=refuge(data.p);
    if(!replacement)return;
    data.p=replacement;data.car=-1;data.bay=null;data.recovered=true
  }
  return data
};
const keys=['hour','time','rain','autoRain','rainTarget','free','volume','detail','stage','choices','discovered','jobs','miles','recorded','mix','limit','visits','finds','sensitivity'];
let last=0,disabled=false;
// Parked arrays can grow as roads are added. A new save follows the
// car from its original bay, even after it has moved or the order changes.
const bay=o=>[o.type,o.seed,o.x.toFixed(3),o.z.toFixed(3)].join('/');
const bays=new Map(world.parked.map(o=>[o,bay(o)]));
const byBay=new Map([...bays].map(([o,id])=>[id,o]));
const coords=o=>({x:o.x,z:o.z,yaw:o.yaw});
const coordinate=o=>o&&Number.isFinite(o.x)&&Number.isFinite(o.z)&&Number.isFinite(o.yaw);
const valid=o=>coordinate(o)&&!world.blocked(o.x,o.z,.25);
function refuge(p){
  let best,distance=150;
  for(const q of [...world.nodes.filter(n=>n.edges.some(e=>e.road.kind==='path')), ...atlas.pois, ...bus.platforms]){
    const d=world.dist(q,p);
    if(d>=distance||world.blocked(q.x,q.z,.5)||world.parked.some(v=>world.dist(q,v)<3))continue;
    if(world.nearestRoad(q.x,q.z,false).gap<.25)continue;
    distance=d;best={x:q.x,z:q.z,yaw:p.yaw}
  }
  // An old save can sit in a new barrier a long way from any named
  // footpath. In that case check both verges, starting beside the save.
  if(!best){
    const {road:s,gap}=world.nearestRoad(p.x,p.z,false)
    if(s?.road.kind==='motorway'&&gap<1){
      const v=(p.z-s.z)*s.cos-(p.x-s.x)*s.sin
      for(const offset of [0,4,-4,8,-8,12,-12])for(const k of [-1,1]){
        const q=world.point(s,k*(s.w*.5+2.1),v+offset),d=world.dist(p,q)
        if(d>=distance||world.nearestRoad(q.x,q.z,false).gap<.7||world.blocked(q.x,q.z,.65))continue
        if(world.parked.some(car=>world.dist(car,q)<3))continue
        distance=d;best={...q,yaw:p.yaw}
      }
    }
  }
  return best
}
// A pavement, a stop and a building can all have the same name.
function reference(q){
  if(!q)return null;
  const kind=q===world.parked[0]?'car':q.lines?'stop':atlas.pois.includes(q)?'place':q.kind==='street'?'street':'point';
  return {kind,name:q.name,x:q.x,z:q.z}
}
function resolve(ref){
  if(!ref)return null;
  if(ref.kind==='car')return world.parked[0];
  if(ref.kind==='place')return atlas.pois.find(o=>o.name===ref.name)||null;
  if(!Number.isFinite(ref.x)||!Number.isFinite(ref.z))return null;
  if(ref.kind==='stop'){
    const stop=bus.platforms.find(p=>p.name===ref.name);
    if(stop&&world.dist(stop,ref)<.1)return stop;
    const side=bus.nearest(ref.x,ref.z);
    return side?.name===ref.name?side:stop
  }
  if(['point','street'].includes(ref.kind)&&typeof ref.name==='string')return {...ref,name:ref.name.replace(/[<>]/g,'')};
  return null
}
function snapshot(){
  const car=S.car,p=S.p.onBridge?S.bridge.ground:S.room?rooms.street(S):S.hire?.riding?S.hire.kerb():S.passenger?bus.nearest(S.passenger.x,S.passenger.z):window.pond?.bank(S)??S.focus();
  const data={deck:S.p.onBridge?S.bridge.position():undefined,first:S.walkView??false,
    driverView:car?(S.darkroom?.journeyView??S.first):S.driverView,...Object.fromEntries(keys.map(k=>[k,S[k]])),p:coords(p),car:world.parked.indexOf(car),bay:bays.get(car),
    moves:world.parked.flatMap((o,i)=>o.attempt?[[i,o.type,...Object.values(coords(o)),o.attempt,bays.get(o)]]:[]),
    engine:car&&{running:!!car.running,crank:Math.max(0,car.crank||0),fail:!!car.fail,lights:S.headlights},
    goalRef:reference(S.goal),busGoalRef:reference(S.busGoal),goal:S.goal===world.parked[0]?'Pixo':S.goal?.name};
  return data
}
function save(){
  if(S.menu||S.episode||disabled||testReadOnly)return false;
  try{localStorage.setItem(id,JSON.stringify(snapshot()));S.options();last=S.time;return true}
  catch{disabled=true;S.say('Local storage unavailable. This session won’t be saved.',6);return false}
}
// The road a vehicle came from can disappear while Jo has it across town.
// Its original bay key carries its type and colour seed. Keep that identity
// for the next trip too. Never turn the old array index into a different car.
function guestCar(m){
  const [,type,x,z,yaw,attempt,id]=m
  const seed=Number(id?.split('/')[1])
  if(!['taxi','van','estate','hatch'].includes(type)||!id.startsWith(type+'/')||
    !Number.isInteger(seed)||seed<0||seed>=1e8||!valid({x,z,yaw}))return
  const [w,l]=cast.size(type),s=Math.sin(yaw),c=Math.cos(yaw)
  // Conservative clearance specifically for the cross-version case.
  const nearby=world.parked.filter(p=>Math.abs(x-p.x)<7&&Math.abs(z-p.z)<7)
  for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++){
    const d=i*(l/2-.25)/3,u=j*(w/2-.25)
    const a=x+s*d+c*u,b=z-c*d+s*u
    if(world.blocked(a,b,.27))return
    for(const p of nearby){
      const [pw,pl]=cast.size(p.type),dx=a-p.x,dz=b-p.z
      const v=Math.sin(p.yaw),h=Math.cos(p.yaw)
      if(Math.abs(dx*h+dz*v)<pw/2+.27&&Math.abs(dx*v-dz*h)<pl/2+.27)return
    }
  }
  const car={x,z,yaw,seed,type,attempt,parked:true,speed:0}
  bays.set(car,id);byBay.set(id,car);world.parked.push(car)
}
function load(){
  if(testReadOnly)return;
  if((cross||S.query.has('journey')||S.query.has('vault'))&&!S.frames)return;
  const data=S.readSave();if(!data)return;
  for(let k of keys)if(k in data)S[k]=data[k];
  S.readOptions();S.journal=[];
  for(const s of S.story.story.slice(0,S.stage)){
    S.journal.push({title:s.title,clip:s.clip,tape:s.tape,answer:s.answers()[S.choices[s.key]||0],page:s.scene(),name:typeof s.name==='function'?s.name():s.name})
  }
  for(const [i,type,x,z,yaw,attempt,id] of data.moves){
    const o=id?byBay.get(id):world.parked[i];
    if(o?.type===type&&valid({x,z,yaw}))Object.assign(o,{x,z,yaw,attempt,parked:true,speed:0})
  }
  // Restore existing vehicles first, so a returning visitor cannot occupy
  // the space left by a car which was itself driven to another address.
  const away=data.moves.filter(m=>m[6]&&!byBay.has(m[6]))
  if(away.length){
    const active=away.find(m=>m[6]===data.bay)
    if(active)guestCar(active)
    for(const m of away)if(m!==active&&!byBay.has(m[6]))guestCar(m)
    if(active&&!byBay.has(data.bay)){
      const kerb=refuge(data.p)
      if(kerb){data.p=kerb;data.recovered=true}
    }
  }
  S.car=null;S.warp(data.p,data.p.yaw);
  if(data.deck&&!data.recovered)S.bridge?.restore(data.deck);
  // Older saves carried only the walking preference. Keep its previous
  // Continue behaviour until a driver picks a separate view with V.
  S.driverView=typeof data.driverView==='boolean'?data.driverView:undefined;
  S.first=S.walkView=!!data.first;S.pitch=S.first?-.045:-.15;
  const vehicle=data.bay?byBay.get(data.bay):world.parked[data.car];
  if(vehicle&&world.dist(vehicle,data.p)<.5){
    S.car=vehicle;S.car.parked=false;S.car.running=data.engine?.running??true;S.car.crank=data.engine?.crank||0;
    S.car.fail=!!data.engine?.fail;S.headlights=data.engine?.lights||0;
    S.first=S.driverView??S.walkView;S.pitch=S.first?-.045:-.18
  }
  S.busGoal=resolve(data.busGoalRef);
  S.navigate('goalRef' in data?resolve(data.goalRef):data.goal==='Pixo'?world.parked[0]:atlas.pois.find(o=>o.name===data.goal)||bus.platforms.find(o=>o.name===data.goal)||S.story.dest());
  last=S.time;S.say(data.recovered?'The map has changed  ·  Resumed nearby on foot':'Welcome back  ·  J for your field book',data.recovered?6:3);
}
// Portable files share the exact snapshot used by autosave. Keep the live
// tab until the replacement is durable, then silence its pagehide/blur saves.
const previous=id+':previous';
S.journeyStore={
  prepare,
  current:()=>S.menu?S.readSave():snapshot(),
  previous(){try{return JSON.parse(localStorage.getItem(previous))}catch{}},
  replace(data){
    if(S.episode||disabled)return false;
    try{
      const old=S.menu?localStorage.getItem(id):JSON.stringify(snapshot());
      const backup=localStorage.getItem(previous),incoming=JSON.stringify(data);
      if(old!==null)localStorage.setItem(previous,old);
      try{localStorage.setItem(id,incoming)}
      catch{
        if(backup===null)localStorage.removeItem(previous);
        else localStorage.setItem(previous,backup);
        return false
      }
      disabled=true;
      return true
    }catch{return false}
  }
};
function restart(){
  S.ui.card('restart','Field book','Start again?','<p>This replaces the saved journey on this device, including your recordings and deliveries.</p>',[
    ['Keep playing'],['Start a new journey',()=>{disabled=true;try{localStorage.removeItem(id)}catch{}location.reload()}]
  ])
}
S.save=save;S.load=load;S.restart=restart;
if(cross)S.clearCheck=()=>{localStorage.removeItem(id);localStorage.removeItem(id+':options');disabled=true};
S.autosave=()=>{if(S.time-last>12)save()};
window.addEventListener('pagehide',save)
})();
