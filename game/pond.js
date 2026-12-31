// Maths Pond. Follow the real water polygon and the playable footpath.
(() => {
'use strict'
const pool=atlas.water.find(p=>p.name==='Maths Pond');
if(!pool)return;
const {sin,cos,atan2,hypot,max,min,abs,ceil,PI}=Math;
const {box:B,cyl:C,tri:F,push:T,pop:P,ball:E}=G;
const bank=pool.points,iron=0x344142,beech=0x97653d,grey=0xadb0aa,bright=0xd3d0be;
const xs=bank.map(p=>p[0]),zs=bank.map(p=>p[1]);
const left=min(...xs),right=max(...xs),north=min(...zs),south=max(...zs);
const cx=(left+right)/2,cz=(north+south)/2;
function cut(x){
  const at=[];
  for(let j=0;j<bank.length;j++){
    const [a,b]=bank[j],[u,v]=bank[(j+1)%bank.length];
    if((x<a)!==(x<u))at.push(b+(v-b)*(x-a)/(u-a))
  }
  return [min(...at),max(...at)]
}
function railDeck(s){
  const x=s.x,[n0,s0]=cut(x),w=s.w;
  const start=n0-.94,end=s0+.94,z=(start+end)*.5,h=(end-start)*.5;
  const bays=ceil(2*h/2.1),bay=2*h/bays,k=w*.5-.17;
  if(!(h>1))return;
  for(const side of [-1,1]){
    const rx=x+side*k;
    world.furniture('Maths footbridge',rx,z,.14,2*h)
  }
  world.feature(x,z,h+3,lod=>{
    T(x,0,z);
    B(0,-.056,0,w+.14,.19,2*h,iron,'metal');
    B(0,.045,0,w-.11,.021,2*h,0x93765b,'wood');
    for(const dir of [-1,1]){
      const rx=dir*k;
      B(rx,.106,0,.168,.184,2*h,0x665440,'wood');
      B(rx,1.086,0,.132,.071,2*h+.14,beech,'wood');
      B(rx,.27,0,.058,.071,2*h,iron,'metal');
      if(lod===2)continue;
      B(rx,1.012,0,.069,.071,2*h,iron,'metal');
      for(let j=0;j<=bays;j++){
        const p=-h+j*bay;
        B(rx,.601,p,.084,.95,.103,iron,'metal');
        if(j===0||j===bays){
          B(rx,.55,p,.141,1.1,.157,grey,'metal');
          B(rx,1.12,p,.188,.058,.179,grey,'metal');
          B(rx,.109,p,.34,.33,.49,0x968675,'stone')
        }
        if(!lod&&j<bays)for(let i=1;i<12;i++)
          B(rx,.641,p+bay*i/12,.018,.711,.022,0x445254,'metal')
      }
      if(!lod){
        for(let d of [-1,1]){
          B(rx-dir*.078,.889,d*(h-.21),.056,.143,.05,0xd4942c,'lamp');
          B(rx-dir*.079,.889,d*(h-.21),.059,.076,.049,0xf5e7cd)
        }
      }
    }
    if(!lod){
      const count=ceil(2*h/.188),r=G.rand(9119);
      for(let i=0;i<count;i++){
        B(0,.056,-h+2*h*(i+.5)/count,w-.254,.007,2*h/count-.012,
          [0x796e5b,0x867a64,0x80705e,0x75644e][r()*4|0],'wood')
      }
      for(let d of [-1,1])for(let p of [-1,1])
        B(d*.761,.061,p*(h-.17),1.41,.009,.034,bright)
    }
    P()
  })
}
const crossing=world.segments.find(s=>s.road.name==='Maths footbridge'&&abs(s.z-cz)<s.l*.5);
if(crossing)railDeck(crossing);

// Seed a tree by its leaf palette index. The existing seven-colour
// generator still owns trunk shape, crown geometry and litter.
function sweetgum(x,z,h,start,tone){
  let seed=start;
  while((G.rand(seed)()*7|0)!==tone)seed++;
  if(world.furniture('sweetgum',x,z,h*.036,h*.036))
    world.feature(x,z,h,lod=>worldArt.tree(x,z,h,seed,lod))
}
for(const [j,f] of [.275,.378,.51,.626,.758,.894].entries()){
  const x=left+(right-left)*f;
  sweetgum(x,cut(x)[0]-2.86,7.12+1.05*cos(j*4.8),1653*j+114,j%3?3:0)
}
// A second line of trees breaks up the open campus boundary glimpsed
// between the academic buildings. Keep the path back to the library clear.
for(const [j,[x,z,h]] of [
  [right+10,-4594,10.47],[right+9.3,-4602.3,11.72],[right+13,-4599.4,8.2],
  [right+11.41,-4586.14,8.98],[right+5.37,-4613,8.83],[right-1.5,-4619.06,9.44],
  [-923,-4627,12.65],[-929.26,-4632.2,9.74],[-936.38,-4631.22,8.47],
  [-940.9,-4638.9,11.53],[-945.05,-4641,12.6],[-950,-4639.87,9.6]
].entries()){
  if(world.nearestRoad(x,z).gap>1.26&&!world.blocked(x,z,2.85))
    sweetgum(x,z,h,17339+j*971,[2,0,4,6,1,0,2,3,5,4,5,0][j])
}
function bankSeat(x,z,yaw){
  if(!world.furniture('waterside seat',x,z,1.991,.58,yaw))return;
  world.feature(x,z,2,lod=>{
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
for(const f of [.332,.69]){
  const x=left+(right-left)*f;
  bankSeat(x,cut(x)[0]-3.12,PI)
}

// A dark retaining lip, softened by overlapping pads, loose blades
// on the landward side and a thin strip of slightly deeper grass.
for(let i=0;i<bank.length;i++){
  const [x,z]=bank[i],[u,v]=bank[(i+1)%bank.length];
  const mx=(x+u)/2,mz=(z+v)/2,l=hypot(u-x,v-z);
  if(crossing&&abs(mx-crossing.x)<2.04)continue;
  const yaw=atan2(v-z,u-x);
  world.feature(mx,mz,l+2,lod=>{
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
          if(crossing&&abs(mx+x*cos(yaw)-z*sin(yaw)-crossing.x)<crossing.w/2+.17)continue;
          F([x-.027,-.064,z],[x+.035,-.064,z-.022],[x+dx,h*.63+rand()*.101,z+dz],k%2?0x6a7d35:0x96a442,'grass')
        }
      }
      if(!lod&&[7,11,16,20,24,28,31].includes(i)){
        for(let j=0;j<27;j++){
          const a=2.4*j,r=.39*Math.sqrt(j+1),w=.142+rand()*.232;
          if(crossing&&abs(mx+.71*r*cos(a)*cos(yaw)-(1.22+.394*r*sin(a))*sin(yaw)-crossing.x)<crossing.w/2+.24)continue;
          C(.71*r*cos(a),-.016+rand()*.012,1.22+.394*r*sin(a),w,.012,w*.92,[0x5e7131,0x4c6235,0x677b37,0x839447][j%4],'plain',a,.054)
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
for(const f of [.407,.717]){
  const x=left+(right-left)*f,[a,b]=cut(x),z=(a+b)*.5;
  sprays.push({x,z});
  world.feature(x,z,5,lod=>{
    T(x,0,z);
    C(0,.004,0,.726,.113,.726,iron,'metal');
    const strands=[17,11,7][lod],steps=[9,6,5][lod],r=G.rand(101);
    for(let i=0;i<strands;i++){
      const theta=2.4*i,height=i%3?2.831+.92*r():1.15+1.04*r();
      const radius=i%3?.23+1.24*r():1.33+r()*1.48;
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
function draw(S){
  const {x,z}=S.view,t=S.time;
  if(hypot(x-cx,z-cz)>99)return;
  for(const p of sprays){
    const d=world.dist(p,S.view);
    if(d>54)continue;
    T(p.x,0,p.z);
    mist(t+p.x-left,d<31);
    P()
  }
  for(let i=0;i<4;i++){
    const a=t*.048+i*.319,b=left+(right-left)*(i<2?.268:.548),[n,s]=cut(b);
    const rx=i%2?4.86:4.32,rz=i%2?3.95:4.76;
    const u=b+rx*cos(a),v=(n+s)*.5+rz*sin(a),d=hypot(u-x,v-z);
    if(d>59)continue;
    T(u,-.022+.013*sin(t*2.3+i),v,atan2(-rx*sin(a),-rz*cos(a)));
    for(const k of [-1,1])F([k*.116,0,-.2],[k*.673,0,1.74],[k*.243,.007,.361],0xb2cac1);
    goose(t+i*4.83,d<26,false,false);
    P()
  }
  for(let i=0;i<6;i++){
    const u=left+(right-left)*(.19+.021*i),v=cut(u)[0]-1.92-1.384*sin(i*2.41),d=hypot(x-u,z-v);
    if(d>45)continue;
    const player=hypot(S.p.x-u,S.p.z-v),facing=.962*i;
    const alert=max(0,min(1,(5-player)/2)),angle=atan2(S.p.x-u,v-S.p.z)-facing;
    T(u,-.053,v,facing+alert*atan2(sin(angle),cos(angle)));
    goose(t+i*3.28,d<19,true,alert);
    P()
  }
  if(S.hour>5.38&&S.hour<9.17&&crossing){
    const u=crossing.x+3.64,v=cut(u)[1]-.58;
    if(hypot(x-u,z-v)<47){T(u,-.031,v,-.344);heron(t);P()}
  }
}
window.pond={draw}
})();
