/* Cora • Coventry's city rooms. The coordinates of these sets are tied
   to street doors in atlas.js and venues.js. See COVENTRY.md for sources. */
(() => {
'use strict'
const {sin,cos,PI,abs,sqrt,hypot,max,min,atan2,floor}=Math, H=PI/2
const {box:B,cyl:C,push:T,pop:P,sign:S,ball:E,shadow:D,cone:K}=G
const both=[-1,1],coal=0x181d23,black=0x11151d,slate=0x485663,mist=0x8aafbf,
      red=0xbc3926,orange=0xec933b,oak=0x916143,wood=0xb88652,stone=0xaa7557,
      brass=0xd49e53,grey=0x858889,iron=0x374353,tile=0xd4d1bb,steel=0xb0b6b9,
      sand=0xc79875,pale=0xebe8dc,teal=0x207672,blue=0x3868ad,warm=0xffe4ac
const spot=(x,z,title,text,actions)=>({x,z,title,text,actions})
function line(x,y,z,X,Y,Z,r,c,m='metal'){
  const u=X-x,v=Y-y,t=Z-z
  B((x+X)/2,(y+Y)/2,(z+Z)/2,r,hypot(u,v,t)+.025,r,c,m,
    atan2(-u,t),atan2(hypot(u,t),v))
}
function person(x,z,seed,yaw=0,speed=0,phase=0,lod=0){
  cast.person({x,z,seed,yaw,y:.12,speed,phase,social:true,rest:1},lod)
}
function plaque(x,y,z,w,h,str,bg=coal,fg=pale,yaw=0){
  T(x,y,z,yaw);B(0,0,0,w+.035,h+.032,.043,bg)
  S(0,0,-.024,w,h,str,bg,fg);P()
}
function doors(w=2.6,base=steel,glass=mist){
  T(0,0,.12,PI)
  B(0,1.36,0,w+.22,2.68,.18,base)
  for(let s of both){
    B(w*.25*s,1.46,-.11,w*.5-.081,2.31,.048,glass,'darkglass')
    B(w*.25*s,1.17,-.17,w*.5-.025,.111,.065,base)
    C(s*.13,1.2,-.221,.039,.64,.039,base,'metal')
    for(let j=0;j<8;j++)B((.14+.135*j)*s,1.52,-.15,.06,.06,.023,pale)
  }
  plaque(0,2.83,-.08,1.32,.38,'EXIT  ↓',0x206648,0xffffff)
  P()
}
function shell(w,d,h,wall,ground,top,mat='stone'){
  B(0,.025,d/2,w,.19,d,ground,'stone')
  for(let s of both){
    B(s*(w/2+.075),h/2,d/2,.15,h,d,wall,mat)
    B(0,h/2,d/2+s*(d/2+.075),w,h,.15,wall,mat)
    B(s*(w/2-.023),.206,d/2,.046,.17,d,slate)
  }
  B(0,h+.075,d/2,w,.15,d,top)
  doors()
}
function floorGrid(w,d,interval,c){
  for(let i=-w/2+interval;i<w/2-.01;i+=interval)B(i,.121,d/2,.012,.003,d,c)
  for(let i=interval;i<d-.01;i+=interval)B(0,.121,i,w,.003,.012,c)
}
function candle(x,y,z,t){
  E(x+.007*sin(t*6+x),y,z,.033,.088+.011*sin(x*9+t*9),.033,0xffb035,'lit')
  E(x,y-.02,z,.025,.05,.025,0xffeda2,'lit')
}
// Five north-facing pairs. The solid sandstone flank screens the colour
// from people walking up the central aisle. Turn round to see it.
const naveBlocks=[[0,36.87,6,3.57],[-8.9,5.42,2.77,2.63]]
for(let s of both){
  for(let z of [11,17.3,23.6,29.9])naveBlocks.push([s*4.09,z,5.61,4.7])
  for(let j=0;j<=5;j++)naveBlocks.push([s*7.67,7+j*5.45,1.1,1])
  naveBlocks.push([s*11,20.7,2.1,27.5],[s*8.7,37.4,6.3,7.1])
}
const jewel=[0x2c458e,0x5798ae,0x8bc5ca,0xd24530,0xfa9d1a,0xffdc56,0xd8d292,0x428674]
function nave(){
  const r=G.rand(1940),height=16.4
  shell(24,42,height,stone,0xa79c87,0x624835)
  floorGrid(24,42,1.2,0x756959)
  for(let j=0;j<100;j++)B((j-49.5)*.24,height-.035,21,.199,.066,42,
    j%3?oak:wood,'wood')
  for(let s of both){
    B(s*1.224,.13,21,.076,.018,42,0x59493b)
    B(s*7.78,.13,21,.239,.018,42,0x735d49)
    B(s*7.67,15.81,21,.59,1.135,42,tile,'stone')
    for(let j=0;j<=5;j++){
      let z=7+j*5.45,x=7.67*s
      for(let k=0;k<2;k++){
        T(x,0,z,k*H)
        B(0,8,0,.627,16,.22,tile,'stone')
        for(let u of both)B(.368*u,8,0,.205,16,.239,tile,'stone',0,0,-.019*u)
        P()
      }
      for(let t of both){
        line(x,12.2,z,0,16,z+t*2.74,.325,pale,'stone')
        line(x,12.2,z,s*12,16,z+t*2.74,.252,pale,'stone')
        line(x,12.2,z,x,16,z+t*2.74,.244,pale,'stone')
      }
      line(x,12.2,z,0,16,z,.345,pale,'stone')
      C(x,2.3,z,1.13,.12,1.13,brass,'metal')
      C(x,2.11,z,1.01,.21,1.01,warm,'lit')
      if(j<5){
        const u=11*s
        T(u,0,z+2.72)
        B(.075*s,7.96,0,.28,15.92,5.85,stone,'stone',s*.35)
        if(j>0)B(-.255*s,3.53,0,.19,3.61,3.28,sand,'stone',s*.35)
        B(0,8,2.725,2.21,16,.116,iron)
        for(let l=0;l<16;l++)for(let k=0;k<3;k++){
          const a=floor(r()*3)+j
          B((k-1)*.667,l*.944+.86,2.793,.62,.892,.027,jewel[a],'lit')
        }
        P()
      }
    }
    // High west screen behind the entrance.
    for(let k=0;k<6;k++)for(let j=0;j<5;j++){
      if(!k&&!j)continue
      B(s*(k+.5)*1.95,j*3.09+1.61,.037,1.84,2.99,.067,
        [0x7f99a1,0x799cae,0x6891a7,0x9cbaca,0xb3cbd7][j],'lit')
    }
    // Linked timber chairs in blocks, low backs, long shadows.
    for(let j=0;j<4;j++)for(let k=-1;k<3;k++){
      let z=10.42+j*6.3+1.14*k
      D(s*4.07,.137,z,7.4,1.62)
      B(s*4.07,.54,z,5.2,.081,.482,0xab7044,'wood')
      for(let i=0;i<8;i++){
        let x=s*(1.81+.644*i)
        B(x,.854,z-.242,.571,.366,.075,i%3?oak:wood,'wood',0,-.11)
        B(x+.23,.535,z-.228,.051,.83,.063,coal)
        if(i%3===0)B(x,.598,z,.178,.041,.251,0x63332f,'cloth',i*.13)
      }
    }
    // Organ cases in two banks, with an irregular fringe of mouths.
    T(8.67*s,0,37.11,-s*.87)
    B(0,8.05,0,6.14,13.99,1.12,0x472c24,'wood')
    for(let k=0;k<28;k++){
      let x=(k-13.5)*.211,h=6.7+3.66*abs(cos(k*.225))
      C(x,3.65+h*.5,-.745,.19,h,.19,steel,'metal')
      B(x,4.52+sin(k*.38)*.34,-.842,.125,.18,.041,iron)
    }
    B(0,3.57,-.67,6.25,.44,.94,oak,'wood')
    for(let i=-10;i<=10;i++)B(i*.29,1.88,-.699,.11,2.93,.14,wood,'wood')
    P()
  }
  // A new abstract sunburst in the baptistery. Rows follow a shallow bow.
  for(let i=-8;i<=8;i++){
    let x=-11.97+.011*i*i,z=4.31+i*.486
    B(x,7.38,z,.11,14.74,.49,iron)
    for(let j=-8;j<=9;j++){
      const radial=hypot(i*.93,j),t=radial*.71+.84*r()
      const c=t<2.2?0xffe85b:t<3.48?0xffb52e:t<4.8?(r()>.5?0xe95420:0xde8023):
        [0x13316f,0x2678af,0x49999b,0x2c57af,0xa33744][floor(r()*5)]
      B(x+.072,7.04+j*.78,z,.046,.744,.446,c,'lit')
    }
  }
  for(let j=0;j<29;j++){
    const x=-11.35+5.5*r(),z=3.5+r()*3.65
    B(x,.126+.00014*j,z,1.84,.004,.19,jewel[floor(r()*8)],'lamp',-.54)
  }
  E(-8.97,.57,5.42,2.27,1.17,2.06,0xdec19d,'stone',.17)
  C(-8.97,1.082,5.42,.97,.092,.96,brass)
  C(-8.97,1.134,5.42,.778,.016,.772,mist,'darkglass')
  // Independent textile design, green field and concentric golden ellipses.
  B(0,8.19,41.78,9.01,15.42,.13,0x28624e,'cloth')
  for(let i=0;i<10;i++)E(0,9.31,41.63-.052*i,8.09-.69*i,11.7-1.01*i,.147,
    [0x35775c,0x3f8870,0xd29e43,0x296449,0x233e35][i%5],'cloth')
  for(let s of both)for(let i=0;i<20;i++){
    const a=i*.42
    B(s*(3.97+.26*sin(a)),1.15+i*.722,41.625,.27,.45,.053,
      i%3?brass:0x719c73,'metal',0,0,a)
  }
  B(0,1.02,36.87,5.31,.24,2.22,pale,'stone')
  for(let s of both){
    B(s*1.81,.52,36.87,.75,.89,1.66,stone,'stone')
    for(let i=0;i<3;i++)C(s*(1.83+i*.302),1.447,36.87,.092,.63,.091,pale)
  }
  B(0,2.41,36.91,.117,2.58,.12,brass,'metal')
  B(0,2.95,36.91,1.66,.121,.122,brass,'metal')
  person(8.91,14.97,67,0)
  person(6.44,32.78,43,PI)
}
rooms.add({name:'Coventry Cathedral',aliases:['New Cathedral','St Michael'],x:1537,z:-5972,yaw:PI,w:24,d:42,door:3.56,
  draw:nave,blocks:naveBlocks,sound:'hall',animate(t){
    for(let s of both)for(let i=0;i<3;i++)candle(s*(1.83+i*.302),1.811,36.87,t)
  },lights:[[-8,4,5,2.11],[0,5,6,1.3],[-3,5,17,1.49],[3,5,17,1.49],[0,5,25,1.61],
    [-6,5,31,1.28],[6,5,31,1.28],[0,4,35,1.83],[0,8,39,2.88],[0,13,38,1.89]],
  spots:[spot(-8.97,5.42,'Bethlehem stone','A bowl in a boulder. It came all the way from near Bethlehem. Somebody has left a single yellow mitten beside it.'),
    spot(0,32.91,'Look back','At the door you could see mostly stone. Turn round here. Ten great sheets of colour have been waiting for you to look the other way.'),
    spot(5.55,16.06,'Order of service','A biro circle around the instruction to keep silence. Someone has written “leave enough tape” in the margin.')]})
// One open-air site. The tower, aisles and all the furniture are built by
// building() for both views. Only the collision and visit logic lives here.
const plot=atlas.buildings.find(b=>b.type==='ruins')
const aisle=atlas.stMichaels
const gate={...rooms.worldPoint(plot,0,-plot.d/2-1.1),yaw:plot.yaw}
const rubble=[
  [0,53.9,4.7,1.95],[-10.57,13.385,10.885,13.919],
  ...both.flatMap(s=>[
    [s*3.9,2.799,5.408,5.598], // gate and low doorway
    [s*4.816,9.735,4.118,9.037], // tower opens into the nave
    [s*10.991,4.34,13.672,8.68], // behind the west walls
    [s*12.417,53.78,9.88,8.857]  // blank corners outside the apse
  ]),
  ...aisle.bases.map(([x,z])=>[x,z+1.1,1.426,1.426]),
  ...aisle.benches.map(([x,z])=>[x,z+1.1,.677,3.966]),
  ...aisle.walls.map(([x,z,X,Z])=>[(x+X)*.5,(z+Z)*.5+1.1,hypot(X-x,Z-z)+.046,1.548,atan2(Z-z,X-x)])
]
const court=rooms.add({name:'Cathedral ruins',aliases:['Old Cathedral','St Michael’s','Cuckoo Lane'],...gate,
  w:plot.w,d:plot.d+1.1,door:2.39,seamless:true,openAir:true,sound:'quiet',draw(){},
  blocks:rubble,
  lighting(v){
    // Keep the sanctuary lit from the west end. The nearest twelve
    // outside sources otherwise displace its lamps around the midpoint.
    if(game.room!==court||v.hour>=8&&v.hour<=15.9)return v.lights||[]
    return plot.floodlights.slice(5)
  },
  floor(x,z){
    if(z<2.655)return max(-.012,min(.53,(z-1.07)*.344))
    if(abs(x)<3.597&&z>52.046&&z<55.513)return .897
    if(abs(x)<3.865&&z>51.511&&z<55.031)return .721
    return .53
  },
  spots:[spot(2.599,8.536,'Tower tickets','Somebody’s pencilled a tally of the stairs on the back of a receipt. At 180 they’ve drawn a question mark.',
    [['Climb to the viewing gallery',()=>climb(true)],['Stay in the nave']]),spot(0,52.36,'Two timbers','Two roof timbers, found crossed in the wreckage. The cross out in the weather is a replica.'),
    spot(-8.93,20.94,'A bench under the sky','Someone has put their scarf on the dry end of the bench to save a place. You stand here for quite a while.')]})
// The street gate remains the save point. This small second plan is only
// active on the parapet. The 180-odd stair treads are skipped both ways.
function climb(up){
  const S=game,room=up?gallery:court
  const point=rooms.worldPoint(room,up?0:1.604,up?9.355:8.536)
  Object.assign(S.p,point,{y:up?42.548:.53,yaw:gate.yaw+PI,speed:0,jump:0,air:0})
  Object.assign(S,{room,yaw:S.p.yaw,pitch:up?-.413:-.094,spot:null,nearDoor:null,redraw:true})
  S.keys.clear()
  rooms.walk(S,false)
  S.say(up?'Above the bells  ·  C for camera  ·  F at the stairs to go down':'Back in the nave',4)
  if(up)S.audio?.snippet('bell')
}
const gallery={
  ...court,...rooms.worldPoint(gate,0,7.89-4.834),w:9.668,d:9.668,doors:[],floor:()=>42.548,
  blocks:[],solids:[{x:0,z:4.834,w:4.031,d:4.031,yaw:0}],lamps:[],
  zones:[{x:0,z:4.834,r:11,name:'St Michael’s tower',sound:'quiet'}],
  directions:()=> 'Walk round to the stairs above the cross and press F to go down',
  spots:[spot(0,8.985,'The spiral staircase','The stone is worn on one side of each step. Everyone puts their foot in the same place.',
    [['Go back down',()=>climb(false)],['Stay for the view']])]
}
// A misdirected envelope makes a small, persistent route through town.
// Getters read the current journey at inspection time, including after load.
const picturePoints=['Coventry railway station','Pool Meadow','FarGo Village']
const captions=[
  ['A negative','A strip of negatives in a little orange wallet. A woman in overalls, sleeves rolled up, holding a hand the size of a sea shell. It’s a print. On the back, “Mina. Lost property, Pool Meadow.”','Take the wallet'],
  ['No forwarding address','“Don’t leave anything else in my drawers, please.” The man by the hatch lifts out two left shoes of different sizes. “Mina? She used to do the lettering on the buses. Try the print stall at FarGo, she does Saturdays.”','Ask at FarGo'],
  ['The printmaker','“Well, that’s me,” Mina says. She turns the strip so the light shines through. “And that’s me as well.” Her mother took a print of her palm on her first day at school. Thirty years later Mina printed it herself, with the last of the bus paint.','Give Mina the wallet']
]
function picture(x,z,i){
  const phase=()=>game.jobs.coventryPhoto||0
  return {x,z,get title(){return captions[i][0]},get text(){
    let n=phase()
    return n===3?'A framed print of a child’s palm. In the bottom corner, “Mina, Coventry, 2018. Edition of three.”':
      i===n?captions[i][1]:n===0?'A postcard asks for lost film to be handed in at Coventry station. There’s a little orange wallet under the departures board.':
      n===1?'The wallet is in your coat. Try lost property inside Pool Meadow bus station.':'Ask the printmaker inside FarGo’s Market Hall about the lost film.'
  },get actions(){
    const n=phase(),next=n===i?n+1:n
    return n===3?[['Look closer',()=>game.say('Mina’s print   ·   3 / 3',4)]]:
      [[n===i?captions[i][2]:'Show me where',()=>{
        game.jobs.coventryPhoto=next
        if(!game.jobs.run)game.navigate(next===3?game.story.dest():atlas.pois.find(p=>p.name===picturePoints[next]))
        game.say(next===3?'Mina’s print   ·   3 / 3   ·   Delivered':picturePoints[next]+'  ·  Mina’s print   '+next+' / 3',5)
        game.save?.()
      }],['Leave it for now']]
  }}
}
function walk(x,z,axis,t,seed,span){
  const step=t*.97+seed*.33,b=span*2,along=(step%b),turn=along>span
  const v=(turn?b-along:along)-span*.5
  person(x+v*sin(axis),z-v*cos(axis),seed,turn?axis+PI:axis,.96,step*3.9,1)
}
function clock(x,y,z){
  const dark=0x162534
  T(x,y,z)
  C(0,0,0,1.48,.16,1.48,dark,'metal',0,H)
  C(0,0,-.09,1.354,.041,1.354,pale,'lit',0,H)
  for(let j=0;j<12;j++){
    const a=j*PI/6
    B(.532*sin(a),.532*cos(a),-.129,.041,.182,.028,dark,'plain',0,0,-a)
  }
  P()
}
function hands(x,y,z){
  const hour=window.game?.hour??15.35
  T(x,y,z-.158)
  for(let i of [1,12]){
    const a=hour*i*PI/6,v=i===1?.18:.29
    B(sin(a)*v,cos(a)*v,0,.051,2*v+.135,.062,black,'plain',0,0,-a)
  }
  E(0,0,-.042,.126,.126,.051,red);P()
}
function departures(x,y,z,head,rows){
  T(x,y,z)
  B(0,0,0,5.01,2.26,.26,black)
  S(0,.83,-.145,4.83,.389,head,0x243f4b,pale)
  rows.forEach(([at,dest,stand],i)=>{
    const h=.388-.364*i
    S(1.94,h,-.143,.802,.282,at,black,orange)
    S(0,h,-.143,2.75,.282,dest,black,orange)
    S(-1.994,h,-.143,.66,.282,stand,black,orange)
    B(0,h-.17,-.132,4.94,.014,.01,iron)
  })
  P()
}
function seats(x,z,n,col,yaw=0){
  T(x,0,z,yaw)
  D(0,.132,0,n*.846,1.27)
  B(0,.45,0,n*.61,.104,.077,steel,'metal')
  for(let s of both){
    B(s*n*.233,.306,0,.064,.38,.086,iron)
    B(s*n*.233,.153,0,.111,.067,.56,iron)
  }
  for(let j=0;j<n;j++){
    let u=(j-(n-1)*.5)*.64
    B(u,.552,0,.551,.097,.466,col,'metal')
    B(u,.793,.228,.556,.574,.073,col,'metal',0,.22)
    for(let k=0;k<3;k++)B(u,.71+.086*k,.173,.35,.021,.036,coal,'plain',0,.22)
    B(u+.318,.72,0,.045,.066,.41,steel,'metal')
    B(u+.318,.557,.12,.046,.31,.047,iron)
  }
  P()
}
function bookingHall(){
  shell(26,20,8.46,0xc6c5b7,0x9ca19d,0x735039)
  floorGrid(26,20,1,grey)
  for(let k=-80;k<=80;k++)B(k*.161,8.433,10,.143,.04,20,k%4?0x946548:0xa4744c,'wood')
  for(let x of [-10,-3,3,10])for(let j=0;j<4;j++){
    B(x,8.36,2.7+j*4.72,.31,.132,3.43,steel)
    B(x,8.279,2.7+j*4.72,.21,.057,3.06,pale,'lit')
  }
  // Glazed head, slender aluminium frames and dark engineering brick at the base.
  for(let j=-7;j<=7;j++){
    B(j*1.73,5.48,.051,1.687,5.72,.078,0x95b2c0,'lit')
    if(abs(j)>0)B(j*1.73,6.26,19.938,1.68,4.11,.072,0x8ba9b4,'lit')
    B(j*1.73+.849,4.26,.114,.062,8.43,.141,steel,'metal')
    if(abs(j)<2)continue
    B(j*1.73,.41,.071,1.73,.782,.16,0x38475b,'brick')
    B(j*1.73,1.709,.053,1.698,1.83,.077,0x597987,'darkglass')
  }
  B(0,3.207,.132,26,.12,.141,steel)
  for(let s of both){
    B(s*12.91,.719,10,.17,1.457,20,0x364860,'brick')
    for(let i=0;i<8;i++){
      B(s*12.94,5.18,1.253+2.49*i,.1,6.074,2.433,mist,'lit')
      B(s*12.802,5.18,1.253+2.49*i,.149,.159,2.493,steel)
    }
    for(let j=0;j<3;j++){
      const x=s*7.133,z=3.1+6.29*j
      B(x,4.21,z,.63,8.42,.63,pale,'stone')
      for(let i=-2;i<=2;i++)B(x+i*.126,4.21,z-.319,.014,8.42,.018,0xb4b3a8)
      B(x,.232,z,.661,.464,.661,iron)
      D(x,.131,z,2.43,2.44)
    }
    // A glazed bridge at the top of a straight stair.
    B(0,3.831,17.66,5.69,.336,4.72,grey)
    B(s*2.694,4.46,17.66,.113,.931,4.72,mist,'darkglass')
    B(s*2.694,4.99,17.66,.129,.082,4.72,steel)
    line(s*2.46,1.19,8.1,s*2.46,4.97,15.42,.117,iron)
    for(let k=0;k<20;k++){
      const x=s*2.46,y=.12+.1939*k,z=8.23+.358*k
      B(x,y+.574,z,.043,1.064,.047,iron)
    }
    // Ticket barriers enclosing the flat approach at either side.
    for(let j=0;j<4;j++){
      let x=s*(3.12+j*.989)
      B(x,.614,13,.271,.958,1.84,iron,'metal')
      B(x,1.114,13,.296,.095,1.86,steel,'metal')
      B(x,1.192,12.454,.235,.066,.257,black,'plain',0,-.23)
      C(x,1.232,12.454,.151,.021,.15,0xf7cd29,'lit',0,-.23)
      B(x,.879,12.051,.166,.148,.038,j%2?0x52cd78:red,'lit')
      if(j<3)B(x+s*.494,.787,13,.703,.496,.078,0x99504d)
    }
    for(let j=0;j<4;j++){
      const x=s*(8.244+j*1.32)
      B(x,1.93,19.553,1.284,3.86,.084,0x304550,'darkglass')
      B(x,1.447,19.414,1.291,.123,.17,steel)
    }
    seats(s*9.79,10.56,6,0x4a668a)
    plaque(s*9.831,3.277,19.416,5.428,.666,s>0?'Platform 1':'Waiting room',0x304063,pale)
  }
  for(let i=0;i<20;i++){
    let y=.19391*(i+1),z=8.227+.359*i
    B(0,.12+y*.5,z,4.94,y,.36,0xc6c9c4,'stone')
    B(0,.124+y,z-.151,4.98,.018,.048,0x343435)
  }
  B(0,5.158,19.89,5.19,2.42,.19,iron)
  for(let i=-3;i<=3;i++)B(i*.714,5.13,19.72,.677,2.13,.06,mist,'lit')
  plaque(0,6.64,19.72,4.83,.47,'Platforms 2, 3 & 4  ↑',0x274470)
  clock(0,6.38,9.53)
  B(0,7.62,9.57,.071,1.79,.072,coal)
  for(let s of both)C(s*1.9,6.22,7.172,.04,4.57,.04,iron)
  departures(0,3.491,7.172,'COVENTRY   /   DEPARTURES',[
    ['15:24','London Euston','1'],['15:26','Birmingham New St','3'],
    ['15:37','Leamington Spa','2'],['15:45','Manchester P.','3']])
  // Ticket office with the white tiling carried over the window heads.
  T(10.47,0,3.58,-H)
  B(0,2.039,0,6.88,4.041,1.41,pale)
  for(let i=-25;i<=25;i++)B(i*.134,3.21,-.707,.012,1.608,.022,steel)
  for(let k=-1;k<2;k++){
    const x=k*2.15
    B(x,1.721,-.732,2.09,1.51,.135,0x415669,'darkglass')
    B(x,.973,-.88,2.08,.104,.531,steel,'metal')
    B(x,.56,-.748,2.08,.75,.136,0x35526b,'brick')
    C(x,1.539,-.822,.209,.049,.209,steel,'metal',0,H)
    B(x+.54,1.24,-.898,.47,.391,.038,black)
  }
  plaque(0,2.872,-.778,4.3,.488,'TICKETS AND INFORMATION',0x34466c,pale)
  P()
  // Collection machines.
  for(let k=0;k<3;k++){
    let x=-8.417-k*1.39
    B(x,.973,4.229,1.12,1.74,.69,0x374663,'metal')
    B(x,1.471,3.858,1.011,.694,.127,black)
    B(x,1.47,3.78,.867,.54,.052,0x609bcb,'lit')
    B(x,1.125,3.69,.877,.096,.333,steel)
    B(x,.677,3.85,.64,.151,.08,black)
    plaque(x,1.956,3.878,1.087,.255,'Tickets',0x2c4577)
  }
  // The parcel is a real object in the scene.
  B(2.88,.141,6.944,.275,.031,.155,orange,'cloth',-.41)
  person(8.871,5.58,539,H);person(-8.28,2.77,726,PI)
}
const ticketBlocks=[[10.47,3.58,1.51,6.88],[-9.81,4.23,4.11,.78]]
for(let s of both)ticketBlocks.push([s*4.7,13,3.69,2.26],[s*9.79,10.56,4,.699],[s*2.618,14,.422,12],
  ...[3.1,9.39,15.68].map(z=>[s*7.133,z,.668,.668]))
rooms.add({name:'Coventry railway station',aliases:['Coventry station','rail','trains'],x:1367.375,z:-5466.5,yaw:0,
  w:26,d:20,door:2.71,sound:'hall',blocks:ticketBlocks,draw:bookingHall,
  floor:(x,z)=>abs(x)<2.65?.12+min(3.878,max(0,.541*(z-8.02))):.12,
  animate(t){hands(0,6.38,9.53);walk(0,5.03,H,t,305,11.21);walk(9.21,15.14,0,t*.68,233,6.88)},
  lights:[[-4,4,4,2.42],[4,4,4,2.43],[0,5,11,1.93],[0,7,16,1.58],[9,4,10,1.61],[-10,4,13,1.91]],
  spots:[picture(2.88,6.94,0),
    spot(-8.42,3.495,'Ticket collection','An eight-character code. Your phone is on one per cent and the brightness is all the way down. There are six people waiting behind you.'),
    spot(0,17.38,'On the bridge','A strip of daylight. One side of this bridge leads home. The other leads to all the other places you could make home.')]})
function board11(){
  const stop=bus.platforms.find(s=>s.name==='Pool Meadow')
  if(!stop)return
  game.warp(stop,stop.yaw);game.busGoal=null;game.ui.buses(stop)
}
function pool(){
  shell(26,12,5.56,0x9a6049,0xb5b1a0,0xd3d6cc,'brick')
  floorGrid(26,12,.73,0x99917d)
  B(0,3.132,11.75,26,.69,.46,teal)
  for(let j=0;j<6;j++){
    let x=(j-2.5)*4.29
    T(x,0,11.82)
    B(0,1.473,0,4.173,2.693,.217,iron)
    for(let i=-1;i<=1;i++){
      B(1.345*i,1.49,-.128,1.26,2.57,.101,0x527485,'darkglass')
      B(1.345*i,1.227,-.212,1.26,.147,.085,teal)
      B(1.345*i,.471,-.209,1.26,.509,.067,teal)
    }
    B(1.611,1.51,-.208,.714,.917,.081,pale)
    for(let i=0;i<9;i++)B(1.611,1.194+i*.081,-.253,.57,.022,.015,i%3?blue:red)
    B(0,4.44,0,4.145,1.936,.126,0x8cadba,'lit')
    B(0,4.44,-.064,.109,1.93,.142,teal)
    for(let s of both){
      B(s*1.87,3.9,-1.37,.053,2.93,.057,slate)
      B(s*2.12,2.79,0,.15,5.51,.449,teal)
    }
    const label=['X1   Birmingham','48   Leicester','11   University','12X   University','20   Bedworth','13   Willenhall'][j]
    plaque(0,2.662,-1.37,3.943,.515,label,0x185756,pale)
    B(0,5.398,-4.793,4.231,.21,9.164,pale)
    for(let s of both)B(.991*s,5.289,-4.306,.161,.056,7.42,warm,'lit')
    P()
  }
  for(let s of both){
    for(let j of [3.2,8.62]){
      C(6.41*s,2.77,j,.346,5.54,.346,teal,'metal')
      C(6.41*s,1.27,j,.372,.178,.372,brass,'metal')
    }
    seats(s*9.59,6.75,7,teal,PI)
    seats(s*9.59,6.11,7,teal)
    B(s*11.98,.499,8.42,.548,.753,.55,teal)
    C(s*11.98,.902,8.42,.643,.115,.633,iron)
  }
  // Ticket office and left-luggage hatch on the return.
  T(11.91,0,3.42,-H)
  B(0,1.343,0,5.81,2.69,1.88,teal)
  B(0,1.71,-.97,5.53,1.39,.082,0x344557,'darkglass')
  B(0,.97,-1.03,5.61,.12,.46,steel,'metal')
  for(let i of [-1.19,1.19])B(i,1.74,-1.021,.109,1.51,.114,teal)
  plaque(0,2.682,-1.08,4.69,.42,'ENQUIRIES   /   LOST PROPERTY',teal)
  P()
  for(let s of both)B(1.79*s,4.65,7.21,.043,1.76,.042,iron)
  departures(0,3.549,7.21,'POOL MEADOW   /   COVENTRY',[
    ['11','Warwick University','DUE'],['X1','Birmingham','6 m'],
    ['48','Leicester','9 m'],['20','Bedworth','12 m']])
  person(-1.93,10.47,303,PI)
  person(-2.79,9.57,456,3.61)
  person(9.81,3.28,221,H)
}
rooms.add({name:'Pool Meadow',aliases:['Bus station','National Express'],x:1548.4,z:-6088.5,yaw:PI,w:26,d:12,
  prepare(){
    // Bases of the four fluted columns on Fairfax Street.
    for(const s of both)for(const dx of [2.96,7.52])
      world.addBlock(this.x+dx*s,this.z-.639,.96,.96,0)
    world.addBlock(this.x,this.z-1.13,15.89,.75,0)
  },
  sound:'hall',door:3.07,draw:pool,blocks:[[11.91,3.42,2.02,5.81],...[1,-1].flatMap(s=>[
    [s*9.59,6.43,4.49,1.27],[s*6.41,3.2,.39,.39],[s*6.41,8.62,.39,.39]])],
  animate(t){walk(0,5.07,H,t,441,11.79);walk(0,1.76,-H,t,964,15.69)},
  lights:[[-9,4,8,1.39],[0,4,8,1.47],[9,4,8,1.47],[-6,3,2,1.28],[6,3,2,1.28]],
  spots:[picture(10.367,3.45,1),spot(-2.2,10.69,'Number 11','University via the station and Earlsdon. A man with a carrier bag full of apples makes a careful gap in the queue for you.',[['Go to the stand',board11],['Wait here']]),
    spot(-10.31,5.56,'The last seat','A duffel bag occupies the one remaining place. You wait. Eventually the owner puts it on the ground. “Sorry. Didn’t see you there.”')]})
// A market in a repurposed industrial shed. Bare ridged north lights,
// colours borrowed from the adjacent shipping containers and visible stock.
const colours=[0x154955,0xc55643,0xe7ae3b,0x6a3c7b,0x307894,0x953a48,0xd88136]
const stalls=['PAPER WORKS','LOST VINYL','THROWING SHAPES','SMALL PRESS','WAX & WICK','THREADS']
function bulb(x,z,y,h,r=.16){
  C(x,y+h/2,z,.016,h,.016,coal)
  C(x,y+.087,z,r*.51,.113,r*.51,iron)
  E(x,y,z,r,r*1.27,r,warm,'lit')
}
function book(x,y,z,color){
  B(x,y,z,.287,.037,.36,color,'cloth')
  B(x,y,z-.004,.269,.022,.37,pale)
}
function poster(x,y,z,w,h,n){
  const u=colours[n%7]
  T(x,y,z)
  B(0,0,0,w,h,.076,coal);B(0,0,-.041,w*.91,h*.94,.014,pale)
  B(0,0,-.055,w*.79,h*.833,.011,u)
  C(w*.072,h*.113,-.074,w*.468,.021,w*.468,n%2?orange:pale,'plain',0,H)
  for(let i=0;i<5;i++)B(0,(-.091-.057*i)*h,-.089,w*(.63-i*.061),h*.028,.017,
    colours[(n+3)%7],'plain',0,0,n%2?.19:-.19)
  P()
}
function stall(id){
  const r=G.rand(756+id),w=5.17,c=colours[id]
  B(0,1.599,3.88,w,3.04,.13,0x6a4939,'wood')
  B(0,3.114,1.92,w,.201,4.1,coal)
  for(let s of both){
    B(s*w*.485,1.58,1.94,.135,3.033,3.96,c,'wood')
    B(s*w*.485,1.63,-.092,.174,3.187,.129,iron)
    bulb(s*1.39,.61,2.355,.69,.186)
    poster(s*1.71,1.84,3.741,1.01,1.351,id+3+s)
  }
  for(let j=-2;j<=2;j++)B(j*1.04,1.544,3.76,.047,2.93,.089,oak)
  plaque(0,2.924,-.142,w-.192,.521,stalls[id],c,pale)
  B(-.471,.598,.77,3.62,.949,1.042,oak,'wood')
  B(-.471,1.087,.77,3.79,.082,1.21,wood,'wood')
  for(let i=-8;i<=8;i++)B(-.471+i*.209,.597,.228,.179,.899,.083,c,'wood')
  D(-.47,.127,.68,5.19,2.51)
  const handmade=id===2||id===4,print=id===0||id===3
  if(handmade){
    for(let i=0;i<25;i++){
      let x=-2.015+(i%9)*.374,z=.438+floor(i/9)*.341,col=colours[floor(r()*7)]
      if(id===2){
        E(x,1.24,z,.247,.263,.251,col)
        C(x,1.372,z,.16,.184,.16,col)
        C(x,1.467,z,.165,.024,.165,black)
      }else{
        C(x,1.23,z,.175,.23,.175,pale)
        C(x,1.22,z,.177,.114,.177,col)
        C(x,1.364,z,.018,.034,.018,coal)
      }
    }
    for(let j=0;j<4;j++){
      B(0,.9+j*.55,3.54,2.11,.07,.43,wood)
      for(let k=-2;k<=2;k++)C(k*.399,1.087+j*.55,3.54,.27,.311,.27,colours[(7+k+j*2)%7])
    }
  }else if(print){
    for(let k=-1;k<=1;k++)poster(k*.67,1.85,3.719,.648,.997,id+k+2)
    for(let k=0;k<7;k++){
      for(let j=0;j<4;j++)book(-1.876+k*.464,1.151+j*.045,.56,colours[(6+k)%7])
      T(-1.876+k*.464,1.437,.942,0,.23);poster(0,0,0,.389,.52,id+k+2);P()
    }
    if(!id){
      B(.451,1.288,.37,.675,.354,.069,coal)
      S(.451,1.288,.332,.571,.275,'M I N A',coal,pale)
    }
  }else if(id===1){
    for(let i=-2;i<=2;i++){
      const x=-.481+i*.683
      B(x,1.231,.694,.593,.236,.89,0x714630,'wood')
      for(let j=0;j<11;j++){
        B(x,1.371,.364+j*.073,.53,.49,.043,colours[floor(r()*7)],'cloth',0,.156)
      }
      C(x,1.42,.281,.367,.024,.367,black,'plain',0,H)
      C(x,1.42,.264,.14,.018,.14,pale,'plain',0,H)
      C(x,2.114,3.69,.544,.055,.544,black,'plain',0,H)
      C(x,2.114,3.652,.191,.049,.191,c,'plain',0,H)
    }
  }else{
    for(let j=-2;j<=2;j++)for(let k=0;k<5;k++){
      B(-.482+j*.598,1.17+k*.078,.678,.548,.074,.61,colours[(j+k+7)%7],'cloth')
    }
    C(0,2.56,3.14,.081,4.42,.081,iron,'metal',0,0,H)
    for(let k=-7;k<=7;k++){
      B(k*.251,2.13,3.14,.047,.861,.061,brass)
      B(k*.251,1.729,3.14,.179,1.18,.653,colours[floor(r()*7)],'cloth')
    }
  }
  person(.39,1.963,381+id,.19)
}
const marketBlocks=[]
for(let s of both)for(let i=0;i<3;i++){
  const z=4.48+5.45*i
  marketBlocks.push([s*5.27,z,4.62,5.17])
}
function market(){
  shell(15.2,20,7.91,0x94624e,0x84857d,coal,'brick')
  floorGrid(15.2,20,2,0x656354)
  for(let i=0;i<5;i++){
    let z=i*4
    // Sawtooth rooflights enclosed by a dark structural frame.
    B(0,6.94,z+.59,15.26,.079,2.09,0xa8c4c9,'lit',0,1.009)
    B(0,6.94,z+2.59,15.25,.096,3.39,slate,'metal',0,-.524)
    B(0,5.88,z+1.11,15.24,.147,.182,coal)
    for(let k=-3;k<=3;k++){
      B(k*2.24,6.9,z+.59,.076,.209,2.09,iron,'metal',0,1.009)
      B(k*2.24,6.91,z+2.59,.077,.143,3.39,iron,'metal',0,-.524)
      line(k*2.24,5.87,z+1.12,k*2.24+1.12,7.56,z+2.99,.083,coal)
    }
    for(let k=-10;k<=10;k++){
      const x=k*.68,y=4.141+x*x*.029
      line(x-.339,y-.039*x,z,x+.339,y+.039*x,z,.024,coal)
      if(k%2===0)bulb(x,z,y-.167,.165,.127)
      else G.tri([x-.297,y-.039*x,z],[x+.297,y+.039*x,z],[x+.062,y-.661,z+.037],
        colours[(k+12+i)%7],'cloth')
    }
  }
  for(let s of both)for(let i=0;i<3;i++){
    let z=4.48+i*5.45
    T(s*3.52,0,z,-s*H);stall(i+(s>0?3:0));P()
    B(s*3.337,3.01,z-2.69,.17,5.91,.182,iron,'metal')
    for(let u of both)B(s*2.88,.128,z+u*2.51,1.2,.017,.066,orange)
  }
  for(let k=0;k<44;k++)B(0,.13,k*.474,.064,.014,.314,0xd9bb72)
  B(0,2.43,19.887,12.3,4.71,.16,iron)
  for(let i=0;i<32;i++)B(0,.23+.139*i,19.774,11.86,.12,.095,teal,'metal')
  plaque(0,3.42,19.633,9,.937,'F a r G o   V I L L A G E',coal,pale)
  plaque(0,2.41,19.643,4.06,.556,'M A R K E T    H A L L',coal,orange)
}
rooms.add({name:'FarGo Village',aliases:['FarGo Market Hall','independent shops','printmaker'],
  x:2091.55,z:-5849.65,yaw:PI,w:15.2,d:20,door:2.81,sound:'cafe',blocks:marketBlocks,draw:market,
  lights:[[-2,3,4.5,1.41],[2,3,4.5,1.41],[-2,3,10,1.59],[2,3,10,1.59],[-2,3,15.5,1.38],[2,3,15.5,1.38]],
  animate(t){walk(1.277,9.93,PI,t*.82,414,16.37);walk(-1.783,9.93,0,t,193,14.62)},
  spots:[picture(-2.79,4.48,2),
    spot(-2.79,9.93,'Lost vinyl','There’s a rubber stamp on the inner sleeve. “Property of the University of Warwick.” Someone’s written “So am I” underneath.'),
    spot(2.79,15.38,'The second-hand rail','One very small dinner jacket, one very large dinner jacket. The only thing in your size is an apron from a chip shop on the Foleshill Road.')]})
// Unit 2H. A single shared table set for twelve, behind the counter.
function kitchen(){
  shell(7,10,3.66,0x995847,slate,coal,'brick')
  floorGrid(7,10,.45,iron)
  for(let i=0;i<5;i++)bulb(0,3.77+i*.77,2.34,1.32,.219)
  B(0,.895,5.638,1.38,.105,4.55,wood,'wood')
  for(let s of both){
    for(let k of both)B(s*.51,.49,5.638+k*1.944,.086,.88,.087,coal)
    for(let j=0;j<6;j++){
      let z=3.78+j*.745
      B(s*1.041,.59,z,.486,.083,.47,oak,'wood')
      B(s*1.252,.839,z,.082,.529,.466,coal)
      for(let k of both)B(1.041*s,.324,z+k*.171,.059,.46,.056,iron)
      C(.411*s,.958,z,.356,.022,.356,pale)
      C(.411*s,.974,z,.291,.015,.29,tile)
      for(let k of both)B(.433*s,.961,z+k*.231,.222,.019,.023,steel,'metal')
      C(.158*s,.997,z-.202,.096,.11,.097,mist,'darkglass')
    }
    for(let i=0;i<4;i++){T(s*3.42,1.76,i*2+1,s===1?-H:H);poster(0,0,0,1.01,1.336,i+1);P()}
  }
  B(0,.558,9.46,6.89,.876,1.01,steel,'metal')
  B(0,1.014,9.41,6.91,.076,1.102,iron)
  for(let i=-4;i<=4;i++){
    B(i*.743,.561,8.92,.707,.731,.061,slate)
    B(i*.743,.818,8.873,.38,.058,.055,steel)
    C(i*.743,1.12,9.24,.424,.16,.424,iron)
    E(i*.743,1.214,9.24,.317,.084,.318,orange)
  }
  B(0,2.51,9.419,4.21,.59,1.114,steel,'metal')
  B(0,2.209,9.318,4.08,.064,.849,warm,'lit')
  B(0,3.12,9.52,1.59,.947,.756,grey)
  plaque(0,2.492,8.81,3.96,.414,'GOURMET FOOD KITCHEN')
}
rooms.add({name:'Gourmet Food Kitchen',aliases:['GFK','2H','brunch'],x:2081.52,z:-5850.4,yaw:PI,w:7,d:10,door:2.39,
  draw:kitchen,sound:'cafe',blocks:[[0,5.638,2.61,4.55],[0,9.49,7,1.04]],lights:[[0,2.67,3,1],[0,2.67,6,1.16],[0,2.43,8.42,1.6]],
  animate(t){person(1.34+.49*sin(t*.6),8.491,247,PI+.211*sin(t))},
  spots:[spot(-1.82,4.84,'A single table','Twelve places, one table. You practise the sentence “Would you mind passing the water?” while the chef puts a jug at each end.'),
    spot(1.74,8.23,'At the pass','Your order is ready. Take it outside to meet the delivery rider. There might be a shift going to Pool Meadow.')]})
})()
