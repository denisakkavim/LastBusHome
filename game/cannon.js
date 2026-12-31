// Cannon Park in autumn term, before the works opposite the mall.
// Local +u points left as you arrive from Claycroft. v=0 is the door line.
(() => {
'use strict'
const A=atlas,{box:B,sign:L,cyl:C,push:T,pop:P}=G,{PI,cos,sin,hypot}=Math
const b=A.buildings.find(o=>o.name==='Cannon Park')
Object.assign(b,{x:-651,z:-4838,w:132,d:64,h:10,yaw:PI+1.20})
const c=cos(b.yaw),s=sin(b.yaw)
const at=(u,v)=>[b.x+u*c-(v-b.d/2)*s,b.z+u*s+(v-b.d/2)*c]
const gate=at(0,-3.11),pin=A.pois.find(o=>o.name==='Cannon Park Shopping Centre')
Object.assign(pin,{x:gate[0],z:gate[1],yaw:1.20})
const walk=A.roads.find(r=>r.name==='Cannon Park Walk')
const [,stop,clay]=A.roads.find(r=>r.name==='Lynchgate Road'&&r.points[0][0]>-800).points
const link=(name,points,width=4,kind='path')=>A.roads.push({name,points,width,kind})
const crossing=at(0,-58),zebra=at(0,-16),west=at(-28,-58)
walk.points=[stop,at(-38,-94),at(-32,-73),west,crossing,zebra,gate]
walk.width=4.4
link('Claycroft crossing',[clay,at(-91,-82),at(-63,-63),at(-53,-58),west])
link('De Montfort Way',[[-541,-4663],[-574,-4704],[-574,-4768],[-574,-4824],[-574,-4880]],7,'street')
link('Shoppers’ entrance',[[-574,-4768],at(-76,40),at(-76,0),at(-70,-10),at(-38,-10),at(-14,-10),gate])
link('Cannon Park car park',[stop,at(-46,-87),at(-46,-73),at(-32,-73),at(-12,-73),at(28,-73)],6.7,'street')
// The separate supermarket to the north, before the road climbs to Canley.
const aldi={name:'Aldi',type:'discount',x:-654,z:-4947,w:56,d:30.5,h:5.5,yaw:PI*1.5,seed:250875}
A.buildings.push(aldi)
link('Shultern Lane',[[-574,-4880],[-598,-4915],[-638,-4915],[-674,-4915],[-699,-4915]],6.4,'street')
link('Shultern Lane footway',[[-674,-4915],[-674,-4934],[-674,-4958]])
link('Cannon Park north walk',[[-699,-4915],at(74,-5),at(47,-8),at(25,-8),at(14,-7),gate])
const planting=[]
const spinney=[[-563,-4779],[-557,-4793],[-539,-4787],[-523,-4773],[-535,-4766],[-549,-4775]]
A.parks.push({points:spinney,name:'The Spinney',trees:0})
for(const [x,z,h] of [[-556,-4786,13],[-544,-4781,16],[-535,-4775,12],[-565,-4757,10],[-536,-4743,12],
  [-544,-4716,11],[-552,-4702,9],[-566,-4839,11],[-565,-4876,10],[-595,-4888,9]])planting.push([x,z,h])
for(let u of [61,32,-32,-61])planting.push([...at(u,-9.8),8])
for(let u of [-53,-16,-11,12,21])planting.push([...at(u,-99),11])
for(let i=0;i<=10;i++){
  planting.push([-813+4.16*i,-4820+10*i,10+(i*3)%5],[-827+3*i,-4826+11*i,9+i%3])
}
for(let i=0;i<=7;i++)planting.push([-707-3*i,-4971+i*8,9+i%3])
const milk=0xf5f2e5,blue=0x113e74,iron=0x2f3d42,steel=0xb1bab9,brick=0xb76647,glass=0x526f7d,
  yellow=0xe7bb51,teal=0x157578,red=0xc93235,ivory=0xd5c9ad
const both=[-1,1],base=window.building
window.building=function(o,lod){
  if(o===aldi)return discount(lod)
  if(o!==b)return base(o,lod)
  T(...loc(0,0))
  B(0,4.47,32,132,9.04,64,brick,'brick')
  B(0,8.99,32,132.48,.42,64.48,iron,'metal')
  B(0,9.25,32,132,.18,64,steel,'metal')
  for(let i=-2;i<=2;i++){
    B(24*i,10,37,9,1.8,7,0x8a9292,'metal')
    B(24*i,10.96,37,9.2,.14,7.25,iron)
  }
  // Different heights to the shop signs and upper gym glazing.
  for(const k of both){
    B(39*k,6.87,-.21,53.9,3.58,.57,k===1?0x8f4c38:0xbbbcb5,k===1?'brick':'metal')
    B(39*k,8.81,-.47,54.4,.17,.58,steel,'metal')
    B(39*k,5.63,-.61,54.4,.17,1,iron)
    B(39*k,5.32,-1.53,54.5,.28,3.15,steel,'metal')
    B(39*k,5.31,-3.16,54.5,.36,.18,iron)
    B(39*k,2.25,-.11,54,4.52,.28,glass,'glass')
    B(39*k,.31,-.26,54,.58,.38,0x644235,'brick')
    B(39*k,2.65,-.28,54,.088,.14,steel,'metal')
    for(let i=0;i<=6;i++){
      const u=k*(12.45+i*8.85)
      B(u,4.27,-.6,.82,8.51,1.35,brick,'brick')
      B(u,.37,-.64,.99,.76,1.47,0x694034,'brick')
      if(lod<2&&i<6)for(let j=1;j<=4;j++){
        const x=u+k*1.77*j
        B(x,2.42,-.32,.095,4.78,.15,iron,'metal')
        if((i+j)%3===0)B(x+k*.83,1.64,-.284,1.12,1.64,.03,[0xe3c96f,0xad4842,0xe9e2ca][j%3],'display')
      }
    }
    if(lod<2)for(let i=0;i<14;i++)B(k*(14.1+i*3.78),5.15,-1.86,1.61,.035,.12,milk,'lit')
    // Service faces beside and behind the public building.
    B(k*66.11,7,32,.36,3.73,63.94,0xa6aaa2,'metal')
    for(let v=4;v<64;v+=12){
      B(k*66.25,4.37,v,.47,8.78,.87,0x8c493a,'brick')
      B(k*66.27,2.21,v+5,.58,4.4,4.35,0x879194,'metal')
    }
    for(let i=1;i<=5;i++){
      B(k*11*i,2.33,64.08,5.1,4.62,.27,iron)
      B(k*11*i,2.32,64.24,4.62,4.27,.15,0x9a9c93,'metal')
    }
  }
  // First-floor gym on the west wing.
  B(47.84,7.31,-.79,35,2.06,.11,glass,'glass')
  if(lod<2)for(let i=0;i<=20;i++)B(30.4+i*1.74,7.31,-.89,.1,2.12,.2,iron)
  for(const [u,w,text,bg,fg] of [[21.3,16.5,'wilko',red,milk],[34.58,8,'COSTA',0x762437,milk],
    [43.43,8,'BOOTS',blue,milk],[56.75,16.5,'SPORTS DIRECT',0x164387,milk],
    [-39,52.2,'TESCO',milk,red]]){
    B(u,4.15,-1.52,w,1.56,.35,bg)
    if(u<0){
      for(const [i,label] of ['EVERY DAY','FRESH FOOD','TESCO','BAKERY','GROCERIES'].entries())
        L(u+(i-2)*10.15,4.2,-1.71,9.61,i===2?1.32:.83,label,milk,i===2?red:blue)
    }else L(u,4.2,-1.71,Math.min(w-.28,12),1.32,text,bg,fg)
  }
  L(48,7.31,-1.31,9.6,1.57,'the gym',0x1e3243,milk)
  B(-40,7.14,-1.55,20,3.62,.22,milk)
  L(-40,7.45,-1.679,16.6,2.5,'TESCO',milk,red)
  for(let i=-2;i<=2;i++)B(-40+i*2.98,5.87,-1.684,2.3,.19,.08,blue)
  // The old principal entrance. Pitched brick surround, glazed fanlight,
  // flying white canopy and three rows of branching steel supports.
  B(0,4.91,-.52,23.76,9.84,1.36,brick,'brick')
  G.roof(0,11.76,5.4,13.2,3.9,23.8,brick,'brick',PI/2)
  for(let k of both){
    B(k*6,11.82,-1.28,12.91,.3,.48,iron,'metal',0,0,-k*.318)
    B(k*11.45,4.94,-1.5,1.2,9.97,1.09,brick,'brick')
    for(let j=0;j<3;j++){
      const v=-3.28-j*4.38,u=k*7.43
      C(u,2.09,v,.26,4.32,.26,milk,'metal')
      C(u,.39,v,.39,.79,.39,iron,'metal')
      for(let side of both){
        C(u+side*1.14,4.68,v,.17,3.2,.17,milk,'metal',0,0,-side*.798)
        C(u,4.86,v+side*.96,.14,2.76,.14,milk,'metal',0,side*.762)
      }
    }
  }
  B(0,4.68,-1.35,21.88,9.37,.38,glass,'glass')
  for(let u=-10;u<=10;u+=2)B(u,4.82,-1.64,.114,9.42,.19,iron,'metal')
  for(let y of [3.26,5.64,7.64,9.34])B(0,y,-1.63,21.89,.143,.15,iron)
  B(0,1.58,-1.72,6.8,3.15,.13,0x283331,'darkglass')
  B(0,3.36,-1.9,7.21,.46,.52,teal)
  L(0,3.36,-2.169,4.91,.392,'WELCOME   •   CANNON PARK',teal,milk)
  for(let u of [-3.37,-1.8,0,1.8,3.37])B(u,1.58,-1.85,.103,3.16,.17,steel,'metal')
  for(let y of [.92,1.52])B(0,y,-1.89,6.69,.091,.05,milk)
  for(let k of both){
    B(k*4.91,1.67,-1.71,1.32,1.86,.14,teal)
    L(k*4.91,2.26,-1.795,1.2,.36,k===1?'YOUR VISIT':'FREE PARKING',teal,milk)
    L(k*4.91,1.6,-1.795,1.15,.47,k===1?'34 SHOPS':'3 HOURS',teal,milk)
    B(k*4.91,1.04,-1.79,1.18,.37,.04,yellow)
  }
  B(0,6.16,-7.7,21.13,.15,12.3,0xbfcfd0,'glass')
  for(let i=-5;i<=5;i++)B(i*2.09,6.04,-7.7,.16,.23,12.64,milk,'metal')
  for(let j=0;j<=3;j++){
    const v=-1.92-4*j
    B(0,5.8,v,21.14,.21,.22,milk,'metal')
    B(0,6.56,v,21.14,.13,.12,milk,'metal')
    if(!lod||j===3)for(let i=-10;i<10;i++)B(i*1.04+.52,6.15,v,.093,1.32,.083,milk,'metal',0,0,(i%2?.94:-.94))
  }
  for(let u of [-6,-2,2,6])for(let v of [-3.6,-7.6,-11.6])B(u,5.93,v,1.04,.09,.24,milk,'lit')
  B(0,6.08,-14.1,12.4,1.21,.4,teal)
  L(0,6.09,-14.315,12.1,1.12,'CANNON PARK',teal,milk)
  B(0,5.45,-14.22,12.29,.083,.19,yellow,'lit')
  P()
}
const loc=(u,v)=>{const [x,z]=at(u,v);return [x,0,z,b.yaw]}
function yard(){
  const W=world
  for(const [i,[x,z,h]] of planting.entries()){
    if(!W.furniture('tree',x,z,.33,.33))continue
    W.feature(x,z,h,lod=>worldArt.tree(x,z,h,37412+i*191,lod))
    W.trees.push({x,z,h})
  }
  function prop(kind,u,v,w,d,art){
    const [x,z]=at(u,v)
    if(!W.furniture(kind,x,z,w,d,b.yaw))return
    W.feature(x,z,Math.max(w,d)+2,lod=>{T(x,0,z,b.yaw);art(lod);P()})
    return true
  }
  W.feature(...at(0,-52),96,lod=>{
    T(...loc(0,0))
    // Lay the forecourt fractionally below the paths and road paint.
    B(-8,-.049,-53.5,112,.078,100,0x656464,'road')
    B(-37,-.055,-103.9,41,.081,6.2,0x656464,'road')
    B(0,0,-6.9,134,.122,14.18,0xa5977d,'paving')
    B(0,.015,-14.06,134,.119,.29,0xd3c6b4,'stone')
    for(const k of both){
      for(let z of [-14.31,-14.52])B(k*32.5,.008,z,55,.025,.085,yellow)
      for(let z of [-26,-40,-48,-66,-84,-92]){
        const n=k===1?13:18,edge=5
        if(lod<2)for(let i=0;i<=n;i++){
          B(k*(edge+2.9*i),.001,z,.073,.018,5.44,milk)
          if(i<n&&z===-26&&i<4)B(k*(edge+2.9*i+1.45),.001,z,2.59,.016,5.2,0x345f82)
        }
        B(k*(edge+1.45*n),.004,z+2.72,2.9*n,.019,.097,milk)
      }
      if(lod<2)for(let v of [-21,-33,-57,-76])for(let i=0;i<5;i++)
        B(k*4.06,.006,v+i*.75,.1,.021,.45,ivory)
    }
    for(let u=-3;u<=3;u++)B(u*.98,.047,-18.21,.48,.018,6.7,milk)
    P()
  })
  for(const [u,v] of [[-3,-3.47],[3,-3.47],[-5,-12.68],[5,-12.68],[-3,-12.68],[3,-12.68],
      [-9,-12.68],[9,-12.68],[-15,-12.68],[15,-12.68],[-21,-12.68],[21,-12.68]]){
    prop('bollard',u,v,.24,.24,()=>{
      C(0,.51,0,.173,1,.173,steel,'metal')
      C(0,.87,0,.185,.105,.185,yellow)
      C(0,1.036,0,.177,.049,.177,iron)
    })
  }
  for(const k of both)for(let j=0;j<3;j++)prop('canopy column',k*7.43,-3.28-j*4.38,.39,.39,()=>{})
  for(let k of both){
    for(let v of [-22,-54,-79]){
      const u=k*20
      if(prop('car park lamp',u,v,.28,.28,lod=>{
        C(0,3.76,0,.16,7.6,.16,iron,'metal')
        C(0,.68,0,.27,1.36,.27,0x606365,'metal')
        B(0,7.58,0,2.6,.11,.12,iron)
        for(let a of both){
          B(a*1.3,7.52,0,.91,.18,.43,iron)
          B(a*1.3,7.42,0,.85,.061,.38,milk,'lit')
        }
        if(lod<2){
          B(0,2.23,-.11,.92,1.42,.078,blue)
          L(0,2.49,-.164,.83,.68,'P',blue,milk)
          L(0,1.87,-.164,.84,.34,'3 HOURS',blue,milk)
        }
      }))W.lights.push([...light(u,v,7.2),1.4])
    }
    for(let u of [12,42])prop('litter bin',u*k,-6.1,.59,.59,()=>{
      C(0,.56,0,.58,1.09,.58,iron,'metal')
      C(0,.9,0,.603,.048,.603,0xc4aa63,'metal')
      C(0,1.12,0,.5,.027,.5,0x1b2324)
    })
    for(let [u,v] of [[k*21,-5],[k*33,-33],[-k*13,-57+5*k]])prop('trolley return',u,v,3.64,4.83,lod=>{
      for(let side of both){
        B(side*1.76,1.19,0,.073,2.37,4.57,glass,'glass')
        for(let j=-1;j<=1;j++)C(side*1.76,1.23,j*2.3,.125,2.47,.125,iron,'metal')
        B(side*1.76,1.14,0,.12,.14,4.67,teal)
        if(!lod)for(let i=0;i<3;i++){
          T(.84*side,0,.85-i*.78)
          trolley()
          P()
        }
      }
      B(0,2.48,0,3.89,.137,4.81,0xb0c5c6,'glass')
      B(0,2.31,-2.36,3.7,.38,.17,teal)
      L(0,2.31,-2.452,3.48,.326,'TROLLEYS',teal,milk)
    })
    for(let u of [26,48])prop('seat',k*u,-5,2.36,.65,()=>{
      for(let i=0;i<4;i++)B(0,.49,.15-i*.12,2.27,.086,.096,0x946049,'wood')
      for(let l of both){
        B(l*.89,.23,0,.076,.49,.47,iron)
        B(0,.79+l*.095,.24,2.27,.14,.08,0x91604a,'wood')
        B(l*.89,.65,.2,.081,.56,.08,iron)
      }
    })
  }
  // The secondary surface lots, with a single opening in the verge.
  for(let [x,z,n] of [[-543,-4819,10],[-551,-4732,7]]){
    W.feature(x,z,45,lod=>{
      B(x,-.044,z,3*n+5,.069,45,0x66686b,'road')
      if(lod<2)for(let i=0;i<=n;i++)for(let v of [-15,-4,7,17])
        B(x+(i-n/2)*3,.002,z+v,.085,.015,5.33,milk)
    })
  }
  function vehicle(x,z,yaw,i){
    if(W.nearestRoad(x,z).gap<3||W.blocked(x,z,2.5)||W.parked.some(p=>hypot(p.x-x,p.z-z)<6.5))return
    W.parked.push({x,z,yaw,type:i%9===0?'van':i%3?'hatch':'estate',seed:204811+i,speed:0,parked:true})
  }
  let n=0
  for(let [z,lanes] of [[-26,[5,-6,9,-10,-15]],[-40,[-2,4,-5,9,-11,12,-15]],[-48,[1,7,-6,-12]],
      [-66,[-1,-4,-10,8]],[-84,[-6,2,9]],[-92,[3,-3,-10]]]){
    for(const i of lanes)vehicle(...at(Math.sign(i)*(3.55+Math.abs(i)*2.9),z),b.yaw+(n%2?PI:0),n++)
  }
  for(let [x,z] of [[-547,-4834],[-538,-4823],[-538,-4802],[-551,-4725]])vehicle(x,z,PI,n++)
  for(let u of [-7,7,-18,18])W.lights.push([...light(u,-7,4.9),1.4])
  for(const [u,v] of [[-21,-96],[24,-87]])prop('entrance marker',u,v,3.9,.76,()=>{
    for(let k of both)B(k*1.76,3.55,0,.174,7.07,.34,iron)
    B(0,4.41,0,3.77,5.19,.45,teal)
    L(0,6.29,-.233,3.53,.91,'CANNON PARK',teal,milk)
    for(let [i,title,bg,fg] of [[0,'TESCO',milk,red],[1,'wilko',red,milk],[2,'BOOTS',blue,milk],[3,'P   •   3 HOURS',teal,milk]])
      L(0,5.3-i*.97,-.239,3.31,.87,title,bg,fg)
  })
  for(let [u,v] of [[-77,-76],[-39,-55],[6,-45]]){
    prop('shop directions',u,v,2.8,.36,()=>{
      B(0,1,0,.12,2.14,.14,iron)
      B(0,2.18,0,2.54,.89,.16,teal)
      L(0,2.37,-.086,2.41,.32,u< -50?'↖   MAIN ENTRANCE':u<0?'SHOPS   ←':'↑   CANNON PARK',teal,milk)
      L(0,1.99,-.086,2.41,.28,'TESCO    /    WILKO',teal,milk)
      L(0,2.18,.086,2.41,.41,'CAMPUS    →',teal,milk,PI)
    })
  }
  // The 2015 application called out four Sheffield stands and a knee rail.
  W.feature(-689,-4949,32,lod=>{
    B(-689,-.055,-4947,39,.09,57,0x5d5a57,'road')
    B(-673,0,-4947,7.5,.14,56,0xbbb4a7,'paving')
    if(lod<2)for(let i=0;i<=13;i++)for(let x of [-701,-685])
      B(x,.001,-4972+i*2.75,5.22,.018,.085,milk)
  })
  for(let [x,z] of [[-701,-4965],[-701,-4954],[-685,-4959.5],[-685,-4948.5],[-685,-4937.5]])
    vehicle(x,z,PI/2,n++)
  for(let i=0;i<4;i++){
    const z=-4937-1.17*i
    if(W.furniture('cycle hoop',-672,z,1,.1))W.feature(-672,z,2,()=>{
      for(let k of both)C(-672+k*.47,.48,z,.049,.92,.049,steel,'metal')
      C(-672,.95,z,.052,1,.052,steel,'metal',0,0,PI/2)
    })
  }
  for(let i=0;i<6;i++){
    const z=-4970+i*7
    if(W.furniture('knee rail',-707,z,.13,7))W.feature(-707,z,4,()=>{
      for(let k=-1;k<=1;k++)B(-707,.27,z+k*2.33,.133,.59,.13,0x8a6b51,'wood')
      B(-707,.55,z,.16,.12,7,0x775a43,'wood')
    })
  }
  if(W.furniture('Aldi pylon',-705,-4924,.44,2.3))W.feature(-705,-4924,6,()=>{
    B(-705,2.5,-4924,.26,5,.29,steel,'metal')
    B(-705,4.35,-4924,.39,2.31,2.31,0xde5730)
    for(let k of both){
      B(-705+k*.211,4.35,-4924,.055,2.07,2.07,blue)
      L(-705-k*.253,4.35,-4924,1.96,.925,'ALDI',blue,milk,k*PI/2)
    }
  })
  prop('memorial',10.8,-8.4,2.65,1.65,memorial)
}
function discount(lod){
  T(aldi.x,0,aldi.z,aldi.yaw)
  B(0,2.52,0,56,5.18,30.5,0xbf9074,'brick')
  B(0,5.28,0,56.5,.46,31,0x989c9b,'metal')
  B(0,2.2,-15.36,53,4.42,.26,glass,'glass')
  B(0,.39,-15.47,53,.66,.24,0x777676,'stone')
  if(lod<2)for(let i=-14;i<=14;i++)B(1.86*i,2.32,-15.53,.13,4.63,.15,iron)
  B(0,4.67,-15.76,56,.39,1.28,blue)
  B(-16,2.19,-15.57,5.58,4.39,.31,iron,'darkglass')
  for(let i=-2;i<=2;i++)B(-16+i*1.37,2.24,-15.74,.08,4.44,.09,steel)
  B(-12,3.84,-17,19.12,.26,4.63,steel)
  B(-12,3.59,-19,19.12,.4,.68,blue)
  B(-23.6,3.32,-16.23,3.39,3.39,.57,0xde5730)
  B(-23.6,3.32,-16.53,3.15,3.15,.084,yellow)
  B(-23.6,3.32,-16.587,2.93,2.93,.051,blue)
  L(-23.6,2.92,-16.63,2.72,1.27,'ALDI',blue,milk)
  for(let i=0;i<3;i++)B(-23.6,3.69+i*.24,-16.644,1.73,.103,.036,0x76c4ec,'metal',0,0,.08)
  for(let i=0;i<4;i++){
    const x=3+i*5.58,tint=[0xb33a23,0xad7934,0x568334,blue][i]
    B(x,2.19,-15.63,2.81,2.47,.14,milk)
    B(x,2.19,-15.72,2.63,2.33,.054,tint)
    L(x,2.82,-15.757,2.49,.58,['FRESH','BAKERY','SUPER 6','SPECIALBUYS'][i],tint,milk)
    if(!lod)for(let j=-2;j<=2;j++){
      G.ball(x+.33*j,1.81+Math.abs(j)*.1,-15.763,.55,.55,.15,[0xeec346,0xc9a155,0xa6bd5f,0xb3d4db][i])
    }
  }
  for(let i=0;i<6;i++)B(-4-i*3,3.681,-17.36,1.7,.078,.21,milk,'lit')
  B(-16,1.15,-15.814,5.43,.15,.071,blue)
  B(-16,1.39,-15.814,5.43,.046,.071,milk)
  for(let k of both){
    B(k*28.054,4.35,0,.35,1.69,30.48,0x929a97,'metal')
    B(k*28.26,3.24,9,.24,3.26,3.26,0xde5730)
    B(k*28.4,3.24,9,.09,3.08,3.08,blue)
    L(k*28.461,3.24,9,2.93,1.26,'ALDI',blue,milk,-k*PI/2)
    for(let i=0;i<4;i++)B(k*28.03,1.8,-13+i*7.6,.18,3.64,.44,0x948472,'brick')
  }
  P()
}
function light(u,v,y){
  const [x,z]=at(u,v)
  return [x,y,z]
}
function trolley(){
  B(0,.34,0,.55,.066,.81,steel,'metal')
  B(0,.72,0,.57,.39,.841,steel,'rail')
  B(0,.935,-.45,.67,.059,.061,red)
  for(let k of both){
    B(.245*k,.6,-.392,.035,.72,.045,steel,'metal')
    for(let j of both)C(k*.231,.198,j*.33,.14,.05,.14,iron,'metal',0,0,PI/2)
  }
}
function memorial(lod){
  B(0,.16,0,2.62,.28,1.56,0x7f7468,'stone')
  for(const k of both){
    B(0,.83,k*.26,1.62,.31,.18,0x515b46,'wood',0,0,.11)
    T(.24,.83,k*.57)
    if(lod<2)for(let i=0;i<12;i++){
      const a=i*PI/6
      B(.51*cos(a),.51*sin(a),0,.29,.092,.11,0x454b3a,'wood',0,0,a+PI/2)
      B(.23*cos(a),.23*sin(a),0,.48,.051,.075,0x636d55,'wood',0,0,a)
    }
    C(0,0,0,.214,.19,.214,iron,'metal',0,PI/2)
    P()
  }
  B(-.757,.468,-.46,.672,.31,.06,0xc3a86a,'metal',0,.41)
  C(0,1.21,0,.26,2.4,.26,iron,'metal',0,0,PI/2+.071)
  for(let i of [-1.09,-.4,.53,.91])C(i,1.21+i*.071,0,.31,.08,.31,iron,'metal',0,0,PI/2+.071)
}
function draw(S){
  const d=hypot(S.p.x-pin.x,S.p.z-pin.z)
  if(d>75||S.hour<7||S.hour>22)return
  const count=S.hour>=11&&S.hour<19?5:2
  for(let i=0;i<count;i++){
    const [u,v,yaw]=[[4.89,-5.91,.3],[5.62,-6.72,2.8],[-4.16,-8.4,1.7],[13.3,-8.4,2.9],[14.15,-8.87,.3]][i]
    const [x,z]=at(u,v)
    cast.person({x,z,y:.065,yaw:b.yaw+yaw,seed:40367+i,phase:6+i,queue:true,social:i!==2,rest:1,speed:0},d>42?1:0)
    if(i===0||i===4){
      // Right wrist at rest. The shopper at the crossing holds a coffee.
      T(x,i===4?.026:0,z,b.yaw+yaw)
      B(.29,.607,-.083,.172,.35,.296,i===4?0x466293:milk,'cloth')
      for(let j of both)B(.263,.841,-.083+j*.079,.021,.134,.027,blue,'cloth',0,0,.21)
      B(.251,.915,-.083,.033,.026,.182,blue,'cloth')
      P()
    }
  }
}
A.cannon={at,b,pin,aldi,yard,draw}
})()
