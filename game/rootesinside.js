// Rootes Building in October 2018, seen from the entrance below the big screen.
// The Study Blog's 5 October 2017 account gives the sequence and the capacities
// of the two rooms. See Orla H's second entry for sources and limits.
;(()=>{
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L,shadow:shade}=G
const {PI,sin,cos,hypot,min,max}=Math,H=PI/2,sides=[-1,1]
const charcoal=0x1b232a,denim=0x243656,plum=0x5d3058,costa=0x81213d,sage=0x33715d,
      berry=0xab3840,teal=0x296678,ocean=0x254347,ice=0xb2dae9,cream=0xfff3de,
      zinc=0x969fa0,pale=0xd4d5ca,beech=0xd4ae79,amber=0xffb744,walnut=0x694b40,
      lime=0xb3c445,sky=0x819ca7,warm=0xffdeae
const mist=0xbfdae1,oak=0xab724d,peacock=0x286667
const blocks=[],pieces=[]
// Associate the capsule test and the model when adding furniture. The feet
// of a chair or a desk project past its centre as one continuous obstacle.
function piece(x,z,w,d,fn,yaw=0,y=0){
  blocks.push([x,z,w,d,yaw])
  pieces.push(()=>{T(x,y,z,yaw);fn();P()})
}
function plate(x,y,z,w,h,title,bg=denim,fg=cream,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.06,h+.042,.046,bg)
  L(0,0,-.028,w,h,title,bg,fg)
  P()
}
function suspend(x,z,h,top,w,title,back,bg,fg=cream){
  for(let s of sides)C(x+s*w*.435,(h+top)*.5,z,.026,top-h,.026,charcoal)
  plate(x,h,z-.021,w,.392,title,bg,fg)
  plate(x,h,z+.029,w,.392,back,teal,cream,PI)
}
function rail(x,z,y,height,depth,colour=walnut){
  const length=hypot(depth,height)
  B(x,y+.973+height*.5,z+depth*.5,.068,.062,length,colour,'wood',0,-Math.atan2(height,depth))
  B(x,y+.431+height*.5,z+depth*.5,.028,.049,length,zinc,'metal',0,-Math.atan2(height,depth))
  for(let n=0;n<=5;n++)C(x,y+height*n/5+.48,z+depth*n/5,.051,.963,.051,zinc,'metal')
}
function shadeLight(x,z,top=4.52){
  B(x,top-.127,z,.66,.129,1.33,zinc,'metal')
  B(x,top-.201,z,.603,.024,1.244,0xf7fcff,'lit')
  for(let i=-3;i<=3;i++)B(x,top-.227,z+.152*i,.62,.036,.029,pale)
}
function hanging(x,z,top){
  C(x,(2.64+top)*.5,z,.019,top-2.64,.019,charcoal)
  G.cone(x,2.642,z,.567,.347,.567,0xb36136,'metal')
  C(x,2.452,z,.566,.058,.566,0xb36136,'metal')
  C(x,2.418,z,.532,.015,.532,warm,'lit')
}
function student(x,z,id,yaw=0,raised=0){
  piece(x,z,.447,.389,()=>cast.person({x:0,z:0,y:.12,seed:id,phase:id*.145,speed:0,rest:1,social:true,yaw},0),0,raised)
}
function chair(x,z,yaw,col){
  T(x,0,z,yaw)
  B(0,.578,0,.478,.088,.478,col,'cloth')
  B(0,.838,.212,.481,.501,.077,col,'cloth',0,-.12)
  B(0,.944,.195,.201,.073,.046,charcoal)
  for(let s of sides){
    B(s*.183,.356,0,.034,.432,.354,charcoal,'metal',0,-.062)
    B(s*.183,.14,0,.043,.036,.416,zinc,'metal')
  }
  P()
}
function desktop(w,d,colour=beech){
  shade(0,.136,0,w*1.24,d*1.59)
  B(0,.861,0,w,.068,d,colour,'wood')
  for(let s of sides){
    B((w/2-.216)*s,.471,0,.108,.693,d-.236,zinc,'metal')
    B((w/2-.216)*s,.144,0,.166,.039,d-.113,charcoal)
  }
}
function cup(x,y,z,col=costa){
  C(x,y+.067,z,.092,.138,.092,col)
  C(x,y+.125,z,.103,.027,.103,col)
  C(x,y+.146,z,.114,.016,.114,cream)
  C(x,y+.158,z,.101,.013,.101,cream)
}
function screen(x,z,yaw,kind){
  T(x,.895,z,yaw)
  B(0,.012,0,.278,.024,.184,charcoal)
  B(0,.164,0,.07,.313,.08,zinc,'metal')
  B(0,.341,0,.573,.362,.043,kind?charcoal:pale,'metal')
  B(0,.353,-.023,.54,.304,.008,kind?denim:teal,'display')
  if(kind!==2){
    B(.062,.339,-.031,.261,.239,.007,kind?0xd4ded8:ice)
    for(let j=-3;j<=3;j++)B(.076,.336+j*.024,-.038,.147+j*.013,.009,.004,denim)
  }
  B(0,.016,-.269,.39,.025,.141,charcoal)
  for(let j=0;j<=3;j++)B(0,.033,-.224-.031*j,.361,.014,.011,zinc)
  E(-.299,.025,-.263,.067,.045,.119,charcoal)
  P()
}
const lift=3.74,half=lift/2,tread=.291,run=11*tread,starts=[13.403,17.714],landing=starts[1]+run
function floor(x,z){
  if(x>3)return .12
  if(x< -2.92&&z>=13)return .12+lift
  return starts.reduce((y,start)=>y+half*max(0,min(1,(z-start)/run)),.12)
}
function stairs(){
  B(0,.03,starts[0]/2,6,.18,starts[0],0xb7b09f,'stone')
  B(0,1,17.16,5.91,1.98,1.112,0x6f797c,'stone')
  B(0,1.98,17.159,5.91,.02,1.11,0x6f797c,'stone')
  for(let start of starts){
    let y=floor(0,start)
    for(let i=0;i<11;i++){
      let z=start+(i+.5)*tread,h=y+(i+1)*half/11
      B(0,h-.201,z,5.945,.402,tread,0x656a6f,'stone')
      B(0,h-.013,z-tread*.5,.046+5.89,.032,.043,i===0||i===10?amber:pale)
    }
    for(let x of [-2.714,2.714])rail(x,start,y,half,run)
  }
  for(let x of [-2.714,2.714])rail(x,starts[0]+run,2,0,starts[1]-starts[0]-run)
  B(0,7.94,20,6.02,.236,14,cream)
  B(0,6.27,12.997,6.02,3.527,.268,denim)
  plate(0,5.327,12.831,3.981,.733,'Bar Fusion   ↑',denim,amber)
  plate(0,5.316,13.169,3.843,.667,'PIAZZA   ↓',sage,cream,PI)
  suspend(0,5.561,2.994,4.52,5.4,'←   LEARNING GRID       FUSION   ↑','PIAZZA    /    EXIT   ↓',plum)
  // A room directory and a student film call-out in the entry corridor.
  T(-2.856,1.793,9.251,H)
  B(0,0,0,4.611,1.938,.077,charcoal)
  B(0,0,-.043,4.529,1.866,.039,cream)
  plate(1.01,.601,-.094,2.16,.331,'ROOTES',cream,denim)
  for(let [i,name] of ['1     BAR FUSION   ↑','G    GRID      /      01   +   02','G    COSTA   →'].entries()){
    plate(1.02,.211-i*.393,-.097,2.297,.296,name,[berry,plum,costa][i])
  }
  B(-1.138,0,-.097,1.977,1.816,.065,denim)
  plate(-1.138,.561,-.152,1.496,.317,'U1    /    FILM',denim,amber)
  for(let i=0;i<17;i++)B(-1.862+i*.091,.037,-.146,.051,.083+.422*sin(i*.519)**2,.019,ice)
  plate(-1.138,-.497,-.159,1.692,.231,'SOUND CREW NEEDED',denim,cream)
  P()
  B(0,.125,2.154,4.104,.009,3.411,0x454c4e,'cloth')
  for(let k=0;k<15;k++)B(0,.131,.688+.207*k,4.019,.006,.025,charcoal)
  B(0,2.22,-.088,6.039,4.61,.176,charcoal)
  for(let s of sides){
    B(.84*s,1.474,.036,1.616,2.654,.061,ice,'glass')
    B(.84*s,1.264,.076,1.619,.143,.053,pale,'metal')
    B(2.298*s,1.474,.043,1.183,2.654,.067,mist,'lit')
    B(.152*s,1.31,.154,.057,.849,.067,zinc,'metal')
    for(let j=0;j<7;j++)B(2.298*s,1.063+j*.098,.092,1.191,.045,.035,cream)
    for(let z of [1.8,5,8.1,11.4])shadeLight(s*1.433,z)
    for(let z of [15.8,19.8,23.66])shadeLight(s*1.433,z,7.81)
  }
  plate(0,3.022,.071,3.284,.317,'UNIVERSITY OF WARWICK',teal,cream,PI)
  for(let z of [3.383,6.831,10.283])B(0,4.41,z,6,.214,.148,zinc,'metal')
}
blocks.push(...[1,-1].map(s=>[2.714*s,17.14,.104,7.684]))
function shell(){
  B(0,4.631,6.5,42,.222,13,cream)
  B(12,4.631,20,18,.222,14,cream)
  B(3,2.311,3.934,.168,4.59,7.868,plum)
  B(3,3.937,10.146,.168,1.171,4.532,plum)
  B(3,3.976,19.724,.168,7.971,14.55,cream)
  B(-3,2.324,.581,.166,4.638,1.162,costa)
  B(-3,2.324,9.431,.166,4.638,7.129,costa)
  B(-3,3.854,3.467,.166,1.453,4.812,costa)
  B(-3,3.906,16.969,.19,8,7.89,walnut,'wood')
  for(let s of sides){
    const x=12*s
    B(x,2.28,-.095,18.006,4.609,.19,charcoal)
    for(let i=-4;i<5;i++){
      const u=x+1.938*i
      B(u,1.668,.044,1.851,2.617,.082,ice,'glass')
      B(u,3.528,.046,1.851,.947,.078,mist,'lit')
      B(u,1.219,.137,1.872,.091,.12,pale,'metal')
      for(let j=0;j<(i%2?7:5);j++)B(u,3.896-.163*j,.144,1.893,.092,.166,beech,'wood',0,.184)
    }
    B(x,.349,.144,17.5,.113,.252,beech,'wood')
  }
  B(-21.086,2.263,6.5,.172,4.54,13,cream)
  B(21.086,2.263,13.5,.172,4.54,27,cream)
  B(12,2.31,27.087,18,4.67,.181,denim)
  B(-12,2.277,12.986,18,4.647,.161,walnut,'wood')
}
blocks.push([-3,.581,.166,1.162],[-3,13.39,.181,15.062],[-12,12.986,18,.161],
  [3,3.934,.168,7.868],[3,19.724,.168,14.55])
