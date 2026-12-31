// Maths Pond. The pond, its paths and its geese share one academic grid.
// Only cell registration, collision tests and camera distances use world metres.
(() => {
'use strict'
const pool=atlas.water.find(p=>p.name==='Maths Pond');
if(!pool)return;
const {sin,cos,atan2,hypot,max,min,abs,PI}=Math;
const {box:B,cyl:C,tri:F,push:T,pop:P,ball:E}=G;
const iron=0x344142,beech=0x97653d;
const grid=atlas.academic;
if(!grid)return;
const [ox,oz]=grid.point(0,0),turn=grid.yaw;
const local=(x,z)=>grid.toLocal(x,z);
const map=(x,z)=>grid.point(x,z);
// Split the long straight edges into short static features so plant
// density and visibility do not depend on the survey vertex count.
const outline=pool.points.map(([x,z])=>local(x,z));
const bank=outline.flatMap(([x,z],j)=>{
  const [u,v]=outline[(j+1)%outline.length];
  const n=Math.ceil(hypot(u-x,v-z)/7.1);
  return Array.from({length:n},(_,i)=>[x+(u-x)*i/n,z+(v-z)*i/n])
});
// Ensure our outward verge and inward lily pads stay on the correct side
// even if an editor reverses polygon winding.
if(bank.reduce((acc,[x,z],i)=>{const [u,v]=bank[(i+1)%bank.length];return acc+x*v-z*u},0)<0)bank.reverse();
const xs=bank.map(p=>p[0]),zs=bank.map(p=>p[1]);
const left=min(...xs),right=max(...xs),north=min(...zs),south=max(...zs);
const cx=(left+right)/2,cz=(north+south)/2,span=right-left;
// Derive the line of seats and trees from the pedestrian strip, keeping
// the broad central lawn between the walk and the water clear.
let lawn=north-19;
for(const seg of world.segments){
  if(!seg.path||seg.road.name!=='Academic Square')continue;
  const [ua,va]=local(seg.a.x,seg.a.z),[ub,vb]=local(seg.b.x,seg.b.z);
  if(abs(va-vb)>.1||max(ua,ub)<left||min(ua,ub)>right||va>=north)continue;
  lawn=max(lawn,va+seg.w/2+2.35)
}
function cut(x){
  const at=[];
  for(let j=0;j<bank.length;j++){
    const [a,b]=bank[j],[u,v]=bank[(j+1)%bank.length];
    if((x<a)!==(x<u))at.push(b+(v-b)*(x-a)/(u-a))
  }
  return [min(...at),max(...at)]
}
function feature(x,z,r,fn){
  const [px,pz]=map(x,z);
  world.feature(px,pz,r,lod=>{T(ox,0,oz,turn);fn(lod);P()})
}
// The old path across the water was spurious. Keep all foot traffic
// on the square and place the wildlife relative to the bank itself.
const at=f=>left+span*f;

// Damp stripes on the open lawn. Each strip ends at the surveyed lip.
feature(cx,(north+lawn)/2,span*.63,()=>{
  const n=Math.ceil(span/2.58);
  const edge=i=>left+.06+(span-.12)*i/n;
  const y=-.048;
  for(let j=0;j<n;j++){
    const u=edge(j),v=edge(j+1);
    const a=[u,y,lawn-2.7],b=[v,y,lawn-2.7],c=[v,y,cut(v)[0]],d=[u,y,cut(u)[0]];
    const tint=j%2?0x7f8a47:0x788543;
    F(a,d,c,tint,'grass');F(a,c,b,tint,'grass')
  }
});

// Seed a tree by its leaf palette index. The existing seven-colour
// generator still owns trunk shape, crown geometry and litter.
function sweetgum(u,v,h,start,tone,back=false){
  const [x,z]=map(u,v);
  if(back&&(world.nearestRoad(x,z).gap<1.26||world.blocked(x,z,2.85)))return;
  let seed=start;
  while((G.rand(seed)()*7|0)!==tone)seed++;
  if(world.furniture('sweetgum',x,z,h*.036,h*.036))
    world.feature(x,z,h,lod=>worldArt.tree(x,z,h,seed,lod))
}
// The centres of the two façades are u ≈ −57 and u ≈ 0. Leave a
// break in the row at each, looking back across the pond from IDL.
for(const [j,f] of [.069,.306,.408,.548,.617,.755].entries()){
  const x=at(f);
  sweetgum(x,lawn,7.12+1.05*cos(j*4.8),1653*j+114,j%3?3:0)
}
for(const [j,[x,z,h]] of [
  [right+1.34,lawn+4.3,8.3],[right+.85,lawn+10.83,8.71],
  [left+.13,lawn+6.63,8.61],[left+.37,lawn+13.36,9.06]
].entries())sweetgum(x,z,h,17339+j*971,[2,0,4,6][j],true);
function bankSeat(x,z,yaw){
  if(!world.furniture('waterside seat',...map(x,z),1.991,.58,yaw+turn))return;
  feature(x,z,2,lod=>{
    if(lod===2)return;
    T(x,0,z,yaw);
    G.shadow(0,-.047,0,2.15,.95);
    for(let d of [-1,1]){
      const rx=d*.88;
      B(rx,.191,0,.082,.39,.442,iron,'metal');
      B(rx,.617,.214,.077,.681,.058,iron,'metal',0,-.146);
      B(rx,.607,0,.071,.074,.51,iron,'metal');
      B(rx,.465,-.19,.047,.255,.064,iron,'metal')
    }
    for(let j=0;j<4;j++){
      B(0,.388,.115*j-.18,1.98,.058,.095,beech,'wood');
      B(0,.551+j*.094,.209+j*.014,1.958,.086,.053,beech,'wood',0,-.146)
    }
    B(0,.739,.199,.346,.059,.02,0xb89450,'metal',0,-.146);
    P()
  })
}
for(const f of [.36,.684]){
  const x=at(f);
  bankSeat(x,lawn,PI)
}

// A dark retaining lip, softened by overlapping pads, loose blades
// on the landward side and a thin strip of slightly deeper grass.
for(let i=0;i<bank.length;i++){
  const [x,z]=bank[i],[u,v]=bank[(i+1)%bank.length];
  const mx=(x+u)/2,mz=(z+v)/2,l=hypot(u-x,v-z);
  const yaw=atan2(v-z,u-x);
  feature(mx,mz,l+2,lod=>{
    const rand=G.rand(506+i*119);
    T(mx,0,mz,yaw);
    B(0,-.042,0,l+.046,.112,.305,0x524537,'wood');
    if(lod<2){
      for(let j=rand();j<l;j+=1.16)
        C(j-l/2,-.037,-.13,.104,.175,.104,0x695747,'wood');
      if(i%5!==0)for(let j=0;j<(lod?3:9);j++){
        const x=l*(rand()-.5),z=-.16-rand()*.48,h=.121+rand()*.242;
        for(let k=0;k<(lod?1:4);k++){
          const dx=(rand()-.5)*.33,dz=(rand()-.5)*.109;
          F([x-.027,-.064,z],[x+.035,-.064,z-.022],[x+dx,h*.63+rand()*.101,z+dz],k%2?0x6a7d35:0x96a442,'grass')
        }
      }
      if(!lod&&[7,11,16,20,24,28,31].includes(i)){
        for(let j=0;j<27;j++){
          const a=2.4*j,r=.39*Math.sqrt(j+1),w=.142+rand()*.232;
          const dx=.71*r*cos(a),dz=1.22+.394*r*sin(a);
          C(dx,-.016+rand()*.012,dz,w,.012,w*.92,[0x5e7131,0x4c6235,0x677b37,0x839447][j%4],'plain',a,.054)
        }
      }
    }
    P()
  })
}

// Each outlet feeds a small cluster of upward jets, then a lower tier of
// diverging arcs. A handful of drops break free and follow nearby paths.
const sprays=[];
for(const f of [.359,.719]){
  const x=at(f),[lo,hi]=cut(x),z=(lo+hi)*.5;
  sprays.push({x,z});
  // The water polygon owns the outlets. Feed their actual positions to
  // the local lighting pass before the renderer is created.
  window.evening?.fountain?.(...map(x,z));
  feature(x,z,5,lod=>{
    T(x,0,z);
    C(0,.004,0,.437,.097,.437,iron,'metal');
    if(!lod)for(let j=0;j<5;j++){
      const a=j*2*PI/5;
      C(.167*cos(a),.066,.167*sin(a),.084,.031,.084,0xc0d9d8,'lamp')
    }
    const strands=[18,11,7][lod],steps=[10,8,6][lod],r=G.rand(f<.5?107:83);
    for(let i=0;i<strands;i++){
      const high=i%3!==0,theta=2.4*i,height=high?1.69+.88*r():.67+.57*r();
      const radius=high?.18+.57*r():.99+r()*.71;
      const u=cos(theta),v=sin(theta);
      function pt(t,k){
        const w=k*(.017+.021*t+.029*t*t);
        const h=.075+4*height*t*(1-t)
        const lateral=.027*sin(theta+t*21.6)*t;
        return [radius*t*u-v*(w+lateral)+.17*t*t,h,radius*t*v+u*(w+lateral)]
      }
      let l=pt(0,-1),q=pt(0,1);
      for(let j=1;j<=steps;j++){
        const t=j/steps,a=pt(t,-1),b=pt(t,1);
        F(l,a,b,0xe0dcd2,'water');F(l,b,q,0xbec9c6,'water');
        l=a;q=b
      }
    }
    P()
  })
}
function mist(t,near){
  const count=near?123:39;
  for(let i=0;i<count;i++){
    const a=i*2.4,h=1.56+.98*cos(i*7.15),time=(t*Math.sqrt(9.81/(8*h))+i*.141)%1;
    const radius=.27+(h<1.2?1.38:.732)*sin(i*7.54);
    const x=cos(a)*radius*time+.219*time*time,z=sin(a)*radius*time,y=.087+4*h*time*(1-time);
    const len=.013+.097*abs(.5-time);
    F([x-.014,y,z-.006],[x+.013,y,z+.014],[x+.006,y+len,z-.008],i%3?0xc8d0c6:0xf4e6c4)
  }
  // Short crests travel away from the falling spray. Leave gaps in
  // each ring rather than drawing a continuous white line on the water.
  for(let i=0;i<(near?74:28);i++){
    const a=i*2.4,tick=(i*.319+t*(1.71+.634*sin(i)))%1;
    const r=.22+.52*sin(i*.519)**2+.317*tick,delta=(.072+.081*sin(i*7.42)**2)*(1-tick);
    const x=r*cos(a),z=r*sin(a),h=.079*(1-tick)**2;
    F([x-delta*sin(a),-.004,z+delta*cos(a)],[x+delta*sin(a),-.004,z-delta*cos(a)],
        [x+.84*delta*cos(a),h,z+.84*delta*sin(a)],i%3?0xe1e1d1:0xb0c5ce)
  }
  for(let i=0;i<29;i++){
    const a=i*2.4,tick=(i*.38+t*.8)%1,r=.17+tick*1.42;
    const p=q=>[r*cos(q),-.013,r*sin(q)];
    F(p(a),p(a+.21),[(r+.118-.109*tick)*cos(a+.105),-.012,(r+.118-.109*tick)*sin(a+.105)],0xa5c3be)
  }
}
const black=0x242428,cream=0xe8e1c8,wing=0x514740;
function goose(t,near,onLand,alert){
  if(onLand){
    G.shadow(0,.002,0,.46,.876);
    for(const d of [-1,1]){
      C(d*.071,.105,.045,.029,.221,.028,black);
      E(d*.074,.016,-.003,.089,.027,.175,black)
    }
  }
  T(0,onLand?.18:.047,0,0,.019*sin(2*t));
  E(0,.111,.023,.348,.296,.701,0xbaac92);
  E(0,.148,-.171,.302,.296,.393,0x94806a);
  E(0,.153,.265,.242,.183,.312,cream,'plain',0,.161);
  E(0,.235,.102,.251,.171,.651,wing,'plain',0,-.12);
  for(let d of [-1,1]){
    E(.098*d,.189,.058,.197,.188,.631,wing,'plain',-.18*d,-.091,.37*d);
    if(near){
      for(let i=0;i<3;i++)E(.179*d,.189-i*.028,.013+.061*i,.032,.026,.224,0x776854,'plain',-d*.117,-.164);
      E(.064*d,.255,.309,.116,.054,.291,black,'plain',-.17*d,-.157)
    }
  }
  const dip=onLand?(1-alert)*max(0,sin(1.11*t)+.13)*1.74:0;
  T(0,.191,-.236,.39*cos(.832*t),-.23-dip);
  E(0,.185,0,.119,.445,.12,black);
  T(0,.393,-.012,.316*sin(.744*t),.22+.47*dip);
  E(0,.032,-.006,.147,.166,.207,black);
  E(0,.016,-.127,.065,.062,.177,black,'plain',0,-.089);
  for(let d of [-1,1]){
    E(.059*d,.012,.01,.048,.092,.119,cream,'plain',-.18*d,-.343);
    if(near)E(.069*d,.059,-.047,.019,.017,.019,0x0e1012)
  }
  P();P();P()
}
function heron(t){
  // At dawn the motion is a single slow turn towards the water.
  for(let d of [-1,1]){
    C(.067*d,.221,0,.024,.554,.025,0x866234,'plain',0,.082*d);
    E(.058*d,.387,.02,.057,.196,.066,0x838482)
  }
  E(0,.576,.036,.284,.315,.632,0xdcded2,'plain',0,.352);
  for(let d of [-1,1])E(.083*d,.61,.072,.151,.223,.631,0x79848a,'plain',-.148*d,.315);
  E(0,.748,-.208,.119,.385,.153,0xd3d3c7,'plain',0,.43);
  E(0,.926,-.199,.094,.315,.106,0xf2ecdd,'plain',0,-.477);
  T(0,1.049,-.243,.47*cos(.61*t),-.151+.137*sin(t));
  E(0,.009,-.007,.116,.125,.229,0xeeeeea);
  E(0,.03,.043,.117,.047,.27,black);
  G.cone(0,-.009,-.21,.059,.261,.071,0xd8a12d,'plain',0,-PI/2);
  for(let d of [-1,1]) E(d*.051,.016,-.041,.017,.017,.017,black);
  P()
}
// Fit each orbit into a strip that remains wet for its entire length.
const orbits=[];
for(const f of [.188,.566]){
  const u=at(f),rx=min(4.59,span*.074);
  const slices=[u-rx-.65,u+rx+.65,...xs.filter(x=>abs(x-u)<rx+.65)].map(x=>cut(x));
  const lo=max(...slices.map(p=>p[0])),hi=min(...slices.map(p=>p[1]));
  const rz=min(4.48,(hi-lo)*.5-.71);
  if(rz>0)orbits.push({u,v:(hi+lo)/2,rx,rz})
}
const flock=[];
for(let j=0;j<6;j++){
  const u=at(.108+.023*j),v=cut(u)[0]-1.92-1.384*sin(j*2.41);
  flock.push({u,v})
}
// Water remains solid to the routing graph, cars and ordinary walkers.
// Give only Jo, on a deliberate jump, a local exception for this polygon.
const water=pool.points;
const [wx,wz]=map(cx,cz),reach=hypot(span,south-north)/2+4;
const nearWater=(x,z)=>abs(x-wx)<reach&&abs(z-wz)<reach;
const outlets=sprays.map(p=>map(p.x,p.z));
function contains(x,z){
  if(!nearWater(x,z))return false;
  let inside=false;
  for(let i=0,j=water.length-1;i<water.length;j=i++){
    const [a,b]=water[i],[u,v]=water[j];
    if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)inside=!inside
  }
  return inside
}
function eligible(S){
  return S.focus()===S.p&&!S.p.onBridge&&!S.episode&&!S.room&&!S.canRecord&&!S.take&&!S.story?.here()
}
function allows(S,x,z){
  if(!(S.wading||S.p.air||S.p.jump)||!contains(x,z)||!eligible(S))return false;
  return !outlets.some(([u,v])=>(u-x)**2+(v-z)**2<.57**2)
}
// Project onto every segment, checking the real bank on both sides so a
// reversed survey still works. Retain yaw even when saving in mid-flight.
function nearestDry(p){
  let best,dist=Infinity;
  for(let i=0,j=water.length-1;i<water.length;j=i++){
    const [a,b]=water[i],[u,v]=water[j],dx=u-a,dz=v-b,len=hypot(dx,dz);
    if(!len)continue;
    const t=min(1,max(0,((p.x-a)*dx+(p.z-b)*dz)/(len*len)));
    for(const r of [-.6,.6]){
      const x=a+t*dx+r*dz/len,z=b+t*dz-r*dx/len,d=hypot(p.x-x,p.z-z);
      if(d<dist&&!contains(x,z)&&!world.blocked(x,z,.32)){
        best={x,z,yaw:p.yaw};dist=d
      }
    }
  }
  return best||{...atlas.pois.find(o=>o.name===pool.name),yaw:p.yaw}
}
function dryBank(S){
  if(S.focus()===S.p&&contains(S.p.x,S.p.z))return nearestDry(S.p)
}
// The first swash soaks the jeans more than the canvas pack. Hold
// balance while wading, then let the shoulders fall over half a second.
// This is a transient pose. Only the number of dips travels in a save.
const soak=(()=>{
  const marks=[];
  const heel=p=>Math.floor((p.phase||0)/PI+.52); // same contact as sound.steps
  const smooth=x=>x*x*(3-2*x);
  function enter(S){
    S.p.pondKit={in:S.time,balance:0,damp:0}
  }
  function balance(S){
    const k=S.p.pondKit,age=S.time-k.in;
    k.balance=smooth(min(1,age/.15))*(1+.36*Math.exp(-((age-.21)**2)/.028));
    k.damp=min(1,age/.18)
  }
  function leave(S){
    const k=S.p.pondKit;
    k.out=S.time;k.last=heel(S.p);k.steps=0;k.high=k.balance
  }
  function dry(S){
    const p=S.p,k=p.pondKit,t=S.time-k.out;
    if(t>=32){reset(S);return}
    k.damp=1-smooth(t/32);
    k.balance=k.high*(1-smooth(min(1,t/.52)));
    const foot=heel(p);
    if(foot===k.last)return;
    k.last=foot;
    if(k.steps>=10||t>10||p.air||p.jump||p.speed<.5||S.room||p.onBridge)return;
    const side=foot%2?-1:1;
    const yaw=p.yaw,dx=sin(yaw),dz=-cos(yaw);
    const reach=.365+.138*min(1,max(0,(p.speed-1.8)/3));
    const x=p.x+reach*dx-.096*side*dz,z=p.z+reach*dz+.096*side*dx;
    const ground=world.surface(x,z);
    if(contains(x,z)||world.blocked(x,z,.2)||abs(p.y-ground)>.11)return;
    const wet=(1-k.steps/12)*(1-t/11);
    k.steps++;
    if(marks.length>=10)marks.shift();
    marks.push({x,z,y:ground+.014,yaw:yaw+.076*side,wet,born:S.time});
    if(S.audio?.wetHeel)return S.audio.wetHeel(wet,side);
    const pulse=S.audio?.pulse;
    if(pulse){
      pulse(1160,1,.127,.123*wet,'noise',.021,.19*side);
      pulse(390+68*side,830,.073,.028*wet,'sine',.068,.19*side)
    }
  }
  function draw(S){
    if(S.room||S.p.onBridge)return;
    for(const m of marks){
      const t=S.time-m.born;
      if(t>=8)continue;
      const w=Math.sqrt(m.wet*(1-smooth(t/8)));
      T(m.x,m.y,m.z,m.yaw);
      // The floor texture uses pressure centres rather than flat decals.
      // Let the two ends show separately as the arch dries out first.
      if(S.detail){
        G.shadow(0,0,-.077,.246*w,.31*w);
        G.shadow(.009,0,-.009,.215*w*w,.249*w*w);
        G.shadow(0,0,.079,.224*w,.213*w)
      }else G.shadow(0,0,-.021,.144*w,.366*w)
      P()
    }
  }
  function reset(S){S.p.pondKit=null;marks.length=0}
  return {enter,balance,leave,dry,draw,reset}
})();
function reset(S){S.wading=null;waves.length=0;soak.reset(S)}
function climb(S){
  if(!S.wading||S.wading.out)return;
  S.wading.out=nearestDry(S.p);S.wading.elapsed=0
}
const waves=[];
function wave(S,power){
  waves.push({x:S.p.x,z:S.p.z,time:S.time,power});
  if(waves.length>7)waves.shift()
}
function land(S){
  if(!contains(S.p.x,S.p.z))return false;
  if(!eligible(S)){S.warp(nearestDry(S.p),S.p.yaw);return false}
  S.wading={stride:0,next:S.time+1,elapsed:0};S.p.speed=min(1.6,S.p.speed);
  soak.enter(S);wave(S,1);
  const pulse=S.audio?.pulse;
  if(pulse){
    pulse(143,49,.32,.17);
    pulse(326,1,.46,.54,'noise',0,0,.014,.08);
    pulse(940,1,.53,.34,'noise',.023,-.23,.041,.15);
    pulse(3100,1,.83,.25,'noise',.092,.34,.082,.21);
    for(let i=0;i<8;i++){
      const f=265+124*(i%3);
      pulse(f,f*1.65,.069,.036,'sine',.16+.081*i+.032*sin(i),.43*cos(5*i))
    }
  }
  S.jobs.dips=(S.jobs.dips||0)+1;
  S.say(S.contact?.watching()?'“I’ve got your pass, Jo!”':S.jobs.dips===1?'Oh, brilliant. My bus pass was in there.':'The geese remember me.',2.7);
  return true
}
function step(S,dt,moved){
  const w=S.wading,p=S.p;
  if(!w){if(p.pondKit)soak.dry(S);return}
  if(w.out)w.elapsed+=dt;
  if(!contains(p.x,p.z)){
    // Keep steering for the last half-step. The first dry millimetre
    // puts one shoe on the timber edging. Leave the player on grass.
    if(w.out&&moved>.0001&&w.elapsed<3.1&&hypot(p.x-w.out.x,p.z-w.out.z)>.14)
      return world.surface(p.x,p.z);
    S.wading=null;soak.leave(S);
    S.audio?.pulse(1620,1,.44,.19,'noise',0,0,.041,.091);
    S.audio?.pulse(485,790,.069,.047,'sine',.25);
    S.say('Both socks. Right through.',2.3);return
  }
  // A blocked route round the aerators must never strand the player.
  if(!eligible(S)||w.elapsed>3.1){
    S.warp(nearestDry(p),p.yaw);return
  }
  soak.balance(S);w.stride+=moved;
  if(w.stride>.52||S.time>w.next){
    const moving=w.stride>.52;
    wave(S,moving?.35:.13);w.next=S.time+1.25;w.stride=0;
    if(moving){
      S.audio?.pulse(830,1,.29,.21,'noise',0,.22*sin(p.phase),.055,.094);
      S.audio?.pulse(1870,1,.25,.116,'noise',.071,-.17,.04)
    }
  }
  const [u,v]=local(p.x,p.z),[a,b]=cut(u);
  const depth=min(u-left,right-u,v-a,b-v);
  return -.16-.54*min(1,max(0,depth/.94))+.025*sin(S.time*4.8)
}
function prompt(S){
  if(S.wading)return S.wading.out?'Climbing out…':'<b>E</b> Climb out &nbsp; <b>WASD</b> Wade';
  const p=S.p;
  if(p.air||p.jump||!nearWater(p.x,p.z)||!eligible(S))return '';
  const [u,v]=local(p.x,p.z);
  if(u<left-3||u>right+3||v<north-3||v>south+3)return '';
  return contains(p.x+2.32*sin(S.yaw),p.z-2.32*cos(S.yaw))?'<b>W + Space</b> Jump in Maths Pond':''
}
// A thin broken rim becomes a second ring after impact. Skip arcs
// beyond the lip. Each jet follows a different ballistic trajectory.
function drawSplash(S){
  for(const hit of waves){
    const t=S.time-hit.time,s=hit.power;
    if(t<0||t>1.92*s+.33)continue;
    T(hit.x,0,hit.z);
    for(let k=0;k<(s===1?3:1);k++){
      const age=t-.151*k,f=age/(1.93*s+.32);
      if(f<0||f>=1)continue;
      const r=.17+(.58+s*1.06)*Math.sqrt(age),w=(1-f)*(.037+s*.071);
      const point=(a,offset)=>{
        const rr=r+offset+.023*sin(7*a-4*t)+.013*sin(13*a);
        return [rr*cos(a),-.009,rr*sin(a)]
      };
      const n=s===1?55:24;
      for(let j=0;j<n;j++){
        const a=j*2*PI/n+k+.04*t,d=.92*PI/n;
        const width=w*(.44+.32*cos(a*9-3*t));
        const c=point(a,width);
        if(.5+.51*cos(j*5.6+k)<f*f||!contains(hit.x+c[0],hit.z+c[2]))continue;
        const l=point(a-d,0),q=point(a+d,0);
        F(l,point(a-d,width*.86),q,0x93b8b8);
        F(q,point(a-d,width*.86),point(a+d,width),0xbad2cf)
      }
    }
    if(t<1&&s>.2){
      const rand=G.rand(651);
      for(let j=0;j<(s===1?57:14);j++){
        const a=j*2.4,dx=cos(a),dz=sin(a);
        const vel=(1.4+3.1*rand())*s,rad=.45+2.42*rand(),time=t-.081*rand();
        const w=.035+rand()*.08;
        if(time<0)continue;
        const y=vel*time-4.91*time*time;
        if(y<=0)continue;
        const r=.155+rad*time*s;
        const point=(rr,h,side)=>[dx*rr+dz*side,h,dz*rr-dx*side];
        if(time<.38*s){
          const wide=w*(1-time/(.38*s));
          F(point(r*.56,-.005,-wide),point(r*.56,-.005,wide),point(r,y,0),0xd9eeec,'water')
        }
        const r1=min(.044,.041*s+.017*sin(5*j));
        F(point(r,y,-r1),point(r,y,r1),point(r+.018,y+2*r1,0),0xdcf2ed);
        F(point(r-r1,y,0),point(r+r1,y,0),point(r,y+1.7*r1,0),0xc1dbdb)
      }
    }
    P()
  }
}

function draw(S){
  const [x,z]=local(S.view.x,S.view.z),t=S.time;
  if(hypot(x-cx,z-cz)>60+span/2)return;
  const [px,pz]=local(S.p.x,S.p.z);
  soak.draw(S);drawSplash(S);
  T(ox,0,oz,turn);
  for(const p of sprays){
    const d=hypot(x-p.x,z-p.z);
    if(d>54)continue;
    T(p.x,0,p.z);
    mist(t+p.x-left,d<31);
    P()
  }
  for(let i=0;i<orbits.length*2;i++){
    const {u:mx,v:mz,rx,rz}=orbits[i>>1],q=t*.048+i*.432;
    const u=mx+rx*cos(q),v=mz+rz*sin(q),d=hypot(u-x,v-z);
    if(d>59)continue;
    T(u,-.022+.013*sin(t*2.3+i),v,atan2(-rx*sin(q),-rz*cos(q)));
    for(const k of [-1,1])F([k*.116,0,-.2],[k*.673,0,1.74],[k*.243,.007,.361],0xb2cac1);
    goose(t+i*4.83,d<26,false,false);
    P()
  }
  for(let i=0;i<flock.length;i++){
    const {u,v}=flock[i],d=hypot(x-u,z-v);
    if(d>45)continue;
    const player=hypot(px-u,pz-v),facing=.962*i;
    const alert=max(0,min(1,(5-player)/2)),angle=atan2(px-u,v-pz)-facing;
    T(u,-.053,v,facing+alert*atan2(sin(angle),cos(angle)));
    goose(t+i*3.28,d<19,true,alert);
    P()
  }
  if(S.hour>5.38&&S.hour<9.17){
    const u=at(.132),v=cut(u)[1]-.58;
    if(hypot(x-u,z-v)<47){T(u,-.031,v,-.344);heron(t);P()}
  }
  P()
}
window.pond={draw,outlets,flock:flock.map(({u,v})=>map(u,v)),contains,allows,step,land,reset,climb,bank:dryBank,prompt}
})();
