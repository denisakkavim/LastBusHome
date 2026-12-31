/* Mill Weir • Warwick, behind the doors. The short routes are inventions.
   For the period references and omissions see UNION.md. All metres from
   threshold. Arriving and facing +Z, your right is negative X. */
(() => {
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:S,shadow:shade}=G
const {PI,sin,cos}=Math, sides=[-1,1], q=PI/2
const ink=0x24222a, steel=0x636974, zinc=0xc0c7c7, paper=0xf7f1df, oak=0xb47d53,
  pine=0x203c38, gold=0xffca62, su=0xe8af31, mulberry=0x622049, plum=0x482458,
  red=0xa72727, white=0xfffdf3, copper=0xb86440, night=0x171727, maple=0xd9ab7f,
  spot=0xffe5af, cyan=0x35c9e8, pink=0xef427f, violet=0x966aef
function student(x,z,seed,yaw=0,y=.12,speed=0,phase=0,lod=0){
  cast.person({x,y,z,yaw,seed,speed,phase},lod)
}
function print(x,y,z,w,h,text,bg,fg=paper,angle=0){
  T(x,y,z,angle)
  B(0,0,0,w+.04,h+.038,.045,bg)
  S(0,0,-.025,w,h,text,bg,fg)
  P()
}
function room(w,d,h,wall,floor,ceiling,front){
  B(0,.03,d/2,w,.18,d,floor,'cloth')
  for(const s of sides){
    B(s*(w/2+.08),h/2,d/2,.16,h,d,wall,'stone')
    B(s*(w/2-.03),.22,d/2,.064,.2,d,ink)
    B(0,h/2,s<0?-.09:d+.09,w,h,.18,wall)
  }
  B(0,h+.075,d/2,w,.15,d,ceiling)
  T(0,0,.11,PI)
  B(0,1.34,0,3.07,2.65,.14,ink,'metal')
  for(const s of sides){
    B(s*.72,1.37,-.087,1.35,2.46,.059,front,'darkglass')
    B(s*.72,1.27,-.125,1.35,.17,.034,zinc,'metal')
    B(s*.17,1.25,-.2,.05,.72,.05,zinc,'metal')
    for(let k=0;k<7;k++)B(s*(.16+k*.19),1.62,-.12,.061,.061,.02,paper)
  }
  print(0,2.91,0,1.5,.39,'↓  EXIT',0x197148,white)
  P()
  B(0,.127,.88,3.27,.014,1.6,ink,'cloth')
  for(let i=-10;i<=10;i++)B(i*.146,.135,.88,.025,.005,1.56,steel)
}
function lamp(x,z,h,length){
  C(x,h-length/2,z,.018,length,.018,ink)
  G.cone(x,h-length,z,.6,.35,.6,0x683f33,'metal')
  C(x,h-length-.175,z,.51,.025,.51,spot,'lit')
  E(x,h-length-.203,z,.14,.13,.14,spot,'lit')
}
function monitor(x,y,z,angle=0){
  T(x,y,z,angle)
  B(0,.025,0,.22,.05,.15,steel)
  B(0,.16,.04,.04,.28,.06,steel)
  B(0,.322,0,.536,.341,.069,ink)
  B(0,.327,-.037,.49,.3,.012,0x4968a1,'lit')
  B(0,.326,-.047,.126,.081,.01,zinc,'lit')
  B(0,.023,-.232,.413,.046,.142,ink)
  E(-.273,.029,-.19,.065,.06,.102,ink)
  P()
}
function drink(x,y,z,takeaway=false){
  C(x,y+.075,z,.09,.15,.09,takeaway?creamCup:0x902b2d)
  C(x,y+.147,z,.1,.035,.1,takeaway?ink:0x692526)
  if(!takeaway)C(x,y+.167,z,.097,.008,.097,0xffdfc8)
}
const creamCup=0xcf9a5d
function poster(x,z,angle,title,sub,bg,accent,alt=false){
  T(x,1.62,z,angle)
  B(0,0,0,1.24,1.75,.07,ink)
  B(0,0,-.045,1.16,1.66,.035,bg)
  E(.092,.038,-.073,.87,.87,.023,accent)
  for(let i=-2;i<=2;i++)B(-.103,i*.117,-.087,.83,.037,.012,i%2?paper:bg,'plain',0,0,alt?.52:-.52)
  S(0,.614,-.068,1.09,.295,title,bg,paper)
  S(0,-.637,-.068,1.04,.222,sub,bg,white)
  P()
}
function bench(x,z){
  shade(x,.132,z,3.34,2.99)
  B(x,.9,z,2.49,.076,.82,maple,'wood')
  for(const s of sides){
    B(x,.56,z+s*.796,2.48,.081,.41,oak,'wood')
    B(x+s*.931,.413,z,.082,.61,1.772,steel,'metal')
    B(x+s*.931,.646,z,.09,.49,.44,ink)
  }
  drink(x-.661,.94,z,true)
  for(let i=0;i<4;i++)B(x+.373,.942+i*.005,z,.29,.007,.21,paper,'plain',-.51+i*.22)
}
function stageRig(z,h,width,n){
  for(const s of sides)B(0,h+s*.22,z,width,.065,.074,steel,'metal')
  const pitch=width/n
  for(let i=0;i<n;i++){
    const x=(i+.5)*pitch-width/2
    B(x,h,z,Math.hypot(pitch,.44),.038,.057,zinc,'metal',0,0,(i%2?-1:1)*Math.atan(.44/pitch))
    if(i%2===1){
      C(x,h-.374,z,.27,.39,.27,ink,'metal',0,-.64)
      C(x,h-.536,z+.12,.224,.028,.224,i%4===1?cyan:violet,'lit',0,-.64)
    }
  }
}
const doorway=(lot,u,gap)=>({...rooms.worldPoint(lot,u,-lot.d/2-gap),yaw:lot.yaw})
// Floor 1. Object locations follow the entrance photographs and the
// Short Loan leaflet. The principal aisle stays clear all the way back.
function stack(x,z,yaw,tag,seed){
  T(x,0,z,yaw)
  const rnd=G.rand(seed), colours=[0xad7250,0x403e42,0x39536b,0x635041,0x8e2634,0xae9e78,0x274e46,0x553e4f,0xc19345]
  B(0,1.136,0,2.481,2.038,.448,0x43434a)
  for(const s of sides)B(s*1.243,1.164,0,.073,2.111,.556,zinc,'metal')
  for(let row=0;row<5;row++){
    const y=.261+row*.362
    B(0,y,0,2.481,.044,.662,zinc,'metal')
    for(let a=-1.18;a<1.097;){
      const w=.034+rnd()*.078,h=.224+rnd()*.078,d=.013*rnd()
      B(a+w/2,y+.023+h/2,-.257,w-.002,h,.105+d,colours[Math.floor(rnd()*colours.length)],'cloth')
      if(rnd()>.23)B(a+w/2,y+.088,-.313-d/2,w*.708,.047,.008,paper)
      a+=w+rnd()*.019
    }
  }
  print(0,2.071,-.345,1.819,.244,tag,plum)
  P()
}
function library(){
  room(20,19,3.422,0xcdcaca,0x4b4c55,0xbbbebc,0x557486)
  for(let i=-8;i<=8;i++)B(i*1.2,3.405,9.5,.021,.033,19,steel)
  for(let i=0;i<=15;i++)B(0,3.404,.292+i*1.2,20,.035,.021,steel)
  for(let i=-2;i<=2;i++)for(let j=0;j<5;j++){
    B(i*3.59,3.352,1.502+j*3.6,1.16,.097,.564,zinc,'metal')
    for(const s of sides)B(i*3.59,3.301,1.502+j*3.6+s*.128,1.101,.021,.206,0xd6e3e3,'lit')
  }
  B(-6.221,1.756,5.331,7.566,3.438,.207,red)
  print(-5.471,2.408,5.19,4.47,.839,'library',red,white)
  B(-5.917,.734,3.926,4.735,1.201,.674,0x9b2533)
  B(-5.917,1.34,3.926,4.864,.077,.782,paper)
  print(-5.917,.828,3.54,2.716,.401,'Welcome',red,white)
  monitor(-4.29,1.381,4.032,PI)
  student(-6.019,4.689,671,0)
  // Arrow indicators and numbered card readers. Keep even the narrow
  // openings passable. There is deliberately no swipe prompt to dismiss.
  for(let j=0;j<6;j++){
    const x=(j-2.5)*1.479
    B(x,.682,4.092,.237,1.104,1.308,zinc,'metal')
    B(x,1.264,4.092,.254,.086,1.334,steel,'metal')
    B(x,1.336,3.694,.208,.053,.346,ink,'darkglass')
    B(x,1.363,3.694,.133,.012,.101,cyan,'lit')
    B(x,.846,3.423,.207,.424,.024,ink)
    for(const s of sides)B(x+s*.036,.862,3.401,.031,.099,.021,0x36fc83,'lit',0,0,s*.731)
    S(x,1.154,3.43,.202,.157,String(6-j),ink,white)
    shade(x,.132,4.092,.773,1.827)
  }
  B(5.923,.752,4.293,4.249,1.231,.148,steel,'metal')
  for(let i=0;i<3;i++){
    const x=5.345+i*1.344
    C(x,.246,2.143,.633,.185,.633,steel,'metal')
    B(x,.877,2.143,.478,1.301,.373,zinc)
    B(x,1.54,2.143,.543,.532,.385,steel)
    print(x,1.564,1.909,.464,.312,'CARD',plum,paper)
  }
  B(6.46,.597,7.612,5.029,.934,.918,oak,'wood')
  B(6.46,1.088,7.612,5.204,.112,.978,maple,'wood')
  for(const x of [4.732,7.723])monitor(x,1.162,7.62,PI)
  print(6.46,2.45,7.322,3.149,.419,'Library Helpdesk',plum)
  for(const s of sides)C(6.46+s*1.362,2.974,7.337,.021,.765,.023,ink)
  student(7.034,8.448,951,.24)
  student(6.244,6.024,834,-2.98)
  print(0,2.647,12.023,4.288,.561,'Short Loan  ↑',plum)
  for(const s of sides){
    C(s*1.931,3.08,12.023,.014,.612,.014,steel)
    B(s*5.49,1.544,15.594,.194,2.994,6.749,0xbab0a7)
    for(let i=0;i<2;i++)stack(s*5.065,13.77+i*2.81,-s*q,s>0?'Hold shelf':'Short Loan',2017+s+i*144)
    B(s*8.124,.648,10.123,2.911,1.035,.913,maple,'wood')
    monitor(s*8.124,1.186,10.107)
    print(s*8.124,.736,9.628,2.07,.312,s>0?'Self-Issue':'Catalogue',plum)
  }
  for(let i=-1;i<=1;i++)stack(i*2.578,18.621,0,['G – N','P – T','U – Z'][i+1],4119+i*46)
  student(3.735,14.427,371,q)
  student(-2.372,17.467,315,PI-.24)
  B(-7.676,.565,15.214,3.247,.872,1.279,maple,'wood')
  for(let i=-1;i<=1;i++)monitor(-7.676+1.011*i,1,15.214)
  print(-7.689,2.188,18.903,3.297,.49,'Quiet Room',plum)
  bench(7.818,14.391)
  B(7.699,.693,17.84,3.891,1.172,1.92,0x6b3125,'wood')
  B(7.699,1.307,17.84,3.971,.091,1.99,oak,'wood')
  for(let j=0;j<6;j++)drink(6.544+j*.34,1.357,17.219,true)
  print(7.699,2.283,18.922,3.562,.484,'Library Coffee Bar',0x6b3125)
  poster(-9.849,8.266,q,'24 / 7','QUIET STUDY',plum,su)
  poster(9.849,3.31,-q,'GET STARTED','FLOOR 1',plum,cyan,true)
}
// Walk through the same front shown by the lot, including the covered apron.
const libraryLot=atlas.buildings.find(b=>b.type==='library')
rooms.add({
  name:'The Library',...rooms.worldPoint(libraryLot,0,-libraryLot.d/2-1.8),yaw:libraryLot.yaw,
  w:20,d:19,door:2.84,seamless:false,draw:library,sound:'quiet',
  aliases:['Short Loan','Library Coffee Bar'],
  blocks:[[-6.221,4.419,7.566,2.096],[5.923,4.293,4.249,.148],[6.46,7.612,5.201,.984],
    ...Array.from({length:6},(_,j)=>[(j-2.5)*1.479,4.092,.254,1.334]),
    ...Array.from({length:3},(_,j)=>[5.345+j*1.344,2.143,.61,.61]),
    ...sides.flatMap(s=>[[s*5.172,15.594,.835,6.749],[s*8.124,10.123,2.911,.913]]),
    [0,18.621,7.676,.724],[-7.676,15.214,3.247,1.279],[7.818,14.391,2.538,2.023],[7.699,17.84,3.971,1.99]],
  lights:[2,7,12,16].flatMap(z=>[-6.4,0,6.4].map(x=>[x,2.937,z,1.107])),
  spots:[
    {x:-4.982,z:2.538,title:'A temporary pass',text:'You find a ticket from the card machine in your coat pocket. The photo’s yours. What you can’t work out is how your hair looked like that at half past nine.'},
    {x:3.96,z:15.94,title:'Four days to collect',text:'A slip in the book you reserved. “You said you only needed the tables. I’ve copied them. Please give it back.” Underneath, a phone number with only ten digits.'},
    {x:-7.659,z:13.868,title:'An unattended screen',text:'Chapter Three. No words. A cursor blinks where an argument ought to be. Someone has left a stress ball squeezed into the shape of a pear.'}
  ]
})

// A quiet sound check in Butterworth Hall. Individual key groups are
// modelled in the piano because the nearest aisle comes up to the lip.
function piano(){
  T(-1.158,.982,22.584,-.437)
  const body=0x16151e
  B(0,.794,.202,1.514,.346,.978,body,'metal')
  C(.373,.794,.909,.857,.346,1.611,body,'metal')
  for(const x of [-.658,.661,.392]){
    const z=x===.392?1.36:-.188
    C(x,.342,z,.092,.672,.096,body)
    C(x,.071,z,.132,.107,.072,gold,'metal',0,q)
  }
  B(0,.706,-.414,1.529,.125,.311,body)
  for(let i=0;i<52;i++){
    const x=(i-25.5)*.026
    B(x,.782,-.429,.024,.027,.239,paper)
    if(i<51&&![1,4].includes(i%7))B(x+.013,.806,-.386,.013,.033,.158,ink)
  }
  B(-.162,1.184,.215,1.596,.047,1.156,body,'metal',0,0,-.34)
  B(.154,1.052,.927,.955,.049,1.194,body,'metal',0,0,-.34)
  B(-.676,1.154,.571,.027,.559,.034,gold,'metal',0,0,-.18)
  B(0,.489,-1,.833,.122,.446,ink,'cloth')
  for(const s of sides)B(s*.31,.222,-1,.079,.444,.256,body)
  P()
}
function chairs(x,z,n,level,balcony=false){
  for(let j=0;j<n;j++){
    const xx=x+(j-(n-1)/2)*.607,fabric=(j%3?0x83384a:0x923744)
    B(xx,level+.467,z,.568,.147,.456,fabric,'cloth')
    B(xx,level+.767,z-.213,.566,.588,.137,fabric,'cloth',0,-.159)
    B(xx,level+.783,z-.295,.513,.492,.079,0x612e3b,'cloth',0,-.159)
    if(!balcony){
      B(xx,level+.234,z,.142,.424,.177,ink)
      B(xx+.303,level+.543,z,.045,.187,.259,ink)
      B(xx+.303,level+.66,z,.058,.064,.424,oak,'wood')
    }
  }
}
function arts(){
  room(20,26,9.318,0x724236,0x714335,0x22232c,0x405563)
  B(0,.129,3.51,19.984,.018,7.01,0x6b6562,'paving')
  B(0,4.154,3.453,20,.14,6.906,ink)
  for(let i=-5;i<=5;i++)for(let j=0;j<3;j++)C(i*1.739,4.067,1.327+j*2.214,.192,.071,.192,spot,'lit')
  for(const s of sides){
    B(s*6.022,4.624,7,7.919,9.241,.326,0x965944,'brick')
    B(s*2.121,1.47,6.754,.17,2.941,.24,ink)
    B(s*2.221,1.379,7.981,.128,2.692,1.579,0x674337,'wood')
    B(s*2.138,1.25,8.421,.071,.429,.053,zinc,'metal')
    B(s*6.022,.352,6.774,7.919,.412,.137,ink)
    B(s*9.852,1.741,3.492,.166,3.482,6.902,0x945846,'brick')
  }
  B(0,5.987,7,4.184,6.54,.326,ink)
  print(0,3.302,6.331,4.582,.696,'BUTTERWORTH HALL',ink)
  print(0,2.86,6.332,2.366,.197,'STALLS     ↓',ink,gold)
  // Hoardings from the 20:20 works alongside the old box office.
  for(let j=0;j<5;j++){
    const x=2.996+j*1.479
    B(x,1.861,6.658,1.467,3.614,.13,j%2?plum:0x286973)
    for(let k=-1;k<=1;k++)B(x,2.977+k*.157,6.573,1.23,.077,.04,su,'plain',0,0,.44)
  }
  print(7.623,1.588,6.539,3.871,.718,'20:20 PROJECT',ink,white)
  poster(4.019,6.464,0,'LIGHT LEAK','14 – 28 OCT',0xce8434,0x33495d)
  poster(5.494,6.464,0,'AFTER HOURS','THU   /   8 PM',0x883950,paper,true)
  B(-6.344,.612,4.646,6.061,1.003,.809,oak,'wood')
  B(-6.344,1.122,4.646,6.17,.113,.896,ink)
  for(let j=0;j<33;j++)B(-9.25+j*.182,.615,4.209,.077,.913,.081,maple,'wood')
  print(-6.344,2.853,6.382,5.878,.841,'BOX OFFICE',ink,paper)
  for(const x of [-8.281,-4.686])monitor(x,1.186,4.681,PI)
  for(let i=0;i<12;i++)B(-6.219,1.192+i*.012,4.621,.257,.011,.337,i%2?paper:mulberry,'plain',i*.046)
  student(-6.958,5.657,351,.171)
  student(-6.902,3.629,611,PI)
  student(6.946,4.813,163,PI-.136)
  // Wood floor, open central aisle, raised stage and balcony fascias.
  B(0,.126,16.597,19.981,.012,18.733,0xaa7046,'wood')
  for(let j=-38;j<=38;j++)B(j*.253,.134,16.597,.009,.006,18.733,0x75452e)
  for(const s of sides){
    for(let j=0;j<8;j++){
      const z=9.872+j*1.106
      chairs(s*4.418,z,10,.14)
      C(s*1.133,.14,z,.091,.018,.091,spot,'lit')
      shade(s*4.418,.142,z,8.878,1.132)
    }
    B(s*8.815,3.706,14.033,2.369,.594,13.627,oak,'wood')
    B(s*7.592,4.27,14.033,.164,1.069,13.627,maple,'wood')
    B(s*7.567,4.941,14.033,.079,.079,13.627,steel,'metal')
    for(let i=0;i<17;i++){
      const z=7.718+i*.788
      T(s*8.264,4.011,z,-s*q)
      chairs(0,0,1,0,true)
      P()
      B(s*7.567,4.806,z,.051,.346,.042,ink)
      B(s*9.817,5.296,z,.32,7.179,.572,i%2?0x512a2b:0x855133,'wood')
    }
    for(let i=0;i<6;i++)B(s*9.65,4.608,21.495+i*.818,.613,7.537,.733,i%2?0x744932:oak,'wood',.243*s)
    for(let i=0;i<7;i++){
      const z=10.345+i*1.758
      B(s*8.117,3.353,z,.982,.059,.053,spot,'lit')
      B(s*8.417,2.218,z,.301,2.352,.271,steel,'metal')
    }
  }
  B(0,.544,23,19.778,.873,6,oak,'wood')
  for(let j=-31;j<=31;j++)B(j*.302,.506,19.98,.052,.749,.041,maple,'wood')
  B(0,.979,19.97,19.811,.072,.187,maple,'wood')
  for(let i=-14;i<=14;i++)B(i*.65,4.672,25.752,.611,7.619,.397,i%3?0xab693f:0x7b4634,'wood',sin(i)*.18)
  for(let i=0;i<4;i++){
    const z=17+i*2.316
    for(let j=-2;j<=2;j++){
      const y=7.751-.106*j*j-.273*i
      B(j*3.367,y,z,3.194,.139,1.777,maple,'wood',0,-.116,-j*.18)
      C(j*3.367,(y+9.318)/2,z,.034,9.318-y,.034,steel)
    }
  }
  stageRig(17.695,6.073,15.632,26)
  stageRig(11.697,7.273,17.593,28)
  for(let i=-4;i<=4;i++){
    C(i*1.94,1.211,25.051,.364,.454,.481,ink)
    C(i*1.94,1.466,25.051,.262,.071,.291,i%2?cyan:violet,'lit')
  }
  piano()
  for(let i=0;i<4;i++){
    const x=2.141+i*1.246,z=22.175+.214*i
    C(x,1.529,z,.043,1.108,.043,ink)
    B(x,2.099,z,.614,.41,.045,ink,'metal',0,-.331)
    for(const s of sides){
      B(x+s*.131,2.108,z+.049,.227,.338,.019,paper,'plain',0,-.331)
      B(x,1.025,z+s*.125,.058,.051,.369,ink,'metal',s*.564)
    }
  }
  student(4.822,21.307,617,.71,.981)
  student(-4.121,18.854,952,2.846)
}
rooms.add({
  name:'Warwick Arts Centre',...doorway(atlas.buildings.find(b=>b.type==='arts'),-5,1.4),w:20,d:26,door:2.84,seamless:false,
  draw:arts,sound:'hall',aliases:['Box Office','Butterworth Hall'],
  blocks:[[-6.344,4.646,6.17,.896],[0,23,19.861,6],
    ...sides.flatMap(s=>[[s*6.022,6.886,7.919,.661],[s*2.221,7.981,.185,1.579],
      [s*4.418,13.711,6.069,8.598],[s*8.417,15.618,.301,12.977]])],
  lights:[[-4.381,3.761,3.887,1.35],[4.31,3.451,3.356,1.222],[0,3.928,7.897,.975],
    ...sides.flatMap(s=>[[s*6.39,3.531,11.931,.93],[s*6.114,3.728,17.233,1.274],[s*3.013,4.177,21.212,1.691]]),[0,4.091,23.021,1.719]],
  spots:[
    {x:-4.729,z:3.432,title:'Returns',text:'Two tickets in an envelope marked “Collect”. You remember being so early for one of these that you heard the same punchline through the doors twice.'},
    {x:4.601,z:5.471,title:'Under the hoarding',text:'A strip of yellow tape on the floor leads to a wall. Somebody has written “THE FUTURE” on the tape, with an arrow pointing into the plasterboard.'},
    {x:.064,z:19.293,title:'Before the doors open',text:'The technician asks you to say something from the front row. You announce the next stop is Upper Parade. He asks if you can do that three more times.'}
  ]
})
})()
