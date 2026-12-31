/* A save follows this file's localStorage origin. Never serialise live graphs. */
(() => {
'use strict'
const S=game,cross=S.query.has('seedJourney')||S.query.has('resumeJourney');
const id='millweir:lastbus:3'+(cross?':checks:restart':S.test?':checks:'+location.search:'');
const opts=['volume','detail','limit','sensitivity','adaptive'];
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
  const data={deck:S.p.onBridge?S.bridge.position():undefined,first:S.walkView??false,...Object.fromEntries(keys.map(k=>[k,S[k]])),p:coords(p),car:world.parked.indexOf(car),bay:bays.get(car),
    moves:world.parked.flatMap((o,i)=>o.attempt?[[i,o.type,...Object.values(coords(o)),o.attempt,bays.get(o)]]:[]),
    engine:car&&{running:!!car.running,crank:Math.max(0,car.crank||0),fail:!!car.fail,lights:S.headlights},
    goalRef:reference(S.goal),busGoalRef:reference(S.busGoal),goal:S.goal===world.parked[0]?'Pixo':S.goal?.name};
  return data
}
function save(){
  if(S.menu||S.episode||disabled||S.test&&!S.query.has('vault')&&!S.query.has('save')&&!S.query.has('journey')&&!S.query.has('houseCheck')&&!S.query.has('cabDesk')&&!S.query.has('theatres')&&!S.query.has('concourse')&&!cross)return false;
  try{localStorage.setItem(id,JSON.stringify(snapshot()));S.options();last=S.time;return true}
  catch{disabled=true;S.say('Local storage unavailable. This session won’t be saved.',6);return false}
}
function load(){
  if(S.test&&!S.query.has('vault')&&!S.query.has('save')&&!S.query.has('journey')&&!S.query.has('houseCheck')&&!S.query.has('cabDesk')&&!S.query.has('theatres')&&!S.query.has('concourse')&&!cross)return;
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
  S.car=null;S.warp(data.p,data.p.yaw);
  if(data.deck&&!data.recovered)S.bridge?.restore(data.deck);
  S.first=S.walkView=!!data.first;S.pitch=S.first?-.045:-.15;
  const vehicle=data.bay?byBay.get(data.bay):world.parked[data.car];
  if(vehicle&&world.dist(vehicle,data.p)<.5){
    S.car=vehicle;S.car.parked=false;S.car.running=data.engine?.running??true;S.car.crank=data.engine?.crank||0;
    S.car.fail=!!data.engine?.fail;S.headlights=data.engine?.lights||0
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
