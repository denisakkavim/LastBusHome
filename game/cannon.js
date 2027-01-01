// Cannon Park in autumn term, before the works opposite the mall.
// Local +u points left as you arrive from Claycroft. v=0 is the door line.
(() => {
'use strict'
const A=atlas,{box:B,sign:L,cyl:C,push:T,pop:P}=G,{PI,cos,sin,hypot}=Math
const b=A.buildings.find(o=>o.name==='Cannon Park')
// The early plans show a north-south range. Keep the arcade and its
// door in one local frame. Extra warehouse wings are exterior only.
const H=PI/2,{p}=A.fit,centre=p(973,416)
Object.assign(b,{x:centre[0],z:centre[1],w:132,d:64,h:10,yaw:3*H})
const c=cos(b.yaw),s=sin(b.yaw)
const at=(u,v)=>[b.x+u*c-(v-b.d/2)*s,b.z+u*s+(v-b.d/2)*c]
const gate=at(0,-3.11),pin=A.pois.find(o=>o.name==='Cannon Park Shopping Centre')
Object.assign(pin,{x:gate[0],z:gate[1],yaw:H})
const walk=A.roads.find(r=>r.name==='Cannon Park Walk')
const stop=p(935,520),clay=p(952,515),inlet=p(890,467)
const link=(name,points,width=4,kind='path')=>A.roads.push({name,points,width,kind})
// The southern pavement is the shared approach for Claycroft and the
// 11. Cars come in separately from Lynchgate Road, west of the shops.
const merge=at(-100,-18.2),zebra=at(0,-18.2),aisle=at(0,-33)
walk.points=[stop,at(-126,-24),merge,at(-81,-18.2),at(-53,-18.2),at(-32,-18.2),zebra,gate]
walk.width=4.4
link('Claycroft crossing',[clay,at(-128,-5),at(-112,-11),merge])
link('Cannon Park car park',[inlet,at(-75,-52),at(-75,-33),at(-41,-33),aisle,at(35,-33)],6.7,'street')
link('Cannon Park west walk',[inlet,at(-63,-64),at(-43,-57),at(0,-57),aisle,zebra])
// One opening for the lots on the far side of De Montfort Way.
const east=p(1005,427),bar=p(1017,427),spin=p(1035,427)
link('De Montfort Way',[p(1005,500),p(1005,470),p(1005,445),east,p(1005,392),p(1005,350),p(1005,326)],7,'street')
link('Shoppers’ entrance',[east,p(1000,449),at(-103,69),at(-103,29),at(-112,-11)])
link('Cannon Park east access',[bar,p(1017,453),p(1017,467)],6.5,'street')
link('Cannon Park east access',[bar,p(1017,399),p(1017,383)],6.5,'street')
link('Cannon Park east access',[east,bar],6.5,'street')
link('The Spinney',[bar,spin],2.8)
// The independent retailer north of Shultern Lane keeps its own car park.
const [ax,az]=p(979,281)
const aldi={name:'Aldi',type:'discount',x:ax,z:az,w:56,d:30.5,h:5.5,yaw:3*H,seed:250875}
A.buildings.push(aldi)
const market=p(944,327),north=p(966,327)
link('Shultern Lane',[p(1005,326),p(980,327),north,market,p(926,321)],6.4,'street')
link('Shultern Lane footway',[north,[ax-20,az+27],[ax-20,az+16]])
link('Cannon Park north walk',[market,at(109,-13),at(101,-36),at(91,-39),at(70,-39),at(45,-18.2),zebra])
// The central sliver between parking courts is planted up to the rail.
const planting=[]
A.parks.push({points:[[1021,419],[1038,412],[1051,417],[1048,436],[1038,441],[1021,434]].map(q=>p(...q)),name:'The Spinney',trees:0})
for(const [x,z,h] of [[1023,421,13],[1031,418,16],[1040,418,12],[1047,421,10],[1049,429,12],
  [1041,435,11],[1033,433,9],[1026,432,11],[1022,433,10],[1049,455,9]])planting.push([...p(x,z),h])
for(let u of [61,32,-32,-61])planting.push([...at(u,-9.8),8])
for(let u of [-53,-31,-16,-8,12,21])planting.push([...at(u,-52),11])
for(let i=0;i<=9;i++){
  planting.push([...p(896+1.43*i,459-9.99*i),10+(i*3)%5],[...p(1051,373+11.19*i),9+i%3])
}
for(let i=0;i<=7;i++)planting.push([ax-60-3*i,az-24+i*8,9+i%3])
// The extra runs meet at party walls so the atlas can check all four
// access lanes against solid footprints for each section.
function range(kind,u,v,w,d,h){
  const [x,z]=at(u,v)
  A.buildings.push({x,z,w,d,h,yaw:b.yaw,solid:true,seed:393121+u,type:'cannonRange',range:kind})
}
range('delivery',-79,24,26,58,7.36)
range('north',79,32,26,64,8.12)
range('end',78,-15,24,30,7.42)
const milk=0xf5f2e5,blue=0x113e74,iron=0x2f3d42,steel=0xb1bab9,brick=0xb76647,glass=0x526f7d,
  yellow=0xe7bb51,teal=0x157578,red=0xc93235,ivory=0xd5c9ad
const both=[-1,1],base=window.building
window.building=function(o,lod){
  if(o===aldi)return discount(lod)
  if(o.range&&o.type==='cannonRange')return returnWing(o,lod)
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
  G.foyer(0,1.58,-1.72,6.8,3.15,.13,0x283331,'arcade')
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
    W.feature(x,z,h,lod=>{
      worldArt.tree(x,z,h,37412+i*191,lod)
      // A steel grate around the row of trees at the edge of the bays.
      if(lod>1||Math.abs(x-at(0,-52)[0])>.01)return
      B(x,.008,z,1.73,.039,1.73,0x2e332e,'metal')
      for(let k of both){
        B(x+.837*k,.036,z,.062,.052,1.74,steel,'metal')
        B(x,.036,z+.837*k,1.74,.052,.062,steel,'metal')
        if(!lod)for(let j=-4;j<=4;j++)B(x+.51*k,.033,z+j*.18,.57,.032,.072,steel,'metal')
      }
    })
    W.trees.push({x,z,h})
  }
  function prop(kind,u,v,w,d,art,turn=0){
    const [x,z]=at(u,v)
    if(!W.furniture(kind,x,z,w,d,b.yaw+turn))return
    W.feature(x,z,Math.max(w,d)+2,lod=>{T(x,0,z,b.yaw+turn);art(lod);P()})
    return true
  }
  // The bus shelter has a short paved apron. Keep the old white
  // service blocks inside the kerbs, clear of the route to the doors.
  W.feature(...p(935,506),31,lod=>{
    T(...loc(0,0))
    const start=[-150.4,.019,-34.6],end=[-124.5,.019,-34.6]
    const back=[-124.5,.019,-18],kerb=[-142.51,.019,-18]
    G.tri(start,kerb,back,0xa59a8a,'paving')
    G.tri(start,back,end,0xa59a8a,'paving')
    B(-137.452,.004,-34.65,26.03,.077,.18,0xbab8b1,'stone')
    B(-124.437,.006,-26.28,.127,.066,16.9,0xbab8b1,'stone')
    P()
  })
  for(const [u,v,span] of [[-115,-29,12],[-104,-27,7],[-100,-2,6],[53,-28,8],[59,-28,6],[112,-4,11]]){
    prop('verge planter',u,v,span,1.34,lod=>{
      B(0,.211,0,span,.484,1.326,0xa17459,'brick')
      B(0,.49,0,span+.087,.103,1.414,0xcdc4a9,'stone')
      B(0,.554,0,span-.31,.127,1.096,0x4c3930)
      const count=Math.floor(span/1.16)
      for(let i=0;i<count;i++){
        const x=span*((i+.5)/count-.5),k=(i+(u<0?2:6))%5
        G.ball(x,.699+.05*k,-.07,1.423,.728+k*.073,1.29,[0x657341,0x78833f,0x866b36,0x6b703a,0x42522e][k],'leaf')
        if(!lod)G.ball(x+.233,.815,-.286,1.074,.564,.879,k%2?0x758a3c:0x837333,'leaf')
      }
    })
  }
  for(const [u,v] of [[-102,-32],[-119,-7],[58,-21],[101,-9],[119,-33]]){
    const [x,z]=at(u,v)
    if(!W.furniture('tree',x,z,.36,.36))continue
    const h=7.3+Math.sin(u)*1.6
    W.feature(x,z,h,lod=>worldArt.tree(x,z,h,63666+u,lod))
    W.trees.push({x,z,h})
  }
  W.feature(...at(80,-23),33,lod=>{
    T(...loc(0,0))
    B(79,-.018,-34.7,30,.118,10.36,0x9d9283,'paving')
    B(79,.015,-39.79,30,.113,.215,0xd2c6b0,'stone')
    B(62.53,-.022,-24.5,6.92,.114,14.81,0x9d9283,'paving')
    B(94.75,-.009,-14,5.8,.116,38,0x948978,'paving')
    P()
  })
  W.feature(...at(-94.4,18),32,lod=>{
    T(...loc(-94.4,18))
    B(0,-.017,0,4.93,.11,49.7,0x9d9283,'paving')
    B(-2.418,.015,0,.17,.119,49.8,0xd2c6b0,'stone')
    P()
  })
  W.feature(...at(-13,-27),117,lod=>{
    T(...loc(0,0))
    // Lay the forecourt fractionally below the paths and road paint.
    B(-20,-.049,-29,142,.078,53,0x656464,'road')
    B(-65,-.055,-62.8,47,.081,14.62,0x656464,'road')
    G.tri([-41.61,-.016,-55.29],[35,-.016,-55.29],[-41.61,-.016,-70.11],0x656464,'road')
    B(-13,0,-9.4,158,.122,19.18,0xa5977d,'paving')
    B(-13,.015,-19.06,158,.119,.29,0xd3c6b4,'stone')
    for(const k of both){
      for(let z of [-14.31,-14.52])B(k*32.5,.008,z,55,.025,.085,yellow)
      for(let z of [-26,-40,-48]){
        const n=k===1?13:18,edge=5
        if(lod<2)for(let i=0;i<=n;i++){
          B(k*(edge+2.9*i),.001,z,.073,.018,5.44,milk)
          if(i<n&&z===-26&&i<4)B(k*(edge+2.9*i+1.45),.001,z,2.59,.016,5.2,0x345f82)
        }
        B(k*(edge+1.45*n),.004,z+2.72,2.9*n,.019,.097,milk)
      }
      if(lod<2)for(let v of [-21,-33,-47])for(let i=0;i<5;i++)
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
    for(let v of [-22,-53]){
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
    for(let [u,v] of [[k*21,-5],[k*33,-52],...(k<0?[[13,-50]]:[])])prop('trolley return',u,v,3.64,4.83,lod=>{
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
  for(let [x,z,n] of [[...p(1035,391),10],[...p(1034,462),7]]){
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
  for(let [z,lanes] of [[-26,[5,-6,9,-10,-15]],[-40,[-2,4,-5,9,-11,12,-15]],[-48,[1,7,-6,-12]]]){
    for(const i of lanes)vehicle(...at(Math.sign(i)*(3.55+Math.abs(i)*2.9),z),b.yaw+(n%2?PI:0),n++)
  }
  for(let [x,z] of [[1032,381],[1039,388],[1033,403],[1035,459]])vehicle(...p(x,z),PI,n++)
  for(let u of [-7,7,-18,18])W.lights.push([...light(u,-7,4.9),1.4])
  for(const [u,v,turn] of [[-112,-34,-H],[26,-53,0]])prop('entrance marker',u,v,3.9,.76,()=>{
    for(let k of both)B(k*1.76,3.55,0,.174,7.07,.34,iron)
    B(0,4.41,0,3.77,5.19,.45,teal)
    L(0,6.29,-.233,3.53,.91,'CANNON PARK',teal,milk)
    for(let [i,title,bg,fg] of [[0,'TESCO',milk,red],[1,'wilko',red,milk],[2,'BOOTS',blue,milk],[3,'P   •   3 HOURS',teal,milk]])
      L(0,5.3-i*.97,-.239,3.31,.87,title,bg,fg)
  },turn)
  for(let [u,v] of [[-87,-21],[-39,-21],[6,-45]]){
    prop('shop directions',u,v,2.8,.36,()=>{
      B(0,1,0,.12,2.14,.14,iron)
      B(0,2.18,0,2.54,.89,.16,teal)
      L(0,2.37,-.086,2.41,.32,u< -50?'↑   MAIN ENTRANCE':u<0?'SHOPS    ↑':'↑   CANNON PARK',teal,milk)
      L(0,1.99,-.086,2.41,.28,'TESCO    /    WILKO',teal,milk)
      L(0,2.18,.086,2.41,.41,'CAMPUS    ↑',teal,milk,PI)
    },u<0?-H:0)
  }
  // Local supermarket forecourt. The four stands and the low rail
  // belong to this side of the building, facing away from the road.
  W.feature(ax-35,az-2,36,lod=>{
    B(ax-35,-.055,az,39,.09,57,0x5d5a57,'road')
    B(ax-19,0,az,7.5,.14,56,0xbbb4a7,'paving')
    if(lod<2)for(let i=0;i<=13;i++)for(let x of [ax-47,ax-31])
      B(x,.001,az-25+i*2.75,5.22,.018,.085,milk)
  })
  for(let [x,z] of [[-47,-18],[-47,-7],[-31,-12.5],[-31,-1.5],[-31,9.5]])
    vehicle(ax+x,az+z,PI/2,n++)
  for(let i=0;i<4;i++){
    const z=az+10-1.17*i
    if(W.furniture('cycle hoop',ax-18,z,1,.1))W.feature(ax-18,z,2,()=>{
      for(let k of both)C(ax-18+k*.47,.48,z,.049,.92,.049,steel,'metal')
      C(ax-18,.95,z,.052,1,.052,steel,'metal',0,0,PI/2)
    })
  }
  for(let i=0;i<6;i++){
    const z=az-23+i*7
    if(W.furniture('knee rail',ax-53,z,.13,7))W.feature(ax-53,z,4,()=>{
      for(let k=-1;k<=1;k++)B(ax-53,.27,z+k*2.33,.133,.59,.13,0x8a6b51,'wood')
      B(ax-53,.55,z,.16,.12,7,0x775a43,'wood')
    })
  }
  if(W.furniture('Aldi pylon',ax-51,az+23,.44,2.3))W.feature(ax-51,az+23,6,()=>{
    B(ax-51,2.5,az+23,.26,5,.29,steel,'metal')
    B(ax-51,4.35,az+23,.39,2.31,2.31,0xde5730)
    for(let k of both){
      B(ax-51+k*.211,4.35,az+23,.055,2.07,2.07,blue)
      L(ax-51-k*.253,4.35,az+23,1.96,.925,'ALDI',blue,milk,k*PI/2)
    }
  })
  prop('memorial',10.8,-8.4,2.65,1.65,memorial)
}
// Shallow brick and metal-clad returns frame the older glazed parade.
// The store shutters, grilles and delivery notices are interpretations.
function returnWing(q,lod){
  const {w,h,d,range}=q
  T(q.x,0,q.z,q.yaw)
  B(0,h/2,0,w,h,d,0x9e7055,'brick')
  B(0,h-.5,0,w+.28,1.16,d+.28,0x72675f,'metal')
  B(0,h+.132,0,w+.37,.109,d+.37,steel,'metal')
  B(0,.41,0,w+.092,.874,d+.092,0x514945,'brick')
  for(let i=-1;i<=1;i++)B(i*6.73,h+.57,2.4,3.89,.93,3.28,steel,'metal')
  for(const k of both){
    T(k*w/2,0,0,k*H)
    for(let i=0;i<Math.floor(d/5);i++){
      const u=(i+.5-Math.floor(d/5)/2)*5
      B(u,h*.439,-.067,.376,h*.89,.291,0xb28064,'brick')
      if(!lod&&i%2===0){
        B(u+1.19,h-2.33,-.019,1.661,.893,.146,iron)
        for(let j=-2;j<=2;j++)B(u+1.19,h-2.33+j*.14,-.109,1.623,.066,.072,steel,'metal')
      }
    }
    if((k<0&&range==='delivery')||(k>0&&range==='north')){
      for(let i of [-1,0,1]){
        const x=i*9.74
        B(x,2.18,-.147,4.52,4.36,.37,iron)
        B(x,2.12,-.355,4.24,4.18,.18,steel,'metal')
        if(lod<2)for(let j=0;j<11;j++)B(x,.264+j*.348,-.47,4.21,.026,.072,iron)
        B(x,4.513,-.304,4.64,.411,.641,teal,'metal')
        if(!lod)L(x,4.503,-.641,2.56,.274,'DELIVERIES    ·    0'+(i+2),teal,milk)
      }
    }
    P()
  }
  if(range!=='north'){
    T(0,0,-d/2)
    B(0,2.665,-.112,w-.38,3.91,.44,glass,'glass')
    B(0,.485,-.161,w,.97,.51,0x796359,'brick')
    const food=range==='delivery'
    B(0,4.796,-.976,w+.25,.232,2.18,iron,'metal')
    B(0,5.613,-1.994,w+.21,1.48,.298,food?milk:teal)
    B(0,6.371,-1.994,w+.35,.136,.531,food?blue:steel,'metal')
    if(food)L(0,5.598,-2.178,12.1,.846,'AUTUMN   OFFERS',milk,blue)
    else L(0,5.602,-2.178,14.6,.99,'CANNON PARK',teal,milk)
    for(let i=-5;i<=5;i++){
      const x=i*(w-1)/10
      B(x,2.85,-.356,.137,3.98,.18,steel,'metal')
      B(x,5.211,-.938,.121,.11,2.21,steel,'metal',0,.563)
      if(i%2===0)B(x,4.631,-1.37,.931,.076,.41,0xf3eec7,'lit')
    }
    B(0,3.618,-.394,w-.53,.092,.107,steel,'metal')
    B(0,1.306,-.394,w-.53,.137,.107,steel,'metal')
    if(lod<2)for(let j=0;j<5;j++){
      const x=(j*2-4.5)*(w-1)/10
      const tint=food?[blue,red,teal,red,blue][j]:[0x98483b,0x507760,0x936039,0x507760,0x98483b][j]
      B(x,2.448,-.447,1.337,1.894,.073,0xe9e5d8)
      B(x,2.448,-.509,1.228,1.793,.057,tint)
      const label=food?['BREAKFAST','SANDWICHES','SNACKS','FRUIT','DRINKS'][j]:['SPOOKY','AUTUMN','HALF TERM','AUTUMN','SPOOKY'][j]
      L(x,2.972,-.559,1.089,.212,label,tint,milk)
      if(!lod){
        B(x,1.895,-.575,.954,.329,.038,milk)
        for(let k=-1;k<=1;k++){
          G.ball(x+k*.221,2.412+.104*Math.cos(j+k),-.574,.431,.461,.072,[yellow,0xd0a547,0xa2b961][k+1])
          B(x+.067+k*.221,2.686+.104*Math.cos(j+k),-.61,.179,.066,.017,0x839653,'plain',0,0,.653)
        }
      }
    }
    P()
  }
  P()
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
const customers=[[4.89,-5.91,.3],[5.62,-6.72,2.8],[-4.16,-8.4,1.7],[13.3,-8.4,2.9],[14.15,-8.87,.3]].map(([u,v,yaw],i)=>{
  const [x,z]=at(u,v)
  return {x,z,y:.065,yaw:b.yaw+yaw,seed:40367+i,streetId:'cannon:'+i,phase:6+i,queue:true,social:i!==2,rest:1,speed:0}
})
function shoppers(hour){
  if(hour<7||hour>22)return []
  return hour>=11&&hour<19?customers:customers.slice(0,2)
}
function draw(S){
  const focus=S.focus?.()||S.p,d=hypot(focus.x-pin.x,focus.z-pin.z)
  if(d>75)return
  for(const [i,p] of shoppers(S.hour).entries()){
    if(cast.fallen(p))continue
    const {x,z}=p
    cast.person(p,d>42?1:0)
    if(i===0||i===4){
      // Right wrist at rest. The shopper at the crossing holds a coffee.
      T(x,i===4?.026:0,z,p.yaw)
      B(.29,.607,-.083,.172,.35,.296,i===4?0x466293:milk,'cloth')
      for(let j of both)B(.263,.841,-.083+j*.079,.021,.134,.027,blue,'cloth',0,0,.21)
      B(.251,.915,-.083,.033,.026,.182,blue,'cloth')
      P()
    }
  }
}
A.cannon={at,b,pin,aldi,yard,draw,shoppers}
})()
