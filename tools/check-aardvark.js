// node tools/check-aardvark.js [--stats] [--browser [--sheet]]
// Based on the Albany walk harness. The browser test starts on the Parade,
// books a real in-game cab, skips the drive and walks to the pub's door.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..')
require(root+'/tools/test-world')
const S=global.game={test:true,query:new URLSearchParams('vault'),frames:1,
  hour:16.42,time:.11,autoRain:true,first:false,volume:.25,detail:2,stage:0,
  discovered:[],free:false,choices:{},jobs:{},miles:0,rain:.12,car:null,
  focus(){return this.car||this.p},p:{...atlas.start,yaw:Math.PI},
  say(){},navigate(){},warp(p,yaw){rooms.reset(this);Object.assign(this.p,p,{yaw});this.yaw=yaw}}
global.location={search:'?test=1&vault'}
global.addEventListener=()=>{}
const disk=new Map()
global.localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)}
require(root+'/game/story')
require(root+'/game/save')
require(root+'/game/vault')

function trip(browser){
  const S=game,g=rooms.gates.find(q=>q.name==='The Aardvark'),a=g.room,{read,encode}=S.vault.check
  let actions=[],steps=0,caption='',body=''
  const assert=(ok,msg)=>{if(!ok)throw Error(msg)}
  if(!browser)S.ui={card(type,area,title,content,buttons){actions=buttons;caption=title;body=content}}
  function tap(code){
    if(!browser)return code==='KeyE'?rooms.use(S):rooms.inspect(S)
    for(const type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
  }
  function choose(name){
    if(browser){
      const b=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent===name)
      assert(b,'Missing button '+name);b.click()
    }else{
      const button=actions.find(b=>b[0]===name)
      assert(button,'No action '+name);actions=[];button[1]?.()
    }
  }
  function step(dt){
    if(browser)S.update(dt)
    else{S.time+=dt;rooms.walk(S,false)}
  }
  function walk(x,z){
    const target=rooms.worldPoint(a,x,z),before=S.room
    if(browser){
      const key=type=>document.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',key:'w',bubbles:true,cancelable:true}))
      key('keydown')
      for(let i=0;i<920&&world.dist(S.p,target)>.12;i++){
        S.yaw=Math.atan2(target.x-S.p.x,S.p.z-target.z);step(1/30);steps++
      }
      key('keyup');step(.01)
      assert(world.dist(S.p,target)<.121,'Stopped at '+JSON.stringify(rooms.local(a,S.p))+' aiming at '+x+','+z)
    }else{
      const p=rooms.local(a,S.p),n=Math.max(1,Math.ceil(world.dist(p,{x,z})*10))
      for(let j=1;j<=n;j++){
        const q=rooms.worldPoint(a,p.x+(x-p.x)*j/n,p.z+(z-p.z)*j/n)
        assert(!(S.room?rooms.wall(a,q.x,q.z,.26):world.blocked(q.x,q.z,.26)),'Blocked on the way to '+x+','+z)
        Object.assign(S.p,q);steps++;step(1/30)
      }
    }
    assert(S.room===before,'Unexpected threshold')
  }
  function render(){
    if(browser){
      S.render();assert(!S.renderer.gl.getError()&&!S.view.rain,'Failed interior frame')
    }else{
      G.begin();a.draw(0);a.animate(S.time)
      const groups=G.end()
      for(const data of Object.values(groups))assert(data.every(Number.isFinite),'Non-finite geometry')
      assert(groups.aardPull.length/16===6,'Wrong number of pumps')
      G.begin();a.outlook()
      for(const data of Object.values(G.end()))assert(data.every(Number.isFinite),'Non-finite street')
    }
  }
  function enter(){
    step(.01)
    const first=S.first
    assert(S.nearDoor===g,'Missing pub entrance')
    tap('KeyE');step(.01)
    assert(S.room===a&&S.first===first,'Door changed perspective')
    walk(0,1.74)
  }
  function inspect(title,label='Put it back'){
    assert(S.spot?.title===title,'Expected '+title+', got '+S.spot?.title)
    tap('KeyF');choose(label)
  }
  const answers=[
    ['Vialli’s','Curiositea','The Albany Theatre','The Copper Rooms','Pool Meadow','Jephson Gardens',
      'A bowling alley','Smack is in Coventry','Sherbourne is a nightclub'],
    ['Zeeman Building','FarGo Village','The Leam','Kasbah','Kelsey’s','Sherbourne',
      'Jephson Gardens is a pub','The Piazza is a library','The bar is on a boat'],
    ['The Aardvark','Pixo','Cannon Park','Bath Street','The Oculus','The Precinct',
      'Buy milk in the Copper Rooms','The ruins have a new roof','It has six wheels']
  ]
  const buttons=()=>browser?[...document.querySelectorAll('#sheet button')].map(b=>b.textContent):actions.map(a=>a[0])
  const title=()=>browser?document.querySelector('#sheet h1').textContent:caption
  const contents=()=>browser?document.querySelector('#sheet .passage').textContent:body
  function play(edition,score){
    for(let i=0;i<9;i++){
      const answer=answers[edition][i]
      assert(buttons().includes(answer),'Absent option '+answer+' among '+buttons())
      assert(title()===['On the receipt','No vowels left','Spot the fib'][Math.floor(i/3)],'Round out of sequence')
      if(i===0){
        assert(buttons().length===4,'Missing hint')
        choose('Ask your flatmate  ·  once')
        assert(buttons().length===2&&buttons().includes(answer),'Hint removed the answer')
        if(edition===0){
          // Leave a half-used hint on the bar, walk away and return.
          if(browser)tap('Escape')
          walk(-3.641,3.061);walk(-3.641,9.038);walk(-4.75,9.038);walk(-4.75,9.438)
          inspect('Next on the table')
          walk(-4.75,9.038);walk(-3.641,9.038);walk(-3.641,3.061);walk(0,3.061)
          inspect('Pub quiz','Resume the sheet')
          assert(buttons().length===2&&buttons().includes(answer),'Hint reset after walking away')
        }
      }else assert(buttons().length===3,'Hint repeated or leaked')
      const pick=i<score?answer:buttons().find(b=>b!==answer)
      if(browser&&i%2===0){
        // Check shortcuts as well as clicks.
        const n=buttons().indexOf(pick)+1
        for(const type of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(type,{code:'Digit'+n,key:String(n),bubbles:true,cancelable:true}))
      }else choose(pick)
      assert(title().endsWith(Math.min(score,i+1)+' / '+(i+1)),'Wrong score on '+answer)
      if(i===1){
        if(browser)tap('Escape')
        inspect('Pub quiz','Resume the sheet')
      }else choose(i===8?'Read the results':i%3===2?'Next round':'Next question')
    }
    assert(title()==='Group Project  ·  '+score+' / 9','Wrong final result')
    assert(contents().includes(score===9?'Full marks':score>6?'Group Project win':score===6?'A draw':'Table four win'),'Wrong prize')
  }
  assert(g.pin.entry&&world.route(atlas.start,g.pin,false).length,'No route to The Butts')
  if(browser){
    // Start on the Parade with a keyboard map search. Take the cab to
    // the real kerb, skip the ride, and follow the pavement to the gate.
    const key=code=>{
      for(const type of ['keydown','keyup'])(document.activeElement||document).dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
    }
    key('KeyM');key('Slash')
    const field=document.querySelector('#search')
    field.value=g.name;field.dispatchEvent(new Event('input',{bubbles:true}));key('Enter')
    assert(document.querySelector('#pin h2').textContent===g.name,'Map lost the pin')
    key('KeyH');key('Enter');step(.03)
    const t=S.hire.trip
    assert(t?.phase==='coming','No cab coming')
    S.yaw=Math.atan2(t.pickup.x-S.p.x,S.p.z-t.pickup.z)
    S.keys.add('KeyW')
    for(let j=0;j<390&&world.dist(t.pickup,S.p)>1;j++)step(1/30)
    S.keys.clear()
    for(let j=0;j<2100&&t.phase!=='waiting';j++)step(1/30)
    assert(t.phase==='waiting','No cab waiting')
    key('KeyE');step(.05);assert(S.hire.riding,'Cannot board')
    key('KeyE');step(.05)
    assert(!S.hire.trip&&S.goal?.name===g.name&&S.readSave()?.jobs.cabStop===g.name,'No saved address or onward route')
    walk(0,-14)
  }else{
    S.warp(rooms.worldPoint(g,0,-14),g.pin.yaw);step(.01)
  }
  walk(0,-1.91);enter();render()
  walk(0,2.934);walk(3.927,2.934);walk(4.036,4.486)
  inspect('The stuck ball','Free the ball');step(.064);render()
  walk(4.036,7.306);walk(4.624,7.306);inspect('Three pub names')
  walk(4.036,7.306);walk(4.036,9.038);walk(-4.75,9.038);walk(-4.75,9.438)
  inspect('Next on the table');render()
  walk(-4.75,9.038);walk(-3.641,9.038);walk(-3.641,3.061);walk(0,3.061)
  if(browser){const first=S.first;tap('KeyV');assert(first!==S.first,'View toggle failed')}
  inspect('Pub quiz','Borrow the pen')
  play(0,0);assert(S.jobs.aardvark===0,'Zero was discarded')
  choose('Play another sheet');play(1,9)
  choose('Mark the Albany Theatre')
  if(browser)assert(S.goal?.name==='The Albany Theatre'&&S.path.length,'No winning route')
  assert(S.jobs.aardvark===9,'Perfect sheet lost')
  render()
  const copy=read(encode(S.journeyStore.current()))
  assert(!copy.recovered&&copy.jobs.aardvark===9&&world.dist(copy.p,g.pin)<3,'Bad export or door')
  if(!browser)for(const score of [-1,10,3.5,'8']){
    const data=JSON.parse(encode(copy));data.journey.jobs.aardvark=score
    let rejected=false
    try{read(JSON.stringify(data))}catch{rejected=true}
    assert(rejected,'Accepted invalid score '+score)
  }
  S.save();S.jobs={};S.load()
  assert(!S.room&&S.jobs.aardvark===9,'Continue lost the score')
  if(browser)assert(S.jobs.cabStop===g.name&&S.goal?.name==='The Albany Theatre','Continue lost a booking or prize route')
  enter();walk(0,2.97);inspect('Pub quiz','Borrow the pen')
  play(2,6);choose('File the sheet')
  assert(S.jobs.aardvark===9,'Draw took down the record')
  if(!browser)for(const n of [7,8]){
    inspect('Pub quiz','Borrow the pen');play(n-7,n);choose('File the sheet')
  }
  inspect('Pub quiz','Borrow the pen')
  if(browser)tap('Escape')
  inspect('Pub quiz','Tear up the sheet')
  assert(S.jobs.aardvark===9&&S.spot.text.includes('9 / 9'),'Discard lost the record')
  walk(0,1.65)
  const first=S.first
  tap('KeyE')
  assert(!S.room&&S.first===first&&!world.blocked(S.p.x,S.p.z,.26)&&world.dist(S.p,g.pin)<3,'Bad pub exit')
  const theatre=rooms.gates.find(o=>o.name==='The Albany Theatre')
  // The two buildings face different streets. Cross the road, head for the
  // opening in the rail, then follow the apron to the theatre entrance.
  walk(0,-14)
  for(const [x,z] of [[-4,-6.73],[-4,-2.25],[0,-1.92]]){
    const q=rooms.local(g,rooms.worldPoint(theatre,x,z))
    walk(q.x,q.z)
  }
  assert(S.nearDoor===theatre,'Missed the theatre entrance')
  tap('KeyE');step(.025)
  assert(S.room===theatre.room&&S.first===first,'Neighbouring door failed')
  tap('KeyE');step(.025)
  assert(!S.room&&world.dist(theatre.pin,S.p)<3,'Bad theatre exit')
  if(browser){
    assert(S.fastTravel(g.pin),'Cannot get back to The Aardvark')
    enter();walk(0,2.97)
    assert(S.spot?.text.includes('9 / 9'),'Returning lost score')
    if(S.query.has('sheet')){
      S.yaw=g.yaw+Math.PI;S.pitch=-.12;render()
      inspect('Pub quiz','Borrow the pen')
    }
  }
  return steps
}
console.log('Aardvark · '+trip(false)+' collision samples · all four spots, 27 questions, hint, loss, win, draw, discard, portable save and Continue passed')
if(process.argv.includes('--stats')){
  const room=rooms.all.find(r=>r.name==='The Aardvark')
  const names='plain brick stone slate wood glass metal lit lamp darkglass cloth leaf bark grass road paving water sash sign shade rail display lacquer vehicle skin wool'.split(' ')
  function count(draw){
    G.begin();draw()
    const out={instances:0,triangles:0,instanceBytes:0,meshes:0,materials:{}}
    for(const [name,items] of Object.entries(G.end())){
      const n=items.length/16
      out.meshes++;out.instances+=n;out.triangles+=n*G.meshes[name].length/18
      out.instanceBytes+=items.byteLength
      for(let i=15;i<items.length;i+=16){
        const mat=names[items[i]%32]
        out.materials[mat]=(out.materials[mat]||0)+1
      }
    }
    return out
  }
  console.log(JSON.stringify({static:count(()=>room.draw(0)),idle:count(()=>room.animate(2)),outside:count(()=>room.outlook())},null,2))
}
if(process.argv.includes('--browser')){
  const dir=path.join(root,'.work','aardvark-check'),page=path.join(dir,'check.html')
  const url=pathToFileURL(path.join(root,'Last Bus Home.html'))
  const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>','<head><base href="'+new URL('.',url).href+'">')
    .replace('try{game.start()}',()=>trip+';window.runTests=()=>{try{document.body.dataset.aardvark=trip(true)}catch(e){document.body.dataset.reason=encodeURIComponent(e.stack)}};try{game.start()}')
  fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(page,html)
  const sheet=process.argv.includes('--sheet')
  const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  const result=require('node:child_process').spawnSync(chrome,['--headless','--user-data-dir='+path.join(dir,'profile'),
    '--disable-background-networking','--disable-component-update','--host-resolver-rules=MAP * ~NOTFOUND',
    '--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
    '--disable-breakpad','--disable-crash-reporter','--window-size=1320,840','--virtual-time-budget=1800','--dump-dom',
    ...(sheet?['--hide-scrollbars','--screenshot='+path.join(dir,'sheet.png')]:[]),
    pathToFileURL(page).href+'?test=1&vault&aardvark='+Date.now()+(sheet?'&sheet':'')],{encoding:'utf8',timeout:50000,maxBuffer:4e6})
  if(result.error)throw result.error
  if(result.status!==0||!result.stdout.match(/data-aardvark="[0-9]+"/))
    throw Error(decodeURIComponent(result.stdout.match(/data-reason="([^"]+)"/)?.[1]||'Browser test failed'))
  console.log('Aardvark · offline Chrome · '+result.stdout.match(/data-aardvark="([0-9]+)"/)[1]+' forward steps, cab from the Parade, saved address, on foot to the Albany, fast travel, E/F keys, buttons, resume and WebGL passed')
}
