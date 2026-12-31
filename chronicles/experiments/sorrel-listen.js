// Measure the mono recorder through the real Web Audio master, without
// a microphone, speakers, local server or network. Run from project root.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {spawn}=require('node:child_process'),{pathToFileURL}=require('node:url')
const project=process.cwd(),work=path.join(project,'.work','qa','sound-reply')
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const home='game'
const page=path.join(work,'listen.html')
fs.mkdirSync(work,{recursive:true})
const source=fs.readFileSync(path.join(home,'postscript.js'),'utf8')
// Use the same generator and sample windows as the editor. No test hook
// is exported in the playable edition.
const pcm=source.slice(source.indexOf('const rate=24000,cache=[]'),source.indexOf('function stop()'))
const synth=source.slice(source.indexOf('function take(source)'),source.lastIndexOf('})()'))
async function check(home){
  const hz=48000,logs={}
  try{
    // A late cut may have caught a rolling ball, but can't have caught
    // the impact at 0.92. Check the first caption at every possible offset.
    for(const source of [1,2]){
      const raw=get(source),cues=raw.cues
      for(let tick=0;tick<=30;tick++){
        const t=tick/10,clip=cut(raw,tick),inpoint=cues.filter(c=>c[0]<=t&&t<c[1])
        if(clip.length!==7*rate||clip[0]!==0||clip.at(-1)!==0)throw Error('Window '+tick)
        if(inpoint.length!==1)throw Error('Gap or overlap at '+tick)
        const cue=inpoint[0][2]
        if(source===1&&tick>=10&&cue==='A relay clicks')throw Error('Relay went before the cut')
        if(source===2&&tick>=11&&cue==='Two pool balls meet')throw Error('Impact went before the cut')
        for(let i=120;i<clip.length-120;i+=97)
          if(clip[i]!==raw.samples[tick*rate/10+i])throw Error('Sample shift at '+tick)
      }
    }
    for(const [id,mode,tick] of [[0,'immy',0],[1,'lift',20],[2,'gallery',20],[1,'mute',0],[2,'cancel',0]]){
      const S=window.game={volume:mode==='mute'?0:.55}
      await new Promise((ok,no)=>{
        const s=document.createElement('script')
        s.src=home+'/sound.js';s.onload=ok;s.onerror=()=>no(Error('No local sound.js'));document.head.appendChild(s)
      })
      const off=new OfflineAudioContext(1,hz*8,hz)
      S.audio.unlock(off)
      const clip=cut(get(id),tick)
      if(clip.length!==7*rate)throw Error('Length mismatch')
      const player=S.audio.listen(clip,rate)
      if(mode==='cancel')player.stop()
      const ch=(await off.startRendering()).getChannelData(0)
      let peak=0,sum=0,tail=0
      for(let i=0;i<ch.length;i++){
        peak=Math.max(peak,Math.abs(ch[i]))
        if(i<hz*7)sum+=ch[i]**2
        else if(i>hz*7+.01*hz)tail=Math.max(tail,Math.abs(ch[i]))
      }
      const rms=Math.sqrt(sum/(hz*7))
      logs[mode]=[+rms.toFixed(6),+peak.toFixed(6),+tail.toFixed(6)]
      if(mode==='mute'||mode==='cancel'){
        if(peak!==0)throw Error(mode+' produced sound')
      }else if(!(peak<.95&&rms>.001&&tail<.00001))throw Error(mode+' level or tail')
    }
  }catch(e){logs.error=e.message}
  console.info('SORREL_BEGIN'+JSON.stringify(logs)+'SORREL_END')
}
fs.writeFileSync(page,'<!doctype html><base href="../../../"><script src="game/geometry.js"></script><script>'+pcm+synth+
  ';('+check+')('+JSON.stringify(home)+')</script>')
const child=spawn(chrome,['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
  '--disable-background-networking','--disable-component-update','--disable-extensions','--disable-sync',
  '--disable-breakpad','--disable-crash-reporter','--no-first-run','--no-default-browser-check','--enable-logging=stderr',
  pathToFileURL(page).href],{stdio:['ignore','ignore','pipe']})
let tail='',finished=false
function finish(error){
  if(finished)return
  finished=true;clearTimeout(timer)
  if(error){process.exitCode=1;console.error(error)}
  if(child.exitCode===null)child.kill('SIGTERM')
}
const timer=setTimeout(()=>finish('Audio timed out '+tail.slice(-500)),25000)
child.on('error',e=>finish(e.message))
child.on('exit',()=>finish('Browser exited'))
child.stderr.on('data',buf=>{
  tail=(tail+buf.toString()).slice(-12000)
  const reply=/SORREL_BEGIN(.+?)SORREL_END/.exec(tail)
  if(!reply)return
  const data=JSON.parse(reply[1])
  console.log('RMS / peak / tail',data)
  finish(data.error)
})
