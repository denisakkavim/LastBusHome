/* Mill Weir · What are you doing later? B opens this little index of
   playable evenings. The table updates on its own clock while Jo pauses. */
(() => {
'use strict'
const S=game,{PI,cos,sin,hypot,atan2,sqrt,abs,max,min,round,floor}=Math
const pub="Kelsey's", spoons='The Benjamin Satchwell'
const copper='The Copper Rooms', duck='The Dirty Duck'
const venues=S.story.afterDark
const printTrail=['Coventry railway station','Pool Meadow','FarGo Village']
const find=name=>atlas.pois.find(p=>p.name===name)
const room=name=>rooms.all.find(a=>a.name===name)
const halls=rooms.all.filter(a=>a.aliases.includes('Tea round')).map(a=>a.name)
const labs=rooms.academic||[]
const here=name=>S.room===room(name)&&!!S.room
const form=(s,n)=>String(s).padStart(n,'0')
const clock=()=>S.ui.time()
const wins=()=>S.jobs.poolWins||0
const rank=()=>S.jobs.chalk||0
const touch=()=>!!S.touch?.active
const note=['The black','The double','Last orders']
const place=(target,when='')=>{
  const p=find(target)
  if(!p)return []
  const close=here(target)
  if(close)return [['Keep looking',()=>S.say(touch()?'Choose Inspect by a gold dot':'Gold dots on the room plan  ·  F to inspect',4)]]
  if(S.jobs.run&&S.jobs.run!==target)return [['Finish the delivery first']]
  let actions=[['Route to '+target,()=>{S.navigate(p);S.say(target+when,3)}]]
  if(!S.jobs.run)actions.push(['Fast travel',()=>S.fastTravel(p)])
  return actions
}
function guide(){
  const jobs=S.jobs, left=jobs.run, night=jobs.stamps||[], teas=jobs.teas||[], tracks=jobs.campus||[]
  const next=(names,done)=>names.filter(n=>!done.includes(n)&&find(n)).sort((a,b)=>
    world.dist(find(a),S.focus())-world.dist(find(b),S.focus()))[0]
  const pubGoal=rank()===1?spoons:pub, photo=jobs.coventryPhoto||0
  const items=[]
  function option(label,title,text,venue,actions=[]){
    items.push([label,()=>S.ui.card('activities','AFTER HOURS   /   '+(venue??'COMPLETE'),title,
      '<p>'+text+'</p>',[...actions,...(venue?place(venue):[]),['Other plans',guide],['Close']])])
  }
  const delivery=left||next(["Vialli's",duck,'Gourmet Food Kitchen'],[])
  if(left)option('Delivery  ·  '+Math.ceil(jobs.left)+' s','Still hot?', 'Get to '+left+' before time runs out. You can ride the bus. Fast travel is off until the delivery is over.',left)
  option('Pool  ·  '+(wins()?wins()+' won':'Kelsey’s'),'Winner stays on',
    'Find Fran at the green table just inside Kelsey’s. '+(touch()?
      'Tap Inspect by the cue. Drag to aim, adjust the power and tap Take shot. Pot the black last.':
      'Press F by the cue. Aim with the mouse or arrow keys and pot the black last.')+
    (wins()?'</p><p>Personal bests in shots &nbsp; '+note.map((name,i)=>name+' '+(jobs.poolBest?.[i]||'–')).join(' &nbsp; / &nbsp; '):''),pub,
    here(pub)?[['Take the cue',()=>begin()]]:[])
  if(rank())option('Fran’s favour  ·  '+rank()+' / 3','Two in a case',
    [null,'Check the books inside the Benjamin Satchwell. '+(touch()?'Tap Inspect':'Press F')+' at the gold dot near the window, by the left-hand door as you go in.',
    'Take the case back to Fran at the green table in Kelsey’s. '+(touch()?'Tap Inspect':'Press F')+' next to the table.',
    'Returned to Fran. You’ve earned an extra shot in every frame. Listen out for a new story when you go back to play.'][rank()],rank()===3?null:pubGoal)
  if(!left)option('Deliveries  ·  £'+(jobs.pay||0)+' earned','Still hot?',
    'Pick up a £9 run with '+(touch()?'Inspect':'F')+' outside Vialli’s, the Dirty Duck or Gourmet Food Kitchen. Beat the clock on foot, by car or on a bus. If a story is waiting there, finish it first.',delivery)
  option('The tea round  ·  '+teas.length+' / '+halls.length,'Put the kettle on',
    'Find the note in each open bedroom. Take the order into the kitchen and use '+(touch()?'Inspect':'F')+' at the kettle. There’s a reply for every right answer.'+progress(halls,teas),next(halls,teas))
  if(window.kitty)option(kitty.label(),'The kitty',kitty.help(),'Cannon Park Shopping Centre',kitty.actions())
  option('Campus reel  ·  '+tracks.length+' / '+labs.length,'Campus reel',
    'Collect the sounds of a working day at Warwick. '+(touch()?'Tap Inspect':'Press F')+' by the gold dots inside the buildings and choose the recording option.'+progress(labs,tracks),next(labs,tracks))
  option('Mina’s print  ·  '+photo+' / 3','Mina’s print',
    ['Look for a wallet just inside the station in Coventry.','Try the lost property hatch inside Pool Meadow.','Ask the printmaker at FarGo about the negatives.','The print is safe with Mina.'][photo],printTrail[photo])
  let near=next(venues,night)
  if(S.nightCard?.complete())items.push(['Night card  ·  '+venues.length+' / '+venues.length+'  ·  The eighth stamp',S.nightCard.open])
  else option('Night card  ·  '+night.length+' / '+venues.length,'Night card',
    'Between 7 pm and 3 am '+(touch()?'tap Inspect':'press F')+' outside each venue and punch the card. Before 7 pm you can wait there for dusk.'+progress(venues,night),near)
  if(S.deck)items.push(['Upstairs  ·  '+S.deck.total()+' / 4 tickets',S.deck.ticket])
  if(S.cab)items.push([touch()?'Meter & Meteor  ·  Cab':'Meter & Meteor  ·  H',()=>S.cab.open()])
  if(window.homeTable){
    const h=homeTable.help()
    option(h.label,h.title,h.body,homeTable.name)
  }
  if(window.housing)items.push([window.housing.status?.()||'House hunt',()=>window.housing.open()])
  if(S.darkroom)items.push(['Photo album',()=>S.darkroom.album()])
  if(S.after)items.push(['One year later · Sherbourne',()=>S.after.offer()])
  items.push(['Back to the game'])
  const s=S.story.current()
  S.ui.card('activities','JO   /   '+clock()+'   ·   £'+(jobs.pay||0)+' earned','After hours',
    '<p>'+(s?s.task+(touch()?'':' &nbsp; · &nbsp; J opens the field book.'):'No lectures for a bit. What’s the plan?')+'</p>',items)
}
function progress(names,done){
  const left=names.filter(n=>!done.includes(n))
  return '</p><p>'+(left.length?'Still to go &nbsp; '+left.join(' &nbsp; · &nbsp; '):'All done.')
}
// Fran and her dad. The first win puts a new conversation at the table.
// The case fits into two already accessible gold spots.
const cue=room(pub)?.spots.find(o=>o.title==='Winner stays on')
const books=room(spoons)?.spots.find(o=>o.title==='In the flyleaf')
const oldPot=cue?.actions?.[0]?.[1],oldText=books?.text
function stage(n,text,destination){
  S.jobs.chalk=n
  if(!S.jobs.run)S.navigate(destination?find(destination):S.story.dest())
  S.audio?.click()
  S.say(text,5);S.save()
}
function thanks(){
  S.ui.card('souvenir','KELSEY’S   /   FRAN','Two in a case',
    '<p>Fran opens the case. Two perfect cubes of blue chalk in a pair of old cufflink slots.</p><p>“Dad’s doing the league final tonight. First one since his hands started shaking. He likes to pretend the chalk’s lucky. I like to pretend I don’t believe him.”</p>',
    [['“Tell him I said good luck.”',()=>{S.jobs.lucky=true;stage(3,'Fran’s chalk   ·   One extra shot in every frame',null)}],
     ['“Ask him for a game for me.”',()=>{S.jobs.lucky=false;stage(3,'Fran’s chalk   ·   One extra shot in every frame',null)}]])
}
if(cue){
  const old=room(pub).animate
  room(pub).animate=t=>{
    old?.(t)
    cast.person({x:.984,z:6.639,y:.12,yaw:1.32+sin(t*.94)*.154,speed:0,phase:t,seed:517,rest:1,social:true},0)
  }
  Object.defineProperties(cue,{
    title:{get:()=>rank()===2?'Give Fran the case':'Pool with Fran'},
    text:{get:()=>[
      'Fran passes you the cue. “I’ve done the hard bit. You’ve just got the black. Three goes before the next pair get back from the bar.”',
      '“If you get up to the Spoons, I left a blue case by the books. Any chance you could pick it up? I’d go myself but I’ve got the table.”',
      'Fran spots the dented blue case sticking out of your pocket. “You found it?”',
      S.jobs.lucky?'“Dad reckons you’re the lucky one now. He won the final on a double.”':'“He’s put you down for Boxing Day. You’d better start practising.”'
    ][rank()]},
    actions:{get:()=>[...(rank()===2?[['Hand it over',thanks]]:rank()===1?[['Find the case',()=>stage(1,'Check the books inside the Satchwell',spoons)]]:[]),
      ['Play pool',()=>begin()],['Pass the cue']]}
  })
}
if(books)Object.defineProperties(books,{
  title:{get:()=>rank()===1?'A blue case':'In the flyleaf'},
  text:{get:()=>rank()===1?'A little blue case with a dent in the lid. A scrap of paper pokes out from under the clasp. “To Dad, love Fran.”':oldText},
  actions:{get:()=>rank()===1?[
    ['Take it back to Fran',()=>stage(2,'Return to the green table in Kelsey’s',pub)],['Leave it here']]:[['Put it back']]}
})
// One unit is about 2 mm. The integration step limits movement at maximum
// cue speed to under 5 units. Pockets are absorbing discs at cushion mouths.
const W=880,H=440,R=12.5,step=1/240
const pockets=[[0,0],[W/2,0],[W,0],[0,H],[W/2,H],[W,H]]
const distance=(a,b)=>hypot(a.x-b.x,a.y-b.y)
const layouts=[
  [[205,305],[610,122]],
  [[204,217],[577,336],[404,97]],
  [[172,270],[727,127],[279,118],[442,327],[585,232]]
]
function rack(level){
  const balls=layouts[level].map(([x,y],i)=>({x,y,r:i?R:11.6,id:i,dx:0,dy:0,out:false}))
  let g={next:level?2:1,balls,white:balls[0],black:balls[1],level,left:[3,6,10][level],shots:0,moving:false,over:false,power:58,
    angle:0,line:['“Just the black now. Ignore the audience.”','“Red first. Mind the white.”','“Three reds and the black before closing.”'][level]}
  aim(g,balls[level?2:1])
  if(!level)g.angle+=.012
  if(rank()===3){g.left++;g.line='Fran’s chalk   ·   One extra shot. '+g.line}
  return g
}
function numReds(g){return g.balls.filter(b=>b.id>1&&!b.out).length}
function aim(g,p){g.angle=atan2(p.y-g.white.y,p.x-g.white.x)}
function fire(g){
  if(g.moving||g.over)return
  const v=1120*g.power/100
  g.white.dx=v*cos(g.angle);g.white.dy=v*sin(g.angle);g.moving=true
  g.shots++;g.left--;g.pots=0;g.early=false;g.line='';g.recent=0
  S.audio?.pulse(644,278,.099,.4,'triangle')
  S.audio?.pulse(1175,1,.092,.33,'noise')
}
function clack(g,v,rail){
  if(v<15||g.recent>0)return
  g.recent=.02
  S.audio?.pulse(rail?221:1068,rail?85:591,.072,min(.38,v/1600),'triangle')
}
function respot(g){
  for(let x=212;x>0;x-=32)for(let y of [220,180,260,140,300]){
    if(g.balls.every(b=>b.out||distance(b,{x,y})>2*R+1)){
      Object.assign(g.white,{x,y,dx:0,dy:0,out:false});return
    }
  }
}
function settle(g){
  const foul=g.white.out
  if(g.black.out||g.left<=0){
    g.over=true;g.won=g.black.out&&!foul&&!g.early
    g.line=g.won?['“I’ll let them know you’re available for weddings.”','“See? You’re getting quite difficult to beat.”','“That’s torn it. We’ll have to put your name on the wall.”'][g.level]:
      g.early?'“Black too soon. You owe us a frame.”':g.black.out?'“Oh, Jo. The white’s gone in as well.”':'“Time’s up. Go on, have another go.”'
    return
  }
  if(foul)respot(g)
  g.line=foul?'White down. Back on the spot.':g.pots?'“Lovely. Keep going.”':'“You’re getting the hang of the cushions.”'
}
function advance(g){
  g.recent-=step
  for(const b of g.balls){
    if(b.out)continue
    b.x+=b.dx*step;b.y+=b.dy*step
    const speed=hypot(b.dx,b.dy),d=speed?max(0,1-(154+.095*speed)*step/speed):0
    b.dx*=d;b.dy*=d
    if(pockets.some(([x,y])=>hypot(x-b.x,y-b.y)<(x===W/2?24.8:28.6))){
      b.out=true;b.dx=b.dy=0
      if(b===g.black)g.early=numReds(g)>0
      else if(b.id>1)g.pots++
      S.audio?.pulse(160,59,.24,.35,'sine');S.audio?.pulse(691,1,.159,.23,'noise',.05)
      continue
    }
    if(b.x<b.r||b.x>W-b.r){
      clack(g,abs(b.dx),true)
      b.x=min(W-b.r,max(b.r,b.x));b.dx=(b.x===b.r?1:-1)*abs(b.dx)*.79
    }
    if(b.y<b.r||b.y>H-b.r){
      clack(g,abs(b.dy),true)
      b.y=min(H-b.r,max(b.r,b.y));b.dy=(b.y===b.r?1:-1)*abs(b.dy)*.79
    }
  }
  for(let i=0;i<g.balls.length;i++)for(let j=i+1;j<g.balls.length;j++){
    const a=g.balls[i],b=g.balls[j]
    if(a.out||b.out)continue
    const length=distance(a,b),overlap=a.r+b.r-length
    if(overlap<=0||length<.0001)continue
    const x=(b.x-a.x)/length,y=(b.y-a.y)/length
    a.x-=x*overlap*.5;b.x+=x*overlap*.5;a.y-=y*overlap*.5;b.y+=y*overlap*.5
    const impulse=((a.dx-b.dx)*x+(a.dy-b.dy)*y)*.97
    if(impulse<=0)continue
    clack(g,impulse,false)
    a.dx-=impulse*x;a.dy-=impulse*y;b.dx+=impulse*x;b.dy+=impulse*y
  }
  if(!g.balls.some(b=>abs(b.dx)+abs(b.dy)>.001)){g.moving=false;settle(g)}
}
// Trace to the first impact only. The white circle shows the centre of
// the cue ball at impact. The gold line is the struck ball’s outgoing ray.
function trace(g){
  const x=cos(g.angle),y=sin(g.angle),a=g.white
  let len=min((x>0?W-a.r-a.x:a.r-a.x)/x,y?(y>0?H-a.r-a.y:a.r-a.y)/y:Infinity),hit=null
  for(let b of g.balls){
    if(b.out||b===a)continue
    const dx=b.x-a.x,dy=b.y-a.y,proj=dx*x+dy*y
    const q=(a.r+b.r)**2-(x*dy-y*dx)**2
    if(proj<=0||q<0)continue
    const t=max(0,proj-sqrt(q))
    if(t<len){hit=b;len=t}
  }
  return {x:a.x+x*len,y:a.y+y*len,hit}
}
const edge=52,w=W+edge*2,h=H+edge*2
let felt,active
function disc(c,x,y,r,fill){
  c.beginPath();c.arc(x,y,r,0,2*PI)
  if(fill){c.fillStyle=fill;c.fill()}else c.stroke()
}
function path(c,v,fill){
  c.beginPath();c.moveTo(...v[0]);for(let p of v.slice(1))c.lineTo(...p)
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}else c.stroke()
}
function grad(g,...colours){colours.forEach((s,i)=>g.addColorStop(i/(colours.length-1),s));return g}
function table(){
  const el=document.createElement('canvas');el.width=w*2;el.height=h*2
  const c=el.getContext('2d'),rng=G.rand(181003)
  c.scale(2,2);c.translate(edge,edge)
  c.beginPath();c.roundRect(-edge,-edge,w,h,33);c.clip()
  c.fillStyle=grad(c.createLinearGradient(0,-edge,0,H+edge),'#a1603c','#662f1b','#3c201d','#763921','#995534')
  c.fillRect(-edge,-edge,w,h)
  for(let j=0;j<320;j++){
    let x=rng()*(W+edge*2)-edge,y=rng()*(H+edge*2)-edge
    c.strokeStyle=rng()>.57?'#edcb8220':'#15080a30';c.lineWidth=rng()*2
    path(c,[[x,y],[x+rng()*86,y+1],[x+rng()*249,y]])
  }
  c.strokeStyle='#351a13';c.lineWidth=5;c.beginPath();c.roundRect(-50,-50,w-4,h-4,31);c.stroke()
  c.strokeStyle='#efbc77';c.lineWidth=1;c.stroke()
  for(let x of [W/8,W/4,3*W/8,5*W/8,3*W/4,7*W/8])for(let y of [-34,H+34]){
    path(c,[[x,y-4],[x+7,y],[x,y+4],[x-7,y]],'#e6c896')
  }
  for(let y of [H/4,H/2,3*H/4])for(let x of [-34,W+34]){
    path(c,[[x-4,y],[x,y+7],[x+4,y],[x,y-7]],'#e6c896')
  }
  c.fillStyle='#392216';c.fillRect(-22,-22,W+44,H+44)
  c.fillStyle=grad(c.createRadialGradient(W*.47,H*.43,18,W*.5,H*.47,W*.57),'#268c65','#187855','#105742')
  c.fillRect(-19,-19,W+38,H+38)
  // Short thin filaments in the baize. Paint once and reuse on every frame.
  for(let i=0;i<64000;i++){
    let x=rng()*W,y=rng()*H
    c.fillStyle=rng()>.5?'#b0e9b510':'#06212613';c.fillRect(x,y,.43+rng()*1.7,.5+rng()*.88)
  }
  for(let n=0;n<4;n++){
    const horizontal=n%2===0,len=horizontal?W:H
    c.save();c.translate([0,W,W,0][n],[0,0,H,H][n]);c.rotate(n*PI/2)
    c.fillStyle=grad(c.createLinearGradient(0,0,0,21),'#001a17a3','#08282219','#08282200');c.fillRect(0,0,len,21)
    for(let j=0;j<(horizontal?2:1);j++){
      const l=j*440,r=l+440
      path(c,[[l+15,-18],[r-15,-18],[r-28,0],[l+28,0]],grad(c.createLinearGradient(0,-18,0,0),'#083c32','#237f59','#166648','#0d5137'))
      c.strokeStyle='#71be933f';path(c,[[l+21,-11],[r-21,-11]])
    }
    c.restore()
  }
  for(let [x,y] of pockets){
    const middle=x===W/2,xx=x+(middle?0:x?4:-4),yy=y+(y?5:-5)
    disc(c,xx,yy,middle?32:36,grad(c.createLinearGradient(xx-32,yy-20,xx+24,yy+16),'#593921','#a46b37','#f3cf8f','#ae8241','#764721'))
    disc(c,xx,yy,middle?28:32,'#302118')
    disc(c,xx,yy,middle?25:29,grad(c.createLinearGradient(0,yy-21,0,yy+22),'#050a0c','#0f1412','#181815'))
    c.strokeStyle='#695145';c.lineWidth=1;c.beginPath();c.arc(xx,yy,middle?24:28,.55,PI-.55);c.stroke()
  }
  c.strokeStyle='#d0eab456';c.lineWidth=1.3
  path(c,[[W*.22,0],[W*.22,H]])
  c.beginPath();c.arc(W*.22,H*.5,74,PI/2,PI*1.5);c.stroke()
  disc(c,W*.75,H/2,2.98,'#e4e2c6ae')
  c.font='800 13px Avenir Next, Helvetica Neue, sans-serif';c.fillStyle='#e7ecd729';c.textAlign='center'
  c.fillText('K  E  L  S  E  Y ’ S',W/2,H/2-6)
  c.font='600 9px Avenir Next, Helvetica Neue, sans-serif';c.fillText('L E A M I N G T O N   S P A',W/2,H/2+11)
  return el
}
function draw(g){
  let c=g.context,a=g.white
  c.setTransform(2,0,0,2,0,0)
  c.clearRect(0,0,w,h)
  felt??=table()
  c.drawImage(felt,0,0,w,h)
  c.translate(edge,edge)
  if(!g.moving&&!g.over){
    const p=trace(g)
    c.save();c.beginPath();c.rect(-8,-8,W+16,H+16);c.clip()
    c.lineWidth=1.75;c.strokeStyle='#fff9e8ba'
    c.setLineDash([4,7]);path(c,[[a.x,a.y],[p.x,p.y]])
    c.setLineDash([]);disc(c,p.x,p.y,a.r)
    if(p.hit){
      const b=p.hit,len=distance(b,p)||1,x=(b.x-p.x)/len,y=(b.y-p.y)/len
      const k=g.level===0?345:225
      c.strokeStyle=!b.id||b===g.black&&numReds(g)?'#ff7d72':'#ffd377'
      c.lineWidth=2.35;path(c,[[b.x,b.y],[b.x+x*k,b.y+y*k]])
      for(let j of [36,48])path(c,[[b.x+x*j-y*5,b.y+y*j+x*5],[b.x+x*(j+8),b.y+y*(j+8)],[b.x+x*j+y*5,b.y+y*j-x*5]])
    }
    c.restore()
    c.save()
    c.translate(a.x,a.y);c.rotate(g.angle);c.translate(-20-g.power*.28,0)
    c.shadowColor='#080709ad';c.shadowBlur=10;c.shadowOffsetY=7
    path(c,[[0,3],[-386,6.8],[-386,-6.8],[0,-3]],grad(c.createLinearGradient(0,-5,0,5),'#825130','#dfac67','#ffe0a8','#a66c37'))
    c.shadowColor='transparent'
    c.fillStyle='#221713';c.fillRect(-12,-3.1,7,6.2)
    c.fillStyle='#74b3d3';c.fillRect(-4,-3.4,4,6.8)
    path(c,[[-170,0],[-282,5.6],[-386,6.7],[-386,-6.7],[-282,-5.6]],'#361e17')
    c.fillStyle='#cfb581';c.fillRect(-271,-5.4,3,10.8)
    c.restore()
  }
  for(let b of g.balls){
    if(b.out)continue
    const {x,y,r}=b
    disc(c,x+1,y+3,r*1.58,grad(c.createRadialGradient(x+2,y+3,4,x+2,y+3,r*1.52),'#01130ff2','#0416149a','#00120e00'))
    let colours=b.id===0?['#fffef3','#f4f0d8','#b2b499','#f7e4c6']:b.id===1?
      ['#363c49','#0d131d','#060711','#5e625b']:['#ff5f49','#c82819','#6e1112','#ac3722']
    disc(c,x,y,r,grad(c.createRadialGradient(x-r*.35,y-r*.35,.63,x,y,r),...colours))
    if(b.id===1){
      disc(c,x+1,y+1,r*.53,'#f6edd7')
      c.textAlign='center';c.font='bold 11px Helvetica, sans-serif';c.fillStyle='#0a0c16';c.fillText('8',x+1,y+5)
    }
    c.fillStyle='#ffffffb3';c.beginPath();c.ellipse(x-r*.39,y-r*.56,r*.29,r*.111,-.64,0,PI*2);c.fill()
  }
}
function renderStats(g){
  S.$('baizeFrame').textContent=note[g.level]
  S.$('baizeGoal').textContent=g.won?'Frame won':g.over?'Frame lost':numReds(g)?'Reds left · '+numReds(g):'Pot the black'
  S.$('baizeLeft').textContent=form(g.left,2)
  S.$('baizeBest').textContent=S.jobs.poolBest?.[g.level]||'–'
  S.$('baizeLine').textContent=g.line||' '
  S.$('baizeStrike').textContent=g.over?(g.won?'Next frame':'Try again'):'Take shot'
  S.$('baizeStrike').disabled=g.moving
  S.$('baizeRetry').disabled=g.moving
  for(const b of g.aimButtons)b.disabled=g.moving||g.over
  S.$('baizeBars').value=g.power
  S.$('baizeBars').disabled=g.moving||g.over
  S.$('baizeStrength').textContent=g.power+'%'
}
function update(g,dt){
  if(!g.moving)return
  g.carry+=dt
  while(g.carry>=step&&g.moving){
    advance(g)
    g.carry-=step
  }
  if(g.moving)return
  if(g.won){
    S.jobs.poolWins=wins()+1
    const best=S.jobs.poolBest??=[]
    best[g.level]=min(best[g.level]||Infinity,g.shots)
    S.jobs.poolLevel=max(S.jobs.poolLevel||0,min(g.level+1,2))
    if(rank()===0){
      S.jobs.chalk=1
      g.line='“Any chance you’re going past the Satchwell? I left a case by the books.”   '+(touch()?'After hours':'B')+' · Fran’s favour'
    }
    oldPot?.();S.say('Frame won  ·  '+g.shots+(g.shots===1?' shot':' shots'),2)
    S.save()
  }
  renderStats(g)
}
function hit(g){
  if(g.moving)return
  if(g.over){begin(g.won?(g.level+1)%3:g.level);return}
  g.carry=0;fire(g);renderStats(g)
}
function leave(){
  active=null
  S.ui.close()
}
function target(g){
  if(g.over||g.moving)return
  do g.next=g.next%(g.balls.length-1)+1
  while(g.balls[g.next].out)
  aim(g,g.balls[g.next]);draw(g)
}
function turn(g,angle){
  if(!g.over&&!g.moving){g.angle+=angle;draw(g)}
}
function power(g,n){
  if(!g.over&&!g.moving){g.power=min(100,max(12,round(n)));renderStats(g);draw(g)}
}
function begin(level=S.jobs.poolLevel||0){
  const g=active=rack(level)
  S.ui.panel('pool',`<div id="baize">
    <header><div><small>Kelsey’s &nbsp; / &nbsp; Leamington Spa</small><h1 id="baizeFrame"></h1></div>
    <div id="baizeGoal"></div>
    <div class="baizeCount"><small>Shots left</small><strong id="baizeLeft"></strong></div>
    <div class="baizeCount"><small>Best</small><strong id="baizeBest"></strong></div></header>
    <canvas id="baizeTable" width="${w*2}" height="${h*2}" aria-label="A pool table with six pockets"></canvas>
    <div id="baizeDeck"><div class="baizePower"><small>Power &nbsp; <b id="baizeStrength"></b></small><input type="range" id="baizeBars" aria-label="Shot power" min="12" max="100"></div>
      <div id="baizeAim">
        <small>Drag to aim · Fine tune</small>
        <button aria-label="Nudge aim anticlockwise">↶</button>
        <button>Target</button>
        <button aria-label="Nudge aim clockwise">↷</button>
      </div>
      <button id="baizeStrike"></button><button id="baizeRetry">Re-rack</button><button id="baizeExit">Leave</button>
    </div>
    <p id="baizeLine" aria-live="polite"></p>
    <footer><span>Mouse or ← → &nbsp; Aim</span><span>Shift &nbsp; Fine</span><span>Q &nbsp; Target</span><span>↑ ↓ &nbsp; Power</span><span>Space &nbsp; Shoot</span><span>Esc &nbsp; Leave</span></footer>
  </div>`)
  const el=S.$('baizeTable')
  g.context=el.getContext('2d')
  const pad=S.$('baizeAim')
  g.aimButtons=pad.querySelectorAll('button')
  const [anticlockwise,next,clockwise]=g.aimButtons
  anticlockwise.onclick=()=>turn(g,-.0015)
  next.onclick=()=>target(g)
  clockwise.onclick=()=>turn(g,.0015)
  function point(e){
    if(g.moving||g.over)return
    const bounds=el.getBoundingClientRect()
    const p={x:(e.clientX-bounds.left)*w/bounds.width-edge,y:(e.clientY-bounds.top)*h/bounds.height-edge}
    if(distance(p,g.white)>1)aim(g,p)
    draw(g)
  }
  // A fingertip obscures both the sight line and the ball. Let the player
  // lift it to see the preview before committing the stroke.
  let finger=null
  el.onpointerdown=e=>{
    if(e.button!==0||g.over||g.moving||finger!==null)return
    if(e.pointerType==='touch'||touch()){
      finger=e.pointerId
      if(e.isTrusted)el.setPointerCapture(finger)
      point(e)
    }else{point(e);hit(g)}
  }
  el.onpointermove=e=>{
    if(finger!==null?e.pointerId===finger:e.pointerType!=='touch')point(e)
  }
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
    if(e.pointerId===finger)finger=null
  }
  S.$('baizeStrike').onclick=()=>hit(g)
  S.$('baizeExit').onclick=leave
  S.$('baizeRetry').onclick=()=>begin(level)
  S.$('baizeBars').oninput=e=>power(g,Number(e.target.value))
  draw(g);renderStats(g)
  let previous=performance.now()
  function animate(t){
    if(active!==g||S.panel!=='pool')return
    let dt=min(.07,max(0,(t-previous)/1000));previous=t
    if(g.moving){update(g,dt);draw(g)}
    requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)
}
function key(e){
  const k=e.code
  if(S.panel==='activities'&&k==='KeyB'){if(!e.repeat)S.ui.close();return true}
  if(S.panel!=='pool'||!active)return false
  if(k==='Tab')return true
  if(k==='Enter'&&e.target?.tagName==='BUTTON')return true
  e.preventDefault()
  const g=active
  if(k==='Escape'||k==='KeyB'){if(!e.repeat)leave()}
  if(k==='Space'||k==='Enter'){if(!e.repeat)hit(g)}
  if(k==='KeyQ'&&!e.repeat)target(g)
  if(k==='KeyR'&&!e.repeat&&!g.moving)begin(g.level)
  const rate=e.shiftKey?.00045:e.repeat?.045:.003
  if(k==='ArrowLeft'||k==='KeyA')turn(g,-rate)
  if(k==='ArrowRight'||k==='KeyD')turn(g,rate)
  if(k==='ArrowUp'||k==='KeyW')power(g,g.power+(e.shiftKey?1:5))
  if(k==='ArrowDown'||k==='KeyS')power(g,g.power-(e.shiftKey?1:5))
  return true
}
S.activities={key,open:guide}
// Exercise the real venue actions and keyboard path at a reproducible
// frame rate. This hook exists only on the isolated test page.
if(S.test)S.activities.check=()=>{
  const pass=[]
  const assert=(test,name)=>{if(!test)throw Error('Pool check failed: '+name);pass.push(name)}
  function press(code){
    document.dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true}))
    document.dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}))
  }
  function button(name){
    const b=[...document.querySelectorAll('#sheet button')].find(o=>o.textContent.includes(name))
    if(!b)throw Error('No activity button '+name)
    b.click()
  }
  function at(name,index){
    const g=rooms.gates.filter(o=>o.room.name===name)[index]
    S.warp(rooms.worldPoint(g,0,-1.9),g.yaw+PI)
    S.update(1/60);press('KeyE')
    S.keys.add('KeyW')
    for(let i=0;i<71;i++)S.update(1/60)
    S.keys.clear()
    S.render()
    assert(S.room===room(name)&&S.spot===(name===pub?cue:books),name)
    press('KeyF')
  }
  function run(){
    press('Space')
    for(let j=0;j<500&&active.moving;j++)update(active,1/60)
    if(active.moving)throw Error('The balls did not stop')
    draw(active)
  }
  press('KeyB')
  assert(S.panel==='activities','B guide')
  if(S.query.get('pool')==='guide'){document.body.dataset.result=pass.join(' / ');return}
  button('Pool');button('Route')
  assert(S.goal===find(pub),'route')
  at(pub,0);button('Play pool')
  assert(S.panel==='pool','take cue')
  press('ArrowDown');assert(active.power===53,'adjust power');press('ArrowUp')
  for(let i=0;i<4;i++)press('ArrowLeft')
  run()
  assert(active.won&&wins()===1&&rank()===1,'black in one')
  // Targets chosen by angle at the felt, all contact and pocket
  // outcomes resolved by the unmodified fixed-step integrator.
  for(const shots of [[[-.4731138899,58],[2.7193892797,58]],
    [[-1.0045810464,58],[.9217539677,68],[.088302753,78],[2.640803028,58]]]){
    button('Next frame')
    for(let [angle,strength] of shots){
      const e=S.$('baizeTable'),rect=e.getBoundingClientRect(),a=active.white
      e.dispatchEvent(new PointerEvent('pointermove',{clientX:rect.left+rect.width*(edge+a.x+cos(angle)*95)/w,clientY:rect.top+rect.height*(edge+a.y+sin(angle)*95)/h}))
      const slider=S.$('baizeBars');slider.value=strength;slider.dispatchEvent(new Event('input'))
      run()
    }
    assert(active.won&&active.shots===shots.length,'clearance in '+shots.length)
  }
  press('Escape');assert(!S.panel,'leave table')
  at(spoons,1);button('Take it back')
  assert(rank()===2&&S.goal===find(pub),'case')
  at(pub,0);button('Hand it over');button('good luck')
  assert(rank()===3&&S.jobs.lucky,'Fran')
  press('KeyF');button('Play pool')
  assert(active.left===11,'extra shot')
  document.body.dataset.result=pass.join(' / ')
}
})()
