// A full loop round the two-storey Kasbah. All steps measured in the real
// collider, travel from the public gate, inspect each object with the room API.
'use strict'
require('./test-world.js')
const assert=require('node:assert/strict')
const gate=rooms.gates.find(g=>g.name==='Kasbah'),hall=gate.room
let actions,saved,checks=0
const S=global.game={p:{},nearDoor:gate,jobs:{},discovered:[],hour:23,say(){},
 save(){saved=JSON.stringify(this.jobs)},
 ui:{card(type,area,title,body,choices){actions=choices}}}
rooms.use(S)
assert.equal(S.room,hall)
assert.equal(gate.pin.kind,'club')
const start={x:0,z:1.25},dirs=[[0,1],[1,0],[-1,0],[0,-1]]
let pos=start,walked=0,highest=0
function step(p){
 const q=rooms.worldPoint(hall,p.x,p.z)
 assert(!rooms.wall(hall,q.x,q.z,.25))
 Object.assign(S.p,q)
 const h=rooms.walk(S,true)
 assert(h>=.119&&h<=3.321)
 assert(Math.abs(h-hall.floor(pos.x,pos.z))<=.13,'Step too high')
 highest=Math.max(highest,h)
 pos=p;walked++
}
function reach(x,z){
 const queue=[pos],key=(x,z)=>x*1e5+z
 let seen=new Set([key(pos.x,pos.z)])
 for(let i=0;i<queue.length;i++){
   const p=queue[i]
   if(Math.hypot(p.x-x,p.z-z)<.25){
     const route=[]
     for(let j=i;j>0;j=queue[j].prev)route.push(queue[j])
     route.reverse().forEach(step)
     return
   }
   for(let [u,v] of dirs){
     const x=p.x+u/4,z=p.z+v/4,k=key(x,z)
     if(seen.has(k)||z<.25||Math.abs(x)>16||z>48)continue
     seen.add(k)
     const q=rooms.worldPoint(hall,x,z)
     if(!rooms.wall(hall,q.x,q.z,.25))queue.push({x,z,prev:i})
   }
 }
 assert.fail('No walk to '+x+' '+z)
}
function act(title,n=0){
 const p=hall.spots.find(o=>o.title===title)
 assert(p,'Missing '+title)
 reach(p.x,p.z)
 assert.equal(S.spot?.title,title)
 rooms.inspect(S)
 actions[n][1]?.()
 checks++
}
step(start)
act('One copy each')
act('Under the till')
assert.equal(S.jobs.colly,1)
reach(-12,34.25)
act('Onions?')
reach(11,34.25)
reach(11,24.25)
act('A show of hands')
assert.equal(JSON.parse(saved).colly,3)
assert(highest>3.31,'No staircase')
reach(11.5,3.5)
act('One copy each')
assert.equal(JSON.parse(saved).colly,4)
act('At the barrier')
act('One copy each',1)
assert.equal(JSON.parse(saved).colly,5)
for(let hour of [11,23]){
 S.hour=hour
 G.begin();hall.draw();hall.animate(17)
 for(let data of Object.values(G.end()))assert(data.every(Number.isFinite),'Nonfinite model')
}
reach(0,1.25)
assert.equal(S.nearDoor,gate)
rooms.use(S)
assert(!S.room&&!world.blocked(S.p.x,S.p.z,.25))
console.log('Kasbah ·',walked,'steps ·',checks,'inspections · both stairs, both photos, garden and exit')

