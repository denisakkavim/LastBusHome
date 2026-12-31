// Royal Priors, Leamington · see PRIORS.md. The four pedestrian mouths,
// covered court and escalator share the outdoor map and stream normally.
;(()=>{
'use strict'
const {PI,sin,cos,hypot,max,min,round,atan2}=Math,H=PI/2,D=[-1,1]
const {push:T,pop:P,box:B,cyl:C,ball:E,sign:S}=G
const gate=atlas.priorsGate
if(!gate)return
const chalk=0xf1f0e8,white=0xfffcf1,sand=0xd5cbba,pale=0xe2dfd5,brass=0xb49b6b,ink=0x202e32,steel=0x767e83,
  glass=0x829aaa,silver=0xb4b6b6,warm=0xffe7aa,coal=0x24282a,teal=0x235b61,red=0xaf191f,blue=0x135b8a,wood=0x986541
const oldFace=G.paradeTypeface
G.paradeTypeface=(name,bg,fg)=>{
  if(name==='wilko')return 'bold 51px Georgia,serif'
  if(name==='GAME')return 'bold italic 51px Arial,sans-serif'
  if(name==='Carluccio’s')return 'bold 45px Georgia,serif'
  return oldFace?.(name,bg,fg)
}
const at=(j,n,size)=>size*((j+.5)/n-.5)
const x0=-47.95,x1=-21.02,north=-376,south=-326.32,mid=-34.5,deck=4.16,floor=.035
const escalator={x0:-39.67,x1:-37.382,bottom:-358.65,top:-368.69,last:-371.55}
const upper={x0:-47.97,x1:-39.67,z0:-375.95,z1:-357.45}
const shop={x:-43.08,z:-363.91},lower={x:-25.89,z:-362.1}
// An open two-storey passage. A one-valued height field suffices because
// beneath the short playable balcony are non-enterable shop windows.
function loft(x,z){
  if(z<north||z>upper.z1||x<x0||x>escalator.x1)return
  if(x<=escalator.x0)return deck
  if(z<escalator.last||z>escalator.bottom)return
  return floor+(deck-floor)*min(1,(escalator.bottom-z)/(escalator.bottom-escalator.top))
}
function inside(x,z,m=0){
  if(x< -65-m||x> -16+m||z< -392-m||z>south+m)return false
  return x>x0-m&&x<x1+m&&z>north-m||x>=x1-m&&z> -351.97-m||
    z>=-357-m&&z<=-347+m&&x>=-63-m||gate.inside(x,z,m)
}
// Camera booms can exceed the aperture on a steep downward look.
// Test the ceiling at both ends and keep the player's head in frame.
function view(S,v){
  if(S.room||S.p.onBridge||S.focus()!==S.p)return
  const p=S.p,c=inside(v.x,v.z),standing=inside(p.x,p.z)
  if(!standing&&!c)return
  v.rain=0
  v.indoor=S.hour>7&&S.hour<16.25?.13:.87
  if(!v.lights){
    const d=o=>(o[0]-v.x)**2+(o[2]-v.z)**2
    v.lights=world.lights.filter(o=>d(o)<660).sort((a,b)=>d(a)-d(b)).slice(0,12)
  }
  if(S.first)return
  const ground=loft(v.x,v.z)
  const raised=p.y>2.12
  const mall=v.x> -47.9&&v.x< -21.04&&v.z> -375.76
  const bridge=min(p.z,v.z)< -346.276&&max(p.z,v.z)> -352.247
  const open=!bridge&&mall&&v.x>=-39.74&&v.x<=-29.32&&v.z< -331.95
  const low=gate.inside(v.x,v.z,.35)||gate.inside(p.x,p.z,.35)
  const top=raised?7.41:low?3.253:open?7.227:3.357
  const minY=ground!==undefined&&p.x< -36.9?ground+.49:.32
  const y=min(max(v.y,minY),max(top,minY))
  if(y!==v.y){
    v.y=y
    const target=p.y+1.48+(p.air||0)
    v.pitch=atan2(target-v.y,max(.15,hypot(p.x-v.x,p.z-v.z)))
  }
}
const spots={
  print:{x:-39.14,z:-344.54},camera:{x:-45.21,z:-363.999},counter:{x:-23.81,z:-362.12}
}
const portals={upper:[-63.18,-352],north:[mid,-391.5],lower:[-63.2,gate.centre],south:[-21,-313.41]}
atlas.priors={inside,loft,upper,deck,escalator,portals,spots,view}
const poi=atlas.pois.find(p=>p.name==='Royal Priors')
if(poi)Object.assign(poi,{yaw:H,aliases:'Shopping centre GAME Wilko NatWest Carluccio’s Satchwell Court Upper Mall Lower Mall'})

const decorate=worldArt.decorate
worldArt.decorate=()=>{
  decorate?.()
  const W=world,base=W.surface
  W.surface=(x,z)=>x< -65||x> -16||z< -392||z> -305?base(x,z):loft(x,z)??(inside(x,z)?floor:base(x,z))
  const block=(a,b,c,d)=>W.addBlock((a+b)/2,(c+d)/2,b-a,d-c,0)
  // All four edges of the upper balcony except the escalator landing.
  block(x0,-39.59,-357.78,-357.439)
  block(x0,-39.59,-376,-375.791)
  block(-39.81,-39.57,-375.8,-371.462)
  block(-39.81,-39.57,-368.959,-357.61)
  block(-39.76,-37.356,-371.713,-371.43)
  block(-37.494,-37.22,-371.53,-358.57)
  block(-39.624,-36.957,-376.092,-371.5)
  function store(x,z,r,west){
    const lo=west?x0:x,hi=west?x:x1
    const front=west?x-.277:x,back=west?x0:x1-.34
    for(const s of D){
      const q=z+s*r
      block(lo,hi,q-.13,q+.13)
      block(front,front+.296,min(q,z+s*1.489),max(q,z+s*1.489))
      const n=west?x-2.806:x+2.806,m=z+s*2.97
      block(n-1.047,n+1.047,m-.416,m+.416)
    }
    block(back,back+.34,z-r,z+r)
  }
  store(shop.x,shop.z,5.545,true)
  store(lower.x,lower.z,5.677,false)
  W.addBlock(shop.x-4.244,shop.z,.738,2.817,0)
  W.addBlock(lower.x+4.244,lower.z,.738,2.817,0)
  block(x0,shop.x+.058,north,shop.z-5.545)
  block(x0,shop.x+.058,shop.z+5.545,-357.64)
  block(lower.x,x1,north,lower.z-5.677)
  block(lower.x,x1,lower.z+5.677,-344.45)
  block(x0,-42.72,-347.001,gate.lower.z0-.094)
  block(-21.238,-16.61,-352.06,-335.525)
  block(x0,-42.72,gate.lower.z1+.053,south)
  block(-47.994,-25.517,-326.404,-322.814)
  // Upper Arcade. Solid pillars under each roof rib, outside the main walk.
  const pillar=(x,z,d=.319)=>W.addBlock(x,z,d,d,0)
  for(const s of D){
    W.addBlock(-62.519,-352-s*4.33,.915,.967,0)
    W.addBlock(-52.28,-352-s*4.699,19.61,.601,0)
    for(let j=0;j<4;j++)pillar(-62.083+j*4.696,-352-s*3.414)
  }
  for(const s of D)for(const z of [-374.21,-368.569,-355.43,-348.232,-342.415,-334.46]){
    const x=s<0?-39.74:-29.317
    if(s<0&&z< -357||s>0&&z>=-350)continue
    pillar(x,z,.369)
  }
  W.addBlock(-41.435,-344.47,1.962,2.177,0)
  W.addBlock(-24.732,-319.616,1.534,4.951,0)
  for(let s of D)W.addBlock(-21+s*3.731,-325.608,1.395,.406,0)
  for(const x of [-59.12,-52.35,-45.342])W.lights.push([x,4.745,-351.86,1.442])
  for(const z of [-373,-366,-359,-352,-345,-338,-331]){
    W.lights.push([-33.62,4.447,z,1.694],[-28.484,3.425,z-.16,1.416])
    if(z< -357)W.lights.push([-41.71,7.654,z,1.851])
    else W.lights.push([-40.11,3.548,z,1.547])
  }
  W.feature(-54.18,-352,17,arcade)
  W.feature(mid,-350.96,33,court)
  W.feature(-39.637,-365.89,14,stairs)
  W.feature(-25.41,-320.22,23,satchwell)
}

function rod(a,b,d,col,mat='metal'){
  const [x,y,z]=a,[u,v,w]=b
  C((x+u)/2,(y+v)/2,(z+w)/2,d,hypot(x-u,y-v,z-w),d,col,mat,atan2(x-u,w-z),atan2(hypot(x-u,z-w),v-y))
}
function panel(x,y,z,w,h,d,text,c=ink,letter=white,mat='metal'){
  B(x,y,z,w,h,d,c,mat)
  S(x,y,z-d/2-.017,min(w-.222,text.length*.302),h*.546,text,c,letter)
}
// A continuous curved lantern with a different coloured fan at each end.
function vault(radius,start,len,base,depth,lod,face,panelled){
  const m=16,pts=[]
  for(let j=0;j<=m;j++)pts.push([radius*cos(PI*j/m),base+depth*sin(PI*j/m)])
  const n=round(len/5.031)
  for(let j=0;j<m;j++){
    const [a,b]=pts[j],[u,v]=pts[j+1]
    const dx=(u+a)/2,dy=(v+b)/2,k=hypot(u-a,v-b),angle=atan2(v-b,u-a)
    if(!panelled||j<3||j>12)B(dx,dy,start+len/2,k+.055,.067,len+.041,[0x587480,0x7b9399,0x9eb0b3,0xc4d6dc][min(3,j,m-1-j)],'glass',0,0,angle)
    if(lod===2)continue
    B(a,b-.071,start+len/2,.082,.161,len+.046,white,'metal')
    for(let r=0;r<=n;r++)B(dx,dy-.165,start+r*len/n,k+.075,.196,.132,ivory,'metal',0,0,angle)
    if(face){
      const tone=[teal,0xbe9248,0x46788e,0x558581,0xdcb255,0x4b8095,0x6cb3a8,0xb36c4e]
      const front=start-.719
      B(dx,dy,front,k+.062,.211,.427,chalk,'metal',0,0,angle)
      const inner=[.044*dx,base+.044*(dy-base),front-.071]
      G.tri(inner,[a,b,front-.071],[u,v,front-.071],tone[(j>7?15-j:j)],'glass')
      rod([0,base,front-.148],[a,b,front-.148],.067,chalk)
    }
  }
  if(lod!==2)for(let j=0;j<=n;j++){
    const z=start+j*len/n
    B(0,base-.217,z,radius*2+.346,.182,.164,chalk,'metal')
    if(!lod)for(const s of D){
      rod([s*radius,base-1.123,z],[s*(radius-1.677),base-.216,z],.101,chalk)
      rod([s*radius*.583,base-.151,z],[s*radius*.583,base+depth*.775,z],.056,white)
    }
  }
}
const ivory=0xf6f2e8
function rail(x,y,z,w,a,lod){
  T(x,y,z,a)
  B(0,.061,0,w,.187,.232,chalk,'stone')
  B(0,.205,0,w,.101,.069,0x9aafaf,'metal')
  B(0,.973,0,w,.029,.061,0x99acac,'metal')
  B(0,1.051,0,w,.073,.102,silver,'metal')
  if(!lod){
    const n=round(w/1.525)
    for(let j=0;j<=n;j++){
      const q=w*(j/n-.5)
      B(q,.583,.023,.031,.931,.047,0x67908c,'metal')
      B(q,.287,.027,.116,.287,.143,silver,'metal')
      if(j<n&&j%3===1)B(q+.215,.726,.026,.016,.269,.026,0xc2d9db,'metal',0,0,.459)
    }
  }
  P()
}
function pillar(x,z,h,lod){
  C(x,h*.5,z,.359,h,.359,ivory,'stone')
  if(lod!==2){
    C(x,.21,z,.418,.329,.418,steel,'metal')
    for(const y of [3.927,h-.38]){
      C(x,y,z,.54,.211,.54,chalk,'stone')
      B(x,y+.111,z,.645,.186,.645,ivory)
    }
  }
}
function arcade(lod){
  T(-62.09,0,-352,-H)
  const length=19.613
  B(0,-.083,length*.5,10.006,.254,length,0xccc2af,'stone')
  B(0,7.234,-.081,10.284,.79,1.391,sand,'stone')
  vault(4.94,0,length,7.68,4.818,lod,true,true)
  for(const s of D){
    B(4.877*s,3.714,length/2,.281,7.686,length,sand,'stone')
    B(4.64*s,7.435,length/2,.734,.57,length,ivory)
    B(4.141*s,4.009,length/2,1.766,.303,length,chalk,'stone')
    B(4.33*s,3.328,-.429,.967,6.827,.915,ivory,'stone')
    if(lod===2)continue
    for(let j=0;j<4;j++)pillar(3.414*s,.007+j*4.696,7.472,lod)
    rail(3.285*s,deck,length/2,length-.069,H,lod)
    for(let j=0;j<3;j++){
      T(4.71*s,0,3.294+j*6.394,-H*s)
      const lo=s<0?['PANDORA','JIGSAW','SUPERDRY']:['ERNEST JONES','GAP','Cath Kidston']
      facade(6.319,lo[j],j+s*3+5,lod)
      B(0,5.781,.021,6.239,2.863,.112,glass,'display')
      for(let k=-1;k<=1;k++)B(k*1.773,5.781,-.049,.073,2.863,.094,white)
      P()
    }
    B(2.918*s,.054,9.33,.108,.027,18.589,brass,'metal')
  }
  if(lod!==2){
    B(0,6.816,-.815,9.957,1.337,.274,ink,'metal')
    S(0,6.874,-.972,9.487,1.058,'R O Y A L   P R I O R S',ink,white)
    for(let j=0;j<4;j++){
      const z=j*4.696+.093
      B(0,7.218,z,7.11,.126,.274,steel,'metal')
      B(0,7.126,z,5.61,.086,.219,warm,'lit')
    }
  }
  P()
}
function frontage(c,w,n,lod){
  const rear=0x28424a,pink=0x972960
  const tone=[teal,0xd4af81,brass,0xbc6a4e,pink,0x3e5881]
  for(const s of D){
    const x=s*w*.263,d=w*.411
    B(x,1.632,-.11,d,2.46,.138,rear,'display')
    B(x,.701,-.201,d,.579,.153,c,'metal')
    B(x,2.667,-.212,d,.057,.061,warm,'lit')
    if(lod)continue
    if(n%3===0){
      for(let j=0;j<4;j++){
        const dx=x+at(j,4,d*.89),h=.349+.054*((j+n)%4)
        B(dx,1.044+h/2,-.201,.34,h,.061,tone[(n+j)%6])
        B(dx,1.12+h,-.242,.218,.153,.061,white)
        E(dx,1.12+h,-.283,.081,.076,.029,brass,'metal')
      }
    }else if(n%3===1){
      E(x,2.128,-.208,.197,.248,.124,0xdcbc93)
      const fabric=tone[(n+(s===1?3:0))%6]
      B(x,1.746,-.203,.432,.611,.128,fabric,'cloth')
      for(const k of D)B(x+k*.244,1.802,-.227,.165,.452,.16,fabric,'cloth',0,0,k*.254)
      B(x,1.184,-.232,.436,.558,.119,0x2c3642,'cloth')
    }else{
      B(x,1.82,-.211,d*.707,1.413,.039,white)
      B(x,1.94,-.236,d*.61,.936,.019,tone[(n+(s===1?2:0))%6])
      S(x,1.315,-.244,d*.598,.158,n%2?'LAST FEW':'NEW IN',white,ink)
    }
    B(x+d*.437*s,1.688,-.23,.047,2.588,.057,steel,'metal')
  }
}
function facade(w,title,n,lod){
  const c=title==='M&S'?0x294936:title==='GAME'?0xbc1279:title==='The Entertainer'?0x075b96:[ink,0xf4e5da,0x20343c,0x01366c,0x772f45,red,0x22252a,0xc9dbd1][n%8]
  B(0,1.969,.113,w,3.913,.249,c,'metal')
  if(lod===2)return
  B(0,1.495,-.037,w*.296,2.622,.061,glass,'display')
  B(0,.433,-.102,w,.687,.226,0x3b3937,'metal')
  B(0,1.443,-.134,.062,2.678,.051,silver)
  panel(0,3.233,-.134,w-.024,.941,.249,title,c,c===0xf4e5da||c===0xc9dbd1?coal:white)
  frontage(c,w,n,lod)
}
function court(lod){
  // 48 m north-south gallery. West and east of the lantern, a lower
  // plaster soffit carries the upper row of shops.
  const width=x1-x0,length=south-north,cz=(north+south)/2
  B(mid,-.073,cz,width,.236,length,0xd5c9b5,'stone')
  B(-18.772,-.067,-339.137,4.53,.224,25.578,0xbfaf99,'stone')
  B(mid,9.218,-375.973,10.519,2.911,.392,glass,'glass')
  T(mid,0,0)
  vault(5.25,north,length,8.48,3.971,lod,false,true)
  P()
  B(-44.56,8.56,cz,7.272,.373,length,chalk,'stone')
  B(-23.118,8.56,cz,8.839,.371,length,chalk,'stone')
  if(lod!==2){
    for(let s of D){
      const x=mid+s*5.21
      B(x,8.135,cz,.494,.505,length,white)
      B(x,7.894,cz,.157,.059,length,0xe7f0f2,'lit')
      if(!lod)for(let i=0;i<28;i++)B(x-s*.484,.051,cz+at(i,28,length),.142,.022,1.711,0x887968,'metal')
      B(mid+s*3.55,.046,cz,.114,.019,length-.286,0xaf9874,'metal')
    }
  }
  if(lod!==2){
    // Contrast edging and a central lozenge. Thin strokes sit above
    // the alley mesh and reach across the old diagonal walking line.
    const x=mid+.193
    for(let s of D)B(x+s*2.325,.047,cz,.058,.031,length-.554,teal,'metal')
    for(let i=0;i<9;i++){
      const z=cz+at(i,9,length-1.667)
      B(x,.052,z,.869,.012,.869,0xa89177,'stone',PI/4)
      if(!lod)B(x,.068,z,.703,.019,.703,0xe5d8bc,'stone',PI/4)
      for(let s of D)B(x+s*2.325,.066,z,.38,.015,.38,teal,'stone',PI/4)
    }
  }
  // The two store backs close off the fan-window arcade upstairs.
  // Return a glazed architrave to them rather than facing raw wall.
  T(-43.423,0,-352,-H)
  B(0,5.911,0,9.41,3.589,.131,white,'stone')
  B(0,5.942,-.113,8.708,3.073,.197,glass,'glass')
  if(lod!==2){
    for(let j=-3;j<=3;j++)B(j*1.356,5.937,-.255,.088,3.085,.168,white,'metal')
    for(let y of [4.442,5.762,7.167])B(0,y,-.268,8.798,.081,.156,white,'metal')
    B(0,4.677,-.593,9.247,.177,.39,silver,'metal')
    panel(0,5.973,-.432,7.124,1.251,.283,'SHOPPING CENTRE',teal,white)
    panel(-2.14,4.907,-.452,4.144,.584,.211,'REGENT STREET  →',teal,white)
    panel(2.14,4.907,-.452,4.144,.584,.211,'←  WARWICK STREET',teal,white)
  }
  P()
  // Warwick entrance across the end of the gallery.
  T(mid,0,north+.153,PI)
  B(0,6.354,.154,width,4.543,.239,white,'stone')
  for(const s of D){
    T(s*(s<0?7.912:9.262),0,0)
    if(s<0)facade(10.754,'M&S',1,lod)
    P()
  }
  if(lod!==2){
    panel(0,4.096,-.26,6.131,.699,.336,'WARWICK STREET',teal,white)
    B(0,6.54,-.024,17.24,2.861,.081,0x819aa9,'display')
    for(let i=-5;i<=5;i++)B(i*1.58,6.51,-.091,.099,3.22,.105,ivory)
    S(0,7.289,-.172,4.56,.639,'ROYAL  PRIORS',chalk,teal)
    C(0,5.92,-.208,1.516,.131,1.516,brass,'metal',0,H)
    C(0,5.92,-.293,1.344,.115,1.344,ivory,'stone',0,H)
    if(!lod)for(let i=0;i<12;i++){
      const a=i*PI/6
      B(.563*sin(a),5.92+.563*cos(a),-.357,.046,.114,.03,teal,'metal',0,0,-a)
    }
  }
  P()
  // The natural cut-through runs diagonally south-east through the hall.
  for(const s of D)for(const z of [-374.21,-368.569,-355.43,-348.232,-342.415,-334.46]){
    if(s<0&&z< -357||s>0&&z>=-350)continue
    pillar(s<0?-39.74:-29.317,z,8.117,lod)
  }
  for(const s of D){
    const x=s<0?-39.725:-29.275
    const w=s<0?3.472:3.476
    B(x+s*w/2,3.998,cz,w,.301,length,chalk,'stone')
    if(s>0||lod===2)rail(x,deck,cz,length,H,lod)
    else{
      rail(x,deck,-342.156,31.368,H,lod)
      rail(x,deck,-363.76,10.411,H,lod)
      rail(x,deck,-373.771,4.435,H,lod)
    }
    B(x+s*w*.52,8.17,cz,w*1.134,.174,length,chalk)
    if(lod!==2)for(let j=0;j<12;j++){
      const z=cz+at(j,12,length)
      C(x+s*w*.481,3.808,z,.251,.077,.251,warm,'lit')
      C(x+s*w*.481,8.045,z,.25,.09,.25,warm,'lit')
    }
  }
  B(-45.45,3.991,-366.89,5.17,.298,18.43,chalk,'stone')
  B(-23.09,3.986,-336.283,13.192,.313,20.256,white,'stone')
  // Bridge across the atrium. Keep both approaches open below.
  B(mid,4.016,-349.35,10.61,.292,3.416,chalk,'stone')
  for(let s of D)rail(mid,deck,-349.35+s*1.674,10.512,0,lod)
  if(lod!==2){
    T(mid,0,-347.537,PI)
    panel(0,3.993,.003,6.848,.744,.144,'WARWICK STREET   ↑',teal,white)
    P()
    panel(mid,3.993,-351.137,7.718,.744,.144,'REGENT STREET    ↗',teal,white)
  }
  function stall(x,z,y,a,w,label,n){
    T(x,y,z,a);facade(w,label,n,lod);P()
  }
  for(const [z,w,text,n] of [[-372,7.912,'The Entertainer',1],[-352.49,7.6,'CLINTONS',5],[-346.31,4.67,'ANN SUMMERS',2]])
    stall(-25.977,z,0,-H,w,text,n)
  for(let i=0;i<7;i++)stall(-25.878,-372.349+7.049*i,deck,-H,7.041,['NEW LOOK','TOPSHOP','JIGSAW','Claire’s','M&S','M&S','M&S'][i],i+2)
  for(const [z,w,text,n] of [[-372.686,6.37,'ANIMAL',1],[-354.875,6.911,'THREE',6],[-348.15,6.416,'GAP',3],[-341.45,6.973,'SUPERDRY',4],[-334.45,7.014,'MUFFIN BREAK',1],[-328.623,4.61,'PANDORA',7]])
    stall(-43.107,z,deck,H,w,text,n)
  for(const [z,w,text,n] of [[-342.95,8.03,'TOPMAN',0],[-335.565,6.7,'PATISSERIE VALERIE',1]])stall(-42.746,z,0,H,w,text,n)
  for(const [z,w,text,n] of [[-348.264,7.476,'VISION EXPRESS',3],[-339.968,9.057,'M&S',0]])stall(-21.204,z,0,-H,w,text,n)
  B(-18.648,4.124,-335.76,4.746,8.272,.28,chalk,'stone')
  T(-18.754,0,-335.59,PI)
  if(!lod)panel(0,2.769,-.115,4.517,.614,.18,'LIFTS    /    CAR PARK',teal,white)
  for(let s of D){
    B(s*.626,1.377,-.117,1.212,2.769,.067,steel,'metal')
    B(s*1.353,1.419,-.145,.194,2.819,.086,silver,'metal')
  }
  P()
  T(-16.793,0,-330.829,-H)
  facade(8.956,'FOOD TO GO',0,lod)
  P()
  T(-24.286,0,-344.52,PI)
  facade(5.386,'NEW LINES',2,lod)
  P()
  if(lod!==2){
    for(let x of [-18.089,-21.782,-25.126])for(let z of [-327.53,-331.82,-335.35])
      C(x,3.771,z,.226,.085,.226,white,'lit')
    T(-42.75,0,gate.centre,H)
    panel(0,4.095,-.378,6.398,.75,.242,'LOWER ARCADE  ↑',teal,white)
    P()
    T(-43.124,0,-352,H)
    panel(0,4.019,-.184,6.387,.69,.279,'THE PARADE   ↑',teal,white)
    P()
  }
  // End sign and links. Inside to left, Satchwell Court to right.
  B(mid,6.054,south-.154,26.964,4.287,.337,sand,'stone')
  B(-21.902,6.054,south-.189,10.372,4.291,.349,chalk,'stone')
  B(-36.63,1.866,south-.112,22.219,3.869,.336,sand,'stone')
  if(lod!==2){
    panel(-21.022,4.199,south-.284,8.487,.919,.399,'SATCHWELL COURT   ↑',teal,white)
    panel(-34.974,4.196,south-.284,11.03,.913,.381,'←  LOWER PARADE',teal,white)
    stall(-36.575,south-.414,0,0,11.982,'MARKS & SPENCER',0)
    stall(-28.077,south-.412,0,0,4.921,'FOOD',0)
  }
  retail(shop.x,deck,shop.z,5.545,H,true,lod)
  retail(lower.x,floor,lower.z,5.677,-H,false,lod)
  machine(lod)
}
// The poster and the spines on the pre-owned stand share an original
// little bus cut-out. Draw each cover with one instance of this shape.
{
  const outline=[]
  const patch=(a,b,c,d)=>{
    for(const [x,y] of [[a,b],[a,d],[c,d],[a,b],[c,d],[c,b]])outline.push(x,y,0,0,0,-1)
  }
  patch(-.48,.378,.48,.456)
  patch(-.48,.051,.48,.163)
  patch(-.48,-.331,.48,-.203)
  for(const s of D){
    patch(.426*s,-.294,.48*s,.397)
    patch(.24*s,-.417,.391*s,-.309)
    patch(.175*s,.111,.216*s,.414)
  }
  patch(-.034,-.276,.038,.081)
  G.define('nightBusCover',outline)
}
function placard(x,y,i,game){
  if(game){
    const shade=[0x35546c,teal,0x3d3152][i]
    B(x,y,-.229,.761,1.081,.046,shade)
    G.nightBusCover(x,y+.061,-.271,.541,.624,.12,i===1?0xedae55:0xf5dbad,'plain')
    S(x,y-.367,-.266,.668,.112,i===0?'LAST BUS':i===1?'NIGHT RUN':'EARLY SHIFT',shade,white)
  }else{
    const shade=i?0xe3b573:0xa0beb8
    B(x,y,-.239,.632,.842,.056,steel,'metal')
    B(x,y,-.274,.564,.78,.043,white)
    B(x,y,-.305,.441,.617,.02,shade)
    C(x-.063,y+.114,-.324,.193,.026,.193,0xf0df97,'plain',0,H)
    G.tri([x-.217,y-.304,-.349],[x+.203,y-.304,-.349],[x+.041,y+.011,-.349],teal)
    S(x,y-.471,-.282,.589,.094,'FRAMES',white,ink)
  }
}
function product(x,y,z,j,t,k,side,game,col){
  T(x,y,z,t*H)
  if(game){
    const c=side<0?0x416e96:0x668a54
    B(0,0,0,.208,.294,.124,c,'metal',0,-.092)
    G.panel(0,-.011,-.082,.183,.229,col,'plain')
    if((j+k)%3===0)G.nightBusCover(0,-.012,-.087,.15,.168,.08,0xffedbf,'plain')
    else{
      G.panel(.007,-.012,-.088,.062,.153,white,'plain',0,0,j%2?.467:-.467)
      G.panel(.001,-.106,-.089,.157,.026,ink,'plain')
    }
    G.panel(0,.119,-.082,.148,.017,ivory,'plain')
  }else if(k===2&&side<0){
    B(0,.017,.012,.207,.305,.122,silver,'metal')
    G.panel(0,.023,-.063,.168,.259,chalk,'plain')
    G.panel(0,.023,-.071,.122,.196,col,'plain')
  }else if(k===1||side>0&&k===2){
    const tone=(j+k)%3===0?teal:(j+k)%3===1?ivory:0xc55447
    C(0,-.025,.003,.167,.223,.167,tone,'metal')
    C(0,.097,.003,.169,.031,.169,silver,'metal')
    B(0,.014,-.08,.107,.065,.016,creamLabel)
  }else{
    B(0,-.016,.006,.211,.238,.142,col)
    G.panel(0,.032,-.071,.193,.054,white,'plain')
  }
  P()
}
const creamLabel=0xeadabd
function retail(x,y,z,r,a,game,lod){
  T(x,y,z,a)
  const clr=game?0xba1a7e:0xb32324,depth=4.775
  for(const s of D){
    B(s*r,1.989,depth/2,.261,3.991,depth,white,'stone')
    B(s*(r+1.495)/2,1.946,.077,r-1.493,3.876,.196,coal)
    B(s*(r+1.495)/2,1.682,-.084,r-1.687,2.444,.121,glass,'darkglass')
    B(s*(r+1.495)/2,1.569,.29,r-1.599,2.414,.256,clr)
    B(s*1.447,1.463,-.043,.138,2.925,.324,steel,'metal')
    if(lod===2)continue
    for(let j=0;j<3;j++){
      const u=(2.298+j*1.201)*s
      B(u,1.724,-.167,.955,1.587,.059,game?[teal,0xc39339,0x251549][j]:[chalk,red,white][j])
      B(u,1.812,-.203,.76,1.059,.041,game?0x784685:j===1?0xe59364:0xd9ceb7)
      if(!lod){
        placard(u,1.812,j,game)
        S(u,1.122,-.232,.691,.167,game?['PREOWNED','TRADE IN','BUNDLES'][j]:['£1','3 for 2','£2'][j],game?clr:white,game?white:red)
      }
    }
  }
  B(0,1.953,depth,r*2,3.917,.349,game?0x563550:chalk)
  B(0,3.727,depth/2,r*2,.246,depth,white,'stone')
  B(0,-.011,depth/2,r*2,.024,depth,game?0x67515a:0x968a79,'stone')
  if(lod!==2){
    panel(0,3.287,-.076,r*2-.014,.956,.375,game?'GAME':'wilko',clr,white)
    S(0,2.509,depth-.208,5.247,.546,game?'TRADE IN   /   PLAY':'Home from home',game?0x563550:chalk,game?white:clr)
    for(const s of D){
      B(s*2.97,.702,2.809,.844,1.369,2.068,game?ink:chalk,'metal')
      B(s*2.97,1.432,2.809,.896,.132,2.155,clr,'metal')
      for(const t of D)for(let k=0;k<3;k++){
        const dx=s*2.97+t*.43,dy=.344+.395*k
        B(dx,dy,2.809,.224,.064,2.092,silver)
        if(!lod)for(let j=0;j<8;j++){
          const tone=[teal,0x9c426e,0xe0be8e,0x6379ac,0xede7ca,red,0x45263c]
          const col=tone[(j+3*k+(s===1?2:0))%tone.length],az=2.809+at(j,8,1.969)
          product(dx+t*.036,dy+.188,az,j,t,k,s,game,col)
        }
      }
      B(s*2.567,3.583,2.37,4.36,.072,.284,warm,'lit')
      S(s*2.971,1.41,1.68,.741,.158,game?'2 for £10':s<0?'Frames':'Kitchen',clr,white)
    }
    B(0,3.536,2.07,.29,.082,3.01,white,'lit')
    if(!lod){
      for(let side of D){
        // A coloured band of departments over the wall stock.
        const x=side*(r-.184)
        T(x,0,depth*.51,-side*H)
        panel(0,2.896,-.074,depth-.48,.479,.13,game?(side===1?'PREOWNED':'ACCESSORIES'):(side===1?'STATIONERY':'HOME'),clr,white)
        B(0,1.565,-.093,depth-.503,2.036,.181,glass,'display')
        for(let j=-1;j<=1;j++)B(0,1.545+j*.503,-.156,depth-.232,.07,.432,steel,'metal')
        P()
        // Labels, retail trays, a demonstration controller, actual pans.
        if(game){
          for(let j=-1;j<=1;j++){
            const u=side*2.97,z=2.809+j*.563
            B(u,1.574,z,.542,.198,.478,j===1?teal:j?ink:white,'metal')
            B(u,1.631,z-.244,.401,.048,.019,0xbbbfbc)
          }
        }else{
          for(let j=-1;j<=1;j++){
            const u=side*2.974,z=2.821+j*.582
            if(side<0){
              B(u,1.836,z,.098,.697,.472,silver,'metal')
              G.panel(u+.058,1.838,z,.415,.625,white,'plain',H)
              G.panel(u+.07,1.838,z,.315,.513,j<0?teal:j?creamLabel:0x759bad,'plain',H)
              if(j===-1){
                B(u,1.829,z-.214,.46,.674,.078,silver,'metal')
                G.panel(u,1.838,z-.262,.391,.597,white,'plain')
                G.nightBusCover(u,1.85,z-.275,.322,.37,.04,red,'plain')
              }
              continue
            }
            C(u,1.641,z,.428,.252,.428,j!==1?0x435058:teal,'metal')
            C(u,1.783,z,.447,.055,.447,silver,'metal')
            C(u,1.851,z,.072,.086,.072,coal,'metal')
            B(u+side*.329,1.732,z,.413,.074,.064,coal)
          }
        }
      }
      for(const s of D){
        const u=s*3.904,bg=game?0x382e42:0xf0e9d7
        B(u,2.085,depth-.226,2.082,2.715,.138,bg,'wood')
        S(u,3.061,depth-.311,1.826,.253,game?s<0?'PRE-OWNED':'THIS WEEK':s<0?'HOME':'STUDENT',bg,game?white:clr)
        if(game){
          G.nightBusCover(u,2.123,depth-.312,1.158,1.289,.14,s<0?0xcd86bd:0x97c5b9,'plain')
          S(u,1.248,depth-.319,1.65,.197,s<0?'2 FOR £10':'LAST BUS HOME',bg,white)
        }else{
          B(u,2.014,depth-.311,1.227,1.638,.053,steel,'metal')
          G.panel(u,2.014,depth-.353,1.108,1.522,white,'plain')
          G.panel(u,2.014,depth-.37,.901,1.239,0xb0c8c8,'plain')
          G.nightBusCover(u,2.081,depth-.383,.647,.804,.041,red,'plain')
          S(u,.998,depth-.328,1.446,.216,'Photo frames',bg,clr)
        }
      }
      if(game){
        for(const i of D){
          const u=i*.776,m=i<0?ink:0xcf447c
          B(u,1.125,4.063,.345,.158,.106,m,'metal',0,.37)
          for(const k of D)E(u+.158*k,1.113,4.045,.107,.23,.124,m,'metal',0,0,k*.199)
          for(const k of D)E(u+.065*k,1.104,3.996,.051,.049,.056,0xa1a5af)
          B(u-.119,1.152,4.001,.061,.026,.114,coal)
          B(u-.119,1.152,3.998,.021,.069,.113,coal)
          for(let j=0;j<4;j++)E(u+.121+.038*cos(j*H),1.148+.038*sin(j*H),3.974,.018,.018,.02,silver)
        }
      }else{
        for(const s of D){
          B(.834*s,1.226,4.099,.076,.447,.134,ink)
          B(.834*s,1.438,4.057,.493,.281,.073,coal)
          B(.834*s,1.434,4.014,.41,.216,.038,teal,'glass')
          B(.83*s,1.069,3.961,.169,.119,.194,steel,'metal',0,.43)
        }
      }
    }
    B(0,.467,4.244,2.817,.941,.738,game?ink:clr)
    B(0,.966,4.244,2.928,.058,.872,game?silver:white)
    if(!lod)for(let i of D){
      B(i*1.266,.587,3.832,.118,.86,.077,game?ink:chalk)
      B(0,.22,3.828,2.571,.121,.069,game?0xba1a7e:chalk)
      S(0,.598,3.835,1.963,.258,game?'BUY  /  SELL  /  TRADE':'wilko',game?ink:clr,white)
    }
    B(0,1.325,4.422,2.207,1.154,.275,game?ink:clr)
    B(0,1.346,4.259,1.938,.934,.056,game?0x314674:0xe0d6ba,game?'darkglass':'wood')
    if(!lod){
      S(0,1.505,4.21,1.357,.279,game?'PLAYER  1':'Returns',game?teal:red,white)
      S(0,1.154,4.21,1.213,.117,game?'PAD CHECK':'Keep your receipt',game?ink:chalk,game?white:red)
    }
  }
  P()
}
function stairs(lod){
  const {x0:a,x1:b,bottom,top,last}=escalator,len=bottom-top,height=deck-floor
  const x=(a+b)/2,w=b-a
  const t=atan2(height,len),slope=hypot(len,height),midZ=(bottom+top)/2
  B(x,2.004,(top+last)/2,w,4.197,top-last+.179,silver,'metal')
  B(x,deck-.033,(top+last)/2,w,.063,top-last+.085,steel,'metal')
  for(const s of D){
    B(x+s*w*.5,2.486,midZ,.194,.817,slope,silver,'metal',0,t)
    B(x+s*w*.5,3.146,midZ,.109,.147,slope,coal,'wood',0,t)
    B(x+s*w*.5,.517,bottom,.203,.908,.466,steel,'metal')
    if(lod!==2){
      C(x+s*w*.5,.788,bottom+.165,.524,.227,.52,ink,'metal',H,H)
      E(x+s*w*.5,.564,bottom+.323,.11,.104,.103,s===1?0x87c366:red,'lit')
    }
  }
  B(x,1.866,midZ,w,.307,slope,steel,'metal',0,t)
  for(const s of D){
    B(x+s*w*.5,2.476,midZ,.112,.903,slope,0x739193,'metal',0,t)
    B(x+s*w*.5,2.887,midZ,.078,.06,slope,ivory,'metal',0,t)
    B(x+s*w*.5,2.133,midZ,.135,.171,slope,coal,'metal',0,t)
  }
  G.tri([b-.01,floor,bottom],[b-.01,floor,top],[b-.01,deck,top],silver,'metal')
  B(b+.012,1.637,(top+last)/2,.191,3.28,top-last+.149,steel,'metal')
  if(lod===2)return
  for(let j=0;j<27;j++){
    const z=bottom-len*(j+.5)/27,h=floor+height*(j+.554)/27
    B(x,h-.103,z,w-.03,.194,len/27+.01,0x626564,'metal')
    if(!lod)B(x,h-.005,z+len/54-.017,w-.079,.031,.052,0xebbd42,'metal')
  }
  B(x,3.998,last,w,.314,.301,ivory)
  rail(x,deck,last,w,0,lod)
  rail(b,deck,(top+last)/2,top-last,H,lod)
  B(-38.211,2.077,-373.677,2.762,4.166,4.36,white,'stone')
  T(-36.805,0,-373.656,H)
  panel(0,2.466,-.113,4.201,1.349,.24,'GAME',0xab1a6f,white)
  panel(0,1.392,-.107,4.159,.651,.243,'UPSTAIRS  →',ink,white)
  P()
  T(-37.218,0,-367.11,H)
  // The stationary stair doubles as the temporary pedestrian route.
  B(0,1.462,-.058,2.676,1.988,.067,teal)
  S(0,1.956,-.109,2.42,.288,'UPPER MALL',teal,white)
  S(0,1.504,-.109,2.17,.239,'GAME   ·   TOPSHOP',teal,white)
  S(0,1.129,-.109,2.24,.218,'NEW LOOK   ·   M&S',teal,white)
  S(0,.79,-.109,1.291,.197,'STAIRS  →',teal,white)
  P()
  B(-39.649,2.063,-366.76,.209,4.098,18.293,teal,'metal')
  B(-43.768,2.064,-357.602,8.379,4.107,.293,white)
  B(-43.768,6.105,-357.786,8.397,3.899,.286,chalk,'stone')
  for(const x of [-42.617,-40.065])B(x,4.172,-366.622,.064,.025,17.746,brass,'metal')
  for(let i=0;i<8;i++)B(-41.33,4.17,-358.734-i*2.28,.327,.025,.326,brass,'metal',PI/4)
  panel(-41.437,6.256,-357.962,2.813,1.319,.105,'GAME',0xb41382,white)
  panel(-41.437,5.201,-357.963,2.713,.658,.114,'TRADE IN   →',ink,white)
  T(-43.771,0,-357.487,PI)
  facade(8.32,'TOPSHOP',0,lod)
  P()
  B(-39.597,2.237,-359.56,.286,4.501,.182,white,'metal')
  T(-38.531,0,-359,PI)
  panel(0,3.413,-.919,2.128,.543,.166,'UPPER MALL  ↑',teal,white)
  for(const s of D)C(.889*s,5.726,-.919,.027,4.495,.027,steel,'metal')
  P()
}
function machine(lod){
  T(-41.435,0,-344.47,H)
  B(0,1.236,0,2.176,2.403,1.949,0xab2420,'metal')
  for(let k of D){
    panel(.002,2.169,k*.983,2.148,.39,.131,'PHOTO',coal,white)
    if(!lod){
      T(1.102*k,0,0,k*H)
      panel(0,2.176,-.041,1.848,.352,.095,'PHOTO',coal,white)
      B(0,1.149,-.065,1.296,1.477,.054,white)
      for(let s of D)for(let t of D){
        B(s*.312,1.148+t*.344,-.103,.522,.603,.033,0xb1c2c9)
        E(s*.312,1.196+t*.344,-.141,.229,.286,.069,0xaf8a65)
        E(s*.312,.938+t*.344,-.139,.452,.167,.062,s>0?teal:0x994135)
      }
      P()
    }
  }
  B(0,1.26,-.993,1.949,2.198,.055,coal,'metal')
  panel(0,2.218,-1.015,1.975,.391,.112,'ID   PHOTOS',0x9a1714,white)
  B(-.382,1.109,-1.056,1.146,1.834,.094,0x7b2631,'cloth')
  if(!lod){
    for(let k=0;k<11;k++)B(-.883+.1*k,1.106,-1.106,.05,1.846,.027,0x963842,'cloth')
    B(.593,1.512,-1.046,.511,.709,.064,chalk,'stone')
    B(.593,1.512,-1.086,.406,.638,.052,teal,'display')
    S(.593,1.026,-1.05,.52,.139,'£5',coal,white)
    B(.593,.758,-1.074,.547,.167,.121,steel,'metal')
    B(.593,.757,-1.146,.422,.057,.084,ink)
  }
  P()
}
function satchwell(lod){
  B(-21,-.136,-320.329,11.93,.253,12.614,0x9d9281,'paving')
  B(-36.644,5.112,-324.451,22.563,10.221,3.484,pale,'stone')
  // Retracted entrance panels. The central 5.6 m stays clear.
  for(const s of D){
    B(-21+s*4.14,1.889,-325.641,.684,3.771,.404,white,'stone')
    for(let j=0;j<2;j++)B(-21+s*(3.314+j*.39),1.847,-325.549,.52,3.418,.146,0x64858b,'glass')
  }
  B(-21,7.381,-326.122,9.461,7.268,.688,ivory,'stone')
  T(-21,0,-325.705,PI)
  panel(0,4.431,-.246,8.764,1.131,.152,'R O Y A L  P R I O R S',teal,white)
  for(let j=-3;j<=3;j++)B(j*1.121,7.264,-.179,1.03,3.617,.139,glass,'glass')
  B(0,5.141,-.461,9.158,.155,1.162,white)
  P()
  // October falls between two restaurants in this pale corner unit.
  T(-16.637,0,-318.445,-H)
  B(0,5.785,.035,13.082,11.538,.287,white,'stone')
  B(0,3.719,-.193,13.07,.621,.338,sand,'stone')
  B(0,8.339,-.214,13.072,.176,.515,chalk,'stone')
  if(lod!==2){
    for(let j=0;j<4;j++){
      const u=at(j,4,12.82)
      B(u,1.835,-.134,2.842,2.703,.191,0x434345,'darkglass')
      B(u,5.99,-.142,2.341,2.545,.204,glass,'sash')
      B(u,9.776,-.129,2.121,1.764,.243,glass,'sash')
      if(!lod){
        B(u,.962,-.231,2.646,.824,.026,0xc4b897,'wood')
        for(let s of D)B(u+1.451*s,1.858,-.231,.084,2.774,.113,steel,'metal')
      }
    }
    S(0,3.704,-.387,2.248,.421,'C  A  U',sand,0xb2a896)
    panel(1.606,1.989,-.334,1.531,.798,.066,'TO LET',0x24416d,white)
  }
  P()
  T(-25.437,0,-320.112,H)
  const azure=0x234f82
  B(0,5.245,.028,9.44,10.49,.32,ivory,'stone')
  panel(0,3.523,-.273,9.644,.737,.284,'Carluccio’s',azure,white)
  for(let j=0;j<3;j++){
    const u=at(j,3,9.389)
    B(u,1.626,-.218,2.853,2.794,.221,glass,'display')
    B(u,5.796,-.201,1.762,2.31,.174,glass,'sash')
    B(u,8.836,-.201,1.531,1.823,.176,glass,'sash')
    if(lod===2)continue
    B(u,2.897,-.927,3.05,.107,1.414,azure,'cloth',0,-.221)
    B(u,2.728,-1.577,3.079,.318,.092,azure,'cloth')
    S(u,2.729,-1.636,2.053,.192,['FOOD SHOP','RESTAURANT','CAFFÈ'][j],azure,white)
  }
  if(!lod){
    for(let j=0;j<2;j++){
      const u=j*2.078-.586
      C(u,.382,-.971,.088,.783,.088,steel)
      C(u,.778,-.971,.782,.083,.782,wood,'wood')
      C(u,.879,-.971,.094,.144,.094,chalk)
      for(let s of D){
        B(u+s*.62,.464,-.95,.425,.066,.499,azure,'wood')
        B(u+s*.821,.712,-.95,.063,.514,.439,azure,'wood')
        for(const f of D)B(u+s*.711,.206,-.95+f*.191,.045,.456,.047,steel,'metal')
      }
    }
    B(-2.084,.326,-.948,.566,.631,.732,0x313d40,'wood')
    E(-2.084,.807,-.948,.721,.614,.83,0x3e5c39,'leaf')
  }
  P()
}
})()
