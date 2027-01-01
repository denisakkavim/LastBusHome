/* Mill Weir Studio • the people who stop on the way.
   All coordinates belong to the hand-drawn town, campus and venue overlays. */
(() => {
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L}=G;
const {sin,cos,PI,abs,max,min,hypot,atan2}=Math, sides=[-1,1], rng=G.rand(101818);
const ink=0x24262a,iron=0x353a3c,steel=0x989b96,ivory=0xfff2d4,amber=0xf4ac42;
const cherry=0x933c38,pine=0x184642,navy=0x2b4253,plum=0x613052,ginger=0xc46428;
const folk=[],flocks=[],sockets=[];
let ready=false;
function local(origin,u,v){
  const y=origin.yaw||0;
  return {x:origin.x+u*cos(y)-v*sin(y),z:origin.z+u*sin(y)+v*cos(y)}
}
function streetHeight(x,z){
  const {gap,road}=world.nearestRoad(x,z,false);
  if(road?.paved&&gap>0&&gap<2.72)return .111;
  return world.surface(x,z)
}
function clear(x,z,r=.29){
  if(world.blocked(x,z,r)||world.nearestRoad(x,z,false).gap<r+.21)return false;
  if(atlas.pois.some(p=>abs(p.x-x)<1.1&&abs(p.z-z)<1.1))return false;
  if(world.lights.some(l=>abs(l[0]-x)<.4&&abs(l[2]-z)<.4))return false;
  return !folk.some(p=>abs(p.x-x)<.61&&abs(p.z-z)<.61)
}
function actor(pos,yaw,from,to,options={}){
  const {x,z}=pos;
  if(!clear(x,z))return;
  let seed=1+(rng()*65000|0);
  if(options.cup)seed+=7-seed%7;
  // Pip gives most walkers a backpack. Station staff and guests in the
  // queue tend to have left theirs at home. Keep the coffee-cup residue.
  if(options.staff||options.light||options.queue&&seed%5!==1)seed+=7*((3-seed%3)%3);
  const y=options.y??streetHeight(x,z);
  folk.push({x,y,z,yaw,from,to,seed,phase:rng()*2*PI,speed:0,rest:1,social:true,
    bearing:yaw,...options})
}
function chat(x,z,n,from,to,options={}){
  const rot=rng()*6.28;
  for(let i=0;i<n;i++){
    const phi=rot+2*PI*i/n+.22*rng(),r=.63+.25*rng();
    actor({x:x-r*sin(phi),z:z+r*cos(phi)},phi,from+i*.14,to-.15*i,{cup:i===0,...options})
  }
}
function fixture(x,y,z,yaw,r,fn){
  world.feature(x,z,r,lod=>{if(lod<2){T(x,y,z,yaw);fn(lod);P()}})
}
function warm(x,y,z,power=1.8){sockets.push([x,y,z,power])}
function takeawayCup(x,y,z,col){
  C(x,y+.081,z,.116,.16,.116,ivory,'cloth');
  C(x,y+.083,z,.12,.086,.12,col,'cloth');
  C(x,y+.171,z,.133,.023,.133,ink)
}
function handcart(x,y,z,yaw,palette,mode){
  const {x:u,z:v}=local({x,z,yaw},0,-1);
  warm(u,2.1,v,1.32);
  world.addBlock(x,z,2.61,1.27,yaw);
  fixture(x,y,z,yaw,4,lod=>{
    G.shadow(0,.018,0,3.51,2.27);
    B(0,.59,0,2.66,.92,1.16,palette,'wood');
    B(0,1.07,0,2.83,.1,1.35,0xa47c54,'wood');
    for(let s of sides){
      C(s*1.24,.26,0,.47,.127,.47,ink,'plain',0,0,PI/2);
      C(s*1.31,.26,0,.25,.137,.25,steel,'metal',0,0,PI/2);
      B(s*1.29,1.63,.33,.074,1.65,.077,steel,'metal');
      B(0,2.476,.36*s,2.96,.075,.85,palette,'cloth',0,s*.25);
    }
    B(0,2.24,-.75,2.99,.346,.087,palette);
    B(0,2.06,-.79,3,.042,.047,amber,'lamp');
    if(lod)return;
    L(0,2.235,-.801,2.68,.27,mode==='brew'?'THE  MILK  FLOAT':'SOCS   /   WEEK  4',palette,ivory);
    for(let j=-5;j<=5;j++){
      B(j*.237,.64,-.579,.042,.754,.023,iron);
      if(j%2===0)for(let s of sides)B(j*.249,2.527,s*.36,.203,.046,.861,ivory,'cloth',0,s*.25)
    }
    if(mode==='brew'){
      B(.39,1.369,.06,.94,.465,.55,ink,'metal');
      B(.39,1.519,-.228,.91,.15,.059,steel,'metal');
      for(let k=0;k<3;k++){
        C(.073+k*.297,1.519,-.271,.066,.038,.066,k?amber:0x55945d,'lamp',0,PI/2);
        takeawayCup(-.81+k*.218,1.127,-.497,pine)
      }
      for(let i=0;i<4;i++)B(-.757,1.133+i*.067,.147,.502,.052,.549,ivory);
      B(.45,.655,-.62,1.26,.407,.091,ivory);
      L(.45,.656,-.676,1.16,.284,'TEA   80p',ivory,pine)
    }else{
      for(let j=0;j<5;j++)B(-1+j*.39,1.155+j*.015,-.24,.354,.063+j*.03,.439,[ginger,plum,ivory,pine,cherry][j],'plain',j*.041);
      L(0,.639,-.615,2.1,.406,'STUDENT   RADIO',ivory,ink);
      B(.854,1.165,.176,.63,.083,.412,ink);
      B(.853,1.37,0,.63,.391,.04,steel,'metal',0,.19);
      C(-.84,1.169,.241,.256,.048,.256,iron,'metal');
      C(-.84,1.389,.241,.027,.415,.027,iron,'metal');
      E(-.84,1.579,.241,.171,.263,.175,ink,'cloth',0,-.48)
    }
  });
  const spot={x,z,yaw};
  actor(local(spot,-.34,.99),yaw,mode==='brew'?7:10,mode==='brew'?18.8:16.9,{y,staff:true,covered:true});
  for(let i=0;i<4;i++){
    actor(local(spot,-.67+.641*i,-1.35-.194*(i%2)),yaw+PI+.22*(i-1),8+i*1.6,18.6-.6*i,{y,cup:i===1})
  }
}
function bin(x,z,yaw){
  fixture(x,streetHeight(x,z),z,yaw,1.3,lod=>{
    C(0,.503,0,.58,.91,.58,0x223936);
    if(lod)return;
    C(0,.78,0,.583,.22,.583,ink);C(0,.745,0,.591,.045,.591,amber);
    C(0,1.003,0,.654,.112,.654,iron);
    for(let j=0;j<8;j++)B(.266*sin(j*PI/4),.41,.266*cos(j*PI/4),.05,.637,.051,0x192825);
    L(0,.584,-.302,.351,.115,'LITTER',pine,ivory)
  })
}
function shelter(platform){
  const p=platform.shelter?{...platform,...platform.shelter}:platform;
  warm(p.x,2.2,p.z,1.2);
  if(platform.shelter)fixture(p.x,0,p.z,p.yaw,3,lod=>{
    B(0,2.398,-.213,3.5,.045,.193,0xffdfab,'lamp');
    if(lod)return;
    B(1.29,1.38,.61,.846,1.53,.06,ink,'metal');
    B(1.29,1.38,.554,.759,1.44,.07,0x803545,'lamp');
    L(1.291,1.926,.512,.666,.161,'LATE SHOW',0x803545,ivory);
    L(1.291,.877,.512,.655,.093,'FRIDAY  /  9 PM',0x803545,ivory);
    C(1.29,1.406,.5,.499,.03,.499,0xfcba6d,'lamp',0,PI/2);
    B(1.29,1.406,.478,.606,.079,.012,0x432439,'plain',0,0,-.24)
  });
  const busy=['Parade','University Interchange','Coventry Station','Pool Meadow'].includes(p.name);
  for(let j=0;j<(busy?9:5);j++){
    const u=(j<4?-1.38+j*.852:2.54+(j-4)*.934)+.093*sin(1.62*j);
    const waiting=local(p,p.dx<0?-u:u,j<4?-.381+.389*rng():-.57+.79*rng()+.122*sin(j));
    const look=j===4||j===6?1.35:j===5||j===7?-1.44:0;
    actor(waiting,p.yaw+look+(rng()-.5)*1.07,5.53+j*.594,23.48-.784*j,
      {bus:platform,covered:!!platform.shelter&&j<4,rank:j,cup:j===1,travel:j===4&&busy})
  }
}
function station(b){
  const at=(u,v)=>local(b,u,-b.d/2-v);
  for(let i of [-1,1]){
    const board=at(i*14,b.type==='station'?2.26:1.29),wood=0x313330;
    fixture(board.x,-.013,board.z,b.yaw,4,lod=>{
      for(let s of sides)B(s*1.51,1.39,0,.093,2.77,.083,iron,'metal');
      B(0,2.15,0,3.31,1.11,.21,wood);
      if(lod)return;
      let routes=b.type==='covstation'?['Birmingham New Street','London Euston']:['Birmingham Moor Street','London Marylebone'];
      if(b.type==='pool')routes=['11    University','12X    University'];
      L(0,2.47,-.115,2.66,.198,'D E P A R T U R E S',wood,ivory);
      for(let j=0;j<2;j++){
        L(-.353,2.154-.262*j,-.116,2.322,.194,routes[j],wood,0xffc154);
        L(1.19,2.154-.262*j,-.116,.631,.175,j===0?'On time':'  4 min',wood,amber)
      }
    });
    warm(board.x,2.37,board.z,1.52);
    for(let j=0;j<5;j++){
      const loc=at(i*(12.85+j*.86),3.42+.79*rng());
      actor(loc,b.yaw+PI+i*.18,5.6+j*1.16,23-j*.683,{y:-.013,travel:j%2===1,cup:j===2})
    }
  }
  for(let k of sides){
    const pos=at(k*(b.type==='covstation'?8.236:5),3.3);
    actor(pos,b.yaw,5,23.4,{staff:true,shift:true,y:-.013});
    chat(pos.x+2.35,pos.z,2,6.87,21.21,{y:-.013})
  }
}
function nightlife(b){
  const at=(u,v)=>local(b,u,-b.d/2-v);
  const light=at(0,1.4);
  warm(light.x,2.6,light.z,b.venue==='Shades'?1.5:2.91);
  if(b.venue==="Vialli's"){
    // Leave the doorway clear. Two on the ledge, two stopped mid-conversation.
    actor(at(.09,1.23), b.yaw+PI-.23,11,3.06,{y:.036,cup:true});
    actor(at(.88,1.39), b.yaw+PI+.53,15.71,3.31,{y:.036,queue:true});
    actor(at(1.82,1.05), b.yaw+.91,21,3.21,{y:.036,light:true});
    actor(at(2.61,1.75), b.yaw-2.07,21.6,3.14,{y:.036,queue:true});
    chat(-4.51,96.54,3,17.18,3.53,{y:.036});
    return
  }
  const isSmack=b.venue==='Smack',bar=b.venue==="Kelsey's",late=b.venue==='Shades';
  const open=late?22.63:bar?17.5:20.26;
  actor(at(isSmack?2.3:.83,isSmack?1.46:1.04),b.yaw,open,2.55,{y:.035,staff:true});
  const count=late?2:isSmack?12:bar?6:10;
  for(let j=0;j<count;j++){
    const x=(isSmack?1.1:-.22)+(j%2?1:-1)*(.51+(j>>1)*.928);
    const off=isSmack?1.81:1.11+(j%3===0?.39:-.17);
    actor(at(x+.137*sin(j*1.7),off+(rng()-.5)*.42),b.yaw+(x>0?-1:1)*(1.03+1.41*rng()),
      open+.23*j,2.4-.136*j,{y:.035,cup:j%6===4,covered:!isSmack,queue:true})
  }
}
function leam(){
  // Keep the centre line of the east pavement clear from the Pixo downwards.
  chat(-62.51,-170.85,3,10.4,18.63,{y:-.013});
  actor({x:-62.69,z:-181.94},2.92,10.12,16.37,{y:-.013,cup:true});
  actor({x:-62.38,z:-180.76},-.14,9.78,16.11,{y:-.013});
  chat(-62.37,-149.9,2,7.61,17.27,{y:-.013});
  chat(-80.44,-166.3,3,8.3,17,{y:-.013});
  for(let z of [-144,-193,-283,-323,-386])bin(-66.01,z,-PI/2);
  for(let z of [-184,-245,-342,-426])bin(-78.01,z,PI/2);
  // Footway specials boards are narrow enough to leave room for two pedestrians.
  for(let [x,z,yaw] of [[-80.48,-178,1.29],[-80.57,-216,1.75],[-63.46,-333,-1.27],[-63.59,-460,-1.83]]){
    fixture(x,-.014,z,yaw,1.5,lod=>{
      if(lod)return;
      for(let s of sides)B(0,.587,.12*s,.73,1.18,.042,0x965736,'wood',0,-s*.212);
      T(0,.587,-.155,0,.212);
      B(0,0,.011,.641,1.086,.049,pine);
      for(let [j,line] of ['TODAY','soup & roll','£3.50','to take away'].entries())L(0,.35-.209*j,-.021,.568,.129,line,pine,j===2?amber:ivory);
      P()
    })
  }
  // At the entrance end of the park there are always pigeons before lunch.
  for(let [x,z] of [[-66.1,-167.44],[27,-53],[55,-27],[-438,3]])flock(x,z,5);
  for(const b of atlas.buildings)if(b.type==='pump'){
    for(let side of sides){
      const a=local(b,side*12,-b.d/2-3.45);
      chat(a.x,a.z,3,9.2,18.6,{y:-.012})
    }
  }
}
// The club checks cards at the top of the same ramp the Atrium uses by day.
// Keep the stairs and the centre of the doors free in both directions.
function unionLife(){
  const {main,duck}=atlas.union;
  function guest(frame,u,v,bearing,from,to,options={}){
    const point=local(frame,u,v);
    actor(point,frame.yaw+bearing,from,to,{union:true,...options})
  }
  // Two of Curiositea's turquoise seats are taken until the rain sets in.
  for(let i of sides){
    const {x,z}=local(main,atlas.union.tables[1],-10+.75*i);
    seatGuest(x,z,.446+atlas.union.height(x,z),main.yaw+(i<0?PI:0),9.15,16.87,i>0?3:0)
  }
  guest(main,-6.77,-5.25,1.17,8.34,16.88,{cup:true,covered:true});
  guest(main,-5.65,-5.53,-1.47,8.77,16.98,{covered:true});
  guest(main,-18.93,-6.94,-1.63,10.43,18.15,{cup:true});
  guest(main,-20.17,-6.8,1.48,11.09,17.93);
  guest(main,5.97,-4.72,PI+.81,9.11,18.67,{light:true});
  guest(main,5.13,-3.92,.81,9.21,18.63,{meet:local(main,1.11,-.18),period:37});
  // Friends on the return of the Dirty Duck steps, away from the door.
  guest(duck,2.13,-1.73,.81,12.56,23.72,{light:true,meet:local(duck,.41,-.18),period:49});
  guest(duck,2.88,-2.72,PI+.64,12.06,23.86,{light:true});
  guest(duck,-2.41,-1.53,-.29,16.14,.32,{light:true});
  guest(duck,-2.74,-2.82,PI-.24,16.32,.19,{light:true});
  guest(main,6.36,-.83,.05,18.76,2.14,{staff:true,covered:true});
  for(let rank=0;rank<=12;rank++){
    const q=local(main,6.23+rank*1.04,-2.51);
    folk.push({...q,rank,queue:true,union:true,from:19,to:2,social:true})
  }
  for(const frame of [main,duck]){
    const {x,z}=local(frame,0,-1.54);
    warm(x,atlas.union.height(x,z)+2.83,z,2.14)
  }
}
// Step through the door to meet a friend, pause, then turn and go back.
function greeting(p,time){
  const t=time%p.period,last=p.period-7;
  if(t>last)return null;
  const dx=p.x-p.meet.x,dz=p.z-p.meet.z,length=hypot(dx,dz);
  const duration=length/1.23,u=min(1,t/duration,(last-t)/duration);
  const step=u*u*(3-2*u),turn=min(1,max(0,t-last+duration+1));
  const speed=6*u*(1-u)*1.23;
  return {...p,x:p.meet.x+step*dx,z:p.meet.z+step*dz,speed,rest:speed<.1?1:0,
    phase:p.phase+length*4.27*(turn?2-step:step),bearing:p.bearing+PI*turn,
    seed:p.seed+63*Math.floor(time/p.period)}
}
// One admission per turn. The wait travels down the line after the first
// step. Tie a coat to a ticket so it follows its owner.
function waiting(hour){
  return max(0,min(12,Math.floor((hour-19)*4.56),Math.ceil((26-hour)*6.2)))
}
function checkIn(p,h,time){
  const period=10.5,turn=Math.floor(time/period),t=time-turn*period;
  // Hold each turn's count until the next admission. Keep the 360 seconds
  // per game hour in sync with core.js, including the midnight rollover.
  const hour=(h<2?h+24:h)-t/360;
  const count=waiting(hour),next=waiting(hour+period/360),j=p.rank;
  if(j>next)return null;
  const ticket=(Math.imul(turn+j+1,2654435761)>>>9)%18000;
  const seed=3*(1+ticket+Math.floor(ticket/6));
  const arrive=j>=count,first=!j;
  if(first&&!count)return null;
  const x=arrive?18.75:6.23+j*1.04,goal=6.23+(j-1)*1.04;
  const distance=x-goal,duration=first?1.68:arrive?.6+distance*.666:1.32;
  const delay=arrive?j*.21+1.42*(j-max(1,count)):j*.21;
  if(arrive&&t<delay)return null;
  const u=min(1,max(0,(t-delay)/duration)),step=u*u*(3-2*u);
  if(first&&u>=1)return null;
  const along=x-distance*step;
  const bend=max(0,7.8-along),rise=.64*bend;
  const side=-2.61+.32*bend*bend+.14*sin(seed);
  const q=local(atlas.union.main,along,side);
  const speed=distance*6*u*(1-u)*hypot(1,rise)/duration;
  // The person keeps the same ticket as their rank in the queue changes.
  return {...p,...q,streetId:'union:'+(turn+j),seed,speed,phase:seed-along*4.27,rest:speed<.1?1:0,
    bearing:atlas.union.main.yaw-PI/2-Math.atan(rise)}
}
function campus(){
  const {su,arts,oculus,rootes,bays,benches:seats}=atlas.piazzaArt;
  // Roll the carts aside when a changed route runs through their pitches.
  function pitch(frame,u,v,offset,palette,kind){
    const yaw=frame.yaw+offset;
    for(let du of [0,2,-2,4,-4,7,-7])for(let dv of [0,-3,3]){
      const {x,z}=local(frame,u+du,v+dv);
      if(!world.furniture('cart',x,z,2.7,1.32,yaw,true))continue;
      handcart(x,streetHeight(x,z),z,yaw,palette,kind);
      return
    }
  }
  pitch(su,-6,-11.14,-.08,plum,'society');
  pitch(arts,21,-8.03,.11,pine,'brew');
  for(let [frame,u,v,n] of [[su,-15,-9.5,4],[su,-24,-16.5,3],[su,7.7,-14.5,4],
    [su,13,-27.5,3],[arts,8,-11.5,2],[su,28,-13.5,3],[rootes,16,-25.5,4],
    [rootes,-10,-15.5,3],[oculus,1,-12.5,5],[rootes,-16,-5,3]]){
      const {x,z}=local(frame,u,v);
      chat(x,z,n,7.86+rng()*3,18.48+rng()*4)
  }
  // The concourse uses the same NE bearing as Library Road.
  for(const [u,v,n] of [[-287,106,3],[-240,100,2],[-253,174,3]]){
    const [x,z]=atlas.academic.point(u,v);
    chat(x,z,n,8.15+rng()*2,17.5+rng()*4)
  }
  unionLife();
  // A pair of conversations outside Rootes Grocery, with a clear run
  // between the doors and the cashpoint. One shopper checks the bakery.
  for(const [u,v,bearing,from,to,bag] of [
    [-15.35,-1.78,2.81,8.45,15.05],[-7.8,-2.88,1.95,10.26,20.84,1],
    [-6.64,-2.41,-1.21,10.84,20.72],[-5.08,-1.96,PI-.13,15.62,21.53],
    [-3.19,-2.41,1.29,11.04,18.94,2],[-1.78,-2.84,-1.78,11.32,19.07]
  ]){
    actor(local(su,u,v),su.yaw+bearing,from,to,{bag,covered:v>-2.2})
  }
  for(const bay of bays){
    warm(bay.x,2.3,bay.z,1.05);
    fixture(bay.x,0,bay.z,bay.yaw,3,lod=>B(0,2.432,-.165,4.82,.043,.224,0xffe8bc,'lamp'));
    for(let i=0;i<6;i++)actor(local(bay,-2.14+i*.86,-.32),bay.yaw+.464-.94*rng(),6.54+i*.45,22.63-i*.42,{covered:true,cup:i===2})
  }
  for(const [frame,u,v] of [[su,-11.39,-1.48],[arts,1,-2.5]]){
    const {x,z}=local(frame,u,v);
    warm(x,frame===su?2.8:3.12,z,2.14)
  }
  const square=local(rootes,2,-16.5);
  flock(square.x,square.z,4);
  for(const [frame,u,v] of [[su,5,-7.5],[arts,12,-9.5],[rootes,-5,-6.5],[su,27,-27.5]]){
    const {x,z}=local(frame,u,v);
    if(world.furniture('bin',x,z,.58,.58,frame.yaw))bin(x,z,frame.yaw)
  }
  for(let i=0;i<seats.length;i++){
    const b=seats[i],{x,z}=local(b,i%2?-.52:.61,0);
    seatGuest(x,z,.55,b.yaw+(i%3-1)*.17,7.51+i*.67,15.94+i*.67,i%4)
  }
  // Students sit on the actual arc of each step, looking at the screen.
  for(const [row,angle,from,to,id] of [[0,-.159,11.27,15.9,3],[0,-.117,10.48,15.86,0],
    [2,-.159,9.71,16.2,1],[1,.075,12.4,18.1,1],[1,.117,12.83,17.9,2]]){
    const r=27.49+.96*row,{x,z}=local(rootes,r*sin(angle),-r*cos(angle));
    seatGuest(x,z,.47+.45*row,rootes.yaw+PI+angle,from,to,id)
  }
}
// A last throw before lectures. Keep the approaches clear. Everyone on the
// grass lives in the same coordinate system as the pond and the two doors.
const square=(()=>{
  const {point}=atlas.academic;
  const at=(u,v)=>{const [x,z]=point(u,v);return {x,z}};
  const benches=[],centre=at(-33,53);
  const team=[{...at(-40.76,52.33),seed:174},{...at(-24.94,54.23),seed:549}]
    .map((p,i)=>({...p,streetId:'disc:'+i,y:-.041}));
  // The grass is public. Give way along the full strip between players.
  const dx=team[1].x-team[0].x,dz=team[1].z-team[0].z,length=hypot(dx,dz);
  function crossing(p){
    const x=p.x-team[0].x,z=p.z-team[0].z;
    const along=(dx*x+dz*z)/length;
    return along>-.46&&along<length+.46&&abs(dx*z-dz*x)<1.78*length
  }
  const face=(p,q)=>atan2(q.x-p.x,p.z-q.z);
  const angle=(a,b,t)=>a+t*atan2(sin(b-a),cos(b-a));
  const ease=x=>{const t=min(1,max(0,x));return t*t*(3-2*t)};
  function init(){
    // Behind the paving at Zeeman, beside the Computer Science planter,
    // beneath the link on Statistics Walk and by the Library approach.
    for(const [u,v,x,z,start,end] of [
      [-7.49,33.04,-6.74,34.21,8.12,19.66],[-49.32,34.68,-48.36,33.83,9.12,18.85],
      [-78.01,30.66,-78.45,29.35,9.64,16.88],[-72.01,40.21,-73.26,40.59,10.53,17.26]
    ]){
      const a=at(u,v),b=at(x,z);
      // scholars.js lays a 25 mm entrance apron above the terrain.
      const base=v<36&&u>-70?{y:.025}:{};
      actor(a,face(a,b),start,end,{cup:true,...base});
      actor(b,face(b,a),start+.13,end-.15,base)
    }
    for(const p of world.fittings)if(p.kind==='waterside seat'&&world.dist(p,centre)<28)benches.push(p)
  }
  function books(b,side,close){
    T(b.x,.417,b.z,b.yaw);
    const x=.46*side;
    G.shadow(x,.004,0,.458,.31);
    B(x,.036,0,.362,.066,.228,navy,'cloth',.067);
    B(x,.081,.003,.321,.03,.218,ivory,'plain',-.039);
    if(close){
      B(x,.043,-.009,.358,.049,.225,0xc8bd97,'plain',.067);
      B(x,.094,.003,.327,.008,.224,cherry,'cloth',-.039);
      B(x,.107,-.036,.172,.015,.013,amber,'plain',.183)
    }
    if(side<0)takeawayCup(-.023,0,.006,pine);
    else{
      G.ruck(.024,.22,.027,.913,.967,.901,plum,'cloth');
      G.ruck(.023,.185,-.059,.772,.494,.651,navy,'cloth');
      B(.031,.209,-.121,.209,.011,.01,amber,'cloth')
    }
    if(side<0){
      // A stickered laptop over the knees with a few lines of code.
      T(.44,.16,-.346);
      B(0,0,0,.379,.019,.228,steel,'metal');
      B(0,.012,.014,.332,.012,.132,iron);
      T(0,.119,-.157,0,-.35);
      B(0,0,0,.385,.237,.021,steel,'metal');
      B(0,0,.011,.36,.213,.013,ink);
      C(.031,.005,-.016,.056,.009,.056,ivory,'plain',0,PI/2);
      if(close){
        B(-.116,-.067,-.014,.098,.04,.007,pine,'plain',0,0,.143);
        B(.119,.059,-.014,.108,.056,.007,plum,'plain',0,0,-.258);
        B(.119,.059,-.019,.071,.011,.007,ivory,'plain',0,0,-.258);
        for(let i=0;i<6;i++)B(-.084,.077-i*.013,.019,.133-.012*(i%3),.004,.004,i%2?0x61b5c2:0xe9b866,'lamp')
      }
      P();P()
    }
    P()
  }
  function reader(b,i){
    return {...local(b,i?-.44:.44,0),y:-.034,yaw:b.yaw,seed:i?711:29,streetId:'pondSeat:'+i}
  }
  function seated(S,focus,view){
    for(const [i,b] of benches.entries()){
      const d=world.dist(b,focus);
      if(d>42||d<.61||S.hour<8.8+2.6*i||S.hour>16.65+i)continue;
      const side=i?1:-1,a=reader(b,i);
      if(cast.fallen(a))continue;
      const age=S.time-(S.p?.pondKit?.in??-Infinity)-.18-i*.34;
      const lean=ease(age/.37)*ease((4.78-age)/.82);
      const watching=face(a,S.p||focus)-b.yaw;
      const turn=angle(.18*sin(S.time*.92+a.seed)-.31*side,watching,lean);
      if(world.dist(a,view)>.68){
        cast.person({...a,seated:true,turn},d<13?0:d<24?1:2);
        books(b,side,d<16)
      }
    }
  }
  function rim(x,y,z,spin,tilt){
    T(x,y,z,0,0,tilt);
    C(0,0,0,.289,.034,.289,0xea4a16);
    C(0,.018,0,.228,.009,.228,ivory);
    B(0,.024,0,.144,.004,.039,cherry,'plain',spin);
    P()
  }
  // Wait with the disc in one hand. A splash gets a wave after the
  // catch. If Jo walks through the game, leave space for as long as she
  // needs. Repeated renders at one time (e.g. photos) cannot prolong it.
  let last,delay=0,from=0,until=0,waving=false;
  const period=3.59,flight=1.83;
  function moment(S,focus){
    const t=S.time+.93,k=S.p?.pondKit;
    if(k&&last!==k){
      last=k;
      const start=k.in+.93;
      if(start>until){
        const phase=(start-delay)%period;
        const wait=phase>period-.38?period+flight+.41-phase:max(0,flight+.41-phase);
        from=start+wait;until=from+3.05;delay+=3.05;
        waving=true
      }
    }
    if(crossing(focus)){
      const phase=(t-delay)%period;
      if(t>until&&phase>=flight+.41&&phase<period-.08){
        from=until=t;waving=false
      }
      if(t>=from&&t<=until){
        const extra=max(0,t+.71-until);
        until+=extra;delay+=extra
      }
    }
    const left=until-t,age=t-from;
    const turn=ease(age/.45)*ease(left/.55);
    const wave=turn*(waving?.98:.39*ease((1.31-age)/.7));
    return [t-delay+max(0,min(until-from,left)),turn,wave]
  }
  function play(S,focus,view){
    if(team.some(p=>cast.fallen(p))){
      for(const [i,p] of team.entries())if(!cast.fallen(p)){
        const q=world.dist(p,focus)<6?makeRoom(p,focus):p;
        cast.person({...q,yaw:face(q,team[1-i]),hail:.7},world.dist(q,view)<22?0:1)
      }
      return
    }
    const [time,turn,wave]=moment(S,focus);
    // The right arm reaches out to meet the rim, drops it to the hip,
    // then extends again with the shoulder as the throw leaves the hand.
    const n=Math.floor(time/period),t=time-n*period;
    const launch=n%2,catcher=1-launch;
    const fly=t<flight,u=t/flight;
    const hands=[];
    for(const [i,base] of team.entries()){
      const holding=!fly&&i===catcher;
      const reach=i===launch?ease((.31-t)/.31):ease((t-flight+.41)/.31)*ease((flight+.42-t)/.33)+ease((t-period+.29)/.24);
      const lean=ease((t-flight)/.33)*ease((period-t)/.18);
      const bearing=face(base,team[1-i]);
      const ready=holding?-.61*lean:.21*lean;
      let p={...base,speed:0,rest:0,yaw:angle(bearing+ready,face(base,S.p||focus),turn),
        customer:{reach},hail:holding?0:wave};
      if(world.dist(p,focus)<6)p=makeRoom(p,focus);
      const h=.91+p.seed%18*.009;
      const d=world.dist(p,view),detail=d<22||turn>0&&d<33;
      // At close range use the actual moving wrist. Aim the free flight
      // at its fully extended position. The middle model has no hands.
      const grip=local(p,detail?.276:.243,detail?-.52:-.19);
      hands.push({...grip,y:p.y+h*(detail?1.04:.9)});
      if(d<.55||world.dist(p,focus)<.34)continue;
      if(holding&&detail)p.grip=(x,y,z)=>rim(x,y-.032,z-.134,0,.096+.28*(1-reach));
      cast.person(p,detail?0:d<47?1:2);
      if(holding&&!detail)rim(grip.x,p.y+.9*h,grip.z,0,.241)
    }
    if(fly){
      const a=hands[launch],b=hands[catcher],lift=4*u*(1-u);
      const x=a.x+(b.x-a.x)*u,y=a.y+(b.y-a.y)*u+lift*(1.24+.321*sin(1.51*n));
      const z=a.z+(b.z-a.z)*u+lift*.867;
      rim(x,y,z,32*t,.167*cos(t*1.15));
      G.shadow(x,-.043,z,.292,.244)
    }
  }
  function playing(S){return S.hour>10.39&&S.hour<17.31}
  function nearby(S,focus,add){
    if(S.rain>.49||world.dist(centre,focus)>65)return;
    if(playing(S))for(const p of team)add(world.dist(p,focus)<6?makeRoom(p,focus):p);
    for(const [i,b] of benches.entries()){
      if(S.hour>=8.8+2.6*i&&S.hour<=16.65+i)add(reader(b,i))
    }
  }
  function draw(S,focus,view){
    if(S.rain>.49||world.dist(centre,focus)>65)return;
    seated(S,focus,view);
    if(playing(S))play(S,focus,view)
  }
  return {init,draw,nearby}
})();
function city(){
  const y=.06;
  warm(2085,3,-5849,2.55);
  for(let x of [2064,2072,2103,2116])warm(x,3.73,-5848.6,1.29);
  for(let i=0;i<4;i++)actor({x:2084.14+i*.89,z:-5850.41+rng()*.26},-.36+rng()*.77,9.18+i*.34,19.6-.12*i,{y,cup:i===2,light:i%2===0});
  chat(2089.71,-5847.54,3,9.7,21.15,{y});
  chat(2078,-5847.79,4,11.01,19.93,{y});
  chat(2068.42,-5849.01,3,9.2,20.33,{y});
  chat(2116.84,-5848.5,3,10.1,22.03,{y});
  handcart(2104,.06,-5846.3,PI-.19,ginger,'brew');
  handcart(2061,.06,-5848.4,PI+.16,pine,'brew');
  for(let [x,z,n] of [[1413,-5946,4],[1392,-5949,3],[1388,-5935,2],
    [1428,-5937,3],[1255,-5956,3],[1274,-5958,3],[1472,-5934,2]]){
    chat(x,z,n,9.06,19.74)
  }
  flock(1406,-5941,9);flock(1380,-5941,5)
}
// Knees at the table or facing out to the square. The same seated figure can
// fit a backless timber bench and FarGo's picnic seats with a different yaw.
const guests=[];
function seatGuest(x,z,seat,yaw,from,to,id){
  // Match the four bespoke seated outfits to the nearest walking outfits.
  guests.push({x,z,y:seat-.46,seat,yaw,from,to,id,seed:[142,2713,2,212][id],streetId:'bench:'+guests.length})
}
const picnic={x:2094-67/7,z:-5852+.392+3.292,yaw:PI+.21};
for(const k of sides){
  const p=local(picnic,k*.28,k*.77);
  seatGuest(p.x,p.z,.543,picnic.yaw+(k<0?PI:0),9.27,18.1,k>0?1:3)
}
function sit(x,z,seat,yaw,id,time,close){
  const coat=[plum,ginger,navy,pine][id],skin=[0xf3bf89,0x855445,0xa56543,0xe3a974][id];
  const hat=[pine,cherry,amber,plum][id],pants=0x303749,tilt=.07*sin(time*.71+x);
  T(x,seat,z,yaw);
  C(0,.264,0,.425,.565,.309,coat,'cloth',0,-.05);
  E(0,.499,-.031,.516,.204,.311,coat,'cloth');
  for(let k of sides){
    C(k*.105,.061,-.181,.177,.561,.181,pants,'cloth',0,PI*.48);
    C(k*.105,-.163,-.395,.145,.457,.151,pants,'cloth',0,.121);
    B(k*.105,-.409,-.407,.133,.113,.282,ink);
    C(k*.236,.333,-.08,.132,.32,.132,coat,'cloth',0,.29);
    C(k*.235,.207,-.212,.122,.281,.116,coat,'cloth',0,-1.39);
    E(k*.235,.24,-.365,.116,.11,.104,skin)
  }
  T(0,.685,-.071,.13*sin(.87*time+id),tilt+.07);
  E(0,0,0,.241,.286,.246,skin);
  E(0,.071,.033,.258,.222,.256,ink);
  if(id%2===1)E(0,.126,.014,.294,.199,.291,hat,'cloth');
  if(close){
    E(0,-.019,-.123,.044,.048,.041,skin);
    B(0,-.08,-.109,.05,.011,.017,0x8c4a43);
    for(let k of sides)E(k*.048,0,-.118,.019,.019,.014,ink)
  }
  P();
  if(close)B(0,.431,.193,.318,.453,.16,hat,'cloth');
  if(close&&x<0){
    B(0,.247,-.39,.485,.053,.201,id%2?ivory:0x8e8b77,'cloth',0,-.22);
    if(id%2)B(0,.279,-.409,.015,.032,.201,0xb2a799,'cloth',0,-.22);
    else B(0,.443,-.453,.476,.372,.022,0x7b7f7b,'metal',0,-.17)
  }
  P()
}
function flock(x,z,n){
  const birds=[];
  for(let i=0;i<n;i++){
    const a=rng()*PI*2,r=rng()*1.74+.35,u=x+r*sin(a),v=z+r*cos(a);
    if(world.blocked(u,v,.19)||world.nearestRoad(u,v,false).gap<.4)continue;
    birds.push({x:u,z:v,a,phase:rng()*6.29,speed:1+rng(),d:rng()*1.08})
  }
  flocks.push({x,z,birds,flight:-20})
}
function flutter(f,t){
  // A short flight to the opposite edge of the flock, then back to the crumbs.
  for(let bird of f.birds){
    const {x,z,a,phase,d,speed}=bird,elapsed=t-f.flight-.16*d;
    const u=max(0,min(1,elapsed/(4.2+d))),hop=sin(PI*u);
    const air=hop>.003, y=streetHeight(x,z)+.13+hop*(1.46+d);
    const heading=a+(.22+.465*sin(t*.717+phase))+(air?u*PI*2:0);
    const flap=.85*sin(elapsed*36)-.11,beak=air?0:.077*max(0,sin(t*speed*2.1+phase));
    T(x+hop*sin(heading)*1.62,y,z-hop*cos(heading)*1.62,heading);
    E(0,0,.021,.173,.17,.322,0x5c6674,'cloth',0,-.26);
    E(0,.102-beak,-.104-beak,.117,.126,.13,0x345054);
    B(0,.105-beak,-.184-beak,.042,.032,.064,0xc78e50);
    B(0,-.018,.19,.121,.035,.122,iron,'cloth');
    for(let s of sides){
      if(air)B(s*(.061+.14*cos(flap)),.047+.14*sin(flap),.046,.324,.024,.141,0x969caa,'cloth',0,0,s*flap);
      else B(s*.036,-.096,0,.015,.081,.016,0xb86547)
    }
    P()
  }
}
function init(){
  if(ready)return;
  ready=true;
  for(const p of bus.platforms)shelter(p);
  for(const b of atlas.buildings){
    if(b.venue)nightlife(b);
    if(['covstation','station','pool'].includes(b.type))station(b)
  }
  leam();campus();city();square.init();
  // The poses returned by makeRoom and platformPose are temporary copies.
  // Keep an identity on the anchor, independent of position or costume.
  folk.forEach((p,i)=>{p.streetId='folk:'+i});
  world.lights.push(...sockets)
}
function attire(p,lod){
  if(lod>1)return;
  if(p.bag){
    // Leave the shopping at their feet while they talk.
    T(p.x,p.y,p.z,p.bearing);
    G.shadow(.41,.015,.072,.44,.49);
    B(.41,.182,.072,.232,.36,.312,ivory,'cloth');
    B(.41,.172,.072,.239,.136,.32,pine,'cloth');
    if(!lod){
      for(const s of sides){
        for(const k of sides)B(.41+s*.109,.41,.072+k*.062,.019,.119,.024,ivory,'cloth',0,-k*.17);
        B(.41+s*.109,.465,.072,.019,.023,.134,ivory,'cloth')
      }
      if(p.bag===1)E(.39,.454,.032,.097,.382,.095,0xc68946,'plain',0,-.24);
      else B(.419,.416,.053,.135,.146,.18,0x994939)
    }
    P()
  }
  const h=.91+(p.seed%18)*.009;
  T(p.x,p.y,p.z,p.yaw);
  if(p.staff){
    const fabric=p.shift?0xdb6e1b:0x20262b;
    C(0,1.241*h,-.032,.49,.475*h,.335,fabric,'cloth');
    if(p.shift)for(let y of [1.11,1.26])C(0,y*h,-.032,.5,.055,.346,ivory);
    else B(0,1.125*h,-.214,.369,.093,.02,p.seed%2?0x766556:iron,'cloth');
    B(-.087,1.353*h,-.192,.076,.098,.021,ivory);
    if(!lod)B(-.087,1.36*h,-.206,.062,.022,.015,navy)
  }
  if(p.travel){
    const colour=[pine,ginger,plum,navy][p.seed%4];
    B(-.43,.341,.09,.38,.573,.279,colour,'cloth');
    B(-.43,.42,.09,.389,.062,.291,0xbba476,'cloth');
    for(let s of sides){
      B(-.43+s*.089,.771,.09,.023,.318,.024,steel,'metal');
      C(-.43+s*.131,.047,.09,.081,.047,.081,ink,'plain',0,0,PI/2)
    }
    B(-.43,.93,.09,.218,.046,.046,ink);
    if(!lod)B(-.366,.76,.061,.123,.068,.024,ivory)
  }
  if(p.queue&&!lod&&(!p.union||p.rest&&p.seed%5<2))B(-.249,.949*h,-.115,.095,.136,.03,p.seed%3?ink:0xaec7c1,p.seed%3?'metal':'lamp',.43,.34);
  P()
}
// Front doors are at z = -4.42 on Pip's double-decker. Only respond to a
// bus on this side of the road. A short dwell lets just the first few on.
function platformPose(p,time){
  if(time<p.leaveUntil)return null;
  if(!p.boarding){
    const c=bus.cars.find(c=>c.stopName===p.bus.name&&c.hold>.8&&
      cos(c.yaw+PI/2-p.bus.yaw)>.93&&world.dist(c,p.bus)<10);
    if(!c)return p;
    const door=local(c,-1.38,-4.42),dx=door.x-p.x,dz=door.z-p.z;
    const distance=hypot(dx,dz);
    // Space out finishes so there is no heap of people in the doorway.
    const finish=max(distance/1.52,.96+.547*p.rank);
    if(finish+.1>c.hold||distance>6.7)return p;
    const duration=max(.44,distance/1.52);
    p.boarding={time:time+max(0,finish-duration),duration,dx,dz,yaw:atan2(dx,-dz),distance}
  }
  const b=p.boarding,u=(time-b.time)/b.duration;
  if(u<0)return p;
  if(u>=1){
    p.boarding=null;p.leaveUntil=b.time+b.duration+22+7.21*p.rank;
    return time<p.leaveUntil?null:p
  }
  return {...p,x:p.x+b.dx*u,z:p.z+b.dz*u,yaw:b.yaw,speed:b.distance/b.duration,
    phase:p.phase+u*b.distance*4.27,rest:0,umbrella:false}
}
// Make room for a passer-by. Keep the original pose as the anchor so a
// frame-rate change cannot shift a whole conversation into the street.
function makeRoom(p,focus){
  let dx=0,dz=0;
  const giveWay=(q,margin)=>{
    const u=p.x-q.x,v=p.z-q.z;
    if(abs(u)>margin||abs(v)>margin)return;
    const d=hypot(u,v);
    if(d>margin)return;
    const w=(margin-d)/max(.01,d);
    dx+=u*w;dz+=v*w
  };
  giveWay(focus,.77);
  for(const q of cast.people)giveWay(q,.61);
  if(dx===0&&dz===0)return p;
  const scale=min(1,.6/hypot(dx,dz)),x=p.x+dx*scale,z=p.z+dz*scale;
  if(world.blocked(x,z,.21)||world.nearestRoad(x,z,false).gap<.26)return p;
  return {...p,x,z}
}
function insideCar(p,c){
  const dx=p.x-c.x,dz=p.z-c.z;
  if(abs(dx)>6||abs(dz)>6)return false;
  const [w,l]=cast.size(c.type),sa=sin(c.yaw),ca=cos(c.yaw);
  return abs(dx*ca+dz*sa)<w*.5+.22&&abs(dz*ca-dx*sa)<l*.5+.22
}
function onShift(p,h,time){
  if(p.to<p.from?h<p.from&&h>=p.to:h<p.from||h>=p.to)return null;
  if(p.union&&(p.queue||p.meet))return p.queue?checkIn(p,h,time):greeting(p,time);
  return p
}
// Resolve outdoor actors before the car moves. Use the same poses as the
// painter, independent of viewing angle, graphics quality and camera mode.
// Only parked vehicles can conceal a spawn. Never cull against the driver.
function nearby(S){
  const focus=S.car,contacts=[];
  if(!focus||S.menu||S.room||S.episode)return contacts;
  function add(p){
    if(p&&abs(p.x-focus.x)<36&&abs(p.z-focus.z)<36)contacts.push(p)
  }
  for(const anchor of folk){
    if(abs(anchor.x-focus.x)>44||abs(anchor.z-focus.z)>44)continue;
    let p=onShift(anchor,S.hour,S.time);
    if(!p)continue;
    if(p.bus&&p.rank>0)p=platformPose(p,S.time);
    if(!p)continue;
    if((!p.speed||p.union)&&world.dist(p,focus)<31)p=makeRoom(p,focus);
    if(p.union)p.y=atlas.union.height(p.x,p.z);
    if(!S.local?.some(c=>c!==focus&&insideCar(p,c)))add(p)
  }
  if(S.rain<=.51)for(const p of guests){
    if(S.hour>=p.from&&S.hour<=p.to)add(p)
  }
  square.nearby(S,focus,add);
  window.primrose?.queue(S.hour).forEach(add);
  atlas.cannon?.shoppers(S.hour).forEach(add);
  add(S.story?.friend?.());
  add(S.delivery?.customer?.());
  S.orders?.walkers?.()?.forEach(add);
  return contacts
}
function draw(S,balcony=false){
  const focus=S.focus(),h=S.hour;
  const view=S.view||focus;
  for(let p of folk){
    // The west outlook uses a separate vertical datum. Beyond the handrail
    // the cast must be in front of the glazing even after the camera shift.
    if(balcony&&p.x>atlas.union.main.x-9)continue;
    if(abs(focus.x-p.x)>86||abs(focus.z-p.z)>86)continue;
    p=onShift(p,h,S.time);
    if(!p||cast.fallen(p))continue;
    const dx=focus.x-p.x,dz=focus.z-p.z,d=dx*dx+dz*dz;
    if(d>86*86||d>30*30&&dx*sin(view.yaw)-dz*cos(view.yaw)>6)continue;
    const motion=sin(p.phase+S.time*.6)*.106+cos(p.phase+S.time*1.2)*.079;
    const glance=p.queue?max(0,1-p.speed*3)*max(0,sin(.41*S.time+.8*p.phase))*(p.seed%2?.88:-.69):0;
    p.yaw=p.bearing+motion+glance;
    p.umbrella=S.rain>.55&&!p.covered&&!p.staff&&!p.queue&&p.seed%3===1;
    if(p.bus&&p.rank>0){
      p=platformPose(p,S.time);
      if(!p)continue
    }
    if((!p.speed||p.union)&&d<31*31)p=makeRoom(p,focus);
    if(p.union)p.y=atlas.union.height(p.x,p.z);
    if(hypot(view.x-p.x,view.z-p.z)<.53||world.dist(focus,p)<.34)continue;
    if(S.local?.some(c=>c!==S.car&&insideCar(p,c)))continue;
    const lod=d<19*19?0:d<49*49?1:2;
    p=cast.witness(p);
    cast.person(p,lod);attire(p,lod)
  }
  if(balcony)return;
  square.draw(S,focus,view);
  coventryRail.streetClock(S);
  atlas.spaClock(S);
  for(const guest of guests){
    const {x,z,seat,yaw,from,to,id}=guest;
    if(h<from||h>to||S.rain>.51||cast.fallen(guest))continue;
    const d=hypot(focus.x-x,focus.z-z);
    if(d>.58&&d<39&&hypot(view.x-x,view.z-z)>.7)sit(x,z,seat,yaw,id,S.time,d<17)
  }
  if(h>6&&h<18.3&&S.rain<.68)for(const f of flocks){
    const d=world.dist(focus,f);
    if(d>24)continue;
    if(d<2.6&&S.time-f.flight>8)f.flight=S.time;
    flutter(f,S.time)
  }
}
window.life={init,draw,sit,nearby,insideCar};
})();
