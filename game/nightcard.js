// A personal running order made from the seven venue stamps, including
// old saves. Nothing here needs a microphone, an asset or a new save key.
;(()=>{
'use strict'
const S=game,venues=S.story.afterDark
const names=()=>[...new Set(S.jobs.stamps||[])].filter(v=>venues.includes(v))
const complete=()=>Array.isArray(S.jobs.stamps)&&venues.every(name=>S.jobs.stamps.includes(name))
const rate=24000,pi=Math.PI
const voices={
  Smack:['SMACK','A stamp on the pad. One on your wrist.',1.25],
  Neon:['NEON','A coat hanger rattles on the rail.',1.31],
  "Kelsey's":['KELSEY’S','The black drops into the pocket.',1.53],
  Shades:['SHADES','A train goes over the bridge.',1.81],
  'The Copper Rooms':['COPPER ROOMS','A biro circles a name on a receipt.',1.38],
  'The Dirty Duck':['DIRTY DUCK','Two glasses touch. One on the bar.',1.42],
  Kasbah:['KASBAH','The flash. A strip of photos printing.',1.7],
  'Lower Avenue':['LOWER AVE','The toaster springs up. A plate slides over.',2.03]
}
const colours=['#245873','#b03150','#226653','#924226','#38519a','#982e44','#226b73','#a03c22']
// Each take starts at a known offset, including in the silent player.
// Brief impacts excite a damped resonance. Friction uses a band of noise.
// Seeds are tied to each room so changing the itinerary only changes order.
function sequence(order){
  const cues=[]
  let duration=0
  for(const name of [...order,'Lower Avenue']){
    const [short,line,len]=voices[name]
    cues.push({name,short,line,at:duration,len})
    duration+=len
  }
  return {cues,duration}
}
function record({cues,duration}){
  const samples=new Float32Array(Math.round(duration*rate))
  for(let {name,at,len} of cues){
    const rng=G.rand(1234+venues.indexOf(name)*13)
    function sound(delay,length,hz,level,width=0,rise=.002){
      const first=Math.round((at+delay)*rate),n=Math.round(length*rate)
      const a=pi*2*hz/rate,r=Math.exp(width?-pi*width/rate:-5.7/n)
      const k=2*r*Math.cos(a),q=r*r
      const gain=Math.sqrt(3*(1-q)*(1+q-k*k/(1+q)))
      let x=0,y=width?0:-Math.sin(a)/r
      for(let i=0;i<n;i++){
        const v=k*x-q*y+(width?(2*rng()-1)*gain:0)
        const envelope=Math.min(1,i/(rise*rate),(n-i)/(.51*n))
        samples[first+i]+=level*v*envelope
        y=x;x=v
      }
    }
    function click(t,f,k=1){
      sound(t,.029,f*2.31,.069*k,1230)
      sound(t,.066,380,.054*k,510)
      sound(t,.193,f,.157*k)
    }
    sound(.015,len-.04,278,.008,286,.145)
    switch(name){
      case 'Neon':
        sound(.13,.467,2570,.047,1789,.14)
        for(let t of [.36,.428,.593,.727]){
          click(t,1180,.47)
          sound(t,.49,2587,.056)
          sound(t,.42,3895,.026)
        }
        break
      case 'Smack':
        for(let t of [.207,.702]){
          click(t,133,1.34)
          sound(t+.049,.17,1820,.046,1190,.021)
          sound(t+.168,.106,654,.044,578,.019)
        }
        break
      case "Kelsey's":
        click(.113,1590);click(.278,1710,.82)
        sound(.287,.465,275,.028,118,.061)
        for(let t of [.746,.854,1.013])click(t,172,.92)
        sound(1.028,.455,203,.052,144,.013)
        break
      case 'Shades':
        sound(.025,1.745,175,.052,133,.587)
        sound(.071,1.673,1208,.028,1011,.492)
        for(let t of [.325,.414,.917,1.006,1.441,1.53])click(t,208,.57)
        break
      case 'The Copper Rooms':
        click(.105,461,.41)
        for(let j=0;j<6;j++){
          const t=.19+.147*j
          sound(t,.182,2911,.053,1923,.045)
          sound(t,.146,710+61*j,.024,276,.041)
        }
        click(1.156,604,.46)
        break
      case 'The Dirty Duck':
        sound(.114,.768,1591,.121);sound(.115,.47,2684,.047);sound(.117,.33,3837,.035)
        sound(.164,.69,1701,.067)
        click(.803,187,1.1);sound(.804,.558,1216,.058)
        break
      case 'Kasbah':
        click(.109,734,.88);click(.194,587,.57)
        sound(.301,.987,381,.032,75,.105)
        for(let j=0;j<8;j++)sound(.52+.105*j,.087,1362,.052,803)
        sound(1.317,.282,3056,.045,821,.07)
        break
      case 'Lower Avenue':
        click(.212,137,1.32);sound(.237,.42,2117,.082)
        for(let j=0;j<5;j++)click(.25+.047*j,863,.48-.084*j)
        sound(.771,.628,805,.043,472,.131)
        click(1.324,256,.89);sound(1.332,.625,2378,.049)
    }
  }
  return samples
}
const width=536,height=213
// A second clue to each sound, on the opposite side from the punch.
const drawings={
  Smack:'M-7 7H7M-7 4V1H-3V-1Q-6-8 0-8Q6-8 3-1V1H7V4Z',
  Neon:'M-2-5A2.4 2.4 0 1 1 0-3V-1L9 4V5H-9V4L0-1',
  "Kelsey's":'M7 0A7 7 0 1 0 -7 0A7 7 0 1 0 7 0M0 0C-8-5 8-5 0 0C-8 5 8 5 0 0',
  Shades:'M-6 7L-3-7H3L6 7M-6 3H6M-5-1H5M-4-4H4',
  'The Copper Rooms':'M-7 7L-6 2L4-7L7-4L-2 6ZM1-4L4-1',
  'The Dirty Duck':'M-8-5L-3-7L1 4L-2 5ZM-6-2L-2-4M8-5L3-7L1 4L4 5ZM6-2L3-4',
  Kasbah:'M-8 6V-4H-4L-3-7H3L4-4H8V6ZM3 1A3 3 0 1 0 -3 1A3 3 0 1 0 3 1',
  'Lower Avenue':'M-7 6V-2H7V6ZM-5-2V-5Q-5-9 3-7V-2M4 1V3'
}
// A punched ticket, with a fold in the middle. The last impression is
// drawn in pencil until the end of the tape reaches the kitchen.
function ticket(canvas,cues,playing,reveal){
  const ctx=canvas.getContext('2d'),rng=G.rand(1018)
  const ink='#273d44',paper='#f6dfaf'
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,width,height)
  ctx.fillStyle=paper;ctx.fillRect(4,2,width-8,height-4)
  function dot(x,y,r){
    ctx.beginPath();ctx.arc(x,y,r,0,pi*2);ctx.fill()
  }
  ctx.globalCompositeOperation='destination-out'
  for(let y=7;y<height;y+=10)for(let x of [4,width-4])dot(x,y,2.45)
  ctx.globalCompositeOperation='source-over'
  const shade=ctx.createLinearGradient(204,0,321,0)
  for(let [t,v] of [[0,'#21191200'],[.5,'#3d251536'],[.51,'#ffffeb49'],[1,'#ffffeb00']])shade.addColorStop(t,v)
  ctx.fillStyle=shade;ctx.fillRect(12,2,width-24,height-4)
  ctx.fillStyle='#512f1412'
  for(let j=0;j<1174;j++)ctx.fillRect(13+510*rng(),4+205*rng(),.55+rng(),1.13)
  ctx.fillStyle=ink;ctx.font='800 15px "Avenir Next", sans-serif'
  ctx.textAlign='left';ctx.fillText('LATE RETURN     /     LEAMINGTON SPA',20,25)
  ctx.textAlign='right';ctx.font='bold 13px Menlo, monospace';ctx.fillText('OCT    2018',width-20,25)
  ctx.strokeStyle=ink;ctx.lineWidth=1.2
  ctx.beginPath();ctx.moveTo(19,34);ctx.lineTo(width-19,34);ctx.stroke()
  ctx.textAlign='center'
  for(let j=0;j<cues.length;j++){
    const {name,short}=cues[j],here=playing===j
    const blank=j===7&&!reveal
    const k=venues.indexOf(name),colour=blank?'#8e7459':colours[k<0?7:k]
    const x=81+(j%4)*124.7,y=84+Math.floor(j/4)*78
    ctx.save()
    ctx.translate(x,y);ctx.rotate((rng()-.5)*.169)
    ctx.strokeStyle=ctx.fillStyle=colour
    ctx.lineWidth=blank?1.5:2
    if(blank)ctx.setLineDash([3,4])
    ctx.beginPath();ctx.roundRect(-54,-29,108,58,5);ctx.stroke()
    if(here)ctx.fill()
    ctx.fillStyle=ctx.strokeStyle=here?paper:colour
    if(!blank){
      ctx.lineWidth=.8
      ctx.beginPath();ctx.roundRect(-50,-25,100,50,2);ctx.stroke()
    }
    ctx.font='bold 13px Menlo,monospace'
    ctx.fillText(blank?'?':'0'+(j+1),0,-6)
    ctx.font='900 13.5px "Avenir Next",sans-serif'
    ctx.fillText(blank?'ONE MORE':short,0,14,95)
    if(!blank){
      ctx.save()
      ctx.translate(32,-10);ctx.lineWidth=1.7
      ctx.lineJoin=ctx.lineCap='round'
      ctx.stroke(new Path2D(drawings[name]))
      ctx.restore()
      ctx.globalCompositeOperation='destination-out'
      dot(-33,-10,5.34)
    }
    ctx.restore()
  }
}
let player=null
function stop(){
  if(!player)return
  player.source?.stop()
  player.watch.disconnect()
  cancelAnimationFrame(player.frame)
  player=null
}
function open(play=false){
  if(!complete())return
  stop()
  const order=names(),take=sequence(order)
  const intro='Immy’s put the sounds in the order you went round. Dev turns the card over. “You missed one. Free entry. We’re always the last three to leave.”'
  const end='Half four on Lower Avenue. Only one slot works. Immy cuts the first slice into three long strips so you can all start together.'
  const buttons=[[play?'Play from the start':'Play the card',()=>open(true)],['Put it in your pocket']]
  if(play)buttons.unshift(['Next sound'])
  S.ui.card('souvenir','Night card   /   7 of 7','The eighth stamp',
    '<p>'+intro+'</p><canvas class="nightStamp" style="display:block;width:100%" aria-label="Night card" role="img"></canvas>'+
    '<p style="margin-top:10px;color:var(--mint)" aria-live="polite"></p>',buttons)
  const article=S.$('sheet').querySelector('.passage')
  const canvas=article.querySelector('canvas'),caption=article.lastElementChild
  canvas.width=width*2;canvas.height=height*2
  canvas.setAttribute('aria-label',order.join(', ')+', one more stop')
  if(!play){
    ticket(canvas,take.cues,-1,false)
    caption.textContent=(!!S.touch?.active?'After hours':'B')+'  ·  Night card to hear it again.'
    return
  }
  const actions=S.$('sheet').querySelectorAll('.actions button')
  const samples=S.volume?record(take):null
  const handle=player={frame:0,index:-1}
  handle.watch=new MutationObserver(()=>{if(player===handle&&!canvas.isConnected)stop()})
  handle.watch.observe(S.$('sheet'),{childList:true})
  function draw(i){
    if(i===handle.index)return
    handle.index=i
    ticket(canvas,take.cues,i,i===7)
    const cue=take.cues[i]
    caption.textContent=cue.name+'  ·  '+cue.line
    if(i===7){
      article.firstElementChild.textContent=end
      canvas.setAttribute('aria-label',order.join(', ')+', Lower Avenue')
      actions[0].textContent='Find the kitchen'
    }
  }
  function start(i){
    cancelAnimationFrame(handle.frame)
    handle.source?.stop()
    const at=take.cues[i].at
    handle.source=samples?S.audio?.listen?.(samples.subarray(Math.round(rate*at)),rate):null
    const begin=performance.now()
    function playHead(){
      if(player!==handle)return
      if(!canvas.isConnected){stop();return}
      const t=at+(handle.source?.elapsed()??(performance.now()-begin)/1000)
      while(i+1<take.cues.length&&take.cues[i+1].at<=t)i++
      draw(i)
      if(t<take.duration)handle.frame=requestAnimationFrame(playHead)
      else handle.source=null
    }
    playHead()
  }
  actions[0].onclick=()=>{
    if(handle.index<7)return start(handle.index+1)
    stop();S.ui.close();window.homeTable?.findHome()
  }
  start(0)
}
S.nightCard={complete,open}
// Keep the hob ingredients, kettle and washing-up clear. This corner is
// on the near end of the two-unit worktop, just inside the kitchen door.
const home=rooms.all.find(a=>a.name==='Jo’s house')
if(home){
  const draw=home.animate
  home.animate=t=>{
    draw(t)
    const {box:B,cyl:C,push:T,pop:P}=G
    const chrome=0xb1ad96,black=0x262938,cream=0xe6dfc3
    T(-2.39,1.05,6.124,pi/2)
    B(0,.022,0,.303,.033,.207,black)
    B(0,.116,0,.292,.172,.195,cream,'metal')
    for(const side of [-1,1]){
      C(.146*side,.116,0,.154,.171,.196,cream,'metal')
      B(0,.203,.041*side,.248,.013,.069,chrome,'metal')
      B(0,.21,.041*side,.207,.008,.043,black)
    }
    B(.169,.214,.041,.068,.009,.046,0xa62e2a)
    B(.15,.131,-.098,.009,.095,.006,black)
    B(.15,.17,-.116,.04,.012,.043,black)
    C(.10,.085,-.104,.041,.021,.041,black,'metal',0,pi/2)
    if(complete()){
      T(-.056,.004,-.139,.08)
      B(0,0,0,.161,.005,.086,0xffdfa2)
      for(let n=0;n<8;n++)B(.056-n%4*.037,.004,n<4?.017:-.017,.028,.002,.026,n===7?0xae3437:0x257969)
      P()
    }
    P()
  }
}
})()
