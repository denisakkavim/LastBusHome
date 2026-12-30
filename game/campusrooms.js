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
rooms.add({
  name:'Students’ Union',x:-1074,z:-4331.8,yaw:0,w:22,d:22,seamless:false,door:2.84,
  aliases:['Warwick SU','The Dirty Duck','The Copper Rooms','The Bread Oven','POP!'],
  anchors:[{x:-1030,z:-4332,yaw:0,name:'The Copper Rooms'},{x:-1065.39,z:-4332,yaw:0,name:'The Dirty Duck'}],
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
})()
