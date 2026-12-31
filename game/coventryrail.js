// Coventry, before the second booking hall. Platform 1 along the north
// edge, 2 and 3 share the island, 4 looks back towards the city. One
// continuous floor function covers the hall, footbridge and both descents.
;(()=>{
'use strict'
const {abs,atan2,cos,PI,hypot,min,max,sin}=Math,H=PI/2,both=[-1,1]
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L,shadow:D}=G
const ink=0x191f24,rust=0x884c38,blue=0x273549,red=0xbd1922,mist=0x8ea3b0,
      pale=0xf3eee1,grey=0x747572,steel=0x9da7a7,amber=0xf8ae35,glass=0x476073,
      wood=0x884929,agba=0xc69a68,terrazzo=0x56534f,brick=0x38475b
const room=rooms.all.find(r=>r.name==='Coventry railway station')
const deck=5.52,run=9.6,start=7.12,landing=2.52+run
const banks=[38.18,56.11],slope=t=>5.4*min(1,max(0,t/run))
function floor(x,z){
  if(x>2.52&&z>32){
    for(const centre of banks)if(abs(z-centre)<1.81)return .12+slope(landing-x)
    return .12
  }
  return .12+(z>=20||abs(x)<2.68?slope(z-start):0)
}
room.floor=floor
room.zones=[
  {name:'The footbridge',contains:q=>abs(q.x)<2.58&&q.z>=16.64},
  {name:'Platforms 2 and 3',contains:q=>q.z>33.61&&q.z<43.01},
  {name:'Platform 4',contains:q=>q.z>51.543}
]
room.directions=q=>q.z>43?'Local train by the yellow line. Back up the stairs for the way out.':
  q.z>31?'Up to the bridge. Platform 4 is furthest from the ticket hall.':
  q.z>14?'Follow the bridge to the end for the Leamington train.':'F by the blue ticket machines, or up to the footbridge.'

// Select fixtures near the camera. Otherwise the booking hall keeps all
// the available lights when Jo is sixty metres away on the far platform.
for(let j=0;j<10;j++)room.lights.push([0,7.894,21.824+j*3.82,.89])
for(const z of banks){
  room.lights.push([5.34,6.928,z,1.034],[9.683,4.813,z,1.231])
  for(const x of [-9.61,-2.36,6.94,13.43])
    room.lights.push([x,3.417,z-3.193,1.32])
}
let selection
room.lighting=v=>{
  const d=v.z-room.z
  if(d<12)return [...room.lamps.slice(0,6),...(v.lights||[])].slice(0,12)
  // Reusing a selection across small turns avoids sorting on every frame.
  if(selection&&selection.source===room.lamps&&
    abs(selection.x-v.x)+abs(selection.y-v.y)+abs(selection.z-v.z)<.72)return selection.set
  const cost=l=>(l[0]-v.x)**2+(l[2]-v.z)**2+2*(l[1]-v.y)**2
  const set=[...room.lamps].sort((a,b)=>cost(a)-cost(b)).slice(0,12)
  selection={source:room.lamps,set,x:v.x,y:v.y,z:v.z}
  return set
}
const rect=(a,b,c,d)=>room.blocks.push([(a+b)*.5,(c+d)*.5,b-a,d-c])
for(let s of both)rect(s<0?-15.6:13,s<0?-13:15.6,0,20)
rect(-15.6,-2.46,20,60)
for(const s of both)rect(s*2.541-.047,s*2.541+.047,start,8.21)
rect(-2.46,2.51,58.23,60)
rect(2.46,15.6,20,33.76)
rect(2.46,15.6,42.65,51.59)
for(const z of banks){
  // Bounds both sides of a diagonal section of floor. A gap beyond the
  // end of each balustrade lets the player turn back along the platform.
  rect(2.46,2.654,z-4.62,z-1.59)
  rect(2.46,2.654,z+1.59,z+4.56)
  for(const s of both)rect(2.46,landing,z+s*1.699-.102,z+s*1.699+.102)
}
rect(2.46,2.654,58.23,60)
function sign(x,y,z,w,h,text,bg=ink,fg=pale,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.061,h+.037,.092,bg,'metal')
  L(0,0,-.058,w,h,text,bg,fg)
  P()
}
function tiled(x,z,h){
  B(x,h/2,z,.586,h,.586,pale,'stone')
  B(x,.284,z,.633,.568,.629,blue,'brick')
  for(const s of both)for(let i=-1;i<=1;i++){
    B(x+i*.146,h/2,z+s*.294,.008,h,.014,steel)
    B(x+s*.295,h/2,z+i*.146,.014,h,.008,steel)
  }
}
function stairs(x,z,yaw,width){
  T(x,0,z,yaw)
  // Thirty dark treads with pale nosing. Sloping soffit below, no walls.
  const dz=run/30,len=hypot(run,5.4),incline=-atan2(5.4,run)
  B(0,2.621,run*.5,width,.287,len,0xd7d5c4,'stone',0,incline)
  for(let i=0;i<30;i++){
    const h=.12+(i+1)*.18,v=(i+.5)*dz
    B(0,h-.11,v,width,.22,dz+.007,terrazzo,'stone')
    B(0,h-.012,v-dz/2+.028,width+.014,.037,.068,pale,'metal')
  }
  for(let s of both){
    const u=s*(width/2-.026)
    B(u,3.41,run/2,.055,.862,len,0x9eaca7,'metal',0,incline)
    B(u,3.901,run/2,.141,.094,len+.079,wood,'wood',0,incline)
    B(u,3.023,run/2,.088,.074,len+.051,steel,'metal',0,incline)
    for(let j=0;j<=6;j++){
      const v=j*run/6,y=.762+j*.9
      B(u,y,v,.079,1.178,.084,ink,'metal')
      C(u,y+.437,v,.103,.084,.102,steel,'metal')
    }
  }
  P()
}
function bridge(){
  B(0,deck-.186,(16.72+58.41)/2,5.259,.372,58.41-16.72,terrazzo,'stone')
  B(0,8.722,39.465,5.791,.558,39.14,0xd2cec1,'metal')
  B(0,8.412,39.335,5.493,.106,38.612,agba,'wood')
  for(let k=-10;k<=10;k++)B(k*.243,8.344,39.335,.018,.016,38.6,wood,'wood')
  for(let j=0;j<10;j++){
    const z=21.824+j*3.82
    B(0,8.258,z,1.377,.081,.264,steel,'metal')
    B(0,8.202,z,1.266,.06,.181,0xfff3bf,'lamp')
  }
  for(const side of both){
    const x=side*2.497
    const spans=side>0?[[16.81,36.46],[39.929,54.368]]:[[16.81,58.3]]
    for(const [a,b] of spans){
      const m=(a+b)*.5,length=b-a
      B(x,5.73,m,.093,.51,length,blue,'metal')
      B(x,6.017,m,.083,.061,length,steel,'metal')
      B(x,7.91,m,.122,.099,length,steel,'metal')
      B(x-.119*side,6.462,m,.148,.103,length,wood,'wood')
      const frames=Math.round(length/2.36)
      for(let i=0;i<=frames;i++){
        const z=a+i*length/frames
        B(x,6.91,z,.112,2.987,.088,steel,'metal')
        C(x-.089*side,6.44,z,.095,.341,.098,ironColour,'metal',0,0,H)
      }
    }
  }
  // Glazing transoms across the far end.
  for(let i=-2;i<=2;i++)B(i*1.212,6.94,58.29,.064,2.936,.075,steel)
  B(0,5.722,58.264,5.04,.411,.16,blue,'metal')
  B(0,6.466,58.185,5.04,.104,.172,wood,'wood')
  for(const z of banks){
    const island=z<45
    for(const x of [5.358,9.671]){
      const y=deck-slope(x-2.52)+3.149
      for(const s of both){
        B(x,y,z+s*1.632,1.776,.133,.12,steel,'metal')
        B(x,y,z+s*1.577,1.664,.087,.062,0xffedd0,'lamp')
      }
    }
    for(const x of [-9.61,-2.36,6.94,13.43])
      B(x,3.782,z-3.193,1.912,.086,.184,0xffead3,'lamp')
    stairs(landing,z,H,3.411)
    for(const s of both){
      const v=z+s*1.729
      B(7.381,8.048,v,9.91,.198,.222,steel,'metal')
      B(7.383,6.626,v,9.931,.101,.114,steel,'metal')
      B(7.381,7.424,v,9.933,1.569,.084,0x7b919a,'glass')
      for(let j=0;j<5;j++)B(2.544+j*2.41,6.022,v,.136,4.141,.123,steel)
    }
    B(7.412,8.188,z,10.49,.44,3.93,pale,'metal')
    sign(0,7.865,z-2.33,4.45,.471,island?'Platforms  2   3    ←':'Platform  4    ←')
    sign(0,7.854,z-2.1,3.334,.464,'↑   Way out',ink,amber,PI)
    sign(3.21,7.82,z,2.93,.414,island?'2   /   3':'4     Local services',ink,pale,-H)
    for(let s of both)B(1.42*s,8.18,z-2.21,.029,.397,.062,ink)
    // Support the deck between each pair of tracks.
    for(const s of both)tiled(s*1.913,z,5.28)
  }
  sign(0,7.873,21.661,4.128,.437,'Platforms    2   3   4    ↑')
  sign(0,7.873,21.799,3.622,.44,'↑   Way out',ink,amber,PI)
  for(let j=0;j<9;j++)B(0,deck+.006,22.4+j*3.441,.113,.009,1.599,0xd0bb71)
}
const ironColour=0x566268
function tracks(){
  B(0,-1.982,43,294,1.714,76,0x49413c,'stone')
  for(const z of [27.591,31.488,45.491,49.6]){
    B(0,-1.164,z,278,.113,3.357,0x5e5d59,'road')
    for(let j=-44;j<=44;j++)B(j*.72,-1.092,z,.227,.13,2.648,0x826d5e,'wood')
    for(const s of both){
      B(0,-.945,z+s*.742,249,.198,.113,0x735747,'metal')
      B(0,-.831,z+s*.742,249,.069,.102,steel,'metal')
      // West Coast Main Line contact and messenger wires.
      B(0,4.107+s*.338,z,270,.023,.023,0x433c36,'metal')
    }
    for(const s of both)for(let j=0;j<6;j++){
      B(s*(7.23+22.41*j),4.18,z,.027,.677,.023,ink,'metal')
    }
  }
  for(let i=-3;i<=3;i++){
    const x=17.5+i*34.6
    B(x,5.73,38.59,.223,.206,32.976,steel,'metal')
    B(x,6.453,38.59,.223,.201,32.976,steel,'metal')
    for(let j=0;j<17;j++)B(x,6.08,23.1+1.924*j,.1,.102,2.15,leadColour,'metal',0,(j%2?.374:-.374))
    for(let z of [27.591,31.488,45.491,49.6]){
      B(x,5.071,z,.098,1.582,.058,ink,'metal')
      B(x,4.396,z,.091,.138,1.422,leadColour,'metal')
    }
    for(const z of [22.644,54.655]){
      B(x,3.26,z,.204,6.529,.293,ironColour,'metal')
      B(x,5.364,z,.927,.913,.236,steel,'metal',0,0,.9)
    }
  }
  // Bridges close the sightlines towards Birmingham and Rugby.
  for(const s of both){
    B(107*s,6.316,38.591,11.25,1.981,44.8,rust,'brick')
    B(107*s,7.394,38.591,11.31,.335,44.9,grey,'stone')
    for(const v of [23,38.6,54])B(107*s,2.156,v,10.952,6.483,1.784,rust,'brick')
  }
}
const leadColour=0x787a7b
function platforms(){
  tracks()
  for(const [a,b,center] of [[20,25.55,22.784],[33.658,43.613,38.331],[51.512,61.184,56.613]]){
    const middle=(a+b)*.5
    B(0,-.651,middle,208,1.492,b-a,rust,'brick')
    B(0,.037,middle,208,.166,b-a,0x888582,'road')
    // The stairs and bridge cut openings through the platform canopy.
    function cover(lo,hi,front,back){
      const x=(lo+hi)/2,z=(front+back)/2
      B(x,4.34,z,hi-lo,.829,back-front,0xc9cdcc,'metal')
      B(x,3.914,z,hi-lo-.076,.124,back-front-.082,agba,'wood')
      if(lo<16&&hi>-16)for(let v=front+.16;v<back-.12;v+=.191)
        B(x,3.853,v,hi-lo-.158,.019,.012,wood,'wood')
    }
    if(a<30)cover(-86,86,a,b)
    else{
      const stair=a>45?banks[1]:banks[0]
      cover(-86,-2.47,a,b);cover(12.624,86,a,b)
      cover(-2.47,12.624,a,stair-1.857);cover(-2.47,12.624,stair+1.857,b)
    }
    for(let s of both){
      const edge=s<0?a:b
      if((s<0&&a<20)||(s>0&&b>50))continue
      B(0,.011,edge,208,.281,.32,pale,'stone')
      B(0,.131,edge-s*1.464,208,.009,.142,0xd9b644)
      for(let k=-29;k<=29;k++)B(k*.721,.13,edge-s*.404,.693,.014,.351,0xc8b794,'paving')
    }
    for(let i=-9;i<=9;i++){
      if(abs(i)<=1)continue
      const x=i*8.16
      B(x,1.972,center,.265,3.944,.229,0xb2b5ac,'metal')
      B(x,3.692,center,.167,.438,b-a-1.533,pale,'metal')
      B(x,2.732,center,.234,.653,1.416,blue,'metal')
      B(x,1.286,center,.361,.257,.343,amber,'metal')
      if(abs(i)>5)continue
      for(let s of both){
        const z=center+s*2.31
        B(x+3.518,3.804,z,2.9,.086,.183,0xf9eec6,'lamp')
      }
      if(abs(i)===3||abs(i)===5){
        B(x,1.684,center,8.241,3.36,2.084,brick,'brick')
        for(let s of both){
          T(x,0,center+s*1.09,s>0?PI:0)
          B(0,1.693,0,7.821,1.814,.085,glass,'darkglass')
          for(let j=-4;j<=4;j++)B(j*.91,1.694,-.085,.051,1.917,.083,steel)
          sign(0,2.98,-.079,4.934,.51,'Coventry',ink,pale)
          P()
        }
      }
    }
  }
  const sides=[[24,1],[35.18,2],[42.08,3],[52.91,4]]
  for(const [v,n] of sides){
    const direction=n===1||n===3?-H:H
    for(const x of [-12.2,15.91]){
      sign(x,2.917,v,.87,.836,''+n,navy,pale,direction)
      sign(x+.196,2.917,v,.87,.836,''+n,navy,pale,-direction)
      B(x+.101,3.52,v,.092,.76,.071,steel)
    }
    const x=n===1?-6.812:5.237
    sign(x,3.15,v,3.832,.46,['London Euston','Nuneaton','Birmingham New St','Kenilworth     Leamington Spa'][n-1],ink,amber,n===1?0:-H)
    sign(x+(n===1?0:.122),3.15,v+(n===1?.122:0),3.832,.456,'Coventry     '+n,navy,pale,n===1?PI:H)
    for(const s of both)B(x+s*(n===1?1.31:0),3.605,v+s*(n===1?0:1.27),.052,.554,.053,ink)
  }
  for(let i=-5;i<=5;i++){
    const x=i*10.22,h=3.63+1.23*cos(i*1.12)
    B(x,h/2,62.288,10.226,h,3.5,i%2?0x9b5f4c:0x9a8367,'brick')
    B(x,h,62.289,10.251,.255,3.863,0x85796e)
    for(let j=-2;j<=2;j++)B(x+j*1.694,1.914,60.524,1.335,1.452,.094,glass,'glass')
    if(abs(i)<3){
      sign(x,3.019,60.481,3.99,.437,'Coventry',ink,pale)
      sign(x+2.99,2.184,60.469,1.181,.39,'Way out  ↑',ink,amber)
    }
  }
  B(0,-.649,69.86,244,1.041,22.668,0x727442,'grass')
  for(const s of both){
    B(s*68.643,-.625,6.381,110.19,1.027,26.589,0x717038,'grass')
    B(109*s,1.091,38.76,11.27,6.407,47.552,0x333433,'stone')
    for(let i=-4;i<=4;i++){
      const h=8+5.936*(i%2===0)+3.11*sin(i*79),x=i*14.23
      const z=s<0?9.423:74.064
      if(s<0&&abs(i)<2)continue
      B(x,h/2,z,14.209,h,12.344,i%2?0x966d55:0x9b978d,i%2?'brick':'stone')
      B(x,h-.134,z,14.357,.261,12.687,leadColour,'metal')
      for(let j=1;j+2<h;j+=3.226){
        B(x,j+1.014,z-s*6.191,12.641,1.323,.119,0x385460,'glass')
        for(let k=0;k<6;k++)B(x+2.01*(k-2.5),j+1.011,z-s*6.249,.132,1.332,.129,grey)
      }
      if(s<0)worldArt.tree(x,17.991,h*.657,832+i*4,2)
    }
  }
  for(const x of [-60,-28,-11,10,21,47]){
    const h=6.39+Math.abs(x)%7
    B(x,h/2,86.13,18.3,h,12.6,rust,'brick')
    G.roof(x,h+1.65,86.13,18.6,3.3,13.11,leadColour,'slate')
    for(const j of both)worldArt.tree(x+j*4.76,66.661,h*.78,799+x*7+j,2)
  }
}
const navy=0x243858
// Three-sided curtain wall. The glazed central lights use the real
// street as a backdrop. Thicker lower frames prevent a missing-door look.
function windows(lod=0,street=false){
  const pane=street?G.foyer:B
  for(let j=-7;j<=7;j++){
    const x=j*1.73
    if(abs(j)>1){
      B(x,.324,0,1.729,.656,.177,brick,'brick')
      if(lod===0)B(x,1.547,0,1.68,.054,.022,mist)
    }
    B(x+.853,4.205,.001,.061,8.412,.137,steel,'metal')
    if(lod===0&&j%2===0)B(x+.919,6.032,.043,.086,4.747,.102,pale,'metal')
  }
  for(const y of [2.676,3.271,5.328,7.68])B(0,y,.03,26,.089,.123,steel,'metal')
  B(0,1.42,0,5.221,2.744,.133,ink,'metal')
  for(let j=-2;j<=2;j++){
    const x=j*.997
    pane(x,1.391,0,.957,2.526,.153,glass,street?'concourse':'darkglass')
    B(x,1.144,0,.967,.071,.183,steel,'metal')
    if(lod)continue
    B(x,.206,0,.983,.181,.188,steel,'metal')
    for(let k=-2;k<=2;k++)B(x+k*.179,1.57,0,.072,.08,.197,pale)
  }
  if(lod)return
  sign(0,2.969,.112,4.394,.422,'Way out    ↑    Taxis    •    Buses',ink,amber,PI)
  sign(0,2.966,-.136,4.434,.401,'Tickets and trains    ↑',ink,pale)
}
function hall(){
  sign(4.47,3.947,7.354,4.941,.601,'↑   Way out     Taxis     Buses',ink,amber,PI)
  B(0,.025,10,26,.19,20,terrazzo,'stone')
  B(0,8.542,10,26,.16,20,agba,'wood')
  for(const s of both){
    B(s*13.059,4.235,10,.15,8.472,20,0xbab9ab)
    B(s*12.88,.217,10,.069,.167,20,blue)
    B(s*7.798,1.06,19.898,10.347,2.1,.183,brick,'brick')
    for(let j=0;j<5;j++){
      const x=s*(3.667+j*2.065)
      B(x,2.012,19.833,2.012,3.755,.167,glass,'darkglass')
      B(x,1.278,19.746,2.039,.117,.108,steel,'metal')
      B(x,1.061,19.73,1.959,.872,.098,steel,'metal')
      B(x+s*1.017,4.252,19.938,.108,8.398,.211,steel,'metal')
    }
    B(s*7.816,4.311,19.834,10.408,.899,.134,blue,'metal')
    sign(s*8.821,3.151,19.718,4.811,.429,s>0?'Platform 1':'Waiting room')
    B(s*2.61,5.823,19.829,.206,5.39,.261,steel,'metal')
    B(s*2.531,6.43,18.415,.119,.095,3.127,wood,'wood')
  }
  windows();title(true)
  // Housing once occupied the upper floor of the ticket office.
  B(10.47,5.891,3.623,1.387,3.666,6.834,0xe3e2cd,'stone')
  for(let j=0;j<5;j++){
    B(9.727,5.621,1.061+j*1.239,.141,1.851,1.159,glass,'darkglass')
    B(9.64,5.91,1.061+j*1.239,.048,.057,1.188,steel,'metal')
  }
  B(9.722,4.616,3.608,.488,.143,6.923,steel)
  // Period glazed timetable case, next to ticket collection.
  sign(-5.256,2.53,.172,3.731,.288,'TRAIN INFORMATION',steel,ink,PI)
  B(-5.25,1.602,.164,3.72,1.484,.099,steel,'metal')
  for(let i=-1;i<=1;i++){
    const u=-5.25+1.191*i
    B(u,1.602,.231,1.121,1.383,.063,pale)
    B(u,2.182,.277,1.068,.122,.038,0xeec557)
    for(let j=0;j<10;j++)B(u+.061*sin(j),2.006-j*.108,.269,.849+.18*sin(j+4*i),j%4?.023:.047,.024,j%4?leadColour:blue)
  }
  for(let x of [2.61,6.304])C(x,6.668,7.17,.038,3.438,.038,ink)
  stairs(0,start,0,5.041)
  bridge()
  platforms()
}
// Silver main-line train. A shaped cab transitions from a tall coach
// section to the continuous curve of the windscreen and warning panel.
const profiles=[
  [0,1.334,.479,3.736],[.9,1.277,.492,3.533],[1.92,1.136,.516,3.144],
  [2.676,.981,.611,2.633],[3.274,.747,.708,2.073],[3.507,.464,.906,1.708],
  [3.641,.106,1.218,1.344]
]
const masks=[[],[],[],[]],steps=20
for(let i=1;i<profiles.length;i++){
  function sample(p,k){
    const [x,r,base,top]=profiles[p]
    const a=k*2*PI/steps,cn=cos(a),sn=sin(a),mid=(base+top)/2
    const round=v=>Math.sign(v)*abs(v)**.679
    return [x,mid+(top-mid)*round(cn),r*round(sn),x*.16,cn,sn]
  }
  for(let k=0;k<steps;k++){
    const a=sample(i-1,k),b=sample(i,k),c=sample(i,k+1),d=sample(i-1,k+1)
    const slice=min(k,steps-1-k)
    const layer=i>3?2:slice<3?(i===1?0:i===2?3:1):slice<5?1:slice<8?2:3
    masks[layer].push(...a,...d,...c,...c,...b,...a)
  }
}
const panels=['trainBrow','trainShield','trainNose','trainSkirt']
panels.forEach((key,i)=>G.define(key,masks[i]))
function nose(x,yaw,front){
  T(x,0,0,yaw)
  const colors=[steel,0x1e2833,0xe4a51e,0xb72821]
  for(let i=0;i<4;i++)G[panels[i]](0,0,0,1,1,1,colors[i],i===1?'darkglass':'lacquer')
  for(const s of both){
    E(3.119,1.488,.709*s,.294,.324,.316,ink)
    E(3.172,1.531,.753*s,.234,.162,.146,front?pale:red,'lit')
  }
  P()
}
function intercity(t,z,offset,reverse){
  // The cadence, four shortened vehicles and dwell are scenic. Decelerate
  // into the platform and accelerate again after eighteen seconds.
  const q=(t+offset)%84,centre=q<26?-.302*(26-q)**2:q<44?0:.262*(q-44)**2
  if(abs(centre)>163)return
  T(centre*reverse,-.843,z,reverse<0?PI:0)
  for(let i=0;i<4;i++){
    const center=(i-1.5)*21.07
    const left=i===0?3.51:0,right=i===3?3.51:0
    const length=20.779-left-right,x=center+(left-right)*.5
    if(left||right)nose(center+(left?-6.879:6.879),left?PI:0,!!right)
    B(x,1.068,0,length,1.237,2.598,0xc7cbcb,'lacquer')
    B(x,2.189,0,length,1.185,2.669,0x1f2c34,'darkglass')
    B(x,2.963,0,length,.376,2.636,0xc9cacc,'lacquer')
    B(x,3.376,0,length,.488,2.412,0xb7bab9,'metal')
    B(x,3.604,0,length,.231,1.817,0x8c9091,'metal')
    B(x,3.771,0,8.817,.224,1.558,leadColour,'metal')
    B(x,.637,0,length,.339,2.629,0x2d3031,'metal')
    for(const s of both){
      const doors=x+(length/2-1.283)*s
      if((s===1&&!right)||(s===-1&&!left)){
        B(doors,1.893,0,1.172,2.209,2.702,red,'lacquer')
        B(doors,2.23,0,.756,.933,2.726,0x305263,'darkglass')
      }
      B(x,.997,s*1.305,length,.116,.063,red,'lacquer')
      B(x+6.89*s,.296,0,2.339,.609,2.266,ink,'metal')
      if(abs(centre+center)<45)for(let k=0;k<7;k++){
        const u=x+(k-3)*1.953
        B(u,2.22,1.351*s,1.603,.784,.038,k%4?0x89928b:0x565d60,'glass')
        B(u,2.501,1.372*s,1.574,.054,.026,0xfac67a,'lamp')
      }
    }
    if(i<3)B(center+10.536,1.934,0,.386,2.823,2.233,ink,'metal')
  }
  P()
}
const segments=[
  [0,1,2,3,4,5],[1,2],[0,1,6,4,3],[0,1,6,2,3],[5,6,1,2],
  [0,5,6,2,3],[0,5,6,4,2,3],[0,1,2],[0,1,2,3,4,5,6],[0,1,2,3,5,6]]
