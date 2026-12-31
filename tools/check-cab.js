// Local Chrome, no server. Optional --quote, --pickup, --ride or --inside
// stops the real route at that frame for a screenshot in .work/dispatch.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=path.join(__dirname,'..'),work=path.join(root,'.work','dispatch')
fs.mkdirSync(work,{recursive:true})
function dispatch(){
  const S=game,$=q=>document.querySelector(q),stage=S.query.get('cabDesk')
  let n=0
  function check(ok,text){
    if(!ok)throw Error(text+' at '+S.p.x+', '+S.p.z+' / '+S.panel+' / '+S.hire.trip?.phase)
    n++
  }
  function tap(code){
    const target=document.activeElement||document
    for(const type of ['keydown','keyup'])target.dispatchEvent(new KeyboardEvent(type,{key:code,code,bubbles:true,cancelable:true}))
  }
  function search(q){
    tap('Slash')
    const field=$('#search')
    field.value=q;field.dispatchEvent(new Event('input',{bubbles:true}));tap('Enter')
  }
  function step(count=1){
    for(let i=0;i<count;i++)S.update(1/30)
    S.render()
  }
  function done(){
    check(S.renderer.gl.getError()===0,'WebGL error')
    document.body.dataset.dispatch=n
  }
  const original=S.goal,stop='The Piazza'
  tap('KeyM');search(stop)
  check(S.panel==='map'&&$('#pin h2').textContent===stop&&$('#pin .callCab'),'Meter & Meteor appears on a selected map pin')
  tap('KeyH')
  check(S.panel==='cab'&&$('.mmAccount')&&$('.mmPlate'),'Quote appears')
  const plate=$('.mmPlate').textContent
  check($('.mmAccount').textContent.includes('£'),'Price displayed')
  if(stage==='quote')return done()
  tap('Escape')
  check(!S.hire.trip&&S.goal===original,'Reading the quote should leave the route alone')
  tap('KeyM');search('The Parade');$('#pin .callCab').click()
  check($('.paper h1').textContent==='No car booked','Same-street trip rejected')
  tap('Enter');check(S.panel==='map','Return to the map for another destination')
  search(stop);$('#pin .callCab').click();tap('Enter');step(4)
  check(S.hire.trip?.phase==='coming'&&$('#dispatch .mmPlate'),'Car en route')
  check($('#dispatch .mmPlate').textContent===plate,'Plate matches the quote')
  tap('KeyH');check(S.panel==='cab','Review booking')
  tap('ArrowDown');tap('Enter');step(2)
  check(!S.hire.trip&&!$('#dispatch')&&S.goal===original,'Cancel via arrow keys, restore prior goal')
  tap('KeyM');search(stop);tap('KeyH');tap('Enter');step()
  const t=S.hire.trip
  check(t&&t.plate===plate,'Rebook')
  // Turn the camera towards the pickup, then move through the ordinary
  // collision code over the Parade. Never teleport the player or the cab.
  S.yaw=Math.atan2(t.pickup.x-S.p.x,S.p.z-t.pickup.z)
  S.keys.add('KeyW')
  for(let i=0;i<390&&world.dist(t.pickup,S.p)>1;i++)S.update(1/30)
  S.keys.clear()
  check(world.dist(t.pickup,S.p)<3.7,'Reach pickup on foot')
  for(let i=0;i<2200&&t.phase!=='waiting';i++)S.update(1/30)
  check(S.hire.trip?.phase==='waiting','Car arrives')
  S.yaw=Math.atan2(t.car.x-S.p.x,S.p.z-t.car.z)
  step(4)
  check($('#prompt').textContent.includes('Get in')&&$('#dispatch').textContent.includes('Waiting'),'Pickup prompt')
  if(stage==='pickup')return done()
  tap('KeyE');step(70)
  check(S.focus()===t.car&&S.hire.riding&&$('#prompt').textContent.includes('Skip')&&$('.mmProgress i'),'Get in')
  if(stage==='ride')return done()
  tap('KeyM')
  check($('#pin small').textContent.includes('by cab')&&$('#pin p').textContent.includes(t.drop.street),'Map uses hired route')
  tap('Escape')
  tap('KeyV');step(16)
  check(S.first&&S.view.interior,'Switch to the passenger seat')
  if(stage==='inside')return done()
  tap('KeyH');check(S.panel==='cab'&&$('.paper h1').textContent===stop,'En-route fare slip')
  tap('Escape');tap('KeyE');step()
  check(S.hire.trip===null&&S.goal?.name===stop&&!$('#dispatch'),'Skip and retain route to the door')
  check(!world.blocked(S.p.x,S.p.z,.25)&&world.dist(S.p,t.drop)<7,'Arrive on the kerb')
  check(S.readSave()?.jobs.cabStop===stop,'Saved last booking')
  S.navigate(null);S.render()
  tap('KeyH');check(S.panel==='cab'&&$('.paper h1').textContent==='Where to?','H without a pin')
  tap('Escape');tap('KeyM');search('houndsbrooke');tap('KeyH')
  check(S.panel==='map'&&!$('#pin .callCab'),'Do not book after empty results')
  tap('Escape');S.jobs.run='Victoria Park';tap('KeyM');search(stop)
  check(!$('#pin .callCab'),'Timed shift blocks new bookings')
  tap('Escape');done()
}
const base=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
const html=base.replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
  .replace('try{game.start()}',()=> 'window.runTests='+dispatch+';try{game.start()}')
if(!html.includes('window.runTests=function dispatch'))throw Error('No startup hook')
const page=path.join(work,'test.html')
fs.writeFileSync(page,html)
const stage=['quote','pickup','ride','inside'].find(n=>process.argv.includes('--'+n))||'full'
const launch=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
  '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
  '--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,920',
  '--virtual-time-budget=1500','--hide-scrollbars','--screenshot='+path.join(work,stage+'.png'),'--dump-dom',
  pathToFileURL(page).href+'?test=1&journey&cabDesk='+stage
],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024})
if(launch.error)throw launch.error
const passed=Number(launch.stdout.match(/data-dispatch="(\d+)"/)?.[1])
if(!passed||launch.status||!launch.stdout.includes('id="fault" hidden'))
  throw Error(launch.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||launch.stderr.slice(-300))
console.log('Meter & Meteor ·',stage,'·',passed,'checks passed')
