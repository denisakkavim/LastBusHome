// Lower Avenue. A shift, a kitchen table and one instruction on the back
// of a till roll. The pay counter is gross earnings. Only this one meal
// can spend it. A half-finished conversation stays at the kitchen table.
;(()=>{
'use strict'
const name='Jo’s house',a=rooms.all.find(r=>r.name===name)
if(!a)throw Error('Missing kitchen')
const table=a.spots.find(o=>o.title==='Kitchen table')
const get=()=>window.game?.jobs?.house||{}
const earned=()=>window.game?.jobs?.pay||0
const paid=()=>!!get().takeaway
const due=()=>!paid()&&earned()>=9
function help(){
  const h=get(),n=[1,2,4].filter(b=>h.recipes&b).length
  const meal=['Dev wants breakfast for the bus.','Immy wants something she can drink during the edit.','Jo gets the crispy bits this time.'][(h.plates||0)%3]
  const next=h.ready?'Serve the pan at the kitchen table.':h.food?'The hob is opposite the fridge.':
    n===3?'Look in the ring binder by the front door for Immy’s recording.':meal+' Try the fridge in the back kitchen.'
  const extra=h.takeaway===1?'The supper’s here. Go back to the table to finish the note.':paid()?
    'That receipt is still on the fridge. There’s £'+(earned()-9)+' left from your shifts.':due()?
    'You’ve earned enough for three suppers. At the table, press F to offer to pay for everyone.':
    'A delivery shift pays for one takeaway for the whole house.'
  return {label:'Home  ·  '+(h.takeaway===1?'A note to finish':due()?'Payday':n+' / 3 recipes'),
    title:'Lower Avenue',body:next+'</p><p>'+extra+'</p><p>Go through the sitting room. The kettle’s on the left. Sleep on the sofa to move the clock on.'}
}
function findHome(){
  const S=game,at=S.room===a,p=atlas.pois.find(q=>q.name===name),o=help()
  const items=at?[['Back to the house']]:S.jobs.run?[['Finish the delivery first']]:
    [['Route home',()=>S.navigate(p)],['Fast travel home',()=>S.fastTravel(p)]]
  S.ui.card('activities','Jo’s house   /   Leamington Spa',o.title,'<p>'+o.body+'</p>',[...items,['Field book',()=>S.story.journal()]])
}
const directions=[
  ['Listen for the bus','“Turn in at the sound of the bus.”','“Supposing they change the route?” Dev says. Immy finds a blue biro. She writes, <i>Allow twenty minutes for the sound of the bus.</i>'],
  ['Count the windows','“Third window along. Somebody always leaves the blind up.”','Immy looks at the window. “I thought that was you.” Dev’s been up first for the last eight weeks. He’s never said a word about it.'],
  ['Look for the Pixo','“There’s a red Nissan outside.”','“What if you’ve sold it?” says Dev. You look out the window. “It’ll still be there. They’ll have to come back with a trailer.”']
]
function camera(){
  const S=game,c=rooms.worldPoint(a,-1.817,8.19)
  const bearing=Math.atan2(3.72,-.918)
  S.portrait={...c,y:1.72,yaw:a.yaw+bearing+Math.atan(.403*innerWidth/innerHeight*Math.tan(.518)),
    pitch:-.126,fov:1.036,atHome:true}
}
function mark(n){
  const S=game
  S.jobs.house??={plates:0,saved:0,recipes:0}
  S.jobs.house.takeaway=n;S.save?.()
  S.audio?.pulse(1170,232,.138,.14,'noise')
}
function page(){
  const S=game,h=get(),line=directions[h.takeaway-2]
  if(line){
    S.ui.card('chapter','Lower Avenue   /   On the fridge','If we ever forget',
      '<p>'+line[1]+'</p><p>'+line[2]+'</p><p>Underneath, in three different hands, <i>Come straight through to the kitchen.</i></p>',
      [['Leave it under the magnet']])
  }else{
    S.ui.card('chapter','Lower Avenue   /   £9 between three','Directions for later',
      '<p>Dev’s written the date on the back of the receipt. Immy draws the river, the bridge, the way home. It takes her three goes to fit the bend in.</p><p>“When we come back,” she says, “how are we going to know which house was ours?”</p>',
      [...directions.map(([title],i)=>[title,()=>{mark(i+2);page()}]),['Let me think']])
  }
  camera()
}
function buy(){
  if(!due()||game.room!==a)return
  mark(1)
  game.audio?.snippet('mug')
  page()
}
// Keep the existing cooking actions first. Leaving in the middle of a
// recipe still gives the player exactly the same pan on their return.
const previous=Object.getOwnPropertyDescriptors(table)
Object.defineProperties(table,{
  text:{configurable:true,get(){
    const main=previous.text.get.call(table)
    if(get().ready)return main
    if(paid())return main+'</p><p>'+(get().takeaway===1?'The little map on the receipt needs one more line.':'A corner of the receipt flutters every time the fridge shuts.')
    return main+(due()?'</p><p>“I’ve got nine quid from the shift. Shall we get chips for all three of us?” Dev’s already clearing space.':'')
  }},
  actions:{configurable:true,get(){
    const normal=previous.actions.get.call(table)
    if(get().ready)return normal
    const extra=paid()?[get().takeaway===1?'Finish the note':'Read the receipt',page]:due()?['Spend £9 on supper',buy]:null
    return extra?[extra,...normal]:normal
  }}
})
const animate=a.animate
a.animate=t=>{
  animate(t)
  if(!paid())return
  const {box:B,cyl:C,push:T,pop:P,sign:L,ball:E}=G
  const h=get()
  if(h.takeaway>1){
    T(2.356,0,6.709,-Math.PI/2)
    B(.234,1.811,-.433,.164,.368,.012,0xfff1cb,'plain',0,0,-.067)
    L(.234,1.838,-.447,.128,.072,'HOME',0xfff1cb,0x244370)
    for(let j=0;j<5;j++)B(.227,1.776-j*.023,-.447,.084+.024*Math.sin(4*j),.006,.004,0x434465)
    E(.235,1.952,-.45,.058,.06,.024,0xefb843,'metal')
    P()
  }
  if(!window.game?.portrait?.atHome&&h.takeaway!==1)return
  const pick=G.rand(3161)
  for(const [x,z] of [[.21,8.98],[.716,9.59],[1.026,9.284]]){
    T(x,.961,z,pick()*4)
    B(0,.012,0,.205,.025,.194,0xf4e8cf)
    for(let k of [-1,1])B(.092*k,.041,0,.014,.058,.197,0xe0c48c,'plain',0,0,-k*.15)
    for(let j=0;j<12;j++)B(.135*pick()-.065,.041+j*.004,.1*pick()-.05,
      .025,.021,.103+pick()*.054,[0xd3903a,0xeda847,0xf2be66][j%3],'plain',pick()*2-.8,.11)
    C(.07,.051,-.069,.049,.04,.049,0xa33319)
    P()
  }
  T(.446,.926,9.247,.181)
  B(0,0,0,.17,.007,.317,0xfff1cb)
  for(let j=0;j<7;j++)B(.01,.005,.026*j-.107,.06+.041*pick(),.004,.005,0x484362)
  B(-.103,.009,0,.013,.014,.222,0x30488a)
  P()
}
window.homeTable={name,help,findHome,paid}
})()
