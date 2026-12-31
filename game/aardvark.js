// The Aardvark · 2 The Butts. Notes on the references and infill in AARDVARK.md.
// A visit starts a fresh sheet. Only the best finished score follows a save.
;(()=>{
'use strict'
const {box:B,cyl:C,ball:E,sign:L,push:T,pop:P,shadow:shade}=G
const {PI,cos,sin,hypot,abs,max,min,floor}=Math,H=PI/2,both=[-1,1]
const green=0x163b36,fir=0x22514a,teal=0x217771,ink=0x202333,black=0x19171a,
      gold=0xe0b562,amber=0xa65c23,honey=0xe5ab47,walnut=0x58312a,oak=0xa25c37,
      wood=0x723f2a,beech=0xc3834f,copper=0xb96137,paper=0xfff7e6,plaster=0xe6d8bb,
      steel=0xb1b5bb,wine=0x7a2536,red=0xc03032,orange=0xf27727,bulb=0xffdc9e

// Each position has three editions. Rotate both the town order and the
// possible answers on a rematch. The first answer in the source is correct.
const sections=['On the receipt','No vowels left','Spot the fib']
const places=['Leamington','Campus','Coventry']
const questions=[
  [
    [
      ['Our receipt says “24 Victoria Terrace”. Whose chips have gone cold?','Vialli’s','Spicy Bites','Sicilian Pizza','Vialli’s. Across from All Saints. We asked them to put our names on the bags. Nobody thought to remember their bag.'],
      ['Outside the Pump Rooms, what flows under the bridge?','The Leam','The Avon','The Grand Union Canal','The Leam. The canal is further south. A shopping trolley is neither a river nor an acceptable tie-breaker.'],
      ['The red Nissan needs another go at the ignition. Which model is it?','Pixo','Micra','Note','The Pixo. The mechanic says it started first time. Obviously.']
    ],
    [
      ['A tea shop in the Students’ Union has a pun above its door. What does it say?','Curiositea','Thirst Class','Disserta-tea','Curiositea. Our other two names are available for your enterprise module.'],
      ['MS.01 and MS.02 are lecture theatres in which building?','Zeeman Building','The Oculus','The Library','Zeeman. Someone should tell the half of the seminar currently sitting in the Oculus.'],
      ['Pick up milk at the shopping centre just east of campus. Where are you going?','Cannon Park','Royal Priors','The Precinct','Cannon Park. Milk acquired. The person who sent you out has gone home for the weekend.']
    ],
    [
      ['Where did someone book us for a gig in a former technical college?','The Albany Theatre','Kasbah','Coventry Cathedral','The Albany Theatre. The text said “just round the corner”. For once it was.'],
      ['Which village is hiding the Gourmet Food Kitchen?','FarGo Village','Canley','Earlsdon','FarGo Village. The food critic on our team wrote “gone” and handed the empty plate back.'],
      ['A coaster says Hen and Chickens, then Fowl and Firkin. What is the pub called now?','The Aardvark','The Dirty Duck','The Albany','The Aardvark. There’s another one of those mats by the sofa.']
    ]
  ],
  [
    [
      ['<b>JPHSN GRDNS</b> · You can see the glasshouse.','Jephson Gardens','Victoria Park','Christchurch Gardens','Jephson Gardens. A tropical lunch break on a wet afternoon.'],
      ['<b>KLSY’S</b> · There are coins on the pool table.','Kelsey’s','Shades','Smack','Kelsey’s. The greatest threat to an early night is someone saying “best of three”.'],
      ['<b>BTH STRT</b> · Which road takes you into Old Town?','Bath Street','Tachbrook Road','Regent Street','Bath Street. The flat chat now says “I said Bath STREET, not the bathroom.”']
    ],
    [
      ['<b>TH CPPR RMS</b> · Where did the Union put the dance floor?','The Copper Rooms','The Dirty Duck','The Piazza','The Copper Rooms. It is legal to go home before they switch the lights on.'],
      ['<b>SHRBRN</b> · The parcel has gone to the wrong hall.','Sherbourne','Bluebell','Lakeside','Sherbourne. The parcel was two pairs of socks. We have walked the first pair through collecting them.'],
      ['<b>TH CLS</b> · A lecture theatre under an undulating roof.','The Oculus','Senate House','Rootes Building','The Oculus. It took three lectures to work out where the room was and four to realise it was the wrong module.']
    ],
    [
      ['<b>PL MDW</b> · Meet me at the bus station.','Pool Meadow','Broadgate','Canley','Pool Meadow. A promising name for a picnic, a less promising location.'],
      ['<b>KSBH</b> · Someone has printed it on a wristband.','Kasbah','Neon','Smack','Kasbah. Whoever took the group photo also took their own thumb.'],
      ['<b>TH PRCNCT</b> · Where have we gone shopping?','The Precinct','FarGo Village','Earlsdon','The Precinct. Your last tenner has gone on an umbrella and some chips.']
    ]
  ],
  [
    [
      ['The team have drawn three arrows on a napkin. Which label is wrong?','Smack is in Coventry','The Jet is in South Leam','A church faces Vialli’s','Smack is in Leamington. The map was drawn upside down, which explains a lot.'],
      ['Which line on the flat advert is false?','Jephson Gardens is a pub','The Parade has shops','There is a station in Leam','Jephson Gardens is a park. The advert’s “private garden” was doing a lot of work.'],
      ['One line in the advert for the red Nissan needs deleting. Which?','It has six wheels','It is red','It is a Pixo','Four wheels. If you count the steering wheel and a spare we will go to the adjudicator.']
    ],
    [
      ['Two lecture notes and a lie. Pick the lie.','Sherbourne is a nightclub','Rootes has a grocery store','There is a pond by Maths','Sherbourne is a hall of residence. The kitchen at 1 am is a separate matter.'],
      ['Which bit of the campus tour did we make up?','The Piazza is a library','Westwood is a campus','Bluebell is a hall','The Piazza is an open square. Both it and the Library have witnessed some extraordinary silences.'],
      ['The freshers have been given three directions. Which one needs correcting?','Buy milk in the Copper Rooms','Go to the Library for books','Try the Dirty Duck for lunch','The Copper Rooms are a dance venue. For milk, try the grocery store at Rootes.']
    ],
    [
      ['One of these things isn’t in the room. Which one?','A bowling alley','A football table','Three pool tables','You’re looking for a bowling alley. Those are pool balls. Please stop.'],
      ['Which review of our pub is pulling your leg?','The bar is on a boat','The bar has six pumps','You can see a projector','A horseshoe bar, six pumps and a screen. No boat. We checked the cellar twice.'],
      ['One caption on the cathedral photos is wrong. Which one?','The ruins have a new roof','Two cathedrals, side by side','A spire survived','The old cathedral is open to the sky. You can walk next door to the new one.']
    ]
  ]
]
let sheet=null,edition=0,kick=-100
function begin(){
  const order=edition++,rand=G.rand(8028+order*17),deck=[]
  for(let round=0;round<3;round++)for(let i=0;i<3;i++){
    const town=(i+round+order)%3
    const list=questions[round][town]
    const [prompt,answer,b,c,note]=list[order%list.length]
    const options=[answer,b,c]
    for(let k=2;k>0;k--){
      const j=floor(rand()*(k+1))
      ;[options[k],options[j]]=[options[j],options[k]]
    }
    deck.push({round,town,prompt,answer,note,options})
  }
  sheet={deck,i:0,score:0,assist:-1}
  ask()
}
function heading(q){
  return 'The Aardvark  /  '+places[q.town]+'  /  '+(sheet.i+1)+' of 9'
}
function ask(){
  const p=sheet,q=p.deck[p.i]
  const hinted=p.assist===p.i
  const options=q.options.map(name=>[name,()=>mark(name)])
  if(p.assist===-1)options.push(['Ask your flatmate  ·  once',()=>{
    p.assist=p.i
    const crossed=q.options.findIndex(n=>n!==q.answer)
    q.options.splice(crossed,1)
    ask()
  }])
  game.ui.card('souvenir',heading(q),sections[q.round],
    '<p>'+q.prompt+'</p><p>'+(hinted?'“It’s definitely one of those two.”<br>':'')+
    '<b>Group Project  ·  '+p.score+' / 9</b></p>',options)
}
function mark(name){
  const p=sheet,q=p.deck[p.i],right=q.answer===name,kicker=heading(q)
  if(right)p.score++
  p.i++
  if(p.i===9){
    game.jobs.aardvark=max(p.score,game.jobs.aardvark??0)
    game.save?.()
  }
  const complete=p.i===9,round=p.i%3===0
  const actions=[[complete?'Read the results':round?'Next round':'Next question',complete?results:ask]]
  const label=(right?'A point':'No point')+'  ·  '+p.score+' / '+p.i
  game.ui.card('souvenir',kicker,label,'<p>'+q.note+'</p>'+
    (round&&!complete?'<p>Table four have '+(p.i===3?2:4)+' so far. Your flatmate has eaten '+p.i+' chips.</p>':''),actions)
}
function results(){
  const n=sheet.score
  const line=n===9?'Full marks. The landlord puts a gilt beer mat on the bar. Your flatmate adds “joint first” to their CV.':
    n>6?'Group Project win by '+(n-6)+'. Table four demand a recount. Your flatmate offers to count the remaining chips.':
    n===6?'A draw with table four. A tie-breaker on the number of chips left ends in a second draw.':
    'Table four win with six. Your flatmate has a plan for next time. “Get two portions.”'
  const actions=[['File the sheet',()=>{sheet=null}],['Play another sheet',begin]]
  const pass=n>6&&!game.jobs.run&&atlas.pois.find(p=>p.name==='The Albany Theatre')
  if(pass)actions.push(['Mark the Albany Theatre',()=>{
    sheet=null
    game.navigate(pass)
    game.save?.()
    game.say('The Albany Theatre  ·  Look for the cue desk behind the stalls.',4)
  }])
  game.ui.card('souvenir','The Aardvark  /  Last orders','Group Project  ·  '+n+' / 9',
    '<p>'+line+'</p><p>Best sheet <b>'+game.jobs.aardvark+' / 9</b></p>'+
    (pass?'<p>On the back of the sheet a student company have pencilled an address. They need someone to run a rehearsal.</p>':''),actions)
}
const quiz={
  x:0,z:4.23,radius:1.97,visibleRadius:7.2,title:'Pub quiz',
  get text(){
    const best=window.game?.jobs?.aardvark
    if(sheet)return 'Your sheet is still here under a pint. '+sheet.i+' answered. '+sheet.score+' correct.'
    return 'Your team is called Group Project. You’ve found a table and your flatmate’s eaten your chips.</p><p>Three rounds, nine questions. Beat table four’s <b>six</b>. Ask your flatmate once to cross out a wrong answer. Come back with F if you close the sheet. Leaving the pub ends the run.'+
      (best!=null?'</p><p>Best sheet <b>'+best+' / 9</b>.':'')
  },
  get actions(){
    if(sheet)return [[sheet.i===9?'Read the results':'Resume the sheet',sheet.i===9?results:ask],
      ['Tear up the sheet',()=>{sheet=null}],['Hold that thought']]
    return [['Borrow the pen',begin],['Have a look round']]
  }
}
const spots=[
  quiz,
  {x:5.424,z:4.49,radius:1.8,visibleRadius:3.27,title:'The stuck ball',
    text:'Eleven a side. All twenty-two of them have been waiting for somebody to give the table a thump.',
    actions:[['Free the ball',()=>{kick=game.time;game.audio?.pulse(426,38,.127,.152,'noise')
      game.audio?.pulse(1252,536,.126,.123,'noise',.391);game.say('It’s gone in off the keeper. Nobody celebrates.',2.5)}],['Leave it']]},
  {x:5.351,z:7.421,radius:1.773,visibleRadius:3.42,title:'Three pub names',
    text:'Somebody has copied the old names onto a beer mat. Hen and Chickens. Fowl and Firkin. The Aardvark. Underneath in another hand, “Chicken, chips and a pint. Please.”'},
  {x:-4.75,z:10.819,radius:1.894,visibleRadius:3.53,title:'Next on the table',
    text:'Six coins on the rail. A list on the chalkboard. The first line says “winner stays on”. The next five all say “me”. A note at the bottom says there’s a game at Kelsey’s in Leam.'}
]

// Joinery and small turned fittings. A single profile serves all six
// hand pulls. Rounded seats and pint glasses use the same construction.
function turned(name,path,n=12){
  const mesh=[]
  function pt(i,j){
    const [r,y]=path[j],a=i*PI*2/n
    const u=path[max(j-1,0)],v=path[min(path.length-1,j+1)]
    const ny=u[0]-v[0],nr=v[1]-u[1],l=hypot(ny,nr)
    return [r*cos(a),y,r*sin(a),nr*cos(a)/l,ny/l,nr*sin(a)/l]
  }
  for(let j=0;j<path.length-1;j++)for(let i=0;i<n;i++){
    const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1)
    if(path[j][0])mesh.push(...a,...d,...b)
    if(path[j+1][0])mesh.push(...d,...c,...b)
  }
  G.define('aard'+name,mesh)
}
turned('Pull',[[0,0],[.034,0],[.039,.017],[.035,.033],[.019,.069],
  [.046,.184],[.043,.244],[.032,.29],[.012,.308],[0,.31]])
turned('Shade',[[0,-.051],[.215,-.111],[.264,-.128],[.264,-.112],[.144,-.032],
  [.073,.065],[.058,.11],[0,.11]],16)
turned('Pint',[[0,0],[.034,0],[.035,.038],[.041,.094],[.048,.109],[.047,.119],
  [.043,.13],[.044,.164],[0,.164]])
turned('Seat',[[0,-.056],[.159,-.054],[.188,-.042],[.198,-.012],[.193,.033],
  [.18,.049],[.145,.057],[0,.061]],14)
function sign(x,y,z,w,h,text,bg=green,fg=paper,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.035,h+.035,.032,bg)
  L(0,0,-.021,w,h,text,bg,fg)
  P()
}
function disc(x,y,z,r,d,c,m='plain'){C(x,y,z,r,d,r,c,m,0,H)}
function pint(x,y,z,col=amber){
  B(x,y+.003,z,.115,.005,.115,plaster,'cloth',x+z)
  G.aardPint(x,y+.006,z,1,1,1,col,'metal')
  C(x,y+.169,z,.091,.015,.091,paper)
  B(x-.027,y+.108,z-.033,.006,.108,.01,gold,'metal')
}
function pendant(x,y,z,col=green){
  C(x,3.478,z,.164,.045,.164,black,'metal')
  C(x,(3.463+y)/2,z,.02,3.463-y,.02,black,'metal')
  C(x,y+.124,z,.09,.104,.09,copper,'metal')
  G.aardShade(x,y,z,1,1,1,col,'metal')
  C(x,y-.119,z,.525,.014,.525,gold,'metal')
  C(x,y-.13,z,.481,.012,.481,bulb,'lamp')
  E(x,y-.139,z,.101,.106,.101,paper,'lamp')
}
function boards(){
  // Thin seams between staggered planks, batched into six wood tones.
  const rand=G.rand(17028),tints=[0x986544,0x89563c,0x734b37,0x955b39,0xa4693d,0x935b3c]
  const meshes=tints.map(()=>[])
  for(let i=0;i<71;i++){
    const x=.2*i-7.095
    let z=-rand()*1.31
    while(z<13.1){
      const a=max(z,0),b=min(13.1,z+1.46)
      const m=meshes[floor(rand()*6)]
      if(b>a+.005)for(const [u,v] of [[x,a],[x,b],[x+.194,b],[x,a],[x+.194,b],[x+.194,a]])
        m.push(u,.122,v,0,1,0)
      z+=1.468
    }
  }
  for(let i=0;i<tints.length;i++)G.define('aardSlat'+i,meshes[i])
  return ()=>{
    B(0,.053,6.55,14.2,.132,13.1,walnut,'wood')
    for(let i=0;i<tints.length;i++)G['aardSlat'+i](0,0,0,1,1,1,tints[i],'wood')
    B(0,.118,6.034,5.668,.015,5.204,green,'cloth')
    for(const k of both){
      B(k*2.746,.128,6.034,.041,.006,5.069,gold,'cloth')
      B(0,.128,6.034+k*2.502,5.447,.006,.041,gold,'cloth')
    }
  }
}
const planks=boards()
// Open casements face the same geographical street as Denby's exterior.
// Select nearby plot models once, with the street lamp and actual road.
function outlook(){
  B(room.x,-.183,room.z,404,.18,404,0x7f8869,'grass')
  for(const cell of world.cells.values()){
    if(world.dist(cell,room)>190)continue
    for(const model of cell.models){
      if(!model.location||model.plot?.name===room.name)continue
      const q=rooms.local(room,model.location),d=hypot(q.x,q.z)
      if(q.z>-.84&&q.x> -7.64||d>(model.plot?139:94))continue
      model(d<28||model.plot?.name==='The Albany Theatre'?1:2)
    }
  }
}
function canSeeOut(){
  const v=window.game?.view
  if(!v?.w||!v.h||!v.fov)return true
  const c=cos(v.yaw-room.yaw),s=sin(v.yaw-room.yaw),k=Math.tan(v.fov/2),w=v.w/v.h
  return c*cos(v.pitch)+k*(abs(s)*w+abs(c*sin(v.pitch)))>-.035||
    -s*cos(v.pitch)+k*(abs(c)*w+abs(s*sin(v.pitch)))>-.035
}
function outsideActors(S){
  if(!canSeeOut())return
  function cars(list){
    for(const car of list){
      const q=rooms.local(room,car),d=hypot(q.x,q.z)
      if((q.z< -2||q.x< -9)&&d<53)cast.car(car,d<8?0:d<19?1:2)
    }
  }
  cars(cast.traffic)
  if(S.local)cars(S.local)
  for(const p of cast.people){
    const q=rooms.local(room,p)
    if((q.z<-.61||q.x< -8)&&hypot(q.x,q.z)<31)cast.person(p,2)
  }
}
function windowBay(x,y,w,h,open){
  T(x,y,0)
  if(!open)B(0,0,.049,w,h,.042,0x384854,'darkglass')
  for(const k of both){
    B(k*(w/2+.057),0,0,.123,h+.2,.207,green,'wood')
    B(0,k*(h/2+.044),0,w+.215,.087,.19,green,'wood')
    B(k*w*.21,0,0,.077,h,.143,green,'wood')
    B(k*w*.21,0,-.079,.018,h,.017,gold,'metal')
  }
  B(0,h*.247,0,w,.074,.14,green,'wood')
  for(let j=-4;j<=4;j++)B(j*w*.108,h*.375,0,.023,h*.244,.07,gold,'metal')
  B(0,-h*.5-.043,-.068,w+.268,.083,.366,oak,'wood')
  if(!open)for(let i=0;i<8;i++)B(0,h*.446-i*.114,-.015,w,.118,.04,0xc08e67,'wood',0,.416)
  P()
}
function shell(){
  planks()
  B(0,3.606,6.55,14.44,.199,13.35,0xdacbb6)
  B(0,1.775,13.164,14.41,3.57,.157,0x8c4935,'brick')
  B(0,.535,13.018,14.2,.864,.15,green,'wood')
  B(0,1.014,12.984,14.2,.083,.244,oak,'wood')
  B(0,.523,-.061,14.31,.994,.16,green,'wood')
  B(0,3.254,-.061,14.31,.635,.161,plaster)
  B(0,2.917,0,2.317,.258,.22,green)
  sign(0,3.035,.164,1.071,.239,'EXIT',green,paper,PI)
  for(const k of both){
    const x=k*3.782
    B(1.342*k,1.802,-.044,.544,3.505,.184,green,'wood')
    B(6.551*k,1.802,-.044,1.207,3.505,.184,green,'wood')
    B(.538*k,1.433,-.043,1.046,2.795,.177,walnut,'wood')
    B(.538*k,1.793,.062,.852,1.686,.058,0x45575e,'darkglass')
    B(.538*k,2.421,.138,.857,.037,.083,gold,'metal')
    C(.154*k,1.256,.196,.032,.467,.032,gold,'metal')
    T(x,0,.02,PI);windowBay(0,1.981,4.36,1.916,true);P()
    T(k*7.089,0,6.55,-k*H)
    B(0,.593,.057,13.241,1.13,.183,green,'wood')
    B(0,3.205,.058,13.222,.741,.19,plaster)
    for(let j=-1;j<=1;j++)windowBay(j*3.648,1.995,2.615,1.674,k<0)
    for(const l of both){
      B(5.752*l,1.928,.067,1.624,2.138,.16,plaster)
      B(1.824*l,1.928,.067,1.042,2.138,.16,plaster)
    }
    B(0,1.072,-.06,13.175,.118,.246,walnut,'wood')
    for(let j=-9;j<=9;j++)B(j*.701,.577,-.042,.649,.693,.074,fir,'wood')
    B(0,.191,-.085,13.102,.12,.117,walnut,'wood')
    B(0,3.396,-.055,13.157,.234,.298,walnut,'wood')
    P()
    B(k*6.419,3.38,6.55,.148,.248,13.155,wood,'wood')
    for(const z of [3.56,8.705]){
      B(k*4.66,3.488,z,2.15,.072,.121,bulb,'lamp')
      B(k*1.966,3.46,z,1.137,.076,.114,bulb,'lamp')
    }
    for(const x of [2.64,5.121])pendant(x*k,2.671,1.392)
  }
  for(const z of [2.47,5.96,9.146,12.517]){
    B(0,3.397,z,14.201,.262,.193,walnut,'wood')
    B(0,3.284,z,14.201,.055,.244,wood,'wood')
  }
}

