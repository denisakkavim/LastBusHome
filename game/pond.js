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

// Two sprays visible across the lawn in Warwick's 2015 conference photo.
// A ribbon widens as each stream breaks up on the descending arc. The
// renderer already stipples wet triangles above the surface into spray.
const sprays=[];
for(const f of [.359,.719]){
  const x=at(f),[lo,hi]=cut(x),z=(lo+hi)*.5;
  sprays.push({x,z});
  feature(x,z,5,lod=>{
    T(x,0,z);
    C(0,.004,0,.726,.113,.726,iron,'metal');
    const strands=[17,11,7][lod],steps=[9,6,5][lod],r=G.rand(101);
    for(let i=0;i<strands;i++){
      const theta=2.4*i,height=i%3?2.831+.92*r():1.15+1.04*r();
      const radius=i%3?.20+.94*r():1.03+r()*1.11;
      const u=cos(theta),v=sin(theta);
      function pt(t,k){
        const w=k*(.03+t*(i%3?.17:.11));
        return [radius*t*u-v*w+.074*t*t,.072+4*height*t*(1-t),radius*t*v+u*w]
      }
      let l=pt(0,-1),q=pt(0,1);
      for(let j=1;j<=steps;j++){
        const t=j/steps,a=pt(t,-1),b=pt(t,1);
        F(l,a,b,0xe1efeb,'water'); F(l,b,q,0xc7e1e6,'water');
        l=a;q=b
      }
    }
    P()
  })
}
function mist(t,near){
  const count=near?38:18;
  for(let i=0;i<count;i++){
    const a=i*2.4,time=(t*.569+i*.141)%1,h=2.97+.97*cos(i*7.15),radius=.23+1.13*sin(i*7.54);
    const x=cos(a)*radius*time,z=sin(a)*radius*time,y=.098+4*h*time*(1-time);
    const len=.06+.1*abs(.5-time);
    F([x-.023,y,z-.014],[x+.026,y,z+.026],[x+.014,y+len,z-.014],0xe4eeea)
  }
  for(let i=0;i<18;i++){
    const a=i*PI/9,tick=(i*.38+t*.9)%1,r=.23+tick*1.79;
    const p=q=>[r*cos(q),-.011,r*sin(q)];
    F(p(a),p(a+.31),[(r+.16-.132*tick)*cos(a+.15),-.012,(r+.16-.132*tick)*sin(a+.15)],0xa5c3be)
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
function draw(S){
  const [x,z]=local(S.view.x,S.view.z),t=S.time;
  if(hypot(x-cx,z-cz)>60+span/2)return;
  const [px,pz]=local(S.p.x,S.p.z);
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
window.pond={draw}
})();
