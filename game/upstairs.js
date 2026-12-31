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
function board(bus,stop){
  const outward=bus.run.calls[0].name
  const i=bus.route==='U1'?(outward==='Railway Station'?0:3):(outward==='University Interchange'?1:2)
  const stops=atlas.lines.find(l=>l.name===bus.route).stops
  const stamp={from:stops.indexOf(typeof stop==='string'?stop:stop.name),to:stops.indexOf(bus.target.name),at:Math.floor(S.hour*60)%1440}
  ride={bus,i,stamp,row:rows[i],target:bus.target.name,mode:'offer',rang:-Infinity}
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
  const item=i===3&&S.jobs.dips?'Immy checks your pockets. “Good. The bus pass has dried flat. Look at the goose on the corner.” She’s drawn it in biro.':r.item
  talk('Wake me up, will you?',[item,'“'+r.ask+'”','“I’m getting off with you. Ring for <b>'+t+'</b> in the last hundred metres?”'],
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
  if(!best[i]||d<best[i]){
    best[i]=d
    const bundle=S.jobs.singles??=[null,null,null,null]
    bundle[i]=ride.stamp
  }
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
// Each back has one ballpoint drawing. The fronts remember where that
// particular ride began and ended. Older saves kept only the distance.
const sketches=[
  'M6 39L62 38M17 37L18 24L35 25L33 38M26 25L10 10L26 3L41 17L37 21L31 16L36 12M18 38Q30 33 43 37M45 30L52 25M48 34L60 33M46 23L48 17',
  'M12 8L52 5L55 39L15 42L12 8L14 16L52 13M20 12L28 11M45 10L46 10M48 26C44 12 22 16 23 29C24 43 49 39 48 26M27 28Q32 22 37 28Q41 32 45 26M55 15L61 19L60 36L55 39',
  'M32 3L38 8L39 34L32 39L18 34L19 8L24 3L32 3M32 3L32 1M29 8Q27 5 26 9T29 8M3 30L14 35M43 8L51 2M45 13L59 10M9 24L13 26M25 17L22 25L29 24M27 20L27 29M36 17Q29 22 32 27Q38 31 36 24L31 24',
  'M2 41L65 40M14 40L13 22L31 8L51 24L50 40M6 25L31 6L57 26M39 12L38 6L44 6L45 17M19 26L19 21L24 21L24 26ZM37 26L37 21L42 21L42 26ZM27 40L27 31L33 31L33 40M41 3Q42 0 51 3T65 2'
]
function slip(r,i,reverse){
  const d=saved()[i],stamp=S.jobs.singles?.[i]
  const head='<span>'+r.route+'</span>'+r.who
  const shell='<div class="single'+(!d?' unissued':reverse?' pen':' printed')+'">'
  if(!d)return shell+'<div>'+head+'</div><em>To '+r.short+'</em></div>'
  const when=stamp?String(Math.floor(stamp.at/60)).padStart(2,'0')+':'+String(stamp.at%60).padStart(2,'0'):'OCT 18'
  const stops=atlas.lines.find(l=>l.name===r.route).stops
  const travel=stamp?stops[stamp.from]+'<br>→ '+stops[stamp.to]:'Towards '+r.short+'<br>Oct 2018'
  return shell+'<div>'+head+'<span>'+d+' m</span></div>'+
    (reverse?'<svg viewBox="0 0 67 44" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="'+sketches[i]+'"/></svg>'+
      '<em>'+r.note+'</em>':'<div>'+travel+'</div><div>'+when+'<span>STUDENT · SINGLE</span></div>')+'</div>'
}
function ticket(back=true){
  const record=saved(),n=total()
  const lines=['<div class="wallet">'+rows.map((r,i)=>slip(r,i,back)).join('')+'</div>']
  if(n===4)lines.push('<p>Four tickets. Dev has taped the short edges together. “Pull it open.” A little concertina book. He’s left room at the end for a rail ticket.</p>')
  else lines.push('<p>Talk with <b>F</b> on board. Agree to wake your neighbour and ring with <b>G</b> in the last 100 m. Your closest call in each direction goes in the book.</p>')
  const actions=[]
  if(n)actions.push([back?'Turn them over':'Read the notes',()=>ticket(!back)])
  if(!S.jobs.run&&!S.passenger&&!S.car&&!S.hire?.riding){
    const k=record.findIndex(d=>!d)
    if(k>=0){
      const row=rows[k],p=bus.platforms.find(q=>q.name===row.from)
      if(p){
        lines.push('<p>Try the <b>'+row.route+'</b> from '+row.from+' to '+row.to+'.</p>')
        actions.push(['Route to '+row.from,()=>S.navigate(p)],['Fast travel to the stop',()=>S.fastTravel(p)])
      }
    }
  }
  S.ui.card('tickets','Upstairs   /   '+n+' of 4',n===4?'A book of singles':'Wake me up',lines.join(''),[...actions,['Put the tickets away']])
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