const badges=[0xe3b04d,0x771d30,0x35756e,0x48607e,0xd27c39,0x9b3040]
function pulls(){
  B(0,1.235,4.647,2.08,.038,.265,black,'metal')
  for(let i=0;i<6;i++){
    const x=.333*(i-2.5),z=4.66
    C(x,1.31,z,.129,.124,.129,gold,'metal')
    C(x,1.389,z,.079,.115,.079,steel,'metal')
    T(x,1.426,z,.038*i,-.095)
    G.aardPull(0,0,0,1,1,1,black,'wood')
    C(0,.043,0,.061,.044,.061,copper,'metal')
    C(0,.263,0,.087,.009,.087,gold,'metal')
    disc(0,.124,-.064,.19,.05,gold,'metal')
    disc(0,.124,-.096,.171,.019,badges[i])
    disc(0,.124,-.111,.117,.012,paper)
    disc(0,.124,-.121,.083,.01,badges[i])
    P()
    C(x,1.316,z+.107,.03,.239,.03,steel,'metal',0,H)
    C(x,1.26,z+.223,.027,.138,.027,steel,'metal')
  }
}
function till(x,z,yaw){
  T(x,1.248,z,yaw)
  B(0,.032,0,.397,.067,.289,black)
  B(0,.127,.079,.077,.23,.059,black)
  B(0,.283,0,.397,.266,.061,black,'metal',0,-.268)
  B(0,.291,-.033,.353,.224,.02,0x305768,'lamp',0,-.268)
  for(let i=-1;i<=1;i++)B(i*.104,.284,-.051,.081,.036,.021,paper,'plain',0,-.268)
  P()
}
function rail(x,z,yaw,width,n){
  T(x,0,z,yaw)
  B(0,.646,0,width,1.036,.731,walnut,'wood')
  B(0,1.164,-.016,width+.069,.093,.918,oak,'wood')
  B(0,1.197,-.019,width+.09,.049,.934,0x643b25,'wood')
  B(0,1.112,-.391,width+.078,.043,.158,gold,'metal')
  B(0,.182,-.38,width+.035,.144,.093,black,'wood')
  for(let i=0;i<n;i++){
    const u=width*((i+.5)/n-.5)
    B(u,.661,-.395,width/n-.062,.795,.066,green,'wood')
    B(u,.661,-.442,width/n-.144,.711,.042,0x214841,'wood')
    B(u,.661,-.461,width/n-.191,.662,.026,green,'wood')
    B(u,.36,-.512,.054,.051,.266,gold,'metal')
  }
  C(0,.36,-.63,.043,width,.043,gold,'metal',0,0,H)
  P()
}
function bar(){
  rail(0,4.693,0,4.136,6)
  for(const k of both){
    rail(k*1.704,6.439,k*H,2.756,4)
    C(k*1.702,1.196,4.701,.959,.052,.959,wood,'wood')
    B(k*1.716,1.814,7.552,.211,3.491,.215,walnut,'wood')
    B(k*1.716,1.814,4.911,.154,3.491,.154,walnut,'wood')
    for(const y of [1.29,2.447])for(const z of [4.916,7.549]){
      B(k*1.716,y,z,.253,.097,.257,oak,'wood')
      B(k*1.716,y+.034,z,.268,.029,.267,gold,'metal')
    }
    B(k*1.715,2.849,6.279,.597,.446,3.33,green,'wood')
    B(k*1.715,2.63,6.279,.694,.105,3.34,walnut,'wood')
    B(k*1.715,2.565,6.279,.141,.02,2.539,bulb,'lamp')
    B(k*1.708,2.156,6.28,.146,.073,2.539,wood,'wood')
    for(let i=-4;i<=4;i++){
      const z=6.28+i*.263
      C(k*1.71,2.034,z,.034,.196,.034,steel,'metal')
      C(k*1.71,1.928,z,.094,.042,.094,steel,'metal')
      E(k*1.71,1.873,z,.136,.127,.136,badges[(i+4)%6],'metal')
    }
    B(k*1.334,.615,7.681,.732,.983,.635,walnut,'wood')
    C(k*1.812,1.458,6.42,.083,.485,.083,copper,'metal')
    C(k*1.812,1.697,6.42,.107,.935,.107,gold,'metal',0,H)
    for(let i=-1;i<=1;i++){
      const z=6.42+i*.304
      C(k*1.878,1.697,z,.167,.135,.167,badges[3+i],'metal',0,0,H)
      C(k*1.814,1.633,z,.028,.178,.028,steel,'metal')
    }
  }
  B(0,2.9,4.814,3.616,.579,.431,green,'wood')
  B(0,2.58,4.814,3.734,.113,.577,oak,'wood')
  B(0,2.505,4.814,2.935,.035,.077,bulb,'lamp')
  B(0,3.208,4.814,3.792,.133,.624,walnut,'wood')
  for(const y of [2.623,3.152])B(0,y,4.579,3.699,.036,.062,gold,'metal')
  sign(0,2.884,4.566,3.193,.384,'THE  AARDVARK',green,paper)
  // Back-bar mirror, brass-edged bottle shelves and a changing counter.
  B(0,1.147,7.644,2.682,2.048,.254,walnut,'wood')
  B(0,1.753,7.501,2.543,1.536,.065,0x374541,'darkglass')
  const rand=G.rand(331)
  for(let j=0;j<3;j++){
    const y=1.08+j*.461
    B(0,y,7.323,2.743,.053,.395,oak,'wood')
    B(0,y,7.123,2.742,.043,.025,gold,'metal')
    for(let i=-8;i<=8;i++){
      const x=i*.149,c=[0x9e4325,0x1f5943,0x883d28,0x496277,0x6f5426,0x39201b][floor(6*rand())]
      const h=.197+.096*rand()
      C(x,y+.026+h*.5,7.304,.103,h,.103,c,'metal')
      C(x,y+h+.081,7.304,.049,.123,.049,c,'metal')
      C(x,y+h+.146,7.304,.055,.021,.055,gold,'metal')
      C(x,y+.031+h*.411,7.304,.11,h*.505,.11,i%2?paper:badges[j*2])
    }
  }
  pulls();till(-1.655,5.7,-H)
  for(let i=0;i<3;i++)pint(1.834,1.224,5.281+.178*i,i===1?0x3f2619:amber)
  pint(-1.488,1.226,4.465)
  // Quiz sheet and blunt pencil.
  T(.039,1.225,4.366,.136)
  B(0,.005,0,.318,.008,.208,paper)
  for(let i=-3;i<=3;i++)B(-.025,.011,i*.024,.197,.003,.006,black)
  B(.11,.017,0,.014,.014,.209,orange,'wood',-.144)
  P()
  B(0,.783,4.141,1.624,.509,.079,oak,'wood')
  sign(0,.811,4.084,1.522,.323,'QUIZ TONIGHT',black,gold)
  B(.011,2.051,7.814,2.079,1.091,.078,wood,'wood')
  sign(0,2.085,7.872,1.994,.992,'LAST ORDERS',black,plaster,PI)
}
function chair(x,z,yaw,high=false){
  const h=high?.887:.562
  T(x,0,z,yaw)
  shade(0,.124,0,.758,.692)
  for(const k of both)for(const l of both){
    B(.141*k,(h+.112)/2,.141*l,.037,h-.112,.037,walnut,'wood',0,-.065*l,.065*k)
    if(l===1&&!high)B(k*.155,h+.206,.186,.038,.488,.039,walnut,'wood',0,.081)
  }
  for(const k of both){
    B(k*.146,h-.228,0,.025,.024,.292,wood,'wood')
    B(0,h-.233,k*.147,.279,.028,.027,wood,'wood')
    if(!high)B(0,h+.308+k*.066,.19,.399,.089,.029,wood,'wood',0,.081)
  }
  G.aardSeat(0,h,0,1,1,1,wine,'cloth')
  P()
}
function highTable(x,z,yaw){
  T(x,0,z,yaw)
  shade(0,.125,0,1.331,1.391)
  C(0,.17,0,.502,.103,.502,black,'metal')
  C(0,.627,0,.088,.881,.088,black,'metal')
  B(0,1.121,0,.869,.081,.75,wood,'wood')
  B(0,1.166,0,.89,.042,.771,oak,'wood')
  pint(-.197,1.189,.141,amber);pint(.162,1.189,-.126,0x68352b)
  B(.197,1.194,.141,.134,.014,.177,honey,'plain',.203)
  P()
}
function frontTables(){
  for(const k of both){
    const x=3.753*k
    shade(x,.126,1.279,2.123,1.388)
    B(x,.902,1.31,1.342,.046,.93,beech,'wood')
    B(x,.847,1.31,1.309,.083,.898,wood,'wood')
    for(const s of both){
      for(const b of both)B(x+s*.539,.462,1.31+b*.371,.076,.688,.064,walnut,'wood')
      chair(x+s*.857,1.34,-s*H+s*.089)
    }
    pint(x+.336,.927,1.179)
    pint(x-.447,.927,1.47,0x4d2f21)
    C(x-.067,.953,1.298,.317,.049,.317,paper)
    for(let i=0;i<19;i++)B(x-.067+.083*sin(i*3.09),.998+.022*cos(i*1.41),1.298+.073*cos(i*1.038),
      .081,.019,.017,i%3?honey:amber,'plain',i*1.616)
    B(x+.331,.932,1.533,.218,.014,.133,black,'plain',-.173)
  }
}
function sofa(x,z,k,n,high,col){
  const h=high?.873:.526
  T(x,0,z,k*H)
  B(0,(h+.081)/2,0,n*.533,h-.102,.748,walnut,'wood')
  B(0,h+.294,.307,n*.535,.709,.165,col,'cloth')
  B(0,h+.614,.336,n*.539,.043,.188,wood,'wood')
  for(let i=0;i<n;i++){
    const u=(i-(n-1)/2)*.535
    G.aardSeat(u,h,-.061,1.482,1.869,1.746,col,'cloth')
    B(u,h,-.051,.524,.127,.617,col,'cloth')
    for(const l of both){
      E(u+l*.123,h+.349,.217,.349,.606,.169,col,'cloth',0,.162)
      disc(u+l*.122,h+.383,.121,.03,.022,copper,'metal')
    }
  }
  for(const l of both)B(l*(n*.268+.031),h+.063,0,.092,.394,.763,col,'cloth')
  P()
}
function lounge(){
  frontTables()
  sofa(-6.532,6.066,1,10,true,wine)
  for(const z of [4.373,6.041,7.707]){
    highTable(-5.452,z,.019)
    chair(-4.705,z,-H,true)
    pendant(-5.436,2.614,z,copper)
  }
  sofa(6.48,7.35,-1,5,false,teal)
  B(5.424,.578,7.342,.891,.103,1.774,beech,'wood')
  for(const k of both)for(const j of both)B(5.424+.354*k,.323,7.342+.783*j,.071,.409,.083,walnut,'wood')
  for(const k of both)pint(5.393,.633,7.344+.568*k,k===1?amber:honey)
  B(5.294,.64,7.344,.335,.018,.236,plaster,'plain',-.184)
  pendant(5.531,2.667,7.339)
}

