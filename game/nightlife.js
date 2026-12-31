// Mill Weir • Closing time. Original room plans, frontages by Dee.
// Research and qualifications are in NIGHTLIFE.md. Local +Z is inward.
(() => {
'use strict'
const {box:B,cyl:C,ball:E,sign:S,push:T,pop:P,shadow:shade}=G
const {sin,cos,PI,max,min,abs}=Math, Q=PI/2, sides=[-1,1]
const ink=0x12111a, iron=0x29282d, silver=0xb3b5b9, white=0xf4f3e9, cream=0xfce5bc,
  amber=0xffc551, red=0xcc2825, rose=0xff325f, mint=0x30f6c5, sky=0x2ca9fd, blue=0x2968ea,
  violet=0xb047e2, plum=0x3f2141, plumLight=0x8f416d, brick=0x853e32, oak=0x995435, gold=0xcc8843,
  pine=0x25644d, walnut=0x462922, wine=0x6d2534
const clip=(v)=>min(1,max(0,v))
const mascot=(x,y,z,yaw,seed,lod=1)=>cast.person({x,y,z,yaw,seed,rest:1,social:true},lod)
function add(name,offset,a){
  let b=atlas.buildings.find(o=>o.venue===name)
  if(!b)throw Error('No venue lot for '+name)
  const {x,z}=rooms.worldPoint(b,offset(b.w),-b.d/2-.515)
  rooms.add({name,x,z,yaw:b.yaw,...a})
}
function plaque(x,y,z,w,h,text,bg=ink,fg=cream,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.047,h+.047,.061,bg)
  S(0,0,-.039,w,h,text,bg,fg)
  P()
}
function shell(w,d,h,col,door,mat='plain'){
  B(0,h+.088,d/2,w,.176,d,iron)
  for(let s of sides){
    B(s*(w/2+.09),h/2,d/2,.18,h,d,col,mat)
    B(0,h/2,s<0?-.09:d+.09,w,h,.18,col,mat)
    B(s*(w/2-.026),.214,d/2,.092,.207,d,ink)
  }
  T(0,.12,.075,PI)
  B(0,1.226,0,2.31,2.452,.119,ink)
  for(let k of sides){
    B(k*.565,1.214,-.074,1.069,2.383,.098,door)
    B(k*.565,1.596,-.14,.782,1.097,.061,0x303844,'darkglass')
    B(k*.565,1.064,-.191,1.011,.107,.121,silver,'metal')
    B(k*.565,.181,-.144,1.029,.274,.049,iron,'metal')
  }
  plaque(0,2.653,-.045,1.423,.325,'↓   EXIT',0x186740,white)
  B(0,2.849,-.087,1.386,.04,.118,0x86f7bb,'lit')
  P()
}
function flat(w,d,col,material='plain'){B(0,.04,d/2,w,.16,d,col,material)}
function counter(u,y,v,span,finish,neon,angle){
  T(u,y,v,angle)
  B(0,1.227,2.131,span,2.414,.227,iron,'metal')
  B(0,.57,.139,span,1.123,.719,finish,'wood')
  B(0,1.097,.096,span+.048,.127,.874,ink)
  B(0,1.007,-.246,span,.053,.046,neon,'lit')
  B(0,.171,-.246,span,.026,.046,neon,'lit')
  for(let y of [1.22,1.873]){
    B(0,y,1.913,span,.091,.366,silver,'metal')
    for(let j=0;j<span*3-1;j++){
      const a=.397-span/2+j*.331
      C(a,y+.194,1.864,.133,.316,.133,[pine,brick,plum,blue,gold][j%5],'metal')
      C(a,y+.395,1.864,.063,.131,.068,j%2?mint:gold)
      C(a,y+.223,1.864,.14,.153,.143,j%2?cream:neon)
    }
  }
  for(let s of sides){
    let a=s*span*.257
    B(a,1.367,.108,.487,.393,.179,ink,'metal',0,-.182)
    for(let j=1;j<5;j++)C(a+s*j*.211,1.257,.086,.105,.197,.098,white,'metal')
  }
  mascot(.46,0,1.263,.133,522,0)
  P()
}
function banquette(x,y,z,angle,width,col){
  T(x,y,z,angle)
  B(0,.201,0,width,.426,.74,ink)
  B(0,.435,0,width,.19,.741,col,'cloth')
  B(0,.803,.274,width,.752,.291,col,'cloth',0,.105)
  for(let i=1;i<width*3;i++)E(-width/2+i*.327,.857,.129,.046,.047,.049,silver)
  for(let s of sides)B(s*(width/2-.109),.476,0,.22,.51,.792,col,'cloth')
  C(0,.333,-.847,.112,.65,.112,iron,'metal')
  C(0,.64,-.847,.827,.079,.827,ink,'metal')
  for(let s of sides)C(s*.144,.766,-.793+s*.062,.092,.177,.091,s===1?red:amber)
  P()
}
function turntable(u,y,v,length,tint,angle=0){
  T(u,y,v,angle)
  B(0,.595,0,length,1.21,.931,ink)
  for(let i=0;i<3;i++)B(0,.772-i*.167,-.475,length,.059,.035,tint,'lit')
  for(let s of sides){
    C(s*.627,1.233,-.058,.568,.077,.566,iron)
    C(s*.627,1.278,-.058,.198,.023,.196,tint,'lit')
    B(s*(length/2+.407),.933,0,.764,1.876,.698,iron,'metal')
    for(let j=0;j<2;j++){
      C(s*(length/2+.407),.486+j*.807,-.362,.61,.095,.61,ink,'metal',0,Q)
      C(s*(length/2+.407),.486+j*.807,-.426,.268,.067,.268,0x4d4953,'metal',0,Q)
    }
  }
  mascot(0,0,.916,0,627,0)
  P()
}
function spot(x,z,title,text,actions){return {x,z,title,text,actions}}
let takeaway='',lampMode=0,shotTime=-9
function order(s){return ()=>{takeaway=s;game.say(s+'  ·  Number 38, by the till',4)}}
function viallis(){
  shell(8,11,3.3,white,red)
  flat(8,11,0xded5bd,'stone')
  for(let j=-7;j<8;j++)B(j*.5,.125,5.5,.008,.007,11,iron)
  for(let j=1;j<22;j++)B(0,.126,j*.5,8,.006,.01,iron)
  for(let s of sides){
    B(3.967*s,1.46,5.5,.081,.377,11,red)
    B(3.929*s,.792,5.5,.149,1.122,11,0xb8afa2)
    for(let i=1;i<5;i++){
      B(s*3.767,2.047,i*1.374,.257,1.497,1.341,red)
      B(s*3.642,2.047,i*1.374,.054,1.306,1.241,0x394958,'darkglass')
      C(s*3.415,.42,i*1.173,.087,.676,.087,silver,'metal')
      C(s*3.415,.742,i*1.173,.416,.11,.416,red)
    }
    B(s*3.623,1.139,3.31,.75,.094,5.811,oak,'wood')
    for(let v of [2,5.26,8.794])B(1.884*s,3.261,v,2.314,.075,.23,white,'lit')
  }
  B(0,.626,6.364,7.991,1.073,.942,red)
  B(0,1.158,6.364,8,.108,1.095,silver,'metal')
  B(0,1.866,6.617,7.987,.069,.679,white,'lit')
  for(let i=-2;i<=2;i++)B(i*1.912,1.525,6.38,.054,.641,.051,silver,'metal')
  for(let j=-3;j<=3;j++){
    B(j*1.07,.693,5.889,.999,.716,.059,0xb12424)
    B(j*1.07,1.237,6.523,.936,.067,.472,iron,'metal')
    B(j*1.07,1.28,6.538,.856,.039,.399,[pine,gold,red,cream,brick,amber,white][j+3])
  }
  plaque(0,.693,5.819,2.762,.519,'Vialli’s',red,white)
  for(let i=0;i<4;i++){
    let u=-2.919+i*1.947
    B(u,2.68,7.412,1.949,1.039,.17,red)
    plaque(u,2.963,7.272,1.829,.263,['PIZZAS','BURGERS','KEBABS','CHIPS'][i],red,white)
    for(let j=0;j<3;j++)plaque(u,2.687-j*.188,7.272,1.826,.153,[
      ['MARGHERITA','HAWAIIAN','PEPPERONI'],['QUARTER','CHEESE','CHICKEN'],['DONER','SHISH','MIXED'],['LARGE','CHEESY CHIPS','GARLIC MAYO']
    ][i][j],cream,ink)
  }
  B(0,.647,10.302,7.981,1.124,1.309,silver,'metal')
  for(let s of sides)B(s*2.436,1.834,10.38,1.337,1.487,.654,iron,'metal')
  for(let j=0;j<6;j++)C(-3.092+j*.269,1.366,6.054,.147,.296,.141,[red,amber,white][j%3])
  B(2.421,1.35,6.216,.692,.319,.513,iron,'metal')
  plaque(2.421,1.414,5.935,.565,.174,'ORDER',ink,mint)
  mascot(.921,.12,7.574,.085,774,0)
  mascot(-2.234,.12,4.973,2.954,611,0)
}
function snack(t){
  for(let s of sides){
    C(s*2.436,1.894,9.719,.031,1.451,.032,silver,'metal')
    for(let j=0;j<9;j++){
      const size=.264+.037*j
      C(s*2.436,1.298+.118*j,9.719,size,.125,size, j%2?oak:gold,'wood',t*.727+.126*j)
    }
  }
  if(takeaway){
    T(1.731,1.226,5.998)
    B(0,0,0,.424,.123,.331,white)
    for(let j=0;j<19;j++)B(.146*cos(j),.066+.003*j,.102*sin(j*3),.134,.026,.027,amber,'plain',j)
    if(takeaway==='Cheesy chips')for(let j=0;j<9;j++)B(.133*cos(j),.14,.108*sin(j*3),.098,.019,.013,cream,'plain',.555*j)
    if(takeaway==='Chips and mayo')C(-.251,.074,0,.113,.138,.119,white)
    B(0,.178,.14,.413,.286,.019,white,'plain',0,.388)
    P()
  }
}
add("Vialli's",w=>-w*.205/2-(w-w*.205)*.199,{
  w:8,d:11,door:1.72,sound:'cafe',draw:viallis,animate:snack,
  lights:[[-2,2.98,4,1.19],[2,2.98,4,1.19],[0,2.409,7.72,1.331]],
  blocks:[[0,8.413,8,5.168],[-3.511,3.212,1.133,5.749],[3.511,3.212,1.133,5.749],[-2.234,4.973,.47,.39]],
  spots:[spot(1.47,5.535,'Number thirty-eight','“Chips, was it? What on them?” Behind you a man in a pirate hat is patiently trying to find the chip in his debit card.',[
    ['Just chips',order('Chips')],['Cheese',order('Cheesy chips')],['Garlic mayo',order('Chips and mayo')]]),
    spot(-2.952,2.856,'Seat by the window','A bus ticket folded into a salt cellar. The return half of a week’s shopping list. In the space for cereal somebody’s drawn a tiny map of the way home.')],
})
function backline(){
  // The microphone and a guitar on a stand wait for the next band.
  T(-1.693,.579,14.376)
  C(.33,.721,.116,.038,1.442,.038,silver,'metal')
  C(.33,.027,.116,.284,.045,.284,iron,'metal')
  C(.33,1.409,.116,.072,.222,.072,silver,'metal',0,-1.23)
  E(.332,1.453,.044,.113,.113,.123,ink)
  T(-.23,.04,.373,0,.143,-.219)
  E(0,.251,0,.466,.477,.142,oak,'wood')
  E(0,.476,0,.357,.311,.136,oak,'wood')
  C(0,.374,-.067,.132,.036,.132,ink,'plain',0,Q)
  B(0,.873,0,.076,.789,.069,walnut,'wood')
  for(let j=0;j<9;j++)B(0,.587+.051*j,-.037,.072,.005,.011,silver)
  P();P()
  for(let j=-4;j<=4;j++){
    C(j*.802,3.656,15.338,.204,.327,.207,ink,'metal',0,.574)
    C(j*.802,3.513,15.239,.161,.071,.162,j%2?rose:amber,'lit',0,.574)
  }
  B(0,3.838,15.421,7.4,.134,.117,iron,'metal')
  for(let s of sides){
    for(let j=1;j<=15;j++){
      const v=(j+.5)*.943
      B(s*6.643,3.222+.169*cos(v),v,.023,.025,.966,iron,'plain',0,.188*sin(v))
    }
  }
  // Gig bills overlap in layers on the bare brick.
  const copy=[['THU','OPEN MIC'],['FRI','BANDS'],['SAT','BASEMENT'],['MON','KELSEY’S']]
  for(let j=0;j<4;j++){
    T(6.902,2.064,6.313+j*1.43,-Q,0,.043*sin(j*6.84))
    const col=[pine,blue,wine,iron][j]
    B(0,0,0,1.216,1.723,.076,cream)
    B(0,0,-.046,1.125,1.626,.045,col)
    S(0,.499,-.076,.991,.413,copy[j][0],col,white)
    S(0,.097,-.076,1.052,.259,copy[j][1],col,amber)
    for(let i=0;i<9;i++)B((i-4)*.097,-.361,-.079,.065,.27+.231*cos(i-j),.043,i%2?amber:cream)
    P()
  }
  for(let [u,v] of [[-4,11.77],[-1.629,9.551]]){
    C(u,.57,v,.184,.827,.174,iron,'metal')
    C(u,.189,v,.789,.141,.784,ink,'metal')
    C(u,1.064,v,1.191,.129,1.197,walnut,'wood')
    for(let s of sides){
      C(u+.26*s,1.204,v,.106,.174,.101,gold)
      C(u+.26*s,1.297,v,.106,.022,.101,white)
    }
  }
  // Some people stay to watch even when there's nothing on the stage.
  for(let [u,v,a,n] of [[-3.794,5.2,-1.571,684],[-3.492,6.004,-2.492,543],[4.417,9.199,2.592,993],[5.121,11.194,-.368,672],[3.838,6.364,-1.64,318],[-1.11,10.421,-.913,642],[-3.192,11.893,-1.281,714],[-2.361,9.088,2.126,374]]){
    mascot(u,.12,v,a,n,0)
  }
}
function preparations(t){
  T(-2.832,.12,5.474,-.851)
  C(0,.425,0,.077,.797,.077,silver,'metal')
  C(0,.818,0,.869,.077,.869,iron)
  C(0,.038,0,.479,.074,.478,ink)
  for(let j=0;j<4;j++)C(j*.119-.239,.87+j*.012,0,.087,.032+j*.025,.087,gold,'metal')
  B(0,.861,.166,.232,.012,.149,cream)
  P()
  mascot(-3.442,.12,5.768,1.174+.131*cos(t),927,0)
}

function kelsey(){
  backline()
  shell(14,17,4.31,brick,iron,'brick')
  flat(14,17,oak,'wood')
  counter(-4.752,.12,6.343,8.605,walnut,amber,Q)
  plaque(-6.674,3.021,6.343,4.681,.533,'KELSEY’S',wine,cream,Q)
  // Free pool, a football table and a small live stage.
  T(2.363,.12,6.022)
  for(let s of sides)for(let j of sides)B(.534*s,.412,1.069*j,.174,.802,.173,walnut,'wood')
  B(0,.701,0,1.497,.28,2.688,walnut,'wood')
  B(0,.84,0,1.306,.036,2.446,pine,'cloth')
  for(let s of sides){
    B(s*.715,.871,0,.155,.081,2.66,oak,'wood')
    B(0,.871,s*1.273,1.48,.073,.156,oak,'wood')
    for(let j=-1;j<=1;j++)C(s*.644,.904,j*1.196,.127,.023,.127,ink)
  }
  B(.782,.917,-.237,.032,.044,1.164,cream,'wood')
  G.roof(0,2.418,0,1.18,.474,2.25,pine,'metal')
  B(0,2.172,0,1.134,.024,2.15,cream,'lit')
  for(let s of sides)B(0,3.404,.742*s,.036,1.758,.034,ink)
  P()
  T(4.866,.12,10.24)
  B(0,.797,0,1.594,.227,.818,oak,'wood')
  B(0,.931,0,1.518,.063,.768,pine)
  for(let s of sides)for(let j of sides)B(s*.56,.373,j*.287,.111,.707,.119,ink)
  for(let j=-3;j<=3;j++){
    B(j*.205,1.022,0,.038,.038,1.13,silver,'metal')
    for(let s of sides)B(j*.205,1.036,s*.221,.069,.201,.081,j%2?red:blue)
  }
  P()
  B(0,.344,15.117,8.171,.468,3.746,iron)
  plaque(0,3.161,16.923,5.79,.85,'CHEAP   MONDAYS',ink,amber)
  for(let s of sides){
    B(s*3.046,1.379,14.859,1.025,1.598,.921,ink)
    for(let j=0;j<2;j++)C(s*3.046,1.086+j*.626,14.35,.563,.086,.557,iron,'metal',0,Q)
  }
  for(let j=-1;j<=1;j++)C(j*.597,1.149,15.59,.659,.494,.644,wine,'metal')
  C(0,.986,15.19,.933,.74,.933,white,'metal',0,Q)
  for(let s of sides){
    C(s*.912,1.201,15.5,.029,1.281,.028,silver,'metal')
    C(s*.912,1.796,15.5,.635,.053,.626,gold,'metal')
  }
  for(let i=-2;i<=2;i++)banquette(6.686,.12,3.14+2.322*i/2,-Q,1.11,wine)
  for(let j=1;j<17;j++)for(let s of sides){
    let v=j*.943
    E(s*6.64,3.192+.189*cos(v),v,.139,.184,.141,amber,'lit')
  }
}
function pool(t){
  T(2.363,.12,6.022)
  let p=shotTime<0?0:clip((t-shotTime)*1.9),q=shotTime<0?0:clip((t-shotTime-.43)*1.46)
  E(.049,.896,-.882+p*.932,.073,.073,.073,white)
  if(q<1)E(.053+.588*q,.896,.139+1.044*q,.073,.073,.073,ink)
  for(let j=0;j<6;j++)E(.414*sin(j*2),.896,.604+.162*cos(j),.072,.072,.072,j%2?red:amber)
  P()
}
add("Kelsey's",()=>0,{
  w:14,d:17,sound:'pub',draw:kelsey,animate:pool,
  lights:[[-4,2.746,5,1.226],[2.36,2.15,6.01,1.344],[3.4,3.26,11,.71],[-1,3.414,13.56,.94]],
  blocks:[[-4,11.77,1.132,1.132],[-1.629,9.551,1.132,1.132],[-5.716,6.343,2.914,8.605],[2.363,6.022,1.601,2.691],[4.866,10.24,1.64,1.213],[0,15.117,8.171,3.746],[6.281,3.14,1.568,5.81]],
  spots:[spot(1.263,5.113,'Winner stays on','You’ve got the black. Bottom left, past the three people trying to remember where the chalk went.',[
    ['Call the pocket',()=>{shotTime=game.time;game.say('Straight in. They want a rematch.',3)}],['Pass the cue']]),
    spot(0,12.611,'The running order','Three names are crossed out. Four are written in. One of the bands has left their drummer’s bicycle chained to the fire escape.'),
    spot(4.761,9.311,'Table football','The red keeper is playing with his back to the game. It’s a bold approach to the second half.')],
  zones:[{x:0,z:15.25,r:5,name:'Live at Kelsey’s',sound:'club'}],
})
function shades(){
  shell(9.6,13.6,3.658,plum,ink)
  flat(9.6,13.6,wine,'cloth')
  counter(2.56,.12,4.681,4.18,wine,rose,-Q)
  for(let s of sides){
    for(let v of [8.358,11.581])banquette(4.431*s,.12,v,-Q*s,2.919,wine)
    for(let j=1;j<13;j++){
      B(4.766*s,1.946,j,.093,2.896,.922,0x644052,'darkglass')
      B(4.671*s,3.304,j,.035,.048,.939,rose,'lit')
    }
  }
  C(0,.311,10.796,3.119,.382,3.119,ink)
  C(0,.484,10.796,3.135,.044,3.135,rose,'lit')
  C(0,.513,10.796,3.081,.038,3.081,iron)
  C(0,2.058,10.796,.063,3.238,.063,silver,'metal')
  C(0,3.539,10.796,2.967,.104,2.967,wine)
  plaque(0,2.501,13.245,3.786,.611,'S H A D E S',ink,silver)
  for(let j=-10;j<=10;j++)C(j*.423,1.887,13.491,.494,3.523,.224,j%2?wine:plum,'cloth')

}
add('Shades',()=>0,{
  w:9.6,d:13.6,door:1.96,sound:'quiet',draw:shades,animate:preparations,
  lights:[[2.343,2.91,4.62,.605],[0,3.417,10.79,.688]],
  blocks:[[-2.832,5.474,.822,.822],[3.676,4.681,2.688,4.247],[0,10.796,3.061,3.061],[-4,10,1.666,6.455],[4,10,1.666,6.455]],
  spots:[spot(1.483,4.401,'Before opening','Somebody is counting pound coins into little plastic bags. “Put your coat there if you like. Mind the paint.”'),
    spot(0,8.619,'Lighting check','A little square of masking tape on the desk. In black marker, “Red 4. Leave it alone.”')]
})
function club(neon){
  const low=.12,high=2.356,y=neon?low:high,Y=neon?high:low
  const color=neon?rose:mint,w=15,d=31,h=6.421
  const floor=(_,v)=>y+(Y-y)*clip((v-15)/4)
  const blocks=[[-6.229,6.484,2.742,7.933],[5.821,11.68,3.631,4.837],[0,29.729,5.343,2.591],[-6.219,24.641,2.732,7.741]]
  for(let s of sides)blocks.push([4.451*s,17,6.075,4.056])
  for(let v of [4.61,24.499])blocks.push([6.649,v,1.878,v<10?7.011:9.726])
  if(neon)blocks.push([4.964,5.542,.32,.47])
  // People keep their own bit of floor. Leave the centre lane open
  // through both rooms and keep the upstairs landing free.
  const crowd=[],moving=[]
  for(let j=0;j<19;j++){
    const upper=j>10,v=j%5
    const cx=(j%2?1:-1)*(3.329+(j%3)*.389)
    const cz=upper?20.648+v*1.744:j===10?2.895:4.476+v*1.976
    crowd.push([neon?cx*.852:cx,upper?Y:y,cz+(neon?.326:0),(cx>0?-1.844:1.733)+.226*cos(j),j+(neon?11:4),j*.51])
  }
  for(let j=0;j<11;j++){
    const upper=j>5,v=upper?j-6:j
    const a=(v%2?1:-1)*(1.496+.475*sin(j*3.87+neon*1.5))
    moving.push([a,upper?Y:y,(upper?21.738:5.108)+v*1.366,a<0?2.233:-2.091,j+(neon?32:7)])
  }
  for(const [x,,z] of [...crowd,...moving])blocks.push([x,z,.35,.315])
  function draw(){
    T(0,y-.12,0)
    shell(w,d,h-y+.12,neon?plum:iron,neon?plumLight:ink)
    P()
    if(y>.12){
      for(let s of sides)B(7.579*s,1.179,d/2,.185,2.367,d,iron)
      B(0,1.178,d+.077,w,2.366,.157,iron)
    }
    B(0,y-.08,7.5,w,.16,15,neon?0x262138:0x4b4c53)
    B(0,Y-.08,25,w,.16,12,neon?plum:ink)
    for(let s of sides){
      B(4.514*s,2.922,17,6,5.842,4.028,neon?plum:iron)
      B(1.518*s,3.012,14.974,.097,5.222,.088,color,'lit')
    }
    for(let j=0;j<13;j++){
      let z=15+(j+.5)*4/13,h=floor(0,z)
      B(0,h-.146,z,3,.292,.317,iron)
      B(0,h,z-.135,2.953,.027,.025,color,'lit')
    }
    plaque(0,5.139,14.944,2.889,.44,neon?'UPSTAIRS':'↓   LED ROOM',ink,color)
    counter(-5.253,y,6.484,7.921,ink,color,Q)
    counter(-5.253,Y,24.641,7.726,ink,color,Q)
    turntable(5.921,y,11.68,3.524,color,-Q)
    turntable(0,Y,29.652,3.56,neon?violet:blue)
    plaque(-4.218,y+2.987,14.902,4.231,.687,neon?'N E O N':'S M A C K',ink,color)
    clubFit(neon,y,Y)
    for(const pose of crowd)dancer(...pose)
  }
  add(neon?'Neon':'Smack',w=>neon?0:-.122*w,{
    w,d,draw,blocks,floor,sound:'club',
    animate:t=>{for(const pose of moving)dancer(...pose,t);dance(t,neon,y,Y)},
    lights:[[-2.74,y+2.85,6.1,-2.945],[3.734,y+3.181,11.62,-3.537],[-3.257,Y+3.066,23,-3.587],[0,Y+2.775,28.44,-3.09]],
    spots:neon?[spot(4.583,10.532,'Request slip','A receipt from the church stop. On the back, “Play the one we danced to in Freshers.” The DJ turns it over, looking for a year.'),
      spot(0,27.167,'The last coat','The cloakroom ticket is stapled to a library slip. Your book is overdue. Your coat is still here.')]:
      [spot(3.659,11.154,'Switch the LEDs','Three light cues on a strip of white tape. The engineer presses the headset tighter to one ear.',[
        ['Lagoon',()=>{lampMode=0}],['Cherry',()=>{lampMode=1}],['Ultraviolet',()=>{lampMode=2}]]),
       spot(0,27.167,'Low ceiling','A hoop earring, distilled water and a strip of plasters on the shelf. “If you find the other one, put it in the till.”')],
    zones:[{x:0,z:24.792,r:8.219,name:neon?'Neon upstairs':'Smack · LED room',sound:'club'}]
  })
}
// Articulated dancers. Reuse the street tailor's shirt, trainer and face
// meshes. A soft upper cuff covers the exact elbow rather than extending
// the hard edge of a cylinder up towards the cheek.
function dancer(x,y,z,bearing,seed,t){
  const S=window.game,v=S?.room&&S.view?rooms.local(S.room,S.view):null
  const near=!v||(x-v.x)**2+(z-v.z)**2<67
  const style=Math.imul(seed+37,0x9e3779b1)>>>0
  const coats=[0xbb3951,0x6754af,white,0x253653,0x923665,0x165793,ink,gold,0x2761a0,0x116557,plum]
  const skin=[0xe2a471,0xc28665,0x8d503c,0xf0ba8c,0x865038][style%5]
  const coat=coats[(style>>>8)%coats.length],locks=[ink,walnut,0xc4825b,iron,0x6d4328][(style>>>15)%5]
  const jeans=[0x13182d,0x191521,0x243854,0x252530][(style>>>6)%4]
  const foot=seed%3?ink:cream,mode=(style>>>13)%7
  const beat=(5.983+(style%4)*.086)*t+seed*7.165,phase=sin(beat)
  const height=.924+(style>>>20)%16*.009,frame=.923+.039*((style>>>17)%5)
  const sway=.071*phase,hip=height*(.86+.042*cos(beat*2)),step=.046*cos(.48*beat)
  const E=near?G.ball:G.purl
  function sleeve(x,y,z,a,b,c,w,col,cloth='cloth'){
    const dx=a-x,dy=b-y,dz=c-z,h=Math.hypot(dx,dz),len=Math.hypot(h,dy)
    const part=near?G.sleeve:G.pleat
    part((x+a)/2,(y+b)/2,(z+c)/2,w/.14,(len+.078)/.336,w/.132,col,cloth,
      Math.atan2(dz,dx),0,-Math.atan2(h,dy))
  }
  T(x,y,z,bearing+.189*sin(beat*.5))
  shade(0,.015,0,.69,.72)
  for(let s of sides){
    const l=s*(.139+.044*sin(seed)),lift=.085*max(0,s*phase)
    const h=.072+lift,knee=.425*height+lift*.45
    const m=l*.8+sway*.39,a=-.106+step*s
    G.trainer(l,h,step*s,1,1,1,foot,'cloth',s*.151)
    if(near)G.trainer(l,h-.044,step*s,1.074,.266,1.075,cream,'cloth',s*.151)
    sleeve(l,h,step*s,m,knee,a,.138,jeans)
    sleeve(m,knee,a,sway+.09*s,hip,0,.179,jeans)
  }
  T(sway,hip,0,.253*phase,-.061,.057*phase)
  E(0,.03,0,.398,.18,.272,jeans,'cloth')
  G.outerwear(0,.272*height,0,frame,height,.97,coat,'cloth')
  C(0,.57*height,0,.124,.149*height,.127,skin,'skin')
  if(mode===1||mode===4){
    E(0,.505*height,0,.285,.115,.298,mode===1?iron:coat,'cloth')
    E(0,.386*height,.134,.306,.226,.17,mode===1?iron:coat,'cloth')
  }
  T(0,.713*height,-.018,-.297*phase,.114*cos(beat),-.065*phase)
  if(near){
    G.face(0,0,0,1.044,1.064,1.041,skin,'skin')
    G.fringe(0,0,0,1.044,1.064,1.041,locks,'wool')
    for(let s of sides){
      E(.093*s,-.017,0,.042,.068,.039,skin,'skin')
      E(.039*s,.004,-.103,.032,.014,.017,white)
      E(.039*s,.003,-.108,.014,.013,.015,ink)
      E(.043*s,.023,-.103,.049,.009,.013,locks)
      if(mode===3)E(.094*s,-.051,.001,.022,.041,.021,gold,'metal')
    }
    E(0,-.069,-.118,.052,.01+.015*max(0,phase),.012,walnut)
  }else{
    E(0,0,0,.212,.266,.249,skin,'skin')
    E(0,.056,.03,.232,.221,.251,locks,'cloth')
  }
  if(mode===0||mode===3||mode===5)E(.002,-.094,.103,.235,.347,.129,locks,'wool')
  if(mode===6)E(.003,.131,.081,.147,.133,.151,locks,'wool')
  P()
  for(let s of sides){
    const raised=mode===2||mode===4||s===1&&mode===0
    const swing=sin(s*beat+seed)
    const reach=s*(.266+(raised?.074:.051)+.071*swing)
    const shoulder=.464*height,elbow=shoulder+(raised?.247:-.223)+.041*cos(beat+s)
    const z=-.115+.065*cos(beat)
    const wrist=elbow+(raised?.226:.128)+.067*swing
    const a=reach+s*(raised?.061:-.09)+.073*phase,c=z-(raised?.12:.201)
    const short=mode===1||mode===3||mode===5
    sleeve(reach,elbow,z,s*.188*frame,shoulder,0,.157,coat)
    E(.193*s*frame,shoulder,0,.182,.158,.169,coat,'cloth')
    sleeve(a,wrist,c,reach,elbow,z,.108,short?skin:coat,short?'skin':'cloth')
    T(a,wrist,c,s*.15,raised?-.45:-1.11)
    E(0,.027,0,.099,.136,.101,skin,'skin')
    if(near){
      E(-s*.042,.03,-.032,.036,.072,.063,skin,'skin')
      C(0,-.021,0,.111,.029,.118,(style>>>7)%3?rose:mint,'cloth')
    }
    P()
  }
  P();P()
}
function arch(x,y,z,width,height,col){
  const r=width*.5,cy=y+height-r
  for(let s of sides)B(x+r*s,(y+cy)/2,z,.089,cy-y,.137,col,'lit')
  for(let j=0;j<17;j++){
    const a=(j+.5)*PI/17
    B(x+r*cos(a),cy+r*sin(a),z,.095,r*PI/17+.039,.137,col,'lit',0,0,a)
  }
}
function clubFit(neon,y,Y){
  const c=neon?rose:mint
  for(let v of [3,6.2,9.4,12.6,21.8,25,28.2]){
    const level=v<15?y:Y
    B(0,level+3.721,v,14.997,.184,.157,iron,'metal')
    for(let j=-3;j<=3;j++){
      C(j*1.844,level+3.544,v,.164,.237,.174,ink,'metal')
      C(j*1.844,level+3.422,v,.16,.043,.178,j%2?c:blue,'lit')
    }
  }
  for(let s of sides){
    for(let [z,h] of [[7.5,y],[25,Y]]){
      B(s*7.44,h+3.261,z,.086,.112,z>15?11.81:14.97,c,'lit')
      B(s*7.436,h+.19,z,.106,.053,z>15?11.81:14.97,c,'lit')
    }
    B(s*1.442,(y+Y)/2+.979,17,.058,.058,4.638,silver,'metal',0,Math.atan((y-Y)/4))
    for(let j=0;j<=4;j++)B(s*1.454,y+(Y-y)*j/4+.465,15+j,.062,1.039,.061,iron,'metal')
  }
  if(neon){
    // The old cinema is the cue for the glowing proscenium and balcony.
    for(let i=0;i<3;i++)arch(-4.299,y+.32,14.82-i*.09,4.859-i*.436,3.911-i*.205,i%2?violet:rose)
    for(let i=0;i<3;i++)arch(0,Y+.06,30.75-i*.12,5.366-i*.453,3.847-i*.248,i%2?rose:violet)
    for(let j=0;j<2;j++){
      T(7.275,y,3.967+3.088*j,-Q)
      arch(0,.05,0,2.773,3.532,j?sky:rose)
      plaque(0,2.119,-.114,2.301,.407,j?'ONE MORE':'FRIDAY',ink,rose)
      P()
    }
    // Red curtain, original lettering, arc lights on the old stage line.
    for(let j=0;j<13;j++)C(2.364+j*.369,y+2,14.924,.388,4.01,.224,j%2?plumLight:wine,'cloth')
    for(let j=-2;j<=2;j++){
      B(j*2.093,y+.011,10.169,.038,.015,8.414,0x664965)
      B(0,y+.012,10.169+j*2.09,8.398,.018,.024,0x805763)
    }
    plaque(4.445,y+2.576,14.692,3.297,.506,'BATH CINEMA',ink,white)
    B(0,y+3.243,5.542,14.973,.441,.447,plum)
    B(0,y+3.011,5.314,14.963,.038,.048,rose,'lit')
    for(let s of sides)B(4.964*s,y+1.57,5.542,.322,3.134,.471,plum)
    for(let j=0;j<29;j++)B(0,Y+3.191,19.743+j*.382,9.9,.043,.068,j%4?violet:rose,'lit')
    plaque(4.71,Y+2.738,30.881,3.514,.453,'NEON   /   UPSTAIRS',ink,rose)
  }else{
    // Monochrome vinyl, wireframe walls, a strip of instant photographs.
    for(let i=-5;i<=5;i++){
      for(let s of sides){
        let shift=1.104*i,span=9.6-abs(shift)*1.53
        B(shift*.5,y+.008,8.829-shift*.5*s,.117,.012,span,0xbfbeca,'plain',-s*PI/4)
        B(7.423,y+1.868,7.224+.935*i,.063,.047,4.124,s===1?white:mint,'metal',0,s*1.061)
      }
    }
    let rand=G.rand(2016)
    for(let i=0;i<28;i++){
      T(-6.916+.389*(i%14),y+1.21+.616*Math.floor(i/14),14.761,0,0,rand()*.2-.1)
      B(0,0,0,.341,.429,.046,white)
      B(0,.031,-.032,.293,.292,.033,[iron,plum,blue,wine][i%4])
      E(-.034,.049,-.057,.102,.132,.025,cream)
      E(.071,.025,-.054,.092,.119,.025,gold)
      P()
    }
    B(0,Y+3.058,25,14.833,.178,11.971,ink)
    for(let j=0;j<18;j++){
      B(0,Y+2.942,19.378+j*.624,14.852,.047,.111,0x263659,'lit')
      for(let s of sides)B(s*7.326,Y+1.517,19.378+j*.624,.114,2.90,.107,0x28335d,'lit')
    }
    for(let j=-9;j<=9;j++)B(j*.68,Y+1.571,30.851,.22,2.743,.129,0x25284c,'lit')
    plaque(0,Y+2.507,30.654,3.59,.434,'S M A C K',ink,mint)
  }
  for(let j=0;j<3;j++)banquette(7.117,Y,21.136+j*3.368,-Q,2.875,neon?plumLight:iron)
  for(let j=0;j<3;j++)banquette(7.117,y,2.211+j*2.333,-Q,2.146,neon?wine:ink)
}
function dance(t,neon,y,Y){
  if(neon){
    T(.6,y+3.348,9.516,t*.513)
    C(0,1.605,0,.034,3.21,.034,silver,'metal')
    E(0,0,0,.874,.874,.874,silver,'metal')
    for(let j=0;j<12;j++){
      let a=j*PI/6
      for(let i of sides)B(.421*sin(a),.126*i,-.421*cos(a),.191,.193,.041,[violet,sky,white,rose][(j+i+1)%4],'lit',a)
    }
    P()
    for(let j=0;j<9;j++){
      let a=.851*t+j*.698,b=1.917*t+j*.617
      C(3.517*sin(a),y+.035+(.002*j),9.111+3.795*cos(b),.267,.007,.301,j%2?rose:sky,'lit')
    }
  }else{
    // A slowly travelling wave, no strobe.
    let pair=[[mint,blue],[rose,amber],[violet,white]][lampMode]
    for(let i=0;i<18;i++){
      let z=19.378+i*.624,lift=.5+.5*sin(.671*i-1.827*t),color=pair[i%2]
      B(0,Y+2.893,z,.47+13.894*lift,.028,.134,color,'lit')
      for(let s of sides)B(s*7.269,Y+2.812-lift*1.347,z,.056,.218+2.673*lift,.139,color,'lit')
    }
    for(let j=-9;j<=9;j++){
      let h=1.49+1.039*cos(j*1.368+t*2.937)
      B(.68*j,Y+.323+h*.5,30.75,.198,h,.052,pair[j%2?1:0],'lit')
    }
  }
}

rooms.dancer=dancer // Shared with the Kasbah, across town.
club(true)
club(false)
})()
