// The cut through the trees, the old halls and the 2016 Lynchgate Link.
// The game's north-up frame is documented in the campus guide.
;(()=>{
'use strict'
const A=atlas,{p,path,road,water,lot,park}=A.fit
const {cos,sin,hypot,PI,atan2}=Math
const {box:B,cyl:C,ball:E,sign:L,push:T,pop:P}=G
const N=PI/2,ink=0x283238,iron=0x5f686e,white=0xf1ede3,plum=0x542459
const sides=[-1,1]
const space=([u,v])=>p(u,v)
const X=[952,515],shore=[953.6,523.4],hall=[936,646],court=[942,622]
// Keep the existing path through all ten wings. Follow the fringe
// of the spinney to the road before crossing to the forecourt.
const cut=[hall,[939,633],court,[939,601],[944,584],[953,562],[952,548],shore,X]
path('Claycroft Way',cut,4)
// The side path gives a direct cut to the stop without using the carriageway.
path('Cannon Park footway',[[935,520],[937,524],[945,522],shore],3.1)
// Six levels on the lengthy diagonal site between IINM and Claycroft.
// The 2014 application describes access from the north, vehicle entry
// at the south end and a public walking connection to Academic Road.
const car=lot('lynchgate','Lynchgate Car Park',850.6,630.8,33.4,71.2,16.6,-.647)
const end=[866,656]
const link=[[895,546],[897,563],[898,581],[896,599],[891,616],[885,629],[877,647],end]
road('Lynchgate Link',link,5.4)
const loop=A.roads.find(r=>r.name==='Academic Loop Road')
const join=loop.points.at(-2)
A.roads.push({name:'Lynchgate Link Walk',kind:'path',width:4,points:[join,p(854,660),space(end)]})
path('Claycroft North',[end,[884,656],[887,635],[905,630],[926,630],[939,633]],3.6)
// Stream follows the eastern edge of the north car park approach.
// There is a small balancing pond below the service yard.
water('Lynchgate pool',[[858,672],[860,667],[864,666],[867.5,669],[868,673],[866,676],[862,678],[859,677]])
const brook=[[899.5,545],[901.5,559],[902.7,579],[901.2,595],[897,611],[891,625],[884,637],[880.4,646],[880.2,656],[879,670],[876,683],[871.6,694],[868.4,701.8],[864,707],[858,710],[854,713],[852,721]]
water('Lynchgate stream',[...brook.map(([x,y])=>[x-1.14,y]),...brook.slice().reverse().map(([x,y])=>[x+1.14,y])])
park('Claycroft copse',[[906,542],[956,530],[983,553],[974,617],[960,655],[944,654],[932,633],[890,627],[902,598]],0)
const previous=window.building
window.building=(b,lod)=>{
  if(b!==car)return previous(b,lod)
  const {w,d,h}=b
  T(b.x,0,b.z,b.yaw)
  B(0,h*.49,0,w-.43,h*.98,d-.43,0x2c343a,'darkglass')
  B(0,1.41,0,w,2.84,d,0x4d5254,'stone')
  B(0,h-.17,0,w+.065,.27,d+.065,iron,'metal')
  // A light perforated screen hangs clear of each slab edge. Two
  // stair enclosures interrupt the rhythm at the opposite corners.
  for(let side=0;side<4;side++){
    const even=side%2===0,span=even?w:d,offset=-(even?d:w)/2
    T(0,0,0,N*side);T(0,0,offset)
    const count=even?10:22,run=span/count
    if(lod<2)for(let j=1;j<=5;j++){
      B(0,j*2.76,0,span,.19,.31,0xa2aaa8,'stone')
      B(0,j*2.76+.13,.09,span,.06,.14,ink)
      if(!lod)for(let u=2;u<span;u+=6.7)B(u-span/2,j*2.76+2.23,.018,.94,.091,.15,0xf7ebc3,'lit')
    }
    for(let j=0;j<count;j++){
      const u=-span/2+run*(j+.5)
      const col=[0xcfd3cc,0x838f91,0x606e73,0xb7c0c2,0xede9e1,0x989f9e,0x6d7981][(j*3+side)%7]
      const gap=(j+side)%3===0?.72:.42
      B(u,9.581,-.04,run-gap,13.46,.22,col,lod===2?'metal':'rail')
      if(lod<2){
        B(u-run*.5+.024,9.566,-.043,.089,13.601,.225,0xb9c2c0,'metal')
        B(u,1.29,-.072,.341,2.78,.25,0xb6b4a7,'stone')
      }
    }
    P();P()
  }
  for(const side of sides){
    T(0,0,0,side>0?PI:0)
    T(-w*.5+2.56,0,-d/2+1.91)
    B(0,8.672,0,5.12,17.35,4.21,0xb9b7aa,'stone')
    B(0,8.739,-2.123,4.317,16.502,.16,0x517484,'glass')
    B(0,17.37,0,5.406,.162,4.42,iron,'metal')
    if(lod<2)for(let j=-1;j<=1;j++)B(j*1.282,8.661,-2.213,.109,16.66,.116,iron,'metal')
    for(let j=0;j<6;j++)B(0,.283+j*2.769,-2.22,4.34,.1,.138,white,'metal')
    P();P()
  }
  T(0,0,0,PI);T(0,0,-d/2)
  B(.61,1.303,-.106,7.385,2.83,.26,0x172022)
  B(.61,2.785,-.178,8.304,.593,.473,plum)
  L(.61,2.784,-.421,6.48,.46,'LYNCHGATE   /   STAFF PARKING',plum,white)
  for(const k of sides){
    B(.61+1.835*k,1.18,-.28,3.393,2.39,.107,iron,'metal')
    if(!lod)for(let j=0;j<15;j++)B(.61+1.835*k,.107+j*.151,-.34,3.388,.046,.04,0x879497,'metal')
    B(.61+2.99*k,2.417,-.349,.147,.137,.129,0xff723a,'lit')
  }
  B(7.1,4.51,-.21,2.21,2.52,.169,0x185686)
  // A broad white P, raised from the enamel backing.
  B(7.5,4.5,-.307,.284,1.766,.038,white)
  B(7.1,5.24,-.307,.931,.274,.038,white)
  B(7.1,4.474,-.307,.931,.276,.038,white)
  B(6.59,4.857,-.307,.252,.736,.038,white)
  for(const k of sides)B(6.676,4.857+.326*k,-.307,.266,.24,.038,white,'plain',0,0,k*.68)
  B(.32,.067,-2.724,9.33,.128,5.448,0x63625b,'road')
  for(const k of sides)B(.32+4.596*k,.136,-2.728,.09,.014,5.446,0xdfb251)
  B(.432,.136,-3.175,6.517,.015,.18,white)
  B(.432,.136,-1.592,.106,.012,3.069,white)
  B(.32,.066,-5.818,9.33,.05,.766,0x63625b,'road',0,-.135)
  P();P();P()
}
function local([x,z],u,v,yaw){
  return [x+u*cos(yaw)-v*sin(yaw),z+u*sin(yaw)+v*cos(yaw)]
}
function model([x,z],angle,r,fn){
  world.feature(x,z,r,lod=>{T(x,0,z,angle);fn(lod);P()})
}
function crossing(){
  const centre=space(X),yaw=-.195
  // The road markings follow each half of the bend independently.
  // Preserve the middle for pedestrians in both directions.
  for(const side of sides){
    const angle=side<0?-atan2(5,17):-atan2(5,43)
    const xz=local(centre,side*2.25,0,angle)
    world.addBlock(...xz,.36,.29,angle)
    model(xz,angle,4,lod=>{
      B(0,.062,0,1.314,.117,.76,0xc8c4b6,'stone')
      for(const s of sides)C(s*.652,.061,0,.774,.121,.774,0xc8c4b6,'stone')
      B(0,.51,0,.339,.795,.28,0xffd342,'metal')
      B(0,.201,0,.383,.172,.323,ink)
      for(const s of sides){
        B(0,.761,s*.143,.176,.116,.009,white,'plain')
        B(0,.411,s*.143,.146,.048,.009,white,'plain')
      }
      if(lod<2){
        for(const s of sides){
          C(s*.145,.7,0,.395,.07,.395,white,'metal',0,0,N)
          C(s*.187,.7,0,.34,.05,.34,0x0857a1,'plain',0,0,N)
          B(s*.216,.698,0,.025,.037,.232,white,'plain',0,s*.748)
          B(s*.222,.609,s*.04,.024,.021,.117,white)
          B(s*.222,.66,s*.093,.024,.126,.021,white)
        }
        for(const z of [-.43,.43])B(side*.73,.024,z,2.88,.011,.081,white,'plain',side*.104*Math.sign(z))
      }
    })
  }
  model(centre,yaw,7,lod=>{
    if(lod===2)return
    for(const side of sides){
      B(0,.132,side*5.61,2.426,.042,1.384,0xcfa879,'stone')
      if(!lod)for(let i=-9;i<=9;i++)for(let j=-4;j<=4;j++)C(i*.124,.166,side*5.61+j*.143,.056,.025,.056,0xd6b17b,'stone')
    }
  })
}
function footbridge(X,Y,angle){
  const centre=p(X,Y)
  // The path across wet ground stays on its original graph edge.
  model(centre,angle,6,lod=>{
    B(0,.042,0,8.24,.051,3.94,0x7e634c,'wood')
    if(!lod)for(let i=-18;i<=18;i++)B(i*.22,.072,0,.016,.013,3.91,0x594737,'wood')
    for(const k of sides){
      B(0,.104,k*1.83,8.225,.143,.153,0x4b4f47,'metal')
      B(0,1.167,k*1.83,8.314,.088,.151,0x96795d,'wood')
      for(let i=-3;i<=3;i++)B(1.354*i,.58,k*1.83,.085,1.151,.086,0x36453c,'metal')
      if(lod<2)for(let j=1;j<=4;j++)B(0,.234+j*.176,k*1.83,8.153,.036,.043,0x69736e,'metal')
    }
  })
  for(const k of sides)world.addBlock(...local(centre,0,k*1.83,angle),8.228,.15,angle)
}
// Light the walk at irregular intervals. Keep the shared path clear
// for a cyclist and two people pushing a trolley side by side.
function marker(xz,yaw,front,back){
  if(!world.furniture('Claycroft directions',...xz,1.29,.142,yaw))return
  model(xz,yaw,2,lod=>{
    for(const i of sides)B(.54*i,.731,0,.052,1.561,.053,0x373b40,'metal')
    B(0,1.441,0,1.314,.388,.105,plum,'metal')
    B(0,1.639,0,1.332,.018,.11,white)
    if(lod<2){
      L(0,1.441,-.058,1.268,.276,front,plum,white)
      L(0,1.441,.058,1.268,.276,back,plum,white,PI)
    }
  })
}
function trolley(xz,yaw){
  if(!world.furniture('Stray trolley',...xz,.63,1.21,yaw))return
  model(xz,yaw,1.5,lod=>{
    if(lod===2)return
    const steel=0xa7adaf,red=0xb3211a
    for(const i of sides){
      for(const j of sides){
        C(i*.21,.061,j*.407,.109,.042,.109,ink,'metal',0,0,N)
        B(i*.211,.131,j*.403,.038,.128,.036,steel,'metal')
      }
      B(i*.226,.202,0,.033,.035,.92,iron,'metal')
      B(i*.242,.59,.421,.028,.895,.029,steel,'metal',0,-.194)
      B(i*.246,.88,-.038,.028,.036,.937,steel,'metal')
      B(i*.218,.48,-.04,.029,.024,.834,steel,'metal',0,.123)
      C(i*.243,.957,.52,.036,.19,.036,red,'metal',0,.103)
      if(!lod)for(let k=-7;k<=7;k++)B(i*.234,.691,k*.059-.03,.011,.376+.0068*k,.011,steel,'metal',0,0,-i*.057)
      for(let k=0;k<(lod?1:4);k++){
        B(i*.235,.596+.075*k,-.04,.013,.014,.881,steel,'metal',0,.069-k*.014)
        B(0,.596+.075*k,-.486,.477,.014,.021,steel,'metal')
      }
      B(0,.847,.387,.474,.075,.058,red,'metal')
    }
    for(let j=-5;j<=5;j++)B(j*.044,.713,-.484,.011,.334,.014,steel,'metal')
    B(0,.505,-.047,.449,.018,.822,steel,'rail',0,.123)
    B(0,.876,-.484,.502,.027,.03,iron,'metal')
    C(0,1.023,.524,.045,.557,.045,red,'metal',0,0,N)
    // The receipt caught in the small flap.
    B(-.116,.818,.405,.068,.178,.014,white,'plain',0,-.17,.19)
    G.shadow(0,.006,0,.85,1.35)
  })
}
function walkLights(){
  marker(p(940.8,637),PI-.192,'CANNON PARK   ↑','CLAYCROFT   ↑')
  marker(p(917,627),N,'CLAYCROFT   →','LYNCHGATE   ↑')
  marker(p(891.6,558),.04,'LYNCHGATE   P','EXIT   ↑')
  trolley(p(936.26,636.5),-.572)
  for(const [a,b] of cut.slice(1,-1)){
    const [x,z]=p(a+1.895,b)
    if(!world.furniture('Claycroft lamp',x,z,.21,.21))continue
    world.feature(x,z,6,lod=>worldArt.lamp(x,z,-1.38,lod))
    world.lights.push([x,5.56,z,1.525])
  }
  for(const i of sides){
    const point=local([car.x,car.z],2.49*i,37.57,car.yaw)
    if(!world.furniture('Reader',...point,.325,.386,car.yaw))continue
    model(point,car.yaw,4,lod=>{
      B(0,.552,0,.216,1.112,.221,ink,'metal')
      B(0,1.189,0,.31,.436,.284,0x737579,'metal')
      B(0,1.199,.147,.221,.171,.044,0x163745,'darkglass')
      B(0,1.338,.149,.131,.048,.034,0x529f61,'lit')
      // An upstanding barrier pole clears the mouth of the drive.
      B(-i*.25,2.185,0,.11,3.618,.083,white,'metal',0,0,i*.059)
      for(let j=-4;j<=4;j++)B(-i*(.25+j*.024),2.196+j*.409,0,.115,.216,.093,0xbc2b20,'metal',0,0,i*.059)
    })
  }
  for(let j=-1;j<=1;j++){
    const [x,z]=local([car.x,car.z],j*8,36.21,car.yaw)
    world.lights.push([x,3.162,z,1.05])
  }
}
function canopy(){
  const rand=G.rand(13881)
  let n=0
  function tree(X,Y,h){
    const [x,z]=p(X,Y)
    const seed=33101+n++*124
    const dia=h*.036
    if(world.nearestRoad(x,z).gap<1.63||world.blocked(x,z,1.41)||!world.furniture('Claycroft tree',x,z,dia,dia))return
    world.feature(x,z,h,lod=>{
      worldArt.tree(x,z,h,seed,Math.max(1,lod))
      if(lod===2||seed%3===0)return
      const r=G.rand(seed)
      for(let i=0;i<4;i++){
        const t=2*i+r()*.5,c=i%2?0x6a6a3a:0x535c2e
        E(x+cos(t)*.85,.207,z+sin(t)*.84,1.38+r(),1.023+r()*.48,1.376+r(),c,'leaf',t)
      }
    })
  }
  // Slender trees by the culvert. Thick belts on either side of the
  // woodland cut. A local seed leaves town-wide street planting intact.
  for(const [ax,ay,bx,by] of [
    [889,550,889,579],[889,583,878,619],[909,550,909,603],
    [916,542,918,623],[925,543,923,616],[936,540,931,624],
    [945,533,930,607],[960,536,960,605],[966,542,965,631],
    [974,538,975,618],[951,579,949,647],[958,611,957,656],
    [874,614,865,603],[879,632,871,622],[872,687,879,662],
    [882,689,887,664],[894,623,903,598]
  ]){
    const steps=Math.ceil(hypot(bx-ax,by-ay)/5.2)
    for(let i=0;i<=steps;i++)tree(ax+(bx-ax)*i/steps+rand()*4-2,ay+(by-ay)*i/steps+rand()*4-2,7.4+rand()*8.6)
  }
  for(const [u,v] of [...brook,[861,676],[866,675],[860,669],[864,667]]){
    const [x,z]=p(u,v)
    if(world.nearestRoad(x,z).gap<3)continue
    world.feature(x,z,4,lod=>{
      if(lod===2)return
      const random=G.rand((u*710+v)|0)
      for(const i of sides)for(let j=0;j<(lod?8:20);j++){
        const h=.423+random()*.58
        B(x+i*(1.271+random()*.61),h*.43,z+random()*2.7-1.35,.035,h,.042,j%3?0xa08955:0x737444,'grass',random()*2,random()*.49-.24,random()*.68-.34)
      }
    })
  }
}
const before=A.northGrounds
A.northGrounds=()=>{
  before?.()
  crossing()
  walkLights()
  canopy()
  footbridge(880.2,656,0)
  footbridge(868.4,701.8,-atan2(2,14))
}
})()
