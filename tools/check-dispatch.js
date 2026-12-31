// Three real walks with the shift timer running. Run in offline Chrome.
// No coordinate, wage or time writes. Disposable profile, isolated test save.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','dispatch')
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const input=process.argv.slice(2)
fs.mkdirSync(work,{recursive:true})
function round(){
  const S=game,idx=Number(S.query.get('route')),clip=S.query.get('clip')
  const [shop,target]=[["Vialli's",'Victoria Park'],['Gourmet Food Kitchen','Pool Meadow'],['The Dirty Duck','Lakeside']][idx]
  const place=name=>atlas.pois.find(p=>p.name===name)
  const $=s=>document.querySelector(s)
  const report={shop,n:0}
  let steps=0
  function check(ok,what){
    if(!ok)throw Error(what+' at '+[S.p.x,S.p.z,S.p.y,S.room?.name,S.panel,S.message])
    report.n++
  }
  function key(code,down,key=code.slice(-1)){
    document.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key,bubbles:true,cancelable:true}))
  }
  function tick(n=1){
    for(let i=0;i<n;i++){S.update(1/30);steps++}
  }
  function tap(code){key(code,true);key(code,false)}
  function frame(stage){
    S.render()
    check(!S.renderer.gl.getError()&&$('#fault').hidden,stage+' WebGL')
    report.stage=stage
    return clip===stage
  }
  function move(q,stop=false,r=.14){
    let recent=Infinity
    for(let t=0;t<4500;t++){
      const d=world.dist(S.p,q)
      // A car can stop for Jo at a crossing. Try a pavement sidestep
      // instead of holding W against a stationary bonnet for the shift.
      if(t%12===0){
        if(recent-d<.08){
          // Skip an intermediate turn's centre line while traffic queues there.
          if(!stop&&d<2.5)return
          S.yaw=Math.atan2(q.x-S.p.x,S.p.z-q.z)+(report.dodges%2?1:-1)*1.54
          report.dodges=(report.dodges||0)+1
          tick(idx?14:29)
        }
        recent=d
      }
      if(d<r||!stop&&!S.jobs.run)break
      S.yaw=Math.atan2(q.x-S.p.x,S.p.z-q.z);tick()
    }
    check((!S.jobs.run&&!stop)||world.dist(S.p,q)<r+.01,'Reach waypoint '+[q.x,q.z])
  }
  function inspect(){
    const V=S.vault.check
    const s=S.journeyStore.current()
    const read=V.read(V.encode(s))
    check(read.jobs.run===s.jobs.run&&read.jobs.pay===s.jobs.pay,'Transfer current wage and order')
  }
  function run(){
    tap('Enter');tick(3)
    check(!S.menu,'Title')
    const goal=place(target)
    if(S.query.has('resumeJourney')){
      check(S.jobs.run===target&&S.jobs.left<209,'Continue with warm order')
    }else{
      tap('KeyM');tap('Slash')
      const field=$('#search')
      check(field&&field===document.activeElement,'Search focused')
      field.value=shop;field.dispatchEvent(new Event('input',{bubbles:true}))
      const b=[...document.querySelectorAll('#results button')].find(b=>b.textContent.trim().startsWith(shop))
      check(b,'Find the restaurant')
      b.click();tap('KeyF');tick(3);tap('KeyF')
      check(S.panel==='place'&&$('#sheet .actions button').textContent.includes(target),'Job offered')
      tap('Digit1');tick(3)
      check(S.jobs.run===target&&S.goal===goal,'Pick up')
      inspect()
      if(frame('shop'))return
    }
    if(S.query.has('late')){
      tick(6300);frame('late')
      check(!S.jobs.run&&!S.jobs.pay&&!S.delivery.carrying()&&!S.delivery.receipt(),'No parcel or wage after timeout')
      inspect()
      return
    }
    const route=[...S.path]
    if(!route.length||world.dist(route.at(-1),goal)>.02)route.push(goal)
    check(S.delivery.carrying()?.name===target,'Right parcel')
    let cursor=0
    key('KeyW',true)
    if(idx)key('ShiftLeft',true)
    for(;cursor<route.length;cursor++){
      move(route[cursor])
      if(!S.jobs.run)break
      if(S.query.has('pause')&&S.jobs.left<202){
        key('KeyW',false);key('ShiftLeft',false);tick(3)
        check(S.save(),'Save a warm order')
        inspect();frame('pause');return
      }
    }
    key('KeyW',false);key('ShiftLeft',false);tick(3)
    check(!S.jobs.run&&S.jobs.pay===9,'Earned')
    report.seconds=Math.round(S.jobs.left)
    report.remaining=world.dist(S.p,goal)
    if(frame('ring'))return
    const money=$('#task').textContent
    const customer=S.delivery.state()
    check(S.delivery.carrying()&&customer.hello>.97,'Parcel visible and customer waving')
    check(S.jobs.left>0&&money.includes('£9 earned')&&money.includes('for supper at home'),'Paid reply and kitchen invitation')
    key('KeyW',true)
    key('ShiftLeft',true)
    for(;cursor<route.length-1;cursor++)move(route[cursor],true,.23)
    move(goal,true,3.1)
    key('KeyW',false);key('ShiftLeft',false);tick(1)
    check($('#target').hidden,'No story marker on receipt')
    if(frame('near'))return
    tap('KeyV');tick()
    if(frame('first'))return
    key('KeyW',true);move(goal,true,.15);key('KeyW',false)
    S.yaw=Math.atan2(customer.x-S.p.x,S.p.z-customer.z)
    tick(15)
    check(S.first&&customer.parcel&&!S.delivery.carrying(),'Collected parcel')
    check(!world.blocked(customer.x,customer.z,.4)&&world.dist(customer,goal)>1.15,'Customer clear of walls and door')
    if(frame('pickup'))return
    S.yaw=goal.yaw??-.58
    tap('KeyV');tick(7)
    check(!S.first,'Back to follow camera')
    if(frame('gift'))return
    check($('#task').textContent===money,'Receipt survives discovery')
    const wait=Math.floor((4.95-S.time+customer.arrived)*30)
    if(wait>0)tick(wait)
    check(S.time-customer.arrived>4.82,'Still within a second of receipt end')
    if(frame('reply'))return
    check($('#task').textContent===money,'Paid reply visible for the full five seconds')
    tick(4);frame('linger')
    check(S.jobs.pay===9&&!S.delivery.receipt()&&S.delivery.state()?.parcel,'Receipt released with customer still visible')
    check($('#target').hidden||S.time-customer.arrived>5,'No marker over the reply')
    tick(125)
    if(frame('leaving'))return
    for(let i=0;i<60&&S.delivery.state();i++){
      const r=S.delivery.state()
      check(!world.blocked(r.x,r.z,.18),'Customer return route')
      tick(10)
    }
    check(!S.delivery.state(),'Customer leaves')
    if(goal.entry){
      if(idx===1){
        const g=S.nearDoor
        for(const dx of [-7.52,-2.96,2.96,7.52])
          check(world.blocked(g.x+dx,g.z-.639,.25),'Solid portico base')
        for(const dx of [-1,0,1])check(!world.blocked(g.x+dx,g.z,.25),'Clear entrance')
      }
      tap('KeyE');tick(3)
      check(S.room?.name===target&&!S.first,'Use the same camera inside the door')
      if(frame('inside'))return
      tap('KeyE');tick(3)
      check(!S.room&&world.dist(S.p,goal)<.2,'Come straight back out')
      frame('outside')
    }
    check(S.save(),'Paid save')
    inspect();S.load();tick(4)
    check(!S.delivery.state()&&!S.jobs.run&&S.jobs.pay===9,'Continue retains only the wage')
    frame('reload')
  }
  try{run()}catch(e){report.error=e.stack}
  report.steps=steps
  document.body.dataset.paid=encodeURIComponent(JSON.stringify(report))
}
const url=pathToFileURL(path.join(root,'Last Bus Home.html'))
const output=path.join(work,'round.html')
const text=fs.readFileSync(url,'utf8').replace('<head>',()=>'<head><base href="'+new URL('.',url)+'">')
  .replace('try{game.start()}',()=>'if(game.query.has("seedJourney"))for(const key of ["millweir:lastbus:3:checks:restart","millweir:lastbus:3:checks:restart:options"])localStorage.removeItem(key);window.runTests='+round+';try{game.start()}')
