// The Copper Rooms. The walk between floors goes through Bar Rouge.
// See UNION-SURVEY.md and chronicles/entries/lenm1.md for sources.
;(()=>{
'use strict'
const {add}=window.unionInterior
const {box:B,cyl:C,ball:E,sign:L,push:T,pop:P,shadow:shade}=G
const {sin,cos,PI,hypot,atan2,max}=Math
const q=PI/2,ground=.12,top=4.62,black=0x11111a,ash=0x282530,iron=0x41424b,
 tin=0x878491,cream=0xfcecda,navy=0x1d2540,copper=0xb06444,ginger=0xfc8644,
 red=0xc6213a,maroon=0x571425,claret=0x340e20,pink=0xf6338b,rose=0xff637f,
 purple=0x732cce,cyan=0x5acfef,green=0x337456
const both=[-1,1]
function board(x,y,z,w,h,text,col=cream,yaw=0,bg=black){
  T(x,y,z,yaw)
  B(0,0,0,w+.104,h+.091,.061,bg)
  L(0,0,-.034,w,h,text,bg,col)
  P()
}
function beam(x,y,z,a,b,c,r,col=iron){
  const dx=a-x,dy=b-y,dz=c-z
  C((x+a)*.5,(y+b)*.5,(z+c)*.5,r,hypot(dx,dy,dz),r,col,'metal',atan2(dz,dx),0,-atan2(hypot(dx,dz),dy))
}
// Circular section lattice truss along X, always constructed in local frame.
function lattice(x,y,z,w,yaw=0){
  T(x,y,z,yaw)
  const n=Math.ceil(w/.7),u=w/n
  for(const s of both){
    beam(-w/2,.23,.19*s,w/2,.23,.19*s,.077,tin)
    beam(-w/2,-.23,.19*s,w/2,-.23,.19*s,.077,tin)
    for(let i=0;i<n;i++){
      const h=i%2?.23:-.23,m=i*u-w/2
      beam(m,h,.19*s,m+u,-h,.19*s,.043,tin)
    }
  }
  P()
}
function decks(x,y,z,width){
  T(x,y,z)
  B(0,.56,0,width,1.09,1.04,black,'metal')
  B(0,1.133,0,width+.166,.091,1.116,iron,'metal')
  B(0,.938,-.531,width-.38,.024,.026,cyan,'lit')
  B(0,.158,-.531,width-.38,.024,.026,pink,'lit')
  B(0,.07,.911,1.7,.137,.708,ash)
  for(let s of both){
    B(s*.53,1.203,0,.568,.077,.577,ash,'metal')
    C(s*.53,1.259,0,.411,.067,.411,black,'metal')
    C(s*.53,1.294,0,.245,.014,.245,purple,'lit')
    for(let i=0;i<6;i++)B(s*.53+i*.067-.154,1.252,-.24,.052,.01,.026,i%3?ginger:pink,'lit')
  }
  for(let i=-2;i<=2;i++){
    B(.081*i,1.181,.045,.014,.008,.22,black)
    B(.081*i,1.193,.045*sin(i),.061,.026,.032,tin,'metal')
  }
  // Notebook screen, handle cut-outs and corners on the transport case.
  B(.94,1.418,.202,.484,.307,.034,iron,'metal',-.43,.171)
  E(.915,1.433,.176,.041,.057,.019,cream,'lit')
  for(let s of both)for(let yy of [.131,.982])
    B(s*(width/2-.088),yy,-.53,.18,.165,.055,tin,'metal')
  P()
}
function stack(x,y,z,n,yaw=0){
  T(x,y,z,yaw)
  for(let k=0;k<n;k++){
    const h=k*1.126
    B(0,h+.556,0,1.2,1.105,1.081,black)
    B(0,h+.556,-.563,1.109,1.011,.046,ash,'metal')
    for(let s of both){
      C(.245*s,h+.41,-.59,.461,.061,.461,iron,'metal',0,q)
      C(.245*s,h+.41,-.633,.418,.051,.418,black,'metal',0,q)
      E(.245*s,h+.41,-.668,.133,.146,.035,ash)
    }
    B(0,h+.814,-.606,.771,.136,.055,black)
    B(.371,h+.122,-.61,.153,.041,.02,tin)
  }
  P()
}
function booth(x,y,z,w,yaw=0){
  T(x,y,z,yaw)
  B(0,.297,0,w,.461,.928,claret,'cloth')
  B(0,.789,.372,w,.702,.223,maroon,'cloth',0,-.124)
  const n=Math.round(w/.78)
  for(let i=0;i<n;i++){
    let u=(i+.5)*w/n-w*.5
    B(u,.524,0,w/n-.021,.126,.637,red,'cloth')
    for(let h of [.783,.972])E(u,h,.258,.038,.038,.038,tin,'metal')
  }
  for(let s of both)B(s*(w/2-.068),.593,0,.136,.5,.962,maroon,'cloth')
  shade(0,.012,0,w*1.21,1.56)
  P()
}
function pint(x,y,z,colour){
  C(x,y+.062,z,.089,.124,.089,colour,'lacquer')
  C(x,y+.132,z,.106,.02,.106,cream)
  C(x,y+.143,z,.093,.004,.093,colour)
}
// Poster text follows the autumn 2018 SU guide. The artwork is ours.
function flyer(x,y,z,title,sub,col){
  T(x,y,z,q)
  B(0,0,0,2.164,2.739,.071,black)
  B(0,0,-.039,2.014,2.59,.014,col)
  C(0,.454,-.058,1.273,.02,1.273,black,'plain',0,q)
  C(0,.454,-.081,.48,.026,.48,cream,'plain',0,q)
  C(0,.454,-.097,.139,.015,.139,col,'plain',0,q)
  L(0,-.445,-.074,1.93,.437,title,col,cream)
  L(0,-.98,-.074,1.834,.242,sub,black,cream)
  P()
}
function bar(x,y,z,w,yaw,col){
  T(x,y,z,yaw)
  B(0,.531,-.936,w,1.07,.621,col,'wood')
  B(0,1.095,-.96,w+.093,.092,.781,iron,'metal')
  B(0,1.032,-1.257,w-.044,.041,.022,rose,'lit')
  B(0,1.529,1.096,w,3.048,.32,claret)
  for(let j=0;j<2;j++){
    const h=1.24+j*.617
    B(0,h,.799,w,.067,.426,copper,'metal')
    B(0,h+.05,.608,w-.145,.024,.027,ginger,'lit')
    for(let i=0;i<Math.floor(w*2.9);i++){
      const a=i*.341-w/2+.196,c=[green,cream,claret,navy,amberGlass][(i+j*2)%5]
      C(a,h+.167,.772,.149,.248,.149,c,'lacquer')
      C(a,h+.351,.772,.063,.124,.063,c,'lacquer')
      B(a,h+.195,.694,.098,.099,.018,cream)
    }
  }
  for(let i=-1;i<=1;i++){
    const u=i*(w/2-.94)
    B(u,1.304,-.881,.161,.362,.129,tin,'metal')
    B(u,1.513,-.88,.718,.167,.143,tin,'metal')
    for(let j=-1;j<=1;j++)C(u+.239*j,1.531,-.976,.16,.065,.16,j?cream:pink,'lit',0,q)
  }
  pint(-.562,1.145,-1.077,maroon);pint(-.738,1.145,-1.012,maroon)
  board(0,2.714,.724,w*.618,.321,'SOFTS   /   DRAUGHT   /   WATER',cream)
  person(-2.12,0,-.24,-.312,701,true)
  person(2.23,0,-.07,.38,col===navy?629:557,true)
  P()
}
const amberGlass=0xaa541d
function person(x,y,z,yaw,seed,staff=false){
  cast.person({x,y,z,yaw,seed,rest:1,social:true,staff},staff?0:1)
}
// LED meters are visual effects independent of the soundtrack.
function levels(x,y,z,width,t){
  for(let i=-9;i<=9;i++){
    const h=.103+.264*(1+sin(t*4+i*.891)*sin(i*.842-t*1.43))
    B(x+width*i/22,y+.235+h/2,z-.541,width*.021,h,.034,i%2?rose:cyan,'lit')
  }
}
// The coloured glints hang on the moving heads. No strobes.
function head(x,y,z,col,angle){
  T(x,y,z,0,0,angle)
  C(0,0,0,.309,.429,.309,black,'metal')
  C(0,-.219,0,.256,.015,.256,col,'lit')
  P()
}
function stairs(){
  // 32 treads over 9.6 m leave room for the third-person camera at both turns.
  const a=-3.4,b=-13,z=45
  for(let i=0;i<32;i++){
    const y=(i+1)*4.5/32,x=a-.15-i*.30
    B(x,y*.5+ground,z,.301,y,3.201,ash,'metal')
    B(x+.122,y+ground+.005,z,.055,.013,3.188,i%4?tin:ginger,i%4?'metal':'lit')
  }
  for(let s of both){
    const side=z+s*1.607
    for(let h of [.55,1.007])beam(a,ground+h,side,b,top+h,side,.079,tin)
    for(let i=0;i<=10;i++)C(a-i*.96,ground+.5+.45*i,side,.061,1.004,.061,tin,'metal')
    B(-8.2,2.254,side,.136,4.479,9.63,maroon,'metal',q)
    B(-8.2,4.461,side,.18,.064,9.653,red,'lit',q)
    // Upper gallery overlooking the first part of the stair.
    for(let i=0;i<=7;i++){
      const x=a-1.307*i
      C(x,top+.558,side,.053,1.118,.053,iron,'metal')
    }
    beam(a,top+1.11,side,b,top+1.11,side,.076,tin)
  }
  for(let s of both)C(a,top+.583,z+.55*s,.069,1.166,.069,iron,'metal')
  for(let h of [.48,1.12])beam(a,top+h,z-1.633,a,top+h,z+1.633,.079,tin)
  board(-3.48,3.666,45,2.881,.541,'02    ↑   UPSTAIRS',cream,q,maroon)
  board(-3.58,5.357,45,2.921,.461,'EXIT   ↓   BAR ROUGE',cream,-q,green)
}
add('copper',({block,spot,zone,lamp,stair,draw,animate})=>{
  zone(0,-10.5,31.5,31,19,'The Copper Rooms','club')
  zone(0,-10.5,48.5,31,15,'Bar Rouge','club')
  zone(1,-10.5,48.5,31,15,'Copper Rooms 2','club')
  stair(-3.4,45,-13,45,3.2)
  for(let level of [0,1]){
    for(let z of [43.398,46.602])block(level,-8.2,z,9.6,.175)
    block(level,5,39,.24,34);block(level,-26,39,.24,34)
    block(level,-10.5,56,31,.24)
  }
  block(1,-10.5,41,31,.24)
  block(0,-13.9,41,24.2,.24);block(0,3.4,41,3.2,.24)
  const posts=[]
  for(let x of [-20.3,-13.8,-3.62])for(let z of [27.9,34.6]){
    posts.push([x,z]);block(0,x,z,.631,.631)
  }
  block(0,-12.8,38.72,15.09,4.49)
  block(0,-24.55,31,2.87,10.1)
  block(0,3.66,29,2.67,7)
  block(0,-6.87,54.44,10.23,2.94)
  block(1,-24.56,47.91,2.89,9.09)
  block(1,-12,54.57,10.1,2.86)
  const booths=[-23,-18,-13.1]
  for(let x of booths)block(0,x,41.74,4.39,.99)
  for(let x of [-22,-17])block(0,x,55.28,4.36,1.11)
  for(let x of [-1,2.7])block(1,x,55.28,3.47,1.11)
  const people=[]
  function group(level,x,z,count,yaw){
    for(let i=0;i<count;i++){
      const a=i*2*PI/count+.23
      const u=x+.844*cos(a),v=z+.844*sin(a)
      people.push([u,level?top:ground,v,yaw===null?a-q:yaw+.42*sin(people.length),people.length+616])
      block(level,u,v,.505,.505)
    }
  }
  group(0,-10.4,32,5,PI);group(0,-17.44,32,4,PI)
  group(0,-16.9,26.19,3,null);group(0,-6.83,34.2,4,PI)
  group(0,-7.32,28.28,4,null);group(0,1.59,35.1,3,null)
  group(1,-19,50.92,4,-q);group(1,-16.24,43.16,3,null)
  group(1,-7.14,50.51,3,null)
  group(1,-19.12,45.82,3,-q);group(1,-10.42,51.32,3,null)
  const tables=[[-21,46.341],[-18.4,51.87],[-12.46,49.21],[2.45,50.31]]
  for(const [x,z] of tables){
    block(0,x,z,1.042,1.042)
    for(const s of both)block(0,x+s*.891,z-.165,.512,.512)
  }
  for(let [x,y,z,n] of [[-17,3.52,32,-2.7],[-7,3.12,29,-2.5],[-13,3.4,37.1,2.73],[1,3.01,37,-2.2],[-12,3.34,52,1.6],[-1,3.27,44,2.1],[-19,2.757,48,2.6],[-18,7,48,-3.1],[-7,7,51,-2.7],[-23,6.91,47.6,2.15]])lamp(x,y,z,n)
  spot(0,1.78,27.7,'A check ticket','It says 284. The 8 is coming off on your thumb. Outside, a first year is about to be reunited with a navy coat that fits a little better than the one he came in with.')
  spot(0,-7.32,52.09,'Last of the purple','A damp receipt. One pint of purple, a glass of tap water and a taxi number written in eyeliner on the back.')
  spot(1,-21.85,47.42,'The set list','The list is turned over. On the back, in green pen, somebody has worked out how many people can fit into the last bus.')
  let message='',until=-1
  function send(text){
    message=text
    until=game.time+12
    game.say('Look up at the screen behind the decks',3)
  }
  spot(0,-12.8,35.82,'The video wall','“We’ve got about ten seconds before the next cue. What am I putting up?”',[
    ['To the last U1',()=>send('HOLD THE U1')],
    ['To the cloakroom',()=>send('284   •   NAVY COAT?')],
    ['Keep it as it is']
  ])
  draw(()=>{
    B(-10.5,.04,31.5,31,.16,19,0x44404c,'metal')
    B(-10.5,.04,48.5,31,.16,15,maroon,'wood')
    B(-10.5,9.29,39,31,.22,34,black)
    B(-26,4.643,39,.24,9.1,34,ash)
    B(5,4.643,39,.24,9.1,34,cream)
    B(4.868,4.643,39,.033,9.09,34,ash)
    B(-10.5,4.643,56,31,9.1,.24,ash)
    B(-10.5,6.767,41,31,4.882,.24,black)
    B(-13.9,2.253,41,24.2,4.266,.24,maroon)
    B(3.4,2.253,41,3.2,4.266,.24,maroon)
    B(0,3.756,41,3.61,1.235,.24,claret)
    board(0,3.612,40.82,3.433,.547,'BAR ROUGE   /   2  ↑',cream,0,red)
    board(0,3.612,41.18,3.433,.547,'ROOM 1   /   EXIT',cream,PI,green)
    board(-7,3.577,22.185,3.71,.568,'WAY OUT    ↓',cream,PI,green)
    for(let [x,z] of posts){
      B(x,4.638,z,.631,9.077,.631,0x968c92,'stone')
      B(x,7.506,z,1.171,.54,1.171,iron)
      for(let h of [1.037,2.959])B(x,h,z,.648,.033,.648,copper,'metal')
    }
    B(-12.8,.544,38.72,15.09,.848,4.49,black)
    B(-12.8,.948,36.452,15.088,.032,.059,rose,'lit')
    B(-12.8,4.23,40.602,13.997,6.38,.293,black)
    B(-12.8,5.19,40.392,5.44,2.158,.062,black)
    B(-12.8,3.75,40.392,5.44,.56,.062,black)
    for(let s of both){
      stack(-12.8+s*6.449,.969,37.394,3)
      for(let i=0;i<6;i++)B(-12.8+s*(3.08+i*.432),4.645,40.364,.102,5.217-i*.312,.104,i%2?pink:cyan,'lit')
    }
    decks(-12.8,.97,37.6,4.51)
    person(-12.8,1.109,38.47,0,521,true)
    for(let z of [26.03,31.28,35.58]){
      lattice(-10.5,6.773,z,25.023)
      for(let x of [-20.32,-3.62])C(x,7.88,z,.091,2.511,.091,iron,'metal')
    }
    bar(-24.57,ground,31,10,q,navy)
    board(-23.464,3.41,31,6.448,.631,'THE COPPER ROOMS',copper,q)
    B(2.735,.625,29,.618,1.024,6.925,iron)
    B(2.738,1.162,29,.811,.069,6.963,copper,'metal')
    B(2.613,1.2,27.63,.28,.008,.167,cream)
    person(3.445,ground,27.767,-q,501,true)
    board(2.388,2.932,29,3.744,.533,'CLOAKROOM',cream,-q)
    for(let i=0;i<22;i++)B(4.215,1.709,25.778+.301*i,.348,.98,.286,[copper,black,navy,purple][i%4],'cloth')
    // Bar Rouge and stair opening. Joints deliberately follow the stair walls.
    for(let [x,z,w,d] of [[-19.5,48.5,13,15],[.8,48.5,8.4,15],[-8.2,42.2,9.6,2.4],[-8.2,51.3,9.6,9.4]])
      B(x,4.48,z,w,.28,d,0x494357,'metal')
    stairs()
    bar(-6.87,ground,54.444,10.2,0,maroon)
    board(-6.87,3.125,55.02,4.122,.595,'R O U G E',cream,0,red)
    for(let x of booths)booth(x,ground,41.74,4.366,PI)
    for(let x of [-22,-17])booth(x,ground,55.28,4.331)
    flyer(-25.827,2.22,45.486,'POP!','WEDNESDAYS',pink)
    flyer(-25.827,2.22,48.5,'SKOOL DAYZ','90s  +  00s',purple)
    flyer(-25.827,2.22,51.514,'JUICY','R&B  /  HIP HOP',red)
    for(let [x,z,w] of [[-17.76,55.821,15.91],[-17.83,41.18,15.988]]){
      B(x,2.412,z,w,1.811,.097,claret,'cloth')
      for(let s of both)B(x,2.411+s*.911,z,w,.035,.103,rose,'lit')
      for(let i=0;i<24;i++)B(x+w*((i+.5)/24-.5),2.412,z,.048,1.791,.113,copper,'metal')
    }
    for(let i=0;i<tables.length;i++){
      const [x,z]=tables[i]
      C(x,.175,z,.571,.106,.571,iron,'metal')
      C(x,.711,z,.116,1.011,.116,tin,'metal')
      C(x,1.222,z,1.05,.066,1.05,copper,'wood')
      for(const s of both){
        pint(x+s*.258,1.256,z+.11*s,s===1?purple:amberGlass)
        person(x+s*.891,ground,z-.165,-s*q-.113,i*23+s+718)
      }
    }
    for(let i=0;i<9;i++){
      const x=-23.8+i*3.401
      B(x,4.283,51.23,2.79,.041,.119,rose,'lit')
      C(x,3.848,51.23,.032,1.011,.032,black)
      C(x,3.211,51.23,.604,.432,.604,red,'cloth')
      E(x,3.016,51.23,.256,.256,.256,ginger,'lit')
    }
    // Low, close sound-system room and seating alcove above the feeder bar.
    B(-10.5,8.224,48.5,31,.188,15,black)
    B(-24.59,top+.232,47.91,2.779,.468,9.09,ash,'metal')
    for(let z of [44.4,51.42])stack(-24.36,top+.469,z,2,q)
    T(-24,top+.47,47.91,q);decks(0,0,0,3.74);P()
    person(-24.917,top+.609,47.91,q,431,true)
    board(-25.71,7.332,47.91,3.189,.447,'ROOM   02',cyan,q)
    for(let s of both){
      for(let i=0;i<4;i++){
        const z=47.91+s*(1.894+i*.371)
        B(-25.71,6.432,z,.076,2.161+i*.294,.067,i%2?cyan:purple,'lit')
      }
      B(-24.59,top+.412,47.91+s*2.21,2.61,.052,.049,cyan,'lit')
    }
    B(-23.18,top+.392,47.91,.075,.047,9.079,purple,'lit')
    bar(-12,top,54.57,10,0,navy)
    for(let x of [-1,2.7])booth(x,top,55.28,3.41)
    for(let i=0;i<8;i++){
      const x=-23.6+3.61*i
      B(x,8.067,48.5,.098,.07,13.497,i%2?purple:cyan,'lit')
      B(x,6.31,41.164,.098,3.331,.07,i%2?purple:cyan,'lit')
    }
  })
  animate(t=>{
    const h=window.game?.hour??22,night=h>=19||h<3,show=t<until
    for(let i=0;i<people.length;i++){
      const [x,y,z,yaw,seed]=people[i]
      if(night)rooms.dancer(x,y,z,yaw,seed,t*(.92+.029*(seed%7)))
      else person(x,y,z,yaw,seed)
    }
    L(-12.8,5.19,40.351,5.29,2.027,show?message:'POP!',show?purple:pink,cream)
    L(-12.8,3.75,40.351,5.29,.44,show?'FROM THE FRONT ROW':night?'W E D N E S D A Y':'SOUND CHECK',black,pink)
    levels(-12.8,.97,37.6,4.51,t)
    T(-24,top+.47,47.91,q);levels(0,0,0,3.74,t*.817);P()
    for(let z of [26.03,31.28,35.58])for(let i=0;i<8;i++){
      const a=sin(.841*t+z*.137+i*.51)
      head(-21.195+i*3.103,6.205,z,i%2?rose:cyan,a*.614)
    }
  })
})
})()
