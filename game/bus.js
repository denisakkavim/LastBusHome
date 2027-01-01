/* Local services. A stop belongs to a graph vertex, the doors open at a kerb.
   The timetable and route variants are fictional interpretations for the game. */
(() => {
'use strict';
const {abs,min,max,sin,cos,atan2,PI,floor}=Math;
const cars=[],platforms=[],kerbs=[],runs=[];
const sq=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2;
const clamp=(v,lo=0,hi=1)=>min(hi,max(lo,v));
const smooth=t=>t*t*(3-2*t);
const driverLength=5.35;
const key=p=>p.x+','+p.z;
let serial=0;

// Compile both directions independently. Reversing a list of coordinates
// would put a return service anti-clockwise on each of Moss's roundabouts.
function compile(line,names,graph,route){
  const stops=names.map(name=>atlas.stops.find(s=>s.name===name));
  const calls=[],gates=[],points=[],path=[],edges=[],at=new Map();
  const east=graph.find(n=>n.x===1596&&n.z===-5694);
  const lights=new Set(atlas.signals.map(p=>p.join(',')));
  let length=0;
  for(let i=1;i<stops.length;i++){
    const a=stops[i-1],b=stops[i];
    // The shortest legs backtrack west of Coventry Station. The bus carries
    // on under the Ring Road to St Johns, serving the station from both ends.
    const via=east&&[a.name,b.name].includes('Coventry Station')&&[a.name,b.name].includes('High Street');
    const leg=via?route(a,east,true).slice(0,-1).concat(route(east,b,true)):route(a,b,true);
    if(leg.length<2)throw Error('Missing bus route '+a.name+' to '+b.name);
    path.push(...leg.slice(i===1?0:1));at.set(path.length-1,b.name);
  }
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i];
    const {road,len}=a.edges.find(e=>e.to===b&&e.road.kind!=='path');
    const dx=(b.x-a.x)/len,dz=(b.z-a.z)/len;
    const ring=road.kind==='roundabout',motor=road.kind==='motorway';
    const lane=ring?0:motor?road.width*.36:min(2.15,road.width*.215);
    const speed=ring?6.1:motor?19:road.kind==='rural'?17.1:road.width>=9?11.8:10;
    const point=(s,l=lane)=>({x:a.x+dx*s+dz*l,z:a.z+dz*s-dx*l});
    edges.push({a,b,len,lane,speed,road,point,dx,dz,yaw:atan2(dx,-dz),ring});
  }
  function put(p,v){
    const prev=points[points.length-1],d=prev?Math.sqrt(sq(p,prev)):0;
    if(prev&&d<.001)return;
    length+=d;points.push({...p,s:length,v});
  }
  function junction(n){return n.edges.filter(e=>e.road.kind!=='path').length>2}
  function arrive(e,s,name){
    const kerb=e.road.width/2;
    const platform={...e.point(s+4.2,kerb+1.32),yaw:e.yaw+PI/2,name,lines:[line.name]};
    // Keep the glazed roof clear of streetlamp columns. A bus can pull a
    // little beyond the shelter so its front doors open onto free pavement.
    if(window.world?.lights.some(([x,,z])=>(x-platform.x)**2+(z-platform.z)**2<8)){
      platform.x-=3.2*e.dx;platform.z-=3.2*e.dz;
    }
    calls.push({name,s:length,platform});
  }
  for(let i=0;i<edges.length;i++){
    const e=edges[i],prev=edges[i-1],next=edges[i+1],endName=at.get(i+1);
    const {len,point,speed,road}=e;
    const cut=(a,b)=>min(a.len*.37,b.len*.37,a.ring&&b.ring?3.45:10.5);
    const first=i===0;
    const start=first?(junction(e.a)?10.8:1.2):cut(prev,e);
    const end=next?len-cut(e,next):len;
    const stop=endName?min(end,len-(junction(e.b)?18:next?10.5:6)):Infinity;
    const berth=road.width/2-1.47;
    const finish=next?end:stop;
    const breakpoints=[start];
    if(stop<finish)breakpoints.push(stop);
    breakpoints.push(finish);
    if(first){put(point(start,berth),speed);arrive(e,start,names[0])}
    for(let j=1;j<breakpoints.length;j++){
      const from=breakpoints[j-1],to=breakpoints[j],steps=Math.ceil((to-from)/2);
      for(let k=1;k<=steps;k++){
        const s=from+(to-from)*k/steps;
        const pull=smooth(clamp(1-min(first?s-start:Infinity,abs(stop-s))/21));
        put(point(s,e.lane+(berth-e.lane)*pull),speed);
      }
      if(to===stop)arrive(e,stop,endName);
    }
    if(!next)break;
    const d=cut(e,next),u=points[points.length-1],v=next.point(d);
    const chord=Math.sqrt(sq(u,v)),arm=chord*.38;
    const dot=e.dx*next.dx+e.dz*next.dz;
    const bend=min(e.speed,next.speed,dot<.58?4.25:dot<.91?7.4:18);
    // Stop the nose before the same line as cars. A bus centred on the
    // line would block the outside lane used by traffic leaving the island.
    if(!e.ring&&next.ring)gates.push({node:e.b,s:length+d-driverLength-cast.roundabout.setback,ring:true});
    if(lights.has(key(e.b)))gates.push({node:e.b,s:length+d-8-driverLength,yaw:e.yaw});
    for(let k=1;k<=10;k++){
      const t=k*.1,r=1-t,p=3*r*r*t,q=3*r*t*t;
      const cubic=(a,b,da,db)=>a*r*r*r+(a+da*arm)*p+(b-db*arm)*q+b*t*t*t;
      put({x:cubic(u.x,v.x,e.dx,next.dx),z:cubic(u.z,v.z,e.dz,next.dz)},bend);
    }
  }
  if(calls.length!==stops.length)throw Error('Unexpected stop order on '+line.name);
  // On a narrow street a person standing in the aisle will feel the driver
  // pull right before passing a parked car. Plan the entire manoeuvre here,
  // shoulders and rear overhang included, rather than swerve at the bumper.
  const bins=new Map();
  for(let i=1;i<points.length-1;i++){
    const k=floor(points[i].x/49)*10000+floor(points[i].z/49);
    if(!bins.has(k))bins.set(k,[]);
    bins.get(k).push(i);
  }
  for(const car of window.world?.parked||[]){
    const X=cos(car.yaw),Z=sin(car.yaw),reach=cast.size(car.type)[0]/2+1.52;
    const bin=floor(car.x/49)*10000+floor(car.z/49);
    for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)for(const i of bins.get(bin+u*10000+v)||[]){
      const p=points[i],x=p.x-car.x,z=p.z-car.z;
      if(abs(x)>34||abs(z)>34)continue;
      const side=x*X+z*Z,along=x*Z-z*X;
      // A short return to the kerb swings the tail into oncoming traffic.
      // Keep the first eight metres clear of the parked car at both ends,
      // then allow two bus lengths to straighten after passing it.
      const taper=along>0?4*driverLength:14;
      if(side<0||side>=reach||abs(along)>=8+taper)continue;
      const a=points[i-1],b=points[i+1];
      if((b.x-a.x)*Z-(b.z-a.z)*X<.76*(b.s-a.s))continue;
      const offset=(reach-side)*smooth(clamp((8+taper-abs(along))/taper));
      if(offset<=(p.offset||0))continue;
      p.offset=offset;p.ox=offset*X;p.oz=offset*Z;
    }
  }
  for(const p of points)if(p.offset){
    p.x+=p.ox;p.z+=p.oz;
    p.v=min(p.v,11.7-p.offset*3.5);
  }
  // Brake before reaching a tighter limit, never halfway through the bend.
  for(let i=points.length-2;i>=0;i--){
    const a=points[i],b=points[i+1];
    a.v=min(a.v,Math.sqrt(b.v*b.v+4*(b.s-a.s)));
  }
  return {line:line.name,calls,gates,points,length};
}
function locate(run,s){
  const p=run.points;
  let lo=0,hi=p.length-1;
  while(hi>lo+1){
    const mid=(lo+hi)>>1;
    if(p[mid].s<=s)lo=mid;else hi=mid;
  }
  const a=p[lo],b=p[hi],t=clamp((s-a.s)/(b.s-a.s));
  return {x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,v:a.v};
}
function place(c,s){
  const p=locate(c.run,s),a=locate(c.run,s-2.4),b=locate(c.run,s+2.4);
  c.s=s;c.x=p.x;c.z=p.z;c.yaw=atan2(b.x-a.x,a.z-b.z);c.limit=p.v;
  c.remaining=max(0,(c.target||c.run.calls.at(-1)).s-s);
}
function departure(c,run,i,s=run.calls[i].s){
  const stop=run.calls[i],start=s===stop.s;
  Object.assign(c,{type:'bus',run,route:run.line,steer:0,spin:0,roll:0,brake:true,speed:0,
    boarded:false,arrived:false,waiting:false,interior:false,hold:start?5:0,next:i+1,
    destination:run.calls.at(-1).name,stopName:start?stop.name:'',nextStop:run.calls[i+1]?.name,
    target:null,exit:null,color:run.line==='11'?0xbfdad6:0xede7d8});
  place(c,s);
  return c;
}
function spawn(run,i,s){
  const c=departure({seed:5900+serial++},run,i,s);cars.push(c);return c
}
function init(graph,route){
  cars.length=platforms.length=kerbs.length=runs.length=serial=0;
  for(const line of atlas.lines){
    const out=compile(line,line.stops,graph,route);
    const back=compile(line,line.stops.slice().reverse(),graph,route);
    out.reverse=back;back.reverse=out;runs.push(out,back);
    for(const call of out.calls){
      const p=platforms.find(s=>s.name===call.name);
      if(p)p.lines.push(line.name);
      else platforms.push(call.platform);
    }
    for(const run of [out,back]){
      const count=run.length>4500?4:3;
      for(let i=0;i<count;i++){
        const s=(i+(run===out?0:.34))*run.length/count;
        const j=run.calls.findLastIndex(p=>p.s<=s);
        spawn(run,j,s);
      }
    }
    // A northbound service is coming down to the Parade stop on first load.
    const p=out.calls.find(p=>p.name==='Parade');
    if(p)spawn(out,out.calls.indexOf(p)-1,p.s-91);
  }
  // The map and shelters use one entry per stop. Return buses set people
  // down on the other kerb, sometimes a whole junction away. Keep the real
  // landing position and heading for Continue, with all connecting lines.
  for(const run of runs)for(const {platform} of run.calls){
    platform.lines=platforms.find(p=>p.name===platform.name).lines;
    kerbs.push(platform);
  }
  if(window.worldArt?.stop&&window.rooms)for(const pl of platforms)worldArt.stop(pl);
}
function nearest(x,z){
  let answer=null,d=Infinity;
  for(const p of kerbs){
    const q=(p.x-x)**2+(p.z-z)**2;
    if(q<d){answer=p;d=q}
  }
  return answer;
}
function call(platform,destination){
  if(!platform)return null;
  const name=typeof platform==='string'?platform:platform.name;
  const dest=typeof destination==='string'?destination:destination?.name;
  for(const run of runs){
    const i=run.calls.findIndex(s=>s.name===name),j=run.calls.findIndex(s=>s.name===dest);
    if(i<0||j<=i)continue;
    const start=run.calls[i],loc=locate(run,start.s);
    let c,best=Infinity;
    // Reuse the nearest duty, including a bus already standing in the bay.
    for(const o of cars){
      if(o.run!==run||o.boarded)continue;
      const d=sq(loc,o);
      if(d<best){c=o;best=d}
    }
    c=c?departure(c,run,i):spawn(run,i);
    c.target=run.calls[j];c.waiting=true;c.hold=1;
    c.exit=c.target.platform;c.remaining=c.target.s-c.s;
    return c
  }
  return null
}
function finish(c){
  if(!c?.target)return false;
  place(c,c.target.s);c.speed=0;c.brake=true;c.arrived=true;c.waiting=false;c.hold=6;
  c.stopName=c.target.name;c.next=c.run.calls.indexOf(c.target)+1;
  c.nextStop=c.run.calls[c.next]?.name;
  return true
}
function step(c,dt,ctx){
  c.lights=ctx.hour>16.55||ctx.hour<7.1||ctx.rain>.39;
  if(c.waiting&&!c.boarded||c.arrived&&c.boarded)return;
  if(c.arrived){c.arrived=false;c.target=null}
  c.waiting=false;
  if(c.hold>0){c.hold-=dt;return}
  const run=c.run,stop=run.calls[c.next];
  if(!stop){departure(c,run.reverse,0);return}
  c.stopName='';
  let clearance=max(0,stop.s-c.s),goal=c.limit*(1-.11*ctx.rain);
  for(const gate of run.gates){
    const d=gate.s-c.s;
    if(d<-.02||d>65)continue;
    if(gate.ring){
      if(sq(c,ctx)<285*285&&cast.roundabout.occupied(gate.node))clearance=min(clearance,max(0,d));
      continue
    }
    const light=window.signal?.(gate.node,gate.yaw,ctx.hour);
    if(light==='red'||light==='prepare'||(light==='amber'&&d>c.speed*c.speed*.13))clearance=min(clearance,max(0,d));
  }
  // Follow traffic when the player is close enough for it to be simulated.
  if(sq(c,ctx)<285*285){
    const dx=sin(c.yaw),dz=-cos(c.yaw);
    function avoid(o,human=false){
      if(!o||o===c||sq(c,o)>50*50)return;
      const x=o.x-c.x,z=o.z-c.z,ahead=dx*x+dz*z;
      if(ahead<=0)return;
      const same=human?0:cos(o.yaw-c.yaw);
      const side=Math.abs(x*dz-z*dx);
      const [w,l]=human?[.6,.65]:cast.size(o.type);
      if(side>1.18+.5*w)return;
      if(same<-.5&&side>.75)return;
      const gap=max(0,ahead-driverLength-l*.5-.65);
      if(o.parked)return;
      if(!human&&same<-.4)return;
      const following=max(0,(o.speed||0)*same);
      const room=max(0,gap-c.speed*.68);
      goal=min(goal,Math.sqrt(following**2+6.6*room));clearance=min(clearance,gap);
    }
    for(const o of cast.traffic)avoid(o);
    for(const o of ctx.nearby)avoid(o);
    for(const o of cars)avoid(o);
    if(!c.boarded)avoid(ctx.player,true);
    for(const p of cast.people)if(!p.wait&&p.crossing)avoid(cast.fallen(p)||p,true);
  }
  goal=min(goal,Math.sqrt(clearance*5.3));
  const old=c.speed,yaw=c.yaw;
  c.speed=clamp(goal,max(0,old-dt*3.45),old+dt*1.96);
  const step=min(c.speed*dt,clearance);
  if(step<.0001)c.speed=0;
  c.brake=c.speed<.29||c.speed<old-.015;
  c.spin-=step/.507;
  place(c,c.s+step);
  const angular=atan2(sin(c.yaw-yaw),cos(c.yaw-yaw))/dt;
  c.steer=clamp(angular*.6,-.48,.48);c.roll=clamp(angular*c.speed*.008,-.053,.053);
  if(stop.s-c.s<.015){
    if(stop===c.target){finish(c);return}
    c.speed=0;c.hold=c.next===run.calls.length-1?12:c.boarded?2.5:5;
    c.brake=true;c.stopName=stop.name;c.nextStop=run.calls[++c.next]?.name;
  }
}
function update(dt,ctx){
  if(!(dt>0))return;
  const steps=Math.ceil(dt*20);
  for(let i=0;i<steps;i++)for(const c of cars)step(c,dt/steps,ctx);
}
// Front left upstairs. The screen is open geometry so the actual street
// remains visible. Eye relative to the body is (-.56, 3.48, -3.93).
function upperDeck(c){
  const {box:B,cyl:C,ball:A,ruck:R,sign:S,push:T,pop:P}=G;
  // Both services ran Enviro400s. Orange and blue for Stagecoach, yellow
  // rails and red-flecked grey moquette for National Express before Platinum.
  const nx=c.route==='11',rail=nx?0xf3c622:0xf58429,seat=nx?0x53545d:0x295187,
    shell=nx?0x3b3b45:0x18334f,trim=nx?0x9c1a33:0x275f98,lining=nx?0xcac4bc:0xc6d1ce,
    floor=nx?0x555157:0x374657,rubber=0x1b2025,alu=0x8a9293,card=0xfff8df;
  const woven=nx?0x414149:0x1b3e74;
  const tube=(x,y,z,r,len,col,across=false)=>C(x,y,z,r,len,r,col,'metal',0,across?0:PI/2,across?PI/2:0);
  T(c.x,0,c.z,c.yaw);
  B(0,2.47,0,2.52,.15,10.7,floor,'cloth');
  B(0,4.15,0,2.52,.16,10.7,lining);
  // Front header and sill. The signs have to face back into the saloon
  // and sit on the near edges, clear of the passenger's sightline.
  B(0,4.03,-5.24,2.5,.19,.18,rubber);
  B(0,4.035,-5.137,2.34,.169,.155,lining);
  B(-.43,3.996,-5.047,.908,.132,.072,rubber);
  S(-.43,3.996,-5.007,.871,.097,c.nextStop?'Next stop  •  '+c.nextStop:'Terminus',0x121517,0xffba4e,PI);
  B(-.99,3.996,-5.049,.174,.126,.046,trim);
  S(-.99,3.996,-5.022,.161,.067,c.route,trim,card,PI);
  B(-1.112,3.78,-5.067,.133,.06,.051,alu);
  S(-1.112,3.78,-5.038,.124,.051,nx?'4768':'10040',lining,rubber,PI);
  for(let i=0;i<9;i++)B(.56+i*.037,4.01,-5.056,.012,.082,.009,0x4a5257);
  B(0,2.68,-5.155,2.5,.43,.357,shell);
  B(0,2.906,-5.14,2.48,.053,.37,rubber);
  B(0,2.96,-5.28,2.5,.058,.042,rubber);
  tube(0,2.912,-4.96,.042,2.37,alu,true);
  tube(0,3.095,-5.08,.036,2.32,rail,true);
  // Bell button mounted on the rail within reach of the front benches.
  for(const k of [-1,1]){
    const x=k*.926;
    C(x,3.087,-5.08,.104,.163,.104,rail,'metal');
    B(x,3.087,-5.04,.102,.155,.052,rail);
    C(x,3.063,-5.01,.082,.024,.082,rubber,'plain',0,PI/2);
    C(x,3.063,-4.997,.069,.018,.069,0xdb201c,'metal',0,PI/2);
    S(x,3.132,-5.009,.091,.041,'STOP',rubber,card,PI);
  }
  B(0,3.471,-5.30,.035,1.04,.036,rubber);
  B(-.553,2.99,-5.062,.574,.104,.024,rubber);
  S(-.553,2.99,-5.047,.56,.092,'NO STANDING UPSTAIRS',card,0x9f2018,PI);
  // At eye height the objective card can overlap the right hand end
  // of the header. The stop-request lamp sits under the handrail.
  const stopping=c.boarded&&window.game?.deck?.stopping?.();
  B(-.076,2.989,-5.063,.341,.117,.051,rubber);
  S(-.076,2.989,-5.034,.323,.088,'STOPPING',0x230e10,stopping?0xff593b:0x541e21,PI);
  B(-.076,2.947,-5.031,.286,.007,.003,stopping?0xef3025:rubber,stopping?'lamp':'plain');
  for(const k of [-1,1]){
    B(-.553+k*.23,2.963,-5.069,.042,.13,.025,alu);
    B(k*.87,2.716,-4.97,.4,.212,.023,rubber);
    for(let i=0;i<6;i++)B(k*.87,2.636+i*.032,-4.954,.39,.012,.015,0x535c6d);
    // Rubber trim on the cab pillars, caps on the rail elbows.
    B(k*1.159,3.437,-5.19,.167,1.16,.203,rubber,'plain',-k*.31);
    B(k*1.128,3.48,-5.108,.123,1.095,.077,lining,'plain',-k*.31);
    B(k*1.076,3.44,-5.187,.027,1.13,.071,shell);
    C(k*1.119,3.095,-5.061,.063,.33,.063,rail,'metal');
    A(k*1.103,3.095,-5.051,.081,.07,.081,rail,'metal');
    // Return the rail to the front armrest, clear of the next passenger.
    tube(k*1.119,3.095,-4.446,.035,1.268,rail);
    C(k*1.119,3.037,-3.812,.035,.116,.035,rail,'metal');
    A(k*1.119,3.095,-3.812,.036,.036,.036,rail,'metal');
    C(k*1.119,2.993,-3.812,.048,.031,.048,rubber);
    for(const v of [2.954,3.237])C(k*1.119,v,-5.061,.074,.052,.074,rubber);
    tube(k*1.07,3.095,-5.08,.046,.038,rubber,true);
    tube(k*1.119,3.095,-5.017,.046,.038,rubber);
    // Window capping and the continuous overhead trunking.
    B(k*1.221,2.72,0,.072,.44,10.56,lining);
    B(k*1.208,3.997,0,.107,.136,10.58,rubber);
    B(k*1.213,2.96,0,.113,.075,10.58,rubber);
    B(k*1.152,2.965,-4,.057,.058,.45,shell);
    B(k*1.176,2.59,0,.041,.082,10.5,shell);
    B(k*1.066,4.025,.33,.27,.069,9.84,lining,'plain',0,0,-k*.31);
    B(k*.832,4.036,.25,.202,.069,9.84,alu);
    B(k*.832,4.008,-4.607,.185,.058,.112,lining);
    B(k*.277,4.065,.78,.071,.028,8.79,shell);
    tube(k*.277,3.992,.225,.032,7.61,rail);
    for(let j=0;j<6;j++){
      const z=-3.87+j*1.51;
      B(k*1.219,3.443,z+.48,.07,1.074,.095,rubber);
      B(k*.832,3.997,z,.134,.033,1.435,card,'lamp');
      if(j%2===0){
        B(k*1.213,3.746,z-(j?.27:.42),.053,.041,j?1.51:1.81,rubber);
        B(k*1.178,3.765,z-.27,.046,.056,.173,alu);
        B(k*1.156,3.765,z-.27,.018,.018,.121,rubber);
      }
      // Two seats on a single cantilever frame tied into the side wall.
      B(k*.468,2.723,z,.065,.356,.093,alu,'metal');
      B(k*.468,2.562,z,.125,.036,.19,rubber);
      B(k*.73,2.852,z,.937,.066,.365,shell);
      C(k*.277,3.65,z+.283,.035,.793,.035,rail,'metal');
      for(const h of [3.325,3.995])C(k*.277,h,z+.283,.053,.069,.053,rubber);
      for(const pair of [0,1]){
        const x=k*(.49+pair*.48);
        // Soft corners using the same superellipse as the students' bags.
        // Surface y=2.982, backrest z+0.26. Shared with seated passengers.
        R(x,2.925,z,1.47,.26,2.45,seat,'cloth');
        R(x,3.131,z+.26,1.53,1.09,.7,shell,'plain',0,.091);
        R(x,3.131,z+.204,1.405,1.012,.61,seat,'cloth',0,.091);
        // Close the small openings in the bag mesh. The flecks sit on
        // a tangent to the front panel, using the lettering atlas.
        B(x,2.977,z,.034,.008,.046,seat,'cloth');
        if(j<2){
          B(x,3.348,z+.224,.021,.004,.018,seat,'cloth',0,.091);
          B(x,3.366,z+.281,.023,.004,.023,shell);
          T(x,3.108,z+.142,0,.103);
          B(0,0,.011,.257,.24,.018,woven,'cloth');
          for(let i=-2;i<3;i++){
            S(0,.047*i,0,.253,.047,
              nx?(i&1?'•     •     •     •     •':'•     •     •     •'):(i&1?'/    •    /    •    /':'•    /    •    /    •'),
              woven,nx?(i&1?0x939295:0xb94449):(i&1?0x6689bc:0xca793b));
          }
          P();
        }
        tube(x,3.425,z+.283,.032,.272,rail,true);
        for(const m of [-1,1]){
          C(x+m*.136,3.381,z+.283,.033,.088,.033,rail,'metal');
          if(j===0)A(x+m*.136,3.425,z+.283,.034,.034,.034,rail,'metal');
        }
      }
    }
  }
  B(0,3.31,5.26,2.5,1.6,.13,lining);
  B(0,3.43,5.18,1.68,.94,.063,rubber);
  B(0,3.43,5.14,1.6,.86,.04,0x313d46,'darkglass');
  S(0,3.92,5.135,.729,.106,'EMERGENCY EXIT',0x236f46,card);
  // Ruth folds the student paper down into the gap beside the glass.
  if(!nx&&c.run.calls[0].name==='Railway Station'){
    T(1.141,3.122,-3.988,-PI/2,-.159,.048);
    B(0,0,0,.21,.285,.012,0xcdc5b7);
    B(.004,.001,-.005,.207,.277,.006,card);
    S(.002,.105,-.011,.199,.053,'The Boar',card,0x161c24);
    B(.002,.074,-.011,.199,.005,.003,0x9f252b);
    B(-.052,.026,-.011,.089,.078,.002,trim);
    for(let i=0;i<7;i++)B(.051,.061-i*.011,-.011,.089,.004,.002,0x786b64);
    P();
  }
  window.game?.deck?.draw(c);
  P();
}
function draw(ctx){
  for(const c of cars){
    const d=sq(c,ctx);
    if(c.interior&&c.boarded)upperDeck(c);
    else if(d<230**2)cast.car(c,d<46**2?0:d<114**2?1:2);
  }
}
window.bus={init,update,draw,cars,platforms,call,nearest,finish};
})();
