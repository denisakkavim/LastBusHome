// A mono aircheck from the field book. All cues are the game's own
// sound effects. The desk never opens an input device or reads a path.
;(()=>{
'use strict'
const S=game, rate=24000, bridge=window.webkit?.messageHandlers?.journeyFile
const {abs,round,max,min,floor}=Math
const pad=n=>String(n).padStart(2,'0')
const time=n=>pad(floor(n/60))+':'+pad(floor(n%60))+'.'+floor(n*10)%10
const header='data:audio/wav;base64,'
let desk
// Schedule the real cue descriptions on an independent clock. In mono
// the hiss at a bus stop doesn't depend on which ear heard it live.
async function bounce(program,gap){
  const rng=G.rand(181018), order=[]
  let end=.11
  for(const s of program.list){
    const duration=s.clip==='car'?2.49:gap(s.clip)*.001
    order.push({clip:s.clip,label:s.air,at:end,duration})
    end+=duration
  }
  const offline=new OfflineAudioContext(1,Math.ceil((end+.18)*rate),rate)
  const grain=offline.createBuffer(1,4*rate,rate)
  const data=grain.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=rng()*2-1
  for(const item of order){
    const start=item.at
    const pulse=(f,to,len,level,type='sine',delay=0,pan=0,rise=.008,hold=0)=>{
      const t=start+delay,g=offline.createGain(),v=g.gain
      g.connect(offline.destination)
      v.setValueAtTime(0,t)
      v.linearRampToValueAtTime(level,t+min(len*.35,rise))
      if(hold>rise&&hold<len)v.linearRampToValueAtTime(level*.67,t+hold)
      v.exponentialRampToValueAtTime(.0001,t+len)
      if(type==='noise'){
        const q=offline.createBiquadFilter(),s=offline.createBufferSource()
        q.type='bandpass';q.frequency.value=f;q.Q.value=.8
        s.buffer=grain;s.connect(q);q.connect(g)
        s.start(t,rng()*1.37);s.stop(t+len+.03)
      }else{
        const s=offline.createOscillator()
        s.type=type;s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(to,t+len)
        s.connect(g);s.start(t);s.stop(t+len+.03)
      }
    }
    pulse.wave=(data,offset)=>{
      const b=offline.createBuffer(1,data.length,rate)
      b.getChannelData(0).set(data)
      const source=offline.createBufferSource()
      source.buffer=b;source.connect(offline.destination);source.start(start+offset)
    }
    S.audio.cue(item.clip,pulse,rng)
  }
  const rendered=await offline.startRendering(),a=rendered.getChannelData(0)
  let peak=0
  for(const x of a)peak=max(peak,abs(x))
  if(!peak||!Number.isFinite(peak))throw Error('The desk received an empty recording')
  // Keep just under two dB headroom. Listen to the same quantised sample
  // values we hand to the file picker, via the normal in-game master.
  const pcm=new Uint8Array(44+a.length*2),w=new DataView(pcm.buffer)
  const word=(p,n)=>w.setUint16(p,n,true),size=(p,n)=>w.setUint32(p,n,true)
  const mark=(p,s)=>{for(let i=0;i<s.length;i++)pcm[p+i]=s.charCodeAt(i)}
  mark(0,'RIFF');size(4,pcm.length-8);mark(8,'WAVEfmt ');size(16,16)
  word(20,1);word(22,1);size(24,rate);size(28,2*rate);word(32,2);word(34,16)
  mark(36,'data');size(40,pcm.length-44)
  for(let i=0;i<a.length;i++){
    const y=round(a[i]*(26500/peak))
    w.setInt16(44+2*i,y,true);a[i]=y/32768
  }
  return {samples:a,order,pcm,length:a.length/rate}
}
async function keep(mix){
  if(bridge){
    let data=''
    for(let i=0;i<mix.pcm.length;i+=16384)data+=String.fromCharCode(...mix.pcm.subarray(i,i+16384))
    return bridge.postMessage({operation:'tape',data:header+btoa(data)})
  }
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([mix.pcm],{type:'audio/wav'}))
  a.download='Last Bus Home - On air.wav'
  document.body.appendChild(a)
  try{a.click();return {status:'requested'}}
  finally{a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
}
function trace(canvas,mix){
  const c=canvas.getContext('2d'),h=canvas.height,w=canvas.width
  c.clearRect(0,0,w,h)
  const sample=mix.samples
  for(let i=0;i<w;i+=3){
    let peak=0
    for(let j=floor(i*sample.length/w),end=floor((i+3)*sample.length/w);j<end;j++)peak=max(peak,abs(sample[j]))
    c.fillStyle='#a4e8c9'
    const p=max(1,Math.sqrt(peak)*h*.51)
    c.fillRect(i,h*.5-p,2,p*2)
  }
  for(const row of mix.order){
    c.fillStyle='#f9be5d'
    c.fillRect(floor(row.at/mix.length*w),0,2,h)
  }
}
function stop(){
  if(!desk)return
  const d=desk;desk=null;d.source?.stop()
  cancelAnimationFrame(d.frame)
}
function exit(back){
  stop();S.ui.close()
  if(back)S.story.journal()
}
function sync(){
  const d=desk
  if(!d?.mix)return
  if(S.panel!=='aircheck'){stop();return}
  const t=min(d.mix.length,(d.source?.elapsed()||0)+d.offset)
  const beat=t/d.mix.length
  d.root.style.setProperty('--play',beat*100+'%')
  d.root.style.setProperty('--spin',t*192+'deg')
  d.clock.textContent=time(t)+'  /  '+time(d.mix.length)
  for(const [i,row] of d.list.entries()){
    const x=d.mix.order[i]
    row.classList.toggle('reading',t>=x.at-.002&&t<x.at+x.duration)
  }
  if(d.source){
    if(t>=d.mix.length){d.source=null;d.offset=0;d.play.textContent='Play again';return}
    d.frame=requestAnimationFrame(sync)
  }
}
function listen(i){
  const d=desk
  if(!d?.mix||d.busy)return
  S.audio.unlock()
  cancelAnimationFrame(d.frame)
  if(d.source){
    d.offset+=d.source.elapsed()
    d.source.stop();d.source=null
    if(i===undefined){d.play.textContent='Resume';sync();return}
  }
  if(i!==undefined)d.offset=d.mix.order[i].at
  if(d.offset>=d.mix.length-.03)d.offset=0
  const part=d.mix.samples.subarray(round(d.offset*rate))
  d.source=S.audio.listen(part,rate)
  if(!d.source){d.note.textContent='Choose Play to start the sound.';return}
  d.play.textContent='Pause'
  sync()
}
async function save(){
  const d=desk
  if(!d?.mix||d.busy)return
  if(d.source)listen()
  d.busy=true;d.button.disabled=true;d.note.textContent='Writing the WAV…'
  try{
    const result=await keep(d.mix)
    d.note.textContent=({ok:'WAV saved',requested:'Check browser downloads',cancel:'Save cancelled'})[result?.status]||'Save failed'
  }catch{d.note.textContent='Couldn’t save WAV'}
  finally{d.busy=false;d.button.disabled=false}
}
function key(e){
  if(e.metaKey||e.ctrlKey||e.altKey)return
  if(S.panel==='journal'&&e.code==='KeyK'&&S.stage){
    e.preventDefault();e.stopImmediatePropagation()
    if(!e.repeat)document.querySelector('#sheet .radioCopy')?.click()
    return
  }
  if(!desk||S.panel!=='aircheck')return
  if(e.code==='Tab')return
  if(e.code==='Enter'&&e.target instanceof HTMLButtonElement)return
  e.preventDefault();e.stopImmediatePropagation()
  if(e.repeat||desk.busy)return
  if(e.code==='Escape'||e.code==='KeyJ')return exit(true)
  if(e.code==='Space'||e.code==='Enter')return listen()
  if(e.code==="KeyS")return desk.saving=save()
  if(/^Digit[1-5]$/.test(e.code)&&+e.code.charAt(5)<=desk.list.length)listen(+e.code.charAt(5)-1)
}
document.addEventListener('keydown',key,true)
function open(program,gap){
  stop()
  const header=program.final?'Student radio   /   Transmission copy':'Field recorder   /   Work in progress'
  const sub=program.final?'Recorded in Warwickshire':'Your marked takes, or the last three recorded.'
  const d=desk={offset:0}
  const w=S.ui.panel('aircheck',
    '<section id="dub"><header><span>'+header+'</span><button class="back"><kbd>Esc</kbd> Field book</button></header>'+
    '<div class="spool"><div class="inlay"><div><span>A</span> OCT   2018   /   JO</div><h1>'+program.title+'</h1>'+
    '<div class="window"><i></i><s></s><i></i></div><div class="bands"></div></div>'+
    '<label>NORMAL POSITION <span>MW   /   018</span></label></div>'+
    '<div class="cut"><h2>'+sub+'</h2><div class="cue"></div></div>'+
    '<div class="levels"><canvas width="1800" height="110" aria-label="Waveform"></canvas><i></i></div>'+
    '<div class="read"><span>MONO &nbsp; 24 kHz &nbsp; 16 BIT</span><output>Making a copy…</output></div>'+
    '<footer><button disabled class="hear"><kbd>Space</kbd> <span>Play</span></button><b role="status"></b>'+
    '<button disabled class="keep"><kbd>S</kbd> Save WAV</button></footer></section>')
  const q=t=>w.querySelector(t)
  d.root=q('#dub');d.clock=q('output');d.note=q('[role=status]');d.button=q('.keep');d.play=q('.hear span')
  d.list=program.list.map((s,i)=>{
    const b=document.createElement('button')
    b.innerHTML='<kbd>'+(i+1)+'</kbd><span>'+s.air+'</span><small></small>'
    b.disabled=true;b.onclick=()=>listen(i)
    q('.cue').append(b);return b
  })
  q('.back').onclick=()=>{if(!d.busy)exit(true)}
  q('.hear').onclick=()=>listen();d.button.onclick=save
  d.ready=bounce(program,gap).then(mix=>{
    if(desk!==d)return
    d.mix=mix
    d.list.forEach((row,i)=>{
      row.querySelector('small').textContent=time(mix.order[i].at)
      row.disabled=false
    })
    trace(q('canvas'),mix)
    d.button.disabled=q('.hear').disabled=false
    d.root.dataset.ready='yes'
    sync()
  }).catch(e=>{
    if(desk===d){d.clock.textContent='Copy unavailable';d.note.textContent='Return to the field book to try again.'}
    if(S.test)console.error(e)
  })
}
S.tape={open,stop}
if(S.test)S.tape.test=()=>desk
})()
