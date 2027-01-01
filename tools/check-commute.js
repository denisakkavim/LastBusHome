// Optional long regression: node tools/check-commute.js [--browser] [--coventry] [--trace]
// Add --coventry to leave the Piazza, walk back to the same car, then drive
// via Cannon Park, Canley and Earlsdon and finish on foot at Broadgate.
// A scripted driver reads the game's route data, not the screen. No warps,
// traffic suppression or editing Jo's pose. Inputs run at 30 simulation
// steps per second. These timings say nothing about rendering performance.
// Browser mode also operates the map, renders selected frames and writes
// the contact sheet and route log into .work/commute. No network required.
'use strict'
const assert=require('node:assert/strict')
const browser=process.argv.includes('--browser')
const extended=process.argv.includes('--coventry')
const report=browser?launch():headless()
if(process.argv.includes('--trace'))for(const row of report.log)console.log(...row)
if(!report.result)console.error(report.log.slice(-4))
assert(report.result,report.error||'Commute interrupted')
const result=report.result
assert(result.gap<2.2&&!result.indoors,extended?'Missed Broadgate':'Missed the Piazza')
if(extended){
  assert.equal(report.log.filter(row=>row.includes('ARRIVED')).length,3,'Piazza, Pixo and Broadgate')
  assert(result.miles>5.9&&result.walk>220,'Missing a leg')
  for(const street of ['Corporation Street','Bishop Street'])assert(report.log.some(row=>row.join(' ').includes('now · '+street)),'Missed turn onto '+street)
}
assert(result.miles>3&&result.walk>80,'Missed part of the journey')
assert.equal(result.bumps,0,'Hit an obstacle')
assert.equal(result.walkerHits,0,'Hit a pedestrian')
assert.equal(result.offroad,0,'Car centre left the road')
assert(report.log.some(row=>row.join(' ').includes('↱  now · Stoneleigh Road')),'Missed the Dalehouse fork')
assert(report.log.some(row=>row.join(' ').includes('Find parking')),'No arrival cue')
if(browser)assert.equal(report.frames.length,16,'Missing a frame')
console.log(extended?'Parade to Piazza to Broadgate':'Parade to Piazza',result)

function headless(){
  require('./test-world')
  const slots=new Map()
  global.localStorage={getItem:k=>slots.get(k)??null,setItem:(k,v)=>slots.set(k,v)}
  global.location={search:'?test=1&title'}
  global.addEventListener=()=>{}
  for(const name of ['core','concourse','ui','story','atlas-ui','save','hire'])require('../game/'+name)
  cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init()
  game.story.init();game.update(.001);game.story.resume();game.update(.001)
  const log=[]
  const result=traverse(game,null,(...row)=>log.push(row),extended)
  return {result,log}
}

