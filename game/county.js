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
    if(window.avon?.directions(s,forward,round,lod)){P();return}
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
    // These field polygons predate the west campus. Consume the same
    // random sample so fences elsewhere retain their original positions.
    if(atlas.courts?min(u,a)< -1660&&max(u,a)> -1935&&min(v,b)< -4215&&max(v,b)> -4540:
      min(u,a)< -1510&&max(u,a)> -1690&&min(v,b)< -4470&&max(v,b)> -4610)continue;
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
// The Arden drive. Keep this seed separate from the farms and road graph.
// Geometry is registered in short runs so the bends shed details behind us.
worldArt.verges=true;
const sherbourne=(x,z)=>atlas.courts?x< -1660&&x> -1935&&z< -4215&&z> -4540:
  x< -1510&&x> -1690&&z< -4470&&z> -4610;
const thorn=[0x4d542a,0x5e5425,0x434622,0x5b672a,0x634723,0x71732c];
const tips=[0x94933e,0x867331,0x955021,0xad7936,0x7d882e,0x986124];
function spray(x,y,z,w,h,a,tip,color){
  const u=1.73205*w*cos(a),v=1.73205*w*sin(a),dx=-tip*sin(a),dz=tip*cos(a);
  G.tri([x-u-dx,y-h,z-v-dz],[x+u-dx,y-h,z+v-dz],[x+dx*2,y+2*h,z+dz*2],color,'leaf')
}
// Small sheaves of individual, leaning blades. One instance per tuft.
{
  const r=G.rand(51087),vertices=[];
  for(let j=0;j<9;j++){
    const a=2*PI*r(),x=(r()-.5)*.85,z=r()-.5,w=.025+r()*.033,h=.37+.63*r();
    vertices.push(x-w*cos(a),0,z-w*sin(a),0,1,0,x+w*cos(a),0,z+w*sin(a),0,1,0,
      x+x*.8+.12,h,z*1.56,0,1,0)
  }
  G.define('rushes',vertices)
}
function entrance(p,yaw){
  if(!world.furniture('field gate',p.x,p.z,.21,4.55,yaw))return false;
  world.feature(p.x,p.z,6,lod=>{
    T(p.x,0,p.z,yaw);
    const bar=0x858577,post=0x5a4434;
    for(const k of [-1,1]){
      B(0,.64,k*2.19,.22,1.56,.225,post,'wood');
      B(0,.65,k*1.99,.077,1.11,.076,bar,'metal');
      if(lod===0){
        const r=G.rand(k*53161);
        for(let i=0;i<27;i++){
          const x=-3.65+i*.27,d=k*(.86+r()*.084+.1*sin(x*.9)),spread=.176+r()*.14;
          G.tri([x-.34,-.073,d-spread],[x+.45,-.071,d-.13],[x,-.071,d+spread],0x796440,'grass');
          if(i<4)G.rushes(.12*r(),-.12,k*2.18,.97,.63,.66,0x90853e,'grass',r())
        }
      }
      if(lod===0){
        B(-.06,.64,k,.044,2.21,.05,bar,'metal',0,-k*1.085);
        for(const y of [.225,1.04])B(0,y,k*2.12,.099,.059,.24,0x545650,'metal')
      }
    }
    for(let i=0;i<5;i++)B(0,.154+i*.253,0,.055,.061,3.99,bar,'metal');
    B(0,.65,0,.045,1.04,.054,bar,'metal');
    if(!lod){
      B(-.043,.77,.89,.042,.268,.441,white);
      B(-.071,.77,.89,.025,.155,.355,0x99513e);
      B(-.125,1.07,-2.197,.075,.078,.126,0xb4834b,'metal')
    }
    P()
  });
  return true
}
function reflector(s,k,v){
  const p=world.point(s,k*(s.w*.5+.74),v);
  if(!world.furniture('verge marker',p.x,p.z,.117,.075,s.yaw))return;
  world.feature(p.x,p.z,1.6,lod=>{
    if(lod===2)return;
    T(p.x,0,p.z,s.yaw);
    B(0,.34,0,.117,.92,.075,0xd2d1bc);
    B(0,.71,0,.119,.274,.079,0x292b28);
    for(const d of [-1,1])B(0,.714,d*.041,.094,.143,.012,k===-d?0xd6331e:white,'metal');
    P()
  })
}
function margin(s,k,v,len,seed,h,offset){
  const p=world.point(s,k*(s.w/2+offset),v);
  // A seven-metre strip can touch a second road at a fork. Check both
  // ends as well as the centre before adding a physical hedge.
  for(const j of [-.5,0,.5]){
    const x=p.x-j*len*s.sin,z=p.z+j*len*s.cos;
    if(sherbourne(x,z)||world.nearestRoad(x,z).gap<1.72)return
  }
  if(!world.furniture('hedge',p.x,p.z,.76,len-.06,s.yaw))return;
  world.feature(p.x,p.z,len*.6+3,lod=>{
    T(p.x,0,p.z,s.yaw);
    const r=G.rand(seed),fine=G.rand(seed^61961),n=ceil(len/1.55),dz=len/n;
    for(let i=0;i<n;i++){
      const t=(i+.5)*dz-len*.5,x=(r()-.5)*.36,height=h*(.79+.4*r());
      const c=thorn[floor(r()*thorn.length)],a=PI*.5+r()*.65-.325;
      spray(x,height*.36,t,1.91,height*.68,a,.13,c);
      spray(x,height*.47,t,1.03,height*.66,a+1.44,r()*.39-.18,c);
      if(lod===2)continue;
      spray(x-k*.45,height*.56,t+.2,1.43,height*.48,a+.83,.11,c);
      spray(x+k*.29,height*.74,t-.12,1.18,height*.4,a-.77,-.29,c);
      for(let j=0;j<(lod?1:4);j++){
        const scale=.325+fine()*.396;
        spray(x-k*(.43+fine()*.29),height*(.46+.53*fine()),t+fine()-.5,scale,.233+scale*.454,
            .53+2.22*fine(),fine()*.32-.16,fine()<.3?tips[floor(fine()*tips.length)]:c)
      }
      if(lod)continue;
      G.shadow(x,-.064,t,2.5,2.86);
      G.tri([x,-.12,t-.058],[x,-.12,t+.058],[x+.11,.84,t-.21],0x403422,'bark');
      G.tri([x-.04,-.12,t],[x+.04,-.12,t],[x-k*.23,.75,t+.12],0x47321f,'bark');
      spray(x-k*.22,.17,t,1.35,.37,a,-.05,0x43451c);
      for(let j=0;j<4;j++){
        const f=fine(),w=.33+fine()*.56;
        G.rushes(-k*(.67+f*1.18),-.112,t+fine()*1.5-.75,w,(.64-f*.38)*(.53+fine()*.65),w*1.75,
          fine()<.4?0x848034:0x72703c,'grass',fine()*PI)
      }
    }
    P()
  })
}
// Low hedge, full-height bramble, or an open run interrupted by trees.
// Give the approaches to mapped farms staggered entrances.
for(const s of world.segments){
  if(s.road.kind!=='rural'||s.l<18)continue;
  for(const k of [-1,1]){
    const seed=(s.x*80365+s.z*79241+k*62395)|0,r=G.rand(seed);
    const lo=s.b.trim+1.2-s.l/2,hi=s.l/2-s.a.trim-1.2;
    const amplitude=.33+.36*r(),phase=r()*PI*2,top=.97+r()*.71;
    const yard=atlas.buildings.some(b=>b.type==='farm'&&hypot(b.x-s.x,b.z-s.z)<s.l*.85&&
        ((b.x-s.x)*s.cos+(b.z-s.z)*s.sin)*k>0);
    if(s.l>64&&r()<.58)for(let t=lo+8+r()*9;t<hi-5;t+=24+r()*17)reflector(s,k,t);
    let ranges=[[lo,hi]];
    if(s.l>55&&(yard||r()<.235)){
      const v=yard?hi-(k>0?17:32):lo+(hi-lo)*(.32+r()*.36);
      if(entrance(world.point(s,k*(s.w/2+3.75),v),s.yaw+(k<0?PI:0)))ranges=[[lo,v-2.95],[v+2.95,hi]]
    }else if(s.l>72&&r()<.35){
      const v=lo+(hi-lo)*(.32+r()*.36),gap=5+15*r();
      ranges=[[lo,v-gap],[v+gap,hi]]
    }
    for(const [from,to] of ranges){
      const n=ceil((to-from)/7),len=(to-from)/n;
      for(let i=0;i<n&&len>.74;i++){
        const v=from+(i+.5)*len,offset=2.85+.38*sin(v*.097+phase)+r()*.25;
        margin(s,k,v,len,r()*1e8|0,max(.68,top+amplitude*sin(v*.145+phase)+r()*.23),offset)
      }
    }
  }
}
// Short runs of field-edge oaks give the middle distance a wooded skyline.
for(const o of atlas.fields){
  const [[a,b],[c,d],[e,f],[g,h]]=o.points;
  const r=G.rand((a*52123+b*79001)|0);
  if(r()<.29)continue;
  const [x,z]=world.nearestRoad((a+c)/2,(b+d)/2).gap>world.nearestRoad((e+g)/2,(f+h)/2).gap?[a,b]:[g,h];
  const n=3+floor(4*r()),mid=.28+r()*.44;
  for(let i=0;i<n;i++){
    const t=mid+(i-n*.5)*.086,px=x+(c-a)*t+4*r()-2,pz=z+(d-b)*t+4*r()-2;
    const height=10+r()*10,seed=r()*1e9|0;
    if(sherbourne(px,pz)||world.nearestRoad(px,pz).gap<20||!world.furniture('field oak',px,pz,.5,.5))continue;
    world.feature(px,pz,height,lod=>worldArt.tree(px,pz,height,seed,lod?2:1))
  }
}
// Loft hatches and black weatherboards on the two farmhouse gables.
// Their spacing is tied to the lot rather than to this particular bend.
for(const b of atlas.buildings.filter(o=>o.type==='farm')){
  const wood=b.w<19?0x544637:0x423e31,cream=0xe2d8b8;
  world.feature(b.x,b.z,14,lod=>{
    const depth=b.d*.5,alt=b.w>19;
    for(const k of [-1,1]){
      T(b.x,0,b.z,b.yaw);
      T(k*b.w*.5,0,0,k*PI/2);
      G.tri([-depth,6,-.024],[depth,6,-.024],[0,9.5,-.024],wood,'wood');
      B(0,6,-.05,b.d,.26,.2,wood,'wood');
      B(0,7.16,-.071,1.43,1.74,.18,0x352e20,'wood');
      B(0,7.22,-.18,1.14,1.57,.125,alt?0x434936:0x626050,'wood');
      for(const d of [-1,1]){
        B(d*depth*.5,7.76,-.08,hypot(depth,3.5)+.23,.21,.23,0x342f25,'wood',0,0,-d*atan2(3.5,depth));
        B(d*(depth-.188),2.98,-.086,.089,5.99,.096,0x292d2b,'metal');
        const x=d*depth*.51;
        for(const y of [1.85,4.16]){
          B(x,y,-.03,1.43,1.53,.146,cream,'stone');
          B(x,y,-.089,1.23,1.36,.08,0x3f5558,'sash');
          if(!lod){
            B(x,y-.774,-.092,1.61,.128,.38,0x8c7459,'stone');
            B(x,y+.787,-.092,1.62,.147,.27,0xb18666,'brick')
          }
        }
        if(!lod){
          B(0,7.14+d*.57,-.261,1.09,.108,.069,0x312e24,'metal');
          for(let i=.96;i<depth;i+=.265){
            const h=3.5*(1-i/depth);
            B(d*i,6+h/2,-.047,.018,h,.024,0x2b281b,'wood')
          }
        }
      }
      if(!alt){
        B(0,1.19,-.04,1.48,2.54,.17,cream,'wood');
        B(0,1.16,-.12,1.18,2.34,.13,0x344133,'wood');
        B(0,1.78,-.21,.79,.71,.042,0x445159,'sash');
        B(0,2.53,-.34,1.74,.148,.94,0x343c32,'slate',0,-.27);
        B(0,2.49,-.09,1.68,.16,.26,cream,'wood')
      }else{
        B(0,1.72,-.05,3.14,3.66,.18,0x423927,'wood');
        B(0,1.72,-.161,2.93,3.34,.156,0x3d4a3a,'wood');
        for(const d of [-1,1])B(d*.71,1.72,-.238,.13,3.65,.066,0x596054,'wood',0,0,d*.4)
      }
      P();P()
    }
  });
  const r=G.rand(b.seed);
  for(let i=0;i<21;i++){
    const x=b.x+(b.w>19?-1:1)*(18+54*r()),z=b.z+44*r()-39;
    const h=8+11*r(),seed=r()*1e8|0;
    if(world.nearestRoad(x,z).gap<13||!world.furniture('field oak',x,z,.45,.45))continue;
    world.feature(x,z,h,lod=>worldArt.tree(x,z,h,seed,lod?2:1))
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
