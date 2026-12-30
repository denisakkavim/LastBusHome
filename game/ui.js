(() => {
'use strict'
const S=game,{$}=S,{min,max,PI,hypot,abs,round,cos,sin,atan2}=Math;
const colours=['0','#eef2ea','#ffce6d','#92e0cf'];
const html=(id,s)=>{if($(id).innerHTML!==s)$(id).innerHTML=s};
const fmt=d=>d>999?(d/1000).toFixed(1)+' km':round(d)+' m';
const time=()=>[Math.floor(S.hour),Math.floor(S.hour*60)%60].map(n=>String(n).padStart(2,'0')).join('.');
const owner=()=>S.car?.type==='pixo'?'Nissan Pixo':S.car?.type||'';
const labels={pixo:'Nissan Pixo',hatch:'hatchback',estate:'estate',taxi:'taxi',van:'van'};
function close(){
  S.portrait=null;document.body.classList.remove('talking');
  S.panel=null;$('sheet').hidden=true;$('sheet').replaceChildren();S.keys.clear()
}
function panel(name,content){
  S.pointer?.release();S.audio?.pause();S.keys.clear();S.panel=name;let sheet=$('sheet');sheet.dataset.kind=name;sheet.hidden=false;sheet.innerHTML=content;sheet.scrollTop=0;
  return sheet
}
function card(name,kicker,title,text,actions){
  let box=panel(name,'<article class="paper"><small>'+kicker+'</small><h1>'+title+'</h1>'+text+'<div class="actions"></div></article>');
  if(name==='chapter')document.body.classList.add('talking');
  for(let [title,cb] of actions){
    const btn=document.createElement('button');btn.textContent=title;btn.onclick=()=>{close();cb?.()};
    box.querySelector('.actions').append(btn)
  }
}
function help(){
  card('help','Mill Weir Studio · autumn 2018','Last Bus Home',
  '<p>Walk with <strong>W A S D</strong>, hold <strong>Z</strong> to stroll or <strong>Shift</strong> to sprint. Move the mouse to look. Click once or start walking to capture it. Esc releases it. Arrow keys also work. <strong>V</strong> changes view, <strong>Q</strong> centres it.</p>'+
  '<p><strong>E</strong> opens doors, vehicles and bus timetables. Walk through an entrance or press E. Inside, follow gold dots and press F. Green marks the exit. On board, press <strong>E</strong> to skip ahead. Drive with <strong>W A S D</strong>. Hold S to brake then reverse. Space pulls the handbrake. <strong>I</strong> retries the ignition. <strong>L</strong> switches the headlights. <strong>G</strong> sounds the horn.</p>'+
  '<p><strong>M</strong> opens the map for routes and fast travel. Search for “inside” to find open doors. <strong>J</strong> opens the field book or free roam. <strong>F</strong> talks or explores a landmark. Hold Space to record at a story marker. <strong>T</strong> advances one hour. <strong>R</strong> changes the rain. <strong>P</strong> hides the instruments. <strong>Esc</strong> pauses or closes a page.</p>',
  [['Resume'],['Field book · J',()=>S.story.journal()],['Map',map],['Volume · '+Math.round(S.volume*100)+'%',()=>{S.volume=S.volume>.75?0:S.volume===0?.25:S.volume===.25?.55:1;help()}],['Mouse · '+(S.sensitivity||1)+'×',()=>{S.sensitivity=({'1':1.5,'1.5':2,'2':.5,'.5':1})[S.sensitivity||1]||1;help()}],['Graphics · '+['Economy','Balanced','Fine'][S.detail],()=>{S.detail=(S.detail+1)%3;help()}],['Frame cap · '+(S.limit?'30':'Display'),()=>{S.limit=!S.limit;help()}],['Automatic weather',()=>S.autoRain=true],['Save',()=>{if(S.save())S.say('Journey saved')}],['Return to the Parade',()=>S.warp(atlas.start)],['Start again',S.restart]])
}
function buses(p){
  let actions=[];
  for(let l of atlas.lines.filter(l=>p.lines.includes(l.name)))for(let name of l.stops){
    if(name!==p.name)actions.push([l.name+'  ·  '+name,()=>S.board(p,name)])
  }
  actions.push(['Stay here']);card('buses','Bus stop / '+p.lines.join(' • '),p.name,'<p>Choose a stop. Ride in real time, use V for the upper deck, or E to skip the journey.</p>',actions)
}
function plot(ctx,o,k,rot,mini){
  const w=ctx.canvas.width,h=ctx.canvas.height;
  const span=hypot(w,h)/(2*k);
  const ok=(p,r)=>abs(p.x-o.x)<span+r&&abs(p.z-o.z)<span+r;
  ctx.fillStyle=mini?'#152f36':'#e8e3d7';ctx.fillRect(0,0,w,h);
  ctx.save();ctx.translate(w/2,h/2);ctx.rotate(-rot);ctx.scale(k,k);ctx.translate(-o.x,-o.z);
  function line(points,color,size){
    ctx.beginPath();for(let [x,z] of points)ctx.lineTo(x,z);
    if(size){ctx.lineWidth=size;ctx.strokeStyle=color;ctx.stroke()}else{ctx.fillStyle=color;ctx.fill()}
  }
  for(let p of atlas.parks)line(p.points,mini?'#32504b':'#b6c59a');
  for(let p of atlas.water)line(p.points,mini?'#287386':'#77a9b3');
  ctx.fillStyle=mini?'#27434a':'#cfc7ba';
  for(let b of atlas.buildings)if(ok(b,60)){
    ctx.save();ctx.translate(b.x,b.z);ctx.rotate(b.yaw);ctx.fillRect(-b.w/2,-b.d/2,b.w,b.d);ctx.restore()
  }
  ctx.lineCap='round';ctx.lineJoin='round';
  for(let s of world.segments)if(ok(s,s.l/2)){
    line([[s.a.x,s.a.z],[s.b.x,s.b.z]],s.rail?'#7c8680':s.path?mini?'#607675':'#bbb0a0':mini?'#8ba29f':'#fffdf7',max(1.45/k,s.w*.74))
  }
  const a=S.focus();
  if(S.goal)line([a,...S.path,S.goal].map(p=>[p.x,p.z]),mini?'#ffcd67':'#ca4926',mini?7/k:5/k);
  function dot(p,r,c){
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(p.x,p.z,r/k,0,2*PI);ctx.fill()
  }
  for(let p of bus.platforms)if(ok(p,0))dot(p,mini?6:4,'#25b9c0');
  for(let p of atlas.pois)if(ok(p,0))dot(p,mini?4:5,mini?'#f0d9aa':'#31504a');
  if(S.goal){dot(S.goal,mini?13:10,'#da5736');dot(S.goal,mini?6:5,'#fff6bf')}
  if(S.car!==world.parked[0])dot(world.parked[0],mini?8:6,'#ea4734');
  ctx.translate(a.x,a.z);ctx.rotate(S.yaw);ctx.scale((mini?1.4:1)/k,(mini?1.4:1)/k);
  line([[0,-14],[-10,10],[0,6],[10,10]],mini?'white':'#0f3234');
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
function paint(){
  let a=S.focus(),street=world.nearestRoad(a.x,a.z).road;
  html('street',S.zone?.name||S.room?.name||street?.road.name||S.area(a));html('district',S.zone?S.room.name:S.area(a));
  html('clock','<small>OCT 18</small> &nbsp; '+time());
  let car=S.car,bus=S.passenger,pr='';
  let pace=car||bus;
  if(pace)pr=bus?'<b>E</b> &nbsp; Skip to '+bus.target.name:car.crank>0?'Turning over…':!car.running?'<b>I</b> &nbsp; Try ignition':abs(car.speed)<1?'<b>E</b> &nbsp; Get out':'';
  else if(S.room)pr=(S.nearDoor?'<b>E</b> &nbsp; Leave &nbsp; ':'')+(S.spot?'<b>F</b> &nbsp; '+S.spot.title:'');
  else if(S.nearDoor)pr='<b>E</b> &nbsp; Enter '+S.nearDoor.name;
  else if(S.nearCar)pr='<b>E</b> &nbsp; Drive '+labels[S.nearCar.type];
  else if(S.nearStop)pr='<b>E</b> &nbsp; '+S.nearStop.name+' bus stop';
  html('prompt',pr);html('notice',S.time<S.until?S.message:'');
  html('speed',pace?'<small>'+(bus?bus.route+' · '+bus.nextStop:owner())+'</small><br><b style="font-size:28px">'+round(abs(pace.speed)*2.237)+'</b> mph':'');
  html('next',S.room?'Gold · Look closer &nbsp; / &nbsp; Green · Exit':S.guide.directions());
  if(S.frames%3===0||S.redraw)S.room?rooms.plan(S,$('mini').getContext('2d')):plot($('mini').getContext('2d'),a,pace?1.45:2.6,S.yaw,true);
  if(S.time>20)html('tips','');S.redraw=false;S.story?.paint()
}
S.ui={init(){},paint,map,card,close,panel,handle,buses,plot,help,fmt,time};
})();
