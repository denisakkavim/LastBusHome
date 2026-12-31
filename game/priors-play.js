// A found print, a second pad and a ten-minute detour in the Priors.
// Keep story scenes, fare requests and delivery prompts ahead of the booth.
;(()=>{
'use strict'
const S=game,A=atlas.priors
if(!A)return
const {PI,sin,cos,hypot,abs}=Math,H=PI/2
const {push:T,pop:P,box:B,cyl:C}=G
const {print,camera,counter}=A.spots
print.name='ID photos · Royal Priors'
camera.name='GAME · Upper Mall'
counter.name='Wilko · Lower Mall'
const phase=()=>S.jobs.priors||0
const open=()=>S.hour>=9&&S.hour<18
const next=()=>[print,camera,counter][phase()]
const subtitle='ROYAL PRIORS  /  '
const keep=['Keep walking']
function spot(){
  if(S.menu||S.room||S.episode||S.focus()!==S.p||S.nearDoor||S.jobs.run||S.hire?.trip||S.story.here())return
  const p=S.p
  if(!A.inside(p.x,p.z))return
  for(const q of [print,camera,counter]){
    if(world.dist(p,q)>(q===print?2.729:2.352)||!world.walkable(p,q))continue
    if(q===print?p.x< -40.441:q===camera?p.x> -42.7||p.y<3.8:p.x< -26.23)continue
    return q
  }
  if(S.near?.name==='Royal Priors')return S.near
}
function guide(){
  const n=next()
  if(n){
    S.navigate(n)
    S.say(['Find the red booth, south of the bridge','Take the steps up, then turn left twice','Downstairs, opposite the steps'][phase()],4)
  }
}
function step(i){
  S.jobs.priors=i
  if(i===3){
    if(S.goal?.name===counter.name)S.navigate(S.story.dest())
  }else guide()
  S.save?.()
}
function card(where,title,text,actions){
  S.ui.card('souvenir',subtitle+where,title,text,actions)
}
// Four different exposures. A tiny original two-colour drawing for the strip.
function strip(){
  function head(x,age,i){
    const dir=age?1:-1
    const hair=age?'#938e86':'#474340'
    return '<g transform="translate('+x+' 30) rotate('+(i*i*dir*1.362-2)+')">'+
      '<path fill="'+hair+'" d="M-13 15Q-18-8-11-14Q-1-22 10-15Q16-10 14 14Z"/>'+
      '<path fill="#e2c7ac" d="M-10-4Q-10-13-3-12Q2-5 10-6V2Q7 12 0 12Q-9 11-10 2Z"/>'+
      '<path d="M-6-1q2 '+(i>1?2:-2)+' 4 0M2-1q2 '+(i>1?2:-2)+' 4 0M-3 6q3 '+(i===0?0:i*1.7)+' 6 0" stroke="#4d4540" fill="none" stroke-width="1.3" stroke-linecap="round"/>'+
      (age?'<g stroke="#473e38" stroke-width=".92" fill="none"><circle cx="-4.9" cy="0" r="4"/><circle cx="4.9" cy="0" r="4"/></g>':'')+
      '<path fill="'+(age?'#544648':'#68676b')+'" d="M-20 37Q-21 13-8 10Q0 20 8 10Q21 13 20 37Z"/>'+
      '<path fill="#b3aba0" d="M-10 10L-5 8 1 15 5 8 10 10 0 26Z"/></g>'
  }
  const row=Array.from({length:4},(_,i)=>'<svg x="'+(4+71*i)+'" y="4" width="68" height="64" viewBox="0 0 68 64"><rect width="68" height="64" fill="'+['#b7afa5','#aba59d','#c1bab1','#bbb1a3'][i]+'"/>'+head(17+i,true,i)+head(51-i,false,i)+'</svg>').join('')
  return '<svg role="img" aria-label="Four small photographs of the same two women. They start laughing in the third." viewBox="0 0 289 72" style="display:block;width:18em;max-width:94%;margin:.45em 0;background:#fffaf0;transform:rotate(-1.1deg)">'+row+'</svg>'
}
// The second-hand pad on display upstairs. A short, untimed challenge
// keeps keyboard shortcuts, arrows and the mouse on the ordinary card UI.
function pad(){
  const rand=G.rand(1053+Math.floor(113*S.time))
  const glyph=['←','↑','↓','→'],name=['Left','Up','Down','Right']
  const show=seq=>'<strong style="font-size:1.42em;letter-spacing:.22em;color:#ffd172">'+seq.map(k=>glyph[k]).join('')+'</strong>'
  function level(n){
    const seq=Array.from({length:2*n+1},()=>Math.floor(rand()*4))
    function input(i){
      card('PAD CHECK   /   '+n+' OF 3','Play it backwards','<p>Last button first. Press 1–4 or choose a direction.</p><p>'+show(seq.slice(seq.length-i).reverse())+' &nbsp; '+i+' / '+seq.length+'</p>',name.map((label,k)=>[glyph[k]+'   '+label,()=>{
        if(k!==seq[seq.length-1-i])return card('SECOND HAND','Missed one','<p>The original pattern was</p><p>'+show(seq)+'</p><p>Start at the right-hand end this time.</p>',[['Try another set',()=>level(n)],keep])
        if(i+1<seq.length)return input(i+1)
        if(n<3)return level(n+1)
        card('GAME  /  UPPER MALL','Both pads work','<p>“If anyone asks, you were helping me check the stock.”</p><p>Three sets. Fifteen presses in reverse order.</p>',[['Try again',pad],keep])
      }]))
    }
    card('GAME  /  UPPER MALL','Check the pink pad','<p>Memorise these directions.</p><p>'+show(seq)+'</p><p>Cover the screen and enter them in reverse order. You can take as long as you like.</p>',[['Cover the screen',()=>input(0)],keep])
  }
  level(1)
}
function tell(q){
  const part=phase(),n=next()
  if(q===camera&&(part===0||part===3))return pad()
  if(q===print){
    if(!part){
      S.audio?.pulse(630,101,.14,.064,'noise')
      S.audio?.pulse(123,159,.359,.036,'sawtooth',.084)
      return card('PHOTO BOOTH','Try to look serious',strip()+
        '<p>In the slot, a strip of someone else’s photos. Same nose, thirty years apart.</p><p>Stuck to the back is a receipt from GAME upstairs. One second-hand controller, in pink.</p>',
        [['Ask upstairs',()=>step(1)],['Leave the strip']])
    }
    if(part===3)return card('PHOTO BOOTH','No change given','<p>Just the warning about having your fringe in your eyes. The slot is empty.</p>',[keep])
  }
  if(q===n&&!open()){
    return card('AFTER HOURS','Back at nine','<p>There’s a light on above the returns desk. The shutters on the tills are down.</p>',
      [['Come back at nine',()=>{S.hour=9.08;S.update(.001);S.render();tell(q)}],keep])
  }
  if(part===1&&q===camera)return card('GAME  /  UPPER MALL','Player two',
    '<p>“Did you sell a pink controller to either of these two?”</p><p>“Both of them. Mum came in first. Then her daughter came in to buy her exactly the same one.”</p><p>He shows you the returns slip. “Said they were going down to Wilko for a couple of frames.”</p>',
    [['Look downstairs',()=>step(2)],keep])
  if(part===2&&q===counter)return card('WILKO  /  LOWER MALL','Two frames',strip()+
    '<p>They’ve got a little silver frame each. One’s going home to Leeds. One’s going in a room in South Leam.</p><p>“I left her my old console. Now she rings up on a Sunday to tell me I’m rubbish.”</p><p>“Well, you are.”</p>',
    [['Give them the strip',()=>{step(3);card('TWO FRAMES','One for each of them',
      '<p>They try to tear the strip across the middle. It goes a bit wonky and the woman at the till lends them her scissors.</p><p>They take two pictures each. One serious. One laughing.</p>',[['Back to the shops']])}],keep])
  if(n)return card('DIRECTORY','Two frames',
    [ '<p>From the big fan window on the Parade, turn right at the bridge. The red photo booth is beside Topman.</p>',
      '<p>The receipt is from GAME. Find the yellow-edged steps opposite Wilko. Turn left on the landing and walk back along the balcony.</p>',
      '<p>The two women were looking for frames in Wilko. Red sign across from the bottom of the steps.</p>' ][part],
    [['Mark '+n.name,guide],keep])
  return card('DIRECTORY','Royal Priors',
    '<p>Warwick Street is through the passage under the clock. Both arcades go to the Parade. Satchwell Court leads to Regent Street.</p><p>The woman at the till had the scissors back before they got as far as the escalator.</p>',[keep])
}
const interact=S.story.interact,paint=S.story.paint,draw=S.story.draw
S.story.interact=()=>{
  const q=spot()
  return q?tell(q):interact()
}
S.story.paint=()=>{
  paint()
  const q=spot()
  if(!q)return
  const label=q===print?(phase()?'Photo booth':'Check the photo slot'):q===camera?(phase()===1?'Show the photos':phase()===2?'Photo strip':'Try the demo'):q===counter?(phase()===2?'Find the two women':'Wilko · Lower Mall'):'Royal Priors · Directory'
  S.$('prompt').innerHTML='<b>F</b> &nbsp; '+label
}
function clock(){
  T(-34.5,5.92,-375.847,PI)
  for(const [angle,len,w] of [[S.hour*PI/6,.327,.058],[S.hour*2*PI,.498,.04]]){
    B(-len*.5*sin(angle),len*.5*cos(angle),-.399,w,len,.039,0x293537,'metal',0,0,angle)
  }
  C(0,0,-.449,.097,.058,.097,0x9b7242,'metal',0,H)
  P()
}
function person(x,y,z,yaw,seed,speed=0){
  const p=S.focus()
  const d=hypot(x-p.x,z-p.z)
  if(d>51||d<.65&&abs((p.y||0)-y)<1.3||hypot(S.view.x-x,S.view.z-z)<.72)return
  cast.person({x,z,y,yaw,seed,phase:S.time*3.57+seed,speed,rest:speed?0:1,social:!speed,queue:!speed},d<14?0:1)
}
S.story.draw=()=>{
  draw()
  const p=S.focus()
  if(p.x< -103||p.x>38||p.z< -434||p.z> -272)return
  clock()
  if(phase()===0){
    B(-40.182,.654,-343.882,.027,.199,.134,0xffe8ca)
    for(let j=0;j<3;j++)B(-40.164,.599+j*.049,-343.882,.016,.039,.081,0x4c5053)
  }
  if(!open())return
  person(-46.845,A.deck,-365.692,H+.274,283)
  person(-22.148,.041,-363.717,-H-.3,424)
  if(phase()===2){
    person(-23.85,.04,-360.376,.308,913)
    person(-24.61,.04,-360.674,.775,244)
  }
  const minute=S.time%49
  for(const [i,x,z,len,seed] of [[0,-31.323,-373.52,15.32,1921],[18,-33.95,-368.59,25.128,1834],[33,-40.77,-373.847,12.47,629]]){
    const t=(minute+i)%49,k=t>24.5?49-t:t,advance=k*.99,y=x< -39?A.deck:.044
    const stop=advance>=len
    person(x,y,z+Math.min(len,advance),stop?H:t>24.5?0:PI,seed,stop?0:.99)
  }
}
})()
