// Advanced Materials Manufacturing Centre. Sealed, top-lit hall with a
// fictional open-day trail between two demonstration bays. See the field notes.
;(()=>{
'use strict'
const shop=rooms.all.find(a=>a.name==='Advanced Materials Manufacturing Centre')
if(!shop)return
const {PI,cos,sin,hypot,atan2,exp,max,min}=Math,H=PI/2,both=[-1,1]
const {box:B,cyl:C,ball:E,cone:K,push:T,pop:P,sign:L,shadow:D,tri:F}=G
const paperLight=0xdde8ff,ink=0x172530,slate=0x394554,graphite=0x333941,night=0x202932,steel=0x929fa6,
      silver=0xbcccd4,pearl=0xd2dee2,white=0xe9eae2,light=0xc9e8fa,blue=0x25468d,
      navy=0x162f5e,lime=0x8de633,cyan=0x5fddf5,mint=0x6adc99,red=0xd92527,claret=0x9d2025,
      copper=0xab6b44,orange=0xf06d2c,brass=0xc49354,yellow=0xf8bc19,mat='metal'
const block=(...coord)=>shop.blocks.push(coord)
shop.blocks=[]
shop.lights=[
  [0,3.66,2,1.1],[0,3.42,7,1.07],[0,3.82,11,1.58],[0,3.55,16,1.19],
  [4.765,4.184,4,.78],[-4.765,3.313,4,.75],[3.228,3.128,9,.88],[-4.245,2.93,8.369,.89],
  [4.843,3.25,14.967,1.038],[-4.816,3.93,15.23,.967],[0,5.72,16.104,.925],[0,5.483,5.645,.756]]
shop.sound='hall'
// Smooth rolled edges on the two exhibits, kept in normalised bounds
// for the same instanced draw path as the room's other static fittings.
function fittings(){
  const ring=[],channel=[]
  function quad(out,a,b,c,d){
    for(const v of [a,b,c,a,c,d])out.push(...v)
  }
  const joint=(a,b)=>{
    const u=a*PI/24,v=b*PI/5,r=.452+.048*cos(v)
    return [r*cos(u),r*sin(u),.048*sin(v),cos(u)*cos(v),sin(u)*cos(v),sin(v)]
  }
  for(let i=0;i<48;i++)for(let j=0;j<10;j++)
    quad(ring,joint(i,j),joint(i+1,j),joint(i+1,j+1),joint(i,j+1))
  G.define('ammcSeal',ring)
  const half=[[.301,.055],[.334,.058],[.369,.072],[.393,.101],[.422,.194],[.436,.222],[.458,.24],[.487,.245],[.561,.245]]
  const profile=[...half.slice().reverse().map(([x,y])=>[-x,y]),...half]
  const point=(i,t,k,cap=false)=>{
    const [x,y]=profile[i],[p,q]=profile[max(0,i-1)],[r,s]=profile[min(i+1,profile.length-1)]
    const angle=atan2(s-q,r-p)
    return [x/1.2,(y+.016*t)/1.2,k*.189,...(cap?[0,0,k]:[-sin(angle)*t,cos(angle)*t,0])]
  }
  for(let j=1;j<profile.length;j++)for(const k of both){
    quad(channel,point(j-1,k,-1),point(j-1,k,1),point(j,k,1),point(j,k,-1))
    quad(channel,point(j-1,-1,k,true),point(j-1,1,k,true),point(j,1,k,true),point(j,-1,k,true))
  }
  for(const k of both){
    const end=profile[k<0?0:profile.length-1]
    const cap=(i,j)=>[end[0]/1.2,(end[1]+i*.016)/1.2,j*.189,k,0,0]
    quad(channel,cap(1,1),cap(1,-1),cap(-1,-1),cap(-1,1))
  }
  G.define('ammcChannel',channel)
}
fittings()
function pipe(x,y,z,X,Y,Z,r,c,m=mat){
  const h=hypot(X-x,Z-z)
  C((x+X)/2,(y+Y)/2,(z+Z)/2,r,hypot(h,Y-y)+.008,r,c,m,atan2(x-X,Z-z),atan2(h,Y-y))
}
function bar(x,y,z,X,Y,Z,r,c){
  const h=hypot(X-x,Z-z)
  B((x+X)/2,(y+Y)/2,(z+Z)/2,r,hypot(h,Y-y)+.014,r,c,mat,atan2(x-X,Z-z),atan2(h,Y-y))
}
function bolts(x,y,z,r,d,n){
  for(let i=0;i<n;i++){
    const a=i*PI*2/n
    C(x+r*cos(a),y+r*sin(a),z,d,d*.72,d,steel,mat,0,H)
  }
}
// The exterior’s dazzle pattern, folded back into the display as a mural.
function dazzle(x,y,z,w,h,yaw){
  T(x,y,z,yaw)
  const rng=G.rand(129),palette=[0x323d46,0x768690,0xe4e5e3,0x53585c,0xbfc6ce]
  const rows=3,cols=8,points=[]
  for(let j=0;j<=rows;j++){
    const row=points[j]=[]
    for(let i=0;i<=cols;i++)row.push([
      w*((i+(i&&i<cols?(rng()-.5)*.8:0))/cols-.5),
      h*((j+(j&&j<rows?(rng()-.5)*.72:0))/rows-.5),0])
  }
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const a=points[j][i],b=points[j][i+1],c=points[j+1][i+1],d=points[j+1][i]
    const k=Math.floor(rng()*5)
    if(rng()<.58){F(a,d,b,palette[k]);F(c,b,d,palette[(k+3)%5])}
    else{F(a,d,c,palette[k]);F(a,c,b,palette[(k+2)%5])}
  }
  P()
}
function portal(){
  B(0,4.194,-.104,15.6,8.38,.215,white)
  dazzle(0,4.313,.034,15.56,8.048,PI)
  B(0,1.84,.074,3.75,3.461,.065,ink,mat)
  for(const k of both){
    B(k*.782,1.586,.13,1.534,2.914,.071,blue,mat)
    B(k*.782,1.704,.194,.568,.996,.071,steel,mat)
    B(k*.782,1.704,.24,.451,.881,.035,ink,'darkglass')
    B(k*.782,.389,.212,1.451,.451,.051,silver,mat)
    B(k*.782,1.102,.279,1.393,.106,.166,ink,mat)
    C(k*.247,1.1,.365,.044,.491,.063,silver,mat)
  }
  L(0,3.296,.146,1.464,.361,'EXIT    ↑',0x176453,white,PI)
}
function shed(){
  portal()
  B(0,.027,9,15.65,.198,18.05,0x767d7d,'stone')
  for(let j=1;j<9;j++)B(0,.128,j*2,15.59,.003,.013,0x474d54)
  for(let j=-3;j<=3;j++)B(j*2,.127,9,.012,.003,18,0x4b525a)
  B(0,8.438,9,15.74,.173,18.12,0x45505c,mat)
  B(0,4.198,18.118,15.9,8.47,.241,silver,mat)
  dazzle(0,5.069,17.972,15.615,6.494,0)
  for(let i=0;i<5;i++){
    const z=.438+i*4.27
    B(0,7.221,z,15.22,.16,.24,steel,mat)
    B(0,8.046,z,15.39,.181,.242,steel,mat)
    for(let j=0;j<14;j++){
      const x=-7.434+j*1.062
      bar(x,j%2?7.243:8.027,z,x+1.061,j%2?8.026:7.242,z,.087,silver)
    }
    for(const k of both){
      B(k*7.439,3.677,z,.256,7.127,.194,steel,mat)
      for(const t of both)B(k*7.439,3.677,z+t*.132,.453,7.12,.074,slate,mat)
      bar(k*7.433,5.876,z,k*6.224,7.211,z,.158,silver)
    }
  }
  for(const k of both){
    B(k*7.918,4.196,9,.245,8.382,18.083,pearl,mat)
    B(k*7.792,1.514,9,.127,2.785,18.077,slate)
    B(k*7.711,2.883,9,.116,.055,18.09,orange)
    for(let j=0;j<40;j++)B(k*7.728,5.567,.163+j*.45,.124,5.306,.063,silver,mat)
    for(let i=0;i<4;i++){
      const z=2.57+i*4.271
      B(k*3.167,8.228,z,3.78,.162,3.797,silver,mat)
      B(k*3.167,8.119,z,3.612,.061,3.645,light,'lit')
      for(let j=-1;j<=1;j++)B(k*3.167,8.046,z+.898*j,3.688,.115,.075,steel,mat)
      C(k*3.167,7.495,z,.067,1.088,.067,steel,mat)
      K(k*3.167,6.78,z,.763,.615,.763,silver,mat)
      C(k*3.167,6.466,z,.724,.028,.724,paperLight,'lit')
      for(const s of both)pipe(k*7.197,3.216,z+1.988*s,k*7.197,6.677,z-1.988*s,.07,steel)
    }
    for(let j=0;j<4;j++){
      const x=k*(6.83-j*.246)
      C(x,5.856,9,.196,17.934,.196,[silver,slate,red,blue][j],mat,0,H)
      for(let z=1.4;z<18;z+=3.649)C(x,5.856,z,.241,.096,.241,steel,mat,0,H)
    }
    for(let z=1.4;z<18;z+=3.649){
      B(k*6.495,5.695,z,1.36,.143,.114,slate,mat)
      for(const x of [5.92,7.078])B(k*x,6.5,z,.041,1.628,.063,steel,mat)
    }
    for(let j=0;j<5;j++){
      const y=3.047+j*.104
      B(k*3.504,y,17.895,6.156,.049,.074,slate)
    }
    B(k*7.533,.494,9,.248,.736,17.954,ink,mat)
  }
  B(0,4.942,17.741,6.76,2.197,.295,night,mat)
  L(0,5.204,17.565,4.227,1.178,'WMG   /   AMMC',night,white)
  L(0,4.396,17.565,6.325,.383,'ADVANCED MATERIALS MANUFACTURING CENTRE',night,silver)
  for(const k of both)B(k*3.298,4.948,17.552,.046,1.937,.096,light,'lit')
  B(0,6.49,17.41,6.94,.126,.416,slate,mat)
  B(0,6.404,17.397,6.77,.066,.319,white,'lit')
}
// Keep the production bays visibly separate from the public aisle. The
// trolley and balance have their own low collision footprints.
for(const k of both){
  block(k*7.524,9,.584,18)
  block(k*5.252,7.61,4.463,11.42)
}
block(0,11.32,3.22,1.38)
block(0,17.737,4.5,.468)
function rail(x,z,w,yaw){
  T(x,0,z,yaw)
  const count=Math.ceil(w/1.524)
  B(0,.228,0,w,.201,.082,yellow,mat)
  for(const h of [.658,1.15])pipe(-w/2,h,0,w/2,h,0,.062,yellow)
  for(let j=0;j<=count;j++){
    const X=w*(j/count-.5)
    C(X,.633,0,.069,1.047,.069,yellow,mat)
    B(X,.193,0,.157,.133,.169,ink,mat)
    C(X,.784,0,.076,.086,.076,slate,mat)
  }
  P()
}
function bay(k){
  B(k*5.179,.13,7.61,4.392,.006,11.419,0x3c4f61)
  rail(k*3.117,7.61,11.252,-k*H)
  for(const s of both){
    rail(5.158*k,7.61+5.631*s,4.076,0)
    B(k*5.262,.135,7.61+s*5.933,4.598,.009,.086,yellow)
  }
  B(2.953*k,.134,7.61,.085,.007,11.928,yellow)
  T(k*3.095,0,7.368,-k*H)
  B(0,1.038,0,1.807,.384,.073,night,mat)
  L(0,1.037,-.05,.991,.293,k>0?'MLP':'ASRC',night,white)
  P()
}
const millX=5.227,millZ=8.453
function mill(){
  T(millX,0,millZ)
  D(0,.137,0,5.82,10.337)
  B(0,.294,-.576,3.311,.294,9.906,night,mat)
  B(0,.434,0,3.357,.277,2.221,blue,mat)
  for(const s of both){
    B(s*1.128,2.177,0,.575,3.668,1.228,blue,mat)
    for(const f of both){
      B(s*1.128,2.182,f*.604,.728,3.629,.143,0x3c65ab,mat)
      B(s*1.128,3.727,f*.731,.641,.537,.134,navy,mat)
      C(s*1.13,3.728,f*.873,.349,.197,.349,steel,mat,0,H)
      for(let j=0;j<6;j++)C(s*1.12,.768+.435*j,f*.693,.129,.101,.129,silver,mat,0,H)
      for(let j=0;j<3;j++)B(s*1.184,2.271+j*.247,f*.778,.694,.095,.255,navy,mat)
    }
    C(s*1.123,4.23,0,.462,.623,.462,silver,mat)
    C(s*1.123,4.519,0,.621,.237,.621,blue,mat)
    pipe(s*1.331,4.502,0,s*1.653,4.502,0,.044,silver)
    pipe(s*1.653,4.502,0,s*1.653,2.038,0,.051,silver)
    pipe(s*1.653,2.038,0,s*1.398,2.038,0,.051,silver)
    C(s*1.564,2.038,0,.099,.157,.099,copper,mat,0,0,H)
    B(s*.973,.699,-.6,.196,.441,9.145,blue,mat)
    B(s*.989,.934,-.601,.172,.063,9.147,yellow,mat)
    for(let y of [.878,1.466]){
      C(s*1.411,y,0,.554,.318,.554,navy,mat,0,0,H)
      C(s*1.636,y,0,.398,.167,.398,steel,mat,0,0,H)
      C(s*1.786,y,0,.281,.185,.281,slate,mat,0,0,H)
      for(let j=0;j<6;j++)C(s*1.731,y+.152*cos(j*PI/3),.152*sin(j*PI/3),.043,.052,.043,silver,mat,0,0,H)
    }
    for(let j=0;j<5;j++){
      const z=-4.783+j*1.976
      B(s*.818,.629,z,.233,.477,.227,steel,mat)
      C(s*.998,.886,z,.084,.172,.084,silver,mat,0,0,H)
    }
  }
  B(0,3.541,0,2.941,.852,1.082,blue,mat)
  B(0,3.447,-.564,1.415,.335,.129,silver,mat)
  for(const y of [1.962,2.38,2.8])C(0,y,0,.284,1.91,.284,silver,mat,0,0,H)
  for(let j=0;j<5;j++)B(-.578+j*.289,3.447,-.648,.088,.116,.057,blue,mat)
  for(let j=0;j<28;j++){
    const z=-4.985+j*.315
    if(Math.abs(z)<.384)continue
    C(0,.989,z,.252,1.893,.252,j%3?silver:steel,mat,0,0,H)
  }
  C(0,.889,0,.455,1.884,.455,silver,mat,0,0,H)
  C(0,1.493,0,.499,1.884,.499,silver,mat,0,0,H)
  // An empty frame around the throat lets the orange sample occupy the slot.
  B(0,.612,-5.259,2.041,.216,.139,steel,mat)
  for(let i=0;i<9;i++)B(-.796+i*.201,.605,-5.345,.088,.193,.041,i%2?yellow:ink,'plain',0,0,-.411)
  P()
}
function tower(){
  T(-5.263,0,7.247,.682)
  D(0,.137,0,5.502,4.692)
  B(0,.327,0,2.913,.385,2.744,slate,mat)
  for(let j=0;j<3;j++){
    const y=.913+j*1.12
    C(0,y,0,2.227,1.119,2.227,j===1?0x95afc2:steel,mat)
    C(0,y+.513,0,2.375,.168,2.375,slate,mat)
    for(let i=0;i<16;i++)C(1.137*sin(i*PI/8),y+.627,1.137*cos(i*PI/8),.073,.112,.073,silver,mat)
  }
  E(0,3.651,0,2.189,.985,2.19,steel,mat)
  C(0,4.311,0,.868,.454,.868,slate,mat)
  C(0,4.983,0,.586,1.243,.586,silver,mat)
  C(0,5.61,0,.826,.169,.826,steel,mat)
  for(let i=0;i<6;i++)C(0,4.684+i*.141,0,.62,.041,.62,slate,mat)
  for(const k of both){
    B(k*1.284,1.804,.102,.276,2.684,.336,blue,mat)
    C(k*1.284,3.19,.102,.311,.36,.323,silver,mat)
    pipe(k*1.276,3.357,.092,k*.556,3.761,.09,.172,steel)
    C(k*.674,3.646,-.86,.376,.267,.376,slate,mat,0,H)
    C(k*.674,3.646,-1.01,.283,.061,.283,white,'plain',0,H)
    B(k*.674,3.646,-1.054,.032,.166,.025,ink,'plain',0,0,k*1.08)
    pipe(k*.674,3.467,-.86,k*.675,2.764,-.873,.069,copper)
  }
  // A circular inspection port, seals, radial lock studs and a lifting eye.
  T(0,2.003,-1.114)
  for(const [z,d,c] of [[.017,1.876,slate],[-.127,1.767,silver],[-.221,1.48,ink],[-.28,1.336,steel],[-.35,1.197,slate],[-.42,.994,ink]]){
    C(0,0,z,d,.143,d,c,mat,0,H)
  }
  C(0,0,-.503,.89,.027,.89,0x1f6682,'darkglass',0,H)
  G.ammcSeal(0,0,-.469,1.107,1.107,1.107,steel,mat)
  G.ammcSeal(0,0,-.269,1.481,1.481,1.481,ink,mat)
  G.ammcSeal(0,0,-.177,1.946,1.946,1.946,silver,mat)
  bolts(0,0,-.216,.802,.089,24)
  bolts(0,0,-.481,.555,.068,16)
  for(const k of both){
    B(.875*k,.031,-.113,.266,.436,.298,slate,mat)
    C(.905*k,0,-.311,.153,.113,.153,silver,mat,0,H)
    C(.901*k,0,-.388,.089,.114,.089,ink,mat,0,H)
  }
  for(let i=-3;i<=3;i++)B(-.08+.052*i,-.124+.062*i,-.531,.287,.031,.015,0x9dc8d1,'lit',0,0,-.673)
  P();P()
  // Equipment enclosures on the far side of the gallery.
  for(let j=0;j<3;j++){
    T(-5.663,0,9.549+j*1.357,H)
    B(0,1.673,0,1.271,3.051,2.724,silver,mat)
    B(0,1.695,-1.397,1.143,2.857,.108,j===1?navy:pearl,mat)
    B(0,2.334,-1.463,.86,.629,.092,slate,mat)
    B(0,2.362,-1.517,.667,.473,.041,0x165574,'lit')
    for(let i=0;i<5;i++)B(-.159+.015*i,2.508-.074*i,-1.541,.191+.063*i,.017,.017,i%2?cyan:mint,'lit')
    B(.469,1.524,-1.49,.041,.314,.052,ink,mat)
    for(let i=0;i<9;i++)B(0,.498+i*.068,-1.483,.763,.037,.052,slate,mat)
    for(let i=-2;i<=2;i++)C(.131*i,1.833,-1.512,.071,.059,.071,i===2?mint:ink,i===2?'lit':mat,0,H)
    P()
  }
}
function store(){
  for(const k of both){
    T(5.348*k,0,16.812)
    B(0,1.569,.874,3.819,2.88,.082,slate,mat)
    for(const x of [-1.785,0,1.785]){
      B(x,1.552,.674,.128,2.898,.313,blue,mat)
      B(x,.959,-.52,.112,1.654,.111,blue,mat)
    }
    for(const y of [.536,1.872]){
      B(0,y,0,3.711,.157,1.501,orange,mat)
      B(0,y+.079,0,3.526,.049,1.405,steel,mat)
      for(const j of both){
        const x=.842*j
        C(x,y+.544,.089,.891,1.324,.891,silver,mat,0,H)
        C(x,y+.544,-.59,.664,.031,.664,steel,mat,0,H)
        C(x,y+.544,-.618,.563,.038,.563,ink,mat,0,H)
        for(const r of [.393,.527])C(x,y+.544,-.64,r,.044,r,r<.4?night:slate,mat,0,H)
        for(const m of both)C(x,y+.544,.089+.41*m,.906,.068,.906,copper,mat,0,H)
      }
    }
    P()
  }
}
for(const k of both)block(5.348*k,16.812,3.831,1.868)
function records(){
  T(0,0,17.762)
  B(0,1.969,0,4.47,2.398,.137,slate,mat)
  B(0,1.983,-.073,4.327,2.228,.066,white)
  L(0,2.827,-.121,4.104,.336,'SHEET STEEL     /     MATERIAL TRIALS',white,navy)
  B(0,.847,-.182,4.291,.043,.248,steel)
  B(-.723,.923,-.191,.331,.094,.132,slate)
  for(let i=-2;i<=2;i++)C(i*.226,.927,-.174,.056,.164,.056,[blue,red,steel,mint,ink][i+2],mat,0,0,H)
  // A line drawing of a corrugated pressing, with a scatter of dry-wipe notes.
  for(const k of both){
    for(let i=0;i<8;i++){
      const x=.263+i*.216,y=1.714+.324*cos(i*.884+k)
      bar(k*x,y,-.127,k*(x+.216),1.714+.324*cos((i+1)*.884+k),-.127,.021,k>0?navy:red)
      C(k*x,y,-.12,.074,.039,.074,k>0?blue:claret,'plain',0,H)
    }
    for(let j=0;j<3;j++)B(k*1.316,2.47-.088*j,-.128,.954-.099*j,.024,.021,ink,'plain',0,0,.038*k)
    for(let i=-1;i<=1;i++){
      const x=(1.546+i*.311)*k
      B(x,1.163,-.141,.234,.285,.012,i===1?0xffdf73:0x98ccab,'plain',0,0,.089*i)
      for(let j=0;j<3;j++)B(x,1.222-.061*j,-.157,.133+j*.019,.014,.014,ink,'plain',0,0,.089*i)
    }
  }
  P()
}
const benchZ=11.32,pivot=2.302,span=.834
function desk(){
  T(0,0,benchZ)
  D(0,.136,0,4.258,2.287)
  B(0,.862,0,3.22,.115,1.38,steel,mat)
  B(0,.913,0,3.195,.037,1.354,pearl,mat)
  B(0,.362,0,3.056,.077,1.243,slate,mat)
  B(0,.662,-.675,3.11,.269,.084,navy,mat)
  L(0,.664,-.724,2.791,.207,'STEEL    /    PRESSINGS',navy,white)
  for(const k of both)for(const j of both){
    B(1.482*k,.475,.563*j,.089,.696,.103,navy,mat)
    C(1.482*k,.166,.563*j,.139,.072,.139,ink,mat)
  }
  C(0,.981,0,.569,.097,.569,slate,mat)
  C(0,1.062,0,.412,.095,.412,brass,mat)
  for(const j of both){
    C(0,1.693,j*.249,.079,1.255,.079,slate,mat)
    C(0,pivot,j*.244,.179,.18,.179,brass,mat,0,H)
    bar(0,1.642,.246,.48*j,.962,.246,.052,steel)
    B(.48*j,.943,.246,.114,.026,.116,slate,mat)
  }
  C(0,pivot,0,.106,.755,.106,brass,mat,0,H)
  C(0,pivot,-.383,.148,.052,.148,steel,mat,0,H)
  C(0,pivot,-.434,.08,.067,.08,ink,mat,0,H)
  // A real arc around the fulcrum. Tick locations use the same angular basis
  // as the pointer, so the needle settles at a marked graduation.
  for(let i=-9;i<=9;i++){
    T(0,pivot,0,0,0,i*.049)
    B(0,.522,.023,.031,.127,.058,white)
    B(0,.523,-.015,i%4?.007:.019,i%4?.068:.12,.027,i===0?red:ink)
    P()
  }
  for(const k of both)pipe(0,pivot,.198,k*.221,pivot+.489,.03,.023,steel)
  P()
  T(2.32,0,11.161)
  D(0,.135,0,1.331,1.495)
  B(0,.64,0,.824,1.004,1.034,navy,mat)
  B(0,1.177,0,.895,.069,1.107,silver,mat)
  B(0,.58,-.542,.729,.807,.059,blue,mat)
  for(let i=0;i<5;i++)B(0,.224+.064*i,-.594,.583,.029,.038,slate)
  B(.282,.784,-.59,.055,.199,.045,slate)
  B(0,1.378,-.116,.718,.416,.334,ink,mat,0,-.233)
  B(0,1.462,-.297,.511,.116,.04,steel,mat)
  for(const k of both)C(k*.126,1.317,-.336,.116,.093,.116,k>0?red:mint,mat,0,H)
  for(let j=0;j<8;j++)B(.054,1.22+.008*j,.297,.393,.008,.281,j%2?0xf6d67b:white,'plain',j*.017)
  P()
}
block(2.32,11.161,.903,1.111)
function pressing(k){
  // A pressed channel. Bent sides, welded feet, beads and attachment holes.
  G.ammcChannel(0,0,0,1.2,1.2,1.2,red,mat)
  for(const j of both){
    B(j*.238,.018,0,.124,.045,.419,claret,mat)
    for(const f of both){
      C(j*.508,.269,.143*f,.057,.013,.057,ink,mat)
      C(j*.508,.278,.143*f,.031,.012,.031,silver,mat)
    }
  }
  for(let i=-2;i<=2;i++)E(i*.128,.067,0,.069,.075,.399,claret,mat)
  B(0,.031,-.366,.334,.195,.023,white)
  L(0,.033,-.384,.239,.163,k>0?'A':'B',white,ink)
}
const jobs=()=>window.game?.jobs||{}
function balance(t){
  const state=jobs(),n=state.ammcLevel||0,elapsed=max(0,t-(state.ammcStart||0))
  const angle=n ? .196*(1-exp(-elapsed*1.893)*(cos(elapsed*5.393)+.351*sin(elapsed*5.393))) : 0
  T(0,pivot,benchZ,0,0,angle)
  B(0,0,0,1.813,.078,.131,slate,mat)
  B(0,.241,-.128,.029,.597,.047,red)
  for(const k of both){
    // Each pan rotates back to the horizontal at its own moving pivot.
    T(k*span,0,0,0,0,-angle)
    C(0,0,0,.083,.317,.083,brass,mat,0,H)
    for(const j of both)for(const s of both)pipe(0,0,.119*j,.524*s,-.998,.302*j,.018,silver)
    B(0,-1.033,0,1.174,.077,.701,steel,mat)
    T(0,-.994,0)
    pressing(k)
    if(n===2&&k>0){
      B(.308,.012,-.364,.293,.105,.027,yellow)
      B(.323,.024,-.39,.111,.018,.018,ink,'plain',0,0,.809)
      B(.261,.003,-.39,.053,.02,.018,ink,'plain',0,0,-.668)
    }
    P();P()
  }
  P()
}
function animate(t){
  balance(t)
  const z=millZ-.58+2.783*sin(t*.894)
  B(millX,1.166,z,1.125,.077,2.697,0xe44617,'lit')
  B(millX,1.21,z,1.047,.026,2.651,0xff9c37,'lit')
  for(let j=0;j<5;j++)B(millX+.168*(j-2),1.225,z,.035,.009,2.601,0xffcf70,'lit')
  const n=jobs().ammcLevel
  B(2.32,1.461,10.836,.454,.067,.027,n===2?mint:yellow,'lit')
  T(1.937,1.337,11.078,0,n?-.847:.436)
  C(0,0,0,.142,.184,.142,slate,mat,0,0,H)
  C(0,.169,0,.037,.311,.037,silver,mat)
  E(0,.324,0,.141,.127,.13,brass,mat)
  P()
}
const visitors=[[-2.316,5.782,421,-1.948],[3.592,14.577,824,1.278],[4.626,14.413,847,-1.31]]
for(const [x,z] of visitors)block(x,z,.481,.44)
block(1.301,12.743,.529,.416)
function people(){
  for(const [x,z,seed,yaw] of visitors){
    cast.person({x,z,seed,yaw,y:.128,phase:seed*.16,speed:0,rest:1,social:true},0)
  }
  // The open-day demonstrator wears a visor, helmet and reflective tabard.
  // Model him in one fixed pose so his glasses stay on his nose.
  T(1.301,.128,12.743,-.196)
  const skin=0x995e44,vest=0xe4be23,rubber=0x31353b
  D(0,.011,0,1.249,.962)
  for(const k of both){
    const x=k*.127
    T(x,.062,.089*k,k*.221)
    G.trainer(0,0,-.021,1.075,1.143,1.055,rubber,'wool')
    G.trainer(0,-.044,-.022,1.097,.249,1.083,ink,'wool')
    P()
    pipe(x,.1,.072*k,x,.508,.039*k-.048,.147,navy,'wool')
    pipe(x,.51,.039*k-.046,k*.098,.916,.003,.178,navy,'wool')
    E(x,.498,.037*k-.044,.169,.181,.164,navy,'wool')
    B(k*.18,.741,.021,.065,.171,.14,ink,'cloth')
    B(k*.127,.214,.061*k,.152,.029,.149,silver)
  }
  E(0,.928,0,.406,.269,.241,navy,'cloth')
  G.outerwear(0,.932,0,1.114,1.013,1.104,navy,'wool')
  C(0,1.186,.005,.474,.535,.335,vest,'cloth')
  for(const y of [1.011,1.139])C(0,y,.005,.485,.062,.348,silver,'cloth')
  B(0,1.185,-.17,.018,.496,.015,navy)
  B(.091,1.265,-.162,.104,.143,.026,paperLight,'plain',-.23)
  B(.091,1.293,-.179,.077,.034,.019,blue)
  C(0,1.472,0,.152,.174,.143,skin,'skin')
  for(const k of both){
    B(k*.124,1.339,-.128,.05,.206,.025,silver,'cloth',-.44*k,0,.156*k)
    E(k*.221,1.362,.018,.188,.195,.177,navy,'wool')
    pipe(k*.224,1.342,0,k*.276,1.093,-.063,.161,navy,'wool')
    E(k*.274,1.083,-.061,.157,.138,.15,navy,'wool')
    const w=k>0?.161:-.146,h=k>0?1.19:1.163
    pipe(k*.27,1.092,-.067,w,h,-.284,.119,navy,'wool')
    E(w,h,-.304,.095,.093,.178,rubber,'wool',-.151*k)
  }
  B(0,1.182,-.34,.284,.031,.218,steel,mat,0,.322,.04)
  B(0,1.199,-.333,.257,.013,.195,white,'plain',0,.322,.04)
  T(0,1.606,-.016,-.112,.129)
  G.face(0,0,0,1.046,1.02,1.009,skin,'skin')
  G.fringe(0,-.01,0,1.03,.957,1,ink,'wool')
  E(0,-.058,-.105,.046,.011,.009,0x75392c)
  for(const k of both){
    E(k*.094,-.019,0,.044,.056,.039,skin,'skin')
    B(k*.051,0,-.113,.097,.064,.026,ink,'plain',.164*k)
    B(k*.051,.001,-.128,.084,.048,.011,0x51788c,'darkglass',.164*k)
    B(k*.098,.001,-.031,.012,.019,.159,ink)
    B(k*.058,.002,-.138,.008,.041,.004,light,'plain',.164*k,0,.541)
  }
  E(0,.107,.003,.254,.195,.289,yellow)
  E(0,.069,-.021,.302,.022,.349,yellow)
  B(0,.199,.006,.034,.019,.127,yellow)
  P();P()
}
function workshop(){
  // Service runs, a perforated tool cabinet, transport crates and spare gloves.
  for(const k of both){
    T(k*4.958,0,.329,PI)
    B(0,1.479,0,2.881,2.623,.404,slate,mat)
    for(let j=0;j<4;j++){
      const x=(j-1.5)*.71
      B(x,1.487,-.225,.679,2.563,.103,j%3?steel:blue,mat)
      for(let i=0;i<4;i++)B(x,2.237+.083*i,-.291,.443,.024,.023,ink)
      B(x+.223,1.401,-.316,.083,.214,.083,ink,mat)
      B(x,1.971,-.291,.257,.119,.021,white)
      B(x,1.971,-.315,.176,.037,.017,ink)
    }
    for(let j=-1;j<=1;j++){
      E(j*.68,2.912,0,.307,.207,.336,j?white:yellow)
      E(j*.68,2.857,-.037,.369,.033,.412,j?white:yellow)
    }
    P()
    for(let j=0;j<3;j++){
      const x=6.728*k-j*.184*k
      C(x,4.517,14.364+j*.194,.076,2.719,.076,[red,steel,ink][j],mat)
      pipe(x,3.162,14.364+j*.194,7.391*k,3.162,14.364+j*.194,.079,steel)
    }
  }
  T(-5.321,0,3.792)
  D(0,.136,0,3.341,1.73)
  B(0,.744,0,2.307,1.054,1.29,0x844826,'wood')
  for(let j=0;j<8;j++)B(-.993+.284*j,.772,-.646,.264,1.052,.058,0xb47a47,'wood')
  for(const k of both){
    B(k*.938,.791,-.694,.109,1.135,.083,0xdfac7c,'wood')
    B(k*.953,1.295,0,.096,.067,1.357,0xdfac7c,'wood')
    B(k*.648,.793,-.707,.077,1.132,.047,ink,mat)
    B(k*.646,1.314,0,.075,.062,1.327,ink,mat)
  }
  B(-.111,.85,-.699,.593,.397,.031,white)
  for(let j=0;j<23;j++)B(-.35+j*.021,.883,-.721,j%3?.006:.019,.169,.023,ink)
  P()

}
for(const k of both)block(4.958,.447,2.881,.57)
function services(){
  // The chamber meets the overhead duct through a swept elbow.
  const x=-5.263,z=7.247,rad=.71
  for(let i=0;i<12;i++){
    const a=i*H/12,b=(i+1)*H/12
    const y=5.61+rad*sin(a),X=x-rad*(1-cos(a))
    pipe(X,y,z,x-rad*(1-cos(b)),5.61+rad*sin(b),z,.598,steel)
    C(X,y,z,.628,.035,.628,silver,mat,0,0,a)
  }
  C(-6.803,6.32,z,.596,1.724,.596,steel,mat,0,0,H)
  for(let j=0;j<4;j++)C(-6.1-j*.477,6.32,z,.672,.048,.672,silver,mat,0,0,H)
  for(const side of both){
    T(millX+side*1.413,0,millZ,side*H)
    B(0,2.246,.04,.651,.836,.164,navy,mat)
    B(0,2.258,-.049,.594,.764,.067,steel,mat)
    for(let j=0;j<7;j++)B(0,2.068+j*.064,-.09,.442,.033,.038,slate,mat)
    C(-.327,3.419,-.15,.095,.413,.095,silver,mat,0,H)
    C(-.327,3.419,-.397,.108,.101,.108,slate,mat,0,H)
    G.ammcSeal(-.327,3.419,-.417,.497,.497,.497,red,mat)
    for(let i=0;i<4;i++)bar(-.327,3.419,-.411,-.327+.22*cos(H*i),3.419+.22*sin(H*i),-.411,.031,red)
    P()
  }
  // A bundle of flexible leads curves round the two sides of the frame.
  for(let j=0;j<4;j++)for(let i=0;i<12;i++){
    const p=t=>[millX-1.581,2.36+.135*j+.381*sin(PI*t)-.692*t,millZ-.587-1.024*t]
    pipe(...p(i/12),...p((i+1)/12),.047,j===1?red:ink)
  }
  for(let j=0;j<4;j++)C(millX-1.581,1.663+.135*j,millZ-1.651,.075,.159,.075,silver,mat,0,H)
  B(millX-1.519,1.804,millZ-1.785,.435,.816,.198,steel,mat)
  B(millX-1.451,.922,millZ-1.784,.218,1.074,.149,slate,mat)
}
function draw(){
  shed()
  for(const s of both)bay(s)
  mill();tower();store();records();desk();workshop();services();people()
}
function release(){
  const S=game
  S.jobs.ammcStart=S.time||0
  S.jobs.ammcLevel=1
  S.audio?.pulse(730,91,.147,.108,'triangle')
  S.audio?.pulse(324,143,.129,.065,'noise',.599)
  S.say('Watch which pan rises. Use F again to tie on a label.',5)
  S.save()
}
function choose(correct){
  const S=game
  if(correct){
    S.jobs.ammcLevel=2
    S.audio?.pulse(540,416,.24,.106,'noise')
    S.say('A gets the yellow ticket. “Lovely. Now all we need is a box.”',5)
    S.save()
  }else S.say('That one’s lower. The volunteer has to carry it all the way to the Piazza.',5)
}
shop.spots.push({
  x:2.35,z:9.68,title:'A lift to the Piazza',
  get text(){
    const n=jobs().ammcLevel
    if(n===2)return 'The lighter part is tagged for the student exhibition. A volunteer eyes your car keys. “Do you reckon that thing starts?”'
    if(n===1)return 'Pan A rose. Pan B sank. “Nobody’s getting a lift back to the Piazza.” Which one should get the yellow ticket for the volunteer to carry?'
    return 'Two red steel pressings have lost their labels. The lighter one goes to the exhibition in the Piazza. The volunteer carrying it has found a rather grand balance. “Pull that little lever for me?”'
  },
  get actions(){
    const n=jobs().ammcLevel
    if(n===2)return [['Leave the ticket on']]
    if(n===1)return [['Label A',()=>choose(true)],['Label B',()=>choose(false)],['Look at the balance']]
    return [['Release the balance',release],['Leave it locked']]
  }
})
shop.draw=draw
shop.animate=animate
})()
// October 2018. MEC's first moving box, under the material-test hall's
// service loop. This is an open-day cutaway. Offices above are scenery.
;(()=>{
'use strict'
const a=rooms.all.find(a=>a.name==='Materials Engineering Centre')
if(!a)return
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L,shadow}=G
const {PI,sin,cos,hypot,atan2}=Math,H=PI/2,sides=[-1,1]
const white=0xe7eae6,cream=0xefe7ce,ice=0xc2e1ef,al=0x99a3a7,steel=0x819195,slate=0x4c5762,navy=0x19415e,ink=0x17232b,
      iron=0x34414d,ocean=0x007677,amber=0xeeaa39,red=0xba4936,ash=0xcfac77,oak=0x9a683c
const jobs=()=>window.game?.jobs
const furniture=[]
a.blocks=[];a.lights=[]
function set(x,z,w,d,draw,r=0){
  a.blocks.push([x,z,w,d,r])
  furniture.push(()=>{T(x,0,z,r);draw();P()})
}
function visitor(x,z,yaw,seed,staff=false){
  set(x,z,.44,.46,()=>cast.person({x:0,z:0,y:.127,seed,yaw,speed:0,social:true,rest:1,staff}))
}
function tube(x,y,z,X,Y,Z,w,c){
  const d=hypot(x-X,z-Z)
  C((x+X)/2,(y+Y)/2,(z+Z)/2,w,hypot(d,Y-y),w,c,'metal',atan2(x-X,Z-z),atan2(d,Y-y))
}
function strip(x,y,z,w){
  B(x,y,z,w,.124,.276,steel,'metal')
  B(x,y-.077,z,w-.09,.035,.235,ice,'lit')
}

function hub(){
  B(0,.032,9.5,16,.184,19,0x8c999d,'stone')
  B(0,.132,3.024,16,.014,6.168,0x454e59,'cloth')
  B(0,12.53,9.52,16,.179,19,0xb8c4c6)
  B(0,6.291,.01,16,12.483,.165,iron)
  for(const i of sides){
    B(i*7.971,6.28,3.413,.19,12.49,6.826,iron)
    for(let j=0;j<3;j++){
      const y=4.166*j
      B(i*5.199,4.037+y,3.403,5.594,.264,6.751,slate,'metal')
      B(i*2.383,3.977+y,3.411,.208,.398,6.844,ash,'wood')
      for(let k=0;k<5;k++){
        const x=i*(1.812+k*1.314),z=.736+k*1.316
        B(x,y+1.979,.131,1.261,3.38,.095,0x668292,'darkglass')
        B(x,y+2.975,.19,1.294,.076,.075,al)
        B(i*7.819,y+1.979,z,.109,3.256,1.244,0x6a7f90,'darkglass')
        if(j){
          B(i*2.411,y+1.941,z,.096,3.533,1.241,0x48667a,'darkglass')
          B(i*(3.193+.989*k),y+1.997,6.622,.946,3.637,.139,0x516a76,'darkglass')
          B(i*2.383,y+1.952,z-.629,.132,3.566,.074,ink)
          B(i*(2.666+.989*k),y+1.993,6.655,.126,3.672,.167,ink)
        }
      }
      if(j){
        B(i*2.393,y+.978,3.35,.169,.113,6.6,al,'metal')
        B(i*5.145,y+.924,6.659,5.56,.095,.16,al)
      }
      strip(i*5.102,y+3.773,1.461,3.831)
      strip(i*5.102,y+3.773,5.339,3.831)
    }
    B(i*2.433,6.234,6.653,.237,12.371,.227,ink)
    B(i*.605,1.521,.156,1.208,2.742,.105,ink)
    B(i*.598,1.539,.223,1.092,2.601,.089,0x72909c,'darkglass')
    B(i*.606,1.368,.283,1.099,.078,.054,white)
    B(i*.14,1.277,.311,.044,.589,.053,al,'metal')
    B(i*2.428,.221,6.656,.341,.186,.339,slate)
  }
  L(0,3.137,.164,1.844,.357,'EXIT    ↓',0x1f6b52,white,PI)
  for(const y of [4.028,8.193]){
    B(0,y,5.828,4.886,.269,1.734,ink)
    for(let s of sides){
      B(0,y+.741,5.83+.826*s,4.83,1.202,.076,0x526a75,'darkglass')
      B(0,y+1.42,5.829+.83*s,4.834,.087,.11,al)
      for(let j=-1;j<=1;j++)B(j*1.255,y+.757,5.831+.874*s,.071,1.387,.055,al,'metal')
    }
  }
  B(0,3.565,6.537,7.882,.748,.254,navy)
  L(0,3.564,6.397,7.165,.543,'MATERIALS ENGINEERING CENTRE',navy,white)
  B(0,3.219,6.521,7.856,.044,.28,amber)
  B(0,3.93,5.813,4.776,.146,1.306,ash,'wood')
  strip(0,3.794,5.816,3.864)
}
function veil(w){
  const n=Math.round(w/.753),step=w/n
  B(0,1.09,0,w,2.18,.169,0x687678,'metal')
  B(0,.222,-.143,w,.216,.173,iron)
  for(let j=0;j<n;j++){
    const x=(j+.5)*step-w/2
    B(x,7.324,.05,step,10.427,.118,[0x91a9a8,0x83a5a5,0x87a2aa][j%3],'lit')
    B(x-step/2,7.319,-.054,.031,10.332,.097,0x759599,'metal')
  }
  for(let k=0;k<4;k++)B(0,2.179+k*3.384,-.165,w,.134,.172,0x729195,'metal')
  for(let j=0;j<=3;j++)B(w*(j/3-.5),6.263,-.255,.208,12.484,.213,0x526772,'metal')
}
// The conduits follow the perimeter. Short vertical drops reach the bays
// rather than crossing the central floor where material would be moved.
function service(w,stations){
  for(let i=0;i<3;i++){
    const y=4.033+i*.186
    tube(-w/2,y,-.445,w/2,y,-.445,.112,[red,0x1e658b,al][i])
  }
  C(0,4.994,-.432,.418,w,.418,al,'metal',0,0,H)
  for(let j=0;j<=6;j++){
    const x=(j/6-.5)*(w-.36)
    B(x,4.297,-.289,.061,.809,.726,ink,'metal')
    C(x,4.994,-.432,.456,.075,.456,steel,'metal',0,0,H)
  }
  for(const x of stations){
    B(x,1.875,-.48,.465,1.408,.195,white)
    B(x,1.839,-.589,.41,1.286,.062,slate)
    for(let i=0;i<3;i++){
      const c=[red,0x145dab,white][i],u=x-.143+.143*i
      C(u,3.382+i*.089,-.545,.067,1.719+i*.177,.067,c,'metal')
      C(u,2.026,-.634,.106,.079,.106,c,'metal',0,H)
      C(u,1.627,-.634,.102,.079,.102,c,'metal',0,H)
    }
  }
}
function hall(){
  for(const i of sides){
    T(i*7.906,0,12.827,-i*H);veil(12.354);service(12.11,[-3.749,.327,3.492]);P()
    B(i*1.935,.137,12.438,.089,.019,12.31,amber)
    B(i*7.066,.137,12.391,.087,.019,11.945,amber)
    for(const z of [10.316,14.384,18.137])B(i*4.46,.134,z,5.023,.018,.089,amber)
    B(i*4.881,11.634,12.827,.192,.758,12.22,steel,'metal')
  }
  T(0,0,18.982)
  veil(16);service(15.776,[-2.84,2.471])
  B(-5.404,2.59,-.447,3.777,4.987,.271,slate)
  B(-5.404,2.383,-.608,3.279,4.552,.084,0x95a1a8,'metal')
  for(let j=1;j<=19;j++)B(-5.404,.133+j*.221,-.674,3.271,.029,.046,steel)
  L(-5.404,3.383,-.711,2.984,.423,'DELIVERIES',ink,white)
  for(let i of sides){
    C(-5.404+i*1.846,.716,-.887,.196,1.185,.196,amber,'metal')
    C(-5.404+i*1.846,.916,-.887,.202,.224,.202,ink)
  }
  B(.024,5.831,-.379,8.163,1.107,.157,iron)
  L(.024,5.874,-.479,7.659,.894,'ENGINEERING HALL',iron,white)
  B(5.833,5.826,-.443,2.881,1.118,.151,navy)
  L(5.828,5.831,-.537,2.378,.956,'WMG',navy,white)
  B(0,1.721,-.416,3.831,2.039,.161,al)
  B(0,1.723,-.521,3.732,1.944,.088,white)
  L(0,2.344,-.581,3.459,.387,'MATERIALS   /   TERM ONE',white,ink)
  for(let i=0;i<4;i++){
    B(-.721,1.846-i*.212,-.582,1.521+.274*sin(7*i),.046,.027,slate)
    B(-1.628,1.846-i*.212,-.589,.062,.063,.025,i%2?red:ocean)
  }
  for(let j=0;j<6;j++)B(.389+j*.222,1.218+j*.063,-.581,.147,.28+.125*j,.023,j%3?navy:ocean)
  B(0,.779,-.634,3.867,.045,.19,slate)
  P()
  for(let k=0;k<4;k++){
    const x=-1.231+.811*k
    B(x,10.619,12.82,.061,.093,12.123,slate)
  }
  for(let j=0;j<4;j++){
    const z=6.881+j*3.818
    B(0,11.814,z,15.723,.497,.227,0x647885,'metal')
    B(0,10.519,z,15.287,.184,.184,slate,'metal')
    for(let k=0;k<9;k++)tube(-7.43+k*1.644,k%2?10.517:11.76,z,-5.786+k*1.644,k%2?11.76:10.517,z,.119,steel)
    for(let i of sides){
      tube(i*7.613,8.883,z,i*4.316,11.762,z,.176,al)
      B(i*3.834,10.112,z,.063,3.19,.058,ink)
      strip(i*3.834,8.492,z,4.491)
    }
  }
}
function desk(w,d,y){
  B(0,y-.051,0,w,.102,d,ash,'wood')
  B(0,y-.129,0,w-.068,.067,d-.069,iron,'metal')
  for(const i of sides){
    B(i*(w/2-.119),y-.189,0,.121,.276,d-.088,slate)
    for(const j of sides)B(i*(w/2-.119),(y-.01)/2, j*(d/2-.122),.094,y-.256,.094,iron,'metal')
  }
  shadow(0,.159,0,w*1.298,d*1.511)
}
function mug(x,y,z,r,c){
  T(x,y,z,r)
  C(0,.061,0,.106,.119,.106,c)
  C(0,.121,0,.092,.012,.092,c===white?0x817b6b:0x174344)
  C(.078,.066,0,.016,.064,.016,c)
  for(let i of sides)B(.061,.066+.029*i,0,.041,.014,.017,c)
  P()
}
function welcome(){
  desk(3.216,1.402,.942)
  B(0,.677,-.706,2.77,.316,.066,navy)
  L(0,.677,-.755,2.635,.209,'MEC   /   NEW ARRIVALS',navy,cream)
  T(-.618,.942,.018,-.09)
  B(0,.223,0,1.387,.446,.861,0xb58756,'wood')
  B(0,.445,0,1.316,.038,.803,cream)
  for(const s of sides){
    B(s*.691,.59,0,.042,.333,.847,0xc39c65,'wood',0,0,-.206*s)
    B(0,.515,s*.508,1.365,.254,.036,0xc99960,'wood',0,1.009*s)
  }
  B(.315,.243,-.438,.402,.173,.018,white)
  for(const i of sides){
    B(-.432+i*.072,.233,-.44,.027,.139,.022,ink)
    for(const j of sides)B(-.432+i*.072+.021*j,.285,-.44,.022,.074,.025,ink,'plain',0,0,j*.691)
  }
  B(-.432,.141,-.441,.241,.027,.022,ink)
  for(let k=0;k<7;k++)B(.211+.024*k,.232,-.452,.011,.082,.014,ink)
  // Twenty-eight wrapped mugs still in the carton.
  for(let k=0;k<4;k++)for(let n=0;n<7;n++){
    const x=-.542+.181*n,z=-.287+k*.196
    C(x,.504,z,.156,.093,.156,k%2?cream:white)
    mug(x,.483,z,.356*n+.113*k,(k+n)%3?white:ocean)
  }
  P()
  T(.875,.954,.148,.176)
  B(0,0,0,1.051,.015,.691,cream)
  for(let k=0;k<8;k++)B(0,.012,-.267+k*.073,.918,.006,.027,al)
  // Twelve on the newspaper. Forty in all, as the recording describes.
  for(let j=0;j<3;j++)for(let i=0;i<4;i++)
    mug(-.361+.228*i+.021*sin(9*j+8*i),.017,-.213+j*.214+.012*sin(i),.313*i-.249*j,(i+j)%3?ocean:white)
  P()
  B(.924,.957,-.399,.516,.026,.286,cream,'plain',-.05)
  for(let i=0;i<8;i++)for(let j=0;j<5;j++)B(.749+.049*i,.976,-.504+j*.047,.039,.009,.039,(i*j+i)%5?al:ink)
  C(1.304,.959,-.434,.025,.252,.025,red,'plain',0,H)
  C(1.304,.959,-.533,.027,.066,.027,ink,'plain',0,H)
}

function monitor(x,y,z,chart=true){
  T(x,y,z)
  B(0,.043,0,.328,.067,.21,slate)
  B(0,.209,0,.06,.375,.064,ink)
  B(0,.439,0,.766,.475,.08,ink)
  B(0,.438,-.052,.72,.418,.031,chart?0x0f3246:0x839aac,'lit')
  if(chart)for(let k=0;k<36;k++){
    const a=.453*k
    B(-.322+.0184*k,.436+.121*sin(a),-.079,.032,.008+.037*Math.abs(cos(a)),.009,0x76ddbb,'lit',0,0,1.13*cos(a))
  }
  else for(let i=0;i<5;i++)B(-.116,.571-.046*i,-.082,.347+.05*sin(i*43),.022,.014,white)
  B(0,.025,-.277,.412,.054,.151,ink)
  E(.334,.045,-.279,.072,.052,.135,slate)
  P()
}
function counter(){
  B(0,.573,0,3.822,.873,.917,navy)
  B(0,.985,0,3.963,.139,1.068,ash,'wood')
  B(0,.211,-.472,3.826,.156,.098,slate)
  L(0,.614,-.481,2.603,.288,'RECEPTION',navy,white)
  monitor(-.433,1.06,.192,false)
  for(let j=0;j<5;j++)B(.684,1.092+j*.055,-.117,.452,.054,.29,j%2?white:navy,'plain',j*.068)
  for(let j=0;j<7;j++)B(1.286,1.327,.373-j*.079,.376,.54,.072,j%2?ocean:slate)
}
function puzzle(){
  B(0,1.686,0,2.655,1.71,.113,steel,'metal')
  B(0,1.689,-.062,2.559,1.606,.042,white)
  L(-.146,2.288,-.099,1.447,.257,'6   ACROSS',white,navy)
  for(let i=0;i<7;i++)B((i-3)*.316,1.748,-.092,.024,.449,.017,ink)
  // Wrapping labels and three dots of dry marker on the whiteboard edge.
  for(let i=0;i<5;i++){
    B(-.177+.126*i,1.136,-.097,.058,.016,.013,al,'plain',0,0,.212*sin(3*i))
    B(1.071,1.203+.076*i,-.098,.079,.026,.016,i%3?red:ink)
  }
  for(const i of sides){
    B(0,1.748+i*.218,-.104,1.922,.023,.016,ink)
    B(0,1.748+i*.311,-.098,1.922,.168,.021,0xb6c5c7)
    B(i*1.065,.555,0,.076,.761,.076,slate)
    B(i*1.065,.238,0,.124,.088,.633,ink)
    for(let j of sides)C(i*1.065,.183,.253*j,.121,.083,.121,slate,'metal',0,0,H)
  }
  B(0,.917,-.124,2.771,.044,.161,al,'metal')
  for(let i=0;i<5;i++)C(-.746+.217*i,.966,-.114,.038,.157,.038,i%2?ink:red,'plain',0,0,H)
  shadow(0,.152,0,3.072,1.274)
}
function testFrame(){
  B(0,.353,0,2.166,.454,1.358,ink,'metal')
  shadow(0,.147,0,2.625,1.984)
  B(0,.638,0,2.033,.139,1.261,al,'metal')
  B(0,1.855,.433,1.578,2.541,.219,iron)
  B(0,2.007,.31,1.245,2.227,.038,0x43545f)
  for(const i of sides){
    B(i*.84,2.052,0,.35,2.839,1.059,navy,'metal')
    C(i*.613,2.039,-.147,.081,2.718,.081,al,'metal')
    B(i*.83,2.049,-.563,.193,2.622,.069,0x376181)
    for(let j=0;j<10;j++)B(i*.847,1.083+.199*j,-.613,.084,.019,.027,cream)
    // Telltales, side vents, wheel adjusters and fasteners break up the
    // silhouettes at shoulder height without any extra textures.
    B(i*.676,2.847,-.577,.019,1.144,.066,steel)
    for(let j=0;j<8;j++){
      B(i*1.022,1.93+.073*j,.048,.021,.038,.449,ink,'metal')
      C(.836*i,.883+.294*j,-.616,.035,.038,.035,steel,'metal',0,H)
    }
    B(i*1.114,2.167,-.234,.138,.721,.168,al,'metal')
    C(i*1.179,2.175,-.232,.279,.201,.279,ink,'metal',0,0,H)
    C(i*1.274,2.175,-.232,.243,.042,.243,cream,'plain',0,0,H)
    B(i*1.303,2.163,-.246,.019,.124,.019,red,'plain',0,.719)
    for(const j of sides){
      B(.852*i,.189,.497*j,.284,.114,.196,steel,'metal')
      C(.856*i,.126,.504*j,.138,.107,.138,slate,'metal')
    }
    T(i*1.03,0,.388)
    tube(0,.794,0,i*.206,.948,0,.052,ink)
    tube(i*.206,.948,0,i*.224,1.593,0,.051,ink)
    tube(i*.224,1.593,0,0,1.849,.003,.054,ink)
    P()
  }
  B(0,3.326,0,2.039,.446,1.103,white)
  B(0,3.059,0,1.406,.084,.711,ice,'lit')
  B(0,3.729,0,.562,.416,.496,al,'metal')
  B(0,3.888,0,.62,.102,.533,slate)
  B(0,3.339,-.578,.771,.217,.078,iron)
  for(let j=0;j<4;j++)C(-.233+j*.161,3.352,-.623,.083,.063,.082,j<3?ink:0x52cc82,'lit',0,H)
  C(-.833,.984,-.636,.163,.101,.163,amber,'metal',0,H)
  C(-.833,.984,-.698,.119,.072,.119,red,'metal',0,H)
  C(-.833,.984,-.745,.092,.026,.092,0xa12322,'metal',0,H)
  C(0,2.861,-.157,.247,.372,.247,steel,'metal')
  B(0,.882,-.16,1.046,.304,.73,slate,'metal')
  C(0,1.171,-.16,.282,.278,.282,al,'metal')
  B(0,1.393,-.167,.396,.209,.264,iron)
  B(0,1.478,-.299,.21,.141,.089,amber)
  for(let i=0;i<6;i++)C(.852,.769+i*.145,-.614,.057,.044,.057,i===0?red:ink,'plain',0,H)
  for(let k=0;k<7;k++)B(.717+.033*k,2.95,-.616,.023,.11,.022,k%2?amber:slate)
}
function demo(x,z,t){
  T(x,0,z)
  const y=2.411+.111*sin(t)
  B(0,y,-.152,1.379,.221,.658,al,'metal')
  B(0,y-.188,-.167,.396,.209,.268,ink)
  for(const i of sides){
    B(i*.511,y,-.512,.271,.176,.061,ink,'metal')
    for(const j of sides)C(i*.511+.084*j,y,-.55,.046,.03,.046,steel,'metal',0,H)
    E(i*.371,y-.018,-.167,.115,.082,.145,slate)
  }
  B(0,y-.286,-.299,.21,.14,.089,amber)
  C(0,(2.926+y)/2,-.157,.143,2.926-y,.143,white,'metal')
  B(0,(y+1.177)/2,-.189,.117,y-1.642,.068,0xd85f37,'metal')
  for(let i=1;i<5;i++)B(0,1.439+i*(y-1.699)*.196,-.227,.128,.016,.017,white)
  P()
}
function pallets(n){
  for(let i of sides)B(i*.544,.183,0,.162,.117,1.21,oak,'wood')
  for(let i=0;i<6;i++)B(0,.287,-.502+i*.199,1.452,.099,.169,ash,'wood')
  for(let i=0;i<n;i++){
    T(.023*sin(i*3),.607+i*.544,.05*cos(i*2),.068*sin(i*7))
    B(0,0,0,1.322,.541,.988,0xb48851,'wood')
    B(0,.006,0,.119,.547,.995,0xe6bd7c)
    for(let k of sides)B(k*.539,.002,0,.037,.553,1.017,slate)
    B(-.241,0,-.503,.332,.19,.022,white)
    for(let j=0;j<6;j++)B(-.344+.039*j,.022,-.519,.016,.104,.018,ink)
    P()
  }
  shadow(0,.156,0,1.819,1.809)
}
function bench(){
  desk(2.421,1.062,.94)
  monitor(-.499,.941,.088)
  for(let j=0;j<3;j++){
    B(.539,1.08+j*.271,.095,.862,.266,.659,white)
    B(.437,1.08+j*.271,-.247,.459,.138,.052,navy,'lit')
    for(let i=0;i<4;i++)C(.756+i*.053,1.08+j*.271,-.258,.041,.052,.041,i===3?red:slate,'metal',0,H)
  }
}
function cart(){
  B(0,.611,0,1.336,.837,.702,red,'metal')
  B(0,1.074,0,1.414,.093,.781,slate)
  for(let j=0;j<6;j++){
    B(0,.341+.108*j,-.363,1.212,.099,.04,0x9c3631)
    B(0,.372+.108*j,-.391,1.193,.028,.039,al,'metal')
  }
  for(let i of sides)for(let j of sides)C(i*.531,.183,.216*j,.131,.074,.131,slate,'metal',0,0,H)
  for(let k=0;k<5;k++)B(.273-.116*k,1.149,.071,.054,.052,.104+k*.043,steel,'metal',.444)
}
for(const i of sides){
  a.blocks.push([i*2.433,6.653,.341,.338],[i*7.664,12.827,.764,12.354])
  a.lights.push([i*3.788,3.381,2.623,.943],[i*3.763,3.456,6.17,1.131],
    [i*5.016,4.153,11.564,.833],[i*4.841,3.922,16.36,.946])
}
a.blocks.push([0,18.618,15.831,.764],[-5.404,18.1,3.927,.225])
a.lights.push([0,3.395,9.792,1.286],[-1.722,4.796,14.524,.747],[1.956,6.416,8.473,.624],[0,3.564,17.1,.973])
set(4.857,4.231,3.966,1.081,counter)
set(-4.5,8.86,2.736,.636,puzzle)
set(0,11.32,3.216,1.401,welcome)
set(4.854,12.418,2.604,1.404,testFrame)
set(4.854,16.245,2.604,1.404,testFrame)
set(-4.643,12.315,2.424,1.071,bench)
set(-3.842,15.968,1.476,1.213,()=>pallets(3),.121)
set(-5.477,16.298,1.476,1.213,()=>pallets(2),-.076)
set(-6.447,4.756,1.476,1.213,()=>pallets(2),-.195)
set(-4.621,3.773,1.476,1.213,()=>pallets(1),.133)
set(6.428,9.333,1.43,.796,cart,-H)
set(3.566,8.963,1.476,1.213,()=>pallets(1),.138)
visitor(5.077,5.26,-.112,128,true)
visitor(2.215,10.755,-1.552,351,true)
visitor(-5.242,6.898,2.596,378)
visitor(-4.76,11.189,3.188,267)
a.spots.push({x:-4.5,z:7.55,title:'Six across',
  get text(){
    return jobs()?.mecAcross?'Somebody’s underlined the word twice. On the next line, in much smaller writing, “Who’s got the milk?”':'The lab manager has copied Tuesday’s crossword onto a trolley board. The last space runs through six squares. “Worry about deadlines, or give particular emphasis to a word.”'
  },
  get actions(){
    const answer=()=>{
      game.jobs.mecAcross=true
      game.say('“Stress. Of course.” Forty mugs. One teaspoon.',4.3)
      game.audio?.snippet('mug')
      game.save()
    }
    return jobs()?.mecAcross?[['Put the pen back']]:[
      ['Nerves',()=>game.say('“Try saying the same word twice. Put the emphasis somewhere else.”',4.9)],
      ['Stress',answer],['Strain',()=>game.say('“That’s my other lecture.” Try the second half of the clue.',4.6)],['Leave them to it']]
  }
})
a.draw=()=>{
  hub();hall()
  for(const f of furniture)f()
}
a.animate=t=>{
  demo(4.854,12.418,t*1.096)
  demo(4.854,16.245,t*.796+2.17)
  if(jobs()?.mecAcross){
    L(-4.5,1.748,8.733,1.878,.411,'S T R E S S',white,navy)
    for(let i=-2;i<=2;i++)B(-4.5+.316*i,1.748,8.719,.012,.417,.013,ink)
  }
}
})()
// An open afternoon at IINM. Nine metres from the concrete to the roof.
// The machinery is scenery. The wall relief is an invented visitor exhibit.
;(()=>{
'use strict'
const a=rooms.all.find(r=>r.name==='IINM')
if(!a)return
const {PI,sin,cos,hypot,exp,atan2,min,max}=Math,H=PI/2,both=[-1,1]
const {box:B,cyl:C,ball:E,shadow:D,sign:L,push:T,pop:P}=G
const ivory=0xe9ece4,white=0xfbf8ef,steel=0x808f95,tin=0xb9c8ca,charcoal=0x3c4852,ink=0x172735,
  blue=0x19395c,sky=0xc6ebf7,gold=0xf6b332,red=0xc4352c,teal=0x146a71,
  leaf=0x76ac41,green=0x599535,alloy=0xb3c1c9,cyan=0x63dadf
const blocks=a.blocks=[]
const structures=[]
function place(x,z,w,d,yaw,draw){
  blocks.push([x,z,w,d,yaw])
  structures.push(()=>{T(x,0,z,yaw);draw();P()})
}
function line(x,y,z,X,Y,Z,w,c,m='metal'){
  const r=hypot(X-x,Z-z)
  C((x+X)/2,(y+Y)/2,(z+Z)/2,w,hypot(r,Y-y),w,c,m,atan2(x-X,Z-z),atan2(r,Y-y))
}
function shell(){
  B(0,.048,9.5,16,.16,19,0x939ea3,'stone')
  B(0,9.271,9.5,16,.286,19,0xb6c0c3)
  for(const k of both){
    B(7.99*k,4.568,9.5,.136,9.128,19,ivory)
    B(0,4.568,9.5+9.5*k,16,9.128,.136,ivory)
    B(7.854*k,.228,9.5,.173,.2,19,charcoal)
    B(7.791*k,1.163,9.5,.216,.218,19,steel,'metal')
    B(7.698*k,1.174,9.5,.057,.126,19,tin,'metal')
    B(7.826*k,4.113,9.5,.179,.052,19,steel)
    for(let j=0;j<12;j++){
      B(7.702*k,1.173,.811+1.564*j,.155,.146,.315,white)
      for(const s of both)C(7.616*k,1.176,.81+1.564*j+.067*s,.082,.036,.082,charcoal,'metal',H,H)
    }
    for(let j=0;j<4;j++){
      const z=2.499+4.61*j
      B(7.783*k,2.357,z,.234,1.48,3.864,ink)
      B(7.638*k,2.359,z,.078,1.315,3.777,0x7c98a4,'darkglass')
      B(7.536*k,2.688,z,.136,.062,3.807,tin)
      for(let n=-1;n<2;n++)B(7.533*k,2.368,z+n*.942,.132,1.41,.071,tin)
      B(7.667*k,1.619,z,.478,.082,3.907,alloy,'metal')
      // Ceiling services run between the roof trusses.
      B(7.583*k,4.574,.183+j*4.607,.231,9,.187,tin,'metal')
      if(k===1)B(0,8.86,z,15.69,.238,.252,0x7f949c,'metal')
      if(k===1)B(0,8.039,z,15.655,.162,.223,0x9eaeb5,'metal')
      for(let i=0;i<8;i++)line(i*k,i%2?8.813:8.056,z,(i+1)*k,i%2?8.056:8.813,z,.093,tin)
      for(const p of both)C(3.144*k,6.841,z+1.094*p,.029,2.458,.029,steel)
      B(3.144*k,5.638,z,.362,.169,2.756,tin,'metal')
      B(3.144*k,5.537,z,.314,.042,2.699,sky,'lit')
    }
    C(5.48*k,6.622,9.5,.633,18.84,.633,alloy,'metal',0,H)
    C(6.212*k,6.854,9.5,.212,18.823,.212,k<0?teal:0x915130,'metal',0,H)
    for(let j=0;j<13;j++)C(5.48*k,6.622,.403+1.516*j,.693,.069,.693,steel,'metal',0,H)
    B(3.45*k,.137,9.5,.074,.015,17.83,0xb7872e)
    for(const z of [1.39,8.682,13.266,18.366])B(5.565*k,.137,z,4.142,.015,.073,0xb7872e)
    // Ribbon glazing by the entrance. The gallery above is closed.
    B(4.76*k,2.02,.121,5.419,2.041,.104,ink)
    B(4.76*k,2.02,.19,5.246,1.935,.043,0x7e9caa,'darkglass')
    B(4.76*k,6.27,.121,5.416,1.927,.104,ink)
    B(4.76*k,6.27,.19,5.236,1.781,.043,0x93a8ac,'darkglass')
    for(let j=0;j<6;j++)for(const y of [2.02,6.27])B(k*(2.149+1.047*j),y,.246,.064,1.96,.074,alloy)
    B(k*.592,1.497,.121,1.179,2.761,.09,ink)
    B(k*.592,1.571,.19,1.037,2.298,.061,0x667d89,'darkglass')
    B(k*.593,1.237,.258,1.128,.076,.085,tin)
    B(k*.185,1.358,.317,.028,.349,.054,steel,'metal')
  }
  for(let i=-12;i<=12;i++)B(i*.615,9.085,9.527,.263,.101,18.923,alloy,'metal')
  L(0,3.085,.149,1.247,.288,'EXIT    ↑',0x137453,white,PI)
  L(0,6.67,18.791,5.884,.668,'WMG     /     IINM',blue,white)
  for(const k of both){
    B(k*5.875,2.563,18.793,3.587,4.754,.209,steel,'metal')
    for(let i=0;i<23;i++)B(k*5.875,.265+i*.197,18.656,3.393,.042,.083,alloy,'metal')
    B(k*5.873,.213,18.617,3.486,.163,.079,ink)
  }
  // Dado rails and a scuffed board at the back of the visitor route.
  B(0,1.341,18.762,3.768,1.916,.147,tin,'metal')
  B(0,1.341,18.66,3.679,1.803,.102,0x194c49)
  L(0,1.931,18.592,2.761,.32,'IINM     /     IMAGING',0x194c49,ivory)
  B(0,.487,18.521,3.771,.071,.207,alloy,'metal')
  for(let i=0;i<4;i++)B(.761+i*.148,.55,18.503,.108,.039,.034,i%2?gold:white)
  for(let j=-22;j<22;j++){
    const x=j*.065,X=x+.065,y=1.233+.274*cos(x*5)*cos(x),Y=1.233+.274*cos(X*5)*cos(X)
    B((x+X)/2,(y+Y)/2,18.591,hypot(.065,Y-y)+.005,.022,.012,white,'plain',0,0,atan2(Y-y,X-x))
  }
  // High display for the same relief shown on the bench below.
  B(0,4.249,18.772,7.32,3.544,.226,ink)
  B(0,4.25,18.623,7.105,3.352,.119,0x20394a)
}
// A jointed extraction arm with a hood at the working end.
function hood(x,z,dx,dz,y){
  const X=x+dx,Z=z+dz,mx=x+dx*.43,mz=z+dz*.43
  C(x,5.772,z,.302,1.437,.302,steel,'metal')
  line(x,5.075,z,mx,4.642,mz,.241,charcoal)
  line(mx,4.642,mz,X,y+.417,Z,.215,charcoal)
  for(const k of both){
    line(x+.143*k,5.074,z,mx+.142*k,4.651,mz,.037,gold)
    line(mx+.142*k,4.645,mz,X+.122*k,y+.426,Z,.034,gold)
  }
  for(const [a,b,c] of [[x,5.075,z],[mx,4.644,mz],[X,y+.419,Z]]){
    E(a,b,c,.328,.338,.328,ink,'metal')
    C(a,b,c,.212,.394,.212,gold,'metal',H,H)
  }
  G.cone(X,y+.25,Z,.783,.531,.783,steel,'metal')
  C(X,y,Z,.803,.094,.803,ink,'metal')
  C(X,y-.046,Z,.668,.038,.668,0x080e14)
}
function controls(x,y,z){
  T(x,y,z)
  B(0,0,0,.572,.862,.162,steel,'metal')
  B(0,.005,-.104,.518,.794,.084,ivory)
  B(0,.139,-.161,.424,.391,.031,ink)
  B(0,.139,-.184,.378,.342,.016,0x20455a,'lit')
  for(let i=0;i<7;i++)B(-.046,.255-i*.038,-.198,.143+.099*cos(i*6.1),.012,.011,cyan,'lit')
  for(let i=0;i<4;i++)C(-.167+.108*i,-.144,-.161,.064,.068,.064,i===0?green:ink,'metal',0,H)
  C(.152,-.282,-.175,.148,.065,.148,gold,'metal',0,H)
  C(.152,-.282,-.237,.089,.114,.089,red,'metal',0,H)
  P()
}
// Two different bays. The profile and colours are invented around the
// large green workshop equipment in the architects' published photograph.
function casing(n){
  D(0,.137,0,5.914,3.59)
  B(0,.362,0,4.445,.432,1.937,charcoal,'metal')
  B(0,.783,0,4.616,.717,2.053,green,'metal')
  B(.48,1.528,0,3.662,1.408,1.979,leaf,'metal')
  B(.53,2.271,0,3.611,.134,1.984,green,'metal')
  B(-1.735,1.208,0,.879,.824,1.938,leaf,'metal')
  C(-1.735,1.781,.227,.471,.496,.471,steel,'metal')
  G.cone(-1.735,2.105,.227,.849,.697,.849,alloy,'metal',0,PI)
  C(-1.735,2.545,.227,.864,.183,.864,tin,'metal')
  C(-1.735,2.649,.227,.928,.075,.928,charcoal,'metal')
  for(const k of both){
    B(1.154,1.562,1.012*k,1.893,1.146,.086,ivory)
    B(1.154,1.587,1.065*k,1.675,.913,.073,ink)
    B(1.154,1.587,1.115*k,1.558,.814,.046,0x325263,'darkglass')
    B(.429,1.495,1.188*k,.044,.539,.064,charcoal,'metal')
    for(let i=0;i<6;i++)B(-.599,.635+i*.034,k*1.038,1.327,.018,.016,0x3e602d)
    B(k*2.286,.901,0,.073,.707,1.736,leaf,'metal')
    for(let i=0;i<5;i++)B(k*2.341,.788+i*.081,0,.05,.035,1.176,green,'metal')
    for(const j of both)C(k*1.887,.197,.817*j,.143,.126,.143,ink,'metal')
  }
  controls(-.723,1.623,-1.039)
  // Inspection window, asset plate and isolator notice.
  L(-1.733,1.405,-.984,.546,.188,n===1?'BAY  01':'BAY  03',blue,white)
  B(-1.714,.898,-1.04,.315,.17,.018,gold)
  for(let i=0;i<4;i++)B(-1.814+.067*i,.898,-1.052,.032,.162,.011,charcoal,'plain',0,0,-.29)
  for(let i=0;i<2;i++)B(.582+i*.787,1.857,-1.141,.149,.103,.016,tin,'metal')
  C(1.79,2.007,-1.136,.045,.015,.045,0xb9d053,'lit',0,H)
  if(n===2){
    B(-.191,2.405,-.042,1.214,.149,.857,tin,'metal')
    for(let i=0;i<6;i++)B(-.675+i*.181,2.519,-.057,.099,.127,.693,steel,'metal')
  }
  C(2.044,2.529,.704,.046,.422,.046,steel,'metal')
  for(let i=0;i<3;i++)C(2.044,2.734+.091*i,.704,.098,.087,.098,[0x74c36e,gold,red][i],i?'plain':'lit')
}
function rollers(){
  D(0,.136,0,3.914,2.925)
  B(0,.357,0,3.171,.425,1.627,ink,'metal')
  B(0,.689,0,3.105,.431,1.595,green,'metal')
  for(const k of both){
    B(1.184*k,1.039,0,.716,1.694,1.849,leaf,'metal')
    B(1.184*k,1.899,0,.778,.114,1.862,green,'metal')
    C(1.187*k,2.059,0,.484,.239,.484,alloy,'metal')
    C(1.187*k,2.219,0,.393,.092,.393,charcoal,'metal')
    C(0,1.242,.408*k,.734,1.636,.734,tin,'metal',H,H)
    for(const s of both)C(k*1.2,1.155,s*.94,.289,.098,.289,green,'metal',0,H)
  }
  B(0,1.749,-.853,1.898,.069,.083,red,'metal')
  for(const k of both)B(1.076*k,1.421,-.988,.064,.43,.082,alloy,'metal')
}
function bench(){
  D(0,.143,0,4.78,2.393)
  B(0,1.013,0,3.39,.109,1.127,ink)
  for(const k of both){
    B(k*1.282,.585,0,.724,.796,1.047,tin,'metal')
    for(let i=0;i<4;i++){
      B(k*1.282,.291+i*.181,-.537,.674,.164,.061,ivory)
      B(k*1.282,.342+i*.181,-.584,.486,.026,.049,steel,'metal')
    }
    B(k*1.558,1.59,.45,.06,1.077,.065,alloy)
  }
  B(0,2.149,.418,3.312,.122,.34,tin,'metal')
  B(0,2.076,.374,3.122,.039,.188,sky,'lit')
  B(-.19,1.227,0,.62,.317,.59,charcoal,'metal')
  B(-.19,1.413,-.066,.559,.062,.561,steel,'metal')
  C(-.19,1.461,-.066,.252,.041,.252,teal)
  B(-.19,1.529,.216,.177,.415,.107,tin)
  B(-.19,1.757,.135,.223,.221,.431,ivory)
  C(-.19,1.664,-.048,.127,.183,.127,ink,'metal')
  for(let j=0;j<3;j++)B(.596,1.112+j*.048,-.172,.345,.047,.252,[white,teal,blue][j],'plain',j*.081)
  for(let j=0;j<4;j++){
    C(-1.379+.153*j,1.184,.037,.124,.224,.124,tin,'metal')
    C(-1.379+.153*j,1.314,.037,.139,.047,.139,j===2?gold:ink)
  }
}
function bay(){
  B(0,1.772,0,3.19,3.294,1.265,alloy,'metal')
  B(0,.613,-.668,3.101,.925,.123,white)
  B(0,2.051,-.68,2.931,1.781,.138,ink)
  B(0,2.121,-.78,2.807,1.543,.099,0x7192a5,'darkglass')
  B(0,1.878,-.846,2.93,.061,.074,tin,'metal')
  B(0,3.052,-.708,2.811,.107,.166,sky,'lit')
  for(let j=-1;j<2;j++){
    B(j*.952,.674,-.752,.897,.648,.084,ivory)
    B(j*.952,.867,-.832,.533,.043,.095,steel,'metal')
  }
  B(0,3.602,0,2.642,.46,1.033,steel,'metal')
  C(.16,5.206,0,.542,2.87,.542,tin,'metal')
}
// The little ridge, rendered from one indexed grid at all three scales.
// Compute normals on the convex and concave slopes before baking triangles.
function relief(){
  const nx=44,ny=24,verts=[],grid=[]
  function height(x,y){
    const v=y-.124*sin(8*x)+.047*cos(22*x)
    const w=.19+.08*cos(11*x+.7)+.069*sin(21*x)
    const h=exp(-39*v*v)*w+.09*exp(-147*(v+.196)**2)
      +.012*sin(42*x+28*y)*sin(x*31-y*18)+.042*(1+cos(x*19+7*y))
    return h*max(0,1-16*x**4)*max(0,1-16*y**4)
  }
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    const x=i/nx-.5,y=j/ny-.5,e=.002
    const u=(height(x-e,y)-height(x+e,y))/(10*e)
    const v=(height(x,y-e)-height(x,y+e))/(5*e)
    const l=hypot(u,v,1)
    grid.push([x,y,-height(x,y),u/l,v/l,-1/l])
  }
  // Clip narrow contour ribbons to the exact surface triangles. A
  // uniform offset toward the visitor keeps their ink clear of the relief.
  const inked=[]
  function clip(poly,h,k){
    const out=[]
    let p=poly[poly.length-1]
    for(const q of poly){
      const u=k*(p[2]+h),v=k*(q[2]+h)
      if((u<0)!==(v<0))out.push(q.map((val,i)=>p[i]+(val-p[i])*u/(u-v)))
      if(v>=0)out.push(q)
      p=q
    }
    return out
  }
  function triangle(u,v,w){
    verts.push(...u,...v,...w)
    const hi=-min(u[2],v[2],w[2]),lo=-max(u[2],v[2],w[2])
    for(let h=.058;h<=hi;h+=.058){
      if(h+.005<lo)continue
      const band=clip(clip([u,v,w],h,-1),h+.005,1)
      for(let i=2;i<band.length;i++)inked.push(...band[0],...band[i-1],...band[i])
    }
  }
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    const k=i+j*(1+nx),p=k+nx+1
    triangle(grid[k],grid[p],grid[k+1]);triangle(grid[k+1],grid[p],grid[p+1])
  }
  G.define('iinmRidge',verts)
  G.define('iinmContours',inked)
}
relief()
function photo(x,y,z,w,full,col){
  const h=w*.551
  T(x,y,z)
  B(0,0,0,w,h,.018,white)
  B(0,.013,-.018,w*.937,h*.845,.016,0x1d3743)
  if(full){
    G.iinmRidge(0,.012,-.028,w*.907,h*.808,w*.103,col,'plain')
  }else{
    B(0,.015,-.034,w*.304,h*.586,.019,ivory)
    G.iinmRidge(0,.014,-.045,w*.26,h*.363,w*.04,col,'plain')
    for(let j=0;j<7;j++)for(const k of both){
      C(k*w*.153,(j-3)*h*.087+.015,-.051,w*.024,.016,w*.024,ink,'plain',0,H)
    }
  }
  B(-w*.333,-h*.337,-.049,w*(full?.195:.105),h*.031,.014,white,'lit')
  P()
}
function printer(){
  D(0,.143,0,5.515,2.439)
  B(0,.501,0,3.942,.683,1.287,steel,'metal')
  B(0,.864,0,4.18,.099,1.379,ivory)
  for(const k of both){
    B(1.294*k,.549,-.642,1.253,.524,.065,ivory)
    B(1.294*k,.684,-.69,.573,.045,.071,charcoal,'metal')
    B(1.968*k,1.274,.451,.047,.787,.042,steel,'metal')
  }
  B(0,1.136,.431,3.934,.056,.064,tin)
  B(0,1.618,.436,3.958,.514,.077,0x284654,'cloth')
  for(const k of both){
    T(k*.526,1.598,.382,0,0,.047*k)
    photo(0,0,0,.949,k===1,0xc9b378)
    C(.021,.238,-.052,.041,.05,.041,k===1?gold:red,'metal',0,H)
    P()
  }
  B(0,1.856,.228,2.33,.06,.473,alloy,'metal')
  B(0,1.822,.195,2.247,.023,.299,paperLight,'lit')
  B(.03,1.105,-.185,.775,.361,.55,white)
  B(.03,1.084,-.468,.694,.146,.044,ink)
  B(.03,1.021,-.572,.533,.034,.181,charcoal,'metal')
  B(.03,1.303,-.185,.809,.061,.586,steel,'metal')
  B(-.204,1.233,-.471,.134,.041,.028,cyan,'lit')
  B(1.732,1.057,-.097,.559,.259,.482,ink)
  for(let i=0;i<3;i++){
    const x=1.901-i*.168
    C(x,1.211,-.069,.131,.074,.131,[sky,gold,green][i],'metal')
    C(x,1.103,-.346,.043,.018,.043,[sky,gold,green][i],'metal',0,H)
  }
  L(1.308,1.619,.389,.455,.126,'SCALE',teal,white)
  for(let i=0;i<4;i++)B(-1.416,1.006+i*.032,-.042,.468,.031,.322,[ink,tin,blue,ivory][i],'plain',i*.051)
  L(0,.612,-.673,1.261,.241,'POSTCARDS',blue,white)
  L(0,1.599,.48,1.99,.255,'IINM    /    IMAGING',teal,white,PI)
  for(const k of both)for(let j=0;j<4;j++){
    B(1.384*k,1.727-.066*j,.48,.495,.034,.018,tin)
  }
}
const paperLight=0xffedd2
function researcher(n){
  const c=n?0xd9e1df:ivory,hair=n?0x332c2b:0x614531,skin=n?0xb7815a:0xdebb98
  D(0,.144,0,.66,.688)
  for(const k of both){
    line(.092*k,.224,0,.104*k,.909,0,.146,blue,'cloth')
    G.trainer(.101*k,.192,-.034,1,.976,1,ink,'cloth')
    const x=k*.205
    line(x,1.449,0,x,1.126,-.126,.126,c,'cloth')
    line(x,1.127,-.125,.164*k,1.19,-.326,.107,c,'cloth')
    G.purl(.162*k,1.198,-.337,.075,.084,.122,skin,'skin')
    if(n)B(.161*k,1.218,-.384,.099,.024,.101,ink)
  }
  if(n)B(0,1.242,-.411,.427,.025,.275,teal,'metal',0,.18)
  G.outerwear(0,1.231,.008,1,1.087,.981,c,'cloth')
  C(0,.899,.014,.459,.297,.298,c,'cloth')
  B(.089,1.349,-.146,.081,.103,.017,teal)
  B(.089,1.333,-.157,.075,.067,.008,white)
  for(const k of both)line(k*.074,1.519,-.067,.089,1.401,-.155,.013,teal)
  B(-.097,1.024,-.142,.112,.083,.01,ivory)
  for(let j=0;j<5;j++)G.purl(0,.89+j*.117,-.142,.013,.013,.018,steel)
  C(0,1.55,.001,.138,.17,.125,skin,'skin')
  T(0,1.695,-.03,.061,n?-.247:-.064)
  G.face(0,0,0,1,1,1,skin,'skin')
  G.fringe(0,0,0,1,1,1,hair,'wool')
  B(0,.008,-.095,.186,.046,.021,0x578296,'darkglass')
  for(const k of both){
    B(k*.092,.012,-.026,.017,.016,.149,ink)
    G.purl(.087*k,-.018,.001,.035,.062,.031,skin,'skin')
  }
  G.purl(0,-.069,-.11,.056,.007,.012,0x8e5040)
  P()
}
// Coats for visitors. A row of hard hats above the lockers.
function checkIn(){
  D(0,.139,0,3.87,1.32)
  B(0,1.111,.048,3.592,1.918,.551,steel,'metal')
  B(0,.193,.044,3.547,.131,.59,charcoal)
  for(let j=-2;j<=2;j++){
    const x=j*.691
    B(x,1.158,-.239,.674,1.739,.064,j%2?tin:ivory)
    for(let i=0;i<4;i++)for(const y of [.432,1.715])B(x,y+i*.047,-.278,.311,.025,.018,steel)
    B(x,1.458,-.273,.244,.108,.017,ink)
    B(x,1.458,-.286,.212,.077,.014,white)
    C(x+.221,1.172,-.304,.077,.072,.077,charcoal,'metal',0,H)
    B(x+.221,1.065,-.356,.041,.164,.059,steel,'metal')
  }
  B(0,2.148,.079,3.674,.167,.612,charcoal,'metal')
  for(let j=-3;j<=3;j++){
    E(j*.419,2.307,.037,.256,.197,.313,j%2?white:gold)
    E(j*.419,2.245,-.057,.28,.056,.319,j%2?white:gold)
  }
  for(const k of both)B(k*.913,2.429,.017,.057,.501,.079,steel)
  L(0,2.636,-.092,2.721,.316,'WMG   /   VISITORS',blue,white)
}
function trolley(){
  D(0,.139,0,1.823,1.179)
  for(const k of both)for(const j of both){
    C(.476*k,.214,.244*j,.127,.075,.127,charcoal,'metal',H,H)
    C(.48*k,.624,.248*j,.038,.771,.038,tin,'metal')
  }
  for(const y of [.317,.614,.921]){
    B(0,y,0,1.093,.043,.642,steel,'metal')
    B(0,y+.038,-.314,1.137,.092,.045,tin,'metal')
  }
  C(0,1.015,.248,.042,1.073,.042,tin,'metal',H,H)
  for(const k of both)for(let j=-2;j<=2;j++){
    const x=.192*j,z=.119*k
    C(x,.413,z,.171,.143,.171,j%2?teal:ink)
    for(const y of [.347,.479])C(x,y,z,.189,.022,.189,ivory)
    C(x,.499,z,.057,.019,.057,ink)
  }
  B(.054,.706,.023,.883,.148,.441,0x8f613f,'wood')
  B(.054,.788,.023,.941,.034,.457,0xbf9265)
  for(let j=0;j<6;j++)B(-.313,.988+j*.017,-.033,.317,.018,.397,j%2?white:0x7691b1,'plain',j*.061)
  for(let j=0;j<3;j++){
    C(.187+.156*j,1.094,.013,.143,.214,.143,teal,'metal')
    C(.187+.156*j,1.212,.013,.159,.041,.159,white)
  }
}
function placard(){
  T(0,0,0,PI)
  B(0,.571,0,.084,.895,.077,steel,'metal')
  B(0,.161,0,.648,.047,.344,ink)
  B(0,1.301,0,.914,.892,.052,blue)
  L(0,1.582,-.032,.834,.154,'OPEN DAY',blue,white)
  L(0,1.377,-.032,.817,.146,'OCT  2018',blue,sky)
  for(let i=0;i<3;i++)B(.036*i,1.181-i*.063,-.034,.718-.071*i,.029,.016,ivory)
  P()
}
function pipes(){
  for(const k of both){
    for(let j=0;j<4;j++){
      const z=1.312+4.608*j
      B(6.626*k,7.997,z,2.01,.166,.139,steel,'metal')
      B(6.622*k,6.113,z,2.115,.097,.149,steel,'metal')
      for(const u of both){
        C(k*(6.618+u*.882),7.012,z,.048,1.945,.048,steel,'metal')
        if(!j)C(k*(6.678+u*.137),6.367,9.536,.104,18.796,.104,u<0?0xbd6631:0x47636c,'metal',0,H)
      }
      B(7.414*k,4.211,z,.189,1.212,.358,tin)
      B(7.415*k,4.147,z-.197,.109,.558,.054,blue)
    }
  }
}
place(-4.71,.728,3.628,.791,PI,checkIn)
place(3.977,4.446,1.194,.757,-.516,trolley)
place(-3.696,13.752,1.179,.739,.512,trolley)
place(2.814,.743,.932,.374,-.496,placard)
place(-5.71,5.62,4.733,2.448,H,()=>casing(1))
place(-5.769,10.739,3.234,2.06,.36,rollers)
place(-5.657,15.823,4.701,2.411,H,()=>casing(2))
place(6.796,4.258,3.295,1.747,-H,bay)
place(5.913,8.476,3.416,1.273,-H,bench)
place(6.774,12.68,3.295,1.747,-H,bay)
place(5.64,16.281,3.398,1.283,.377,bench)
place(.385,11.314,4.19,1.492,0,printer)
place(-3.947,7.519,.515,.584,-1.862,()=>researcher(1))
place(4.679,7.126,.539,.586,1.975,()=>researcher(0))
place(4.939,10.231,.579,.496,2.597,()=>cast.person({x:0,z:0,y:.13,seed:737,yaw:0,speed:0,phase:1},0))
blocks.push([0,18.766,3.77,.51])
a.draw=()=>{
  shell();pipes()
  for(const draw of structures)draw()
  hood(-5.48,5.36,.108,-1.028,2.91)
  hood(-5.48,10.118,-.114,.64,2.61)
  hood(-5.48,16.52,.073,-.1,3.174)
  hood(5.48,8.13,.05,.429,2.526)
}
a.lights=[[-2.84,5.46,2.497,1.49],[2.957,5.46,2.497,1.44],
  [-3.12,5.521,6.942,1.48],[3.12,5.521,6.942,1.465],
  [-3.12,5.525,11.458,1.428],[3.12,5.48,11.458,1.422],
  [-3.12,5.533,16.348,1.218],[3.12,5.531,16.348,1.263],
  [.375,1.972,11.169,.513],[-1.903,4.442,17.393,.725]]
