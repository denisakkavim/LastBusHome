/* Warwick practicals. Existing academic registration owns the threshold,
   map pin, sample and reel. See LABS.md for sources and invented displays. */
;(()=>{
'use strict'
const {PI,sin,cos,hypot,atan2,acos,min,max}=Math, H=PI/2, both=[-1,1]
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L,shadow:shade}=G
const floor=.128,ink=0x18232f,steel=0x859399,al=0xc2cbcc,cloud=0xd0e1e7,ivory=0xeeeadd,
  navy=0x233c61,mint=0x147062,sky=0x98dce7,amber=0xfbb22e,red=0xcd4131,fire=0xe76321,
  paper=0xf5f2e7,oak=0xbc8850,stone=0x928c81
function hall(name,props){
  const a=rooms.all.find(r=>r.name===name)
  if(!a)return
  Object.assign(a,props)
}
// All coordinates are in the original door frame. Standard rooms have
// a .128 m finished floor and collision around the outside perimeter.
function shell(w,d,h,ground,walls,roof){
  B(0,floor-.09,d/2,w,.18,d,ground,'stone')
  B(0,h+.11,d/2,w,.22,d,roof)
  for(const k of both){
    B(k*w/2,h/2,d/2,.16,h,d,walls)
    B(0,h/2,d*(k+1)/2,w,h,.16,walls)
    B(k*(w/2-.1),.226,d/2,.054,.196,d,ink)
    B(0,.22,d*(k+1)/2-.101*k,w,.18,.048,ink)
    B(k*.59,1.442,.124,1.167,2.63,.086,ink)
    B(k*.59,1.494,.177,1.046,2.268,.052,0x628490,'darkglass')
    B(k*.594,1.254,.212,1.077,.066,.034,al)
    C(k*.15,1.318,.284,.046,.702,.046,steel,'metal')
    for(const j of both)C(k*.15,1.318+j*.284,.226,.036,.132,.036,steel,'metal',0,H)
  }
  L(0,2.895,.165,1.156,.284,'EXIT    ↑',0x137453,paper,PI)
}
function visitor(x,z,seed,yaw=0,y=floor){
  cast.person({x,y,z,yaw,seed,rest:1,speed:0,phase:seed*.7,social:true},0)
}
function line(x,y,z,X,Y,Z,d,c,mat='metal'){
  const w=hypot(X-x,Z-z)
  C((x+X)/2,(y+Y)/2,(z+Z)/2,d,hypot(w,Y-y),d,c,mat,atan2(x-X,Z-z),atan2(w,Y-y))
}
function strip(x,y,z,w,c=cloud){
  B(x,y+.053,z,w+.12,.11,.246,steel,'metal')
  B(x,y-.012,z,w,.028,.221,c,'lit')
}
function sheet(x,y,z,yaw,c=paper){
  T(x,y,z,yaw)
  B(0,.003,0,.226,.006,.309,c)
  B(-.027,.008,-.113,.144,.004,.023,navy)
  for(let i=0;i<5;i++)B(-.011,.008,-.068+i*.027,.17,.004,.007,steel)
  P()
}
function printout(x,y,z,w,h,label,c=navy){
  B(x,y,z,w+.06,h+.06,.056,c)
  L(x,y,z-.032,w,h,label,c,ivory)
}
function choose(key,value,words){
  const S=game
  S.jobs[key]=value
  S.say(words,5);S.save()
}
function consolePanel(x,y,z){
  T(x,y,z)
  B(0,0,0,.62,.638,.175,0xc2cbc4,'metal')
  B(0,.117,-.093,.437,.28,.042,ink)
  B(0,.117,-.117,.394,.236,.01,0x295662,'lit')
  for(let i=0;i<5;i++)B(-.036,.185-.039*i,-.125,.103+(i%3)*.072,.009,.006,sky,'lit')
  for(let j=0;j<3;j++)for(let i=0;i<7;i++)B(-.234+.046*i,-.082-.05*j,-.097,.038,.036,.02,i===6?mint:steel)
  C(.18,-.138,-.104,.145,.038,.145,amber,'plain',0,H)
  C(.18,-.138,-.15,.096,.07,.096,red,'plain',0,H)
  P()
}
// IMC. Enclosed machines, factory offices, sawtooth glazing and a
// moving metrology exhibit. The workstation and the challenge are fiction.
function mill(x,z,yaw,tint){
  T(x,0,z,yaw)
  shade(0,.14,0,4.98,3.73)
  B(0,.267,0,3.19,.254,2.08,ink,'metal')
  B(0,1.472,0,3.36,2.226,2.211,tint,'metal')
  B(0,2.631,0,3.4,.112,2.246,al,'metal')
  B(0,2.72,.04,2.71,.106,1.75,steel,'metal')
  B(0,.505,-1.12,3.216,.13,.043,ink)
  B(0,2.294,-1.12,3.216,.085,.043,ink)
  for(const k of both){
    T(k*.524-.238,0,-1.157,0)
    B(0,1.412,0,1.04,1.65,.082,al,'metal')
    B(0,1.669,-.049,.832,.835,.058,ink)
    B(0,1.669,-.087,.752,.752,.055,0x2d5652,'darkglass')
    B(-k*.421,1.364,-.158,.03,.55,.03,ink,'metal')
    for(const t of both)B(-k*.421,1.364+t*.259,-.106,.041,.04,.124,ink,'metal')
    for(let i=0;i<5;i++)B(0,.706+i*.053,-.049,.702,.024,.013,steel)
    P()
  }
  B(1.32,1.739,-1.396,.103,1.65,.105,steel,'metal')
  B(1.32,2.53,-1.122,.103,.098,.66,steel,'metal')
  consolePanel(1.32,1.53,-1.5)
  C(-1.41,2.896,.68,.04,.518,.04,ink,'metal')
  for(let j=0;j<3;j++)C(-1.41,3.087+.102*j,.68,.117,.096,.117,[0x57c65d,amber,red][j],j?'plain':'lit')
  B(-1.489,1.2,-1.128,.207,.39,.053,ivory)
  B(-1.489,1.248,-1.161,.13,.106,.028,amber)
  P()
}
function toolbox(x,z,yaw){
  T(x,0,z,yaw)
  shade(0,.138,0,1.31,1.13)
  for(const i of both)for(const k of both)C(.406*i,.197,.214*k,.119,.089,.119,ink,'plain',H,H)
  B(0,.608,0,1.004,.745,.59,0x97352e,'metal')
  B(0,.993,0,1.094,.065,.644,ink)
  for(let j=0;j<5;j++){
    B(0,.336+j*.137,-.304,.935,.124,.063,red,'metal')
    B(0,.373+j*.137,-.343,.917,.019,.028,al,'metal')
  }
  sheet(.17,1.026,-.04,.24)
  P()
}
function factory(){
  shell(18,21,10.48,0x87969c,0xc5c7c0,0x5b6b73)
  for(let row=0;row<5;row++){
    const z=2.08+row*4.19
    for(const k of both){
      B(k*8.542,5.29,z,.214,10.348,.236,al,'metal')
      B(k*5.51,9.487,z,.15,.133,4.164,steel,'metal')
      line(k*8.54,8.504,z,0,10.116,z,.215,al)
      B(k*3.214,10.421,z,6.154,.078,3.823,0x95bbc7,'lit')
      for(let j=0;j<4;j++){
        const x=2.11*j*k
        line(x,8.405,z,x+1.055*k,9.956-.392*j,z,.091,al)
        line(x+1.055*k,9.956-.392*j,z,x+2.11*k,8.405,z,.091,al)
      }
      B(8.863*k,2.919,z,.132,5.112,4.11,0x7694a1,'darkglass')
      B(8.863*k,7.135,z,.126,2.944,4.11,0x9bb6bc,'lit')
      for(let j=0;j<5;j++)B(8.727*k,4.719,z+(j-2)*.821,.132,8.303,.079,al)
      for(const y of [1.32,3.47,5.55,7.876])B(8.699*k,y,z,.168,.114,4.205,ivory)
      strip(k*4.42,7.972,z,2.46)
      for(const j of both)C(k*4.42+j*.99,8.215,z,.029,.414,.029,ink,'metal')
    }
    B(0,8.411,z,17.21,.149,.126,steel,'metal')
  }
  for(let j=0;j<4;j++)C(-7.615+j*.28,7.587,10.5,.17,20.9,.17,[red,al,sky,steel][j],'metal',0,H)
  for(const k of both){
    B(k*8.254,6.49,10.5,.292,.39,20.954,fire,'metal')
    B(k*8.254,6.232,10.5,.46,.126,20.984,ink,'metal')
    for(let j=0;j<8;j++)B(k*8.5,6.048,1.4+j*2.566,.85,.271,.286,steel,'metal')
    B(0,5.956,11+k*.58,16.931,.578,.243,amber,'metal')
    for(const h of [5.67,6.22])B(0,h,11+k*.58,16.932,.076,.324,0xd98813,'metal')
    B(k*5.947,.135,11,.106,.015,6.582,amber)
    B(k*4.01,.135,11,.103,.015,6.582,amber)
    B(0,.135,11+3.397*k,8.122,.015,.103,amber)
    B(k*2.194,.135,3.796,.089,.015,7.466,amber)
    B(k*3.774,.195,11,.133,.136,6.269,ink)
    for(const y of [.574,1.002])B(k*3.77,y,11,.065,.064,6.275,amber,'metal')
    for(let j=0;j<4;j++)B(k*3.773,.598,7.91+2.049*j,.11,.96,.11,ink,'metal')
    B(0,.168,11+3.138*k,7.65,.085,.152,ink)
    for(let j=0;j<29;j++)B(-3.616+j*.259,.214,11+3.138*k,.126,.007,.142,amber,'plain',.204)
  }
  B(2.652,6.124,11,1.739,1.013,1.84,amber,'metal')
  for(const k of both)C(2.652+k*.267,5.158,11,.043,1.203,.043,ink,'metal')
  C(2.652,4.55,11,.597,.305,.597,0x755341,'metal',0,H)
  C(2.652,4.148,11,.135,.456,.135,ink,'metal')
  printout(-2.82,5.98,10.278,2.09,.421,'5 TONNES',ink)
  // High inner windows along the return wall and a second shutter.
  T(0,0,21,PI)
  for(const k of both){
    B(k*4.976,1.931,20.782,4.758,3.451,.171,steel,'metal')
    for(let j=0;j<21;j++)B(k*4.976,.356+.148*j,20.665,4.596,.039,.092,al,'metal')
    B(k*5.13,5.978,20.798,7.482,3.772,.089,ink)
    for(let i=0;i<6;i++)for(let j=0;j<3;j++)B(k*(2.034+i*1.231),4.732+1.234*j,20.677,1.176,1.18,.155,0x7f9ca8,'darkglass')
  }
  P()
  // Across the closed end of the hall, a glazed first-floor teaching room.
  B(0,3.84,19.58,17.865,.357,2.601,al)
  for(let j=0;j<14;j++){
    B((j-6.5)*1.262,5.431,18.844,1.204,2.68,.086,0x77909e,'darkglass')
    B((j-6.5)*1.262,5.686,18.773,1.275,.076,.084,al)
  }
  B(0,6.938,19.58,17.831,.29,2.608,ivory)
  printout(0,5.385,18.622,5.81,.99,'WMG   /   IMC',navy)
  printout(0,4.495,18.624,5.81,.557,'ENGINEERING HALL',navy)
  B(0,1.989,20.79,5.12,3.682,.194,steel,'metal')
  for(let i=0;i<23;i++)B(0,.306+.144*i,20.664,4.94,.029,.071,al,'metal')
  mill(-6.558,4.153,H,0x298066)
  mill(6.144,3.812,-.58,0x408467)
  mill(6.583,16.889,-H,0x006552)
  mill(-5.891,17.788,.18,0x577766)
  toolbox(-4.364,6.58,.224)
  toolbox(3.719,17.069,-.868)
  for(let j=0;j<4;j++){
    const z=8.42+1.564*j
    B(-7.403,1.046,z,1.859,1.837,1.533,al,'metal')
    B(-6.429,1.457,z,.123,.708,1.272,steel)
    for(let i=0;i<7;i++)B(-6.332,.452+i*.058,z,.063,.029,.842,ink)
    B(-6.349,1.524,z,.061,.113,.389,amber)
  }
  T(0,.19,11,0)
  cast.car({x:0,z:0,yaw:0,type:'estate',seed:725,color:0x587283,speed:0},0)
  P()
  B(0,.156,11,6.865,.064,5.624,0x637176,'metal')
  for(const k of both){
    C(2.804*k,.424,11,.969,.547,.969,ink,'metal')
    C(2.804*k,.733,11,.825,.094,.825,steel,'metal')
    C(2.804*k,.89,11,.607,.298,.607,fire,'metal')
  }
  shade(3.421,.14,7.4,1.51,.943)
  B(3.421,.461,7.43,.343,.666,.413,steel,'metal')
  B(3.421,1.291,7.43,1.299,1.124,.261,ink,'metal')
  printout(3.421,1.706,7.252,1.202,.171,'GAP    /    mm',ink)
  printout(3.421,1.48,7.251,1.202,.201,'2.6    3.1    3.6',navy)
  for(let j=0;j<3;j++)C(3.039+.382*j,1.251,7.283,.19,.066,.19,steel,'metal',0,H)
  C(3.42,1.005,7.246,.191,.102,.191,amber,'plain',0,H)
  C(3.42,1.005,7.168,.136,.101,.136,red,'plain',0,H)
  for(let i=0;i<40;i++)E(3.42+.185*sin(i*PI*.05)**3,1.009+.149*cos(i*PI*.05)-.054*cos(i*.1*PI),7.289,.027,.027,.021,ivory)
  visitor(-2.76,6.534,812,2.315)
  visitor(-4.944,12.447,239,-.858)
  visitor(3.145,15.957,195,-2.534)
}
function measure(t){
  const answer=window.game?.jobs?.imcFit
  if(answer!=null){
    for(const k of both)E(k*3.774,1.128,7.896,.157,.162,.156,answer===1?0x54ff91:0xff5924,'lit')
  }
  for(let j=0;j<3;j++)C(3.039+.382*j,1.251,7.235,.115,.044,.115,j===answer?(j===1?0x7dffc0:0xff7240):0x295662,j===answer?'lit':'plain',0,H)
  // Inverse kinematics in a rotating vertical plane keeps the two cast
  // links rigid as each wrist follows a different line over the vehicle.
  for(const k of both){
    const a=k*2.804,b=1.054,z=11+sin(t*1.183)*1.15,
      u=(.752+.152*cos(t*.79))*k,v=2.147+.085*cos(t*1.246+k),d=hypot(u-a,z-11),
      h=hypot(d,v-b),alpha=atan2(v-b,d)+acos((1.456**2+h*h-1.57**2)/(2*h*1.456)),
      reach=1.456*cos(alpha),x=a+reach*(u-a)/d,y=b+1.456*sin(alpha),w=11+reach*(z-11)/d
    line(a,b,11,x,y,w,.255,fire)
    line(x,y,w,u,v,z,.205,fire)
    line(a,b+.13,11,x,y+.197,w,.062,ink)
    line(x,y+.197,w,u,v+.171,z,.043,ink)
    E(x,y,w,.406,.389,.435,fire,'metal')
    for(const p of [[a,b,11],[x,y,w],[u,v,z]]){
      C(...p,.292,.449,.292,ink,'metal',0,H)
      C(p[0],p[1],p[2]-.238,.184,.055,.184,al,'metal',0,H)
    }
    C(u,v-.163,z,.186,.276,.207,steel,'metal')
    B(u,v-.3,z,.154,.057,.154,ink)
    B(u,v-.336,z,.134,.018,.04,answer===1?0x59fca9:sky,'lit')
  }
}
hall('WMG · International Manufacturing Centre',{
  blocks:[[0,11,7.632,6.426],[3.421,7.394,1.32,.47],[-6.307,4.153,3.405,2.776,H],
    [6.059,3.609,3.405,2.827,-.58],[6.321,16.889,3.405,2.776,-H],[-5.869,17.556,3.405,2.771,.18],
    [-4.364,6.58,1.12,.743,.224],[3.719,17.069,1.12,.743,-.868],[-7.225,10.77,1.96,6.33],
    [-2.76,6.534,.52,.46],[-4.944,12.447,.52,.46],[3.145,15.957,.54,.48]],
  lights:both.flatMap(k=>[3.45,7.52,11.41,15.58,19.34].map(z=>[k*3.47,5.418,z,1.27])),
  draw:factory,animate:measure
})
function add(name,spot){rooms.all.find(a=>a.name===name)?.spots.push(spot)}
const machine=rooms.all.find(a=>a.name==='WMG · International Manufacturing Centre')
if(machine)machine.spots[0].text='Two arms sweep the same arc over a car body. Their wrists stop just short of the paint. The engineer has drawn a heart round the emergency stop.'
add('WMG · International Manufacturing Centre',{
  x:2.736,z:6.381,title:'A very particular gap',
  text:'Three sample doors. Three gaps. The drawing says 3 mm, give or take a quarter of a millimetre. “Only one of these goes to the motor show.” Which one?',
  actions:['2.6','3.1','3.6'].map((v,i)=>[v+' mm',()=>{
    choose('imcFit',i,['Too tight. You’d have to get in through the boot.','In tolerance. Two green lights and the nod of a very particular engineer.','Too wide. A handy slot for a parking ticket.'][i])
    game.audio?.snippet('shutter')
  }]).concat([['Leave it to the engineer']])
})
// A first-year practical in the Physics building. Low suspended ceiling,
// daytime blackout curtains and three benches' worth of borrowed kit.
function practical(x,z,n){
  T(x,0,z)
  shade(0,.147,0,6.19,2.833)
  B(0,.97,0,4.72,.107,1.634,0x38444a)
  B(0,.882,0,4.699,.08,1.603,oak,'wood')
  for(const k of both){
    B(k*2.074,.499,0,.485,.738,1.46,0xb9c0bc,'metal')
    for(let j=0;j<3;j++){
      B(k*2.074,.264+j*.22,-.751,.44,.196,.048,al)
      B(k*2.074,.312+j*.22,-.789,.292,.022,.048,ink)
    }
    B(k*1.956,1.446,.682,.068,.871,.067,al,'metal')
    const u=k*1.35
    C(u,.769,-1.029,.416,.079,.416,0x97643d,'wood')
    C(u,.514,-1.029,.069,.444,.069,steel,'metal')
    for(let l=0;l<4;l++){
      const a=l*H
      line(u,.319,-1.029,u+.221*sin(a),.171,-1.029+.221*cos(a),.033,steel)
      E(u+.221*sin(a),.155,-1.029+.221*cos(a),.089,.065,.089,ink)
    }
  }
  B(0,1.798,.594,4.166,.091,.355,oak,'wood')
  B(0,1.678,.662,4.108,.157,.091,ivory)
  for(let j=-5;j<6;j++){
    B(.33*j,1.674,.61,.13,.11,.034,al)
    for(const k of both)B(.33*j+.033*k,1.661,.585,.017,.018,.023,ink)
    B(.33*j,1.707,.585,.013,.022,.023,ink)
  }
  // The old oscilloscopes have a recessed phosphor display, a rotary
  // selector bank, a carry handle and a pair of coiled leads.
  T(.956,1.025,.104,.1*n-.32)
  B(0,.272,0,.745,.491,.519,ivory)
  B(-.123,.282,-.273,.412,.367,.061,ink)
  B(-.123,.282,-.311,.376,.315,.026,0x26483c,'lit')
  for(let i=-8;i<=8;i++){
    const a=i*.419
    B(-.123+i*.019,.282+.08*sin(n+a),-.334,.04,.009,.011,0xb3f068,'lit',0,0,Math.atan(1.75*cos(n+a)))
  }
  for(let j=0;j<3;j++)for(let i=0;i<2;i++)C(.179+.111*i,.141+.132*j,-.292,.075,.085,.075,j?steel:ink,'metal',0,H)
  B(.03,.575,0,.427,.046,.063,ink)
  for(const k of both){
    B(.03+.193*k,.535,0,.043,.07,.062,ink)
    for(let i=0;i<10;i++){
      const a=i*.39
      line(.262-.034*i+.084*k,.101-.078*sin(.81*a),-.346-.103*sin(a),
        .228-.034*i+.084*k,.101-.078*sin(.81*(a+.39)),-.346-.103*sin(a+.39),.012,k<0?red:ink)
    }
  }
  P()
  sheet(.36,1.025,-.388,-.19)
  B(.136,1.033,-.401,.019,.014,.197,amber,'plain',.517)
  if(n%2){
    B(-1.05,1.081,0,1.769,.09,.19,steel,'metal')
    for(const j of [-1.739,-1.19,-.539]){
      C(j,1.214,0,.039,.32,.039,al,'metal')
      C(j,1.419,0,.218,.097,.218,ink,'metal',H,H)
      C(j+.049,1.419,0,.16,.017,.16,sky,'darkglass',H,H)
    }
  }else{
    B(-.941,1.064,0,.854,.082,.519,steel,'metal')
    for(const k of both){
      C(-.941+k*.327,1.325,0,.032,.502,.032,al,'metal')
      C(-.941+k*.327,1.568,0,.064,.097,.064,ink)
    }
    line(-1.28,1.543,0,-.601,1.543,0,.022,al)
    for(let j=0;j<8;j++)C(-1.152+.06*j,1.558,0,.118,.042,.118,0xbd7024,'metal',H,H)
  }
  P()
}
function practicalRoom(){
  shell(18,21,4.353,0x525c61,0x9dadae,0x989fa0)
  for(let i=-14;i<=14;i++)B(.606*i,4.321,10.479,.029,.051,20.79,0x535c65)
  for(let i=0;i<18;i++)B(0,4.293,.398+i*1.184,17.832,.038,.031,0x535c65)
  for(const k of both){
    for(let j=0;j<6;j++){
      const z=1.928+j*3.42
      B(k*8.767,2.108,z,.106,2.495,3.36,0x809695,'darkglass')
      for(let p=0;p<5;p++)B(k*8.629,2.117,z+(p-2)*.662,.107,2.46,.052,al)
      B(k*8.678,2.82,z,.071,.059,3.31,al)
      B(k*8.644,.827,z,.427,.076,3.409,0xbcb696)
      B(k*8.209,3.522,z,.13,.126,3.443,ink,'metal')
      // Fluted fabric hangs a little short of the floor.
      const width=j%3===1&&k<0?.415:j%2?.829:1.538
      for(const side of both)for(let i=0;i<8;i++){
        C(k*(8.206+.067*(i%2)),1.948,z+side*(1.564-i*width/8),.247,3.061+.054*cos(i),width*.4,0x253554,'cloth')
      }
      strip(k*5.353,3.502,z,2.67,j%2?0x728284:cloud)
      for(const dx of both)C(k*5.353+dx*1.174,3.919,z,.022,.793,.022,ink,'metal')
      B(k*7.979,2.232,z-1.662,.34,4.128,.172,stone)
    }
    for(const j of [1,2])C(7.767*k,3.478+.278*j,10.5,.123,20.8,.123,j===1?steel:0x904639,'metal',0,H)
    for(let r=0;r<3;r++)practical(k*5.169,4.824+r*5.597,3*r+(k===1?1:0))
    B(k*2.513,2.108,13.358,.228,4.179,.229,0xabc1c4)
    B(k*2.511,1.28,13.354,.282,.284,.281,navy)
    B(k*2.514,1.281,13.193,.159,.141,.026,amber)
  }
  for(const x of [-4.727,4.727])strip(x,4.115,19.826,2.393,cloud)
  strip(0,4.117,9.806,3.064,cloud)
  printout(-4.72,2.844,20.711,3.282,.553,'PLT   /   P3.35   →',navy)
  printout(4.66,2.844,20.711,3.353,.553,'PX152    /    PHYSICS',navy)
  for(const k of both){
    B(k*4.669,1.34,20.75,3.235,2.24,.113,ink)
    for(let i=-3;i<=3;i++)for(let j=0;j<6;j++){
      const u=k*4.669+.449*i,v=.424+j*.367
      B(u,v,20.671,.418,.332,.054,0x768387,'metal')
      B(u,v-.076,20.634,.281,.035,.035,ink)
      B(u,v+.067,20.635,.123,.056,.039,ivory)
    }
  }
  // A projection tall enough to read from between the practical benches.
  B(0,2.157,20.72,5.56,3.739,.246,ink)
  B(0,2.157,20.573,5.316,3.49,.078,0x0f2836)
  for(let j=-7;j<=7;j++)B(.327*j,2.199,20.513,.008,2.457,.018,0x498188)
  for(let i=-4;i<=4;i++)B(0,2.199+.305*i,20.513,4.597,.012,.018,0x498188)
  printout(-1.023,3.695,20.494,2.784,.341,'X–Y    /    INPUT',ink)
  shade(0,.14,10,5.472,3.958)
  B(0,.172,10,4.35,.096,2.668,ink)
  B(0,.238,10,4.199,.047,2.497,navy)
  for(const k of both){
    B(1.975*k,1.757,10,.107,3.06,.164,steel,'metal')
    for(const j of both)line(k*1.964,.226,10+1.026*j,k*1.964,1.427,10,.062,al)
    B(1.967*k,.318,10,.124,.146,2.202,steel,'metal')
    B(0,.49,10+k*1.25,4.219,.444,.059,ink)
  }
  B(0,3.27,10,4.135,.161,.182,steel,'metal')
  B(0,3.21,10,3.728,.069,.211,amber,'metal')
  for(let i=-7;i<=7;i++)C(.248*i,3.163,10,.069,.147,.069,ink)
  printout(0,.469,8.702,3.337,.334,'PENDULUM WAVE    /    36 s',navy)
  // The centre dial measures one release cycle.
  C(0,3.582,9.906,.551,.097,.551,ink,'metal',0,H)
  C(0,3.582,9.846,.482,.055,.482,ivory,'metal',0,H)
  for(let i=0;i<12;i++)B(.185*sin(i*PI/6),3.582+.185*cos(i*PI/6),9.809,.021,.054,.024,ink,'plain',0,0,-i*PI/6)
  visitor(3.198,7.093,239,.242)
  visitor(-4.58,8.36,145,2.9)
  visitor(3.451,8.073,152,-.4)
}
const ratios=[[1,1],[3,2],[4,3]]
function pendulum(t){
  const jobs=window.game?.jobs
  const phase=jobs?.waveFreeze ? .5 : ((t-(jobs?.waveStart??-1.54))%36)/36
  const dial=phase*2*PI
  line(0,3.582,9.787,.16*sin(dial),3.582+.16*cos(dial),9.787,.02,red)
  for(let j=0;j<15;j++){
    // Small-angle model. Exactly 12 through 26 complete oscillations
    // during a 36 second run, with 15 bobs released at the same angle.
    const n=12+j,l=9.81*(36/(2*PI*n))**2,a=.399*cos(n*dial),
      x=(j-7)*.248,y=3.116-l*cos(a),z=10+l*sin(a)
    for(const k of both)line(x,3.135,10+k*.075,x,y,z,.01,al)
    E(x,y,z,.175,.175,.175,j%2?0x53b7ad:amber,'metal')
    E(x-.041,y+.036,z-.072,.032,.038,.022,cloud,'lit')
  }
  const [p,q]=ratios[jobs?.labTrace]||ratios[0],inc=2*PI/128
  let x=0,y=3.301
  for(let i=1;i<=128;i++){
    const X=1.108*sin(i*p*inc),Y=2.193+1.108*cos(i*q*inc),blink=(i-t*28%128+192)%128-64
    B((x+X)/2,(y+Y)/2,20.46,hypot(X-x,Y-y)+.009,.027,.018,
      blink<4&&blink>-4?paper:0x46f5b1,'lit',0,0,atan2(Y-y,X-x))
    x=X;y=Y
  }
  L(1.554,3.697,20.446,1.19,.32,p+'   /   '+q,ink,sky)
}
hall('Physics',{
  blocks:[[0,10,4.35,2.668],[0,20.7,5.56,.34],
    [3.198,7.093,.543,.465],[-4.58,8.36,.543,.448],[3.451,8.073,.54,.48],
    ...both.flatMap(k=>[[8.52*k,10.5,1.341,20.97],[k*2.513,13.358,.295,.295],
      ...[4.571,10.168,15.765].map(z=>[k*5.169,z,4.736,2.20])])],
  lights:[[0,3.949,8.58,1.018],[0,3.78,18.365,.656],...both.flatMap(k=>[2.12,8.59,16.29].map(z=>[k*5.353,3.42,z,.702]))],
  draw:practicalRoom,animate:pendulum,sound:'quiet'
})
const reel=rooms.all.find(a=>a.name==='Physics')?.spots[0]
if(reel)reel.actions.splice(1,0,['Release the bobs',()=>{
  game.jobs.waveFreeze=false
  choose('waveStart',game.time,'Watch the dial. Every bob comes back into step after 36 seconds.')
  game.audio?.pulse(622,82,.148,.086,'noise')
}],['Hold the wave halfway',()=>choose('waveFreeze',true,'18 seconds. Even swing counts face one way, odd counts the other.')])
add('Physics',{
  x:0,z:18.235,title:'Two leads and a borrowed scope',
  text:'One signal draws from side to side and one goes up and down. They start a quarter of a cycle apart. “Go on, try another pair.” The projector’s on.',
  actions:ratios.map(([p,q],i)=>[p+' Hz across   /   '+q+' Hz up',()=>{
    choose('labTrace',i,['Equal rates. A circle on the wall.','The spot gets back to the start after three trips across and two up.','Four across, three up. A knot of green light.'][i])
    game.audio?.pulse(94,158,.306,.066,'sine')
  }]).concat([['Leave the leads alone']])
})
// The Open Day took registrations at the MTC and directed groups to
// the ground-floor theatre. The registration desk and slides are ours.
const step=.096, rise=step*12, first=7.341, top=first+12*.23,
      rowStart=10.611, pitch=.908, rows=6
function mtcLevel(x,z){
  if(z<first)return floor
  if(z<top)return floor+step*(1+Math.floor((z-first)/.23))
  if(z<rowStart)return floor+rise
  return floor+step*max(0,12-Math.floor((z-rowStart)/(pitch*.5)))
}
function register(){
  T(4.022,0,5.524)
  shade(0,.14,0,5.613,1.869)
  B(0,.587,0,4.668,.924,1.068,oak,'wood')
  B(0,.287,0,4.672,.145,1.109,steel)
  B(0,1.091,0,4.849,.111,1.265,ivory)
  B(0,.715,-.561,4.364,.602,.078,navy)
  printout(0,.733,-.616,2.464,.41,'RECEPTION',navy)
  for(let i=0;i<3;i++){
    B(1.726,.851+i*.098,-.612,.686-.12*i,.052,.014,sky)
    B(-1.726,.851+i*.098,-.612,.686-.12*i,.052,.014,sky)
  }
  // Label sheets, binder and the overqualified stapler in the recording.
  sheet(-1.893,1.156,-.172,.16)
  for(let i=0;i<6;i++){
    B(-1.417,1.152+i*.011,-.106,.3,.01,.37,i%2?paper:sky,'plain',i*.013)
    for(let j=0;j<2;j++)B(-.666+j*.125,1.151,-.283+i*.061,.112,.01,.053,ivory)
  }
  T(-.91,1.181,-.266,.373)
  B(0,0,0,.069,.038,.192,ink)
  B(0,.043,0,.064,.038,.186,mint,'plain',0,.211)
  B(0,.065,0,.044,.006,.137,paper,'plain',0,.211)
  P()
  for(const x of [.092,1.369]){
    B(x,1.167,0,.274,.04,.23,ink)
    B(x,1.323,0,.056,.334,.064,ink)
    B(x,1.532,0,.638,.391,.065,ink)
    B(x,1.54,.041,.59,.335,.021,0x448094,'lit')
    for(let i=-6;i<=6;i++)B(x+i*.031,1.622,-.036,.014,.051,.013,0x333746)
    B(x,1.159,.361,.433,.032,.156,ink)
  }
  for(let j=0;j<8;j++)B(1.973,1.165+j*.026,-.24,.287,.026,.352,j%2?mint:paper,'plain',.05*j)
  visitor(.665,1.009,1711,-.304)
  P()
}
function tea(){
  T(-5.713,0,5.916)
  B(0,.587,0,3.273,.911,1.003,0x3b6871,'cloth')
  B(0,1.04,0,3.313,.066,1.039,paper)
  {
    C(-.898,1.279,.092,.472,.393,.472,al,'metal')
    C(-.898,1.488,.092,.512,.028,.512,ink)
    C(-.898,1.103,.092,.489,.065,.489,ink)
    for(const k of both)B(-.898+.266*k,1.432,.092,.081,.094,.14,ink)
  }
  C(-.898,1.178,-.169,.067,.115,.067,ink,'metal',0,H)
  C(-.898,1.239,-.214,.046,.127,.046,red)
  C(-.898,1.52,.092,.116,.055,.116,ink)
  for(let j=0;j<4;j++)for(let n=0;n<3;n++){
    const x=.42+.177*j,z=.176*n-.2
    C(x,1.168,z,.119,.185,.119,ivory)
    C(x,1.267,z,.103,.011,.103,j<2?0x814627:stone)
  }
  for(let j=0;j<4;j++)B(-.125,1.084+j*.025,0,.404,.019,.332,ivory,'plain',.093*j)
  P()
}
function bench(x,z,c){
  T(x,0,z,H)
  shade(0,.14,0,2.945,1.38)
  for(const k of both){
    B(k*1.011,.28,0,.072,.305,.484,steel,'metal')
    B(k*1.126,.646,.047,.156,.572,.654,c,'cloth')
    E(k*1.126,.93,.047,.166,.141,.65,c,'cloth')
  }
  B(0,.444,0,2.102,.148,.625,c,'cloth')
  for(let j=-1;j<=1;j++){
    B(.692*j,.546,-.066,.684,.154,.587,c,'cloth')
    B(.692*j,.772,.248,.684,.605,.156,c,'cloth',0,.104)
  }
  P()
}
function foyer(){
  for(const k of both){
    for(let j=0;j<3;j++){
      const x=(1.855+j*1.54)*k
      B(x,1.56,.138,1.529,2.827,.068,ink)
      B(x,1.55,.194,1.417,2.573,.089,0x86a7b5,'darkglass')
      B(x,1.365,.26,1.478,.07,.067,ivory)
    }
    B(7.693*k,1.63,3.631,.451,3.03,7.18,0x9c5039,'brick')
    for(let j=0;j<3;j++){
      const z=1.342+2.337*j
      B(7.445*k,1.694,z,.13,1.693,2.275,ink)
      B(7.37*k,1.694,z,.088,1.527,2.179,0x82a6b4,'darkglass')
      B(7.298*k,2.044,z,.077,.054,2.257,steel)
      B(7.298*k,1.639,z+.398,.077,1.495,.079,steel)
      B(7.31*k,.857,z,.322,.074,2.299,ivory)
      strip(3.339*k,4.133,z,2.164,paper)
    }
    B(4.937*k,2.106,7.334,6.114,4.042,.108,ivory)
    B(4.877*k,3.493,7.224,6.06,.224,.152,navy)
  }
  B(0,4.259,3.657,15.92,.181,7.238,ivory)
  for(let j=0;j<12;j++)B(0,4.154,.36+j*.59,15.812,.023,.022,steel)
  for(let j=-12;j<=12;j++)B(j*.63,4.143,3.682,.017,.015,7.116,steel)
  B(0,.134,1.18,2.937,.013,1.867,0x46555c,'cloth')
  for(let j=0;j<22;j++)B(0,.144,.34+j*.081,2.878,.008,.019,0x313d4b)
  B(0,3.928,7.109,15.827,.523,.411,navy)
  L(0,3.913,6.892,3.429,.403,'↑     MD0.01     THEATRE',navy,ivory)
  printout(4.415,2.315,7.191,4.642,.704,'MEDICAL TEACHING CENTRE',navy)
  printout(-5.408,2.311,7.192,2.995,.612,'OPEN DAY   /   TEA',mint)
  printout(-2.893,2.318,7.19,1.57,.394,'1   ↑   COMMON ROOM',navy)
  register()
  tea()
  bench(6.768,2.718,0x386071)
  visitor(-4.287,4.472,431,-2.47)
  visitor(-3.296,4.074,747,-2.064)
  visitor(4.924,4.136,312,PI)
}
// Open-day visitors sit on the same row planes as the player. Reuse
// the street meshes with bent knees and elbows at writing height.
function guest(x,y,z,n,raised){
  const skin=[0xd0976c,0xbe8253,0x804e37,0xcd875f,0xab6546][n%5]
  const coat=[0x87583a,0x194c51,0x783654,0x466164,0x57555b,0xb06632,0x473a5c][n%7]
  const hair=[0x633b2c,0x18191e,0x664025,0x3f312c,0xc3844c,0x1f1c24][n%6]
  const pants=n%2?0x25384d:ink,h=.958+(n%6)*.015
  const tilt=sin(n)*.12
  T(x,y,z-.081,PI+.076*sin(n))
  G.outerwear(0,.791,0,.916,h,.871,coat,'cloth',0,-.134)
  C(0,1.083,-.041,.126,.145,.12,skin,'skin')
  G.purl(0,1.039,0,.332,.136,.306,n%3?ink:paper,'wool')
  for(const k of both){
    const leg=.091*k,elbow=.201*k,high=raised&&k<0
    line(leg,.528,-.031,leg,.491,-.364,.134,pants,'cloth')
    line(leg,.49,-.362,leg,.128,-.297,.106,pants,'cloth')
    G.trainer(leg,.089,-.308,1,.97,1,ink,'wool')
    line(elbow,.955,-.037,elbow,high?1.156:.829,-.153,.132,coat,'cloth')
    const v=high?1.448:.874,w=high?-.193:-.373
    line(elbow,high?1.156:.829,-.153,elbow*.848,v,w,.119,coat,'cloth')
    G.purl(elbow*.848,v+(high?.065:0),w-(high?0:.033),.081,high?.157:.073,.123,skin,'skin')
    G.purl(elbow,.941,-.044,.156,.187,.156,coat,'cloth')
  }
  T(0,1.204+(h-1)*.42,-.065,.064*x,.106,tilt)
  G.face(0,0,0,.966,h,1,skin,'skin')
  G.fringe(0,0,0,.982,h,1,hair,'wool')
  if(n%3===1)G.purl(0,-.049,.087,.236,.329,.184,hair,'wool')
  for(const k of both){
    G.purl(.086*k,-.02,0,.035,.064,.033,skin,'skin')
    G.purl(.035*k,.005,-.102,.026,.013,.014,ink)
    G.purl(.034*k,.025,-.103,.041,.008,.01,hair)
  }
  G.purl(0,-.061,-.108,.06,.007,.021,0x613125)
  P();P()
}
function mtc(){
  shell(16,19,5.309,0xcfc9b8,0xe1dfd0,0xc7c4bf)
  foyer()
  // Twelve shallow steps give onto the back of the raked theatre.
  for(let j=0;j<12;j++){
    const h=(j+1)*step,z=first+.23*(j+.5)
    B(0,floor+h/2,z,3.69,h,.231,0x636e7d,'cloth')
    B(0,floor+h+.008,z-.092,3.691,.017,.026,al)
    const v=rowStart+pitch*.5*(j+.5)
    B(0,floor+(rise-j*step)/2,v,2.301,rise-j*step,pitch*.5+.002,0x384852,'cloth')
    B(0,floor+rise-j*step+.005,v+pitch*.224,2.276,.01,.019,al)
  }
  B(0,floor+rise/2,(top+rowStart)/2,3.694,rise,rowStart-top+.001,0x47515f,'cloth')
  for(const k of both){
    B(4.906*k,2.654,8.841,6.129,5.283,3.002,0xb47f57,'wood')
    B(4.867*k,1.851,10.403,6.19,3.428,.145,0xc59260,'wood')
    B(4.863*k,3.897,10.414,6.221,.45,.141,ink)
    for(let j=0;j<16;j++)B(k*(2.007+j*.368),3.894,10.513,.187,.395,.085,oak,'wood')
    line(k*1.669,.978,7.266,k*1.669,2.192,10.038,.06,al)
    for(let j=0;j<4;j++)C(k*1.67,.615+j*.382,7.532+j*.857,.043,.856,.043,steel,'metal')
    for(let j=0;j<11;j++){
      const z=10.843+j*.742
      B(k*7.861,2.137,z,.146,4.082,.729,j%3?0xb88656:0xc18f5b,'wood')
      B(k*7.86,4.621,z,.196,.908,.731,0x8a684d,'wood')
    }
    for(let j=0;j<4;j++)strip(k*4.686,4.907,10.808+j*2.151,3.396)
    for(let j=0;j<rows;j++){
      const y=floor+(rows-j)*step*2,z=rowStart+(j+.5)*pitch
      B(k*4.498,(floor+y)/2,z,6.695,y-floor,pitch+.002,0x344865,'cloth')
      B(k*4.469,y+.794,z+.326,6.411,.051,.309,0xdaad77,'wood')
      B(k*4.469,y+.686,z+.416,6.404,.193,.054,oak,'wood')
      B(k*1.231,y+.009,z,.046,.017,.484,amber,'lit')
      for(let i=0;i<10;i++){
        const x=k*(1.564+i*.634)
        B(x,y+.401,z-.093,.528,.112,.449,0x375998,'cloth')
        B(x,y+.637,z-.301,.552,.572,.102,0x254377,'cloth',0,-.126)
        B(x,y+.224,z-.068,.065,.387,.16,ink,'metal')
        if(j===0&&i===2&&k===1||i&&((j*17+i*3+5*k)%7===1||j===3&&i===2))
          guest(x,y,z,47+j*11+i*13+k,j===0&&i===2&&k===1)
        if((i+3*j)%11===3)sheet(x,y+.829,z+.32,-.08*k)
      }
    }
    B(k*5.719,2.596,18.814,4.16,4.949,.19,0xb1754b,'wood')
    B(k*4.696,3.522,18.559,.661,1.403,.376,ink)
    for(const j of both)C(k*4.696,3.52+.332*j,18.364,.489,.051,.489,0x34414d,'cloth',0,H)
  }
  B(0,2.747,18.708,8.218,4.344,.221,ink)
  B(0,2.747,18.548,7.897,4.076,.126,0x879ca4,'lit')
  B(0,4.667,18.466,7.899,.198,.029,mint)
  B(0,.873,18.467,7.899,.201,.031,navy)
  C(0,4.915,13.462,.061,.728,.061,steel,'metal')
  B(0,4.48,13.455,.782,.226,.604,ivory)
  B(0,4.483,13.736,.766,.186,.108,ink)
  C(.201,4.487,13.796,.132,.108,.132,sky,'lit',0,H)
  B(3.199,.657,17.639,1.932,1.049,.814,oak,'wood')
  B(3.198,1.189,17.633,1.999,.098,.864,navy)
  L(3.2,.869,17.206,1.536,.322,'WARWICK',navy,paper)
  line(3.591,1.236,17.724,3.538,1.73,17.64,.028,ink)
  E(3.538,1.724,17.639,.056,.081,.118,ink)
  sheet(2.596,1.245,17.442,-.07)
  // A grey presentation remote, halfway down the central aisle.
  B(1.442,1.943,12.321,.089,.041,.194,ink,'metal',.4)
  C(1.456,1.963,12.269,.037,.014,.037,red)
  B(-5.77,1.249,18.368,1.741,1.028,.144,0x22453e)
  L(-5.77,1.435,18.279,1.546,.313,'GROUP    3',0x22453e,paper)
}
function mtcSlides(t){
  const show=window.game?.jobs?.mtcStory
  if(!show){
    L(0,3.512,18.434,5.631,.712,'WARWICK MEDICAL SCHOOL',navy,paper)
    L(0,2.41,18.434,4.131,.821,'GROUP THREE',mint,paper)
    L(0,1.497,18.433,2.323,.482,'QUESTIONS?',navy,paper)
    return
  }
  const car=show===1
  L(0,3.932,18.431,4.441,.665,car?'THE RED PIXO':'THE WALK FROM CAMPUS',navy,paper)
  B(0,1.574,18.4,7.956,.098,.037,mint,'plain',0,0,-.099)
  for(let i=0;i<9;i++){
    const x=i*.812-3.25
    B(x,1.876-x*.1,18.433,.073,.627,.014,oak)
    E(x,2.323-.1*x,18.439,.691,.719+.089*cos(i),.031,[0xad5223,0xbb7c2b,0x886848][i%3])
  }
  if(car){
    T(1.893,1.926+.016*sin(31*t),18.281,0,0,-.099)
    B(0,0,0,2.02,.444,.047,0xcc3926)
    E(.028,.138,0,1.718,.916,.094,red)
    E(.028,.155,-.034,1.613,.763,.094,navy)
    B(0,0,-.116,2.02,.447,.037,0xc93227)
    B(0,.344,-.117,.076,.438,.027,red)
    for(const k of both){
      C(k*.65,-.236,-.138,.402,.053,.402,ink,'plain',0,H)
      C(k*.65,-.236,-.17,.221,.042,.221,al,'metal',0,H)
      B(k*.903,.099,-.159,.179,.084,.03,sin(9*t)>0?amber:ink,'lit')
    }
    P()
    L(-2.071,1.292,18.362,3.425,.51,'SOMETIMES IT STARTS',navy,paper)
  }else{
    for(let j=0;j<3;j++){
      const x=3.02-(.915*j+t*.779)%6.04,a=sin(7.36*t+j)
      E(x,2.494-.1*x,18.33,.21,.211,.08,ink)
      B(x,2.202-.1*x,18.36,.249,.377,.052,j?navy:0xf7a718)
      for(const k of both)B(x+k*.109*a,1.853-.1*x,18.349,.089,.451,.053,ink,'plain',0,0,a*k*.536)
    }
    L(-2.018,1.207,18.379,3.431,.402,'ALLOW 12 MINUTES',navy,paper)
  }
}
hall('Medical Teaching Centre',{
  blocks:[[4.022,5.53,4.84,1.302],[4.711,6.577,.51,.516],[-5.713,5.916,3.351,1.096],
    [6.768,2.718,.859,2.444],[-4.287,4.472,.48,.52],[-3.296,4.074,.48,.49],[4.924,4.136,.48,.47],
    ...both.flatMap(k=>[[7.649*k,3.631,.957,7.336],[4.81*k,8.86,6.314,3.275],[4.51*k,rowStart+pitch*3,6.737,pitch*rows+.085]]),
    [3.199,17.633,2.005,.898],[0,18.736,9.94,.637]],
  lights:both.flatMap(k=>[[k*3.566,3.147,2.788,1.02],[k*3.566,3.297,5.572,1.182],[k*2.353,4.48,10.616,.805],
    [k*3.671,4.789,13.741,.721],[k*3.221,3.621,16.924,1.133]]),
  zones:[{name:'MTC reception',sound:'cafe',contains:q=>q.z<7.345},
    {name:'MD0.01 • Medical Teaching Centre',sound:'hall',contains:q=>q.z>=7.345}],
  draw:mtc,animate:mtcSlides,floor:mtcLevel
})
const desk=rooms.all.find(a=>a.name==='Medical Teaching Centre')
if(desk){
  Object.assign(desk.spots[0],{x:2.572,z:4.354})
  Object.assign(desk.spots[1],{x:-5.77,z:17.465})
  add(desk.name,{
    x:0,z:12.765,title:'The first question',
    text:'A visitor at the back wants to know how to get up the hill. “You live in Leamington, don’t you? Will you take this one?” Someone passes you the clicker.',
    actions:[['Tell them about the red Pixo',()=>{
      choose('mtcStory',1,'“Has it ever made it up the hill?”  “Yes. In the end.”')
      game.audio?.snippet('car')
    }],['Show them the walk from the Piazza',()=>{
      choose('mtcStory',2,'“Meet at the Big Screen. Look for the yellow shirts. They know the way through the trees.”')
      game.audio?.snippet('room')
    }],['Pass the clicker back']]
  })
}
})()