function traverse(S,select,log,extended,frame=()=>{}){
 const W=world,hz=30,dt=1/hz,d=W.dist,key=(k)=>S.key({code:'Key'+k,preventDefault(){}}),car=W.parked[0]
 let ticks=0,last='',bumps=0,stops=0,light='',off=0,waiting=0
 const press=k=>{key(k);S.keys.delete('Key'+k)}
 let goal=atlas.pois.find(p=>p.name==='The Piazza'),walk=0,reversals=0
 const control=(...keys)=>{S.keys.clear();for(const k of keys)if(k)S.keys.add(k.startsWith(':')?k.slice(1):'Key'+k)}
 const angle=t=>Math.atan2(Math.sin(t),Math.cos(t))
 const read=()=>S.guide.directions().split('<br>')[0].replace(/<.*?>/g,'')
 const pos=o=>[+o.x.toFixed(1),+o.z.toFixed(1)].join(',')
 const near=r=>[...cast.traffic,...bus.cars,...W.parked].filter(o=>o!==car&&d(o,S.focus())<r).map(o=>[o.type,pos(o),o.speed.toFixed(1),Math.round(o.yaw*57.3)].join('/')).join(' ')
 const step=()=>{const before=S.bump,contacts=S.walkerHits;S.update(dt);ticks++
   if(S.bump&&!before){bumps++;log('BUMP',ticks,pos(car),read(),near(10))}
   if(S.walkerHits>contacts)log('PEDESTRIAN',ticks,pos(car),read(),S.walkerHits-contacts)
   if(ticks%5===0&&S.car){if(W.nearestRoad(car.x,car.z,false).gap>0)off++}
 }
 const report=(...args)=>log((ticks/hz).toFixed(1),S.hour.toFixed(2),pos(S.focus()),...args)
 if(!select)S.navigate(goal)
 control('W');for(let i=0;i<45;i++)step()
 control();press('E');for(let i=0;i<45;i++)step();frame('click')
 if(S.car!==car||!car.fail)return report('missing pixo',S.nearCar?.type,S.panel)
 press('I');for(let i=0;i<45;i++)step()
 let turning=false,brake=false
 for(let i=0;i<420;i++){
  const cue=read()
  if(cue.includes('10 mph')){if(!brake){report(cue);frame('brake')}brake=true}
  if(cue.includes('Turn when clear')&&!cue.includes(' m')&&!turning){turning=true;report(cue);frame('turn')}
  control(!brake||car.speed<4.38?'W':car.speed>4.54?'S':'',turning?'D':'')
  step()
  if(car.yaw>Math.PI*2-.174)break
 }
 control()
 if(car.yaw<Math.PI*2-.174)return report('failed turn',car.yaw,near(12))
 report('turned',read());frame('north')
 // Sample a left-hand lane through the graph selected in the game.
 // Leave the last ten metres for pulling towards the kerb.
 const road=S.path.filter((p,i)=>i>0||p.z<car.z-2)
 if(!road[0]||road[0].z>car.z)return report('failed graph',S.goal?.name)
 road.unshift({x:-72,z:car.z})
 const piazza=drive(road,false)
 if(!extended||!piazza)return piazza
 // Same session and time of day. Walk back to where Jo left the Pixo.
 control();step()
 choose('Pixo',car)
 if(!walkTo('return'))return
 control();for(let i=0;i<9;i++)step()
 press('E');for(let i=0;i<50;i++)step()
 if(S.car!==car||!car.running)return report('failed restart',S.nearCar?.type,near(7))
 choose('Coventry',atlas.pois.find(p=>p.name==='Broadgate'))
 frame('leaving')
 // Start this lane at the centre line, not in the parking bay.
 const r=W.nearestRoad(car.x,car.z,false).road,offset=r.cos*(car.x-r.x)+r.sin*(car.z-r.z)
 return drive([{x:car.x-r.cos*offset,z:car.z-r.sin*offset},...S.path],true)

 function choose(name,q){
   goal=q
   if(select){select(name);step()}else S.navigate(goal)
   if(S.goal!==goal)throw Error('Map selected '+S.goal?.name+' for '+name)
   control();step();report('next',name,read())
 }
 function drive(road,city){
   const prior=reversals
   const [carWidth,carLength]=cast.size(car.type)
   const end=road.at(-1),points=[],signals=[],islands=[]
   let len=0
   for(let i=1;i<road.length;i++){
     const a=road[i-1],b=road[i],roadway=a.edges?.find(e=>e.to===b)?.road||b.via||S.path.road
     const {kind,width,name}=roadway,ring=kind==='roundabout',motor=kind==='motorway',rural=kind==='rural'
     const length=d(a,b),dx=(b.x-a.x)/length,dz=(b.z-a.z)/length,trim=Math.min(length*.18,1.1),yaw=Math.atan2(dx,-dz)
     if(ring&&!points.at(-1)?.ring)islands.push({node:a,s:len,yaw})
     if(!ring&&b.junction&&!b.signal&&road[i+1]&&b.edges.filter(e=>e.road.kind!=='path').length>2){
       const c=road[i+1]
       if(Math.abs(angle(Math.atan2(c.x-b.x,b.z-c.z)-yaw))>.56)islands.push({node:b,s:len+length,yaw,slow:true})
     }
     if(b.signal)signals.push({node:b,s:len+length,yaw})
     for(let j=i===1?0:trim;j<length-(i===road.length-1?0:trim);j+=.75){
       const final=i===road.length-1
       const park=1.24+Math.max(0,1-(length-j)/10)**1.1*(width*.437-1.24)
       const lane=ring?0:motor?width*.34:rural?1.8:final?park:name==='The Parade'?1.89:!city?1.57:i===1?1.26:1.52
       points.push({x:a.x+dx*j+lane*dz,z:a.z+dz*j-lane*dx,yaw,name,ring,s:len+j,
         limit:final?3.6:ring?5.3:motor?19:rural?15:9.5})
     }
     len+=length
   }
   let idx=0,seen=new Set(),stage=0,old
   report('distance',len.toFixed(0),pos(end))
   // Pure pursuit with speed limited by bends, signals and other traffic.
   for(let i=0;i<hz*930;i++){
     let min=Infinity,closest=idx
     for(let j=idx;j<Math.min(points.length,idx+10);j++){const r=d(points[j],car);if(r<min){min=r;closest=j}}
     idx=closest
     const p=points[idx],remaining=len-p.s
     let aim=p,speed=Math.min(p.limit,Math.sqrt(Math.max(0,remaining-1.4)*6.1)),reason=''
     for(let j=idx;j<points.length&&points[j].s-p.s<54;j++){
       const v=points[j],s=v.s-p.s
       if(s<5.7+.24*car.speed)aim=v
       const bend=Math.abs(angle(v.yaw-p.yaw)),curve=Math.min(v.limit,bend>.82?3:bend>.46?5.6:bend>.29?8:v.limit)
       speed=Math.min(speed,Math.sqrt(curve*curve+Math.max(0,s-4)*6.1))
     }
     for(const v of signals)if(v.s-p.s>6&&v.s-p.s<48&&!seen.has(v)){
       const gap=v.s-p.s-10.6,c=signal(v.node,v.yaw,S.hour)
       if(gap<car.speed*car.speed/13-.5){seen.add(v);continue}
       if(c!=='green'){
         const m=Math.sqrt(Math.max(0,gap)*6.4)
         if(m<speed){speed=m;reason='signal'}
         if(light!==pos(v.node)){light=pos(v.node);stops++;report(c,light)}
       }
     }
     for(const v of islands){
       const gap=v.s-p.s-8
       if(v.s-p.s<0)continue
       if(v.slow)speed=Math.min(speed,Math.sqrt(4.8*4.8+Math.max(0,gap-5)*6.1))
       if(gap>26||gap<car.speed*car.speed/12-.5)continue
       if([...cast.traffic,...bus.cars].some(o=>{
         return d(o,v.node)<12&&Math.cos(o.yaw-p.yaw)<.73
       })){
         const give=Math.sqrt(Math.max(0,gap)*6)
         if(give<speed){speed=give;reason='give way'}
       }
     }
     for(let o of [...bus.cars,...cast.traffic]){
       let u=rooms.local(car,o)
       if(u.z>-.5||u.z< -40)continue
       const side=Math.sin(o.yaw-car.yaw),cross=side*u.x<-.2
       // In Canley allow for cars approaching diagonally from the side roads.
       const extra=city&&cross&&o.speed>1?Math.min(4,Math.abs(side*o.speed)*1.2):0
       // On the city leg leave an oncoming bus room to clear parked cars.
       // Move the steering target towards the kerb on straight approaches.
       if(city&&o.type==='bus'&&Math.cos(o.yaw-p.yaw)<-.97&&u.x>0&&u.x<3.6&&
          Math.abs(angle(aim.yaw-p.yaw))<.05&&S.local.some(v=>{
            if(!v.parked||Math.cos(v.yaw-p.yaw)>-.95)return false
            const q=rooms.local(car,v)
            return q.x>2&&q.x<5.6&&q.z>u.z-5&&q.z<6
          })){
         const x=aim.x-.48*Math.cos(p.yaw),z=aim.z-.48*Math.sin(p.yaw)
         if(W.nearestRoad(x,z,false).gap< -carWidth/2)aim={...aim,x,z}
       }
       const reach=2.12+(cross?Math.abs(side)*(o.type==='bus'?3:1.4):0)+extra
       if(Math.abs(u.x)>reach)continue
       if(waiting>hz*4&&Math.cos(o.yaw-car.yaw)<-.93&&Math.abs(u.x)>1.58)continue
       const gap=-u.z-(o.type==='bus'?8.6:5.5),follow=Math.max(0,o.speed*Math.cos(o.yaw-car.yaw))
       const safe=Math.max(0,Math.min(gap/1.35+follow*.47,Math.sqrt(Math.max(0,gap)*6.5)))
       if(safe<speed){speed=safe;reason='vehicle'}
     }
     // This test driver has to brake for people too. Include footpaths
     // crossing the carriageway even when there is no marked crossing.
     for(const walker of cast.people){
       const {x,z,ux,uz,avoid=0}=walker
       const u=rooms.local(car,{x:x+avoid*uz,z:z-avoid*ux})
       if(u.z>=0||u.z< -30)continue
       const gap=-u.z-carLength*.5-1
       const look=Math.min(1.5,Math.max(0,gap)/Math.max(3,car.speed))
       const side=u.x+(ux*Math.cos(car.yaw)+uz*Math.sin(car.yaw))*(walker.speed||0)*look
       if(u.x*side>0&&Math.min(Math.abs(u.x),Math.abs(side))>carWidth*.5+.5)continue
       const safe=Math.sqrt(Math.max(0,gap)*6.1)
       if(safe<speed){speed=safe;reason='pedestrian'}
     }
     const cue=read(),text=cue.replace(/\d+ m|\d+\.\d km/g,'#')
     if(text!==last||p.name!==old){
       if(!text.includes('Find parking')||!last.includes('Find parking'))report(Math.floor(remaining),p.name,cue)
       last=text;old=p.name
     }
     if(!seen.has(p.name)){seen.add(p.name);frame(p.name)}
     if(remaining<70&&stage===0){stage=1;frame('campus')}
     if(remaining<2.2&&car.speed<.15)break
     if(remaining<2.2)speed=0
     if(car.speed<.22||min>5)waiting++;else if(car.speed>.9)waiting=0
     // A driver and an oncoming car can each wait for the other. Back
     // up a little if there is room. Give up after four such attempts.
     if(waiting>=hz*8&&reason==='vehicle'&&reversals-prior<4&&car.speed<.16){
       const rear=[...cast.traffic,...bus.cars,...S.local].some(o=>{
         if(o===car||d(o,car)>11) return false
         const u=rooms.local(car,o)
         return Math.abs(u.x)<2.4&&u.z>0&&u.z<(o.type==='bus'?10:6.2)
       })
       if(!rear){
         report('reverse',near(12));reversals++
         control('S');for(let k=0;k<39;k++)step()
         control(':Space');for(let k=0;k<hz*2;k++)step()
         idx=Math.max(idx-6,0);waiting=0;continue
       }
     }
     if(waiting>hz*24||min>8||bumps>2){report('STALLED',Math.round(car.yaw*57.3),reason,speed.toFixed(1),min.toFixed(1),near(16));frame('blocked');return}
     const delta=angle(Math.atan2(aim.x-car.x,car.z-aim.z)-car.yaw)
     const steer=Math.atan2(2*2.36*Math.sin(delta),Math.max(1.5,d(car,aim)))
     control(speed<.09&&car.speed<.8?':Space':car.speed<speed-.05?'W':car.speed>speed+.22?'S':'',
      steer>.007&&steer>=car.steer-.01?'D':steer<-.007&&steer<=car.steer+.01?'A':'')
     step()
   }
   control(':Space');for(let i=0;i<hz;i++)step();control();report('park',read(),{bumps,walkerHits:S.walkerHits,stops,off});frame('park')
   press('E');for(let i=0;i<3;i++)step();report('exit',read(),near(8));frame('exit')
   if(S.car)return report('failed exit')
   return walkTo(city?'Broadgate':'finish')
 }
 function walkTo(name){
   // Follow the live walking directions, including all replans.
   let moved={...S.p}
   // Preserve the corner around the bonnet when walking into Broadgate.
   const tolerance=name==='Broadgate'?.42:1.15
   for(let i=0;i<hz*120;i++){
     if(d(S.p,goal)<2.2||S.room){
       report('ARRIVED',d(S.p,goal).toFixed(1),S.room?.name,S.miles.toFixed(2),S.rain.toFixed(2))
       frame(name)
       return {ticks,seconds:+(ticks/hz).toFixed(1),miles:+S.miles.toFixed(2),walk:+walk.toFixed(1),
         gap:+d(S.p,goal).toFixed(3),indoors:!!S.room,bumps,walkerHits:S.walkerHits,offroad:off,nonGreenSignals:stops,reversals}
     }
     const q=S.goal===goal&&S.path.find(p=>d(p,S.p)>tolerance)||goal
     const a=angle(Math.atan2(q.x-S.p.x,S.p.z-q.z)-S.yaw)
     control(Math.abs(a)<.33?'W':'',a>.045?':ArrowRight':a<-.045?':ArrowLeft':'')
     if(i%180===0){report('walk',read(),pos(q));if(i>0&&d(S.p,moved)<.6){report('foot stuck',near(12));frame('foot');return};moved={...S.p}}
     const previous={x:S.p.x,z:S.p.z}
     step()
     walk+=d(S.p,previous)
   }
 }
}

