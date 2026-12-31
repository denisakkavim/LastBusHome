// The walk from Spencer Street towards High Street. BATH.md records
// which fronts are based on drawings and which are composite shop bays.
;(()=>{
'use strict'
const {PI,sin,cos,min,max,abs,round}=Math,H=PI/2,pair=[-1,1]
const {push:T,pop:P,box:B,cyl:C,ball:E,sign:S,panel:F}=G
const cream=0xefe6ce,white=0xf9f6e9,gold=0xdeb56a,iron=0x243239,glass=0x344453,
  ivory=0xf5efe0,steel=0x82827c,lead=0x38414a,brick=0xa05645,warm=0xffd495,
  red=0xbc142d,blue=0x144470,teal=0x255453,coal=0x1b1a1d,slate=0x404148
const at=(j,n,w)=>w*((j+.5)/n-.5)
// North to south in the street. Each span shares its older upper façade
// even where the shop below has been divided or extended.
const rows=new Map([
 [125,[
   ['spencer',9,4,13.53,ivory,[['BARBERS',iron,white,'cut']]],
   ['thin',4.82,2,10.93,cream,[['CURTAINS',teal,ivory,'drape']]],
   ['post',10,3,7.512,brick,[['SPAR',red,white,'spar'],['POST OFFICE',red,white,'post']]]
 ]],
 [167.5,[
   ['wine',8.155,3,8.092,0xe2d9cd,[['MAJESTIC WINE',0x4e2736,white,'wine']]],
   ['waterloo',7.272,5,10.218,ivory,[['RESIDENTIAL LETTINGS',blue,white,'let']]],
   ['parthenon',9.472,7,13.556,cream,[['Iceland',0xd81722,white,'ice']]]
 ]],
 [192.5,[
   ['twin',10.39,5,13.896,0xe4dac9,[['FROZEN FOODS',red,white,'freezer'],['TANDOORI',0x6a2b33,gold,'menu']]],
   ['columns',14.51,6,13.279,ivory,[['Coventry',0x214881,white,'cash'],['TATTOO & PIERCING',coal,ivory,'art'],['CATERING',0x355359,white,'pans']]]
 ]],
 [-125,[
   ['pub',13.83,5,8.473,cream,[['THE OLD LIBRARY',cream,0x654923,'ale']]],
   ['neighbour',10.07,5,11.114,ivory,[['BUNTERS',0x21272d,white,'rolls'],['MOTOR FACTORS',0x424d58,gold,'tyre']]]
 ]],
 [-164,[
   ['lane',9.251,4,12.941,cream,[['OFF LICENCE',blue,ivory,'wine'],['GRILL',0x943625,white,'menu']]],
   ['arts',8.649,4,12.941,ivory,[['Temperance',coal,cream,'artbar']]]
 ]],
 [-205,[
   ['south',27.9,19,13.31,ivory,[['HOUSEHOLD',teal,white,'pans'],['TRAVEL',0x154772,white,'fly'],['CUTS',0x45392e,gold,'cut'],['Millennium Balti',0x641e35,gold,'menu'],['FABRICS',0x553046,white,'drape'],['REPAIRS',blue,white,'handset'],['PAPA JOHN’S',0xaf2533,white,'pizza']]]
 ]]
])
const typeface=G.paradeTypeface
G.paradeTypeface=(name,bg,fg)=>{
  if(name==='Temperance')return 'italic 50px Georgia, serif'
  if(name==='THE OLD LIBRARY'||name==='Millennium Balti')return 'bold 45px Georgia, serif'
  if(name==='Iceland')return 'bold 52px Arial, sans-serif'
  return typeface?.(name,bg,fg)
}
const draw=building
window.building=(b,lod)=>{
  if(b.type!=='highstreet'||b.d!==13||b.name||b.venue)return draw(b,lod)
  const east=b.x===24.5
  const row=(east||b.x===-6.6)&&rows.get(east?-b.z:b.z)
  if(!row||b.yaw!==(east?-H:H))return draw(b,lod)
  const {w,d}=b
  T(b.x,0,b.z,b.yaw)
  B(0,-.139,-2.087,w+.136,.247,d+4.422,0xab9d8c,'paving')
  for(let s of pair)B((w/2+2.152)*s,-.141,-.998,4.321,.248,d+1.958,0xac9e8e,'paving')
  let start=east?w/2:-w/2
  const dir=east?-1:1
  const unit=w/row.reduce((n,q)=>n+q[1],0)
  for(let j=0;j<row.length;j++){
    const [kind,wt,n,h,tone,shops]=row[j],span=unit*wt
    T(start+dir*span/2,0,-d/2)
    elevation(kind,span,d,n,h,tone,lod,j===0?-dir:0,j===row.length-1?dir:0)
    const width=span/shops.length
    for(let k=0;k<shops.length;k++){
      T(at(k,shops.length,span)*dir,0,0)
      frontage(width,...shops[k],lod)
      P()
    }
    P()
    start+=span*dir
  }
  P()
}
function cornice(x,y,z,w,c,lod){
  B(x,y,z,w,.207,.451,c,'stone')
  if(lod)return
  B(x,y+.155,z+.023,w,.109,.573,white,'stone')
  B(x,y-.191,z+.067,w,.183,.295,c,'stone')
}
function balcony(x,y,z,w,lod,fancy){
  B(x,y,z-.291,w,.143,.726,cream,'stone')
  B(x,y+.947,z-.631,w,.059,.074,iron,'metal')
  B(x,y+.179,z-.631,w,.048,.066,iron,'metal')
  if(lod||!fancy)B(x,y+.54,z-.624,w,.813,.043,iron,'rail')
  else{
    const n=round(w/.548)
    for(let j=0;j<n;j++)G.anthemion(x+at(j,n,w),y+.564,z-.631,w/n,.736,.04,iron,'metal')
  }
  if(!lod)for(const s of pair)B(x+s*w*.49,y+.536,z-.321,.626,.844,.068,iron,'rail',H)
}
function french(x,y,z,w,h,lod,tall=false,arch=false){
  B(x,y,z,w,h,.089,glass,'sash')
  if(arch){
    C(x,y+h/2,z+.046,w+.292,.165,w+.292,white,'stone',0,H)
    C(x,y+h/2,z,w,.092,w,glass,'glass',0,H)
    B(x,y+h/2+.028,z-.061,w,.057,.067,white)
  }
  if(lod)return
  B(x,y-h/2-.043,z-.042,w+.255,.116,.289,white,'stone')
  for(const s of pair){
    B(x+s*(w/2+.054),y,z-.016,.089,h+.062,.123,ivory,'stone')
    if(tall)F(x,y+s*h*.301,z-.06,w,.043,ivory,'plain')
  }
  if(tall)F(x,y,z-.066,.051,h,white,'plain')
  if(arch){
    for(const a of [-.697,0,.697])B(x-.218*w*sin(a),y+h/2+.218*w*cos(a),z-.067,.038,.432*w,.037,ivory,'metal',0,0,a)
    B(x,y+h/2+w*.5+.047,z-.135,.181,.287,.19,ivory,'stone')
  }else B(x,y+h/2+.083,z-.02,w+.214,.121,.153,white,'stone')
}
function pilaster(x,z,roundCol,lod){
  if(roundCol)C(x,6.84,z-.071,.348,5.889,.357,ivory,'stone')
  else B(x,6.84,z-.056,.257,5.889,.187,white,'stone')
  B(x,9.847,z-.078,.403,.189,.398,ivory,'stone')
  if(!lod){
    B(x,4.032,z-.057,.397,.398,.36,ivory,'stone')
    B(x,9.683,z-.103,.407,.133,.346,cream,'stone')
    if(roundCol)for(let j=-2;j<=2;j++)C(x+.16*sin(.462*j),6.908,z-.071-.16*cos(.462*j),.04,5.403,.04,0xdcd6c8,'stone')
    else B(x,6.802,z-.152,.099,5.172,.037,0xe2d9ca,'stone')
  }
}
function elevation(kind,w,d,n,h,tone,lod,a,b){
  const pub=kind==='pub',modern=kind==='post'||kind==='wine',par=kind==='parthenon',south=kind==='south',pairCol=kind==='columns',u=w/n
  const z=pub?2.461:par?.58:.268
  const mat=modern&&kind==='post'?'brick':'stone'
  B(0,1.772,(d+.553)/2,w,3.551,d-.553,tone,mat)
  B(0,(3.5+h)/2,(z+d)/2,w,h-3.5,d-z,tone,mat)
  G.roof(0,h+.839,(z+d)/2,w,1.706,d-z,slate,'slate')
  B(0,h+.104,z,w,.5,.261,tone,mat)
  cornice(0,3.698,.056,w+.063,pub?cream:white,lod)
  cornice(0,h-.266,z,w+.061,white,lod)
  if(pub){
    B(0,h+.356,z-.004,3.977,.514,.29,cream,'stone')
    B(0,h+.724,z-.008,2.877,.304,.317,cream,'stone')
    B(0,3.742,1.21,w,.213,2.642,cream,'stone')
    B(0,3.951,.115,w,.364,.179,white,'stone')
  }
  if(lod===2)return
  if(modern){
    const post=kind==='post'
    B(0,5.517,z-.038,w-.327,2.938,.224,post?white:0x585556,'metal')
    for(let j=0;j<8;j++)B(at(j,8,w-.314),5.525,z-.173,.097,2.888,.09,post?cream:steel,'metal')
    if(!post)S(0,5.616,z-.245,w-.728,.706,'M A J E S T I C',0x585556,white)
  }else{
    const levels=pub?1:h<12?2:3
    const quoins=par||kind==='twin'||south||pairCol
    for(let j=0;j<n;j++){
      const x=at(j,n,w),wide=par&&(j===0||j===n-1)
      const forward=par&&!wide||kind==='twin'&&j===2||pairCol&&(j===2||j===3)||south&&(j<2||j>16||abs(j-9)<=1)
      const face=z-(forward?.184:0)
      if(forward)B(x,(h+3.5)/2,z-.081,u,h-3.5,.208,tone,'stone')
      for(let k=0;k<levels;k++){
        const last=k===2,base=k===0?5.532:k===1?8.638:11.39
        const height=k===0?(pub?1.98:par?2.08:2.53):k===1?1.876:1.409
        const panes=min(u*(pub?.552:south?.562:.595),1.415)
        french(x,base,face-.04,panes,height,lod,k===0,par&&k!==1&&!wide)
        if(!lod&&kind==='waterloo'&&k===1){
          for(let s of pair)B(x+s*panes*.188,base+.619,face-.118,.027,.682,.026,cream,'wood',0,0,s*.443)
        }
        if(!lod&&last&&quoins&&j%3===0)B(x,base+.899,face-.132,panes+.224,.118,.217,ivory,'stone')
      }
      if(!lod&&kind==='waterloo'&&j%2===1){
        B(x,h+.584,1.051,1.072,1.347,1.411,iron,'metal')
        B(x,h+.646,.293,.822,.939,.089,glass,'sash')
        B(x,h+1.296,.916,1.251,.123,1.564,ivory)
      }
    }
    if(pub){
      for(let s of pair)for(let offset of [.171,.472])for(let j of pair)
        B(s*w*offset+j*.208,5.971,z-.064,.249,4.231,.196,white,'stone')
    }else{
      B(0,7.184,z-.066,w,.145,.353,white,'stone')
      if(levels===3)cornice(0,10.097,z-.069,w,ivory,lod)
      if(par){
        B(0,10.092,z-.319,w*.622,.523,.141,tone,'stone')
        S(0,10.104,z-.406,w*.521,.263,'P A R T H E N O N',tone,iron)
      }
      if(pairCol||kind==='spencer'||kind==='arts'||south){
        const cols=pairCol?[0,2,4,6]:kind==='spencer'?[0,1,3,4]:south?[0,2,6,8,11,14,17,19]:[0,2,4]
        for(const k of cols)pilaster((k/n-.5)*(w-.315),z-.214,pairCol,lod)
      }
      if(['spencer','parthenon','arts','twin','neighbour'].includes(kind))balcony(0,4.032,z-.208,w-.238,lod,true)
      if(kind==='waterloo'||south)for(let s of pair)balcony(s*w*.287,4.068,z-.174,w*.292,lod,true)
    }
    if(!lod){
      B(-w*.5+.067,h/2,z-.274,.091,h,.104,iron,'metal')
      B(-w*.34,h+.814,d*.521,.894,2.427,1.154,brick,'brick')
      B(-w*.34,h+2.032,d*.521,1.049,.166,1.241,cream)
      for(let s of pair)C(-w*.34,h+2.288,d*.521+s*.241,.261,.55,.257,brick,'stone')
    }
  }
  for(const side of [a,b])if(side){
    T(side*w*.5,0,(d+z)*.5,side*H)
    const len=d-z,sideFront=kind==='arts'||kind==='spencer',returnWall=sideFront||south&&a===side
    B(0,h/2,.068,len,h,.177,returnWall?tone:brick,returnWall?'stone':'brick')
    if(!lod){
      for(let j=0;j<4;j++)for(const y of [1.919,5.539,8.471,11.343]){
        if(y>h-1.3)continue
        if(y<2&&sideFront){
          const u=at(j,4,len)
          B(u,1.67,-.107,len/4-.395,2.355,.137,glass,'darkglass')
          B(u,1.632,-.193,1.176,1.573,.055,cream)
          B(u,1.733,-.233,.985,1.087,.046,[teal,0x9b5732,0x403047,blue][j])
          S(u,1.831,-.266,.914,.227,kind==='arts'?['CAFE','LIVE','ART','GIGS'][j]:['CUT','STYLE','SHAVE','TRIM'][j],iron,ivory)
          B(u,2.682,-.208,1.771,.043,.079,warm,'lit')
        }
        else french(at(j,4,len),y,-.102,1.136,y<6?1.979:1.522,1)
      }
      if(returnWall&&!sideFront){
        for(let s of pair){
          const x=s*3.113
          B(x,1.445,-.126,1.456,2.947,.136,iron,'wood')
          B(x,1.309,-.197,1.293,2.451,.117,s===1?teal:0x743e39,'wood')
          B(x,2.76,-.215,1.243,.311,.099,glass,'glass')
          B(x,1.049,-.301,.373,.076,.074,gold,'metal')
          B(x,.159,-.173,1.645,.219,.451,cream,'stone')
        }
        balcony(0,4.087,-.076,len*.514,lod,false)
        for(let s of pair)pilaster(s*(len*.5-.225),-.163,false,lod)
      }
      if(sideFront){
        B(0,3.084,-.14,len,.857,.238,kind==='arts'?coal:iron)
        S(0,3.103,-.278,5.254,.484,kind==='arts'?'Temperance':'BARBERS',kind==='arts'?coal:iron,cream)
        balcony(0,4.025,-.058,len-.194,lod,false)
      }
      cornice(0,h-.248,0,len,white,lod)
      B(0,3.717,0,len,.252,.371,white,'stone')
    }
    P()
  }
}
// The window is a half-metre display case. Put the merchandise behind
// the brass sill, leaving the outer face on the original building line.
function frontage(w,title,bg,fg,kind,lod){
  const pub=kind==='ale',art=kind==='artbar',light=kind==='post'||kind==='spar'||kind==='ice'
  const wood=pub?0x5d5146:light?blue:bg
  if(lod===2){B(0,1.851,.214,w,3.668,.497,wood);return}
  const door=pub?1.85:1.308
  const pane=(w-door-.274)/2
  B(0,.223,.258,w,.474,.561,wood,'wood')
  B(0,3.155,.203,w,.836,.714,bg,light?'lit':'wood')
  const size=title.length*(pub?.347:art?.432:.314)
  S(0,3.156,-.177,min(w-.304,size),w<4.1&&title.length>12?.367:.488,title,bg,fg)
  B(0,2.701,.161,w,.122,.632,wood,'wood')
  B(0,1.452,.448,door,2.511,.14,wood,'wood')
  B(0,1.583,.359,door-.201,1.956,.067,pub||art?0x614332:glass,'darkglass')
  B(0,.191,.11,door,.263,.922,lead,'stone')
  if(!lod){
    B(0,.087,-.154,door+.234,.188,.467,cream,'stone')
    B(0,2.826,-.192,w,.041,.095,pub||art?gold:fg,'metal')
    B(0,3.513,-.193,w,.064,.097,wood,'metal')
    B(-door*.317,1.242,.278,.043,.518,.082,gold,'metal')
    if(pub||art||kind==='rolls')S(0,1.781,.298,.516,.186,'OPEN',teal,white)
    if(pub||art||kind==='menu'&&title!=='GRILL'||kind==='wine'&&title!=='OFF LICENCE'){
      const q=pub?w*.333:art?-w*.381:w*.416
      const text=pub?'THE OLD':art?'LIVE':kind==='wine'?'WINE':'BALTI'
      const base=pub?0x393436:bg
      T(q,0,0)
      B(0,3.587,-.893,.049,.078,1.929,iron,'metal')
      B(0,3.72,-.821,.049,.066,1.447,iron,'metal',0,-.18)
      B(0,3.035,-1.173,.122,.819,.987,gold,'metal')
      B(0,3.034,-1.176,.147,.773,.938,base,'wood')
      for(let s of pair){
        B(0,3.453,-1.173+s*.309,.026,.198,.038,iron,'metal')
        S(s*.091,3.138,-1.172,.817,.206,text,base,ivory,s*H)
        S(s*.091,2.877,-1.171,.858,.176,pub?'LIBRARY':art?'MUSIC':kind==='wine'?'CELLAR':'HOUSE',base,gold,s*H)
      }
      P()
    }
    if(kind==='pizza')B(0,2.817,-.182,w,.137,.086,teal,'metal')
    if(kind==='post'){
      C(2.023,3.129,-.217,.657,.168,.657,red,'metal',0,H)
      S(2.023,3.175,-.319,.622,.161,'POST',red,white)
      S(2.023,2.998,-.319,.591,.147,'OFFICE',red,white)
    }
  }
  for(const s of pair){
    const x=(door+pane)*.5*s
    T(x,0,0)
    B(0,1.569,.517,pane,2.231,.077,pub?0x583c34:0x424f54,lod?'display':'darkglass')
    B(s*(pane/2+.061),1.498,.224,.226,2.572,.557,wood,'wood')
    B(-s*pane/2,1.497,.21,.139,2.64,.529,wood,'wood')
    if(!lod){
      B(0,2.584,.074,pane-.167,.052,.059,warm,'lit')
      B(0,.564,.169,pane,.145,.594,wood,'wood')
      B(0,.622,-.113,pane,.047,.068,gold,'metal')
      B(0,2.245,-.056,pane,.057,.085,wood,'metal')
      display(kind,pane-.227,s)
      if(pub||pane>3.3){
        for(let j=-1;j<=1;j++)B(j*pane*.234,1.658,-.054,.05,2.079,.049,wood,'metal')
        for(let j=0;j<4;j++)B(0,.821+.397*j,-.055,pane,.034,.034,wood,'metal')
      }
      if(pub||art){
        const u=s*pane/2
        T(0,.372,0)
        B(u,2.377,-.356,.048,.056,.742,iron,'metal')
        B(u,2.145,-.663,.037,.486,.04,iron)
        if(pub){
          G.cone(u,1.856,-.658,.592,.326,.613,0x5d483a,'wood')
          E(u,1.967,-.66,.827,.494,.758,0x405128,'leaf')
          for(let i=0;i<5;i++)E(u+.298*sin(i*1.365),1.907+.149*sin(i*2),-.912,.146,.158,.126,[0xb04b4a,0xdd8276,0xebce74][i%3],'cloth')
        }else E(u,1.872,-.647,.29,.299,.296,0xffe5b0,'lit')
        P()
      }
    }
    P()
  }
}
function display(k,w,s){
  const v=(x,y,width,h,c,mat='plain',z=.266)=>B(x,y,z,width,h,.151,c,mat)
  const mark=(x,y,width,h,title,bg,fg)=>S(x,y,.118,width,h,title,bg,fg)
  const shelf=(y,c=cream)=>B(0,y,.261,w,.061,.411,c,'wood')
  const variants=[0x325348,0xb77848,0x662c35,0x252e3a,0xb44141,0xe9ca68]
  if(k==='ale'){
    for(let j=-1;j<=1;j++){
      const x=w*j*.295
      C(x,1.061,.243,.116,.869,.116,iron,'metal')
      C(x,1.241,.254,1.193,.111,.467,0x6b3e2d,'wood')
      for(let n of pair){
        C(x+n*.233,1.449,.221,.156,.343,.149,0xc68733,'metal')
        C(x+n*.233,1.612,.221,.16,.068,.157,ivory)
      }
      B(x,2.225,.18,.029,.706,.031,iron)
      G.cone(x,1.906,.191,.435,.256,.319,0xbd7a3a,'lamp')
      E(x,1.778,.193,.149,.129,.142,warm,'lit')
    }
    v(0,.897,w,.481,0x886b4b,'wood',.093)
    mark(0,.914,2.781,.266,s<0?'HOT FOOD  ·  REAL ALE':'THE OLD LIBRARY',0x886b4b,ivory)
  }else if(k==='wine'){
    shelf(.765,0xa77653);shelf(1.428,0xa77653)
    for(let j=0;j<2;j++)for(let i=0;i<min(8,Math.floor(w/.246));i++){
      const x=at(i,min(8,Math.floor(w/.246)),w*.859),y=.797+.663*j,c=variants[(j+2*i)%4]
      C(x,y+.153,.24,.139,.315,.145,c,'metal')
      C(x,y+.348,.24,.047,.156,.05,c,'metal')
      v(x,y+.144,.133,.144,ivory,'plain',.216)
    }
  }else if(k==='artbar'||k==='art'){
    const bar=k==='artbar'
    v(0,1.733,w*.751,.924,cream,'wood',.43)
    v(0,1.713,w*.662,.767,s>0?0x9b4e35:teal,'plain',.31)
    if(bar){
      mark(0,1.826,w*.51,.208,s<0?'ART  /  CAFÉ':'LIVE MUSIC',s<0?teal:0x9b4e35,ivory)
      mark(0,1.539,w*.49,.153,s<0?'UPSTAIRS':'DOWNSTAIRS',s<0?teal:0x9b4e35,ivory)
      C(0,.964,.264,w*.743,.113,.443,0xc0a381,'wood')
      for(let i of pair){
        C(i*w*.207,1.094,.165,.18,.134,.169,cream)
        E(i*w*.207+.118,1.094,.163,.069,.081,.069,white)
        C(i*w*.207,1.163,.165,.144,.011,.157,0x61402d)
      }
      C(0,1.15,.291,.222,.321,.221,0xc87144,'stone')
      for(let a=-2;a<=2;a++)E(.141*a,1.406-.041*abs(a),.216,.222,.41,.145,0x5e783e,'leaf',0,0,-.291*a)
    }else{
      E(0,1.778,.151,.431,.432,.171,red,'cloth')
      E(0,1.915,.146,.276,.364,.11,0xc96f59,'cloth')
      B(0,1.336,.169,.035,.791,.038,teal)
      mark(0,.906,w*.82,.181,s>0?'TATTOO':'PIERCING',iron,ivory)
    }
  }else if(k==='cut'){
    for(let i of pair){
      const u=i*w*.239
      v(u,1.707,w*.378,1.037,steel,'metal')
      v(u,1.721,w*.315,.913,0x879da1,'glass',.222)
      C(u,.797,.218,.088,.418,.093,steel,'metal')
      v(u,.963,w*.313,.202,coal,'cloth',.199)
      v(u,1.136,w*.265,.33,coal,'cloth',.276)
    }
    const x=s*w*.414
    C(x,1.761,-.134,.162,1.099,.165,white,'metal')
    for(let i=0;i<6;i++)C(x,1.352+i*.157,-.134,.174,.087,.177,i%2?blue:red,'metal',0,0,.43)
    for(let i of pair)E(x,1.76+i*.562,-.134,.191,.158,.191,gold,'metal')
  }else if(k==='pans'||k==='rolls'){
    for(let j=0;j<2;j++){
      const y=.872+j*.632
      shelf(y)
      if(k==='rolls')for(let i=0;i<4;i++){
        E(at(i,4,w*.904),y+.178,.211,w*.217,.177,.225,0xd4a567,'stone')
        E(at(i,4,w*.904),y+.106,.216,w*.22,.072,.229,0x637235,'cloth')
      }else for(let i of pair){
        C(i*w*.224,y+.188,.267,w*.339,.32,.332,steel,'metal')
        C(i*w*.224,y+.353,.267,w*.357,.069,.351,lead,'metal')
        C(i*w*.224,y+.414,.267,.071,.091,.081,iron)
      }
    }
    mark(0,2.001,w*.821,.181,k==='rolls'?(s<0?'HOT & COLD':'SANDWICHES'):'KITCHENWARE',iron,white)
  }else if(k==='tyre'){
    for(let j=-1;j<=1;j++){
      C(0,1.469+j*.543,.314,.551,.209,.542,coal,'metal',0,H)
      C(0,1.469+j*.543,.204,.319,.105,.324,steel,'metal',0,H)
      C(0,1.469+j*.543,.149,.137,.069,.139,lead,'metal',0,H)
    }
  }else if(k==='drape'){
    for(let j=0;j<7;j++)v(at(j,7,w),1.414,w*.146,1.491,variants[j%6],'cloth',.234+.081*(j%2))
    B(0,2.189,.195,w,.065,.1,gold,'metal')
  }else if(k==='let'||k==='handset'||k==='fly'){
    for(let j=0;j<3;j++)for(let i of pair){
      const y=1.013+.457*j,x=i*w*.236
      v(x,y,w*.417,.394,k==='handset'?iron:cream)
      v(x,y+.051,w*.311,.178,k==='let'?0x95644c:0x5493bc,'plain',.191)
      F(x,y-.11,.105,w*.222,.049,k==='handset'?white:iron,'plain')
    }
  }else if(k==='cash'){
    if(s<0){
      v(0,1.263,w*.873,1.891,blue)
      v(0,1.362,w*.62,.827,steel,'metal',.243)
      v(0,1.598,w*.418,.31,iron,'darkglass',.203)
      v(0,1.109,w*.24,.078,coal,'metal',.197)
      mark(0,2.067,w*.603,.14,'CASH',blue,white)
    }else mark(0,1.43,w*.834,.29,'SAVINGS',blue,white)
  }else if(k==='pizza'||k==='menu'){
    v(0,1.631,w*.681,1.075,cream)
    mark(0,1.95,w*.567,.147,k==='pizza'?'PIZZA':'MENU',cream,red)
    for(let j=0;j<5;j++)F(0,1.246+j*.122,.18,w*(.384+.046*(j%3)),.049,iron,'plain')
    v(0,.851,w,.401,k==='pizza'?teal:0x73352f,'cloth')
  }else{
    const isPost=k==='post',isIce=k==='ice'||k==='freezer'
    const col=isIce?0xea282c:isPost?red:0x278550
    v(0,1.573,w*.872,1.464,col)
    v(0,.837,w,.317,white,'metal')
    const copy=isPost?(s>0?'STAMPS':'PARCELS'):isIce?(s>0?'£1':'FROZEN'):(s>0?'FRESH':'LUNCH')
    mark(0,1.731,w*.782,s>0&&isIce?.627:.247,copy,col,white)
    mark(0,1.209,w*.728,.166,isPost?'COUNTER':isIce?'OFFERS':'ON THE GO',col,cream)
  }
}
})()
