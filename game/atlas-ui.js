/* Route book, district overview and door-to-door travel. */
(() => {
'use strict'
const S=game,{$}=S,U=S.ui,{dist}=world,{abs,min,max,hypot,PI,round,atan2}=Math;
const key=p=>p===world.parked[0]?'My red Pixo':p.name;
const district=p=>p.lines?'Bus stop · '+p.lines.join(' / '):p.area||S.area(p);
// Keep the whole fitted campus in view without shrinking the town maps.
// Leave the lower strip clear for the destination and travel controls.
const warwick=atlas.fit?['Warwick',...atlas.fit.p(660,806),1620]:['Warwick',-1020,-4420,1140];
const districts=[['All',120,-2880,7770],['Leamington',-60,120,1560],['Kenilworth',-923,-2480,1110],warwick,['Coventry',1370,-5900,1470]];
// Local shorthand should put a useful arrival point ahead of a district-wide match.
const aliases={
  'The Benjamin Satchwell':['the satchwell','spoons','wetherspoons'],
  'The Piazza':['university of warwick','warwick uni','warwick university','central campus','campus','warwick campus','main campus','uni of warwick','big screen'],
  'Students’ Union':['su','the su','warwick su','student union','the students union','union south'],
  'SUHQ':['su north','su hq','union hq','students union hq','xananas'],
  'Rootes Building':['rootes grid','rootes learning grid','learning grid rootes','costa','costa coffee','bar fusion'],
  'Rootes Grocery Store':['rootes grocery','post office','groceries'],
  'Computer Science':['cs','dcs','comp sci'],
  'Mathematics':['maths','zeeman','zeeman building','ms 01','ms 02','ms01','ms02','maths building'],
  'Mathematical Sciences Building':['statistics','stats','msb','new stats','new mathematical sciences'],
  'WMG · International Manufacturing Centre':['wmg','imc'],
  'International Digital Laboratory':['idl','digital lab'],
  'Warwick Business School':['wbs'],
  'Advanced Materials Manufacturing Centre':['ammc'],
  'Materials Engineering Centre':['mec'],
  'The Library':['library','warwick library'],
  'Maths Pond':['maths pond','zeeman pond','academic square pond'],
  'Royal Leamington Spa station':['leamington station','leam station','train station','leamington train station','leamington spa train station','royal leamington spa railway station'],
  'The Parade':['leamington spa','royal leamington spa','leamington town centre','town centre'],
  'Broadgate':['city centre','coventry city centre','coventry centre'],
  'Coventry railway station':['coventry train station'],
  'Kenilworth railway station':['kenilworth train station']
};
// Outline hits route to a playable entrance. On a residential court with
// several exterior blocks, link all of them to the group's example flat.
const buildingNames={
  'Zeeman Building':'Mathematics','Mathematical Sciences':'Mathematical Sciences Building',
  Library:'The Library',IMC:'WMG · International Manufacturing Centre',
  'Union South':'Students’ Union','Cannon Park':'Cannon Park Shopping Centre',
  MEC:'Materials Engineering Centre',AMMC:'Advanced Materials Manufacturing Centre'
};
function campusLinks(){
  const doors=new Map(atlas.pois.filter(o=>o.entry&&o.area==='Warwick').map(o=>[o.name,o]));
  const links=[];
  for(const b of atlas.buildings){
    const p=doors.get(b===atlas.piazzaPlan?.su?'SUHQ':buildingNames[b.name]||b.name);
    if(p)links.push({b,p})
  }
  return links
}
function trip(q){
  const a=S.focus(),start=bus.nearest(a.x,a.z),end=bus.nearest(q.x,q.z);
  if(!start||!end||start.name===end.name)return null;
  const direct=start.lines.find(l=>end.lines.includes(l));
  const first=(direct||start.lines[0])+' to '+(direct?end.name:'University Interchange');
  return {start,end,first,title:direct?first:first+' → '+end.lines[0]+' to '+end.name}
}
function distance(path){let l=0;for(let i=1;i<path.length;i++)l+=dist(path[i-1],path[i]);return l}
// The last few steps to a door need no detour to the nearest road junction.
// Still follow the graph around walls and water, even on opposite riverbanks.
function finalWalk(a,q){
  if(S.car||S.passenger||S.hire?.riding)return false;
  const d=dist(a,q);
  if(d>68)return false;
  const steps=Math.ceil(d/.4);
  for(let i=1;i<=steps;i++){
    const t=i/steps;
    if(world.blocked(a.x+(q.x-a.x)*t,a.z+(q.z-a.z)*t,.25))return false
  }
  return true
}
function directions(){
  if(S.hire?.riding){
    const t=S.hire.trip;
    return '<span>'+t.drop.street+' · '+U.fmt(t.remaining)+'</span><br><b>'+U.fmt(t.walk)+' on foot</b>'
  }
  if(S.passenger)return 'Next · '+S.passenger.nextStop+'<br><b>'+U.fmt(S.passenger.remaining)+' left</b>';
  if(S.busGoal&&S.nearStop&&!S.car&&!S.room){
    const leg=trip(S.busGoal);
    if(leg)return '<span>Board '+leg.first+'</span><br><b>'+key(S.busGoal)+'</b>'
  }
  if(!S.goal)return '';
  const a=S.focus(),q=S.goal;
  if(finalWalk(a,q)){
    const d=dist(a,q),angle=atan2(q.x-a.x,a.z-q.z)-S.yaw;
    const arrow='↑↗→↘↓↙←↖'[round(angle*4/PI)&7];
    return '<span>'+(d<1?'You’re here':arrow+'  '+U.fmt(d)+' on foot')+'</span><br><b>'+key(q)+'</b>'
  }
  const path=[a,...S.path,q];
  let turn='',d=0;
  for(let i=1;i<path.length-1;i++){
    let b=path[i],c=path[i+1],dx=c.x-b.x,dz=c.z-b.z;
    d+=dist(path[i-1],b);
    const prev=path[i-1],yaw=i===1?S.yaw:atan2(b.x-prev.x,prev.z-b.z);
    const da=atan2(dx,-dz)-yaw,t=atan2(Math.sin(da),Math.cos(da));
    let e=b.edges?.find(e=>e.to===c);
    if(!e||d<4||abs(t)<.57||i===1&&abs(t)<2.24)continue;
    const arrow=abs(t)>2.24?'↶':t>0?'↱':'↰';
    turn='<span>'+arrow+'  '+U.fmt(d)+' · '+e.road.name+'</span><br>';break
  }
  return turn+'<b>'+key(q)+' · '+U.fmt(distance(path))+'</b>'
}
let resize=null,keys=null;
function dismiss(){
  if(resize)window.removeEventListener('resize',resize);
  resize=keys=null
}
function map(){
  const a=S.focus(),pixo=world.parked[0],top=S.story.dest(),shift=atlas.pois.find(p=>p.name===S.jobs.run);
  const items=[pixo,...atlas.pois,...bus.platforms].sort((p,q)=>dist(p,a)-dist(q,a));
  U.panel('map',`<div class="mapbook">
    <aside><header><small>West Midlands &nbsp; / &nbsp; ${U.time()}</small><h1>Route book</h1>
      <div class="find"><input id="search" type="search" placeholder="Find a street, place or stop" aria-label="Find a place" autocomplete="off" spellcheck="false"><kbd>/</kbd></div>
      <div id="shortcuts"></div><div id="regions"></div></header>
      <div id="results"></div>
      <footer class="shellHint"><span><kbd>↑ ↓</kbd>Place</span><span><kbd>WASD</kbd>Pan</span><span><kbd>Esc</kbd>Back</span></footer>
    </aside>
    <main><canvas id="plan"></canvas><div id="tools"></div><div id="key"><b>N ↑</b><span>━ U1</span> <em>━ 11</em> <span class="open"><i class="doorIcon"></i> Enter</span></div>
    <div id="pin"></div></main></div>`);
  let view={x:a.x,z:a.z},px=1.05,region='All',selected=S.goal||shift||top||pixo,drag,zoom=1,rows=[],routePreview=[],activeButton,labels=[];
  const canvas=$('plan'),ctx=canvas.getContext('2d'),search=$('search'),links=campusLinks();
  function button(el,text,click,cls=''){
    let b=document.createElement('button');b.textContent=text;b.onclick=click;b.className=cls;el.append(b);return b
  }
  function route(q,busGoal=null){
    if(!q)return;
    U.close();S.navigate(q);S.busGoal=busGoal;S.say('Route set  ·  '+key(q),1.4)
  }
  function travel(){
    if(!selected||S.jobs.run)return;
    U.close();S.fastTravel(selected)
  }
  function highlight(scroll=false){
    activeButton?.classList.remove('active');
    activeButton=rows.find(row=>row.p===selected)?.button;
    activeButton?.classList.add('active');
    if(scroll)activeButton?.scrollIntoView({block:'nearest'})
  }
  function choose(o,centre=true,scroll=false){
    selected=o;
    if(centre){view={x:o.x,z:o.z};px=max(px,1.51)}
    const cab=S.hire?.riding&&S.hire.trip,aboard=cab&&cab.goal===o;
    const el=$('pin'),tr=aboard?null:trip(o);
    routePreview=aboard?[a,...cab.path.points.filter(p=>p.s>cab.s),cab.drop]:
      [a,...(finalWalk(a,o)?[]:world.route(a,o,!!S.car)),o];
    el.hidden=false;
    el.innerHTML='<div><small>'+district(o)+'  /  '+U.fmt(distance(routePreview))+(aboard?' by cab':S.car?' by road':' on foot')+(o.entry?'  /  Open door':'')+'</small><h2>'+key(o)+'</h2>'+
      (aboard?'<p>Leave the car on '+cab.drop.street+' · walk '+U.fmt(cab.walk)+'</p>':
        tr&&dist(a,o)>400?'<p>From '+tr.start.name+' · '+tr.title+' · walk '+U.fmt(dist(tr.end,o))+'</p>':'')+'</div><div class="directions"></div>';
    let controls=el.lastChild;
    button(controls,'Set route',()=>route(o),'setRoute');
    if(tr&&dist(a,o)>400)button(controls,'Find bus',()=>route(tr.start,o));
    if(S.cab&&S.hire&&!S.jobs.run&&!S.car&&!S.passenger&&!S.room&&!S.episode)
      button(controls,S.hire.trip?'My cab':'Book cab',()=>S.cab.book(o),'callCab');
    if(!S.jobs.run)button(controls,'Fast travel',travel,'travel');
    else button(controls,'Finish shift first',()=>{U.close();S.say('Finish the delivery to fast travel')});
    highlight(scroll);draw()
  }
  const controls=$('tools');
  button(controls,'＋',()=>scale(1.7));button(controls,'−',()=>scale(1/1.7));
  button(controls,'Centre',()=>{view={x:a.x,z:a.z};px=1.48;draw()});
  button(controls,'Clear',()=>{U.close();S.navigate(null);S.busGoal=null});
  button(controls,'Close ×',U.close);
  if(shift)button($('shortcuts'),'Delivery',()=>choose(shift,true,true),'hot');
  if(top)button($('shortcuts'),'Story',()=>choose(top,true,true),'hot');
  button($('shortcuts'),'Pixo',()=>choose(pixo,true,true));
  button($('shortcuts'),'Bus',()=>choose(bus.nearest(a.x,a.z),true,true));
  button($('shortcuts'),'Inside',()=>{search.value='inside';refresh(true)},'doors');
  const norm=x=>x.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const streets=atlas.roads.filter(r=>!['rail','path'].includes(r.kind)).map(r=>{
    let [x,z]=r.points[Math.floor(r.points.length/2)];return {x,z,name:r.name,kind:'street'}
  });
  const index=[...items,...streets].map(p=>{
    const label=key(p),name=norm(label),short=name.replace(/^the /,'');
    const nicknames=aliases[label]||[];
    const terms=norm(label+' '+district(p)+(p.entry?' inside':'')+' '+(p.aliases||'')+(p.lines?' bus '+label+' '+label+' stop':''));
    return {p,label,name,short,nicknames,terms}
  });
  function refresh(select=false){
    $('results').replaceChildren();rows=[];
    const query=norm(search.value)||search.value.trim(),seen=new Set(),matches=[];
    for(const {p,label,name,short,nicknames,terms} of query?index:index.slice(0,items.length)){
      const id=label+(p.lines?'stop':'');
      if(seen.has(id)||!terms.includes(query)&&!nicknames.some(n=>n.includes(query)))continue;
      const area=p.area||S.area(p).replace('University of ','').replace('Royal Leamington Spa','Leamington');
      if(region!=='All'&&area!==region)continue;
      seen.add(id);
      // Several SU venues share a building and therefore share every alias.
      // Prefer the requested door to a closer sibling. Keep distance order on ties.
      const exact=!query||name===query||short===query||nicknames.includes(query);
      const rank=exact?0:short.startsWith(query)?1:name.includes(query)?2:3;
      matches.push({p,label,rank})
    }
    matches.sort((a,b)=>a.rank-b.rank);
    for(const {p,label} of matches){
      let b=button($('results'),'',()=>choose(p));
      b.className=p.entry?'doorRow':p.lines?'stopRow':p===pixo?'carRow':p===top?'storyRow':'';
      b.innerHTML='<span>'+label+'<small>'+district(p)+(p.entry?' · Walk in':'')+'</small></span><span>'+U.fmt(dist(a,p))+'</span>';
      rows.push({p,button:b})
    }
    if(!rows.length){
      $('results').textContent='No matches. Try All or another street.';
      selected=null;routePreview=[];$('pin').replaceChildren();$('pin').hidden=true;draw()
    }
    else if(select)choose(rows[0].p,true,false);
    highlight()
  }
  function chooseRegion([name,x,z,range]){
    view={x,z};px=min(canvas.clientWidth,canvas.clientHeight)/range;
    if(atlas.fit&&name==='Warwick'){
      const inset=min(92,canvas.clientHeight*.13);
      px=min(canvas.clientWidth/range,(canvas.clientHeight-inset)/range);
      view.z+=inset/(2*px)
    }
    region=name;search.value='';
    for(let b of $('regions').children)b.classList.toggle('hot',b.textContent===name);
    refresh();
    if(name!=='All'&&rows.length){
      const hub={Warwick:'The Piazza',Leamington:'The Parade',Coventry:'Broadgate'};
      choose(rows.find(r=>r.p.name===hub[name])?.p||rows[0].p,false,true)
    }
    else if(!selected&&rows.length)choose(S.goal||shift||top||pixo,false);
    else draw()
  }
  for(let r of districts)button($('regions'),r[0],()=>chooseRegion(r),r[0]===region?'hot':'');
  search.oninput=()=>refresh(true);
  function scale(value){px=min(6,max(.065,px*value));draw()}
  function draw(){
    let w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    zoom=min(2,devicePixelRatio||1);canvas.width=w*zoom;canvas.height=h*zoom;
    U.plot(ctx,view,px*zoom,0,false);
    ctx.scale(zoom,zoom);
    const xy=o=>[(o.x-view.x)*px+w/2,(o.z-view.z)*px+h/2];
    const drawn=labels=[];
    function label(p,t,colour,important=false){
      let [x,y]=xy(p);if(x<0||y<0||y>h||x>w)return;
      ctx.font=(important?'bold 14px ':'600 11px ')+'"Helvetica Neue",Arial';
      const width=ctx.measureText(t).width+12;
      let left=min(w-width-4,max(4,x+10)),top=y-10;
      if(!important&&(top<49||top>h-126||drawn.some(b=>b.x<left+width&&b.x+b.w>left&&abs(b.y-top)<22)))return;
      drawn.push({x:left,y:top,w:width,p});ctx.fillStyle=colour;
      if(!p.entry||important){ctx.beginPath();ctx.arc(x,y,important?6:3,0,PI*2);ctx.fill()}
      ctx.fillStyle=important?colour:'#102127eb';ctx.fillRect(left,top,width,20);
      ctx.fillStyle=important?'#102127':colour;ctx.textBaseline='middle';ctx.fillText(t,left+6,y+.5)
    }
    ctx.lineJoin='round';ctx.lineCap='round';
    const trace=(points,c,r)=>{
      ctx.strokeStyle=c;ctx.lineWidth=r;ctx.beginPath();for(let p of points)ctx.lineTo(...xy(p));ctx.stroke()
    };
    for(let c of bus.cars.filter((c,i,arr)=>arr.findIndex(e=>e.route===c.route)===i)){
      trace(c.run.points,c.route==='U1'?'#69b7ed':'#5ec1a3',2.6)
    }
    if(routePreview.length){
      trace(routePreview,'#14272e95',6);
      if(!S.car&&(!S.hire?.riding||selected!==S.hire.trip.goal))ctx.setLineDash([5,5]);
      trace(routePreview,'#ffd377',3.1);ctx.setLineDash([])
    }
    if(S.hire?.trip&&!S.hire.riding&&px>.3){
      // A hired car can be moving into the pickup from out of shot.
      const [x,y]=xy(S.hire.trip.car);
      ctx.fillStyle='#102127';ctx.beginPath();ctx.arc(x,y,11,0,2*PI);ctx.fill();
      ctx.strokeStyle='#87f2cb';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#87f2cb';ctx.font='bold 12px Menlo, monospace';ctx.textBaseline='middle';ctx.fillText('H',x-3.5,y)
    }
    const overview=px<.26&&!(region==='Warwick'&&px>.14);
    if(selected&&!overview)label(selected,key(selected),'#ffd377',true);
    if(overview){
      for(let [name,x,z] of districts.slice(1))label({x,z},name,'#87f2cb',true)
    }else{
      for(let p of bus.platforms)label(p,p.lines.join('·')+' '+p.name,'#86cfff');
      for(let p of atlas.pois)label(p,p.name,p.entry?'#87f2cb':'#f4ecd9');
      if(px>1.84)for(let p of streets)label(p,p.name,'#babfbb')
    }
    if(overview){const [x,y]=xy(a);ctx.fillStyle='#fff5dd';ctx.beginPath();ctx.arc(x,y,5,0,2*PI);ctx.fill()}
  }
  canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(max(-.35,min(.35,-e.deltaY*.005))))};
  canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,ox:view.x,oz:view.z};canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{
    if(!drag)return;view.x=drag.ox-(e.clientX-drag.x)/px;view.z=drag.oz-(e.clientY-drag.y)/px;draw()
  };
  canvas.onpointerup=e=>{
    if(!drag)return;
    let click=hypot(e.clientX-drag.x,e.clientY-drag.y)<6;drag=null;
    if(!click)return;
    const hit=labels.find(o=>e.offsetX>=o.x&&e.offsetX<=o.x+o.w&&e.offsetY>=o.y&&e.offsetY<=o.y+20);
    if(hit){
      const section=districts.find(r=>r[0]===hit.p.name&&r[1]===hit.p.x&&r[2]===hit.p.z);
      if(section)chooseRegion(section);
      else if(hit.p===a&&!items.includes(a)){view={x:a.x,z:a.z};px=1.5;draw()}
      else choose(hit.p,true,true);
      return
    }
    const q={x:view.x+(e.offsetX-canvas.clientWidth/2)/px,z:view.z+(e.offsetY-canvas.clientHeight/2)/px};
    let p=items.reduce((p,r)=>dist(q,r)<dist(q,p)?r:p);
    // Tiny door and stop icons take priority. A click further into the
    // building selects the correct entrance even on a deeply zoomed plan.
    const d=dist(q,p)*px;
    const lot=px>.26&&d>8&&links.find(({b})=>U.insideLot(ctx,b,q));
    if(lot)choose(lot.p,false,true);
    else if(d<22)choose(p,false,true);
    else if(!world.blocked(q.x,q.z,.42))choose({...q,name:'Map pin'},false)
  };
  canvas.onpointercancel=()=>{drag=null};
  resize=draw;window.addEventListener('resize',draw);
  keys=e=>{
    const k=e.code,text=e.target===search;
    if(['ArrowUp','ArrowDown'].includes(k)&&rows.length){
      if(!text&&e.target?.tagName==='BUTTON')e.target.blur();
      let i=rows.findIndex(r=>r.p===selected);
      if(i<0)i=k==='ArrowUp'?0:-1;
      choose(rows[(i+rows.length+(k==='ArrowUp'?-1:1))%rows.length].p,true,true)
    }else if(text){
      if(k==='Enter'||k==='NumpadEnter'){
        search.blur();if(rows.length)choose(rows.find(r=>r.p===selected)?.p||rows[0].p,true,true)
      }else return false
    }else if(k==='Slash'){search.focus();search.select()}
    else if(k==='KeyH'&&selected&&$('pin').querySelector('.callCab')){if(!e.repeat)S.cab.book(selected)}
    else if(k==='KeyF'){if(!e.repeat)travel()}
    else if((k==='Enter'||k==='NumpadEnter')&&e.target?.tagName!=='BUTTON'){route(selected)}
    else if(['Equal','Minus','NumpadAdd','NumpadSubtract'].includes(k)){scale(['Equal','NumpadAdd'].includes(k)?1.25:.8)}
    else if(['KeyA','KeyD','KeyW','KeyS'].includes(k)){
      view.x+=((k==='KeyD')-(k==='KeyA'))*55/px;view.z+=((k==='KeyS')-(k==='KeyW'))*55/px;draw()
    }else return false;
    return true
  };
  refresh();choose(selected,false);
  if(dist(selected,a)>550)chooseRegion(districts[0])
}
S.guide={map,directions,trip,finalWalk,dismiss,keys:e=>keys?.(e)}
})();