// Costa faces the first turn. Coffee, water, chocolate, pastry bags and
// the ten-minute wait beneath the row of copper pendant lamps.
function coffee(){
  B(-12,.03,6.5,18,.18,13,0x98684b,'wood')
  for(let i=0;i<33;i++)B(-12,.121,i*.392,17.985,.004,.018,walnut)
  plate(-2.872,3.529,3.444,3.892,.582,'C O S T A',costa,cream,H)
  plate(-3.134,3.529,3.444,3.892,.371,'PIAZZA   /   LEARNING GRID',costa,cream,-H)
  B(-12,2.089,12.774,11.837,3.863,.21,costa)
  plate(-12,3.221,12.627,4.121,.782,'C O S T A',costa,cream)
  for(let s of sides){
    T(-12+s*3.85,2.41,12.592)
    B(0,0,0,2.996,1.904,.092,charcoal)
    plate(0,.608,-.056,2.419,.317,s>0?'COFFEE':'HOT CHOCOLATE',charcoal,cream)
    for(let j=0;j<6;j++){
      B(.301,.284-j*.169,-.057,1.177+.187*sin(j),.054,.018,j%3?cream:amber)
      B(-1.009,.284-j*.169,-.057,.369,.051,.018,cream)
    }
    P()
  }
  for(let j=-1;j<=1;j++){
    B(-12,1.81+j*.462,12.422,4.14,.053,.336,walnut,'wood')
    for(let i=0;i<11;i++){
      const colour=[costa,beech,berry,sage][(i+4-j)%4]
      B(-13.81+.356*i,2.014+j*.462,12.413,.297,.339,.196,colour)
      B(-13.81+.356*i,2.03+j*.462,12.311,.192,.114,.01,cream)
    }
  }
  B(-12,.61,12.285,11.96,.982,.628,walnut,'wood')
  for(let i=0;i<6;i++)hanging(-16.61+i*1.838,8.691,4.52)
  for(let z of [2.381,6.512,11.826])for(let x of [-19.47,-15.07,-10.67,-6.27])shadeLight(x,z)
  for(let x of [-18.65,-5.422]){
    C(x,2.251,7.411,.417,4.475,.417,pale,'stone')
    C(x,1.157,7.411,.457,1.987,.457,walnut,'wood')
  }
  for(let i=0;i<4;i++){
    T(-20.828,2.131,1.773+i*2.882,H)
    B(0,0,0,2.091,1.761,.094,costa)
    B(0,0,-.055,1.969,1.632,.059,cream)
    E(0,0,-.103,1.314,.764,.069,walnut,'plain',0,0,.16*i)
    B(0,0,-.146,1.203,.037,.021,beech,'plain',0,0,.16*i)
    P()
  }
}
blocks.push([-12,12.285,11.96,.653],[-18.65,7.411,.454,.454],[-5.422,7.411,.454,.454])
piece(-12,9.907,11.254,1.207,()=>{
  B(0,.593,0,11.183,.937,1.066,costa)
  for(let i=0;i<43;i++)B(-5.445+i*.259,.596,-.547,.231,.939,.053,walnut,'wood')
  B(0,1.092,0,11.254,.086,1.209,charcoal,'stone')
  B(0,.987,-.591,11.137,.036,.018,warm,'lit')
  // Espresso machine, hopper, drip tray and porcelain stacks.
  B(-1.157,1.397,0,1.697,.513,.675,zinc,'metal')
  B(-1.157,1.496,-.341,1.52,.167,.039,charcoal)
  plate(-1.157,1.489,-.378,.838,.127,'ESPRESSO',charcoal,cream)
  for(let i=0;i<8;i++)for(let j=0;j<2+i%2;j++)C(-1.843+.191*i,1.689+.067*j,0,.135,.079,.135,cream)
  C(-2.44,1.389,.041,.246,.513,.246,zinc,'metal')
  C(-2.44,1.797,.041,.311,.304,.311,walnut)
  C(-2.44,1.965,.041,.331,.052,.331,charcoal)
  for(let s of sides){
    T(-.38+s*2.785,1.134,-.23)
    B(0,.177,0,.084,.361,.12,charcoal)
    B(0,.397,0,.692,.415,.093,charcoal,'metal',0,-.131)
    B(0,.364,-.057,.381,.094,.03,ice,'lit')
    P()
  }
  for(let i=0;i<5;i++)cup(-.079+.219*i,1.136,-.22)
  // Two shelves of sandwiches and buns beneath the case.
  T(4.102,1.135,.014)
  B(0,.593,0,2.626,.034,.924,zinc,'metal')
  B(0,.568,-.423,2.613,.022,.025,warm,'lit')
  for(let s of sides)for(let k of sides)B(1.288*s,.294,.435*k,.048,.581,.048,zinc,'metal')
  for(let j=0;j<2;j++){
    B(0,.023+.269*j,0,2.542,.034,.836,cream)
    for(let i=0;i<7;i++)for(let s of sides){
      const x=-1.095+i*.359,z=s*.181,y=.088+.269*j
      if(j){
        E(x,y,z,.295,.117,.27,0xc38442)
        E(x,y+.053,z,.177,.052,.154,i%2?cream:walnut)
      }else{
        B(x,y,z,.224,.069,.27,beech)
        B(x,y+.052,z,.241,.043,.289,i%2?berry:sage)
        B(x,y+.091,z,.224,.056,.27,beech)
      }
    }
  }
  P()
  plate(4.069,.661,-.614,1.901,.379,'ORDER HERE',costa,cream)
  plate(-4.152,.661,-.614,1.972,.379,'COLLECT',costa,cream)
})
for(let x of [-17.32,-13.64,-9.96,-6.28]){
  piece(x,2.287,2.169,.963,()=>{
    shade(0,.134,0,2.611,1.806)
    C(0,.147,0,.587,.046,.587,charcoal)
    C(0,.482,0,.084,.684,.084,zinc,'metal')
    C(0,.843,0,.972,.052,.972,walnut,'wood')
    for(let s of sides)chair(s*.819,0,-s*H,costa)
    cup(.142,.87,.157)
    B(-.091,.887,-.13,.283,.025,.334,cream,'plain',.289)
  })
}
for(let x of [-15.803,-10.539]){
  piece(x,5.783,3.721,1.413,()=>{
    B(0,.327,.114,1.472,.414,.842,walnut,'wood')
    B(0,.576,.114,1.604,.095,.92,oak,'wood')
    for(let s of sides){
      B(s*1.32,.363,.074,.948,.48,1.078,costa,'cloth')
      B(s*1.713,.74,.074,.193,.832,1.078,costa,'cloth')
      for(let a of sides)B(s*1.243,.581,.072+a*.499,.77,.209,.103,costa,'cloth')
    }
    cup(.023,.627,0)
    B(.412,.633,.074,.314,.03,.421,cream,'plain',-.122)
  })
}
student(-11.831,11.308,217)
student(-8.111,11.239,493,.334)
student(-16.285,8.687,840,PI)
// The left turn comes immediately before the stair. Leaving the clear
// lanes between the readers lets the player tap in on the move.
const readers=[8.122,10.142,12.162]
for(let z of readers)piece(3,z,1.49,.264,()=>{
  B(0,.63,0,1.431,1.01,.24,zinc,'metal')
  B(0,1.146,0,1.472,.067,.271,charcoal,'metal')
  B(-.451,1.169,0,.374,.091,.246,denim,'metal',0,0,.142)
  B(-.441,1.213,0,.283,.012,.171,sage,'lit',0,0,.142)
  for(let s of sides){
    B(.547*s,.74,0,.037,.69,.251,denim,'metal')
    B(.731*s,.922,0,.029,.167,.16,0x46e88d,'lit')
  }
})
function board(x,z,yaw){
  piece(x,z,2.17,.733,()=>{
    for(let s of sides){
      B(s*.935,1.227,0,.053,2.157,.053,zinc,'metal')
      B(s*.935,.193,0,.139,.094,.709,charcoal)
    }
    B(0,1.723,0,2.157,1.201,.072,zinc,'metal')
    B(0,1.723,-.043,2.093,1.142,.025,cream)
    plate(0,2.101,-.071,1.553,.164,'WEEK   4      /      U1',cream,teal)
    for(let j=0;j<4;j++){
      const x=-.769+j*.46
      B(x,1.421,-.068,.238,.168+.059*j,.018,[berry,teal,plum,amber][j])
      B(x,1.762,-.063,.061,.059,.016,charcoal)
    }
    B(-.066,1.316,-.071,1.731,.025,.011,denim)
    B(0,1.142,-.098,2.029,.046,.113,zinc,'metal')
    for(let j=0;j<3;j++)B(.289*j,1.191,-.104,.241,.037,.038,[denim,berry,teal][j])
  },yaw)
}
function grid(){
  B(12,.03,13.5,18,.18,27,0x535e67,'cloth')
  B(12,.123,9.279,17.861,.006,2.813,0x526f76,'cloth')
  for(let z=1;z<27;z+=1.338)B(12,4.489,z,17.937,.046,.037,pale)
  for(let z of [2.76,6.793,11.078,15.003,18.949,23.084])for(let x of [5.41,9.264,13.084,16.895,20.107])shadeLight(x,z)
  plate(2.865,3.251,10.14,4.263,.672,'LEARNING GRID',plum,cream,-H)
  plate(3.132,3.251,10.14,3.477,.463,'PIAZZA    /    EXIT',sage,cream,H)
  plate(2.872,1.713,7.189,1.184,.263,'CARD   →',plum,cream,-H)
  // Computer bays, clock and the route back to the doors.
  plate(3.19,2.766,4.283,5.841,.481,'ROOTES   /   OPEN STUDY',plum,cream,H)
  plate(20.889,2.49,10.17,4.946,.829,'Learning Grid Rootes',plum,cream,-H)
  for(let i=0;i<5;i++){
    const z=1.66+i*1.447
    B(20.847,1.736,z,.196,2.388,1.301,[teal,lime,plum,sky,teal][i],'cloth')
    for(let k=0;k<5;k++)B(20.731,1.322+.174*k,z,.024,.081,.444+.103*k,pale)
  }
  B(12,3.826,16.493,17.985,1.492,.156,denim)
  B(11.006,2.306,21.747,.162,4.621,10.507,plum)
  for(let [x,w] of entryWalls)B(x,1.596,16.375,w,3.229,.34,teal)
  for(let [x,label] of [[5.127,'01   /   GROUP STUDY'],[12.936,'02   /   PRESENTATIONS']]){
    plate(x,3.189,16.164,3.029,.498,label,plum,cream)
    plate(x,3.189,16.739,2.479,.409,'OPEN STUDY   ↑',teal,cream,PI)
    for(let s of sides)B(x+1.079*s,1.54,16.363,.097,3.046,.294,pale,'metal')
  }
  // A narrow band of internal windows marks the presentation rooms.
  for(let x of [6.989,8.443,9.897,14.893,16.345,17.797,19.249]){
    B(x,1.724,16.17,1.448,2.236,.112,charcoal)
    B(x,1.729,16.102,1.369,2.121,.031,sky,'glass')
    B(x,1.491,16.069,1.37,.13,.046,ice)
  }
  suspend(11.01,7.173,3.271,4.464,5.951,'01   STUDY       02   PRESENTATIONS   ↑','COSTA    /    EXIT   →',plum)
}
const entryWalls=[[3.591,1.173],[9.026,5.777],[17.461,7.078]]
for(let [x,w] of entryWalls)blocks.push([x,16.369,w,.465])
blocks.push([11.006,21.747,.162,10.507])
// Two rows of mixed computing, plug-in tables and independent study.
for(let [x,z,places] of [[7.574,3.913,5],[15.82,3.913,5],[8.169,12.728,4],[15.82,12.728,5]]){
  // The shorter table leaves an aisle from the readers to the first door.
  const span=places*1.203+.232
  piece(x,z,span,2.567,()=>{
    desktop(span,1.461)
    B(0,.936,0,span-.156,.106,.153,charcoal,'metal')
    for(let i=0;i<places;i++)for(let s of sides){
      const k=(i-(places-1)*.5)*1.203
      chair(k,s*1.021,s>0?0:PI,[teal,plum,lime,ocean][(i+1+s)%4])
      if(z<6||x>12&&i>1)screen(k,s*.158,s>0?PI:0,(i+1+s)%3)
      else{
        B(k,.917,s*.367,.315,.046,.429,i%2?cream:lime,'plain',.149*i)
        B(k+.268,.906,s*.442,.017,.021,.148,berry,'plain',s*.31)
        if(i%2)cup(k-.314,.896,s*.201,peacock)
      }
    }
  })
}
board(7.112,7.124,-.59)
board(18.491,7.379,.32)
student(16.901,7.089,684,2.326)
student(17.694,8.259,413,.697)
for(let z of [7.177,12.782])piece(11.607,z,.569,.569,()=>{
  C(0,2.298,0,.562,4.574,.562,cream,'stone')
  C(0,1.026,0,.585,1.838,.585,z===7.177?teal:plum,'cloth')
})
// One projector and a combined VHS / DVD player in each room.
for(let [x,members] of [[7.045,10],[16.012,14]]){
  const second=members===14
  piece(x+1.946,25.843,1.45,.926,()=>{
    B(0,.526,0,1.329,.801,.816,beech,'wood')
    B(0,.942,0,1.407,.064,.879,charcoal)
    B(.21,1.094,-.044,.692,.222,.481,zinc,'metal')
    B(.36,1.141,-.293,.307,.059,.023,charcoal)
    B(.029,1.101,-.293,.293,.132,.024,charcoal)
    B(.029,1.101,-.307,.213,.052,.009,ice,'lit')
    B(-.428,1.017,-.207,.262,.056,.138,charcoal)
  })
  pieces.push(()=>{
    C(x,3.974,21.216,.074,1.113,.074,charcoal,'metal')
    B(x,3.493,21.216,.641,.284,.497,pale,'metal')
    C(x+.149,3.478,21.472,.176,.076,.176,ice,'lit',0,H)
    B(x,2.673,26.771,6.582,3.213,.137,charcoal)
    B(x,2.673,26.679,6.369,3.047,.056,pale)
    if(!second){
      plate(x,3.546,26.609,4.47,.481,'SOUND    /    PICTURE',denim)
      for(let i=0;i<3;i++){
        plate(x-1.259,2.818-.609*i,26.618,2.107,.357,['U1   /   DOORS','ENGINE','THE BELL'][i],teal,cream)
        plate(x+1.267,2.818-.609*i,26.616,2.289,.335,['STEAM','SIZZLE','CARD READER'][i],plum,cream)
      }
    }
  })
}
piece(7.469,20.963,5.519,2.738,()=>{
  desktop(5.467,1.739)
  for(let j=-2;j<=2;j++)for(let s of sides){
    const x=j*1.062
    chair(x,s*1.101,s>0?0:PI,s===1?ocean:plum)
    if(j===-2)screen(x,s*.173,s>0?PI:0,0)
    else{
      B(x,.906,s*.488,.393,.017,.268,j===1?ice:cream,'plain',s*.134)
      if(j!==1)cup(x+.311,.895,s*.274)
    }
  }
  B(0,.976,0,2.534,.161,.114,charcoal)
})
for(let z of [18.371,20.155])piece(16.736,z,6.98,1.278,()=>{
  desktop(6.865,.719)
  for(let i=-3;i<=3;i++)chair(i*.936,-.63,PI,i%2?teal:plum)
},0)
student(7.031,25.76,503,-.072)
// The 2018 philosophy conference pack places the pan-Asian Bar Fusion
// upstairs. Lift the whole bar together. The landing is above the stair.
function fusion(){
  T(0,lift,0)
  B(-12,.029,20,18,.182,14,0x98734f,'wood')
  B(0,.029,(27+landing)/2,6,.182,27-landing,walnut,'wood')
  B(-12,4.097,20,18,.133,14,0x3a3437)
  B(-21.09,2.036,20,.18,4.12,14,berry)
  B(-12,2.036,12.936,18,4.12,.152,charcoal)
  B(-9,2.036,27.092,24,4.12,.184,charcoal)
  for(let i=0;i<6;i++){
    let x=-19.362+i*2.897
    B(x,1.931,13.067,2.762,2.727,.111,sky,'glass')
    for(let j=0;j<9;j++)B(x,3.244-j*.133,13.144,2.737,.074,.129,oak,'wood',0,.413)
    B(x,.569,13.129,2.79,.093,.271,beech,'wood')
    for(let z of [15.4,19.411,23.012])hanging(x,z,4.045)
  }
  suspend(0,21.941,2.93,4.055,4.346,'BAR FUSION    →','PIAZZA    /    EXIT   ↓',berry)
  plate(-9.716,3.041,26.7,5.07,.858,'BAR FUSION',berry,cream)
  plate(-5.482,2.197,26.692,2.849,.338,'NOODLES',charcoal,amber)
  plate(-13.931,2.197,26.692,2.849,.338,'RICE BOWLS',charcoal,amber)
  B(-9.713,.558,26.37,11.905,.873,1.014,walnut,'wood')
  B(-9.713,1.041,26.37,11.94,.11,1.063,zinc,'metal')
  for(let i=0;i<21;i++){
    const x=-12.401+i*.275
    C(x,1.263,26.562,.121,.332,.121,[berry,amber,sage,denim][i%4],'glass')
    C(x,1.46,26.562,.051,.083,.051,charcoal)
    C(x,1.26,26.562,.135,.107,.135,cream)
  }
  // The score on the wall is from an imaginary inter-hall match.
  B(-.475,2.393,26.789,4.3,2.332,.229,charcoal)
  B(-.475,2.393,26.651,4.149,2.183,.072,ocean,'display')
  plate(-.465,2.802,26.573,3.739,.393,'ROOTES    /    SHERBOURNE',ocean,cream)
  plate(-.465,2.058,26.574,2.492,.686,'2    –    2',ocean,amber)
  for(let x of [-18.733,-16.406,-2.01]){
    B(x,.319,26.392,2.12,.409,.927,walnut,'wood')
    B(x,.566,26.321,2.093,.124,.84,berry,'cloth')
    B(x,.841,26.789,2.123,.819,.13,berry,'cloth')
  }
  for(let i=0;i<12;i++){
    let z=14.2+i*.975
    B(-20.891,2.095,z,.137,2.517,.693,i%2?oak:walnut,'wood')
    C(-20.797,2.133,z,.456,.052,.456,amber,'lit',-H,H)
  }
  P()
}
piece(-9.891,24.115,11.537,1.084,()=>{
  B(0,.637,0,11.482,1.036,.926,walnut,'wood')
  B(0,1.178,0,11.537,.073,1.084,charcoal,'stone')
  B(0,1.059,-.483,11.473,.062,.034,amber,'lit')
  for(let i=0;i<5;i++){
    const x=1.324+i*.657
    C(x,1.253,-.123,.213,.085,.213,cream)
    C(x,1.308,-.123,.276,.065,.276,cream)
    E(x,1.346,-.123,.212,.07,.211,[amber,sage,berry][i%3])
    for(let s of sides)B(x+.157+s*.028,1.239,-.051,.013,.016,.278,beech,'wood',.061*s)
  }
  // Black woks, ring burners and the stack of takeaway boxes.
  for(let j=0;j<3;j++){
    const x=-4.86+.579*j
    C(x,1.237,0,.431,.046,.431,zinc)
    C(x,1.272,0,.236,.038,.236,amber,'lit')
    C(x,1.297,0,.302,.024,.302,charcoal)
    C(x,1.338,0,.368,.067,.368,charcoal)
    B(x,1.401,.277,.043,.044,.218,charcoal,'plain',0,-.196)
    C(x,1.367,0,.311,.022,.311,oak)
  }
  for(let j=0;j<7;j++)B(-1.791,1.248+.059*j,.061,.306,.053,.361,cream,'plain',.174*j)
  plate(-.186,.616,-.482,2.61,.324,'COLLECTION',berry,cream)
},0,lift)
blocks.push([-9.713,26.37,11.941,1.073],[-17.56,26.391,4.458,.937],[-2.01,26.391,2.127,.933])
for(let z of [16.117,20.496])for(let x of [-17.692,-12.14,-6.533]){
  piece(x,z,3.598,2.491,()=>{
    desktop(3.555,1.509,walnut)
    for(let s of sides)for(let i=-1;i<=1;i++)chair(i*1.076,s*1.033,s>0?0:PI,s>0?charcoal:berry)
    for(let s of sides){
      C(s*.109,1.049,0,.108,.309,.108,s>0?berry:amber)
      C(s*.109,1.212,0,.059,.056,.059,charcoal)
    }
    C(.671,.962,.389,.104,.132,.104,ice,'glass')
    B(-.737,.929,-.089,.321,.072,.397,cream,'plain',-.24)
  },0,lift)
}
student(-8.096,25.281,541,.086,lift)
student(-4.064,15.879,309,-1.566,lift)
student(-5.434,17.823,347,1.275,lift)
function draw(){
  shell()
  stairs()
  coffee()
  grid()
  fusion()
  for(let add of pieces)add()
}
// Three pieces of Foley, an edit suite and one screening. No timers or
// recording devices. Keep only the three takes, the edit and the last cut.
const STEAM=1,TAP=2,FRY=4,ALL=STEAM|TAP|FRY,SPLICE=8,DAY=16,NIGHT=32
const cut=()=>window.game?.jobs?.rootes|0
const takes=[[STEAM,'the steam wand at Costa'],[TAP,'the card reader at the Learning Grid'],[FRY,'the woks upstairs at Bar Fusion']]
function hint(n){
  if((n&ALL)!==ALL)return 'Next, find '+takes.find(([flag])=>!(n&flag))[1]+'.'
  if(!(n&SPLICE))return 'Take all three sounds to Room 1 at the back of the Learning Grid.'
  return 'Play the film in Room 2, next door to Room 1.'
}
function commit(n){
  game.jobs.rootes=n
  game.save?.()
}
// A receipt printer, a tap, and two blasts of steam. The transfer to film
// turns the same recordings into an engine, a bell and a pair of doors.
function sound(flag,delay=0){
  const p=window.game?.audio?.pulse
  if(!p)return
  if(flag===STEAM){
    p(1140,1,.159,.193,'noise',delay,-.271)
    p(3440,1,.98,.213,'noise',delay+.088,-.162,.081,.42)
    p(1280,1,.626,.198,'noise',delay+.235,.096,.056)
    p(317,1,.183,.178,'noise',delay+.691,.073)
  }else if(flag===TAP){
    p(411,1,.121,.193,'noise',delay)
    p(1646,1633,.176,.052,'sine',delay+.049)
    p(121,1,.29,.159,'noise',delay+.187)
  }else if(flag===FRY){
    p(131,1,.802,.338,'noise',delay,-.146,.041,.33)
    for(let i=0;i<19;i++)p(1367+673*sin(i),1,.089,.107,'noise',delay+i*.039+.012*sin(i*11),.141*sin(i),.004)
  }
}
function record(x,z,flag,title,what){
  return {x,z,title,
    get text(){
      if(cut()&flag)return 'Already on the tape. '+hint(cut())
      return what+' A couple of students have shot a film from the top deck of the U1. The microphone was off. Can you make a bus out of the sounds in Rootes?'
    },
    get actions(){return [[cut()&flag?'Hear it again':'Record this sound',()=>{
      sound(flag)
      const n=cut()|flag
      commit(n)
      game.say(takes.filter(([f])=>n&f).length+' / 3   ·   '+hint(n),5)
    }],['Keep walking']]}
  }
}
let reelStart=0
function show(which){
  reelStart=game.time
  commit((cut()&~(DAY|NIGHT))|which)
  sound(STEAM,.31)
  sound(FRY,1.421)
  sound(TAP,3.02)
  game.say((which===DAY?'The half eight':'The last one')+'   ·   Look up at the screen. V changes view.',4)
}
const spots=[
  record(-12.411,8.641,STEAM,'Milk for two','An empty jug. Two sharp hisses and a knock on the counter. Just like the doors when they close.'),
  record(2.289,10.192,TAP,'Tap in','That quick high beep could pass for a bus bell.'),
  record(-13.807,22.966,FRY,'Four burners','The extractor fan makes a deep judder over the frying noodles. Hold the recorder down low and it sounds like an engine pulling away.'),
  {x:8.089,z:24.971,title:'The silent rushes',
   get text(){
     const n=cut()
     if(n&SPLICE)return 'Three notes in the margin. Door, diesel, bell. '+hint(n)
     if((n&ALL)!==ALL)return 'A silent U1 grinds up the Parade on a flickering monitor. “We need doors, an engine and the bell. All we’ve got is a coffee shop, a card reader and a wok.” '+hint(n)
     return 'You’ve got all three sounds. One of them has to do the job of a double decker pulling out of the stop. Which will you use?'
   },
   get actions(){
     const n=cut()
     return (n&ALL)===ALL&&!(n&SPLICE)?[
       ['The steam wand',()=>game.say('That hiss will do the doors. Try the lower rumble.',4)],
       ['The frying noodles',()=>{
         commit(cut()|SPLICE)
         sound(FRY)
         game.say('The editor prints a fresh label. '+hint(cut()),5)
       }],
       ['The card reader',()=>game.say('The only engine in Britain that can ask for the next stop. Try again.',4)]
     ]:[['Leave the tape']]
   }},
  {x:16.01,z:22.868,title:'The screening',
   get text(){
     if(!(cut()&SPLICE))return 'The projector is on. The film is still missing its soundtrack. '+hint(cut())
     return 'Same three sounds. Two different journeys. The editor hands you the remote. “Which one shall we put on?”'
   },
   get actions(){
     return cut()&SPLICE?[
       ['08:30   ·   To campus',()=>show(DAY)],
       ['00:08   ·   Back to Leam',()=>show(NIGHT)],
       ['Leave it running']]:[['Put the remote down']]
   }}
]
// A moving paper cut-out, drawn with the same geometry as the building.
// All six layers stay inside the projection frame, including the wheels.
function projection(t,n){
  T(16.012,2.673,26.614)
  if(!(n&(DAY|NIGHT))){
    B(0,0,0,6.267,2.941,.025,denim)
    for(let i=0;i<7;i++)B(-2.64+.88*i,.626,-.019,.881,1.421,.013,[pale,amber,ice,lime,plum,berry,teal][i],'lit')
    plate(0,-.502,-.038,4.64,.431,n&SPLICE?'U1     /     PRESS PLAY':'U1     /     A FILM IN THREE SOUNDS',denim)
    for(let i=0;i<3;i++)B((i-1)*.739,-1.048,-.027,.609,.117,.025,n&(1<<i)?lime:charcoal,'lit')
    P()
    return
  }
  const night=!!(n&NIGHT),a=(t-reelStart)*.497
  const box=(x,y,z,w,h,c)=>B(x,y,z,w,h,.012,c,'lit')
  const circle=(x,y,z,w,c)=>C(x,y,z,w,.016,w,c,'lit',0,H)
  // Dusk or sunrise, followed by a slow strip of passing chimneys.
  box(0,0,0,6.266,2.941,night?0x182644:0x779fbb)
  box(0,.089,-.014,6.265,1.189,night?0x362c57:0xd3afa0)
  box(0,-.317,-.029,6.264,.824,night?0x8d4c6c:0xf4c994)
  circle(night?2.178:-2.178,.787,-.047,.578,night?ice:0xffe7a4)
  if(night)for(let i=0;i<18;i++)box(-2.971+.334*i,.947+.294*sin(i*7.313),-.061,.018,.028,cream)
  const shift=(a*1.642)%10
  for(let i=0;i<10;i++){
    const x=((i+shift)%10-5)*.564
    const h=.512+.137*cos(i*2.61)
    box(x,-.627+h/2,-.074,.538,h,night?0x22233a:0xb18e70)
    box(x-.182,-.56+h,-.087,.069,.213,night?0x22233a:0x815e50)
    box(x,-.634+h,-.101,.552,.069,night?0x2d2842:cream)
    for(let j=-1;j<=1;j++)box(x+j*.158,-.775+h,-.118,.071,.121,night&&j===0?warm:denim)
  }
  box(0,-1.001,-.131,6.236,.881,charcoal)
  for(let i=-5;i<5;i++)box((i+(a*2.16%1))*.591,-1.298,-.144,.298,.039,pale)
  // Curb, lamp and an original blue double decker.
  box(0,-.728,-.16,6.238,.048,pale)
  const post=(1.253+a*1.989)%4.942-2.412
  box(post,-.136,-.181,.05,1.342,charcoal)
  box(post+.18,.51,-.197,.389,.038,charcoal)
  box(post+.32,.474,-.21,.148,.056,warm)
  const x=.743*cos(a)-.124,y=-.738+.014*sin(a*31)
  T(x,y,-.229)
  box(0,.051,0,2.081,.701,0x3368a0)
  box(0,.031,-.017,2.084,.073,amber)
  box(0,.413,-.018,2.091,.052,cream)
  for(let row of [-.097,.229])for(let i=0;i<7;i++)box(-.86+i*.282,row,-.035,.237,.201,night?warm:denim)
  plate(-.693,.222,-.071,.424,.178,'U1',charcoal,amber)
  for(let s of sides){
    circle(s*.68,-.305,-.052,.295,charcoal)
    circle(s*.68,-.305,-.068,.118,pale)
    box(s*.958,-.243,-.039,.117,.044,s<0?cream:berry)
  }
  P()
  plate(0,.995,-.243,2.804,.296,night?'00:08     /     PARADE':'08:30     /     CAMPUS',charcoal,amber)
  P()
}
function animate(t){
  if(!window.game?.p)return
  const q=rooms.local(rootes,game.p)
  if(q.x>10&&q.z>15)projection(t,cut())
  // Receipts of a take overprint the edit room storyboard.
  if(q.x>1&&q.z>13)for(let i=0;i<3;i++)if(cut()&[STEAM,FRY,TAP][i])B(7.044,2.818-.609*i,26.524,.097,.126,.045,lime,'lit')
  if(Math.abs(q.x-3)<1.68&&q.z>7.9&&q.z<12.33){
    const lane=q.z<10.142?9.132:11.152
    for(let s of sides)B(2.269,.943,lane+.939*s,.066,.076,.201,lime,'lit')
  }
  if(q.x< -7&&q.z<14)for(let i=0;i<5;i++){
    let u=(t*.81+i*.192)%1
    E(-12.328+.062*sin(u*7),1.259+u*.773,9.389,.087+.032*u,.051,.048,cream)
  }
}
const b=atlas.piazzaPlan.rootes
const rootes=rooms.add({
  name:'Rootes Building',...rooms.worldPoint(b,0,-b.d/2-1.35),yaw:b.yaw,w:42,d:27,door:3.3,
  aliases:['Costa','Rootes Learning Grid','Learning Grid Rootes','Rootes Café','Bar Fusion','Fusion Bar'],
  draw,animate,floor,blocks,spots,sound:'quiet',
  lights:[[0,3.52,3,1.29],[-11.092,3.617,9.021,1.51],[-16,3.621,3.41,1.05],
    [3.091,3.471,10.137,1.39],[14.562,3.873,4.494,1.16],[13.19,3.674,13.301,1.09],
    [7.32,3.919,22.773,1.177],[16.027,3.664,23.376,1.106],
    [.237,6.601,16.726,1.37],[-9.922,6.739,22.865,1.38],[-16.92,6.693,17.279,1.14],[-.611,6.713,24.831,1.17]],
  zones:[
    {name:'Costa',contains:p=>p.x< -3&&p.z<13,sound:'cafe'},
    {name:'Bar Fusion',contains:p=>floor(p.x,p.z)>.12+lift-.01,sound:'pub'},
    {name:'01   /   Group study',contains:p=>p.x>3&&p.x<11&&p.z>16.49,sound:'quiet'},
    {name:'02   /   Presentations',contains:p=>p.x>11&&p.z>16.49,sound:'quiet'},
    {name:'Learning Grid Rootes',contains:p=>p.x>3,sound:'quiet'}
  ],
  floorPlan(ctx){
    ctx.fillRect(-21,0,42,27)
    ctx.strokeRect(-21,0,42,27)
    ctx.fillStyle='#49555a'
    ctx.fillRect(-21,13,18,14)
    ctx.fillRect(-3,landing,6,27-landing)
    ctx.fillStyle='#7f9490'
    for(let start of starts)for(let j=0;j<11;j++)ctx.fillRect(-2.679,start+j*tread,5.358,.107)
  }
})
})()
