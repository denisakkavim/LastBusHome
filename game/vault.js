// Local journey files. Nothing from a file is interpreted as code, a path,
// an option, or markup. Older positions use the ordinary Continue recovery.
;(()=>{
'use strict'
const S=game,store=S.journeyStore,limit=1024*1024
const format='Mill Weir Studio / Last Bus Home',version=1
const range=(lo,hi)=>x=>Number.isFinite(x)&&x>=lo&&x<=hi
const int=(lo,hi)=>x=>Number.isSafeInteger(x)&&x>=lo&&x<=hi
const one=(...values)=>v=>values.includes(v)
const bool=v=>typeof v==='boolean',bit=one(0,1)
const count=int(0,1e9),elapsed=range(0,1e9),small=int(0,2),phase=int(0,3)
const either=one(1,2),unit=range(0,1),angle=range(-1e7,1e7)
const nil=test=>v=>v===null||test(v)
const list=(test,size=512)=>v=>Array.isArray(v)&&v.length<=size&&v.every(test)
const set=(test,size)=>v=>list(test,size)(v)&&new Set(v).size===v.length
const text=v=>typeof v==='string'&&v.length>0&&v.length<256&&!/[<>\x00-\x1f\x7f]/.test(v)
const names=set(text)
const check=(schema,condition)=>v=>schema(v)&&condition(v)
// Only own, known properties are allowed, including on nested records.
// Required fields come first and optional fields second.
function fields(required,optional={}){
  const tests={...required,...optional}
  return obj=>obj!==null&&typeof obj==='object'&&!Array.isArray(obj)&&
    Object.keys(required).every(k=>Object.hasOwn(obj,k))&&
    Object.keys(obj).every(k=>Object.hasOwn(tests,k)&&tests[k](obj[k]))
}
const item=fields({index:small,paid:int(55,315)})
const lettingChoice=one('shift','dusk','split','rebel')
const single=fields({from:int(0,63),to:int(0,63),at:int(0,1439)})
function validSingles(v){
  return v.length===4&&v.every((s,i)=>{
    if(!s)return true
    const limit=atlas.lines.find(r=>r.name===(i===0||i===3?'U1':'11')).stops.length
    return s.from<limit&&s.to<limit&&(i<2?s.from<s.to:s.from>s.to)
  })
}
const activities={
  // If adding a persistent activity, describe its small serialisable state here.
  pay:v=>count(v)&&v%9===0,run:one(null,'Victoria Park','Lakeside','Pool Meadow'),left:range(-1,210),
  stamps:set(v=>S.story.afterDark.includes(v)),teas:names,campus:names,cabStop:text,
  chalk:phase,lucky:bool,poolWins:count,poolLevel:small,poolBest:list(nil(int(1,100)),3),
  dips:count,rail:count,litCandle:bool,castlePostcard:bool,handshake:bool,ms02:bool,
  gridEdit:small,kasbahBurger:either,rotunda:phase,canal:phase,coventryPhoto:phase,
  clive:int(0,5),colly:int(0,5),publicRooms:set(small,3),foley:set(small,3),
  kenilworth:set(one('Echo','Spoon','Water'),3),
  jet:check(fields({bits:int(0,7)},{ending:int(1,3)}),j=>!j.ending||j.bits===7),
  house:check(fields({plates:count,saved:count,recipes:int(0,7)},
    {food:phase,ready:bool,side:bit,last:bool,teas:count,takeaway:int(1,4)}),
    j=>j.saved<=j.plates&&(!j.ready||j.food>0&&bit(j.side))),
  letting:check(fields({scene:phase,attempts:count,route:one(null,'four','two'),choice:nil(lettingChoice),
    result:v=>v===null||v==='late'||lettingChoice(v)},{end:elapsed}),
    j=>j.scene?j.result===null&&elapsed(j.end)&&(j.scene<2||j.route)&&(j.scene<3||j.choice):j.result),
  supper:check(fields({pizza:count,chips:count,perfect:count},
    {packet:phase,shared:int(1,3),cartons:nil(list(small,2))}),j=>j.perfect<=j.chips),
  orders:check(fields({step:int(1,3),mode:one('seconds','steps'),leg:int(-1,3),progress:unit,elapsed,metres:elapsed},
    {bias:one(0,1.5,-1.5,3,-3,5,-5,7,-7),waiting:bool,enquiry:bool,end:elapsed}),
    j=>(j.leg<0||Number.isFinite(j.bias))&&(j.step===1?j.leg<3:j.leg===3)&&(j.step<3||elapsed(j.end))),
  sherbourne:fields({message:one('call','voice'),kept:one('tea','charger')}),
  ducks:fields({played:count,best:int(0,5)}),
  twoCups:fields({order:one('hot chocolate','tea')},{take:one('mug','bus')}),
  kitty:fields({round:count,change:count,best:list(nil(int(1,600)),3),
    cart:fields({},{veg:item,dry:item,chill:item})},{tracking:bool,answer:either,mugs:bool}),
  postscript:fields({source:small,start:range(0,30),keys:bool,sent:bool}),
  nightlight:fields({drink:one('tea','coffee'),step:int(1,3)},{recorded:bool}),
  deck:check(list(int(0,100),4),v=>v.length===4),
  singles:check(list(nil(single),4),validSingles),
  pixoLog:check(fields({miles:elapsed,zero:elapsed,fitted:bool}),o=>o.zero<=o.miles),
  flyloft:phase,priors:phase,aardvark:int(0,9),
  arden:fields({},{order:bool,amended:bool,tea:bool,alarm:one('06.53')}),relief:phase,
  aisle:fields({},{one:bit,two:bit}),
  vialli:check(fields({orders:count,shared:count},{ticket:small,ready:elapsed,box:small}),
    j=>j.shared<=j.orders&&('ticket' in j)===('ready' in j)&&(!('box' in j)||!('ticket' in j))),
  rootes:one(0,1,2,3,4,5,6,7,15,31,47),letterHome:small,imcFit:small,labTrace:small,
  waveStart:elapsed,waveFreeze:bool,mtcStory:either,idlWave:one(0,20,30),idlWhen:elapsed,
  idlPass:bool,ammcLevel:either,ammcStart:elapsed,mecAcross:bool,pixoClip:int(0,4),iinmScale:int(1,3),gibbetCup:either,tocilPrint:either
}
const jobs=check(fields({},activities),j=>(!j.singles||j.deck&&j.singles.every((s,i)=>!s||j.deck[i]>0))&&(!j.pixoLog?.fitted||j.pixoClip===4)&&(!j.house?.takeaway||j.pay>=9)&&(!j.run||j.left>0&&atlas.pois.some(p=>p.name===j.run)))

const east=range(-1950,2600),south=range(-6740,900)
const point=fields({x:east,z:south,yaw:angle})
const ref=nil(check(fields({kind:one('place','car','point','stop','street'),x:range(-1e5,1e5),z:range(-1e5,1e5)},
  {name:text}),q=>q.kind==='car'||q.name))
const bay=s=>text(s)&&/^(pixo|hatch|taxi|estate|van)\/\d+\/-?\d+\.\d{3}\/-?\d+\.\d{3}$/.test(s)
const move=m=>Array.isArray(m)&&m.length===7&&count(m[0])&&east(m[2])&&south(m[3])&&angle(m[4])&&
  int(1,1e9)(m[5])&&bay(m[6])&&m[1]===m[6].split('/')[0]
const choices=fields({},{mop:bit,copy:bit,rent:bit,title:bit,ticket:bit,ending:bit})
const position=check(fields({x:range(-19,3),z:range(-14,14),yaw:angle}),
  p=>Math.abs(p.x)<=2.18&&Math.abs(p.z)<=13.84||p.x>=-18.04&&p.x<=0&&Math.abs(p.z-12.79)<=1.01)
const journey=check(fields({
  p:point,first:bool,free:bool,hour:range(0,24),time:elapsed,autoRain:bool,rain:unit,
  stage:int(0,9),choices,discovered:names,jobs,miles:elapsed,car:int(-1,1e6),
  moves:list(move,4096),goalRef:ref,busGoalRef:ref
},{
  rainTarget:unit,recorded:bool,mix:set(int(0,7),3),visits:names,finds:set(text,4096),
  deck:position,bay:nil(bay),engine:nil(fields({running:bool,crank:range(0,1.12),fail:bool,lights:small})),
  goal:text,recovered:bool,driverView:bool
}),j=>j.hour<24&&
  S.story.story.every((scene,i)=>!scene.key||(i<j.stage)===Object.hasOwn(j.choices,scene.key))&&
  (!j.mix||j.mix.every(i=>i<j.stage&&S.story.story[i]?.clip))&&
  new Set(j.moves.map(m=>m[6])).size===j.moves.length&&
  (j.car<0?!j.bay:!j.deck&&j.engine&&j.moves.some(m=>m[0]===j.car&&m[6]===j.bay)))
const envelope=fields({format:one(format),version:one(version),journey})
const invalid='Choose a Last Bus Home journey file from a compatible edition. Your journey is unchanged.'
const tooBig='Choose a journey file no larger than 1 MB.'
const utf8=s=>new TextEncoder().encode(s).length
function read(s){
  if(typeof s!=='string'||s.length>limit||utf8(s)>limit)throw Error(tooBig)
  let parsed
  try{parsed=JSON.parse(s)}catch{}
  if(!envelope(parsed))throw Error(invalid)
  const data=store.prepare(parsed.journey)
  if(!data)throw Error('There is no clear pavement near this saved position. Your journey is unchanged.')
  return data
}
function encode(data){
  // Keep sound, controls and graphics on the device. The album is separate.
  const {volume,detail,limit:cap,sensitivity,adaptive,...journey}=data
  const s=JSON.stringify({format,version,journey})
  read(s)
  return s
}
const webkit=window.webkit?.messageHandlers?.journeyFile
const filename='Last Bus Home - Journey.json'
function saveFile(s){
  if(webkit)return webkit.postMessage({operation:'export',data:s})
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([s],{type:'application/json'}))
  link.download=filename
  document.body.append(link)
  try{link.click();return {status:'requested'}}
  finally{link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
}
function chooseFile(){
  if(webkit)return webkit.postMessage({operation:'import'})
  return new Promise((resolve,reject)=>{
    const picker=document.createElement('input')
    picker.type='file';picker.accept='.json,application/json'
    picker.oncancel=()=>resolve({status:'cancel'})
    picker.onchange=async()=>{
      const f=picker.files?.[0]
      if(!f)return resolve({status:'cancel'})
      if(f.size>limit)return resolve({status:'large'})
      try{resolve({status:'ok',data:await f.text()})}catch(e){reject(e)}
    }
    picker.click()
  })
}
const summary=j=>[
  S.area(j.p),Math.floor(j.hour)+'.'+String(Math.floor(j.hour*60)%60).padStart(2,'0'),
  (j.free?'Free roam · ':'')+(j.stage===9?'After the broadcast':'Chapter '+(j.stage+1)),
  ...(j.recovered?['Resumes nearby on foot']:[])
].join(' · ')

let token=0
function open(back,menu){
  // The title and pause screen share the same actions, with their own
  // keyboard controls. Releasing Escape before a read finishes is safe.
  function show(title,message,items){
    token++
    if(menu)menu(items.map(([label,action,description])=>[label,title+'   /   '+(description||message),action]))
    else S.ui.card('vault','Settings   /   Journey files',title,'<p>'+message+'</p>',items)
  }
  function notice(title,text){show(title,text,[['Back',home]])}
  function home(){
    if(S.episode)return show('Back to 2018','Finish this walk before moving your journey.',[['Back',back]])
    const now=store.current(),prev=store.previous()
    const rows=[]
    if(now)rows.push(['Export journey',send,summary(now)+' · Photos and settings stay here.'])
    rows.push(['Import journey',receive,'Choose a local JSON file to review before accepting.'])
    if(prev)rows.push(['Recover previous',()=>review(prev),'Review the journey from before your last import.'])
    rows.push(['Back',back,'Return to settings.'])
    show('Journey files','Take your story, field book, cars and activities with you. Your pictures and settings stay here.',rows)
  }
  function review(prev,incoming){
    let data
    try{data=read(prev?encode(prev):incoming)}
    catch(e){notice('File unavailable',e.message);return}
    const before=store.current()
    const title=prev?'Recover previous?':before?'Replace journey?':'Load journey?'
    const desc=summary(data)+(before?' · Current progress kept as one backup.':' · Choose Continue after loading.')
    const apply=()=>{
      if(!store.replace(data))return notice('Couldn’t import','Your journey is unchanged. Check space and local storage permissions.')
      location.reload()
    }
    show(title,desc,[['Cancel',home],[prev?'Recover and reload':'Import and reload',apply]])
  }
  async function request(action){
    show('Journey files','Choose a file or cancel to return.',[['Back',home]])
    const active=token
    let result
    try{result=await action()}catch{}
    if(active!==token||!menu&&S.panel!=='vault')return
    if(!result)return notice('File unavailable','Check the folder and file permissions. Your journey is unchanged.')
    if(result.status==='cancel')return home()
    if(result.status==='large')return notice('File too large',tooBig)
    if(result.status==='requested')return notice('Export requested','Check your browser downloads for '+filename+'.')
    if(result.status==='ok'&&typeof result.data==='string')return review(null,result.data)
    if(result.status==='ok')return notice('Journey exported','Your local copy is unchanged. Use Import journey on the other device.')
    notice('File unavailable','The file could not be read or written. Your journey is unchanged.')
  }
  function send(){
    let s
    try{s=encode(store.current())}
    catch(e){return notice('Couldn’t export',e.message===tooBig?tooBig:'This journey cannot be transferred by this edition. Your local save is unchanged.')}
    request(()=>saveFile(s))
  }
  function receive(){request(chooseFile)}
  home()
}
S.vault={open,cancel(){token++}}
if(S.test)S.vault.check={read,encode,activities:Object.keys(activities)}
})()
