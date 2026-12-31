// Coventry, autumn 2018. The raised room is also the route back from
// the garden. Our stairs are real, the floor layout is interpretive.
// See KASBAH-INSIDE.md for the contemporary sources.
(() => {
'use strict'
const b=atlas.buildings.find(o=>o.name==='Kasbah')
const {box:B,ball:E,cyl:C,sign:L,push:T,pop:P}=G
const {sin,cos,PI,min,max,atan2,hypot}=Math,Q=PI/2,sides=[-1,1]
const ink=0x121121,black=0x0b0911,steel=0x5f6470,iron=0x24262e,silver=0xb9c4ce,
  wine=0x6a1e3a,white=0xf5f2ea,sand=0xecc88a,amber=0xffa940,gold=0xe8ad41,
  red=0xff4450,rose=0xff367b,mint=0x36fad1,blue=0x337aff,violet=0x8a48ff,cyan=0x45dbff
const yard=garden(),H=8.8,top=3.32,stair=6.4,front=4,rear=25.5
const walls=[ // x,z,w,d,base,height,colour
  [-5,5,6,.28,0,H,ink],[5,5,6,.28,0,H,ink],
  [-8,5.6,.27,3.2,0,H,ink],[-8,13.25,.27,5.5,0,H,ink],
  [-8,22.7,.27,7,0,H,ink],[-8,31.8,.27,4.4,0,H,ink],
  [-15.1,34,1.8,.27,0,H,iron],[-.5,34,19,.27,0,H,iron],[14.5,34,3,.27,0,H,iron],
  [9,7.2,2,6.4,0,H,ink],[14.45,7.2,3.1,6.4,0,H,ink],
  [9,28.7,2,6.4,0,H,ink],[14.45,28.7,3.1,6.4,0,H,ink],
  [8.06,17.95,.22,15.1,0,3.32,ink]
]
const cloak=[-4.66,1.53,5.97,2.97],globe=[14.68,13.2,2.58,4.91],
      rock=[-14.85,15.2,2.26,9.38],dj=[0,30.21,8.78,3.62]
const chairs=[16.77,19,21.23,23.46]
const blocks=[
  ...walls.map(a=>a.slice(0,4)),cloak,globe,rock,dj,
  [4.34,1.197,2.68,2.315],[-13.5,1.46,4.94,2.76],[-12.46,25.98,4.34,1.95],
  ...chairs.map(z=>[15.02,z,1.58,1.44]),...yard.blocks
]
for(let s of sides)blocks.push([5.17*s,29.92,1.06,1.84])
function floor(x,z){
  return x<8?.12:.12+3.2*min(1,max(0,(z-front)/stair),max(0,(rear+stair-z)/stair))
}
function sign(x,y,z,w,h,text,fg=white,r=0,bg=ink){
  T(x,y,z,r)
  B(0,0,0,w+.08,h+.08,.056,bg)
  L(0,0,-.033,w,h,text,bg,fg)
  P()
}
function staff(x,y,z,yaw,seed){
  cast.person({x,y,z,yaw,seed,rest:1,social:true,staff:true},1)
}
function stepFlight(r){
  const dir=r?-1:1
  T(11.45,0,r?rear+stair:front,r?PI:0)
  for(let i=0;i<20;i++){
    const y=.12+(i+1)*.16,z=.32*i+.16
    B(0,y*.5,z,2.91,y,.321,iron)
    B(0,y+.002,z-.116,2.87,.009,.046,i%4?silver:amber,i%4?'metal':'lit')
  }
  for(const k of sides){
    for(let h of [.53,.97])B(k*1.31,h+1.79,3.2,.067,.067,7.13,h<.6?iron:gold,'metal',0,-.464)
    for(let i=0;i<6;i++)C(k*1.31,.73+i*.608,.18+i*1.216,.05,.934,.05,gold,'metal')
    for(let i=0;i<7;i++)B(k*1.443,2+i*.49,.23+i,.027,.585,.081,amber,'lit')
  }
  B(0,4.79,.08,2.92,1.77,.211,ink)
  sign(0,4.35,-.095,2.5,.44,'↑   THE GLOBE',sand)
  sign(0,4.95,6.34,2.44,.45,dir===1?'↓   WAY OUT':'↓   GARDEN',sand,PI)
  P()
}
function structure(){
  B(0,.04,17,32,.16,34,0x444157,'metal')
  B(0,H+.09,17.03,32,.18,34.3,ink)
  B(0,H/2,-.091,32,H,.18,0x332039)
  for(const s of sides)B(16.09*s,H/2,17,.18,H,34,0x282033)
  for(const [x,z,w,d,y,h,c] of walls)B(x,y+h/2,z,w,h,d,c)
  B(0,6.51,5,4.1,4.6,.31,ink)
  B(0,3.99,2.498,32,.19,4.996,iron)
  B(-12,4.41,19.5,8,.2,29,ink)
  // Pedestrian openings have clearance under a lintel.
  for(const [x,w] of [[-12.1,4.24],[11,4]]){
    B(x,H/2+1.66,34,w,5.48,.31,ink)
    sign(x,2.99,33.79,w*.81,.433,'GARDEN   ↑',mint)
    sign(x,2.99,34.215,w*.82,.433,x>0?'GLOBE   /   MAIN':'ROCK   /   MAIN',mint,PI)
  }
  for(let z of [8.85,17.6,27.9]){
    B(-8,5.95,z,.315,5.7,3.4,iron)
    for(let s of sides){
      sign(-8+s*.214,3.417,z,2.88,.433,s>0?'ROCK ROOM':'MAIN ROOM',s>0?rose:cyan,s*Q)
      B(-8,1.615,z+s*1.58,.309,3.23,.069,rose,'lit')
    }
  }
  // Raised gallery with a clear view across the main dance floor.
  B(12,1.67,17.95,8,3.3,15.1,iron)
  for(let i=0;i<=12;i++){
    const z=10.65+i*1.216
    B(8.164,3.904,z,.08,1.158,.084,gold,'metal')
    for(let j=0;j<3;j++)B(8.164,3.725,z+j*.405,.038,.811,.037,silver,'metal')
  }
  for(let y of [3.467,4.137,4.466])B(8.153,y,17.95,.124,.084,15.1,gold,'metal')
  B(7.912,3.259,17.95,.052,.074,15.2,amber,'lit')
  for(let i=0;i<7;i++){
    B(7.931,1.65,11.5+i*2.151,.064,2.35,1.908,0x32233c,'cloth')
    B(7.896,.63,11.5+i*2.151,.037,.055,1.903,blue,'lit')
    B(13.142,7.72,11.5+i*2.151,5.3,.088,.066,gold,'lit')
  }
  stepFlight(false);stepFlight(true)
  // Painted foyer, cash desk, cloakroom and a little shop.
  sign(0,3.531,4.802,3.263,.576,'K A S B A H',white)
  sign(0,3.64,5.219,3.37,.451,'WAY OUT   ↓',white,PI,0x096341)
  sign(4.917,2.33,4.806,4.41,.527,'←   GLOBE   /   GARDEN',amber)
  sign(-5.108,2.31,4.806,4.31,.49,'ROCK ROOM   →',rose)
  for(let s of sides){
    B(.62*s,1.408,.078,1.224,2.612,.118,iron)
    B(.62*s,1.786,.143,.901,1.137,.056,0x294a48,'darkglass')
    B(.62*s,1.062,.202,1.108,.113,.098,silver,'metal')
    B(1.95*s,2.196,4.834,.045,3.63,.061,violet,'lit')
    for(let x=0;x<5;x++)B(s*(1.62+x*3),3.876,2.42,1.69,.065,.095,x%2?rose:amber,'lit')
  }
  sign(0,2.985,.162,2.11,.398,'EXIT   ↓',white,PI,0x097146)
  T(4.34,.12,2.331,PI)
  B(0,1.299,1.131,2.68,2.602,2.247,wine,'lacquer')
  B(.29,1.111,-.03,1.91,2.163,.074,iron)
  for(let i=0;i<16;i++)B(.12+i*.069,1.187,-.093+.031*cos(i*2.4),.086,1.98,.078,0xa72850,'cloth')
  C(-.999,1.411,-.077,.279,.12,.279,ink,'metal',0,Q)
  C(-.999,1.411,-.147,.151,.07,.151,cyan,'darkglass',0,Q)
  B(-1,1.056,-.079,.397,.061,.16,black)
  B(-1,.759,-.154,.191,.61,.016,white,'plain',.047,.024)
  for(let j=0;j<3;j++)B(-1,.577+.173*j,-.177,.164,.145,.024,[rose,blue,sand][j])
  sign(0,2.399,-.087,2.297,.329,'ONE COPY EACH',amber)
  P()
  T(-4.66,.12,2.52,PI)
  B(0,.513,0,5.9,1.025,.662,wine,'cloth')
  B(0,1.049,0,5.978,.093,.741,black)
  B(0,1.982,1.91,5.48,.058,.069,silver,'metal')
  for(let i=-12;i<=12;i++){
    const x=i*.21,c=[iron,0x785239,0x284861,0x493944,wine,0xb45a32][(i+12)%6]
    B(x,1.116+.05*cos(i),1.883,.223,1.326+.187*cos(i),.613,c,'cloth',.178)
    C(x,1.797,1.889,.041,.357,.049,silver,'metal')
    B(x,1.746,1.553,.109,.137,.018,white)
  }
  sign(0,2.468,.253,4,.442,'CLOAKROOM',amber)
  staff(.462,0,1.077,0,512)
  P()
  T(-13.5,.12,2.29,PI)
  B(0,.523,0,4.82,1,.681,iron)
  for(let j=0;j<3;j++){
    B(0,1.049+j*.446,1.792,4.8,.043,.46,steel)
    for(let i=0;i<18;i++)B(i*.243-2.045,1.207+j*.446,1.79,.18,.28,.12,[mint,red,white,amber,rose][(i+2*j)%5])
  }
  sign(0,2.646,-.11,3.92,.489,'CORNER SHOP',mint)
  P()
}
function bar(x,y,z,dir,len,c){
  T(x,y,z,dir)
  B(0,.554,.384,len,1.093,.713,iron)
  B(0,1.114,.347,len+.01,.113,.792,black)
  B(0,.891,.013,len,.056,.037,c,'lit')
  B(0,1.444,2.21,len,2.86,.12,black)
  for(let j=0;j<3;j++){
    const y=1.26+j*.541
    B(0,y,2,len,.061,.331,c,'lit')
    for(let i=0;i<len*3;i++){
      const x=i*.305-len*.441,g=[wine,0x498266,0x286ca1,silver][(i+j)%4]
      C(x,y+.201,1.988,.13,.313,.129,g,'metal')
      C(x,y+.398,1.988,.062,.118,.062,g,'metal')
      C(x,y+.215,1.988,.132,.117,.132,sand)
    }
  }
  B(.74,1.377,.354,.418,.359,.125,iron,'metal',0,.244)
  for(let j=0;j<6;j++)C(-1+.204*j,1.25,.289,.113,.192,.113,white,'glass')
  staff(-.39,0,1.25,0,821)
  P()
}
// Thumb forms the armrest. Four gold fingers curl above a padded palm.
function hand(z,index){
  const s=index%2===0?1:-1
  T(15.087,top,z,-Q+.139*s)
  C(0,.193,-.024,.794,.386,.77,0xb07731,'metal')
  E(0,.443,-.039,1.26,.321,1.26,gold,'metal')
  E(0,.855,.276,1.162,1.006,.461,gold,'metal',0,-.195)
  for(let j=0;j<4;j++){
    const x=(j-1.5)*.256*s,h=[.823,1,.889,.623][j],a=(j-1.3)*.163*s
    E(x,1.191,.332,.259,.351,.271,gold,'metal')
    C(x,1.215+h*.454,.376,.235,h,.244,gold,'metal',0,-.071,-a)
    E(x+sin(a)*h*.46,1.191+h*.946,.413,.236,.244,.249,gold,'metal')
    E(x+sin(a)*h*.46,1.197+h*.959,.299,.157,.157,.038,sand,'metal')
  }
  E(.482*s,.676,.027,.408,.577,.474,gold,'metal',0,.51,-.44*s)
  E(.601*s,.843,-.098,.31,.751,.321,gold,'metal',0,.62,-.398*s)
  E(.697*s,1.102,-.284,.275,.264,.27,gold,'metal')
  P()
}
function sideRooms(){
  bar(13.56,top,13.2,-Q,4.85,amber)
  sign(13.807,6.411,13.22,4.13,.51,'THE GLOBE',sand,-Q)
  chairs.forEach(hand)
  for(let z of chairs){
    C(15,6.969,z,.081,3.461,.083,gold,'metal')
    E(15,5.991,z,.361,.361,.361,amber,'lit')
    B(15.885,5.339,z,.093,3.731,1.99,wine,'cloth')
  }
  bar(-13.726,.12,15.2,Q,9.38,rose)
  sign(-13.821,3.103,15.2,4.17,.599,'ROCK ROOM',rose,Q)
  T(-12.46,.12,25.98)
  B(0,.569,0,4.341,1.139,1.927,black)
  for(let i=-8;i<=8;i++)B(i*.246,.539,-.974,.117,.462+.323*cos(i*2.2),.03,rose,'lit')
  staff(0,1.12,.339,0,297)
  P()
  const r=G.rand(1809)
  for(let i=0;i<880;i++){
    // Small mirrored flakes break up the two dark walls.
    const z=5+r()*25,h=.28+3.71*r(),x=z>9.8&&z<20.07?-15.883:-15.937
    B(x,h,z,.05,.04+.109*r(),.064+.09*r(),[silver,sand,rose,violet,steel][i%5],i%11===0?'lit':'metal',0,r())
  }
  for(let i=0;i<11;i++){
    B(-12,4.174,6.488+i*2.14,7.69,.036,.081,i%2?rose:violet,'lit')
    for(let s of sides)B(-12+s*3.867,3.686,6.488+i*2.14,.094,.961,.085,i%2?rose:violet,'lit')
  }
}
function auditorium(){
  // Post-refurb DJ riser and screens. No rear performance stage.
  T(0,.12,30.21)
  B(0,.224,0,8.77,.445,3.602,iron)
  B(0,.941,-1.288,6.181,1.087,.932,black)
  for(let i=-3;i<=3;i++)B(0,.913+i*.126,-1.766,6.031,.033,.026,i%2?blue:cyan,'lit')
  for(let s of sides){
    C(s*1.155,1.545,-1.279,.561,.097,.561,black)
    C(s*1.155,1.604,-1.279,.414,.037,.414,silver,'metal')
    B(s*1.782,1.646,-1.307,.721,.334,.366,iron,'metal',0,.188)
    B(s*2.399,1.653,-1.136,.388,.358,.053,cyan,'lit',0,.279)
  }
  staff(.062,.445,-.301,0,76)
  P()
  for(let s of sides){
    for(let j=0;j<4;j++){
      B(5.17*s,.617+j*.981,29.933,1.069,.946,1.784,black,'cloth')
      C(5.17*s,.617+j*.981,29.01,.726,.115,.729,iron,'metal',0,Q)
      C(5.17*s,.617+j*.981,28.931,.512,.094,.514,black,'metal',0,Q)
      C(5.17*s,.617+j*.981,28.883,.293,.064,.294,steel,'metal',0,Q)
    }
    for(let j=0;j<32;j++){
      const x=s*(4.18+j*.118)
      B(x,4.471,32.544+.13*cos(j*1.743),.194,8.836,.278,wine,'cloth')
    }
    for(let j=0;j<5;j++){
      B(s*(7.535-j*.077),6.543,28.38-j*.018,.092,3.324,.159,iron,'metal')
      B(s*(7.535-j*.077),6.543,28.258-j*.018,.046,3.107,.036,j%2?blue:violet,'lit')
    }
  }
  for(let i=0;i<7;i++){
    const z=6.488+i*3.76
    for(let h of [7.693,8.13])B(0,h,z,16,.094,.115,steel,'metal')
    for(let j=-16;j<=16;j++)B(j*.482,7.911,z,.067,.684,.063,steel,'metal',0,0,j%2?.812:-.812)
    for(let s of sides){
      C(5.77*s,7.533,z,.439,.399,.412,iron,'metal')
      B(5.77*s,7.325,z,.378,.029,.379,i%2?blue:cyan,'lit')
    }
  }
  for(let s of sides){
    const a=s===1?8.223:8.415
    for(let z=8;z<28;z+=3.25){
      B(a*s,6.417,z,.51,1.253,2.744,black)
      for(let i=0;i<5;i++)B((a-.281)*s,6.417,z+.422*(i-2),.085,.941,.067,i%2?blue:violet,'lit',0,-.32)
    }
  }
  B(0,4.621,32.198,9.841,6.22,.244,black)
  sign(0,7.301,32.02,5.547,.731,'K A S B A H',cyan)
  for(let s of sides)B(0,4.601+s*3.079,32.043,9.714,.072,.037,cyan,'lit')
}
const strip=()=>window.game?.jobs?.colly||0
const aired=()=>strip()>=4
const cue=()=>strip()===5
function gallery(t){
  // Three panels of a home-made photo strip projected onto the LED wall.
  for(let j=-1;j<=1;j++){
    T(j*2.96,4.922,32.003,0,0,j*.046*sin(t*.6))
    B(0,0,0,2.767,3.214,.044,white,'lit')
    B(0,.093,-.046,2.532,2.769,.033,[violet,cyan,rose][j+1],'lit')
    const skin=0xd28e66
    const face=cue()?2:j
    // Jo and the orange bobble hat in a sequence of three poses.
    E(0,-1.031,-.083,1.91,.717,.08,0x155c61)
    B(0,-.707,-.11,.382,.514,.057,skin)
    E(0,.061,-.134,1.117,1.392,.078,skin)
    for(let s of sides){
      E(.542*s,.07,-.14,.217,.282,.041,skin)
      E(.494*s,.147,-.151,.16,.664,.039,ink)
      E(.225*s,.081,-.157,.099,face===0?.044:.131,.04,ink)
      B(.219*s,.289,-.171,.193,.051,.021,ink,'plain',0,0,s*.145)
    }
    E(0,.612,-.182,1.41,.813,.023,0xd44316)
    B(0,.446,-.193,1.411,.233,.036,0xf45d18)
    E(0,1.128,-.179,.414,.424,.044,0xf97a21)
    if(face===2)B(0,-.263,-.187,.309,.043,.031,black)
    else if(face===0)E(0,-.247,-.183,.231,.198,.037,black)
    else B(0,-.278,-.18,.357,.096,.033,white,'lit',0,0,.18*face)
    if(face===1){
      E(.773,-.523,-.164,.368,.369,.055,skin)
      for(let s of sides)B(.762+s*.142,-.222,-.192,.105,.547,.041,skin,'plain',0,0,-.414*s)
    }
    P()
  }
}
function lighting(t){
  if(aired())gallery(t)
  else for(let j=0;j<4;j++){
    const R=1.133+.242*j
    for(let i=0;i<24;i++){
      let a=PI*i/12+t*(j%2?.36:-.22)
      B(2.08*R*cos(a),4.693+R*sin(a),31.96-j*.013,.09,.221+.068*sin(a*2+t),.042,
        [cyan,blue,violet,rose][j],'lit',0,0,a)
    }
  }
  for(let j=0;j<7;j++){
    const z=6.491+3.76*j,k=.5+.5*sin(t*.982+j*.834)
    for(let s of sides){
      B(s*2.831,7.401,z,.944+4.11*k,.044,.134,j%2?blue:violet,'lit')
      const X=s*(3.724+1.258*sin(j+t*.758))
      for(let i=0;i<3;i++){
        C(X+i*.317,.129+i*.001,z+.487*sin(t*.748+j)+i*.134,.434,.009,.501,[0x2a3677,0x3b3883,0x284285][i],'lit')
      }
    }
  }
}
const danceSeeds=[]
function pair(x,z,n,y=.12){
  for(let s of sides){
    const dx=.551+.085*sin(n)
    danceSeeds.push([x+dx*s,y,z+.167*cos(n*3)*s,-s*1.568+.441*sin(n*4),n*2+s+1])
  }
}
for(let j=0;j<6;j++)for(let s of sides){
  pair((2.145+.759*cos(j*3.17+s*3.58))*s,9.733+3.172*j+1.295*cos(s+j),31+j*4+s)
  pair((5.374+.916*sin(j*2.05+s))*s,9.98+3.103*j+.591*sin(s+j*.47),51+j*6+s)
}
for(let i=0;i<4;i++)pair(-11.337+.388*sin(i*4.2),9.599+i*3.851,93+i)
for(let i=0;i<3;i++)pair(11.146,13.46+i*4.255,138+i,top)
for(const [x,,z] of danceSeeds)blocks.push([x,z,.341,.318])
function draw(){
  structure();sideRooms();auditorium();yard.draw()
}
function animate(t){
  lighting(t)
  const h=window.game?.hour??23,night=h>=19||h<3
  for(const [x,y,z,a,n] of danceSeeds){
    if(night)rooms.dancer(x,y,z,a,n,t)
    else staff(x,y,z,a,n)
  }
  yard.animate(t)
}
function change(value,msg){
  game.jobs.colly=value
  game.audio?.pulse(1328,370,.114,.058,'noise')
  game.say(msg,5);game.save()
}
const spots=[
  {x:-3.52,z:3.45,title:'One copy each',
   get text(){
     if(strip()===3)return '“That’s both colours. Right. Into the booth across the way. I’ll press the button.”'
     return aired()?'Two copies of the strip are drying on the counter. In the middle frame you can see right up your own nose.':'“Photo booth’s broken. Someone’s used the last two test prints as drinks mats. One in the Rock room, one upstairs, by the gold hands. Bring me both and I can line the colours back up.”'
   },
   get actions(){
     if(strip()===3||aired())return [
       ['Pull a face',()=>change(4,'A flash behind the curtain. “Have a look at the big screen.”')],
       ['Keep a straight face',()=>change(5,'“I said keep still.” Your face is twelve feet tall in the main room.')],
       ['No thanks']]
     return [['Check the test prints  ·  '+((strip()&1)+(strip()>>1))+' / 2',()=>game.say(strip()===2?'Rock room  ·  by the till':'The Globe  ·  by the gold hands',4)],['Leave it']]
   }},
  {x:-13.137,z:14.317,title:'Under the till',
   get text(){return strip()&1||aired()?'A sticky circle on the bar. Whichever way you turn your wristband, the sticky bit finds the hair on your arm.':'A square of photographic paper under a plastic cup. The test image is a banana in three shades of blue.'},
   get actions(){return strip()&1||aired()?[['Back to the floor']]:[['Dry it on your sleeve',()=>change(strip()|1,strip()===2?'Back to the cloakroom':'One blue print  ·  look for the gold hands upstairs')],['Put it down']]}},
  {x:13.714,z:19.11,title:'A show of hands',
   get text(){return strip()&2||aired()?'“How many people do you reckon have put FIVE STARS on the review just so they can point at the chair?”':'There’s a photograph in the crease between two gold fingers. A pink banana. A staff pass on a lanyard. A smudge of lip gloss.'},
   get actions(){return strip()&2||aired()?[['Leave it']]:[['Slip out the print',()=>change(strip()|2,strip()===1?'Back to the cloakroom':'One pink print  ·  try the Rock room till')],['Leave it']]}},
  {x:4.54,z:2.937,title:'Out of order',
   get text(){return aired()?'YOUR PHOTOS ARE READY. The curtain is open and a queue has formed.':'A permanent marker has gone straight through the paper into the paint. “PLEASE ASK AT CLOAKROOM.”'}},
  {x:0,z:27.302,title:'At the barrier',
   get text(){return aired()?'It was meant to be passport size. Your bobble hat, in particular, has done very well out of the enlargement.':'A camera feed is taped to the mixer. The cable disappears over the rail, round the booth and back to the cloakroom. The little red light is on.'}},
  ...yard.spots
]
const gate=rooms.worldPoint(b,0,-b.d/2-.35)
rooms.add({name:'Kasbah',aliases:['The Kasbah','Colly','The Colly','Colosseum','Primrose Hill Street','Bubbleluv','Rock room','The Globe'],
  ...gate,yaw:b.yaw,w:32,d:48,sound:'club',floor,draw,animate,blocks,spots,
  lights:[[0,3.3,3,1.118],[-4,2.4,3,.916],[2.48,3.098,12,-5.419],[-3.36,3.27,19,-6.979],[3.58,3.18,26.25,-6.89],
    [-11.4,2.781,14,-3.118],[12.87,5.994,19.56,1.419],[11.3,5.711,10.802,.682],[11.41,5.044,27.981,.769],
    ...yard.lights],
  zones:[...yard.zones,...[10,18,26].flatMap(z=>[
    {x:-12,z,r:5.464,name:'Rock room',sound:'club'},{x:12,z,r:5.464,name:'The Globe',sound:'club'}]),
    {x:0,z:19,r:11.74,name:'Main room',sound:'club'}]
})
rooms.gates.find(g=>g.name==='Kasbah').pin.kind='club'
// Kasbah garden. Its lit roof, long bar, tables and grill are contemporary
// details. The exact pitch and arrangement are an interpretation.
function garden(){
  const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L,shadow:H}=G
  const {sin,cos,atan2,hypot,PI}=Math, sides=[-1,1]
  const iron=0x22212b,pine=0x2c6262,cream=0xfff5da,wood=0xac6843,oak=0x693b2d,
    lemon=0xffcc67,ale=0xdf872a,ruby=0xc22931,blue=0x2b8897,slate=0x3c414d,
    steel=0xa09a96,red=0xd13b21,white=0xfff7e5
  const lights=[[-7,2.6,44.71,1.24],[10.4,2.31,43.63,1.22],[0,3.4,39.2,1.13]]
  const zones=[-10.5,0,10.5].map(x=>({x,z:41.72,r:8.55,name:'Kasbah garden',sound:'pub'}))
  const posts=[-15.9,-8,0,8,15.9]
  const tables=[[-11.8,39.47,.23],[-5,40,-.15],[.4,37.43,.09],[5.9,40,.23],[13.29,39.1,-.09],[3.44,45.91,-.06]]
  const groups=[[-10,42.27,2.76],[-9.13,42.68,-2.04],[-5.35,39,2.94],[-4.53,38.65,-2.29],
    [2.14,40,.97],[3.07,39.54,-.9],[3.44,40.49,-1.81],[8.42,43.53,2.36],[9.12,43.56,-2.27],
    [12.18,37.73,1.8],[13.07,37.84,-1.7],[2.65,44.83,2.78],[4.2,46.95,-.51]]
  const blocks=[[-7.64,46.48,14.67,3.11],[11.55,46.3,8.55,3.54],
    ...posts.map(x=>[x,38.4,.22,.22]),...tables.map(([x,z,r])=>[x,z,2.23,1.68,r]),
    ...groups.map(([x,z])=>[x,z,.42,.38]),
    ...sides.flatMap(k=>[[3.61+k*2.14,45.8,.179,4.32],[3.61+k*1.86,45.41,.706,2.39]]),
    ...[1.41,5.8].map(x=>[x,47.45,1.24,1.08])]
  function order(onion){
    game.jobs.kasbahBurger=onion?2:1
    game.audio?.pulse(600,112,.26,.052,'noise')
    game.say(onion?'Extra napkin. Mind your sleeves.':'Plain. A couple of chips fall in by accident.',3)
    game.save?.()
  }
  const spots=[{x:11,z:43.5,title:'Onions?',
    text:'The cook pushes a little wooden fork into the roll. “Sorry, love, you’ll have to shout. I’ve had my head next to that extractor since nine.”',
    actions:[['Loads, please',()=>order(true)],['Just the burger',()=>order(false)],['I’m waiting for someone']]}]
  function patio(){
    B(0,.036,41,32,.168,14,0x716468,'paving')
    for(const s of sides){
      B(s*16.086,1.964,41.12,.18,3.91,13.94,0x834940,'brick')
      for(let z=34.63;z<48;z+=1.24)B(s*15.91,1.102,z,.16,1.984,.103,oak,'wood')
      B(s*15.936,.902,41.11,.055,1.57,13.8,wood,'wood')
      B(s*15.86,1.77,41.12,.19,.13,13.8,pine)
    }
    B(0,2.36,48.1,32,4.72,.2,0x814838,'brick')
    for(const x of posts){
      B(x,1.97,38.4,.15,3.72,.15,slate,'metal')
      B(x,.251,38.4,.25,.263,.25,iron)
      B(x,4.198,43.2,.163,.195,9.83,slate,'metal',0,-.084)
      for(const s of sides)if(Math.abs(x+s)<16)
        B(x+s*.471,3.34,38.4,1.43,.097,.097,slate,'metal',0,0,s*.76)
    }
    B(0,3.82,38.4,32,.23,.19,iron)
    B(0,4.365,43.14,32,.072,9.82,0x55515a,'metal',0,-.084)
    for(let u=-15.48;u<16;u+=.52)B(u,4.29,43.12,.046,.103,9.84,slate,'metal',0,-.084)
    for(let i=-3;i<=3;i++){
      const x=4*i,z=i%2?41.43:39.88
      for(const s of sides)C(x+s*.576,3.679,z,.03,.898,.03,steel,'metal')
      B(x,3.252,z,1.67,.21,.524,iron,'metal')
      B(x,3.128,z,1.482,.036,.454,red,'lit')
      for(let k=0;k<3;k++)C(x,3.098,z-.14+.14*k,.031,1.38,.031,lemon,'lit',0,0,PI/2)
      for(let j=-6;j<=6;j++)B(x+.114*j,3.071,z,.016,.017,.46,iron)
    }
    // Swept strings of bulbs over the open section between the doors and canopy.
    for(const z of [35.28,37.8,42.95])for(let k=0;k<4;k++)for(let j=0;j<12;j++){
      const a=posts[k],l=(posts[k+1]-a)/12,x=a+j*l
      const h=u=>3.77-.622*sin(PI*u/12),dy=h(j+1)-h(j)
      B(x+l*.5,h(j)+dy*.5,z,hypot(l,dy)+.007,.022,.022,iron,'plain',0,0,atan2(dy,l))
      C(x,h(j)-.06,z,.06,.127,.06,iron)
      E(x,h(j)-.174,z,.122,.15,.122,j%5?lemon:0xef614b,'lit')
    }
    for(const x of [1.41,5.8]){
      B(x,.451,47.45,1.25,.665,1.073,wood,'wood')
      B(x,.787,47.45,1.295,.108,1.121,pine)
      for(let j=0;j<24;j++)E(x+.281*sin(j),1.183+j%4*.091,47.45+.291*cos(j),.203,1.3,.163,
        [0x507353,0x668144,0x345744][j%3],'leaf',j*3,.35+.185*(j%3))
    }
    // Recessed garden booth with a slatted screen.
    B(3.61,3.21,45.77,4.62,.234,4.36,oak,'wood')
    B(3.61,3.17,43.595,4.48,.291,.109,pine)
    L(3.61,3.168,43.526,2.11,.227,'PRIVATE CABIN',pine,cream)
    for(const s of sides){
      const x=3.61+s*2.14
      B(x,1.687,43.716,.165,3.18,.165,oak,'wood')
      for(let j=0;j<15;j++)B(x,.26+.177*j,45.806,.122,.137,4.26,wood,'wood')
      B(x-s*.278,.313,45.412,.66,.392,2.331,oak,'wood')
      B(x-s*.278,.565,45.412,.66,.167,2.368,pine,'cloth')
      B(x-s*.099,.977,45.412,.189,.777,2.364,pine,'cloth',0,0,-s*.107)
      C(x-s*.121,2.389,43.525,.096,.371,.096,lemon,'lit')
      C(x-s*.121,2.578,43.525,.191,.048,.191,iron)
      C(x-s*.121,2.197,43.525,.191,.048,.191,iron)
      C(x-s*.121,2.848,43.525,.028,.534,.028,iron)
    }
    for(let j=0;j<5;j++)B(3.61,1.471+j*.211,47.864,4.2,.191,.058,wood,'wood')
    L(3.62,2.43,47.809,3.86,.56,'K A S B A H',pine,lemon)
  }
  function trestle(x,z,r,i){
    T(x,.12,z,r)
    H(0,.01,0,2.6,2.15)
    for(const s of sides){
      for(const k of sides){
        B(s*.833,.352,k*.35,.092,.88,.109,oak,'wood',0,-k*.671)
        B(s*.832,.3,k*.59,.095,.61,.11,oak,'wood',0,-k*.38)
        B(s*.832,.376,k*.47,.107,.127,.69,wood,'wood')
        B(0,.455,k*(.62+s*.07),2.21,.064,.133,wood,'wood')
      }
      B(s*.83,.687,0,.127,.139,.689,oak,'wood')
    }
    for(let j=-2;j<=2;j++)B(0,.755,.141*j,2.226,.067,.136,wood,'wood')
    C(0,.817,0,.185,.056,.185,slate,'metal')
    for(let j=0;j<i%3+1;j++){
      const xx=.433*(j%2?1:-1)+.173*j
      C(xx,.879,.084,.086,.177,.086,cream,'glass')
      C(xx,.856,.084,.091,.13,.091,j%2?ale:0x6f3521)
    }
    P()
  }
  function counter(x,z,w,colour,title){
    T(x,.12,z)
    B(0,.504,.07,w,1.01,.84,colour,'wood')
    for(let u=-w*.5+.102;u<w*.5;u+=.207)B(u,.53,-.337,.027,1.05,.074,oak,'wood')
    B(0,1.027,.04,w+.064,.117,.997,steel,'metal')
    B(0,.913,-.39,w,.064,.056,lemon,'lit')
    for(const s of sides)B(s*(w*.5-.072),1.65,1.37,.14,3.3,3.18,colour,'wood')
    B(0,2.864,.064,w+.163,.78,.461,colour,'wood')
    L(0,2.852,-.18,5.256,.487,title,colour,cream)
    for(let i=0;i<2;i++){
      B(0,2.452+i*.826,.039,w+.175,.069,.555,iron)
      B(0,2.477+i*.766,-.25,w,.025,.035,i?lemon:cream,'lit')
    }
    for(let j=1;j<=6;j++)B(w*(j-3.5)/7,2.404,.022,.416,.024,.203,white,'lit')
    P()
  }
  function bar(){
    counter(-7.64,45.34,14.6,pine,'T H E    G A R D E N    B A R')
    B(-7.64,1.351,47.824,14.47,2.42,.309,iron)
    for(const y of [1.158,1.795]){
      B(-7.64,y,47.571,14.571,.083,.336,wood,'wood')
      B(-7.64,y+.046,47.677,14.4,.098,.043,0x6bd9cd,'lit')
      for(let j=0;j<49;j++){
        const x=-14.365+.28*j,c=[ruby,ale,steel,0x3e6443,blue][(j+Math.floor(y*8))%5]
        C(x,y+.197,47.551,.121,.314,.123,c,'metal')
        C(x,y+.382,47.551,.051,.161,.051,c)
        C(x,y+.204,47.551,.127,.12,.127,j%4?cream:lemon)
      }
    }
    for(const x of [-12,-7.62,-3]){
      for(const s of sides)C(x+s*.43,1.459,45.328,.068,.538,.068,steel,'metal')
      C(x,1.734,45.328,.149,1.22,.149,steel,'metal',0,0,PI/2)
      for(let j=0;j<4;j++){
        const a=x+(j-1.5)*.263
        C(a,1.734,45.199,.211,.135,.211,iron,'metal',0,PI/2)
        C(a,1.734,45.115,.173,.041,.173,[pine,lemon,red,cream][j],'lit',0,PI/2)
        C(a,1.499,45.421,.037,.224,.037,steel,'metal')
      }
      B(x+1.313,1.41,45.195,.434,.312,.085,iron,'metal',0,-.295)
      for(let j=0;j<3;j++)C(x-1.06-j*.128,1.317,45.038,.1,.223,.1,cream,'glass')
    }
  }
  function grill(){
    counter(11.55,44.99,8.47,ruby,'K A S B A H    B B Q')
    B(11.55,1.048,47.209,8.21,1.828,1.218,steel,'metal')
    B(11.55,2.651,47.165,8.16,.388,1.213,slate,'metal')
    for(let j=0;j<3;j++){
      B(9.28+j*2.24,2.16,46.542,2.21,.57,.073,iron)
      L(9.28+j*2.24,2.16,46.497,2.017,.307,['BURGER','HOT DOG','CHIPS'][j],iron,cream)
    }
    for(let x of [8.16,8.49,13.764,14.06]){
      C(x,1.333,44.772,.108,.253,.108,x%1<.41?red:lemon)
      G.cone(x,1.501,44.772,.091,.088,.091,white)
    }
    B(10,1.224,45.111,2.02,.105,.656,iron,'metal')
    B(10,1.281,45.111,1.938,.022,.55,0xaa3620,'lit')
    for(let j=0;j<44;j++)B(9.045+j*.044,1.298,45.11,.026,.031,.594,iron,'metal')
    for(let j=0;j<6;j++){
      const x=9.27+j*.288
      C(x,1.341,45.117,.218,.062,.218,0x6d351f)
      for(let k=-1;k<=1;k++)B(x+k*.041,1.373,45.12,.013,.006,.148,0x33201a)
    }
    B(14.93,1.359,45.164,.617,.345,.49,steel,'metal')
    B(14.93,1.564,45.139,.501,.212,.37,iron,'metal',0,-.157)
    for(let i=0;i<4;i++)B(12.537,1.227+i*.072,45.112,.376,.067,.282,cream)
  }
  function draw(){
    patio();bar();grill()
    tables.forEach(([x,z,r],i)=>trestle(x,z,r,i))
  }
  function animate(t){
    const h=window.game?.hour??23, active=h>=19||h<3
    function person(x,z,yaw,seed){
      cast.person({x,z,yaw,y:.128,seed,rest:1,social:true},1)
    }
    person(11.5,45.966,.337,1748)
    person(-6.14,46.227,-.253,1094)
    if(active)person(-11.483,46.266,.22,2255)
    groups.forEach(([x,z,r],i)=>{if(active||i<2)person(x,z,r,124+i*19)})
    for(let i=0;i<9;i++){
      const u=9.16+i*.211,v=45.111+.189*sin(7*i)
      E(u,1.303,v,.028,.014+.033*(1+sin(t*9.23+i*3.14)),.028,ale,'lit')
    }
    const food=window.game?.jobs?.kasbahBurger
    if(!food)return
    T(11.357,1.208,44.766,-.23)
    B(0,.023,0,.418,.042,.308,cream)
    B(0,.202,.17,.418,.312,.026,cream,'plain',0,.211)
    C(0,.081,0,.223,.072,.223,ale)
    C(0,.133,0,.231,.053,.231,oak)
    if(food===2)for(let i=0;i<6;i++)
      E(.061*sin(i),.176,.073*cos(i),.094,.041,.033,lemon,'plain',i)
    else for(let i=0;i<3;i++)B(-.148,.064+i*.025,.026,.028,.026,.164,lemon,'plain',.296*i)
    E(0,.22,0,.239,.139,.239,ale)
    C(.044,.341,0,.011,.194,.011,cream,'wood',0,0,.105)
    P()
  }
  return {draw,animate,blocks,spots,lights,zones}
}

})()
