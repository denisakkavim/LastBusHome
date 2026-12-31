// Cannon Park from the south-west lobby. Facing in, Tesco is on the
// player's right (-x), Wilko on the left (+x). See CANNON.md for sources.
// Each shop's geometry, aisle blockers and interactions share a local frame.
;(()=>{
'use strict'
const {PI,min,floor}=Math,H=PI/2,b=atlas.buildings.find(o=>o.name==='Cannon Park')
const name='Cannon Park Shopping Centre',sides=[-1,1],commands=[],blocks=[],lights=[],spots=[],zones=[]
const sky=0xb8e4fc,cream=0xeee6d6,al=0x989e9c,navy=0x172940,blue=0x164384,black=0x142028,
 red=0xd5353b,lightBlue=0x447eab,gold=0xffc937,beech=0xbb905e,white=0xfdf8ed,teal=0x206875
const rng=G.rand(241018),pick=a=>a[floor(rng()*a.length)]
let frame={x:0,z:0,yaw:0}
const at=(x,z)=>rooms.worldPoint(frame,x,z)
function place(x,z,yaw,fn){
  const old=frame
  frame={...at(x,z),yaw:old.yaw+yaw}
  commands.push([G.push,x,0,z,yaw]);fn();commands.push([G.pop])
  frame=old
}
function block(x,z,w,d,yaw=0){
  const q=at(x,z)
  blocks.push([q.x,q.z,w,d,frame.yaw+yaw])
}
function light(x,y,z,power){
  // The renderer has twelve near lights. Keep a few in the mall and
  // the rest over the food sections rather than on each strip.
  if(lights.length>=12)return
  const q=at(x,z)
  lights.push([q.x,y,q.z,power])
}
function spot(x,z,title,text,actions){spots.push({...at(x,z),title,text,actions})}
function area(name,sound,x0,x1,z0,z1){
  zones.push({name,sound,contains:({x,z})=>x>x0&&x<x1&&z>z0&&z<z1})
}
const put=f=>(...args)=>commands.push([f,...args])
const B=put(G.box),C=put(G.cyl),E=put(G.ball),L=put(G.sign)
function student(x,z,seed,yaw=0){
  block(x,z,.407,.319,yaw)
  commands.push([cast.person,{x,z,y:.127,seed,phase:seed/9,yaw,social:true,speed:0,rest:1},0])
}
function wall(x,z,w,d,h,c,mat){
  B(x,h/2+.12,z,w,h,d,c,mat)
  block(x,z,w,d)
}
function strip(x,y,z,w,d){
  B(x,y,z,w+.05,.09,d+.05,al,'metal')
  B(x,y-.052,z,w,.024,d,white,'lit')
}
function collect(){
  const S=game,book=S.jobs.campus??=[]
  if(!book.includes(name))book.push(name)
  S.audio?.snippet('mug')
  S.say(book.length+' / '+rooms.academic.length+'   ·   '+(book.length===rooms.academic.length?'The whole campus on tape':'One good wheel'),4)
  S.save()
}
function carpet(x,z,w,d,c){
  B(x,.13,z,w,.02,d,c,'cloth')
  for(let i=0;i<22;i++)B(x,.141,z+(i/22-.47)*d,w,.004,.018,0x414648)
}
function trolley(x,z,a){
  place(x,z,a,()=>{
    for(const k of sides){
      for(const j of sides)C(k*.26,.203,.38*j,.184,.057,.184,black,'plain',0,0,H)
      B(k*.245,.32,0,.041,.045,.96,al,'metal')
      B(k*.252,.647,.144,.03,.7,.032,al,'metal',0,-.6)
      for(let i=0;i<11;i++)B(k*.277,.834,i*.087-.436,.012,.388,.012,al,'metal')
      for(let j=0;j<4;j++)B(k*.28,.645+.122*j,0,.019,.014,.908,al,'metal')
      B(k*.272,1.041,.531,.025,.216,.025,al,'metal',0,-.82)
      for(let j=0;j<4;j++)B(0,.645+.122*j,k*.443,.55,.013,.013,al,'metal')
      for(let i=-3;i<=3;i++)B(i*.071,.84,k*.441,.013,.388,.013,al,'metal')
    }
    B(0,.65,0,.548,.02,.89,al,'metal')
    B(0,1.118,.594,.65,.056,.056,blue)
    block(0,0,.58,1.14)
  })
}
function concourse(){
  spot(-2.22,5.19,'One good wheel','A shopping trolley outside makes a noise like a chair being dragged along the floor. You hear a student promise to take it back tomorrow.',[['Record for the campus reel',collect],['Keep walking']])
  // The brown canopy follows the old shops. Two courses of timber fascia
  // carry a band of bright clerestories over the main public mall.
  B(20,.054,12,64.5,.132,8.16,0xd5cfbe,'stone')
  B(0,.052,4,8,.136,8.01,0xe7e3da,'stone')
  for(let i=-12;i<=52;i++)B(i,.121,12,.016,.002,8,0xa19b93)
  for(let z=8;z<=16;z++)B(20,.122,z,64,.003,.017,0xaba496)
  for(let z of [8.44,8.7,15.3,15.56])B(20,.124,z,64,.003,.12,0x896052,'stone')
  for(let z=0;z<=8;z++)B(0,.122,z,8,.003,.02,0x92867a)
  for(let x=-3;x<=3;x++)B(x,.123,4,.02,.003,8,0x92867a)
  carpet(0,1.74,5.2,3.2,0x363a3f)
  for(let s of sides){
    B(s*2.94,2.15,0,2.1,4.1,.18,0x6a8da2,'glass')
    for(let x of [1.82,3.36,3.96])B(s*x,2.15,.116,.088,4.1,.123,navy,'metal')
    B(s*2.93,1.28,.129,2.13,.059,.038,white)
    for(let j=0;j<9;j++)B(s*(1.98+j*.237),1.486,.131,.078,.079,.01,cream)
    B(s*3.97,2.49,4,.15,4.77,8,cream,'stone')
    B(s*3.88,2.78,5.85,.097,1.82,2.26,navy)
    L(s*3.799,3.18,5.85,1.72,.54,s>0?'FREE PARKING':'OPEN LATE',navy,gold,-s*H)
    L(s*3.799,2.57,5.85,1.92,.38,s>0?'3 HOURS':'MON — SAT',navy,cream,-s*H)
  }
  B(0,4.14,.01,8,1.95,.3,cream)
  L(0,3.69,.19,2.6,.4,'EXIT  ↑',0x176737,white,PI)
  B(0,4.985,4,8,.17,8,beech,'wood')
  for(let z of [1,4,7])strip(0,4.816,z,3.66,.18)
  for(let i=0;i<8;i++){
    const x=-8+8*i
    B(x,6.86,12,8,.146,4.73,0xabc8dd,'lit')
    B(x-3.96,6.73,12,.16,.28,4.91,cream,'metal')
    B(x,6.774,12,8,.11,.17,cream,'metal')
    for(let s of sides){
      const z=12+s*3.14
      B(x,5.06,z,8,.17,1.76,beech,'wood')
      for(let l=0;l<13;l++)B(x,4.962,z+(l-6)*.128,8,.087,.101,l%3?0xb98958:0xa67142,'wood')
      B(x,5.14,12+s*2.21,8,.46,.24,0x70472c,'wood')
      B(x,6.015,12+s*2.29,8,1.41,.073,sky,'lit')
      for(let j=0;j<4;j++){
        B(x-3.78+j*2,6.017,12+s*2.235,.069,1.48,.113,white,'metal')
        C(x-3.24+j*2,4.897,z,.178,.057,.178,white,'lit')
      }
      B(x-3.93,5.846,12+s*2.32,.14,2.1,.18,cream,'metal',0,s*.12)
      B(x-3.95,5.36,12+s*1.17,.165,.195,2.75,cream,'metal',0,-s*.32)
    }
  }
  {
    const x=0
    for(const s of sides){
      B(x+s*1.58,5.216,10.16,.03,2.69,.03,black)
    }
    B(x,3.681,10.16,4.55,.722,.13,0x123956)
    L(x,3.68,10.08,4.39,.56,'←  WILKO    •    TESCO  →',0x123956,white)
    L(x,3.68,10.24,4.39,.56,'←  TESCO    •    WILKO  →',0x123956,white,PI)
    light(x,4,12,.87)
  }
  for(const x of [18,36]){
    for(const s of sides)B(x,5.223,12+s*1.56,.034,2.633,.034,black)
    B(x,3.651,12,.139,.761,4.539,navy)
    L(x-.077,3.651,12,4.423,.544,'WILKO   •   ICELAND  ↑',navy,white,-H)
    L(x+.077,3.651,12,4.423,.544,'↑  TESCO   •   EXIT',navy,white,H)
    light(x,4,12,.87)
  }
  for(const x of [8,26,41]){
    const z=9.43
    block(x,z,3.1,.76)
    for(let i=0;i<6;i++)B(x,.574,z+(i-2.5)*.115,2.43,.089,.096,0x945335,'wood')
    for(let k of sides){
      B(x+k*.866,.347,z,.092,.445,.57,black,'metal')
      C(x+k*1.38,.482,z,.46,.745,.46,0x293f42,'metal')
      C(x+k*1.38,.875,z,.49,.074,.49,al,'metal')
      C(x+k*1.38,.914,z,.348,.018,.348,black)
    }
  }
  // Centre notice board and a temporary primary school exhibition.
  block(32.7,14.743,3.366,.721)
  B(32.7,1.732,14.743,3.282,1.848,.105,navy)
  L(32.7,2.36,14.676,2.778,.288,'CANNON PARK PRIMARY',navy,white)
  for(let k of sides){
    B(32.7+k*1.3,.523,14.741,.113,.815,.149,al,'metal')
    B(32.7+k*1.3,.162,14.741,.258,.084,.715,al,'metal')
  }
  for(let i=-2;i<3;i++)for(let j=0;j<2;j++){
    const x=32.7+i*.593,y=1.236+j*.536
    B(x,y,14.664,.484,.415,.035,pick([sky,cream,white]))
    B(x,y-.134,14.637,.449,.118,.02,0x719844)
    B(x-.037,y-.032,14.617,.256,.164,.027,beech)
    B(x,y+.038,14.61,.198,.156,.018,red,'plain',0,0,.765)
    B(x-.041,y-.073,14.595,.064,.092,.012,navy)
    C(x+.157,y+.121,14.604,.088,.021,.082,gold,'plain',0,H)
  }
  spot(32.634,13.416,'Homes','The primary school has filled a board with houses. There are windows, cats and one swimming pool with a shark in it. Every house has a chimney. You try to remember whether yours does.')
  for(const [x,z,seed,a] of [[6,14.36,121,PI],[17.77,13.32,201,-H],[18.81,13.19,255,H],[35,14.08,11,.72],[40,10.92,92,1.28]])
    student(x,z,seed,a)
  for(let z of [3.47,3.92,4.37,4.82])trolley(-3.26,z,PI)
}
// Shop bays on either side of the arcade. Display windows are shallow
// sets, with continuous kick plates. Recesses with open fronts are rooms.
function display(label,c,ink){
  if(['PEACOCKS','NEW LOOK','SPORTS DIRECT','THE MYTON HOSPICE'].includes(label)){
    for(let i=-1;i<=1;i++){
      const u=i*.544
      const cloth=pick([0xb3442c,0x7c8d71,0xb89040,0x34475f,0xbe6356])
      E(u,2.594,.939,.238,.311,.269,cream)
      C(u,2.394,.939,.121,.246,.12,cream)
      E(u,2.121,.939,.45,.66,.25,cloth,'cloth')
      for(let s of sides){
        C(u+s*.113,1.405,.938,.187,.986,.201,navy,'cloth',0,0,s*.035)
        C(u+s*.244,2.012,.927,.127,.639,.133,cloth,'cloth',0,0,s*.103)
        E(u+s*.293,1.688,.917,.11,.21,.11,cream)
        E(u+s*.131,.91,.851,.165,.15,.33,black)
      }
      if(i===0){
        B(u,2.18,.81,.131,.188,.018,white)
        B(u,2.225,.793,.087,.045,.011,red)
      }
    }
  }else if(['Boots','SEOUL PLAZA','Iceland'].includes(label)){
    for(let i=0;i<10;i++){
      const x=(i-4.5)*.174,h=[.281,.348,.298,.178,.335][i%5],col=pick([0x838fa2,0x76b3bf,white,red,cream])
      for(let j=0;j<3;j++){
        const y=.867+j*.473
        B(x,y,.931,.176,.051,.692,al,'metal')
        if(label==='Boots'){
          C(x,y+.035+h/2,.846,.146,h,.146,col)
          C(x,y+.058+h,.846,.101,.062,.101,white)
        }else{
          B(x,y+.164,.862,.153,.272,.311,col)
          B(x,y+.182,.698,.143,.074,.026,j%2?gold:red)
        }
      }
    }
  }else if(label==='POST OFFICE'){
    for(let j=0;j<3;j++){
      const u=-.48+j*.452
      B(u,1.186,.935,.411,.68,.595,0xd8a77b)
      B(u,1.189,.93,.112,.694,.633,0xb78248)
      B(u+.112,1.038,.629,.127,.119,.014,white)
    }
  }else if(label==='SUBWAY'){
    for(let j=-3;j<4;j++){
      const x=j*.231
      for(let k=0;k<3;k++){
        E(x,.956+k*.136,.851,.212,.15,.505,0xd49756)
        B(x,.953+k*.136,.836,.223,.046,.479,k?0x90aa4a:red)
      }
    }
  }else{
    for(let i=-3;i<=3;i++){
      const t=i*.23,h=.348+rng()*.186
      B(t,.863+h/2,.822,.207,h,.045,pick([cream,ink,beech,teal,lightBlue]),'plain',0,-.214)
      B(t,1.042,.771,.131,.101,.024,i%2?gold:c,'plain',0,-.214)
    }
  }
}
const messages={'POST OFFICE':'PARCELS  •  TRAVEL MONEY','card factory':'BIRTHDAYS',
  'Thomas Cook':'LAST MINUTE ESCAPES','THE MYTON HOSPICE':'DONATIONS WELCOME',
  'the Coventry':'OPEN A SAVINGS ACCOUNT','Iceland':'FROZEN FAVOURITES',
  'SUBWAY':'MEAL DEAL','SEOUL PLAZA':'KOREAN FOOD','Boots':'PHARMACY'}
function bay(x0,x1,front,label,c,ink,inside){
  const x=(x0+x1)/2,w=x1-x0,z=front?8:16,d=inside?7.66:2
  place(x,z,front?PI:0,()=>{
    B(0,.055,d/2,w,.13,d,inside?0xb99a75:cream,inside?'wood':'stone')
    B(0,5,d/2,w,.17,d,cream)
    B(0,4.08,.04,w,1.812,.25,c)
    if(label==='Boots'){
      B(0,3.173,.04,w,.113,.364,0x82d75e)
      for(const q of sides){
        B(q*2.722,4.123,-.129,.242,.838,.043,0x8fd465,'lit')
        B(q*2.722,4.124,-.132,.838,.242,.043,0x8fd465,'lit')
      }
    }
    if(label==='GREGGS'){
      for(let s of sides)for(let t of sides)B(2.75+s*.181,4.123+t*.181,-.122,.341,.341,.027,gold,'lit')
    }
    B(0,3.173,.04,w,.094,.38,black,'metal')
    L(0,4.101,-.102,min(w-.48,label.length*.69),.922,label,c,ink)
    B(0,2.52,d-.06,w,4.8,.12,cream)
    for(const s of sides){
      const u=s*(w/2-.057)
      B(u,2.53,d/2,.114,4.82,d,cream)
      B(u,2.517,-.011,.113,4.81,.19,0x424345,'metal')
      strip(s*w/4,4.855,d/2,w/2-.48,.24)
      if(inside)block(u,d/2,.114,d)
    }
    if(inside){
      block(0,d-.06,w,.12)
      area(label,'cafe',x0,x1,front?z-d:z,front?z:z+d)
      light(0,3.48,3.28,1.19)
      inside(w,d,c)
    }else{
      block(0,d/2,w,d)
      B(0,.294,.05,w,.346,.161,black)
      B(0,1.22,.018,w,.049,.061,al,'metal')
      B(0,2.09,1.854,w-.3,2.88,.095,c)
      for(const i of [-1,0,1]){
        B(i*w*.272,1.72,.057,.049,2.97,.082,0x494548,'metal')
        B(i*w*.277,.63,1.13,w*.239,.44,.94,white)
        place(i*w*.277,0,0,()=>display(label,c,ink))
      }
      if(label in messages)L(0,2.511,1.774,w*.694,.452,messages[label],c,ink)
      if(label==='Thomas Cook'){
        for(const s of sides){
          B(s*1.23,2.16,1.334,.99,1.39,.057,sky)
          B(s*1.23,1.892,1.29,.99,.526,.035,0x2c8ba8)
          B(s*1.23,1.612,1.26,.99,.311,.034,0xf2bd75)
          C(s*1.23,2.413,1.27,.45,.053,.45,gold,'lit',0,H)
        }
      }
      for(let i=1;i<20;i++)B((i/20-.5)*w,1.51,.013,.065,.071,.028,white)
    }
  })
}
function counter(x,z,w,c){
  wall(x,z,w,1.08,1,c,'wood')
  B(x,1.135,z,w+.1,.094,1.19,0xe1d4c2,'stone')
  B(x,.191,z,w+.024,.133,1.11,black)
  B(x-w*.292,1.332,z,.092,.293,.125,black)
  B(x-w*.292,1.492,z,.432,.311,.089,black,'plain',0,-.23)
  B(x-w*.292,1.491,z-.052,.34,.19,.019,teal,'lit',0,-.23)
}
function costa(w,d,c){
  counter(-1.12,4.83,8.411,0x713e31)
  for(let i=0;i<29;i++)B(-5.15+i*.288,.66,4.247,.041,.83,.028,0x59301f,'wood')
  for(let i=0;i<4;i++){
    const u=-4.43+2.16*i
    B(u,2.783,7.487,2.065,1.74,.063,black)
    L(u,3.34,7.439,1.8,.32,['ESPRESSO','LATTE','FLAT WHITE','HOT CHOC'][i],black,white)
    for(let j=0;j<6;j++)for(const side of sides)
      B(u+side*.444,3.041-j*.144,7.452,.678-rng()*.21,.028,.019,j%3?white:beech)
    C(u,4.111,4.82,.024,1.703,.024,black)
    C(u,3.327,4.82,.461,.398,.461,c)
    C(u,3.12,4.82,.419,.055,.419,0xffe3a1,'lit')
  }
  B(-.77,1.525,4.8,1.71,.725,.773,al,'metal')
  B(-.77,1.502,4.382,1.41,.36,.1,black,'metal')
  for(let i=0;i<8;i++){
    const x=i*.167-1.36
    C(x,1.959,4.68,.129,.141,.129,white)
    C(x,2.034,4.68,.137,.017,.137,cream)
    C(2.45+i*.119,1.427,4.677,.106,.51,.106,white)
    C(2.45+i*.119,1.45,4.677,.111,.33,.111,c)
  }
  // Leads run under the corner table to a borrowed extension block.
  B(4.932,1.036,5.322,.446,.035,.331,al,'metal')
  B(4.939,1.189,5.497,.445,.304,.027,black,'plain',0,-.148)
  B(4.939,1.193,5.472,.406,.261,.018,teal,'lit',0,-.148)
  B(6.82,.647,5.382,.18,.211,.314,white)
  B(6.762,.375,5.38,.026,.493,.023,black)
  B(6.187,.153,5.38,1.181,.027,.022,black)
  B(5.531,.162,5.389,.407,.066,.157,white)
  for(const z of [-.128,0,.128])B(5.53+z,.237,5.389,.092,.104,.094,black)
  B(-6.912,2.614,3.672,.072,1.756,2.556,c)
  L(-6.865,2.614,3.672,2.423,.413,'COFFEE • CAKE',c,white,H)
  student(.577,5.85,133,0)
  for(const [x,z] of [[-5.34,1.68],[-2.47,1.66],[4.93,1.77],[5.03,5.27]]){
    C(x,.543,z,.083,.794,.083,black,'metal')
    C(x,.913,z,1.04,.087,1.04,beech,'wood')
    C(x,.172,z,.57,.083,.57,al,'metal')
    for(const s of sides){
      const u=x+.153*s
      C(u,1.045,z,.165,.185,.165,c)
      C(u,1.139,z,.154,.015,.154,cream)
      B(x+s*.86,.574,z,.577,.217,.63,c,'cloth')
      B(x+s*1.094,.898,z,.146,.596,.66,c,'cloth')
      for(let j of sides)B(x+s*.817,.324,z+j*.195,.416,.42,.058,0x52382c,'wood')
    }
    block(x,z,2.25,1.04)
  }
  spot(1.33,3.124,'One socket','The corner table has a plug socket. A strip of masking tape on a six-way extension reads “GIVE THIS BACK TO THE ROBOTICS SOCIETY”. A phone, two laptops and a pair of heated insoles are charging.')
}
function greggs(w,d,c){
  counter(.41,4.61,4.94,blue)
  B(.829,1.231,4.33,3.49,.08,.761,al,'metal')
  for(let j=0;j<3;j++){
    const y=1.242+j*.265
    B(.86,y,4.23,3.366,.044,.548,white)
    B(.86,y+.007,3.955,3.411,.066,.056,navy)
    for(let i=0;i<13;i++){
      const u=i*.239-.59
      B(u,y+.073,4.198,.193,.099,.343,j===1?0xcea45b:0xb47639,'plain',.12)
      for(let r=-1;r<=1;r++)B(u,y+.128,4.211+r*.068,.153,.012,.016,0xf9d594,'plain',.23)
    }
  }
  for(const x of [-.828,2.54])B(x,1.535,3.97,.061,.772,.054,al,'metal')
  for(const j of [-1,0,1]){
    B(j*2.21,2.66,7.396,2.114,1.529,.12,blue)
    L(j*2.21,2.949,7.318,1.859,.36,['HOT DRINKS','PASTIES','SAUSAGE ROLL'][j+1],blue,white)
    L(j*2.21,2.328,7.318,1.256,.438,['£1.40','£1.25','90p'][j+1],blue,gold)
  }
  // A narrow hot drinks ledge, two red stools and the tall sandwich
  // chiller. Keep the middle of the floor open to the bakery case.
  wall(3.651,2.426,.477,3.719,1.012,beech,'wood')
  B(3.582,1.166,2.412,.611,.089,3.811,white)
  for(let j of [-1,1]){
    const z=2.377+j*.861
    C(2.994,.524,z,.09,.731,.093,al,'metal')
    C(2.994,.168,z,.461,.088,.461,al,'metal')
    C(2.994,.882,z,.525,.109,.525,red,'cloth')
    block(2.994,z,.524,.524)
    C(3.48,1.305,z,.148,.188,.142,blue)
    C(3.48,1.412,z,.156,.034,.156,white)
  }
  B(3.839,2.509,2.516,.089,1.188,2.845,blue)
  L(3.786,2.514,2.516,2.658,.406,'FRESHLY BAKED',blue,white,-H)
  wall(-3.366,2.063,.879,3.411,2.048,navy)
  strip(-2.884,2.22,2.063,.229,3.42)
  for(let k=0;k<4;k++){
    const y=.461+k*.394
    B(-2.826,y,2.063,.375,.052,3.37,al)
    for(let j=0;j<10;j++){
      const z=.59+j*.326
      B(-2.724,y+.191,z,.244,.285,.237,white)
      B(-2.596,y+.191,z,.022,.072,.219,[red,teal,beech,blue][k])
    }
  }
  block(-2.756,2.063,.384,3.413)
  B(-1.817,1.335,4.109,.461,.273,.085,blue)
  L(-1.817,1.334,4.058,.423,.161,'ORDER',blue,white)
  for(let j=0;j<6;j++)C(-.921-j*.142,1.405,4.537,.122,.434,.122,blue)
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)B(-.848+i*.273,.517+j*.273,4.028,.257,.257,.027,gold)
  student(-.763,5.67,2255,.15)
  spot(.614,3.01,'Twelve minutes','The queue in here takes two. The walk back to the Library takes eight if nobody stops you on the bridge. The pasty needs at least twenty to cool down. You buy a sausage roll.')
}
function arcade(){
  for(const s of sides)block(s*3.97,4,.15,8)
  // Coffee at Tesco, Greggs and Iceland near Wilko. These frontages
  // condense the connecting shops and side branches into one arcade.
  bay(-12,2,false,'COSTA',0x781932,white,costa)
  bay(2,10,false,'Boots',0x163574,white)
  bay(10,20,false,'SPORTS DIRECT',blue,white)
  bay(20,29,false,'NEW LOOK',black,white)
  bay(29,36,false,'PEACOCKS',0x294858,white)
  bay(36,44,false,'GREGGS',blue,white,greggs)
  bay(44,52,false,'Iceland',0xc81d25,white)
  bay(-12,-4,true,'POST OFFICE',red,white)
  bay(4,12,true,'card factory',0x32648a,gold)
  bay(12,20,true,'THE MYTON HOSPICE',0x75244f,white)
  bay(20,28,true,'SEOUL PLAZA',red,white)
  bay(28,36,true,'SUBWAY',0x1c6131,gold)
  bay(36,44,true,'Thomas Cook',0x164378,gold)
  bay(44,52,true,'the Coventry',0x214773,white)
  for(let x of [-12,52])B(x,5.94,12,.154,1.935,4.631,cream)
  place(52,12,-H,wilko)
  area('Wilko','shop',52,65,5,19)
}
// Follow the cross aisle straight through to produce, dry goods and
// chilled food. The dinner game places its stations using these coordinates.
const kitty={till:[-14,16.25],veg:[-20,6],dry:[-27,16],chill:[-36,24]}
function aisle(x,z,width,yaw,label,n){
  place(x,z,yaw,()=>{
    B(0,3.687,0,width,.945,.123,white)
    B(0,3.164,0,width,.102,.124,blue)
    for(const s of sides)B(s*width*.366,4.644,0,.026,1.25,.026,al,'metal')
    for(let s of sides){
      const a=s>0?PI:0
      L(s*(width/2-.39),3.69,s*.072,.716,.723,n,blue,white,a)
      L(-s*.401,3.688,s*.072,width-.963,.416,label,white,blue,a)
    }
  })
}
function checkouts(){
  for(let i=0;i<5;i++){
    const z=14.53+i*3.24
    wall(-15.34,z,4.08,1.071,.81,blue)
    B(-15.37,1.006,z,4.178,.158,1.175,al,'metal')
    B(-16.251,1.094,z,2.131,.051,1.066,black)
    B(-14.506,1.201,z,.36,.248,.952,al,'metal')
    B(-14.51,1.347,z-.492,.367,.298,.083,black)
    B(-14.51,1.347,z-.546,.318,.21,.03,teal,'lit')
    C(-14,2.007,z,.07,2.196,.071,al,'metal')
    B(-14,2.919,z,.365,.542,.355,blue)
    for(let s of sides)L(-14,2.92,z+s*.193,.314,.369,String(i+1),blue,white,s>0?PI:0)
    for(let s of sides)L(-14+s*.194,2.92,z,.314,.369,String(i+1),blue,white,s*H)
    strip(-15.357,3.432,z,3.216,.32)
    for(const k of sides)B(-15.357+k*1.385,4.405,z,.024,1.997,.021,al,'metal')
    if(i!==1){
      student(-15.088,z+1.074,[207,31,286,33,416][i],.12)
      for(let j=0;j<3+i;j++){
        const u=-16.952+(j%4)*.349,v=z-.264+floor(j/4)*.424
        const col=pick([0xc33529,gold,blue,cream])
        if(j%2)C(u,1.22,v,.209,.223,.209,col)
        else B(u,1.202,v,.273,.178,.296,col,'plain',j*.1)
      }
    }else{
      B(-16.531,1.242,z,.236,.248,1.061,blue)
      L(-16.529,1.243,z-.546,.196,.107,'NEXT',blue,white)
    }
  }
  aisle(-15.27,13.7,4.213,0,'CHECKOUTS','£')
  B(-12.272,2.366,21.601,.134,1.855,2.797,blue)
  L(-12.357,2.723,21.601,2.456,.394,'FOOD BANK',blue,white,-H)
  L(-12.357,2.032,21.601,2.467,.265,'TINS  •  PASTA  •  UHT MILK',blue,white,-H)
  B(-12.559,.561,21.599,.607,.867,1.589,beech,'wood')
  block(-12.559,21.599,.607,1.589)
  for(let i=0;i<6;i++){
    C(-12.627,1.103,21.16+i*.2,.163,.245,.163,i%3?red:blue)
    C(-12.627,1.239,21.16+i*.2,.172,.029,.172,al,'metal')
  }
  spot(-12.666,20.268,'Two for one','The food bank collection box has six tins of tomatoes and a slip of paper. “We could use tin openers as well.”')
  for(let i=0;i<3;i++){
    const x=-13.687-i*1.54
    B(x,.25,9.141,1.18,.228,.692,black)
    for(let j=0;j<9;j++){
      B(x,.386+j*.082,9.141,1.119,.075,.672,red)
      B(x,.395+j*.082,9.141,.944,.048,.682,0xb72232)
    }
    block(x,9.141,1.18,.692)
  }
}
function produce(x,z){
  wall(x,z,1.727,6.43,.782,beech,'wood')
  B(x,.91,z,1.846,.09,6.55,black)
  for(let k=0;k<6;k++)for(const s of sides){
    const u=x+s*.45,v=z-2.65+1.058*k,col=[0xe55729,0x94b838,0xfab537,0x679548,0xe3c797,0xbf2c2e][k]
    B(u,1.017,v,.847,.213,.98,0x28442f)
    B(u+s*.45,.968,v,.058,.211,.411,gold)
    for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++)
      E(u+i*.256+rng()*.043,1.143+rng()*.108,v+j*.192,.246,.237,.211,col)
  }
}
function shelves(x,z,label,n,chilled=false){
  const colors=chilled?[white,cream,sky,lightBlue,al,0x699f4b]:[0x9c2220,gold,0xe4923c,cream,0x7e9d44,blue,red]
  wall(x,z,1.65,11.779,2.065,chilled?al:0xdeddd5)
  aisle(x+1.91,z-5.88,3.455,0,label,n)
  for(const s of sides){
    const u=x+s*.715
    for(let j=0;j<5;j++){
      const y=.29+j*.379
      B(u,y,z,.582,.069,11.61,white)
      for(let i=0;i<20;i++){
        const v=z-5.467+i*.574
        const col=colors[(j+floor(i/3))%colors.length],h=.245+rng()*.086
        if(label==='Milk'){
          for(let s1 of sides){
            B(u,y+.174,v+s1*.129,.286,.242,.211,white)
            C(u,y+.321,v+s1*.129,.141,.072,.132,[blue,0x339563,red][j%3])
            B(u+s*.147,y+.17,v+s1*.129,.017,.078,.187,[blue,0x339563,red][j%3])
          }
        }else if(label==='Tins'||label==='Sauces'){
          for(let s1 of sides){
            C(u,y+.174,v+s1*.132,.232,.273,.232,col)
            C(u,y+.32,v+s1*.132,.237,.02,.237,al,'metal')
          }
        }else{
          B(u,y+.037+h/2,v,.468,h,.536,col)
          B(u+s*.238,y+h*.497,v,.018,.071,.444,j%3?white:navy)
          B(u+s*.242,y+h*.565,v,.019,h*.896,.016,0x403d33)
        }
        B(u+s*.293,y,v,.029,.074,.194,(i+j)%4?white:gold)
      }
    }
    if(chilled){
      strip(u,2.174,z,.496,11.62)
      for(let j=-5;j<=5;j++)B(x+s*.988,1.218,z+j*1.137,.067,2.113,.059,al,'metal')
    }
    B(x,1.217,z+s*5.933,1.642,2.113,.133,blue)
    L(x,1.751,z+s*6.01,1.36,.387,'OFFERS',blue,white,s>0?PI:0)
    L(x,1.008,z+s*6.01,1.299,.814,'£1',red,white,s>0?PI:0)
  }
  block(x,z,2.025,12.02)
}
function tesco(){
  area('Tesco','shop',-66,-12,0,32)
  B(-39,.053,16,54,.134,32,0xe8e6dd,'stone')
  B(-39,5.357,16,54,.146,32,white)
  for(let x=-65;x<-12;x+=2)B(x,.121,16,.022,.002,32,0xb7b4ae)
  for(let z=1;z<32;z+=2)B(-39,.122,z,54,.003,.021,0xb7b4ae)
  wall(-39,.141,54,.25,5.28,cream)
  wall(-39,31.864,54,.25,5.28,cream)
  wall(-65.869,16,.248,32,5.28,cream)
  wall(-12.117,4,.249,8,5.28,cream)
  wall(-12.117,24,.249,16,5.28,cream)
  B(-12.144,4.345,12,.315,2.015,8.15,white)
  L(-11.974,4.483,12,5.88,1.104,'TESCO',white,red,H)
  for(let i=-2;i<=2;i++)B(-11.953,3.733,12+i*1.067,.043,.147,.878,blue,'plain',0,.151)
  L(-12.316,4.244,12,5.138,.677,'EXIT   •   SHOPPING CENTRE',white,blue,-H)
  for(let z of [8.55,9.99,13.87,15.61]){
    block(-12.384,z,.776,.209)
    B(-12.384,.221,z,.876,.183,.198,blue)
    for(const s of sides)B(-12.384+s*.337,.918,z,.071,1.408,.082,al,'metal')
    B(-12.384,1.61,z,.736,.072,.083,blue)
  }
  for(let i=0;i<13;i++){
    const x=-14-i*4.122
    B(x,5.122,16,.127,.286,32,al,'metal')
    for(let j=0;j<6;j++)strip(x,4.895,2.875+5.266*j,.42,4.862)
  }
  for(let z of [1.237,30.761]){
    B(-39,3.515,z,53.927,.961,.173,blue)
    for(let i=0;i<4;i++)L(-20.144-i*12.075,3.509,z+(z<2?.1:-.1),7.452,.617,
      (z<2?['Fresh produce','Bakery','Household','Toiletries']:['Checkouts','Food cupboard','Milk & cheese','Freezers'])[i],blue,white,z<2?PI:0)
  }
  checkouts()
  produce(-21.989,5.706);produce(-17.986,5.706)
  aisle(-19.979,8.895,3.734,PI,'Fresh veg','01')
  for(const [i,t] of ['Rice','Pasta','Sauces','Milk','Cheese','Frozen','Bakery','Tins','Snacks'].entries())
    shelves(-24.925-4.348*i,20.146,t,String(i+2),i>=3&&i<=5)
  for(let i=0;i<5;i++)place(-28-i*7.312,5.947,H,()=>{
    if(i<1){produce(0,0);return}
    wall(0,0,1.85,6.136,1.458,i===1?beech:cream)
    for(let k=0;k<4;k++){
      const y=.284+k*.419
      B(0,y,0,2.154,.077,6.217,white)
      for(let j=0;j<18;j++){
        const v=(j-8.5)*.328,col=[gold,beech,sky,0xfdcd67,navy][(floor(j/3)+k)%5]
        if(i===1)E(.908,y+.151,v,.429,.244,.303,0xc9874a)
        else{
          B(.91,y+.197,v,.362,.31,.298,col)
          B(1.103,y+.218,v,.022,.091,.238,k%2?blue:white)
        }
        B(1.095,y,v,.033,.085,.239,j%3?white:gold)
      }
    }
    block(0,0,2.246,6.238)
  })
  B(-65.718,3.229,13,.061,2.519,17.83,blue)
  L(-65.653,3.292,13,11.12,1.197,'Every little helps',blue,white,H)
  for(let i=0;i<9;i++){
    const x=-25.167-i*4.482
    B(x,1.38,31.509,4.225,2.503,.432,al,'metal')
    B(x,1.39,31.26,4.139,2.334,.089,0x506873,'darkglass')
    strip(x,2.636,31.046,4.224,.431)
    for(let k=-1;k<=1;k++){
      B(x+k*1.372,1.344,31.212,.086,2.413,.083,al,'metal')
      B(x+k*1.372+.194,1.219,31.109,.052,.913,.098,white,'metal')
    }
  }
  block(-43.1,31.398,40.26,.76)
  student(-27.135,19,3777,H)
  trolley(-27.425,20.14,.41)
  student(-31.492,6.954,1455,PI)
  student(-43.174,10.387,5521,H)
  for(const [x,z] of [[-15,12],[-19,6],[-27,16],[-36,24],[-49,11]])light(x,3.525,z,1.39)
}
// Household goods, October 2018. The student range is based on the
// August mailer. The merchandiser, display and ticket prices are invented.
function wilko(){
  const red=0xbc1630,cran=0x831024,white=0xfffcf0,chalk=0xdddcd5,grey=0xbcbcb7,
        rail=0x91979a,lintel=0x535459,carbon=0x322f32,gold=0xebae35,cream=0xf1e0c1
  const colours=[0x658f8e,0xa4b8bf,0xe0b6ac,0x544e5b,0xf2ede1,0xd27b47]
  const side=[-1,1],pi=Math.PI
  B(0,.03,6.5,14,.18,13,0xc8c8c1)
  B(0,5.09,6.5,14,.18,13,white)
  B(0,2.56,12.94,14,4.88,.12,chalk)
  block(0,12.94,14,.12)
  // The red fascia wraps both sides of the opened sliding doors.
  B(0,4.072,.095,14,1.88,.27,red)
  B(0,3.165,-.073,14,.06,.08,cran)
  L(0,4.072,-.055,4.72,1.42,'wilko',red,white)
  L(0,3.78,.246,2.68,.54,'thank you',red,white,pi)
  for(const s of side){
    B(s*6.94,2.56,6.5,.12,4.88,13,chalk)
    block(s*6.94,6.5,.12,13)
    block(s*4.5,.11,5,.24)
    for(const x of [2.05,3.65,5.25,6.92])B(s*x,1.64,.114,.1,3.04,.15,lintel,'metal')
    B(s*4.5,.21,.11,5,.18,.24,lintel)
    B(s*4.5,1.19,.118,5,.06,.04,rail,'metal')
    B(s*4.5,1.52,.11,5,.05,.026,chalk)
    for(let i=0;i<6;i++)C(s*(2.48+i*.79),1.42,.1,.047,.02,.043,white,'plain',0,pi/2)
    B(s*4.51,1.73,.048,1.44,1.12,.017,red)
    L(s*4.51,1.934,.035,1.16,.27,'uni buys',red,white)
    L(s*4.51,1.498,.035,1.06,.37,'from £1',red,white)
    for(let j=0;j<6;j++){
      const z=1.25+j*2.08
      B(s*3.5,4.986,z,6.99,.034,.037,grey)
      for(const x of [1.19,4.91]){
        B(s*x,4.943,z,.39,.084,1.89,grey,'metal')
        B(s*x,4.895,z,.32,.031,1.78,0xf8f9ff,'lit')
      }
    }
  }
  // Coloured hanging aisle fins and long wall bays of folded linen,
  // cheap stationery and stacking tubs, grouped together by colour.
  for(const s of side){
    const a=-s*pi/2
    B(s*6.474,1.347,7.5,.733,2.45,9.85,0x9f9e98)
    block(s*6.4,7.5,1.1,9.85)
    for(let k=0;k<5;k++){
      const y=.237+.479*k
      B(s*6.33,y,7.5,.928,.054,9.9,white)
      for(let j=0;j<12;j++){
        const z=3.005+j*.817,c=colours[(j+(k>>1)+(s===1?0:2))%6]
        B(s*6.275,y+.21,z,.71,.348,.75,c,s===1?'cloth':'plain')
        B(s*5.911,y+.21,z,s===1?.036:.07,s===1?.34:.057,s===1?.132:.67,s===1?white:cream)
        if(j%2)B(s*5.853,y,z,.03,.064,.139,gold)
      }
    }
    for(let j=0;j<4;j++)B(s*5.911,1.42,2.61+j*3.26,.076,2.58,.072,grey)
    B(s*6.676,3.343,7.5,.171,1.119,9.76,red)
    L(s*6.578,3.343,7.5,4.62,.54,s===1?'home textiles':'things for the desk',red,white,a)
    // Freestanding gondolas. Towels sit below the display pans.
    const x=s*2.59
    block(x,6.07,1.21,5.55)
    B(x,.246,6.07,1.21,.251,5.55,lintel)
    B(x,.801,6.07,.086,.887,5.37,chalk)
    for(const h of [0,1,2]){
      const y=.384+h*.436
      B(x,y,6.07,1.22,.073,5.55,white)
      for(let j=0;j<7;j++){
        const z=3.815+j*.751
        const c=colours[(h+Math.floor(j/2)+3)%6]
        if(h===2){
          C(x,y+.145,z,.531,.195,.531,carbon,'metal')
          C(x,y+.244,z,.541,.034,.541,rail,'metal')
          C(x,y+.275,z,.487,.031,.487,carbon)
          B(x+s*.385,y+.173,z,.315,.056,.076,carbon)
          B(x-s*.411,y+.18,z,.164,.11,.159,c)
        }else{
          B(x,y+.196,z,1.126,.302,.678,c,'cloth')
          B(x,y+.199,z,1.129,.329,.159,white)
        }
        for(const k of side)B(x+k*.616,y,z,.024,.078,.203,j%3===0?gold:grey)
      }
    }
    B(x,1.042,3.34,1.198,1.44,.07,red)
    L(x,1.445,3.288,1.041,.272,s===1?'pans':'towels',red,white)
    L(x,.895,3.287,.86,.48,s===1?'£6':'£3',red,white)
    for(const k of side)C(x+k*.73,4.042,4.329,.014,1.84,.014,rail,'metal')
    B(x,3.135,4.329,2.231,.71,.127,carbon)
    L(x,3.177,4.253,2.05,.319,s===1?'01   kitchen':'02   bath',carbon,white)
  }
  // The back-to-university table, fitted with cheap mismatched mugs.
  B(0,3.34,12.81,10.25,1.4,.14,red)
  L(0,3.343,12.723,7.68,.79,'first things for your flat',red,white)
  B(0,.551,10.958,4.551,.852,1.36,carbon)
  B(0,.988,10.958,4.652,.123,1.469,cream,'wood')
  B(0,.589,10.26,3.88,.627,.079,red)
  L(0,.589,10.212,3.186,.342,'mugs   •   £1 each',red,white)
  block(0,10.958,4.65,1.47)
  for(let j=0;j<13;j++){
    const x=(j-6)*.322,z=10.552+(j%3)*.161,c=colours[(j*7)%6]
    for(let h=0;h<(j===2||j===8?3:j%2+1);h++){
      const y=1.139+h*.17
      C(x,y,z,.153,.171,.153,c)
      C(x,y+.088,z,.141,.009,.141,white)
      C(x,y+.094,z,.124,.008,.124,0x686469)
      B(x+.128,y,z,.021,.091,.026,c)
      for(const v of side)B(x+.098,y+v*.047,z,.064,.021,.026,c)
    }
  }
  spot(0,9.25,'A mug each','Your flat bought six identical white mugs. There are now five in the sink and one in the bathroom growing a toothbrush. You pick the orange one. For a pound you can settle whose turn it is to wash up.')
  student(4.71,7.28,7491,1.401)
  student(-3.94,5.14,7492,1.651)
  light(0,4.27,3.04,1.24)
  light(0,4.18,9.401,1.33)
}
concourse()
arcade()
tesco()
function floorPlan(ctx){
  // Lobby, arcade and the four open shops. Display windows have no
  // public floor behind them.
  for(const rect of [[-4,0,8,8],[-12,8,64,8],[-12,16,14,7.66],[36,16,8,7.66],[52,5,13,14],[-66,0,54,32]])
    ctx.fillRect(...rect)
}
kitty.mugs=spots.find(o=>o.title==="A mug each")
rooms.academic.push(name)
rooms.add({name,...rooms.worldPoint(b,0,-b.d/2-1.21),yaw:b.yaw,w:132,d:64,door:3.4,
  aliases:['Supermarket','Canley','Tesco','Wilko','Boots','Iceland','Seoul Plaza','Cannon Park'],
  sound:'cafe',spots,lights,blocks,zones,kitty,floorPlan,
  draw(){for(const [fn,...args] of commands)fn(...args)}
})
})()
