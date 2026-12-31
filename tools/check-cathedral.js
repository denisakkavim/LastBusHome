// node tools/check-cathedral.js [east|north|west|south|gate|apse]
// Offline file launch, private save. Beyond the map pin, all changes of place
// are via W with a waypoint heading, or the visible tower ticket action.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
function circuit(){
  const S=game,gl=S.renderer.gl,stop=S.query.get('scene')
  const log=[],court=rooms.all.find(r=>r.name==='Cathedral ruins')
  function ok(pass,label){
    if(!pass)throw Error(label+' near '+[S.p.x,S.p.y,S.p.z,S.panel,S.spot?.title].join(', '))
    log.push(label)
  }
  function tick(n=1){for(let i=0;i<n&&!S.panel;i++)S.update(1/60)}
  function key(code){
    for(const type of ['keydown','keyup']){
      ;(document.activeElement||document).dispatchEvent(new KeyboardEvent(type,{code,key:code.slice(-1),bubbles:true,cancelable:true}))
      if(type==='keydown')tick()
    }
  }
  function choose(label){
    const button=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent.trim().startsWith(label))
    if(!button)throw Error('No '+label+' in '+S.panel)
    button.click();tick(2)
  }
  function frame(){
    S.render()
    if(gl.getError()||!S.stats.parts||!S.$('fault').hidden)throw Error('Render failure')
  }
  function shoot(where,yaw,pitch,hour=15.7,third=false){
    if(stop!==where)return false
    if(S.first===third)key('KeyV')
    S.hour=hour;S.yaw=yaw;S.pitch=pitch;S.rain=S.rainTarget=.06
    S.$('hud').hidden=true
    tick(3);frame();document.body.dataset.result='Captured '+stop
    return true
  }
  function to(room,x,z){
    const goal=rooms.worldPoint(room,x,z)
    S.keys.add('KeyW')
    for(let i=0;i<1300&&world.dist(S.p,goal)>.04;i++){
      S.yaw=Math.atan2(goal.x-S.p.x,S.p.z-goal.z)
      tick()
    }
    S.keys.clear();tick(5)
    ok(world.dist(S.p,goal)<=.05,'reach '+x+','+z)
  }
  const find=(title,answer)=>{
    ok(S.spot?.title===title,title)
    key('KeyF');choose(answer);frame()
  }
  try{
    const trees=world.fittings.filter(o=>o.kind==='precinct tree')
    ok(trees.length>=25&&trees.every(b=>world.blocked(b.x,b.z,.02)&&world.nearestRoad(b.x,b.z).gap>=3.699),
      'solid churchyard trees clear of footways')
    key('KeyM');key('Slash')
    const field=S.$('search')
    field.value=court.name;field.dispatchEvent(new Event('input',{bubbles:true}));key('Enter')
    choose(court.name);key('KeyF');tick(2)
    ok(S.nearDoor?.room===court&&!S.room,'travel to gate')
    S.autoRain=false;S.hour=15.55;S.rain=S.rainTarget=.07;S.detail=2
    const view=S.first
    to(court,0,2.77);frame()
    ok(S.room===court&&S.first===view,'enter through west gate')
    if(shoot('gate',Math.PI/2,.045))return
    to(court,0,6.53);to(court,1.41,8.536)
    find('Tower tickets','Climb to the viewing gallery')
    const top=S.room
    ok(top!==court&&S.p.y>40&&S.first===view,'reach the gallery in the same view')
    const y=S.p.y
    const wall=(x,z)=>{
      const point=rooms.worldPoint(top,x,z)
      return rooms.wall(top,point.x,point.z,.25)
    }
    const a=top.w/2
    ok(wall(0,a)&&wall(-a,a)&&wall(a,a)&&wall(0,.01)&&wall(0,a*2-.01),'solid lantern and all four parapets')
    function roof(x,z){
      to(top,x,z);frame()
      ok(S.room===top&&Math.abs(S.p.y-y)<.01,'remain on deck')
    }
    if(shoot('east',1.424,-.449))return
    const mid=top.d/2,r=4.425
    key('KeyV')
    ok(S.first!==view,'toggle view')
    key('KeyC');frame();ok(S.photo,'open camera');key('Escape')
    roof(r,mid+r);roof(r,mid)
    if(shoot('north',-.026,-.413))return
    roof(r,mid-r);roof(0,mid-r)
    if(shoot('west',-1.473,-.311,16.83))return
    roof(-r,mid-r);roof(-r,mid)
    if(shoot('south',Math.PI,-.315))return
    roof(-r,mid+r);roof(0,mid+r)
    find('The spiral staircase','Go back down')
    ok(S.room===court&&S.p.y<1&&S.first!==view,'return under belfry')
    to(court,0,15.81);to(court,0,20.9);to(court,-8.238,20.9)
    find('A bench under the sky','Put it back')
    to(court,0,20.9);to(court,0,40)
    if(shoot('apse',Math.PI/2,.206))return
    to(court,0,52.43)
    find('Two timbers','Put it back')
    S.hour=19;S.rain=S.rainTarget=.93;tick(3);frame()
    ok(S.view.lights.length>0&&S.view.rain>.92,'evening lights and rain')
    to(court,0,15.05);S.yaw=1.57;frame()
    const light=rooms.worldPoint(court,0,50.1)
    ok(S.view.lights.some(a=>Math.hypot(a[0]-light.x,a[2]-light.z)<.1),'altar still lit from west end')
    to(court,0,4.7);to(court,0,-1.53)
    ok(!S.room&&S.nearDoor?.room===court&&!world.blocked(S.p.x,S.p.z,.25),'walk back onto pavement')
    key('KeyE');to(court,0,6.53);to(court,1.41,8.536)
    find('Tower tickets','Climb to the viewing gallery')
    ok(S.save(),'save on parapet')
    S.load();tick(3);frame()
    ok(!S.room&&S.nearDoor?.room===court&&S.p.y<1,'restore at street gate')
    ok(S.finds?.some(t=>t.endsWith('/Two timbers')),'remember inspection')
    document.body.dataset.result='Passed '+log.length+' checks · gate, tower, four sides, bench, altar, return, save'
  }catch(error){
    document.body.dataset.result=error.message+' '+error.stack;throw error
  }
}
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','joel')
const scene=process.argv[2]||'walk'
if(!['walk','gate','east','north','west','south','apse'].includes(scene))throw Error('Unknown view')
fs.mkdirSync(work,{recursive:true})
const page=path.join(work,'walk.html')
const src=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
const html=src.replace('<head>','<head><base href="../../">').replace('try{game.start()}',()=> 'window.runTests='+circuit+';try{game.start()}')
if(!html.includes('window.runTests=function circuit'))throw Error('Check launcher hook')
fs.writeFileSync(page,html)
const url=pathToFileURL(page).href+'?test=1&save&scene='+scene+'&court='+Date.now()
const result=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
 ['--headless','--user-data-dir='+path.join(work,'walk-profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
 '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
 '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
 '--disable-features=OptimizationHints,MediaRouter','--window-size=1280,800','--virtual-time-budget=1900',
 '--screenshot='+path.join(work,'walk-'+scene+'.png'),'--dump-dom',url],{timeout:60000,encoding:'utf8',maxBuffer:8*1024*1024})
if(result.error)throw result.error
const status=result.stdout.match(/data-result="([^"]+)"/)?.[1]
if(result.status!==0||!status?.startsWith(scene==='walk'?'Passed ':'Captured ')){
  throw Error(status||result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-700))
}
console.log(status)
