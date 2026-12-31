// An open study afternoon at the houses for visiting mathematicians.
// The staff and students here are fictional. See GIBBET.md.
;(()=>{
'use strict'
const b=atlas.buildings.find(o=>o.scholarHouse===3)
if(!b)return
const {PI,sin,cos,hypot,atan2}=Math,{box:B,cyl:C,ball:E,sign:L,push:T,pop:P}=G
const H=PI/2,ink=0x17292d,blackboard=0x244542,buff=0xe0d3af,chalk=0xedeada,rose=0xf0a296,
  cane=0xc6985e,ebony=0x392b25,steel=0x87928d,pumpkin=0xad5539,cream=0xf3dfc2,sky=0x97c4cc
const name='Houses for Visiting Mathematicians'
const roomW=6.58,roomD=6.75
const corners=[]
for(const x of [-1,1])for(const z of [-1,1])
  corners.push([x*(roomW/2-.173),roomD/2+z*(roomD/2-.173),1.02,.46,-x*z*PI/4])
function line(x,y,a,b,z,c=chalk){
  B((x+a)/2,(y+b)/2,z,hypot(x-a,y-b)+.007,.014,.009,c,'plain',0,0,atan2(b-y,a-x))
}
function strip(w){
  B(0,1.68,0,w,3.27,.14,buff,'brick')
  B(0,1.614,-.086,w,1.631,.051,blackboard)
  B(0,.77,-.141,w,.061,.207,cane,'wood')
  B(0,2.445,-.098,w,.05,.083,ebony)
  B(0,.18,-.084,w,.144,.073,ebony)
  if(w>1){
    B(0,2.725,-.173,w-.26,.089,.32,steel,'metal')
    B(0,2.667,-.25,w-.331,.041,.116,0xfff4e1,'lit')
  }
}
function regular(x,y,r,n,k,color=chalk){
  const coord=i=>[x+r*cos(i*2*PI/n),y+r*sin(i*2*PI/n)]
  for(let i=0;i<n;i++)line(...coord(i),...coord(i+k),-.124,color)
}
function drawing(finish){
  for(let i=0;i<6;i++){
    const x=.59*cos(i*PI/3),y=1.527+.59*sin(i*PI/3)
    E(x,y,-.161,.071,.068,.019,rose)
    if(finish)for(let j=0;j<i;j++)
      line(x,y,.59*cos(j*PI/3),1.527+.59*sin(j*PI/3),-.145,i===j+3?sky:chalk)
  }
  if(finish)L(-1.31,1.54,-.134,1.118,.223,'6 × 5 ÷ 2 = 15',blackboard,chalk)
}
function studio(){
  const rand=G.rand(544)
  B(0,.041,roomD/2,roomW,.156,roomD,0x945d35,'wood')
  B(0,3.31,roomD/2,roomW,.137,roomD,cream)
  C(0,3.226,4,1.5,.131,1.5,steel,'metal')
  C(0,3.14,4,1.36,.071,1.36,0xc4e4fc,'lit')
  B(0,1.69,.02,roomW,3.3,.113,buff,'brick')
  B(0,1.27,.117,1.32,2.49,.124,ebony)
  B(0,1.265,.194,1.146,2.29,.094,cane,'wood')
  B(.452,1.13,.266,.166,.071,.069,ebony,'metal')
  L(0,2.709,.117,.92,.21,'EXIT',0x1a5850,chalk,PI)
  T(0,0,roomD)
  strip(4.6)
  L(0,2.285,-.126,1.59,.169,'THE HANDSHAKE',blackboard,chalk)
  for(let i=0;i<6;i++)B(.52+i*.085,.823,-.159,.06,.029,.023,i%2?chalk:rose,'plain',.3*i)
  B(-.71,.843,-.158,.212,.074,.099,ebony)
  B(-.71,.88,-.158,.213,.033,.107,0x9c846b,'wood')
  P()
  for(let s of [-1,1]){
    T(s*roomW/2,0,roomD/2,-s*H)
    strip(roomD-1.98)
    for(let i=-1;i<=1;i++){
      regular(i*1.43,1.54,.414,i+6,1,sky)
      regular(i*1.43,1.54,.414,i+6,i+3,cream)
      L(i*1.43,2.211,-.13,.63,.15,'n = '+(i+6),blackboard,chalk)
    }
    P()
    T(s*(.625+(roomW/2-.99))/2,0,-.021,PI);strip(roomW/2-1.582);P()
    // Keep a continuous ledge through each curved corner.
    for(const edge of [0,1])for(let j=0;j<7;j++){
      const a=(j+.5)*H/7,dx=s*sin(a),dz=(edge?1:-1)*cos(a)
      T(s*(roomW/2-.99)+dx*.99,0,edge?roomD-.99+dz*.99:.99+dz*.99,atan2(-dx,dz))
      strip(.239);P()
    }
  }
  T(1.83,0,3.71)
  B(0,.883,0,1.45,.081,.831,cane,'wood')
  for(const i of [-1,1])for(const j of [-1,1])B(i*.642,.51,j*.331,.056,.763,.056,ebony)
  for(let i=0;i<4;i++){
    B(-.183+.209*rand(),.928+.007*i,.11*rand(),.274,.009,.384,chalk,'plain',rand()-.5)
    B(.443,.956+i*.047,-.165,.24,.045,.332,[ink,pumpkin,steel,cream][i],'cloth',rand()*.1)
  }
  B(-.077,.963,-.01,.016,.018,.166,ink,'plain',.41)
  C(-.535,1.024,-.204,.178,.192,.178,cream)
  C(-.535,1.126,-.204,.156,.009,.156,ebony)
  T(-.19,0,-.762,.27)
  B(0,.549,0,.51,.075,.48,pumpkin,'cloth')
  B(0,.837,-.198,.51,.572,.085,pumpkin,'cloth',0,.106)
  for(const i of [-1,1])for(const j of [-1,1])B(i*.195,.331,j*.17,.033,.438,.033,ink)
  P();P()
}
const solved=()=>!!window.game?.jobs?.handshake
function answer(n){
  const S=game
  if(n!==15){
    S.say(n===30?'You’ve counted every handshake twice.':'That only counts immediate neighbours.',4)
    return
  }
  S.jobs.handshake=true
  S.audio?.pulse(1430,480,.27,.069,'noise')
  S.say('The chalk just lasts. Six people, five hands each, two hands to every handshake.',5)
  S.save()
}
rooms.add({name,...rooms.worldPoint(b,0,-7.22),yaw:b.yaw,w:roomW,d:roomD,door:1.33,
  aliases:['Visitors’ Houses','Mathematics Research Centre','Visiting mathematicians','The chalk room'],sound:'quiet',
  blocks:[...corners,[1.83,3.71,1.45,.84],[1.64,2.95,.54,.55,.27]],
  lights:[[1.2,2.57,3,1.15],[-1.2,2.7,4.8,1.24],[0,2.63,5.8,.82]],
  spots:[{x:0,z:6.33,title:'The handshake',
    get text(){return solved()?'Someone has written “thank you” under your answer. In pink.':'The visitors have opened their studies for the afternoon. On the last board are six dots, one per person on the lawn. Everyone shakes hands once with everyone else. How many chalk lines will join them all?'},
    get actions(){return solved()?[['Leave the chalk']]:[['Six',()=>answer(6)],['Fifteen',()=>answer(15)],['Thirty',()=>answer(30)],['Put the chalk down']]}
  }],
  draw:studio,animate:()=>{T(0,0,roomD);drawing(solved());P()}
})
})()