a.sound='hall'
let started=-10
const mode=()=>window.game?.jobs?.iinmScale||0
a.animate=t=>{
  const which=mode(),small=which===1,copy=which===3
  const w=small?1.58:5.73,h=w*.438
  if(small){
    B(0,4.388,18.521,1.992,1.822,.048,ivory)
    for(let i=0;i<11;i++)for(const k of both){
      C(.99*k,4.392+(i-5)*.165,18.478,.079,.047,.079,ink,'plain',0,H)
      C((i-5)*.181,4.397+.911*k,18.478,.083,.047,.083,ink,'plain',0,H)
    }
  }
  G.iinmRidge(0,4.423,18.474,w,h,w*.119,copy?0xcf975c:small?0x789798:0x388489,'plain')
  if(!small)G.iinmContours(0,4.423,18.465,w,h,w*.119,copy?0x482817:0xc7e9d1,copy?'plain':'lit')
  B(-2.131,2.941,18.473,small?1.21:.635,.047,.032,white,'lit')
  L(1.536,2.935,18.453,2.794,.411,copy?'GREETINGS   /   IINM':small?'WHOLE  SAMPLE':'THE   MALVERNS',blue,white)
  if(which)C(2.454-.168*which,1.257,11.244,.12,.022,.12,gold,'lit')
  if(copy){
    const u=min(1,max(0,(t-started)*.93))
    T(.415,1.062,10.975-u*.337,0,-.137)
    B(0,0,0,.406,.012,.246,white)
    T(0,.011,0,0,H)
    G.iinmRidge(0,0,0,.351,.194,.03,0xb6794c)
    P();P()
  }
}
function turn(n){
  const S=game
  S.jobs.iinmScale=n;started=S.time
  S.audio?.pulse(716,387,.11,.087,'noise')
  if(n===3){
    for(let j=0;j<5;j++)S.audio?.pulse(403,j%2?482:285,.177,.064,'triangle',j*.184)
  }
  S.say(['','One square of scratched plastic. The big picture is back to stamp size.','There they are again. Six hills, give or take a thumbprint.','The printer shudders. “Greetings from the Malverns.” In tiny type underneath, “Coventry”.'][n],5)
  S.save()
}
a.spots.push({
  x:2.47,z:9.38,title:'A very small hill',
  get text(){return mode()===3?'The little print has curled up at one corner. There’s a whole tray of card left.':'“See the ridge on the wall? That’s the scratch I put in it getting it out of my pocket.” The demonstrator hands you the three-button remote.'},
  actions:[['Show the whole sample',()=>turn(1)],['Enlarge the scratch',()=>turn(2)],['Print a postcard',()=>turn(3)],['Give the remote back']]
})
})()