// Optional true input and two-process save journey. Use an isolated launcher
// under .work, no live save access and no server.
function journey(){
  const S=window.game,el=s=>document.querySelector(s)
  const events=[]
  function check(ok,label){if(!ok)throw Error(label+' after '+events.join(' → '));events.push(label)}
  function frame(){
    S.render()
    if(S.renderer.gl.getError())throw Error('GL fault after '+events.at(-1))
  }
  function tick(){if(!S.panel)S.update(1/60)}
  function input(type,code){
    document.dispatchEvent(new KeyboardEvent(type,{code,key:code.slice(-1),bubbles:true,cancelable:true}))
  }
  function key(code){
    input('keydown',code);tick();input('keyup',code)
  }
  function button(label,scope='#sheet'){
    const all=[...document.querySelectorAll(scope+' button')]
    const b=all.find(o=>o.textContent===label)||all.find(o=>o.textContent.includes(label))
    if(!b)throw Error('Missing '+label+' / '+all.map(o=>o.textContent).join(', '))
    b.click();tick()
  }
  check(S.menu,'title')
  const resume=!!S.readSave()
  button(resume?'Continue':'Free roam','#opening')
  const venue='Kasbah'
  if(!resume){
    key('KeyM')
    const field=el('#search')
    field.value='The Colly';field.dispatchEvent(new Event('input'))
    button(venue,'#results');button('Fast travel','.directions')
    check(S.near?.name===venue&&!S.panel,'map alias')
    key('KeyF');button('Wait until 7 pm');button('Punch the night card')
    check(S.jobs.stamps?.includes(venue),'night stamp')
  }else{
    check(S.near?.name===venue&&S.nearDoor&&S.jobs.colly===4&&S.jobs.stamps?.includes(venue),'persistent stamp and portrait')
  }
  if(resume)key('KeyE')
  else{
    input('keydown','KeyW')
    for(let n=0;n<120&&!S.room;n++)tick()
    input('keyup','KeyW')
  }
  check(S.room?.name===venue,'entrance')
  let hall=S.room
  const loc=()=>rooms.local(hall,S.p)
  const walk=(x,z)=>{
    // Plan only. All motion and stair heights come from the game update.
    const start=loc(),visited=new Set(),queue=[{x:Math.round(start.x*4),z:Math.round(start.z*4)}]
    const dirs=[[0,1],[1,0],[0,-1],[-1,0]]
    for(let i=0;i<queue.length;i++){
      const p=queue[i]
      if(Math.hypot(p.x/4-x,p.z/4-z)<.25){
        const steps=[]
        for(let j=i;j>0;j=queue[j].prev)steps.push(queue[j])
        for(const q of steps.reverse()){
          const code=q.code,axis=q.axis
          input('keydown',code)
          let k=0
          while(Math.abs(loc()[axis]-q[axis]/4)>.045){
            if(++k>18)throw Error('Stalled on way to '+x+','+z+' near '+JSON.stringify(loc())+' / '+code)
            tick()
          }
          input('keyup',code)
        }
        frame()
        return
      }
      for(const [dx,dz] of dirs){
        const x=p.x+dx,z=p.z+dz,k=x*1e5+z
        if(visited.has(k)||z<2||Math.abs(x)>64||z>191)continue
        visited.add(k)
        const o=rooms.worldPoint(hall,x/4,z/4)
        if(!rooms.wall(hall,o.x,o.z,.334))queue.push({x,z,prev:i,axis:dx?'x':'z',
          code:dx>0?'KeyA':dx<0?'KeyD':dz>0?'KeyW':'KeyS'})
      }
    }
    throw Error('No walk to '+x+','+z)
  }
  function visit(title,action){
    const p=hall.spots.find(o=>o.title===title)
    walk(p.x,p.z)
    check(S.spot===p,title)
    key('KeyF');button(action)
  }
  if(!resume){
    visit('Under the till','Dry it')
    walk(-12,34.25);walk(11,34.25);walk(11,24.25)
    check(S.p.y>3,'rear stairs')
    visit('A show of hands','Slip out')
    walk(11.5,3.5)
    check(S.p.y<.2,'front stairs')
    visit('One copy each','Pull a face')
    check(S.readSave().jobs.colly===4,'saved indoors')
  }else{
    walk(0,18)
    walk(0,1.25)
    key('KeyE')
    check(!S.room,'street')
    for(const name of ['Smack','Neon']){
      key('KeyM')
      const field=el('#search')
      field.value=name;field.dispatchEvent(new Event('input'))
      button(name,'#results');button('Fast travel','.directions')
      key('KeyE')
      check(S.room?.name===name,name)
      hall=S.room
      walk(0,23.5)
      check(S.zone?.name.includes(name),name+' far room')
      walk(0,1.25)
      key('KeyE')
      check(!S.room,name+' exit')
    }
  }
  frame()
  document.body.dataset.route=(resume?'resume':'new')+' · '+events.join(' → ')
}
if(process.argv.includes('--browser')){
 const fs=require('node:fs'),path=require('node:path'),url=require('node:url'),{spawnSync}=require('node:child_process')
 const root=path.join(__dirname,'..'),desk=path.join(root,'.work','colly-check')
 fs.mkdirSync(desk,{recursive:true})
 const page=path.join(desk,'test.html')
 const launcher=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
 const src=launcher.replace('<head>','<head><base href="../../">')
   .replace('try{game.start()}',()=> 'window.runTests='+journey+';try{game.start()}')
 if(!src.includes('window.runTests=function journey'))throw Error('No input hook')
 fs.writeFileSync(page,src)
 const tag=Date.now()
 for(const stage of ['new','resume']){
   const cmd=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
     '--headless','--user-data-dir='+path.join(desk,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
     '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
     '--disable-extensions','--disable-sync','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
     '--window-size=1280,920','--virtual-time-budget=1500','--hide-scrollbars','--dump-dom',
     url.pathToFileURL(page).href+'?test=1&title&save&collySession='+tag
   ],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024})
   if(cmd.error)throw cmd.error
   const result=cmd.stdout.match(/data-route="([^"]+)"/)?.[1]
   if(!result?.startsWith(stage)||cmd.status||!cmd.stdout.includes('id="fault" hidden'))
     throw Error(cmd.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result||cmd.stderr.slice(-300))
   console.log('Kasbah ·',result)
 }
}
