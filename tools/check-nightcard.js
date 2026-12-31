// Collect all seven stamps through the live search and F controls. Resume
// the same save in another Chrome process. No direct writes to progress.
// Optional single runs: --intro, --playing, --finish, --listen (mixed WAV),
// --toast, --lentils, --potatoes, --cook (hear it again while making dinner).
'use strict'
const fs=require('node:fs'),path=require('node:path'),url=require('node:url'),{spawnSync,spawn}=require('node:child_process')
const root=path.join(__dirname,'..'),desk=path.join(root,'.work','nightcard')
function journey(){
  const S=game,el=s=>document.querySelector(s),sheet=()=>el('#sheet')
  const orders=[
    ['Kasbah','Neon','The Dirty Duck','Shades','Smack',"Kelsey's",'The Copper Rooms'],
    ['Shades',"Kelsey's",'The Copper Rooms','Neon','Smack','The Dirty Duck','Kasbah']
  ]
  const q=S.query,trip=+q.get('trip'),order=orders[trip]
  const resume=!!S.readSave(),save=x=>{
    const raw=encodeURIComponent(JSON.stringify(x))
    if(q.get('stop')==='listen')console.info('PIPN_RESULT'+raw+'PIPN_END')
    else document.body.dataset.card=raw
  }
  const report={state:resume?'resume':'fresh',trip,checks:0}
  const envelope=()=>el('#sheet canvas')
  const label=()=>el('#sheet [aria-live]')?.textContent||''
  const expect=(test,what)=>{
    if(!test)throw Error(what+' / '+S.panel+' / '+S.near?.name+' / '+sheet().textContent.slice(0,120))
    report.checks++
  }
  const input=(type,code)=>document.dispatchEvent(new KeyboardEvent(type,{code,key:code.at(-1),bubbles:true,cancelable:true}))
  const tick=()=>{if(!S.panel)S.update(1/60)}
  const key=code=>{input('keydown',code);tick();input('keyup',code)}
  function click(word,where='#sheet'){
    const all=[...document.querySelectorAll(where+' button')]
    const b=all.find(b=>b.textContent.trim()===word)||all.find(b=>b.textContent.includes(word))
    expect(b,'Button '+word)
    b.click();tick()
  }
  function visit(name){
    key('KeyM')
    const field=el('#search')
    expect(field,'Map')
    field.value=name;field.dispatchEvent(new Event('input'))
    click(name,'#results');click('Fast travel','.directions')
    expect(!S.panel&&S.near?.name===name,'Arrival '+name)
    frame()
  }
  function frame(){
    S.render();expect(!S.renderer.gl.getError()&&!S.renderer.gl.isContextLost(),'Game frame')
  }
  function stop(stage){
    report.stage=stage
    if(q.get('stop')!==stage)return false
    save(report);return true
  }
  async function play(){
    const ac=q.get('stop')==='listen'&&new OfflineAudioContext(2,14*24000,24000)
    if(ac)S.audio.unlock(ac)
    let calls=0,stops=0
    const listen=S.audio.listen
    S.audio.listen=(pcm,rate)=>{
      if(!calls){
        let peak=0,energy=0,hash=0
        for(let i=0;i<pcm.length;i++){
          peak=Math.max(peak,Math.abs(pcm[i]));energy+=pcm[i]*pcm[i]
          hash=Math.imul((hash^(pcm[i]*32767|0)),16777619)>>>0
        }
        const rms=Math.sqrt(energy/pcm.length)
        expect(peak<1&&peak>.08&&rms>.004&&rms<.19,'Audible, unclipped buffer')
        Object.assign(report,{frames:pcm.length,rate,hash,peak,rms})
      }
      if(calls%8===0)expect(pcm.length===report.frames,'Replay length')
      calls++
      const transport=listen(pcm,rate)
      expect(transport,'Audio transport')
      return {...transport,stop(){stops++;transport.stop()}}
    }
    expect(S.menu,'Title')
    click(resume?'Continue':'Free roam','#opening')
    expect(S.free&&!S.panel&&S.stage===0,'Free roam')
    if(!resume){
      key('KeyB');click('Night card')
      expect(!envelope()&&sheet().textContent.includes('Still to go'),'Before collection')
      key('Escape')
      for(let [i,name] of order.entries()){
        visit(name);key('KeyF')
        if(!i)click('Wait until 7 pm')
        click('Punch the night card')
        expect(S.jobs.stamps.join('/')===order.slice(0,i+1).join('/'),'Stamp '+name)
        expect(!!envelope()===(i===6),'Unlock exactly once')
        if(!i){
          key('KeyF');click('Punch the night card')
          expect(!envelope()&&S.jobs.stamps.length===1,'Repeat before completion')
        }
      }
    }else{
      expect(S.nightCard.complete(),'Old card restored')
      key('KeyB');click('Night card')
    }
    expect(envelope()?.getAttribute('aria-label')===order.join(', ')+', one more stop','Personal order')
    expect(S.readSave().jobs.stamps.join('/')===order.join('/'),'Same order on disk')
    if(stop('intro'))return
    if(ac){
      // Allow earlier interface clicks to decay. Pump one animation frame
      // at the centre of each cue on the actual game audio clock.
      const checks=[.5,1.35,2.85,4.21,5.87,7.42,8.86,10.31,11.96].map(t=>ac.suspend(t))
      const render=ac.startRendering()
      await checks[0]
      const first=Math.round(ac.currentTime*24000),native=window.requestAnimationFrame
      let frame
      window.requestAnimationFrame=f=>{frame=f;return 0}
      click('Play the card')
      for(let [i,name] of [...order,'Lower Avenue'].entries()){
        await ac.resume();await checks[i+1];frame()
        expect(label().startsWith(name+'  ·  '),'Timed caption '+name)
      }
      window.requestAnimationFrame=native
      await ac.resume()
      const data=await render,l=data.getChannelData(0),r=data.getChannelData(1)
      let peak=0,rms=0,audio=''
      for(let i=first;i<first+report.frames;i+=2){
        const x=(l[i]+l[i+1]+r[i]+r[i+1])*.25,n=Math.round(x*32767)
        peak=Math.max(peak,Math.abs(x));rms+=x*x
        audio+=String.fromCharCode(n&255,(n>>8)&255)
      }
      const encoded=btoa(audio)
      for(let j=0;j<encoded.length;j+=1600)console.info('PIPN_PCM'+encoded.slice(j,j+1600)+'PIPN_END')
      rms=Math.sqrt(rms*2/report.frames)
      expect(peak<1&&rms>.002&&rms<.19&&calls===1,'One uninterrupted mixed take')
      Object.assign(report,{mixedPeak:peak,mixedRms:rms})
      stop('listen');return
    }
    click('Play the card')
    for(let [i,name] of [...order,'Lower Avenue'].entries()){
      if(i)key('Enter')
      expect(label().startsWith(name+'  ·  '),'Caption '+name)
      if(i===2&&stop('playing'))return
    }
    expect(sheet().textContent.includes('three long strips'),'Eighth stamp')
    expect(calls===8&&stops===7,'Seeking releases each previous take')
    if(stop('finish'))return
    click('Play from the start');expect(label().startsWith(order[0]),'Replay')
    key('Escape');expect(!S.panel,'Dismiss')
    if(resume)visit(order.at(-1))
    key('KeyF');click('Punch the night card')
    expect(!S.panel&&S.jobs.stamps.length===7,'Duplicate dismissed')
    const v=S.volume
    S.volume=0;key('KeyB');click('Night card');click('Play the card')
    for(let i=0;i<7;i++)key('Enter')
    expect(label().startsWith('Lower Avenue')&&calls===9,'Silent playback and captions')
    key('Enter');S.volume=v;S.audio.listen=listen
    click('Fast travel home');frame();key('KeyE')
    expect(S.room?.name==='Jo’s house','Visit home')
    function walk(x,z){
      const p=rooms.worldPoint(S.room,x,z)
      for(let i=0;i<340&&world.dist(S.p,p)>.06;i++){
        S.yaw=Math.atan2(p.x-S.p.x,S.p.z-p.z);S.keys.add('KeyW');tick()
      }
      S.keys.clear()
      expect(world.dist(S.p,p)<.07,'Walk to '+x+', '+z)
    }
    const mode=q.get('stop')
    const food={toast:'Bread',cook:'Bread',lentils:'Red lentils',potatoes:'Potatoes'}[mode]
    walk(.133,1.715);walk(.133,6.816)
    if(food){
      walk(1.465,6.785);key('KeyF');click(food)
      expect(S.jobs.house.food===['Bread','Red lentils','Potatoes'].indexOf(food)+1,'Ingredients on board')
    }
    walk(-1.522,6.294)
    if(!S.first)key('KeyV')
    S.yaw=S.room.yaw-1.359;S.pitch=-.562;frame()
    expect(S.free&&S.stage===0&&S.jobs.stamps.length===7,'Story and stamps intact')
    if(mode==='cook'){
      key('KeyB');click('Night card');click('Play the card')
      for(let i=0;i<8;i++)key('Enter')
      click('Back to the house')
      expect(S.room?.name==='Jo’s house'&&S.jobs.house.food===1,'Still carrying bread')
      walk(-1.42,7.704);key('KeyF');click('Toasties')
      walk(-1.118,9.52);key('KeyF');click('Pass the pan')
      expect(S.jobs.house.plates===1&&S.jobs.house.recipes===1,'Completed meal')
      click('Wash up');key('KeyJ');click('Resume story')
      expect(!S.free&&S.stage===0&&S.jobs.stamps.length===7,'Story kept the stamps')
      key('KeyB');click('Night card')
      expect(envelope()&&!S.free&&S.stage===0,'Story can replay keepsake')
    }
    if(food)report.stage=mode
    save(report)
  }
  play().catch(e=>{report.error=e.stack;save(report)})
}
fs.mkdirSync(desk,{recursive:true})
const page=path.join(desk,'test.html'),base=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
const copy=base.replace('<head>','<head><base href="../../">').replace('try{game.start()}',()=> 'window.runTests='+journey+';try{game.start()}')
if(!copy.includes('window.runTests=function journey'))throw Error('No launcher hook')
fs.writeFileSync(page,copy)
const stop=process.argv.find(f=>['--intro','--playing','--finish','--listen','--toast','--lentils','--potatoes','--cook'].includes(f))?.slice(2)||''
const size=process.argv.find(f=>/^--[0-9]+,[0-9]+$/.test(f))?.slice(2)||'1280,800'
const session=Date.now(),hashes=[]
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
function openArgs(trip,stateName){
  const file=url.pathToFileURL(page).href+'?test=1&title&save&nightSession='+session+'&trip='+trip+'&stop='+stop
  return [
    '--headless','--user-data-dir='+path.join(desk,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
    '--window-size='+size,'--hide-scrollbars',
    ...(stop==='listen'?['--enable-logging=stderr']:['--virtual-time-budget=1200','--dump-dom',
    '--screenshot='+path.join(desk,'card'+trip+'-'+(stop||stateName)+'.png')]),file
  ]
}
function result(raw){
  const d=JSON.parse(decodeURIComponent(raw))
  if(d.error)throw Error(d.error)
  console.log('Night card ·',JSON.stringify(d))
  return d
}
// Offline rendering uses the audio thread. Let it finish in real time
// without Chrome’s screenshot clock racing ahead. Save a mono review copy.
if(stop==='listen'){
  const child=spawn(chrome,openArgs(0),{stdio:['ignore','ignore','pipe']})
  let log='',done=false
  const end=err=>{
    if(done)return
    done=true;clearTimeout(timeout)
    if(err){console.error(err);process.exitCode=1}
    if(child.exitCode===null)child.kill('SIGTERM')
  }
  const timeout=setTimeout(()=>end('Night card audio timed out: '+log.slice(-260)),45000)
  child.on('error',end);child.on('exit',()=>end('Early exit '+log.slice(-260)))
  child.stderr.on('data',buf=>{
    log=(log+buf).slice(-900000)
    const raw=log.match(/PIPN_RESULT(.+?)PIPN_END/)?.[1]
    if(!raw)return
    try{
      const d=result(raw)
      const pcm=Buffer.from(Array.from(log.matchAll(/PIPN_PCM(.+?)PIPN_END/g),m=>m[1]).join(''),'base64')
      if(pcm.length!==d.frames||!d.mixedRms)throw Error('Truncated souvenir')
      const h=Buffer.alloc(44)
      h.write('RIFF');h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16)
      h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(12000,24);h.writeUInt32LE(24000,28)
      h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40)
      fs.writeFileSync(path.join(desk,'card.wav'),Buffer.concat([h,pcm]))
      end()
    }catch(e){end(e)}
  })
}else{
 for(const trip of [0,1]){
  for(const state of ['fresh','resume']){
    const cmd=spawnSync(chrome,openArgs(trip,state),{encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024})
    if(cmd.error)throw cmd.error
    const raw=cmd.stdout.match(/data-card="([^"]+)"/)?.[1]
    if(!raw||cmd.status||!cmd.stdout.includes('id="fault" hidden'))
      throw Error(cmd.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||raw||cmd.stderr.slice(-300))
    const d=result(raw)
    if(d.state!==state||d.trip!==trip)throw Error('Wrong journey')
    if(stop)break
    if(state==='fresh')hashes.push(d.hash)
    if(d.hash!==hashes[trip])throw Error('Different recording after Continue')
  }
  if(stop)break
 }
 if(!stop&&hashes[0]===hashes[1])throw Error('Two different routes gave the same recording')
}
