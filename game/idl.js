// IDL • an open research afternoon. The atrium borrows the palette of the
// 2008 building. The Coventry demonstrator and its timetable are fiction.
;(()=>{
'use strict'
const a=rooms.all.find(r=>r.name==='International Digital Laboratory')
if(!a)return
const {PI,sin,cos,hypot,atan2,max,min}=Math,H=PI/2,both=[-1,1]
const {box:B,cyl:C,cone:K,ball:E,push:T,pop:P,shadow:D,sign:L}=G
const ink=0x162530,night=0x102339,river=0x235777,cyan=0x5ce7f4,blue=0x2e8bcb,
  mint=0x55fab2,paper=0xf6f6eb,silver=0xafb9bf,steel=0x70777a,slate=0x36404b,glass=0x809ba0,
  amber=0xfbbd4b,poppy=0xb91d27,orange=0xd85a1c,lime=0x91b932,oak=0xbf8752
const blocks=a.blocks=[],lights=a.lights=[]
const block=(...item)=>blocks.push(item)
function beam(x,y,z,X,Y,Z,r,c,m='metal'){
  const q=hypot(x-X,z-Z)
  C((x+X)/2,(y+Y)/2,(z+Z)/2,r,hypot(q,y-Y),r,c,m,atan2(x-X,Z-z),atan2(q,Y-y))
}
function tree(x,z){
  T(x,0,z)
  C(0,.338,0,.55,.424,.55,paper)
  C(0,.563,0,.562,.043,.562,silver,'metal')
  C(0,.59,0,.489,.02,.489,0x41362c)
  for(let i=0;i<4;i++){
    const X=.151*cos(4*i),Z=.152*sin(4*i),Y=1.69+i*.175
    beam(0,.57,0,X,Y,Z,.043,0x755132,'wood')
    for(let j=0;j<8;j++){
      const ang=.785*j+i
      E(X-.195*sin(ang),Y-.063*j,Z+.195*cos(ang),.166,.059,.538,[0x507136,0x48612b,0x778d47,0x506237][j%4],'cloth',ang,.36+.091*j)
    }
  }
  D(0,.137,0,1.27,1.24)
  P()
}
function armchair(x,z,yaw,c){
  T(x,0,z,yaw)
  for(const k of both){
    B(k*.384,.58,.012,.153,.604,.88,c,'cloth')
    B(k*.365,.862,.016,.178,.08,.854,c,'cloth')
    for(const j of both)C(k*.35,.217,j*.318,.059,.17,.059,steel,'metal')
  }
  B(0,.395,0,.864,.212,.83,c,'cloth')
  B(0,.55,-.082,.629,.175,.696,c,'cloth')
  B(0,.737,.334,.718,.733,.207,c,'cloth',0,.124)
  B(0,.831,.212,.604,.549,.125,c,'cloth',0,.124)
  D(0,.136,0,1.69,1.51)
  P()
}
function meeting(x,z,c){
  C(x,.599,z,.941,.066,.941,paper)
  C(x,.382,z,.092,.412,.092,silver,'metal')
  C(x,.163,z,.59,.062,.59,steel,'metal')
  D(x,.136,z,1.47,1.22)
  for(const k of both){
    armchair(x+.086*k,z+1.156*k,k===1?.273:3.33,c)
    C(x+.17*k,.719,z-.14*k,.103,.171,.103,k===1?paper:slate)
    C(x+.17*k,.812,z-.14*k,.114,.017,.114,k===1?ink:paper)
  }
  B(x-.09,.641,z-.093,.245,.011,.286,0xcde1ea,'plain',.435)
  B(x+.021,.656,z-.084,.017,.012,.203,ink,'plain',.76)
}
function strip(x,y,z,w,depth){
  B(x,y,z,w,.127,depth,steel,'metal')
  B(x,y-.067,z,w-.073,.034,depth-.057,0xeaf9ff,'lit')
}
function door(x,z,yaw){
  T(x,0,z,yaw)
  B(0,1.617,0,2.62,3.18,.077,slate)
  for(const k of both){
    B(k*.644,1.52,-.063,1.21,2.715,.084,glass,'darkglass')
    B(k*.644,1.289,-.119,1.227,.102,.029,paper)
    C(k*.156,1.325,-.175,.044,.791,.044,silver,'metal')
    for(const h of [1.01,1.64])B(k*.156,h,-.143,.035,.035,.092,silver,'metal')
  }
  P()
}
const edge=3.92, foot=2.665, landing=11.155, rise=4.274, tread=(landing-foot)/24
function galleryHeight(z){
  return .126+rise*min(1,max(0,(z-foot)/(landing-foot)))
}
function flight(){
  // The stair and gallery share a single footprint. There’s no public
  // passage beneath the flight, so cameras and walkers can use the same floor.
  B(-5.96,4.217,(landing+19)/2,4.08,.366,19-landing,0xd1d3cd,'stone')
  B(-7.158,4.217,landing/2,1.684,.366,landing,0xd1d3cd,'stone')
  B(-5.946,4.217,.701,4.141,.366,1.402,0xd1d3cd,'stone')
  B(-4.035,4.217,(landing+19)/2,.221,.211,19-landing,silver,'metal')
  B(-5.12,4.217,1.374,2.465,.211,.151,silver,'metal')
  for(let i=0;i<24;i++){
    const y=.126+rise*(i+1)/24,z=foot+(i+.5)*tread
    B(-5.119,(y+.126)/2,z,2.397,y-.126,tread+.002,0x8a9292,'metal')
    B(-5.119,y-.034,z,2.417,.069,tread+.003,0xb6b4aa,'stone')
    B(-5.119,y+.004,z-tread*.435,2.409,.012,.044,paper)
    if(i%4===0){
      B(-3.891,y-.104,z,.041,.158,.199,0xffdf9b,'lit')
      B(-3.921,y+.419,z,.066,1.086,.061,silver,'metal')
    }
  }
  const along=(x,dy,r,c)=>beam(x,.126+dy,foot,x,4.4+dy,landing,r,c)
  for(const x of [-6.229,-3.921]){
    along(x,1.037,.076,silver)
    along(x,.826,.033,silver)
  }
  for(let i=0;i<3;i++)along(-3.921,.218+.173*i,.024,steel)
  B(-3.923,4.584,(landing+19)/2,.072,.311,19-landing,glass,'darkglass')
  for(let i=0;i<7;i++)B(-3.923,4.881,landing+i*1.295,.059,.947,.062,silver,'metal')
  for(const h of [4.814,5.326])beam(-3.923,h,landing,-3.923,h,19,h===5.326?.064:.027,silver)
  B(-6.328,4.855,(landing+1.419)/2,.082,1.067,landing-1.419,glass,'darkglass')
  T(0,rise,0)
  meeting(-6.824,14.226,poppy)
  tree(-7.003,17.24)
  armchair(-5.566,17.923,.559,poppy)
  B(-7.154,.889,11.093,1.608,1.542,.089,paper,'stone')
  B(-6.354,2.814,18.894,2.756,1.331,.121,ink)
  B(-6.354,2.815,18.808,2.638,1.228,.068,0x517080,'cloth')
  for(let j=0;j<7;j++){
    const x=-7.435+.354*j,y=2.817+.116*cos(j*6.21+1.49*j)
    T(x,y,18.757,0,0,.09*sin(j*2.5))
    B(0,0,0,.31,.525,.009,[0xf4cb9a,paper,0x80cbe4][j%3])
    B(0,.172,-.014,.241,.109,.016,j===3?orange:river)
    for(let i=0;i<5;i++)B(.014,.062-i*.056,-.012,.198,.013,.012,ink)
    E(0,.234,-.027,.031,.031,.031,poppy)
    P()
  }
  P()
}
function atrium(){
  // White purlins rise to the north lights. The deep gallery on one side
  // and slim first-floor walk opposite leave the model in a shaft of light.
  B(0,.019,9.5,16.1,.214,19.1,0xb1b3b1,'stone')
  for(let j=1;j<19;j++)B(0,.127,j,16,.003,.009,0x898c8c)
  for(let i=-7;i<=7;i++)B(i,.127,9.5,.008,.002,19,0x949497)
  B(0,5.27,-.09,16.08,10.54,.184,paper)
  B(0,5.27,19.09,16.08,10.54,.184,paper)
  door(0,.031,PI)
  L(0,3.046,.089,1.29,.298,'EXIT    ↑',0x226448,paper,PI)
  for(const k of both){
    const edge=k<0?3.92:4.85,length=8-edge,xc=k*(edge+length/2)
    B(k*8.046,5.3,9.5,.104,10.61,19.15,paper)
    B(xc,8.34,9.5,length+.23,.286,19,paper)
    if(k>0){
      B(xc,4.217,9.5,length,.366,19,0xd1d3cd,'stone')
      B(k*edge,4.244,9.5,.085,.19,19,silver,'metal')
      B(k*edge,4.779,9.5,.035,.696,19,glass,'darkglass')
      beam(k*edge,5.42,0,k*edge,5.42,19,.084,silver)
      for(let i=0;i<13;i++){
        const z=.125+i*1.562
        B(k*edge,4.912,z,.056,1.04,.061,silver,'metal')
        B(k*(edge+.098),4.734,z,.082,.674,.052,steel)
      }
    }
    for(let i=0;i<6;i++){
      const z=1.58+i*3.17
      for(let j=0;j<2;j++){
        const y=2.173+j*4.11
        B(k*7.958,y,z,.081,3.55,3.12,slate,'metal')
        B(k*7.894,y,z,.064,3.31,2.984,glass,'darkglass')
        B(k*7.835,y+.86,z,.106,.069,3.04,silver,'metal')
        B(k*7.832,y,z,.109,3.41,.063,silver,'metal')
        B(k*7.75,y-1.656,z,.358,.078,3.1,paper)
        if(k>0||j===1||z>landing)strip(xc,y+1.804,z,.338,2.51)
      }
      if(i%2===0&&k>0)C(k*(edge+.352),4.186,z,.32,8.2,.32,0xd1d2c8,'stone')
      B(k*6.83,1.174,z,.062,.083,3.16,0xccd4d5,'metal')
      B(k*6.83,2.041,z,.063,3.98,.069,slate,'metal')
    }
    B(k*7.1,1.359,9.5,1.56,2.459,19,0x3c505c,'darkglass')
    B(k*6.299,2.715,9.5,.104,.232,19,steel,'metal')
    for(let i=0;i<14;i++){
      const z=.68+i*1.35
      B(k*6.294,1.424,z,.09,2.53,.074,slate,'metal')
      for(let j=0;j<7;j++)C(k*6.24,1.363,z+.174*j,.07,.011,.07,0xe3e3dd,'plain',0,0,H)
    }
    B(k*6.296,.221,9.5,.074,.184,19,slate)
    B(k*4.754,9.32,9.5,.147,2.36,19,paper,'metal')
    B(k*6.411,9.385,9.5,3.244,2.38,19,k>0?0xc8d1d0:paper)
    for(let i=0;i<4;i++)B(k*2.27,8.502+k*.227,i*4.77+2.32,.046,1.391+k*.454,.046,silver)
    B(k*2.27,7.786,9.5,.146,.108,19,steel)
    for(let i=0;i<6;i++)strip(k*2.27,7.697,1.611+i*3.16,.171,2.65)
    for(let j=0;j<2;j++){
      const y=2.244+j*4.58
      B(k*4.488,y,.036,5.75,3.61,.065,slate)
      B(k*4.488,y,.078,5.53,3.386,.048,glass,'darkglass')
      for(let i=0;i<4;i++)B(k*(2.75+i*1.149),y,.137,.052,3.408,.06,silver)
    }
  }
  B(0,9.45,9.5,9.81,.17,19.04,0xc8e9fb,'lit',0,0,.197)
  for(let i=-4;i<=4;i++)B(i,9.32+i*.2,9.5,.091,.192,19,paper,'metal')
  for(let i=0;i<7;i++){
    const z=.115+i*3.123
    B(0,9.126,z,9.874,.411,.196,paper,'metal',0,0,.197)
    beam(-4.61,8.19,z,4.634,8.19,z,.096,silver)
    for(let j=-2;j<3;j++){
      const x=1.74*j
      beam(x-.87,8.19,z,x,9.18+x*.2,z,.079,paper)
      beam(x,9.18+x*.2,z,x+.87,8.19,z,.079,paper)
    }
  }
  // Orange service core, cross-gallery and red lounge chairs visible from below.
  B(5.592,4.189,14.695,1.48,8.16,8.604,orange)
  B(4.777,4.188,14.695,.16,8.155,8.608,orange)
  B(3.539,6.329,18.667,2.681,3.889,.692,orange)
  B(0,4.204,17.28,10,.38,3.44,0xc9cece,'stone')
  B(.37,4.596,15.57,8.59,.331,.043,glass,'darkglass')
  beam(-3.94,5.427,15.57,4.73,5.427,15.57,.079,silver)
  for(let j=0;j<=6;j++)B(-3.935+j*1.43,4.926,15.55,.071,1.03,.062,silver)
  T(0,4.274,0)
  tree(1.849,17.77)
  armchair(.16,16.406,0,poppy)
  armchair(-1.042,16.406,.174,poppy)
  P()
  B(3.492,6.468,18.206,2.474,.494,.084,night)
  L(3.492,6.476,18.157,2.378,.403,'Student Office',night,paper)
  B(5.887,1.439,10.294,1.083,2.618,.129,slate)
  B(5.887,1.44,10.198,.981,2.558,.087,oak,'wood')
  B(5.874,1.814,10.139,.236,.914,.065,glass,'darkglass')
  B(5.537,1.251,10.098,.201,.071,.078,silver,'metal')
  L(5.61,3.176,10.377,1.365,.408,'IDL',orange,paper)
  for(let j=0;j<4;j++){
    const x=-2.8+j*1.386
    B(x,6.071,18.88,1.326,3.25,.148,slate)
    B(x,6.071,18.768,1.211,3.14,.114,0x758f9c,'darkglass')
    B(x,6.972,18.657,1.245,.062,.178,silver)
  }
}
const meetings=[[4.366,4.667,lime]]
const plants=[[5.55,2.624],[4.212,17.12],[-3.32,17.956]]
const students=[[-2.926,6.18,725,1.232],[-2.124,6.718,726,-1.742],[3.933,11.85,88,-1.386],[-2.689,15.264,109,.24]]
for(const k of both){
  const wallEnd=k<0?landing:19
  block(k*7.149,wallEnd/2,1.785,wallEnd)
  if(k>0)for(let i=0;i<3;i++)block(5.202,1.58+6.34*i,.316,.316)
}
block(-3.923,(foot+19)/2,.101,19-foot)
block(-7.891,(landing+19)/2,.236,19-landing)
block(-6.824,14.226,1.181,3.381)
block(-7.003,17.24,.59,.59)
block(-5.566,17.923,.951,.884,.559)
block(5.551,14.635,1.716,8.937)
for(const [x,z] of meetings)block(x,z,1.191,3.383)
for(const [x,z] of plants)block(x,z,.585,.585)
for(const [x,z] of students)block(x,z,.469,.424)
block(0,18.723,6.94,.605)
for(const s of both)for(const z of [2.877,7.945,12.365,16.815])
  lights.push([s*2.926,3.813,z,1.128])
lights.push([0,4.517,11.296,.919],[0,5.683,17.561,.769],[4.098,5.888,12.417,.578],[-3.62,6.71,6.662,.775])

// Use the installed world once it is fully populated, so the two maps stay
// together when a street or shop moves. T rotates north to the far edge.
const scale=.0043,centre=12.51,top=.968,roadZ=-6065
const east=x=>(x-1400)*scale,south=z=>(z+5940)*scale
// Follow distance along the existing A4053 rather than jumping from one
// junction to the next in equal time. Both streams run on the left.
const ring=atlas.roads.find(r=>r.name==='A4053 • Ring Road').points
let circuit=0
const arcs=ring.slice(1).map(([X,Z],i)=>{
  const [x,z]=ring[i],s=circuit
  circuit+=hypot(X-x,Z-z)
  return {x,z,dx:X-x,dz:Z-z,s,end:circuit,angle:atan2(Z-z,X-x)}
})
const onBoard=([x,z])=>Math.abs(east(x))<2.31&&Math.abs(south(z))<1.86
block(0,centre,4.98,4.041)
function bench(){
  T(0,0,centre)
  B(0,.258,0,4.47,.241,3.541,ink,'metal')
  B(0,.584,0,4.72,.539,3.851,river,'metal')
  B(0,.791,0,4.814,.038,3.94,cyan,'lit')
  B(0,.879,0,4.934,.137,4.021,ink,'metal')
  B(0,.949,0,4.83,.038,3.919,night,'plain')
  D(0,.134,0,6.284,5.292)
  L(0,.586,-1.94,2.839,.307,'COVENTRY   /   1 : 233',river,paper)
  for(const k of both){
    B(k*2.392,.976,0,.024,.019,3.817,blue,'lit')
    B(0,.976,k*1.913,4.781,.019,.023,blue,'lit')
  }
  for(let j=-9;j<=9;j++)B(j*.25,.969,0,.003,.003,3.821,river)
  for(let j=-7;j<=7;j++)B(0,.969,j*.25,4.81,.003,.003,river)
  P()
  T(0,top,centre,PI)
  for(const r of atlas.roads){
    const ring=r.name.includes('Ring Road'),width=ring?.076:.028
    for(let j=1;j<r.points.length;j++){
      const A=r.points[j-1],B1=r.points[j]
      if(!onBoard(A)||!onBoard(B1))continue
      const dx=B1[0]-A[0],dz=B1[1]-A[1],d=hypot(dx,dz)*scale
      const x=east((A[0]+B1[0])/2),z=south((A[1]+B1[1])/2)
      const main=A[1]===roadZ&&B1[1]===roadZ&&A[0]>=1205&&B1[0]<=1596
      B(x,ring?.016:main?.019:.01,z,d+.009,.013,width,main?amber:ring?blue:r.kind==='path'?0x297471:0x426a97,ring||main?'lit':'plain',atan2(dz,dx))
      if(ring)B(x,.024,z,d+.01,.009,.006,cyan,'lit',atan2(dz,dx))
    }
  }
  for(const b of atlas.buildings){
    if(!onBoard([b.x,b.z])||!(b.w>=3&&b.d>=3&&b.h>=3))continue
    const x=east(b.x),z=south(b.z),h=b.h*.0069,w=b.w*scale,d=b.d*scale
    if(Math.abs(x)+w*.5>2.311||Math.abs(z)+d*.5>1.857)continue
    T(x,.011,z,b.yaw)
    const historic=['cathedral','trinity','ruins'].includes(b.type)
    B(0,h*.5,0,w,h,d,historic?amber:b.name?cyan:b.type==='office'?0x3884a3:0x5a91ad,'metal')
    B(0,h+.003,0,w,.006,d,historic?0xfeb740:b.name?cyan:0x86cee9,'lit')
    if(b.type==='trinity'||b.type==='ruins'){
      const ht=b.type==='trinity'?.377:.473
      B(0,h+.088,-d*.31,.063,.179,.063,0xe99135)
      K(0,h+.157+ht*.5,-d*.31,.087,ht,.088,0xffd589,'lit')
    }else if(b.type==='cathedral'){
      for(let j=0;j<6;j++)B(0,h+.015,-d*.414+j*.166*d,w+.023,.017,d*.055,paper,'lit')
      C(0,h+.134,d*.371,.014,.281,.014,amber,'lit')
      C(0,h+.268,d*.371,.063,.02,.063,cyan,'lit')
    }
    P()
  }
  P()
}
function wallScreen(){
  T(0,0,18.63)
  B(0,2.049,0,7.225,3.929,.281,slate,'metal')
  B(0,2.256,-.158,7.044,3.353,.083,night,'lit')
  L(0,3.576,-.225,5.239,.342,'WMG    /    CITY IN MOTION',night,paper)
  L(0,3.167,-.225,3.471,.289,'11     POOL MEADOW',night,cyan)
  const rand=G.rand(342)
  // A second view reads as a cut-paper skyline from the entrance.
  for(let j=0;j<38;j++){
    const x=(j-18.5)*.177,h=.112+rand()*.319
    B(x,1.966+h*.5,-.214,.18,h,.014,j%2?0x2c6991:0x30668a,'lit')
    if(j%4===0)for(let k of both)B(x+k*.042,1.983+h*.5,-.228,.031,h*.802,.008,0x7ab4c7,'lit')
  }
  for(const [x,h] of [[-1.786,.64],[-.48,.85],[.174,.787]]){
    B(x,2.073,-.246,.23,.461,.019,cyan,'lit')
    for(const k of both)B(x+.054*k,2.188,-.263,.049,.117,.01,river,'lit')
    K(x,2.291+h*.416,-.248,.197,h*.832,.071,cyan,'lit')
  }
  for(const s of both){
    B(s*3.07,1.378,-.228,.019,.53,.017,blue,'lit')
    B(0,1.381+s*.148,-.222,6.143,.018,.022,blue,'lit')
    L(s*2.29,.865,-.219,1.824,.247,s===1?'CORPORATION ST':'FAIRFAX ST',night,paper)
  }
  for(let i=-12;i<=12;i++)B(i*.233,1.378,-.218,.103,.022,.022,0x7cc8ed,'lit')
  P()
}
function consoleStand(){
  T(2.32,0,10.248)
  B(0,.22,0,.707,.172,.571,slate,'metal')
  B(0,.757,0,.211,.984,.249,steel,'metal')
  B(0,1.281,0,.72,.394,.107,slate,'metal',0,.3)
  T(0,1.281,0,0,.3)
  B(0,0,-.065,.669,.354,.043,river,'lit')
  L(0,.071,-.094,.597,.112,'GREEN WAVE',river,paper)
  for(let i=0;i<3;i++)B((i-1)*.19,-.077,-.09,.148,.081,.016,[0xf37f44,mint,cyan][i],'lit')
  P()
  D(0,.135,0,1.287,1.217)
  P()
  // Improvised projector levelling. A handful of bright paper vouchers
  // underneath the nearer feet belong to the existing campus-reel story.
  T(-2.998,.045,12.408,-.424)
  for(const s of both){
    for(const k of both)C(s*.293,.574,k*.442,.056,.714,.06,steel,'metal')
    B(0,s*.347+.58,0,.667,.062,.995,slate,'metal')
  }
  for(let i=0;i<13;i++)B(0,.967+i*.004,.21,.336,.005,.156,[amber,cyan,paper][i%3],'plain',i*.037)
  B(0,1.075,0,.492,.185,.593,paper,'plain',0,-.1)
  C(0,1.095,.293,.156,.082,.156,ink,'metal',0,H)
  C(0,1.095,.343,.118,.017,.118,cyan,'lit',0,H)
  for(let j=0;j<9;j++)B(.249,1.061,-.221+j*.038,.014,.081,.011,slate)
  P()
}
block(2.32,10.248,.73,.57)
block(-2.998,12.408,.674,.999,-.424)
function details(){
  // The route sign doubles as a sightline to the landing. An exposed
  // stringer follows the same rise as the 24 treads.
  const slope=atan2(rise,landing-foot)
  B(-3.889,2.113,(foot+landing)/2,.106,.244,hypot(landing-foot,rise),silver,'metal',0,-slope)
  B(-3.889,2.041,(foot+landing)/2,.117,.063,hypot(landing-foot,rise),ink,'metal',0,-slope)
  L(-3.866,1.912,8.791,2.53,.361,'GALLERY    →',ink,paper,H)
  B(-3.909,1.912,8.791,.072,.373,2.561,ink)
  // A conference poster and visitor passes on the orange service core.
  T(4.655,0,13.5,-H)
  B(0,2.125,0,1.91,2.447,.07,slate,'metal')
  B(0,2.132,-.052,1.829,2.361,.039,paper)
  L(0,3.054,-.083,1.594,.253,'WMG    /    2018',paper,night)
  for(let i=0;i<18;i++){
    const t=i*.43,x=.493*cos(t),y=2.248+.486*sin(t)
    B(x,y,-.091,.294,.117,.014,[river,orange,steel][i%3],'plain',0,0,t+.652)
  }
  for(let j=0;j<6;j++)B(0,1.494-.063*j,-.082,1.375-.263*(j%3),.024,.023,river)
  P()
  for(let j=0;j<4;j++){
    T(4.638,1.921,14.937+j*.273,-H)
    B(0,.346,0,.023,.537,.021,orange,'cloth',0,0,.183)
    B(.105,.346,0,.024,.537,.022,night,'cloth',0,0,-.183)
    B(.054,.114,0,.131,.19,.019,paper)
    B(.054,.173,-.012,.114,.046,.009,blue)
    B(.054,.099,-.012,.089,.011,.009,slate)
    P()
  }
  beam(4.623,2.578,14.732,4.623,2.578,15.954,.045,silver)
  // A handwritten square with the red Pixo's battery on the gallery table.
  T(-6.641,4.937,14.273,.146)
  B(0,0,0,.162,.009,.156,0xffdf64)
  for(const k of both){
    B(k*.039,.006,0,.004,.003,.041,ink)
    B(0,.006,k*.019,.083,.003,.004,ink)
    B(k*.027,.006,.034,.014,.003,.018,ink)
  }
  B(0,.006,-.04,.127,.003,.005,ink)
  P()
}
function room(){
  details()
  atrium()
  flight()
  for(const m of meetings)meeting(...m)
  for(const p of plants)tree(...p)
  for(const [x,z,seed,yaw] of students){
    D(x,.135,z,1.02,.886)
    cast.person({x,z,seed,yaw,y:.126,phase:seed/7,speed:0,rest:1,social:true},0)
  }
  wallScreen()
  bench()
  consoleStand()
}
// Three genuine game junctions, one fictional eastbound trial. The first
// and last lights share a 40 s period. Each green spans [-2,4) around its
// centre tick. A stopped bus waits for the next opening, then resumes.
const junctions=[1205,1400,1596]
const cycle=t=>((t+2)%40+40)%40
function run(offset){
  const arrive=(junctions[1]-junctions[0])/10,second=cycle(arrive-offset)
  const leave=arrive+(second<6?0:40-second)
  const end=leave+(junctions[2]-junctions[1])/10,third=cycle(end)
  const finish=end+(third<6?0:40-third)
  return {leave,finish}
}
function move(t){
  const jobs=window.game?.jobs||{},offset=jobs.idlWave
  const active=Number.isFinite(offset)
  const {leave,finish}=run(offset||0)
  if(jobs.idlPass){
    T(2.657,1.458,10.185,0,.301,.165)
    B(0,0,0,.147,.133,.015,0xffdf65)
    B(0,.058,-.013,.079,.053,.011,0xd0b398)
    L(0,-.02,-.013,.119,.052,'20 s',0xffdf65,ink)
    P()
  }
  const seconds=active?max(0,(t-(jobs.idlWhen||0))*6)%(finish+4):0
  const x=seconds<leave?min(1400,1205+10*seconds):min(1596,1400+10*(seconds-leave))
  for(let i=0;i<3;i++){
    const p=cycle(seconds-(i===1?offset||0:0)),tone=!active||p<6?mint:p<8?amber:0xff4934
    const k=junctions[i],u=-east(k),z=centre-south(roadZ)
    C(u,top+.193,z+.056,.013,.376,.013,steel)
    E(u,top+.398,z+.056,.098,.104,.098,tone,'lit')
    E((1400-k)*.01285,1.711,18.338,.208,.205,.066,tone,'lit')
  }
  // The same x drives the table bus and the full-size screen behind it.
  T((1400-x)*.01285,1.441,18.295)
  B(0,0,0,.396,.233,.052,amber,'lit')
  for(const k of both)B(0,k*.056+.026,-.037,.351,.069,.026,night,'lit')
  for(const s of both)C(s*.131,-.116,-.034,.082,.051,.082,ink,'lit',0,H)
  P()
  T(0,top,centre,PI)
  B(east(x),.087,south(roadZ),.122,.102,.056,amber,'lit')
  for(const k of both)B(east(x),.092+k*.024,south(roadZ),.108,.018,.062,night,'lit')
  for(let j=0;j<10;j++){
    const reverse=j%2
    const d=((circuit*(1+j*.1)+t*(reverse?-109:116))%circuit+circuit)%circuit
    const q=arcs.find(a=>a.end>d),f=(d-q.s)/(q.end-q.s)
    T(east(q.x+q.dx*f),.052,south(q.z+q.dz*f),q.angle+(reverse?PI:0))
    B(0,0,-.021,.064,.037,.032,j===0?0xfc3021:paper,'lit')
    B(0,.021,-.021,.042,.019,.028,j===0?0xc62327:blue,'lit')
    P()
  }
  P()
}
function setOffset(n){
  const S=game
  S.jobs.idlWave=n
  S.jobs.idlWhen=S.time||0
  S.audio?.pulse(370,420,.15,.052)
  const {leave,finish}=run(n)
  if(finish<40){
    S.jobs.idlPass=true
    S.say('39.1 seconds. Three greens. “You can take the bus home now.”',5)
  }else S.say('Held at the second light for '+(leave-19.5).toFixed(1)+' seconds. Try another delay.',6)
  S.save()
}
a.spots.push({
  x:2.32,z:9.68,title:'A green wave',
  get text(){
    const jobs=window.game?.jobs||{}
    return (jobs.idlPass?'Your best run took 39.1 seconds. The demonstrator has taped your settings to the monitor. ':'“We made every light green for the photo. Now try getting the 11 to Pool Meadow without stopping.” ')+
      'The bus covers 10 metres a second. The first and last lights turn green together every 40 seconds. The middle one is 195 metres from the start. How long should it wait before turning green? The model runs at six times normal speed.'
  },
  actions:[...[0,20,30].map(n=>[n+' seconds',()=>setOffset(n)]),['Watch the model']]
})
a.spots.push({
  x:-5.345,z:14.14,radius:1.678,title:'The little battery',
  text:'A Post-it on the coffee table. “The tiny red car is the one with the faulty starter. If it gets all the way round before the visitors arrive, we can probably risk driving home.” Someone’s drawn a little battery underneath.'
})
a.floor=(x,z)=>x<-edge?galleryHeight(z):.126
a.floorPlan=ctx=>{
  ctx.fillRect(-8,0,16,19)
  ctx.strokeRect(-8,0,16,19)
  ctx.fillStyle='#769597'
  for(let i=0;i<24;i++)ctx.fillRect(-6.311,foot+i*tread,2.356,.132)
}
a.draw=room
a.animate=move
})()
