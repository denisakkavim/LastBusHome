// The original red car alone has a glovebox journal. Other cars keep a
// running reading for this session. Prior games have no per-car record.
;(()=>{
'use strict'
const own=c=>!!c&&c===world.parked[0]
const log=()=>game.jobs.pixoLog??={miles:0,zero:0,fitted:false}
const sessions=new WeakMap()
const initial=71628
const shelf=S=>S.jobs.pixoClip===4&&!S.jobs.pixoLog?.fitted
const where=()=>atlas.pois.find(q=>q.name==='IIPSI')
const pad=n=>(Math.floor(n)%1000000).toString().padStart(6,'0')
function dial(c){
  if(own(c))return pad(initial+(window.game?.jobs?.pixoLog?.miles||0))
  const base=12820+((c.seed||0)>>>0)%81273
  return pad(base+(sessions.get(c)||0))
}
// One unsteady click from the loose parcel shelf on pulling away. The
// replacement stops the rattle, but has no effect on the starting motor.
let lastSound=-Infinity
function move(c,mi,was){
  if(!own(c)){sessions.set(c,(sessions.get(c)||0)+mi);return}
  if(!mi)return
  const h=log(),s=game;h.miles+=mi
  if(!h.fitted&&was<5.1&&c.speed>=5.1&&(s.time<lastSound||s.time-lastSound>40)){
    lastSound=s.time
    for(let d of [0,.099,.181]){
      s.audio?.pulse(480,242,.062,.043,'triangle',d,-.32)
      s.audio?.pulse(1190,153,.046,.043,'noise',d,-.35)
    }
  }
}
function open(){
  const S=game,c=S.car
  if(!own(c)||c.crank>0||S.panel||S.photo)return
  if(Math.abs(c.speed)>.15)return S.say('Stop to open the glovebox',2.4)
  const h=log()
  const page=(title,body,acts)=>S.ui.card('souvenir','Nissan Pixo   /   Glovebox',title,body,acts)
  const done=['Shut the glovebox']
  function fix(){
    if(!shelf(S))return
    h.fitted=true
    S.audio?.pulse(817,239,.074,.19,'triangle')
    S.audio?.pulse(308,113,.083,.16,'noise',.147)
    S.save?.()
    page('A positive click','<p>You push the red clip into the empty slot. For the first time in months both ends of the parcel shelf come up when you open the boot.</p><p>A text from Dev. “You know what else could do with starting first time?”</p>',[done])
  }
  const place=where(),story=h.fitted?'A little rectangle of grey plastic and a note. <i>Old clip. Don’t throw away. Proof I fixed something.</i>':
    shelf(S)?'A tiny red part from IIPSI. The left end of the parcel shelf is still resting on the back seat.':
    'On the back of the parking slip, in blue biro. <i>Clacking noise. Parcel shelf, left end. Ask at IIPSI up by Maths. Nothing to do with the other click.</i>'
  const actions=[]
  if(shelf(S))actions.push(['Fit the red clip',fix])
  else if(!h.fitted&&place&&!S.jobs.run)actions.push(['Route to IIPSI',()=>{S.navigate(place);S.say('IIPSI  ·  Try the reception printer',4)}])
  actions.push(['Reset trip counter',()=>{h.zero=h.miles;S.save?.();open()}],done)
  const stats='<p>On the clock &nbsp; <strong>'+dial(c)+'</strong> miles &nbsp; · &nbsp; Trip &nbsp; <strong>'+(h.miles-h.zero).toFixed(2)+'</strong> mi</p>'
  const crumbs=S.jobs.house?.takeaway===4?'<p>In the corner there’s a very small map of the way home, with a red rectangle where the house ought to be.</p>':''
  page('The little red one',stats+'<p>'+story+'</p>'+crumbs,actions)
}
// Seven-segment LCD. The lettering cache must not acquire one new texture
// every mile. Digit positions run left to right in the driver’s view.
const masks=[0x3f,6,0x5b,0x4f,0x66,0x6d,0x7d,7,0x7f,0x6f]
function draw(c,ink){
  const reading=dial(c)
  for(let i=0;i<6;i++){
    const x=(i-2.5)*.0093,bits=masks[+reading[i]]
    const led=(u,v,h)=>G.box(x+u,-.047+v,.031,h?.0055:.00124,h?.00128:.0052,.00075,ink)
    if(bits&1)led(0,.00588,1)
    if(bits&2)led(.00289,.00298)
    if(bits&4)led(.00289,-.00298)
    if(bits&8)led(0,-.00588,1)
    if(bits&16)led(-.00289,-.00298)
    if(bits&32)led(-.00289,.00298)
    if(bits&64)led(0,0,1)
  }
}
window.pixoLog={open,move,draw,dial,own,shelf}
})()
