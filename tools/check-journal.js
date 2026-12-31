// Optional offline keyboard / pointer run. Exercise a completed tape on
// two laptop window sizes via title, map and chapter choices.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const root=path.join(__dirname,'..'),work=path.join(root,'.work','journal')
fs.mkdirSync(work,{recursive:true})
function run(){
  const S=game,sheet=S.$('sheet'),one=q=>sheet.querySelector(q)
  let count=0
  function check(value,message){
    if(!value)throw Error(message+' at stage '+S.stage+' / '+S.panel)
    count++
  }
  function step(n=3){for(let i=0;i<n&&!S.panel;i++)S.update(1/60)}
  function event(type,code){
    const key=code.startsWith('Digit')?code[5]:code
    ;(document.activeElement||document).dispatchEvent(new KeyboardEvent(type,{code,key,bubbles:true,cancelable:true}))
  }
  function tap(code,ticks=0){
    event('keydown',code);step(ticks);event('keyup',code)
  }
  function book(n){
    const pane=one('.paper'),items=[...sheet.querySelectorAll('button')]
    check(S.panel==='journal'&&pane,'Missing journal')
    check(items[0]===one('.chosen'),'First visible action')
    check(pane.scrollHeight<=pane.clientHeight+1,'Unexpected scroll')
    const box=pane.getBoundingClientRect()
    if(n)check(items.length===n,'Button count')
    for(const button of items){
      const r=button.getBoundingClientRect()
      check(r.top>=box.top&&r.bottom<=box.bottom&&r.left>=box.left&&r.right<=box.right&&r.height>25,'Clipped '+button.innerText)
    }
  }
  try{
    tap('Enter');step()
    tap('KeyJ');book();tap('KeyJ')
    for(let i=0;i<9;i++){
      tap('KeyM');tap('KeyF');step()
      if(i===8){
        tap('KeyJ');book()
        check(one('.bookIntro').textContent.includes('Press F'),'Station control')
        tap('Escape');tap('KeyF')
      }else tap('Space',123)
      check(S.panel==='chapter','Chapter')
      tap('Enter');step()
    }
    check(S.panel==='final','Broadcast')
    tap('Enter');tap('KeyJ');book(17)
    tap('ArrowRight');check(one('.chosen')===one('.actions button'),'Right to actions')
    tap('ArrowLeft');check(one('.chosen')===one('.radioCopy'),'Left to tape')
    tap('Enter');check(S.panel==='aircheck','Enter opens desk')
    tap('Escape');book(17)
    tap('Digit6');check(S.panel==='review','Digit selected recording')
    tap('ArrowDown');tap('Enter')
    check(S.panel==='journal'&&S.mix.includes(5)&&one('.chosen').dataset.take==='6','Mark and keep exact row')
    const row=one('[data-take="3"]')
    row.dispatchEvent(new PointerEvent('pointermove',{bubbles:true}))
    check(one('.chosen')===row,'Pointer selection')
    row.click();tap('ArrowUp');tap('Enter')
    check(one('.chosen')?.dataset.take==='3','Review Back position')
    tap('KeyK');check(S.panel==='aircheck','K opens desk')
    tap('Escape');book(17)
    tap('Escape');check(!S.panel,'Return to street')
    const from={...S.p}
    tap('KeyW',20);check(world.dist(from,S.p)>.2,'Movement after tape')
    tap('KeyJ');book(17);S.render()
    check(!S.renderer.gl.getError(),'WebGL')
    document.body.dataset.journalChecks=count
  }catch(e){document.body.dataset.journalError=encodeURIComponent(e.stack)}
}
const filename=path.join(work,'check.html')
const page=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
  .replace('try{game.start()}',()=> 'window.runTests='+run+';try{game.start()}')
if(!page.includes('window.runTests=function run'))throw Error('Startup hook missing')
fs.writeFileSync(filename,page)
for(const size of ['1024,700','1280,800']){
  const result=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
    '--window-size='+size,'--virtual-time-budget=1500','--hide-scrollbars','--screenshot='+path.join(work,size+'.png'),
    '--dump-dom',pathToFileURL(filename).href+'?test=1&title'
  ],{encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024})
  if(result.error)throw result.error
  const n=result.stdout.match(/data-journal-checks="(\d+)"/)?.[1],error=result.stdout.match(/data-journal-error="([^"]+)"/)?.[1]
  if(error)throw Error(decodeURIComponent(error))
  if(!n||result.status||!result.stdout.includes('id="fault" hidden'))
    throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500))
  console.log(size,n,'journal checks passed')
}
