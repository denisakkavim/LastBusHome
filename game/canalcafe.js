/* Procaffeinate, No. 66. The bar folds behind the café at street level
   in this compressed take on the listed house. Local +x faces the canal. */
(() => {
'use strict';
const {box:B,ball:E,cyl:C,push:T,pop:P,sign:L,roof:R,shadow:H}=G;
const {PI,sin,cos,min,max,hypot}=Math,east=PI/2,side=[-1,1];
const ivory=0xffefd3,white=0xf7f2e9,clay=0xb17060,moss=0x81907b,steel=0x99a3a1,cream=0xe4dac7,ink=0x222724,
  slate=0x41464c,grey=0x9e9a8a,oak=0xb67d4c,nut=0x6c402b,lemon=0xeab646,red=0x933e32,green=0x324e44,lagoon=0x377778,
  siren=0xdc6338,coal=0x231c1a,bronze=0xa78043,pale=0xebccb5;
const name='Procaffeinate',w=9,d=13;
const plot={type:'highstreet',name,x:-6.5,z:331,w,d,yaw:east,h:10.25,seed:661818,solid:false};
atlas.buildings.push(plot);
atlas.pois.push({name,area:'Leamington',kind:'food',x:1.9,z:331});
const existing=window.building;
window.building=(b,lod)=>{
  if(b!==plot)return existing(b,lod);
  T(0,0,331,east);
  B(0,.031,-1.33,w+3,.176,2.66,grey,'paving');
  B(0,-.033,7.26,w+3,.112,14.48,grey,'paving');
  B(0,6.84,3.8,w,6.9,7.6,clay,'brick');
  B(0,10.25,3.8,w+.14,.25,7.76,cream,'stone');
  R(0,11.42,3.8,w,2.2,7.62,slate,'slate');
  B(3.94,12.15,3.8,.74,3.12,1.55,clay,'brick');
  B(3.94,13.62,3.8,.91,.21,1.69,ivory,'stone');
  B(-1.74,3.42,10.3,5.52,.22,5.4,slate,'slate');
  if(lod>0)B(0,1.74,6.5,9,3.46,13,grey,'stone');
  if(lod<2){
    for(let k=-1;k<=1;k++){
      windowBay(k*2.91,5.2,1.61,2.5,true,lod);
      windowBay(k*2.91,8.5,1.41,1.89,false,lod);
      for(let y of [5.22,8.51])B(k*2.84,y,7.635,1.51,1.94,.08,0x47545a,'sash');
    }
    T(4.5,0,3.8,east);
    for(let k of side)for(let y of [5.21,8.48])B(1.68*k,y,-.038,1.39,1.92,.089,0x485660,'sash');
    C(3.39,5.11,-.084,.099,10.22,.099,ink,'metal');
    P();
    for(let j of [-1,0,1])C(3.94,14.04,3.8+j*.484,.31,.66,.31,clay,'brick');
    front(lod);
  }
  P()
};
function windowBay(x,y,a,h,first,lod){
  B(x,y,-.076,a,h,.111,0x344754,'glass');
  B(x,y-h*.5-.06,-.139,a+.24,.13,.28,cream,'stone');
  B(x,y+h*.5+.14,-.053,a+.2,.26,.12,0xc98c72,'stone');
  if(lod)return;
  B(x,y+h*.5+.14,-.096,.22,.327,.134,cream,'stone');
  B(x,y+h*.5-.01,-.2,a+.18,.13,.29,grey,'wood');
  for(let k of [-1,0,1])B(x+k*a*.5,y,-.145,.061,h,.055,white);
  for(let k=0;k<=4;k++)B(x,y+h*(k/4-.5),-.148,a,k%2?.024:.055,.07,white);
  if(!first)return;
  B(x,3.893,-.336,a+.27,.124,.696,ink,'metal');
  for(let k=-7;k<=7;k++)C(x+k*.126,4.36,-.62,.023,.921,.023,ink,'metal');
  for(let k of side)for(let j=1;j<=4;j++)C(x+k*.882,4.36,-.617+j*.122,.023,.92,.023,ink,'metal');
  for(let j of [4.04,4.77,4.9])B(x,j,-.621,1.82,.047,.056,ink,'metal');
  for(let k of side)B(x+k*.882,4.9,-.311,.047,.044,.61,ink,'metal')
}
function front(lod){
  B(.29,3.1,-.097,6.18,.702,.281,grey,'wood');
  B(.29,3.47,-.147,6.25,.092,.437,cream,'wood');
  B(.29,2.758,-.164,6.22,.089,.361,cream,'wood');
  L(.3,3.096,-.243,5.31,.481,'PROCAFFEINATE',grey,white);
  for(const k of side){
    B(k*1.734,.319,-.027,1.856,.488,.236,cream,'wood');
    for(const u of [.797,2.668])B(k*u,1.407,-.042,.145,2.785,.249,grey,'wood');
    B(k*1.734,2.316,-.067,1.891,.075,.132,cream);
    for(let i=-2;i<=2;i++)B(k*1.734+i*.327,2.53,-.036,.029,.393,.077,ivory);
    if(lod)B(k*1.734,1.573,-.031,1.78,1.958,.097,0x644e44,'glass')
  }
  B(0,2.423,-.073,1.53,.422,.093,green);
  L(0,2.428,-.126,1.22,.22,'66  •  OPEN',green,ivory);
  B(-3.64,1.42,-.04,1.6,2.74,.214,green,'wood');
  C(-3.64,2.735,-.056,1.6,.19,1.6,green,'metal',0,east);
  for(let k=-6;k<=6;k++){
    const a=k*PI/14;
    B(-3.64+.84*sin(a),2.735+.84*cos(a),-.127,.191,.176,.162,cream,'stone',0,0,-a)
  }
  for(const k of side){
    B(-3.64+k*.374,1.25,-.152,.687,2.17,.048,ink,'wood');
    E(-3.64+k*.117,1.19,-.22,.116,.116,.112,bronze,'metal')
  }
  B(3.63,1.75,-.015,1.67,3.449,.199,cream,'stone');
  B(3.63,1.397,-.16,1.221,2.45,.146,green,'wood');
  B(3.63,1.899,-.237,.954,1.02,.038,0x655c53,'sash');
  E(3.24,1.183,-.285,.127,.127,.123,bronze,'metal');
  if(!lod){
    B(2.717,3.439,-.769,.068,.076,1.516,ink,'metal');
    C(2.717,2.781,-1.108,.974,.103,.974,green,'metal',0,0,east);
    for(let k of side){
      T(2.717+k*.057,2.781,-1.108,k*east);
      B(-.061,.067,0,.35,.23,.069,white);
      E(.143,.074,0,.203,.18,.053,white);
      B(0,-.076,0,.555,.031,.091,white);
      L(0,-.215,-.013,.562,.144,'COFFEE',green,ivory);P()
    }
  }
}
function pendant(x,z,y,tint,lit=true){
  C(x,(3.335+y)/2,z,.021,3.335-y,.021,ink);
  C(x,y,z,.126,.188,.126,bronze,'metal');
  E(x,y-.149,z,.329,.325,.329,tint);
  C(x,y-.245,z,.334,.09,.334,tint,'metal');
  E(x,y-.305,z,.196,.177,.196,lit?0xffc071:white,lit?'lit':'plain')
}
function cup(x,y,z,col=white){
  C(x,y+.013,z,.194,.022,.194,col);
  C(x,y+.068,z,.115,.101,.115,col);
  C(x,y+.12,z,.098,.008,.098,nut);
  E(x+.062,y+.07,z,.059,.065,.03,col);
  E(x-.01,y+.122,z,.05,.008,.042,cream)
}
function stool(x,z,y=.65){
  C(x,y+.096,z,.45,.086,.45,oak,'wood');
  for(const k of side)for(const t of side)B(x+k*.141,y*.5+.071,z+t*.141,.047,y,.047,green,'metal',0,-.079*t,.079*k);
  for(const k of side)B(x,.299,z+k*.159,.312,.032,.036,green,'metal');
  H(x,.133,z,.682,.652)
}
function brewer(){
  // A long return. The curved body of an old two-group machine and cup warmer.
  B(-3.158,.637,3.82,.9,1.059,5.48,green,'wood');
  B(-3.158,1.193,3.82,.976,.089,5.56,oak,'wood');
  for(let i=0;i<32;i++)B(-2.701,.66,1.171+i*.171,.059,.963,.113,0x415c50,'wood');
  for(let n=0;n<3;n++){
    pendant(-2.965,1.883+n*1.853,2.766,green);
    B(-4.321,2.385,1.831+n*1.765,.148,.943,1.567,ink);
    T(-4.241,2.381,1.831+n*1.765,east);
    L(0,.221,-.014,1.339,.191,['DRINKS','ON TOAST','CAKE'][n],ink,lemon);
    L(0,-.041,-.014,1.299,.124,['Flat white    £2.40','Eggs   •   Avo','Lemon drizzle'][n],ink,white);
    L(0,-.249,-.014,1.299,.124,['Tea    £1.80','Beans   •   Feta','Cookies & cream'][n],ink,white);P()
  }
  T(.194,0,0);
  B(-3.438,1.629,3.556,.533,.236,1.139,steel,'metal');
  B(-3.616,1.417,3.556,.241,.344,1.14,red,'lacquer');
  B(-3.353,1.271,3.556,.772,.071,1.177,ink,'metal');
  for(let k of side){
    C(-3.27,1.489,3.556+k*.211,.166,.096,.166,bronze,'metal');
    B(-3.121,1.493,3.556+k*.211,.301,.065,.061,ink);
    cup(-3.237,1.309,3.556+k*.211);
    for(let j=0;j<3;j++)cup(-3.581+.149*j,1.749,3.556+k*.244,ivory)
  }
  P();
  for(let j=0;j<3;j++){
    const z=1.44+.405*j;
    C(-2.985,1.261,z,.366,.045,.366,ivory);
    C(-2.985,1.368,z,.315,.179,.315,[0x753f30,0xc78639,0x6e3419][j]);
    C(-2.985,1.461,z,.328,.042,.328,j===2?nut:ivory);
    C(-2.985,1.383,z,.319,.024,.319,cream);
    for(let i=0;i<6;i++)E(-2.985+.112*cos(i*PI/3),1.496,z+.112*sin(i*PI/3),.057,.046,.057,j===0?coal:red)
  }
  T(-3.004,1.251,5.52,east);
  B(0,.106,0,.526,.212,.362,steel,'metal');
  for(let k of side){
    B(k*.126,.219,0,.172,.019,.252,ink);
    B(k*.126,.278,0,.129,k<0?.195:.115,.065,0xbe752e,'wood')
  }
  E(.169,.113,-.186,.07,.07,.029,coal);
  B(0,.184,.339,.806,.401,.049,green);
  L(0,.236,.31,.711,.113,'FREE TOAST',green,white);
  L(0,.103,.31,.768,.075,'with any hot drink',green,ivory);
  P()
}
function book(x,y,z){
  T(x,y,z,.18);
  for(let k of side){
    B(k*.078,.024,0,.164,.04,.232,green,'cloth',0,0,k*.154);
    B(k*.078,.052,0,.156,.039,.219,ivory,'plain',0,0,k*.154);
    for(let j=0;j<8;j++)B(k*.081,.072,.019*j-.061,j===7?.069:.12,.002,.005,nut,'plain',0,0,k*.154)
  }
  P()
}
function terrace(){
  // Waist-high timber ledge faces straight across the Grand Union.
  B(2.744,.058,10.267,3.47,.096,5.417,0x866047,'wood');
  B(4.385,.683,10.21,.195,1.097,5.531,green,'wood');
  B(2.703,.704,12.869,3.59,1.138,.18,green,'wood');
  B(4.172,1.246,10.269,.657,.089,5.345,oak,'wood');
  B(2.415,1.274,12.859,2.853,.076,.246,oak,'wood');
  for(let j=0;j<3;j++){
    stool(3.509,8.42+1.573*j,.82);
    cup(4.114,1.293,8.657+1.548*j,j===2?lagoon:ivory)
  }
  book(4.102,1.296,9.824);
  for(let i=0;i<3;i++){
    C(1.428,.378,9.857+i*1.196,.51,.508,.51,clay);
    for(let j=0;j<7;j++)E(1.428+.151*cos(j),.737+.113*sin(i+j),9.857+i*1.196+.158*sin(j),.34,.563,.375,
      j%2?moss:0x687633,'leaf',0,.26*sin(j),.34*cos(j))
  }
}
function apehangers(){
  B(-1.72,.111,10.281,5.543,.035,5.334,0x4c281a,'wood');
  B(-1.724,1.75,12.89,5.55,3.33,.209,0x453133,'brick');
  B(.923,1.73,10.223,.218,3.321,5.477,0x523637,'brick');
  B(-2.35,.612,11.672,4.034,1.015,.834,0x673531,'wood');
  B(-2.35,1.157,11.641,4.124,.11,.933,oak,'wood');
  for(let y of [1.44,2.08]){
    B(-2.279,y,12.61,3.945,.061,.354,bronze,'metal');
    for(let j=0;j<21;j++){
      if(j%7===3)continue;
      const x=-4.071+j*.177,h=.203+.097*(.5+.5*sin(j*4+y));
      C(x,y+h/2+.033,12.51,.113,h,.113,[green,red,nut,steel][j%4],'lacquer');
      C(x,y+h+.084,12.51,.052,.119,.052,[green,red,nut,steel][j%4]);
      C(x,y+h/2+.025,12.51,.115,.119,.115,j%3?cream:lemon)
    }
  }
  for(let j=0;j<3;j++){
    const x=-3.87+j*1.425;
    pendant(x,11.484,2.924,red);stool(x,10.604,.788);
    C(x,1.318,11.362,.089,.225,.089,0xd79334,'lacquer')
  }
  for(const k of side){
    T(k===1?.799:-4.313,1.846,9.325,-k*east);
    B(0,0,0,1.336,1.849,.135,coal);
    B(0,0,-.072,1.157,1.654,.042,k===1?red:green);
    C(0,.032,-.102,.647,.004,.647,lemon,'plain',0,east);
    L(0,.563,-.109,1.006,.168,k===1?'OPEN MIC':'SIDE B',k===1?red:green,ivory);
    L(0,-.537,-.109,1.005,.109,k===1?'THU   18 OCT':'28  •  OCT  •  18',k===1?red:green,ivory);P()
  }
  B(-1.44,2.883,12.753,2.556,.439,.047,ink);
  L(-1.44,2.875,12.718,2.306,.281,'APEHANGERS',ink,0xffc282);
  T(.309,0,12.04);C(0,.699,0,.043,1.218,.043,steel,'metal');
  C(0,.192,0,.337,.078,.337,ink);B(0,1.393,-.081,.067,.067,.237,ink);
  E(0,1.393,-.239,.088,.097,.104,steel,'metal');P()
}
function room(){
  B(0,.042,6.5,w,.156,d,0xb6855a,'wood');
  B(0,3.4,3.79,w,.155,7.602,cream);
  B(-4.412,1.693,6.5,.176,3.296,13,clay,'brick');
  B(4.404,.441,3.788,.192,.713,7.58,pale);
  B(4.404,3.174,3.788,.192,.348,7.58,pale);
  for(let k=0;k<4;k++)B(4.404,1.854,.331+2.31*k,.192,2.41,.607,pale);
  for(let k=0;k<3;k++){
    const z=1.486+2.311*k;
    for(let i=-1;i<=1;i++)B(4.406,1.904,z+.83*i,.203,2.211,.052,white,'wood');
    for(let i=0;i<=4;i++)B(4.406,.827+i*.535,z,.201,i%2?.028:.064,1.701,white,'wood');
    B(4.349,.807,z,.511,.123,1.979,cream,'stone')
  }
  // Skinny old joists and the spots and bees remembered in a 2017 review.
  for(let i=0;i<5;i++)B(0,3.279,.899+1.477*i,8.877,.152,.097,grey,'wood');
  B(-3.255,1.726,7.519,2.49,3.284,.191,cream);
  B(.503,1.726,7.519,2.005,3.284,.191,cream);
  B(-1.25,2.927,7.519,1.538,.852,.191,cream);
  for(let i=0;i<17;i++)for(let j=0;j<10;j++){
    const x=-4.105+i*.33+.131*(j%2),y=.461+.264*j;
    if(x>-2.116&&x<-.41&&y<2.619)continue;
    if((i*5+j)%9){E(x,y,7.414,.047,.05,.027,grey);continue}
    E(x,y,7.398,.156,.079,.056,lemon);
    E(x,y,7.381,.042,.08,.046,coal);
    for(let k of side)E(x+k*.032,y+.049,7.374,.059,.081,.027,white,'plain',0,0,-k*.73)
  }
  for(let j=0;j<2;j++){
    const z=2.084+j*3.372;
    C(2.971,.467,z,.121,.685,.121,ink);
    C(2.971,.195,z,.526,.109,.526,ink);
    C(2.971,.821,z,1.189,.073,1.189,oak,'wood');
    for(let k of side)stool(2.95,z+.834*k,.452);
    cup(2.852,.866,z-.351,green);cup(3.102,.866,z+.246,lagoon);
    book(2.681,.861,z+.137);
    pendant(2.966,z,2.664,lemon)
  }
  brewer();terrace();apehangers()
}
function animate(t){
  if(typeof game==='undefined')return;
  cast.person({x:-3.961,y:.12,z:4.524,yaw:east-.241+.11*sin(t),seed:30,staff:true,rest:1,social:true,phase:t},0);
  const p=rooms.local({x:0,z:331,yaw:east},game.p);
  // Slide the whole panel back into the partition. It clears the opening
  // before the player's collision capsule reaches the door, from either side.
  let a=min(1,max(0,(2.42-hypot(max(0,Math.abs(p.x+1.25)-.752),p.z-7.39))/1.41));
  T(-1.25-1.582*a*a*(3-2*a),0,7.294);
  B(0,1.294,0,1.515,2.351,.196,green,'lacquer');
  for(const [y,h] of [[.79,1.215],[1.94,.932]]){
    B(0,y,-.115,1.414,h,.122,lagoon,'lacquer');
    B(.596,y,-.25,.045,.369,.047,steel,'metal');
    for(let k of side)B(.596,y+k*.172,-.208,.046,.045,.099,steel,'metal')
  }
  L(0,2.213,-.18,.681,.135,'COLD',lagoon,ivory);
  B(-.163,1.239,-.18,.293,.221,.022,ivory,'plain',0,0,-.083);
  E(-.202,1.322,-.204,.059,.059,.029,red);
  P()
}
const stage=()=>game.jobs.canal??0;
function move(next,caption){
  game.jobs.canal=next;
  game.audio?.pulse(199,80,.115,.128,'triangle');
  game.audio?.pulse(2607,1,.211,.1,'noise',.12);
  game.say(caption,4);game.save?.()
}
function listen(){
  const a=game.audio;
  a?.pulse(1751,1,.12,.11,'noise');
  a?.pulse(429,128,.213,.12,'triangle',.04);
  a?.pulse(2465,1,2.1,.122,'noise',.22);
  a?.pulse(197,84,.511,.1,'triangle',1.25);
  a?.pulse(2936,1,.436,.16,'noise',1.41);
  a?.pulse(1457,1409,.742,.137,'sine',1.46);
  game.say('66  /  The toast pops just as the train goes over.',4)
}
const spots=[
  {x:-2.25,z:5.463,title:'Free toast',
   get text(){return stage()===0?'There’s a slice in the toaster and a biro tied to the plug. On the bread bag somebody’s written “If this pops before I get back, please bring it outside.”</p><p>It pops.':
    'The butter has a furrow straight through the middle. Beside it is a waxy rectangle of paper with a single oat stuck to the corner.'},
   get actions(){return stage()===0?[['Take the slice',()=>move(1,'Try the terrace overlooking the canal.')],['Leave it']]:[['Go back']]}},
  {x:3.14,z:10.37,title:'On the ledge',
   get text(){return stage()===1?'A woman with a stopwatch takes the plate. “You’re in it now. I’m timing the trains. The toaster’s the only thing in here I can get to come in on cue.”</p><p>“Take this to the bloke through the fridge, he’s doing sound.”':
    'A book lies open under a teaspoon. Turning each page involves moving the spoon. Whoever’s reading it keeps forgetting which side to put it back on.'},
   get actions(){return stage()===1?[['Take the stopwatch',()=>move(2,'The green fridge slides open when you approach.')],['Wait a minute']]:[['Step away']]}},
  {x:-1.37,z:10.55,title:'Behind the fridge',
   get text(){return stage()===2?'“Thirty-six seconds,” says the man at the mic. “She got thirty-six seconds between trains. I can get two whole weather forecasts in there.”</p><p>He hands you the headphones. “You’re the plate at the end.”':
    stage()===3?'He’s labelled the recording TOAST, RAIL, JO. It’s the first time anybody’s given you a credit for carrying crockery.':
    'Somebody’s wrapped a tea towel round the mic stand to stop it rattling. A little light blinks red. The next train goes over.'},
   get actions(){return stage()>=2?[[stage()===2?'Give him the watch and listen':'Play the recording',()=>{if(stage()===2)move(3,'');listen()}],['Back to the café']]:[['Keep quiet']]}}
];
rooms.add({name,x:0,z:331,yaw:east,w,d,seamless:true,door:1.53,draw:room,animate,
  aliases:['Apehangers','Ape Hangers','coffee','Clemens Street','canal café','breakfast'],
  zones:[{x:-1.55,z:10.51,r:3.01,name:'Apehangers'},{x:3.212,z:10.61,r:3.18,name:'Canal terrace'}],
  blocks:[[-3.515,3.844,1.791,5.54],[-3.255,7.512,2.49,.263],[.503,7.512,2.005,.263],
    [.923,10.223,.22,5.477],[-2.35,11.641,4.124,.933],[.309,12.04,.337,.337],
    [4.172,10.269,.657,5.345],[1.428,11.068,.54,2.94],
    ...[8.42,9.993,11.566].map(z=>[3.509,z,.411,.411]),
    ...[-3.87,-2.445,-1.02].map(x=>[x,10.604,.41,.41]),
    ...[2.084,5.456].flatMap(z=>[[2.971,z,1.189,1.189],...[z-.834,z+.834].map(v=>[2.95,v,.411,.411])])],
  lights:[[-2.586,2.24,2.235,2.1],[-2.637,2.318,5.64,1.96],[2.966,2.17,3.631,2.2],
    [-1.263,2.18,7.064,1.24],[-2.151,2.182,11.117,2.38]],sound:'pub',spots})
})();
