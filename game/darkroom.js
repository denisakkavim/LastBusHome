/* Last Bus Home · contact prints. The shutter is serviced on the next
   render, before the browser is allowed to discard the WebGL back buffer. */
(() => {
'use strict'
const S=game, {$}=S, screen=$('screen')
const {sin,cos,tan,abs,min,max,PI,round}=Math
const keyName='millweir:lastbus:prints:1'+(S.test?':checks':window.previewBuild?':preview':'')
const count=12, cap=165000
const stocks=[
  ['Daylight 100','none'],
  ['Ember 200','sepia(.26) saturate(1.18) contrast(1.07)'],
  ['Slate 400','grayscale(1) contrast(1.16)'],
  ['Mist 800','saturate(.76) contrast(.88) brightness(1.08)']
]
// The six captions are Jo's. Map pins stand on the pavement. In Broadgate
// we need the actual statue and on the Parade we need the actual car.
const briefs=[
  ['Pixo','Red Pixo','Centre the car from outside','Mum said to get something we could sleep in. She meant a flat.'],
  ["Vialli's","Vialli’s",'Inside the takeaway','We always cut the pizza in seven. Nobody could remember when the eighth one stopped coming.'],
  ['Sherbourne','Sherbourne','Inside the flat','That was your washing up on the draining board. I’d know that chipped mug anywhere.'],
  ['The Oculus','The Oculus','Inside the building','Two seats by the aisle, Tuesday at nine. I put my coat on yours till reading week.'],
  ['Lady Godiva','Lady Godiva','Centre the statue in Broadgate','You said to meet you by the horse. I was forty minutes early for once.'],
  ['Cathedral ruins','Cathedral ruins','Inside the ruins','When you asked if I still had your mug I said yes. It was in the boot, wrapped in a tea towel.']
]
const statue=atlas.buildings.find(b=>b.type==='godiva')
const number=n=>String(n).padStart(2,'0')
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const set=(id,value)=>{const text=String(value);if($(id).textContent!==text)$(id).textContent=text}
const hint=(k,label)=>'<span><kbd>'+k+'</kbd>'+label+'</span>'
const action=(code,k,label)=>'<button data-key="'+code+'">'+hint(k,label)+'</button>'
const meter=()=>number(roll.length)+' / '+count
const touch=()=>!!S.touch?.active
const albumHint=()=>touch()?'Open Album':'X'
const scale=a=>cos(a)+abs(sin(a))*max(innerWidth/innerHeight,innerHeight/innerWidth)
const findID=i=>roll.findIndex(p=>p.subject===briefs[i][0])
const missing=()=>briefs.findIndex((_,i)=>findID(i)<0)
const target=i=>i===0?world.parked[0]:atlas.pois.find(o=>o.name===briefs[i][0])
let roll,volatile=false,current=0,confirming=false,fromCamera=false,large=false
let finder,restore,framing,letter=false,pending=false,until=0,tilt=0,film=0,fov=56
function read(){
  try{
    const data=JSON.parse(localStorage.getItem(keyName)||'[]')
    if(!Array.isArray(data)||data.length>count||data.some(p=>!p||typeof p.img!=='string'||
       p.img.length>cap||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(p.img)||
       !['place','time','setting'].every(k=>typeof p[k]==='string'&&p[k].length<160)))throw Error()
    roll=data
  }catch{roll=[];volatile=true}
}
function write(){
  if(!volatile)try{localStorage.setItem(keyName,JSON.stringify(roll))}catch{volatile=true}
}
function status(text,duration=2.4){
  until=S.time+duration
  set('film-message',text)
}
// Keep the whole scene available for framing. Only an explicit shutter tap
// can expose a frame, even if a swipe is cancelled by a second finger.
function mountControls(){
  const bar=document.createElement('div')
  bar.id='film-controls'
  bar.innerHTML='<div id="film-adjust" hidden>'+
    '<button data-film="Minus" aria-label="Zoom out">−</button>'+
    '<button data-film="Equal" aria-label="Zoom in">+</button>'+
    '<button data-film="KeyQ" aria-label="Tilt left">↺</button>'+
    '<button data-film="KeyE" aria-label="Tilt right">↻</button>'+
    '<button data-film="KeyV">View</button><button data-film="Digit0">Reset</button></div>'+
    '<div><button data-film="KeyC">Close</button><button data-film="KeyX">Album</button>'+
    '<button data-film="Enter" aria-label="Take photo"></button>'+
    '<button data-film="KeyF" aria-label="Change film">Film</button>'+
    '<button aria-expanded="false" aria-controls="film-adjust">Adjust</button></div>'
  bar.onclick=e=>{
    const b=e.target.closest('button')
    if(!b||!S.photo)return
    const code=b.dataset.film
    if(!code){
      const controls=$('film-adjust')
      controls.hidden=!controls.hidden
      b.setAttribute('aria-expanded',String(!controls.hidden))
      return
    }
    S.audio?.unlock()
    const input=new KeyboardEvent('keydown',{code,cancelable:true})
    if(code==='KeyV')S.key(input,true)
    else key(input)
  }
  finder.append(bar)
}
function open(frame){
  if(S.menu||S.panel||S.photo)return
  if(!roll)read()
  S.audio?.unlock()
  S.keys.clear()
  restore={hidden:$('hud').hidden,first:S.first,pitch:S.pitch,room:S.room,focus:S.focus(),
    transform:screen.style.transform,filter:screen.style.filter,look:S.look}
  if(frame)Object.assign(S,frame)
  else if(S.focus()===S.p){S.first=true;S.pitch=-.065}
  S.contact?.cancel();S.photo=true;$('hud').hidden=true
  finder=document.createElement('div');finder.id='viewfinder'
  finder.innerHTML='<header><b><i></i><span id="film-place"></span></b><span id="film-info"></span></header>'+
    '<div id="film-grid"><i></i><i></i><i></i><i></i></div><div id="film-focus"></div>'+
    '<div id="film-message" role="status"></div><aside id="film-tag"></aside>'+
    '<footer>'+hint('↵','Shutter')+hint('±','Zoom')+hint('Q E','Tilt')+hint('F','Film')+
    hint('V','View')+hint('0','Reset')+hint('X','Album')+hint('C','Close')+'</footer>'
  mountControls()
  document.body.append(finder)
  status(volatile?'Storage unavailable · this session only':roll.length===count?
    'Full roll · '+albumHint()+' to review your prints':touch()?'Swipe to frame · tap the shutter':'Move to frame · click or press Enter to shoot')
  S.look=2
}
function close(){
  if(!S.photo)return
  S.keys.clear()
  $('hud').hidden=restore.hidden
  if(restore.focus===S.focus()&&restore.room===S.room){
    S.first=restore.first;S.pitch=restore.pitch;S.look=restore.look
  }
  screen.style.transform=restore.transform;screen.style.filter=restore.filter
  S.photo=false;pending=false;finder.remove();finder=null;S.redraw=true
}
function view(v){
  if(!S.photo)return
  if(restore.focus!==S.focus()||restore.room!==S.room){
    restore={...restore,first:restore.focus===S.focus()?restore.first:S.first,pitch:S.pitch,look:0,room:S.room,focus:S.focus()}
  }
  S.look=2
  v.fov=fov*PI/180
}
function centered(point,height){
  const v=S.view
  if(!point||world.dist(point,v)>36)return false
  const x=point.x-v.x,y=height-v.y,z=point.z-v.z
  const along=x*sin(v.yaw)-z*cos(v.yaw)
  const d=along*cos(v.pitch)+y*sin(v.pitch)
  if(d<1.35)return false
  const a=tilt*PI/180,k=scale(a)/tan(v.fov/2)/d
  const u=x*cos(v.yaw)+z*sin(v.yaw),t=along*sin(v.pitch)-y*cos(v.pitch)
  return abs(u*cos(a)-t*sin(a))*k<.61*v.w/v.h&&abs(u*sin(a)+t*cos(a))*k<.63
}
function subject(){
  if(S.room)return briefs.findIndex(row=>row[0]===S.room.name)
  if(S.car!==world.parked[0]&&centered(world.parked[0],.85))return 0
  if(centered(statue,2.5))return 4
  return -1
}
function paint(){
  if(!S.photo)return
  if(S.panel||S.menu)return close()
  const a=tilt*PI/180,transform=tilt?'rotate('+tilt+'deg) scale('+scale(a)+')':'none'
  if(finder.preview!==transform||finder.stock!==film){
    screen.style.transform=transform;screen.style.filter=stocks[film][1]
    finder.preview=transform;finder.stock=film
  }
  if(until<S.time)set('film-message','')
  const i=subject(),at=S.focus(),place=i>=0?briefs[i][1]:
    S.room?.name||S.near?.name||world.nearestRoad(at.x,at.z)?.road?.road.name||S.area(at)
  set('film-place',place)
  if(pending){pending=false;shoot(i,place,a)}
  finder.classList.toggle('locked',i>=0)
  set('film-info',stocks[film][0]+'   /   '+fov+'°   /   '+(tilt>0?'+':'')+tilt+'°   /   '+meter())
  const next=missing()
  set('film-tag',i>=0?(findID(i)<0?'In frame  ·  ':'Printed  ·  ')+briefs[i][1]:
    next<0?'Six pictures  ·  complete':'Next  ·  '+briefs[next][1]+'  /  '+briefs[next][2])
}
// A single readback when the shutter fires. Apply the same grades as the
// preview in sRGB, including on WebKit versions without Canvas2D.filter.
function develop(ctx,w,h){
  if(!film)return
  const pixels=ctx.getImageData(0,0,w,h),p=pixels.data
  for(let n=0;n<p.length;n+=4){
    let r=p[n],g=p[n+1],b=p[n+2]
    if(film===1){
      const rr=min(255,.74*r+.26*(.393*r+.769*g+.189*b))
      const gg=min(255,.74*g+.26*(.349*r+.686*g+.168*b))
      const bb=min(255,.74*b+.26*(.272*r+.534*g+.131*b))
      const l=.213*rr+.715*gg+.072*bb
      r=1.07*(1.18*rr-.18*l)-8.925
      g=1.07*(1.18*gg-.18*l)-8.925
      b=1.07*(1.18*bb-.18*l)-8.925
    }else if(film===2){
      r=g=b=1.16*(.2126*r+.7152*g+.0722*b)-20.4
    }else{
      const l=.24*(.213*r+.715*g+.072*b)
      r=1.08*(.88*(.76*r+l)+15.3)
      g=1.08*(.88*(.76*g+l)+15.3)
      b=1.08*(.88*(.76*b+l)+15.3)
    }
    p[n]=r;p[n+1]=g;p[n+2]=b
  }
  ctx.putImageData(pixels,0,0)
}
function print(a){
  const sheet=document.createElement('canvas')
  const limit=min(1,1200/max(screen.width,screen.height))
  const w=sheet.width=max(1,round(screen.width*limit)),h=sheet.height=max(1,round(screen.height*limit))
  const ctx=sheet.getContext('2d',{alpha:false,willReadFrequently:true})
  ctx.translate(w/2,h/2);ctx.rotate(a);ctx.scale(scale(a),scale(a))
  ctx.drawImage(screen,-w/2,-h/2,w,h)
  develop(ctx,w,h)
  return jpeg(sheet)
}
function jpeg(sheet,burst=false){
  const ctx=sheet.getContext('2d')
  ctx.resetTransform()
  // The three small timecodes on the pond strip suffer when resampled.
  // Try the same footprint at a lower JPEG quality before reducing it.
  const grades=burst?[.85,.73,.59,.48,.64,.61]:[.85,.73,.66,.61]
  for(let j=0;j<grades.length;j++){
    const img=sheet.toDataURL('image/jpeg',grades[j])
    if(!img.startsWith('data:image/jpeg;base64,'))throw Error()
    if(img.length<=cap)return img
    if(j>=(burst?3:1)&&j+1<grades.length){
      const small=document.createElement('canvas')
      small.width=round(sheet.width*.69);small.height=round(sheet.height*.69)
      small.getContext('2d').drawImage(sheet,0,0,small.width,small.height)
      sheet.width=small.width;sheet.height=small.height;ctx.drawImage(small,0,0)
    }
  }
  throw Error()
}
function shoot(i,place,a){
  if(roll.length>=count)return status('Full roll · '+albumHint()+' to review and remove a print')
  let img
  try{img=print(a)}catch{return status('No picture · try another view')}
  const fresh=i>=0&&findID(i)<0
  roll.push({img,place,district:S.area(S.gate||S.focus()),time:S.ui.time(),setting:stocks[film][0]+' · '+fov+'°',
    subject:briefs[i]?.[0]})
  write()
  S.audio?.pulse(2900,1,.055,.28,'noise')
  S.audio?.pulse(750,1,.066,.18,'noise',.062)
  finder.animate?.([{backgroundColor:'#fffbdb9c'},{backgroundColor:'transparent'}],{duration:175})
  status(volatile?'Session only · storage unavailable':fresh&&missing()<0?
    'All six · '+albumHint()+' to see how it ends':'Print '+number(roll.length)+'  /  '+place+'   ·   '+albumHint()+' to view')
}
function album(print){
  if(S.menu||S.episode||S.panel&&S.panel!=='activities')return
  if(!roll)read()
  fromCamera=S.photo===true
  framing=fromCamera?{first:S.first,pitch:S.pitch}:null
  close()
  S.ui.panel('album','')
  current=roll.includes(print)?roll.indexOf(print):max(0,roll.length-1)
  letter=confirming=large=false
  show()
}
function unfold(){
  const sheet=$('sheet')
  const photos=briefs.map(([,label],i)=>{
    const p=roll[findID(i)]
    return '<figure><img alt="" src="'+p.img+'"><figcaption>'+label+' <time>'+escape(p.time)+'</time></figcaption></figure>'
  }).join('')
  sheet.innerHTML='<div id="darkroom" class="unfold"><main><div class="souvenirs">'+photos+
    '</div><section class="letter"><h2>Rae,</h2>'+
    '<p>When we moved into Leam I found the pizza lid at the bottom of the box marked IMPORTANT – BANK. All eight names round the edge in biro. That must have been the night we agreed to save your slice till you got off shift.</p>'+
    '<p>Immy said to send you some pictures of us all together. These are the best I could do. Every time I try to get us all together, you’re missing.</p>'+
    '<p>Sunday at mine, half seven. I’ll pick you up from the station. If I’m standing at the barrier with a brolly, we’re walking.</p>'+
    '<p>Eight slices this time.</p><strong>Love, Jo</strong></section></main>'+
    '<footer>'+action('Escape','Esc','Fold away')+'</footer></div>'
  $('darkroom').querySelector('button').onclick=()=>browse('Escape')
}
function show(){
  if(letter)return unfold()
  const p=roll[current],next=missing()
  const done=briefs.filter((_,i)=>findID(i)>=0).length
  const i=p?briefs.findIndex(row=>row[0]===p.subject):-1
  const sheet=$('sheet')
  const thumb=roll.map((p,j)=>'<button data-index="'+j+'" aria-label="View print '+number(j+1)+
    '" aria-current="'+(j===current)+'"><img alt="" src="'+p.img+'"></button>').join('')
  const sections=briefs.map(([name,label,hint],i)=>{
    const id=findID(i),canRoute=!S.room&&!S.jobs.run
    return '<button data-brief="'+i+'" '+(id<0&&!canRoute?'disabled':'')+'>'+
      '<b>'+ (id<0?number(i+1):'✓')+'</b><span>'+label+'<small>'+hint+'</small></span><i>'+
      (id>=0?'View':canRoute?'Route':'')+'</i></button>'
  }).join('')
  const picture=p?'<button class="print" data-key="Enter"><img alt="'+escape(p.place)+'" src="'+p.img+
    '"><span><b>'+escape(p.place)+'</b><small>'+escape(p.setting)+'  /  '+escape(p.time)+'  ·  OCT 18</small></span></button>':
    '<button class="first-shot" data-key="KeyC"><b>01</b><strong>Room for twelve.</strong>'+
    '<span>Take any pictures you like. Find the six on the list to piece together Jo’s note.</span>'+hint('C','Pick up camera')+'</button>'
  const keys=(p?action('ArrowLeft','←','Previous')+action('ArrowRight','→','Next')+
    action('Enter','↵',large?'Contact sheet':'Enlarge')+(S.postcard?action('KeyP','P','Postcard'):'')+action('Delete','⌫','Remove'):'')+
    (next>=0&&!S.room&&!S.jobs.run?action('KeyG','G','Route to next'):'')+
    action('KeyC','C','Camera')+action('Escape','Esc',fromCamera?'Back':'Close')
  const message=confirming?'<strong>Remove print '+number(current+1)+'?</strong>'+
    action('Enter','↵','Remove')+action('Escape','Esc','Keep') : keys
  sheet.innerHTML='<div id="darkroom" class="'+(large?'enlarge':'')+'">'+
    '<header><h1>Contact sheet</h1><span>'+ (volatile?'SESSION ONLY · ':'')+'JO   /   OCTOBER 2018   /   '+meter()+'</span></header>'+
    '<main><article>'+picture+'</article><aside><h2>The eighth slice <em>'+done+' / 6</em></h2>'+
    '<p>Six photographs for someone who left.</p><nav>'+sections+'</nav>'+
    '<blockquote>'+(i>=0?'“'+briefs[i][3]+'”':S.room?'Step outside for directions.':S.jobs.run?
    'Finish the delivery for directions.':'Take a picture at each stop. Keep the prints together.')+'</blockquote>'+
    (next<0?'<p class="ending">'+action('KeyN','N','Read Jo’s letter')+'</p>':'')+'</aside></main>'+
    '<div class="negatives">'+thumb+'</div><footer>'+message+'</footer></div>'
  if(touch()&&!large&&p){
    const tray=sheet.querySelector('.negatives')
    if(tray.scrollWidth>tray.clientWidth){
      const active=tray.querySelector('[aria-current=true]').getBoundingClientRect()
      tray.scrollLeft=active.left-tray.getBoundingClientRect().left+(active.width-tray.clientWidth)/2
    }
  }
  $('darkroom').onclick=e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return
    if(confirming&&!b.closest('footer'))return
    if(b.dataset.key)browse(b.dataset.key)
    else if(!confirming){
      if(b.dataset.index!=null){current=+b.dataset.index;show()}
      if(b.dataset.brief!=null){
        const j=+b.dataset.brief,id=findID(j)
        if(id>=0){current=id;show()}else route(j)
      }
    }
  }
}
function route(i){
  if(i<0||S.room||S.jobs.run)return
  const q=target(i);if(!q)return
  S.ui.close()
  S.navigate(q);S.say('Photograph  ·  '+briefs[i][1]+'  /  '+briefs[i][2],4)
}
function browse(k){
  if(letter){
    if(['Escape','KeyN','Enter','NumpadEnter','Space'].includes(k)){letter=false;show()}
    return
  }
  if(confirming){
    if(k==='Escape')confirming=false
    else if(k==='Enter'||k==='NumpadEnter'){
      roll.splice(current,1);write();current=max(0,min(current,roll.length-1))
      confirming=large=false
    }else return
    return show()
  }
  if(k==='Escape'&&large){large=false;return show()}
  if(['KeyC','KeyX','Escape'].includes(k)){
    S.ui.close()
    if(fromCamera||k==='KeyC')open(framing)
    return
  }
  if(k==='KeyG')return route(missing())
  if(k==='KeyN'&&missing()<0){letter=true;return show()}
  if(!roll.length){
    if(k==='Enter'||k==='Space')browse('KeyC')
    return
  }
  if(k==='KeyP'&&S.postcard)return S.postcard.open(roll[current],current,show)
  if(k==='Backspace'||k==='Delete')confirming=true
  else if(k==='ArrowLeft'||k==='KeyA')current=(current+roll.length-1)%roll.length
  else if(k==='ArrowRight'||k==='KeyD')current=(current+1)%roll.length
  else if(k==='Enter'||k==='NumpadEnter'||k==='Space')large=!large
  else return
  show()
}
function zoom(n){fov=min(84,max(16,fov+n))}
function key(e){
  const k=e.code
  if(S.panel==='album'){
    if(S.postcard?.key(e))return true
    if(k==='Tab')return true
    if(e.target?.tagName==='BUTTON'&&(k==='Enter'||k==='Space'))return true
    e.preventDefault();if(!e.repeat)browse(k);return true
  }
  if(S.panel||S.menu||S.episode||e.target?.tagName==='INPUT')return false
  if(k==='KeyC'||S.photo&&k==='Escape'){
    e.preventDefault()
    if(!e.repeat)S.photo?close():open()
    return true
  }
  if(!S.photo&&k==='KeyX'){if(!e.repeat)album();return true}
  if(!S.photo)return false
  if(touch()&&(k==='Tab'||e.target?.tagName==='BUTTON'&&(k==='Space'||k==='Enter')))return true
  if(/^(Key[WASDZVRT]|Arrow\w+|Shift\w+)$/.test(k)||S.car&&(k==='Space'||k==='KeyI'))return false
  e.preventDefault()
  if(k==='Minus'||k==='NumpadSubtract')zoom(2)
  else if(k==='Equal'||k==='NumpadAdd')zoom(-2)
  else if(k==='KeyQ'||k==='KeyE')tilt=max(-20,min(20,tilt+(k==='KeyQ'?-1:1)))
  else if(!e.repeat){
    if(k==='KeyF')film=(film+1)%stocks.length
    if(k==='Digit0'){fov=56;film=tilt=0}
    if(k==='KeyX')album()
    if(k==='Enter'||k==='NumpadEnter'||k==='Space')pending=true
  }
  return true
}
screen.addEventListener('wheel',e=>{
  if(!S.photo||e.ctrlKey||e.metaKey)return
  e.preventDefault();zoom(2*Math.sign(e.deltaY))
},{passive:false})
screen.addEventListener('pointerdown',e=>{
  if(S.photo&&e.button===0&&e.pointerType!=='touch'&&!touch())pending=true
})
// A fixed camera at the Smack height wall. Commit only on explicit
// approval and respect the same roll, print cap and volatile storage.
function booth(place){
  if(!S.portrait?.heightWall||S.photo)return
  if(!roll)read()
  if(roll.length>=count)return S.say('Full roll  ·  '+albumHint()+' to review your prints',4)
  S.render()
  let img
  try{img=print(0)}catch{return S.say('No picture  ·  Try again',3)}
  roll.push({img,place,district:S.area(S.gate||S.focus()),time:S.ui.time(),setting:stocks[film][0]+' · Height wall'})
  write()
  S.audio?.pulse(2900,1,.055,.28,'noise')
  S.audio?.pulse(750,1,.066,.18,'noise',.062)
  S.say((volatile?'This session only':'Print '+number(roll.length))+'   ·   '+albumHint()+' to see the photo',4)
}
function latestStrip(){
  if(!roll)read()
  for(let i=roll.length-1;i>=0;i--)
    if(roll[i].place==='Maths Pond'&&roll[i].setting==='Immy’s phone · Burst')return roll[i]
}
function space(){if(!roll)read();return roll.length<count}
function strip(sheet){
  if(!space())return S.say('Full roll  ·  '+albumHint()+' to review your prints',4)
  let img
  try{img=jpeg(sheet,true)}catch{return S.say('No picture  ·  Try again',3)}
  roll.push({img,place:'Maths Pond',district:'University of Warwick',time:S.ui.time(),setting:'Immy’s phone · Burst'})
  S.contact?.develop(sheet)
  write()
  S.say((volatile?'This session only':'“That last one’s going on the fridge.”')+'   ·   '+albumHint()+' to see the photo strip',5)
}
S.darkroom={album,key,view,paint,booth,space,strip,latestStrip,
  get journeyView(){return S.photo&&restore.focus===S.focus()?restore.first:S.first}}
if(S.test&&S.query.has('photo'))S.darkroom.check=()=>{
  const pass=[]
  function assert(ok,what){if(!ok)throw Error('Camera · '+what);pass.push(what)}
  function press(code){
    document.dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true,cancelable:true}))
    document.dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}))
  }
  const first=S.first,hud=$('hud').hidden
  // Start each run with a clean, separate test roll. Never touch a player's.
  localStorage.removeItem(keyName);roll=null
  if(S.query.has('reel')){
    for(const [i,[name]] of briefs.entries()){
      if(i){
        S.fastTravel(target(i));S.update(.016)
        if(i!==4){press('KeyE');S.update(.016)}
      }
      press('KeyC')
      if(i===0)S.yaw=PI+.43
      if(i===3)S.pitch=.22
      if(i===4){S.yaw=Math.atan2(statue.x-S.p.x,S.p.z-statue.z);S.pitch=.23}
      S.hour=15.2+i*.31
      press('KeyF');press('Enter');S.render()
      assert(roll[i]?.subject===name,name)
      if(i<briefs.length-1)press('KeyC')
    }
    read();press('KeyX');press('KeyN')
    assert(letter&&document.querySelectorAll('#darkroom figure img').length===6,'letter')
    if(!S.query.has('letter')){press('Escape');press('ArrowRight');assert(!letter&&current===0,'first print')}
    localStorage.removeItem(keyName)
    document.body.dataset.result=pass.join(' → ')
    return
  }
  press('KeyC');press('KeyE');press('Equal');press('KeyF')
  S.yaw=PI+.43;press('Space');S.render()
  assert(S.photo&&$('hud').hidden&&tilt===1&&film===1&&abs(S.view.fov-54*PI/180)<.0001,'finder')
  assert(!S.p.jump&&!S.car&&roll[0]?.subject==='Pixo'&&roll[0]?.img.length>8000,'Pixo negative')
  press('KeyX');assert(S.panel==='album'&&!S.photo&&$('darkroom')&&!screen.style.filter,'contact sheet')
  press('Enter');assert(large,'enlarge')
  press('Escape');press('Backspace');press('Escape')
  assert(!large&&roll.length===1&&!confirming,'keep')
  press('KeyG');assert(!S.panel&&S.goal?.name==="Vialli's",'next pin')
  S.fastTravel(target(2));S.update(.016);press('KeyE');S.update(.016)
  assert(S.room?.name==='Sherbourne'&&S.first===first,'enter flat')
  press('KeyC');press('Digit0');press('Enter');S.render()
  assert(roll[1]?.subject==='Sherbourne'&&roll[0].img!==roll[1].img,'inside')
  read();assert(roll.length===2&&roll[1]?.subject==='Sherbourne','local roll')
  press('KeyX');press('ArrowLeft');assert(current===0,'browse')
  press('Delete');press('Enter');read()
  assert(roll.length===1&&roll[0].subject==='Sherbourne','remove')
  press('KeyX');press('KeyC')
  assert(!S.panel&&!S.photo&&S.first===first&&$('hud').hidden===hud&&!screen.style.transform,'restore')
  press('KeyE');S.update(.016)
  assert(!S.room&&S.first===first,'outside')
  localStorage.removeItem(keyName);roll=null
  S.render();document.body.dataset.result=pass.join(' → ')
}
})()