fs.writeFileSync(output,text)
const route=input.find(a=>/^--[012]$/.test(a))?.slice(2)
const clip=input.find(a=>/^--clip=/.test(a))?.slice(7)
for(const i of route?[route]:[0,1,2]){
  const modes=clip?['seedJourney']:['seedJourney&pause','resumeJourney',...(i==0?['seedJourney&late']:[])]
  for(const mode of modes){
    const p=spawnSync(chrome,['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
      '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions',
      '--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
      '--window-size=1280,800','--virtual-time-budget=1500','--hide-scrollbars','--dump-dom',
      ...(clip?['--screenshot='+path.join(work,clip+i+'.png')]:[]),
      pathToFileURL(output).href+'?test=1&'+mode+'&route='+i+(clip?'&clip='+clip:'')],
      {encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024})
    if(p.error)throw p.error
    const data=p.stdout.match(/data-paid="([^"]+)"/)?.[1]
    if(!data||p.status!==0)throw Error(p.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||p.stderr.slice(-300)||'Browser exit '+p.signal)
    const row=JSON.parse(decodeURIComponent(data))
    console.log(i,mode,row.stage,row.n,'checks',row.steps,'steps',row.seconds||0,'remaining',row.error||'')
    if(row.error)process.exitCode=1
  }
}