const tables=[-4.75,-.775,3.137]
function pool(x,index){
  T(x,0,10.819)
  shade(0,.126,0,2.965,1.955)
  for(const k of both)for(const j of both){
    C(.769*k,.351,.391*j,.159,.427,.159,walnut,'wood')
    C(.769*k,.171,.391*j,.18,.094,.18,steel,'metal')
  }
  B(0,.626,0,1.992,.359,1.096,wood,'wood')
  B(0,.788,0,2.03,.166,1.131,black)
  B(0,.86,0,2.047,.113,1.107,0x127258,'cloth')
  for(const k of both){
    B(k*1.013,.925,0,.119,.064,1.191,walnut,'wood')
    B(0,.925,k*.541,2.032,.064,.11,walnut,'wood')
    B(0,.872,k*.599,2.116,.012,.024,gold,'metal')
    for(const i of [-1,0,1]){
      C(i*.971,.949,k*.5,.153,.027,.153,black)
      C(i*.971,.965,k*.5,.11,.013,.11,0x09080a)
    }
    for(let j=1;j<=3;j++)B(j*.24*k,.957,-.54,.014,.012,.014,plaster)
  }
  B(0,.605,-.555,.768,.163,.029,black)
  for(let i=0;i<5;i++)E((i-2)*.069,.567,-.566,.064,.064,.064,(i+index)%2?honey:red,'metal')
  B(.613,.657,-.558,.261,.24,.044,steel,'metal')
  B(.613,.716,-.585,.036,.073,.019,black)
  const q=G.rand(260+index)
  for(let row=0;row<5;row++)for(let i=0;i<=row;i++){
    const u=.397+row*.051,v=(i-row/2)*.06
    E(index===1?u:(q()-.5)*1.586,.949,index===1?v:(q()-.5)*.764,.061,.061,.061,
      row===2&&i===1?black:(i+row)%2?honey:red,'metal')
  }
  E(-.421,.948,.171,.06,.06,.06,paper)
  C(.027,.974,.509,.019,1.441,.019,beech,'wood',0,0,H)
  B(.788,.975,-.546,.041,.041,.041,0x648aae)
  if(index===0)for(let i=0;i<6;i++)C(.207+i*.064,.966,-.552,.041,.011,.041,steel,'metal')
  for(const k of both){
    C(k*.61,2.999,0,.023,.999,.023,black)
    G.aardShade(k*.61,2.516,0,1.166,1.227,1.166,green,'metal')
    C(k*.61,2.357,0,.571,.017,.571,bulb,'lamp')
  }
  B(0,2.568,0,1.753,.081,.063,gold,'metal')
  sign(0,2.824,0,.294,.204,''+(index+1),green,paper)
  P()
}
function football(){
  T(5.424,0,4.49)
  shade(0,.126,0,1.967,1.187)
  B(0,.831,0,1.452,.307,.793,wood,'wood')
  B(0,.992,0,1.354,.04,.72,0x357b3d)
  B(0,1.015,0,.017,.006,.714,paper)
  B(0,.911,-.409,.347,.137,.031,black)
  for(const k of both){
    B(.699*k,1.086,0,.086,.239,.753,walnut,'wood')
    B(.648*k,1.077,0,.028,.127,.203,black)
    B(0,1.087,.383*k,1.472,.249,.063,walnut,'wood')
    B(0,1.205,.38*k,1.477,.019,.081,gold,'metal')
    B(.521*k,1.015,0,.018,.006,.372,paper)
    for(const j of both){
      B(.584*k,.418,.262*j,.103,.597,.099,black,'metal',0,-j*.061,k*.087)
      B(.577*k,1.015,.18*j,.15,.006,.015,paper)
    }
  }
  for(let i=0;i<8;i++){
    const x=(i-3.5)*.165,side=[1,1,-1,1,-1,1,-1,-1][i]
    C(x,1.111,0,.019,1.193,.019,steel,'metal',0,H)
    C(x,1.111,side*.604,.041,.129,.041,black,'metal',0,H)
  }
  P()
}
function figures(t){
  T(5.424,0,4.49)
  const shot=max(0,min(1,(t-kick)*1.23)),wave=sin(shot*PI)
  for(let i=0;i<8;i++){
    const x=(i-3.5)*.165,side=[1,1,-1,1,-1,1,-1,-1][i],n=[1,2,3,5,5,3,2,1][i]
    const c=side>0?paper:red
    T(x,1.111,.054*wave*sin(i+shot*11),0,0,side*(.133+sin(i+shot*16)*wave*2.45))
    for(let j=0;j<n;j++){
      const z=(j-(n-1)/2)*.548/n
      B(0,.008,z,.04,.079,.051,c)
      B(0,-.057,z,.032,.056,.041,ink)
      G.purl(0,.07,z,.044,.044,.044,beech)
    }
    P()
  }
  E(.619-1.226*shot,1.034,-.131*wave,.043,.043,.043,paper)
  P()
}
// A fictional five-a-side match, drawn as moving counters. The two screens
// share a clock. No recorded footage or broadcast artwork is required.
function match(t,k,frame){
  T(k*6.785,2.374,k===1?3.1:6.481,-k*H,k===1?-.071:-.083)
  if(frame){
    B(0,0,0,1.757,1.023,.097,black)
    B(0,0,-.06,1.648,.922,.027,0x31654c,'lamp')
    for(const s of both){
      B(0,.368*s,-.078,1.502,.009,.012,paper)
      B(.75*s,0,-.078,.009,.738,.012,paper)
      B(.581*s,0,-.078,.009,.342,.012,paper)
      for(const j of both)B(.663*s,.168*j,-.078,.169,.01,.012,paper)
    }
    B(0,0,-.078,.009,.736,.012,paper)
    sign(-.452,.341,-.111,.597,.091,'HALLS    1 – 1    TOWN',ink,paper)
  }else{
    for(const s of both)for(let i=0;i<5;i++){
      const x=s*(i===4?.709:i*.168-.043+.088*sin(.55*t+i*s))
      const y=.241*cos(.631*t+1.722*i*s)
      disc(x,y,-.096,.048,.018,s===1?orange:paper,'lamp')
    }
    disc(.47*sin(t*.811),.253*sin(t*.701),-.117,.026,.019,paper,'lamp')
  }
  P()
}
function games(){
  tables.forEach(pool)
  football()
  for(const k of both)match(0,k,true)
  // Make the rear return solid. Its bricked face and staff door leave an L.
  B(6.076,1.764,11.208,2.073,3.568,3.769,0xac573d,'brick')
  B(6.078,1.259,9.289,1.14,2.305,.12,walnut,'wood')
  B(6.078,1.261,9.211,.939,2.223,.104,green,'wood')
  sign(6.078,1.736,9.124,.771,.183,'STAFF',green,paper)
  C(6.416,1.216,9.118,.031,.31,.031,gold,'metal')
  // Projector, wide screen and score strip.
  B(0,2.156,12.944,3.831,2.06,.127,black)
  B(0,2.156,12.853,3.697,1.926,.072,0x176460,'lit')
  sign(0,2.656,12.801,2.003,.249,'THE  AARDVARK',0x1c3a37,gold)
  sign(0,2.113,12.801,3.044,.617,'PUB  QUIZ',0x1c3a37,paper)
  B(0,3.147,8.342,.074,.735,.074,black)
  B(0,2.819,8.382,.472,.157,.311,black)
  disc(.091,2.811,8.557,.113,.069,bulb,'lamp')
  for(let i=-3;i<=3;i++){
    const x=3.529+i*.127
    B(x,1.063,12.765,.034,1.531,.031,beech,'wood',0,0,.057)
    B(x+.036,.598,12.761,.041,.654,.041,walnut,'wood',0,0,.057)
  }
  for(const y of [.301,1.451])B(3.529,y,12.765,1.093,.063,.277,walnut,'wood')
  sign(-4.256,2.23,12.834,1.974,.354,'WINNER  STAYS  ON',black,plaster)
  for(let j=-2;j<=2;j++)sign(-4.256,1.613-j*.177,12.837,1.033,.139,'NEXT   •   ME',black,plaster)
}
function staff(t){
  const who=(x,z,yaw,n,still=false)=>cast.person({x,z,y:.12,yaw:yaw+.059*sin(t*.373+n),seed:n,
    phase:n,staff:true,rest:still?0:1,social:!still},0)
  who(-.632,5.524,-.151,113)
  who(.822,6.373,1.694,413,true)
  who(3.073,6.314,-H,811)
  who(-3.182,9.976,-2.342,41,true)
}
function readers(t){
  // Seated quiz teams, keyed to the front chairs and high bench.
  const U=G.purl
  const guests=[[2.896,1.337,H,.562,teal,0x572e23,0xc38254],
    [4.61,1.339,-H,.562,0x884731,0x231916,0xd7a572],
    [-6.415,6.061,H,.873,0x434655,0xb77545,0xeab184],
    [-6.419,7.704,H,.873,0x685c3d,0x2d241d,0xa36444],
    [6.425,7.454,-H,.526,0x6a3257,0x312829,0xa26a44]]
  for(let i=0;i<guests.length;i++){
    const [x,z,yaw,h,coat,hair,skin]=guests[i],s=sin(t*.733+i*2.03)
    T(x,h,z,yaw)
    U(0,.331,0,.415,.574,.318,coat,'wool')
    U(0,.558,0,.133,.201,.139,skin,'skin')
    T(0,.681+s*.008,-.043,.28*sin(t*.501+i),.09*s)
    G.face(0,0,0,1,1,1,skin,'skin')
    G.fringe(0,.008,0,1,1,1,hair,'wool')
    U(0,.027,.079,.204,.229,.12,hair,'wool')
    if(!(i%2))U(0,-.062,.081,.233,.336,.153,hair,'wool')
    for(const k of both){
      U(.0364*k,.002,-.101,.019,.013,.012,ink)
      U(.093*k,-.023,.004,.031,.055,.03,skin,'skin')
    }
    P()
    for(const k of both){
      U(.173*k,.315,-.066,.124,.34,.134,coat,'wool',0,.372)
      U(.153*k,.259+.052*s,-.185,.105,.25,.103,coat,'wool',0,1.746+s*.28)
      U(.137*k,.299+.079*s,-.308,.062,.072,.127,skin,'skin')
      U(.096*k,.116,-.153,.172,.151,.417,ink,'cloth')
      U(.087*k,-.122,-.321,.154,.477,.158,ink,'cloth')
      U(.087*k,-.364,-.367,.168,.109,.266,black,'cloth')
    }
    P()
  }
}
function animate(t){
  figures(t);staff(t);readers(t)
  for(const k of both)match(t,k,false)
  const best=window.game?.jobs?.aardvark
  sign(0,1.534,12.801,2.874,.241,best!=null?'GROUP  PROJECT    '+best+' / 9':'THREE  ROUNDS    •    NINE  MARKS',green,paper)
  if(best===9)C(.674,1.235,4.398,.157,.017,.157,gold,'metal')
}
const blocks=[
  [0,6,4.546,3.894],[-6.508,6.066,.861,5.512],[6.428,7.35,.902,2.839],
  [5.424,7.342,.911,1.789],[5.424,4.49,1.481,1.34],[6.076,11.208,2.15,3.818],
  [3.529,12.824,1.138,.409],[3.073,6.314,.654,.637],[-3.182,9.976,.637,.671],
  ...both.map(k=>[3.753*k,1.32,2.249,1.021]),
  ...[4.373,6.041,7.707].map(z=>[-5.17,z,1.426,.818]),
  ...tables.map(x=>[x,10.819,2.165,1.228])
]
const room=rooms.add({
  name:'The Aardvark',...atlas.butts.door,aliases:['2 The Butts','Aardvark','Pub quiz','Group Project'],
  w:14.2,d:13.1,door:2.075,sound:'pub',spots,blocks,animate,outlook,canSeeOut,outsideActors,
  lights:[[0,2.497,3.67,1.09],[0,2.398,5.817,.816],[4.642,2.614,1.435,.861],[-3.913,2.612,1.471,.862],
    [-5.368,2.318,4.692,.729],[-5.368,2.318,7.23,.782],[5.382,2.673,4.468,.693],[5.419,2.314,7.266,.847],
    ...tables.map(x=>[x,2.26,10.819,.842])],
  arrival(){sheet=null;kick=-100;return {x:0,z:1.35,yaw:PI}},
  directions(q){return q.z>8?'Past the bar to the green exit':'Find the pub quiz under the six hand pumps'},
  draw(){shell();bar();lounge();games()}
})
})()
