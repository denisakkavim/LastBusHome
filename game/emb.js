// A public WMG project afternoon. The teaching room and exercise are fiction.
// The two tabletop buses share stop names and order with the game's U1.
;(()=>{
'use strict'
const b=atlas.westwood.emb
const {box:B,ball:E,cyl:C,sign:L,push:T,pop:P}=G
const {sin,max,min,abs,PI}=Math
const H=PI/2,sides=[-1,1],w=17.2,d=12.4
const ink=0x152534,coal=0x283240,grey=0x939da1,metal=0x938f89,plum=0x532458,white=0xf6f4e9
const gold=0xf1b344,light=0xe5dbbf,oak=0xac7954,red=0xc83634,green=0x167461,blue=0x2b7899,sky=0x91bec4
const stops=['Bath Street','Parade','Upper Parade']
const departures=[
  {name:'Monday fog',already:0,queue:[3,6,3],voice:'It’s the first practical. Half the Parade is trying to get to the same sink.'},
  {name:'Wednesday rain',already:1,queue:[5,2,3],voice:'There’s a whole netball team under one umbrella in Bath Street.'},
  {name:'Friday deadline',already:2,queue:[2,2,6],voice:'A queue right round the corner at Upper Parade. Somebody’s drawing the last graph on their knee.'}
]
const at=i=>3.11*(1-i)
const clamp=x=>min(1,max(0,x))
let latest=null
const state=()=>window.game?.jobs?.relief||0
function service(day,pick){
  const {queue,already}=departures[day]
  const relief=queue.map((n,i)=>i===pick?min(n,6):0)
  let seats=6-already
  const through=queue.map((n,i)=>{
    const board=min(n-relief[i],seats)
    seats-=board
    return board
  })
  const left=queue.map((n,i)=>n-relief[i]-through[i])
  return {day,pick,relief,through,left,clear:left.every(n=>!n)}
}
function report(){
  if(!latest||latest.book!==window.game?.jobs)return null
  return latest.clear&&game.time-latest.at>9.4?null:latest
}
function send(pick,day=state(),replay=false){
  if(day>=departures.length)return
  const S=game,r=service(day,pick)
  latest={...r,at:S.time,book:S.jobs}
  if(!replay&&r.clear)S.jobs.relief=day+1
  S.audio?.pulse(589,392,.131,.05,'sine')
  S.say('Relief to '+stops[pick]+'  ·  Watch the model',3)
  S.save?.()
}
function text(i){
  const n=state(),r=report()
  if(n===3){
    return 'Three mornings. Everyone made it. On the table is a little brass double-decker with a dedication on the bottom. “For the person at the back of the queue.”'
  }
  const q=departures[n],spare=(6-q.already)*10
  let response=''
  if(r){
    const missed=r.left.reduce((a,b)=>a+b)*10
    response=r.clear?'The last run cleared every stop. ':'The spare ran to '+stops[r.pick]+'. '+missed+' people were left behind at '+stops[r.left.findIndex(v=>v)]+'. '
  }
  return response+'<b>'+q.name+' · '+(n+1)+' / 3</b><br>'+q.voice+'<br><br>'+
    'The U1 has '+spare+' seats left after the station. Your spare can take 60 people but has time for just one stop, ahead of the U1. One peg stands for ten. Get everyone to campus.<br><br>'+
    stops.map((s,k)=>k===i?'<b>'+s+' '+q.queue[k]*10+'</b>':s+' '+q.queue[k]*10).join(' · ')+
    '<br>Use the switch at your chosen stop on the model.'
}
function buttons(i){
  if(state()===3)return [['Run Friday again',()=>send(2,2,true)],['Leave the brass bus'] ]
  const choices=[['Send spare to '+stops[i],()=>send(i)],['Try a different switch']]
  const r=report()
  if(r)choices.splice(1,0,['Replay previous run',()=>send(r.pick,r.day,true)])
  return choices
}
function strip(x,y,z,w,h,c){
  B(x,y,z,w,h,.021,c)
}
function chair(x,z,a,col){
  T(x,0,z,a)
  C(0,.363,0,.066,.367,.066,grey,'metal')
  for(let k=0;k<5;k++){
    T(0,.195,0,k*PI*.4)
    B(0,0,.141,.053,.05,.325,coal,'metal')
    E(0,-.031,.275,.062,.067,.082,ink)
    P()
  }
  B(0,.598,0,.511,.106,.468,col,'cloth')
  B(0,.864,.218,.457,.491,.074,col,'cloth',0,.087)
  B(0,.615,.259,.112,.37,.045,ink)
  P()
}
function workbench(x,z,yaw,i){
  T(x,0,z,yaw)
  B(0,.882,0,2.902,.075,1.231,light,'wood')
  B(0,.834,0,2.916,.04,1.24,grey,'metal')
  for(const side of sides){
    B(side*1.28,.478,0,.059,.711,1.07,metal,'metal')
    B(side*.696,.971,-.311,.313,.039,.214,coal)
    B(side*.696,1.13,-.364,.073,.37,.069,ink)
    B(side*.696,1.334,-.343,.654,.411,.041,ink)
    B(side*.696,1.341,-.317,.602,.354,.014,i===1?0x456883:0x224555,'display')
    B(side*.696,.932,.182,.571,.041,.194,ink)
    for(let k=0;k<4;k++)B(side*.696,.958,.112+k*.044,.507,.008,.022,0x5e6971)
    E(side*.696+.365,.96,.176,.079,.072,.121,ink)
    chair(side*.72,.937,side*.08,i===1?plum:blue)
  }
  C(.018,1.011,.298,.124,.187,.124,i===1?gold:white,'plain')
  C(.018,1.106,.298,.119,.011,.119,0x633b27)
  P()
}
function hall(){
  B(0,.032,d/2,w,.169,d,0x6f7682,'cloth')
  B(0,4.154,d/2,w,.161,d,light)
  for(let z=0;z<d;z+=.8)B(0,4.066,z,w,.013,.011,grey)
  for(let x=-8;x<8;x+=.8)B(x,4.064,d/2,.019,.012,d,grey)
  for(const s of sides){
    B(s*w/2,2.04,d/2,.15,4.2,d,0xd9d5c9)
    B(0,2.04,(1+s)*d/2,w,4.2,.176,s>0?0xe5dfd0:0xb39e86)
    B(s*(w/2-.085),.228,d/2,.104,.242,d,ink)
    B(0,.228,(1+s)*(d/2-.103)+.103,w,.242,.103,ink)
    for(let i=0;i<5;i++){
      const x=s*(w/2-.116),z=1.696+i*2.23
      B(x,2.395,z,.104,2.547,1.906,frame,'metal')
      B(x-s*.075,2.395,z,.049,2.387,1.759,s===1?0x536e77:0x3c5261,'glass')
      B(x-s*.114,3.461,z,.092,.104,1.822,white)
      B(x-s*.122,2.005,z,.066,1.854,.083,white)
      B(x-s*.142,1.094,z,.345,.082,2.014,white)
      const h=.478+(.43+.31*s)*sin(i*1.35+1)**2
      B(x-s*.192,3.579-h/2,z,.047,h,1.854,i%2?0xd9ccac:0xdbd0b8,'cloth')
      B(x-s*.208,3.569-h,z,.058,.043,1.86,metal)
    }
    T(s*5.84,1.643,.149,PI)
    B(0,0,0,4.218,1.852,.058,plum,'cloth')
    for(let j=0;j<8;j++){
      T(-1.763+j*.493,.227*sin(j*4),-.041,0,0,.052*sin(j))
      B(0,0,0,.446,.761,.019,[gold,white,sky,light][j%4])
      for(let q=0;q<5;q++)strip(0,.228-q*.091,-.013,.331-q*.013,.025,ink)
      P()
    }
    P()
  }
  for(let x=-6;x<=6;x+=4)for(let z=2;z<=11;z+=4){
    B(x,3.994,z,1.929,.107,.754,metal,'metal')
    B(x,3.933,z,1.78,.036,.654,0xdde6fa,'lit')
  }
  B(0,1.48,.142,3.169,2.922,.191,ink)
  for(const s of sides){
    B(s*.725,1.475,.263,1.415,2.719,.126,oak,'wood')
    B(s*.673,1.781,.344,.329,1.079,.061,ink)
    C(s*.178,1.238,.432,.045,.497,.045,metal,'metal')
  }
  L(0,3.221,.22,1.16,.309,'EXIT    ↓',green,white,PI)
  for(let k=-1;k<=1;k++)for(const s of sides)workbench(6.724*s,6.223+k*3.38,s*H,k)
  // Projection screen and an old portable board with hand-cut stop cards.
  T(0,0,d-.146)
  B(0,2.197,0,7.008,3.182,.156,ink)
  B(0,2.184,-.106,6.779,3.034,.078,0xe8eddc,'plain')
  B(0,3.51,-.155,6.846,.487,.018,plum)
  L(0,3.505,-.176,4.586,.303,'WMG     /     OPERATIONS   04',plum,white)
  L(0,2.933,-.16,5.684,.444,'ONE MORE BUS',0xe8eddc,ink)
  L(0,2.447,-.16,4.343,.303,'1 PEG   =   10 PASSENGERS',0xe8eddc,ink)
  for(const s of sides){
    B(5.808*s,2.053,0,3.246,1.924,.092,metal)
    B(5.808*s,2.053,-.068,3.11,1.807,.082,white)
    for(let j=0;j<4;j++){
      strip(5.808*s,1.455+j*.39,-.125,2.815,.014,grey)
      strip(5.726*s,1.541+j*.39,-.133,.991+sin(j*3.1+s)*.761,.098,j%2?plum:blue)
    }
  }
  P()
  B(0,3.918,7,.129,.61,.137,steel)
  B(0,3.618,7,.661,.227,.441,white)
  C(0,3.593,7.233,.163,.14,.163,sky,'lit',0,H)
}
const frame=0xeaeaec,steel=0x7e8086
function tree(x,z){
  C(x,1.327,z,.044,.401,.044,oak)
  E(x,1.542,z,.317,.329,.381,0x567947,'leaf')
  E(x-.097,1.462,z,.253,.26,.369,0x769f46,'leaf')
}
function street(){
  const z=6.17
  B(0,.616,z,9.782,.985,2.681,oak,'wood')
  for(let j=-3;j<=3;j++)B(j*1.38,.654,z-1.343,.038,.917,.044,ink)
  B(0,1.134,z,9.863,.114,2.736,green)
  B(0,1.208,z+.054,9.74,.041,.763,coal)
  for(let i=-14;i<=14;i++)B(i*.333,1.236,z+.054,.182,.012,.017,white)
  B(1.64,1.224,z,.586,.046,2.477,blue)
  B(1.64,1.265,z+.054,.78,.055,.786,coal)
  for(const i of sides){
    B(1.64,1.337,z+.054+i*.388,.79,.101,.049,stone)
    B(i*4.891,1.249,z,.058,.24,2.735,oak)
    B(0,1.247,z+i*1.336,9.757,.235,.048,oak)
  }
  for(const j of [-3,-2,-1,0,1,2,3,4]){
    const x=-1.07+j*.589
    if(x>1.29)continue
    const h=.52+(j%3)*.022
    B(x,1.19+h/2,7.15,.57,h,.48,white)
    B(x,1.18+h,7.15,.585,.035,.5,light)
    B(x,1.244+h,7.15,.57,.089,.455,grey,'slate')
    B(x,1.268,6.911,.565,.15,.024,[green,ink,red,blue][j+3&3])
    for(let k=-1;k<=1;k++)for(let f=0;f<2;f++)B(x+k*.146,1.423+.153*f,6.894,.078,.09,.031,ink)
  }
  for(let i=0;i<5;i++)tree(-4.41+i*.254,7.17+.105*sin(i*2))
  for(const x of [1.981,2.345,3.786,4.277])tree(x,7.143)
  B(3.155,1.446,7.094,.788,.49,.476,0x9b6f50,'stone')
  G.roof(3.155,1.755,7.094,.81,.227,.506,ink,'slate')
  B(3.429,1.623,7.094,.266,.89,.249,0x967454,'stone')
  for(const s of sides)for(const t of sides)B(3.429+s*.103,2.09,7.094+t*.104,.051,.167,.052,stone)
  for(let n=0;n<3;n++){
    const x=at(n)
    L(x,.926,4.777,1.67,.294,stops[n].toUpperCase(),ink,white)
    B(x,.642,4.68,.569,.074,.321,ink)
    C(x,.702,4.671,.184,.113,.184,red)
    C(x+.727,1.504,5.724,.027,.643,.027,ink)
    B(x+.727,1.794,5.724,.297,.153,.048,white)
    L(x+.727,1.794,5.692,.276,.108,'U1',blue,white)
  }
}
const stone=0xb8a284
function coach(x,z,col,y=1.245){
  T(x,y,z)
  B(0,.144,0,.864,.218,.219,col)
  B(0,.268,0,.857,.043,.218,white)
  for(const s of sides){
    for(const h of [.111,.22])B(0,h,s*.114,.812,.069,.014,ink)
    for(let k=-3;k<=3;k++)B(k*.114,.17,s*.124,.016,.173,.011,col)
    for(const u of [-.275,.284])C(u,.055,s*.119,.102,.039,.102,coal,'metal',0,H)
    B(-.438,.166,s*.007,.022,.154,.176,ink)
  }
  P()
}
function draw(){hall();T(0,-.146,0);street();P()}
function motion(time){
  const r=report(),n=state()
  const t=r?max(0,time-r.at):0
  const day=r?.day??min(2,n)
  const waiting=departures[day].queue.slice()
  const primary=clamp((t-1.91)/5.33),spare=clamp(t/4.84)
  if(r&&t>7.29&&!r.notified&&window.game?.room?.name===b.name){
    r.notified=true
    const left=r.left.reduce((a,b)=>a+b)*10
    game.say(left?left+' left behind  ·  Try another stop':n===3?'All three mornings clear  ·  Brass double-decker':'All aboard  ·  New queues at the switches',3.3)
  }
  T(0,-.146,0)
  if(r)for(let k=0;k<3;k++){
    if(4.4-spare*8.8<=at(k))waiting[k]-=r.relief[k]
    if(4.4-primary*8.8<=at(k))waiting[k]-=r.through[k]
  }
  if(!r&&n===3)waiting.fill(0)
  for(const [x,z,col] of [[4.4-primary*8.8,6.05,red],[4.4-spare*8.8,6.426,blue]]){
    coach(x,z,col,1.241+.061*clamp(1.4-2*abs(x-1.64)))
  }
  for(let k=0;k<3;k++){
    for(let i=0;i<waiting[k];i++){
      const x=at(k)+.145*(i-(waiting[k]-1)*.5)
      C(x,1.288,5.58,.112,.195,.112,gold)
      E(x,1.406,5.58,.112,.112,.112,light)
    }
    C(at(k)+.38,.725,4.694,.068,.072,.068,r?.pick===k?0xffc552:0x9fb1ae,r?.pick===k?'lit':'metal')
  }
  // Solving the last queue saves immediately. Keep Friday on the board
  // while the model is moving, including on a replay after the award.
  const done=n===3&&(!r||t>=7.29)
  if(n===3)coach(-4.34,5.246,0xe3b354,1.199)
  P()
  L(0,1.902,d-.321,4.49,.275,done?'ALL ABOARD':departures[day].name.toUpperCase(),ink,white)
  for(let j=0;j<3;j++)B((j-1)*1.312,1.562,d-.322,1.102,.136,.036,j<n?green:grey)
}

const spots=stops.map((stop,k)=>({
  x:at(k),z:4.601,title:stop+' switch',get text(){return text(k)},get actions(){return buttons(k)}
}))
spots.push({x:0,z:11.85,title:'One more bus',
  text:'“Have you tried leaving earlier?” Someone’s crossed it out. On the model, the red U1 calls at all three stops, the blue relief coach at one. Each holds sixty people. The red buttons along the front of the table send the spare ahead. Find a way to get everybody on board.'})
rooms.add({name:b.name,...rooms.worldPoint(b,0,-b.d/2),yaw:b.yaw,w,d,door:3.17,
  aliases:['EMB','WMG','Westwood','one more bus','relief','bus model'],sound:'quiet',
  blocks:[[0,6.17,9.856,2.776],...sides.flatMap(k=>[-1,0,1].map(i=>[k*6.365,6.223+i*3.38,2.101,2.899]))],
  lights:[-6,-2,2,6].flatMap(x=>[2,6,10].map(z=>[x,3.861,z,.953])),
  spots,draw,animate:motion})
})()
