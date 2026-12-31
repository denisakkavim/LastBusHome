/* Meter & Meteor. The booking slip and radio strip share the car's live
   assignment. The driver, route, kerbs and the E action belong to hire.js. */
(() => {
'use strict'
const S=game,U=S.ui,desk='Meter &amp; Meteor &nbsp; / &nbsp; Private hire';
const marker='<span class="mmMark" aria-hidden="true"><svg viewBox="0 0 54 28" fill="none" stroke="currentColor" stroke-width="3.4"><path d="M1 24 11 5l6 13 8-13 7 17m-13 1 7-14M2 12h7M11 24l4-8"/><circle cx="41" cy="14" r="9"/><path d="m38 16 7-5"/></svg></span>';
const clean=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const name=q=>q===world.parked[0]?'Your red Pixo':clean(q.name);
const seconds=t=>t<60?Math.max(1,Math.ceil(t))+' sec':Math.floor(t/60)+' min'+(t%60<10?'':' '+Math.floor(t%60/10)*10+' sec');
const countdown=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const money=n=>'£'+n.toFixed(2);
const walk=d=>d<5?'By the kerb':U.fmt(d)+' on foot';
const where=k=>clean(k.street||k.name);
// A voice from the radio, then one little observation from inside the car.
const calls={
  Ledger:['“I’ve got you down as radio. That’s both ways, by the way.”','“My lad keeps the little paper receipts. Makes a fortune at Monopoly.”'],
  Sparrow:['“I’m on the way. Give us a wave. I’ve got three people looking at their phones.”','“Can you hear that? That’s your station. It only comes in if I leave the heater off.”'],
  Frost:['“Just coming round. You’ll know me by the one clean wheel.”','“Fresh air or the big coat? You can’t have both or the windows go.”'],
  Rook:['“I’ll be on the kerb. Mind the puddle when you get in.”','“There’s a pound coin in that door pocket. If you can get it out, it’s yours.”']
};
const booking=()=>S.hire?.trip;
const lastStop=()=>atlas.pois.find(p=>p.name===S.jobs.cabStop);
function choose(){
  U.map();
  const input=S.$('search');
  input?.focus();input?.select()
}
function plate(t){
  return '<span class="mmPlate">'+clean(t.plate)+'</span>'
}
function card(title,copy,rows){
  U.card('cab',desk,title,copy,rows);
  const sig=S.$('sheet').querySelector('.signal');
  if(sig)sig.outerHTML=marker
}
function slip(t,live=false){
  const aboard=t.phase==='riding',pending=t.phase==='coming';
  const d=live?world.dist(S.p,t.pickup):t.pickupWalk,eta=live?t.eta:t.wait;
  const from=aboard?'Collected':live&&!pending?'Waiting now':'In about '+seconds(eta);
  return '<div class="mmSlip"><div class="mmDriver">'+plate(t)+'<strong>'+clean(t.driver)+'</strong><span>'+clean(t.colour)+' saloon</span></div>'+
    '<div class="mmItinerary"><div><small>'+from+'</small><b>'+where(t.pickup)+'</b><span>'+(aboard?'On board':walk(d))+'</span></div>'+
    '<div><small>Set down</small><b>'+where(t.drop)+'</b><span>'+walk(t.walk)+'</span></div></div>'+
    '<div class="mmAccount"><span>'+U.fmt(t.distance)+' &nbsp; · &nbsp; '+seconds(t.seconds)+' drive</span><span>Student radio tab &nbsp; <strong>'+money(t.fare)+'</strong></span></div></div>'
}
function booked(t){
  const on=t.phase==='riding';
  const actions=on?[['Enjoy the ride'],['Skip to the drop',()=>S.hire.use()]]:
    [['Back to the kerb',()=>S.navigate(t.pickup)],['Cancel cab',()=>S.hire.cancel()]];
  card(name(t.goal),slip(t,true)+'<p class="mmLine">'+(on?
    'About '+seconds(t.eta)+' left. Press <b>E</b> in the car to skip ahead.':
    'Look for the plate. Press <b>E</b> beside the car when it stops.')+'</p>',actions)
}
function book(q){
  if(booking())return booked(booking());
  const t=S.hire.quote(q);
  if(!t.ok)return card('No car booked','<p>'+clean(t.reason)+'</p>',[["Try another stop",choose],['Keep walking']]);
  card(name(q),slip(t)+'<p class="mmLine">Fare covered by student radio. Meet the car and press <b>E</b> to get in.</p>',[
    ['Book cab',()=>{
      if(S.hire.request(q)&&atlas.pois.includes(q))S.jobs.cabStop=q.name
    }],['Change destination',choose],['Keep walking']
  ])
}
function open(){
  const t=booking();
  if(t)return booked(t);
  if(S.room||S.passenger||S.car||S.jobs.run||S.episode)return S.say(S.jobs.run?'Finish the delivery before calling a cab.':'Call a cab on foot outside.',3);
  const q=S.busGoal||S.goal;
  if(q&&world.dist(S.p,q)>=35)return book(q);
  const actions=[['Pick a destination on the map',choose]];
  const options=new Set([lastStop(),S.story.dest(),...['The Piazza','The Parade','Broadgate','Jo’s house'].map(n=>atlas.pois.find(o=>o.name===n))]);
  for(const p of options)if(p&&world.dist(p,S.p)>=35)actions.push([p.name,()=>book(p)]);
  actions.push(['Keep walking']);
  card('Where to?', '<p>Pick a stop below or use the map. Press <b>H</b> on a pin for the fare and nearest pickup.</p>',actions)
}
function key(e){
  if(!S.hire||e.code!=='KeyH'||S.panel||S.photo||S.episode||S.menu||e.target?.tagName==='INPUT')return false;
  if(!e.repeat){S.audio?.unlock();open()}
  return true
}
let tag=null,stamp='',seen,phase,since=0;
function paint(){
  const t=booking();
  if(!t||S.episode||S.room||S.photo){
    if(tag){tag.remove();tag=null;stamp=''}
    if(!t)seen=phase=null;
    return
  }
  if(!tag){
    tag=document.createElement('div');tag.id='dispatch';
    S.$('hud').append(tag)
  }
  if(t!==seen||t.phase!==phase){since=S.time;seen=t;phase=t.phase}
  const prompt=S.hire.prompt();
  if(prompt)S.$('prompt').innerHTML=prompt;
  const riding=phase==='riding',arrived=phase==='waiting';
  const line=calls[t.driver]?.[riding?1:0];
  const timer=arrived?'Waiting':(riding?'Drop in ':'Pickup in ')+countdown(t.eta);
  const destination=riding?name(t.goal):where(t.pickup);
  const progress=riding?Math.max(0,Math.min(1,1-t.remaining/t.distance)):0;
  const detail=riding?U.fmt(t.remaining)+' left':walk(world.dist(S.p,t.pickup));
  const quote=!arrived&&S.time-since<5.5&&line;
  const hint=riding&&S.time-since>6&&t.eta<16&&t.walk>8?'From '+where(t.drop)+' · '+walk(t.walk):'';
  const status='<div class="mmHead">'+marker+'<small>'+timer+'</small><kbd>H</kbd></div>'+
    '<div class="mmFocus">'+destination+'</div><div class="mmTail">'+
    (riding?'<span class="mmProgress"><i style="width:'+Math.round(progress*100)+'%"></i></span>':plate(t))+
    '<strong>'+clean(t.driver)+'</strong><span>'+detail+'</span></div>'+
    (quote||hint?'<div class="mmSays">'+(quote||hint)+'</div>':'');
  if(status!==stamp){tag.innerHTML=status;stamp=status}
}
S.cab={open,book,key,paint}
})();
