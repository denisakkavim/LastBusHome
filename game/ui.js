/* On foot, on the road, on air. All the keys for the pause overlay live
   here so they can be consumed before the simulation reads movement. */
(() => {
'use strict'
const S=game,{$}=S,{min,max,PI,hypot,abs,round,cos,sin}=Math;
const last=new Map();
function html(id,text){
  if(last.get(id)!==text||!$(id).hasChildNodes()&&text){$(id).innerHTML=text;last.set(id,text)}
}
const fmt=d=>d>999?(d/1000).toFixed(1)+' km':round(d)+' m';
const time=()=>[Math.floor(S.hour),Math.floor(S.hour*60)%60].map(n=>String(n).padStart(2,'0')).join(':');
const labels={pixo:'Nissan Pixo',hatch:'hatchback',estate:'estate',taxi:'taxi',van:'van'};
const wave='<i class="signal" aria-hidden="true">'+[26,49,91,57,100,47,72,34,20].map(h=>'<i style="height:'+h+'%"></i>').join('')+'</i>';
const key=(k,name)=>'<span><kbd>'+k+'</kbd>'+name+'</span>';
const svg=path=>'<svg viewBox="0 0 28 28" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
const weather={
 rain:svg('M6 17a4.5 4.5 0 0 1 0-9a7 7 0 0 1 13.5 1a4 4 0 1 1 2 8H6 M10 20l-2 4m8-4-2 4m7-4-2 4'),
 day:svg('M8 14a6 6 0 1 0 12 0a6 6 0 1 0-12 0M14 2v3m0 18v3M2 14h3m18 0h3M6 6l2 2m12 12 2 2M22 6l-2 2m-12 12-2 2'),
 night:svg('M13 3a11 11 0 0 0 11 16A11 11 0 1 1 13 3z'),
 cloud:svg('M7 21a5 5 0 0 1 0-10a7 7 0 0 1 13.5 1a4.5 4.5 0 0 1 1 9z')
};
function close(){
  S.portrait=null;document.body.classList.remove('talking','inMenu');
  S.panel=null;$('sheet').hidden=true;$('sheet').replaceChildren();S.keys.clear();S.redraw=true;
  S.guide?.dismiss?.()
}
function panel(name,content){
  S.pointer?.release();S.audio?.pause();S.guide?.dismiss?.();
  S.keys.clear();S.panel=name;let sheet=$('sheet');sheet.dataset.kind=name;sheet.hidden=false;sheet.innerHTML=content;sheet.scrollTop=0;
  document.body.classList.toggle('talking',name==='chapter');
  document.body.classList.add('inMenu');
  return sheet
}
function mark(b,scroll=true){
  if(!b||b.classList.contains('chosen'))return;
  document.querySelector('#sheet .chosen')?.classList.remove('chosen');b.classList.add('chosen');
  if(scroll)b.scrollIntoView({block:'nearest'})
}
const navHint=(name)=>'<footer class="shellHint">'+key(name==='journal'?'← ↑ ↓ →':'↑ ↓','Select')+key('↵','Confirm')+key('Esc','Close')+'</footer>';
function card(name,kicker,title,text,actions){
  const box=panel(name,'<article class="paper"><small>'+wave+kicker+'</small><h1>'+title+'</h1><section class="passage">'+text+'</section><div class="actions"></div>'+navHint(name)+'</article>');
  const list=box.querySelector('.actions');
  for(let [i,[title,cb]] of actions.entries()){
    const b=document.createElement('button');b.textContent=title;
    if(i<9&&name!=='journal')b.dataset.shortcut=i+1;
    b.onclick=()=>{S.audio?.click();close();cb?.()};
    list.append(b)
  }
  mark(list.firstElementChild,false)
}
function help(){
  const pairs=[
    ['W A S D','Move or drive'],['Mouse  /  ↑ ↓ ← →','Look around'],
    ['Shift  /  Z','Sprint or stroll'],['V  /  Q','View or centre'],
    ['E','Doors, vehicles, bus stops'],['F','Talk or inspect'],
    ['Space','Jump or hold to record'],['I  /  L  /  G','Ignition, lights, horn'],
    ['M','Map and fast travel'],['J','Field book and free roam'],
    ['C  /  B','Camera and activities'],['T  /  R','Time and rain'],
    ['H','Book or check a minicab'],['X','Photo album'],
    ['P','Hide instruments'],['Esc','Release mouse or pause']
  ];
  const controls=pairs.map(([key,text])=>'<li><strong>'+key+'</strong>'+text+'</li>').join('');
  card('help','Mill Weir Studio   /   October 2018','Last Bus Home',
  '<ul class="bindings">'+controls+'</ul><p class="briefing">Move to look freely. Walk through a mint door to go inside. Gold dots mark things to inspect. In a cab or bus, E skips ahead. In a car, S brakes then reverses. Space is the handbrake.</p>',
  [['Resume'],['Open map',map],['Field book',()=>S.story.journal()],['After hours',()=>S.activities.open()],['Options',()=>settings()],['Save journey',()=>{if(S.save())S.say('Journey saved')}],['Return to the Parade',()=>S.warp(atlas.start)],['Title screen',()=>S.title.back()],['Start again',S.restart]])
}
function settings(selected=0){
  function cycle(name,list){
    const i=list.indexOf(S[name]);S[name]=list[(i+1)%list.length];S.options?.();
    settings(selected)
  }
  const rows=[
    ['Volume',Math.round(S.volume*100)+'%','volume',[0,.25,.55,.8,1]],
    ['Mouse sensitivity',(S.sensitivity||1)+'×','sensitivity',[.5,1,1.5,2]],
    ['Graphics',['Economy','Balanced','Fine'][S.detail],'detail',[0,1,2]],
    ['Frame cap',S.limit?'30':'Display','limit',[false,true]],
    ['Weather',S.autoRain?'Automatic':'Manual','autoRain',[false,true]],
    ['Resolution',S.adaptive?'Adaptive':'Fixed','adaptive',[false,true]]
  ];
  if(!S.sensitivity)S.sensitivity=1;
  S.limit=!!S.limit;
  card('options','Pause   /   Preferences','Options','<p>Adaptive resolution trims the picture size when play slows. Photo mode and the 30 fps cap use fixed resolution.</p>',[...rows.map(([t,v,k,set],i)=>[t,()=>{selected=i;cycle(k,set)}]),...(S.vault?[['Journey files',()=>S.vault.open(()=>settings(rows.length))]]:[]),['Back',help]]);
  const btns=document.querySelectorAll('#sheet .actions button');
  for(let i=0;i<rows.length;i++){
    const x=document.createElement('span');x.textContent=rows[i][1]+'   ›';btns[i].append(x)
  }
  mark(btns[selected])
}
function buses(p){
  let actions=[];
  for(let l of atlas.lines.filter(l=>p.lines.includes(l.name)))for(let name of l.stops){
    if(name!==p.name)actions.push([l.name+'  ·  '+name,()=>S.board(p,name)])
  }
  actions.push(['Stay here']);card('buses','Bus stop  /  '+p.lines.join(' • '),p.name,'<p>Choose a stop. V takes you upstairs. F to talk, G to ring the bell. E skips to your stop.</p>',actions)
}
// Campus polygons share the same world axes as water and road segments.
// Cache the irregular paths once and cull by their actual reach. A wing
// can still be on the radar after the main block has left the screen.
const outlines=new WeakMap();
function footprint(b){
  let shape=outlines.get(b.outline);
  if(shape)return shape;
  const path=new Path2D();
  let reach=0;
  for(const [x,z] of b.outline){
    path.lineTo(x,z);
    reach=max(reach,abs(x-b.x),abs(z-b.z))
  }
  path.closePath();
  shape={path,reach};
  outlines.set(b.outline,shape);
  return shape
}
// The point supplied by the route book is already in world coordinates.
function insideLot(ctx,b,q){
  if(b.outline?.length>=3){
    ctx.save();ctx.resetTransform();
    const hit=ctx.isPointInPath(footprint(b).path,q.x,q.z);
    ctx.restore();return hit
  }
  const c=Math.cos(b.yaw),s=Math.sin(b.yaw),x=q.x-b.x,z=q.z-b.z;
  return abs(x*c+z*s)<b.w/2&&abs(z*c-x*s)<b.d/2
}
function plot(ctx,o,k,rot,mini,pixel=1){
  const w=ctx.canvas.width,h=ctx.canvas.height,span=hypot(w,h)/(2*k);
  const ok=(p,r)=>abs(p.x-o.x)<span+r&&abs(p.z-o.z)<span+r;
  ctx.fillStyle=mini?'#102127':'#122429';ctx.fillRect(0,0,w,h);
  ctx.save();ctx.translate(w/2,h/2);ctx.rotate(-rot);ctx.scale(k,k);ctx.translate(-o.x,-o.z);
  function line(points,color,size){
    ctx.beginPath();for(let [x,z] of points)ctx.lineTo(x,z);
    if(size){ctx.lineWidth=size;ctx.strokeStyle=color;ctx.stroke()}else{ctx.fillStyle=color;ctx.fill()}
  }
  if(!mini)for(let p of atlas.fields)line(p.points,'#1a302f');
  for(let p of atlas.parks)line(p.points,mini?'#244644':'#1e453e');
  for(let p of atlas.water)line(p.points,mini?'#225679':'#225b77');
  ctx.fillStyle=mini?'#283f45':'#2a4247';
  for(let b of atlas.buildings){
    if(b.outline?.length>=3){
      const {path,reach}=footprint(b);
      if(!ok(b,reach))continue;
      ctx.fill(path);
      if(k>.52){
        ctx.lineWidth=1/k;ctx.strokeStyle=mini?'#456266':'#4a686c';ctx.stroke(path)
      }
    }else if(ok(b,max(60,b.w,b.d))){
      ctx.save();ctx.translate(b.x,b.z);ctx.rotate(b.yaw);ctx.fillRect(-b.w/2,-b.d/2,b.w,b.d);ctx.restore()
    }
  }
  ctx.lineCap='round';ctx.lineJoin='round';
  for(let s of world.segments)if(ok(s,s.l/2)){
    line([[s.a.x,s.a.z],[s.b.x,s.b.z]],s.rail?'#816c61':s.path?mini?'#587073':'#465c60':mini?'#91a0a0':'#657d80',max(1.1/k,s.w*.74))
  }
  const a=S.focus();
  if(mini&&S.goal){
    const t=S.hire?.riding&&S.hire.trip;
    // The hire route follows the car's lane, including roundabout arcs.
    const walk=S.car&&S.path.walk;
    const pts=walk?[a,...S.path]:t?[a,...t.path.points.filter(p=>p.s>t.s&&p.s<t.s+300)]:[a,...S.path,S.goal];
    if(pts.length>1)line(pts.map(p=>[p.x,p.z]),'#ffd377',7/k)
    if(walk){
      ctx.setLineDash([9/k,9/k]);line(walk.map(p=>[p.x,p.z]),'#ffd377',5/k);ctx.setLineDash([])
    }
  }
  function dot(p,r,c){
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(p.x,p.z,r*pixel/k,0,2*PI);ctx.fill()
  }
  if(mini||k/pixel>.68){
    for(let p of atlas.pois)if(ok(p,0)){
      if(p.entry){
        // Keep door symbols upright under heading rotation.
        ctx.save();ctx.translate(p.x,p.z);ctx.rotate(rot);ctx.scale((mini?1.7:pixel)/k,(mini?1.7:pixel)/k);
        ctx.fillStyle='#112329';ctx.fillRect(-6,-7,12,14);
        ctx.fillStyle='#87f2cb';ctx.fillRect(-5,-6,10,12);
        ctx.fillStyle='#174d4a';ctx.fillRect(-3,-4,6,10);
        ctx.fillStyle='#87f2cb';ctx.fillRect(0,0,2,2);ctx.restore()
      }else dot(p,mini?4:3,'#eae0bf')
    }
    for(let p of bus.platforms)if(ok(p,0)){dot(p,mini?10:6,'#10272e');dot(p,mini?7:4,'#6cbeff')}
  }
  if(mini&&S.goal){dot(S.goal,13,'#ffd377');dot(S.goal,6,'#14222c')}
  if(S.car!==world.parked[0]){dot(world.parked[0],mini?11:7,'#192633');dot(world.parked[0],mini?8:5,'#ff735e')}
  ctx.translate(a.x,a.z);ctx.rotate(S.yaw);ctx.scale((mini?1.7:pixel)/k,(mini?1.7:pixel)/k);
  line([[0,-18],[-14,13],[0,9],[14,13]],'#102329');
  line([[0,-14],[-10,10],[0,6],[10,10]],'#fffef2');
  ctx.restore()
}
function map(){S.guide.map()}
function handle(e){
  if(S.panel){
    if(e.code==='Escape'||e.code==='KeyM'&&S.panel==='map')close();
    return true
  }
  if(e.code==='KeyJ'){S.story.journal();return true}
  if(e.code==='KeyM'){map();return true}
  if(['Slash','Escape'].includes(e.code)){help();return true}
  return false
}
function keys(e){
  if(!S.panel||S.menu||S.panel==='title'||e.metaKey||e.altKey||e.ctrlKey)return;
  const sheet=$('sheet'),k=e.code;
  if(S.panel==='map'){
    if(!S.guide?.keys?.(e))return
  }else{
    if(!sheet.querySelector('article.paper')||e.target?.tagName==='INPUT')return;
    const buttons=[...sheet.querySelectorAll('.paper button')],index=buttons.findIndex(b=>b.classList.contains('chosen'));
    if(!buttons.length)return;
    const journal=S.panel==='journal';
    if(journal&&/^Digit[1-9]$/.test(k)){
      if(!e.repeat)sheet.querySelector('[data-take="'+k[5]+'"]')?.click()
    }else if(journal&&['ArrowLeft','ArrowRight'].includes(k)&&sheet.querySelector('.bookCuts button')&&matchMedia('(min-width:820px)').matches){
      const recordings=buttons.filter(b=>b.closest('.bookCuts')),actions=buttons.filter(b=>b.closest('.actions'));
      const from=k==='ArrowRight'?recordings:actions,to=k==='ArrowRight'?actions:recordings;
      const row=from.indexOf(buttons[index]);
      if(row>=0)mark(to[Math.min(row,to.length-1)])
    }else if(['ArrowUp','ArrowDown','KeyW','KeyS','ArrowLeft','ArrowRight'].includes(k)){
      const step=['ArrowUp','ArrowLeft','KeyW'].includes(k)?-1:1;
      mark(buttons[(index+step+buttons.length)%buttons.length])
    }else if(['Enter','NumpadEnter','Space'].includes(k)){
      if(!e.repeat)buttons[max(0,index)].click()
    }else if(k==='KeyJ'&&S.panel==='journal'){
      if(!e.repeat)close()
    }else return
  }
  e.preventDefault();e.stopImmediatePropagation()
}
function init(){
  $('badge').innerHTML=wave;
  const north=document.createElement('i');north.id='bearing';north.textContent='N';$('radar').append(north);
  document.addEventListener('keydown',keys,true);
  $('sheet').addEventListener('pointermove',e=>{const b=e.target.closest('.paper button');if(b)mark(b,false)});
  $('sheet').addEventListener('focusin',e=>{const b=e.target.closest('.paper button');if(b)mark(b,false)})
}
function instruments(pace,passenger){
  const mph=round(abs(pace.speed||0)*2.237);
  const gear=passenger?passenger.route:!pace.running?'OFF':pace.speed<-.1?'R':mph===0?'N':'D';
  const name=passenger?'Next · '+passenger.nextStop:labels[pace.type]||pace.type;
  return '<div class="rev" style="--sweep:'+min(260,mph*2.89)+'deg"><strong>'+mph+'</strong><small>mph</small><i>'+gear+'</i></div><small>'+name+'</small>'
}
function paint(){
  let a=S.focus(),street=world.nearestRoad(a.x,a.z).road;
  html('street',S.zone?.name||S.room?.name||street?.road.name||S.area(a));html('district',S.zone?S.room.name:S.area(a));
  const climate=S.rain>.42?'rain':S.hour>17.6||S.hour<6.4?'night':S.rain>.2?'cloud':'day';
  html('clock',weather[climate]+'<strong>'+time()+'</strong><small>'+(S.episode?'23 OCT 2019':'Oct 2018')+'</small>');
  let car=S.car,bus=S.passenger,pr='',pace=car||bus;
  if(pace)pr=bus?(S.deck?.prompt()||'<b>E</b> Skip to '+bus.target.name):car.crank>0?'Turning over…':!car.running?'<b>I</b> Try ignition':abs(car.speed)<1?'<b>E</b> Get out':'';
  else if(S.aisle?.active)pr='<b>F</b> Read the note &nbsp; <b>E</b> Stand up &nbsp; <b>V</b> View';
  else if(S.room)pr=(S.nearDoor?'<b>E</b> Leave ':'')+(S.spot?'<b>F</b> '+S.spot.title:'');
  else if(S.nearDoor)pr='<b>E</b> Enter '+S.nearDoor.name;
  else if(S.nearCar)pr='<b>E</b> Drive '+labels[S.nearCar.type];
  else if(S.nearStop)pr='<b>E</b> '+S.nearStop.name+' bus stop';
  if(!pr){pr=window.pond?.prompt(S)||'';if(S.contact)pr=S.contact.prompt(pr)}
  if(window.pixoLog?.own(car)&&abs(car.speed)<=.15&&!(car.crank>0))
    pr+=' &nbsp; <b>F</b> '+(pixoLog.shelf(S)?'Spare clip':'Glovebox');
  // Story may replace the action prompt as the recording point comes into reach.
  $('prompt').innerHTML=pr;
  // The permanent room title and V hint already identify a new threshold.
  const arrival=S.room&&S.message===S.room.name+'  ·  V changes view';
  html('notice',!arrival&&S.time<S.until?S.message:'');
  html('speed',pace?instruments(pace,bus):'');
  html('next',S.room?'<i class="goldDot"></i>Inspect &nbsp; <i class="doorIcon"></i>Exit':S.guide.directions());
  const draw=S.frames%3===0||S.redraw;
  if(draw){
    if(S.room)rooms.plan(S,$('mini').getContext('2d'));else plot($('mini').getContext('2d'),a,pace?1.45:2.6,S.yaw,true);
    const north=$('bearing');north.hidden=!!S.room;
    const angle=-S.yaw+'rad';north.style.transform='translate(-50%,-50%) rotate('+angle+') translateY(calc(-.5 * var(--radar))) rotate('+S.yaw+'rad)'
  }
  const tips=S.hire?.riding?key('V','View')+key('H','Trip')+key('E','Skip'):S.episode?key('Shift','Run')+key('F','Talk')+key('Esc','Leave'):S.room?key('B','Activities')+key('V','View')+key('M','Map'):car?key('L','Lights')+key('V','View')+key('M','Map'):bus?key('V','Deck')+key('M','Map'):
    S.time<14?key('WASD','Move')+key('Shift','Run')+key('M','Map')+key('?','Controls'):key('B','Activities')+key('C','Camera')+key('M','Map');
  html('tips',tips);
  S.redraw=false;S.story?.paint();
  const gap=' <span class="promptGap"></span> ';
  if(S.nearDoor&&!S.room&&!S.car&&!S.passenger&&!S.take){
    if(S.story?.here())$('prompt').innerHTML+=gap+pr;
    else if(S.near)$('prompt').innerHTML+=gap+'<b>F</b> Explore'
  }
}
S.ui={init,paint,map,card,mark,close,panel,handle,buses,plot,insideLot,help,fmt,time};
})();
