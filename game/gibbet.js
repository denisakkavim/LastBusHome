// Gibbet Hill. Two ground-floor open days. Entrances, reel and back-board
// vignettes retain their original positions. Upper galleries are scenery.
;(()=>{
'use strict'
const {PI,sin,cos,hypot,atan2}=Math,{box:B,cyl:C,ball:E,push:T,pop:P,sign:L,shadow:shade}=G
const H=PI/2,both=[-1,1],milk=0xede8d7,paper=0xfff9e5,oak=0xad7547,ash=0xd6b381,ink=0x15212c,
 steel=0x829499,slate=0x37404a,white=0xe4e1da,night=0x234457,rose=0xbf4b40,
 pond=0x186162,berry=0x77354b,jade=0x326153,amber=0xe3a036,ice=0xc5e6f8
function wire(x,y,z,X,Y,Z,d,c){
  const l=hypot(x-X,z-Z)
  C((x+X)/2,(y+Y)/2,(z+Z)/2,d,hypot(l,Y-y),d,c,'metal',atan2(x-X,Z-z),atan2(l,Y-y))
}
function wing(name,shell){
  const a=rooms.all.find(a=>a.name===name)
  if(!a)return
  a.blocks=[];a.lights=[]
  const draw=[shell],actors=[]
  function set(fn,x,z,w,d,r=0){
    if(w)a.blocks.push([x,z,w,d,r])
    draw.push(()=>{T(x,0,z,r);fn();P()})
  }
  function person(x,z,seed,yaw=0,staff=false){
    set(()=>cast.person({x:0,z:0,seed,y:.13,yaw,speed:0,rest:1,social:true,staff}),x,z,.46,.44)
  }
  a.draw=()=>{for(const f of draw)f()}
  a.animate=()=>{for(const f of actors)f()}
  return {a,set,person,actors}
}
function pairDoor(x,z,r,sign,c){
  T(x,0,z,r)
  B(0,1.39,0,2.52,2.56,.16,ink)
  for(const i of both){
    B(i*.611,1.37,-.09,1.201,2.43,.093,c,'wood')
    B(i*.509,1.74,-.151,.31,1.063,.028,ink)
    B(i*.509,1.74,-.172,.26,.996,.022,0x446377,'darkglass')
    B(i*.611,.296,-.154,1.18,.315,.033,steel,'metal')
    B(i*.106,1.26,-.169,.132,.53,.059,steel,'metal')
    B(i*.102,1.26,-.257,.038,.418,.033,ink)
    for(const j of both)B(i*.102,1.26+j*.193,-.216,.036,.034,.085,ink)
  }
  B(0,2.974,.01,2.116,.427,.12,ink)
  L(0,2.974,-.061,2.04,.401,sign,ink,milk)
  P()
}
function pinboard(x,z,r,title,c){
  T(x,0,z,r)
  B(0,1.664,0,3.46,1.807,.063,steel,'metal')
  B(0,1.664,-.05,3.36,1.695,.052,c,'cloth')
  L(0,2.25,-.088,3.02,.33,title,c,paper)
  for(let j=0;j<6;j++){
    T(-1.35+j*.538,1.472+.071*sin(5*j),-.09,0,0,.11*sin(j*35))
    B(0,0,0,.422,.635,.018,[milk,0x7abdca,0xdb8557,0xf0cd65,paper,0xa9c5ac][j])
    B(0,.208,-.015,.352,.092,.015,c)
    for(let n=0;n<5;n++)B(0,.068-n*.064,-.018,.368-(n%3)*.044,.015,.017,slate)
    C(0,.281,-.023,.048,.046,.048,rose,'plain',0,H)
    P()
  }
  P()
}
function entrance(h,c,skylight=0){
  B(0,.021,9.5,16,.206,19,0xaba49a,'stone')
  if(skylight)for(const i of both)B(i*(4+skylight/4),h+.085,9.5,8-skylight/2,.17,19,white)
  else B(0,h+.085,9.5,16,.17,19,white)
  B(0,h/2,0,16,h,.14,white)
  B(0,h/2,19,16,h,.15,milk)
  B(0,.13,1.204,3.492,.01,2.31,slate,'cloth')
  for(let i=0;i<19;i++)B(0,.137,.2+i*.111,3.442,.009,.048,ink)
  pairDoor(0,.115,PI,'EXIT   ↓',c)
  for(const i of both){
    if(i<0){
      B(-8,.195,9.5,.14,.39,19,white)
      B(-8,h/2+1.541,9.5,.14,h-3.082,19,white)
      B(-8,1.735,1.441,.14,2.729,2.882,white)
      B(-8,1.735,16.073,.14,2.729,5.851,white)
    }else B(i*8,h/2,9.5,.14,h,19,white)
    B(i*7.915,.225,9.5,.14,.21,19,slate)
    B(i*5.19,1.73,.14,5,3.23,.117,ink)
    for(let j=0;j<4;j++){
      const x=i*(3.36+j*1.22)
      B(x,1.711,.215,1.15,3.074,.07,0x506c77,'darkglass')
      B(x,1.344,.27,1.188,.073,.078,steel)
      B(x,2.582,.278,1.19,.089,.074,ink)
    }
    B(i*1.917,.132,10.61,.104,.009,16.476,c)
  }
  B(0,.206,18.907,16,.177,.104,slate)
  courtyard()
}
function pot(){
  shade(0,.148,0,1.026,1.029)
  C(0,.452,0,.556,.662,.556,0x404a49,'metal')
  C(0,.753,0,.58,.08,.58,steel)
  C(0,.793,0,.526,.032,.526,0x30261e)
  for(let i=0;i<14;i++){
    const a=2.4*i,r=.24+.084*sin(i),h=1.344+.319*cos(i*11)
    wire(.056*sin(a),.773,.063*cos(a),r*sin(a),h,r*cos(a),.022,0x3f663a)
    E(.84*r*sin(a),h-.109,.84*r*cos(a),.167,.53,.036,[0x6a8b4d,0x54805a,0x295449][i%3],'plain',-a,.477+.36*sin(i))
  }
}
function studyChair(x,z,a,c){
  T(x,0,z,a)
  B(0,.593,0,.49,.076,.446,c,'cloth')
  B(0,.817,.208,.488,.436,.075,c,'cloth',0,.13)
  for(const i of both)for(const j of both)C(.188*i,.346,.153*j,.032,.44,.032,steel,'metal')
  P()
}
function folio(x,y,z,r,c){
  T(x,y,z,r)
  B(0,0,0,.2,.03,.31,c)
  B(0,.002,-.009,.178,.028,.291,milk)
  B(.139,.009,0,.015,.013,.229,night,'plain',.12)
  P()
}
function windowStrip(x,z,r,n,y,h){
  T(x,0,z,r)
  B(0,y,0,n*1.14,h,.076,ink)
  for(let j=0;j<n;j++){
    const u=(j-(n-1)/2)*1.14
    B(u,y,-.048,1.054,h-.119,.059,0x6f8790,'darkglass')
    B(u,y+.272*h,-.126,1.16,.076,.125,steel,'metal')
  }
  B(0,y-h/2,-.107,n*1.14,.091,.285,ash,'wood')
  P()
}
function cup(x,y,z){
  C(x,y+.098,z,.141,.198,.141,paper)
  C(x,y+.111,z,.152,.082,.151,0xa76b3c)
  C(x,y+.204,z,.159,.034,.159,ink)
  C(x,y+.223,z,.135,.015,.135,ink)
}
// A small, enclosed light court in the study windows. Reuse distant
// autumn trees, then let the sky change behind them as time passes.
function courtyard(){
  T(-7.942,0,8.015,H)
  for(let i=0;i<=9;i++)B(-5.13+i*1.14,1.767,0,.073,2.812,.151,steel,'metal')
  B(0,2.498,0,10.269,.072,.149,steel,'metal')
  B(0,.424,-.07,10.36,.091,.328,ash,'wood')
  B(0,.053,4.912,15.9,.136,9.806,0x867764,'paving')
  for(let i of both)B(7.84*i,2.481,4.988,.188,4.968,9.611,0x9f6849,'brick')
  B(0,1.305,9.348,15.674,2.613,.178,0x7b533d,'brick')
  B(0,2.628,9.347,15.682,.122,.283,milk,'stone')
  for(let j=-3;j<=3;j++)B(j*2.212,1.285,9.213,.147,2.57,.177,0x724730,'brick')
  B(-.326,.278,5.179,11.785,.343,2.504,0x6d5f4e,'stone')
  B(-.326,.465,5.179,11.806,.051,2.543,0xa99d85)
  B(-.326,.513,5.179,11.478,.052,2.216,0x484729,'grass')
  T(0,.535,0)
  if(window.worldArt?.tree)for(let j=0;j<4;j++)worldArt.tree(-4.738+j*2.911,5.581,4.24+.72*sin(j*4.976),4317+j*317,1)
  P()
  if(G.sward)for(let j=0;j<39;j++){
    G.sward(-5.702+j*.28,.524,4.639+.193*sin(j),.692,.67+.211*sin(j*91),.707,j%2?0x6d7725:0x9b912e,'grass',j*2.188)
    G.windrow(-5.781+j*.31,.135,3.343+1.091*cos(j),1.069,1.145,.806,j%3?0xbd611e:amber,'cloth',j)
  }
  for(let i of both){
    B(i*2.985,.57,2.566,2.3,.078,.597,oak,'wood')
    B(i*2.985,.922,2.828,2.268,.506,.087,oak,'wood',0,.143)
    for(let j of both)B(i*2.985+.831*j,.331,2.597,.101,.426,.413,slate)
  }
  P()
}
function bistro(){
  B(0,.582,0,5.233,.892,1.048,oak,'wood')
  B(0,1.059,0,5.31,.091,1.148,0x422e24,'stone')
  for(let j=0;j<40;j++)B(-2.533+j*.13,.584,-.53,.105,.877,.039,ash,'wood')
  B(0,.976,-.547,5.2,.028,.028,0xffd686,'lit')
  B(0,.206,-.556,5.179,.142,.043,ink)
  shade(0,.147,0,6.034,1.653)
  // Paper cups, a two-group machine and a labelled tin under the warming light.
  T(1.273,1.109,.064)
  B(0,.276,0,1.05,.521,.62,steel,'metal')
  B(0,.437,-.188,1.03,.201,.369,ink)
  for(let i of both){
    C(.23*i,.315,-.31,.155,.106,.159,ink,'metal')
    wire(.23*i,.293,-.37,.23*i+.09,.285,-.525,.047,ink)
    for(let j=0;j<4;j++)C(.222*i-.142+.099*j,.458,-.382,.044,.031,.044,j?ice:rose,'lit',0,H)
    for(let j=0;j<6;j++)C(.714*i,.102+.041*j,.06,.121,.194,.118,milk)
  }
  B(0,.061,-.292,1.01,.061,.326,ink)
  P()
  B(-1.34,1.16,0,1.966,.109,.71,steel,'metal')
  for(let k=0;k<3;k++)for(let i=0;i<7;i++){
    const x=-2.111+i*.25,z=-.218+k*.206
    B(x,1.237,z,.21,.046,.175,paper)
    E(x,1.304,z,.201,.113,.156,k===0?oak:k===1?0xc68949:0x743a27)
    if(!k)for(let p=0;p<3;p++)E(x-.045+.043*p,1.351,z+.022*sin(i*p),.014,.014,.056,p===2?0xd2a56c:milk,'plain',.22)
  }
  for(let i of both)C(-1.34+i*.911,1.487,.012,.038,.65,.038,steel,'metal')
  B(-1.34,1.805,.029,1.981,.093,.735,slate)
  B(-1.34,1.749,0,1.811,.032,.517,0xffd88c,'lit')
  B(0,1.109,-.041, .83,.058,.36,ink)
  B(0,1.255,.103,.385,.279,.045,slate,'plain',0,-.142)
  B(-.111,1.126,-.39,.191,.012,.099,paper)
  B(.231,1.126,-.339,.166,.024,.114,0x14509c)
  B(.231,1.141,-.339,.145,.012,.092,0x233558)
  C(.237,1.163,-.352,.072,.033,.072,0x75412a,'wood')
  E(.237,1.218,-.352,.038,.092,.038,0x9f6734,'wood')
  for(let i=0;i<9;i++)C(-.18+.017*i,1.135,-.4,.012,.004,.012,berry)
  B(.03,.614,2.979,5.431,.953,.742,slate)
  B(.03,1.127,2.984,5.466,.083,.781,ash,'wood')
  B(0,2.289,3.134,5.429,1.602,.136,oak)
  B(0,2.289,3.046,5.33,1.519,.087,0x243331)
  L(0,2.766,2.99,4.138,.411,'CAFÉ GIBBET HILL',0x243331,paper)
  for(let n=0;n<3;n++){
    const u=(n-1)*1.638
    for(let i=0;i<6;i++){
      B(u-.196,2.39-i*.114,2.995,.819+.206*sin(i+2*n),.032,.018,white)
      B(u+.453,2.39-i*.114,2.995,.21,.04,.018,amber)
    }
    C(u,2.798,.045,.032,1.529,.032,ink,'metal')
    C(u,2.007,.045,.309,.241,.309,0xb76438,'metal')
    C(u,1.879,.045,.253,.036,.253,paper,'lit')
  }
}
function lounge(){
  shade(0,.148,0,2.786,1.417)
  B(0,.399,0,2.159,.391,.856,0x422431)
  for(const i of both){
    B(.985*i,.516,-.015,.218,.581,.829,berry)
    E(.99*i,.799,-.021,.213,.102,.791,berry)
    B(i*.427,.589,-.082,.822,.188,.692,0x894052)
    B(i*.427,.648,-.423,.806,.023,.023,0xbb6975)
    B(i*.427,.539,-.425,.806,.018,.021,0x5c2332)
    B(i*.427,.861,.263,.837,.756,.214,berry,'plain',0,.117)
    for(let j=0;j<3;j++)E(i*(.195+.22*j),.923,.164,.032,.036,.028,0x5c2332)
  }
}
function study(){
  B(0,.823,0,3.548,.077,.989,ash,'wood')
  for(const i of both){
    B(i*1.537,.477,0,.107,.671,.762,slate)
    B(.844*i,1.086,0,.067,.445,.081,ink)
    B(.844*i,.889,0,.24,.049,.232,ink)
    B(.844*i,1.239,0,.642,.41,.064,ink)
    B(.844*i,1.239,-.044,.596,.36,.029,0x426789,'lit')
    for(let j=0;j<5;j++)B(.844*i-.094,1.368-j*.052,-.064,.251+.034*cos(j),.02,.015,white)
    B(.844*i,.889,-.318,.432,.053,.157,slate)
    studyChair(.875*i,-.89,.12*i,0x496b7c)
  }
  folio(0,.881,-.216,.13,rose)
}
function trolley(){
  B(0,1.589,0,1.913,1.243,.112,slate)
  B(0,1.59,-.072,1.794,1.126,.049,0xb0cac8,'lit')
  for(let i=0;i<8;i++)B(-.342,2.012-i*.117,-.102,.733+.093*sin(i*2),.036,.012,night)
  for(let j=0;j<24;j++){
    const q=2*PI*j/24,v=q+2*PI/24
    G.tri([.47,1.611,-.12],[.47+.348*sin(q),1.611+.348*cos(q),-.12],
      [.47+.348*sin(v),1.611+.348*cos(v),-.12],j<10?berry:j<18?pond:amber)
  }
  for(const i of both){
    B(.702*i,.587,0,.062,.752,.093,steel,'metal')
    B(.702*i,.231,0,.102,.08,.712,slate)
    for(const j of both)C(.702*i,.171,.29*j,.098,.062,.098,ink,'metal',H,0,H)
  }
}
function bookshelf(){
  const rnd=G.rand(301)
  B(0,1.151,0,2.034,2.064,.286,oak,'wood')
  for(let j=0;j<5;j++){
    const y=.179+j*.399
    B(0,y,-.079,2.048,.041,.383,ash,'wood')
    for(let k=0;k<(j===2?14:21);k++){
      const h=.243+.1*rnd()
      B(-.896+.089*k,y+.021+h/2,-.18,.079,h,.199,[slate,berry,pond,amber,milk][Math.floor(rnd()*5)],'cloth')
      B(-.896+.089*k,y+.094,-.284,.074,.038,.018,paper)
    }
  }
}
function medHall(){
  entrance(7.821,night)
  B(-4.95,.134,10.009,5.919,.018,16.673,0x606471,'cloth')
  B(4.97,.134,14.35,5.939,.019,8.97,0xbd935f,'wood')
  for(let i=0;i<28;i++)B(0,.128,2.67+.578*i,3.811,.007,.021,0x66655f)
  for(const i of both){
    B(i*4.993,3.613,9.5,5.94,.241,18.96,milk)
    B(i*2.029,3.612,9.5,.155,.266,18.953,oak,'wood')
    B(i*2.11,4.202,9.5,.048,.989,18.99,0x6e8790,'darkglass')
    B(i*2.068,4.747,9.5,.116,.102,18.962,ink)
    for(let j=0;j<13;j++)B(i*2.061,4.22,.499+j*1.495,.074,1.043,.062,steel)
    for(let j=0;j<4;j++){
      const z=2.07+j*4.695
      windowStrip(i*7.9,z,-i*H,3,5.631,2.93)
      B(i*5,3.45,z,2.51,.069,.242,ink)
      B(i*5,3.4,z,2.48,.043,.203,ice,'lit')
      B(i*2.159,1.791,z,.249,3.411,.249,steel,'metal')
    }
    B(i*.931,7.668,9.5,1.796,.237,18.983,ice,'lit')
  }
  for(let j=0;j<11;j++)B(0,7.45,.39+j*1.796,4.138,.207,.124,steel,'metal')
  B(0,6.075,18.845,14.231,2.945,.093,night)
  for(let i=0;i<5;i++){
    T(0,6.136,3.813+i*3.257)
    C(0,.722,0,.032,1.465,.032,slate)
    C(0,0,0,.596,.242,.596,0xb29657,'metal')
    C(0,-.134,0,.513,.058,.513,paper,'lit')
    P()
  }
  B(0,3.649,9.183,4.013,.941,.129,night)
  L(0,3.859,9.106,2.334,.381,'WARWICK',night,paper)
  L(0,3.438,9.106,3.614,.418,'MEDICAL SCHOOL',night,paper)
  B(0,3.666,9.102,3.081,.026,.028,amber)
  L(0,3.659,9.263,3.603,.444,'GLT3    →     EXIT    ↑',night,milk,PI)
  for(let j=-4;j<=4;j++)B(j*1.37,6.083,18.76,.168,2.914,.161,0x285475)
  for(let j=0;j<3;j++){
    B(1.837,1.591,5.442+j*1.254,.048,.143,.185,milk)
    B(1.802,1.588,5.442+j*1.254,.029,.078,.081,night)
  }
  B(1.917,3.111,4.839,1.449,.391,.148,ink)
  B(1.917,3.338,4.839,.043,.419,.057,steel)
  L(1.917,3.111,4.747,1.412,.369,'←  GLT3',ink,milk)
  B(-1.957,3.111,5.022,1.632,.4,.148,berry)
  B(-1.957,3.343,5.022,.043,.441,.057,steel)
  L(-1.957,3.111,4.934,1.596,.368,'BioMed Grid',berry,paper)
  B(4.925,1.801,4.959,5.895,3.361,.199,night)
  pairDoor(4.837,4.754,0,'GLT3',oak)
  B(4.942,1.802,7.002,5.909,3.389,4.016,white)
  B(1.963,1.728,7.012,.066,3.138,3.877,night)
  for(let j=0;j<3;j++){
    const z=5.746+j*1.254
    B(1.919,1.288,z,.072,2.33,.958,oak,'wood')
    B(1.869,1.689,z,.047,1.069,.316,0x4d6b75,'darkglass')
    B(1.828,1.226,z+.365,.064,.389,.069,steel,'metal')
  }
  windowStrip(7.861,12.219,-H,5,1.771,2.58)
  pinboard(0,18.801,0,'MOCK INTERVIEWS    /    14.00',night)
}
const med=wing('Warwick Medical School',medHall)
if(med){
  const {a,set,person,actors}=med
  a.blocks.push([4.913,6.879,5.983,4.306],[-7.893,9.5,.372,18.9],[7.893,9.5,.372,18.9])
  for(const i of both)for(let j=0;j<4;j++){
    const z=2.07+j*4.695
    a.blocks.push([i*2.159,z,.253,.252])
    a.lights.push([i*4.451,3.055,z,.896])
  }
  for(const z of [4.01,8.09,12.2,16.44])a.lights.push([0,4.121,z,1.122])
  set(bistro,4.906,14.611,5.297,1.141)
  a.blocks.push([4.94,17.59,5.48,.76])
  set(bookshelf,-4.61,18.551,2.047,.54)
  set(lounge,-5.019,10.826,2.165,.881,.241)
  set(lounge,-6.799,9.246,2.175,.947,H)
  set(study,-5.016,15.478,3.557,1.071)
  for(const i of both)a.blocks.push([-5.016+.875*i,14.588,.558,.548])
  set(trolley,-5.836,5.689,1.93,.73,.625)
  set(pot,6.953,3.836,.569,.562)
  set(pot,-2.884,6.666,.568,.561)
  set(()=>{
    C(0,.552,0,.115,.774,.115,slate,'metal')
    C(0,.169,0,.671,.092,.672,ink)
    C(0,.923,0,1.162,.09,1.162,ash,'wood')
    cup(.165,.977,-.192);folio(-.18,.986,.032,.344,berry)
  },-5.148,9.225,1.169,1.167)
  person(1.23,6.041,42,H,true)
  person(1.21,7.814,39,H,true)
  person(1.16,8.558,87,.078)
  person(-3.317,4.932,131,-1.73)
  person(5.478,15.671,11,.024,true)
  person(5.703,13.399,548,3.384)
  person(6.258,12.359,151,3.731)
  set(()=>{
    C(0,.621,0,.095,.947,.095,slate,'metal')
    C(0,.188,0,.561,.089,.561,ink)
    C(0,1.119,0,1.043,.103,1.043,ash,'wood')
    cup(.218,1.175,.079);folio(-.154,1.189,.021,.449,0x457935)
    shade(0,.148,0,1.194,1.101)
  },6.879,10.296,1.051,1.051)
  a.zones=[{x:-5.328,z:10.219,name:'BioMed Grid',sound:'quiet',contains:p=>p.x< -2.083&&p.z>3.85},
    {x:4.901,z:13.2,name:'Café Gibbet Hill',sound:'cafe',contains:p=>p.x>2.031&&p.z>9.075}]
  a.spots.push({x:4,z:13.2,title:'Tenth one free',
    get text(){
      return window.game?.jobs?.gibbetCup?'The old stamp sits in its little blue ink tray. They’re letting the next person use a card from Café Library.':'Nine stamps and one little square of soggy card. Someone at the front has left their purse in a locker. “You can use mine,” you hear yourself say. Then you remember you walked all the way up here for a hot drink.'
    },
    get actions(){
      function stamp(i){
        game.jobs.gibbetCup=i;game.audio?.snippet('mug')
        game.say(i===1?'“I’ll save you a seat.” A chair squeaks across the floor.':'One tea. Someone starts a second card for you.',4.8)
        game.save()
      }
      return window.game?.jobs?.gibbetCup?[['Pocket the new card']]:[['Pass it down the queue',()=>stamp(1)],['Keep it for a tea',()=>stamp(2)],['Let the queue go ahead']]
    }
  })
  actors.push(()=>{
    const choice=window.game?.jobs?.gibbetCup
    if(!choice)return
    cup(choice===1?5.313:4.575,1.108,14.26)
    C(4.868,1.141,14.247,.036,.006,.036,0x263f75)
  })
}

// Two paper stencils repeat in the suspended atrium mobile and the workshop.
function leaf(kind,r,c){
  const dark=kind===1?0x653f28:0x413d1b
  const strand=(x,y,X,Y)=>B((x+X)/2,(y+Y)/2,-.016,hypot(x-X,y-Y),.011*r,.015,dark,'plain',0,0,atan2(Y-y,X-x))
  strand(0,-.55*r,0,.48*r)
  if(kind===1){
    const profile=[[0,-.38],[.064,-.425],[.12,-.385],[.102,-.327],[.177,-.303],[.187,-.227],[.127,-.168],
      [.207,-.11],[.233,-.035],[.164,.022],[.167,.056],[.263,.123],[.252,.193],[.188,.233],[.108,.207],
      [.157,.308],[.165,.369],[.099,.386],[.067,.365],[.066,.444],[.026,.5],[0,.521]]
    for(const i of both){
      for(let n=1;n<profile.length;n++){
        const [x,y]=profile[n-1],[X,Y]=profile[n]
        const v=[i*x*r,y*r,0],w=[i*X*r,Y*r,0],o=[0,y*r,0],p=[0,Y*r,0]
        if(x)G.tri(o,v,w,c)
        if(X&&Y!==y)G.tri(w,p,o,c)
      }
      for(let k=0;k<4;k++)strand(0,(-.344+.176*k)*r,i*r*[.137,.193,.217,.123][k],r*(-.254+.192*k))
    }
  }else{
    for(let j=0;j<4;j++)for(const i of both){
      const y=(-.382+.163*j)*r,w=(.334-.028*j)*r,t=(.191+.019*j)*r
      const tip=[i*w,y+t,0],p=[0,y,0],o=[i*w*.48,y+t*.97,0],q=[i*w*.586,y+.12*t,0]
      G.tri(tip,p,o,c);G.tri(tip,q,p,c);strand(0,y,tip[0]*.91,y+.899*t)
    }
    G.tri([-.087*r,.369*r,0],[0,.511*r,0],[0,.23*r,0],c)
    G.tri([.087*r,.369*r,0],[0,.23*r,0],[0,.511*r,0],c)
  }
}
function seat(){
  B(0,.563,0,2.872,.08,.766,oak,'wood')
  shade(0,.145,0,3.392,1.019)
  for(const i of both){
    B(i*1.221,.339,0,.083,.423,.609,steel,'metal')
    B(i*1.221,.177,0,.143,.074,.654,ink)
  }
  for(let n=-3;n<=3;n++)B(0,.614,.098*n,2.89,.058,.086,ash,'wood')
}
function shoes(){
  seat()
  T(.116,.654,0,.13)
  B(0,0,0,.651,.015,.516,milk)
  B(0,.011,.149,.583,.009,.068,slate)
  for(let i=0;i<7;i++)B(0,.01,-.212+.043*i,.533,.009,.016,steel)
  for(const i of both){
    T(i*.089,.023,.024,i*.102)
    G.trainer(0,.035,0,1.11,1,1.11,0x29363b,'wool')
    G.trainer(0,-.002,0,1.116,.262,1.116,0x734327)
    for(let j=0;j<3;j++)B(0,.082+j*.012,-.122+.023*j,.078,.012,.012,milk,'plain',0,.418)
    for(let j=0;j<5;j++)E(.071*i,.023+.011*sin(j),-.129+.042*j,.036,.041,.057,0x623518)
    P()
  }
  P()
  for(let i=0;i<7;i++)E(-.419-.112*i,.659,.109*sin(i*87),.038+.022*sin(i),.026,.052,0x764c32)
}
function reception(){
  B(0,.603,0,4.021,.963,1.129,0x467872)
  B(0,1.113,0,4.173,.116,1.231,ash,'wood')
  B(0,.208,-.564,4.013,.181,.055,ink)
  for(let i=0;i<22;i++)B(-1.906+i*.181,.35,-.577,.108,.145,.059,ash,'wood')
  L(0,.707,-.588,3.263,.386,'SLS    /    RECEPTION',0x467872,paper)
  B(.882,1.241,.019,.431,.071,.23,ink,'metal')
  B(.882,1.364,.012,.068,.295,.086,ink)
  B(.882,1.534,-.006,.764,.473,.086,slate,'metal')
  B(.882,1.536,-.052,.216,.062,.014,milk)
  wire(1.068,1.332,.01,1.157,1.186,.331,.024,ink)
  for(let i=0;i<7;i++)folio(-1.115,1.189+.032*i,.059,.119*sin(i*61),i%3?jade:amber)
  for(let j=0;j<4;j++){
    const x=-.705+.367*j
    B(x,1.356,-.398,.317,.391,.051,[0x62844e,milk,0x769eb5,0xb1712a][j],'plain',0,.269)
    B(x,1.453,-.403,.242,.112,.017,night,'plain',0,.269)
    for(let k=0;k<4;k++)B(x,1.373-.046*k,-.43-.012*k,.259,.016,.029,ink,'plain',0,.267)
  }
  shade(0,.152,0,5.114,2.41)
}
function press(){
  B(0,.718,0,3.201,.114,1.141,ash,'wood')
  B(0,1.712,.413,3.194,1.971,.156,oak,'wood')
  for(const i of both)B(1.403*i,.411,0,.146,.56,.941,slate)
  B(0,1.707,.302,3.059,1.799,.096,0xb78751)
  B(0,1.456,.232,.944,1.233,.023,milk)
  L(0,2.304,.233,2.54,.312,'TOCIL WOOD    /    OCTOBER',0xb78751,ink)
  for(const i of both){
    T(1.012*i,1.548,.186,0,0,i*.108)
    B(0,0,.039,.715,.962,.022,paper)
    leaf(i<0?1:2,.792,i<0?amber:jade)
    P()
    B(1.084*i,.808,-.117,.511,.058,.368,slate)
    B(1.084*i,.846,-.12,.461,.03,.318,i<0?0xbb5627:jade)
    C(.384*i,2.002,.202,.048,.043,.048,berry,'plain',0,H)
  }
  C(-.029,.819,-.193,.086,.471,.086,ink,'plain',0,0,H)
  B(-.039,.815,-.416,.075,.076,.221,0x94402c)
  B(-.029,.818,-.334,.476,.034,.038,steel)
  for(const i of both)B(i*.231,.82,-.255,.018,.034,.193,steel,'metal')
  shade(0,.142,0,4.248,2.037)
}
function atrium(){
  entrance(8.974,jade,6.264)
  B(0,.131,9.5,3.737,.012,14.633,0x86816b,'stone')
  // A pinned run of society flyers around the student printmaking display.
  for(const i of both){
    T(7.851*i,0,i>0?15.783:17.047,-i*H)
    B(0,1.749,0,i>0?4.342:2.652,1.867,.082,steel,'metal')
    B(0,1.751,-.041,i>0?4.205:2.526,1.741,.053,i>0?0x283d46:jade,'cloth')
    for(let j=i>0?0:1;j<(i>0?5:4);j++){
      T(-1.598+j*.811,1.701+.161*sin(j*4.591),-.077,0,0,.078*sin(j*11.13))
      B(0,0,0,.693,.969,.016,milk)
      B(0,.347,-.014,.614,.194,.015,[jade,berry,amber,slate,pond][j])
      C(-.124,.041,-.02,.312,.026,.312,j%2?0xbb7134:0x3b6f65,'plain',0,H)
      for(let k=0;k<3;k++)B(.178,.102-.072*k,-.023,.223,.026,.016,slate)
      for(let k=0;k<4;k++)B(0,-.207-.061*k,-.022,.517+.057*sin(k*4.69),.025,.014,slate)
      C(0,.416,-.033,.041,.039,.041,rose,'plain',0,H)
      P()
    }
    P()
  }
  for(let j=0;j<22;j++)B(0,.142,2.646+j*.635,3.743,.009,.022,0xb0b19d)
  for(let i of both){
    B(5.571*i,3.539,9.507,4.898,.286,18.809,0xc7b99d,'stone')
    B(3.123*i,3.495,9.515,.168,.296,18.873,jade)
    B(3.202*i,4.071,9.667,.038,.967,18.874,0x52594c,'rail')
    B(3.21*i,4.647,9.514,.134,.086,18.732,ash,'wood')
    B(3.219*i,3.736,9.512,.089,.091,18.775,slate)
    for(let j=0;j<12;j++)C(i*3.215,4.192,.553+j*1.581,.057,.942,.057,ink,'metal')
    B(7.881*i,6.238,9.51,.132,5.324,18.976,0x9c603d,'brick')
    B(3.16*i,8.786,9.51,.26,.372,18.976,steel,'metal')
    for(let j=0;j<5;j++){
      const z=1.994+j*3.733
      windowStrip(i*7.781,z,-i*H,2,5.266,2.278)
      C(3.228*i,4.513,z,.268,8.793,.268,0xc8c3a8,'stone')
      C(3.228*i,.386,z,.323,.504,.323,0xa59f88,'stone')
      B(i*5.362,3.327,z,2.61,.109,.346,steel,'metal')
      B(i*5.362,3.253,z,2.483,.047,.277,ice,'lit')
    }
  }
  for(let j=0;j<10;j++){
    const z=.476+2.021*j
    B(0,8.831,z,6.332,.211,.133,steel,'metal')
    B(0,7.693,z,6.408,.107,.098,slate)
    for(const i of both)wire(0,7.704,z,3.166*i,8.792,z,.077,steel)
  }
  windowStrip(7.853,5.706,-H,8,1.746,2.801)
  B(0,6.092,18.815,15.673,5.743,.131,0x965b3b,'brick')
  B(0,4.43,18.69,6.5,1.735,.142,jade)
  L(0,4.206,18.593,5.873,.677,'SCHOOL OF LIFE SCIENCES',jade,milk)
  pinboard(0,18.823,0,'LIFE SCIENCES   /   MEDICINE',jade)
  pairDoor(-5.403,18.831,0,'GLT 2    /    LOWER',jade)
  // Suspended screenprints under the roof light. Their tips clear the
  // walk camera even when looking back over the player's shoulder.
  for(let i=0;i<7;i++){
    const x=1.857*sin(i*2.409),z=4.518+i*2.021,y=5.156+.606*cos(i*2.314)
    T(x,y,z,.308*sin(i*2.36))
    wire(0,0,0,0,8.846-y,0,.017,slate)
    T(0,0,0,0,0,.331*sin(i*1.517))
    leaf(1+i%2,1.533,[0xbd4c2b,0xd69324,0x649139][i%3])
    P();P()
  }
}
const life=wing('Gibbet Hill',atrium)
if(life){
  const {a,set,person,actors}=life
  for(const i of both){
    a.blocks.push([i*7.899,9.497,.359,18.968])
    for(let j=0;j<5;j++){
      const z=1.994+j*3.733
      a.blocks.push([3.228*i,z,.327,.327])
      a.lights.push([4.132*i,3.049,z,.942])
    }
  }
  a.lights.push([0,4.573,6.245,1.74],[0,4.115,14.721,1.47])
  set(reception,5.594,5.249,4.172,1.247)
  person(5.494,6.445,56,.201,true)
  person(4.702,4.074,112,2.783)
  person(4.342,3.482,391,2.976)
  set(shoes,-2.47,9.692,2.891,.827,H)
  set(seat,-5.978,6.001,2.878,.821,.37)
  set(seat,-5.702,10.927,2.878,.845,-.377)
  set(pot,-3.867,5.737,.583,.583)
  set(pot,-4.07,14.364,.584,.583)
  set(()=>{
    B(0,.957,0,1.803,1.666,.499,ink)
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){
      const x=-.653+.437*i,y=.424+.54*j
      B(x,y,-.248,.413,.507,.028,[0x356659,0x638577,0x496d71][(i+j)%3])
      B(x-.093,y+.102,-.272,.121,.078,.029,milk)
      C(x+.134,y-.058,-.285,.062,.062,.058,ink,'metal',0,H)
      for(let k=0;k<3;k++)B(x,y-.132-.029*k,-.273,.19,.014,.012,slate)
    }
  },-7.405,14.721,1.825,.531,H)
  set(pot,6.966,10.863,.588,.583)
  set(press,4.8,14.168,3.219,1.172)
  person(6.901,13.122,77,-2.068)
  person(-1.997,12.265,773,.58)
  person(-1.371,11.513,453,-2.307)
  a.zones=[{x:4.8,z:12.8,name:'Tocil Wood print workshop',sound:'quiet',r:2.5}]
  const print=()=>window.game?.jobs?.tocilPrint
  a.spots.push({x:4.8,z:12.8,title:'A wet leaf',
    get text(){
      return print()?'Your print’s still here. One corner has gone curly. There’s time for a fresh sheet before they take the rollers away.':'“They go through the wash in my coat pocket.” A student opens a sketchbook full of pressed leaves from the walk up through Tocil Wood. Two stencils, a tray of ink and a blank space on the wall. Which one goes up?'
    },
    get actions(){
      function roll(i){
        game.jobs.tocilPrint=i;game.audio?.pulse(882,283,.293,.082,'noise')
        game.say(i===1?'Rust red. The paper takes every lobe of the oak.':'Deep green. The ash leaflets come out in pairs, with one at the tip.',4.3)
        game.save()
      }
      return [['Oak in rust',()=>roll(1)],['Ash in green',()=>roll(2)],['Leave the rollers']]
    }
  })
  actors.push(()=>{
    if(!print())return
    T(4.8,1.46,14.361)
    leaf(print(),1.049,print()===1?0xbc4326:jade)
    P()
  })
}
})()
