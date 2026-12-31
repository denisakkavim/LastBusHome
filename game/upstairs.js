// Front seats. Each direction has one end of the conversation. The
// distance on the card is the remaining arc along this service's road.
;(()=>{
'use strict'
const S=game,{PI,sin,cos,max,min}=Math
const rows=[
  {route:'U1',from:'Parade',to:'University Interchange',short:'Campus',who:'Ruth',seed:65,
    ask:'There’s one bit of the library where the lights don’t come on unless you move. I’ve written nineteen words and done about an hour of conducting.',
    item:'Ruth folds a copy of the Boar into the gap beside the window.',
    waking:'Ruth comes up conducting. A man downstairs joins in on the stop bell.',
    note:'19 words  /  0 pages',early:'“I’ve hardly got past the abstract.”'},
  {route:'11',from:'University Interchange',to:'Pool Meadow',short:'Coventry',who:'Dev',seed:31,
    ask:'Mum’s got a bloke coming round for the washing machine. She’s told him to bring a friend. I’ve just found out it’s me.',
    item:'Dev crosses out half an address on the ticket and puts it in your hand.',
    waking:'“Go round the back,” he says, very distinctly, before opening his eyes. “Sorry. In my head we were halfway up the stairs.”',
    note:'Use rear entrance',early:'“Was that the bell or my spine?”'},
  {route:'11',from:'Pool Meadow',to:'University Interchange',short:'Campus',who:'Mal',seed:57,
    ask:'I did the cloakroom last night. Nobody’s taken number forty-six. I’ve started looking forward to seeing that coat.',
    item:'Mal rests his head against the glass. A little white disc slides out of his wallet.',
    waking:'You hand him the disc. He holds it up. “Forty-six. It’s my coat.”',
    note:'46  /  blue parka',early:'“You can have a job on the door with timing like that.”'},
  {route:'U1',from:'University Interchange',to:'Parade',short:'Leamington',who:'Immy',seed:24,
    ask:'I’d like to get home and find somebody else has put the heating on. I’d go “Who’s put the heating on?” and let them get away with it.',
    item:'Immy tries to fold a scarf into a pillow. You offer her the sleeve of your coat.',
    waking:'The glass has misted up. She draws a little house with smoke coming out of the chimney. A square of light upstairs for each of you.',
    note:'Put heating on',early:'“Give us another five minutes, then.”'}
]
let ride
const saved=()=>S.jobs.deck||[0,0,0,0]
const total=()=>saved().filter(Boolean).length
function board(bus){
  const outward=bus.run.calls[0].name
  const i=bus.route==='U1'?(outward==='Railway Station'?0:3):(outward==='University Interchange'?1:2)
  ride={bus,i,row:rows[i],target:bus.target.name,mode:'offer',rang:-Infinity}
}
function leave(){ride=null}
function talk(title,lines,actions){
  const {bus:c,row:r}=ride
  S.ui.card('chapter',c.route+'   /   '+r.who+'   ·   '+ride.target,title,lines.map(t=>'<p>'+t+'</p>').join(''),actions)
  // The aisle seat opposite. Keep the listener in their normal seat, pan
  // towards the passenger and leave space for the right-hand text column.
  const turn=c.yaw,side=-.65,fwd=-4.29
  S.portrait={x:c.x+side*cos(turn)-fwd*sin(turn),z:c.z+side*sin(turn)+fwd*cos(turn),y:3.67,
    yaw:turn+1.894+Math.atan(.385*innerWidth/innerHeight*Math.tan(.493)),
    pitch:-.092,fov:.986,interior:true,deck:true}
  S.render()
}
function ask(){
  if(!ride)return
  const {row:r,target:t,bus:c,mode,i}=ride
  if(mode==='done')return ticket()
  if(mode==='early')return talk('A bit keen',[r.early,'You’ve got another chance on the next bus.'],[['Look out of the window']])
  if(mode==='sleep')return talk('Not a peep',[r.who+' is asleep. '+t+' is '+Math.ceil(c.remaining)+' m away.',
    'Ring with G in the last 100 m. The bus still stops if you miss it.'],[['Keep watch'],['Leave it',()=>{ride.mode='offer'}]])
  if(c.remaining<20)return S.say('Nearly there  ·  Catch up on the next bus')
  talk('Wake me up, will you?',[r.item,'“'+r.ask+'”','“I’m getting off with you. Ring for <b>'+t+'</b> in the last hundred metres?”'],
    [['I’ll watch for it',()=>{ride.mode='sleep';S.say('G in the last 100 m   ·   E skips the favour as well as the ride',5)}],['Another time']])
}
function chime(){
  S.audio?.pulse(1516,1497,.29,.081,'sine',0,.05,.004,.054)
  S.audio?.pulse(2385,2370,.118,.031,'sine',.004,.05)
  S.audio?.pulse(407,1,.026,.048,'noise')
}
function bell(){
  if(!ride||S.time-ride.rang<.69)return
  ride.rang=S.time;chime()
  const {bus:c,i,row:r,mode}=ride
  if(mode!=='sleep')return S.say('Stopping at '+ride.target,2)
  if(c.remaining>100){ride.mode='early';return talk('One stop too soon',[r.early,'Still '+Math.ceil(c.remaining)+' m to go. Try another bus to earn this ticket.'],[['Keep riding']])}
  const d=max(1,Math.ceil(c.remaining))
  const best=S.jobs.deck??=[0,0,0,0]
  best[i]=best[i]?min(d,best[i]):d
  ride.mode='done'
  S.save()
  talk('Just in time',[r.waking,'<b>'+r.note+'</b> in ballpoint on the back. You rang with '+d+' m to go. '+total()+' of four tickets in B.'],
    [['Keep the ticket'],['Look at the backs',()=>ticket()]])
}
function prompt(){
  if(!ride)return ''
  const {row:r,mode,target,bus:c}=ride
  if(mode==='sleep'){
    const gap=Math.ceil(c.remaining)
    return '<b>G</b> '+(gap<=100?'Ring now':'Ring in the last 100 m')+' &nbsp; '+target+' · '+gap+' m  &nbsp; <b>E</b> Skip'
  }
  return '<b>E</b> Skip to '+target+' &nbsp; <b>F</b> '+(mode==='done'?'Ticket':r.who)+' &nbsp; <b>V</b> '+(S.first?'Outside':'Upstairs')
}
function ticket(){
  const record=saved(),n=total()
  let lines=rows.map((r,i)=>'<p><b>'+r.route+' → '+r.short+'</b> &nbsp; '+r.who+' &nbsp; '+(record[i]?'“'+r.note+'”  ·  '+record[i]+' m':'—')+'</p>')
  if(n===4)lines.push('<p>Four tickets. Dev has taped the short edges together. “Pull it open.” A little concertina book. He’s left room at the end for a rail ticket.</p>')
  else lines.unshift('<p>Find a seat on each service in both directions. Talk with F. If you promise to wake someone, ring with G in the last 100 m before you get off.</p>')
  const actions=[]
  if(!S.jobs.run&&!S.passenger&&!S.car&&!S.hire?.riding){
    const k=record.findIndex(d=>!d)
    if(k>=0){
      const row=rows[k],p=bus.platforms.find(q=>q.name===row.from)
      if(p){
        lines.push('<p>Next up &nbsp; '+row.route+' from '+row.from+' to '+row.to+'.</p>')
        actions.push(['Route to '+row.from,()=>S.navigate(p)],['Fast travel to the stop',()=>S.fastTravel(p)])
      }
    }
  }
  S.ui.card('souvenir','Upstairs   /   '+n+' of 4',n===4?'A book of singles':'Wake me up',lines.join(''),[...actions,['Put the tickets away']])
}
function draw(c){
  if(!ride||ride.bus!==c)return
  const {row:r,mode}=ride
  const sleeping=mode==='sleep'
  const angle=S.portrait?.deck?-1.16:sleeping?0:-.06-.41*max(0,sin(S.time*.58))
  const guest=(x,z,seed,role,turn=0)=>cast.person({x,z,y:2.54,yaw:0,role,seed,seated:true,turn,doze:!!role&&sleeping,
    prop:'journey',phase:S.time,speed:0,rest:0},0)
  guest(.49,-3.87,r.seed,r.who,angle)
  if(S.hour>6&&S.hour<21){
    guest(-.97,-2.36,263)
    guest(.97,-.85,94)
    guest(-.49,.66,102)
  }
  guest(.49,2.17,35)

}
S.deck={board,leave,ask,bell,prompt,ticket,total,draw,stopping:()=>ride&&S.time-ride.rang<5}
})()
