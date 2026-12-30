/* Printed bus colours, live graph. Wide view is useful between towns. */
(() => {
'use strict'
const S=game,{$}=S,U=S.ui,{dist}=world,{abs,min,max,hypot,PI,round,atan2}=Math;
const key=p=>p===world.parked[0]?'My red Pixo':p.name;
const district=p=>p.lines?'Bus stop · '+p.lines.join(' / '):p.area||S.area(p);
const districts=[['All',120,-2950,7200],['Leamington',-60,-60,1180],['Kenilworth',-923,-2480,1110],['Warwick',-1020,-4420,1140],['Coventry',1370,-5900,1470]];
function trip(q){
  const a=S.focus(),start=bus.nearest(a.x,a.z),end=bus.nearest(q.x,q.z);
  if(!start||!end||start===end)return null;
  const direct=start.lines.find(l=>end.lines.includes(l));
  return {start,end,title:direct?direct+' to '+end.name:start.lines[0]+' to University Interchange → '+end.lines[0]+' to '+end.name}
}
function distance(path){let l=0;for(let i=1;i<path.length;i++)l+=dist(path[i-1],path[i]);return l}
function directions(){
  if(S.passenger)return 'Next · '+S.passenger.nextStop+'<br><b>'+U.fmt(S.passenger.remaining)+' left</b>';
  if(!S.goal)return '';
  const a=S.focus(),q=S.goal,path=[a,...S.path,q];
  let turn='',d=0;
  for(let i=1;i<path.length-1;i++){
    let b=path[i],c=path[i+1],dx=c.x-b.x,dz=c.z-b.z;
    d+=dist(path[i-1],b);
    const prev=path[i-1],yaw=i===1?S.yaw:atan2(b.x-prev.x,prev.z-b.z);
    const da=atan2(dx,-dz)-yaw,t=atan2(Math.sin(da),Math.cos(da));
    let e=b.edges?.find(e=>e.to===c);
    if(!e||d<4||abs(t)<.57||i===1&&abs(t)<2.24)continue;
    const direction=abs(t)>2.24?'Turn back':t>0?'Right':'Left';
    turn=direction+' in '+U.fmt(d)+'<br>'+e.road.name;break
  }
  const route=distance(path);
  return (turn?turn+'<br>':'')+'<b>'+key(q)+' · '+U.fmt(route)+'</b>'
}
function map(){
  const a=S.focus(),pixo=world.parked[0],top=S.story.dest();
  const items=[pixo,...atlas.pois,...bus.platforms].sort((p,q)=>dist(p,a)-dist(q,a));
  U.panel('map',`<div class="mapbook">
    <aside><header><small>WARWICKSHIRE &nbsp; / &nbsp; OCT 2018</small><h1>Find a place</h1>
      <input id="search" type="search" placeholder="Street, place or bus stop" aria-label="Search places">
      <div id="shortcuts"></div><div id="regions"></div></header>
      <div id="results"></div>
    </aside>
    <main><canvas id="plan"></canvas><div id="tools"></div><div id="key">N ↑ &nbsp;&nbsp; <span>━ U1</span> &nbsp; <em>━ 11</em> &nbsp; ● Landmarks &nbsp; ▲ You</div>
    <div id="pin"></div></main></div>`);
  let view={x:a.x,z:a.z},px=1.05,region='All',selected=S.goal||top||pixo,drag,zoom=1;
  const canvas=$('plan'),ctx=canvas.getContext('2d'),search=$('search');
  function button(el,text,click,cls=''){
    let b=document.createElement('button');b.textContent=text;b.onclick=click;b.className=cls;el.append(b);return b
  }
  function route(q){U.close();S.navigate(q);S.say('Route set  ·  '+key(q),1.4)}
  function choose(o,centre=true){
    selected=o;if(centre){view={x:o.x,z:o.z};px=max(px,1.51)}
    const el=$('pin'),walk=world.route(a,o,!!S.car);
    const tr=trip(o);
    el.innerHTML='<div><small>'+district(o)+' · '+U.fmt(distance([a,...walk,o]))+' by '+(S.car?'road':'path')+'</small><h2>'+key(o)+(o.entry?' · Walk in':'')+'</h2>'+
      (tr&&dist(a,o)>400?'<p>From '+tr.start.name+' · '+tr.title+' · walk '+U.fmt(dist(tr.end,o))+'</p>':'')+'</div><div class="directions"></div>';
    let controls=el.lastChild;
    button(controls,'Set route',()=>route(o),'hot');
    if(tr&&dist(a,o)>400)button(controls,'Find bus',()=>{S.busGoal=o;route(tr.start)});
    if(S.free&&!S.jobs.run)button(controls,'Visit',()=>{
      U.close();let q=o===pixo?{x:o.x+Math.cos(o.yaw)*1.64,z:o.z+Math.sin(o.yaw)*1.64}:o;
      S.warp(q,o.yaw??(o.area==='Warwick'?-.2:PI));S.navigate(null);S.say(key(o))
    });
    draw()
  }
  const controls=$('tools');
  button(controls,'＋',()=>scale(1.7));button(controls,'−',()=>scale(1/1.7));
  button(controls,'Centre',()=>{view={x:a.x,z:a.z};px=1.48;draw()});
  button(controls,'Clear',()=>{U.close();S.navigate(null);S.busGoal=null});
  button(controls,'Close ×',U.close);
  if(top)button($('shortcuts'),'Story',()=>choose(top),'hot');
  button($('shortcuts'),'Pixo',()=>choose(pixo));
  button($('shortcuts'),'Bus',()=>choose(bus.nearest(a.x,a.z)));
  button($('shortcuts'),'Inside',()=>{region='All';search.value='inside';refresh()});
  const norm=x=>x.toLowerCase().replace(/['’]/g,'');
  const streets=atlas.roads.filter(r=>!['rail','path'].includes(r.kind)).map(r=>{
    let [x,z]=r.points[Math.floor(r.points.length/2)];return {x,z,name:r.name,kind:'street'}
  });
  function refresh(){
    $('results').replaceChildren();
    const query=norm(search.value.trim()),seen=new Set();
    for(const p of query?[...items,...streets]:items){
      let label=key(p),id=label+(p.lines?'stop':'');
      if(seen.has(id)||!norm(label+' '+district(p)+(p.entry?' inside '+p.aliases:'')).includes(query))continue;
      if(region!=='All'&&!(district(p)+' '+S.area(p)).includes(region))continue;
      seen.add(id);
      let b=button($('results'),'',()=>choose(p));
      b.innerHTML='<span>'+label+'<small>'+district(p)+(p.entry?' · Walk in':'')+'</small></span><span>'+U.fmt(dist(a,p))+'</span>'
    }
    if(!seen.size)$('results').textContent='No places found. Try All or another street.'
  }
  function chooseRegion([name,x,z,range]){
    view={x,z};px=min(canvas.clientWidth,canvas.clientHeight)/range;
    region=name;search.value='';
    for(let b of $('regions').children)b.classList.toggle('hot',b.textContent===name);
    refresh();draw()
  }
  for(let r of districts)button($('regions'),r[0],()=>chooseRegion(r),r[0]===region?'hot':'');
  search.oninput=refresh;
  function scale(value){px=min(6,max(.065,px*value));draw()}
  function draw(){
    let w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    zoom=min(2,devicePixelRatio||1);canvas.width=w*zoom;canvas.height=h*zoom;
    U.plot(ctx,view,px*zoom,0,false);
    ctx.scale(zoom,zoom);
    const xy=o=>[(o.x-view.x)*px+w/2,(o.z-view.z)*px+h/2];
    const drawn=[];
    function label(p,t,colour,important=false){
      let [x,y]=xy(p);if(x<0||y<0||y>h||x>w)return;
      ctx.font=(important?'bold 14px':'600 11px')+' -apple-system,Arial';
      const width=ctx.measureText(t).width+12;
      let left=min(w-width-4,max(4,x+8)),top=y-10;
      if(!important&&drawn.some(b=>b.x<left+width&&b.x+b.w>left&&abs(b.y-top)<21))return;
      drawn.push({x:left,y:top,w:width});ctx.fillStyle=colour;
      ctx.beginPath();ctx.arc(x,y,important?6:3,0,PI*2);ctx.fill();
      ctx.fillStyle=important?colour:'#faf7efed';ctx.fillRect(left,top,width,20);
      ctx.fillStyle=important?'white':colour;ctx.textBaseline='middle';ctx.fillText(t,left+6,y+.5)
    }
    for(let c of bus.cars.filter((c,i,arr)=>arr.findIndex(e=>e.route===c.route)===i)){
      ctx.strokeStyle=c.route==='U1'?'#306aa1':'#157968';ctx.lineWidth=2.5;
      ctx.beginPath();for(let p of c.run.points)ctx.lineTo(...xy(p));ctx.stroke()
    }
    if(px<.26){
      for(let [name,x,z] of districts.slice(1))label({x,z},name,'#143c42',true)
    }else{
      for(let p of bus.platforms)label(p,p.lines.join('·')+' '+p.name,'#1a6271');
      for(let p of atlas.pois)label(p,p.name,'#233e40');
      if(px>1.84)for(let p of streets)label(p,p.name,'#817662')
    }
    if(selected)label(selected,key(selected),'#bb4428',true);
    if(px<.26)label(a,'You','#17553f',true)
  }
  canvas.onwheel=e=>{e.preventDefault();scale(e.deltaY>0?.82:1.22)};
  canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,ox:view.x,oz:view.z};canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{
    if(!drag)return;view.x=drag.ox-(e.clientX-drag.x)/px;view.z=drag.oz-(e.clientY-drag.y)/px;draw()
  };
  canvas.onpointerup=e=>{
    if(!drag)return;
    let click=hypot(e.clientX-drag.x,e.clientY-drag.y)<6;drag=null;
    if(!click)return;
    const q={x:view.x+(e.offsetX-canvas.clientWidth/2)/px,z:view.z+(e.offsetY-canvas.clientHeight/2)/px};
    let p=items.reduce((p,r)=>dist(q,r)<dist(q,p)?r:p);
    if(dist(q,p)*px<22)choose(p,false);
    else if(!world.blocked(q.x,q.z,.42))choose({...q,name:'Map pin'},false)
  };
  refresh();choose(selected,false);
  if(dist(selected,a)>550)chooseRegion(districts[0])
}
S.guide={map,directions,trip}
})();