const bars=[[0,.093],[-.052,.047],[-.052,-.047],[0,-.093],[.052,-.047],[.052,.047],[0,0]]
function digit(n,x,y){
  for(const i of segments[n]){
    const [u,v]=bars[i]
    B(x+u,y+v,-.161,u?.022:.101,u?.081:.018,.025,amber,'lamp')
  }
}
function people(t){
  intercity(t,27.591,0,1)
  intercity(t,45.491,61,-1)
  timetable()
  const lod=(x,z)=>window.game?.view&&hypot(game.view.x-room.x-x,game.view.z-room.z-z)<13?0:1
  // Waiting passengers keep to one side of the island and the shuttle.
  for(const [x,z,yaw,seed] of [[-5.78,35.669,.29,223],[8.607,42.107,3.14,314],
    [-9.771,53.167,.21,218],[5.23,53.241,-.34,112],[3.42,23.64,2.9,94]]){
    cast.person({x,z,y:.12,yaw,seed,phase:0,rest:2,travel:true,speed:0},lod(x,z))
  }
  function pace(x,z,a,len,seed){
    const q=(t+seed)%(len*2),heading=q>len?a+PI:a
    const along=min(q,2*len-q)-len*.5,u=x+along*sin(a),v=z-along*cos(a)
    cast.person({x:u,z:v,y:seed===345?deck:.12,yaw:heading,seed,phase:(t+seed)*4.12,speed:1},lod(u,v))
  }
  pace(-1.769,32.16,PI,24.271,345)
  pace(-4.29,41.664,H,12.753,153)
  pace(1.137,52.94,H,12.247,376)
}
// Form the letters from small strips so the light and the street are
// visible between them. The very same strokes read backwards from inside.
function cutTitle(){
  // Coordinates in tenths of the capital height. Corners overlap by a
  // fraction of the stroke width to close the mitres on the obliques.
  const outlines={
    W:[[[0,10],[2.6,0],[5.5,8.8],[8.4,0],[11,10]]],
    e:[[[.1,3.7],[6.7,3.7],[6.5,5.2],[5.6,6.5],[4.1,7.2],[2.4,7.1],[1,6.2],[0,4.4],[0,2.8],[.8,1.1],[2.4,.1],[4.4,0],[6.1,.9]]],
    l:[[[0,10],[0,0]]],
    c:[[[5.7,6.3],[4.1,7.2],[2.3,7],[.7,5.9],[0,4],[.2,2],[1.4,.6],[3.2,0],[5,.3],[6,1]]],
    o:[[[1,6.2],[2.6,7.2],[4.3,7.2],[5.8,6.3],[6.6,4.6],[6.6,2.5],[5.6,.9],[4,.1],[2.4,.1],[.85,1.1],[0,2.8],[0,4.6],[1,6.2]]],
    m:[[[0,7.4],[0,0]],[[0,5.6],[1.3,7],[3,7.2],[4.6,6.5],[5,5],[5,0]],[[5,5.7],[6.7,7.1],[8.4,7.1],[9.6,6.1],[9.8,4.7],[9.8,0]]],
    t:[[[1.6,9.8],[1.6,1.4],[2.3,.2],[4.1,.1]],[[0,6.9],[4.2,6.9]]],
    C:[[[8.5,8.5],[6.4,10],[3.5,10],[1.3,8.7],[.1,6.4],[0,3.8],[1,1.6],[3.1,.2],[5.6,0],[7.8,.9],[8.5,1.9]]],
    v:[[[0,7.3],[3.2,0],[6.4,7.3]]],
    n:[[[0,7.4],[0,0]],[[0,5.5],[1.8,7.1],[3.7,7.1],[5.2,6],[5.6,4.5],[5.6,0]]],
    r:[[[0,7.4],[0,0]],[[0,4.8],[1,6.3],[2.2,7],[3.9,7.1]]],
    y:[[[0,7.3],[3.1,.2]],[[6.3,7.3],[2.3,-2.1],[1.4,-3],[0,-3]]]
  }
  const data=[]
  let at=0
  for(const letter of 'Welcome to Coventry'){
    if(letter===' '){at+=4;continue}
    let width=0
    for(const points of outlines[letter])for(let i=1;i<points.length;i++){
      const [ax,ay]=points[i-1],[bx,by]=points[i],m=.691/hypot(bx-ax,by-ay)
      width=max(width,ax,bx)
      const u=m*(bx-ax),v=m*(by-ay)
      const a=[at+ax-u*.493-v,ay-v*.493+u],b=[at+ax-u*.493+v,ay-v*.493-u]
      const c=[at+bx+u*.493-v,by+v*.493+u],d=[at+bx+u*.493+v,by+v*.493-u]
      for(const side of both){
        const tri=side<0?[a,b,c,b,d,c]:[c,b,a,c,d,b]
        for(const p of tri)data.push(-p[0],p[1],side*.31,0,0,side)
      }
    }
    at+=width+2.782
  }
  G.define('stationLetters',data)
  return at
}
const lineWidth=cutTitle()
function arrow(x,y,z,w,col){
  const seg=(u,v,X,Y)=>{
    const dx=X-u,dy=Y-v
    B(x+(u+X)*w*.5,y+(v+Y)*w*.5,z,w*hypot(dx,dy),.088*w,.042,col,'metal',0,0,atan2(dy,dx))
  }
  for(const s of both){
    seg(-.51,s*.148,.51,s*.148)
    seg(.051*s,.378*s,-.319*s,.149*s)
    seg(-.319*s,.149*s,.319*s,-.149*s)
  }
}
function title(inside=false){
  arrow(9.248,6.53,-.221,2.44,red)
  const scale=17.388/lineWidth
  if(!inside)G.stationLetters(7.16,5.894,-.139,scale,.125,.172,blue,'metal')
  G.stationLetters(7.193,5.952,-.264,scale,.125,.184,pale,'lamp')
}
const station=atlas.buildings.find(b=>b.type==='covstation')
const centre=room.x-station.x
const taxiXs=[-14.39,-20.321,-26.142]
const seats=[17.39,31.41]
const plinths=[-8.828,-5.4,5.74,9.141]
function countFootprints(){
  const solid=(u,v,w,d)=>world.addBlock(room.x+u,room.z+v,w,d,0)
  solid(0,.717,26,1.621)
  for(const x of taxiXs)solid(x,-8.652,4.68,1.91)
  solid(-11.199,-6.587,.158,.171)
  solid(10.994,-6.417,.319,.337)
  for(const x of seats)solid(x,-7.642,2.93,.679)
  for(const x of plinths)solid(x,-9.491,.607,.614)
  for(const x of [-14.0,14.0])solid(x-centre,.19,3.286,.221)
  for(const x of [-31.524,19.877,26.51])solid(x,-8.948,.462,.448)
  for(const x of [-9.973,9.973])world.lights.push([room.x+x,3.37,room.z-1.693,1.612])
}
room.prepare=countFootprints
function forecourt(lod){
  // A short rank sits west of the approach from Eaton Road.
  B(-24.46,-.029,-8.668,25.813,.047,4.237,0x545452,'road')
  for(const s of both)B(-24.46,.001,-8.668+s*1.925,25.689,.014,.092,0xe3bd57)
  for(let i=0;i<taxiXs.length;i++){
    const x=taxiXs[i]
    cast.car({type:'taxi',x,z:-8.652,yaw:H,seed:729+i*4,speed:0,parked:true,color:i===1?0x3e4349:0x211f22},lod?2:0)
    if(!lod)B(x+2.622,.009,-8.652,.084,.013,3.92,0xf0d190)
  }
  C(-11.199,1.45,-6.587,.09,2.95,.097,leadColour,'metal')
  for(const s of both){
    T(-11.199,2.458,-6.587,s>0?H:-H)
    sign(0,0,-.071,2.742,.451,'Queue here for Taxi s',blue,pale)
    if(!lod)B(-1.102,.071,-.147,.087,.182,.015,0x46525c,'cloth',0,0,-.055)
    P()
  }
  for(const x of seats){
    for(let k=-2;k<=2;k++)B(x,.468,-7.66+k*.124,2.886,.081,.107,wood,'wood')
    for(const s of both)B(x+s*1.03,.187,-7.655,.29,.489,.539,grey,'stone')
  }
  for(const x of plinths)B(x,.319,-9.491,.608,.647,.613,0x858481,'stone')
  for(const x of [-31.524,19.877,26.51]){
    C(x,-.019,-8.948,1.684,.038,1.684,ink,'metal')
    worldArt.tree(x,-8.948,x<0?6.177:7.748,239+x*71|0,lod?2:1)
  }
  C(10.994,5.24,-6.417,.291,10.54,.291,steel,'metal')
  B(10.994,10.343,-6.417,3.612,2.542,.343,red,'metal')
  for(const s of both){
    T(10.994,10.343,-6.417,s>0?PI:0)
    arrow(0,0,-.198,2.748,pale);P()
  }
  if(lod)return
  for(const x of [-3.82,3.82])B(x,-.023,-6.641,.272,.039,13.201,0x92594b,'brick')
  for(let i=-3;i<=3;i++)B(0,-.014,-6.445+i*1.678,7.33,.031,.069,0xcaae82,'metal')
  for(const s of both)for(let j=0;j<4;j++)B(4.992*s,.02,-1.246-j*.819,.539,.068,.071,0xfff1cd,'lamp')
}
// The roof continues over the first platform into the overbridge. Lower
// canopy along the wings, ticket hall set off centre on its original gate.
function front(b,lod){
  const far=lod>1
  B(0,2.064,24.44,b.w,4.146,15.198,rust,'brick')
  for(const s of both){
    const w=b.w*.5-s*centre-13,x=s*(b.w*.5-w*.5)
    B(x,1.984,10.21,w,3.991,20.412,rust,'brick')
    B(x,4.128,9.024,w+.193,.412,23.702,0xc3c4bc,'metal')
    B(x,3.418,-1.229,w,.464,3.982,steel,'metal')
    B(x,3.331,-3.17,w+.138,.417,.136,red)
    if(far)continue
    const n=Math.round(w/4.66)
    for(let i=0;i<n;i++){
      const u=x+w*((i+.5)/n-.5)
      B(u,1.672,-.072,w/n-.774,2.542,.127,glass,'darkglass')
      B(u,.361,-.073,w/n-.668,.679,.16,brick,'brick')
      B(u,1.828,-.15,.119,2.586,.142,steel)
    }
  }
  T(centre,0,-1.5)
  B(0,8.976,13.271,29.429,.959,35.349,0x9c9c97,'metal')
  B(0,8.439,-2.187,29.117,.123,4.168,agba,'wood')
  B(0,8.776,-4.419,29.502,.161,.127,0xc4c4bc,'metal')
  B(0,9.473,-4.392,29.511,.133,.193,ink,'metal')
  B(0,3.519,-.631,28.772,.442,5.133,steel,'metal')
  B(0,3.423,-3.173,28.891,.424,.129,red)
  B(0,3.414,-1.934,28.511,.158,2.076,agba,'wood')
  B(0,4.171,16.951,25.883,8.348,.355,glass,'darkglass')
  B(0,4.112,19.577,26.1,8.226,4.842,blue,'metal')
  for(const s of both){
    B(s*12.949,4.263,9.186,.17,8.392,19.017,glass,'glass')
    B(s*9.968,4.232,4.389,.512,8.441,.524,pale,'stone')
  }
  if(!far){
    windows(lod,true)
    title()
    B(0,.039,8.11,25.963,.146,16.662,terrazzo,'stone')
    B(0,8.454,8.497,25.98,.163,17.158,agba,'wood')
    for(const x of [-7.133,7.133]){
      tiled(x,3.1,8.418)
      B(x,3.266,-1.671,2.444,.092,.299,0xffe6a9,'lamp')
      for(let j=0;j<3;j++)B(x,8.272,3.624+j*4.217,.266,.066,3.01,pale,'lit')
    }
    B(0,7.814,8.95,.118,1.299,.073,ink)
    C(0,6.43,8.95,1.483,.155,1.483,ink,'metal',0,H)
    C(0,6.43,8.851,1.352,.041,1.352,pale,'lamp',0,H)
    for(let k=0;k<12;k++){
      const a=k*PI/6
      B(.533*sin(a),6.43+.533*cos(a),8.809,.041,.179,.027,ink,'plain',0,0,-a)
    }
    B(0,2.701,12.073,5.11,.49,10.989,grey,'stone',0,-.511)
  }else B(0,4.173,0,26,8.316,.235,glass,'darkglass')
  forecourt(lod)
  P()
}
// Keep a view of the same rank and road through the ticket hall windows.
// Cull the street on turns towards the platforms.
function outward(){
  const v=window.game?.view
  if(!v?.fov||!v.w||!v.h)return true
  const f=cos(v.yaw),half=Math.tan(v.fov/2)
  return f*cos(v.pitch)+half*(abs(sin(v.yaw))*v.w/v.h+abs(f*sin(v.pitch)))>-.016
}
room.canSeeOut=outward
room.outlook=()=>{
  B(room.x,-.217,room.z-68,433,.159,152,0x717f3a,'grass')
  for(const cell of world.cells.values()){
    if(world.dist(cell,room)>214)continue
    for(const model of cell.models){
      if(!model.location||model.plot===station)continue
      const dx=model.location.x-room.x,dz=model.location.z-room.z
      if(dz>.79||dz< -175||abs(dx)>126)continue
      const distance=hypot(dx,dz)
      if(model.plot||distance<110)model(distance<47?0:distance<103?1:2)
    }
  }
  T(room.x,0,room.z)
  B(0,-.124,-6.113,85.11,.226,14.144,0xa59e91,'paving')
  forecourt(0)
  B(0,8.958,-2.155,29.428,1.058,4.412,agba,'wood')
  B(0,3.506,-1.568,28.621,.416,3.154,steel,'metal')
  P()
}
room.outsideActors=S=>{
  if(!outward())return
  for(const list of [cast.people,cast.traffic,bus.cars,S.local||world.parked])for(const o of list){
    if(o.z>room.z-.7||o.z<room.z-78||abs(o.x-room.x)>61)continue
    const lod=world.dist(o,S.view)<39?1:2
    if(list===cast.people)cast.person(o,lod);else cast.car(o,lod)
  }
}
// Cut a real vestibule behind the sliding doors on the south platform.
// The original shader's bright flat panel is retained as the light fitting.
function diesel(){
  const green=0x76ad3d,shell=0xd5d6cf,black=0x1b2127
  for(const [x,w] of [[0,17.391],[-10.792,1.373],[10.792,1.373]]){
    B(x,1.049,0,w,1.155,2.742,shell,'lacquer')
    B(x,2.213,0,w,1.195,2.844,black,'metal')
    B(x,.937,-1.396,w,.229,.074,green,'lacquer')
    B(x,1.142,-1.399,w,.137,.073,0x2b6645,'lacquer')
  }
  for(const side of both){
    T(side*9.415,0,0)
    B(0,.517,0,1.512,.522,2.751,shell,'metal')
    B(0,.763,0,1.421,.103,2.911,0x475459,'road')
    B(0,2.909,0,1.427,.158,2.809,0xc4c1ac,'metal')
    B(0,2.828,0,1.108,.048,.236,0xf4ce86,'lamp')
    B(0,1.788,1.343,1.426,2.181,.098,0x35444a)
    for(const k of both){
      B(k*.332,1.84,1.244,.633,2.128,.077,green,'lacquer')
      B(k*.332,2.111,1.197,.481,1.019,.038,black)
      B(k*.332,2.121,1.166,.407,.875,.031,glass,'glass')
      B(k*.666,1.821,-.03,.093,2.167,2.732,0xe0ceac)
      B(k*.688,1.858,-1.431,.078,2.092,.092,ink,'metal')
      C(k*.539,1.826,-.939,.054,2.043,.054,amber,'metal')
      for(let h of [1.174,2.571])C(.598*k,h,-.939,.052,.161,.052,steel,'metal',0,0,H)
      B(k*.633,1.711,-.334,.015,1.734,.429,black)
      B(k*.62,1.721,-.334,.033,1.693,.366,0x528099)
      C(k*.61,1.896,-.333,.162,.051,.161,amber,'metal',0,0,H)
    }
    B(0,.816,-1.287,1.288,.022,.158,amber)
    B(0,.823,-1.38,1.31,.033,.054,ink,'metal')
    P()
  }
}
const calls=[[9,'Rugby',1],[16,'Birmingham New St',3],[24,'London Euston',1],
  [26,'Birmingham New St',3],[36,'Leamington Spa',4],[45,'Manchester P.',3],[51,'London Euston',1]]
