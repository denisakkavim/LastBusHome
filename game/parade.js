// The west side of the Parade in 2018. Sources, uncertainties and omissions in PARADE.md.
;(() => {
'use strict'
const {box:B, cyl:C, ball:E, sign:S, push:T, pop:P}=G
const H=Math.PI/2, sides=[-1,1], ink=0x20232a, white=0xfff9ed, iron=0x20252a, gold=0xeac178,
      cream=0xebdfc6, chalk=0xf4ecdd, clay=0xa96449, lintel=0xd3c1ab, glass=0x334957, slate=0x44464b,
      ruby=0xc21f2e, petrol=0x152e4b, jade=0x388a7d, sand=0xd9bf95, plum=0x492231
// A row key is its approximate centre in town.js. Relative weights apportion
// the existing lot among addresses. In this frame increasing x heads south.
// number, weight, lettering, fascia, ink, joinery, wall, height
const rows=new Map([
 [-3485,[
  [60,1.72,'H & M',white,ruby,white,0xe0dfd8,12.15],
  [66,.99,'WHITE STUFF',0x334b4b,white,0x334b4b,cream,10.62],
  [68,.99,'M&S  FOOD',ink,white,ink,cream,10.62],
  [70,1.86,'MARKS & SPENCER',ink,white,ink,0xe5d8bc,11.7],
  [74,.98,'PAVERS',petrol,white,petrol,chalk,13.26]
 ]],
 [-3215,[
  [76,2.9,'HOUSE OF FRASER',chalk,ink,ink,chalk,14.6],
  [88,1,'Superdrug',ink,white,ink,0xe9dfd0,10.97]
 ]],
 [-2731,[
  [94,1.62,'R I V E R   I S L A N D',ink,white,ink,chalk,13.5],
  [98,1,'Ryman',ruby,white,ruby,0xe4d8c6,13.05],
  [100,1,'Co-op Travel',0x266993,white,0xe3f1ed,0xe4d8c6,13.05],
  [102,1,'MOUNTAIN WAREHOUSE',petrol,white,petrol,cream,13.28],
  [104,1,'TRESPASS',ink,white,ink,cream,13.28],
  [106,1.14,'Nationwide',0x154584,white,petrol,chalk,13.08]
 ]],
 [-2505,[
  [108,1,'L A U R A   A S H L E Y',0x413f42,white,0x35373a,clay,13.3],
  [110,1,'TAKING SHAPE',ink,white,ink,0xe2d4ba,13.12]
 ]],
 [-2135,[
  [116,1.09,'CeX',0x252129,white,ruby,0xe6dfd3,13.2],
  [118,1.05,'Planet Bong',0xffe7af,0x26181a,jade,0xf4ecd9,13.2],
  [120,1,'BETFRED',0x1b3b76,white,0x1f3c75,0xebe5d6,13.2],
  [122,1.06,'HALIFAX',0x184594,white,0x305494,cream,12.8],
  [124,.86,'',0x656356,white,0x635e52,cream,12.8]
 ]],
 [-1837,[
  [126,2,'HSBC',sand,ink,iron,sand,12.75],
  [128,1,'SHIPLEY’S',0x652139,gold,plum,chalk,12.46],
  [130,1.18,'THE LOUNGE',0x271d1b,gold,0x33201b,0xf6efdb,10.4],
  [132,1,'EXTRA BARGAINS',0xedb62a,0xbc1f1b,0x9a292a,cream,12.14]
 ]],
 [-1539,[
  [134,1,'Furniture & Appliances',petrol,white,petrol,clay,13.2],
  [136,1,'The Salvation Army',white,ruby,0x324255,clay,13.2],
  [138,1,'Gallone’s',0x823a62,white,0xf0d9c5,chalk,13.26],
  [140,1.97,'Bill’s',0x202726,cream,0x202726,0xf3e9d2,10.87]
 ]]
])
// Ordinary fonts installed with macOS, set in the game's own lettering atlas.
// Only override the specific combinations of text, ink and fascia used here.
const lettering=new Map()
for(const row of rows.values())for(const [n,,name,bg,fg] of row){
  const face=[76,108].includes(n)?'41px Georgia, serif':
    [66,68,70,74,94,110].includes(n)?'500 43px "Helvetica Neue", Arial, sans-serif':
    [88,138,140].includes(n)?'bold italic 50px Georgia, serif':
    [60,116,120].includes(n)?'italic 900 49px "Helvetica Neue", Arial, sans-serif':
    [118,128,130].includes(n)?'bold 48px Georgia, serif':''
  if(face)lettering.set(name+'|'+bg+'|'+fg,face)
}
G.paradeTypeface=(text,bg,fg)=>lettering.get(text+'|'+bg+'|'+fg)
const standard=window.building
window.building=function(b,lod){
  const row=rows.get(Math.round(b.z*10))
  if(!row||b.type!=='shops'||b.name||b.venue||Math.abs(b.x+88.9)>.01||
    b.yaw!==H||b.d!==14)return standard(b,lod)
  T(b.x,0,b.z,b.yaw)
  B(0,-.134,-2.085,b.w+.14,.241,b.d+4.45,0xa59e91,'paving')
  const scale=b.w/row.reduce((n,r)=>n+r[1],0)
  let x=-b.w/2
  for(const unit of row){
    const w=scale*unit[1]
    T(x+w/2,0,-b.d/2)
    lot(unit,w,b.d,lod)
    P()
    x+=w
  }
  P()
}
function lot(unit,w,d,lod){
  const [n,,name,bg,fg,trim,wall,h]=unit, near=!lod, pub=n===130, bank=n===126
  B(0,h/2,d/2,w,h,d,wall,wall===clay?'brick':'stone')
  if(pub)G.roof(0,h+1.97,d/2,d,4,w,wall,'stone',H)
  else G.roof(0,h+.87,d/2,w,1.76,d,slate,'slate')
  if(lod===2){
    B(0,1.83,-.07,w,3.6,.18,bank?lintel:bg)
    return
  }
  if(bank){palazzo(w,d,lod);return}
  if(n===76){bedford(w,d,lod);return}
  B(0,3.8,-.11,w,.2,.48,pub?trim:chalk,'stone')
  if(pub) timber(w,d,lod,trim,h)
  else if(n===70||n===60) department(n,w,d,lod,h)
  else {
    const bays=n===140?4:n===94||n===88?3:2, balcony=[94,98,100,110,118,128].includes(n)
    B(0,h-.32,-.1,w,.22,.46,chalk,'stone')
    for(let j=0;j<bays;j++){
      const a=w*((j+.5)/bays-.5), width=Math.min(w/bays*.56,1.52)
      for(const [cy,hh] of [[5.68,2.57],[8.79,2.1],[11.43+(h-13)*.58,1.22]]){
        if(cy>10&&h<11.2)continue
        const tall=cy===5.68
        B(a,cy,-.097,width,hh,.072,glass,'sash')
        if(!near)continue
        B(a,cy,-.034,width+.17,hh+.19,.084,0x887868,'stone')
        B(a,cy-hh/2-.06,-.113,width+.38,.138,.35,chalk,'stone')
        B(a,cy,d+.024,width*.82,hh*.91,.06,0x394352,'sash')
        if(n===74||n===138||n===136||n===134){
          // 3/3 in the roof storey, 6/6 beneath. Preserve the centre meeting rail.
          B(a,cy,-.137,width-.1,hh-.1,.027,glass,'glass')
          for(let s of sides)B(a+s*width*.16,cy,-.161,.028,hh,.039,chalk)
          B(a,cy,-.163,width,.065,.047,chalk)
          if(cy===8.79)for(let s of sides)B(a,cy+s*.53,-.155,width,.029,.036,chalk)
          if(n!==74)B(a,cy+hh/2+.167,-.123,.223,.286,.238,cream,'stone')
        }
        if(cy===8.79&&[98,110,116,122,132].includes(n)&&j===(n/2)%2){
          const drop=n===116?1.29:.834
          for(let k=0;k<6;k++)B(a,cy+1-(k+.5)*drop/6,-.145,width-.137,drop*.14,.022,
            n===122?0xa6b1b3:0xc5bbac,'cloth',0,.168)
        }
        if(tall){
          B(a,cy+hh/2+.14,-.12,width+.43,.152,.33,chalk,'stone')
          for(let s of sides)B(a,cy+s*.64,-.14,width,.034,.023,chalk)
          if(n===118||n===110||n===94){
            G.roof(a,cy+hh/2+.39,-.102,.33,.39,width+.47,chalk,'stone',H)
            for(let s of sides)B(a+s*(width*.5+.119),cy,-.097,.14,hh+.18,.197,chalk,'stone')
          }
        }
      }
    }
    if(n===68)B(0,4.281,-.246,w,.86,.603,chalk,'stone')
    if(balcony){
      B(0,4.22,-.302,w-.16,.177,.84,chalk,'stone')
      B(0,4.726,-.637,w-.202,.89,.052,ink,'rail')
      B(0,5.158,-.637,w-.16,.072,.09,ink,'metal')
      if(near){
        B(0,4.44,-.637,w-.16,.041,.084,ink,'metal')
        for(let s of sides)B(s*(w/2-.13),4.738,-.36,.632,.892,.063,ink,'rail',H)
      }
    }
    if(near){
      B(0,7.518,-.063,w,.12,.224,chalk,'stone')
      B(0,h+.033,-.017,w,.1,.42,cream,'stone')
      B(0,h-.563,-.016,w,.086,.28,lintel,'stone')
      C(w/2-.087,(h+3.78)/2,-.123,.086,h-3.76,.086,iron,'metal')
      B(w/2-.47,h+1.24,d*.52,.89,2.27,1.11,clay,'brick')
      B(w/2-.47,h+2.3,d*.52,1.02,.14,1.21,cream,'stone')
      for(let s of sides)C(w/2-.47,h+2.61,d*.52+s*.263,.33,.54,.33,0xb0633b,'stone')
    }
    if(n===94||n===88||n===140) returnWall(w,d,near,n,name,bg,fg,h)
  }
  shop(n,w,name,bg,fg,trim,near)
}
// Projecting modern shop fronts built into a Regency terrace.
function department(n,w,d,lod,h){
  const stone=n===70?cream:chalk, bays=n===70?4:3
  B(0,h-.177,-.126,w,.292,.489,stone,'stone')
  B(0,h-.708,-.145,w,.099,.444,stone,'stone')
  for(let i=0;i<bays;i++){
    const x=((i+.5)/bays-.5)*w, u=w/bays
    B(x,7.375,-.079,u-.473,5.83,.182,0x273744,'darkglass')
    B(x,7.555,-.211,u-.29,.827,.109,n===70?0x796b52:0x514949,'metal')
    if(lod)continue
    for(let y of [5.81,8.961]){
      B(x,y,d+.031,1.345,1.749,.092,glass,'sash')
      B(x,y,-.189,.059,2.433,.054,iron,'metal')
      B(x,y+.559,-.192,u-.463,.076,.06,iron,'metal')
    }
    B(x,7.56,-.282,u-.603,.549,.096,n===70?0x665a42:0x3c3d40,'metal')
  }
  if(lod)return
  for(let j=0;j<=bays;j++){
    const x=(j/bays-.5)*(w-.281)
    B(x,7.446,-.161,.257,6.162,.457,stone,'stone')
    B(x,10.456,-.221,.337,.239,.509,stone,'stone')
  }
}
// The Bedford Stores. Very broad plate glass in cast iron, then three pairs
// of shop windows and a recessed double entrance.
function bedford(w,d,lod){
  const ironwork=0x6a5f4f, iv=0xede3cd, edge=w/2-.214, step=edge/3.5
  for(let [y,height,z,depth,c] of [[1.55,3.1,-.112,.27,ironwork],[3.521,1.021,-.19,.486,chalk],
    [4.092,.213,-.275,.623,iv],[7.65,.554,-.122,.351,iv],[10.96,.495,-.121,.356,iv],
    [13.98,.369,-.19,.568,iv],[14.614,.168,-.146,.54,iv]])B(0,y,z,w,height,depth,c,'stone')
  for(let j=-3;j<=3;j++){
    const a=j*step
    for(let [y,hh] of [[5.774,2.947],[9.284,2.756],[12.493,2.48]]){
      B(a,y,-.073,step-.138,hh,.184,0x414d5a,y>12?'darkglass':'glass')
      if(lod)continue
      B(a,y,d+.048,step-.468,hh-.404,.117,glass,'sash')
      for(let s of sides)B(a+s*step*.16,y,-.202,.053,hh,.074,ironwork,'metal')
      B(a,y+hh*.293,-.19,step-.138,.089,.066,ironwork,'metal')
      if(y>12)B(a,y+.94,-.203,step-.209,.52,.132,iv,'stone')
      else B(a,y+hh*.408,-.17,step-.286,.249,.048,0x877d6c,'cloth')
    }
    const z=j?-.391:-.281
    B(a,1.651,z,step-.151,2.716,.089,glass,'display')
    if(lod)continue
    B(a,2.622,z-.076,step-.147,.064,.101,ironwork)
    if(!j){
      B(0,1.395,-.369,.085,2.348,.065,ink,'metal')
      for(let s of sides)B(s*.139,1.233,-.457,.041,.612,.079,gold,'metal')
      continue
    }
    B(a,.347,-.37,step-.027,.28,.39,chalk,'stone')
    if(Math.abs(j)===2){
      B(a,1.679,z-.078,1.862,1.692,.036,ruby)
      S(a,1.802,z-.131,1.539,.639,'SALE',ruby,white)
      S(a,1.314,z-.131,1.652,.203,'UP TO 50% OFF',ruby,white)
    }else{
      // Mannequin, scarf and a single coat against the display-case shader.
      const colour=j===1?0xb45c38:j===3?petrol:j===-3?plum:0x869485
      B(a,.704,z-.069,.072,.595,.062,iron)
      B(a,1.391,z-.078,.512,.921,.049,colour,'cloth')
      E(a,2.032,z-.073,.263,.334,.086,cream)
      for(let s of sides)B(a+s*.337,1.49,z-.093,.137,.747,.043,colour,'cloth',0,0,s*.272)
      B(a,1.833,z-.136,.424,.151,.075,0xeaad72,'cloth',0,0,j*.068)
    }
  }
  if(lod)return
  for(let j=0;j<=7;j++){
    const x=(j-3.5)*step
    B(x,8.846,-.243,.184,9.861,.324,iv,'stone')
    B(x,1.56,-.277,.223,3.115,.535,iv,'stone')
    for(let y of [7.212,10.59,13.523])B(x,y,-.244,.367,.318,.38,iv,'stone')
  }
  S(0,3.52,-.469,8.744,.642,'HOUSE OF FRASER',chalk,ink)
  for(let s of sides){
    const a=s*step*2
    B(a,3.057,-.684,step*3,.099,.99,iv,'metal')
    B(a,2.994,-1.172,step*3,.148,.077,ironwork)
    B(a,2.951,-.854,step*2.84,.036,.101,0xffd791,'lamp')
    // The brackets sit above the two awnings, clear of the pavement.
    const x=s*step*2.51
    B(x,4.322,-.797,.067,.065,1.52,iron)
    for(let k of sides)B(x+k*.132,4.059,-1.395,.018,.559,.02,iron,'metal',0,0,.49*k)
    E(x,3.687,-1.395,.635,.427,.652,0x4a472d,'wood')
    for(let k=-2;k<=2;k++){
      E(x+.135*k,3.823-.021*k*k,-1.53,.254,.212,.398,0x50663b)
      E(x+.123*k,3.783+.073*Math.sin(k),-1.715,.119,.101,.132,k%2?0xac3943:0xe79d55)
    }
  }
}
function returnWall(w,d,near,n,name,bg,fg,h){
  const side=n===94?-1:1
  T(side*w/2,0,d/2,side*H)
  B(0,3.8,-.11,d,.2,.48,chalk,'stone')
  B(0,1.83,-.12,d,3.6,.27,bg)
  for(let a of [-4.72,-1.57,1.57,4.72]){
    B(a,1.62,-.285,2.73,2.55,.08,glass,'display')
    for(let y of [5.68,8.79,11.69]){
      if(y>h)continue
      B(a,y,-.056,1.5,y>10?1.2:2.15,.128,glass,'sash')
      if(near)B(a,y-(y>10?.69:1.16),-.125,1.85,.142,.33,chalk)
    }
  }
  if(near)S(-side*3.1,3.32,-.29,n===94?5.8:3.424,.398,name,bg,fg)
  P()
}
function shop(n,w,name,bg,fg,trim,near){
  const vacant=n===124, gift=n===118, ce=n===116, pub=n===130, exchange=n===120||n===128, finance=n===122||n===106
  // Set the doors between glazed projecting display bays. Some units have
  // side entries, leaving one wide window for the second-hand handsets.
  const left=gift||n===98, right=ce||n===104||n===122, edge=w/2-.257
  const dw=Math.min(1.74,w*.256), door=(left?1:right?-1:0)*(edge-dw/2)
  B(0,1.46,-.126,w-.018,2.94,.28,trim,'wood')
  B(0,3.302,-.22,w-.022,.808,.517,bg)
  if(!near){
    B(0,1.62,-.29,w-.62,2.24,.096,vacant?0x967854:glass,vacant?'wood':exchange?'darkglass':'glass')
    return
  }
  B(0,3.73,-.254,w-.012,.09,.72,trim)
  B(0,2.892,-.269,w-.03,.074,.671,ink)
  B(0,2.834,-.487,w-.56,.042,.126,0xffd098,'lamp')
  if(vacant){
    for(let k=0;k<4;k++)B((k-1.5)*(w-.35)/4,1.49,-.309,(w-.43)/4,2.64,.106,k%2?0x93745a:0xa08066,'wood')
    B(.491,1.74,-.419,1.64,1.12,.094,white)
    S(.491,1.825,-.48,1.62,.54,'TO LET',petrol,white)
    S(.491,1.368,-.48,1.32,.218,'124  PARADE',white,petrol)
    return
  }
  if(ce){
    S(w*.293,3.299,-.494,w*.288,.744,name,bg,fg)
    S(-w*.128,3.287,-.494,w*.531,.322,'ENTERTAINMENT EXCHANGE',bg,fg)
  }else{
    const tight=n===98||n===106||finance||gift||exchange||pub||n===138
    const span=n===60||n===140?.34:tight?.671:.818
    S(0,3.313,-.494,w*span,n===108||n===94?.456:.576,name,bg,fg)
  }
  if(n===120||finance)B(0,2.971,-.488,w-.074,.115,.061,n===122?0x61bbea:ruby)
  B(door,1.531,-.275,dw,2.658,.092,iron,'metal')
  B(door,1.586,-.328,dw-.143,2.252,.063,glass,exchange?'darkglass':'display')
  B(door,2.31,-.389,dw,.066,.099,trim)
  B(door,.189,-.396,dw,.158,.483,lintel,'stone')
  B(door+dw*.324,1.174,-.394,.045,.596,.073,pub||gift?gold:0xb5b4a7,'metal')
  S(door,2.545,-.388,.44,.194,String(n),ink,white)
  if(gift||ce)S(door,1.457,-.39,.529,.202,gift?'GIFTS':'TRADE',0x245956,white)
  for(let s of sides){
    const a=door+s*dw/2, width=edge-s*a, x=(a+s*edge)/2
    B(s*(edge+.121),1.505,-.301,.211,2.752,.406,trim,'wood')
    if(width<.1)continue
    const z=n===108?-.621:-.47
    B(x,1.47,z*.72,width,2.71,-z*.49,trim,'wood')
    B(x,1.633,z,width-.12,2.194,.078,glass,exchange||finance?'darkglass':'display')
    B(x,2.39,z-.065,width,.077,.083,trim)
    B(x,.486,z-.036,width,.123,.186,trim)
    if(width>2.48)B(x,1.642,z-.05,.062,2.271,.089,trim)
    if(pub){
      B(x,1.173,z-.079,width-.12,.377,.048,0xc9b992)
      S(x,1.173,z-.118,width-.34,.193,s===1?'ALES  &  LAGER':'LIVE MUSIC',0xc9b992,ink)
      E(x+s*width*.45,2.126,z-.222,.267,.39,.294,0xffc16c,'lamp')
    }else if(ce) devices(x,width,z)
    else if(gift) bunting(x,width,z)
    else if(finance&&s===1)cashpoint(x,z)
    else if(exchange&&s<0){
      // One pasted notice, one darkened pane. Avoid mirrored posters.
      B(x,1.666,z-.062,.659,.938,.038,chalk)
      S(x,1.953,z-.103,.589,.156,n===120?'OPENING TIMES':'TONIGHT',chalk,bg)
      for(let j=0;j<4;j++)B(x,1.785-j*.116,z-.097,j===3?.306:.457,.029,.02,ink)
      B(x,.938,z-.091,width-.122,.32,.049,bg)
    }
    else if(n===138||n===140){
      const ice=n===138
      B(x,1.038,z-.081,width-.13,.319,.041,ice?0xf6d4c8:cream)
      S(x,1.038,z-.127,Math.min(width-.21,2.29),.208,
        ice?s===1?'MILKSHAKES':'ICE CREAM':s===1?'BREAKFAST':'LUNCH  &  DINNER',ice?0xf6d4c8:cream,bg)
      if(ice){
        G.cone(x,1.609,z-.092,.417,.688,.11,0xdc9f59,'plain',0,Math.PI)
        for(let j of sides)E(x+j*.136,1.952,z-.156,.315,.308,.113,j===1?0xc0d694:0xf2a2ae)
        E(x,2.129,z-.147,.335,.292,.107,white)
      }else{
        B(x,2.657,-.889,width,.064,1.247,bg,'cloth',0,-.279)
        B(x,2.376,-1.475,width,.218,.066,bg,'cloth')
        for(let k=-2;k<=2;k++)E(x+k*width*.167,2.266,-1.47,.092,.113,.093,0xffd099,'lamp')
      }
    }
    else if(n===134){
      B(x,1.249,z-.074,.961,1.355,.067,0xf3f0e9,'metal')
      C(x,1.231,z-.133,.684,.063,.681,0x869296,'metal',0,H)
      C(x,1.231,z-.186,.531,.077,.536,ink,'darkglass',0,H)
      B(x,1.797,z-.146,.311,.113,.028,ink)
    }
    else if(exchange||n===100&&s===1||n===98){
      const text=n===120?'LIVE ODDS':n===128?'BINGO':n===100?'WINTER SUN':'A4   3 FOR 2'
      B(x,1.588,z-.082,width-.133,1.117,.054,bg)
      S(x,1.605,z-.13,Math.min(1.84,width-.24),.359,text,bg,fg)
      B(x,1.125,z-.13,width-.143,.129,.025,n===128?gold:0xd04737)
    }else if(s<0){
      const c=n===108?plum:ruby
      B(x,1.58,z-.098,width*.57,.943,.039,c)
      S(x,1.601,z-.14,width*.505,.269,n===108?'AUTUMN':'SALE',c,white)
    }
  }
  if(gift){
    C(0,5.777,-.045,.635,.092,.635,white,'stone',0,H)
    C(0,5.777,-.102,.591,.066,.591,0x195195,'plain',0,H)
    S(0,5.803,-.149,.51,.098,'HENRY JEPHSON',0x195195,white)
    S(0,5.669,-.149,.305,.096,'1826',0x195195,white)
  }
  if([70,88,98,104,116,122,130,140].includes(n))blade(-edge,3.244,ce?'CeX':pub?'LOUNGE':n===70?'M&S':name,ce?ruby:bg,fg)
}
function blade(x,y,name,bg,fg){
  B(x,y+.534,-.875,.072,.087,1.716,iron,'metal')
  B(x,y,-1.211,.152,.848,1.032,bg)
  for(let s of sides)S(x+.091*s,y,-1.211,.982,name==='CeX'?.446:.264,name,bg,fg,H*s)
}
function cashpoint(x,z){
  B(x,1.33,z-.092,1.072,1.661,.166,0xc3ced1,'metal')
  B(x,1.45,z-.197,.731,.622,.106,ink)
  B(x,1.472,z-.259,.538,.411,.044,0x698da8,'lamp')
  B(x,.933,z-.271,.72,.19,.258,0x898480,'metal',0,-.266)
  B(x,.721,z-.199,.376,.068,.093,ink)
  S(x,1.99,z-.195,.816,.219,'Free cash',petrol,white)
}
function devices(x,width,z){
  for(let y of [1.05,1.686]){
    B(x,y,z-.079,width-.139,.056,.069,ruby)
    for(let j=-3;j<=3;j++){
      let a=x+j*width/7.7
      B(a,y+.206,z-.072,.18,.339,.043,j%2?ink:cream)
      B(a,y+.207,z-.102,.136,.26,.036,j%3?0x475477:0x52565b,'darkglass')
      B(a,y+.076,z-.149,.219,.085,.029,white)
    }
  }
}
function bunting(x,w,z){
  const colours=[0xd64531,0xe1b442,0x228873,0x5074ab,0xb23970]
  for(let j=-4;j<=4;j++){
    const a=x+j*w/9.6, y=2.246-.021*(16-j*j), dx=w*.047
    G.tri([a-dx,y,z-.133],[a+dx,y,z-.133],[a,y-.341,z-.155],colours[(j+4)%5],'cloth')
  }
  for(let i=0;i<5;i++){
    const a=x+(i-2)*w/6.3
    B(a,.91,z-.067,.29,.661,.038,colours[i],'cloth')
    B(a,1.102,z-.102,.477,.223,.045,colours[i],'cloth')
    E(a,1.017,z-.136,.185,.182,.025,0xecca52)
  }
}
// 130. The old Haunch of Venison was dressed in timber in the 1930s.
function timber(w,d,lod,oak,h){
  const W=w/2, peak=h+4, length=Math.hypot(W,4), angle=Math.atan2(4,W)
  for(let s of sides){
    B(s*W/2,h+2.02,d/2-.144,.159,length+.44,d+.74,slate,'slate',0,0,s*angle)
    B(s*W/2,h+2.034,-.572,length+.54,.24,.211,oak,'wood',0,0,-s*angle)
  }
  // White infill, stop-chamfered posts and sloping braces under a jetty.
  for(let y of [4.14,7.27,h])B(0,y,-.171,w,.23,.381,oak,'wood')
  for(let s of [-1,0,1]){
    const high=(s?h:peak)
    B(s*(W-.172),(high+3.7)/2,-.17,.204,high-3.7,.314,oak,'wood')
  }
  for(let y of [5.88,8.989])for(let s of sides){
    const a=s*W*.502, ww=W*.72
    B(a,y,-.212,ww,1.79,.214,oak,'wood')
    B(a,y,-.344,ww-.18,1.562,.069,glass,'glass')
    if(lod)continue
    for(let k of sides){
      B(a+k*ww*.162,y,-.411,.068,1.587,.093,oak)
      B(a+k*ww*.501,y,-.315,.113,2.639,.099,oak,'wood')
      B(a+k*ww*.256,y-1.123,-.25,ww*.527,.106,.21,oak,'wood',0,0,-k*.678)
    }
    B(a,y+.384,-.425,ww,.105,.082,oak,'wood')
    B(a,y-.92,-.323,ww+.28,.129,.45,oak,'wood')
    B(a,y+.91,-.333,ww+.24,.14,.414,oak,'wood')
  }
  if(lod)return
  for(let s of sides){
    B(s*W*.258,h+1.032,-.202,.136,2.53,.214,oak,'wood',0,0,-s*.66)
    B(s*W*.53,h+1,-.175,.121,1.958,.207,oak,'wood')
  }
  B(0,h+1.737,-.191,w*.58,.18,.339,oak,'wood')
  B(W*.711,h+1.2,d*.784,.83,4.64,1.34,clay,'brick')
  B(W*.711,h+3.48,d*.784,.97,.185,1.485,lintel,'stone')
}
// 126. Two old houses, five arched openings at street level, four above.
function palazzo(w,d,lod){
  const bay=w/5, pitch=w/4, near=!lod, buff=0xe3caa6, deep=0xaf8867
  for(let [y,height,z,depth,c] of [[2.38,4.76,-.072,.237,sand],[4.008,.52,-.32,.354,buff],
     [4.45,.257,-.42,.694,buff],[5.321,.145,-.683,.28,buff],[8.984,.209,-.137,.355,buff],
     [12.081,.254,-.179,.474,buff],[12.661,.207,-.16,.534,buff]]){
    B(0,y,z,w,height,depth,c,'stone')
  }
  for(let i=-2;i<=2;i++){
    const door=Math.abs(i)===2, a=i*bay, z=door?-.529:-.244, ww=bay*.668
    if(door)B(a,2.243,z+.188,bay,4.496,.321,sand,'stone')
    C(a,2.746,z,ww,.106,door?ww:ww*.73,glass,'darkglass',0,H)
    B(a,1.516,z,ww,2.53,.115,door?0x39271f:glass,door?'wood':'glass')
    if(!near)continue
    C(a,2.746,z+.031,ww+.236,.088,(door?ww:ww*.73)+.233,buff,'stone',0,H)
    B(a,2.742+(door?ww:ww*.73)*.5,z-.085,.211,.347,.22,buff,'stone')
    B(a,2.699,z-.079,ww,.091,.092,iron)
    B(a,1.695,z-.074,.06,2.936,.052,iron)
    if(door){
      B(a,.194,z-.129,ww+.202,.268,.426,buff,'stone')
      for(let s of sides)for(let j=0;j<4;j++)B(a+s*ww*.241,.591+j*.567,z-.083,ww*.358,.409,.076,0x65422c,'wood')
    }else{
      B(a,.531,z-.083,ww,.724,.203,buff,'stone')
      B(a,1.141,z-.081,ww,.541,.083,0x877362,'metal')
      B(a,1.432,z-.124,ww,.088,.203,buff,'stone')
    }
  }
  for(let i=0;i<=5;i++){
    const a=(i-2.5)*(w-.415)/5, z=Math.abs(i-2.5)<1?-.353:-.615
    C(a,2.155,z,.331,3.221,.333,buff,'stone')
    if(!near)continue
    B(a,.456,z,.489,.721,.49,buff,'stone')
    B(a,3.671,z,.519,.169,.534,buff,'stone')
    for(let j=0;j<5;j++)C(a,1.127+j*.536,z,.404,.137,.398,buff,'stone')
  }
  for(let i=0;i<4;i++){
    const a=(i-1.5)*pitch, ww=pitch*.497
    for(let [y,hh] of [[6.336,2.913],[10.582,1.89]]){
      B(a,y,-.067,ww,hh,.149,glass,'sash')
      if(!near)continue
      B(a,y,d+.021,ww,hh,.049,glass,'sash')
      B(a,y+hh/2+.134,-.143,ww+.642,.182,.302,buff,'stone')
      for(let s of sides)B(a+s*(ww*.5+.141),y,-.096,.251,hh+.136,.265,buff,'stone')
    }
    if(near){
      C(a,7.985,-.115,ww+.6,.291,.81,buff,'stone',0,H)
      B(a,7.843,-.266,ww+.589,.164,.076,deep,'stone')
      for(let k=-2;k<=2;k++)E(a+k*.362,4.925,-.632,.199,.742,.189,buff,'stone')
    }
  }
  for(let i=-2;i<=2;i++){
    const a=i*(w-.5)/4
    B(a,4.939,-.651,.437,.833,.325,buff,'stone')
    if(near)E(a,5.63,-.663,.373,.405,.373,sand,'stone')
  }
  if(!near)return
  for(let k=-13;k<=13;k++)B(k*w/27,11.855,-.164,.197,.192,.338,buff,'stone')
  for(let i of sides)B(i*(w/2-.481),10.434,-.102,.681,3.011,.171,buff,'stone')
  B(0,4.017,-.551,3.208,.603,.242,chalk)
  S(0,4.017,-.687,2.474,.504,'H S B C',chalk,ink)
  blade(w/2-.28,3.886,'HSBC',ruby,white)
}
})()
