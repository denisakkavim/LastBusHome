// Mill Weir • The Benjamin Satchwell. See SATCHWELL.md for evidence and liberties.
// Looking in from the Parade, -X is the right hand shop (112), +Z heads west.
(() => {
'use strict'
const A=window.atlas, standard=window.building, {PI,sin,cos,abs,min,max}=Math
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:S,shadow:shade}=G
const sides=[-1,1], east=PI/2, w=14.4,d=31.8,x=-81.9,z=-235.7
const navy=0x172e4a,ink=0x101c28,blue=0x294768,gold=0xe7b963,brass=0xb3884d,ivory=0xffedd0,
  amber=0xffcb75,cream=0xe9ddc6,white=0xf4edde,clay=0xb0735c,slate=0x44474d,iron=0x262326,
  oak=0x915234,walnut=0x5a3426,ebony=0x2b1b1b,leather=0x873e36,sage=0x466452,
  russet=0x9e4e2e,carpet=0x723939,tobacco=0xc68d53,beer=0xc47524
const name='The Benjamin Satchwell',doors=[-3.6,3.6]
// Split one 29.725 m shop row. Keep its north end, seed and pavement alignment.
const shop=A.buildings.find(b=>b.type==='shops'&&abs(b.z+243.3)<.01&&abs(b.x+88.9)<.01)
if (!shop) throw Error('Missing plot on the Parade at 112–114')
const end=shop.z-shop.w/2
shop.w=z-w/2-end-.025
shop.z=end+shop.w/2
// Keep the street tree but clear its crown from the ceiling at 114.
const pear=A.trees.find(p=>p[0]===-80.1&&p[1]===-236)
if(pear){pear[0]=-79.36;pear[2]=6.73}
const pub={type:'shops',name,x:x-d/2,z,w,d,h:13.25,yaw:east,seed:112114,solid:false}
A.buildings.push(pub)
A.pois.push({name,area:'Leamington',kind:'pub',x:x+2,z:z+doors[0]})
window.building=(b,lod)=>{
  if(b!==pub)return standard(b,lod)
  T(x,0,z,east)
  terrace(lod)
  P()
}
function terrace(lod){
  B(0,.012,-.935,w,.21,1.87,0xa7a099,'paving')
  // A deep, low return carries the bar behind the two taller listed houses.
  B(0,4.02,(d+12)/2,w,.36,d-12,slate,'slate')
  for(let s of sides){
    let u=s*3.6,no112=s<0,pigment=no112?clay:0xebdfca
    B(u,8.545,6,7.2,9.31,12,pigment,no112?'brick':'stone')
    G.roof(u,14.21,6,7.2,2.08,12,slate,'slate')
    if(lod>1)continue
    for(const [y,h,depth,col] of [[3.98,.24,.33,cream],[7.55,.17,.21,cream],[12.93,.2,.3,cream],[13.14,.23,.45,white]]){
      B(u,y,-depth*.35,7.2,h,depth,col,'stone')
    }
    for(let k of sides){
      let a=u+1.72*k
      for(const [cy,h,rows] of [[5.76,2.63,4],[8.8,2.16,4],[11.547,1.18,2]]){
        const low=cy-h/2,high=cy+h/2
        if(lod){B(a,cy,-.04,1.43,h,.09,0x374555,'sash');continue}
        // Deep reveals, 6-over-6 lights, half-height 3-over-3 at the attic.
        B(a,cy,-.041,1.59,h+.17,.105,0x74685d)
        B(a,cy,-.099,1.435,h,.04,0x354555,'glass')
        B(a,low-.087,-.178,1.87,.13,.37,cream,'stone')
        if(no112)B(a,high+.175,-.084,1.77,.196,.147,cream,'stone')
        for(let i=0;i<4;i++)B(a+(i-1.5)*.488,cy,-.151,(i%3?.031:.076),h+.1,.081,white)
        for(let i=0;i<=rows;i++)B(a,low+i*h/rows,-.16,1.55,i===rows/2||i%rows===0?.073:.029,.094,white)
        B(a,cy,12.012,1.37,h,.075,0x454953,'sash')
      }
    }
    shopfront(s,lod)
  }
  B(-6.23,15.19,6,1.36,2.91,.98,clay,'brick')
  if(lod>1){
    B(0,1.84,d/2,w,4.12,d,navy)
    return
  }
  B(-6.23,16.58,6,1.5,.19,1.17,cream,'stone')
  for(let i=-1;i<=1;i++)C(-6.23+i*.44,16.98,6,.32,.64,.32,0x965140,'brick')
  if(lod)return
  baskets()
  B(-.05,7.923,-.232,.087,10.08,.11,ink,'metal')
  // A projecting board is legible while walking *along* the Parade.
  B(6.59,4.57,-.96,.083,.111,2.1,ink,'metal')
  B(6.59,4.905,-.71,.072,.087,1.57,ink,'metal',0,-.464)
  for(let t of sides)B(6.59,4.41,-1.26+t*.43,.04,.351,.04,brass,'metal')
  B(6.59,3.64,-1.26,.131,1.4,1.31,brass,'metal')
  B(6.59,3.64,-1.26,.154,1.34,1.25,navy)
  for(let t of sides){
    T(6.59+.088*t,3.64,-1.26,t*east)
    C(0,.244,0,.682,.035,.682,gold,'metal',0,east)
    E(0,.345,-.02,.275,.295,.109,ink)
    E(0,.129,-.021,.479,.257,.1,ink)
    S(0,-.238,-.017,1.161,.237,'SATCHWELL',navy,ivory)
    S(0,-.455,-.017,1.143,.166,'WETHERSPOON',navy,gold)
    P()
  }
}
function shopfront(side,lod){
  const u=side*3.6
  T(u,0,0)
  B(0,3.36,0,7.198,1.117,.53,navy)
  B(0,3.33,-.31,6.95,.696,.106,ink)
  S(0,3.326,-.371,6.54,.573,'THE BENJAMIN SATCHWELL',ink,gold)
  B(0,3.82,-.121,7.2,.169,.891,navy,'wood')
  B(0,3.713,-.371,7.2,.044,.351,gold,'metal')
  B(0,2.774,-.16,7.2,.116,.617,blue,'wood')
  B(0,2.615,-.09,2.45,.297,.246,navy)
  S(0,2.616,-.22,2.19,.252,'W E T H E R S P O O N',navy,ivory)
  if(lod){
    B(0,1.43,.11,7.19,2.84,.083,0x614535,'glass')
    P();return
  }
  S(0,2.613,.062,.736,.257,'EXIT',0x125842,ivory,PI)
  for(let s of sides){
    // Doors folded back inside the returns. Leave the view out to the Regent.
    T(s*1.174,0,.58,s*east)
    B(0,1.26,0,1.13,2.4,.07,navy,'wood')
    B(0,1.544,-.043,.938,1.534,.03,0x354453,'darkglass')
    B(0,.441,-.039,.865,.398,.064,blue)
    B(.386*s,1.212,-.138,.052,.657,.051,gold,'metal')
    P()
    for(let a of [1.304,3.448]){
      B(s*a,1.391,0,.289,2.78,.52,navy,'wood')
      B(s*a,1.393,-.264,.142,2.002,.038,blue,'wood')
      B(s*a,.306,-.012,.326,.571,.652,ink)
      B(s*a,2.616,-.01,.351,.216,.629,ink)
      B(s*a,2.466,-.118,.359,.052,.496,brass,'metal')
    }
    const a=s*2.381
    B(a,.337,.028,1.905,.689,.335,navy,'wood')
    B(a,.676,-.04,1.977,.092,.579,blue,'wood')
    B(a,2.51,.067,1.903,.381,.11,0xbf8e52,'glass')
    B(a,2.303,-.013,1.941,.078,.296,navy)
    for(let i of sides){
      B(a+i*.482,.367,-.149,.803,.339,.047,blue,'wood')
      B(a+i*.482,.367,-.171,.695,.239,.021,navy,'wood')
      B(a+i*.314,1.72,.029,.062,2,.128,navy)
      B(a+i*.483,2.51,-.008,.193,.193,.043,0x51675f,'glass',0,0,PI/4)
    }
    // Warm transom lights and a glazed menu case just beside each entrance.
    C(a,3.695,-.861,.216,.122,.211,brass,'metal',0,-.49)
    B(a,3.795,-.648,.041,.046,.451,brass,'metal',0,.4)
    C(a,3.617,-.819,.188,.035,.19,amber,'lit',0,-.49)
    if(s===side){
      B(a,1.34,-.09,.574,.954,.115,brass,'metal')
      B(a,1.34,-.16,.519,.907,.037,cream)
      S(a,1.663,-.185,.493,.117,s<0?'CASK ALES':'BREAKFAST',cream,ink)
      S(a,1.325,-.021,.552,.254,side===1?'17:30':'18+',brass,walnut,PI)
      for(let i=0;i<8;i++)B(a,1.521-i*.073,-.182,.409,.016,.012,i%3?walnut:russet)
    }
  }
  S(-1.304*side,1.869,-.29,.246,.151,side<0?'112':'114',blue,ivory)
  P()
}
// Three wide shallow risers. The eye follows a continuous grade between treads.
const floor=(u,v)=>.12+.39*min(1,max(0,min(v-1.8,-u)/1.2,(v-26)/1.2))
const blocks=[[-5.503,14,2.999,19.37]]
const bulbs=[]
for(let v of [2.21,7.58,13.36,19.14,24.92,29.01]){
  for(let u of [-3.18,3.18]) bulbs.push([u,2.73,v,.852])
}
const spots=[
  {x:4.52,z:5.44,title:'In the flyleaf',text:'A phone number, written in pencil. Underneath in blue biro, “He’s got the extension lead. We’ve got his slow cooker.”'},
  {x:-3.71,z:10.83,title:'A round for one',text:'The table number on the app is right. A single garden pea arrives on a blue and white plate. Your phone lights up. “Eaten much today?”'},
  {x:5.43,z:22.08,title:'Two men and a spring',text:'In 1784 Benjamin Satchwell and William Abbott found a second spring in Leamington. Somebody’s pencilled “free refills” under the date.'},
  {x:1.96,z:28.92,title:'The annual fixture',text:'A results sheet on a drawing pin. Landlords 2, Tenants 5. Nobody’s filled in the date for the return leg.'}
]
function room(lod){
  if(lod)return
  B(0,0,d/2,w,.24,d,carpet,'cloth')
  B(0,3.91,d/2,w,.19,d,0xe9cea2,'stone')
  B(0,1.92,d-.122,w,3.84,.242,0xbf8d59)
  for(let s of sides)B(s*7.092,1.92,d/2,.216,3.84,d,0xcf9e6f)
  for(let j=0;j<3;j++){
    let rise=.13*(j+1),edge=.2+.4*j,start=1.8+edge,far=26+edge
    B(-(7.2+edge)/2,.12+rise/2,(d+start)/2,7.2-edge,rise,d-start,walnut,'wood')
    B((7.2-edge)/2,.12+rise/2,(d+far)/2,7.2+edge,rise,d-far,walnut,'wood')
    B(-(7.2+edge)/2,.12+rise,start,7.2-edge,.016,.048,brass,'metal')
    B((7.2-edge)/2,.12+rise,far,7.2+edge,.016,.048,brass,'metal')
    B(-edge,.12+rise,13.9+edge,.041,.016,24.2,brass,'metal')
  }
  B(-4.11,.501,14.399,5.99,.02,22.79,carpet,'cloth')
  B(0,.501,29.36,14,.02,4.27,carpet,'cloth')
  // North bar, shelving on the party wall.
  B(-4.468,1.016,14,.86,1.02,19.37,walnut,'wood')
  B(-4.468,1.575,14,1.08,.113,19.51,oak,'wood')
  B(-6.747,1.84,14,.511,2.663,19.37,ebony,'wood')
  furnish()
}
function animate(t){
  for(let [u,v,yaw,seed] of [[-5.61,10.83,1.36,306],[-3.65,14.84,-1.44,645],[-5.71,21.38,1.94,516]]){
    cast.person({x:u,y:.513,z:v,yaw:yaw+.092*sin(t*.69+v),seed,social:true,rest:1},0)
  }
}
// A two-colour carpet repeat drawn as one little woodcut per ink.
// Quarter rosettes in the corners form a second flower between the stars.
function weave(){
  for(let ink=0;ink<2;ink++){
    const verts=[]
    function tri(...pts){for(let [u,v] of pts)verts.push(u,0,v,0,1,0)}
    function kite(a,b,c,d){tri(a,b,c);tri(c,d,a)}
    for(let j=0;j<8;j++){
      const pt=(radius,offset=0)=>[radius*cos((j+offset)*PI/4),radius*sin((j+offset)*PI/4)]
      if(ink){
        kite(pt(.12),pt(.207,.31),pt(.364),pt(.207,-.31))
        kite(pt(.394),pt(.436,.5),pt(.409,1),pt(.462,.5))
        tri([0,0],pt(.071),pt(.071,1))
      } else {
        kite(pt(.079),pt(.218,.452),pt(.409),pt(.218,-.452))
        kite(pt(.45),pt(.522,.5),pt(.45,1),pt(.491,.5))
      }
    }
    for(let a of sides)for(let b of sides){
      kite([.5*a,.5*b],[.408*a,.495*b],[.289*a,.289*b],[.495*a,.408*b])
      if(!ink)kite([.5*a,.354*b],[.388*a,.335*b],[.313*a,.135*b],[.454*a,.305*b])
    }
    G.define(ink?'satchGold':'satchMoss',verts)
  }
}
weave()
function carpets(){
  function band(u,v,m,n,y){
    for(let j=0;j<n;j++)for(let i=0;i<m;i++){
      const a=u+i*1.161,b=v+j*1.161
      G.satchMoss(a,y+.003,b,1.16,1,1.16,0x373f36,'cloth')
      G.satchGold(a,y+.004,b,1.16,1,1.16,0xbc7447,'cloth')
    }
  }
  band(-3.497,3.64,2,19,.51)
  band(.638,3.64,5,19,.12)
  band(-5.225,27.855,10,3,.51)
  for(let u of doors){
    for(let [a,col] of [[1.813,ebony],[1.694,brass],[1.635,ebony]]){
      B(u,.158-a*.02,.929,2.78-(1.813-a),.011,a,col,'cloth')
    }
    T(u,.154,.922,PI,east)
    S(0,0,0,2.111,.356,'THE PARADE',ebony,brass)
    P()
  }
}
const steps=[5.71,10.44,15.17,19.9,24.63]
for(let v of steps)blocks.push([.106,v,.563,2.16])
function joinery(){
  // Piers mark the former party wall. The open intervals let you cross over.
  for(let v of steps){
    B(.113,1.94,v,.435,3.78,.467,walnut,'wood')
    B(.113,.78,v,.538,1.23,.559,ebony,'wood')
    B(.113,3.58,v,.706,.263,.733,oak,'wood')
    B(.113,3.343,v,.572,.162,.587,oak,'wood')
    B(.113,2.326,v,.47,.053,.479,brass,'metal')
    B(.113,1.589,v,.465,.043,.483,brass,'metal')
    B(0,3.757,v,14.29,.224,.242,walnut,'wood')
    for(let s of sides){
      B(.12,1.338,v+s*.658,.105,.095,.951,oak,'wood')
      B(.12,.74,v+s*.658,.856,1.089,.062,walnut,'rail',east)
      B(.12,.725,v+s*1.071,.115,1.236,.093,walnut,'wood')
      E(.12,1.409,v+s*1.071,.134,.15,.134,brass,'metal')
    }
  }
  for(let s of sides){
    B(s*6.872,.722,15.9,.206,1.388,31.27,walnut,'wood')
    B(s*6.796,1.444,15.9,.191,.088,31.27,brass,'metal')
    B(s*6.8,3.58,15.9,.409,.419,31.39,walnut,'wood')
    B(s*6.664,3.453,15.9,.197,.049,31.37,brass,'metal')
    B(s*1.395,3.738,15.9,.139,.257,31.39,oak,'wood')
    B(s*5.875,3.738,15.9,.138,.256,31.39,oak,'wood')
    for(let j=0;j<25;j++)B(s*6.747,.893,1.038+1.233*j,.094,.842,1.013,oak,'wood')
  }
  B(0,.827,d-.291,14,1.52,.183,walnut,'wood')
  B(0,1.61,d-.363,14,.082,.131,brass,'metal')
  B(0,3.562,d-.322,14,.395,.31,walnut,'wood')
  for(let [u,h,v] of bulbs){
    C(u,3.756,v,.38,.127,.38,walnut,'wood')
    C(u,3.48,v,.037,.517,.037,brass,'metal')
    C(u,3.21,v,.165,.121,.165,brass,'metal')
    E(u,3.019,v,.477,.392,.477,0xffce85,'lit')
    C(u,2.964,v,.521,.061,.521,brass,'metal')
    C(u,2.789,v,.087,.086,.087,brass,'metal')
  }
}
function bar(){
  // Twelve brass handpumps in four banks, each with its own clip.
  const clips=[0xf8c351,0xc24f39,0x39624b,0xe7c27a,0x466276,ivory]
  let rand=G.rand(201810)
  for(let i=0;i<4;i++){
    const v=6.735+4.84*i
    B(-4.42,1.647,v,.483,.046,1.527,iron,'metal')
    for(let j=-1;j<=1;j++){
      const a=v+j*.49
      C(-4.44,1.773,a,.153,.235,.157,brass,'metal')
      C(-4.454,1.948,a,.066,.193,.062,gold,'metal')
      E(-4.471,2.163,a,.091,.273,.089,ebony,'wood',0,0,.136)
      C(-4.347,1.966,a,.239,.056,.239,brass,'metal',0,0,east)
      C(-4.311,1.966,a,.206,.031,.206,clips[(3*i+j+1)%6],'plain',0,0,east)
      C(-4.287,1.966,a,.107,.018,.107,j===0?navy:ivory,'plain',0,0,east)
      B(-4.607,1.799,a,.291,.056,.052,gold,'metal')
    }
    // A low screen at one end of the till, banking brass at the other.
    B(-4.564,1.814,v+1.69,.156,.376,.59,iron,'metal',0,0,-.2)
    B(-4.674,1.814,v+1.69,.027,.315,.515,0x449299,'lit',0,0,-.2)
    B(-4.479,1.027,v,1.002,1.042,4.806,ebony,'wood')
    B(-4.476,1.045,v,1.025,.918,4.727,oak,'wood')
    for(let j of sides){
      B(-3.935,1.039,v+j*1.167,.065,.735,2.12,walnut,'wood')
      B(-3.921,1.04,v+j*1.167,.063,.578,1.946,0x724034,'wood')
    }
    // Four framed mirrors, each playing host to two ranks of bottles.
    B(-6.473,2.207,v,.172,1.836,4.659,brass,'metal')
    B(-6.404,2.207,v,.134,1.727,4.565,0x404646,'darkglass')
    B(-6.318,3.264,v,.831,.27,4.783,walnut,'wood')
    B(-6.093,3.12,v,.28,.033,4.221,amber,'lit')
    for(let y of [1.64,2.289]){
      B(-6.341,y,v,.604,.091,4.532,oak,'wood')
      B(-6.057,y-.026,v,.027,.055,4.532,gold,'metal')
      for(let j=0;j<15;j++){
        let h=.261+rand()*.101, k=v+(j-7)*.296
        let glass=[0x304031,0x946732,0x725b40,0x30454b,0x662d26][rand()*5|0]
        C(-6.213,y+.034+h/2,k,.152,h,.152,glass,'metal')
        C(-6.213,y+.088+h,k,.081,.14,.081,glass,'metal')
        C(-6.213,y+.034+h/2,k,.16,h*.519,.16,j%3?cream:leather)
      }
    }
  }
  B(-3.901,1.485,14,.071,.06,19.43,brass,'metal')
  C(-3.787,.69,14,.058,19.51,.058,brass,'metal',0,east)
  for(let i=0;i<=12;i++)B(-3.926,.677,4.424+1.598*i,.303,.053,.052,brass,'metal')
  B(-6.254,1.026,14,.825,1.203,19.323,walnut,'wood')
  // The card at the end catches your eye as you climb the steps.
  B(-4.492,1.017,4.296,.908,.982,.09,ebony)
  S(-4.492,1.162,4.232,.797,.251,'CASK',ebony,ivory)
  S(-4.492,.919,4.232,.766,.198,'FESTIVAL',ebony,amber)
}
function library(){
  // Above the lower floor. One shelf's never fully full.
  const colours=[navy,leather,sage,russet,walnut,0x7a6650,blue,cream,brass]
  let rand=G.rand(1860)
  T(6.717,.12,5.48,-east)
  B(0,1.65,0,4.314,3.216,.301,ebony,'wood')
  for(let k=0;k<3;k++){
    let u=(k-1)*1.392
    B(u,.437,-.174,1.283,.777,.112,oak,'wood')
    B(u,.437,-.218,1.106,.625,.071,walnut,'wood')
    for(let j=0;j<5;j++){
      let y=.895+j*.397
      B(u,y,-.227,1.384,.061,.41,oak,'wood')
      for(let i=0;i<11;i++){
        if(j===2&&k===1&&i>6)break
        const h=.234+rand()*.116,X=u-.545+i*.109
        B(X,y+.031+h/2,-.243,.104,h,.273,colours[rand()*colours.length|0],'cloth')
        if(i%2)B(X,y+.051+h*.646,-.385,.096,.019,.016,brass)
      }
    }
  }
  B(0,3.052,-.28,4.206,.224,.407,oak,'wood')
  S(0,3.044,-.491,2.42,.199,'LEAMINGTON   •   LOCAL STUDIES',oak,ivory)
  for(let i=0;i<4;i++)B((i-1.5)*1.393,1.664,-.29,.133,3.309,.34,walnut,'wood')
  P()
}
blocks.push([6.489,5.48,1.022,4.457])
// Small relief prints of the Pump Rooms and the church. Each picture frame
// also carries a strip of type, much as the real pub's local exhibits do.
function pictures(){
  let stories=[
    [1.649,'THE PUMP ROOMS','1814'],
    [9.163,'ALL SAINTS','THE OLD TOWN'],
    [12.335,'LILLINGTON LANE','UNION ROW'],
    [15.509,'THE PARISH CHURCH','THE LEAM'],
    [18.681,'THE PARADE','1860'],
    [22.067,'THE SECOND SPRING','ABBOTT  •  SATCHWELL   1784'],
    [25.132,'THE REGENT HOTEL','THE PARADE']
  ]
  for(let [i,[v,title,year]] of stories.entries()){
    T(6.886,2.377,v,-east)
    B(0,0,0,1.971,1.592,.187,walnut,'wood')
    B(0,0,-.104,1.847,1.469,.056,brass,'metal')
    B(0,0,-.139,1.764,1.392,.031,cream)
    B(0,.016,-.174,1.627,.851,.027,0x978675)
    B(0,-.177,-.189,1.605,.398,.017,0x594237)
    E(-.548,.268,-.201,.193,.193,.021,ivory)
    if(i%2&&i!==5){
      for(let j=-1;j<=1;j++){
        let u=j*.302,h=j?.207:.518
        B(u,-.197+h/2,-.217,.367,h,.036,walnut)
        for(let s of sides)B(u+s*.088,-.063,-.247,.061,.19,.036,ivory)
      }
      G.cone(0,.372,-.207,.433,.124,.055,walnut)
    }else{
      B(0,.114,-.222,1.261,.067,.054,ivory)
      G.roof(0,.214,-.203,.649,.163,.093,ivory)
      for(let j=-4;j<=4;j++)B(j*.138,-.062,-.218,.056,.317,.072,ivory)
      B(0,-.236,-.218,1.279,.069,.092,ivory)
    }
    S(0,.543,-.165,1.553,.193,title,cream,walnut)
    S(0,-.551,-.165,1.385,.164,year,cream,walnut)
    P()
  }
}
const booths=[[5.644,9.162],[5.644,12.335],[5.644,15.509],[5.644,18.681],[5.644,22.067],[5.644,25.132],[5.644,29.172],[-5.476,29.172]]
for(let [u,v] of booths)blocks.push([u,v,2.052,2.417])
// Seated silhouettes use bent knees, slight forward lean, bent elbows and
// a different angle of attention on either side of a table.
function regular(seed){
  let coat=[blue,leather,sage,0xc08e37,0x825569][seed%5],skin=[0xc48d6b,0xe3ae7e,0x81513b,0xedad91][seed%4]
  let hair=[0xc89768,ink,walnut,ebony,0xcbbca6][(seed*3)%5]
  for(let s of sides){
    B(.108*s,.521,-.201,.169,.142,.434,navy,'cloth')
    C(.108*s,.284,-.425,.154,.478,.165,navy,'cloth')
    B(.108*s,.088,-.493,.141,.128,.272,iron)
    C(.252*s,.861,-.148,.152,.344,.14,coat,'cloth',0,.224)
    C(.246*s,.777,-.326,.133,.354,.136,coat,'cloth',0,1.362)
    E(.247*s,.825,-.533,.119,.117,.139,skin)
  }
  C(0,.774,-.061,.449,.507,.332,coat,'cloth',0,-.19)
  E(0,.989,-.104,.542,.204,.326,coat,'cloth')
  C(0,1.119,-.129,.143,.193,.139,skin)
  T(.012,1.204,-.18,.295*sin(seed),-.112)
  E(0,0,0,.246,.326,.27,skin)
  E(0,.061,.043,.288,.27,.308,hair)
  if(seed%3)E(0,-.035,.139,.301,.392,.171,hair)
  for(let s of sides)E(s*.048,.016,-.122,.021,.013,.019,iron)
  E(0,-.019,-.124,.046,.063,.054,skin)
  P()
}
function pint(u,y,v){
  C(u,y+.078,v,.099,.156,.097,beer,'metal')
  C(u,y+.163,v,.103,.021,.101,ivory)
  C(u,y+.004,v,.155,.006,.155,brass,'cloth')
}
function lunch(i){
  B(0,.701,0,1.499,.112,.778,walnut,'wood')
  B(0,.75,0,1.565,.064,.831,oak,'wood')
  for(let s of sides){
    C(s*.47,.379,0,.115,.704,.115,iron,'metal')
    C(s*.47,.056,0,.424,.07,.424,iron,'metal')
    pint(s*.477,.781,s*.207)
  }
  B(.131,.957,0,.231,.351,.042,ebony)
  for(let s of sides){
    S(.131,.987,s*.024,.212,.109,String(17+i),ebony,ivory,s>0?PI:0)
    C(-.167,.881,s*.058,.078,.211,.082,s>0?leather:brass)
    C(-.167,.996,s*.058,.066,.049,.068,cream)
  }
}
function seating(){
  for(let [i,[u,v]] of booths.entries()){
    T(u,floor(u,v),v)
    shade(0,.013,0,3.041,3.274)
    for(let s of sides){
      B(0,.265,s*.872,1.833,.449,.634,walnut,'wood')
      B(0,.684,s*1.103,1.88,1.328,.156,walnut,'wood')
      B(0,1.333,s*1.103,1.947,.074,.184,brass,'metal')
      B(0,.423,s*.86,1.776,.127,.484,leather,'cloth')
      B(0,.831,s*1.007,1.772,.69,.172,i%2?leather:sage,'cloth',0,s*.121)
      for(let j=-2;j<=2;j++)E(j*.33,.844,s*.919,.039,.039,.043,brass)
      if(i!==1&&i!==5&&(s===1||i%2===0)){
        T(s*.179,0,s*.819,s===1?.153:PI+.113)
        regular(i*3+s+2)
        P()
      }
    }
    lunch(i)
    P()
  }
}
function dartboard(){
  T(1.76,2.161,31.387)
  B(0,0,0,1.524,1.24,.113,walnut,'wood')
  B(0,0,-.064,1.391,1.121,.036,sage)
  C(0,0,-.121,.985,.102,.985,iron,'plain',0,east)
  for(let i=0;i<20;i++){
    const pt=(a,r)=>[cos(a*PI/10)*r,sin(a*PI/10)*r,-.177]
    G.tri(pt(i,0),pt(i-.5,.398),pt(i+.5,.398),i%2?ivory:ink)
  }
  C(0,0,-.189,.139,.023,.139,sage,'plain',0,east)
  C(0,0,-.206,.076,.02,.076,leather,'plain',0,east)
  B(-1.33,0,0,.791,1.123,.129,ebony)
  S(-1.33,.396,-.082,.712,.15,'501',ebony,ivory)
  B(-1.33,-.06,-.071,.023,.641,.021,ivory)
  for(let j=0;j<7;j++)B(-1.33,-.363+.107*j,-.071,.621,.016,.024,ivory)
  B(1.308,0,0,.72,.839,.071,cream)
  S(1.308,.32,-.047,.68,.119,'FIXTURES',cream,navy)
  for(let j=0;j<6;j++)B(1.307,-.277+.091*j,-.049,.534,.014,.016,j===4?leather:navy)
  P()
}
const tables=[[5.997,1.683],[-5.997,1.683],[1.538,5.71],[1.538,10.44],[1.538,15.17],[1.538,19.9],[1.538,24.63]]
for(let [u,v] of tables)blocks.push([u,v,1.129,1.992])
function breakfast(){
  for(let [i,[u,v]] of tables.entries()){
    T(u,.12,v,i<2?east:i*.013)
    shade(0,.024,0,1.712,2.431)
    C(0,.051,0,.658,.077,.658,iron,'metal')
    C(0,.391,0,.123,.667,.123,iron,'metal')
    C(0,.744,0,1.003,.091,1.003,oak,'wood')
    C(0,.744,0,1.017,.019,1.017,brass,'metal')
    for(let s of sides){
      T(0,0,s*.665,s>0?-.091:PI+.076)
      for(let k of sides){
        B(k*.183,.235,-.156,.051,.461,.051,walnut,'wood')
        B(k*.183,.463,.156,.051,.914,.051,walnut,'wood')
      }
      B(0,.422,0,.457,.078,.442,walnut,'wood')
      B(0,.464,0,.426,.056,.407,sage,'cloth')
      B(0,.816,.153,.396,.174,.069,oak,'wood')
      if((s===1&&!(i%2))||(s===-1&&i===4))regular(i*7+s+3)
      P()
    }
    T(.348,.915,.065,.87*i)
    B(0,0,0,.142,.254,.027,walnut)
    for(let s of sides)S(0,0,s*.023,.138,.137,String(26+i),walnut,ivory,s>0?PI:0)
    P()
    if(i<3){
      C(-.161,.797,.146,.326,.019,.326,blue)
      C(-.161,.807,.146,.278,.018,.278,white)
      E(-.187,.823,.125,.128,.024,.112,ivory)
      E(-.187,.843,.125,.061,.036,.064,0xffac19)
      C(-.101,.839,.182,.042,.123,.042,walnut,'plain',.058,1.53)
      C(.093,.869,.161,.13,.166,.13,blue)
      B(.164,.86,.162,.061,.086,.029,blue)
      C(.093,.954,.161,.117,.006,.117,walnut)
      B(.034,.808,-.212,.319,.029,.212,cream,'cloth',.21)
      T(.034,.826,-.212,PI+.21,-east)
      S(0,-.072,0,.296,.057,'COURIER',cream,ink)
      B(0,.006,0,.283,.074,.011,0x82705a)
      P()
    }else{
      pint(.121,.797,.231)
      if(i%2===0)pint(-.173,.797,-.152)
      B(-.19,.803,.084,.071,.026,.147,navy,'metal',.147)
      B(-.19,.817,.084,.062,.007,.112,i===3?blue:ink,i===3?'lit':'plain',.147)
    }
    P()
  }
}
function baskets(){
  // A pair of hanging baskets, well clear of the walking line.
  for(let s of sides){
    T(s*6.824,2.463,-.51)
    for(let t of sides)B(.129*t,.122,0,.022,.622,.023,iron,'metal',0,0,t*.367)
    E(0,-.154,0,.574,.431,.53,iron)
    C(0,-.091,0,.623,.078,.59,navy)
    for(let j=0;j<13;j++){
      const a=j*2.367,X=.297*cos(a),Z=.275*sin(a),y=-.113*(j%3)
      E(X,y,Z,.211,.244,.213,sage)
      E(X*1.25,y+.029,Z*1.31,.106,.127,.117,[0xc14e54,ivory,0xd48a55][j%3])
    }
    P()
  }
}

function furnish(){
  breakfast()
  carpets()
  joinery()
  bar()
  library()
  pictures()
  seating()
  dartboard()
}

rooms.add({name,x,z,w,d,yaw:east,door:2.3,doors,seamless:true,draw:room,blocks,floor,
           lights:bulbs,spots,sound:'pub',aliases:['Wetherspoon','Wetherspoons','Spoons'],animate})
})()
