// Immy's phone. All three exposures are made from the same spot, on the
// running scene. No replay, avatar relocation, camera mode or saved poses.
;(()=>{
'use strict'
const S=game,p=S.p, {sin,cos,atan2,hypot,abs,max,min}=Math
const dist=o=>world.dist(p,o)
let session
const ready=()=>!S.menu&&!S.panel&&!S.room&&!S.episode&&!S.photo&&S.focus()===p&&!S.wading
const atEdge=()=>ready()&&!p.air&&!p.jump&&window.pond?.prompt(S).includes('Space')
const leaflet='Maths Pond  /  Immy’s phone'
const waiting='Immy’s ready'
function cancel(){
  if(session&&S.message===waiting)S.until=S.time
  session=null
}
function choose(){
  // On either bank, prefer a view along the edge and slightly out from
  // the water. Try the other shoulder if the camera would be in a bush.
  for(const r of [5.6,6.5,4.8])for(const angle of [1.55,1.7,1.89,2.06,2.33])
  for(const k of [1,-1]){
    const a=S.yaw+k*angle,x=p.x+r*sin(a),z=p.z-r*cos(a)
    if(world.blocked(x,z,.65)||pond.contains(x,z))continue
    let clear=true
    for(let i=1;i<12;i++){
      const X=x+(p.x-x)*i/12,Z=z+(p.z-z)*i/12
      if(!pond.contains(X,Z)&&world.blocked(X,Z,.12)){clear=false;break}
    }
    if(clear)return {x,z,y:world.surface(x,z),start:{x:p.x,z:p.z},n:0}
  }
}
function offer(){
  // Looking away suppresses the jump prompt. Jo still has to be able to
  // call off the picture even when the water is behind the camera.
  if(session&&ready()&&!p.air&&!p.jump){cancel();S.say('Immy puts her phone away.');return true}
  if(!atEdge())return false
  const place=choose()
  if(!place){S.say('No clear shot here. Try along the bank.');return true}
  if(!S.darkroom.space()){S.say('Full roll  ·  X to review your prints',4);return true}
  const line=S.jobs.dips?'“This time take the bus pass out first.”':'“Give me your bus pass. I’m being serious, Jo. They charge for a new one.”'
  S.ui.card('souvenir',leaflet,'Keep your thumb down',
    '<p>'+line+'</p><p>“How do you get it to take loads at once?”</p><p>“Just keep your thumb down.”</p>'+
    '<p>Immy will take three pictures as you jump. The strip uses one space in your album. Walk away to cancel.</p>',
    [['Take one for the fridge',()=>{session=place;S.say(waiting,3)}],['I’ll keep my shoes dry']])
  return true
}
function prompt(pr){
  if(!pr&&session&&ready()&&!p.air&&!p.jump)return 'Face the pond at the edge &nbsp; <b>F</b> Cancel photo'
  if(!pr.includes('Jump in Maths Pond'))return pr
  return pr+' &nbsp; <b>F</b> '+(session?'Cancel photo':'Ask Immy for a photo')
}
function actor(){
  const q=session
  if(!q||dist(q)<.52)return
  cast.person({x:q.x,y:q.y,z:q.z,yaw:atan2(p.x-q.x,q.z-p.z),role:'Immy',seed:24,
    prop:'burst',speed:0,phase:S.time},0)
}
function update(){
  const q=session
  if(!q)return
  if(S.focus()!==p||S.room||S.episode||S.photo||dist(q.start)>9||dist(q)<1.45){cancel();return}
  // A run-up can carry Jo several metres during a valid exposure. Put
  // the phone away only if she walks back across the lawn before jumping.
  if(!q.takeoff&&!p.air&&!p.jump&&dist(q.start)>4){
    cancel();S.say('Immy puts her phone away.');return
  }
  if(!q.takeoff&&(p.jump>0||p.air>0))q.takeoff=S.time
  if(q.takeoff){
    if(S.wading&&!q.splash)q.splash=S.time
    if(!S.wading&&!q.splash&&!p.air&&!p.jump){q.takeoff=0;q.n=0;q.sheet=null;S.say('“That’s the grass, Jo. Have another go.”')}
    else if(S.time-q.takeoff>3)cancel()
  }
}
function capture(view,scene){
  const q=session
  if(!q?.takeoff||S.panel||S.menu)return
  if(q.n===1&&S.time-q.takeoff<.342)return
  if(q.n===2&&(!q.splash||S.time-q.splash<.131))return
  const r=dist(q),x=q.x,y=q.y+1.37,z=q.z
  const yaw=atan2(p.x-x,z-p.z),pitch=atan2((q.n===2?.58:1.04)-y,r)
  // Keep the normal drawing buffer size to avoid reallocating shadow and
  // reflection attachments. Read the central portrait before Jo's view.
  scene({...view,x,y,z,yaw,pitch,fov:2*Math.atan(1.75/r),interior:false},true)
  const canvas=S.$('screen')
  if(!q.sheet){
    const sheet=q.sheet=document.createElement('canvas')
    sheet.width=1200;sheet.height=576
    const c=sheet.getContext('2d')
    c.fillStyle='#171b19';c.fillRect(0,0,1200,576)
    c.font='bold 16px monospace';c.fillStyle='#edad5f'
    c.fillText('MW  •  400     WARWICK   /   MATHS POND',20,26)
    c.textAlign='right';c.fillText('IMM   '+S.ui.time()+'    OCT 18',1180,26)
  }
  const c=q.sheet.getContext('2d'),h=canvas.height,w=min(canvas.width,Math.round(h*.76)),dx=20+390*q.n
  c.imageSmoothingQuality='high'
  const width=500*w/h
  c.drawImage(canvas,(canvas.width-w)/2,0,w,h,dx+(380-width)/2,38,width,500)
  c.fillStyle='#edad5f';c.font='16px monospace';c.textAlign='left'
  c.fillText(['01   TAKE OFF','02   HOLD IT','03   BOTH SOCKS'][q.n],dx,562)
  c.textAlign='right';c.fillText('+'+(S.time-q.takeoff).toFixed(2)+' s',dx+378,562)
  S.audio?.pulse(1860,1,.038,.094,'noise',.02,-.18)
  if(++q.n<3)return
  cancel()
  S.darkroom.strip(q.sheet)
}
// Keep the original JPEG on the roll. On the fridge, use one reusable
// monochrome label. A second jump updates the same tile. Removing the
// latest exposure reveals an older one, or the bare door.
let seen,source
function develop(sheet){
  seen=S.darkroom.latestStrip()
  const small=document.createElement('canvas')
  small.width=256;small.height=64
  const ctx=small.getContext('2d')
  ctx.imageSmoothingQuality='high';ctx.drawImage(sheet,0,0,256,64)
  source=small
}
function fridge(){
  const latest=S.darkroom.latestStrip()
  if(!latest){seen=source=G.print=null;return}
  if(seen!==latest){
    seen=latest
    source=null
    const copy=new Image()
    const ready=()=>{if(seen===latest)develop(copy)}
    if(!copy.decode)copy.onload=ready
    copy.src=latest.img
    copy.decode?.().then(ready,()=>{if(copy.naturalWidth)ready()})
  }
  if(!source)return
  G.push(2.356,0,6.709,-Math.PI/2)
  G.push(.045,.992,-.421,0,0,.028)
  G.box(0,0,0,.427,.222,.012,0xf5ead2)
  const slot=G.sign(0,0,-.009,.401,.192,'IMM / 400',0xfff6df,0x211d1a)
  if(slot!==undefined&&source!==G.print?.src)G.print={slot,src:source}
  G.ball(.15,.106,-.023,.049,.048,.026,0xc92825,'metal')
  G.pop();G.pop()
}
S.contact={watching:()=>!!session,offer,prompt,actor,update,cancel,capture,fridge,develop}

})()
