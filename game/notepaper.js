// Two empty seats are reserved when tutorial.js builds the class register.
// Sit voluntarily, look about and trade notes. The standing position in the
// gangway is never lost, and save files keep the answers, never a live chair.
;(()=>{
'use strict'
const S=game, m=rooms.all.find(a=>a.name==='Mathematics')
if(!m?.theatres?.every(t=>t.reservedSeat))return
const {sin,cos,min,max,atan2}=Math
let desk=null,oldYaw=0,oldPitch=0
const register=()=>S.jobs.aisle||{}
const active=()=>!!desk&&S.room===m
const paper=()=>S.audio?.pulse(2450,195,.117,.073,'noise')
function stand(){
  if(!desk)return
  if(S.room===m){S.yaw=oldYaw;S.pitch=oldPitch}
  desk=null
  S.keys.clear();S.redraw=true
}
function sit(w){
  oldYaw=S.yaw;oldPitch=S.pitch;desk=w
  S.p.speed=S.p.air=S.p.jump=0
  S.yaw=m.yaw+w.reservedSeat.yaw;S.pitch=S.first?-.077:-.212
  S.keys.clear();S.redraw=true
  S.say(w.name+'   ·   Row four',1.4)
  paper()
}
function view(v){
  if(!active())return
  const seat=desk.reservedSeat,centre=m.yaw+seat.yaw
  const yaw=centre+max(-1.38,min(1.38,atan2(sin(S.yaw-centre),cos(S.yaw-centre))))
  const here=rooms.worldPoint(m,seat.x,seat.z)
  // Across the aisle, high enough to see over the next row. In first
  // person lean past the end of the desk to read the pencil marks.
  const p=rooms.worldPoint({...here,yaw:centre},S.first?-.236:-.65,S.first?-.179:1.04)
  S.yaw=yaw
  Object.assign(v,p,{y:seat.y+(S.first?1.28:1.925),yaw,pitch:max(-1.16,min(.79,S.pitch)),fov:S.first?1.15:1.03})
}
function read(){
  const one=desk===m.theatres[0],which=one?'one':'two',reply=register()[which]
  const title=one?'The set of all lifts':'A very average wait'
  const top='The Zeeman Building  /  '+desk.name+'  /  Row 4'
  const saved=reply!==undefined
  const question=one?
    '“I’ve put everybody who wants a lift in A, and everybody who’ll fit in your car in B. The lecturer’s got A inside B. Have you done something extraordinary to the Nissan?”':
    '“Last three waits for the U1 were three minutes, five minutes and ten minutes. Mean six. Median five. Which one do we tell the person who’s still choosing a sandwich?”'
  const messages=one?[
    'You draw a small rectangle labelled <i>boot</i>. Underneath it someone writes <i>amplifier</i>. Then an arrow to an even smaller rectangle. <i>Space for coat.</i>',
    'You write <i>assuming ignition</i> next to the diagram. The note comes back with a hole where the pencil’s gone through the paper. <i>Better make B the bus.</i>'
  ]:[
    '“Five, then.” There’s a pause while a phone is passed along the desk. A photo of an empty sandwich shelf comes back the other way. <i>Already outside.</i>',
    'You cross out the whole calculation and write <i>now</i>. A coat goes on. Three rows down someone closes a laptop and half the theatre starts packing up.'
  ]
  function show(answer){
    const ready=Object.keys(register()).length===2
    const foot=ready?'<p>Both bits of paper fit together. On the back, across the tear, somebody’s drawn '+(register().one?'the U1 with your little red car on the top deck.':'a piano on wheels with a little yellow number plate.')+'</p>':
      '<p>There’s half a drawing along the torn edge. The pencil line stops at <strong>'+(one?'MS.02':'MS.01')+' · row four</strong>.</p>'
    S.ui.card('chapter',top,'In the margin','<p>'+messages[answer]+'</p>'+foot,
      [['Put the note away'],['Get up',stand]])
  }
  function mark(n){
    S.jobs.aisle={...register(),[which]:n}
    paper();S.save?.();show(n)
  }
  paper()
  if(saved)return show(reply)
  const choices=one?['Draw the boot','Question the assumption']:['Five minutes','Tell them to run']
  S.ui.card('chapter',top,title,'<p>'+question+'</p>',[
    [choices[0],()=>mark(0)],[choices[1],()=>mark(1)],['Fold it up']])
}
S.aisle={get active(){return active()},get seat(){return desk?.reservedSeat},view,stand,
  key(e){
    if(!active()||S.panel||S.photo)return false
    if(['KeyE','Escape'].includes(e.code)){stand();return true}
    if(e.code==='KeyF'){if(!e.repeat)read();return true}
    if(e.code==='KeyQ'){S.yaw=m.yaw+desk.reservedSeat.yaw;S.pitch=S.first?-.077:-.212;return true}
    if(['KeyW','KeyA','KeyS','KeyD','Space','KeyC','KeyB','KeyM','KeyX','KeyH','KeyJ'].includes(e.code))stand()
    return false
  }
}
for(const w of m.theatres){
  const seat=w.reservedSeat
  const edge=rooms.worldPoint(seat,-.995,0)
  m.spots.push({...edge,title:w.name+' · The aisle seat',radius:1.54,visibleRadius:12,
    text:'The seat nearest the aisle is tipped up. A folded corner of paper sticks out under the desk. There’s an arrow on it pointing at you.',
    actions:[['Sit down',()=>sit(w)],['Leave the seat free']]})
}
const draw=m.draw
m.draw=()=>{
  draw()
  for(const w of m.theatres){
    const {x,z,y,yaw}=w.reservedSeat
    G.push(x,y,z,yaw-.13)
    G.box(-.113,.779,-.356,.171,.009,.134,0xffe2a1,'plain')
    G.box(-.114,.791,-.397,.169,.006,.065,0xffecb7,'plain',0,-.23)
    for(let i=0;i<3;i++)G.box(-.13,.785,-.347+i*.015,.092-i*.014,.003,.004,0x395776)
    G.cyl(.078,.79,-.342,.013,.165,.013,0x295873,'metal',.58,1.57)
    G.pop()
  }
}
})()
