// SU South, first floor. This is our interpretation of a working student pub.
// The Graduate, Duck and balcony share the same continuous floor and the same lift.
;(()=>{
'use strict'
const {PI,sin,cos,floor}=Math,H=PI/2,Y=4.62
const {box:B,cyl:C,ball:E,push:T,pop:P,shadow:shade,sign:S}=G
const ink=0x242129,iron=0x383638,wood=0x704333,walnut=0x4d3024,oak=0xab7450,
  brass=0xc9934d,plum=0x55373e,paper=0xf2e9d9,amber=0xec963d,wallpaper=0xdac19f,
  ale=0xb56229,warm=0xffdc99,forest=0x264642,scarlet=0x892f36,slate=0x30434c
const sides=[-1,1]
const seats=[[12.88,34.6],[12.88,39],[19.9,26.5],[19.9,30.9],[19.9,35.3],[19.9,39.7],[15.45,48.22]]
const stools=[[8.06,24.96],[10.38,29.2]]
const benches=[7.36,15.58,23.49]
const questions=[
 ['Which river runs through Jephson Gardens?',['Avon','Leam','Sowe'],1,'That wobble over the bridge is worth a point.'],
 ['Which building houses MS.02?',['Oculus','Mathematical Sciences','Zeeman'],2,'There’s always someone who turns up in the wrong building.'],
 ['If you’re buying a Purple, which fruit gives it the colour?',['Blackcurrant','Blackberry','Grape'],0,'A drop on a white shirt will see you to graduation.'],
 ['Which Coventry club used to be the Colly?',['Neon','Kasbah','Smack'],1,'One point. Do not let the person with the wristband answer twice.'],
 ['What’s the address on a Vialli’s receipt?',['Bath Street','The Parade','Victoria Terrace'],2,'Number 24. There’s still a garlic dip stapled to the receipt.'],
 ['Which of these is a Warwick hall?',['Earlsdon','Sherbourne','Stoneleigh'],1,'If you’ve ever carried a fortnight’s shopping back there, have a sit down.'],
 ['Which Leamington nightclub used to be a cinema?',['Neon','Smack','Kasbah'],0,'The Bath Cinema. Three arches above the doors.'],
 ['Which square does Lady Godiva ride across?',['The Piazza','Broadgate','University Square'],1,'Give the point to whoever remembered the horse.'],
 ['What’s the name of this pub’s Wednesday karaoke night?',['Quackstar','Duck & Cover','Top of the Flocks'],0,'Minus nothing for looking over your shoulder.'],
 ['Which street is Kelsey’s on?',['Regent Street','High Street','Warwick Street'],1,'Numbers 15 to 17. The pool cue was a clue.'],
 ['Which street do you queue on for Smack?',['Tavistock Street','Regent Street','The Parade'],0,'A long time to stand still in a shirt.'],
 ['Where would you find Gourmet Food Kitchen?',['Pool Meadow','Cannon Park','FarGo Village'],2,'Unit 2H. Someone has written it down for Saturday.'],
 ['Which room off the Duck can you book for a social?',['Copper 2','The Graduate','Studio 1'],1,'Try the door by the pictures of ducks.'],
 ['Name the Coventry bus station.',['Whitefields','West Orchards','Pool Meadow'],2,'One point and an argument about the last bus.'],
 ['Which of these sits on the Parade?',['The Benjamin Satchwell','Kelsey’s','Vialli’s'],0,'Somebody’s written “Spoons” in brackets. Accepted.'],
 ['How much did it cost your team to enter Cleverducks?',['£1','£2','£3'],1,'The person who paid would like everyone else to know this.'],
 ['Which SU venue hosts POP!?',['The Copper Rooms','The Dirty Duck','Curiositea'],0,'Wednesday’s wristband can come off now.'],
 ['Which side of the Duck has the outside stairs?',['Library Road','The Piazza','Whitefields'],2,'Useful if you’re carrying a snooker cue.'],
 ['What day of the week is Cleverducks?',['Thursday','Friday','Tuesday'],0,'You’d think we could all do that one.'],
 ['What’s the name of Leamington’s main shopping street?',['The Precinct','The Parade','Broadgate'],1,'Full marks for anyone who remembered the capital P.']
]
function quiz(){
  const s=game,log=s.jobs.ducks??={played:0,best:0}
  const n=log.played++,answers=[]
  // Four fresh sheets before any repeats. Rotate the opening question on return.
  const sheet=Array.from({length:5},(_,i)=>(n%4)*5+(floor(n/4)+i)%5)
  s.save()
  function ask(i,why=''){
    const [title,choices,correct,reply]=questions[sheet[i]]
    const buttons=choices.map((a,k)=>[a,()=>{
      answers.push(k===correct)
      const clue=k===correct?'Right. '+reply:'We wanted '+choices[correct]+'.'
      if(i<4)return ask(i+1,clue)
      const total=answers.filter(Boolean).length
      log.best=Math.max(log.best,total)
      s.save()
      s.ui.card('ducks','THE DIRTY DUCK   /   CLEVERDUCKS',total+' out of five',
        '<p>'+clue+'</p><p>'+(total===5?'Someone at the bar holds the answer sheet up to the light. A perfect round.':total>=3?'Pass the sheet to the next table. Don’t roll it up. They’ve put their chips on the last one.':'The team have crossed out their name. In its place someone has written “House hunting”.')+'</p><p>Best round   '+log.best+' / 5</p>',
        [['Back to the pub'],['Another sheet',quiz]])
    }])
    s.ui.card('ducks','CLEVERDUCKS   /   0'+(i+1)+' OF 05','Local knowledge',
      (why?'<p>'+why+'</p>':'')+'<p><strong>'+title+'</strong></p>',buttons)
  }
  ask(0)
}
function sign(x,y,z,w,h,text,bg=plum,fg=paper,a=0){
  T(x,y,z,a);B(0,0,0,w+.08,h+.08,.05,bg)
  S(0,0,-.03,w,h,text,bg,fg);P()
}
function image(x,y,z,a,colour,k){
  // A flotilla of duck portraits in mismatched charity-shop frames.
  T(x,y,z,a)
  B(0,0,0,1.28,1.1,.08,walnut,'wood')
  B(0,0,-.048,1.168,.992,.036,brass,'metal')
  B(0,0,-.072,1.108,.932,.032,paper)
  B(0,0,-.097,.973,.8,.035,colour)
  T(0,0,-.126,0,0,k*.06)
  const d=k>0?amber:paper
  E(0,-.084,0,.562,.292,.029,d)
  E(-.182,.132,0,.191,.187,.036,d)
  B(-.155,.024,0,.072,.253,.031,d,'plain',0,0,.16)
  B(-.311,.101,0,.143,.045,.035,k>0?paper:amber,'plain',0,0,.14)
  E(-.198,.154,-.017,.032,.032,.019,ink)
  for(let i=0;i<3;i++)B(i*.092-.087,-.253-i*.041,0,.523-i*.121,.011,.014,d)
  P();P()
}
function pint(x,y,z,colour=ale){
  C(x,y+.008,z,.138,.009,.138,paper)
  C(x,y+.091,z,.083,.16,.083,colour,'lacquer')
  C(x,y+.131,z,.093,.078,.093,colour,'lacquer')
  C(x,y+.172,z,.096,.017,.096,warm)
}
function light(x,z,length=1.72){
  const y=4.55-length
  C(x,y+length/2,z,.021,length,.021,ink)
  C(x,y+.033,z,.139,.168,.139,brass,'metal')
  G.cone(x,y-.104,z,.694,.364,.694,forest,'metal')
  C(x,y-.287,z,.679,.025,.679,brass,'metal')
  C(x,y-.305,z,.618,.024,.618,warm,'lit')
  E(x,y-.34,z,.145,.18,.145,warm,'lit')
}
function chair(x,z,a,c){
  T(x,0,z,a)
  for(const i of sides)for(const k of sides)B(i*.191,.228,k*.193,.04,.449,.043,walnut,'wood',0,-.081*k,.082*i)
  B(0,.47,0,.491,.088,.481,c,'cloth')
  for(const k of sides)B(k*.22,.703,.233,.041,.531,.052,wood,'wood',0,-.12)
  B(0,.859,.258,.481,.156,.048,wood,'wood',0,-.12)
  P()
}
function table(x,z,i,small){
  T(x,0,z)
  const r=small?.987:1.392
  shade(0,.026,0,2.63,2.53)
  C(0,.062,0,.713,.091,.713,iron,'metal')
  C(0,.427,0,.156,.665,.156,ink,'metal')
  C(0,.738,0,r-.12,.095,r-.12,walnut,'wood')
  C(0,.791,0,r,.067,r,oak,'wood')
  for(let k=0;k<(small?2:4);k++){
    let a=(small?k*PI:k*H)+.173*i+.09*k
    chair(-sin(a)*(r/2+.218),cos(a)*(r/2+.218),a,i%2?scarlet:forest)
  }
  pint(.211,.832,.066,i%3?ale:0x702141)
  if(i%2)pint(-.269,.832,.188,0x481c34)
  if(i===1&&!small){
    B(-.089,.837,-.188,.228,.009,.304,paper,'plain',-.34)
    B(.044,.851,-.249,.015,.012,.193,amber,'plain',.201)
    for(let k=0;k<6;k++)B(-.096,.844,-.298+k*.041,.11,.003,.006,slate,'plain',-.34)
  }else {
    B(0,.997,-.181,.214,.329,.045,plum,'plain',0,-.055)
    S(0,1.001,-.211,.188,.059,'MENU',plum,paper)
  }
  if(!small&&i%3===2){
    // Last chips, one paper sachet, a scar of ketchup.
    C(-.274,.847,-.154,.318,.023,.318,paper)
    E(-.164,.86,-.186,.056,.01,.073,scarlet)
    for(let k=0;k<5;k++)B(-.31+.011*k,.867+k*.008,-.184+k*.022,.144,.019,.023,0xf4c578,'plain',.883*k)
    B(-.404,.84,.02,.079,.016,.039,scarlet,'plain',.735)
  }
  P()
}
function bar(){
  const rng=G.rand(197629)
  // Local x along the counter, z back into the shelving.
  T(5.195,0,39.85,H)
  B(0,1.96,0,16.39,3.91,.133,walnut,'wood')
  B(0,1.325,-.391,16.04,2.08,.317,forest)
  for(let j=-2;j<=2;j++){
    let x=j*3.05
    B(x,1.767,-.563,2.937,2.851,.092,j===0?plum:ink)
    if(j===0){
      sign(0,2.226,-.696,2.613,.51,'The Dirty Duck')
      sign(0,1.72,-.69,1.978,.223,'WARWICK   /   SU',plum,amber)
      continue
    }
    for(const k of sides)B(x+k*1.443,1.81,-.783,.062,2.68,.44,wood,'wood')
    for(let shelf=0;shelf<3;shelf++){
      const y=1.065+shelf*.562
      B(x,y,-.795,2.905,.06,.435,oak,'wood')
      B(x,y-.039,-1.003,2.951,.03,.035,0xffcf75,'lit')
      for(let i=0;i<10;i++){
        const u=x-1.213+i*.269,h=.153+rng()*.104
        const c=[0x2c6448,0x6e3523,0x975925,0x308a7d][floor(rng()*4)]
        C(u,y+h/2+.032,-.86,.118,h,.118,c,'lacquer')
        C(u,y+h+.104,-.86,.059,.159,.059,c,'lacquer')
        C(u,y+h*.5+.04,-.86,.123,.085,.123,i%3?paper:amber)
      }
    }
  }
  B(0,.588,-3.078,15.94,1.114,.866,wood,'wood')
  B(0,.145,-3.51,15.99,.218,.084,walnut,'wood')
  for(let i=-9;i<=9;i++)B(i*.816,.644,-3.53,.083,.89,.059,walnut,'wood')
  B(0,1.139,-3.086,16.19,.109,1.065,oak,'wood')
  B(0,1.13,-3.629,16.202,.075,.041,brass,'metal')
  B(0,.277,-3.737,15.85,.046,.042,brass,'metal')
  for(let i=-4;i<=4;i++)B(i*1.9,.277,-3.631,.045,.042,.267,brass,'metal')
  for(const s of sides){
    for(let i=0;i<4;i++){
      const x=s*(1.46+i*.383)
      C(x,1.394,-3.267,.071,.38,.071,brass,'metal')
      C(x,1.518,-3.276,.059,.34,.059,ink,'metal',0,.27)
      C(x,1.482,-3.352,.16,.04,.16,[forest,amber,paper,scarlet][i],'plain',0,H)
    }
    B(s*4.58,1.456,-3.14,.668,.38,.081,ink,'plain',0,.24)
    B(s*4.58,1.306,-3.13,.164,.217,.136,iron)
    B(s*4.58,1.29,-3.473,.48,.113,.13,ink)
    S(s*4.58,1.29,-3.545,.41,.087,'£ 3.20',ink,warm)
    pint(s*5.98,1.199,-3.377)
    pint(s*6.28,1.199,-3.314,0x641d38)
    sign(s*6.092,2.863,-1.096,2.152,.297,s<0?'GUEST ALES':'BURGERS',forest,warm)
    B(s*7.65,1.64,-2.04,.168,3.238,2.787,wood,'wood')
  }
  B(0,3.413,-1.89,16.32,.332,3.624,wood,'wood')
  B(0,3.25,-3.696,16.331,.049,.025,0xffcb7f,'lit')
  for(let j=-3;j<=3;j++)lightAtCounter(j*2.2,-2.94)
  function lightAtCounter(x,z){C(x,3.22,z,.221,.062,.221,warm,'lit')}
  P()
}
function terrace(){
  B(15.5,-.012,53.738,20.96,.024,4.494,wood,'wood')
  for(let i=0;i<34;i++)B(15.5,.013,51.54+i*.131,20.922,.017,.121,i%3?oak:0x956845,'wood')
  for(let i=0;i<=16;i++)B(5.22+i*1.282,.576,55.816,.063,1.129,.067,ink,'metal')
  B(15.5,1.147,55.816,20.704,.082,.108,iron,'metal')
  for(let k=0;k<16;k++){
    B(5.86+k*1.282,.539,55.825,1.16,.95,.031,0x607678,'glass')
  }
  for(let x of [5.21,25.84]){
    B(x,1.147,53.684,.108,.082,4.194,iron,'metal')
    for(let i=0;i<5;i++)B(x,.56,51.751+i*.995,.067,1.133,.062,ink,'metal')
  }
  for(let x of benches){
    T(x,.024,53.774)
    shade(0,.006,0,3.48,2.84)
    for(let i=-2;i<=2;i++)B(0,.772,i*.16,2.697,.067,.153,wood,'wood')
    for(const i of sides){
      B(0,.45,i*.835,2.714,.065,.373,oak,'wood')
      B(i*.942,.407,0,.135,.126,1.944,wood,'wood')
      for(const k of sides)B(i*.942,.387,k*.573,.116,.95,.115,wood,'wood',0,k*.593)
    }
    pint(.712,.812,.157)
    if(x===15.58){
      // An abandoned parka over the near edge of the bench.
      B(.09,.512,-.896,.79,.097,.367,forest,'cloth')
      B(.09,.301,-1.059,.769,.433,.084,forest,'cloth')
      B(-.326,.29,-1.099,.187,.472,.128,forest,'cloth',0,0,-.138)
      B(.038,.579,-.851,.221,.021,.119,ink,'metal',-.17)
    }
    P()
  }
}
function windows(){
  // Sliding doors open to two clear routes through the seating to the balcony.
  for(const [x,w] of [[7.25,4.25],[15.75,6.15],[24.1,3.76]]){
    B(x,.446,51.48,w,.892,.16,forest,'wood')
    B(x,.912,51.48,w+.06,.091,.287,oak,'wood')
    B(x,3.621,51.48,w,1.881,.126,wallpaper)
    const n=Math.ceil(w/1.5)
    for(let i=0;i<=n;i++)B(x-w/2+i*w/n,1.831,51.48,.084,1.837,.139,iron,'metal')
    B(x,2.466,51.48,w,.072,.13,iron,'metal')
  }
  for(let x of [11,20.5]){
    B(x,3.647,51.48,3.51,1.845,.183,wallpaper)
    sign(x,2.965,51.33,1.52,.244,'TERRACE',forest)
  }
  // North elevation. Stained panels below the open transoms.
  {
    const z=32.76,d=21.47
    B(25.91,.63,z,.166,1.257,d,wood,'wood')
    B(25.91,3.786,z,.166,1.55,d,wallpaper)
    B(25.785,1.258,z,.226,.108,d,walnut,'wood')
    let n=Math.ceil(d/1.53)
    for(let i=0;i<=n;i++)B(25.888,2.239,z-d/2+i*d/n,.215,2.08,.087,iron,'metal')
    B(25.883,2.631,z,.122,.075,d,ink,'metal')
  }
  B(25.9,3.681,45,.174,1.773,3.05,walnut,'wood')
  sign(25.786,2.954,45,2.324,.335,'WHITEFIELDS   /   EXIT',forest,paper,-H)
  // The snooker club describes a pair of doors by the side entrance.
  // We model the threshold only. No player access to the members' room.
  T(25.898,0,48.99,-H)
  B(0,2.279,0,4.89,4.558,.166,wallpaper)
  B(0,.686,-.101,4.89,1.375,.078,forest,'wood')
  B(0,1.386,-.148,4.89,.105,.135,oak,'wood')
  B(0,1.249,-.178,2.394,2.486,.079,ink)
  for(const i of sides){
    B(i*.541,1.191,-.225,1.058,2.339,.063,wood,'wood')
    B(i*.491,1.647,-.27,.32,.788,.039,brass,'metal')
    B(i*.491,1.647,-.294,.251,.712,.018,0x304750,'glass')
    B(i*.144,1.105,-.277,.138,.586,.035,brass,'metal')
    C(i*.144,1.105,-.344,.034,.361,.034,iron,'metal')
    for(let k of sides)B(i*.144,1.105+k*.161,-.308,.037,.026,.081,iron)
    B(i*.541,.197,-.271,1.031,.263,.026,slate,'metal')
    B(i*.873,2.271,-.273,.248,.072,.055,slate,'metal')
  }
  sign(0,2.799,-.164,2.675,.367,'SNOOKER   /   UPSTAIRS',forest,warm)
  sign(-.61,.962,-.294,.694,.121,'MEMBERS ONLY',ink,paper)
  B(1.37,1.35,-.192,.189,.268,.117,ink)
  B(1.37,1.411,-.263,.071,.019,.024,scarlet,'lit')
  P()
}
function landing(){
  // The exterior simulation takes over at x=26. Match the four-metre
  // landing and stair rails beyond the door to hide the transition.
  const steel=0x42484b
  T(26,0,45)
  B(2,-.149,0,4,.293,8.4,0xb4aa97,'stone')
  for(let i=1;i<=3;i++)B(i,.001,0,.012,.006,8.372,0x776d64)
  for(let i=-3;i<=3;i++)B(2,.002,i,3.996,.006,.012,0x776d64)
  B(.034,.01,0,.105,.017,3.006,steel,'metal')
  for(let i=0;i<22;i++){
    const x=4.15+i*.3,y=-3.35*i/22
    B(x,y-.144,0,.3,.279,8.399,i%3?0xc4bdab:0xbfb7a9,'stone')
    B(x+.135,y-.026,0,.039,.046,8.4,i===0||i===21?paper:steel,'metal')
  }
  for(const side of sides){
    const z=side*4.13
    for(let i=0;i<=3;i++)B(i*4/3,.545,z,.069,1.09,.069,steel,'metal')
    for(let i=1;i<=4;i++)B(4+i*1.65,.545-i*.8375,z,.069,1.09,.069,steel,'metal')
    for(const h of [.15,.59,1.09]){
      B(2,h,z,4,.052,.065,steel,'metal')
      B(7.3,h-1.675,z,Math.hypot(6.6,3.35),.052,.065,steel,'metal',0,0,-Math.atan2(3.35,6.6))
    }
  }
  P()
}
function snug(){
  // Graduate. The club before us has left a note on the projector.
  B(9.13,.012,26.64,7.817,.018,8.87,plum,'cloth')
  B(9.09,1.857,22.236,4.74,2.359,.142,iron)
  B(9.09,1.869,22.327,4.58,2.173,.044,paper)
  sign(9.09,2.17,22.39,2.834,.412,'THE GRADUATE',paper,plum,PI)
  sign(9.09,1.607,22.391,3.14,.328,'SOCIAL  •  7.30 PM',paper,plum,PI)
  B(9,.46,30.627,7.77,.918,.721,forest,'wood')
  B(9,.971,30.627,7.84,.105,.819,oak,'wood')
  B(9,1.128,30.641,.535,.182,.38,slate)
  C(8.86,1.132,30.418,.133,.079,.133,ink,'metal',0,H)
  C(8.86,1.132,30.376,.103,.011,.103,paper,'lit',0,H)
  B(9.12,1.229,30.571,.163,.009,.105,warm,'plain',.26)
  for(let k of sides)pint(9+.934*k,1.028,30.641)
  for(const [x,z] of stools)table(x,z,1,true)
  sign(12.857,2.78,26.8,2.411,.349,'THE DIRTY DUCK   →',forest,paper,-H)
  sign(13.151,2.78,26.8,2.41,.341,'The Graduate',plum,paper,H)
  B(13,3.647,26.8,.151,1.85,2.91,walnut,'wood')
  for(let z of [23.61,29.47])image(13.161,1.896,z,H,plum,1)
  light(9,26.076,1.63)
}
function stage(){
  // Wednesday's Quackstar equipment at the end of the bar.
  T(5.213,0,49.681,H)
  B(0,.109,-1.585,3.222,.213,3.24,walnut,'wood')
  B(0,.226,-1.585,3.217,.039,3.254,ink,'cloth')
  B(0,.192,-3.221,3.223,.026,.023,brass,'metal')
  B(0,1.88,-.057,3.271,3.507,.126,plum,'cloth')
  for(let i=-8;i<=8;i++)C(i*.188,1.833,-.116,.165,3.233,.144,i%2?0x77263e:scarlet,'cloth')
  sign(0,2.782,-.275,2.651,.398,'QUACKSTAR',ink,warm)
  sign(0,2.334,-.273,2.58,.311,'WEDNESDAY   •   KARAOKE',ink,paper)
  for(let k=-6;k<=6;k++)E(k*.213,3.153,-.268,.062,.062,.062,warm,'lit')
  for(let k of sides){
    B(k*1.276,.713,-2.39,.521,.941,.517,ink)
    for(let y of [.548,.948]){
      C(k*1.276,y,-2.653,.398,.05,.398,iron,'metal',0,H)
      C(k*1.276,y,-2.683,.293,.018,.293,ink,'metal',0,H)
      E(k*1.276,y,-2.693,.151,.151,.038,iron)
    }
    C(k*1.276,3.217,-1.526,.211,.314,.211,ink,'metal',0,-.52)
  }
  C(0,.285,-2.461,.491,.071,.491,ink,'metal')
  C(0,.988,-2.461,.027,1.44,.027,iron,'metal')
  C(0,1.74,-2.472,.049,.244,.049,ink,'metal',0,1.157)
  E(0,1.784,-2.591,.083,.096,.102,slate,'metal')
  B(.457,.255,-2.517,.216,.008,.292,paper,'plain',-.271)
  P()
}
function micCheck(){
  // Two fingertip taps, then a trace of feedback.
  const s=game
  for(const t of [0,.237])s.audio?.pulse(270,63,.105,.094,'triangle',t)
  s.audio?.pulse(1120,1170,.273,.018,'sine',.493,0,.061)
  s.say('“Yep. That one works.”',3)
}
function hall(){
  B(15.565,-.14,36.8,20.866,.28,29.593,0x9f704e,'wood')
  B(15.553,4.672,36.796,20.869,.224,29.582,0xe2d4b9)
  B(15.57,.016,39.555,10.641,.017,17.98,0x8a423f,'cloth')
  for(const s of sides){
    B(15.57+s*5.04,.027,39.555,.05,.004,17.91,brass)
    B(15.57,.027,39.555+s*8.747,10.584,.004,.057,brass)
  }
  for(let i=0;i<6;i++){
    B(15.55,4.345,24.091+i*4.921,20.8,.406,.216,walnut,'wood')
    B(15.55,4.13,24.091+i*4.921,20.8,.076,.318,wood,'wood')
  }
  for(let x of [13,19.9,23.9])for(let i=0;i<5;i++)light(x,25.7+i*5.103,1.54+(i%2)*.22)
  for(let j=0;j<4;j++){
    const z=26.46+j*4.44
    B(25.122,.31,z,1.169,.497,3.691,scarlet,'cloth')
    B(25.636,.941,z,.226,1.112,3.691,plum,'cloth')
    for(const s of sides){
      B(24.508,.607,z+s*1.815,2.678,1.17,.108,walnut,'wood')
      B(24.602,.513,z+s*1.732,2.497,.943,.068,plum,'cloth')
    }
    B(23.861,.799,z,1.39,.092,1.818,oak,'wood')
    for(let s of sides)C(23.861,.397,z+s*.582,.114,.742,.114,ink,'metal')
    pint(23.891,.852,z-.422)
    pint(23.662,.852,z+.583,0x63283e)
    chair(22.924,z-.346,-H,forest)
  }
  seats.forEach(([x,z],i)=>table(x,z,i,false))
  // Portraits catch the low hanging lights just inside the glass doors.
  for(let i=0;i<4;i++)image(18.98+1.884*i,1.989,22.214,PI,i%2?forest:plum,i%2?1:-1)
  for(const x of [13.906,18.094])B(x,1.497,22.173,.154,2.973,.241,walnut,'wood')
  B(16,3.777,22.221,4.19,1.558,.17,wallpaper)
  B(16,2.978,22.218,4.32,.13,.238,wood,'wood')
  sign(16,3.317,22.378,3.694,.411,'ATRIUM   /   TERRACE BAR',forest,paper,PI)
  for(const [z,c,name,details] of [[33.1,forest,'CLEVERDUCKS','THU   /   £2 PER TEAM'],[37.5,plum,'KARAOKE','WEDNESDAY'],[42.13,forest,'CASK ALES','AT THE BAR']]){
    T(25.765,3.407,z,-H)
    B(0,0,0,2.162,.714,.061,oak,'wood')
    sign(0,.126,-.061,2.014,.302,name,c,warm)
    sign(0,-.145,-.061,2.014,.197,details,c,paper)
    P()
  }
  B(16,.017,23.143,3.592,.025,1.441,ink,'cloth')
  B(24.618,.017,45,2.093,.026,2.757,ink,'cloth')
  bar();snug();windows();terrace();stage();landing()
}
window.unionInterior.add('duck',({block,wall,spot,zone,lamp,draw,animate})=>{
  // Ground cellar is not a public route.
  block(0,15.5,39,20.99,33.98)
  wall(1,13,23.71,.201,3.414,wallpaper)
  wall(1,13,29.89,.201,3.522,wallpaper)
  wall(1,9.03,31.66,7.97,.209,walnut,'wood')
  block(1,9,30.627,7.84,.83)
  block(1,7.16,39.85,3.998,16.37)
  block(1,6.795,49.681,3.276,3.229)
  block(1,24.31,33.06,3.24,17.02)
  for(const [x,z] of seats)block(1,x,z,2.421,2.421)
  for(const [x,z] of stools)block(1,x,z,1.92,1.92)
  for(const x of benches)block(1,x,53.77,2.743,2.098)
  for(const [x,w] of [[7.25,4.25],[15.75,6.15],[24.1,3.76]])block(1,x,51.48,w,.23)
  for(const [z,d] of [[32.76,21.47],[48.99,4.89]])block(1,25.906,z,.235,d)
  block(1,25.664,48.99,.269,2.399)
  block(1,15.5,55.81,20.72,.15)
  for(const x of [5.21,25.84])block(1,x,53.684,.154,4.22)
  zone(1,9.05,26.84,7.99,9.506,'The Graduate','quiet')
  zone(1,15.5,53.7,21,4.6,'The Duck balcony','pub')
  zone(1,15.5,39,21,34,'The Dirty Duck','pub')
  for(let [x,z,p] of [[8,34,1.68],[8,41,1.83],[14,39.3,1.34],[20.5,28.4,1.42],[21,40,1.55],[15,48,1.49],[9,26,1.01]])lamp(x,Y+2.45,z,p)
  spot(1,14.401,39,'Cleverducks • round four',
    '“Which river runs through Jephson Gardens?” The team have put “Avon”, then “Leam”, then “that bit by the station”. Underneath, in three different hands, “CANAL”.',
    [['Take the pencil',quiz],['Give it to the next table']])
  spot(1,9.61,26.89,'Last one out',
    'There’s a note on the projector. “If the picture turns blue, pull the plug out and count to ten.” On the back, in green biro, “You have to put it back in as well.”')
  spot(1,10.01,36.17,'A half of what’s on',
    'A thumb on each pump clip. One for the person who asked you to pick it and one for the person who said they’d be straight back. It’s been a term.')
  spot(1,15.63,52.337,'Someone’s coat',
    'There’s a phone in the pocket. You walk two steps inside holding it in the air. From right behind you, a voice says, “Did I leave my coat?”')
  spot(1,9.24,49.678,'Quackstar • soundcheck',
    'At the bottom of the request sheet, in capital letters, “WHOEVER’S GOT THE OTHER MIC CAN WE HAVE IT BACK PLEASE”.',
    [['Tap the mic',micCheck],['Leave it for Wednesday']])
  draw(()=>{T(0,Y,0);hall();P()})
  animate(t=>{
    const hour=window.game?.hour??18
    if(hour>1&&hour<10)return
    const evening=hour>=17||hour<1
    const person=(x,z,yaw,seed)=>cast.person({x,y:Y+.017,z,yaw,seed,speed:0,phase:t*.4+seed,rest:1,social:true},1)
    person(7.317,37.932,H,114);person(7.338,43.368,H,77)
    if(evening){
      person(9.784,38.11,-H,27)
      person(11.871,32.31,1.42,153)
      person(12.612,32.701,-1.02,141)
      person(18.234,53.309,2.2,145)
      person(18.866,53.825,-.77,28)
    }
  })
})
})()
