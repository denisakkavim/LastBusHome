/* Roadside navigation, rolling approaches and rail services. */
(() => {
'use strict'
const {sin,cos,atan2,PI,hypot,min,max,floor,ceil}=Math;
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:S}=G;
const stone=0xa9afae,grey=0x4a5152,green=0x126249,blue=0x215892,white=0xf1efe3;
const rand=G.rand(332);
function signs(s,forward,round){
  const yaw=s.yaw+(forward?0:PI),side=forward?-1:1;
  const p=world.point(s,side*(s.w/2+1.65),side*(s.l/2-min(31,s.l*.54)));
  if(world.nearestRoad(p.x,p.z).gap<.56||world.blocked(p.x,p.z,.3))return;
  const north=cos(yaw)>.18,motor=s.road.kind==='motorway';
  const legend=round.name.replace(/ roundabout/,'');
  const place=s.z>-1800?north?'Kenilworth':'Leamington Spa':s.z>-3250?
    north?'Coventry':'Leamington Spa':s.z>-4700?north?'Coventry':'Kenilworth':north?'City centre':'University';
  const num=s.road.name.match(/A\d+/)?.[0]||(s.z>-1600?'A452':'');
  const dark=motor||s.road.kind==='rural',plate=dark?green:white,text=dark?white:0x192b31;
  const posts=[];
  for(const k of [-1,1]){
    const px=p.x-k*.799*cos(yaw)+.05*sin(yaw),pz=p.z-k*.799*sin(yaw)-.05*cos(yaw);
    if(!world.furniture('direction',px,pz,.094,.094,0,true))return;
    posts.push([px,pz])
  }
  for(const [x,z] of posts)world.furniture('direction',x,z,.094,.094)
  world.feature(p.x,p.z,5,lod=>{
    T(p.x,0,p.z,yaw+PI);
    for(let k of [-1,1])C(k*.799,1.53,.05,.089,3.23,.089,stone,'metal');
    B(0,2.63,0,2.85,1.53,.11,grey,'metal');
    B(0,2.63,-.061,2.8,1.49,.04,text);
    B(0,2.63,-.088,2.7,1.39,.025,plate);
    if(lod<2){
      S(0,3.04,-.107,2.42,.32,legend,plate,text);
      S(0,2.64,-.11,2.51,.337,place,plate,text);
      S(0,2.211,-.107,1.43,.316,num||'↖',plate,dark?0xffd652:text)
    }
    P()
  })
}
for(let r of atlas.roads.filter(r=>r.kind==='roundabout')){
  let cx=0,cz=0;
  for(let [x,z] of r.points.slice(1)){cx+=x;cz+=z}
  cx/=r.points.length-1;cz/=r.points.length-1;
  const radius=hypot(r.points[0][0]-cx,r.points[0][1]-cz)-r.width*.5;
  world.feature(cx,cz,radius,lod=>{
    C(cx,.008,cz,radius*2+.06,.16,radius*2+.06,0xc5c2ac,'stone');
    C(cx,.058,cz,radius*2-.44,.125,radius*2-.44,0x838c47,'grass');
    if(lod<2){
      C(cx,.17,cz,.93*radius,.32,.93*radius,0x4e622d,'leaf');
      for(let j=0;j<8;j++)E(cx+cos(j*.785)*radius*.27,.46,cz+sin(j*.785)*radius*.27,2.37,1.3,2.46,0x59682c,'leaf')
    }
  });
  for(let s of world.segments){
    if(s.rail||s.path||s.road.kind==='roundabout')continue;
    const f=s.b.edges.some(e=>e.road===r);
    if(!f&&!s.a.edges.some(e=>e.road===r))continue;
    const n=f?s.b:s.a,ang=atan2(n.x-cx,cz-n.z);
    const x=cx+sin(ang)*(radius-1.8),z=cz-cos(ang)*(radius-1.8);
    world.feature(x,z,3,lod=>{
      if(lod===2)return;
      T(x,0,z,ang);
      for(let k of [-1,1])C(k*.87,.66,0,.075,1.22,.075,stone);
      B(0,1,0,3.18,.72,.082,0x192125);
      for(let i=-2;i<=2;i++)for(let k of [-1,1])B(i*.624,.998+k*.158,-.052,.22,.47,.034,white,'plain',0,0,k*.76);
      C(0,1.62,0,.81,.113,.81,white,'plain',0,PI/2);
      C(0,1.62,-.018,.746,.122,.746,blue,'plain',0,PI/2);
      B(0,1.62,-.089,.54,.091,.027,white);
      for(let k of [-1,1])B(.18,1.62+k*.078,-.106,.243,.079,.032,white,'plain',0,0,-k*.77);
      P()
    });
    if(s.l>36)signs(s,f,r)
  }
}
// Timber fences around enclosures and round hay bales. A little depth
// in the margins of a field keeps the ride from reading as a corridor.
for(const o of atlas.fields){
  const points=o.points;
  let x=0,z=0;for(let p of points){x+=p[0];z+=p[1]}x/=points.length;z/=points.length;
  if(rand()<.36){
    let seed=rand()*1e8|0;
    world.feature(x,z,42,lod=>{
      let rng=G.rand(seed);if(lod===2)return;
      for(let j=0;j<9;j++){
        let a=x+28*(rng()-.5),b=z+35*(rng()-.5),yaw=rng();
        C(a,.632,b,1.46,1.48,1.46,0xc89a52,'wood',yaw,PI/2);
        if(!lod)for(let k of [-1,1])C(a+sin(yaw)*k*.49,.632,b-cos(yaw)*k*.49,1.471,.032,1.47,0x836236,'wood',yaw,PI/2)
      }
    })
  }
  for(let j=0;j<points.length;j++){
    let [u,v]=points[j],[a,b]=points[(j+1)%points.length],l=hypot(a-u,b-v),yaw=atan2(a-u,v-b);
    if(rand()>.45)continue;
    world.feature((u+a)/2,(b+v)/2,l*.5,lod=>{
      if(lod===2)return;
      T((u+a)/2,0,(b+v)/2,yaw);
      for(let t=-l/2;t<l/2;t+=3.2){
        B(0,.49,t,.124,1.26,.124,0x644d34,'wood');
        for(let y of [.41,.94])B(0,y,t+1.59,.066,.12,3.2,0x776040,'wood')
      }
      P()
    })
  }
}
const services=[];
for(let r of atlas.roads.filter(o=>o.kind==='rail')){
  const steps=world.segments.filter(s=>s.road===r);
  let length=0;
  for(let s of steps){s.at=length;length+=s.l}
  services.push({length,steps,offset:length*.47})
}
function carriage(o,lod,front){
  T(o.x,5.45,o.z,o.yaw);
  B(0,.79,0,2.65,1.1,18.42,0xd3cebe,'metal');
  B(0,1.97,0,2.73,1.43,18.39,0x2b3541,'darkglass');
  B(0,2.81,0,2.66,.316,18.44,0xf6efe1);
  B(0,3.06,0,2.34,.259,18.22,0x626871,'metal');
  for(let k of [-1,1]){
    B(0,.242,k*6.8,2.02,.54,2.35,0x24252b);
    B(k*1.34,1.13,0,.079,.277,18.39,0x783343);
    for(let j of [-1,1])B(k*1.369,1.54,j*6.9,.054,2.37,1.21,0x9b3338);
    if(lod<2)for(let j=0;j<7;j++)B(k*1.374,1.97,4.86-j*1.62,.048,.77,1.38,0xb8a887,'lamp')
  }
  if(front){
    B(0,1.31,-9.24,2.65,2.18,.6,0xf2bb29);
    B(0,2.19,-9.5,2.38,.86,.19,0x2c3540,'darkglass',0,.16);
    for(let k of [-1,1])E(k*.87,.947,-9.56,.27,.21,.152,0xffedc0,'lit')
  }
  P()
}
function trains(S){
  const a=S.focus();S.trainDistance=500;
  for(let service of services){
    let {length,steps}=service;
    for(let j=0;j<3;j++){
      let at=(service.offset+S.time*19)%(length+1450)-j*18.93;
      if(at<0||at>length)continue;
      const s=steps.find(t=>t.at+t.l>=at);if(!s)continue;
      const p=world.point(s,0,s.l/2-(at-s.at)),d=world.dist(p,a);
      S.trainDistance=min(d,S.trainDistance);
      if(d<284)carriage({...p,yaw:s.yaw},d>145?2:0,!j)
    }
  }
}
window.county={trains};
})();
