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
  'My red Pixo':['nissan','nissan pixo','red nissan pixo','pixo','car','my car','red car','my pixo'],
  'Jo’s house':['home','my house','my flat','student house'],
  'The Benjamin Satchwell':['the satchwell','spoons','wetherspoons'],
  'The Piazza':['warwick','university of warwick','warwick uni','warwick university','central campus','campus','warwick campus','main campus','uni of warwick','big screen'],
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
  'The Parade':['leamington','leamington spa','royal leamington spa','leamington town centre','town centre'],
  'Cannon Park Shopping Centre':['cannon park'],
  'Broadgate':['coventry','city centre','coventry city centre','coventry centre'],
  'Coventry railway station':['coventry train station'],
  'Kenilworth railway station':['kenilworth train station']
};
// A category is an exact query. Other text keeps ordinary name and
// alias matches, so ‘bus’ finds stops but ‘business’ still reaches WBS.
function category(query){
  switch(query){
    case 'pub':case 'pubs':case 'bar':case 'bars':case 'pint':
      return p=>p.kind==='pub'||p.name==='The Jet'||p.name==='The Aardvark'
    case 'club':case 'clubs':case 'nightclub':case 'nightclubs':case 'night club':case 'night clubs':
      return p=>p.kind==='club'
    case 'nightlife':case 'night out':
      return p=>p.kind==='club'||p.kind==='pub'||p.name==='The Jet'||p.name==='The Aardvark'
    case 'bus':case 'buses':case 'stop':case 'stops':case 'bus stop':case 'bus stops':
      return p=>!!p.lines
    case 'u1':case '11':
      return p=>p.lines?.includes(query.toUpperCase())
    case 'rail':case 'train':case 'trains':case 'train station':case 'railway station':
      return p=>p.kind==='rail'
    case 'halls':case 'student halls':case 'accommodation':case 'student accommodation':
      return p=>p.kind==='halls'||/^Halls\b/.test(p.aliases)
    case 'food':case 'eat':
      return p=>p.kind==='food'||['Curiositea','Sicilian Pizza','Spicy Bites'].includes(p.name)
    case 'coffee':case 'cafe':case 'cafes':
      return p=>['Procaffeinate','Curiositea','Rootes Building'].includes(p.name)
    case 'takeaway':case 'takeaways':
      return p=>["Vialli's",'Sicilian Pizza','Spicy Bites'].includes(p.name)
    case 'shops':case 'shopping':
      return p=>p.kind==='shopping'
  }
}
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
  return !(q===S.goal&&S.path?.pavement)&&world.walkable(a,q)
}
// Driving ends at a real stretch of street, including on long segments with
// no junction by the destination. A foot route takes over for the last leg.
// An island, dual carriageway or a bridge is never the parking suggestion.
const roadEnds=new WeakMap();
const street=s=>s.road.kind==='street'||s.road.kind==='rural';
function dropOff(q){
  const old=roadEnds.get(q);
  if(old&&old.x===q.x&&old.z===q.z)return old;
  const n=world.nearest(q,true),roads=n.edges.filter(e=>e.road.kind!=='path');
  let stop=roads.some(street)&&!roads.some(e=>e.road.kind==='roundabout')?n:null,span;
  let best=stop?dist(stop,q):Infinity;
  for(const s of world.segments){
    if(!street(s))continue;
    const x=q.x-s.a.x,z=q.z-s.a.z,margin=min(8,s.l*.4);
    const t=max(margin,min(s.l-margin,x*s.sin-z*s.cos));
    const d=hypot(x-t*s.sin,z+t*s.cos);
    if(d+(stop===n?4:0)>=best)continue;
    best=d;span=s;
    stop={x:s.a.x+t*s.sin,z:s.a.z-t*s.cos,via:s.road};
  }
  if(!stop)stop=n;
  let walk=[stop,...world.footRoute(stop,q),q],metres=distance(walk);
  // A closer road can be a much longer walk behind a lake or across a
  // campus. Try at most sixteen alternatives the first time a pin is set.
  if(metres>120&&metres>1.2*best){
    const nearby=world.nodes.filter(v=>dist(v,q)<min(best+240,metres)&&
      v.edges.some(street)&&!v.edges.some(e=>e.road.kind==='roundabout'));
    nearby.sort((a,b)=>dist(a,q)-dist(b,q));
    for(const v of nearby.slice(0,16)){
      if(dist(v,q)>=metres-8)break;
      const trial=[v,...world.footRoute(v,q),q],cost=distance(trial);
      if(cost+8<metres){stop=v;span=null;walk=trial;metres=cost}
    }
  }
  const result={stop,span,walk,metres,x:q.x,z:q.z};
  roadEnds.set(q,result);
  return result
}
// Several road surfaces overlap near a give-way line. A wider side
// road mustn't steal a vehicle following the centre of a roundabout.
function currentRoad(a){
  const s=world.nearestRoad(a.x,a.z,false).road;
  if(!s||min(dist(a,s.a),dist(a,s.b))>13)return s;
  let best=s,cost=Infinity;
  for(const e of world.segments){
    if(e.path||e.rail||abs(a.x-e.x)>e.l*.5+12||abs(a.z-e.z)>e.l*.5+12)continue;
    const dx=a.x-e.x,dz=a.z-e.z;
    const along=max(0,abs(dx*e.sin-dz*e.cos)-e.l*.5),side=dx*e.cos+dz*e.sin;
    const error=hypot(along,side)+2.7*abs(Math.sin(a.yaw-e.yaw));
    if(error<cost){cost=error;best=e}
  }
  return best
}
// A point in the middle of a road can reach either end. Only the forward
// end is available inside roundabouts. Don't edit the shared traffic graph.
function carRoute(a,q){
  const {stop,span,walk,metres}=dropOff(q);
  const s=currentRoad(a);
  let path=[];
  if(!span||span!==s){
    const end=!span?stop:dist(stop,span.a)<dist(stop,span.b)?span.a:span.b;
    if(s){
      const dest=s.road.kind==='roundabout'?[s.b]:[s.a,s.b];
      const edges=dest.map(to=>({to,road:s.road,len:dist(a,to)}));
      path=world.route({x:a.x,z:a.z,edges},end,true).slice(1)
    }else path=world.route(a,end,true);
    // When the route already passes the destination, spare the driver
    // the remainder of that road and the U-turn at the far junction.
    if(span&&(path.at(-2)===span.a||path.at(-2)===span.b))path.pop()
  }
  if(span)path.push(stop);
  if(!path.length)return path;
  path.walk=walk;path.metres=metres;path.road=s?.road;
  // The car may have just passed the first point when the next route is
  // due. Never mistake that brief rearward bearing for an instruction.
  path.approach=dist(a,path[0])>7?bearing(a,path[0]):a.yaw;
  return path
}
const bearing=(p,r)=>atan2(r.x-p.x,p.z-r.z);
const edgeRoad=(a,b)=>b?.via||a?.edges?.find(e=>e.to===b&&e.road.kind!=='path')?.road;
function driveDirections(a,q,path){
  const walk=path.metres;
  const remaining=dist(a,path[0])+distance(path);
  const onFoot=U.fmt(walk)+' on foot';
  if(remaining<16||remaining<45&&path.length===1&&dist(a,q)<walk+12)return '<span>'+ (walk>9?'Find parking · '+onFoot:'Destination nearby')+'</span><br><b>'+key(q)+'</b>';
  let turn='',d=0;
  const angle=t=>atan2(Math.sin(t),Math.cos(t));
  let road=path.road;
  // Pulling out by the Town Hall, a northbound trip starts facing
  // south. Clear the cars opposite before steering right. The nearest
  // junction slips behind us during the manoeuvre, so keep the turn
  // cue anchored to the gap in the parked cars, not that junction.
  const gap=atlas.pixo.z+34-a.z;
  if(road?.name==='The Parade'&&gap<45&&gap>-12&&Math.cos(a.yaw)<-.27&&
      path.slice(0,2).some(v=>v.z<a.z-12&&abs(v.x-atlas.pixo.x)<7)){
    const action=gap>21?'Turn when clear':gap>6?'Slow to 10 mph':a.speed>5.6?'S  Brake for U-turn':'Turn when clear';
    turn='↷  '+(gap>6?U.fmt(gap)+' · ':'')+action
  }
  for(let i=0;!turn&&i<path.length;i++){
    const prev=path[i-1]||a,b=path[i],c=path[i+1],out=edgeRoad(b,c);
    d+=dist(prev,b);
    const heading=i?bearing(prev,b):path.approach,ring=road?.kind==='roundabout';
    // Use the actual car's heading, never a camera swung towards a shop.
    if(!i&&!ring&&d>7&&remaining>45&&abs(angle(heading-a.yaw))>2.33){
      turn='↷  Turn when clear';break
    }
    if(!out)break;
    const cue=metres=>metres<8?'now':U.fmt(metres);
    if(ring||out.kind==='roundabout'){
      let j=i,exits=1;
      while(j+1<path.length&&edgeRoad(path[j],path[j+1])?.kind==='roundabout'){
        if(j>i&&path[j].edges.some(e=>!['path','roundabout'].includes(e.road.kind)))exits++;
        j++;
      }
      const exit=edgeRoad(path[j],path[j+1]);
      if(exit){
        if(ring){
          for(let k=i;k<j;k++)d+=dist(path[k],path[k+1]);
          turn='Exit '+cue(d)+' · '+exit.name
        }else turn='↻  '+cue(d)+' · '+exits+(['','st','nd','rd'][exits]||'th')+' exit · '+exit.name
      }
      break
    }
    const t=angle(bearing(b,c)-heading);
    // At Dalehouse Lane, both straight ahead and the right fork
    // are called Stoneleigh Road. A continuing name cannot decide it.
    const fork=abs(t)>.55&&b.edges.filter(e=>e.road.kind!=='path'&&e.road.name===out.name).length>2;
    if(abs(t)>.55&&(fork||road?.name!==out.name||abs(t)>2.35||abs(t)>1.3&&b.edges.filter(e=>e.road.kind!=='path').length>2)){
      turn=(abs(t)>2.35?'↷':t>0?'↱':'↰')+'  '+cue(d)+' · '+out.name;break
    }
    road=out
  }
  if(!turn&&walk>9)turn='Find parking in '+U.fmt(remaining)+' · '+onFoot;
  return (turn?'<span>'+turn+'</span><br>':'')+'<b>'+key(q)+' · '+U.fmt(remaining+walk)+'</b>'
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
  if(S.car&&S.path.walk)return driveDirections(a,q,S.path);
  if(finalWalk(a,q)){
    const d=dist(a,q),angle=atan2(q.x-a.x,a.z-q.z)-S.yaw;
    const arrow='↑↗→↘↓↙←↖'[round(angle*4/PI)&7];
    return '<span>'+(d<1?'You’re here':arrow+'  '+U.fmt(d)+' on foot')+'</span><br><b>'+key(q)+'</b>'
  }
  if(S.path.crossing){
    const {end,underway}=S.path.crossing,angle=bearing(a,end)-S.yaw;
    const arrow='↑↗→↘↓↙←↖'[round(angle*4/PI)&7];
    return '<span>'+arrow+'  '+(underway?'Continue across the Parade':'Cross the Parade here')+'</span><br><b>'+key(q)+'</b>'
  }
  const path=[a,...S.path,q];
  let turn='',d=0;
  for(let i=1;i<path.length-1;i++){
    let b=path[i],c=path[i+1],dx=c.x-b.x,dz=c.z-b.z;
    d+=dist(path[i-1],b);
    // A reroute can remove the node behind the walker. The next node
    // still has an approach bearing, independent of the camera angle.
    const prev=path[i-1],yaw=atan2(b.x-prev.x,prev.z-b.z);
    const da=atan2(dx,-dz)-yaw,t=atan2(Math.sin(da),Math.cos(da));
    let e=b.edges?.find(e=>e.to===c);
    if(!e||d<4||abs(t)<.57)continue;
    const arrow=abs(t)>2.24?'↶':t>0?'↱':'↰';
    turn='<span>'+arrow+'  '+U.fmt(d)+' · '+e.road.name+'</span><br>';break
  }
  return turn+'<b>'+key(q)+' · '+U.fmt(distance(path))+'</b>'
}
let resize=null,keys=null,fitList=null;
function dismiss(){
  if(resize)window.removeEventListener('resize',resize);
  if(fitList)window.visualViewport?.removeEventListener('resize',fitList);
  resize=keys=fitList=null
}
function map(){
  const a=S.focus(),pixo=world.parked[0],top=S.story.dest(),shift=atlas.pois.find(p=>p.name===S.jobs.run);
  const items=[pixo,...atlas.pois,...bus.platforms].sort((p,q)=>dist(p,a)-dist(q,a));
  U.panel('map',`<div class="mapbook">
    <aside><header><small>West Midlands &nbsp; / &nbsp; ${U.time()}</small><h1>Route book</h1>
      <div class="find"><input id="search" type="search" placeholder="Find a place, pub or bus stop" aria-label="Find a place" autocomplete="off" spellcheck="false" enterkeyhint="search"><kbd>/</kbd></div>
      <div id="shortcuts"></div><div id="regions"></div>
      <div class="indexNote"><span id="matches"></span><span>Straight line</span></div></header>
      <div id="results"></div>
      <footer class="shellHint"><span><kbd>↑ ↓</kbd>Place</span><span><kbd>WASD</kbd>Pan</span><span><kbd>Esc</kbd>Back</span></footer>
    </aside>
    <main><canvas id="plan"></canvas><div id="tools"></div><div id="key"><b>N ↑</b><span>━ U1</span> <em>━ 11</em> <span class="open"><i class="doorIcon"></i> Enter</span></div>
    <div id="pin"></div></main></div>`);
  const book=S.cartography,runs=book.roads();
  let preset=null,view={x:a.x,z:a.z},px=1.05,region='All',selected=S.goal||shift||top||pixo,drag,zoom=1,rows=[],routePreview=[],activeButton,labels=[];
  const canvas=$('plan'),ctx=canvas.getContext('2d'),search=$('search'),links=campusLinks();
  function button(el,text,click,cls=''){
    let b=document.createElement('button');b.textContent=text;b.onclick=click;b.className=cls;el.append(b);return b
  }
  const isTouch=()=>!!globalThis.document?.documentElement?.classList?.contains('touch');
  let touch=isTouch(),toggle;
  const aside=search.closest('aside');
  // Keep search in the document, even when the list is folded. The cab
  // desk can focus it directly when asking for a different destination.
  function places(open){
    if(!touch)return;
    aside.classList.toggle('browsing',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.textContent=open?'View map':'Places';
    if(!open)search.blur()
  }
  function enablePlaces(){
    toggle=button(search.parentElement,'Places',()=>places(!aside.classList.contains('browsing')),'showPlaces');
    toggle.setAttribute('aria-controls','results');
    toggle.setAttribute('aria-expanded','false');
    search.onfocus=()=>places(true);
    // A soft keyboard can cover the results without resizing the layout.
    fitList=()=>{
      const height=window.visualViewport?.height||innerHeight;
      aside.style.maxHeight=height+'px';
      aside.classList.toggle('compactList',height<290)
    };
    window.visualViewport?.addEventListener('resize',fitList);fitList()
  }
  if(touch)enablePlaces();
  else aside.parentElement.addEventListener('pointerdown',function firstTouch(){
    // A laptop user can switch from keyboard to touch on the open map.
    if(!isTouch())return;
    this.removeEventListener('pointerdown',firstTouch,true);
    touch=true;enablePlaces();draw()
  },true);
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
    if(!scroll||!activeButton)return
    const list=$('results')
    // Snap to whole rows after a district change, not half a title.
    const row=activeButton.getBoundingClientRect(),clip=list.getBoundingClientRect()
    if(row.top>=clip.top&&row.bottom<=clip.bottom)return
    let first=activeButton
    while(first.previousElementSibling&&row.bottom-first.previousElementSibling.getBoundingClientRect().top<=clip.height)
      first=first.previousElementSibling
    list.scrollTop+=first.getBoundingClientRect().top-clip.top
  }
  let previewWalk;
  function pickPlace(o){
    places(false);choose(o,true,true)
  }
  function centrePoint(o){
    view={x:o.x,z:o.z};
    if(touch){
      const {h,top,bottom}=book.sheet(canvas);
      view.z+=(h-top-bottom)/2/px
    }
  }
  function choose(o,centre=true,scroll=false){
    selected=o;
    if(centre){preset=null;px=max(px,1.51)}
    const cab=S.hire?.riding&&S.hire.trip,aboard=cab&&cab.goal===o;
    const el=$('pin'),tr=aboard?null:trip(o);
    const drive=S.car&&carRoute(a,o);
    previewWalk=drive?.walk;
    routePreview=drive?[a,...drive]:aboard?[a,...cab.path.points.filter(p=>p.s>cab.s),cab.drop]:
      [a,...world.footRoute(a,o),o];
    el.hidden=false;
    el.innerHTML='<div><small>'+district(o)+'  /  '+U.fmt(distance(routePreview))+(aboard?' by cab':drive?' by road'+(drive.metres>9?' · '+U.fmt(drive.metres)+' on foot':''):' on foot')+(o.entry?'  /  Open door':'')+'</small><h2>'+key(o)+'</h2>'+
      (aboard?'<p>Leave the car on '+cab.drop.street+' · walk '+U.fmt(cab.walk)+'</p>':
        tr&&dist(a,o)>400?'<p>From '+tr.start.name+' · '+tr.title+' · walk '+U.fmt(dist(tr.end,o))+'</p>':'')+'</div><div class="directions"></div>';
    let controls=el.lastChild;
    button(controls,'Set route',()=>route(o),'setRoute');
    if(tr&&dist(a,o)>400)button(controls,'Find bus',()=>route(tr.start,o));
    if(S.cab&&S.hire&&!S.jobs.run&&!S.car&&!S.passenger&&!S.room&&!S.episode)
      button(controls,S.hire.trip?'My cab':'Book cab',()=>S.cab.book(o),'callCab');
    if(!S.jobs.run)button(controls,'Fast travel',travel,'travel');
    else button(controls,'Finish shift first',()=>{U.close();S.say('Finish the delivery to fast travel')});
    if(centre)centrePoint(o);
    highlight(scroll);draw()
  }
  const controls=$('tools');
  button(controls,'＋',()=>scale(1.7)).setAttribute('aria-label','Zoom in');
  button(controls,'−',()=>scale(1/1.7)).setAttribute('aria-label','Zoom out');
  button(controls,'Centre',()=>{preset=null;px=1.48;centrePoint(a);draw()});
  button(controls,'Clear',()=>{U.close();S.navigate(null);S.busGoal=null});
  button(controls,'Close ×',U.close);
  if(shift)button($('shortcuts'),'Delivery',()=>pickPlace(shift),'hot');
  if(top)button($('shortcuts'),'Story',()=>pickPlace(top),'hot');
  button($('shortcuts'),'Pixo',()=>pickPlace(pixo));
  button($('shortcuts'),'Bus',()=>pickPlace(bus.nearest(a.x,a.z)));
  button($('shortcuts'),'Inside',()=>{search.value='inside';refresh(true)},'doors');
  const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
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
    const query=norm(search.value)||search.value.trim(),filter=category(query),seen=new Set(),matches=[];
    for(const {p,label,name,short,nicknames,terms} of query?index:index.slice(0,items.length)){
      const id=label+(p.lines?'stop':'');
      if(seen.has(id))continue;
      // The U1 has a stop called Railway Station. Its exact name needs
      // to survive the train category even when a rail pin is nearer.
      const match=filter?name===query||filter(p):terms.includes(query)||nicknames.some(n=>n.includes(query));
      if(!match)continue;
      const area=p.area||S.area(p).replace('University of ','').replace('Royal Leamington Spa','Leamington');
      if(region!=='All'&&area!==region)continue;
      seen.add(id);
      // Several SU venues share a building and therefore share every alias.
      // Prefer the requested door to a closer sibling. Keep distance order on ties.
      const exact=!query||name===query||short===query||nicknames.includes(query);
      const rank=nicknames.includes(query)?-1:filter?0:exact?0:short.startsWith(query)?1:name.includes(query)?2:3;
      matches.push({p,label,rank})
    }
    matches.sort((a,b)=>a.rank-b.rank);
    for(const {p,label} of matches){
      let b=button($('results'),'',()=>pickPlace(p));
      b.className=p.entry?'doorRow':p.lines?'stopRow':p===pixo?'carRow':p===top?'storyRow':'';
      b.innerHTML='<span>'+label+'<small>'+district(p)+(p.entry?' · Walk in':'')+'</small></span><span>'+U.fmt(dist(a,p))+'</span>';
      rows.push({p,button:b})
    }
    $('matches').textContent=rows.length+(rows.length===1?' place':' places');
    if(!rows.length){
      $('results').textContent='No matches. Try All or another street.';
      selected=null;routePreview=[];$('pin').replaceChildren();$('pin').hidden=true;draw()
    }
    else if(select)choose(rows[0].p,true,false);
    highlight()
  }
  function chooseRegion(section){
    preset=section;
    const name=section[0];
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
  for(let r of districts)button($('regions'),r[0],()=>{places(false);chooseRegion(r)},r[0]===region?'hot':'');
  search.oninput=()=>refresh(true);
  function scale(value){
    const {h,top,bottom}=book.sheet(canvas);
    const offset=(h-top-bottom)/2,old=px;
    preset=null;px=min(6,max(touch ? .01 : .032,px*value));
    view.z+=offset*(1/px-1/old);draw()
  }
  function draw(){
    const page=book.sheet(canvas),{w,h}=page;
    if(preset)({px,view}=book.fit(page,preset));
    if(!w||!h)return;
    zoom=min(2,devicePixelRatio||1);canvas.width=w*zoom;canvas.height=h*zoom;
    U.plot(ctx,view,px*zoom,0,false,zoom);
    ctx.scale(zoom,zoom);
    const xy=o=>[(o.x-view.x)*px+w/2,(o.z-view.z)*px+h/2];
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
      trace(routePreview,'#ffd377',3.1);
      if(previewWalk){
        ctx.setLineDash([5,5]);trace(previewWalk,'#ffd377',3.1)
      }
      ctx.setLineDash([])
    }
    if(S.hire?.trip&&!S.hire.riding&&px>.3){
      // A hired car can be moving into the pickup from out of shot.
      const [x,y]=xy(S.hire.trip.car);
      ctx.fillStyle='#102127';ctx.beginPath();ctx.arc(x,y,11,0,2*PI);ctx.fill();
      ctx.strokeStyle='#87f2cb';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#87f2cb';ctx.font='bold 12px Menlo, monospace';ctx.textBaseline='middle';ctx.fillText('H',x-3.5,y)
    }
    const overview=preset?preset[0]==='All':px<.19;
    labels=book.ink(ctx,{page,xy,px,overview,selected,title:selected&&key(selected),route:routePreview.length&&previewWalk?routePreview.concat(previewWalk):routePreview,districts,streets:runs})
  }
  canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(max(-.35,min(.35,-e.deltaY*.005))))};
  const fingers=new Map();
  function contact(box){
    const [a,b=a]=fingers.values();
    return {
      dx:(a.clientX+b.clientX-box.width)/2-box.left,
      dy:(a.clientY+b.clientY-box.height)/2-box.top,
      span:max(1,hypot(a.clientX-b.clientX,a.clientY-b.clientY))
    }
  }
  function anchor(tap){
    const [first]=fingers.values();
    if(!first){drag=null;return}
    const box=canvas.getBoundingClientRect(),{dx,dy,span}=contact(box);
    drag={x:first.clientX,y:first.clientY,px,tap,box,span,ox:view.x+dx/px,oz:view.z+dy/px}
  }
  canvas.onpointerdown=e=>{
    if(fingers.size>=2)return;
    fingers.set(e.pointerId,e);canvas.setPointerCapture(e.pointerId);anchor(fingers.size===1)
  };
  canvas.onpointermove=e=>{
    if(!fingers.has(e.pointerId))return;
    fingers.set(e.pointerId,e);
    if(drag.tap&&hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
    drag.tap=false;preset=null;
    // Keep the point under the midpoint fixed as both fingers travel.
    const {dx,dy,span}=contact(drag.box);
    if(fingers.size===2)px=min(6,max(.01,drag.px*span/drag.span));
    view.x=drag.ox-dx/px;view.z=drag.oz-dy/px;
    draw()
  };
  canvas.onpointerup=e=>{
    if(!fingers.delete(e.pointerId))return;
    const click=drag.tap&&hypot(e.clientX-drag.x,e.clientY-drag.y)<6;
    anchor(false);
    if(!click)return;
    const hit=book.pick(labels,e.offsetX,e.offsetY);
    if(hit){
      const section=districts.find(r=>r[0]===hit.p.name&&r[1]===hit.p.x&&r[2]===hit.p.z);
      if(section)chooseRegion(section);
      else if(hit.p===a&&!items.includes(a)){preset=null;px=1.5;centrePoint(a);draw()}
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
  canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(fingers.delete(e.pointerId))anchor(false)};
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
        search.blur();if(rows.length)pickPlace(rows.find(r=>r.p===selected)?.p||rows[0].p)
      }else return false
    }else if(k==='Slash'){search.focus();search.select()}
    else if(k==='KeyH'&&selected&&$('pin').querySelector('.callCab')){if(!e.repeat)S.cab.book(selected)}
    else if(k==='KeyF'){if(!e.repeat)travel()}
    else if((k==='Enter'||k==='NumpadEnter')&&e.target?.tagName!=='BUTTON'){route(selected)}
    else if(['Equal','Minus','NumpadAdd','NumpadSubtract'].includes(k)){scale(['Equal','NumpadAdd'].includes(k)?1.25:.8)}
    else if(['KeyA','KeyD','KeyW','KeyS'].includes(k)){
      preset=null;view.x+=((k==='KeyD')-(k==='KeyA'))*55/px;view.z+=((k==='KeyS')-(k==='KeyW'))*55/px;draw()
    }else return false;
    return true
  };
  refresh();choose(selected,false);
  if(touch){centrePoint(a);draw()}
  if(dist(selected,a)>550)chooseRegion(districts[0])
}
S.guide={map,directions,carRoute,trip,finalWalk,dismiss,keys:e=>keys?.(e)}
})();
