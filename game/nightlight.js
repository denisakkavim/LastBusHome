// NightLight at the church door. The game repeats a Friday shift every
// night. The cabin and this little walk are interpretations. NIGHTLIGHT.md.
;(()=>{
'use strict'
const S=game,{PI,sin,cos,hypot,abs}=Math
const {box:B,sign:L,cyl:C,ball:E,push:T,pop:P}=G,Q=PI/2,both=[-1,1]
const church=rooms.gates.find(o=>o.name==='All Saints Church')
const station=(x,z)=>({...rooms.worldPoint(church,x,z),yaw:church.yaw})
const hatch=station(6.073,-2.64), spring=station(-8.73,-3.57),table=station(8.73,-7.42)
const blue=0x204263,teal=0x255764,cream=0xf0e5cd,warm=0xffde9a,ink=0x242938,
  metal=0xabaca9,wood=0x9b633d,ochre=0xcb8e45,leaf=0x537646,clay=0x8d4937
const dark=()=>S.hour>=22||S.hour<2
const cup=()=>S.jobs.nightlight
const evidence='A stone well house stood here in 1803. Anyone taking the spa water inside had to pay. The water dispensed outside was free.'
function location(){
  if(S.room||S.episode||S.menu||S.panel||S.photo||S.focus()!==S.p||S.nearDoor||S.take||S.story.here())return
  if(abs(S.p.x-church.x)>13||abs(S.p.z-church.z)>16)return
  if(world.dist(S.p,spring)<3.76)return 'spring'
  const p=rooms.local(hatch,S.p)
  if(abs(p.x)<2.36&&p.z<-.91&&p.z> -4.43)return 'counter'
}
function paint(){
  const at=location()
  if(!at)return
  const action=at==='spring'?'Read the old well marker':dark()?'NightLight   ·   Free hot drinks':'Read the note on the hatch'
  S.$('prompt').innerHTML='<b>F</b> '+action
}
function key(e){
  if(e.code!=='KeyF')return false
  const at=location()
  if(!at)return false
  if(!e.repeat){
    S.audio?.unlock()
    if(at==='spring')marker()
    else visit()
  }
  return true
}
function page(place,heading,lines,actions){
  S.ui.card('souvenir','ALL SAINTS    /    '+place,heading,lines.map(t=>'<p>'+t+'</p>').join(''),actions)
}
function pour(){
  const tone=S.audio?.pulse
  if(!tone)return
  tone(624,490,.094,.034,'triangle')
  tone(690,1840,.718,.081,'noise',.044)
  tone(104,149,.53,.029,'sine',.092)
  tone(1324,1138,.065,.046,'sine',.807)
}
function listen(){
  // A paper cup flexing, a breath through the rim, a few specks of rain.
  const tone=S.audio?.pulse
  if(!tone)return
  tone(337,211,.113,.129,'noise')
  tone(405,144,.084,.058,'triangle',.026)
  tone(271,537,.711,.05,'noise',.306)
  for(let j=0;j<5;j++)tone(514+81*j,242+32*j,.061,.053,'sine',.803+j*.219,.34*sin(j))
}
function accept(drink){
  S.jobs.nightlight={drink,step:1}
  S.save();pour()
  S.say('Walk past the church door to the blue sculpture. Read the marker with F.',7)
}
function visit(){
  const c=cup()
  if(!dark()){
    const actions=S.jobs.run?[['Keep walking']]:[['Wait for the urn to boil',()=>{S.hour=22.01;S.update(.001);S.render();visit()}],['Keep walking']]
    return page('NIGHTLIGHT','Back at ten',['A strip of masking tape on the hatch. “Free hot drinks. Fridays, ten till two.”','Underneath, in different handwriting. “Whoever’s got the little blue milk jug, could we have it back please?”'],actions)
  }
  if(c?.step===1)return page('NIGHTLIGHT','An armful of cups',[
    '“Through there.” The volunteer points past the church door. “The blue steel thing. Looks a bit like someone’s been at a paper clip on a very long phone call.”'
  ],[['Look for the old well']])
  if(c?.step===2)return page('NIGHTLIGHT','Keep the change',[
    '“I’ve worked it out,” you say. “I owe you absolutely nothing.”',
    '“Correct.” She slides a biscuit across the counter. “Just as well. We’ve got no change.”',
    c.recorded?'“Get your sound?” You take your headphones off and offer them to her.':'You finish your '+c.drink+' together, watching a minicab make an improbable turn.'
  ],[[c.recorded?'Play it back':'Stay for the last biscuit',()=>{
    c.step=3;S.save();if(c.recorded)listen()
    S.say(c.recorded?'“Funny. It sounds like the sea.”':'She puts the kettle on again, just in case.',5)
  }]])
  if(c?.step===3)return page('NIGHTLIGHT','The usual',[
    'You get half a wave from one side of the hatch. By the time you reach the other end there’s a '+c.drink+' sitting on it. “How’s the radio?”'
  ],[...(c.recorded?[['Listen to the paper cup',listen]]:[]),['Take one for the walk',pour]])
  page('NIGHTLIGHT','Two hundred years on',[
    'The urn swallows the last of the tap water with a loud, satisfied gulp. A volunteer in a fleece peels a paper cup off the stack.',
    '“How much?” you ask.',
    '“Same as they charged for the water out here in 1803.” She points past the church door at a twist of blue steel. “Go and have a look if you don’t believe me.”'
  ],[['Tea, please',()=>accept('tea')],['A coffee would be lovely',()=>accept('coffee')],['Just passing']])
}
function marker(){
  const c=cup()
  if(c?.step===1){
    const finish=recorded=>{
      Object.assign(c,{step:2,recorded});S.save()
      if(recorded)listen()
      S.say('Take the answer back to the NightLight hatch after ten.',6)
    }
    return page('LORD AYLESFORD’S WELL','The outside price',[
      evidence,
      ...(S.jobs.vialli?.shared?['You send Dev a photo of your '+c.drink+'. He sends it straight back with a line drawn halfway down the cup. “Same arrangement as the chips?”']:[]),
      'You hold the cup to your ear. Through the cardboard, the traffic on Victoria Terrace sounds an awfully long way away.'
    ],[['Put the microphone in the empty cup',()=>finish(true)],['Keep this one to yourself',()=>finish(false)]])
  }
  page('LORD AYLESFORD’S WELL','Taking the waters',[
    evidence,'You can still get a free drink by the church door on a Friday night. They put the urn on at ten.'
  ],[...(c?.recorded?[['Play the sound of the cup',listen]]:[]),['Back to the street']])
}
let lastPour=-9
function update(){
  if(!dark()||S.room||S.menu||S.time-lastPour<19||world.dist(S.p,hatch)>3.67||S.focus()!==S.p)return
  lastPour=S.time
  S.audio?.pulse(1769,541,.378,.028,'noise')
}
// Aylesford's Well. Original trefoil strip and plinth. The real blue steel
// landmark dates from the 2000s. Register the sweep before renderer startup.
function well(lod){
  const {PI,sin,cos,hypot}=Math
  const line=t=>[.57*(sin(t)+1.9*sin(2*t)),1.59+1.195*sin(3*t),.57*(cos(t)-1.9*cos(2*t))]
  if(lod<0){
    // Follow a tilted rectangular section round a single closed path.
    // Bevels catch the light. Normals continue smoothly around each bend.
    const mesh=[],steps=96
    const ring=i=>{
      const a=i*PI*2/steps,center=line(a),angle=.49*cos(3*a)+.18*sin(2*a+.7)
      const x=.57*(cos(a)+3.8*cos(2*a)),y=3.585*cos(3*a),z=.57*(3.8*sin(2*a)-sin(a))
      const h=hypot(x,z),len=hypot(h,y)
      const u=[z/h,0,-x/h],v=[-y*x/(len*h),h/len,-y*z/(len*h)]
      const offset=(w,d)=>u.map((n,j)=>n*(w*cos(angle)-d*sin(angle))+v[j]*(w*sin(angle)+d*cos(angle)))
      return [[.047,.18,1,.12],[.029,.20,.12,1],[-.029,.20,-.12,1],[-.047,.18,-1,.12],
        [-.047,-.18,-1,-.12],[-.029,-.20,-.12,-1],[.029,-.20,.12,-1],[.047,-.18,1,-.12]]
        .map(([s,t,p,q])=>[...offset(s,t).map((n,j)=>center[j]+n),...offset(p,q)])
    }
    const rings=Array.from({length:steps},(_,i)=>ring(i))
    rings.forEach((r,i)=>{
      const next=rings[(i+1)%steps]
      r.forEach((a,j)=>{
        const k=(j+1)%r.length,b=r[k],c=next[k],d=next[j]
        mesh.push(...a,...b,...c,...a,...c,...d)
      })
    })
    G.define('spaRibbon',mesh)
    return
  }
  G.cyl(0,.068,0,3.5,.15,3.5,0x8f887d,'stone')
  G.cyl(0,.158,0,3.365,.034,3.365,0xc1b7a0,'stone')
  G.spaRibbon(0,0,0,1,1,1,0x387bde,'metal')
  if(lod)return
  for(let i=0;i<3;i++){
    const a=PI/2+2*PI*i/3,[x,,z]=line(a)
    G.cyl(x,.186,z,.39,.026,.39,0x50515b,'metal')
    for(let j=0;j<4;j++){
      const t=j*PI/2+a
      G.cyl(x+.152*cos(t),.206,z+.152*sin(t),.033,.019,.033,0xb6bdc2,'metal')
    }
    const X=1.433*sin(a),Z=1.433*cos(a)
    G.cyl(X,.18,Z,.183,.019,.183,0x373a3d,'metal')
    G.cyl(X,.192,Z,.124,.008,.124,0xffe6b7,'lamp')
  }
}
well(-1)
// The steps and extra width at the front are outside the lot. Follow
// the raised porch instead of sinking into the old strip of lawn.
const baseSurface=world.surface
world.surface=function(x,z){
  if(x<church.x-11.03||x>church.x+1.13||z<church.z-26.87||z>church.z+12.26)return baseSurface(x,z)
  if(abs(z-church.z)<2.487){
    if(abs(z-church.z)<1.038&&x>church.x-1.294&&x<church.x+.172)return .031+(x-church.x+1.294)*.121
    if(x>church.x-.16)return .152
    if(x>church.x-.524)return .063
  }
  return -.002
}
function solid(a,x,z,w,d,yaw=0){
  const p=rooms.worldPoint(a,x,z)
  world.addBlock(p.x,p.z,w,d,a.yaw+yaw)
}
for(const s of both){
  solid(church,s*3.46,.679,1.714,.969)
  solid(church,10.87+s*5.937,.587,1.25,1.113)
  solid(church,s*2.066,.881,1.134,.658)
}
solid(hatch,0,-.115,3.571,2.135)
for(let i=0;i<4;i++)solid(spring,0,0,3.246,1.423,i*PI/4)
solid(table,0,0,1.692,.798)
function lamp(a,x,y,z,power){
  const p=rooms.worldPoint(a,x,z)
  return [p.x,y,p.z,power]
}
world.lights.push(lamp(church,.35,3.65,-2.01,1.68),lamp(church,12.4,6.47,-2.64,1.64),
  lamp(church,-.66,15.37,-3.61,2.41),lamp(spring,-.42,2.1,-1.23,1.6))
const light=lamp(hatch,.192,2.223,-1.428,1.04)
function setup(c,r,fn){
  world.feature(c.x,c.z,r,lod=>{T(c.x,0,c.z,c.yaw);fn(lod);P()})
}
setup(spring,2.16,lod=>{
  well(lod)
  if(!lod){
    B(-.153,.233,-1.379,.794,.116,.419,ink,'metal',0,-.232)
    T(-.153,.294,-1.398,0,1.339)
    L(0,.066,-.022,.742,.139,'THE OLD WELL',ink,warm)
    L(0,-.095,-.022,.734,.073,'LORD AYLESFORD   •   1803',ink,cream)
    P()
  }
})
function flask(x,z,n){
  C(x,1.275,z,.335,.498,.335,metal,'metal')
  C(x,1.071,z,.362,.098,.362,ink)
  C(x,1.536,z,.355,.055,.355,ink,'metal')
  C(x,1.575,z,.11,.053,.11,ink)
  B(x,1.189,z-.189,.064,.096,.092,ink)
  B(x,1.231,z-.222,.032,.067,.053,n?ochre:clay)
  L(x,1.391,z-.175,.209,.102,n?'COFFEE':'TEA',ink,cream)
}
function tumbler(x,y,z,filled){
  C(x,y+.064,z,.083,.129,.083,cream)
  C(x,y+.079,z,.085,.051,.085,teal)
  C(x,y+.128,z,.09,.009,.09,cream)
  C(x,y+.134,z,.078,.004,.078,filled?0x794732:0xbfaa8e)
}
function kiosk(lod){
  // Box-section shell of a small portable street cafe with an open hatch.
  B(0,.675,-.711,3.425,.689,.357,cream,'metal')
  B(0,.337,0,3.425,.098,1.769,ink,'metal')
  for(const s of both)B(s*1.121,.998,0,1.14,.078,1.672,cream,'metal')
  B(0,1.352,.853,3.45,2.01,.078,teal,'metal')
  B(0,2.367,.015,3.616,.193,1.932,blue,'metal')
  B(0,1.031,-.884,3.548,.067,.533,metal,'metal')
  B(0,.604,-.908,3.436,.566,.061,blue)
  B(0,.937,-.922,3.431,.043,.056,ochre,'metal')
  B(0,.266,0,3.192,.125,1.512,ink)
  for(const s of both){
    B(s*1.679,1.347,.01,.073,2.027,1.758,cream,'metal')
    B(s*1.716,.618,.01,.051,.561,1.796,blue)
    C(s*.978,.233,-.61,.459,.174,.459,ink,'plain',0,Q)
    C(s*.978,.233,-.705,.269,.046,.269,metal,'metal',0,Q)
  }
  if(lod===2)return
  L(0,.641,-.947,2.312,.396,'NightLight',blue,cream)
  for(const s of both){
    L(s*1.748,.615,.024,1.556,.321,'HOT DRINKS',blue,cream,s*Q)
    for(const k of both){
      C(s*1.485,.213,k*.496,.053,.413,.053,metal,'metal')
      C(s*1.485,.034,k*.496,.156,.047,.156,ink,'metal')
      B(s*1.698,1.351,k*.877,.076,2.171,.069,metal,'metal')
    }
    B(s*1.393,1.596,-.851,.518,1.267,.062,blue)
    B(s*1.159,1.609,-.907,.055,1.275,.052,metal,'metal')
  }
  B(0,2.229,-.922,3.509,.213,.088,cream)
  L(0,2.238,-.971,2.426,.188,'ALL SAINTS    •    FRIDAYS',cream,blue)
  if(lod)return
  // Steel urns, plastic milk bottle, mugs, biscuit tin, tally sheet.
  for(let s of both){
    B(s*1.401,1.642,-.893,.394,.631,.052,cream)
    for(let j=-2;j<=2;j++)B(s*1.393,1.642+j*.079,-.923,.254+.027*j,.031,.013,teal)
    B(s*1.384,1.419,-.924,.261,.067,.021,clay)
  }
  B(0,1.514,.677,3.318,.057,.247,wood,'wood')
  for(let i=0;i<7;i++){
    const x=-1.354+i*.452,c=[cream,ochre,blue][i%3]
    C(x,1.689,.671,.22,.293,.22,c,'metal')
    C(x,1.844,.671,.234,.046,.234,metal,'metal')
    B(x,1.701,.559,.136,.093,.013,cream)
  }
  for(let i=0;i<2;i++){
    flask(-1.304+.389*i,.105,i)
    const x=.678+i*.159
    C(x,1.209,-.884,.083,.29,.083,cream)
    for(let j=0;j<7;j++)C(x,1.287+.012*j,-.884,.089,.005,.089,metal)
  }
  B(.463,1.179,-.822,.112,.229,.114,cream)
  B(.463,1.177,-.822,.114,.08,.116,leaf)
  C(.463,1.309,-.822,.067,.037,.067,leaf)
  C(-.608,1.122,-.908,.24,.127,.24,clay,'metal')
  C(-.608,1.186,-.908,.221,.014,.221,0x5f4431)
  for(let j=0;j<6;j++)C(-.606+.053*sin(j*5),1.193+j*.011,-.938+.03*cos(j*4),.108,.018,.108,ochre,'plain',0,.153)
  B(-.239,1.067,-.847,.237,.007,.155,cream,'plain',.199)
  B(-.203,1.078,-.852,.013,.014,.162,ochre,'wood',.553)
  for(let j=-3;j<=3;j++)B(-.285+j*.012,1.073,-.86,.004,.005,.038,ink)
}
setup(hatch,3.42,kiosk)
function bistro(lod){
  C(0,.745,0,.836,.068,.836,teal,'metal')
  C(0,.78,0,.781,.016,.781,wood,'wood')
  C(0,.371,0,.067,.746,.067,ink,'metal')
  C(0,.053,0,.484,.074,.484,ink,'metal')
  if(lod)return
  for(const s of both){
    T(s*.563,0,.017,-s*Q)
    for(let k of both){
      B(k*.163,.456,.196,.031,.921,.029,teal,'metal')
      B(k*.163,.237,-.139,.033,.491,.036,teal,'metal',0,.218)
      B(0,.424,.111*k,.429,.039,.203,wood,'wood')
      B(0,.769+.074*k,.221,.429,.106,.036,wood,'wood')
    }
    P()
  }
}
setup(table,1.56,bistro)
function shift(d){
  T(hatch.x,0,hatch.z,hatch.yaw)
  if(!dark()){
    B(0,1.586,-1.091,2.314,1.049,.056,0x8d999a,'metal')
    if(d<18){
      for(let i=0;i<13;i++)B(0,1.11+i*.077,-1.123,2.271,.016,.009,0x556162,'metal')
      B(.075,1.586,-1.14,.755,.396,.028,cream)
      L(.075,1.644,-1.16,.711,.164,'FRIDAYS',cream,teal)
      L(.075,1.476,-1.16,.652,.133,'10 pm – 2 am',cream,ink)
    }
  }else{
    // The walking camera can pass through the flexible awning above
    // the counter. Fold it away while the lens itself is under it.
    const eye=rooms.local(hatch,S.view)
    const canopy=abs(eye.x)>2.05||eye.z< -2.45||eye.z>-.6||S.view.y<1.76||S.view.y>2.67
    if(canopy){
      B(0,2.169,-1.489,3.63,.071,1.326,blue,'cloth',0,-.105)
      B(0,2.148,-1.799,2.479,.059,.155,warm,'lit')
      B(0,2.162,-2.142,3.628,.307,.077,teal,'cloth')
      L(0,2.161,-2.189,3.072,.263,'FREE HOT DRINKS',teal,cream)
    }
    B(0,2.214,0,2.259,.054,.353,warm,'lit')
    if(d<57){
      cast.person({x:-.021,y:.396,z:-.238,seed:434,staff:true,rest:1,social:true,yaw:.116*sin(S.time*.79),speed:0},d<12?0:d<24?1:2)
      if(d<24){
        if(canopy){
          for(const s of both)B(s*1.595,1.856,-1.484,.037,1.407,.039,metal,'metal',0,-1.138)
          for(let i=0;i<15;i++){
            const u=i/14,v=.132*sin(u*PI*2)**2,x=3.56*u-1.78
            E(x,2.038-v,-2.113,.061,.089,.061,i%3?warm:cream,'lit')
            if(i!==14)B(x+.127,2.109-v,-2.116,.27,.011,.014,ink,'metal',0,0,-.221*sin((u+.0357)*PI*4))
          }
        }
        tumbler(.221,1.071,-1.003,true)
        tumbler(-.919,1.071,-.919,false)
      }
    }
  }
  P()
}
function draw(){
  if(S.room||S.menu)return
  const d=world.dist(S.view,hatch)
  if(d>106)return
  shift(d)
  if(!dark())return
  if(d<33){
    S.view.lights=[light,...(S.view.lights||[])].slice(0,12)
    if(S.rain<.44){
      T(table.x,0,table.z,table.yaw)
      if(d<24){
        life.sit(.624,.02,.452,-Q,2,S.time,d<16)
        if(S.hour>=23||S.hour<1){T(-.624,0,.02);life.sit(0,0,.452,Q,1,S.time,d<16);P()}
      }
      tumbler(.125,.793,.036,true)
      B(-.121,.799,-.086,.137,.016,.106,cream,'plain',.126)
      C(-.11,.818,-.084,.088,.021,.088,ochre)
      P()
    }
  }
}
S.nightlight={key,paint,draw,update}
})()
