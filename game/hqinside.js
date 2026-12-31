// SU North. The 2018 Officer Elections Guide links the Print Shop to
// Reception. Dimensions, hand of stair and student notices are invented.
;(()=>{
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L,shadow:shade}=G
const {PI,atan2,hypot,min,max}=Math,sides=[-1,1]
const coal=0x283442,cream=0xf0ebdd,oak=0xc59363,silver=0xc3cbd2,peacock=0x1c646a,
      mustard=0xffba33,ink=0x353048,raspberry=0xad3659,mist=0xb7dce7
const rise=1.87,run=3.025,upper=.12+2*rise,flight=[2,6],top=flight[1]+run
const floor=(_,z)=>flight.reduce((y,start)=>y+rise*min(1,max(0,(z-start)/run)),.12)
function plate(x,y,z,w,h,text,bg=ink,fg=cream,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.052,h+.036,.037,bg)
  L(0,0,-.023,w,h,text,bg,fg)
  P()
}
function lamp(x,z,y=3.12){
  B(x,y,z,1.28,.08,.36,silver,'metal')
  B(x,y-.05,z,1.23,.026,.31,0xfff7db,'lit')
  for(let i=-5;i<=5;i++)B(x+i*.106,y-.071,z,.018,.026,.32,cream)
}
function stairs(){
  B(0,.03,1,3.84,.18,2,coal,'stone')
  B(0,.9,5.51,3.81,2.18,.98,coal)
  for(let start of flight){
    const y=floor(0,start)
    for(let i=0;i<11;i++){
      const z=start+(i+.5)*run/11,height=y+(i+1)*rise/11
      B(0,height-.144,z,3.82,.288,.275,0x66707a,'stone')
      B(0,height+.004,z-.112,3.76,.011,.051,i===0||i===10?mustard:silver,'metal')
    }
    for(let s of sides){
      const x=s*1.68
      B(x,y+.94+rise/2,start+run/2,.064,.071,hypot(rise,run),oak,'wood',0,-atan2(rise,run))
      for(let j=0;j<=3;j++)B(x,y+.48+rise*j/3,start+run*j/3,.051,.962,.051,silver,'metal')
    }
  }
  for(let s of sides){
    B(1.94*s,3.51,top/2,.18,7.26,top,s>0?cream:peacock)
    B(1.68*s,2.93,5.511,.064,.071,.987,oak,'wood')
    B(1.32*s,6,5.56,.034,2.31,.034,silver,'metal')
  }
  B(0,7.18,4.53,3.9,.19,9.09,cream)
  for(let z of [1.52,4.84,8.33])lamp(0,z,6.93)
  B(0,3.53,-.084,3.86,7.12,.165,coal)
  for(let s of sides){
    B(.856*s,1.37,.023,1.64,2.48,.068,mist,'glass')
    B(.856*s,1.19,.086,1.64,.13,.08,silver,'metal')
    B(.16*s,1.23,.153,.042,.69,.067,silver,'metal')
    B(.856*s,4.81,.024,1.64,4.17,.063,mist,'lit')
    for(let j=0;j<13;j++)B(.856*s,3+j*.29,.094,1.64,.078,.125,silver,'metal',0,.28)
  }
  plate(0,2.74,.135,1.64,.29,'EXIT   ↓',peacock,cream,PI)
  plate(0,4.73,5.56,2.85,.435,'SUHQ   /   RECEPTION   ↑',ink,mustard)
  plate(0,4.73,5.615,2.85,.435,'UNIVERSITY ROAD   ↓',peacock,cream,PI)
  plate(-1.802,1.92,1.43,2.41,.81,'Warwick SU',peacock,cream,PI/2)
  plate(1.802,2.07,1.43,2.04,.346,'1   /   PRINT SHOP   ↑',raspberry,cream,-PI/2)
}
function notices(x,z,yaw){
  T(x,1.64,z,yaw)
  B(0,0,0,3.65,1.52,.105,coal,'metal')
  B(0,0,-.061,3.58,1.45,.035,0x876d51,'cloth')
  const random=G.rand(62)
  for(let j=0;j<2;j++)for(let i=0;i<8;i++){
    const colour=[mustard,raspberry,cream,mist,peacock][(i+3*j)%5],fg=colour===peacock||colour===raspberry?cream:ink
    T(-1.51+i*.423,j*.641-.31+.081*random(),-.093,0,0,(random()-.5)*.23)
    B(0,0,0,.37,.538,.014,colour)
    B(0,.16,-.013,.316,.085,.008,fg)
    B(-.093,0,-.013,.122,.17,.009,fg)
    for(let q=0;q<5;q++)B(.077,.066-q*.036,-.013,.095+.055*random(),.014,.007,fg)
    if(i%3)for(let q=0;q<6;q++)B(-.13+.052*q,-.213,-.013,.014,.086,.008,fg)
    E(0,.23,-.024,.035,.034,.029,raspberry)
    P()
  }
  P()
}
function shell(){
  B(0,-.123,(21+top)/2,18,.246,21-top,0x546174,'cloth')
  B(0,3.32,15.01,18,.16,12.09,cream)
  B(0,1.66,21.08,18,3.35,.16,cream)
  for(let s of sides){
    if(s<0)B(s*9.08,1.66,15,.16,3.35,12.04,cream)
    B(s*5.404,1.66,top-.086,7.194,3.35,.172,s>0?peacock:ink)
    if(s<0)B(s*8.96,.094,15,.08,.188,11.98,coal)
    B(s*5.684,.004,12,6.53,.008,5.72,s>0?0x396466:0x675060,'cloth')
  }
  // Paired transoms and the half-lowered slats over the sofas.
  for(let i=-4;i<=4;i++){
    const x=i*1.876
    B(x,1.85,20.93,1.876,2.37,.116,coal,'metal')
    B(x,1.66,20.86,1.783,1.883,.054,0x9cbecd,'glass')
    B(x,2.82,20.86,1.783,.323,.054,mist,'lit')
    for(let j=0;j<(i%3===0?11:5);j++)B(x,2.935-.131*j,20.75,1.798,.055,.12,cream,'metal',0,-.36)
    C(x+.757,2.28,20.627,.012,1.38,.012,silver)
  }
  B(0,.68,20.79,16.925,.08,.36,oak,'wood')
  for(let z=9.67;z<21;z+=1.32)B(0,3.211,z,17.99,.045,.028,silver,'metal')
  for(let x=-7;x<=7;x+=3.5)for(let z of [10.68,14.11,18.49])lamp(x,z)
  plate(0,2.737,9.224,2.925,.375,'WAY OUT   ↓',peacock,cream,PI)
  plate(0,2.737,9.178,2.925,.375,'XANANAS   ←    •    PRINT   →',ink,mustard)
  plate(0,2.649,15.418,3.37,.398,'←   café Xananas',ink,blue)
  plate(0,2.649,15.472,3.37,.398,'WAY OUT   ↑',peacock,cream,PI)
  for(let s of sides)C(s*1.616,3.037,15.448,.028,.38,.028,coal)
  for(let s of sides)C(s*1.394,3.04,9.224,.031,.49,.03,coal)
  notices(-4.813,9.129,PI)
  notices(8.82,19.29,-PI/2)
}
function workstation(x,z,yaw=0){
  T(x,.945,z,yaw)
  B(0,0,0,.28,.026,.167,coal)
  B(0,.135,.019,.071,.274,.077,silver,'metal')
  B(0,.328,0,.575,.345,.046,coal,'metal')
  B(0,.328,.026,.523,.297,.012,mist,'lit')
  for(let i=0;i<5;i++)B(-.035,.402-.046*i,.035,.274,.016,.005,peacock)
  B(0,.029,.285,.381,.036,.139,coal,'metal')
  for(let j=0;j<4;j++)B(0,.051,.244+.027*j,.337,.008,.015,silver)
  P()
}
function staff(x,z,id,yaw=0){
  // World geometry is already translated up to the public floor here.
  cast.person({x,z,y:0,yaw,seed:id,phase:.48,speed:0,social:true,rest:1},0)
}
function reception(){
  B(-5.74,1.62,16.182,6.52,3.24,.168,peacock)
  B(-5.74,.47,13.864,6.37,.94,.879,oak,'wood')
  for(let i=0;i<51;i++)B(-8.841+i*.124,.44,13.42,.032,.852,.029,0x8f654b,'wood')
  B(-5.74,.903,13.864,6.43,.069,1.024,cream,'stone')
  B(-3.73,.972,13.414,2.241,.207,.081,oak,'wood')
  B(-3.73,1.081,13.408,2.241,.046,.325,cream,'stone')
  plate(-5.36,2.31,16.063,4.128,.61,'SUHQ   /   RECEPTION',peacock,cream)
  plate(-3.774,.58,13.377,1.629,.313,'PRINT SHOP',ink,mustard)
  workstation(-5.48,13.726)
  staff(-4.688,14.834,437,.26)
  for(let i=0;i<4;i++){
    const h=.047+.133*Math.sin(i+2)**2,x=-4.44+.425*i
    B(x,.946+h/2,13.839,.36,h,.49,cream)
    B(x,.95+h,13.839,.364,.012,.496,[raspberry,peacock,mustard,ink][i])
    B(x,.96+h,13.871,.254,.012,.098,cream)
  }
  // Copy deck, paper drawers, tilted scanner lid, output tray.
  T(-7.782,0,15.421,.17)
  B(0,.545,0,1.28,1.09,.76,cream)
  for(let j=0;j<3;j++){
    B(0,.158+.196*j,-.394,1.211,.17,.042,silver)
    B(0,.204+.196*j,-.42,.277,.043,.014,coal)
  }
  B(0,.811,-.394,1.165,.317,.058,coal)
  B(.07,.682,-.497,.601,.043,.24,cream)
  B(0,1.092,0,1.34,.08,.733,coal)
  B(0,1.171,.056,1.261,.08,.622,cream,'plain',0,-.09)
  B(.488,1.07,-.415,.297,.166,.083,mist,'display',0,.42)
  P()
}
function officerBay(){
  B(5.864,1.62,15.03,6.27,3.24,.17,ink)
  B(2.75,1.62,13.685,.16,3.24,2.7,cream)
  B(2.75,1.62,9.523,.16,3.24,.998,cream)
  plate(5.575,2.36,14.898,3.917,.38,'DEMOCRACY & DEVELOPMENT')
  plate(2.633,1.683,13.647,1.91,.269,'←   OFFICERS',raspberry,cream,-PI/2)
  plate(5.286,2.315,9.117,3.937,.431,'SOCIETIES   /   CLUBS',peacock,cream,PI)
  for(let i=0;i<2;i++){
    const x=4.587+i*2.58
    B(x,.447,12.827,2.301,.89,.818,0x986944,'wood')
    B(x,.913,12.827,2.375,.057,.951,oak,'wood')
    workstation(x+.291,12.689)
    C(x-.651,1.01,12.654,.102,.143,.102,cream)
    for(let k=0;k<=3;k++)C(x-.651,1.088,12.654,.012,.192,.012,[ink,mustard,raspberry,mist][k],'plain',0,.12*k,.147-.08*k)
    for(let j=0;j<7;j++){
      const col=[ink,raspberry,mustard,peacock][(i+j)%4]
      B(x-.985+.109*j,1.13,13.031,.094,.374,.31,col)
      B(x-.985+.109*j,1.188,12.87,.069,.161,.016,cream)
    }
  }
  staff(4.436,13.934,508,-.19)
}
function lounge(){
  for(let j=-1;j<=1;j++){
    const x=5.46*j,col=j===0?0x63416c:j===1?raspberry:peacock
    shade(x,.013,20.005,4.89,1.71)
    B(x,.231,20.068,4.079,.281,.937,coal,'cloth')
    for(let k=-2;k<=2;k++){
      B(x+.783*k,.428,19.981,.772,.148,.76,col,'cloth')
      B(x+.783*k,.742,20.361,.773,.648,.172,col,'cloth',0,-.107)
      for(let s of sides)E(x+.783*k+s*.195,.787,20.277,.037,.039,.044,ink,'cloth')
    }
    for(let s of sides)B(x+2.023*s,.514,20.056,.14,.54,.938,col,'cloth')
    shade(x,.013,18.407,2.763,1.329)
    B(x,.546,18.407,1.964,.083,.819,oak,'wood')
    for(let s of sides)B(x+.843*s,.263,18.407,.051,.535,.673,coal,'metal')
    T(x,.591,18.407,.257*j)
    B(0,.015,0,.312,.038,.46,cream)
    T(0,.038,.142,0,PI/2)
    L(0,0,0,.286,.078,'THE BOAR',cream,coal)
    P()
    for(let i=0;i<3;i++)for(let l=0;l<11;l++)B(-.095+i*.095,.037,-.18+l*.021,.077,.003,.011,coal)
    C(-.444,.075,-.11,.078,.143,.078,oak)
    C(-.444,.148,-.11,.086,.023,.086,cream)
    P()
  }
  staff(-2.774,18.344,392,PI/2)
}
// The SU called this Xananas in 2018. The blue sign appears in the
// university's older accommodation prospectus. The short link from
// the officers' wing is for play and the dining layout is conjectural.
const blue=0x6feaff,walnut=0x6e4134,burgundy=0x84324b
const sets=[[10.85,11.4],[13.68,11.4],[16.39,11.4],[16.39,14.51],[16.39,17.26]]
function twoTop(x,z){
  T(x,0,z)
  shade(0,.008,0,1.8,2.751)
  C(0,.037,0,.533,.066,.533,coal,'metal')
  C(0,.388,0,.096,.749,.096,coal,'metal')
  C(0,.764,0,1.069,.065,1.069,walnut,'wood')
  for(let s of sides){
    T(0,0,.817*s,s>0?0:PI)
    B(0,.471,0,.513,.121,.496,burgundy,'cloth')
    B(0,.734,.213,.511,.518,.089,burgundy,'cloth',0,-.087)
    for(let a of sides)for(let b of sides)B(a*.204,.217,b*.199,.051,.423,.052,walnut,'wood')
    P()
    C(0,.812,.269*s,.27,.028,.27,cream)
    C(0,.826,.269*s,.216,.009,.216,silver)
    B(.21*s,.823,.28*s,.081,.023,.216,burgundy,'cloth',.098)
    B(-.178*s,.809,.269*s,.026,.023,.187,silver,'metal')
    B(-.186*s,.812,.198*s,.049,.023,.083,silver,'metal')
  }
  C(-.292,.939,0,.062,.291,.062,ink,'glass')
  C(-.292,1.108,0,.034,.119,.034,ink,'glass')
  C(-.292,.952,0,.071,.109,.071,cream)
  C(0,2.828,0,.021,.91,.021,coal)
  C(0,2.36,0,.387,.326,.387,oak,'wood')
  C(0,2.201,0,.371,.021,.371,0xffda93,'lit')
  P()
}
function bistro(){
  const mid=13.5,d=21-top
  B(mid,-.128,21-d/2,9,.256,d,0xae805d,'wood')
  B(mid,3.32,21-d/2,9,.16,d,ink)
  B(mid,1.62,21.08,9,3.24,.16,coal)
  B(18.08,1.62,21-d/2,.16,3.24,d,burgundy,'cloth')
  B(mid,1.62,top-.084,9,3.24,.168,ink)
  // Light from the Piazza side through drawn blinds.
  for(let i=0;i<5;i++){
    const x=10.061+1.728*i
    B(x,1.685,top+.039,1.606,2.345,.061,mist,'glass')
    B(x,1.394,top+.092,1.614,.087,.079,silver,'metal')
    for(let j=0;j<5+i;j++)B(x,2.779-.142*j,top+.104,1.618,.101,.208,oak,'wood',0,.148)
    B(x,.493,top+.094,1.666,.081,.314,walnut,'wood')
  }
  // Lobby opening is on the public side of the two offices.
  B(9,1.62,(15.37+top)/2,.176,3.24,15.37-top,cream)
  B(9,1.62,19.31,.176,3.24,3.38,cream)
  B(9,2.797,16.495,.176,.886,2.25,ink)
  for(let s of sides)B(9,1.191,16.495+s*1.097,.218,2.383,.073,walnut,'wood')
  plate(8.886,2.631,16.495,2.18,.431,'café Xananas',ink,blue,-PI/2)
  plate(9.123,2.631,16.495,2.18,.338,'SUHQ   /   EXIT',peacock,cream,PI/2)
  B(8.835,2.404,16.495,.062,.031,2.172,blue,'lit')
  // Blue fascia above the bar and pastry counter.
  B(12.449,.518,18.821,5.729,1.036,.82,walnut,'wood')
  B(12.449,.98,18.394,5.711,.078,.068,blue,'lit')
  B(12.449,1.076,18.821,5.847,.09,.968,ink,'stone')
  for(let i=0;i<2;i++){
    const y=1.14+i*.549
    B(12.458,y,20.741,5.873,.065,.453,walnut,'wood')
    for(let j=0;j<22;j++){
      const x=9.863+j*.248+(j%3)*.044,bottle=[peacock,burgundy,oak,ink][(2*i+j)%4]
      C(x,y+.187,20.76,.128,.307,.128,bottle,'glass')
      C(x,y+.391,20.76,.058,.125,.058,bottle,'glass')
      C(x,y+.19,20.76,.131,.135,.131,j%3?cream:mustard)
    }
  }
  plate(12.47,2.695,20.807,4.815,.725,'café Xananas',ink,blue)
  B(12.47,2.296,20.762,4.815,.038,.055,blue,'lit')
  for(let i=0;i<4;i++){
    const x=10.17+.413*i
    C(x,1.145,18.72,.362,.032,.362,cream)
    C(x,1.193,18.72,.264,.095,.264,i%2?walnut:oak)
    C(x,1.244,18.72,.27,.026,.27,cream)
    for(let j=0;j<3;j++)E(x+.061*j-.06,1.284,18.724+.048*(j%2),.066,.072,.062,raspberry)
  }
  B(14.399,1.279,18.729,.934,.36,.474,silver,'metal')
  B(14.398,1.362,18.485,.862,.06,.076,coal)
  for(let i=0;i<4;i++)C(14.092+.192*i,1.507,18.754,.106,.094,.106,cream)
  staff(12.785,19.798,233,-.403)
  for(let [x,z] of sets)twoTop(x,z)
  plate(17.884,1.84,14.4,3.791,.562,'DESSERTS   /   2 FOR 1',burgundy,cream,-PI/2)
  lamp(12.6,16.3)
}
function putPosters(){
  // The Print Shop wall is a little gallery of fictitious election
  // placards. Overprinting the mustard plate is deliberate.
  T(-8.93,1.62,11.38,PI/2)
  for(let k=-1;k<=1;k++){
    const paper=k===0?cream:k>0?mist:mustard
    T(1.24*k,0,0)
    B(0,0,0,1.069,1.564,.048,coal)
    B(0,0,-.033,.996,1.489,.031,paper)
    C(-.088,.144,-.058,.673,.014,.673,k?raspberry:peacock,'plain',0,PI/2)
    B(.08,.094,-.076,.246,.827,.015,k?peacock:mustard,'plain',0,0,-.46)
    B(-.167,-.114,-.083,.219,.382,.015,k?peacock:mustard,'plain',0,0,.698)
    L(0,-.523,-.071,.906,.177,['VOTE','YOUR SU','SPEAK UP'][k+1],paper,ink)
    P()
  }
  P()
  plate(8.804,1.697,11.188,2.214,.334,'ELECTIONS   /   2018',ink,mustard,-PI/2)
  plate(5.726,1.754,15.159,3.784,.464,'XANANAS   →',ink,blue,PI)
  plate(-5.371,1.754,16.352,3.137,.464,'STUDY SPACE',peacock,cream,PI)
}
function fern(x,z){
  T(x,0,z)
  shade(0,.008,0,1.086,1.14)
  C(0,.244,0,.44,.48,.44,0x925642,'stone')
  C(0,.479,0,.508,.085,.508,0xb97453,'stone')
  C(0,.516,0,.434,.033,.434,coal,'stone')
  for(let i=0;i<16;i++){
    T(0,0,0,2.407*i)
    const h=.481+(i%5)*.103
    C(0,.49+h*.364,-.113,.018,h*.874,.018,peacock,'plain',0,-.312)
    E(0,.55+h*.658,-.194,.12,.5,.063,[0x345d41,0x597942,0x859147][i%3],'plain',0,-.421)
    P()
  }
  P()
}
function draw(){
  stairs()
  T(0,upper,0)
  shell()
  reception()
  officerBay()
  lounge()
  bistro()
  putPosters()
  fern(-8.39,9.709)
  fern(9.895,14.712)
  fern(17.36,20.301)
  staff(13.693,16.912,447,2.56)
  staff(14.646,16.433,533,-1.329)
  P()
}
rooms.add({
  name:'SUHQ',...atlas.union.hq,w:36,d:21,door:3,
  aliases:['Students’ Union HQ','SU North','Student Union HQ','SU reception','SU Print Shop','Xananas','Café Xananas'],
  draw,floor,sound:'cafe',
  floorPlan(ctx){
    ctx.beginPath()
    for(let [x,z] of [[-1.82,0],[-1.82,top],[-9,top],[-9,21],[18,21],[18,top],[1.82,top],[1.82,0]])ctx.lineTo(x,z)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle='#73898a'
    for(let start of flight)for(let i=0;i<11;i++)ctx.fillRect(-1.48,start+.035+i*run/11,2.96,.133)
  },
  blocks:[
    ...sides.map(s=>[s*9.781,top/2,16.438,top]),
    [-5.74,13.849,6.429,1.181],[-5.74,16.181,6.52,.18],[-7.782,15.421,1.34,.96,.17],[-4.688,14.834,.469,.389],
    [5.864,15.03,6.27,.17],[2.75,13.685,.16,2.7],[2.75,9.523,.16,.998],
    [4.587,12.827,2.375,.951],[7.167,12.827,2.375,.951],[4.436,13.934,.48,.38],
    ...[-5.46,0,5.46].flatMap(x=>[[x,20.09,4.19,1.059],[x,18.407,1.964,.819]]),
    [-2.774,18.344,.408,.447],[-13.5,15,9,12],
    [9,(15.37+top)/2,.176,15.37-top],[9,19.31,.176,3.38],
    [-8.39,9.709,.54,.54],[9.895,14.712,.54,.54],[17.36,20.301,.54,.54],
    [13.693,16.912,.48,.41],[14.646,16.433,.45,.425],
    [12.449,18.821,5.847,.968],[12.785,19.798,.492,.467],[12.458,20.742,5.873,.454],
    ...sets.map(([x,z])=>[x,z,1.061,2.169])
  ],
  zones:[{name:'Café Xananas',contains:p=>p.x>9&&p.z>=top},{name:'SUHQ   /   Reception',contains:p=>p.z>=top&&p.x<0&&p.z<16.19},
    {name:'SUHQ   /   Clubs and officers',contains:p=>p.x>2.7&&p.z>=top&&p.z<15.09},
    {name:'SUHQ   /   Study space',contains:p=>p.z>16.19}],
  lights:[[0,2.95,1.09,.82],[0,5.24,5.21,.64],[0,6.83,9,1.22],[-5.6,6.83,13.7,1.27],[5.72,6.71,12.01,.84],[0,6.57,18.78,1.26],[12.38,6.01,17.905,1.25],[16.31,6.12,13.912,1.01],[11.99,6.21,11.29,.78]],
  spots:[
    {x:11.08,z:17.947,title:'Two for one',text:'The plan was to split the bill and have a slice of cake each. Then someone said the magic words “what about the other two flavours?” Now there are four clean forks and only two of you.'},
    {x:-3.892,z:12.812,title:'A pile of A3',text:'The Print Shop order says 80 posters, double sided. Somebody’s spent a good chunk of their election budget asking the walls to vote for them.'},
    {x:5.656,z:11.96,title:'Room booking',text:'The form says twelve chairs, one projector and a kettle. In the box for “purpose of event” somebody has put “a chance to sit down”.'},
    {x:0,z:17.754,title:'Three copies of The Boar',text:'One for each of the houses your flatmate promised to send it home to. The review is only four lines long, but it does say “particularly good lighting”.'}
  ]
})
})()