// Display illustrative repeating departures without allocating one
// texture per minute. Two short number fields share the sign atlas.
function timetable(showTimes=true){
  const minutes=Math.floor((window.game?.hour??15.35)*60)
  const first=calls.findIndex(a=>a[0]>=minutes%60)
  T(4.47,3.947,7.172)
  for(let j=0;j<4;j++){
    const ix=(first<0?calls.length:first)+j
    const [m,where,n]=calls[ix%calls.length]
    const h=Math.floor(minutes/60+Math.floor(ix/calls.length))%24
    const y=.388-.364*j
    if(showTimes){
      digit(Math.floor(h/10),2.214,y);digit(h%10,2.043,y)
      digit(Math.floor(m/10),1.826,y);digit(m%10,1.655,y)
      for(const k of both)B(1.936,y+.047*k,-.159,.026,.026,.024,amber,'lamp')
    }
    L(.032,y,-.15,2.712,.273,where,ink,amber)
    digit(n,-1.984,y)
  }
  P()
}
function streetClock(S){
  const eye=S.view||S.focus()
  if(abs(eye.z-room.z)>83||abs(eye.x-room.x)>83)return
  T(room.x,6.43,room.z+8.95)
  for(let i of [1,12]){
    const a=-S.hour*i*PI/6,v=i===1?.18:.29
    B(sin(a)*v,cos(a)*v,-.141,.051,2*v+.135,.054,ink,'plain',0,0,-a)
  }
  E(0,0,-.174,.113,.116,.041,red)
  P()
}
// The nearest passengers sit in the glass strip above the waistline.
// Keep their sleeves inside the carriage and vary what they are doing.
function reader(x,k,j,dx){
  const eye=window.game?.view
  const near=eye&&abs(eye.x-room.x+x+dx)<9&&abs(eye.z-room.z-49.6)<9
  const hue=abs(j+k*3)%4
  const skin=[0xd49575,0x8c523b,0xc98961,0xe3af8d][hue]
  const coat=[blue,0x31515a,0x704550,0x73492d][hue]
  const hair=[0x343131,0x30211f,0x84553e,0x684638][hue]
  T(x,2.17,-1.501)
  const face=j%2===0?k:-k
  E(-.027*face,-.198,-.001,.363,.318,.078,coat,'cloth',0,0,.172*face)
  E(0,.002,-.017,.193,.249,.09,skin,'skin')
  E(-.006*face,.086,-.021,.214,.134,.105,hair,'wool',0,0,-.186*face)
  if(near){
    E(-.081*face,.01,-.036,.069,.172,.087,hair,'wool')
    E(.037*face,-.027,-.065,.042,.055,.039,skin)
    for(const side of both)B(.028*face+side*.037,-.006,-.067,.024,.014,.017,ink)
    B(.035*face,-.071,-.066,.043,.009,.011,0x65352f)
    E(-.002,-.106,-.057,.184,.069,.063,hue===1?red:blue,'wool')
    E(-.095*face,-.201,-.068,.113,.229,.063,coat,'cloth',0,0,.564*face)
    if(j%2){
      E(.11*face,-.146,-.071,.071,.14,.062,skin)
      E(.116*face,-.262,-.056,.081,.164,.056,coat,'cloth')
      B(.109*face,-.02,-.071,.058,.135,.033,ink,'metal',0,0,.1*face)
    }else{
      B(.02,-.183,-.072,.156,.11,.023,0xc8bba5,'plain',0,0,-.188)
      B(.035,-.167,-.087,.105,.023,.016,0x964c37,'plain',0,0,-.188)
      E(-.039,-.189,-.09,.058,.094,.032,skin)
    }
  }
  P()
}
window.coventryRail={hall,people,front,diesel,streetClock,reader,timetable}
})()
