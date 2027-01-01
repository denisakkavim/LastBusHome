/* Meter & Meteor. Local, fictional radio cars. Distances and times are in
   game metres and seconds. The booking desk owns the account and screens. */
(() => {
'use strict';
const S=game,{dist}=world,{sin,cos,atan2,hypot,abs,min,max,PI,ceil,round,sqrt}=Math;
const drivers=[
  ['Ledger','Navy',0x213951,'BX16 MTR'],
  ['Sparrow','Silver',0xa5a9a5,'FD63 SKY'],
  ['Frost','Burgundy',0x713438,'CY15 JET'],
  ['Rook','Black',0x23282d,'WG14 MMR']
];
const clamp=(x,a=0,b=1)=>max(a,min(x,b));
const smooth=x=>{const t=clamp(x);return t*t*(3-2*t)};
const angle=x=>atan2(sin(x),cos(x));
const street=world.segments.filter(s=>(s.road.kind==='street'||s.road.kind==='rural')&&s.l>=16);
const incoming=new Map();
for(const a of world.nodes)for(const edge of a.edges)if(edge.road.kind!=='path'){
  if(!incoming.has(edge.to))incoming.set(edge.to,[]);
  incoming.get(edge.to).push({to:a,road:edge.road});
}
let trip=null,departed=null;
function onFoot(){
  if(S.jobs.run)return 'Finish the delivery first';
  if(S.p.onBridge||S.room||S.car||S.passenger||S.episode||S.after?.active)return 'Request a car on foot outside';
  return '';
}
function overlaps(p,r,c){
  const x=p.x-c.x,z=p.z-c.z;
  if(abs(x)>r+6||abs(z)>r+6)return false;
  const [w,l]=cast.size(c.type),u=cos(c.yaw),v=sin(c.yaw);
  return abs(x*u+z*v)<w/2+r&&abs(z*u-x*v)<l/2+r;
}
function safe(p,live=false){
  return !world.blocked(p.x,p.z,.35)&&!world.parked.some(c=>overlaps(p,.35,c))&&
    (!live||!cast.traffic.some(c=>overlaps(p,.35,c))&&!bus.cars.some(c=>overlaps(p,.35,c)));
}
function clearWalk(p,q){
  const n=ceil(dist(p,q)/.55);
  for(let i=1;i<n;i++)if(world.blocked(p.x+(q.x-p.x)*i/n,p.z+(q.z-p.z)*i/n,.28))return false;
  return true;
}
// Project onto actual stretches of road. The street name alone is ambiguous
// at long bends. Keep the segment and direction until the car has left.
function kerbs(q,limit=4){
  const possible=[];
  for(const s of street){
    const dx=q.x-s.x,dz=q.z-s.z;
    if(abs(dx)>270+s.l*.5||abs(dz)>270+s.l*.5)continue;
    const along=dx*s.sin-dz*s.cos,side=dx*s.cos+dz*s.sin;
    const edge=s.l/2-min(10,s.l*.41),v=clamp(along,-edge,edge);
    const distance=hypot(along-v,abs(side)-s.w/2-1.1);
    if(distance>260)continue;
    for(const dir of [1,-1]){
      const offset=-dir*(s.w/2+1.1);
      possible.push({s,dir,edge,v,offset,side,d:hypot(along-v,side-offset)});
    }
  }
  possible.sort((a,b)=>a.d-b.d);
  const out=[];
  for(const {s,dir,edge,v,offset,side,d} of possible){
    if(out.length>=limit&&d>out[limit-1].score)break;
    const yaw=s.yaw+(dir<0?PI:0);
    let best;
    for(const shift of [0,2,-2,5,-5,8,-8,12,-12,17,-17,24,-24]){
      const u=v+shift;if(abs(u)>edge)continue;
      const p=world.point(s,offset,u),walk=dist(p,q);
      if(walk>260||best&&walk>=best.score||!safe(p))continue;
      const centre=world.point(s,0,u),body=world.point(s,-dir*(s.w/2-1.14),u);
      // Reserve the doors and both bumpers. A kerb beside a parked car is
      // a bad pickup even when the passenger fits on the pavement.
      if([0,-1.45,1.45].some(t=>world.blocked(body.x+t*sin(yaw),body.z-t*cos(yaw),.98)))continue;
      if(world.parked.some(c=>abs(c.x-body.x)<7&&abs(c.z-body.z)<7&&
          abs((c.x-body.x)*cos(yaw)+(c.z-body.z)*sin(yaw))<2.18&&
          abs((c.x-body.x)*sin(yaw)-(c.z-body.z)*cos(yaw))<5.55))continue;
      // If the straight line to a pin cuts through a building or water,
      // the passenger needs an unobstructed start on the suggested walk.
      const direct=clearWalk(p,q);
      if(!direct&&!clearWalk(p,world.nearest(p,false)))continue;
      const score=walk+(direct?0:36);
      if(best&&best.score<=score)continue;
      const crossing=offset*side<0&&abs(side)>s.w*.5&&s.w>=8.5;
      best={walk,score,s,centre,body,crossing,a:dir>0?s.a:s.b,b:dir>0?s.b:s.a,
        kerb:{...p,yaw:yaw+PI/2,name:s.road.name,street:s.road.name}};
      if(!shift&&score===walk)break;
    }
    if(best){out.push(best);out.sort((a,b)=>a.score-b.score)}
  }
  return out.slice(0,limit);
}
function edge(a,b,road){
  const len=dist(a,b),dx=(b.x-a.x)/len,dz=(b.z-a.z)/len;
  return {a,b,road,len,dx,dz,yaw:atan2(dx,-dz)};
}
function join(p,d){
  if(p.s===d.s&&p.b===d.b&&dist(d.centre,p.b)<dist(p.centre,p.b)-2)
    return [edge(p.centre,d.centre,p.s.road)];
  const graph=world.route(p.b,d.a,true);
  if(!graph.length)return null;
  const route=[edge(p.centre,p.b,p.s.road)];
  for(let i=1;i<graph.length;i++){
    const a=graph[i-1],b=graph[i];
    route.push(edge(a,b,a.edges.find(e=>e.to===b&&e.road.kind!=='path').road));
  }
  route.push(edge(d.a,d.centre,d.s.road));
  return route;
}
// Start the dispatch on the preceding street and continue down the next
// after alighting. Prefer turning as little as possible on both paths.
function extend(k,back){
  let a=k.centre,b=back?k.a:k.b;
  const arc=[back?edge(b,a,k.s.road):edge(a,b,k.s.road)];
  for(let n=0,length=arc[0].len;n<8&&length<64;n++){
    const options=back?incoming.get(b)||[]:b.edges;
    const theta=atan2(b.x-a.x,a.z-b.z);
    const bend=o=>abs(angle(atan2(o.to.x-b.x,b.z-o.to.z)-theta));
    const best=options.filter(o=>o.road.kind!=='path'&&o.to!==a&&(n||o.to!==(back?k.b:k.a)))
      .sort((u,v)=>bend(u)-bend(v))[0];
    if(!best)break;
    const e=back?edge(best.to,b,best.road):edge(b,best.to,best.road);
    if(back)arc.unshift(e);else arc.push(e);
    length+=e.len;a=b;b=best.to;
  }
  return arc;
}
// A cubic between lane tangents turns left onto the new left lane, including
// at roundabouts where the graph contains only the clockwise edges.
function trace(edges,fromKerb,toKerb){
  const points=[],gates=[];
  let length=0;
  function put(x,z,v){
    const prev=points.at(-1),step=prev?hypot(x-prev.x,z-prev.z):0;
    if(prev&&step<.001)return;
    length+=step;points.push({x,z,v,s:length});
  }
  const cut=(a,b)=>min(a.len*.35,b.len*.35,a.road.kind==='roundabout'&&b.road.kind==='roundabout'?2.8:7.2);
  function lane(e,i){
    const {a,b,len,road,dx,dz}=e,w=road.width;
    const ring=road.kind==='roundabout',dual=road.kind==='motorway';
    const normal=ring?0:dual?w*.36:min(w*.215,1.92);
    const speed=ring?5.9:dual?21:road.kind==='rural'?16.3:w<7.4?7.4:11.6;
    // Shift into a clear passing line before drawing alongside a parked car.
    const cars=[];
    for(const c of world.parked){
      const x=c.x-a.x,z=c.z-a.z;
      if(abs(x)>len+12||abs(z)>len+12)continue;
      const side=x*dz-z*dx,s=x*dx+z*dz;
      if(s< -12||s>len+12||side<.3||side>w*.5+.4||abs(cos(c.yaw-e.yaw))<.84)continue;
      cars.push({s,limit:max(.25,side-cast.size(c.type)[0]/2-1.15)});
    }
    return {speed,at(s){
      const gap=min(fromKerb&&i===0?s:Infinity,toKerb&&i===edges.length-1?len-s:Infinity);
      const pull=1-smooth(gap/11);
      let u=normal+(w*.5-1.14-normal)*pull;
      for(const c of cars){
        // Leave extra room for mirrors and rear overhang as the driver
        // draws out. Keep the exact boarding position and a usable lane
        // for oncoming traffic on narrow streets.
        const limit=c.limit-clamp(c.limit-1.2,0,.47)*smooth(gap/2.8);
        if(u>limit)u-=(u-limit)*smooth((12-abs(s-c.s))/7);
      }
      return {x:a.x+s*dx+u*dz,z:a.z+s*dz-u*dx};
    }};
  }
  const lanes=edges.map(lane);
  for(let i=0;i<edges.length;i++){
    const e=edges[i],prev=edges[i-1],next=edges[i+1],l=lanes[i];
    const a=prev?cut(prev,e):0,b=next?e.len-cut(e,next):e.len;
    const n=ceil((b-a)/1.9);
    for(let j=0;j<=n;j++){
      const p=l.at(a+(b-a)*j/n);
      put(p.x,p.z,l.speed);
    }
    if(!next)continue;
    const delta=angle(next.yaw-e.yaw),turn=abs(delta);
    const h=cut(e,next),p=points.at(-1),q=lanes[i+1].at(h);
    const arm=turn>2.6?max(2.4,h*.86):dist(p,q)*.375;
    const entering=e.road.kind!=='roundabout'&&next.road.kind==='roundabout';
    if(entering||e.b.signal||e.b.junction||turn>.6)gates.push({s:length+h-8,node:e.b,yaw:e.yaw,turn:turn>.6?Math.sign(delta):0,signal:e.b.signal,entering});
    const speed=min(l.speed,lanes[i+1].speed,turn>2.6?2.8:turn>.89?4.65:turn>.37?7.5:19);
    for(let k=1;k<=10;k++){
      const t=k/10,r=1-t;
      const curve=(a,b,u,v)=>a*r**3+3*r*r*t*(a+arm*u)+3*r*t*t*(b-arm*v)+b*t**3;
      put(curve(p.x,q.x,e.dx,next.dx),curve(p.z,q.z,e.dz,next.dz),speed);
    }
  }
  let seconds=0;
  for(let i=points.length-2;i>=0;i--){
    const a=points[i],b=points[i+1],d=b.s-a.s;
    a.v=min(a.v,sqrt(b.v*b.v+5.6*d));seconds+=d/a.v;
  }
  return {points,gates,length,seconds:ceil(seconds*1.24+3+gates.filter(g=>g.signal).length*6)};
}
function sample(path,s){
  const p=path.points;
  let i=0,j=p.length-1;
  while(j>i+1){const k=(i+j)>>1;if(p[k].s<s)i=k;else j=k}
  const a=p[i],b=p[j],t=clamp((s-a.s)/(b.s-a.s));
  return {x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z),v:a.v+t*(b.v-a.v)};
}
function pose(t){
  const p=sample(t.path,t.s),a=sample(t.path,t.s-1.25),b=sample(t.path,t.s+1.25);
  Object.assign(t.car,{x:p.x,z:p.z,yaw:atan2(b.x-a.x,a.z-b.z)});
  t.limit=p.v;t.remaining=max(0,t.path.length-t.s);
  t.eta=ceil(t.remaining*t.path.seconds/t.path.length);
}
const fail=reason=>({ok:false,reason});
function quote(goal){
  if(trip)return fail('A car is already booked');
  const reason=onFoot();if(reason)return fail(reason);
  if(!goal||![goal.x,goal.z].every(Number.isFinite))return fail('Choose a destination');
  if(dist(S.p,goal)<35)return fail('Already within walking distance');
  const starts=kerbs(S.p),ends=kerbs(goal);
  if(!starts.length||!ends.length)return fail('No clear kerb within 260 m');
  let best;
  for(const p of starts)for(const d of ends){
    // A short drive round the block beats sending someone across two
    // lanes on foot to board, especially in the Gibbet Hill Road queue.
    const penalty=9*p.score+7*d.score+(p.crossing?230:0);
    if(best&&penalty+dist(p.centre,d.centre)>best.cost)continue;
    const edges=join(p,d);
    if(!edges)continue;
    const len=edges.reduce((n,e)=>n+e.len,0);
    if(len<15)continue;
    const hairpin=edges.some((e,i)=>i&&abs(angle(e.yaw-edges[i-1].yaw))>2.75);
    const cost=len+penalty+(hairpin?120:0);
    if(!best||cost<best.cost)best={cost,p,d,edges};
  }
  if(!best)return fail('No road journey between these kerbs');
  const {p,d,edges}=best,route=trace(edges,true,true);
  const index=abs(round(goal.x+goal.z+S.p.z))%drivers.length;
  const [driver,colour,color,plate]=drivers[index];
  const fare=round((2.6+.00143*route.length+(S.hour>22||S.hour<6?1:0))*10)/10;
  const approach=trace(extend(p,true),false,true),start=max(0,approach.length-68);
  return {ok:true,pickup:p.kerb,drop:d.kerb,goal,driver,colour,plate,fare,wait:ceil((approach.length-start)/7+2),
    distance:round(route.length),seconds:route.seconds,walk:round(d.walk),pickupWalk:round(p.walk),
    route,approach,start,d,color,seed:index+1200};
}
function notice(name,t,text){
  if(text)S.say(text,3.2);
  S.cab?.event?.(name,t);
}
function request(goal){
  const q=quote(goal);
  if(!q.ok){S.say(q.reason);return false}
  const car={type:'taxi',plate:q.plate,speed:5.2,seed:q.seed,color:q.color,running:true,spin:0,steer:0,brake:false,parked:false};
  const t={...q,car,path:q.approach,s:q.start,phase:'coming',age:0,stuck:0,prior:S.goal,priorBus:S.busGoal};
  // Pick a clear dispatch point while keeping the car on its own lane.
  for(let i=0;;i++){
    pose(t);
    if(![...cast.traffic,...bus.cars].some(c=>overlaps(car,3.3,c))&&dist(S.p,car)>3.4)break;
    if(i>=12||t.remaining<12){S.say('Pickup lane occupied. Try again shortly.');return false}
    t.s+=4;
  }
  t.eta=t.wait;trip=t;departed=null;S.busGoal=null;S.navigate(t.pickup);
  notice('booked',t,t.driver+' · '+t.colour+' · '+t.plate);return true;
}
function reset(){
  trip=null;departed=null;
}
function cancel(reason='cancelled'){
  if(!trip||trip.phase==='riding')return false;
  const t=trip;trip=null;
  if(!S.goal||S.goal===t.pickup){S.busGoal=t.priorBus;S.navigate(t.prior||null)}
  notice(reason,t,reason==='timeout'?'The driver has gone back on shift':'Booking cancelled');
  return true;
}
function kerb(){
  if(!trip)return null;
  const p=kerbs(trip.car,1)[0]?.kerb;
  return p||trip.pickup;
}
function landing(t){
  // Never unload passengers into another vehicle or onto a new obstacle.
  const q=t.drop;
  for(const side of [0,.48,-.32])for(const forward of [0,1,-1,2,-2,3.5,-3.5,5,-5]){
    const p={x:q.x+cos(q.yaw)*forward-sin(q.yaw)*side,z:q.z+sin(q.yaw)*forward+cos(q.yaw)*side};
    if(safe(p,true)&&!overlaps(p,.34,t.car))return p;
  }
  return kerbs(t.goal).find(k=>safe(k.kerb,true))?.kerb||q;
}
function arrive(skipped){
  const t=trip;
  if(skipped){t.s=t.path.length;pose(t)}
  const p=landing(t),yaw=atan2(t.goal.x-p.x,p.z-t.goal.z);
  Object.assign(S.p,{x:p.x,z:p.z,yaw,speed:0,jump:0,air:0,y:world.surface(p.x,p.z)});
  Object.assign(S,{first:!!S.walkView,yaw,pitch:S.walkView?-.045:-.14,look:0,nearCar:null,nearStop:null,nearDoor:null});
  trip=null;
  // The car pulls away after the passenger has stepped onto the pavement.
  if(![...cast.traffic,...bus.cars].some(c=>overlaps(t.car,2.3,c))){
    departed={car:t.car,path:trace(extend(t.d,false),true,false),s:0,age:0,phase:'leaving'};
    t.car.speed=0;t.car.brake=true;t.car.interior=false;pose(departed);
  }
  S.navigate(t.goal);S.redraw=true;
  notice('arrived',t,t.drop.street+' · '+round(dist(p,t.goal))+' m on foot');S.save?.();
}
function boardable(){
  return trip?.phase==='waiting'&&!onFoot()&&dist(trip.car,S.p)<4.5;
}
function use(){
  if(trip?.phase==='riding'){arrive(true);return true}
  if(!boardable())return false;
  const t=trip;
  Object.assign(t,{phase:'riding',path:t.route,s:0,stuck:0,easeEnd:0,age:0});
  pose(t);S.nearCar=S.nearDoor=S.nearStop=null;S.first=false;
  S.yaw=t.car.yaw;S.pitch=-.16;S.look=0;S.navigate(t.goal);
  notice('riding',t,'Meter & Meteor · '+(t.goal.name||'your Pixo'));return true;
}
function prompt(){
  if(trip?.phase==='riding')return '<b>E</b> Skip to '+(trip.goal.name||'your Pixo');
  if(boardable())return '<b>E</b> Get in · '+trip.plate;
  return '';
}
// Waiting for an oncoming car can become mutual on a tight bend. After
// both drivers have stopped, test the two oriented bodies along the actual
// lane curve. The straight-ahead sensor alone cannot see a turn away.
function clearBend(t,o){
  if((t.stuck<2.5&&!(t.easeEnd>t.s))||o.speed>.1)return false;
  const [w,l]=cast.size(t.car.type),[W,L]=cast.size(o.type);
  const u=cos(o.yaw),v=sin(o.yaw);
  for(let ds=0;ds<=4;ds+=.25){
    const s=min(t.path.length,t.s+ds);
    const p=sample(t.path,s),a=sample(t.path,s-1.25),b=sample(t.path,s+1.25);
    const yaw=atan2(b.x-a.x,a.z-b.z),x=o.x-p.x,z=o.z-p.z;
    const co=abs(cos(yaw-o.yaw)),si=abs(sin(yaw-o.yaw));
    // On either car, separation along just one axis means a clear gap.
    if(abs(x*u+z*v)<(W+co*w+si*l)/2+.2&&abs(x*v-z*u)<(L+si*w+co*l)/2+.2&&
       abs(x*cos(yaw)+z*sin(yaw))<(w+co*W+si*L)/2+.2&&
       abs(x*sin(yaw)-z*cos(yaw))<(l+si*W+co*L)/2+.2)return false;
  }
  t.easeEnd=t.s+4;
  return true;
}
function advance(t,dt,ctx){
  const c=t.car,old=c.speed,heading=c.yaw,dx=sin(heading),dz=-cos(heading);
  let room=t.remaining,goal=t.limit*(1-.14*ctx.rain);
  c.blink=0;
  for(const g of t.path.gates){
    const ahead=g.s-t.s;
    if(ahead< -1||ahead>58)continue;
    if(ahead<13&&g.turn&&S.time%.74<.38)c.blink=g.turn;
    if(ahead<-.02)continue;
    // A timed service cannot claim a junction. Match the cross-traffic
    // window used by ambient motorists while the cab can still yield.
    if(ahead<32&&g.node.junction&&bus.cars.some(o=>{
      if(abs(cos(g.yaw-o.yaw))>.86)return false;
      const x=g.node.x-o.x,z=g.node.z-o.z,u=cos(o.yaw),v=sin(o.yaw);
      const along=x*v-z*u;
      return along>=-6.4&&along<=6.4+3.25*o.speed&&abs(x*u+z*v)<5.5&&!clearBend(t,o);
    }))room=min(room,max(0,ahead));
    // Circulating traffic never bids for a junction. Give way at the
    // entry line, with the same clear radius as the ambient drivers.
    if(g.entering&&ahead<32&&cast.traffic.some(o=>o.e?.ring&&
       (o.x-g.node.x)**2+(o.z-g.node.z)**2<132&&!clearBend(t,o)))room=min(room,max(0,ahead));
    if(!g.signal){
      // Yield at the line to a car which has already claimed the junction.
      // Waiting until both bumpers reach the bend can lock the two lanes.
      if(ahead<32&&g.node.junction&&cast.traffic.some(o=>{
        const v=o.e?.b;
        return v?.n===g.node&&v.owner===o&&o.e.len-o.s<16&&cos(g.yaw-o.e.yaw)<.9&&!clearBend(t,o);
      }))room=min(room,max(0,ahead));
      continue;
    }
    const light=window.signal(g.node,g.yaw,ctx.hour);
    if(light==='red'||light==='prepare'||light==='amber'&&ahead>.14*old*old)room=min(room,max(0,ahead));
  }
  function avoid(o,human=false){
    if(!o||o===c)return;
    const x=o.x-c.x,z=o.z-c.z,ahead=x*dx+z*dz;
    if(ahead<.03||ahead>44)return;
    const side=abs(x*dz-z*dx),parallel=human?0:cos(o.yaw-heading);
    const [w,l]=human?[.6,.65]:cast.size(o.type);
    if(side>.98+w/2||!human&&parallel<-.55&&side>.7)return;
    if(!human&&ahead<9&&clearBend(t,o))return;
    const gap=max(0,ahead-2.65-l/2),follow=max(0,(o.speed||0)*parallel);
    goal=min(goal,sqrt(follow*follow+6.8*max(0,gap-.45*old)));
    room=min(room,gap);
  }
  for(const o of cast.traffic)avoid(o);
  for(const o of bus.cars)avoid(o);
  for(const p of cast.people)if(p.crossing&&!p.wait)avoid(cast.fallen(p)||p,true);
  if(ctx.player&&t.phase!=='riding')avoid(ctx.player,true);
  goal=min(goal,sqrt(5.8*room),t.easeEnd>t.s?1.65:Infinity);
  const speed=clamp(goal,max(0,old-dt*4),old+dt*2.84);
  const ds=min(room,speed*dt);c.speed=ds/dt;c.spin-=ds/.324;
  t.s+=ds;pose(t);
  const turn=angle(c.yaw-heading)/dt;
  c.steer=clamp(turn*.44,-.52,.52);c.roll=clamp(turn*c.speed*.0045,-.04,.04);
  c.pitch=clamp((c.speed-old)/dt*.003,-.024,.018);
  c.brake=c.speed<.18||c.speed<old-.015;
  t.stuck=ds<.001?(t.stuck||0)+dt:0;
}
function update(dt,ctx){
  const t=trip||departed;if(!t||!(dt>0))return;
  const c=t.car;
  t.age+=dt;
  c.lights=ctx.hour>=16.45||ctx.hour<7.2||ctx.rain>.43;
  if(t.phase==='leaving'){
    if(t.age>13||t.remaining<.05){departed=null;return}
    if(t.age<1.5)return;
  }else if(t.phase!=='riding'){
    if(onFoot()){cancel();return}
    if(t.age>max(125,45+t.pickupWalk/1.5)||dist(S.p,t.pickup)>max(130,t.pickupWalk+45)){
      cancel('timeout');return;
    }
    if(t.phase==='waiting')return;
  }
  const n=ceil(dt*30);
  for(let i=0;i<n&&t.remaining>.01;i++)advance(t,dt/n,ctx);
  if(t.remaining>.01){
    if(t.phase==='coming'&&t.stuck>30)cancel('timeout');
    if(t.phase==='riding'&&t.stuck>=23&&!t.delayed){
      t.delayed=true;S.say('Traffic ahead · E to skip the journey',4);
    }
    return;
  }
  c.brake=true;c.speed=0;
  if(t.phase==='coming'){
    Object.assign(t,{phase:'waiting',age:0,remaining:0,eta:0,stuck:0});
    notice('waiting',t,t.driver+' is outside · '+t.plate);
  }else if(t.phase==='riding')arrive(false);
}
function draw(ctx){
  const t=trip||departed;if(!t)return;
  const c=t.car,d=dist(c,ctx);if(d>195)return;
  c.interior=t.phase==='riding'&&S.first;
  cast.car(c,d<44?0:d<100?1:2);
  if(d>42)return;
  G.push(c.x,0,c.z,c.yaw,c.pitch||0,c.roll||0);
  for(const k of [-1,1]){
    G.sign(k*.932,.694,-.219,.937,.203,'METER & METEOR',0x162c35,0xffd5a0,-k*PI/2);
    G.sign(k*.934,.551,-.215,.637,.08,'PRIVATE HIRE',0xf8dab2,0x1b373b,-k*PI/2);
  }
  if(c.interior){
    // Right-hand driver, visible from the passenger seat.
    G.ball(.39,.845,.03,.485,.596,.299,0x293546,'cloth');
    G.ball(.39,1.196,.016,.213,.277,.229,0x95644e);
    G.ball(.391,1.277,.043,.228,.172,.23,0x382f2b);
    for(const k of [-1,1]){
      G.ball(.39+k*.214,.89,-.108,.131,.207,.37,0x2d3c49,'cloth');
      G.ball(.39+k*.187,.945,-.284,.102,.127,.272,0x394956,'cloth');
      G.ball(.39+k*.175,.957,-.409,.076,.097,.086,0xa46b50);
    }
    G.sign(-.402,.958,-.57,.237,.053,'METER & METEOR',0x183037,0xffcc89,PI);
  }
  G.pop();
}
S.hire={quote,request,cancel,reset,use,update,draw,prompt,kerb,
  get trip(){return trip},get riding(){return trip?.phase==='riding'?trip.car:null},
  get car(){return (trip||departed)?.car||null}};
})();
