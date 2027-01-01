/* A very short walk. No map entry, quest marker, invitation or timer on the HUD. */
(() => {
'use strict'
const S=game,{sin,cos,hypot,PI,min,max,atan2}=Math
const pub=rooms.all.find(a=>a.name==="Kelsey's"),club=rooms.all.find(a=>a.name==='Shades')
const mat={x:-2.54,z:3.42}, landing={x:-1.14,z:4.87}
const pair=[{role:'Simon',seed:139,streetId:'orders:0'},{role:'Dan',seed:864,streetId:'orders:1'}]
const shift=()=>S.jobs.orders
const night=()=>S.hour>=19||S.hour<3
const origin=()=>!shift()&&night()
const beside=(a,p)=>S.room===a&&world.dist(rooms.local(a,S.p),p)<1.67
function prompt(){
  if(S.menu||S.episode||S.photo||S.panel||S.spot)return
  if(origin()&&beside(pub,mat))return 'Turn the beer mat over'
  if(shift()?.step===2&&beside(club,landing))return 'Check the result'
}
function paint(){
  const text=prompt()
  if(text)S.$('prompt').innerHTML=(S.nearDoor?'<b>E</b> Leave &nbsp; ':'')+'<b>F</b> '+text
}
function key(e){
  if(e.code!=='KeyF'||!prompt())return false
  if(!e.repeat){
    S.audio?.unlock()
    if(S.room===pub)start()
    else result()
  }
  return true
}
function start(){
  const choose=mode=>{
    S.jobs.orders={step:1,mode,leg:-1,progress:0,elapsed:0,metres:0}
    S.say('“On the count of three.”<br>“Are we going on three or after three?”',4)
    S.save()
  }
  S.ui.card('souvenir','KELSEY’S   /   HIGH STREET','The short course',
    '<p>On the back, in biro, a dotted line from Kelsey’s to Shades. Someone’s drawn in a drinks station halfway across the road.</p>'+
    '<p>Simon and Dan came in for a game of pool at six. They’re both twenty-two, both very drunk and both adamant this is going to be a county record.</p>'+
    '<p>“Front door to front door,” says Dan. “On foot. We need an independent adjudicator.” Simon hands you half a pencil.</p>',
    [['“I’ll time you.”',()=>choose('seconds')],['“Fewest steps wins.”',()=>choose('steps')],['Turn it back over']])
}
function result(){
  const v=shift(),seconds=v.mode==='seconds'
  const entry=seconds?v.elapsed.toFixed(1)+' seconds':Math.round(v.metres/.69)+' steps'
  S.ui.card('souvenir','SHADES   /   HIGH STREET',entry,
    '<p>Simon and Dan are in Shades. Two glasses of water and the shortest route map in Warwickshire lie between them.</p>'+
    (seconds?'<p>“Personal best,” says Dan. Simon looks up from his phone. “Mine says eight thousand seven hundred and sixty hours.”</p><p>“Si. You’ve left it going since Freshers’.”</p>':
      '<p>“He took twice that,” says Simon.</p><p>“You’re counting both feet,” Dan says, very quietly, as if Simon’s just told the room something terribly personal.</p>')+
    '<p>They slide the beer mat over for your signature.</p>',
    [['Ratify the record',()=>sign(false)],['Order a stewards’ enquiry',()=>sign(true)]])
}
function sign(enquiry){
  const v=shift()
  v.enquiry=enquiry;v.step=3;v.end=S.time
  S.say(enquiry?'Simon appeals on the grounds that the road was longer last year.':'A new county record.<br>Dan buys a frame one size too small.',6)
  S.save()
}
// Walk between the two actual doorways. Probe the length of the street for
// a free gap between parked cars, then wait on the pavement for traffic.
function point(leg,i,bias){
  const side=i?-.53:.53
  if(leg===0)return rooms.worldPoint(pub,side,-1)
  if(leg===3)return rooms.worldPoint(club,-side,-.51)
  const [from,to,k]=leg===1?[pub,club,1]:[club,pub,-1]
  const along=rooms.local(from,to).x*.5+k*(side+bias)
  return rooms.worldPoint(from,along,-2.84)
}
function body(o,p,dt=0,margin=.38){
  const [w,l]=cast.size(o.type),q=rooms.local(o,p)
  return Math.abs(q.x)<w*.5+margin&&Math.abs(q.z+dt*(o.speed||0))<l*.5+margin
}
function route(){
  const nearby=world.parked.filter(o=>o.parked&&world.dist(o,pub)<31)
  for(let bias of [0,1.5,-1.5,3,-3,5,-5,7,-7]){
    let blocked=false
    for(let i=0;i<2&&!blocked;i++)for(let j=0;j<3&&!blocked;j++){
      const a=point(j,i,bias),b=point(j+1,i,bias)
      for(let t=0;t<=1;t+=.025){
        const p={x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t}
        if(world.blocked(p.x,p.z,.28)||nearby.some(o=>body(o,p))){blocked=true;break}
      }
    }
    if(!blocked)return bias
  }
}
function position(v,i,t=v.progress){
  const a=point(v.leg,i,v.bias),b=point(v.leg+1,i,v.bias)
  return {x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z),yaw:atan2(b.x-a.x,a.z-b.z),length:world.dist(a,b)}
}
function busy(v){
  const length=position(v,0).length
  for(const c of [...cast.traffic,...bus.cars,...(S.car?[S.car]:[])]){
    if(world.dist(c,pub)>78)continue
    for(let t=0;t<(v.progress<.02?5.8:2.75);t+=.11){
      const next=v.progress+1.52*t/length
      if(next>1)break
      if(body(c,position(v,0,next),t,.58)||body(c,position(v,1,next),t,.58))return true
    }
  }
  return false
}
function update(dt){
  const v=shift()
  if(v?.step!==1||S.menu)return
  if(v.leg<0){
    if(S.room===pub)return
    v.bias=route()
    if(v.bias===undefined)return
    v.leg=0
  }
  v.elapsed+=dt
  v.waiting=pair.some(p=>cast.fallen(p))||v.leg===1&&busy(v)
  if(v.waiting)return
  const length=position(v,0).length
  const metres=min(1.52*dt,length*(1-v.progress))
  v.metres+=metres;v.progress+=metres/length
  if(v.progress>1-.0001){
    v.progress=0
    if(++v.leg===3){v.step=2;S.save()}
  }
}
function player(i,x,z,yaw,walking=false,phase=0){
  const t=S.time+i*3.73
  const y=S.room?.floor(x,z)??world.surface(x,z)
  G.push(x,y,z,yaw+.06*sin(1.65*t),0,.028*sin(2.1*t))
  cast.person({...pair[i],x:0,z:0,y:0,yaw:0,phase,speed:walking?1.52:0,social:true,rest:1},0)
  G.pop()
}
function table(a,p,drinks){
  const {cyl:C,box:B}=G
  G.push(p.x,.12,p.z,.12)
  C(0,.039,0,.483,.074,.483,0x121820,'metal')
  C(0,.445,0,.089,.868,.089,0x49444b,'metal')
  C(0,.915,0,.765,.062,.765,0x262127,'metal')
  C(0,.949,0,.749,.019,.749,a===pub?0x83502f:0x573346,'wood')
  if(drinks){
    B(0,.962,-.137,.159,.008,.159,0xffedc5)
    for(let i=0;i<6;i++)B(.009*i-.029,.967,-.096-i*.017,.005,.002,.01,0x243975)
    B(.125,.967,-.064,.012,.011,.154,0xeaa241,'wood',.19)
    for(const k of [-1,1]){
      const x=k*.174,z=.13*k-.008
      C(x,1.043,z,.081,.164,.081,0x90adbd,'darkglass')
      C(x,1.129,z,.081,.009,.081,0xe0dcbf,'metal')
      C(x,1.135,z,.069,.004,.069,0x27333c)
      C(x,.969,z,.084,.016,.084,0xccccca,'metal')
    }
  }
  G.pop()
}
for(const [a,p] of [[pub,mat],[club,landing]])a.blocks.push([p.x,p.z,.747,.747])
function walkers(){
  const v=shift()
  if(!S.menu&&!S.room&&v?.step===1&&v.leg>=0&&world.dist(S.focus(),pub)<84)
    return pair.map((p,i)=>({...p,...position(v,i)}))
}
function draw(){
  if(S.menu)return
  const v=shift()
  if(S.room===pub||S.room===club){
    const a=S.room,p=a===pub?mat:landing
    const visible=a===pub?origin()||v?.leg===-1:v?.step===2||v?.step===3&&S.time-v.end<16
    G.push(a.x,0,a.z,a.yaw)
    table(a,p,visible)
    if(visible){
      player(0,p.x-.54,p.z+.584,.541)
      player(1,p.x+.536,p.z+.533,-.72)
    }
    G.pop()
  }else walkers()?.forEach((p,i)=>player(i,p.x,p.z,p.yaw,!v.waiting,v.metres*PI/.69+i*2.7))
}
S.orders={key,paint,update,draw,walkers}
// Headless only. Use real E and F prompts, clock and card buttons, both choices.
if(S.test)S.orders.check=()=>{
  const checks=[]
  function verify(ok,text){
    if(!ok)throw Error('After hours check failed — '+text)
    checks.push(text)
  }
  const pose=(a,x,z,yaw,pitch=-.155)=>{
    Object.assign(S.p,rooms.worldPoint(a,x,z));S.yaw=S.p.yaw=a.yaw+yaw;S.pitch=pitch
    S.update(.016);S.render()
  }
  function walk(a,x,z){
    const to=rooms.worldPoint(a,x,z)
    S.keys.add('KeyW')
    for(let count=0;count<140&&world.dist(to,S.p)>.075;count++){
      S.yaw=atan2(to.x-S.p.x,S.p.z-to.z)
      S.update(1/60)
    }
    S.keys.clear()
    verify(world.dist(to,S.p)<.08,'walk to clue')
  }
  function hit(k){S.key({code:'Key'+k});S.keys.clear();S.update(.016);S.render()}
  function choose(i){document.querySelectorAll('#sheet .actions button')[i].click()}
  function enter(a){
    const gate=atlas.pois.find(p=>p.name===a.name)
    S.warp(gate,gate.yaw);S.update(.016);hit('E')
    verify(S.room===a,'Door '+a.name)
  }
  for(let mode=0;mode<2;mode++){
    delete S.jobs.orders
    enter(pub)
    S.hour=13;walk(pub,-1.41,2.9)
    verify(!prompt(),'daytime privacy')
    S.hour=21.5;S.update(.016)
    if(S.query.has('pubshot'))return pose(pub,-.68,2.3,PI+.9,-.15)
    const footprint=rooms.worldPoint(pub,mat.x,mat.z)
    verify(rooms.wall(pub,footprint.x,footprint.z,.25),'solid prop')
    verify(prompt(),'find first clue')
    const prev=[S.stage,S.goal,S.free]
    hit('F');verify(S.panel==='souvenir','inspect');choose(mode)
    verify(shift()?.leg===-1,'accept')
    walk(pub,0,1.32);hit('E')
    verify(!S.room&&shift().leg===0,'depart')
    if(S.query.has('streetshot')){
      for(let i=0;i<215;i++)S.update(1/60)
      S.first=true;S.yaw=atan2(club.x-S.p.x,S.p.z-club.z);S.render();return
    }
    for(let i=0;i<60*45&&shift().step===1;i++)S.update(1/60)
    verify(shift().step===2&&shift().elapsed>8,'crossing')
    if(S.query.has('save')){
      verify(S.save(),'save');S.jobs.orders={};S.load();verify(shift().step===2,'restore')
    }
    enter(club)
    if(S.query.has('clubshot'))return pose(club,-1.22,2.05,PI,-.16)
    walk(club,-1.7,3.82)
    verify(prompt(),'find second clue')
    hit('F');verify(S.panel==='souvenir'&&S.$('sheet').textContent.includes(mode?'steps':'seconds'),'result')
    choose(mode)
    verify(shift().step===3&&shift().enquiry===!!mode,'outcome')
    verify(!prompt(),'retire clue')
    verify(S.stage===prev[0]&&S.goal===prev[1]&&S.free===prev[2],'story intact')
  }
  S.warp(atlas.start)
  document.body.dataset.result=checks.join(' | ')
}

})()
