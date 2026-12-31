/* A save follows this file's localStorage origin. Never serialise live graphs. */
(() => {
'use strict'
const S=game,cross=S.query.has('seedJourney')||S.query.has('resumeJourney');
const id='millweir:lastbus:3'+(cross?':checks:restart':S.test?':checks:'+location.search:'');
const opts=['volume','detail','limit','sensitivity'];
S.options=()=>{try{localStorage.setItem(id+':options',JSON.stringify(Object.fromEntries(opts.map(k=>[k,S[k]]))))}catch{}};
S.readOptions=()=>{
  try{const saved=JSON.parse(localStorage.getItem(id+':options'));
    for(const k of opts)if(saved&&k in saved)S[k]=saved[k]
  }catch{}
};
S.readSave=()=>{
  let data;
  try{data=JSON.parse(localStorage.getItem(id))}catch{return}
  if(!data||!valid(data.p)||!Number.isInteger(data.stage)||data.stage<0||data.stage>9||!Array.isArray(data.moves)||!data.choices||!data.jobs||!Array.isArray(data.discovered)||!Number.isFinite(data.hour))return;
  return data
};
const keys=['hour','time','rain','autoRain','rainTarget','free','volume','detail','stage','choices','discovered','jobs','miles','recorded','mix','limit','visits','finds','sensitivity'];
let last=0,disabled=false;
const coords=o=>({x:o.x,z:o.z,yaw:o.yaw});
const valid=o=>o&&Number.isFinite(o.x)&&Number.isFinite(o.z)&&Number.isFinite(o.yaw)&&!world.blocked(o.x,o.z,.21);
function save(){
  if(S.menu||disabled||S.test&&!S.query.has('save')&&!S.query.has('journey')&&!cross)return false;
  const car=S.car,p=S.room?rooms.street(S):S.passenger?bus.nearest(S.passenger.x,S.passenger.z):S.focus();
  const data={...Object.fromEntries(keys.map(k=>[k,S[k]])),p:coords(p),car:world.parked.indexOf(car),
    moves:world.parked.flatMap((o,i)=>o.attempt?[[i,o.type,...Object.values(coords(o)),o.attempt]]:[]),
    goal:S.goal===world.parked[0]?'Pixo':S.goal?.name};
  try{localStorage.setItem(id,JSON.stringify(data));S.options();last=S.time;return true}
  catch{disabled=true;S.say('Local storage unavailable. This session won’t be saved.',6);return false}
}
function load(){
  if(S.test&&!S.query.has('save')&&!S.query.has('journey')&&!cross)return;
  if((cross||S.query.has('journey'))&&!S.frames)return;
  const data=S.readSave();if(!data)return;
  for(let k of keys)if(k in data)S[k]=data[k];
  S.readOptions();S.journal=[];
  for(const s of S.story.story.slice(0,S.stage)){
    S.journal.push({title:s.title,clip:s.clip,tape:s.tape,answer:s.answers()[S.choices[s.key]||0],page:s.scene(),name:typeof s.name==='function'?s.name():s.name})
  }
  for(const [i,type,x,z,yaw,attempt] of data.moves){
    const o=world.parked[i];
    if(o?.type===type&&valid({x,z,yaw}))Object.assign(o,{x,z,yaw,attempt,parked:true,speed:0})
  }
  S.car=null;S.warp(data.p,data.p.yaw);
  if(data.car>=0&&world.parked[data.car]&&world.dist(world.parked[data.car],data.p)<.5){
    S.car=world.parked[data.car];S.car.parked=false;S.car.running=true;S.car.crank=0
  }
  S.navigate(data.goal==='Pixo'?world.parked[0]:atlas.pois.find(o=>o.name===data.goal)||bus.platforms.find(o=>o.name===data.goal)||S.story.dest());
  last=S.time;S.say('Welcome back  ·  J for your field book',3);
}
function restart(){
  S.ui.card('restart','Field book','Start again?','<p>This replaces the saved journey in this browser, including your recordings and deliveries.</p>',[
    ['Keep playing'],['Start a new journey',()=>{disabled=true;try{localStorage.removeItem(id)}catch{}location.reload()}]
  ])
}
S.save=save;S.load=load;S.restart=restart;
if(cross)S.clearCheck=()=>{localStorage.removeItem(id);localStorage.removeItem(id+':options');disabled=true};
S.autosave=()=>{if(S.time-last>12)save()};
window.addEventListener('pagehide',save)
})();
