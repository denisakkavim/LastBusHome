// Seven seconds · A private reply, available after the nine broadcast scenes.
// Story choices stay in the original field book. Only the edit points persist.
;(()=>{
'use strict'
const S=game,U=window.unionInterior
if(!U)return
const here=()=>S.room===U.room,complete=()=>S.stage===S.story.story.length
const reply=()=>complete()&&S.jobs.postscript
const title=()=>S.choices.title?'Bills Extra':'Last Bus Home'
const desk='The RaW sign-up sheet',lift='Atrium lift',rail='The landing'
const voices=['Immy  /  stairwell','Jo  /  Atrium lift','Jo  /  SU gallery']
const paragraphs=(...lines)=>lines.map(x=>'<p>'+x+'</p>').join('')
const where='In the Students’ Union, face the main stairs. Turn left on the ground floor for the RaW table, under the noticeboard.'
const instructions='Find the lift on the ground floor, or go upstairs and turn right towards Terrace Bar. Press F at the lift or at The landing.'
const target=()=>atlas.pois.find(p=>p.name===U.room.name)
const frame=()=>S.jobs.postscript??={source:0,start:0,keys:false,sent:false}
const contact='Ruth  /  RaW 1251 AM'
function offer(){
  const r=reply()
  if(r?.sent)return exchange()
  const route=here()||S.jobs.run?[]:[
    ['Route to the Students’ Union',()=>{S.navigate(target());S.say('RaW  ·  Ground floor, left of the Atrium stairs',5)}],
    ['Fast travel to the Union',()=>S.fastTravel(target())]]
  const task=r?.source?'Take the edit back to Ruth.':r?'Record a reply.':'Ruth’s covering the RaW table. There’s a message for you.'
  S.ui.card('souvenir','After the broadcast   /   Optional','Seven seconds',paragraphs(
    '<strong>'+task+'</strong>',
    ...(!r?[S.choices.mop?'There’s a fresh strip of green tape on the recorder. Same postcode. Underneath it somebody has added <em>House with the red car.</em>':'On your way out of the station you get an email from Immy. Subject line <em>Mop expenses</em>. The attachment’s a photograph of a pound coin.']:[]),
    r&&!r.source?instructions:where,
    S.jobs.run?'Finish the delivery before travelling.':'Use J to come back to this note.'),
    [...route,['Close']])
}
// The original RaW sign, lift buttons and gallery note stay open. Move
// the focus from the wall to the table while Ruth is behind it.
function extend(floor,label,extra){
  const spot=U.floors[floor].spots.find(o=>o.title===label)
  const original=spot.actions||[['Put it back']]
  Object.defineProperty(spot,'actions',{get:()=>label===lift?[...original,...extra()]:[...extra(),...original]})
  return spot
}
const booth=extend(0,desk,()=>complete()?[
  [reply()?.sent?'Read the reply':reply()?.source?'Show Ruth the cut':'Talk to Ruth',talk],
  ['Read the rota',()=>S.ui.card('souvenir',contact,desk,paragraphs(poster.text),[['Put it back']])]
]:[])
const poster={x:booth.x,z:booth.z,text:booth.text}
Object.defineProperties(booth,{
  title:{get:()=>complete()?contact:desk},
  x:{get:()=>complete()?22.86:poster.x},
  z:{get:()=>complete()?6.67:poster.z},
  text:{get:()=>complete()?'An hour on air every fortnight. Name, course and training date, please. '+(
    S.hour>=11&&S.hour<18?'Ruth taps her watch. “I was promised a break after the eleven o’clock show.”':
    S.hour>=7&&S.hour<11?'Ruth waves a piece of buttered toast. “Brought the breakfast show with me.”':
    'Ruth pulls her scarf a little tighter. “The minute we finish packing up, somebody always wants to join.”'):poster.text}
})
for(const [deck,label,source,action] of [[0,lift,1,'Record the lift'],[1,rail,2,'Record the gallery']])
  extend(deck,label,()=>reply()&&!reply().sent?[[action,()=>editor(source)]]:[])

// Set the recorder down on the same trestle as the laptop, with its
// green fridge tape, a mic, two ear cups, and a folded radio placard.
const {PI,atan2,sin,cos}=Math
const Ruth={x:22.33,z:5.49,y:.12,role:'Ruth',seed:65,speed:0,social:true,rest:2,yaw:PI}
const facing=PI+.31
U.add('reply',({animate})=>animate(t=>{
  if(!S.postscript.staffed())return
  const {box:B,push:T,pop:P,cyl:C,ball:E,sign:L}=G
  const mic=0x17212a,light=0xfff4da,tape=0x68c996,steel=0x9baeb9
  const p=rooms.local(U.room,S.p)
  const angle=atan2(p.x-Ruth.x,Ruth.z-p.z)
  const turn=PI+Math.max(-.82,Math.min(.82,atan2(sin(angle-PI),cos(angle-PI))))
  cast.person({...Ruth,phase:t,yaw:S.portrait?facing:turn},0)
  T(22.31,.893,6.181,PI)
  B(0,-.192,-.426,1.73,.42,.024,0x65244b,'cloth')
  L(0,-.179,-.441,1.52,.254,'RaW    1251 AM',0x65244b,light)
  T(.71,0,-.04,.21)
  B(0,.032,0,.117,.062,.217,mic)
  B(0,.064,0,.087,.008,.075,0x77b69d,'lit')
  C(.036,.068,-.076,.019,.006,.019,0xc8423e)
  for(const d of [-1,1])C(d*.029,.029,.128,.054,.071,.054,steel,'metal',0,PI/2)
  B(0,.065,.069,.122,.01,.027,tape)
  P()
  C(-.16,.014,.026,.172,.024,.172,mic)
  C(-.16,.146,.026,.02,.272,.02,steel,'metal')
  E(-.16,.309,.026,.103,.147,.103,mic,'wool')
  B(-.16,.223,.026,.114,.072,.096,light)
  L(-.16,.226,-.024,.108,.044,'RaW',light,0x65244b)
  // Short mic cable and the USB lead between recorder and laptop.
  for(let j=0;j<19;j++){
    const n=j/18,m=n+1/18,x=n*.556+.043,z=.156+.087*sin(PI*n),Z=.156+.087*sin(PI*m)
    B(x,.006,z,.037,.01,.011,mic,'plain',atan2(Z-z,.031))
  }
  for(let j=0;j<=12;j++){
    const a=j*PI/12
    B(1.086+.12*cos(a),.043,.04+.125*sin(a),.038,.048,.023,j>4&&j<9?tape:mic,'plain',a+PI/2)
  }
  for(const d of [-1,1]){
    C(1.086+.087*d,.062,-.037,.109,.071,.109,mic,'wool',0,0,1.51)
    C(1.086+.132*d,.062,-.037,.098,.023,.098,0x374049,'metal',0,0,1.51)
  }
  P()
}))
function portrait(){
  const angle=facing,eye=rooms.worldPoint(U.room,Ruth.x+2.04*sin(angle),Ruth.z-2.04*cos(angle))
  const fov=.89
  S.portrait={...eye,y:1.35,pitch:-.029,fov,yaw:U.room.yaw+angle+PI+Math.atan(.41*innerWidth/innerHeight*Math.tan(fov*.5))}
  S.render()
}
function conversation(name,body,actions){
  S.ui.card('chapter',contact,name,body,actions)
  portrait()
}
function talk(){
  const r=reply(),c=S.choices
  if(r?.sent)return exchange()
  if(r?.source)return review()
  const opener=c.rent?
    'Ruth has put a second star by your name. “That one’s for radio training. Stop looking at me like I’ve given you another shift.”':
    '“How’s the cellist?” Ruth asks. “Got my first request in already. Half past ten, if at all possible.”'
  const quip=c.ending?'“Your car got more requests than my entire show.”':c.copy?
    '“I thought we’d gone off air in that gap after the bell. Nearly legged it upstairs.”':
    '“I knew which mug it was. Even through my dad’s car radio.”'
  const ticket=c.ticket?'A text from Dev. “Ticket update.” Three dots and a very long minute later, another one. “She got the right train.”':
    'Your screen lights up. A picture of the rail ticket. Now there’s a tiny crescent punched out of it.'
  conversation('Seven seconds',paragraphs(
    r?'“No rush. I’ve got this table till somebody takes the recycling down.”':opener,
    r?instructions:quip,
    r?'The voice note is still on your phone.':ticket+' Then a voice note from Immy. Seven seconds, exactly.'),
    [['Play Immy’s message',message],...(r?[['Go and record',remind]]:[]),['Put the phone away']])
}
function message(){
  const c=S.choices
  conversation('No interview news',paragraphs(
    'The stairwell of a building you’ve never been in. The stamp of a foot. A train going by.',
    'Immy’s text says <em>Found a bit of quiet. Just for you. Can I have seven seconds back?</em>',
    c.copy?'You take one earphone out, then put it back in. Ruth nods and carries on untangling a lead.':
    '“Is it for the show?” Ruth asks. You shake your head. She hands you both earphones.'),
    [['Replay',message],['Make a private reply',()=>{frame();S.save();remind()}],['Maybe later']])
  audition(0,0)
}
function remind(){
  S.say('F at the ground-floor lift or The landing upstairs\nJ  ·  Seven seconds for directions',6)
}
const partial=r=>r.start>=12&&r.start<19
function review(){
  const r=reply()
  const intro=r.start<=9?(r.source===1?'A relay clicks. ':'The crack of two pool balls. '):''
  const source=intro+(r.source===1?'The lift lets out a little sigh.':'Trainers on the stairs. Two steps at a time.')
  conversation('One last listen',paragraphs(
    '“What did you get?” '+source,
    partial(r)?'There’s a little tick right on the end. “I can’t tell if that’s your keys,” says Ruth, “or my headphones giving up.”':r.keys?'Then that familiar rattle. “You’ve caught your keys as well.” Ruth makes a tiny circle with her finger. “You can lose them if you want.”':
      '“That’s clean,” Ruth says. “You’ve even managed to keep your keys out of it.”',
    '“If this was for <em>'+title()+'</em>, I’d ask you for a name and a course. But it isn’t.” She slides the phone back.'),
    [['Reply to Immy',send],['Change the cut',()=>editor(r.source)],['Try the other spot',remind]])
  audition(r.source,r.start)
}
function response(r){
  if(partial(r))return '“Was that you about to put the key in the door? Play me the rest.”'
  if(r.keys)return '“I knew those keys. I took my headphones off to see if you were out in the corridor.”'
  return r.source===1?'“I actually got up when the lift went ding. I’m in a building with no lift.”':
    '“Tell whoever’s running up the stairs that the seminar’s in a different building. I’ve just had the email.”'
}
const kitchen=()=>S.choices.rent?'“Have you had a break yet? I’m on my way back. I can do your washing up.”':
  '“Is the kitchen still getting the morning sun? I’m bringing breakfast back.”'
function send(){
  const r=reply()
  if(!r?.source||r.sent)return
  r.sent=true;S.save()
  conversation('Read at '+S.ui.time(),paragraphs(
    'One tick. Two. Ruth is showing you how to make the laptop charger work with a rolled-up copy of the Boar when the reply comes.',
    response(r),
    kitchen()),
    [['Keep both messages',exchange],['Pocket the phone']])
}
function exchange(){
  const r=reply()
  S.ui.card('souvenir','Private   /   Off air','Seven seconds',paragraphs(
    'Immy sent you a stairwell. You sent her '+(r.source===1?'the Atrium lift':'the stairs in the Union')+
    (partial(r)?' and the start of a jangle.':r.keys?' and the sound of your keys.':'.'),response(r),kitchen()),
    [['Play Immy’s note',()=>{exchange();audition(0,0)}],
     ['Play your reply',()=>{exchange();audition(r.source,r.start)}],['Close']])
}
S.postscript={staffed:()=>complete()&&here(),entry:()=>complete()?[[reply()?.sent?'Seven seconds  ·  Messages':'Seven seconds  ·  Ruth',offer]]:[]}

// Seven seconds in ten. Read the same PCM samples for the peaks, preview
// and final reply. Keep only a source number and a tenths-of-a-second offset.
const rate=24000,cache=[]
const get=i=>cache[i]??=take(i)
const clamp=n=>Math.max(0,Math.min(30,Math.round(n)))
const timing=n=>(n/10).toFixed(1)
let deck
function cut(track,tick){
  const first=clamp(tick)*rate/10
  const clip=track.samples.slice(first,first+7*rate)
  // De-click at both cut points, preserving every sample of the seven seconds.
  for(let j=0;j<120;j++){
    clip[j]*=j/120;clip[clip.length-j-1]*=j/120
  }
  return clip
}
function stop(){
  if(!deck)return
  deck.sound?.stop()
  cancelAnimationFrame(deck.frame)
  deck.watcher.disconnect()
  deck=null
}
function audition(source,tick,interactive=false){
  stop()
  const track=get(source),article=S.$('sheet').querySelector('article.paper')
  const passage=article.querySelector('.passage')
  const canvas=document.createElement('canvas')
  const width=504,height=116,ctx=canvas.getContext('2d')
  canvas.width=width*2;canvas.height=height*2
  canvas.style.cssText='width:100%;display:block;touch-action:none;'+(interactive?'cursor:ew-resize':'')
  canvas.setAttribute('aria-label',voices[source])
  const label=document.createElement('p')
  label.style.cssText='font-size:14px;margin:7px 0;color:var(--mint)'
  passage.append(canvas,label)
  ctx.scale(2,2)
  // A click swaps the whole paper. Esc and focus changes can close it
  // before playback is over. Never carry the desk audio into another room.
  const watcher=new MutationObserver(()=>{if(!canvas.isConnected&&deck===transport)stop()})
  watcher.observe(S.$('sheet'),{childList:true})
  const transport=deck={frame:0,watcher,canvas}
  const total=track.samples.length/rate
  const bars=238,peaks=new Float32Array(bars)
  for(let j=0;j<track.samples.length;j++){
    const k=Math.floor(j*bars/track.samples.length)
    peaks[k]=Math.max(peaks[k],Math.abs(track.samples[j]))
  }
  const gain=35/Math.sqrt(Math.max(...peaks,.002))
  const pos=t=>14+(width-28)*t/total
  const info=()=>source?'Keys '+(tick>=19?'kept':tick>=12?'partly in':'left out'):'Immy’s voice note'
  function show(at){
    ctx.fillStyle='#0a1b24';ctx.fillRect(0,0,width,height)
    const a=pos(tick/10),b=pos(tick/10+7)
    ctx.fillStyle='#194049';ctx.fillRect(a,24,b-a,80)
    ctx.font='600 12px Menlo,monospace'
    ctx.fillStyle='#e0ebdf';ctx.textAlign='left';ctx.fillText(voices[source],14,16)
    ctx.textAlign='right';ctx.fillStyle='#ffd377';ctx.fillText(timing(tick)+' — '+timing(tick+70)+' s',width-14,16)
    ctx.textAlign='center';ctx.font='10px Menlo,monospace'
    for(let j=0;j<=total;j++){
      ctx.fillStyle='#476065';ctx.fillRect(pos(j),25,1,75)
      ctx.fillStyle='#b6c6c7';ctx.fillText(j,pos(j),113)
    }
    ctx.fillStyle='#9bceb9';ctx.fillRect(14,62,width-28,.7)
    for(let j=0;j<peaks.length;j++){
      const t=(j+.5)*total/peaks.length,x=pos(t)
      const h=Math.max(1,Math.sqrt(peaks[j])*gain)
      const keys=source&&t>=8.18&&t<8.88
      ctx.fillStyle=x<a||x>b?(keys?'#986f45':'#526973'):(keys?'#ffd377':'#8df3cc')
      ctx.fillRect(x-.7,62-h,1.4,2*h)
    }
    ctx.fillStyle='#ffd377'
    for(let x of [a,b]){ctx.fillRect(x-1,24,2,80);ctx.fillRect(x-3.5,24,7,6)}
    if(at!==undefined){
      ctx.fillStyle='#fff9eb';ctx.fillRect(pos(at)-1,21,2,83)
      const cue=track.cues.find(c=>at>=c[0]&&at<c[1])
      const line=(at-tick/10).toFixed(1)+'  /  7.0 s    ·    '+(cue?.[2]||'Room tone')
      if(label.textContent!==line)label.textContent=line
    }else label.textContent=info()+'   ·   '+(interactive?'Space to hear this cut':'7.0 s')
  }
  function halt(){
    cancelAnimationFrame(transport.frame)
    transport.sound?.stop();transport.sound=null;transport.playing=false
    show()
  }
  function play(){
    halt()
    const sound=transport.sound=S.audio?.listen?.(cut(track,tick),rate)
    const start=performance.now()
    transport.playing=true
    function move(){
      const t=sound?.elapsed()??((performance.now()-start)/1000)
      if(deck!==transport)return
      if(!canvas.isConnected){stop();return}
      if(t>=7){halt();return}
      show(tick/10+t)
      transport.frame=requestAnimationFrame(move)
    }
    move()
  }
  function slide(newTick){
    tick=clamp(newTick)
    halt()
    canvas.setAttribute('aria-valuenow',tick)
    canvas.setAttribute('aria-valuetext',timing(tick)+' to '+timing(tick+70)+' seconds. '+info())
  }
  if(interactive){
    canvas.tabIndex=0
    canvas.setAttribute('role','slider')
    canvas.setAttribute('aria-valuemin','0')
    canvas.setAttribute('aria-valuemax','30')
    canvas.onpointerdown=e=>{
      const r=canvas.getBoundingClientRect()
      const f=((e.clientX-r.left)*width/r.width-14)/(width-28)
      slide((f*10-3.5)*10)
    }
    transport.move=v=>slide(tick+v)
    transport.read=()=>tick
    slide(tick)
  }
  transport.toggle=()=>transport.playing?halt():play()
  play()
}
document.addEventListener('keydown',e=>{
  if(!deck?.canvas.isConnected||e.altKey||e.ctrlKey||e.metaKey)return
  const shift={ArrowLeft:-1,ArrowRight:1,Home:-30,End:30}[e.code]
  if(shift&&deck.move)deck.move(shift*(e.shiftKey?5:1))
  else if(e.code==='Space'&&deck.move){if(!e.repeat)deck.toggle()}
  else return
  e.preventDefault();e.stopImmediatePropagation()
},true)
function editor(source){
  const r=reply()
  if(!r||r.sent)return
  const tick=r.source===source?r.start:0
  S.ui.card('souvenir','Field recorder   /   '+voices[source],'Seven seconds',paragraphs(
    'You caught ten seconds. Your keys are in gold. What will she hear?',
    '<strong>← →</strong> Slide the cut or click its centre. Shift moves half a second.'),
    [['Play or stop'],['Keep these seven seconds',()=>{
      const start=deck.read()
      Object.assign(r,{source,start,keys:start>=12})
      S.save();S.say('Cut saved  ·  Take it to Ruth\nGround floor, at the RaW table',6)
    }],['Leave the recorder']])
  audition(source,tick,true)
  // Card buttons normally close their panel. Transport stays on the desk.
  S.$('sheet').querySelector('button').onclick=deck.toggle
}

// The recorder uses one repeatable mono take for both the strip and playback.
// Its captions are source time. The writer cuts the same seven seconds from both.
function take(source){
  const rate=24000,w=2*Math.PI/rate,duration=source?10:7
  const samples=new Float32Array(rate*duration),cues=[]
  let seed=251018+source,until=0
  function cue(end,text){cues.push([until,end,text]);until=end}
  // Drive a resonator with noise (room air and friction) or a single
  // impulse (a ringing object). Width sets bandwidth in Hz. Scale the
  // excitation for steady RMS so narrowing the band doesn't raise the level.
  function colour(at,len,hz,width,level,attack=.002,release=len*.76){
    const start=Math.round(at*rate),n=Math.min(samples.length-start,Math.round(len*rate))
    const r=Math.exp(width?-w*width*.5:-6.4/n),a=2*r*Math.cos(w*hz),b=r*r
    const drive=width?Math.sqrt(3*(1-b)*(1+b-a*a/(1+b))):0
    const rise=1/(attack*rate),fall=1/(release*rate)
    let prev=0,old=width?0:-Math.sin(w*hz)/r
    for(let i=0;i<n;i++){
      const noise=width?(seed=Math.imul(seed,1664525)+1013904223|0)/2147483648:0
      const y=a*prev-b*old+drive*noise
      samples[start+i]+=y*level*Math.min(1,i*rise,(n-i)*fall)
      old=prev;prev=y
    }
  }
  function hum(at,len,from,to,level,attack,release){
    const start=Math.round(at*rate),n=Math.round(len*rate),slope=(to-from)*.5/n
    const rise=1/(attack*rate),fall=1/(release*rate)
    for(let i=0;i<n;i++)samples[start+i]+=Math.sin(w*i*(from+i*slope))*level*Math.min(1,i*rise,(n-i)*fall)
  }
  function knock(at,f,g){
    colour(at,.034,1450,1430,.028*g)
    colour(at,.096,495,540,.021*g)
    colour(at,.26,f,0,.122*g)
  }
  // Fan, mains and distant movement heard through the walls.
  colour(0,duration,196,215,.009,.1,.13)
  colour(0,duration,720,810,.004,.12,.12)
  hum(0,duration,100,100,source ? .009 : .017,.07,.11)
  hum(0,duration,source?149.3:199.2,source?150:200.4,.007,.12,.13)
  if(!source){
    cue(.78,'Extractor fan');cue(1.74,'A stamp on the stair')
    cue(5.94,'A train passes');cue(7,'The fan again')
    colour(.78,.23,1640,1170,.012,.12)
    knock(.938,118,1.2);knock(1.012,156,.63)
    colour(1.74,4.2,113,116,.032,1.4,1.85)
    colour(1.86,3.9,311,132,.019,1.6,1.8)
    colour(2.13,3.31,804,1071,.009,1.44,1.68)
    hum(1.88,3.74,326,279,.012,1.63,1.56)
    hum(2.94,1.51,1220,1168,.008,1.06,.42)
    // Paired wheelsets behind the masonry.
    for(let i=0;i<7;i++)for(const j of [0,.115]){
      const t=2.08+i*.491+j,g=.29+.22*(3-Math.abs(3-i))
      colour(t,.147,235,253,.024*g)
      colour(t,.076,1190,930,.012*g)
      colour(t,.112,134,0,.032*g)
    }
  }else if(source===1){
    cue(.91,'Lift shaft');cue(1.00,'A relay clicks');cue(3.94,'The motor slows')
    cue(5.15,'One chime');cue(7.57,'The doors slide open')
    colour(.91,.031,3275,2900,.051)
    colour(.91,.091,426,0,.082)
    colour(.954,.024,1180,840,.033)
    colour(1.14,2.75,125,146,.031,.42,.7)
    hum(1.14,2.64,202,86,.022,.36,1.1)
    hum(1.14,2.64,405,172,.008,.43,1.16)
    knock(3.71,136,.64)
    for(const [f,v] of [[814,.113],[816,.044],[1761,.041],[2664,.021],[4290,.015]])colour(3.94,1653/f,f,0,v,.002,.12)
    knock(5.15,204,.55)
    colour(5.23,1.87,305,295,.027,.36,.41)
    colour(5.27,1.84,964,845,.009,.41,.47)
    hum(5.36,1.7,630,458,.006,.38,.54)
    for(const t of [5.38,5.68,5.86,6.018,6.18,6.35,6.52,6.76,6.96])colour(t,.121,346,243,.019)
    knock(7.064,127,.98);knock(7.145,239,.35)
  }else{
    cue(.92,'Air in the gallery');cue(1.06,'Two pool balls meet');cue(1.89,'A ball rolls')
    cue(5.51,'Footsteps up the stairs');cue(7.56,'Across the landing')
    colour(.92,.036,2840,2230,.04,.001)
    colour(.92,.076,1752,0,.069,.0004)
    colour(.92,.054,2493,0,.079,.0003)
    colour(.92,.106,991,0,.067,.0003)
    colour(.99,.74,274,187,.014,.087)
    knock(1.374,173,.36)
    const footfalls=[1.89,2.31,2.821,3.253,3.738,4.16,4.60,4.966,5.427,5.994,6.614]
    for(let i=0;i<footfalls.length;i++){
      const t=footfalls[i],g=(.34+.59*(1-Math.abs(i-7)/8))*(i%2 ? .89 : 1)
      const f=i<8?138+i%3*17:96
      colour(t,.119+i%3*.026,2250-i*130,1540,(i%3 ? .009 : .013)*g,.049)
      knock(t+.053,f,g)
      knock(t+.124+(i%3)*.012,180+i*4,.4*g)
    }
    hum(4.659,.115,1460,1352,.017,.097,.017)
    colour(5.48,1.77,519,389,.011,.89,.85)
    colour(6.68,.457,2130,1460,.004,.14,.28)
  }
  // Short, uneven reflections. Jo's keys are at the mic, after this pass.
  const tail=source ? .191 : .322
  for(let i=313;i<samples.length;i++)
    samples[i]+=.31*samples[i-313]-(i>=591 ? .219*samples[i-591] : 0)+(i>=1459 ? tail*samples[i-1459] : 0)
  if(source){
    cue(8.18,'Room air');cue(8.88,'Jo’s keys');cue(10,'Room air')
    for(const [dt,g] of [[0,.61],[.014,1],[.051,.44],[.087,.75],[.153,.4],[.266,.79],[.313,.92],[.335,.41],[.368,.72],[.433,.49],[.474,.35]]){
      const t=8.18+dt
      colour(t,.043,3760,2840,g*.044,.0005)
      colour(t,.065,624,720,g*.024,.0015)
      colour(t,.1,1832+610*g,147,g*.025,.0006)
      for(const [f,v] of [[1284,.032],[3452,.055],[4785,.056],[6364,.021]])
        colour(t,.204,f*(1+.14*Math.sin(dt*f)),0,g*v*.85,.0004)
    }
  }
  const trim=source===2?1.44:source?1.21:1.1
  for(let i=0;i<samples.length;i++)samples[i]*=trim*Math.min(1,(samples.length-i)/360)
  return {samples,cues}
}

})()
