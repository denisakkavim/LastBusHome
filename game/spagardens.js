// Pump Room Gardens · October 2018. The bandstand is away for restoration.
// Register after the street, planting and bench passes. Preserve their
// random streams and the motor traffic graph.
;(()=>{
'use strict'
const {PI,cos,sin,hypot,atan2}=Math,H=PI/2
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:S}=G
const side=[-1,1],ink=0x1c3831,green=0x295146,brass=0xb59a53,cream=0xeee1bf,
  steel=0x81878a,ash=0x504842,globe=0xffe4a6,stone=0xab9683
const pump=atlas.buildings.find(b=>b.type==='pump')
const near=(u,z)=>rooms.worldPoint(pump,u,z-pump.d*.5)
const attached=(p,yaw,r,draw)=>world.feature(p.x,p.z,r,lod=>{T(p.x,0,p.z,yaw);draw(lod);P()})
const station=(j,n,l)=>((j+.5)/n-.5)*l
const lamps=[],limes=[],beds=[],rushes=[]
// Bend one iron strip in the vertical plane. Keep its depth so the
// trellis is visible directly underneath as well as down the avenue.
{
  const mesh=[]
  const quad=(a,b,c,d,...n)=>{
    for(let p of [a,b,c,a,c,d])mesh.push(...p,...n)
  }
  function rod(x,y,X,Y,w){
    const l=hypot(X-x,Y-y),u=(x-X)/l,v=(y-Y)/l
    const p=(x,y,s,t)=>[x-w*s*v,y-3.04+w*s*u,t*w]
    const a=p(x,y,1,1),b=p(X,Y,1,1),c=p(X,Y,-1,1),d=p(x,y,-1,1)
    const A=p(x,y,1,-1),B=p(X,Y,1,-1),C=p(X,Y,-1,-1),D=p(x,y,-1,-1)
    quad(a,b,c,d,0,0,1)
    quad(B,A,D,C,0,0,-1)
    quad(A,B,b,a,-v,u,0)
    quad(d,c,C,D,v,-u,0)
  }
  const n=14,y=x=>4.317-.316*x*x
  for(let j=0;j<n;j++){
    const a=(j/n-.5)*4.254,b=((j+1)/n-.5)*4.254
    rod(a,y(a),b,y(b),.043)
    rod(a,y(a)-.231,b,y(b)-.231,.026)
    rod(a,y(a)-(j%2?.231:0),b,y(b)-(j%2?0:.231),.017)
  }
  for(let s of side){
    const p=a=>[s*(2.129-.453*(1-cos(a))),2.404+.803*sin(a)]
    for(let j=0;j<5;j++)rod(...p(j*H/5),...p((j+1)*H/5),.028)
    const curl=a=>[s*(1.679+(.192-.025*a)*sin(a)),3.013+(.192-.025*a)*cos(a)]
    for(let j=0;j<11;j++)rod(...curl(j*.497),...curl((j+1)*.497),.017)
  }
  G.define('linden',mesh)
}
// The restored lamps span an existing footpath. Preserve two arches on
// the short arm, six on the long one and all the clear walking widths.
function arch(lod){
  for(let s of side){
    const x=2.127*s
    C(x,1.473,0,.131,3.089,.131,ink,'metal')
    if(lod)continue
    C(x,.35,0,.323,.895,.323,ink,'metal')
    C(x,.925,0,.237,.336,.237,green,'metal')
    for(let h of [.754,1.1,2.714])C(x,h,0,.257,.088,.257,brass,'metal')
    E(x,3.065,0,.248,.425,.248,brass,'metal')
  }
  if(lod){
    const n=lod===2?4:6,y=x=>4.317-.316*x*x
    for(let j=0;j<n;j++){
      const a=(j/n-.5)*4.254,b=((j+1)/n-.5)*4.254
      B((a+b)*.5,(y(a)+y(b))*.5,0,hypot(b-a,y(b)-y(a))+.013,.123,.106,ink,'metal',0,0,atan2(y(b)-y(a),b-a))
    }
  }else G.linden(0,3.04,0,1,1,1,ink,'metal')
  B(0,3.914,0,.044,.855,.043,ink,'metal')
  if(!lod){
    C(0,3.512,0,.385,.153,.385,ink,'metal')
    E(0,3.65,0,.29,.276,.29,brass,'metal')
  }
  E(0,3.211,0,.542,.622,.542,globe,'lamp')
}
function tree(x,z,h,seed){
  if(hypot(x-work.x,z-pin.z)<3.11||world.blocked(x,z,2.04)||world.nearestRoad(x,z).gap<.92||
    limes.some(p=>hypot(x-p.x,z-p.z)<5.7)||!world.furniture('garden tree',x,z,.39,.39))return
  limes.push({x,z})
  world.feature(x,z,h,lod=>worldArt.tree(x,z,h,seed,lod===0?1:2))
}
function avenue(a,b,n){
  const [x,z]=a,dx=b[0]-x,dz=b[1]-z,len=hypot(dx,dz),yaw=atan2(-dx,dz)
  const at=(v,u=0)=>({x:x+(v*dx+u*dz)/len,z:z+(v*dz-u*dx)/len})
  for(let i=0;i<n;i++){
    const v=(i+.5)/n*len+(x===-107&&i===0?3:0)
    for(let move of [0,1,-1,2,-2,3,-3,-9,-10,6,5]){
      const posts=side.map(s=>at(v+move,s*2.127))
      if(posts.some(p=>world.blocked(p.x,p.z,.625)||world.nearestRoad(p.x,p.z).gap<.11||!world.furniture('Linden arch',p.x,p.z,.33,.33,yaw,true)))continue
      for(const p of posts)world.furniture('Linden arch',p.x,p.z,.33,.33,yaw)
      const p=at(v+move)
      attached(p,yaw,5,arch)
      world.lights.push([p.x,3.173,p.z,1.07])
      lamps.push({...p,yaw})
      break
    }
  }
  for(let s of side)for(let v=2.71;v<len;v+=11.813){
    const p=at(v,s*3.745)
    tree(p.x,p.z,11.26+1.07*sin(v*s),Math.round(14686*v+307*s))
  }
}
// Rebuild the low octagonal base inside a temporary fence. The fence,
// rather than the brickwork, defines the walker's collision boundary.
function contract(lod){
  B(0,-.092,0,11.936,.137,11.936,0x906f53,'paving')
  if(lod<2)for(let i=0;i<8;i++){
    const a=i*PI/4
    T(0,0,0,a)
    B(0,.319,-4.179,3.561,.755,.354,0x954e3d,'brick')
    B(0,.732,-4.179,3.691,.133,.409,stone,'stone')
    if(!lod&&i!==5){
      B(1.712,.868,-4.136,.224,.195,.217,steel,'metal')
      for(let j of side)B(1.712+j*.079,.994,-4.194,.032,.125,.032,ink,'metal')
    }
    P()
  }
  for(let i=0;i<4;i++){
    T(0,0,0,i*H)
    B(0,1.002,-5.911,11.847,1.774,.051,steel,'rail')
    B(0,1.903,-5.93,11.848,.058,.07,steel,'metal')
    B(0,.176,-5.928,11.873,.053,.091,steel,'metal')
    for(let j=0;j<4;j++){
      const x=station(j,4,11.778)-1.47
      B(x,.963,-5.94,.068,1.907,.075,steel,'metal')
      if(lod)continue
      B(x,.052,-5.91,.231,.151,.663,ash)
      for(let y of [.66,1.208])B(x,y,-5.943,.117,.105,.092,cream)
    }
    if(!lod)for(let j=0;j<3;j++)B(0,.644+.46*j,-5.932,11.833,.018,.019,steel,'metal')
    if(i===0||i===2){
      B(0,1.378,-6.012,2.243,.978,.061,ink)
      B(0,1.772,-6.054,2.182,.083,.041,brass)
      if(!lod){
        S(0,1.537,-6.068,1.984,.171,'PUMP ROOM GARDENS',ink,cream)
        S(0,1.288,-6.068,1.973,.138,'BANDSTAND RESTORATION',ink,cream)
        S(0,1.069,-6.068,1.609,.107,'Works in progress    •    2018',ink,cream)
      }
    }
    P()
  }
  if(lod)return
  for(let i=0;i<2;i++){
    T(3.06+i,.011,-4.967,-.031+i*.073)
    G.cone(0,.424,0,.46,.775,.46,0xe48222)
    G.cone(0,.591,0,.292,.486,.292,cream)
    G.cone(0,.709,0,.179,.278,.179,0xe48222)
    B(0,.081,0,.55,.093,.502,ash)
    P()
  }
  // A small, faded invitation survives under the works notice.
  T(-1.53,1.299,-6.015,0,0,.067)
  B(0,0,0,.607,.779,.023,cream,'cloth')
  S(0,.208,-.017,.527,.093,'SUNDAY',cream,ink)
  S(0,.091,-.017,.537,.083,'CONCERTS',cream,ink)
  B(0,-.028,-.018,.417,.021,.023,brass)
  S(0,-.146,-.017,.497,.064,'BRING YOUR',cream,ink)
  S(0,-.226,-.017,.495,.076,'OWN CHAIR',cream,ink)
  S(0,-.328,-.018,.526,.048,'AND A SPANNER',cream,0x284171)
  P()
  T(-2.617,0,-4.551,.347)
  for(let i=0;i<4;i++)B(0,.112+i*.168,0,1.351,.13,.832,0x965f49,'brick')
  for(let s of side)B(.385*s,.322,0,.045,.737,.847,0xbabb74,'cloth')
  P()
}
const work={x:-121,z:-86.5},pin={x:-118.66,z:-96.1,yaw:PI-.02,name:'Pump Room Gardens',kind:'garden',area:'Leamington',
  aliases:'Bandstand Linden Avenue Linden Arches Royal Pump Room Gardens',
  entryNote(){
    const out=game.hour>18.2||game.hour<7
    return 'A low octagon behind a temporary fence. The entire bandstand has gone to Wigan to be mended.'+
      (game.rain>.36?' Rain on the sheet metal, rain on the fence. A full percussion section and nobody’s brought a chair.':
       out?' On the way back I count the globes under the arches. Two to the corner and six more down the long path.':
       ' They’ve left a poster up for the Sunday concerts. BRING YOUR OWN CHAIR. Somebody’s put AND A SPANNER underneath in biro.')
  }}
world.addBlock(work.x,work.z,12.052,12.052,0)
attached(work,0,10,contract)
atlas.pois.push(pin)
avenue([-93,-67],[-107,-96],2)
avenue([-107,-96],[-188,-115],3)
avenue([-188,-115],[-257,-119],3)
// Use the existing pavement for the junction with the Parade. The walk
// narrows as it turns away from the northern range into the gardens.
attached(near(0,0),pump.yaw,48,lod=>{
  B(-30.275,-.127,13.866,7.823,.204,38.66,0xb1a597,'paving')
  B(0,-.107,32.113,59.378,.189,2.63,0x9b9482,'paving')
  B(27.704,-.126,8.922,2.911,.191,27.963,0xaa9e88,'paving')
  if(lod===2)return
  for(let x of [-33.418,-33.726,-27.118])B(x,-.008,13.832,.121,.037,36.809,0x817669,'stone')
  for(let z of [-1.433,3.719,8.91,14.1,19.29,24.48,29.67])
    B(-30.282,-.012,z,6.352,.036,.148,0x7e7264,'stone')
})
attached({x:-91.624,z:-72.574},-.127,6,lod=>{
  B(0,-.102,0,8.34,.18,3.03,0xb1a597,'paving')
})
function planter(u,v,w,d,seed){
  const p=near(u,v)
  if(!world.furniture('Linden planter',p.x,p.z,w,d,pump.yaw))return
  beds.push(p)
  attached(p,pump.yaw,hypot(w,d)*.58,lod=>{
    B(0,.19,0,w,.522,d,0x95674f,'brick')
    B(0,.479,0,w+.108,.129,d+.079,stone,'stone')
    B(0,.554,0,w-.256,.067,d-.256,0x534333)
    if(lod===2)return
    const r=G.rand(seed)
    for(let i=0;i<d*1.36;i++){
      const z=station(i,Math.ceil(d*1.36),d-.34)
      const height=.237+.327*r()
      for(let s of side){
        const c=[0x5e713d,0x718843,0xb0913d,0x913f2f,0x697945][r()*5|0]
        G.sward(w*.197*s,.55,z,w*.55,height,.87,c,'grass',.291*r())
        if(!lod&&i%2)G.windrow(w*.27*s,.677,z,.61,.68,.437,c,'cloth',r()*PI)
      }
    }
    if(!lod&&seed===18){
      for(let s of side)C(s*.913,.912,-d*.5,.074,.87,.074,ink,'metal')
      B(0,1.22,-d*.5,2.436,.634,.088,ink)
      S(0,1.308,-d*.5-.058,2.313,.183,'PUMP ROOM GARDENS',ink,cream)
      S(0,1.079,-d*.5-.058,2.012,.117,'←  Art Gallery    •    Linden Avenue  ↑',ink,cream)
    }
  })
}
planter(-36.175,4.711,3.373,11.59,18)
planter(-36.175,18.14,3.373,9.912,42)
for(let [u,v] of [[-42,10.8],[-41,19.74],[-49,22.15]]){const p=near(u,v);tree(p.x,p.z,9.842,289+v*36|0)}
// Individual clumps of reeds and the green fringe of the south bank.
// The river bends northwards beneath the bridge at the west end.
function margin(a,b,s){
  const [x,z]=a,dx=b[0]-x,dz=b[1]-z,len=hypot(dx,dz),yaw=atan2(dz,dx)
  const at=(v,k)=>({x:x+(v*dx-k*dz*s)/len,z:z+(v*dz+k*dx*s)/len})
  for(let v=2.1;v<len;v+=s>0?15.38:20.32){
    const p=at(v,s>0?5.29:3.105)
    if(p.x< -22)tree(p.x,p.z,8.96+2.244*cos(v),Math.round(7123*v+371*x))
  }
  for(let v=2.394;v<len-1;v+=9.39){
    const p=at(v,.567)
    if(world.blocked(p.x,p.z,.71)||world.nearestRoad(p.x,p.z).gap<5.04)continue
    rushes.push(p)
    const seed=v*377+s*33|0
    attached(p,yaw,4,lod=>{
      if(lod===2)return
      const r=G.rand(seed)
      for(let j=0;j<(lod?1:3);j++){
        const col=[0x6a6e2a,0x917931,0x9a8b57,0x747330][4*r()|0]
        const z=r()*.491-.243,x=r()*5.84-2.92
        G.sward(x,-.083,z,1.07,.278+r()*.553,.508,col,'grass',r()*.3)
        if(!lod&&j===0)G.windrow(x,.021,z-.27*s,1.223,.89,.774,col,'cloth',r()*PI)
      }
    })
  }
}
for(let [s,bank] of [[-1,[[-196,-61],[-165,-49],[-97,-22],[-42,-21]]],[1,[[-169,-28],[-94,-2],[-48,-3],[4,11]]]])
  for(let i=1;i<bank.length;i++)margin(bank[i-1],bank[i],s)
// Thin silhouettes keep the gardens from disappearing off the back of
// a blank wall. The nearest models already provide their own sash windows.
for(const lot of atlas.buildings){
  if(lot.type!=='regency'||lot.x< -212||lot.x>83||lot.z< -171||lot.z>109)continue
  const n=Math.max(2,Math.round(lot.w/6.257)),m=Math.round(lot.d/4.539)
  const eye=rooms.local(lot,{x:-97,z:-57})
  attached(lot,lot.yaw,Math.hypot(lot.w,lot.d)*.5,lod=>{
    if(!lod)return
    if(eye.z>lot.d*.5)for(let j=0;j<n;j++)for(let y of [1.87,5.216,8.438])
      B(station(j,n,lot.w),y,lot.d*.5+.067,1.412,1.928,.11,0x47535b,'sash')
    for(let s of side)if(s*eye.x>lot.w*.5)for(let j=0;j<m;j++)for(let y of [1.701,5.137,8.488])
      B(s*(lot.w*.5+.052),y,station(j,m,lot.d),1.179,1.784,.074,0x495661,'sash',s*H)
  })
}
atlas.spaGardens={work,pin,lamps,limes,beds,rushes}
})()
