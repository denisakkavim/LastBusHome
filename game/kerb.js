// Mill Weir · Leamington, at the kerb. Siting and period notes in KERB.md.
;(() => {
'use strict'
const {box:B,cyl:C,ball:E,sign:S,push:T,pop:P}=G
const {PI,cos,sin,atan2,hypot}=Math,H=PI/2,both=[-1,1]
const ink=0x1d2124,steel=0xa5aaa7,iron=0x363c40,ivory=0xfff6d9,brass=0xe3b753
// Small reusable meshes. Their position and normal pairs use the same
// instance path as the building parts, including mirror and shadow passes.
function grid(name,nu,nv,fn){
  const data=[]
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
    const a=fn(i/nu,j/nv),b=fn((i+1)/nu,j/nv)
    const c=fn((i+1)/nu,(j+1)/nv),d=fn(i/nu,(j+1)/nv)
    data.push(...a,...b,...c,...a,...c,...d)
  }
  G.define(name,data)
}
// Rounded shoulders on a square cast roof. Edges sit down on the frieze.
grid('kioskRoof',10,10,(u,v)=>{
  const x=2*u-1,z=1-2*v,s=1-x*x,t=1-z*z
  const y=.54*s*t+.23*(s+t),nx=.65*x*(.54*t+.23),nz=.65*z*(.54*s+.23)
  const len=hypot(nx,1,nz)
  return [x/2,y,z/2,nx/len,1/len,nz/len]
})
grid('tyre',24,6,(u,v)=>{
  const a=u*PI*2,b=v*PI*2,r=.467+.033*cos(b)
  return [r*cos(a),r*sin(a),.5*sin(b),cos(a)*cos(b),sin(a)*cos(b),sin(b)]
})
// One small raised blister field per tactile paving tile.
const studs=[]
for(let i=0;i<5;i++)for(let j=0;j<5;j++){
  const x=(i-2)*.075,z=(j-2)*.075
  const rim=a=>[x+.014*cos(a),0,z-.014*sin(a),cos(a)*.55,.84,-sin(a)*.55]
  for(let k=0;k<6;k++)studs.push(x,.007,z,0,1,0,...rim(k*PI/3),...rim((k+1)*PI/3))
}
G.define('blisters',studs)
function tube(a,b,d,col){
  const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2]
  C(a[0]+x/2,a[1]+y/2,a[2]+z/2,d,hypot(x,y,z),d,col,'metal',atan2(-x,z),atan2(hypot(x,z),y))
}
function feature(x,z,yaw,r,fn){
  world.feature(x,z,r,lod=>{
    if(lod>=2)return
    T(x,.11,z,yaw)
    fn(lod)
    P()
  })
}
// The three listed K6 kiosks beside Christchurch Gardens. One header had
// already changed by 2018. Leave the grille open so the cabinet reads
// through the panes, rather than substituting an opaque sky reflection.
function kiosk(lod,index){
  const red=[0xb32520,0xc32a1e,0xb8221b][index],shadow=0x801914,aid=index===1
  B(0,.052,0,.934,.114,.934,iron,'stone')
  B(0,.17,0,.88,.134,.88,red,'metal')
  B(0,2.144,0,.889,.34,.889,red,'metal')
  B(0,2.343,0,.927,.079,.927,red,'metal')
  G.kioskRoof(0,2.343,0,.932,.163,.932,red,'metal')
  for(let i=0;i<4;i++){
    T(0,0,0,i*H)
    B(.394,1.108,-.394,.107,1.998,.107,red,'metal')
    B(0,2.087,-.45,.719,.147,.02,ivory,'lamp')
    if(!lod){
      S(0,2.086,-.463,.695,.119,aid?'DEFIBRILLATOR':'TELEPHONE',ivory,ink)
      // Recessed moulding and a tiny raised crown with a cross.
      B(0,2.23,-.446,.183,.107,.01,shadow)
      B(0,2.209,-.456,.126,.024,.01,brass,'metal')
      for(let k of both)B(.046*k,2.24,-.456,.052,.051,.016,brass,'metal',0,0,-k*.39)
      B(0,2.251,-.459,.018,.087,.018,brass,'metal')
      B(0,2.277,-.459,.045,.013,.018,brass,'metal')
      if(i!==2){
        for(let k of both)B(k*.217,1.1,-.422,.025,1.78,.026,red,'metal')
        for(let j=0;j<=8;j++)B(0,.248+j*.214,-.423,.701,.026,.031,red,'metal')
      }
    }else if(i!==2)B(0,1.103,-.41,.699,1.77,.029,0x47555b,'darkglass')
    P()
  }
  B(0,1.1,.419,.71,1.78,.062,red,'metal')
  if(lod)return
  G.shadow(0,.009,0,1.54,1.48)
  B(0,1.1,.381,.632,1.703,.036,iron,'metal')
  B(0,1.926,.107,.486,.045,.456,ivory,'lamp')
  for(let k of both){
    B(k*.319,1.106,-.44,.054,1.759,.039,red,'metal')
    B(.303,1.06+k*.092,-.472,.028,.025,.045,steel,'metal')
    B(-.353,1.08+k*.651,-.464,.036,.135,.02,shadow,'metal')
  }
  B(.303,1.06,-.495,.023,.21,.029,steel,'metal')
  if(aid){
    B(0,1.31,.203,.566,.611,.29,0xf8ce13)
    B(0,1.34,.05,.344,.347,.032,0x137446)
    for(let k of both)B(0,1.34,.031,k<0?.067:.241,k<0?.241:.067,.01,ivory)
    B(0,1.079,.039,.152,.034,.043,ink)
  }else{
    // Coin slot, screen, receiver and a loop of cord.
    B(0,1.255,.208,.454,.61,.28,steel,'metal')
    B(.043,1.427,.058,.251,.09,.024,0x232e31)
    B(.046,1.426,.041,.193,.048,.012,0x77a388)
    B(0,.897,.182,.635,.041,.397,steel,'metal')
    B(.161,1.321,.054,.072,.016,.028,ink)
    B(-.153,1.28,.026,.056,.261,.051,ink)
    for(let k of both)E(-.153,1.28+k*.139,.036,.088,.091,.103,ink)
    for(let j=0;j<4;j++)for(let i=-1;i<=1;i++)B(.044+i*.046,1.288-j*.048,.052,.036,.031,.028,iron)
    tube([-.15,1.143,.035],[-.23,.934,-.012],.016,ink)
    tube([-.23,.934,-.012],[-.068,.99,.097],.016,ink)
  }
}
for(let i=0;i<3;i++){
  const x=-52+(i-1)*1.33,z=-492.968
  if(world.furniture('kiosk',x,z,.91,.91,PI))feature(x,z,PI,2.6,lod=>kiosk(lod,i))
}
// A welded Sheffield stand, a lock and a mix of used town bikes.
function stand(lod){
  for(let k of both){
    C(k*.371,.35,0,.051,.71,.051,steel,'metal')
    tube([k*.371,.692,0],[k*.306,.761,0],.052,steel)
    if(!lod){
      C(k*.371,.018,0,.123,.036,.123,iron,'metal')
      C(k*.371,.551,0,.054,.084,.054,0xe7e4cf)
    }
  }
  B(0,.759,0,.635,.051,.051,steel,'metal')
}
function bicycle(lod,variant,frame){
  const step=variant===1,road=variant===2
  T(0,0,-.091,0,.066)
  for(const k of both){
    const x=k*.538
    G.tyre(x,.347,0,.692,.692,road?.03:.05,ink)
    if(!lod){
      G.tyre(x,.347,0,.631,.631,.025,steel,'metal')
      C(x,.347,0,.073,.134,.073,steel,'metal',0,H)
      for(let n=0;n<8;n++)B(x,.347,0,.007,.606,.007,0x868a8a,'metal',0,0,n*PI/8)
      B(x-.19,.151,0,.064,.02,.031,0xf39e25,'metal',0,0,-.74)
    }
  }
  const rear=[-.538,.347,0],crank=[-.099,.31,0],saddle=[-.229,.849,0],
    stem=[.364,.817,0],crown=[.401,.696,0],front=[.538,.347,0]
  for(const [a,b] of [[rear,crank],[crank,saddle],[saddle,rear],[crank,crown],
    [step?[-.138,.487,0]:saddle,stem],[stem,crown],[crown,front]])tube(a,b,.037,frame)
  const bar=road?.917:1.025
  tube(stem,[.31,bar,0],.033,steel)
  tube(saddle,[-.248,.948,0],.03,steel)
  E(-.224,.948,0,.266,.075,.157,step?0x754a33:ink)
  C(.31,bar,0,.029,.51,.029,steel,'metal',0,H)
  if(!lod){
    G.shadow(0,.017,0,2.1,.47)
    C(-.099,.31,-.057,.183,.029,.183,iron,'metal',0,H)
    C(-.099,.31,-.067,.121,.037,.121,steel,'metal',0,H)
    for(let k of both){
      B(-.319,.327+k*.061,-.062,.452,.014,.013,iron,'metal',0,0,-.067*k-.085)
      B(-.099,.31+k*.074,k*.069,.023,.15,.023,ink)
      B(-.099,.31+k*.15,k*.136,.069,.028,.133,ink)
      C(.31,bar,k*.217,.043,.117,.043,ink,'plain',0,H)
      if(road)tube([.31,bar,k*.223],[.373,bar-.101,k*.223],.036,ink)
      // Shackle through seat stay and the stand's upright.
      B(-.345+k*.091,.611,-.026,.022,.023,.254,ink,'metal')
    }
    B(-.345,.611,.099,.198,.024,.023,ink)
    B(-.345,.611,-.151,.219,.044,.04,0xd3aa21)
    B(-.291,.875,0,.032,.062,.065,0xcd2d19)
    B(.354,bar-.018,0,.054,.052,.087,ivory)
    if(step){
      // Slatted basket and a loaf sticking out of a paper bag.
      B(.546,.808,0,.254,.027,.319,iron)
      B(.532,.927,0,.166,.211,.195,0xb99666,'cloth')
      E(.535,1.053,.058,.092,.266,.108,0xd69846,'cloth',0,.36,-.22)
      for(let k of both){
        tube([.538,.347,k*.056],[.602,.811,k*.124],.014,steel)
        tube([.363,.811,k*.022],[.445,.811,k*.113],.016,iron)
        for(let j=0;j<3;j++){
          B(.546+k*.124,.861+j*.071,0,.015,.016,.312,iron)
          B(.546,.861+j*.071,k*.152,.241,.016,.016,iron)
        }
        for(let j of both)B(.546+k*.121,.906,j*.15,.018,.216,.019,iron)
      }
    }
  }
  P()
}
for(const [x,z,yaw,variant,col] of [
  [-66.19,-168.3,H,1,0x349889],[-77.81,-199.3,-H,0,0x9c3330],
  [-66.19,-331.3,H,2,0xe19d26],[-92,-393.99,0,1,0x375b77],
  [-89.7,-393.99,0,0,0x96262a],
  // Three bicycles at the Cross Cheaping stands.
  [1404.694,-6002.783,0,0,0x398c92],[1404.694,-6001.264,PI,1,0x6a4765],[1404.694,-5999.785,0,2,0x9c392e]
]){
  if(!world.furniture('bicycle',x,z,1.76,.53,yaw))continue
  feature(x,z,yaw,1.4,lod=>{stand(lod);bicycle(lod,variant,col)})
}
// The first walk. Direct people across the Parade at the signal instead
// of sending them down the east bank to the garden gates. Use the actual
// lamp position and leave headroom under its hanging baskets.
function board(y,name,straight,side){
  const green=0x113633,w=2.19
  T(side*(w*.5+.032),y,0)
  B(0,0,0,w,.342,.068,green,'metal')
  for(let k of both){
    B(0,.151*k,-.035,w-.041,.014,.009,brass,'metal')
    B((w*.5-.028)*k,0,-.035,.014,.308,.009,brass,'metal')
  }
  S(.136,0,-.043,1.759,.269,name,green,ivory)
  T(-.895,0,-.049,0,0,straight?-H:0)
  B(0,0,0,.192,.031,.015,ivory,'lamp')
  for(let k of both)B(-.058,.041*k,0,.117,.032,.016,ivory,'lamp',0,0,k*.787)
  P()
  P()
  C(0,y,0,.152,.101,.152,brass,'metal')
}
for(const [x,,z] of world.lights){
  if(hypot(x+66.19,z+142)<.1)feature(x,z,0,3.6,()=>{
    board(2.677,'Pump Rooms',false,1)
    board(2.306,'Jephson Gardens',true,1)
  })
  if(hypot(x+60.43,z+96.5)<.1)feature(x,z,-.511,3.6,()=>{
    board(2.677,'Pump Rooms',true,-1)
    board(2.306,'Railway Station',true,-1)
  })
}
// Blister paving immediately inside the kerb at each Parade crossing.
// Start from the actual trimmed pavement corners to avoid floating tiles.
function tactile(lod){
  B(0,.001,0,.8,.007,2,0x875349)
  if(lod)return
  for(let u of both)for(let i=-2;i<=2;i++){
    B(u*.2,.005,i*.4,.392,.007,.392,(i+u)%3?0xb36754:0xb56e56,'stone')
    G.blisters(u*.2,.009,i*.4,1,1,1,0xc5846b,'stone')
  }
}
for(const s of world.segments){
  if(!s.paved||s.l<17)continue
  for(const [n,k] of [[s.a,1],[s.b,-1]]){
    if(!n.signal||n.x!==-72||n.z< -486||n.z> -129)continue
    for(let side of both){
      // At Newbold Terrace two corners extend into the other road.
      // Require a full 2 m by 0.8 m landing on the pavement.
      const u=side*(s.w*.5+.587),v=k*(s.l*.5-n.trim-1.015)
      if(both.some(i=>both.some(j=>{
        const q=world.point(s,u+i*.4,v+j)
        return world.nearestRoad(q.x,q.z,false).gap<.16
      })))continue
      const p=world.point(s,u,v)
      feature(p.x,p.z,s.yaw,1.3,tactile)
    }
  }
}
// Contact plate and indicator bezel on the existing signal posts.
for(const f of world.fixtures){
  if(f.node.x!==-72||f.node.z< -486||f.node.z> -129)continue
  feature(f.x,f.z,f.yaw,2,lod=>{
    if(lod)return
    C(0,.137,0,.189,.283,.189,iron,'metal')
    C(0,.324,0,.144,.064,.144,iron,'metal')
    B(0,1.021,.099,.181,.332,.016,ink)
    B(0,1.134,.111,.149,.057,.011,0x472c1a)
    B(0,1.054,.111,.13,.022,.01,ivory)
    C(0,.959,.118,.105,.031,.105,steel,'metal',0,H)
    C(0,.959,.137,.071,.018,.071,ink,'metal',0,H)
    C(0,.812,0,.032,.051,.032,iron,'metal')
  })
}
})()
