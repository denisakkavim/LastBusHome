// Use the real title, pause menu, storage, Blob, File and separate slots.
// Replace only the final OS download and file picker with in-memory files.
// No player key, real Downloads folder or external service is touched.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
async function trip(){
  const S=game,key='pip-phase',phase=sessionStorage.getItem(key)||'start'
  const label=()=>document.querySelector('#openingDesc')?.textContent||document.querySelector('#sheet .paper')?.textContent||''
  function assert(ok,note){if(!ok)throw Error(phase+' · '+note+' / '+label().slice(0,225))}
  function button(name){
    const node=[...document.querySelectorAll(S.menu?'#openingList button':'#sheet button')].find(b=>b.textContent===name)
    assert(node,'missing '+name)
    node.click()
  }
  const pause=()=>{S.ui.help();button('Options');button('Journey files')}
  function wait(text){
    if(label().includes(text))return
    return new Promise(resolve=>{
      const observer=new MutationObserver(()=>{
        if(label().includes(text)){observer.disconnect();resolve()}
      })
      observer.observe(document.body,{subtree:true,childList:true,characterData:true})
    })
  }
  try{
    let blob,filename,upload
    const create=URL.createObjectURL
    URL.createObjectURL=b=>{blob=b;return create.call(URL,b)}
    HTMLAnchorElement.prototype.click=function(){
      assert(this.href.startsWith('blob:')&&this.download.endsWith('.json'),'download')
      filename=this.download
    }
    HTMLInputElement.prototype.click=function(){
      assert(this.type==='file'&&this.accept.includes('json'),'file input')
      if(upload==null)return this.dispatchEvent(new Event('cancel'))
      const data=new DataTransfer()
      data.items.add(new File([upload],filename||'journey.json',{type:'application/json'}))
      this.files=data.files
      this.dispatchEvent(new Event('change'))
    }
    if(phase==='start'){
      assert(!S.readSave(),'fresh')
      button('Settings');button('Journey files')
      upload='{';button('Import journey');await wait('File unavailable')
      assert(!S.readSave(),'invalid changed record');button('Back')
      upload=null;button('Import journey');await wait('Choose a local JSON file')
      button('Back');button('Back');button('New game')
      S.warp(S.story.dest(),0);S.update(.01)
      S.keys.add('Space');for(let i=0;i<125&&!S.panel;i++)S.update(1/60);S.keys.clear()
      document.querySelectorAll('#sheet button')[1].click()
      S.enter(world.parked[0]);S.car.z+=1;S.jobs.dips=2;S.mix=[0];S.save()
      pause();button('Export journey');await wait('Export requested')
      assert(filename&&blob.type==='application/json','missing blob')
      upload=await blob.text()
      sessionStorage.setItem('pip-file',upload)
      const envelope=JSON.parse(upload)
      assert(envelope.journey.choices.mop===1&&envelope.journey.engine.fail,'chapter and cold ignition')
      button('Back');S.ui.close()
      S.fastTravel(atlas.pois.find(p=>p.name==='Broadgate'));S.story.free();S.jobs.dips=7;S.save()
      pause();button('Import journey');await wait('Replace journey?')
      button('Cancel')
      assert(S.readSave().free&&!S.journeyStore.previous(),'cancel changed slot')
      button('Import journey');await wait('Replace journey?')
      sessionStorage.setItem(key,'imported')
      button('Import and reload')
    }else if(phase==='imported'){
      button('Continue')
      assert(!S.free&&S.car===world.parked[0]&&S.journal.length===1&&S.choices.mop===1&&S.mix[0]===0&&S.jobs.dips===2,'imported story')
      pause();button('Recover previous');await wait('Recover previous?')
      sessionStorage.setItem(key,'restored')
      button('Recover and reload')
    }else if(phase==='restored'){
      assert(label().includes('Free roam'),'restored title')
      button('Continue')
      assert(S.free&&!S.car&&S.p.x>900&&S.jobs.dips===7,'restored free roam')
      assert(S.journeyStore.previous().jobs.dips===2,'restore did not keep replaced progress')
      assert(!S.renderer.gl.getError(),'render')
      // Distinct test query means a new empty storage slot, without
      // deleting or editing any key from the first simulated device.
      sessionStorage.setItem(key,'fresh')
      location.href=location.href+'&fresh=1'
    }else if(phase==='fresh'){
      assert(!S.readSave()&&!S.journeyStore.previous(),'empty second slot')
      upload=sessionStorage.getItem('pip-file')
      button('Settings');button('Journey files');button('Import journey')
      await wait('Load journey?')
      sessionStorage.setItem(key,'copied')
      button('Import and reload')
    }else{
      assert(phase==='copied'&&!S.journeyStore.previous(),'no spurious backup')
      button('Continue')
      assert(S.car===world.parked[0]&&S.journal.length===1&&S.jobs.dips===2,'copy on fresh device')
      assert(!S.renderer.gl.getError(),'render after copy')
      S.ui.help();button('Options');button('Journey files')
      document.body.dataset.transfer='title, bad file, picker cancel, Blob export, File review, replacement cancel, import → Continue → recover → Continue → empty slot → import → Continue'
      sessionStorage.removeItem(key);sessionStorage.removeItem('pip-file')
    }
  }catch(e){document.body.dataset.transferError=encodeURIComponent(e.stack)}
}
module.exports=function browser(){
  const root=path.resolve(__dirname,'..'),tmp=path.join(root,'.work','pip-test')
  const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  const url=pathToFileURL(path.join(root,'Last Bus Home.html'))
  const page=path.join(tmp,'check.html')
  fs.mkdirSync(tmp,{recursive:true})
  const html=fs.readFileSync(url,'utf8')
    .replace('<head>','<head><base href="'+new URL('.',url).href+'">')
    .replace('try{game.start()}',()=> 'window.runTests='+trip+';try{game.start()}')
  fs.writeFileSync(page,html)
  const result=spawnSync(chrome,['--headless','--user-data-dir='+path.join(tmp,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter','--hide-scrollbars',
    '--window-size=1280,800','--virtual-time-budget=10000','--screenshot='+path.join(tmp,'pause.png'),'--dump-dom',
    pathToFileURL(page).href+'?test=1&vault&title&case='+Date.now()],{encoding:'utf8',timeout:80000,maxBuffer:4e6})
  const verdict=result.stdout.match(/data-transfer="([^"]*)"/)?.[1]
  if(!verdict||result.status!==0){
    fs.writeFileSync(path.join(tmp,'failed.html'),result.stdout)
    throw result.error||Error(decodeURIComponent(result.stdout.match(/data-transfer-error="([^"]*)"/)?.[1]||
      result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||'No result · '+result.stderr.slice(-260)))
  }
  console.log('Journey files · '+verdict)
}
if(require.main===module)module.exports()
