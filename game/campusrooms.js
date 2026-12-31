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
function bar(){
  // The club is visible through the paired doors in the copper wall.
  // The Duck is deliberately low and tungsten-lit after the atrium.
  T(-5.5,0,10)
  B(0,2.08,12,11,4.16,.12,pine,'wood')
  B(0,.129,6,10.8,.018,11.98,0x64363d,'cloth')
  for(const s of sides){
    B(s*5.35,1.93,6,.12,3.84,12,0xdeb577)
    B(s*5.24,.727,6,.14,1.22,12,0x5c3021,'wood')
    B(s*5.18,1.34,6,.13,.094,12,maple,'wood')
    for(let i=0;i<15;i++)B(s*5.127,.707,.481+i*.791,.056,1.14,.052,oak,'wood')
    for(let i=0;i<3;i++){
      B(s*5.18,2.412,2.54+i*3.55,.28,2.98,.16,oak,'wood')
      lamp(s*2.91,2.54+i*3.55,3.86,1.13)
    }
    poster(s*5.227,4.21,-s*q,s>0?'CLEVERDUCKS':'KARAOKE',s>0?'THU  /  £2 A TEAM':'WEDNESDAYS',s>0?pine:mulberry,s>0?gold:copper)
  }
  // Back bar with individually collared bottles, taps & a scatter of mats.
  const rng=G.rand(2009)
  for(const s of sides){
    for(let i=0;i<3;i++){
      const y=1.31+.48*i
      B(s*3.217,y,11.65,3.253,.064,.53,oak,'wood')
      B(s*3.217,y-.05,11.42,3.217,.024,.031,spot,'lit')
      for(let j=0;j<11;j++){
        const x=s*(1.807+j*.265), h=.18+rng()*.09
        const c=[0x285345,0x703322,0x8e7229,0x22566a][Math.floor(rng()*4)]
        C(x,y+h/2+.034,11.58,.123,h,.122,c,'darkglass')
        C(x,y+h+.082,11.58,.052,.111,.051,c)
        C(x,y+h*.54,11.58,.129,.084,.129,j%3?paper:red)
      }
    }
  }
  print(0,2.21,11.888,3.01,.53,'The Dirty Duck',pine,gold)
  print(0,1.64,11.89,2.21,.391,'GUEST ALES',pine)
  B(0,.672,9.88,9.63,1.11,.74,0x703b23,'wood')
  B(0,1.243,9.88,9.8,.135,.928,0xb06639,'wood')
  B(0,.39,9.35,9.44,.04,.054,gold,'metal')
  for(let i=-7;i<=7;i++)B(i*.636,.668,9.479,.063,1.07,.071,oak,'wood')
  for(const x of [-3.31,-2.98,-2.65,.48,.81,1.14]){
    C(x,1.56,9.726,.071,.51,.072,0xde9e55,'metal')
    C(x,1.644,9.68,.179,.083,.179,x<0?paper:pine,'plain',0,q)
    B(x,1.733,9.85,.052,.142,.054,ink,'metal',0,.6)
  }
  monitor(3.84,1.32,9.76,PI)
  for(const x of [-1.7,-.5,2.45])drink(x,1.315,9.656)
  for(const s of sides){
    B(s*4.784,.497,4.91,.72,.77,6.19,0x88322e,'cloth')
    B(s*5.074,1.01,4.91,.19,.71,6.19,0x632028,'cloth')
    for(const z of [3.08,6.62]){
      const x=s*3.68
      C(x,.923,z,1.47,.082,1.47,oak,'wood')
      C(x,.5,z,.173,.824,.173,0x70412f,'wood')
      C(x,.162,z,.86,.074,.86,ink)
      drink(x,.965,z-.271)
      for(let j=0;j<2;j++){
        const a=j*.47-.16
        B(x+.127*j,.969+.01*j,z+.061,.296,.012,.204,paper,'plain',a)
        B(x+.111*j,.984+.01*j,z+.067,.116,.01,.013,ink,'plain',a)
      }
    }
  }
  student(-1.46,10.89,829,0)
  student(1.584,8.616,714,PI+.3)
  student(-2.277,5.825,926,.61)
  student(-1.96,4.837,391,-2.93)
  P()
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
function club(){
  T(5.5,0,10)
  B(0,.13,6,10.88,.02,11.99,0x19152b)
  B(0,1.96,12,11,3.98,.131,night)
  for(const s of sides){
    B(s*5.362,1.99,6,.087,3.99,12,0x26243b)
    B(s*5.297,1.573,6,.036,.042,11.97,s>0?pink:cyan,'lit')
    for(const z of [3.27,7.38]){
      B(s*3.611,1.97,z,.566,3.94,.528,0x767182,'stone')
      B(s*3.611,.496,z,.628,.74,.588,night)
      B(s*3.61,3.339,z,.628,.111,.588,s>0?cyan:pink,'lit')
      shade(s*3.61,.144,z,1.7,1.83)
    }
    B(s*3.62,1.623,10.668,.947,2.319,.833,ink)
    for(const h of [.936,1.632,2.355]){
      C(s*3.62,h,10.238,.591,.092,.591,0x0d101a,'plain',0,q)
      C(s*3.62,h,10.172,.192,.09,.192,steel,'metal',0,q)
    }
  }
  B(0,.337,10.534,9.226,.428,2.901,night)
  B(0,.381,9.074,8.917,.049,.035,violet,'lit')
  B(0,1.023,10.24,4.282,1.061,.872,0x422443)
  print(0,1.07,9.77,3.836,.644,'THE COPPER ROOMS',night,gold)
  for(const x of [-1,1]){
    C(x,1.607,10.289,.597,.096,.597,ink)
    C(x,1.664,10.291,.279,.035,.279,pink)
  }
  for(let i=-5;i<=5;i++)B(i*.774,2.282,11.891,.672,2.664,.061,i%2?0x4d2b64:0x232446)
  stageRig(8.76,3.508,9.322,18)
  stageRig(4.822,3.508,9.322,18)
  student(.24,11.134,401,.18,.559)
  P()
}
const dancers=[[3.39,14.66,.18],[3.58,13.22,3.35],[7.43,17.52,4.51],[6.216,16.31,2.55],[7.22,14.312,3.76],[5.145,18.018,.84]]
function party(t){
  // Two moving ellipses in the wash. No flashing panels or full-screen strobe.
  for(const s of sides){
    const x=5.5+s*(1.512+.728*sin(t*1.3)), z=15.336+1.839*cos(t*1.08+s)
    for(let j=0;j<3;j++)C(x,.142+j*.002,z,3.68-j*.772,.003,2.822-j*.592,
      (s>0?[0x392141,0x592546,0x793261]:[0x1a2554,0x1f367d,0x354a8a])[j],'lit',t*.76)
  }
  for(let i=-14;i<=14;i++){
    const h=.27+.87*(.55+.44*sin(t*4.48+i*.779))+.376*cos(i*.71+t*1.87)**2
    B(5.5+i*.281,1.567+h/2,21.775,.186,h,.088,i%3?pink:cyan,'lit')
  }
  for(let i=0;i<dancers.length;i++){
    const [x,z,a]=dancers[i],r=t*6.12+i*1.74
    student(x+.12*sin(r/2),z,8207+i*43,a+.365*sin(r*.5),.145+.077*((sin(r)+1)/2),.47,r,1)
  }
}
function atrium(){
  room(22,22,8.54,0xc3b8a2,0x575863,ink,0x557289)
  // Clerestory, exposed concrete, copper cassettes and the return gallery.
  B(0,8.483,5,17.47,.064,10,0xabbdc4,'lit')
  for(let i=-6;i<=6;i++){
    B(i*1.47,8.36,5,.089,.22,10,zinc,'metal')
    if(Math.abs(i)>1)B(i*1.47,6.27,9.87,1.443,4.42,.28,[copper,0xc27b57,0xa65d3b][(i+6)%3],'metal')
  }
  for(const z of [1.16,3.54,5.92,8.3]){
    B(0,8.11,z,22,.219,.184,steel)
    for(const s of sides)B(8.13*s,7.164,z,3.78,.192,.203,zinc,'metal',0,0,-s*.56)
  }
  for(const s of sides)B(s*6.246,4,15.795,9.51,.229,12.41,0x282433)
  for(const s of sides)B(s*6.246,4.016,9.506,9.51,.31,.281,steel,'metal')
  B(0,5.78,13.581,22,3.4,.297,0xa96746,'metal')
  B(0,4,17.864,2.988,.229,8.234,0x282433)
  print(0,6.018,13.32,2.592,.43,'TERRACE BAR',ink,gold)
  for(const s of sides){
    B(s*5.27,6.35,9.655,7.301,3.873,.333,0x374052,'darkglass')
    B(s*6.086,4.577,9.113,9.744,.946,.055,zinc,'rail')
    B(s*6.086,5.086,9.113,9.744,.078,.065,ink,'metal')
    B(s*10.54,4.038,4.96,.397,8.01,.571,zinc,'stone')
    B(s*10.87,5.83,4.81,.142,2.978,8.789,0x91a4ac,'lit')
    for(let k=0;k<9;k++){
      B(s*(2.12+k*.825),6.17,9.41,.045,3.96,.168,steel)
      B(s*10.755,5.84,.482+k*1.081,.153,3.05,.072,zinc)
    }
    B(s*9.46,1.929,10,3.08,3.912,.324,copper,'metal')
    B(s*1.523,1.929,10,3.054,3.912,.324,0xb86542,'metal')
    B(s*5.5,3.316,10,5.07,1.23,.357,copper,'metal')
    for(const x of [3.053,7.951])B(s*x,1.366,10,.118,2.717,.443,ink)
    print(s*5.5,3.269,9.778,4.859,.648,s>0?'THE COPPER ROOMS':'The Dirty Duck',s>0?night:pine,s>0?gold:paper)
    B(s*5.5,2.811,9.776,4.846,.041,.053,s>0?pink:gold,'lit')
    poster(s*9.46,9.761,0,s>0?'POP!':'CLEVERDUCKS',s>0?'WED  /  ROOM 1':'THU  /  £2 A TEAM',s>0?mulberry:pine,s>0?cyan:gold,s<0)
    bench(s*8.198,6.34)
    // Flat landing over a solid central spine. Width includes kick plates.
    B(s*1.452,2.015,11.97,.149,4,4.14,0x672f27)
    B(s*1.398,2.958,7.501,.084,.089,6.91,oak,'wood',0,-.62)
    B(s*1.398,5.012,11.777,.074,.076,3.665,oak,'wood')
    for(let i=0;i<=20;i++)B(s*1.398,stair(0,4.7+i*.28)+.47,4.7+i*.28,.035,.987,.035,zinc,'metal')
    B(s*1.398,4.56,11.826,.062,1,3.521,steel)
  }
  B(0,1.97,17.987,.24,3.94,8.046,ink)
  B(0,7.697,9.802,4.594,1.61,.563,0x374052,'darkglass')
  // Open the centre of the upper wall instead of hiding the player in a box.
  for(let i=0;i<20;i++){
    const h=(i+1)*.2
    B(0,.12+h/2,4.84+.28*i,2.76,h,.281,0x565960,'stone')
    B(0,.104+h,4.726+.28*i,2.76,.031,.061,zinc,'metal')
    for(const s of sides)B(s*1.302,.031+h,4.697+.28*i,.089,.034,.014,spot,'lit')
  }
  B(0,4.064,11.911,2.768,.112,3.236,steel)
  print(0,7.521,9.481,4.584,.798,'WARWICK SU',su,ink)
  T(0,0,1.25,PI)
  print(0,4.128,0,6.14,.674,'THE PIAZZA   ↓',ink,white)
  for(const s of sides)C(s*2.475,6.332,0,.033,4.38,.034,zinc)
  P()
  // Baguettes racked beside the queue. Students' notices face the stair.
  B(7.793,.69,1.787,5.04,1.17,.832,0xc6843d,'wood')
  B(7.793,1.261,1.783,5.16,.09,.938,steel,'metal')
  for(let i=0;i<4;i++)B(6.181+i*1.112,1.56,1.747,.036,.55,.883,zinc,'metal')
  B(7.793,1.833,1.747,5.112,.047,.866,zinc,'metal')
  for(let i=0;i<10;i++)E(6.487+i*.313,1.439,1.719,.216,.191,.721,i%3?0xca8230:maple,'plain',0,.24)
  print(7.824,2.611,.152,4.52,.58,'THE BREAD OVEN',0x773122,paper,PI)
  student(9.38,.897,887,PI)
  for(let i=0;i<3;i++)poster(-8.916+i*1.454,.15,PI,['RA⚡W','THE BOAR','WARWICK TV'][i],['1251 AM','JOIN NEWS','CAMERA CREW'][i],[0x193c54,red,plum][i],gold,i%2)
  student(5.769,3.186,348,.16)
  student(-7.43,3.193,972,PI)
  student(-7.307,4.278,284,.413)
  bar()
  club()
}
function stair(x,z){
  return .12+(Math.abs(x)<1.44&&z<13.78?Math.max(0,Math.min(4,(z-4.56)*4/5.6)):0)
}
const pillars=[-1,1].flatMap(s=>[[s*1.398,9.13,.149,8.95],[s*1.99,10,1.985,.32],[s*9.46,10,3.08,.32],
  [5.5+s*3.611,13.27,.624,.611],[5.5+s*3.611,17.38,.624,.611],[s*8.198,6.34,2.56,2.034],
  [-5.5+s*4.815,14.91,.89,6.28],[-5.5+s*3.68,13.08,1.392,1.392],[-5.5+s*3.68,16.62,1.392,1.392]])
const unionLot=atlas.buildings.find(b=>b.type==='su')
const doorway=(lot,u,gap)=>({...rooms.worldPoint(lot,u,-lot.d/2-gap),yaw:lot.yaw})
const unionDoor=(key,gap=1.5)=>doorway(unionLot,unionLot.entrances[key],gap)
rooms.add({
  name:'Students’ Union',...unionDoor('main',1.3),w:22,d:22,seamless:false,door:2.84,
  aliases:['Warwick SU','The Dirty Duck','The Copper Rooms','The Bread Oven','POP!'],
  anchors:[{...unionDoor('copper'),name:'The Copper Rooms'},{...unionDoor('duck'),name:'The Dirty Duck'}],
  draw:atrium,animate:party,floor:stair,sound:'cafe',
  blocks:[...pillars,[0,13.654,2.826,.383],[0,17.987,.49,8.046],[7.793,1.381,5.122,1.788],
    [-5.5,20.689,9.812,2.477],[5.5,20.534,9.226,2.901]],
  lights:[[-5,4.28,4,1.1],[5,4.28,5,1.32],[0,6.73,10,1.02],[-5.4,3.31,18.4,1.627],
    [-7.88,2.381,13.474,.94],[-2.44,2.281,15.478,.86],[5.64,2.37,17.29,.46],[6.78,3.21,12.42,.41]],
  zones:[{x:5.5,z:16,r:6.23,sound:'club',name:'The Copper Rooms'},{x:-5.5,z:16,r:6.23,sound:'pub',name:'The Dirty Duck'}],
  spots:[
    {x:-7.1,z:2.05,title:'The RaW sign-up sheet',text:'Name. Course. Can you do breakfast? Somebody’s written “cereal, yes”. You add your number underneath. On the way out you notice it’s the rota for taking the recycling down.'},
    {x:7.72,z:3.22,title:'Lunch for two',text:'One chicken baguette, one salad box, one receipt with two completely different sets of initials on the back. Someone’s worked out their share to three decimal places.'},
    {x:0,z:11.763,title:'The landing',text:'From up here the table by the window looks almost the way you left it. Seven of you, two extension leads, an essay each. By four o’clock, one essay between you.'},
    {x:-8.312,z:16.62,title:'Cleverducks • round four',text:'“Which river runs through Jephson Gardens?” The team have put “Avon”, then “Leam”, then “that bit by the station”. Underneath, in three different hands, “CANAL”.'},
    {x:5.4,z:17.456,title:'A check ticket',text:'It says 284. The 8 is coming off on your thumb. Outside, a first year is about to be reunited with a navy coat that fits a little better than the one he came in with.'}
  ]
})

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
