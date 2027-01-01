// Phone-sized Chrome integration test. Input comes from the browser's touch
// subsystem, including hit testing, pointer capture, taps and cancellation.
// Test mode stops the game clock between gestures. This is not a device test.
'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {spawn} = require('node:child_process')
const {pathToFileURL} = require('node:url')

const root = path.resolve(__dirname,'..')
const work = path.join(root,'.work/touch-qa')
fs.mkdirSync(work,{recursive:true})
const profile = fs.mkdtempSync(path.join(work,'chrome-'))
const chrome = process.platform==='darwin'
  ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome'
const args = ['--headless','--remote-debugging-pipe','--user-data-dir='+profile,
  '--no-first-run','--no-default-browser-check','--disable-background-networking',
  '--disable-sync','--disable-extensions','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','about:blank']
if(process.platform==='linux')args.unshift('--use-angle=swiftshader')
const child = spawn(chrome,args,{stdio:['ignore','ignore','pipe','pipe','pipe']})

// Chrome's private DevTools pipe uses NUL-delimited JSON in both directions.
// No remote debugging port or pre-existing user profile is involved.
let seq=0, sessionId, incoming='', log=''
const pending=new Map()
child.stderr.on('data',chunk=>{log=(log+chunk).slice(-1600)})
function stop(error){
  for(const item of pending.values())item.reject(error)
  pending.clear()
}
child.on('error',stop)
child.on('exit',()=>stop(Error('Chrome closed. '+log)))
child.stdio[3].on('error',stop)
child.stdio[4].setEncoding('utf8').on('data',chunk=>{
  incoming+=chunk
  for(let end;(end=incoming.indexOf('\0'))>=0;){
    const reply=JSON.parse(incoming.slice(0,end))
    incoming=incoming.slice(end+1)
    const item=pending.get(reply.id)
    if(!item)continue
    pending.delete(reply.id)
    if(reply.error)item.reject(Error(item.method+': '+reply.error.message))
    else item.resolve(reply.result)
  }
})
function send(method,params={}){
  return new Promise((resolve,reject)=>{
    const id=++seq
    pending.set(id,{resolve,reject,method})
    child.stdio[3].write(JSON.stringify({id,sessionId,method,params})+'\0')
  })
}
async function page(expression){
  const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})
  if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text)
  return r.result.value
}
const frame=()=>page('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))')
const tick=n=>page('for(let i=0;i<'+n+';i++)game.update(1/60);game.render();void 0')
async function capture(name){
  if(!process.argv.includes('--frames')&&name!=='failure')return
  const {data}=await send('Page.captureScreenshot')
  fs.writeFileSync(path.join(work,name+'.png'),Buffer.from(data,'base64'))
}
async function size(width,height){
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:2,mobile:true})
}
async function photo(){
  const film=k=>point('[data-film="'+k+'"]')
  await tap(key('Menu'))
  await tap(key('KeyV'))
  assert(await page('game.first&&game.walkView'),'Walk in first person')
  await tap(key('Menu'))
  await tap(key('KeyC'))
  await tick(1)
  const before=await page('({yaw:game.yaw,fov:game.view.fov})')
  await touch('touchStart',{x:390,y:145,id:1})
  await touch('touchMove',{x:455,y:155,id:1})
  await touch('touchEnd')
  await tap(point('[aria-controls=film-adjust]'))
  await tap(film('KeyV'))
  assert(await page('!game.first&&game.journeyStore.current().first'),'Photo framing keeps saved walking view')
  await tap(film('Equal'))
  await tick(1)
  assert(await page('game.photo&&game.view.fov<'+before.fov+'&&game.yaw!=='+before.yaw),'Adjust zoom and reframe')
  await capture('camera')
  await tap(film('Enter'))
  await tick(1)
  await tap(film('KeyX'))
  assert(await page("document.querySelectorAll('.negatives img').length===1&&document.querySelector('.print img').src.startsWith('data:image/jpeg')"),'One shutter tap produces one print, dragging produces none')
  await capture('album')
  await tap(point('#darkroom [data-key=Escape]'))
  await tap(film('KeyC'))
  await tick(1)
  assert(await page("!game.panel&&!game.photo&&game.first&&game.walkView&&!document.querySelector('#hud').hidden"),'Return to first person after photo')
  await tap(key('Menu'))
  await tap(key('KeyV'))
  assert(await page('!game.first&&!game.walkView'),'Restore third person')
  console.log('Touch camera, swipe, zoom, shutter, album and return passed')
}
async function map(){
  // Observe pixels per metre as the actual map painter receives each frame.
  await page(`{
    const draw=game.cartography.ink
    window.mapScales=[]
    game.cartography.ink=(ctx,opts)=>{window.mapScales.push(opts.px);return draw(ctx,opts)}
  };void 0`)
  await tap(key('Menu'))
  await tap(key('KeyM'))
  assert(await page("game.panel==='map'"),'Open map from touch menu')
  await capture('map')
  const centre=await point('#plan')
  await touch('touchStart',finger(centre,1,-35),finger(centre,2,35))
  await touch('touchMove',finger(centre,1,-64),finger(centre,2,64))
  await touch('touchEnd')
  await frame()
  assert(await page('mapScales.at(-1)>1.5*mapScales[0]&&visualViewport.scale===1'),'Pinch zooms the map instead of the page')
}
async function point(selector,label){
  const p=await page(`(()=>{
    const el=[...document.querySelectorAll(${JSON.stringify(selector)})]
      .find(b=>b.offsetWidth&&b.offsetHeight&&(!${JSON.stringify(label||'')}||b.textContent.trim()===${JSON.stringify(label||'')}))
    if(!el)return null
    const r=el.getBoundingClientRect(),x=Math.round(r.left+r.width/2),y=Math.round(r.top+r.height/2)
    const hit=document.elementFromPoint(x,y)
    return el.contains(hit)?{x,y}:{blockedBy:hit?.outerHTML.slice(0,110)||'off screen',x,y}
  })()`)
  assert(p,'No visible '+selector+' '+(label||''))
  assert(!p.blockedBy,selector+' '+JSON.stringify(p))
  return p
}
const key=k=>point('[data-touch-key="'+k+'"]')
const touch=(type,...touchPoints)=>send('Input.dispatchTouchEvent',{type,touchPoints})
const finger=(p,id=1,dx=0,dy=0)=>({x:p.x+dx,y:p.y+dy,id})
async function tap(p){
  await touch('touchStart',finger(await p))
  await touch('touchEnd')
  await frame()
}
// Chrome already honours touch-action on a double tap. Check that the
// additional touchend guard runs, then force a page zoom to test recovery.
async function drivingZoom(centre){
  await page(`{
    window.tapEnds=[]
    document.addEventListener('touchend',function observe(e){
      tapEnds.push(e.defaultPrevented)
      if(tapEnds.length===4)document.removeEventListener('touchend',observe)
    },{passive:true})
  };void 0`)
  for(const code of ['KeyW','KeyA']){
    for(let n=0;n<2;n++){
      await touch('touchStart',finger(centre[code]))
      assert(await page("game.down('"+code+"')"),code+' press '+(n+1))
      await touch('touchEnd')
      assert(await page('!game.touch.held.size'),code+' release '+(n+1))
    }
  }
  await frame()
  assert.equal(await page('visualViewport.scale'),1,'Double taps keep the page at normal scale')
  assert.deepEqual(await page('tapEnds'),[true,true,true,true],'Consume each tap, including the first')
  await touch('touchStart',finger(centre.KeyW))
  await send('Emulation.setPageScaleFactor',{pageScaleFactor:1.8})
  await frame()
  assert(await page("visualViewport.scale>1.7&&!game.down('KeyW')"),'Page zoom releases the pedal')
  await touch('touchEnd')
  await capture('car-recovery')
  const scene={x:325,y:220}
  const pinch=(type,d)=>touch(type,finger(scene,1,-d),finger(scene,2,d))
  await pinch('touchStart',150)
  assert(await page('!game.touch.dragging'),'A recovery pinch leaves the camera alone')
  for(let d=130;d>=30;d-=20)await pinch('touchMove',d)
  await touch('touchEnd')
  await frame()
  assert.equal(await page('visualViewport.scale'),1,'Pinch the scenery to restore the page')
  await touch('touchStart',finger(scene))
  assert(await page('game.touch.dragging'),'Camera resumes at normal scale')
  await touch('touchEnd')
  console.log('Rapid pedal and steering taps, forced page zoom and pinch recovery passed')
}
// Exercise the same launcher as a player, without the test harness or a
// predictable port. Only the isolated browser profile sees this journey.
async function preview(){
  const host=spawn(process.execPath,['tools/preview-touch.js','--loopback','--port','0'],{cwd:root})
  try{
    let output='',url
    for await(const chunk of host.stdout){
      output+=chunk
      url=output.match(/http:\/\/127\.0\.0\.1:\d+\/[a-f0-9]+\/\?touch=1/)?.[0]
      if(url)break
    }
    assert(url,'Preview URL unavailable')
    const html=await (await fetch(url)).text()
    const core=html.match(/src="([a-f0-9]{16}\/game\/core\.js)"/)?.[1]
    assert(core,'Snapshot ID missing from script URL')
    assert.equal((await fetch(new URL(core,url))).status,200)
    for(const ref of ['../','README.md','game/core.js','tools/lens.js',core.slice(0,17)+'tools/lens.js','?test=1'])
      assert.equal((await fetch(new URL(ref,url))).status,404)
    await send('Page.navigate',{url})
    while(!await page('!!window.previewBuild && document.readyState==="complete"'))await frame()
    assert(await page("!!document.querySelector('.buildStamp')&&!game.test&&!window.runTests"))
    await tap(point('#openingList button','New game'))
    await size(1133,744)
    await frame()
    const stickRect=()=>page('game.$("touchStick").getBoundingClientRect().toJSON()')
    const original=await stickRect()
    await tap(key('Menu'))
    await tap(key('Fit'))
    for(let i=1;i<=3;i++){
      const target=await point('#thumbFit label:nth-of-type('+i+') input')
      await tap({x:target.x+68,y:target.y})
    }
    const fitted=await stickRect()
    assert(fitted.width>original.width&&fitted.bottom<original.bottom&&fitted.left>original.left,'Show the new size, height and inset while paused')
    await capture('control-fit')
    await tap(point('#thumbFit button','Done'))
    await tap(key('Menu'))
    await tap(key('Report'))
    assert(await page("document.querySelector('.playtestDetails').textContent.includes(window.previewBuild)"))
    await capture('test-details')
    await tap(point('#sheet button','Resume'))
    assert(await page("localStorage.getItem('millweir:lastbus:3:preview')&&!localStorage.getItem('millweir:lastbus:3')"))
    // Without the forcing flag, the emulated phone should detect touch on its own.
    await send('Page.navigate',{url:url.split('?')[0]})
    while(!await page('!location.search && document.readyState==="complete"'))await frame()
    assert(await page("game.touch.active&&game.menu"))
    await tap(point('#openingList button','Continue'))
    assert(await page('!game.menu&&!game.panel&&document.querySelector("#fault").hidden'))
    assert.equal((await stickRect()).width,fitted.width,'Continue keeps control size')
    await tap(key('Menu'))
    await tap(key('Fit'))
    await tap(point('#thumbFit button','Reset'))
    await tap(point('#thumbFit button','Done'))
    assert.equal((await stickRect()).width,original.width,'Reset restores original reach')
    await size(844,390)
    await frame()
    // Model a hybrid device without locking the pointer in headless Chrome.
    await page('window.captures=0;game.$("screen").requestPointerLock=()=>{window.captures++};void 0')
    const click={x:438,y:173,button:'left',clickCount:1}
    await send('Input.dispatchMouseEvent',{...click,type:'mousePressed'})
    await send('Input.dispatchMouseEvent',{...click,type:'mouseReleased'})
    assert(await page('!game.touch.active&&window.captures===1'),'Click gives control back to the mouse')
    await tap(click)
    assert(await page('game.touch.active&&document.querySelectorAll("#touchStick").length===1'),'Return to touch without duplicate stick')
    console.log('Preview routes, build details, separate save, touch detection, Continue and mouse handoff passed')
  }finally{host.kill()}
}
async function run(){
  const {targetId}=await send('Target.createTarget',{url:'about:blank'})
  ;({sessionId}=await send('Target.attachToTarget',{targetId,flatten:true}))
  await size(844,390)
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5})
  if(process.argv.includes('--preview'))return preview()
  const url=pathToFileURL(path.join(root,'Last Bus Home.html'))
  url.search='test=1&touch=1&title'
  await send('Page.navigate',{url:url.href})
  while(!await page("location.search.includes('touch=1')&&document.readyState==='complete'"))await frame()
  assert.equal(await page("document.querySelector('#fault').textContent"),'')
  await capture('title')
  await tap(point('#openingList button','New game'))
  assert(await page("!game.menu&&game.touch?.active&&document.documentElement.classList.contains('touch')"),'Start with touch controls')
  await capture('walk')
  const tablet=()=>require('./touch-layout')({page,frame,tick,size,touch,finger,point,capture,drivingZoom})
  await tablet()
  const stick=await point('#touchStick'), forward=finger(stick,1,0,-48)
  const eye={x:507,y:178,id:2}, initial=await page('game.yaw')
  await touch('touchStart',finger(stick))
  await touch('touchMove',forward)
  await touch('touchStart',forward,eye)
  await touch('touchMove',forward,finger(eye,2,55))
  await frame()
  assert(await page('game.touch.y>0&&Math.abs(game.yaw-'+initial+')>.02'),'Swipe to look while walking')
  await touch('touchMove',forward,eye)
  await touch('touchCancel')
  await frame()
  assert(await page('!game.touch.x&&!game.touch.y&&!game.touch.dragging&&!game.keys.size'),'Cancel releases held input')
  await touch('touchStart',finger(stick))
  await touch('touchMove',forward)
  await touch('touchStart',forward,finger(await key('Escape'),2))
  assert(await page("game.panel==='help'&&!game.touch.x&&!game.touch.y&&!game.keys.size"),'Pause clears a held stick before either thumb lifts')
  await touch('touchEnd')
  await frame()
  await capture('pause')
  await tap(point('#sheet button','Resume'))
  await tick(1)
  assert(await page('!game.panel&&!game.p.speed'),'Resume without drift')
  console.log('Touch start, simultaneous walk/look, cancel, pause and resume passed')

  await touch('touchStart',finger(stick))
  await touch('touchMove',forward)
  await page('for(let i=0;i<130&&!game.nearCar;i++)game.update(1/60);game.render();void 0')
  await touch('touchEnd')
  assert(await page("game.nearCar?.type==='pixo'&&game.p.z>atlas.start.z"),'Walk to Pixo')
  await tap(key('KeyE'))
  await tick(70)
  assert(await page('game.car?.fail&&!game.car.running'),'First ignition fails')
  await capture('car')
  await tap(key('KeyI'))
  await tick(70)
  assert(await page('game.car.running'),'Ignition retry')
  await tablet()
  const wheel=await key('KeyD'),pedal=finger(await key('KeyW'))
  const keyboard=type=>send('Input.dispatchKeyEvent',{type,code:'KeyW',key:'w'})
  await keyboard('rawKeyDown')
  await tap(pedal)
  assert(await page("game.down('KeyW')&&!game.touch.held.size"),'Lifting thumb leaves keyboard pedal down')
  await keyboard('keyUp')
  await touch('touchStart',pedal)
  await keyboard('rawKeyDown')
  await keyboard('keyUp')
  assert(await page("game.down('KeyW')&&!game.keys.has('KeyW')"),'Releasing key leaves touch pedal down')
  await tick(64)
  // Stage a paused walker one short step beyond the bonnet. The player
  // should still be holding Drive when the second thumb starts steering.
  const approach=await page(`(()=>{
    const c=game.car,p=cast.people.find(o=>o.rest>0)
    const d=cast.size(c.type)[1]/2+.55
    Object.assign(p,{x:c.x+d*Math.sin(c.yaw),z:c.z-d*Math.cos(c.yaw),avoid:0,rest:12,speed:0})
    return c.speed
  })()`)
  await touch('touchStart',pedal,finger(wheel,2))
  await tick(8)
  assert(await page('game.car.speed>2&&game.car.steer>0'),'Steer while accelerating')
  assert(await page("game.walkerHits===1&&!game.car.brake&&game.down('KeyW')&&game.car.speed>"+approach),
    'Pedestrian contact leaves both thumbs in control')
  await touch('touchEnd')
  assert(await page("!game.down('KeyW','KeyD')"),'Release pedal and steering')
  const brake=finger(await key('KeyS'))
  await touch('touchStart',pedal)
  await touch('touchMove',brake)
  await frame()
  assert(await page("game.down('KeyS')&&!game.down('KeyW')"),'Slide from drive to brake')
  await tick(95)
  assert(await page('game.car.speed===0'),'Holding brake stays stopped')
  await touch('touchEnd')
  await tick(1)
  await touch('touchStart',brake)
  await tick(14)
  assert(await page('game.car.speed<-.15'),'A second press reverses')
  await touch('touchEnd')
  await touch('touchStart',finger(await key('Space')))
  await tick(18)
  await touch('touchEnd')
  assert(await page('!game.car.speed'),'Handbrake')
  await tap(key('Menu'))
  await tap(key('KeyC'))
  await tick(1)
  await tap(point('[aria-controls=film-adjust]'))
  await tap(point('[data-film=KeyV]'))
  assert(await page('game.first&&!game.journeyStore.current().driverView'),'Photo framing keeps saved driving view')
  await tap(point('[data-film=KeyC]'))
  await tick(1)
  assert(await page('!game.first&&!game.driverView'),'Restore driving view')
  await tap(key('KeyE'))
  await tick(1)
  assert(await page('!game.car'),'Exit Pixo')
  console.log('Touch approach, entry, cold start, retry, pedals, steering and exit passed')

  await photo()
  await map()
  await size(390,844)
  await frame()
  await tap(point('.showPlaces'))
  await tap(point('#shortcuts button','Story'))
  await capture('portrait-map')
  await tap(point('#pin .travel'))
  await tick(1)
  assert(await page('!game.panel&&game.canRecord'),'Fast travel to first recording')
  await touch('touchStart',finger(await key('Space')))
  await tick(60)
  assert(await page('game.take>.9&&!game.panel'),'Hold to record')
  await page('for(let i=0;i<60&&!game.panel;i++)game.update(1/60);void 0')
  await touch('touchEnd')
  await frame()
  assert(await page("game.panel==='chapter'"),'Recording opens dialogue')
  await capture('portrait-chapter')
  await tap(point('#sheet .actions button'))
  assert(await page('!game.panel&&game.stage===1&&!game.keys.size'),'Tap through first story choice')
  await size(1024,768)
  await frame()
  await tick(1)
  await capture('tablet')
  await tap(point('#openMap'))
  await tap(point('#tools button:last-child'))
  assert(await page('!game.panel'),'Radar tap opens and closes map')
  await tap(point('#openMap'))
  await tap(point('#shortcuts button','Bus'))
  await tap(point('#pin .travel'))
  await tick(1)
  await tap(key('KeyE'))
  await tap(point('#sheet[data-kind=buses] .actions button'))
  await tick(1)
  assert(await page('game.passenger?.boarded'),'Board bus')
  await capture('bus')
  await tap(key('KeyV'))
  assert(await page('game.first'),'Change deck')
  await tap(key('KeyE'))
  await tick(1)
  assert(await page('!game.passenger&&!game.first'),'Alight')
  assert.equal(await page("document.querySelector('#fault').textContent"),'')
  assert.equal(await page('game.renderer.gl.getError()'),0,'WebGL')
  console.log('Pinch, fast travel, recording, story and bus passed in Chrome with emulated touch at 844×390, 390×844 and 1024×768')
}
const timeout=setTimeout(()=>child.kill(),300000)
run().catch(async error=>{
  console.error(error)
  if(sessionId&&child.exitCode===null&&!child.killed)await capture('failure').catch(()=>{})
  process.exitCode=1
}).finally(()=>{
  clearTimeout(timeout)
  child.kill()
})
