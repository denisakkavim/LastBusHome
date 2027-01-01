// Paid shifts. A receipt outlasts the ordinary discovery notice. Food and
// the person at the gate follow the existing timer, route and £9 wage.
;(()=>{
'use strict'
const S=game,{sin,cos,hypot,atan2,min,max}=Math
const jobs={
  'Victoria Park':{side:-1.41,forward:.28,yaw:-.58,seed:61,colour:0xb92a23,
    line:'“Two forks? Lovely. The other one’s for the umpire.”'},
  'Lakeside':{side:-1.46,forward:.25,seed:88,colour:0x397241,
    line:'“You found us! Mum still takes it to the wrong lake.”'},
  'Pool Meadow':{side:-1.54,forward:.17,seed:94,colour:0x147a85,
    line:'“Made it. My coach is still in Birmingham.”'}
}
const clamp=x=>min(1,max(0,x))
let stop=null
function start(){
  stop=null
  const name=S.jobs.run,s=jobs[name]
  if(!s)return
  const pin=atlas.pois.find(p=>p.name===name)
  const origin=rooms.worldPoint({...pin,yaw:s.yaw??pin.yaw},s.side,-s.forward)
  // The Promenade leaves the path fork beside the bowling greens.
  const exit=pin.entry?rooms.gates.find(g=>g.name===name):{x:pin.x-22,z:pin.z+14.14}
  stop={...s,...origin,pin,exit,name,streetId:'delivery:'+name,staff:true,owner:S.jobs,arrived:null,hello:0,reach:0,parcel:false,speed:0,step:0}
}
function finish(won){
  if(!won){stop=null;S.say('Missed the delivery. Try another shift.',4);return}
  if(!stop||stop.owner!==S.jobs||stop.name!==S.jobs.run)start()
  const r=stop
  if(!r)return
  r.arrived=S.time
  r.reply='<small>'+r.name+' &nbsp; / &nbsp; £9 earned</small><br>'+r.line+
    (S.jobs.pay===9&&!window.homeTable?.paid()?'<br><b>B</b> for supper at home':'')
  S.audio?.pulse(1285,915,.122,.106,'sine')
}
function tick(dt){
  if(S.jobs.run&&(!stop||stop.owner!==S.jobs||stop.name!==S.jobs.run))start()
  const r=stop
  if(!r)return
  const a=S.focus(),d=world.dist(a,r),elapsed=S.time-r.arrived
  if(r.owner!==S.jobs||!S.jobs.run&&r.arrived===null||r.arrived!==null&&(elapsed<0||d>55)){stop=null;return}
  if(cast.fallen(r)){r.speed=0;return}
  if(r.arrived===null&&d>47)return
  if(r.arrived!==null){
    // The original automatic payment at 14 metres also works from a vehicle.
    // Keep the order in Jo’s hand on the last few paces of a walking delivery.
    if(!r.parcel&&(d<1.84||a!==S.p||elapsed>6.2)){
      r.parcel=true
      if(a===S.p&&d<1.84)S.audio?.pulse(2010,120,.159,.067,'noise')
    }
    if(elapsed>8){
      if(S.room||d>37){stop=null;return}
      const left=world.dist(r,r.exit)
      if(left<.075){stop=null;return}
      const stride=min(dt*1.31,left)
      const x=r.x+(r.exit.x-r.x)*stride/left,z=r.z+(r.exit.z-r.z)*stride/left
      if((hypot(x-a.x,z-a.z)<.58&&elapsed<15)||S.car&&life.insideCar({x,z},S.car)){r.speed=0;return}
      r.x=x;r.z=z;r.speed=1.31;r.step+=stride*4.15
    }
  }
  const calling=!r.parcel&&d<38&&d>2.7
  r.hello=clamp(r.hello+dt*(calling?3:-3))
  r.reach=clamp(r.reach+dt*(!r.parcel&&d<3.12?3.9:-2.1))
}
function receipt(){return stop?.arrived!=null&&S.time-stop.arrived<5?stop.reply:''}
function carrying(){return stop&&!stop.parcel?stop:null}
function customer(){
  return S.menu||S.episode||S.room?null:stop
}
function draw(){
  const r=customer()
  if(!r)return
  const a=S.focus(),d=world.dist(a,r)
  if(d>47)return
  const facing=r.speed?r.exit:a,yaw=atan2(facing.x-r.x,r.z-facing.z)
  cast.person({x:r.x,z:r.z,y:world.surface(r.x,r.z),yaw,seed:r.seed,streetId:r.streetId,rest:1,social:true,
    speed:r.speed,phase:r.step,staff:r.staff,hail:r.hello,customer:r},0)
}
// Eight pieces. Keep the rolled top at the end of the arm as Jo moves.
// The three shops use different paper bands that read from both sides.
function bag(order,x,y,z,swing,k){
  const {box:B,push,pop}=G
  push(x+.064*k,y-.041,z-.036,0,-swing*.37,.075*k)
  B(0,-.21,0,.214,.244,.173,0xb37b40,'plain')
  B(0,-.147,0,.219,.062,.177,order.colour,'plain')
  B(0,-.078,0,.214,.053,.164,0xe1b171,'plain',0,-.21)
  B(0,-.045,0,.209,.041,.06,0xca8d4b,'plain')
  for(const k of [-1,1]){
    B(.019,-.208,k*.092,.087,.113,.007,0xffebcd,'plain',0,0,.09)
    B(.016,-.192,k*.097,.057,.018,.005,order.colour,'plain',0,0,.09)
  }
  pop()
}
S.delivery={start,finish,tick,draw,receipt,carrying,customer,bag}
if(S.test)S.delivery.state=()=>stop
})()
