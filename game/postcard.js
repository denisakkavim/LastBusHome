// Two designs on local paper. The negatives belong to the album. This desk
// keeps no history of either the dedication or any file the player saves.
;(()=>{
'use strict'
const S=game,{$}=S,styles=['Day return','Last bus','Original']
const bridge=window.webkit?.messageHandlers?.journeyFile
const jpg='data:image/jpeg;base64,'
const mint='#97dfbb',blue='#112f3e',brick='#bb452b',cream='#fff2d3',gold='#f9bd59'
const serif='Georgia,serif',sans='"Avenir Next","Helvetica Neue",sans-serif',mono='Menlo,monospace'
const pad=n=>String(n).padStart(2,'0')
let desk
function key(e){
  if(!desk?.root.isConnected||S.panel!=='album')return false
  if(e.target===desk.line){
    if(!e.isComposing&&['Escape','Enter','NumpadEnter'].includes(e.code)){
      e.preventDefault()
      if(e.code==='Escape')desk.revert()
      desk.line.blur()
    }
    return true
  }
  if(e.code==='Tab'||e.target?.tagName==='BUTTON'&&['Enter','Space'].includes(e.code))return true
  e.preventDefault()
  if(!e.repeat)desk.press(e.code)
  return true
}
// The local stamps share a two-colour plate. Keep the whole cancellation,
// including its faintest lines, on the margin below the player's photograph.
function stamp(c,district){
  function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function disc(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()}
  c.save()
  c.translate(1572,136)
  c.strokeStyle=blue;c.lineWidth=3
  c.globalAlpha=.63
  for(let i=-2;i<=2;i++){
    c.beginPath();c.moveTo(-254,14*i)
    c.bezierCurveTo(-167,14*i-33,-166,14*i+46,-48,14*i+8);c.stroke()
  }
  c.globalAlpha=1
  c.rotate(-.065)
  // Perforations on the miniature poster.
  box(-102,-89,204,178,brick)
  for(const k of [-1,1]){
    for(let y=-80;y<=80;y+=16)disc(102*k,y,4,cream)
    for(let x=-96;x<=96;x+=16)disc(x,k*89,4,cream)
  }
  box(-91,-78,182,156,cream);box(-87,-74,174,113,'#9bd6c4')
  disc(41,-32,28,gold)
  const shape=(color,p)=>{
    c.fillStyle=color;c.beginPath()
    for(const [x,y] of p)c.lineTo(x,y)
    c.closePath();c.fill()
  }
  if(district==='University of Warwick'){
    // A goose in profile over the little waves from the fountain.
    box(-87,8,174,31,'#4f9aa7')
    for(let x=-70;x<=68;x+=39){box(x,26,25,3,cream);box(x-12,34,22,2,blue)}
    c.beginPath();c.ellipse(-14,3,49,16,0,0,2*Math.PI);c.fill()
    c.fillStyle=cream;c.beginPath();c.ellipse(-23,-1,39,15,-.07,0,2*Math.PI);c.fill()
    shape(blue,[[-74,-19],[-12,-13],[10,-5],[-7,2],[-35,1],[-58,-5]])
    c.lineWidth=15;c.lineCap='round';c.beginPath()
    c.moveTo(21,5);c.bezierCurveTo(48,-7,-2,-39,33,-40);c.stroke()
    disc(33,-41,12,blue);disc(22,-37,6,cream);disc(34,-44,2,cream)
    shape(blue,[[38,-44],[57,-37],[38,-36]])
  }else if(district==='Coventry'){
    // Two church silhouettes on the skyline.
    box(-87,16,174,23,blue)
    shape(blue,[[-82,19],[-82,2],[-67,2],[-57,-9],[-46,2],[-26,2],[-24,-15],
      [-18,-15],[-10,-63],[-2,-15],[3,-15],[4,19]])
    box(14,-4,65,24,blue);box(13,-12,65,5,blue)
    for(let x=21;x<77;x+=12)box(x,-4,5,17,cream)
    for(let x=-20;x<0;x+=8)box(x,-9,4,17,cream)
    for(let x=12;x<80;x+=16)box(x,25,9,4,gold)
  }else{
    box(-87,15,174,24,blue)
    for(let x=-83;x<86;x+=29)box(x,28,16,2.5,cream)
    for(const x of [-40,39]){
      disc(x,16,15,blue);disc(x,16,9,cream);disc(x,16,4,blue)
    }
    shape(brick,[[-68,16],[-66,-16],[-58,-42],[-11,-46],[8,-42],[34,-18],[61,-10],[69,10],[67,16],[54,16],[51,6],[45,1],[33,1],[26,7],[23,16],[-24,16],[-27,7],[-34,1],[-46,1],[-53,7],[-56,16]])
    shape(blue,[[-59,-15],[-53,-36],[-22,-38],[-21,-16]])
    shape(blue,[[-15,-16],[-16,-38],[3,-36],[25,-16]])
    box(-68,-8,7,14,cream);box(-68,-7,6,6,gold);box(55,-5,9,7,cream)
    box(-14,-10,8,3,cream);box(-39,-10,8,3,cream)
    box(-21,9,40,2,blue)
  }
  c.fillStyle=blue;c.textAlign='center';c.font='bold 19px '+mono
  c.fillText('LAST BUS HOME',0,65)
  c.restore()
}
function ticket(c,n){
  c.save()
  c.translate(1322,18);c.strokeStyle=mint;c.lineWidth=3;c.setLineDash([7,8])
  c.beginPath();c.moveTo(0,0);c.lineTo(0,220);c.stroke()
  c.fillStyle=gold;c.fillRect(50,25,316,151)
  c.fillStyle=blue;c.textAlign='center';c.font='900 80px '+sans
  c.fillText('LBH',208,116)
  c.font='bold 23px '+mono;c.fillText('L A S T   B U S',208,154)
  for(const k of [50,366]){
    c.beginPath();c.arc(k,100,14,0,Math.PI*2);c.fill()
  }
  c.font='bold 21px '+mono;c.fillStyle=mint
  c.fillText('SINGLE   /   NO. '+pad(n),208,212)
  c.restore()
}
// Scale the stock with the negative. Even portrait prints, and shots from
// an ultrawide display, keep their four edges. The print itself never moves.
function draw(canvas,image,shot,index,style,line,letterOnly){
  const c=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
  c.resetTransform()
  if(style===2){
    canvas.width=image.naturalWidth;canvas.height=image.naturalHeight
    c.drawImage(image,0,0)
    return
  }
  const ratio=image.naturalWidth/image.naturalHeight,night=style===1
  const border=44,w=Math.min(1712,2150*ratio),h=Math.round(w/ratio)
  const H=border+h+266
  if(letterOnly){
    // Re-ink the margin without reallocating a full postcard per keystroke.
    c.fillStyle=night?blue:cream;c.fillRect(0,border+h+4,1280,262)
  }else{
    canvas.width=1800;canvas.height=H
    c.fillStyle=night?blue:cream;c.fillRect(0,0,1800,H)
    c.fillStyle=night?gold:blue;c.fillRect((1800-w)/2-3,border-3,w+6,h+6)
    c.drawImage(image,(1800-w)/2,border,w,h)
  }
  c.translate(0,border+h)
  const left=52,ink=night?cream:blue,accent=night?gold:brick
  function fitted(text,width,font,size,y){
    c.font=font(size)
    const factor=width/Math.max(1,c.measureText(text).width)
    if(factor<1)c.font=font(Math.max(28,Math.floor(size*factor)))
    c.fillText(text,left,y,width)
  }
  c.fillStyle=accent
  const district=['University of Warwick','Royal Leamington Spa','Warwickshire','Kenilworth','Coventry']
    .includes(shot.district)?shot.district:''
  const postmark=district?district.toUpperCase():'PRINT '+pad(index+1)
  fitted(postmark+'   /   '+shot.time+'   /   OCTOBER 2018',
    1200,z=>'bold '+z+'px '+mono,30,57)
  c.fillStyle=ink
  const title=night?shot.place.toUpperCase():shot.place
  fitted(title,1200,z=>(night?'900 ':'bold italic ')+z+'px '+(night?sans:serif),line?88:102,line?154:186)
  if(line){
    c.fillStyle=night?mint:blue
    fitted(line,1200,z=>'italic '+z+'px '+serif,42,220)
  }
  if(letterOnly)return
  if(night)ticket(c,index+1)
  else stamp(c,district)
}
// Trigger directly in the player's save gesture. The game never chooses a
// filesystem path. An ordinary browser can confirm the request only.
function save(url,style,n){
  if(!url.startsWith(jpg)||url.length>8*1024*1024)throw Error('JPEG')
  const data=url.slice(jpg.length)
  if(bridge)return bridge.postMessage({operation:style===2?'print':'postcard',night:style===1,data})
  const raw=atob(data),bytes=new Uint8Array(raw.length)
  for(let i=0;i<bytes.length;i++)bytes[i]=raw.charCodeAt(i)
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}))
  link.download='Last Bus Home - '+(style===2?'Print':styles[style])+' '+pad(n)+'.jpg'
  document.body.append(link)
  try{link.click();return {status:'requested'}}
  finally{link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
}
function open(shot,index,back){
  const root=document.createElement('section')
  root.id='postcard'
  root.innerHTML='<header><h1>Take a print home</h1><span></span></header>'+
    '<main><button data-post="Enter" aria-label="Zoom photograph" aria-pressed="false" disabled><canvas hidden role="img"></canvas></button></main>'+
    '<section class="edition"><button data-post="ArrowLeft" aria-label="Previous design">←</button>'+
    '<strong aria-live="polite"></strong><button data-post="ArrowRight" aria-label="Next design">→</button></section>'+
    '<section class="dedication"><label><kbd>F</kbd><input maxlength="64" aria-label="Add a line to this postcard" enterkeyhint="done" autocomplete="off" spellcheck="false" placeholder="Write a line of your own…"></label>'+
    '<span hidden>The photo exactly as it came off the roll.</span></section>'+
    '<footer><button data-post="Escape"><kbd>Esc</kbd><span>Contact sheet</span></button>'+
    '<button data-post="Enter" disabled><kbd>↵</kbd><span>Zoom</span></button>'+
    '<span role="status">Developing…</span><button data-post="KeyS" disabled><kbd>S</kbd>Save JPG</button></footer>'
  const canvas=root.querySelector('canvas'),image=new Image(),line=root.querySelector('input')
  const info=root.querySelector('[role=status]'),button=root.querySelector('[data-post=KeyS]')
  const controls=root.querySelectorAll('.edition button,[data-post="Enter"]')
  const main=root.querySelector('main'),zoom=main.querySelector('button')
  const touch=!!S.touch?.active
  const help=touch?'Tap outside the line to finish':'Enter to finish · Esc to undo'
  const layout=root.querySelector('strong'),label=root.querySelector('label'),hint=root.querySelector('.dedication span')
  let style=0,ready=false,busy=false,previous='',painted=-1,note
  root.querySelector('header span').textContent='PRINT '+pad(index+1)+'   /   OCT 2018'
  canvas.setAttribute('aria-label',shot.place+' at '+shot.time)
  $('sheet').replaceChildren(root);$('sheet').scrollTop=0
  function refresh(){
    const caption=style===2?'':line.value.trim()
    if(ready&&(style!==painted||caption!==note)){
      draw(canvas,image,shot,index,style,caption,style===painted)
      painted=style;note=caption
    }
    layout.textContent=styles[style]
    label.hidden=style===2;hint.hidden=!label.hidden
    line.disabled=busy||!ready
    for(const b of controls)b.disabled=busy||!ready
    button.disabled=busy||!ready
  }
  function magnify(on,x=.5,y=.5){
    main.classList.toggle('closeup',on)
    zoom.setAttribute('aria-pressed',String(on))
    root.querySelector('footer [data-post=Enter] span').textContent=on?'Fit':'Zoom'
    main.scrollLeft=main.scrollWidth*x-main.clientWidth*.5
    main.scrollTop=main.scrollHeight*y-main.clientHeight*.5
    info.textContent=on?(touch?'Drag to pan':'Arrows to pan'):''
  }
  function change(){
    info.textContent=document.activeElement===line?help:'';refresh()
  }
  async function exportPhoto(){
    if(busy||!ready)return
    busy=true;refresh()
    info.textContent='Preparing JPG…'
    try{
      const url=style===2?shot.img:canvas.toDataURL('image/jpeg',.94)
      const result=await save(url,style,index+1)
      info.textContent=result?.status==='requested'?'Check browser downloads':
        result?.status==='ok'?'JPG saved':result?.status==='cancel'?'Save cancelled':'Couldn’t save JPG'
    }catch{info.textContent='Couldn’t save JPG'}
    finally{busy=false;refresh()}
  }
  function press(code,button){
    if(busy)return
    const enlarged=main.classList.contains('closeup')
    if(enlarged&&!button&&code.startsWith('Arrow')){
      main.scrollLeft+=code==='ArrowLeft'?-105:code==='ArrowRight'?105:0
      main.scrollTop+=code==='ArrowUp'?-96:code==='ArrowDown'?96:0
      return
    }
    if(enlarged&&code==='Escape'&&!button)return magnify(false)
    if(['Escape','KeyP','KeyX'].includes(code)){
      desk=null;back();return
    }
    if(!ready)return
    if(code==='KeyS')return exportPhoto()
    if(code==='Enter'||code==='NumpadEnter')return magnify(!enlarged)
    if(code==='KeyF'&&!label.hidden){line.focus();return}
    if(['ArrowRight','KeyD','ArrowLeft','KeyA'].includes(code)){
      const step=code==='ArrowLeft'||code==='KeyA'?-1:1
      if(enlarged)magnify(false)
      style=(style+step+styles.length)%styles.length
      change()
    }
  }
  line.onfocus=()=>{
    if(main.classList.contains('closeup'))magnify(false)
    previous=line.value;info.textContent=help
  }
  line.onblur=()=>{if(info.textContent===help)info.textContent=''}
  line.oninput=change
  root.onclick=e=>{
    const b=e.target.closest('button[data-post]')
    if(!b||b.disabled)return
    if(b===zoom&&e.detail&&zoom.getAttribute('aria-pressed')==='false'){
      const box=canvas.getBoundingClientRect()
      return magnify(true,(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height)
    }
    press(b.dataset.post,true)
  }
  desk={root,line,press,revert(){line.value=previous;change()}}
  refresh()
  function fail(){
    info.textContent='Unreadable print'
    root.querySelector('main').textContent='Try another picture from the roll.'
  }
  image.onload=()=>{
    if(!root.isConnected)return
    if(!image.naturalWidth||!image.naturalHeight||Math.max(image.naturalWidth,image.naturalHeight)>1200)return fail()
    ready=true;canvas.hidden=false;change()
  }
  image.onerror=fail
  image.src=shot.img
}
S.postcard={open,key}
})()
