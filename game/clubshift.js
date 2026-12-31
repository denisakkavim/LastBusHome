// Leamington club nights. The seven-stamp window is 19:00–03:00.
// Queue, set times, backstage business and stage dressing are invented.
// The stepped arrival pattern follows life.js's street-side queues.
;(()=>{
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L,shadow:A}=G
const {PI,sin,cos,max,min,abs,hypot,atan2}=Math
const sides=[-1,1],ink=0x11141a,chalk=0xf7f4e7,tin=0xb9bac3,red=0xc33330,
  pink=0xff426e,blue=0x5bd4fd,amber=0xfbd866
const hour=()=>window.game?.hour??23
const live=()=>hour()>=19||hour()<3
const plan=()=>hour()<3?(hour()<2?'show':'last'):hour()<6?'clear':hour()<16?'coats':hour()<19?'check':hour()<20.25?'early':'show'
function attendance(){
  const h=hour()
  if(!live()||h>=19&&h<20.25)return 0
  if(h<3)return min(1,(3-h)*.86)
  return min(1,(h-20.25)/1.9)
}
function test(pulse,side){
  // A plug goes home, the microphone gets tapped twice. No song.
  pulse(615,89,.14,.063,'triangle',0,side)
  for(const delay of [.256,.526]){
    pulse(164,49,.225,.125,'sine',delay,side)
    pulse(570,1,.184,.127,'noise',delay+.006,side)
    pulse(128,46,.246,.031,'sine',delay+.09,-side)
  }
}
function venueSound(pulse){
  if(live()){
    pulse(65,34,.32,.115,'sine',.11,.39)
    pulse(190,54,.22,.09,'noise',.119,.42)
    return
  }
  if(plan()==='check')return test(pulse,-.43)
  if(plan()==='clear'){
    // Squeegee, then a stack of reusable cups.
    pulse(508,1,1.186,.117,'noise',.01,-.4,.256)
    for(const t of [1.24,1.32,1.57])pulse(863,613,.091,.042,'triangle',t,.41)
  }else{
    // A hanger scrapes along the rail and knocks its neighbour.
    pulse(2220,1,.533,.067,'noise',0,.41,.143)
    for(const t of [.562,.649])pulse(1642,1327,.163,.018,'sine',t,.48)
  }
}
function cloakroom(y,plaque){
  T(-3.678,y,.572,PI)
  for(const side of sides){
    C(1.124*side,.925,0,.041,1.836,.041,tin,'metal')
    B(1.124*side,.097,0,.069,.068,.695,tin,'metal')
    for(const end of sides)C(1.124*side,.045,end*.261,.097,.056,.097,ink,'metal',0,PI/2)
  }
  B(0,1.824,0,2.288,.04,.045,tin,'metal')
  for(let i=0;i<9;i++){
    T(-.92+.229*i,0,0,-1.24+.09*sin(i*3))
    B(0,1.787,0,.018,.153,.02,tin,'metal')
    const c=[0x23324a,0x2f455b,0x18576b,0x182441,0x3e454a][i%5]
    G.outerwear(0,1.342,0,1.015,1.347+.176*sin(i),1.016,c,'cloth')
    for(const s of sides){
      B(.154*s,1.651,0,.341,.031,.042,tin,'metal',0,0,-.282*s)
      E(.221*s,1.306,-.009,.14,.71,.183,c,'cloth',0,.081,.144*s)
    }
    P()
    const h=i===3?.086:0
    T(-.922+.229*i,1.568-h,-.376,.149*sin(3.149*i+1),-.084,.121*cos(i))
    C(0,.110,0,.009,.168+h,.011,chalk,'metal')
    B(0,0,0,.156,.162,.008,chalk)
    B(0,.046,-.007,.145,.012,.011,red)
    L(0,-.017,-.008,.146,.076,String(65+i),chalk,ink)
    P()
  }
  plaque(.013,2.097,.409,2.031,.333,'LOST PROPERTY',ink,chalk)
  P()
}
function trolley(x,y,z){
  T(x,y,z,.314);A(0,.011,0,1.36,.93)
  B(0,.488,0,1.059,.698,.676,0x223348,'metal')
  for(const s of sides){
    for(const p of sides){
      C(.43*s,.089,.25*p,.175,.097,.175,ink,'metal',0,PI/2)
      B(.514*s,.496,.334*p,.044,.693,.036,tin,'metal')
    }
    for(const h of [.17,.67,.805]){
      B(0,h,.342*s,1.065,.039,.022,tin,'metal')
      B(.523*s,h,0,.027,.039,.701,tin,'metal')
    }
    B(.374*s,.652,-.365,.097,.128,.026,tin,'metal')
    B(.374*s,.677,-.389,.053,.071,.021,ink)
  }
  L(0,.441,-.341,.593,.168,'FOH  •  02',ink,chalk)
  for(let j=0;j<4;j++){
    B(-.175,.903+j*.111,.137,.511,.101,.279,ink)
    B(-.175,.912+j*.111,-.004,.457,.028,.029,j%2?red:tin)
  }
  C(.243,.977,-.061,.148,.248,.146,0xce985a)
  C(.243,1.101,-.061,.175,.031,.174,chalk)
  P()
}
// Flight cases or dancers can be introduced while Jo is already in the
// room. Skip an occupied spot until a later call. Drawing, collision, and
// the minimap share this exact list, including when the clock is advanced.
function roster(a,castList){
  let furniture=a.solids
  let last=-1,inside=false,actors=[],solids=[]
  function sync(){
    const h=Math.floor(hour()*60),here=window.game?.room===a
    if(h===last&&here===inside)return
    last=h;inside=here
    const p=here?rooms.local(a,game.p):null
    const count=attendance()
    actors=[];solids=furniture.slice()
    for(const obj of castList){
      if(!obj.due(count))continue
      if(p&&abs(obj.x-p.x)<obj.w+.31&&abs(obj.z-p.z)<obj.d+.31)continue
      actors.push(obj);solids.push(obj)
    }
  }
  Object.defineProperty(a,'solids',{
    configurable:true,
    get(){sync();return solids},
    set(next){furniture=next;last=-1}
  })
  a.onShift=()=>{sync();return actors}
}
// An interpretation of the height wall by the entrance to Smack.
// The numbers refer to physical feet, with the line bowed for the photo.
function wall(y){
  T(4.23,y,.126,PI)
  B(0,1.52,0,5.58,3.033,.12,0xe9ebeb)
  for(const s of sides)B(2.757*s,1.537,-.086,.043,3.08,.07,chalk,'lit')
  for(let j=0;j<2;j++)B(0,.046+2.956*j,-.085,5.552,.063,.07,chalk,'lit')
  for(let i=0;i<13;i++){
    const h=.3048*(2+i*.5),bold=i%2===0
    for(let k=0;k<28;k++){
      const wave=n=>.108*sin(.225*n+.56*i)-.074*cos(.522*n-.113*i)
      const u=wave(k),v=wave(k+1)
      B(-2.309+(k+.5)*.165,h+(u+v)*.5,-.071,hypot(.165,v-u)+.002,bold?.032:.012,.012,ink,'plain',0,0,atan2(v-u,.165))
    }
    if(bold)for(const s of sides)L(2.49*s,h,-.078,.282,.159,(2+i*.5)+'′',0xe9ebeb,ink)
  }
  L(0,2.76,-.095,1.762,.24,'S M A C K',ink,chalk)
  for(const mark of [-.716,0,.716])for(const foot of [-1,1]){
    B(mark+foot*.105,.006,-.533,.165,.011,.034,amber,'metal')
  }
  P()
}
function chandelier(x,y,z,active){
  T(x,y,z)
  C(0,.311,0,.041,.596,.042,tin,'metal')
  for(let j=0;j<16;j++){
    const angle=j*PI/8
    T(0,0,0,angle)
    B(0,.046,-.659,.283,.036,.045,tin,'metal')
    const h=j%2?.34:.462
    C(0,-h/2,-.66,.064,h,.062,active?j%2?pink:blue:tin,active?'lit':'metal')
    E(0,-h-.018,-.66,.094,.128,.094,chalk,active?'lit':'glass')
    C(0,-.312,-.329,.069,.575,.067,active?chalk:tin,active?'lit':'metal')
    P()
  }
  P()
}
function person(x,y,z,role,yaw,t,party){
  cast.person({x,y,z,role,seed:role==='Immy'?24:31,player:role==='Jo',
    yaw,speed:party?.195:0,phase:t*6.2,rest:party?1:0,social:!!party},0)
}
function booth(y){
  const S=game,a=S.room
  const cam=preview=>{
    const ratio=innerWidth/innerHeight
    const lens=max(.629,(preview?1.515:1.064)/ratio)
    // A straight track keeps the rails level across the preview. Shift the
    // lens sideways for the caption, then centre for the actual print.
    const x=preview?min(6.851,4.23+.877*ratio*lens):4.23
    S.portrait={...rooms.worldPoint(a,x,3.023),y:y+1.31,yaw:a.yaw,pitch:-.032,fov:2*Math.atan(lens),heightWall:true}
  }
  cam(true)
  S.ui.card('chapter','Tavistock Street   /   Smack',live()?'Six foot two':'Self timer',
    live()?'<p>“Six foot two,” says Dev.</p><p>Immy checks the wall. “Five eleven.” She moves him two steps to the left. “All right. Six foot two.”</p>':
      '<p>It’s the first time you’ve seen this wall without a queue in front of it. The timer gives you ten seconds to find the one bit of floor that doesn’t stick.</p><p>Immy and Dev will be here from seven.</p>',
    [['Keep a print',()=>{
      cam(false)
      try{S.darkroom.booth('Smack  ·  '+(live()?'The three of us':'Tavistock Street'))}
      finally{S.portrait=null}
    }],['Leave it']])
  S.render()
}
rooms.clubShift=(neon,y,Y,blocks,crowd,moving,dancer,plaque,dance,switchCue)=>{
  let until=-1,room
  const running=()=>live()||(window.game?.time??0)<until
  function tryRig(i){
    if(!neon)switchCue(i)
    until=game.time+16
    test(game.audio.pulse,.04)
    game.say(!neon?'Downstairs  ·  '+['Lagoon','Cherry','Ultraviolet'][i]:live()?'The arches come up':'Microphones on  ·  16 seconds',3)
  }
  const castList=[]
  function actor(x,z,w,d,due,draw){castList.push({x,z,w:w*.5,d:d*.5,yaw:0,due,draw})}
  let index=0
  for(const pose of [...moving,...crowd]){
    const [x,height,z,bearing,seed]=pose
    const order=(.45+(index++*13)%30)/30
    actor(x,z,.37,.36,n=>n>=order,t=>dancer(x,height,z,bearing,seed,t*(.95+.027*(seed%4))))
  }
  actor(-2.68,6.175,1.212,1.006,()=>!live(),()=>trolley(-2.68,y,6.175))
  actor(-3.52,7.44,.464,.462,()=>!live(),t=>cast.person({x:-3.52,y,z:7.44,seed:121,yaw:.616+.221*sin(t),staff:true,rest:1,social:true},0))
  if(neon)blocks.push([-3.678,.572,2.372,.727])
  else{
    for(const s of sides)actor(4.23+s*.734,1.17,.46,.421,live,t=>{
      if(!window.game?.portrait?.heightWall)person(4.23+s*.734,y,1.17,s>0?'Immy':'Dev',-s*1.97+.167*sin(t*1.1+s),t+s,true)
    })
  }
  const spots=neon?[
    {x:-3.55,z:1.591,title:'Lost property',text:'An immaculate navy coat. The ticket on the hanger is 68. There’s a damp little square of paper in the pocket that says 89.',
      actions:[['Try it upside down',()=>{game.say('“That’s the one. Try the pocket again when it’s dry.”',4)}],['Leave it on the rail']]},
    {x:4.583,z:10.532,title:'Request slip',
      get text(){return live()?'A receipt from the church stop. On the back, “Play the one we danced to in Freshers.” The DJ turns it over, looking for a year.':'Two taps on the microphone. The engineer points at the chandeliers. “Tell me when the outside row’s on.”'},
      get actions(){return live()?[['Leave the slip']]:[['Test the rig',()=>tryRig(0)],['Leave it']]}},
    {x:0,z:27.167,title:'The last coat',text:'The cloakroom ticket is stapled to a library slip. Your book is overdue. Your coat is still here.'}
  ]:[
    {x:4.23,z:2.09,title:'The height wall',radius:2.175,visibleRadius:13,
      get text(){return live()?'Immy’s holding the mic above her head. Dev is measuring his hair. “Has that line moved since Tuesday?”':'The wall by the door is a little wavy even in daylight. There’s tape on the floor where your heels go.'},
      actions:[['Stand for a photo',()=>booth(y)],['Keep walking']]},
    {x:3.659,z:11.154,title:'Switch the LEDs',text:'Three light cues on a strip of white tape. The engineer presses the headset tighter to one ear.',
      actions:['Lagoon','Cherry','Ultraviolet'].map((s,i)=>[s,()=>tryRig(i)])},
    {x:0,z:27.167,title:'Low ceiling',text:'A hoop earring, distilled water and a strip of plasters on the shelf. “If you find the other one, put it in the till.”'}
  ]
  const sound=()=>live()?(attendance()>.11?'club':'pub'):'quiet'
  function prepare(){
    room=this
    if(!this.onShift)roster(this,castList)
    Object.defineProperty(this,'sound',{configurable:true,get:sound})
    const pin=atlas.pois.find(p=>p.name===this.name)
    if(pin)pin.entryNote=()=>live()?null:plan()==='clear'?'The last people in the queue are waiting for a taxi. The lights are back up inside.':plan()==='check'?'The doors are open for a soundcheck. They could do with another pair of ears.':
      neon?'Lost property is on a rail by the front door. A whole forest of navy coats.':'For once there’s no queue by the height wall. The photographer’s left the timer on.'
  }
  const lights=[[-2.74,y+2.85,6.1,-2.945],[3.734,y+3.181,11.62,-3.537],[-3.257,Y+3.066,23,-3.587],[0,Y+2.775,28.44,-3.09]]
  const zones=[{x:0,z:24.792,r:8.219,name:neon?'Neon upstairs':'Smack · LED room',get sound(){return sound()}}]
  function lighting(){
    const on=running(),lamps=room.lamps.map(([x,h,z,v])=>[x,h,z,on?v:1.819])
    const add=(x,h,z,n)=>{const p=rooms.worldPoint(room,x,z);lamps.push([p.x,h,p.z,n])}
    add(neon?-3.5:4.23,y+2.98,2.143,window.game?.portrait?.heightWall?1.267:.809)
    if(!on){
      add(0,y+3.299,8.793,2.612)
      add(0,Y+2.734,24.561,2.311)
      add(0,y+3.55,13.124,1.437)
    }
    return lamps
  }
  const lampHeight=z=>z<15?y+3.371:Y+(neon?3.108:2.809)
  function fit(){
    if(neon){
      cloakroom(y,plaque)
      for(const s of sides)B(2.651*s,y+3.684,7.801,.068,.067,3.206,tin,'metal')
    }
    else wall(y)
    for(let s of sides)for(let z of [5.96,10.79,21.62,26.86]){
      const h=lampHeight(z),reach=(z>15&&!neon?Y+3:6.421)-h
      for(let u of sides)C(s*2.975+u*.708,h+reach*.5,z,.021,reach,.023,tin,'metal')
      B(s*2.975,h,z,1.712,.081,.303,0x484757,'metal')
    }
  }
  function animate(t){
    const on=running()
    for(const o of room.onShift())o.draw(t)
    if(window.game?.portrait?.heightWall&&!neon){
      person(4.23,y,.719,'Jo',PI-.034,t,false)
      if(live()){
        person(3.529,y,.745,'Dev',PI-.136,t,false)
        person(4.957,y,.747,'Immy',PI+.163,t,false)
      }
    }
    if(neon)for(const x of [-2.651,2.651])chandelier(x,y+3.065,8.077,on)
    if(on)dance(t,neon,y,Y)
    else{
      if(neon){
        T(1.322,y+3.348,9.516)
        C(0,1.605,0,.034,3.21,.034,tin,'metal')
        E(0,0,0,.874,.874,.874,0x6b707a,'metal')
        for(let i=0;i<12;i++)for(const s of sides){
          const a=i*PI/6
          B(.421*sin(a),.126*s,-.421*cos(a),.191,.193,.041,i%3?0x9b9faf:tin,'metal',a)
        }
        P()
      }
      for(let s of sides)for(let z of [5.96,10.79,21.62,26.86])B(s*2.975,lampHeight(z)-.059,z,1.622,.036,.218,chalk,'lit')
    }
    const status={clear:'LAST COATS',coats:'LOST PROPERTY',check:'SOUND CHECK',early:'DOORS OPEN',show:neon?'F R I D A Y':'Q   J U M P',last:'LAST ORDERS'}
    plaque(-4.224,y+2.457,14.696,2.223,.329,status[plan()],ink,on?amber:chalk)
    for(const [x,h,z,yaw,n] of [[-6.516,y,6.926,PI/2,522],[-6.516,Y,25.101,PI/2,517],
       [6.831,y,11.68,-PI/2,627],[0,Y,30.542,0,488]]){
      if(!live()&&(z>15||n===627&&plan()!=='check'))continue
      cast.person({x,y:h,z,yaw,seed:n,rest:1,social:true,staff:true},1)
    }
  }
  return {animate,fit,prepare,lighting,lights,spots,zones,venueSound}
}
})()
