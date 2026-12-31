/* Mill Weir • West Campus • See LAKES.md for bearings, dates and compression.
   Run before registering halls so the thresholds, pins and walls move together. */
(() => {
'use strict'
const A=atlas,{PI,sin,cos,atan2,hypot}=Math
const {box:B,cyl:C,sign:L,push:T,pop:P}=G
const find=(name,which=0)=>A.buildings.filter(b=>b.name===name)[which]
function move(b,x,z,w,d,h,yaw=0){
  return Object.assign(b,{x,z,w,d,h,yaw})
}
function wing(source,seed,...p){
  A.buildings.push(move({...source,seed},...p))
}
const rad=move(find('Radcliffe'),-1261,-4350,52,21,10,-.19)
const slate=move(find('The Slate'),-1366,-4411.6,40,21,6)
const scarman=move(find('Scarman'),-1419,-4617,63,29,10,PI-.27)
move(find('Heronbank'),-1408,-4346,41,17,10,-PI/4)
move(find('Heronbank',1),-1445,-4309,44,17,10,-PI/4)
wing(scarman,3321,-1471,-4595,33,18,10,PI-.72)
wing(rad,3322,-1303,-4358,29,14,10,1.01)
wing(find('Lakeside'),3323,-1459,-4469,43,17,9,-.27)
wing(find('Lakeside'),3324,-1510,-4426,44,17,9,PI/4)
wing(find('Lakeside'),3325,-1544,-4388,42,17,9,PI/4)

// Long tapered water with a bulb directly north of the glazed conference hall.
// The bank belongs to the same polygon for the renderer, map and collision.
const lake=A.water.find(p=>p.name==='Lakeside')
lake.points=[
  [-1346,-4444],[-1350,-4449],[-1361,-4451],[-1375,-4450],[-1385,-4449],[-1399,-4445],
  [-1410,-4437],[-1426,-4429],[-1439,-4417],[-1455,-4401],[-1467,-4388],
  [-1486,-4363],[-1500,-4350],[-1516,-4334],[-1525,-4322],[-1527,-4314],
  [-1523,-4309],[-1516,-4309],[-1502,-4316],[-1489,-4327],[-1471,-4345],
  [-1450,-4364],[-1440,-4370],[-1428,-4384],[-1416,-4401],[-1400,-4416],
  [-1386,-4423],[-1371,-4424],[-1355,-4424],[-1349,-4427],[-1346,-4433]
]
const west=A.roads.find(r=>r.name==='Lakeside Walk'&&r.points[0][0]<0)
west.points=[[-1230,-4383],[-1310,-4383],[-1331,-4391],[-1366,-4397],[-1394,-4391],[-1423.5,-4361.5],[-1442,-4343],[-1460.5,-4324.5],[-1480,-4305],[-1501,-4296],[-1530,-4298],[-1541,-4314],[-1536,-4333],[-1495,-4372],[-1459,-4420],[-1435,-4450],[-1490,-4447],[-1478,-4513]]
const path=(name,points,width=3)=>A.roads.push({name,points,width,kind:'path'})
A.roads.find(r=>r.name==='Heron Walk').points=[[-1353,-4272],[-1390,-4291],[-1442,-4343]]
path('Heronbank',[[-1423.5,-4361.5],[-1416,-4354]],2.4)
path('Heronbank',[[-1460.5,-4324.5],[-1453,-4317]],2.4)
path('Lakeside terrace',[[-1435,-4450],[-1394,-4452],[-1365,-4453],[-1353,-4457],[-1335,-4451],[-1331,-4391]])
path('Lakeside reception',[[-1435,-4450],[-1422,-4453],[-1422,-4479],[-1414,-4497]])

Object.assign(A.pois.find(p=>p.name==='Campus lakes'),{x:-1394,z:-4452,yaw:PI-.85})
// Broad glulam overhang and continuous glazing seen from the water.
// Keep the balustrade, columns and terrace within the plot's solid edge.
const iron=0x28333d, zinc=0x7f8787, trim=0xc9975a, honey=0xb17a43,
      white=0xe6e1d8, night=0x172025, sides=[-1,1]
const previouslyBuilt=window.building
window.building=(b,lod)=>{
  if(b.name==='Lakeside'||b.name==='Heronbank'){
    // The view from a room across the water lasts beyond the close LOD.
    // Window bands make a hall read as an office. Keep its bedroom bays.
    previouslyBuilt(b,lod===1?0:lod)
    if(lod===2)return
    T(b.x,0,b.z,b.yaw)
    const n=Math.round(b.w/2.98)
    for(let s of sides){
      const x=s*(b.w*.5+.059)
      B(x,b.h*.5,0,.144,b.h,4.359,0xe1d6bc,'stone')
      B(x+s*.081,b.h*.51,0,.102,b.h*.911,3.71,0x526675,'glass')
      for(let j=-1;j<=1;j++)B(x+s*.151,b.h*.51,1.28*j,.067,b.h*.912,.098,white,'metal')
      for(let j=1;j<6;j++)B(x+s*.154,b.h*j/6,0,.084,.113,3.873,white,'metal')
      if(lod===1)continue
      for(let j=0;j<3;j++){
        for(let i=0;i<n;i++){
          const u=(i+.5)*b.w/n-b.w/2
          if(s===-1&&j===0&&Math.abs(u)<3.6)continue
          B(u,(j+.254)*b.h/3,s*(b.d/2+.156),b.w/n*.633,.079,.17,white,'stone')
        }
      }
    }
    P()
    return
  }
  if(b!==slate)return previouslyBuilt(b,lod)
  T(b.x,0,b.z,b.yaw)
  B(0,.19,0,40,.53,21,iron,'metal')
  B(0,2.85,.88,39.63,4.84,18.98,0x475862,'darkglass')
  B(0,5.93,-.97,41.91,.32,23.13,iron,'metal')
  B(0,6.104,-.96,42.04,.066,23.24,zinc,'metal')
  B(0,5.11,-.98,40.8,.19,21.48,trim,'wood')
  B(0,.467,0,40,.052,20.98,honey,'wood')
  for(let i=-5;i<=5;i++){
    const u=i*3.934
    B(u,2.82,-8.79,.222,4.88,.34,trim,'wood')
    B(u,5.421,-1.02,.245,.647,22.91,trim,'wood')
    if(lod<2){
      B(u,2.86,-9.868,.229,4.914,.246,night,'metal')
      B(u,.914,-10.389,.061,.881,.064,zinc,'metal')
      if(i<5){
        B(u+1.967,2.75,-8.668,3.57,4.51,.081,[0x526976,0x68828c,0x536571][(i+5)%3],'glass')
        B(u+1.967,2.78,-8.766,.061,4.62,.066,iron,'metal')
        B(u+1.967,5.408,-10.89,3.907,.356,.155,honey,'wood')
        if(!lod){
          for(const k of sides){
            B(u+1.966+k*.981,5.43,-10.22,3.41,.329,.155,trim,'wood',k*.832)
            B(u+1.966+k*.981,.902,-10.38,.042,.808,.051,zinc,'metal')
          }
          B(u+1.967,4.98,-10.03,.78,.063,.188,0xffdf99,'lit')
        }
      }
    }
  }
  if(lod<2){
    for(let i=0;i<5;i++)B(0,.645+i*.184,-10.389,39.42,.033,.041,zinc,'metal')
    B(0,1.436,-10.39,39.52,.081,.095,trim,'wood')
    B(0,4.42,-8.765,39.29,.158,.136,iron,'metal')
    B(0,.622,-8.761,39.29,.235,.169,iron,'metal')
    for(const k of sides){
      B(11.45*k,2.718,10.383,16.39,4.517,.161,0x885f47,'wood')
      B(1.474*k,1.999,10.427,2.718,3.26,.08,0x637d88,'glass')
      B(.193*k,1.64,10.524,.058,.981,.061,white,'metal')
      for(let j=-4;j<=4;j++){
        B(k*19.826,2.78,1.151+j*2.228,.201,4.686,.113,iron,'metal')
        B(11.45*k+j*1.783,2.718,10.499,.186,4.641,.149,honey,'wood')
      }
    }
    B(0,4.31,10.477,7.341,1.1,.162,night,'metal')
    L(0,4.33,10.584,5.98,.88,'T H E    S L A T E',night,white,PI)
    for(let i=0;i<3;i++)B(0,.059+i*.164,11.203-i*.319,7.4,.157,.338,zinc,'stone')
  }
  P()
}

// Low basin aerator. The water shader breaks each parabolic fan into droplets.
function jets(x,z,lod){
  T(x,0,z,0)
  C(0,.023,0,.733,.125,.733,iron,'metal')
  const strands=[28,17,9][lod],steps=[11,7,4][lod]
  for(let j=0;j<strands;j++){
    const a=j*2.39996,r=.41+j/strands*3.39,h=4.44-j/strands*3+.314*sin(a*.78)
    const point=(i,sign)=>{
      const t=i/steps,w=sign*(.039+.167*t)
      return [r*t*cos(a)+w*sin(a)+t*t*.352,.089+4*t*(1-t)*h,r*t*sin(a)-w*cos(a)]
    }
    for(let i=0;i<steps;i++){
      const a=point(i,-1),b=point(i+1,-1),c=point(i+1,1),d=point(i,1)
      G.tri(a,b,c,0xc1d7de,'water');G.tri(a,c,d,0xe7ecff,'water')
    }
  }
  P()
}
function bench(x,z,yaw,floor=0){
  if(!world.furniture('lake seat',x,z,2.231,.62,yaw))return
  world.feature(x,z,2,lod=>{
    if(lod===2)return
    T(x,floor,z,yaw)
    for(let s of sides){
      B(.834*s,.206,0,.111,.438,.513,iron,'metal')
      B(.834*s,.653,.247,.071,.638,.073,iron,'metal',0,.126)
    }
    for(let i=0;i<4;i++)B(0,.479,.167-i*.137,2.226,.073,.124,honey,'wood')
    for(let i=0;i<3;i++)B(0,.621+i*.131,.204+i*.018,2.219,.115,.053,trim,'wood',0,.126)
    P()
  })
}
// The crossing and viewing platform borrow the collision surface of their
// path. Follow the endpoints of the entire path even if it has a midpoint.
function deck(name,pier){
  const r=A.roads.find(s=>s.name===name)
  if(!r)return
  const [x0,z0]=r.points[0],[x1,z1]=r.points[r.points.length-1]
  const x=(x0+x1)/2,z=(z0+z1)/2,w=r.width,d=hypot(x1-x0,z1-z0)
  const yaw=atan2(x0-x1,z1-z0),rails=[]
  function railing(u,v,angle,l){
    const X=x+u*cos(yaw)-v*sin(yaw),Z=z+u*sin(yaw)+v*cos(yaw)
    if(world.furniture('lake handrail',X,Z,.139,l,yaw+angle))rails.push([u,v,angle,l])
  }
  const length=d+(pier?2.36:.72)
  // Leave a fan of turning space where three paths meet at the approach.
  for(const k of sides)railing(k*(w/2-.16),pier?2.93:0,0,pier?d-4.35:d-2.45)
  if(pier){
    railing(0,d/2+1.059,PI/2,w-.51)
    for(const side of sides){
      const u=side*(w/2-2.18),v=2.7
      bench(x+u*cos(yaw)-v*sin(yaw),z+u*sin(yaw)+v*cos(yaw),yaw+PI+side*.41,.111)
    }
  }
  world.feature(x,z,hypot(w,d)/2+1,lod=>{
    T(x,0,z,yaw)
    B(0,-.051,0,w+.054,.195,length+.022,0x4d4237,'wood')
    if(lod===2)B(0,.057,0,w,.031,length+.012,0x986d45,'wood')
    else{
      const n=Math.ceil(length/.241),span=length/n
      for(let j=0;j<n;j++)B(0,.062,(j+.5-n/2)*span,w,.029,span-.014,
        [0x8e6b4b,0x916745,0x977151,0x86603f,0x94704a][j%5],'wood')
    }
    for(const [u,v,angle,l] of rails){
      T(u,0,v,angle)
      const bays=Math.ceil(l/1.83)
      B(0,1.113,0,.123,.083,l,honey,'wood')
      B(0,.223,0,.061,.111,l,0x6b513c,'wood')
      for(let j=0;j<=bays;j++){
        const q=(j/bays-.5)*l
        B(0,.614,q,.124,1.089,.116,0x866340,'wood')
        if(!lod)B(0,.128,q,.143,.179,.134,iron,'metal')
      }
      if(lod<2)for(let j=0;j<4;j++)B(0,.411+j*.168,0,.031,.025,l,zinc,'metal')
      if(pier&&angle!==0&&lod!==2){
        // Lifebuoy fixed inside the end rail. The front faces the approach.
        T(-.121,0,-l*.31,-PI/2)
        B(0,.907,.004,.11,1.724,.103,iron,'metal')
        B(0,1.164,-.058,.961,1.182,.076,0xe5ded3,'metal')
        L(0,1.607,-.102,.86,.188,'RESCUE  POINT',0xa92e1c,white)
        for(let i=0;i<20;i++){
          const a=PI*i*.1
          B(.326*cos(a),1.053+.326*sin(a),-.155,.133,.113,.136,i%5===0?white:0xf45312,'plain',0,0,a)
        }
        P()
      }
      P()
    }
    P()
  })
}
A.lakes=()=>{
  const p=A.fit?.p
  const [x,z]=p?p(470,829):[-1386,-4434]
  world.feature(x,z,6,lod=>jets(x,z,lod))
  const seats=p?[[...p(430,834),PI-.42],[...p(360,933),PI-.83],[...p(325,972),-.67],[...p(313,1010),-.35]]:
    [[-1387,-4449.4,PI-.39],[-1402,-4448.8,PI-.6],[-1473,-4362,PI-.8],[-1411,-4378,-.88]]
  for(const args of seats)bench(...args)
  deck('Heron footbridge',false)
  deck('Lake jetty',true)
  // Low path lights trace the first dark bend back to campus.
  const lamps=p?[[427,836],[404,866],[359,920],[378,939],[356,961],[344,980],[310,1014]].map(q=>p(...q)):
    [[-1412,-4454],[-1380,-4455],[-1334,-4430],[-1335,-4395],[-1408,-4382],[-1434,-4347],[-1464,-4325]]
  for(const [x,z] of lamps){
    if(!world.furniture('lake light',x,z,.163,.163))continue
    world.lights.push([x,.764,z,.72])
    world.feature(x,z,1,lod=>{
      if(lod===2)return
      C(x,.416,z,.162,.936,.162,iron,'metal')
      C(x,.758,z,.178,.136,.178,0xffd493,'lit')
    })
  }
}
})()
