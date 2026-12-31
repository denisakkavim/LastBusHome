// IIPSI. Four floors from an AV case study, a winding staircase under
// the round brick tower in scholars.js. The design trial is fictional.
;(()=>{
'use strict'
const a=rooms.all.find(o=>o.name==='IIPSI')
if(!a)return
const {PI,sin,cos,atan2,hypot,min,max,abs,floor,round}=Math,H=PI/2,tau=PI*2,both=[-1,1]
const {box:B,cyl:C,ball:E,sign:L,push:T,pop:P,tri:tri,shadow:shade}=G
const ink=0x1b2a34,steel=0x6f7c82,silver=0xadb9bf,ice=0xb6d7e2,blue=0x25547d,teal=0x167977,
  sky=0x82e4f1,cream=0xeee7db,oak=0xc69a66,lime=0xa5c64c,red=0xbf3528,amber=0xffb236
const Y=.128,h=3.75,w=19.76,d=20.9
const cx=-15.25,cz=5.64,R=4.22,inner=1.29,gap=.434,span=tau-gap*2
const left=cx+R*cos(gap),mouth=R*sin(gap),lift=[-9.546,12.48]
const titles=['Reception','Boardroom','Observation','Sandpit']
const decks=titles.map((title,i)=>({title,blocks:[],spots:[],zones:[{name:'IIPSI   ·   '+title,sound:i?'quiet':'hall',contains:()=>true}]}))
decks[0].spots.push(...a.spots)
const state=()=>window.game?.jobs?.pixoClip||0
function block(level,...box){decks[level].blocks.push(box)}
function select(n){
  if(a.deck===n&&a.solids===decks[n].solids)return
  if(a.group)decks[a.deck].group=a.group
  const deck=decks[n]
  a.deck=n;a.group=deck.group;a.solids=deck.solids
  a.doors=n?[]:[0];a.spots=deck.spots;a.zones=deck.zones
}
function radial(q){
  const dx=q.x-cx,dz=q.z-cz,t=(atan2(dz,dx)+tau)%tau
  return {r:hypot(dx,dz),t}
}
// The landing is flat in front of the door. Inside the stair, match the
// turn to the player's height. Neither angle wrap nor changing room decks
// at the far side can reverse the climb. Camera reads never select a deck.
function flight(q){
  if(q.x>=left)return
  const {r,t}=radial(q)
  if(t<=gap||t>=tau-gap)return
  const active=window.game?.room===a
  const f=(t-gap)/span
  const level=active?(game.p.y-Y)/h:a.deck
  const base=round(level-f)
  return {r,base,height:Y+(base+f)*h}
}
function moveTo(n){
  const S=game
  select(n)
  S.yaw=a.yaw+H;S.pitch=-.124
  Object.assign(S.p,rooms.worldPoint(a,...lift),{y:Y+n*h,yaw:S.yaw,speed:0,air:0,jump:0})
  S.keys.clear();S.redraw=true;rooms.walk(S,false)
  S.audio?.pulse(790,789,.517,.052,'sine')
  S.say('IIPSI   /   '+(n||'G')+'   ·   '+titles[n])
}
Object.assign(a,{
  w:w*2,d,blocks:decks[0].blocks,lights:[],deck:undefined,
  prepare(){
    for(const b of decks)b.solids=b.blocks.map(([x,z,u,v,yaw=0])=>({x,z,w:u/2,d:v/2,yaw}))
    select(0)
  },
  arrival(){select(0);return {x:0,z:1.35,yaw:PI}},
  walkDeck(S,q){
    const turn=flight(q)
    if(turn)select(max(0,min(3,round((turn.height-Y)/h))))
    S.nearDoor=!a.deck&&hypot(q.x,q.z)<2.65?S.gate:null
    return a.deck===0&&q.z<-.025
  },
  floor(x,z){return flight({x,z})?.height??Y+a.deck*h},
  boundary(q,r,cam){
    const exit=!a.deck&&!cam&&abs(q.x)<a.door*.5-r
    if(q.x>w-r||q.z>d-r||q.z<(exit?-.5:r))return true
    if(q.x>=left)return false
    const p=radial(q)
    if(p.r<inner+r||p.r>R-r&&(q.x<cx||abs(q.z-cz)>mouth-r))return true
    const s=flight(q)
    return s&&(s.base<0||s.base>=3)
  },
  floorPlan(ctx){
    ctx.beginPath();ctx.moveTo(left,0);ctx.lineTo(w,0);ctx.lineTo(w,d);ctx.lineTo(left,d)
    ctx.arc(cx,cz,R,gap,tau-gap);ctx.closePath();ctx.fill();ctx.stroke()
    ctx.fillStyle='#192f34';ctx.beginPath();ctx.arc(cx,cz,inner,0,tau);ctx.fill()
    ctx.strokeStyle='#88bdc2';ctx.lineWidth=.105
    for(let i=0;i<24;i++){
      const t=gap+span*i/24
      ctx.beginPath();ctx.moveTo(cx+inner*cos(t),cz+inner*sin(t));ctx.lineTo(cx+R*cos(t),cz+R*sin(t));ctx.stroke()
    }
    ctx.fillStyle='#84dbc6';ctx.fillRect(left,cz-1,.3,2)
  },
  exitMarks(){return a.deck?[{x:left+.64,z:cz,name:'Tower stairs'}]:[{x:0,z:.18}]},
  directions(q){
    if(q.x<left)return 'The lift is on the landing. Choose G to leave.'
    return a.deck?'Take the lift to G or walk down inside the round tower.':'Exit through reception, opposite the printer.'
  },
  lighting(v){
    const from=a.deck*10
    return a.lamps.slice(from,from+10)
  },
  draw(){
    T(0,a.deck*h,0)
    shell(a.deck)
    ;[reception,boardroom,observation,sandpit][a.deck]()
    P()
    tower()
  },
  animate(t){
    T(0,a.deck*h,0);[printing,pitch,playback,tryout][a.deck](t);P()
  },
  outlook,
  canSeeOut(){
    // Only the front ribbon faces the square. Drop the entire outside
    // batch when even the nearest corner of the image looks away from it.
    const v=window.game?.view
    if(!v?.fov||!v.w||!v.h)return true
    const C=cos(v.yaw-a.yaw),D=sin(v.yaw-a.yaw)
    return C*cos(v.pitch)+Math.tan(v.fov/2)*(abs(D)*v.w/v.h+abs(C*sin(v.pitch)))>-.014
  },
  outsideActors(S){
    if(!a.canSeeOut())return
    window.pond?.draw(S)
    for(const person of cast.people){
      const q=rooms.local(a,person)
      if(q.z<-.81&&q.z> -74&&abs(q.x)<52)cast.person(person,world.dist(person,S.view)<31?1:2)
    }
  }
})
for(let n=0;n<4;n++){
  block(n,left,(cz-mouth)/2,.21,cz-mouth)
  block(n,left,(cz+mouth+d)/2,.21,d-cz-mouth)
  block(n,-10.952,lift[1],1.12,3.12)
  for(const [x,z] of [[-13.162,cz],[-7.19,3],[-7.19,13],[.04,7],[.04,16],[10,4],[11,10],[12.361,16]])
    a.lights.push([x,3.04+n*h,z,1.052])
  a.lights.push([1.144,2.866+n*h,n===0?10.129:8.241,1.17],[4.328,3.038+n*h,5.11,1.116])
  decks[n].spots.push({x:lift[0],z:lift[1],title:'The lift',
    text:'Level '+(n||'G')+'  ·  '+titles[n]+'. There’s a tiny cardboard wedge in the door track.',
    actions:titles.map((s,i)=>[(i||'G')+'    '+s,()=>moveTo(i)]).filter((_,i)=>i!==n).concat([['Stay here']])})
}
function line(x,y,z,X,U,Z,r,c,m='metal'){
  const l=hypot(X-x,Z-z)
  C((x+X)/2,(y+U)/2,(z+Z)/2,r,hypot(l,U-y),r,c,m,atan2(x-X,Z-z),atan2(l,U-y))
}
function panel(x,y,z,w,h,text,c=ink,fg=cream,yaw=0){
  T(x,y,z,yaw);B(0,0,0,w+.064,h+.058,.069,c)
  L(0,0,-.039,w,h,text,c,fg);P()
}
function visitor(x,z,seed,yaw){
  cast.person({x,y:Y,z,yaw,seed,speed:0,rest:1,social:true,phase:seed*.04},0)
}
function strip(x,z,r=0){
  T(x,0,z,r)
  B(0,3.123,0,2.849,.112,.202,silver,'metal')
  B(0,3.056,0,2.802,.031,.171,ice,'lit')
  for(const k of both)C(1.192*k,3.334,0,.016,.32,.016,ink)
  P()
}
function turn(t,r,y){return [cx+r*cos(t),y,cz+r*sin(t)]}
function quad(p,q,r,s,c,m='plain'){tri(p,q,r,c,m);tri(p,r,s,c,m)}
function stone(t,u,y,steps){
  const edge=v=>turn(v,steps?R+.067:(left-cx)/cos(v),y)
  const A=turn(t,inner-.073,y),B=turn(u,inner-.073,y),C=edge(u),D=edge(t)
  const down=([x,v,z])=>[x,v-.169,z]
  quad(A,B,C,D,0x52616b,'stone')
  quad(down(A),down(D),down(C),down(B),silver)
  quad(A,D,down(D),down(A),steel)
  if(steps)quad(turn(t,inner,y+.008),turn(t+.014,inner,y+.008),turn(t+.014,R,y+.008),turn(t,R,y+.008),ice)
}
function tower(){
  const dt=span/24
  C(cx,h*2,cz,inner*2,h*4,inner*2,0x273c45,'metal')
  for(let level=0;level<4;level++){
    const y=Y+level*h
    for(let j=0;j<24;j++){
      const t=gap+j*dt,u=t+dt
      T(...turn(t+dt/2,R+.056,y),(t+u)/2)
      B(0,h*.5,0,.176,h,R*2*Math.tan(dt/2)+.042,0x444554,'brick')
      if(j%5===1){
        B(-.172,2.37,0,.176,.687,.126,silver,'metal')
        B(-.272,2.37,0,.061,.663,.121,ice,'lit')
      }
      P()
      if(level===3)continue
      const v=y+(j+1)*h/24
      stone(t,u,v,true)
      for(const r of [inner+.069,R-.119]){
        line(...turn(t,r,v+.893),...turn(u,r,v+.893+h/24),.064,silver)
        if(!(j%2))C(...turn(t+.034,r,v+.451),.053,.966,.053,steel,'metal')
      }
    }
    for(let j=-2;j<2;j++)stone(gap*j*.5,gap*(j+1)*.5,y,false)
    // Close the arc that leads to the missing first or last flight.
    if(level===0||level===3){
      const t=level?gap:tau-gap
      T(...turn(t,(R+inner)/2,y),t)
      B(0,1.683,0,R-inner,3.37,.132,ink,'metal')
      B(0,1.933,-.068,R-inner-.178,2.59,.099,0x506775,'darkglass')
      P()
    }
    panel(cx+inner+.106,y+1.55,cz,.842,.607,''+(level||'G'),blue,cream,H)
    B(cx+2.451,y+3.173,cz,.187,.056,1.476,cream,'lit')
  }
  C(cx,4*h+.12,cz,R*2,.145,R*2,0x9eb6bf,'lit')
}
// Only features on the Academic Square side are visible through the
// open ribbon windows. Keep a single cached view for all four decks.
function outlook(){
  B(a.x,-.193,a.z,444,.155,444,0x748943,'grass')
  const views=new Set(['International Digital Laboratory','Zeeman Building','Computer Science','IMC','Mathematical Sciences'])
  for(const cell of world.cells.values()){
    if(world.dist(cell,a)>252)continue
    for(const model of cell.models){
      if(!model.location||model.plot?.name==='IIPSI')continue
      const q=rooms.local(a,model.location)
      if(q.z>-.4||abs(q.x)>121||q.z< -212)continue
      const distance=hypot(q.x,q.z)
      if(model.plot||distance<118)model(views.has(model.plot?.name)?0:distance<78?1:2)
    }
  }
}
function shell(n){
  const width=w-left,mid=(left+w)*.5
  B(mid,Y-.098,d/2,width,.196,d,n===0?0x818e94:n===1?0x636872:n===2?0x57606b:0xb4ae98,n===0?'stone':'cloth')
  B(mid,h-.152,d/2,width,.136,d,0xd0dadd)
  B(mid,h/2,d,width,h,.148,cream)
  B(w,h/2,d/2,.145,h,d,0xb2b9b7)
  for(const [z,len] of [[(cz-mouth)*.5,cz-mouth],[(cz+mouth+d)*.5,d-cz-mouth]]){
    B(left,h*.5,z,.174,h,len,0x3f4857,'brick')
    B(left+.106,.28,z,.102,.306,len,steel)
  }
  panel(left+.181,2.011,cz-mouth-.929,1.624,.295,'TOWER STAIRS',ink,cream,H)
  panel(left+.181,1.628,cz-mouth-.929,1.621,.271,'G   1   2   3',blue,cream,H)
  B(-10.929,1.546,lift[1],.907,2.894,2.808,ink)
  for(const k of both)B(-10.44,1.44,lift[1]+.557*k,.101,2.607,1.083,silver,'metal')
  panel(-10.384,2.869,lift[1],.691,.207,'LIFT',ink,sky,H)
  B(-10.384,1.496,lift[1]-1.237,.091,.416,.129,steel)
  C(-10.309,1.481,lift[1]-1.237,.07,.058,.07,amber,'lit',H,H)
  // A deep ribbon sill and a fixed external hood like the campus model.
  for(const [x,len] of [[(left-1.214)/2,-1.214-left],[(w+1.214)*.5,w-1.214]]){
    B(x,.519,0,len,.807,.194,ink)
    B(x,.944,.066,len,.096,.356,silver,'metal')
    B(x,3.199,0,len,.986,.172,0x283746)
    B(x,2.961,-.596,len,.127,1.225,ink,'metal')
    for(let i=0;i<=round(len/1.592);i++){
      const dx=x+len*(i/round(len/1.592)-.5)
      B(dx,1.81,.056,.077,1.903,.191,steel,'metal')
      if(n)for(let j=0;j<3;j++)B(dx,2.96-j*.11,-1.193,.133,.063,.145,steel,'metal')
    }
    B(x,2.483,.077,len,.069,.132,steel,'metal')
    if(n)for(let j=0;j<3;j++)B(x,2.897-j*.11,-1.204,len,.043,.091,steel,'metal')
  }
  if(!n){
    B(0,3.172,0,2.503,.962,.182,ink)
    for(const k of both){
      B(.605*k,1.423,.045,1.19,2.622,.134,ink,'metal')
      B(.605*k,1.456,.133,1.099,2.343,.078,0x648493,'darkglass')
      B(.605*k,1.254,.208,1.101,.066,.056,cream)
      B(.133*k,1.368,.245,.044,.715,.075,silver,'metal')
    }
    panel(0,2.923,.145,1.107,.281,'EXIT   ↑',teal,cream,PI)
  }else{
    B(0,1.902,.043,2.448,3.578,.181,0x23303b)
    panel(0,1.829,.16,1.617,.338,'IIPSI    /    '+n,ink,cream,PI)
  }
  for(let i=0;i<8;i++){
    const x=left+1.823+i*3.917
    B(x,3.337,d/2,.17,.36,d-.284,cream)
    C(x+.582,3.356,d/2,.239,d-.231,.239,steel,'metal',0,H)
    for(const z of [1.928,7.22,12.732,18.243])strip(x+1.221,z,H)
  }
  for(let i=0;i<3;i++)C(mid,3.259,1.03+i*.174,.113,width-.167,.113,[0x92584b,silver,steel][i],'metal',H,H)
  panel(-6.39,2.513,d-.257,3.964,.475,'IIPSI   /   '+titles[n].toUpperCase(),blue)
  panel(-6.39,1.956,d-.257,3.366,.371,'LIFT   •   STAIRS   →',ink)
}
function desk(x,z,width,depth,c=oak,yaw=0){
  T(x,0,z,yaw)
  shade(0,Y+.012,0,width+.421,depth+.472)
  B(0,.894,0,width,.081,depth,c,'wood')
  for(const k of both)for(const j of both)B((width/2-.091)*k,.497,(depth/2-.094)*j,.067,.73,.067,steel,'metal')
  P()
}
function chair(x,z,yaw,colour,dots){
  T(x,0,z,yaw)
  shade(0,Y+.011,0,.847,.831)
  B(0,.591,0,.519,.067,.516,colour,'cloth')
  B(0,.844,.237,.508,.546,.081,colour,'cloth',0,.083)
  for(const k of both){
    B(.264*k,.688,.011,.031,.228,.029,steel)
    B(.262*k,.806,-.014,.063,.047,.308,ink)
    for(const j of both)B(.196*k,.358,.207*j,.037,.461,.036,ink,'metal')
  }
  if(dots)for(let j=0;j<6;j++)C((j%3-1)*.132,.876+.121*floor(j/3),.303,.094,.023,.094,lime,'cloth',0,H)
  P()
}
function mullion(x,z,len,yaw=0,solid=true){
  T(x,0,z,yaw)
  B(0,.189,0,len,.124,.081,ink)
  B(0,3.188,0,len,.834,.116,steel)
  for(let j=0;j<=round(len/1.421);j++)B(len*(j/round(len/1.421)-.5),1.554,0,.066,2.659,.076,ink)
  if(solid)B(0,1.52,0,len,2.65,.043,0x668992,'darkglass')
  for(const y of [1.063,1.287])for(let j=0;j<floor(len/.28);j++)C(-len*.5+.14+j*.28,y,0,.092,.09,.092,ice,'plain',0,H)
  P()
}
function rack(x,z,yaw){
  T(x,0,z,yaw)
  B(0,1.246,0,3.543,2.238,.483,steel)
  for(let j=0;j<4;j++){
    const y=.296+j*.504
    B(0,y,-.268,3.536,.076,.447,cream)
    for(let i=0;i<8;i++){
      const u=-1.437+i*.41
      B(u,y+.203,-.281,.375,.327,.345,[blue,teal,steel,ink][(j*7+i*3)%4])
      B(u,y+.213,-.462,.222,.117,.035,cream)
      B(u,y+.197,-.486,.175,.021,.023,steel)
    }
  }
  P()
}
function display(x,y,z,w,colour){
  B(x,y,z,w+.106,w*.562+.11,.118,ink)
  B(x,y,z-.066,w,w*.562,.032,colour,'lit')
  E(x+w*.48,y-w*.297,z-.071,.03,.03,.03,lime,'lit')
}
function clip(x,y,z,r,c=red){
  T(x,y,z,r)
  B(0,.035,0,.605,.069,.33,c)
  for(const k of both){
    B(.282*k,.094,0,.086,.145,.287,c)
    B(.291*k,.228,.045,.064,.213,.217,c,'plain',0,-.112,.102*k)
    B(.232*k,.314,.056,.114,.042,.165,c)
    for(let j=0;j<3;j++)B(.281*k,.143,.1*j-.117,.036,.153,.046,c)
  }
  P()
}
function note(x,y,z,colour=cream){
  B(x,y,z,.214,.009,.303,colour)
  B(x-.016,y+.008,z+.089,.132,.009,.028,ink)
  for(let i=0;i<4;i++)B(x,y+.008,z+.029-i*.039,.152,.008,.009,steel)
}
function station(n,x,z,angle=0){visitor(x,z,n*71+floor(z*43),angle)}
function reception(){
  // Energy monitors face an open visitor desk. A movable touch panel
  // stands by the electronics display.
  B(5.653,.624,5.274,4.613,.983,1.328,0x2c556b)
  for(let j=0;j<36;j++)B(3.381+.128*j,.632,4.589,.067,.896,.086,oak,'wood')
  B(5.662,1.163,5.258,4.918,.108,1.536,cream)
  panel(5.669,.67,4.523,2.735,.436,'IIPSI    /    WMG',blue)
  for(const k of both){
    B(5.669+k*1.274,1.36,5.429,.081,.298,.081,ink)
    T(5.669+k*1.274,1.623,5.431,PI)
    display(0,0,0,.674,blue);P()
  }
  note(5.761,1.221,4.922)
  station(1,5.363,6.432,-.255)
  B(5.993,1.718,7.638,5.363,3.302,.164,0x3c5665)
  panel(5.997,2.773,7.509,4.471,.436,'RECEPTION   /   G',ink)
  for(const k of both){
    const x=5.871+.995*k
    B(x,1.926,7.338,.182,.118,.406,ink)
    display(x,1.93,7.132,1.738,0x244051)
    for(let j=0;j<10;j++){
      const h=.561+.148*sin(j*.728)
      B(x-.705+.151*j,1.56+h/2,7.04,.09,h,.024,k>0?sky:lime,'lit')
    }
  }
  for(const k of both){
    B(0,.141,11.262+k*1.938,6.447,.008,.075,red)
    B(k*3.187,.141,11.262,.075,.008,3.814,red)
  }
  desk(0,11.3,3.112,1.386)
  panel(0,.706,10.585,2.388,.271,'PROTOTYPE   /   10×',ink)
  B(0,1.021,11.296,1.354,.175,1.08,ink)
  B(0,1.12,11.296,1.157,.043,.944,silver,'metal')
  for(const k of both)for(const j of both)B(.632*k,1.64,11.296+.481*j,.069,1.039,.058,silver,'metal')
  B(0,2.154,11.296,1.384,.154,1.098,ink,'metal')
  B(0,2.073,10.854,.955,.031,.045,ice,'lit')
  clip(0,1.143,11.301,0)
  for(let j=0;j<3;j++){
    const v=1.038+.234*j
    C(1.12,v,11.316,.36,.178,.36,[teal,red,ink][j])
    for(const k of both)C(1.12,v+.098*k,11.316,.481,.023,.481,ink)
  }
  display(-1.062,1.361,11.439,.721,blue)
  B(-1.062,1.071,11.448,.117,.273,.099,ink)
  for(let i=0;i<6;i++)B(-1.101,1.516-i*.062,11.34,.442+.091*cos(i*4),.012,.011,sky,'lit')
  note(-1.063,.942,11.074)
  station(0,-2.364,12.53,1.333)
  station(1,-2.833,11.757,.986)
  // White cabinets and exposed services in the lab behind the central table.
  for(const k of both){
    B(8.353*k,.948,16.342,.159,1.646,5.72,ink)
    for(let j=0;j<3;j++){
      B(8.354*k,.948,14.573+j*1.861,.204,1.459,1.781,0x406072)
      B(8.354*k,1.404,14.573+j*1.861,.254,.203,1.213,ice)
      for(let i=0;i<6;i++)B(8.354*k,1.116-i*.12,14.573+j*1.861,.248,.046,.79+.476*sin(j+i),silver)
    }
    rack(k*5.736,19.728,0)
  }
  for(const x of [5.47,13.689]){
    mullion(x,10.02,4.894,0,false)
    mullion(x+1.742,14.082,6.617,H,false)
    desk(x+1.189,13.626,1.166,4.687,silver)
    for(let j=0;j<3;j++){
      const z=12.117+1.472*j
      B(x+1.221,1.182,z,.949,.468,.853,cream)
      B(x+.742,1.229,z,.086,.265,.622,blue)
      C(x+.687,1.09,z-.287,.083,.112,.083,red,'plain',H,H)
      C(x+1.22,2.11,z,.334,1.35,.334,silver,'metal')
      C(x+1.22,1.478,z,.528,.122,.528,steel,'metal')
    }
    B(x+1.222,2.904,13.634,.769,.274,5.176,steel,'metal')
  }
  panel(13.682,2.77,9.951,4.199,.378,'PLASTIC ELECTRONICS',blue)
  panel(0,2.62,d-.285,5.371,.432,'POLYMER TOOLING   /   PROTOTYPES',teal)
  B(0,1.671,d-.229,5.544,1.43,.115,0x215452)
  for(let i=0;i<13;i++)B(-2.22+.366*i,1.476+.143*cos(i*.71),d-.304,.216,.513+.285*cos(i*.71),.038,ice)
  for(let j=0;j<4;j++)chair(10.91+j*.813,3.049,PI+.12*sin(j),blue)
  B(-5.334,1.075,3.435,.097,1.833,.091,steel)
  T(-5.334,1.305,3.441,PI-.738,-.408)
  display(0,0,0,1.376,0x1e4a4a)
  L(0,.056,-.105,1.162,.301,'TRY THE CLIP',teal,cream);P()
  B(-5.334,.254,3.411,1.06,.085,.61,steel,'metal')
  for(const k of both)for(const j of both)C(-5.334+k*.434,.198,3.411+.248*j,.129,.079,.129,ink,'plain',0,H)
}
function printing(t){
  const x=.219*sin(t*3.314),z=11.277+.14*cos(t*2.516)
  B(0,1.876,z,1.263,.063,.091,steel,'metal')
  B(x,1.788,z,.184,.218,.174,ink)
  B(x,1.738,z-.112,.165,.086,.057,red)
  C(x,1.582,z,.048,.227,.045,amber,'metal')
  if(state()>=4){
    // The loose spare on the sheet is a tenth of the display model.
    T(-1.058,.947,11.009,-.213)
    B(0,.0035,0,.061,.007,.033,red)
    for(const k of both){
      B(k*.028,.017,0,.008,.029,.023,red)
      B(k*.023,.031,.006,.011,.004,.016,red)
    }
    P()
  }
}
for(const rect of [[5.65,5.27,4.931,1.538],[5.36,6.432,.562,.411],[5.993,7.492,5.39,.462],
  [0,11.3,3.112,1.42],[-2.364,12.53,.482,.478],[-2.833,11.757,.449,.475],
  [12.098,3.049,3.272,.674],[-5.334,3.415,1.348,.808],[0,d-.222,5.532,.27]])block(0,...rect)
for(const k of both){
  block(0,8.353*k,16.342,.159,5.72);block(0,5.736*k,19.623,3.583,.807)
}
for(const x of [5.47,13.689]){
  block(0,x,10.022,4.894,.11);block(0,x+1.335,14.082,1.069,6.617)
}
function partition(n,c){
  mullion(-2.404,2.051,4.092,H,false)
  mullion(-2.404,14.14,13.49,H,false)
  B(-2.408,3.074,5.747,.156,1.034,3.455,c)
  panel(-2.539,2.931,5.746,2.91,.365,titles[n].toUpperCase(),c,cream,-H)
  B(-2.481,1.58,7.947,.081,.271,.349,ink)
  B(-2.538,1.58,7.947,.034,.185,.283,lime,'lit')
}
for(const n of [1,2,3]){
  block(n,-2.404,2.051,.148,4.092)
  block(n,-2.404,14.14,.148,13.49)
}
function meeting(n,colour){
  const z=n===1?6.039:6.487
  desk(8.983,z,8.717,2.317,n===1?0xe6c798:oak)
  for(const k of both)for(let i=0;i<7;i++){
    const x=5.556+i*1.132
    chair(x,z+k*1.53,k===1?.09*cos(i):PI+.081*cos(i),colour,n===2)
    if(i%2)note(x,.941,z+k*.819)
    B(x,.945,z+k*.44,.272,.018,.131,ink)
  }
  for(const x of [4.023,13.897])chair(x,z,x<9?H:-H,colour,n===2)
  // A mobile presentation screen on a weighted stand.
  B(1.93,.203,8.663,2.276,.135,1.007,ink)
  for(const k of both)B(1.93+k*.632,1.073,8.663,.099,1.787,.142,steel,'metal')
  display(1.93,1.735,8.542,3.24,0x213e4a)
  panel(1.93,2.483,8.394,2.901,.239,n===1?'01    /    PROFILE':'02    /    OBSERVATION',blue)
  if(n===1){
    for(const k of both)C(1.93+k*.533,1.797,8.357,.463,.057,.463,ink,'metal',0,H)
    B(1.93,1.337,8.333,2.428,.096,.066,ice,'lit')
  }else film()
  station(n,12.362,9.119,.558)
  station(n+2,15.896,5.991,-H)
  for(let j=0;j<16;j++){
    const z=.34+j*1.289
    B(19.616,1.766,z,.147,2.179,1.256,0x5991a2,'darkglass')
    B(19.516,1.73,z+.638,.111,2.433,.067,silver)
  }
}
for(const n of [1,2]){
  block(n,8.979,n===1?6.039:6.487,10.517,3.807)
  block(n,1.93,8.581,3.354,.984)
  block(n,12.362,9.119,.5,.51);block(n,15.896,5.991,.5,.51)
}
function boardroom(){
  partition(1,blue)
  meeting(1,0x205da2)
  mullion(6.083,10.644,16.728,0,false)
  for(let j=0;j<5;j++)B(8.223,2.825-j*.134,.307,19.178,.077,.106,silver,'metal',0,.434)
  for(let j=0;j<3;j++)for(let k=0;k<2;k++){
    const x=6.746+j*2.293,z=3.34+k*5.402
    C(x,2.956,z,.018,1.073,.018,ink,'metal')
    C(x,2.446,z,.281,.304,.281,ink,'metal')
  }
  C(8.994,3.086,6.294,.077,.902,.077,silver,'metal')
  B(8.994,2.617,6.294,.547,.177,.511,cream)
  C(8.875,2.631,6.573,.116,.113,.116,sky,'lit',0,H)
  B(8.887,3.083,10.382,4.349,.127,.176,ink)
  B(8.887,1.861,10.37,4.227,2.358,.089,cream)
  panel(8.887,2.244,10.217,3.087,.508,'MEETING   /   1.01',blue)
  B(-.951,1.748,10.424,1.163,1.638,.087,cream)
  for(const k of both)line(-.935,.137,10.378+k*.464,-.935,1.222,10.427,.077,silver)
  for(let j=0;j<5;j++)B(-1.146,2.294-j*.164,10.354,.513+.197*cos(j*1.3),.037,.031,blue)
  for(let j=0;j<3;j++)rack(1.786+5.121*j,19.929,0)
}
block(1,6.083,10.644,16.732,.123)
block(1,8.887,10.367,4.352,.176)
block(1,-.949,10.416,1.199,1.04)
for(let j=0;j<3;j++)block(1,1.786+5.121*j,19.868,3.573,.841)
function pitch(t){
  const solved=state()>=2
  for(const k of both){
    const x=1.93+k*.533
    const phase=solved?0:.148*sin(t*1.447)
    B(x+.182*k,1.723+phase,8.209,.151,.519,.046,solved?lime:red,'lit',0,0,phase)
    B(x+.115*k,1.939+phase,8.211,.253,.094,.049,solved?lime:red,'lit')
  }
}
function observation(){
  partition(2,teal);meeting(2,0x2a3131)
  for(let i=0;i<3;i++){
    const x=5.204+3.447*i
    C(x,.966,6.361,.162,.063,.162,ink,'metal')
    E(x,1.008,6.361,.058,.048,.058,red,'lit')
    T(x,2.817,9.786,.447*(1-i),-.29)
    C(0,.419,0,.048,.674,.048,silver)
    E(0,.182,0,.382,.244,.351,ink)
    C(0,.143,-.147,.205,.176,.205,ink,'metal',0,H)
    C(0,.143,-.241,.136,.051,.136,0x3b7291,'darkglass',0,H)
    P()
  }
  mullion(5.761,11.776,16.194,0,true)
  panel(5.709,2.815,11.628,5.703,.361,'USER RESEARCH     /     2.01',teal)
  for(let j=0;j<5;j++){
    const x=1.294+2.997*j
    desk(x,15.71,2.516,1.63)
    display(x,1.449,16.11,1.116,ink)
    B(x,1.057,16.116,.092,.285,.085,steel)
    chair(x,14.497,PI,ink,true)
  }
}
block(2,5.761,11.776,16.194,.144)
for(let j=0;j<5;j++)block(2,1.294+2.997*j,15.387,2.644,2.621)
// Side elevation on the playback screen. Back of the car to the right.
// Each part of the moving hatch is drawn relative to the same top hinge.
function film(){
  T(1.93,1.518,8.42)
  const paint=0xdf3628
  function shape(c,z,p){
    for(let i=1;i<p.length-1;i++)tri([...p[0],z],[...p[i],z],[...p[i+1],z],c,'lit')
  }
  B(0,-.328,0,2.79,.013,.016,steel,'lit')
  shape(paint,0,[[-.764,-.161],[-.764,.117],[-.623,.465],[-.53,.502],[.353,.502],[.524,.452],[.867,.109],[1.126,.075],[1.269,-.032],[1.251,-.169],[1.18,-.202],[-.676,-.202]])
  shape(ink,-.009,[[-.671,.149],[-.584,.411],[-.532,.447],[-.347,.447],[-.347,.149]])
  shape(ink,-.009,[[-.291,.138],[-.291,.447],[.062,.447],[.062,.128]])
  shape(0x384f5e,-.009,[[.112,.119],[.112,.447],[.337,.447],[.496,.39],[.762,.116]])
  for(const x of [-.428,.851]){
    C(x,-.155,-.027,.347,.025,.347,ink,'lit',0,H)
    C(x,-.155,-.053,.197,.025,.197,steel,'lit',0,H)
    C(x,-.155,-.077,.087,.025,.087,ice,'lit',0,H)
  }
  for(const x of [-.217,.187])B(x,.068,-.018,.077,.025,.021,ink,'lit')
  for(const x of [-.324,.086,.716])B(x,-.038,-.017,.011,.217,.012,ink,'lit')
  B(.218,-.148,-.016,.972,.011,.021,ink,'lit')
  B(1.187,.011,-.018,.126,.057,.018,cream,'lit',0,0,-.34)
  B(-.721,.02,-.018,.066,.096,.018,amber,'lit')
  B(-.29,.241,-.03,.084,.296,.019,steel,'lit',0,0,.162)
  L(.841,-.484,-.052,.737,.129,'REAR  /  02',ink,ice)
  P()
}
function playback(t){
  const solved=state()>=3,theta=t*(solved?1.498:4.88),rise=.5-.5*cos(theta)
  T(1.93,1.518,8.42)
  T(-.62,.456,-.028,0,0,-1.671*rise)
  B(-.099,-.174,0,.051,.411,.015,0xe64a32,'lit',0,0,-.472)
  B(-.187,-.417,0,.061,.143,.015,0xe64a32,'lit')
  B(-.194,-.503,0,.114,.035,.019,cream,'lit')
  P()
  // This end of the shelf is unsupported. It bounces on opening.
  const kick=.164*rise+.039*sin(theta*5.02)*rise
  B(-.484,.187+kick/2,-.097,.369,.032,.018,amber,'lit',0,0,-atan2(kick,.369))
  if(solved)for(let i=0;i<22;i++){
    const u=i*tau/22
    B(-.649+.116*cos(u),.187+kick+.114*sin(u),-.116,.036,.016,.018,0xff553a,'lit',0,0,u+H)
  }
  const frame=(theta/tau)%1
  B(-.497,-.481,-.042,1.598,.016,.014,steel,'lit')
  B(-1.296+frame*1.598,-.481,-.067,.039,.136,.018,sky,'lit')
  P()
}
function sandpit(){
  partition(3,0x993a26)
  B(2.213,.828,8.646,3.634,1.389,1.075,ink)
  B(2.213,1.539,8.646,3.713,.046,1.145,silver,'metal')
  panel(2.214,.912,8.062,3.051,.314,'TECHNOLOGY SANDPIT',teal)
  panel(2.214,1.46,8.055,.421,.119,'10×',ink,ice)
  C(2.214,1.592,8.67,.906,.054,.906,steel,'metal')
  C(2.214,1.627,8.67,.844,.029,.844,0x4c6674)
  for(const k of both){
    T(2.213+1.273*k,1.576,8.957,.124*k)
    display(0,.522,0,1.085,blue)
    panel(0,.626,-.093,.895,.202,k===1?'SHELF   /   03':'P I X O',ink,cream)
    for(let j=0;j<6;j++)B(-.391+j*.155,.417,-.096,.109,.065,.011,j<5?ice:lime,'lit')
    B(0,.161,0,.073,.344,.078,ink)
    P()
  }
  for(let j=0;j<3;j++){
    const x=8.446+j*3.48
    for(const k of both){
      const z=9.982+k*4.863
      C(x,.908,z,2.232,.079,2.232,0xddd5bf)
      C(x,.509,z,.228,.729,.228,steel,'metal')
      for(let i=0;i<4;i++)chair(x+1.221*cos(i*H),z+1.221*sin(i*H),H-i*H,[teal,red,lime,ink][i])
      note(x,.951,z)
    }
    rack(x,19.863,0)
  }
  station(5,6.928,7.698,-.261)
  station(6,6.192,8.283,1.502)
  panel(9.298,2.665,d-.504,4.067,.399,'PROJECT TABLES',teal)
}
block(3,2.214,8.638,3.72,1.151)
for(let j=0;j<3;j++){
  for(const k of both)block(3,8.446+j*3.48,9.982+k*4.863,3.105,3.119)
  block(3,8.446+j*3.48,19.704,3.562,.913)
}
block(3,6.928,7.698,.561,.47);block(3,6.192,8.283,.583,.511)
function tryout(t){
  const ready=state()>=4
  clip(2.213,1.643,8.67,.42*sin(t),ready?red:steel)
  for(let i=0;i<9;i++)B(.782+.358*i,1.223,8.089,.265,.087,.064,ready||i<t*3%10?lime:steel,'lit')
}
const route=['the reception printer','the first-floor boardroom','the second-floor observation room','the technology sandpit']
const lineUp=()=>state()===4?'You have the spare.':'Visit '+route[state()]+' next.'
function accept(n,words){
  if(n!==state()+1)return game.say(lineUp(),4)
  game.jobs.pixoClip=n
  game.audio?.snippet('shutter')
  game.say(words+'   ·   '+lineUp(),6);game.save()
}
decks[0].spots[0].actions.splice(1,0,['Ask about the spare clip',()=>accept(1,'“Take this broken one upstairs.”')])
for(const [n,title,text,options,success] of [
  [1,'One good side','The measured clip is missing a tooth. The opposite edge still has one. “How would you show what it used to look like?”',
    [['Copy the broken edge','An exact copy, right down to the bit that’s missing.'],['Mirror the good edge']],'Two teeth. The marks turn green.'],
  [2,'A bag of shopping','A film on the screen shows a parcel shelf leaping up as the boot opens. An ominous silence. A request to try again.',
    [['Replay it slowly'],['Turn up the sound','It’s an excellent recording of a can of beans rolling away.']],'There. The wobbly corner. Someone circles it in red.'],
  [3,'The missing piece','Three storeys above reception, a product designer opens a palm to reveal a tiny grey model. “Do you know what colour your car used to be?”',
    [['A red last seen on a post van']],'One red clip for the Pixo. The starter will want a word.']
]){
  decks[n].spots.push({x:1.998,z:6.653,title,
    get text(){return state()===n?text:lineUp()+' '+(state()<n?'A student points you back to the lift.':'“We kept your notes.”')},
    get actions(){
      if(state()!==n)return [['Thank them']]
      return options.map(([answer,reply])=>[answer,()=>reply?game.say(reply,5):accept(n+1,success)]).concat([['Leave it for later']])
    }})
}
})()
