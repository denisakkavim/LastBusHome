// Pool Meadow to Hillfields. Plus u follows Primrose Hill Street back to
// the lights, v increases into the club. All the queue uses this frame.
(() => {
'use strict'
const A=atlas, {PI,cos,sin,hypot,atan2}=Math
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L}=G
const b={name:'Kasbah',type:'kasbah',x:1753,z:-6428,w:32,d:48,h:10,yaw:PI-atan2(3,7),seed:71191}
const c=cos(b.yaw),s=sin(b.yaw)
const at=(u,v)=>[b.x+u*c-v*s,b.z+u*s+v*c]
const road=(name,points,width=7.5,kind='street')=>A.roads.push({name,points,width,kind})
const lot=(type,name,[x,z],w,d,h,yaw)=>A.buildings.push({type,name,x,z,w,d,h,yaw,seed:432783+A.buildings.length})
A.buildings.push(b)
const west=at(69,-34),east=at(-76,-34),front=at(0,-34)
road('White Street',[[1580,-6289],[1612,-6320],[1665,-6355],west])
road('Primrose Hill Street',[west,front,east])
road('Vine Street',[east,[1861,-6398],[1871,-6348],[1810,-6288],[1754,-6254],[1717,-6217]])
road('Swanswell Street',[west,[1673,-6438],[1602,-6478]])
road('Swanswell Park',[[1612,-6320],[1580,-6342],[1532,-6366],[1516,-6420],[1544,-6463],[1602,-6478],
  [1633,-6446],[1651,-6395],[1665,-6355]],3.4,'path')
A.signals.push(west)
A.water.push({name:'Swanswell Pool',points:[[1531,-6401],[1531,-6426],[1552,-6449],[1581,-6456],
  [1604,-6448],[1629,-6414],[1641,-6388],[1638,-6362],[1621,-6345],[1599,-6343],[1574,-6353],[1544,-6378]]})
A.parks.push({name:'Swanswell Park',trees:0,points:[[1472,-6406],[1544,-6492],[1602,-6478],
  [1673,-6438],west,[1665,-6355],[1612,-6320],[1580,-6306],[1510,-6345]]})
A.pois.push({name:'Swanswell Pool',area:'Coventry',kind:'garden',x:1581,z:-6343})
for(const [x,z,h] of [[1549,-6459,10],[1568,-6461,8],[1594,-6465,11],[1619,-6444,8],[1645,-6415,9],[1653,-6380,12],
  [1645,-6362,8],[1626,-6333,12],[1607,-6337,9],[1591,-6334,13],[1576,-6339,14],[1556,-6357,12],[1514,-6400,10],
  [1596,-6337,8],[1664,-6376,11],[1570,-6342,7]])A.trees.push([x,z,h])
for(const u of [58,35,-28,-59])A.trees.push([...at(u,-24),9])
const garage=-atan2(35,53)
lot('depot','Coventry garage',[1662,-6305],57,33,9,garage)
lot('academy','Sidney Stringer Academy',at(0,-64),103,34,14,b.yaw-PI)
lot('office','',at(-37,2),28,28,13,b.yaw)
lot('terrace','',at(-61,-12),18,11,9,b.yaw)
lot('slab','',at(28,39),36,15,17,b.yaw)
lot('office','',[1607,-6539],80,30,15,.39)
lot('office','',[1695,-6523],62,33,12,.39)
lot('terrace','',[1868,-6447],48,12,9,b.yaw)
lot('terrace','',[1889,-6372],58,12,9,-1.76)
lot('industrial','',[1783,-6237],40,24,7,-.79)
const ink=0x202e39,cream=0xf4edda,glass=0x435765,grey=0x828582,maroon=0xab313f,blue=0x195786
const base=window.building
window.building=function(o,lod){
  if(o.type!=='academy'&&o.type!=='depot')return base(o,lod)
  const school=o.type==='academy',{x,z,w,d,h,yaw}=o
  T(x,0,z,yaw);T(0,0,-d/2)
  B(0,h/2,d/2,w,h,d,school?0x9f604b:0x8c5546,'brick')
  B(0,h,d/2,w+.55,.54,d+.55,grey,'metal')
  B(0,.04,-2.96,w,.15,5.93,0xa99f8c,'paving')
  if(school){
    for(let i=0;i<3;i++){
      const y=3.3+4.15*i
      B(0,y,-.18,w-.4,2.48,.38,glass,'glass')
      B(0,y-1.29,-.35,w,.16,.29,0xdcd7c7,'stone')
      if(lod<2)for(let j=-23;j<=23;j++)B(j*2.11,y,-.425,.075,2.54,.11,ink,'metal')
    }
    for(let u of [-43,-27,24,39])B(u,6.82,-.4,4.5,13.67,.98,0xaf6950,'brick')
    B(-3,6.68,-1.11,16,13.36,2.12,0x39485a,'glass')
    if(lod<2)for(let i=-7;i<=7;i++)B(-3+i,6.68,-2.22,.11,13.42,.26,0xbfc4bf,'metal')
    B(-3,4.15,-2.8,17,.55,4.3,0xc6c8c7,'metal')
    B(-3,4.98,-2.27,15,1.61,.14,ink)
    L(-3,4.99,-2.36,13.7,1.28,'SIDNEY STRINGER ACADEMY',ink,cream)
    for(let u of [-7,-3,1])B(u,1.91,-2.41,3.28,3.82,.21,0x476679,'glass')
    for(let i=0;i<12;i++){
      const u=i*1.27+9
      B(u,9.33,-.79,.4,8.67,1.36,[0x14878c,0x728f35,0xe0b44b,0xb7533c][i%4],'metal',-.29)
    }
  }else{
    B(0,7.01,-.35,w+.3,3.94,.9,0xadaea4,'metal')
    B(0,5.42,-.82,w+.35,.52,.21,maroon,'metal')
    B(0,7.23,-.85,21,2.07,.15,blue)
    L(0,7.23,-.94,19,1.56,'COVENTRY    •    BUS GARAGE',blue,cream)
    for(let i=-3;i<=3;i++){
      let u=i*7.75
      B(u,2.58,-.11,6.51,5.14,.48,i<0?0x787f80:ink,'metal')
      if(i>=0){
        // Parked noses just outside the maintenance doors.
        B(u,2.27,-1.27,2.62,4.2,2.5,cream,'vehicle')
        B(u,2.55,-2.53,2.47,3.45,.12,ink,'darkglass')
        B(u,.7,-2.56,2.59,.76,.2,maroon,'vehicle')
        B(u,2.7,-2.63,2.46,.51,.14,ink)
        if(lod<2)L(u,2.69,-2.715,2.2,.38,'Not in service',ink,0xe9ae4b)
        for(let k of [-1,1])B(u+1.04*k,.67,-2.69,.38,.23,.08,cream,'glass')
      }else if(!lod)for(let j=0;j<16;j++)B(u,.26+j*.31,-.37,6.42,.035,.05,grey,'metal')
    }
  }
  P();P()
}
// The playable Ring Road keeps its existing surface junction. An upper
// carriageway on piers crosses the Pool Meadow approach, as the viaduct
// does on the walk out of town. The raised deck is scenery.
function viaduct(W){
  const yaw=.304,at=(u,v)=>[1583+u*cos(yaw)-v*sin(yaw),-6256+u*sin(yaw)+v*cos(yaw)]
  const grey=0x898579,dirty=0x73756e,pale=0xc7c6b4
  for(const k of [-1,1]){
    for(let i=0;i<4;i++){
      const u=k*(13+i*25),[x,z]=at(u,0)
      if(!W.furniture('pier',x,z,1.92,7.5,yaw))continue
      W.feature(x,z,8,lod=>{
        T(x,0,z,yaw)
        B(0,2.6,0,1.92,5.34,7.5,grey,'stone')
        B(0,4.88,0,2.5,.77,9.5,dirty,'stone')
        B(0,5.2,0,3.41,.57,11.22,pale,'stone')
        for(let e of [-1,1])B(0,.24,e*3.55,2.2,.57,.59,pale,'stone')
        if(!lod&&i===0)for(let e of [-1,1])L(0,2.12,e*3.761,1.78,.81,e>0?'HILLFIELDS   ↑':'CITY CENTRE   ↑',blue,cream,e>0?PI:0)
        P()
      })
    }
    const [x,z]=at(k*99,k>0?3.3:0)
    if(W.furniture('abutment',x,z,18.75,11,yaw))W.feature(x,z,14,()=>{
      T(x,0,z,yaw);B(0,2.77,0,18.75,5.89,11,dirty,'stone')
      B(0,5.78,0,19,.35,11.6,grey,'stone')
      P()
    })
  }
  for(let i=-4;i<=4;i++){
    const [x,z]=at(i*24,0)
    W.feature(x,z,18,lod=>{
      T(x,0,z,yaw)
      B(0,6.06,0,24.004,.91,13.59,dirty,'stone')
      for(let e of [-1,1]){
        B(0,6.35,e*6.81,24,.74,.47,pale,'stone')
        B(0,6.97,e*6.81,24,.72,.24,grey,'metal')
        B(0,7.5,e*6.81,24,.092,.117,ink,'metal')
        if(lod<2)for(let j=-11;j<=11;j+=2)B(j,7.38,e*6.81,.072,.28,.092,ink,'metal')
      }
      if(lod<2)for(let j=-4;j<=4;j++)B(0,5.59,j*1.34,24,.57,.85,grey,'stone')
      if(!lod){
        for(let e of [-1,1])B(e*6,5.25,2.23,1.94,.14,.26,0xf6ca85,'lamp')
      }
      P()
    })
  }
}
// Paired speed cushions, white triangles pointing with left-side traffic.
function humps(){
  T(b.x,0,b.z,b.yaw)
  for(let x of [-44,41])for(let k of [-1,1]){
    T(x,0,-34+k*1.82,k>0?PI:0)
    B(0,.032,0,3.35,.063,1.83,0x675e56,'road')
    for(let q of [-1,1])B(-.22,.071,.27*q,1.23,.013,.148,cream,'plain',-.46*q)
    P()
  }
  P()
}
// Recessed school yard railings and the edge of the pool. Leave gaps
// by the main entrance and footpaths. Draw only where a base will fit.
function boundaries(W){
  function rail(x,z,yaw,l,h){
    if(!W.furniture('fence',x,z,l,.17,yaw))return
    W.feature(x,z,l,lod=>{
      T(x,0,z,yaw)
      for(let y of [.22,h])B(0,y,0,l,.085,.089,ink,'metal')
      if(lod<2)for(let u=.09-l/2;u<l/2;u+=.19)B(u,.53*h,0,.032,h,.034,ink,'metal')
      B(.09-l/2,h*.5,0,.114,1.04*h,.118,ink,'metal')
      P()
    })
  }
  for(let i=-10;i<=10;i++)if(i< -1||i>2)rail(...at(i*4.68,-42.85),b.yaw,4.68,1.82)
  for(let i=-4;i<4;i++)rail(1614+4.42*i,-6336.9-.39*i,-.088,4.438,.96)
  W.feature(1589,-6385,15,lod=>{
    T(1589,0,-6385,-.76)
    E(0,-.33,0,24,2.68,12,0x687231,'grass')
    for(let j of [-7,0,6.5]){
      C(j,2.47,0,.62,5.15,.56,0x615340,'bark')
      E(j,6.13,0,6.69,8.29,7.2,j>0?0x936132:0x506131,'leaf')
    }
    if(!lod)for(let i=0;i<44;i++){
      const a=2*PI*i/44
      E(10.5*cos(a),.47,4.8*sin(a),2.5,1.61+.6*sin(7*a),2.39,0x485732,'leaf')
    }
    P()
  })
}
function street(){
  const W=world
  viaduct(W)
  boundaries(W)
  W.feature(...front,48,humps)
  W.furniture('barrier',...at(6.75,-27.32),8.8,.24,b.yaw)
  for(let i=0;i<=3;i++){
    const u=i*7.75,v=-17.8
    W.furniture('garage',1662+u*cos(garage)-v*sin(garage),-6305+u*sin(garage)+v*cos(garage),2.62,2.82,garage)
  }
  for(let [u,v,w,d] of [[-3,-45.65,16,2.44],[-3,-44.59,10,1.01],...[-43,-27,24,39].map(a=>[a,-46.53,4.5,.95])]){
    W.furniture('entrance',...at(-u,v),w,d,b.yaw)
  }
  for(const [u,y,v,l] of [[2.3,3.4,-25.5,.8],[-2.3,3.4,-25.5,.8],[0,5.1,-26.9,.7],[6,4.2,-27,.51],[-6,4.2,-27,.51]]){
    const [x,z]=at(u,v)
    W.lights.push([x,y,z,l])
  }
}
const line=Array.from({length:11},(_,i)=>{
  const [x,z]=at(2.76+.78*i,-26.05+.28*sin(5*i))
  return {x,z,y:.12,yaw:b.yaw-PI/2+.61*sin(i*11+1),seed:42021+i*7,streetId:'kasbah:'+i,queue:true,phase:6+i,rest:1,social:i%3!==2,speed:0}
})
function queue(hour){
  if(hour>=4&&hour<19)return []
  return hour>=21||hour<1?line:line.slice(0,hour<4?3:5)
}
function draw(S){
  const d=hypot(S.ctx.x-b.x,S.ctx.z-b.z)
  if(d>120)return
  for(const p of queue(S.hour))cast.person(p,d>84?2:d>45?1:0)
}
window.primrose={street,draw,queue}
})();
