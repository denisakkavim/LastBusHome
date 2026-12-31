// Mill Weir · thirty simulation steps per second. This instrumented test
// takes pictures of the scripted journey in tools/check-commute.js. It
// toggles V, reads Jo's position and clocks, and never writes a pose.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url'),{spawnSync}=require('node:child_process')
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','longway')
fs.mkdirSync(work,{recursive:true})
const source=fs.readFileSync(path.join(root,'tools/check-commute.js'),'utf8')
const drive=source.slice(source.indexOf('function traverse('),source.indexOf('function inChrome('))
 .replace('ticks++','ticks++;window.captureStep(ticks)')
 .replace("report('reverse',near(12))","frame('waiting');report('reverse',near(12))")
function record(traverse){
  const S=game,steps=[],frames=[],all=[],log=[]
  const {round,floor}=Math
  let result,error,odometer=-300,last=-300,ticks=0,foot=0,lastFoot=0,ref,change=0
  const press=code=>{for(const type of ['keydown','keyup'])(document.activeElement||document).dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))}
  function select(name){
    press('KeyM');press('Slash')
    const field=S.$('search')
    field.value=name;field.dispatchEvent(new Event('input',{bubbles:true}))
    press('Enter');press('Enter')
  }
  function expose(name,force=false){
    const p=S.focus()
    all.push([ticks,name,round(p.x),round(p.z)])
    const drive=!!S.car
    if(!force&&(!['click','brake','turn','north','finish','return','leaving','park','exit','waiting','Broadgate','Chesford Bridge'].includes(name)||ticks-last<9))return
    if(ticks-last<2)return
    S.render()
    if(S.renderer.gl.getError())throw Error('WebGL during '+name)
    const image=S.$('screen').toDataURL('image/jpeg',.9)
    const road=world.nearestRoad(p.x,p.z,false).road.road.name
    const speed=drive?round(p.speed*2.236936):0
    frames.push({name,road,ticks,sec:+(ticks/30).toFixed(2),x:round(p.x),z:round(p.z),yaw:+p.yaw.toFixed(3),
      hour:S.ui.time(),rain:round(S.rain*100),distance:+S.miles.toFixed(2),drive,speed,first:!!S.first,area:S.area(p),
      weather:S.autoRain,directions:S.guide.directions().replace(/<.*?>/g,' ').trim(),image})
    last=ticks;odometer=S.miles*1609;lastFoot=foot
  }
  const changes=[.86,1.52,2.22,2.83,3.46,3.89,4.72,5.22]
  window.captureStep=n=>{
    ticks=n
    const p=S.focus()
    if(!n||n%24===1)steps.push([n,round(p.x),round(p.z)])
    if(!S.car&&ref)foot+=world.dist(ref,p)
    ref={x:p.x,z:p.z}
    if(S.car&&S.miles>changes[change]){change++;press('KeyV')}
    if(S.car&&S.miles*1609-odometer>194&&ticks-last>150)expose('road',true)
    if(!S.car&&foot-lastFoot>32&&ticks-last>90)expose('walk',true)
  }
  try{
    press('Enter');select('Warwick');S.update(1/60);S.update(1/60)
    if(S.panel||S.goal?.name!=='The Piazza')throw Error('Map failed')
    expose('start',true)
    result=traverse(S,select,(...r)=>log.push(r),true,expose)
    if(!result||result.bumps||result.offroad||result.gap>=2.2||S.miles<5.9)throw Error('Lost the car')
  }catch(e){error=e.stack}
  const roads=atlas.roads.map(r=>[r.kind,r.points.map(v=>v.map(Math.round))])
  document.body.dataset.longway=btoa(unescape(encodeURIComponent(JSON.stringify({result,log,steps,frames,all,roads,error}))))
}
const file=path.join(work,'driver.html'),src=path.join(root,'Last Bus Home.html')
fs.writeFileSync(file,fs.readFileSync(src,'utf8').replace('<head>','<head><base href="'+pathToFileURL(root+path.sep).href+'">')
  .replace('try{game.start()',()=>'window.runTests=()=>('+record+')('+drive+');try{game.start()'))
const args=['--headless','--user-data-dir='+path.join(work,'chrome'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
 '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync','--disable-crash-reporter',
 '--disable-breakpad','--disable-features=OptimizationHints,MediaRouter','--window-size=1344,840','--virtual-time-budget=1800','--hide-scrollbars','--dump-dom',
 pathToFileURL(file).href+'?test=1&title']
const proc=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args,{maxBuffer:96*1024*1024,timeout:180000,encoding:'utf8'})
const encoded=proc.stdout?.match(/data-longway="([a-zA-Z0-9+/=]+)"/)?.[1]
if(!encoded)throw Error(proc.error||proc.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||proc.stderr.slice(-260))
const trip=JSON.parse(Buffer.from(encoded,'base64').toString())
console.log(trip.result||trip.error,trip.frames.length,trip.log.slice(-2))
fs.writeFileSync(path.join(work,'trip.json'),JSON.stringify(trip))
trip.frames.forEach(({image},i)=>fs.writeFileSync(path.join(work,'shot-'+i+'.jpg'),Buffer.from(image.split(',')[1],'base64')))
if(trip.error)process.exitCode=1

// Publish only to ignored scratch space. Check the plates and the notes at
// the indexed stops before replacing an edition of the road book by hand.
if(!trip.error) require('./bind-roadbook.js')