function inChrome(traverse,extended){
  const S=game,frames=[],log=[]
  const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
  const shots=extended?['finish','return','leaving','University roundabout','Academic Loop Road',
    'Millburn Hill Road','Lynchgate Road','De Montfort Way roundabout','Sir Henry Parkes Road',
    'Fletchamstead roundabout','Earlsdon Avenue North','Albany Road','A4053 • Ring Road','park','exit','Broadgate']:['brake','turn','north','Kenilworth Road','Blackdown roundabout','A452 • Kenilworth Road',
    'Chesford Bridge','Thickthorn roundabout','A46 • Kenilworth Bypass','Stoneleigh Road',
    'Gibbet Hill roundabout','Gibbet Hill Road','Cryfield roundabout','park','exit','finish']
  sheet.width=1792;sheet.height=1344
  function press(code){
    for(const type of ['keydown','keyup'])(document.activeElement||document).dispatchEvent(
      new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
  }
  function photograph(name){
    if(extended&&['park','exit'].includes(name)&&!frames.length)return
    if(!shots.includes(name)&&name!=='blocked'&&name!=='foot')return
    const k=frames.length,p=S.focus()
    frames.push({name,hour:S.hour,x:p.x,z:p.z,yaw:S.yaw,rain:S.rain,directions:S.guide.directions().replace(/<.*?>/g,' ')})
    S.render()
    if(S.renderer.gl.getError())throw Error('WebGL at '+name)
    ctx.drawImage(S.$('screen'),(k%4)*448,Math.floor(k/4)*336,448,336)
  }
  let result,error
  function select(name){
    press('KeyM');press('Slash')
    const field=S.$('search')
    field.value=name;field.dispatchEvent(new Event('input',{bubbles:true}))
    press('Enter');press('Enter')
  }
  try{
    press('Enter');select('Warwick');S.update(1/60);S.update(1/60);S.render()
    if(S.panel||S.goal?.name!=='The Piazza')throw Error('Map did not set the route')
    result=traverse(S,select,(...row)=>log.push(row),extended,photograph)
  }catch(e){error=e.stack}
  document.body.dataset.commute=encodeURIComponent(JSON.stringify({result,frames,log,error}))
  sheet.style='width:100vw;height:100vh;position:fixed;top:0;left:0;z-index:2222;background:#222'
  document.body.append(sheet)
}
function launch(){
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),work=path.join(root,'.work',extended?'coventry-commute':'commute')
  const src=path.join(root,'Last Bus Home.html'),file=path.join(work,'drive.html')
  fs.mkdirSync(work,{recursive:true})
  const markup=fs.readFileSync(src,'utf8')
    .replace('<head>','<head><base href="'+pathToFileURL(root+path.sep).href+'">')
    .replace('try{game.start()',()=>'window.runTests=()=>('+inChrome+')('+traverse+','+extended+');try{game.start()')
  fs.writeFileSync(file,markup)
  const args=['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--window-size=1792,1344','--virtual-time-budget=1500','--hide-scrollbars','--dump-dom',
    '--screenshot='+path.join(work,'contact.png'),pathToFileURL(file).href+'?test=1&title']
  const run=require('node:child_process').spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args,{encoding:'utf8',timeout:150000,maxBuffer:8*1024*1024})
  if(run.error)throw run.error
  const data=run.stdout.match(/data-commute="([^"]+)"/)?.[1]
  if(run.status||!data)throw Error(run.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||run.stderr.slice(-300))
  const report=JSON.parse(decodeURIComponent(data))
  fs.writeFileSync(path.join(work,'drive.json'),JSON.stringify(report,null,2)+'\n')
  return report
}
