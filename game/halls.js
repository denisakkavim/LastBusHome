/* Mill Weir • first year. A sample room in each hall, with outdoor scenes
   through real apertures. See HALLS.md for the 2018 accommodation survey. */
(() => {
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:S,shadow:shade}=G
const {PI,cos,sin}=Math, q=PI/2, sides=[-1,1]
const paper=0xf8f3e7, gold=0xf9cd66, warm=0xffd99b, ink=0x23222a, steel=0x7b828e,
  silver=0xb5b9b9, oak=0xbf8759, maple=0xd3a375, white=0xedece7, red=0xad3033,
  navy=0x243049, blue=0x347690, pine=0x23554a, violet=0x54315e, peach=0xf09772
// Corridor half-width, room depth, kitchen depth, people, bedroom type,
// accent, bedroom side, character, favourite and what they say afterwards.
const halls=[
  ['Rootes',1.25,3.54,6.74,16,'basin',0x8c3031,1,'Ade',2,
   'Borrowed my favourite mug back from the next kitchen. Builder’s tea. Two sugars. I’ll be the one in the earplugs.',
   'I did buy the earplugs for the noise. Thing is, now I can hear myself swallowing.'],
  ['Jack Martin',1.12,4.27,5.94,13,'suite',0x415778,-1,'Faye',1,
   'Five in the morning counts as yesterday if you’ve just got in from the Library. Tea with milk. None of that sugar business.',
   'The bath’s gone cold. Could you keep talking to me so I don’t go to sleep in this chair?'],
  ['Arthur Vick',1.22,4.42,6.68,14,'suite',0x346965,1,'Dina',0,
   'Need a volunteer to take the top two shelves. I only brought four books. Black tea, please.',
   'I’ve got a shelf for things I find in the dryer now. One sock, three hair grips and £1.40.'],
  ['Bluebell',1.34,4.84,6.17,8,'double',0x1f8c91,-1,'Louis',3,
   'Got the curtains open for the lake. Can somebody put the peppermint on?',
   'It’s a good view, to be fair. All the way into the other kitchen.'],
  ['Lakeside',1.12,4.53,5.73,8,'suite',0x396895,1,'Anu',1,
   'There’s a goose pacing outside. Keep the milk in. No sugar.',
   'It’s guarding a bag of someone else’s shopping. We’ve been taking bets.'],
  ['Westwood',1.29,3.94,6.86,17,'basin',0x326448,-1,'Kim',2,
   'Can you do a strong one with two sugars? I’ll be back from the Post Room in five.',
   'It’s a book on walking. Mum thinks that’s incredibly funny.'],
  ['Tocil',.97,3.12,4.91,12,'shared',0x654974,1,'Nathan',0,
   'Knock twice. The door locks itself. No milk, no sugar.',
   'Was it you who found my cooking pot? It’s been next door, feeding twelve complete strangers.'],
  ['Whitefields',.96,3.36,5.27,12,'shared',0x99462f,-1,'Mar',1,
   'Milk, no sugar, please. Don’t let anyone throw out the spare sofa cushion.',
   'It’s my desk on Sunday mornings.'],
  ['Claycroft',1.09,3.89,5.45,8,'pair',0x456480,1,'Nikki',3,
   'Got some mint bags on the last run to Cannon Park. Could I have one?',
   'Do you know what I actually went in there for? A tin opener.'],
  ['Heronbank',1.22,4.68,5.95,8,'suite',0x7c434c,-1,'Benny',0,
   'I’ve left a couple of mugs on top of the wardrobe. Straight black tea, please.',
   'Sorry. Wasn’t expecting to need a chair to get to them.'],
  ['Cryfield',.846,3.16,6.64,16,'basin',0x405766,1,'Joy',2,
   'Any chance of a proper brew with two sugars? The induction hob won’t recognise my little pan.',
   'The kettle, however, will boil anything. I found a raviolo in it.'],
  ['Sherbourne',1.16,4.08,6.765,13,'suite',0x365871,-1,'Malika',3,
   'Peppermint, please. I can make the nine o’clock from here if I leave at ten to. This is what I shall keep telling myself.',
   'You know the best part of getting back from the Copper Rooms? You come round the lake and you can see who’s got the kettle on.']
]
const drinks=['Black tea','Tea with milk','Strong, two sugars','Peppermint']
function kettleCard(h){
  const complete=()=>window.game?.jobs?.teas||[]
  const getText=()=>{
    const list=complete()
    const last=list.length===halls.length
    if(list.includes(h.name))return '<strong>'+h.who+'</strong>   “'+h.reply+'”</p><p>'+
      (last?'Twelve kitchens, twelve mugs. In your pigeonhole, a postcard with twelve signatures and a tea stain exactly the shape of Coventry.':'Tea round · '+list.length+' of '+halls.length+' kitchens visited with the right order.')
    return 'Someone’s put the kettle on for '+h.who+'. There’s a note with the order in the open bedroom. What are you making?'
  }
  function pour(i){
    const S=game
    const right=i===h.drink
    if(right){
      S.jobs.teas=[...new Set([...complete(),h.name])]
      S.save?.()
    }
    S.audio?.snippet('mug')
    S.ui.card('souvenir',h.name+'   /   Tea round',right?'One for '+h.who:'Try another mug',
      '<p>'+(right?getText():'“That one’s yours, I think. I left a note in my room.”')+'</p>',[['Put the kettle back']])
  }
  return {x:h.w-1.344,z:h.d-1.457,title:'The kettle',
    get text(){return getText()},
    get actions(){return complete().includes(h.name)?[['Leave the washing up']]:drinks.map((name,i)=>[name,()=>pour(i)])}}
}
function tag(x,y,z,w,h,title,bg,fg=paper,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.025,h+.025,.031,bg)
  S(0,0,-.018,w,h,title,bg,fg)
  P()
}
function notice(x,y,z,yaw,seed){
  T(x,y,z,yaw)
  B(0,0,0,1.759,.906,.049,0x835334,'wood')
  B(0,0,-.034,1.713,.856,.027,0xbd9369)
  const rand=G.rand(seed)
  for(let a=-2;a<=2;a++)for(let b=-1;b<=1;b++){
    const c=[blue,warm,white,peach,white,red][Math.floor(rand()*6)]
    T(a*.301+rand()*.077-.044,b*.228+rand()*.074-.039,-.058-rand()*.035,0,0,(rand()-.5)*.272)
    B(0,0,0,.202,.245,.008,c)
    for(let j=0;j<5;j++)B(0,.075-j*.031,-.007,j===0?.142:.117,j===0?.019:.008,.005,c===red?white:ink)
    E(0,.083,-.014,.02,.022,.01,red)
    P()
  }
  P()
}
function mug(x,y,z,c){
  C(x,y+.06,z,.107,.12,.107,c)
  C(x,y+.122,z,.098,.006,.098,0x724022)
  B(x+.072,y+.066,z,.078,.026,.028,c)
  B(x+.094,y+.079,z,.027,.064,.028,c)
}
function stool(x,z,yaw,c){
  shade(x,.132,z,.84,.879)
  T(x,0,z,yaw)
  for(const s of sides)for(const j of sides)B(.179*s,.357,j*.171,.033,.491,.033,steel,'metal')
  B(0,.607,0,.421,.077,.431,c,'cloth')
  B(0,.879,.19,.423,.519,.078,c,'cloth',0,.142)
  P()
}
function door(x,z,yaw,title,paint,wide=1.077){
  T(x,0,z,yaw)
  B(0,1.211,0,wide,2.193,.088,ink)
  B(0,1.181,-.052,wide-.087,2.103,.055,paint,'wood')
  tag(0,1.761,-.091,.504,.163,title,navy)
  B(-.32,1.215,-.111,.061,.251,.044,silver,'metal')
  B(-.251,1.126,-.135,.179,.047,.052,silver,'metal')
  B(.254,2.139,-.131,.367,.102,.051,steel,'metal')
  P()
}
function exterior(h,length,index){
  // Small depth scenes instead of photographs. They are viewed through the
  // mullions of the bedroom and kitchen. Sun, windows and sky still move.
  const rand=G.rand(300+index)
  B(0,-.039,length+16,48,.081,32.051,0x62704a,'grass')
  if(h.lake)B(-1,.017,length+10,34,.031,10.381,0x3f6478,'water')
  for(const i of [-1,0,1]){
    const x=i*12.5-2, z=length+13.724+(h.lake?6:0)+rand()*4
    B(x,4.13,z,12.082,8.216,4.429,h.double?0xc4c0ad:0x9c5e46,'brick')
    G.roof(x,9.233,z,12.314,2.092,4.556,0x50444a,'slate')
    for(let j=0;j<5;j++)for(let k=0;k<3;k++){
      const xx=x-5+j*2.494,y=1.489+2.664*k
      B(xx,y,z-2.27,1.632,1.536,.132,paper)
      B(xx,y,z-2.351,1.472,1.389,.04,0x526979,'glass')
    }
  }
  for(let i=-2;i<=2;i++){
    const x=i*3.17+rand()*1.47,z=length+2.7+rand()*2.5
    C(x,1.74,z,.343,3.561,.365,0x483836,'bark')
    for(let j=-2;j<=2;j++)E(x+j*.781,3.68+.881*rand(),z+sin(j),2.751,3.888,3.481,
      [0xb0642a,0xbe8127,0x807633,0x965932][Math.floor(rand()*4)],'leaf')
    shade(x,.045,z,3.654,4.657)
  }
}
function opening(h,w,base,top,far,curtains){
  const frame=h.double?steel:white
  const wall=0xd8ceb8
  B(0,base/2,far,w,base,.102,wall)
  B(0,(top+2.87)/2,far,w,2.87-top,.109,wall)
  const n=Math.ceil(w/1.358)
  for(let i=0;i<=n;i++)B(w*(i/n-.5),.5*(top+base),far,.087,top-base,.157,frame,'metal')
  for(const y of [base,top-.301,top])B(0,y,far,w,.075,.141,frame,'metal')
  B(0,base-.024,far-.067,w,.07,.284,frame)
  if(curtains)for(const s of sides){
    C(s*(w*.5-.34),2.658,far-.183,.057,.68,.061,steel,'metal',0,0,q)
    for(let j=0;j<6;j++)B(s*(w*.5-.041-j*.069),1.546,far-.184+cos(j*PI)*.046,
      .098,2.221,.119,j%2?h.paint:0x54435c,'cloth')
  }
}
function books(x,y,z,n,seed){
  const rand=G.rand(seed)
  for(let i=0;i<n;i++){
    const h=.154+rand()*.102
    B(x+i*.042,y+h/2,z,.04,h,.136,[navy,red,pine,white,peach,steel][Math.floor(rand()*6)],'cloth')
    B(x+i*.042,y+.067,z-.072,.027,.017,.009,gold)
  }
}
// The wall above the bed is a better identifier than the corridor paint.
function keepsakes(h){
  const [heading,stamp,tint]=[
    ['POP!','WED   /   SU',0xaa334d],['LIBRARY','24 HOURS',navy],['THE BOAR','OCT 2018',pine],
    ['LIGHT LEAK','14 – 28 OCT',0xb04f26],['TOCIL WOOD','WALKS',pine],['FILM SOC','FRI   /   L3',red],
    ['BADMINTON','TERM ONE',blue],['OPEN MIC','THE DUCK',violet],['FOOD DRIVE','OCTOBER',red],
    ['JAZZ','THURSDAY',navy],['RAᴡ','1251 AM',0x347690],['LAKESIDE','NIGHT WALK',0x3c7760]
  ][h.id]
  T(1.674,1.663,h.depth-1.366,-q)
  B(.36,0,0,.627,.865,.017,tint)
  E(.361,.035,-.016,.458,.458,.015,h.id%2?gold:peach)
  for(let i=-2;i<=2;i++)B(.324,i*.048,-.028,.434,.022,.008,tint,'plain',0,0,(h.id%3-1)*.451)
  S(.36,.312,-.023,.574,.149,heading,tint,paper)
  S(.36,-.319,-.023,.545,.089,stamp,tint,paper)
  for(let i=0;i<6;i++){
    T(-.189-.171*(i%3),.136-.221*Math.floor(i/3),-.038,0,0,.171*sin(h.id+i*3.7))
    B(0,0,0,.161,.194,.009,white)
    B(0,.017,-.008,.142,.142,.009,i%2?blue:peach)
    E(.014,.034,-.019,.058,.071,.015,i%2?gold:paper)
    B(0,-.022,-.035,.137,.066,.018,i%2?pine:navy)
    P()
  }
  if(h.id%2===0)for(let i=0;i<20;i++){
    const a=(i-9.5)/10
    B(a,.579+a*a*.354,-.043,.112,.012,.019,ink,'plain',0,0,.655*a)
    E(a,.542+a*a*.354,-.043,.051,.066,.054,i%3?warm:gold,'lit')
  }
  P()
  if(h.name==='Westwood'){
    B(-1.354,2.432,.63,.584,.266,.63,0xb4825a)
    B(-1.354,2.575,.63,.086,.019,.631,maple)
    B(-1.041,2.445,.562,.039,.148,.183,paper)
  }else if(h.name==='Heronbank'){
    for(const z of [.394,.662])mug(-1.135,2.295,z,z>.55?pine:paper)
  }else if(h.name==='Claycroft'){
    for(let i=0;i<4;i++){
      C(-1.131,2.384,.293+i*.187,.137,.176,.137,silver)
      C(-1.131,2.385,.293+i*.187,.14,.146,.14,i%2?red:gold)
    }
  }
}
function bedroom(h){
  const s=h.side,d=h.depth,bed=h.double?1.322:.926,bx=1.559-bed/2
  T(s*h.c,0,4.67,-s*q)
  opening(h,3.538,h.double?.255:1.023,2.53,d,true)
  exterior(h,d,h.id+2)
  keepsakes(h)
  // Bedding, a rucksack, wall charts and an under-bed storage drawer.
  shade(bx,.131,d-1.334,bed+.558,2.711)
  B(bx,.296,d-1.301,bed,.339,2.048,oak,'wood')
  B(bx,.53,d-1.301,bed,.218,2.023,paper,'cloth')
  B(bx,.429,d-.296,bed,.615,.107,maple,'wood')
  B(bx,.672,d-1.516,bed+.077,.151,1.59,h.paint,'cloth')
  for(let j=0;j<6;j++)B(bx,.758,d-.891-j*.239,bed+.042,.027,.031,j%2?maple:white,'cloth')
  for(let i=0;i<(h.double?2:1);i++)E(bx+(h.double?i*.596-.304:0),.685,d-.564,.712,.216,.428,paper,'cloth')
  B(bx-bed/2,.316,d-1.344,.081,.259,1.237,maple,'wood')
  B(bx-bed/2-.046,.371,d-1.344,.043,.041,.189,steel,'metal')
  // Desk with open laptop, charging lead, textbooks, card and adjustable lamp.
  B(-.847,.895,d-.563,1.575,.077,.77,maple,'wood')
  B(-1.354,.524,d-.57,.476,.734,.714,oak,'wood')
  B(-.126,.511,d-.563,.085,.744,.447,steel,'metal')
  for(let j=0;j<3;j++)B(-1.354,.313+j*.221,d-.944,.181,.037,.046,steel,'metal')
  B(-.719,.954,d-.561,.491,.029,.316,steel,'metal')
  B(-.719,1.103,d-.371,.491,.311,.028,ink,'metal',0,.149)
  B(-.719,1.103,d-.391,.451,.267,.016,0xa6c3d8,'lit',0,.149)
  for(let i=0;i<5;i++)B(-.75,1.174-i*.026,d-.421,.303,.009,.005,0x536778)
  mug(-.227,.937,d-.66,paper)
  C(-1.484,.965,d-.474,.187,.055,.184,ink)
  B(-1.475,1.163,d-.471,.026,.418,.026,steel,'metal')
  B(-1.347,1.409,d-.462,.301,.024,.027,steel,'metal',0,0,.311)
  G.cone(-1.18,1.409,d-.461,.244,.207,.239,red,'metal')
  C(-1.18,1.311,d-.461,.199,.019,.214,warm,'lit')
  B(-1.127,.949,d-.812,.215,.012,.184,warm,'plain',.14)
  stool(-.692,d-1.391,-.138,h.paint)
  T(-1.654,0,d-1.497,q)
  notice(0,1.392,-.016,0,h.id*71)
  const shelves=h.name==='Arthur Vick'||h.name==='Heronbank'?4:2
  for(let i=0;i<shelves;i++){
    const y=1.939+.244*(i%2),x=i>1?-1.398:0
    B(x,y,0,1.317,.036,.234,maple,'wood')
    books(x-.563,y+.017,-.054,10+i*3,747+i*37+h.id)
  }
  P()
  B(-1.319,1.204,.593,.697,2.167,.926,oak,'wood')
  for(const i of sides){
    B(-.954,1.207,.59+i*.216,.077,2.132,.408,maple,'wood')
    B(-.889,1.111,.593+i*.08,.051,.27,.034,steel,'metal')
  }
  if(h.style==='basin'){
    B(1.196,.58,.312,.623,.913,.466,paper)
    E(1.196,1.029,.393,.749,.199,.619,white)
    C(1.196,1.123,.372,.53,.025,.404,steel)
    B(1.196,1.788,.146,.636,.748,.041,0x667d86,'darkglass')
    C(1.196,1.203,.182,.037,.251,.044,silver,'metal')
  }else if(h.suite){
    B(1.224,1.437,.729,1.112,2.878,1.433,0xd6cbb8)
    door(.662,.729,-q,'En suite',h.paint,.971)
  }
  P()
}
function common(h){
  const d=h.depth
  T(-h.side*h.c,0,4.67,h.side*q)
  opening(h,3.538,h.double?.253:.999,2.53,d,true)
  exterior(h,d,h.id+3)
  const seat=h.double?0x328080:0x89413a
  B(1.245,.491,d*.52,.81,.74,2.549,seat,'cloth')
  B(1.529,.87,d*.52,.211,.703,2.466,seat,'cloth')
  for(let i=-1;i<=1;i++)B(1.211,.841,d*.52+i*.786,.763,.143,.762,h.paint,'cloth')
  E(1.18,1.078,d*.52-.696,.355,.469,.616,peach,'cloth',0,0,-.42)
  B(.091,.521,d*.54,.84,.063,1.387,oak,'wood')
  for(const a of sides)B(.091,.297,d*.54+a*.426,.583,.412,.064,maple,'wood')
  mug(.132,.553,d*.54,paper)
  for(let j=0;j<4;j++)B(.176,.553+j*.008,d*.54+.393,.299,.011,.192,white,'plain',j*.173)
  B(-1.513,.457,d*.52,.431,.631,1.686,ink,'wood')
  B(-1.454,1.09,d*.52,.099,.779,1.31,ink)
  B(-1.398,1.09,d*.52,.027,.71,1.259,0x1f3453,'darkglass')
  P()
}
function kitchen(h){
  const {d,w,id}=h, long=h.count>12, face=h.name==='Sherbourne'?0xd9d2bd:h.double?0xcfd9dc:long?0xbf895a:0x9e7352
  const rand=G.rand(3196+id)
  opening(h,2*w,1.223,2.57,d,false)
  exterior(h,d,id)
  B(0,.129,(d+6.5)/2,w*2,.018,d-6.5,0x868783,'paving')
  // The worktop runs the length of the windows. Leave space for the
  // fridges, and add two ovens in the kitchens feeding the largest groups.
  B(-.484,.571,d-.421,2*w-1.109,.883,.779,face,'wood')
  B(-.484,1.019,d-.421,2*w-.996,.049,.861,ink,'stone')
  const count=Math.round((2*w-1.12)/.559), cw=(2*w-1.12)/count
  for(let j=0;j<count;j++){
    const x=-w+.087+(j+.5)*cw
    B(x,.59,d-.826,cw-.019,.806,.048,face,'wood')
    B(x,.889,d-.859,.168,.023,.042,silver,'metal')
  }
  for(let i=0;i<(long?2:1);i++){
    const x=-w+1.184+i*1.179
    B(x,.639,d-.861,.911,.692,.078,steel,'metal')
    B(x,.573,d-.901,.821,.481,.055,0x243246,'darkglass')
    B(x,.822,d-.935,.677,.044,.066,silver)
    B(x,1.054,d-.477,.896,.034,.643,ink)
    for(let a=0;a<4;a++){
      B(x-.341+a*.223,.921,d-.928,.067,.064,.072,ink)
      const xx=x-.2+a%2*.398,z=d-.632+Math.floor(a/2)*.291
      C(xx,1.077,z,.258,.023,.258,h.name==='Cryfield'?0xb8413b:steel,'metal')
      C(xx,1.089,z,.214,.011,.214,ink)
    }
    C(x,1.229,d-.513,.366,.283,.366,silver,'metal')
    C(x,1.388,d-.513,.398,.042,.398,steel)
    C(x,1.439,d-.513,.076,.068,.076,ink)
    B(x+.283,1.258,d-.513,.269,.046,.071,ink)
  }
  B(0,1.059,d-.533,1.294,.046,.591,silver,'metal')
  for(const s of sides){
    B(.293*s,1.084,d-.533,.507,.034,.437,steel,'metal')
    C(.131*s,1.163,d-.387,.057,.202,.061,silver,'metal')
  }
  C(0,1.264,d-.361,.042,.377,.046,steel,'metal')
  B(0,1.446,d-.471,.052,.045,.253,silver,'metal')
  for(let i=0;i<6;i++)C(.851+.048*i,1.234,d-.511,.362,.047,.361,white,'plain',0,0,1.279)
  // Kettle and mugs.
  const k=w-1.523
  C(k,1.225,d-.523,.277,.361,.285,white)
  C(k,1.392,d-.523,.233,.053,.267,ink)
  B(k,1.221,d-.674,.036,.217,.023,blue)
  C(k+.126,1.339,d-.527,.098,.15,.124,white,'plain',0,0,-.647)
  B(k-.147,1.251,d-.52,.143,.169,.071,ink)
  for(let i=0;i<4;i++)mug(k-.432-i*.221,1.054,d-.529+rand()*.172,i%2?h.paint:paper)
  for(let i=0;i<(long?2:1);i++){
    const z=d-.622-i*.959
    B(w-.429,1.119,z,.842,1.962,.917,white)
    for(const j of [0,1]){
      B(w-.859,.639+j*.966,z,.057,.929,.892,paper)
      B(w-.926,.639+j*.966,z-.313,.076,.391,.059,steel)
    }
    tag(w-.905,1.656,z,.464,.194,i?'B':'A',h.paint,paper,-q)
  }
  // A cupboard and a microwave on the opposite wall.
  T(-w+.38,0,8.287,q)
  B(0,.537,0,2.847,.821,.71,face,'wood')
  B(0,.961,0,2.884,.057,.774,ink)
  for(let j=-2;j<=2;j++){
    B(j*.552,2.131,0,.537,.781,.723,face,'wood')
    B(j*.552+.17,1.964,-.38,.036,.221,.041,silver)
  }
  B(-.643,1.22,.014,.729,.459,.556,white)
  B(-.704,1.222,-.274,.556,.381,.026,ink,'darkglass')
  for(let j=0;j<5;j++)B(.141+j*.17,1.177,.05,.146,.391,.191,[red,gold,blue,white,pine][j])
  P()
  // Long centre table on one side leaves a clear path to both sinks.
  const len=long?3.413:2.432,x=-1.207,z=6.51+(d-6.51)*.463
  shade(x,.142,z,len*1.45,2.492)
  B(x,.901,z,len,.079,.974,maple,'wood')
  for(const s of sides){
    for(const u of sides)B(x+s*(len/2-.166),.502,z+u*.357,.078,.803,.081,steel)
    for(let i=-1;i<=1;i++)stool(x+i*len*.306,z+.808*s,s===1?rand()*.161:PI-rand()*.191,h.paint)
  }
  for(let i=0;i<6;i++){
    const xx=x+rand()*1.8-.917,zz=z+rand()*.591-.29
    if(i%2)mug(xx,.943,zz,i%3?white:h.paint)
    else for(let j=0;j<3;j++)C(xx,.956+.027*j,zz,.289,.029,.294,paper)
  }
  B(x+.807,.984,z+.174,.444,.073,.441,0xbf904c,'wood',-.237)
  B(x+.807,1.023,z+.174,.331,.016,.341,red,'plain',-.237)
  notice(w-.094,1.739,7.898,-q,id+18)
  tag(w-.105,2.322,7.898,1.43,.29,'WASHING UP',h.paint,paper,-q)
  for(const xx of [-2.253,2.253]){
    B(xx,2.767,z,.658,.101,2.021,steel)
    for(const s of sides)B(xx+s*.153,2.706,z,.185,.028,1.914,0xffeed3,'lit')
  }
}
function corridor(h){
  const {c,d,w,paint}=h
  B(0,.021,d/2,2*w,.198,d,0x545060,'cloth')
  B(0,2.932,d/2,2*w,.129,d,0xe4ddcd)
  B(0,1.471,-.057,2*w,2.938,.119,0xd6c9b1)
  door(0,.113,PI,'EXIT',pine,1.521)
  tag(0,2.538,.139,1.273,.281,'↓   EXIT',0x14734d,paper,PI)
  for(const s of sides){
    const open=h.side===s||h.common
    for(const [z,len] of [[2.081,4.162],[5.897,1.394]]){
      B(s*c,1.462,z,.131,2.919,len,0xdcd4c0)
      B(s*(c-.081),.185,z,.042,.126,len,ink)
    }
    if(!open)B(s*c,1.462,4.684,.128,2.898,1.063,0xdbd3bd)
    const centre=s*(c+h.depth/2)
    B(centre,1.443,2.891,h.depth,2.887,.126,0xdcd1bf)
    B(centre,1.443,6.472,h.depth,2.892,.143,0xdcd1bf)
    B(s*w,1.443,1.446,.13,2.895,2.895,0xdcd1bf)
    B(s*w,1.443,(d+6.466)/2,.132,2.895,d-6.466,0xdcd1bf)
    if(!open)B(s*w,1.443,4.666,.127,2.895,3.671,0xdcd1bf)
    B(s*(c-.076),2.53,4.681,.163,.682,1.127,paint)
    for(let j of sides)B(s*(c-.081),1.157,4.684+j*.547,.133,2.177,.076,paint,'wood')
    if(open){
      tag(s*(c-.164),2.366,4.681,.886,.237,h.side===s?h.who:'Lounge',paint,paper,-s*q)
    }else door(s*(c-.148),4.68,-s*q,h.style==='pair'?'WC 1+2':h.suite?'06':'Shower',paint,.968)
    door(s*(c-.128),1.815,-s*q,s>0?'03':'04',paint)
    B(s*(w+.597)*.5,2.451,6.381,w-.612,.884,.188,0xe0d5c1)
    B(s*(c+.573)*.5,1.161,6.386,c-.593,2.23,.147,0xc6b49e)
    B(s*.64,1.15,6.271,.074,2.195,.089,paint)
  }
  B(0,2.574,6.393,1.473,.627,.184,paint)
  tag(0,2.478,6.274,1.649,.308,h.name,paint)
  tag(0,2.221,6.274,1.132,.15,'KITCHEN',paint,gold)
  for(const z of [1.499,4.664]){
    B(0,2.799,z,.461,.097,1.237,silver)
    B(0,2.746,z,.412,.029,1.168,0xffeddb,'lit')
  }
  tag(-h.side*(c-.118),1.529,3.284,.899,.221,'FIRE DOOR',red,paper,h.side*q)
  B(0,.129,.642,1.463,.018,1.103,ink,'cloth')
}
function actor(h,t){
  // A circuit around the clear side of the table. The figure pauses to
  // pour tea or look at the rota before turning back.
  const z=h.d-1.585
  const points=[[1.499,7.727],[1.492,z],[h.w-1.558,z],[h.w-1.558,7.722]]
  const time=(t+h.id*.62)%14, k=Math.floor(time/3.5)
  const [x0,z0]=points[k],[x1,z1]=points[(k+1)%4],[x2,z2]=points[(k+2)%4]
  const a=Math.atan2(x1-x0,z0-z1),b=Math.atan2(x2-x1,z1-z2)
  const delta=Math.atan2(sin(b-a),cos(b-a))
  const f=Math.min(1,(time-k*3.5)/2.32),u=f*f*(3-2*f)
  const x=x0+(x1-x0)*u, zz=z0+(z1-z0)*u
  cast.person({x,z:zz,y:.143,yaw:a+delta*Math.max(0,(time-k*3.5-2.32)/1.18),
    seed:8173+71*h.id,speed:Math.hypot(x1-x0,z1-z0)*6*f*(1-f)/2.32,phase:9.42*u},0)
  for(let i=0;i<6;i++){
    const age=(t*.839+i/6)%1
    E(h.w-1.311+.049*sin(age*5+t),1.41+.488*age,h.d-.544,.032+age*.027,.05,.038,0xafb4ae)
  }
}
function install(row,id){
  const [name,c,depth,dk,count,style,paint,side,who,drink,note,reply]=row
  const h={name,id,c,depth,count,style,paint,side,who,drink,reply,
    common:['Bluebell','Whitefields'].includes(name),lake:['Lakeside','Bluebell','Heronbank'].includes(name),
    double:style==='double',suite:style==='suite'||style==='double'}
  const w=h.w=c+depth,d=h.d=6.5+dk
  const lot=atlas.buildings.find(b=>b.name===name&&['halls','rootes','jack','arthur','bluebell','lakeside','westwood'].includes(b.type))
  if(!lot)throw Error('No hall for '+name)
  const yaw=lot.yaw||0,gap=lot.d/2+1.336
  const x=lot.x+gap*sin(yaw),z=lot.z-gap*cos(yaw)
  const blocks=[]
  const sidePoint=(s,u,v)=>[s*(c+v),4.67-u*s]
  const bedBlock=(u,v,xw,zd)=>blocks.push([...sidePoint(side,u,v),zd,xw])
  bedBlock(-1.319,.593,.787,.926)
  bedBlock(-.847,depth-.563,1.576,.77)
  bedBlock(-.692,depth-1.391,.428,.482)
  bedBlock(h.double?.897:1.096,depth-1.301,h.double?1.339:.968,2.052)
  if(h.suite)bedBlock(1.224,.729,1.112,1.433)
  if(style==='basin')bedBlock(1.196,.312,.69,.587)
  for(const s of sides){
    const mid=s*(c+depth/2)
    blocks.push([s*c,2.072,.178,4.187],[s*c,5.897,.178,1.422],
      [mid,2.891,depth,.126],[mid,6.472,depth,.146],[s*(c+.618)*.5,6.392,c-.601,.167])
    if(s!==side){
      if(!h.common)blocks.push([s*c,4.684,.23,1.065])
      else for(const [u,v,uw,dv] of [[1.245,depth*.52,.81,2.549],[.091,depth*.54,.84,1.387],[-1.513,depth*.52,.432,1.686]])
        blocks.push([...sidePoint(s,u,v),dv,uw])
    }
  }
  blocks.push([-1.207,6.51+(d-6.51)*.463,count>12?3.46:2.457,2.157],
    [0,d-.422,2*w,.914],[w-.429,d-(count>12?1.08:.623),.986,count>12?1.936:.975],[-w+.38,8.287,.856,2.943])
  const [rx,rz]=sidePoint(side,-.099,depth-1.684)
  rooms.add({name,x,z,yaw,w:2*w,d,door:1.432,seamless:false,blocks,sound:'quiet',aliases:['Halls','Tea round'],
    draw(){
      corridor(h)
      bedroom(h)
      if(h.common)common(h)
      kitchen(h)
      cast.person({x:-w+1.456,z:d-1.431,y:.143,yaw:PI-.294,seed:73647+id*317},0)
    },
    animate:t=>actor(h,t),
    lights:[[0,2.404,1.677,.773],[0,2.424,5.014,.719],[rx,2.487,rz,.793],
      [side*(w-.75),1.692,4.67+1.14*side,.36],[-rx,2.354,rz,.879],
      [-2.258,2.625,d-1.521,1.046],[2.258,2.625,d-1.521,1.097],[0,2.647,7.626,1.043]],
    zones:[{x:0,z:d-2.302,r:dk*.697,sound:'cafe',name:name+' kitchen'}],
    spots:[{x:rx,z:rz,title:who+'’s note',text:note},kettleCard(h)]
  })
}
halls.forEach(install)
})()
