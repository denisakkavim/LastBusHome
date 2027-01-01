// One stick on foot, two independent pairs of driving controls in the car.
(() => {
'use strict'
const S=game,root=document.documentElement,canvas=S.$('screen')
const forced=S.query.get('touch')
const touch=S.touch={active:false,x:0,y:0,dragging:false,held:new Set(),stopOnly:false,paint,reset}
let controls,stick,thumb,stickId,eye,mode,place,appliedFit
const pressed=new Map(), buttons=new Map()
const across={KeyA:'KeyD',KeyD:'KeyA',KeyW:'KeyS',KeyS:'KeyW'}
const fitNames=['Size','Height','Inset']
function fit(){
  return fitNames.map((_,i)=>Math.max(-2,Math.min(2,Math.round(Number(S.thumbFit?.[i])||0))))
}
function layout(){
  const [size,height,inset]=fit()
  controls.style.setProperty('--size',1+size*.08)
  controls.style.setProperty('--lift',height)
  controls.style.setProperty('--inset',inset)
  appliedFit=S.thumbFit
}
// The real controls remain visible but inert behind this sheet. Keep the
// offsets on this browser alongside volume and graphics preferences.
function adjust(){
  const sheet=S.ui.panel('thumb-fit','<section id="thumbFit"><header><strong>Controls</strong><button>Reset</button><button>Done</button></header></section>')
  const box=sheet.firstChild, values=fit()
  const inputs=fitNames.map((name,i)=>{
    const label=document.createElement('label')
    label.innerHTML=name+'<input type="range" min="-2" max="2" step="1"><output></output>'
    const slider=label.querySelector('input')
    slider.oninput=()=>{values[i]=+slider.value;apply()}
    box.append(label)
    return slider
  })
  function apply(){
    for(const [i,v] of values.entries()){
      inputs[i].value=v
      const text=i===0?(100+8*v)+'%':(v>0?'+':'')+v
      inputs[i].nextSibling.value=text
      inputs[i].setAttribute('aria-valuetext',text)
    }
    S.thumbFit=values.slice();layout();S.options()
  }
  box.querySelector('button').onclick=()=>{values.fill(0);apply()}
  box.querySelector('button:last-child').onclick=()=>S.ui.close()
  apply()
}
// Only the local playtest server supplies a build stamp. Measure real draw
// intervals during play, excluding time spent in menus or another app.
let since=0,count=0,recent=''
function sample(){
  const now=performance.now()
  if(!since){since=now;return}
  count++
  if(now-since>=2500){
    recent=Math.round(1000*count/(now-since))+' fps over '+((now-since)/1000).toFixed(1)+'s'
    count=0;since=now
  }
}
function report(){
  const p=S.focus(),[size,height,inset]=fit()
  const lines=['Last Bus Home · '+window.previewBuild,
    innerWidth+' × '+innerHeight+' · '+['Economy','Balanced','Fine'][S.detail]+(S.limit?' · 30 cap':''),
    (S.room?.name||S.$('street').textContent)+' · '+mode+' · '+Math.round(p.x)+', '+Math.round(p.z),
    'Controls · '+(100+size*8)+'% · height '+height+' · inset '+inset]
  if(recent)lines.push('Last play sample · '+recent)
  S.ui.card('test-report','Local preview','Test details',
    '<p class="playtestDetails"></p><p>Share a screenshot here or copy the details. Include the device, browser and what happened. Nothing is sent automatically.</p>',
    [['Back to menu',menu],['Resume']])
  S.$('sheet').querySelector('.playtestDetails').textContent=lines.join('\n')
}
const glovebox=()=>window.pixoLog?.own(S.car)&&Math.abs(S.car.speed)<=.15&&!(S.car.crank>0)
function action(code){
  S.audio?.unlock()
  if(code==='Menu')return menu()
  if(code.startsWith('Digit'))return S.room?.flyloft?.call(S,+code.slice(-1))
  S.key(new KeyboardEvent('keydown',{code,cancelable:true}),true)
}
function menu(){
  const choices=[['KeyM','Map'],['KeyJ','Field book'],['KeyB','Activities'],['KeyH','Cab'],
    ['KeyV',S.passenger?'Change deck':'View'],['KeyQ','Centre'],['KeyC','Camera'],
    ['KeyX','Album'],['KeyR','Rain'],['KeyT','Time +1h'],['KeyP','Toggle HUD']]
  if(S.episode)choices.splice(0,choices.length,['KeyV','View'],['KeyQ','Centre'],['Escape','Episode'])
  if(S.car)choices.push(['KeyL','Lights'],['KeyG','Horn'])
  if(glovebox())choices.push(['KeyF','Glovebox'])
  choices.unshift(['Fit','Controls'])
  if(window.previewBuild)choices.unshift(['Report','Test details'])
  const sheet=S.ui.panel('touch-menu','<section id="touchMenu"><header><strong>Menu</strong><small></small><button type="button">Resume</button></header><div></div></section>')
  sheet.querySelector('small').textContent=window.previewBuild?'Preview · '+window.previewBuild:S.area(S.focus())
  sheet.querySelector('header button').onclick=()=>S.ui.close()
  for(const [code,name] of choices){
    const b=document.createElement('button')
    b.type='button';b.textContent=name;b.dataset.touchKey=code
    b.onclick=()=>{S.ui.close();if(code==='Report')report();else if(code==='Fit')adjust();else action(code)}
    sheet.querySelector('#touchMenu div').append(b)
  }
}
// Remember the owner of each gesture. Releasing a pedal must not cancel
// steering, a second finger looking round, or an unrelated keyboard key.
function end(id){
  if(id===stickId){
    stickId=undefined;touch.x=touch.y=0
    thumb.style.transform='';stick.classList.remove('held')
  }
  if(id===eye?.id){eye=null;touch.dragging=false}
  const b=pressed.get(id)
  if(b){
    pressed.delete(id)
    b.classList.remove('held')
    touch.held.delete(b.dataset.touchKey)
    if(b.dataset.touchKey==='KeyS')touch.stopOnly=false
  }
}
function reset(){
  since=count=0
  if(stickId!=null)end(stickId)
  if(eye)end(eye.id)
  for(const id of pressed.keys())end(id)
}
function push(id,b){
  const code=b.dataset.touchKey
  pressed.set(id,b)
  if(across[code]||code==='Space')touch.held.add(code)
  // One continuous squeeze of the brake can never launch us backwards.
  if(code==='KeyS')touch.stopOnly=S.car.speed>.08||S.down('KeyW')
  b.classList.add('held');action(code)
}
function slide(e){
  const current=pressed.get(e.pointerId)
  if(!current||mode!=='car')return
  const other=buttons.get(across[current.dataset.touchKey])
  if(!other||other.classList.contains('held'))return
  // Keep capture on the original element. Crossing the gap alone leaves
  // the previous control engaged, so small thumb twitches are harmless.
  const r=other.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top-24||e.clientY>r.bottom+24)return
  end(e.pointerId);push(e.pointerId,other)
}
function bind(b,code){
  b.type='button';b.dataset.touchKey=code;buttons.set(code,b)
  b.onpointerdown=e=>{
    if(e.button!==0||S.panel||S.menu||S.photo||b.classList.contains('held'))return
    e.preventDefault();if(e.isTrusted)b.setPointerCapture(e.pointerId)
    push(e.pointerId,b)
  }
  if(across[code])b.onpointermove=slide
  // Assistive and keyboard activation has no preceding pointerdown.
  b.onclick=e=>{if(e.detail===0&&!S.panel)action(code)}
}
function axes(e){
  const rect=stick.getBoundingClientRect(),radius=rect.width*.36
  const dx=e.clientX-rect.left-rect.width/2
  const dy=e.clientY-rect.top-rect.height/2
  const dist=Math.hypot(dx,dy)
  const reach=Math.min(1,Math.max(0,(dist/radius-.11)/.89))
  touch.x=reach*dx/(dist||1);touch.y=-reach*dy/(dist||1)
  thumb.style.transform='translate('+touch.x*radius+'px,'+(-touch.y*radius)+'px)'
  if(reach&&S.aisle?.active)S.aisle.stand()
}
function enable(){
  if(touch.active)return
  S.pointer.release()
  touch.active=true;root.classList.add('touch')
  if(controls)return
  // First launch only. The title reads saved choices over these defaults.
  if(!S.frames){S.detail=0;S.limit=true}
  controls=document.createElement('div');controls.id='touchControls';controls.hidden=true
  controls.innerHTML='<div id="touchTop"><button>Menu</button><button aria-label="Pause">Ⅱ</button></div>'+
    '<div id="touchStick" role="group" aria-label="Drag to move"><i></i><span>Move</span></div>'+
    '<div id="touchSteering" hidden><div id="touchDash"></div></div><div id="touchActions"></div>'
  document.body.append(controls)
  bind(controls.querySelector('button'),'Menu');bind(controls.querySelector('[aria-label="Pause"]'),'Escape')
  stick=S.$('touchStick');thumb=stick.querySelector('i')
  for(const code of ['KeyA','KeyD']){
    const b=document.createElement('button')
    bind(b,code);S.$('touchSteering').append(b)
    b.setAttribute('aria-label',code==='KeyA'?'Steer left':'Steer right')
    b.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 7 13 24l17 17" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  }
  for(const k of ['KeyE','KeyF','Space','KeyI','KeyG','KeyV','KeyH','KeyS','KeyW','Digit1','Digit2','Digit3']){
    const b=document.createElement('button');b.hidden=true;bind(b,k);S.$('touchActions').append(b)
  }
  stick.onpointerdown=e=>{
    if(stickId!=null||e.button!==0)return
    e.preventDefault();stickId=e.pointerId;if(e.isTrusted)stick.setPointerCapture(stickId)
    S.audio?.unlock();stick.classList.add('held');axes(e)
  }
  stick.onpointermove=e=>{if(stickId===e.pointerId)axes(e)}
  // Only hand the scenery to the browser when the page is already enlarged.
  // At normal scale, steering and accelerating together must never be a pinch.
  let zoomed=false
  function syncZoom(){
    const enlarged=window.visualViewport.scale>1.01
    if(zoomed===enlarged)return
    zoomed=enlarged
    reset()
    canvas.classList.toggle('pageZoomed',zoomed)
  }
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize',syncZoom)
    syncZoom()
  }
  canvas.addEventListener('pointerdown',e=>{
    if(!touch.active||zoomed||eye||S.panel||S.menu||e.button!==0||e.pointerType==='mouse'&&forced!=='1')return
    e.preventDefault()
    eye={id:e.pointerId,x:e.clientX,y:e.clientY};touch.dragging=true
    if(e.isTrusted)canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove',e=>{
    if(eye?.id!==e.pointerId)return
    const gain=540/Math.min(760,Math.max(300,Math.min(innerWidth,innerHeight)))
    S.pointer.turn((e.clientX-eye.x)*gain,(e.clientY-eye.y)*gain)
    eye.x=e.clientX;eye.y=e.clientY
  })
  for(const name of ['pointerup','pointercancel','lostpointercapture'])
    document.addEventListener(name,e=>end(e.pointerId),true)
  for(const name of ['blur','pagehide','orientationchange','resize'])window.addEventListener(name,reset)
  document.addEventListener('visibilitychange',reset)
  for(const element of [canvas,controls]){
    element.addEventListener('contextmenu',e=>e.preventDefault())
    // Gameplay uses pointer events. Cancel the browser's tap, even the first
    // in a pair, without delaying or discarding either press.
    element.addEventListener('touchend',e=>{
      if(touch.active&&e.cancelable&&(element===controls||!zoomed))e.preventDefault()
    },{passive:false})
  }
}
function paint(){
  if(appliedFit!==S.thumbFit)layout()
  const next=S.photo?'photo':S.car?'car':S.passenger?'bus':S.hire?.riding?'ride':'walk'
  if(mode!==next||place!==S.room){
    reset();mode=next;place=S.room;root.dataset.touchMode=mode
    stick.hidden=mode!=='walk'
    S.$('touchSteering').hidden=mode!=='car'
    const dock=S.$(mode==='car'?'touchDash':'touchActions')
    for(const code of ['KeyE','KeyI','KeyF'])dock.append(buttons.get(code))
  }
  const hide=!!S.photo||!!S.menu
  if(controls.hidden!==hide)controls.hidden=hide
  if(controls.hidden||S.panel)return
  if(window.previewBuild&&!document.hidden)sample()
  const map={}
  if(S.room?.flyloft?.active){
    Object.assign(map,{Digit1:'1',Digit2:'2',Digit3:'3',KeyF:'Desk'})
  }else if(mode==='car'){
    if(Math.abs(S.car.speed)<1.8)map.KeyE='Exit'
    map.Space='Handbrake'
    if(!S.car.running)map.KeyI=S.car.crank>0?'Starting…':'Start'
    else if(glovebox())map.KeyF='Glovebox'
    map.KeyS=S.car.speed>.08||touch.stopOnly?'Brake':'Reverse'
    map.KeyW='Drive'
  }else if(mode==='bus'){
    Object.assign(map,{KeyE:'Skip',KeyF:'Talk',KeyV:'Deck',KeyG:'Bell'})
  }else if(mode==='ride'){
    Object.assign(map,{KeyE:'Skip',KeyH:'Trip'})
  }else if(S.aisle?.active){
    Object.assign(map,{KeyE:'Stand up',KeyF:'Read',KeyV:'View'})
  }else{
    if(S.wading)map.KeyE='Climb'
    else if(S.hire?.prompt())map.KeyE='Get in'
    else if(S.nearDoor)map.KeyE=S.room?'Leave':'Enter'
    else if(S.room&&!S.spot)map.KeyE='Way out'
    else if(S.nearCar)map.KeyE='Get in'
    else if(S.nearStop)map.KeyE='Bus'
    if(!S.canRecord)map.KeyF=S.episode||S.story.here()&&!S.room?'Talk':'Inspect'
    if(!S.wading&&(S.canRecord||!S.story.here()))map.Space=S.canRecord?'Hold to record':'Jump'
  }
  for(const [key,b] of buttons){
    if(key==='Menu'||key==='Escape'||key==='KeyA'||key==='KeyD')continue
    const label=map[key]
    if(b.hidden===!!label)b.hidden=!label
    if(label&&b.textContent!==label)b.textContent=label
  }
}
if(forced==='1'||forced!=='0'&&matchMedia('(pointer: coarse)').matches)enable()
if(forced!=='0'&&forced!=='1')document.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch')enable()
  // On hybrid screens require a deliberate click in the scene to give the
  // mouse control again. Mere movement or an attached keyboard is harmless.
  else if(touch.active&&e.pointerType==='mouse'&&e.button===0&&e.target===canvas&&!S.panel&&!S.menu&&!S.photo){
    reset();controls.hidden=true;touch.active=false;mode=null
    root.classList.remove('touch');delete root.dataset.touchMode
  }
},true)
})()
