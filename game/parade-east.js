// The east pavement from the corner of Clarendon Avenue to Regent Court.
// Source notes, concessions to street compression and shop dates in PARADE-EAST.md.
;(()=>{
'use strict'
const {box:B,cyl:C,ball:E,sign:L,push:T,pop:P}=G
const {PI,cos,sin,round,min,max,abs}=Math,H=PI/2,sides=[-1,1]
const chalk=0xf5f1e5,bone=0xe8e0ce,plaster=0xeeeadd,arch=0xd5c7b0,shadow=0xa49783,
  glass=0x42576b,iron=0x293039,ink=0x24222a,gold=0xe6c08b,black=0x161e22,clay=0x9e604a,
  green=0x164e42,red=0xbe2436,navy=0x143b6e,roof=0x4b505b
// A single opening carries the glazing bars and its two casing strips.
// Flat faces avoid four little boxes per sash and sub-pixel shadow chatter.
{
  const mesh=[]
  function rectangle(x,y,w,h,z){
    for(const k of [0,2,3,0,3,1])mesh.push(x+((k&1)-.5)*w,y+((k>>1)-.5)*h,z,0,0,-1)
  }
  for(let k of sides){
    rectangle(.535*k,0,.065,1.014,-.026)
    rectangle(0,.25*k,.962,.014,-.012)
  }
  G.define('paradeCasing',mesh)
}
// Milliners' forms, lasts and bottles. Each ring has a height measured
// from the foot, radii in x and z, and an optional offset for toe or heel.
// Normals follow the curve across a ring but allow crisp folds between.
{
  function form(name,rings,square=false){
    const m=[],n=name==='Wash'?6:8
    const p=(j,i)=>{
      const [y,w,d=w,x=0,z=0]=rings[j],a=2*PI*i/n
      const f=t=>square?Math.sign(t)*Math.sqrt(abs(t)):t
      return [x+w*f(cos(a)),y,z+d*f(sin(a))]
    }
    const put=(xyz,normal)=>m.push(...xyz,...normal)
    for(let j=1;j<rings.length;j++)for(let i=0;i<n;i++){
      const a=p(j-1,i),b=p(j,i),c=p(j,i+1),d=p(j-1,i+1)
      const normal=k=>{
        const [x,y,z]=p(j,k).map((a,t)=>a-p(j-1,k)[t])
        const [u,,v]=p(j,k+1).map((a,t)=>a-p(j,k-1)[t])
        const q=[y*v,z*u-x*v,-y*u],len=Math.hypot(...q)||1
        return q.map(a=>a/len)
      }
      const f=normal(i),g=normal(i+1)
      put(a,f);put(b,f);put(c,g);put(a,f);put(c,g);put(d,g)
      if(j===1&&i&&i<n-1){
        const down=[0,-1,0]
        put(p(0,0),down);put(a,down);put(d,down)
      }
      if(j===rings.length-1&&i&&i<n-1){
        const up=[0,1,0]
        put(p(j,0),up);put(c,up);put(b,up)
      }
    }
    G.define('parade'+name,m)
  }
  form('Mac',[[0,.5],[.08,.49],[.54,.364],[.82,.46],[.937,.431],[1,.163]])
  form('Last',[[0,.5,.42],[.21,.494,.49],[.39,.411,.464,-.08],[.69,.319,.445,-.163],[.984,.238,.398,-.241]])
  form('Boot',[[0,.49,.483],[.19,.49,.491],[.314,.266,.453,-.192],[.94,.281,.469,-.202],[1,.312,.474,-.193]])
  form('Wash',[[0,.434],[.044,.499],[.801,.5],[.913,.398],[.955,.179],[1,.168]])
  form('Velvet',[[0,.264],[.461,.421],[.689,.5],[.743,.456],[.862,.291],[1,.252]])
  form('Bag',[[0,.423],[.073,.491],[.809,.458],[.947,.338],[1,.298]],true)
}

// Walk south with each shop to your left. In a west-facing lot x decreases.
const rows=new Map([
 [-459.25,[
   [1,3,'',iron],[3,3,'',0x314539],[5,3,'',0x552d2e],[7,3,'',0x273b50],
   [9,3,'ORIENTAL STAR',0x761f27,gold],[11,5,'Coventry Building Society',0x225890],[15,3,'The Edinburgh Woollen Mill',0x244634],
   [17,3,'THE OLD POST OFFICE',0x36433e,gold]
 ]],
 [-425.75,[
   [19,4,'Poundland',0x187575],[21,2,'GREGGS',0x155397],[23,3,'MILLETS',0x163248],
   [31,7,'Boots',navy]
 ]],
 [-373,[
   [33,3,'HOTEL CHOCOLAT',ink],[35,3,'Accessorize',0x57354e,gold],
   [37,4,'M O N S O O N',0x353039],[39,3,'THE BODY SHOP',0x18372d],
   [41,3,'Holland & Barrett',0x37543c],[43,3,'COSTA',0x8e263b],
   [45,3,'Thorntons',0x453332,gold],[47,3,'H.SAMUEL',0x3b3430,gold]
 ]],
 [-327.5,[
   [49,4.3,'SMIGGLE',0x1e728a],[51,4.3,'vodafone',red],[53,2.8,'GOHIL + GREY',0x38464d],
   [55,2.6,'TONI&GUY',black],[57,2.8,'O₂',0x052463],[59,5.6,'NatWest',0x482e68],
   [63,3.9,'Santander',0xcc1523],[67,2.92,'Joules',0x243849],
   [69,3.2,'Specsavers',green],[71,2.99,'CHARNLEY’S',0x2e4153,gold],[73,8.9,'LLOYDS BANK',green]
 ]],
 [-276.5,[
   [75,2.2,'TIMPSON',0x1f456b,gold],[77,5.5,'Clarks',ink],
   [79,5.7,'Nationwide',0x214d90],[83,3.7,'ECCO',chalk,black],[85,6.2,'Zizzi',0x3d4037,gold]
 ]]
])
const priorType=G.paradeTypeface
const fonts=new Map([['L’OCCITANE|'+0xf2ad27+'|'+ink,'bold 48px Georgia,serif']])
for(const row of rows.values())for(const [n,,name,bg,fg=chalk] of row){
  const face=[31,35,45,67,77,85].includes(n)?'italic bold 49px Georgia,serif':
    [9,17,33,37,43,47,73].includes(n)?'42px Georgia,serif':'600 41px "Helvetica Neue",Arial,sans-serif'
  if(name)fonts.set(name+'|'+bg+'|'+fg,face)
}
G.paradeTypeface=(text,bg,fg)=>fonts.get(text+'|'+bg+'|'+fg)||priorType?.(text,bg,fg)

// Resolve anonymous plots once. The normal building closure in world.js
// dispatches at draw time. Collisions must exist before any cell is built.
const gate=atlas.priorsGate
if(gate)gate.install()
const blocks=new Map()
for(const b of atlas.buildings){
  const row=rows.get(b.z)
  if(!row||b.type!=='shops'||b.name||b.venue||abs(b.x+55.1)>.11||b.yaw!==-H||b.d!==14)continue
  const scale=b.w/row.reduce((s,u)=>s+u[1],0),head=row[0][0],front=b.x-b.d*.5
  let offset=b.w*.5
  const units=row.map(([n,v,name,bg,fg=chalk])=>{
    const w=v*scale,x=offset-w/2
    offset-=w
    return {n,v,x,w,name,bg,fg}
  })
  blocks.set(b,{units,scale,head})
  if(!window.world)continue
  for(const {n,x,w} of units){
    if(n<9)world.addBlock(front-.389,b.z-x+w*.156,.786,2.064,0)
    if(n===9)world.addBlock(front-.389,b.z-x-w*.25,.786,1.655,0)
    if(n===49)world.addBlock(front-.21,b.z-x+w*.5,.42,2.496,0)
    if(n===73){
      world.addBlock(front-.41,b.z-x,.828,2.22,0)
      world.addBlock(b.x,b.z+b.w*.5+.403,b.d,.819,0)
    }
    if(n===75)world.addBlock(b.x,b.z-b.w*.5-.159,b.d,.331,0)
  }
}

const old=window.building
window.building=(b,lod)=>{
  const layout=blocks.get(b)
  if(!layout)return old(b,lod)
  T(b.x,0,b.z,b.yaw)
  // Pavement reaches the kerb on each return. Short of the next crossing.
  const extension=layout.head===1?1.96:layout.head===19?-1.96:0
  B(extension,-.134,-2.085,b.w+(extension?3.99:7.9),.241,b.d+4.45,0xb5b0a3,'paving')
  T(0,0,-b.d/2)
  run(layout,b.w,b.d,lod)
  P();P()
  if(gate&&layout.head===49)gate.lowerEntrance(lod)
}

// Shallow display cases fit between the existing pilasters and the
// rear shell, which starts .696 m behind the front face. Signs stay on
// the front plane. All the fittings are within the original footprint.
G.paradeDisplay=dressWindow
function dressWindow(n,pw,i,bg,fg){
  const silver=0xbac4bf, brass=0xd2aa67, rose=0xdc8495, lilac=0x716789, tan=0xb07746
  const panel=G.panel
  const shade=n===67||n===31||n===47||n===51||n===57||n===21?0x343437:0x2e302c
  const back=[19,31,39,41,49,75].includes(n)?'display':'darkglass'
  B(0,1.617,.472,pw,2.182,.049,shade,back)
  for(const s of sides)B(s*(pw*.5-.033),1.589,.273,.061,2.257,.414,bg,'wood')
  B(0,.548,.258,pw,.061,.425,0xab8861,'wood')
  B(0,2.557,.266,pw,.058,.444,black)
  B(0,2.417,.177,pw-.166,.043,.078,0xffedc6,'lit')
  // Layered card backdrops. Darker strips run up the outer edges,
  // leaving the sides of the cabinet visible in an oblique view.
  if(back==='darkglass'&&n!==33){
    const width=pw-.154,warm=[15,37,23,67,77,83,35,49].includes(n),
      pale=[47,53,55,69,71,57,51,21].includes(n),
      tint=n===67?0x355968:n===37?0x946443:n===77?0x69472f:n===83?0x314b4e:
        n===47?0x49372f:warm?0x775047:pale?0x85776b:0x573a2d
    panel(0,1.469,.438,width,1.716,tint,'lit')
    panel(0,2.318,.43,width,.038,0xffcb93,'lit')
    if(n===35||n===49||n===15){
      const paper=n===35?0x57333e:n===15?0x47513b:0x436475
      panel(0,1.465,.415,width*.9,1.69,paper,'lit')
      for(const k of sides)G.tri([0,.626,.404],[k*width*.418,.626,.404],[k*width*.418,2.271,.404],tint,'lit')
    }else if(n===77||n===83){
      const paper=n===83?0x568283:0x8f6345
      for(let j=-1;j<=1;j++){
        const h=1.29-j*.337
        panel(j*width*.289,.622+h/2,.394,width*.263,h,paper,'lit')
      }
    }else if(n===51||n===57){
      panel(0,1.46,.418,width*.925,1.67,n===51?0x7e2527:0x244675,'lit')
      for(let j=0;j<3;j++)C((.066+j*.139)*width,1.767+j*.177,.401,.316-j*.064,.021,.316-j*.064,n===51?0xc6634b:0x5a97ae,'lit',0,H)
    }else if(warm){
      // Two paper hills and a low October sun.
      C(-width*.123,1.543,.426,.603,.017,.603,n===67?0x99a698:0xd2ab77,'lit',0,H)
      G.tri([-width/2,.611,.404],[width/2,.611,.404],[-width/2,1.35,.404],n===67?0x497674:0x9b6c53,'lit')
      G.tri([-width/2,.61,.389],[width/2,.61,.389],[width/2,1.539,.389],n===67?0x294943:0x664539,'lit')
    }else if(pale){
      for(const k of sides)panel(k*width*.433,1.478,.398,width*.053,1.718,0xb29267,'lit')
    }else{
      for(const k of sides){
        panel(k*width*.233,1.776,.416,width*.371,.712,0x38261d,'lit')
        panel(k*width*.233,1.811,.408,width*.294,.043,0x966447,'lit')
      }
    }
  }
  function shelf(y,col=bone,w=pw-.144){
    B(0,y,.241,w,.055,.393,col,'wood')
    B(0,y+.016,.039,w,.029,.025,brass,'metal')
  }
  function shoe(x,y,w,c,k,high=false){
    // Side-on toe, dark welt, overhanging rim and recessed opening.
    const t=high?w*1.36:w*.441,dir=k<0?PI-.24:.24
    T(x,y,.252,dir)
    B(0,.034,0,w,.055,.193,ink,'cloth')
    if(high){
      G.paradeBoot(0,.059,0,w,t,.228,c,'lacquer')
      C(-.193*w,t+.058,0,w*.548,.018,.176,ink)
      B(-w*.212,t-.046,-.104,w*.227,.062,.013,bone)
    }else{
      G.paradeLast(0,.056,0,w,t,.207,c,'cloth')
      E(-.222*w,t+.041,0,.206,.051,.123,ink,'cloth')
      for(const a of [-1,0,1])B(w*.011+a*.04,t*.71+.091-.016*a,0,.016,.018,.146,bone,'wool',0,0,-.446)
    }
    P()
  }
  function tote(x,y,w,c){
    const t=w*.742
    G.paradeBag(x,y,.26,w,t,.237,c,'lacquer')
    for(const k of sides)B(x+k*w*.142,y+t+.056,.222,.022,.189,.036,tan,'wood',0,0,.232*k)
    B(x,y+t+.142,.222,w*.238,.032,.045,tan,'wood')
    B(x,y+t*.56,.137,w*.195,.047,.022,brass,'metal')
  }
  function flacon(x,y,h,w,c,j){
    const z=j%2?.18:.278
    G.paradeWash(x,y,z,w,h,w,c,'lacquer')
    C(x,y+h*1.069,z,w*.48,h*.164,w*.48,j%3===1?ink:brass,'metal')
    panel(x,y+h*.487,z-w*.507,w*.672,h*.292,j%3?chalk:navy)
  }
  function gift(x,y,w,h,c,ribbon){
    B(x,y+h/2,.237,w,h,.304,c,'cloth')
    B(x,y+h/2,.076,w*.099,h,.014,ribbon,'metal')
    B(x,y+h*.417,.074,w,.033,.016,ribbon,'metal')
    for(const k of sides)E(x+k*.058,y+h+.027,.207,.147,.057,.097,ribbon,'cloth',0,0,.318*k)
  }
  function coat(x,c){
    T(x,.669,.261,-.159)
    C(0,-.027,0,.419,.067,.213,brass,'metal')
    C(0,.227,0,.038,.419,.03,brass,'metal')
    C(0,1.403,0,.132,.212,.116,bone)
    E(0,1.541,-.019,.223,.27,.195,0xe7d8bd,'stone',-.307)
    G.paradeMac(0,.4,0,.546,.968,.306,c,'wool')
    E(0,1.239,.003,.532,.213,.221,c,'cloth')
    for(const k of sides){
      B(k*.27,1.019,0,.145,.584,.183,c,'cloth',0,0,k*.153)
      B(k*.294,.748,0,.151,.057,.19,ink,'wool',0,0,k*.153)
      B(k*.072,1.251,-.134,.081,.25,.024,c,'cloth',0,0,-k*.424)
      B(k*.15,.745,-.125,.116,.045,.044,c,'cloth',0,0,k*.32)
    }
    B(0,.922,0,.427,.077,.267,n===67?navy:0x653f32,'cloth')
    B(0,.924,-.147,.101,.057,.019,brass,'metal')
    for(let j=0;j<5;j++)E(0,.576+j*.139,-.147,.03,.031,.025,ink)
    E(0,1.369,-.027,.318,.152,.241,n===37?0xffecd1:navy,'wool')
    B(-.126,1.073,-.153,.123,.574,.061,n===37?bone:navy,'wool',0,0,-.118)
    for(let j=0;j<3;j++)B(-.15,.827+.046*j,-.191,.131,.019,.012,n===37?0x9a3c46:chalk,'cloth',0,0,-.118)
    P()
  }
  function spectacles(x,y,w,c,shape){
    B(x,y,.341,w*.713,.042,.078,silver,'metal')
    for(const k of sides){
      T(x+w*.221*k,y,.185,0,0,.162*k)
      E(0,0,0,w*.439,w*(shape?.319:.366),.061,c,'lacquer')
      E(0,0,-.017,w*.369,w*(shape?.255:.31),.051,shape?0x657674:0x423a36,'darkglass')
      B(k*w*.219,.035,.082,.024,.029,.191,c,'metal')
      P()
    }
    B(x,y+.031,.181,w*.151,.027,.035,c,'metal')
  }
  if(n===21){
    B(0,.778,.254,pw-.213,.374,.368,0xb1b2ab,'metal')
    for(let j=0;j<2;j++){
      const y=.995+j*.391
      shelf(y,silver,pw-.202)
      B(0,y+.045,.219,pw-.261,.039,.294,black,'metal')
      for(let k=0;k<4;k++){
        const x=pw*(k-1.5)*.189
        if(j){
          C(x,y+.139,.224,.109,pw*.151,.171,k%2?0xce8534:0xe3a154,'plain',0,0,H)
          for(const sign of sides)B(x+sign*pw*.034,y+.191,.218,.022,.017,.116,0x9a4d20,'cloth',.529)
        }else{
          E(x,y+.138,.231,pw*.174,.133,.217,k%2?0xc57334:0xd39252,'plain')
          E(x,y+.184,.216,pw*.137,.076,.19,k%2?0xffdfcf:rose,'cloth')
        }
      }
    }
    L(0,1.972,.028,pw*.902,.281,'HOT FROM THE OVEN',navy,chalk)
  }else if(n===33){
    B(0,1.491,.059,pw-.08,1.91,.026,0xb1a381,'wood')
    for(let q of [-1,0,1])B(q*pw*.246,1.45,.032,pw*.202,1.686,.028,q?bone:arch,'cloth',0,0,q*.036)
    L(0,1.723,.004,pw*.729,.37,'OPENING SOON',ink,chalk)
  }else if([11,59,63,79].includes(n)){
    const w=min(pw-.165,1.026)
    B(0,1.453,.228,w+.118,1.765,.357,bg,'metal')
    B(0,1.316,.084,w,1.351,.139,0x898f91,'metal')
    B(0,1.481,.011,.528,.326,.037,ink)
    B(0,1.481,-.015,.442,.264,.033,0x6099ac,'lamp')
    B(0,1.077,.009,.592,.048,.24,ink)
    B(0,.863,.017,.476,.081,.078,ink)
    for(const k of [-1,1])B(k*.309,1.477,-.014,.043,.211,.035,silver,'metal')
    B(.278,1.241,-.037,.165,.048,.066,0x329059,'lit')
    for(let k=-1;k<=1;k++)B(-.051+.048*k,1.113,-.051,.031,.019,.079,0xd9d3bf)
    if(pw>2.1)L(.324*pw,1.81,.035,.645,.257,'CASH',bg,fg)
  }else if([43,85,17].includes(n)){
    B(0,.911,.373,pw-.143,.669,.146,0x793f31,'wool')
    for(let k of sides){
      const dx=.213*pw*k
      C(dx,2.307,.224,.014,.48,.024,iron)
      G.cone(dx,2.099,.227,.316,.252,.305,n===43?0xaa6740:0x97784c,'metal')
      C(dx,1.972,.227,.252,.037,.232,0xffde95,'lit')
      C(dx,.841,.251,.072,.519,.076,iron)
      B(dx,1.121,.231,min(.684,pw*.387),.064,.379,0x905732,'wood')
      C(dx+.085,1.224,.217,.107,.149,.106,k===1?bone:bg)
      C(dx+.085,1.297,.217,.117,.023,.116,ink)
      E(dx-.108,1.178,.227,.188,.054,.176,chalk)
      E(dx-.108,1.224,.218,.131,.056,.121,0xbd7736)
    }
    L(0,1.737,.026,pw*.59,.231,n===85?'P I Z Z A':'COFFEE',bg,fg)
  }else if([31,39,41,45,19].includes(n)){
    for(let j=0;j<2;j++){
      const y=.767+j*.568
      shelf(y,j?bone:bg)
      if(n===31&&!i){
        const x=pw*.261
        B(0,y+.274,.386,.781,.483,.073,0xe5ddcc,'stone')
        if(j)B(0,y+.287,.342,.134,.398,.035,green)
        if(j)B(0,y+.284,.342,.411,.125,.035,green)
        else for(let k=-1;k<=1;k++)flacon(.189*k,y+.028,.323-.053*abs(k),.121,0xe8c594,k+1)
        for(const k of sides)for(let a=0;a<3;a++)flacon((x+.227*a)*k,y+.03,.22+.07*((j+2*a)%3),.133,[0xc7e0d8,0xf4ebd5,0x478f8a][a],a+j)
      }else if(n===45||n===31){
        for(let k=-1;k<=1;k++)gift(k*pw*.269,y+.028,pw*.211,.18+.094*((j+3+k)%3),n===45?[0x6a3320,0xa66f41,0x4f3028][1+k]:[rose,0x8f2750,0xefcfc9][1+k],n===45?brass:chalk)
      }else{
        for(let k=0;k<6;k++){
          const h=.159+.059*((n+j+2*k)%4)
          flacon(pw*((k+.5)/6-.5)*.89,y+.028,h,min(.159,pw*.106),
            [0xb59464,0x86afa1,0x473e35,0xa1b17b,0xc48263,0xdcdbca][(k+n+j)%6],k)
        }
      }
    }
    if(n===31)L(0,2.109,.03,pw*.614,.324,i?'BEAUTY':'PHARMACY',navy,chalk)
  }else if(n===47){
    shelf(.897,ink)
    for(let k=-1;k<=1;k++){
      const x=pw*k*.298,t=k ? .415 : .623,y=k?1.071:1.175
      B(x,(y+.91)/2,.24,pw*.265,y-.91,.363,0xede2cf,'stone')
      G.paradeVelvet(x,y,.264,t*.965,t,.269,k?0x2d2831:0x9b785d,'wool')
      for(const s of sides)B(x+s*t*.135,y+t*.624,.133,.014,t*.621,.017,brass,'metal',0,0,-s*.437)
      E(x,y+t*.289,.114,.054,.084,.023,k?brass:0xfff1be,'lit')
    }
  }else{
    const phones=n===51||n===57
    if(phones){
      shelf(.984,bone)
      B(0,1.314,.299,pw-.223,.627,.159,0xc2bdb2,'stone')
      for(let k=-1;k<=1;k++){
        const x=k*pw*.233
        B(x,1.144,.182,.119,.242,.109,silver,'metal')
        B(x,1.395,.123,.182,.364,.058,ink,'metal',0,-.214)
        B(x,1.402,.096,.15,.294,.021,[0xc67865,0x78c6d4,0x6890b4][1+k],'lit',0,-.214)
      }
    }else if([37,67,15,23].includes(n)){
      const hue=n===37?0xbc324f:n===23?0xad512b:n===67?0xf6be34:0x4b7c75
      const x=pw*.199
      coat(x,hue)
      const q=-.205*pw
      if(n===67||n===23){
        shoe(q,.575,.321,hue,-1,true)
        shoe(q-.238,.583,.239,navy,-1,true)
      }else tote(q,.616,min(.392,pw*.259),n===37?0x924127:tan)
    }else if(n===35||n===49){
      shelf(.802);shelf(1.347)
      for(let j=0;j<2;j++)for(let k of sides){
        const x=pw*.219*k
        if(k<0&&j)continue
        tote(x,.838+j*.554,min(.421,pw*.321),n===35?[tan,0x9b4044,0x473d34][j?2:k>0?1:0]:[rose,lilac,0x46a5a7][j?2:k>0?1:0])
      }
    }else if(n===77||n===83){
      shelf(.834)
      for(let k=-1;k<=1;k++){
        const x=pw*k*.267,y=.867+(1-k)*.221
        B(x,.031+(y+.775)/2,.253,pw*.232,y-.816,.316,0xb39771,'wood')
        shoe(x,y,.47,k===0?0x873428:k===1?0x533829:0xbe7a3e,n===77?1:-1)
      }
    }else if([53,69,71].includes(n)){
      shelf(.967,ink)
      B(0,1.48,.395,pw-.251,.902,.036,n===71?0x624338:0xc4b89f,'wood')
      const w=min(.564,pw*.422)
      if(n===69){
        B(pw*.159,1.51,.287,.042,.946,.064,silver,'metal')
        for(let j=-1;j<=1;j++)spectacles(pw*.159,1.526+j*.294,w,[ink,0x763b2b,0x343a40][j+1],j)
        panel(-pw*.197,1.437,.109,pw*.157,.245,chalk)
        for(let j=0;j<3;j++)panel(-pw*.197,1.496-j*.061,.101,pw*(.041+.029*j),.023,iron)
      }else if(n===71){
        for(let k of sides){
          const x=pw*.214*k,h=k>0?.566:.325
          C(x,1+h*.5,.269,.028,h,.033,brass,'metal')
          C(x,1,.269,.213,.03,.135,brass,'metal')
          spectacles(x,1+h,w*.89,k>0?brass:0x633626,0)
        }
      }else{
        B(0,1.217,.272,.531,.416,.194,ink,'cloth')
        spectacles(0,1.483,w*1.356,ink,1)
      }
    }else if(n===55){
      E(.111,1.817,.349,.61,.964,.112,brass,'metal')
      E(.111,1.817,.317,.552,.916,.09,glass,'glass')
      C(.121,.814,.249,.082,.413,.093,silver,'metal')
      B(.121,1.052,.248,.478,.125,.344,black,'wool')
      B(.121,1.211,.156,.492,.299,.147,ink,'cloth')
      for(const k of sides)B(.121+.261*k,1.182,.224,.062,.058,.295,silver,'metal')
    }else if(n===75){
      shelf(1.042)
      for(let k=-2;k<=2;k++){
        const x=pw*k*.131
        C(x,1.546,.111,.133,.051,.133,k%2?silver:brass,'metal',0,H)
        B(x,1.361,.126,.043,.271,.056,k%2?silver:brass,'metal')
        B(x+.032,1.244,.111,.077,.052,.043,k%2?silver:brass,'metal')
      }
    }
    const copy={15:'WOOL',35:'BAGS',37:'AUTUMN',51:'4G',53:'EYE TESTS',55:'CUT & FINISH',57:'4G',67:'WELLIES',69:'TWO PAIRS',71:'FRAMES',75:'KEYS',77:'AW18',83:'LEATHER'}[n]
    if(copy)L(-.218*pw,1.886,.044,pw*.376,.274,copy,bg,fg)
  }
}

function run({units,scale,head},W,D,lod){
  const near=lod===0,mid=lod===1,upper=head<33,first=head===1,corner=head===33,arcade=head===49
  const bar=(x,y,z,w,h,d,c=chalk)=>B(x,y,z,w,h,d,c,'stone')
  // Beyond the middle cells use one envelope per row. Keep the lower
  // roof between the arcade and the bank so it survives the long view.
  if(lod===2){
    function distant(x,w,h,entry=false){
      const bottom=entry?3.81:0
      B(x,(bottom+h)/2,D/2,w,h-bottom,D,plaster,'stone')
      if(entry){
        const shop=units.find(u=>u.n===59)
        const cut=[shop.x-shop.w*.5,shop.x+shop.w*.5]
        for(const [a,b] of [[x-w/2,cut[0]],[cut[1],x+w/2]])if(b-a>.001)B((a+b)/2,1.92,D/2,b-a,3.85,D,bone,'stone')
      }
      G.roof(x,h+.64,D/2,w,1.334,D-.09,roof,'slate')
      bar(x,h-.172,-.104,w,.283,.332)
      for(let y of h>=12.4?[5.66,8.76,11.59]:[5.66,8.76])B(x,y,-.064,w-.213,1.274,.157,0x777b7c,'stone')
    }
    if(arcade){
      const north=scale*16.8,south=scale*8.9
      distant((W-north)/2,north,13.17)
      distant((south-north)*.5,W-north-south,10.116,!!gate)
      distant((south-W)/2,south,13.24)
    }else distant(0,W,upper?13.47:12.91)
    for(const unit of units)if(unit.name&&(!gate||unit.n!==59))B(unit.x,1.819,-.04,unit.w-.017,3.63,.15,unit.bg)
    return
  }
  function pier(x,y,z,w,h,tall){
    B(x,y,z,w,h,.203,bone,'stone')
    if(!near)return
    for(const k of sides){
      bar(x,y+(h/2-.108)*k,z-.018,w+.132,.214,.245)
      if(tall&&k>0)for(const side of sides)C(x+side*w*.46,y+h/2-.144,z-.13,.145,.078,.145,arch,'stone',0,H)
    }
  }
  function rail(x,y,z,w,fancy){
    B(x,y,z,w,.128,.616,bone,'stone')
    B(x,y+.858,z-.27,w,.06,.068,iron,'metal')
    if(fancy&&near&&G.anthemion){
      B(x,y+.123,z-.27,w,.068,.061,iron,'metal')
      const count=max(1,round(w/.746))
      for(let i=0;i<count;i++)G.anthemion(x+w*((i+.5)/count-.5),y+.496,z-.27,w/count,.728,.016,iron,'metal')
    }else B(x,y+.45,z-.27,w,.773,.035,iron,'rail')
  }
  function bay(x,y,z,w,h,crown,blind,closed){
    B(x,y,z-.014,w,h,.086,closed?arch:glass,closed?'stone':'sash')
    if(!near)return
    bar(x,y-h*.5-.06,z-.075,w+.22,.139,.329)
    if(closed)return
    if(crown){
      bar(x,y+h*.5+.092,z-.04,w+.19,.164,.205,bone)
      bar(x,y+h*.5+.202,z-.094,w+.3,.092,.34)
    }
    if(blind)B(x,y+h/2-.13,z-.118,w+.052,.214,.152,0xd3c8b6,'wood')
    if(h>1.51)G.paradeCasing(x,y,z-.067,w,h,1,chalk,'wood')
  }
  function column(x,z){
    C(x,1.993,z,.237,3.12,.237,chalk,'stone')
    for(let k of sides){
      bar(x,1.993+1.484*k,z,.411,.198,.411)
      C(x,1.993+1.298*k,z,.329,.114,.329,bone,'stone')
    }
  }
  function fan(x,w,z,door,paint=iron){
    C(x,2.51,z,w,.146,w,glass,'darkglass',0,H)
    B(x,1.398,z-.016,w,2.286,.156,door?paint:glass,door?'wood':'sash')
    if(!near)return
    for(let i=-2;i<=2;i++){
      const angle=i*.524
      B(x-.248*w*sin(angle),2.51+.248*w*cos(angle),z-.112,.035,.5*w,.041,bone,'wood',0,0,angle)
    }
    bar(x,2.512,z-.107,w+.111,.091,.14)
    for(let k of sides){
      bar(x+k*(w/2+.052),1.388,z-.053,.134,2.29,.19)
      if(door){
        for(let y of [.984,1.924])B(x+k*w*.238,y,z-.104,w*.384,.743,.055,black,'wood')
        E(x+k*.068,1.25,z-.152,.063,.064,.078,gold,'metal')
      }
    }
  }
  function shell(x,w,h,z,c,entry){
    const depth=D-z,bottom=entry?3.827:3.58
    B(x,(h+bottom)/2,z+depth/2,w,h-bottom,depth,c,'stone')
    if(!entry){
      // Allow the Lower Arcade cabinets to sit behind their glazing bars.
      let left=x-w/2,right=x+w/2
      if(gate&&arcade){
        const u=units.find(u=>u.n===59)
        if(abs(left-u.x-u.w/2)<.001)left+=.67
        if(abs(right-u.x+u.w/2)<.001)right-=.67
      }
      B((left+right)/2,1.734,D/2+.348,right-left,3.814,D-.696,arch,'stone')
    }
    G.roof(x,h+.69,D*.5,w,1.41,D-.18,roof,'slate')
    bar(x,h-.201,z,w,.23,.552)
    if(mid){if(!entry)bar(x,3.741,z,w,.241,.317);return}
    bar(x,h+.134,z,w,.449,.197,c)
    bar(x,h+.38,z,w,.085,.31)
    bar(x,h-.456,z,w,.115,.32,bone)
    if(!entry)bar(x,3.693,z,w,.217,.366)
    if(h>=12.4){
      bar(x,10.491,z,w,.183,.383)
      if(near)bar(x,10.273,z,w,.109,.246,arch)
    }
  }
  function block(x,w,count,h,z,c,firstIndex=0,bank=false){
    shell(x,w,h,z,c,gate&&firstIndex===59)
    const u=w/count
    for(let i=0;i<count;i++){
      const bayNo=firstIndex+i+1,xx=x+u*((count-1)/2-i),width=min(1.326,u*.594),
        tip=corner?(bayNo<=4||bayNo>22||bayNo>10&&bayNo<=16):bank
      bay(xx,5.69,z,width,2.42,tip,corner&&bayNo>=8&&bayNo<=16)
      bay(xx,8.791,z,width,1.875,false,false,corner&&bayNo===6)
      if(h>=12.4)bay(xx,11.57,z,width,1.22)
      if(near&&i%3===0)B(xx,5.56,D+.03,width,2.059,.08,glass,'sash')
    }
    if(near&&corner){
      bar(x,9.964,z-.032,w,.095,.17)
      if(firstIndex===0)for(let j=0;j<12;j++)B(x+w*((j+.5)/12-.5),10.388,z-.109,.15,.193,.139,chalk)
    }
    if(near&&(upper||bank||arcade&&firstIndex===49)){
      const steps=upper?max(1,round(count/3)):bank?1:2
      for(let i=0;i<=steps;i++){
        const xx=x+(w-.37)*(i/steps-.5)
        pier(xx,7.14,z-.069,.315,6.01,true)
        pier(xx,11.672,z-.051,.266,2.13,false)
      }
    }
    if(bank||upper||corner||arcade&&[49,53,63].includes(firstIndex))rail(x,4.196,z-.282,w-.056,corner||bank||firstIndex===49)
    if(near&&h>11.9&&(!bank||x>0)){
      const X=x+w/2-.53
      B(X,h+1.02,6.12,.732,1.172,.786,clay,'brick')
      bar(X,h+1.61,6.12,.844,.142,.918)
      for(let s of sides)C(X+s*.159,h+1.874,6.12,.186,.451,.186,0x9f6250,'stone')
    }
  }
  function stately(x,w){
    T(x,0,0)
    const bw=w*.4
    for(let k of sides)block(k*w*.3,bw,2,13.242,-.232,plaster,73,true)
    block(0,w*.2,1,13.242,-.064,plaster,73,false)
    G.roof(0,7.362,-.172,.289,.374,w*.21,bone,'stone',H)
    rail(0,4.196,-.361,w*.2,false)
    bankFace(w,false)
    P()
  }
  function bankFace(w,side){
    B(0,1.799,.178,w,3.694,.684,bone,'stone')
    const ww=w*.2
    const door=side?-ww:0
    for(let i=-2;i<=2;i++)fan(ww*i,min(ww*.694,1.31),-.222,ww*i===door)
    if(!near)return
    for(let k of sides)column(door+k*(min(.79,ww*.48)+.117),-.51)
    for(let i=0;i<(side?5:3);i++)bar(door,.13+i*.083,-.347,1.725,.176,.948-i*.175)
    bar(door,3.692,-.312,2.394,.316,1.042)
    if(side){
      L(ww*.949,3.422,-.371,ww*1.72,.314,'LLOYDS BANK',green,chalk)
      for(let k of [-1,1]){
        const x=(door+k*(w*.5+1.073))/2,len=w*.5-k*door-1.081
        B(x,.567,-.689,len,.793,.041,iron,'rail')
        B(x,.965,-.69,len,.043,.066,iron,'metal')
        B(x,.338,-.69,len,.04,.061,iron,'metal')
        for(let q of sides)C(x+q*len*.5,.625,-.69,.067,1.097,.067,iron,'metal')
      }
    }else for(let k of sides)L(ww*1.523*k,3.264,-.371,ww*1.87,.367,'LLOYDS BANK',green,chalk)
    if(!side){
      B(0,3.131,-.997,.767,.865,.056,green)
      L(0,3.131,-1.039,.701,.539,'73',green,chalk)
    }
  }
  function returnFace(x,side,h,bank,northEnd){
    T(x,0,D/2,side*H)
    if(bank)bankFace(D,true)
    else if(head===75&&side===1){
      // Timpson has a Regent Street address, visible as you turn the corner.
      B(0,1.728,.075,D,3.722,.169,bone,'stone')
      T(-7.821,0,0)
      const paint=0x1f456b
      B(3.934,1.793,-.088,6.178,3.619,.267,paint,'wood')
      if(near){
        L(3.947,3.161,-.244,5.94,.582,'T I M P S O N',paint,gold)
        B(3.917,2.732,-.172,6.136,.081,.209,gold,'metal')
        B(3.69,1.59,-.233,5.19,1.911,.073,glass,'display')
        for(const k of [.91,1.72,5.386,6.79])B(k,1.519,-.251,.128,2.525,.235,paint,'wood')
        B(4.567,1.449,-.273,1.216,2.447,.033,black)
        B(4.567,1.597,-.312,1.069,2.051,.031,glass,'display')
        B(4.927,1.091,-.366,.067,.31,.097,gold,'metal')
        L(2.634,1.876,-.27,1.614,.376,'KEY CUTTING',paint,chalk)
        L(5.943,1.883,-.281,1.266,.346,'REPAIRS',paint,chalk)
        for(let k=0;k<6;k++){
          const x=1.847+.339*k
          C(x,1.46,-.32,.16,.041,.16,k%2?gold:chalk,'metal',0,H)
          B(x,1.31,-.32,.052,.295,.038,k%2?gold:chalk,'metal')
          B(x+.026,1.195,-.32,.098,.049,.039,k%2?gold:chalk,'metal')
        }
      }
      P()
      fan(.101,1.435,-.041,true)
      T(4.01,0,0)
      const ochre=0xf2ad27
      B(0,1.794,-.089,5.977,3.618,.269,ochre,'wood')
      if(near){
        L(0,3.168,-.236,3.359,.497,'L’OCCITANE',ochre,ink)
        B(0,2.727,-.159,5.985,.071,.196,ink,'wood')
        B(0,1.432,-.241,1.374,2.489,.038,glass,'display')
        B(-.506,1.25,-.291,.046,.473,.086,gold,'metal')
        for(const k of sides){
          B(k*1.795,1.547,-.248,1.985,2.126,.062,glass,'display')
          B(k*1.795,.769,-.284,1.88,.526,.069,ochre,'wood')
          for(let i=-2;i<=2;i++){
            const x=k*1.795+i*.304
            B(x,1.191,-.28,.155,.34,.063,[0xf1bf65,0xc68657,0xe5d3bf][(i+2)%3])
            B(x,1.396,-.28,.082,.095,.048,ink)
          }
        }
      }
      P()
    }
    else {
      B(0,1.667,.092,D,3.831,.145,bone,'stone')
      for(let j=0;j<3;j++)fan(D*(j-1)/4,1.557,-.051,j===2)
    }
    for(let j=0;j<5;j++){
      const xx=D*(j-2)/5
      bay(xx,5.69,-.046,1.34,2.368,bank)
      bay(xx,8.82,-.046,1.31,1.811)
      if(h>12)bay(xx,11.614,-.046,1.272,1.16)
      if(northEnd)pier(xx-D/10,7.14,-.059,.341,6.023,true)
    }
    if(bank||northEnd||head===75&&side===1)rail(0,4.196,-.255,D-.345,bank)
    bar(0,h-.201,-.054,D,.233,.442)
    bar(0,3.775,-.075,D,.188,.449)
    P()
  }
  // One line of lamps and a narrow vestibule throw light back onto the displays.
  function retail({n,w,name,bg,fg}){
    if(!name)return
    const u=w-.146,colour=[31,63,79].includes(n)?chalk:bg,big=n===31||n===19,entry=big?0:-u*.307
    // Stop the inside returns before the adjacent portal glass. The
    // red and blue backboards otherwise poke through from next door.
    const besideArcade=gate&&(n===57||n===63)
    if(near)B(0,1.738,.604,w-(besideArcade ? .182 : .012),3.556,.165,bg,'wood')
    B(0,3.191,.047,u,.738,.257,bg,'wood')
    if(mid){B(0,1.6,.234,u-.153,2.42,.247,glass,'display');return}
    for(const k of sides){
      const trim=besideArcade&&k===(n===57?-1:1) ? .184 : 0
      B(k*(w/2-.062),1.83,.182-trim/2,.112,3.589,.584-trim,colour,'wood')
      B(k*(w/2-.109),3.513,-.137,.192,.233,.263,arch,'stone')
    }
    B(0,3.598,-.045,w-.016,.122,.427,bg,'wood')
    B(0,2.84,-.037,w-.046,.122,.335,bg,'wood')
    B(0,2.796,-.042,w-.312,.04,.086,0xf4c58e,'lit')
    if([31,43,69,85].includes(n)){
      const x=n===31?w/2-.37:-w/2+.223
      B(x,3.544,-.762,.076,.081,1.394,iron,'metal')
      B(x,3.402,-1.089,.062,.27,.053,iron,'metal')
      if(n===31){
        B(x,3.067,-1.083,.166,.794,.267,0x31b855,'lamp')
        B(x,3.067,-1.083,.157,.268,.737,0x32c861,'lamp')
      }else{
        if(n===43)C(x,2.975,-1.061,.817,.139,.817,bg,'wood',0,0,H)
        else B(x,3.011,-1.061,.139,.62,.903,bg,'metal')
        for(let k of sides)L(x+k*.081,n===43?2.975:3.011,-1.061,n===43?.674:.871,.299,n===69?'SPECS':name,bg,fg,H*k)
      }
    }
    if(n===85){
      B(0,2.847,-.611,u-.409,.082,1.036,0x475546,'cloth',0,-.241)
      B(0,2.651,-1.103,u-.414,.166,.062,0x475546,'cloth')
      for(let k of sides)B(k*(u/2-.366),2.64,-.629,.047,.046,1.094,iron,'metal',0,.295)
    }
    const sw=min(n===31?3.77:n===57?1.36:name.length*.3+.27,u-.182)
    L(0,3.194,-.092,sw,[31,57,77,85].includes(n)?.631:.526,name,bg,fg)
    const dw=min(big?2.158:1.164,u*.33)
    B(entry,1.47,.476,dw,2.651,.057,ink)
    const stock=[31,39,19,41].includes(n)
    B(entry,1.554,.439,dw-.131,2.223,.031,n%4===1?0x503f36:glass,stock?'display':'darkglass')
    B(entry-dw*.278,1.22,.389,.045,.547,.074,gold,'metal')
    B(entry,.396,.421,dw-.084,.11,.057,colour,'metal')
    B(entry,1.152,.422,dw-.107,.037,.025,gold,'metal')
    B(entry,2.395,.411,dw-.125,.042,.04,0xe8b787,'lit')
    if(!stock){
      const hue=[43,17,85].includes(n)?0x7e5036:n%4===1?0x503b30:0x34313a
      G.panel(entry,1.82,.411,dw-.199,.902,hue,'lit')
      G.panel(entry,1.81,.402,dw-.255,.745,0x272526,'darkglass')
    }
    B(entry,.16,.221,dw,.073,.531,shadow,'stone')
    B(entry,2.319,.397,dw,.063,.064,colour,'wood')
    // Occasional opening-hours cards. At this scale the printed
    // lines read as marks, so no new shop labels enter the atlas.
    if([11,17,21,31,35,39,43,47,51,55,63,69,77,83].includes(n)){
      const x=entry+(big ? .437 : .036)
      const w=min(.288,dw*.464)
      G.panel(x,1.702,.391,w,.256,n===21?0xf6d795:chalk,'plain',0,0,-.035)
      G.panel(x,1.758,.377,w*.71,.054,bg)
      for(const a of [-1,1])G.panel(x,1.667+a*.023,.376,w*(a>0?.66:.519),.016,ink)
    }
    const cases=big?2:1
    for(let i=0;i<cases;i++){
      const pw=big?(u-dw)/2-.11:u-dw-.16
      const centre=big?(i*2-1)*(dw+pw+.1)*.5:u/2-pw*.5-.082
      T(centre,0,0)
      B(0,1.476,.547,pw+.088,2.7,.071,colour,'wood')
      dressWindow(n,pw,i,bg,fg)
      B(0,.462,.082,pw+.014,.187,.117,colour,'wood')
      B(0,2.458,.035,pw,.062,.072,colour,'wood')
      for(let k of sides)B(k*pw*.48,1.561,.05,.072,2.27,.105,colour)
      P()
    }
  }
  if(corner){
    let p=W/2,i=0
    for(let num of [3,7,6,6,3]){
      const w=W*num/25
      block(p-w/2,w,num,13.033,num===7||i===16?-.031:-.213,i===16?bone:plaster,i)
      i+=num;p-=w
    }
  }else if(upper){
    for(let {n,w,x,v} of units)block(x,w,n===31?9:n===19?5:v,n===11||n===19?13.65:13.38,n%3===0?-.05:-.22,n===11?bone:plaster,n)
  }else if(arcade){
    block(W/2-4.3*scale,8.6*scale,5,13.246,-.113,plaster,49)
    block(W/2-12.7*scale,8.2*scale,6,12.951,-.091,bone,53)
    for(let {n,w,x} of units.slice(5))if(n===73)stately(x,w)
    else block(x,w,n===63?4:2,n===59?11.54:10.121,-.081,n===69?arch:plaster,n)
  }else{
    for(let {x,w,n} of units)block(x,w,n===75?1:n===85?4:3,n===85?11.52:12.87,-.05,n===77?plaster:bone,n)
  }
  for(let unit of units){
    const {n,x,w,bg}=unit
    T(x,0,0)
    if(n<9){
      B(0,1.727,.344,w,3.821,.754,bone,'stone')
      fan(-w*.156,1.43,-.076,true,bg)
      if(near){
        fan(.24*w,1.039,-.076,false)
        if(n<7)for(let k of sides)column(-w*.156+k*.833,-.392)
        for(let i=0;i<3;i++)bar(-w*.156,.149+i*.089,-.37,1.912,.151,.82-.177*i)
      }
    }else if(n===9){
      // The fanlight survives beside a modern shopfront at No. 9.
      B(0,1.739,.321,w,3.806,.68,bone,'stone')
      fan(w*.25,1.384,-.077,true,bg)
      const xx=-w*.238,ww=w*.474
      B(xx,1.662,-.114,ww,2.69,.219,bg,'wood')
      if(near){
        for(let i=0;i<3;i++)bar(w*.25,.149+i*.089,-.37,1.647,.151,.82-.177*i)
        B(xx,1.543,-.231,ww-.141,1.951,.041,glass,'darkglass')
        L(xx,2.775,-.234,ww-.042,.345,unit.name,bg,gold)
        L(xx,1.769,-.256,ww*.747,.298,'BUFFET',bg,chalk)
        for(const k of sides){
          C(xx+k*.528,2.212,-.23,.306,.357,.15,0xc43d23,'lamp')
          B(xx+k*.528,2.014,-.235,.145,.064,.139,gold,'metal')
        }
      }
    }else if(n!==73&&(!gate||n!==59))retail(unit)
    P()
  }
  if(near&&arcade){
    for(let c of [-1,0,1])for(let s of sides)column(W/2-4.3*scale+c*.893+s*.148,-.208)
    bar(W/2-4.3*scale,3.754,-.304,2.884,.178,.838)
  }
  if(first||corner||head===75)returnFace(W/2,1,first?13.38:corner?13.033:12.87,false,first)
  if(arcade||head===75||head===19)returnFace(-W/2,-1,arcade?13.242:head===19?13.38:11.52,arcade,false)
}
})()
