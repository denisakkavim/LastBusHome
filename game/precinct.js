/* Mill Weir • Noel • Coventry's pedestrian axis. Sources and departures in PRECINCT.md.
   Loaded before world compilation. New colliders are ordinary lots, including the escalator. */
(() => {
'use strict'
const {PI,cos,sin,atan2,hypot}=Math,H=PI/2,both=[-1,1]
const {box:B,cyl:C,ball:E,sign:S,push:T,pop:P,shadow:D}=G
const chalk=0xe2dbca, cream=0xfff4d6, gold=0xe3b763, brick=0xa1583c, chestnut=0x824532,
      tile=0xb89a77, slate=0x35534e, gun=0x2b373c, steel=0x9caaaf, light=0xffe8b5,
      glass=0x86a6b1, black=0x181f24, green=0x176251, blue=0x20485b, plum=0x793443
// Fictional tenants. Reuse the Lower Precinct names on either side of its threshold.
const shops=[['HAWKINS',gun],['PAPER CUP',plum],['LOWER CASE',blue],['BECKETT',black],
             ['fine print',green],['KEEPSAKE',0x6e4332],['SOLE',0x363036],['PAGE SIX',0x32576e],
             ['VIOLET',0x5a3a64],['LITTLE FOX',chestnut],
             ['MADE LOCAL',green],['TEA LEAF',chestnut],['TURNOVER',plum],['BEDFORD',gun],
             ['STUDIO ONE',0x475a67],['MILL & SON',black],['HOLT SHOES',blue],['BOX SET',green],
             ['ELM',plum],['MINNOW',blue],
             ['STOCKROOM',black],['BUN STOP',0x6f4135],['COVER STORY',green],['LUMEN',slate],
             ['MARSHALL',chestnut],['VALE',plum],['FOOTWEAR',gun],['ELEVEN',0x3c4261],
             ['silk road',green],['FALLOW',0x994632]]
function storefront(w,i,lod){
  const k=i%10,[name,c]=shops[i]
  B(0,1.62,-.053,w,3.25,.132,c)
  B(0,1.58,-.143,w-.19,2.86,.07,steel,[1,2,7].includes(k)?'display':'darkglass')
  B(0,3.53,-.156,w,.81,.26,c)
  S(0,3.51,-.298,w*.77,.49,name,c,cream)
  // Empty unit behind a concertina shutter.
  if(k===3){
    B(0,1.582,-.209,w-.16,3.094,.149,0x677172,'metal')
    if(!lod){
      for(let j=1;j<16;j++)B(0,.191*j,-.294,w-.232,.038,.05,0x354143,'metal')
      B(0,.125,-.294,w-.16,.11,.091,gun)
      S(-.57,1.673,-.351,1.53,.698,'TO LET',plum,cream)
    }
    return
  }
  if(lod)return
  for(const s of both){
    B(s*(w/2-.092),1.64,-.182,.108,3.16,.21,gun,'metal')
    B(s*.821,1.57,-.205,.09,3.07,.116,gun,'metal')
    B(s*.104,1.29,-.284,.041,.46,.05,steel,'metal')
    B(s*.441,1.39,-.191,.723,2.41,.06,glass,'darkglass')
    const x=s*(w/4+.401),dw=w/2-.928
    B(x,.242,-.224,dw,.27,.11,c)
    if(k===5||k===6){
      // A goldsmith's plinths and isolated trainers, each in a spotlit case.
      B(x,.742,-.233,dw-.129,.787,.244,c,'wood')
      for(let j=-1;j<=1;j++){
        let X=x+dw*j*.28,y=j===0?1.473:1.26
        B(X,1.193,-.354,.307,2*(y-1.193),.249,chalk,'stone')
        if(k===6){
          B(X,y+.061,-.321,.328,.105,.136,j===1?chestnut:cream,'cloth')
          B(X+.083,y+.137,-.321,.156,.067,.136,j===1?chestnut:cream,'cloth')
        }else{
          E(X,y+.098,-.333,.19,.203,.123,black,'cloth')
          C(X,y+.133,-.35,.147,.027,.161,gold,'metal',0,.499)
        }
        C(X,2.472,-.341,.107,.053,.112,light,'lamp')
      }
    }else if(k===4||k===0){
      B(x,1.51,-.214,dw*.824,1.841,.072,cream)
      B(x,1.51,-.267,dw*.751,1.717,.072,k===4?0x327985:plum)
      C(x,1.841,-.311,.64,.048,.64,k===4?gold:0xaa5940,'plain',0,H)
      S(x,1.024,-.365,dw*.669,.351,k===4?'PRINT   £5':'HALF PRICE',k===4?blue:plum,cream)
    }else if(k===8||k===9){
      // Hem, tunic and neck of a window mannequin.
      C(x,.414,-.31,.58,.081,.28,gun,'metal')
      C(x,.807,-.31,.069,.78,.069,steel,'metal')
      G.cone(x,1.437,-.304,.577,1.091,.361,k===8?0xb889a4:chestnut,'cloth')
      E(x,1.564,-.308,.434,.582,.282,k===8?0xb889a4:chestnut,'cloth')
      E(x,1.946,-.31,.188,.265,.191,chalk)
    }
  }
  B(0,2.65,-.213,w-.14,.073,.07,gun)
  B(0,1.56,-.2,.083,3.07,.101,gun)
  B(0,3.064,-.237,w-.06,.069,.18,light,'lamp')
  B(0,.071,-.246,1.75,.1,.39,gun)
}
function threshold(exit){
  B(0,1.61,-.08,4.1,3.22,.16,gun)
  for(const s of both){
    B(s*.872,1.46,-.188,1.676,2.65,.081,glass,'darkglass')
    C(s*.216,1.15,-.301,.053,.68,.053,steel,'metal')
    B(s*.862,1.09,-.24,1.65,.079,.053,steel,'metal')
    for(let i=0;i<8;i++)B(s*(.19+i*.193),1.441,-.239,.082,.068,.021,chalk)
  }
  B(0,2.86,-.25,3.484,.086,.077,steel,'metal')
  if(exit)S(0,3.12,-.27,1.37,.385,'EXIT  ↓',0x206648,0xffffff)
}
function lower(b,lod){
  const w=b.w,d=b.d
  T(0,0,-d/2)
  B(0,6.41,d/2,w,13,d,brick,'brick')
  B(0,13.01,d/2,w+.29,.38,d+.23,chalk)
  B(0,8.16,-.134,w-.55,5.98,.28,chalk,'stone')
  B(0,8.46,-.309,w-.78,4.72,.155,glass,'glass')
  B(0,4.41,-1.18,w-.31,.82,3.68,chalk,'stone')
  B(0,6.96,-.616,16.3,13.91,1.36,glass,'darkglass')
  G.roof(0,15.26,-.4,2.58,2.93,16.32,glass,'darkglass',H)
  B(0,4.67,-2.01,16.47,1.422,2.37,blue,'metal')
  // Fill the missing strip of concourse between the graph's pavement and the threshold.
  B(0,-.106,-22.5,106,.207,46,0xb69f81,'paving')
  if(lod<2){
    S(0,4.65,-3.222,12.6,.943,'LOWER PRECINCT',blue,cream)
    for(const s of both){
      for(let j=0;j<5;j++){
        const x=s*(11.59+6.589*j)
        T(x,0,0);storefront(6.53,(s===1?0:5)+j,lod);P()
        B(x+3.29*s,2.02,-2.54,.348,4.14,.418,chalk,'stone')
        B(x,8.42,-.407,.24,5.11,.21,chalk)
        if(!lod){
          for(const k of both)B(x+k*1.60,8.45,-.416,.089,5.06,.113,steel,'metal')
          B(x,4.012,-1.92,3.2,.064,.34,light,'lamp')
          B(x,5.37,-2.961,6.51,1.19,.064,gun,'rail')
          B(x,5.977,-2.949,6.59,.092,.087,steel,'metal')
        }
      }
      B(s*24.83,8.4,-.416,33.09,.491,.241,chalk)
      B(s*8.112,6.94,-1.33,.424,14.039,.344,chalk,'stone')
      B(s*4.06,15.31,-1.465,8.73,.22,.363,chalk,'metal',0,0,-s*.346)
    }
    for(let j=-3;j<=3;j++)B(j*2,9.62,-1.364,.126,8.65,.138,steel,'metal')
    for(let j=0;j<=4;j++)B(0,5.63+j*2.05,-1.396,16.16,.131,.146,steel,'metal')
    for(const j of [-3,-2,-1,1,2,3])B(j*2,2,-1.387,.155,4,.17,steel,'metal')
    T(0,0,-1.329);threshold(false);P()
    if(!lod){
      B(0,3.84,-2.31,13,.105,.221,light,'lit')
      for(const s of both)for(let j=0;j<3;j++){
        B((3+j*2)*s,1.74,-1.367,1.85,3.51,.11,glass,'display')
        B((3+j*2)*s,.14,-1.411,1.96,.277,.142,gun)
      }
    }
  }
  P()
}
// Ten bays, four floors, exposed stone pilasters and recessed casements.
function upper(b,lod){
  const w=b.w,d=b.d,bay=w/10,north=b.yaw===PI
  T(0,0,-d/2)
  B(0,7.78,d/2+.5,w,15.73,d-1,brick,'brick')
  B(0,2,d/2,w,4.22,d,brick,'brick')
  B(0,10.17,.7,w-.68,11.1,.78,tile,'stone')
  B(0,6.19,.157,w-1,3.64,.65,glass,'darkglass')
  B(0,4.218,-1.109,w+.09,.523,4.63,chalk,'stone')
  B(0,15.897,d/2-.811,w+.49,.434,d+2.16,chalk)
  for(const y of [10.01,13.82]){
    B(0,y,.128,w-.84,2.68,.442,glass,'glass')
    B(0,y-1.551,-.569,w-.74,.223,2.467,chalk)
  }
  if(lod<2){
    for(let j=0;j<10;j++){
      let x=(j-4.5)*bay
      T(x,0,0);storefront(bay-.28,(j+(north?1:4))%10+(north?10:20),lod);P()
      B(x,8.161,-.117,bay-.071,.694,.51,chestnut,'wood')
      if(!lod){
        B(x,3.922,-1.64,1.94,.057,.3,light,'lamp')
        for(let y of [6.14,10.01,13.82]){
          for(const k of [-1,0,1])B(x+k*bay/4,y,y===6.14?-.216:-.121,.061,2.727,.09,gun)
          B(x,y+.638,y===6.14?-.223:-.116,bay,.061,.084,gun)
        }
        if(!north&&j>=4&&j<=6){
          B(x,6.26,-.467,bay-.89,2.17,.872,steel,'metal')
          B(x,6.26,-.918,bay-1.22,1.78,.061,glass,'display')
        }
      }
    }
    for(let j=-5;j<=5;j++){
      B(j*bay,2.01,-.215,.353,4.09,.481,tile,'stone')
      B(j*bay,9.96,-1.37,.413,11.58,.581,slate,'stone')
    }
    for(const y of [4.483,8.574,12.381]){
      B(0,y+.518,y<5?-3.35:-1.689,w,1.013,.071,gun,'rail')
      B(0,y+1.067,y<5?-3.35:-1.689,w,.091,.121,chestnut,'wood')
    }
    for(const k of both){
      T(k*w/2,0,d/2,k*H)
      B(0,3.49,-.121,d-.67,.397,.46,chalk)
      B(0,1.72,-.079,d-.82,3.31,.19,gun,'display')
      for(let j=-1;j<=1;j++){
        B(j*d/3,1.78,-.192,.318,3.77,.255,tile,'stone')
        for(let y of [6.2,10,13.8]){
          B(j*d/3,y,-.078,3.211,2.41,.19,chalk,'stone')
          B(j*d/3,y,-.184,2.975,2.203,.107,glass,'sash')
        }
      }
      P()
    }
  }
  P()
}
// Triple flight with segmented green canopy. Static scenic model, not a lift.
function escalators(b,lod){
  const a=Math.atan(4.39/10.8)
  T(0,2.252,0,0,0,-a)
  B(0,-.394,0,11.92,.84,5.139,slate,'metal')
  B(0,2.78,0,12.24,.22,5.24,green,'metal')
  for(const s of both){
    B(0,.192,s*2.543,12.178,1.27,.167,green,'metal')
    B(0,1.727,s*2.487,12.128,1.817,.086,glass,'darkglass')
    B(0,2.222,s*1.98,12.187,.771,.079,glass,'glass',0,s*.54)
  }
  if(lod<2){
    for(let j=-4;j<=4;j++){
      B(j*1.49,2.947,0,.113,.162,5.394,green,'metal')
      for(const s of both)B(j*1.49,1.435,s*2.582,.152,2.917,.159,green,'metal')
    }
    for(const k of [-1.5,-.5,.5,1.5]){
      B(0,.477,k*1.642,11.77,.957,.173,steel,'metal')
      B(0,1.009,k*1.642,11.97,.096,.107,black)
    }
    if(!lod)for(let j=0;j<27;j++){
      const x=(j-13)*.4318
      B(x,.091,0,.418,.214,4.891,gun,'metal',0,0,a)
      B(x+.169,.202,0,.051,.016,4.872,gold,'metal',0,0,a)
    }
  }
  P()
  B(-5.761,4.562,0,1.634,.41,5.451,slate)
  B(-5.681,7.474,0,1.999,.197,5.615,green,'metal')
  for(const k of both){
    B(-5.615,5.968,k*2.61,2.001,3.124,.19,green,'metal')
    B(-5.317,2.163,k*1.432,.56,4.461,.624,gun,'metal')
  }
  S(.26,4.47,-2.762,4.23,.49,'WEST ORCHARDS',green,cream)
}
// The paving diamonds follow a single grid across the throat of both routes.
// Small height offsets reserve room for the graph's path surfaces at 0.0325.
function square(lod){
  T(1344.5,0,-5940)
  B(0,-.076,-2.5,58,.19,40,0xae8060,'paving')
  B(0,-.043,0,58,.172,21,0xa2664c,'paving')
  for(let i=-4;i<=4;i++){
    B(i*6.1,.0413,0,4.28,.014,4.28,0xd3a360,'paving',PI/4)
    if(!lod)B(i*6.1,.047,0,3.43,.012,3.43,0xbc7955,'paving',PI/4)
    for(const s of both)B(i*6.1,.041,s*6.09,4.28,.014,4.28,0xc69257,'paving',PI/4)
  }
  if(lod<2)for(const s of both){
    B(0,.045,s*9.32,57,.016,.382,0xd3a465,'stone')
    B(0,.046,s*9.89,57,.017,.114,0xe1be83,'stone')
  }
  // Gallery bridge at the Lower Precinct end. The eastern view remains clear.
  B(-24.36,4.192,-2.54,3.267,.518,29.4,chalk,'stone')
  for(const s of both){
    C(-24.36,2,s*11.93-2.66,.43,4.1,.43,slate,'metal')
    B(-24.36+s*1.579,4.949,-2.54,.094,1.031,29.41,slate,'rail')
    B(-24.36+s*1.579,5.479,-2.54,.081,.091,29.44,chestnut,'wood')
    if(!lod){
      B(-24.36+s*1.593,4.2,-2.54,.204,.308,29.413,slate,'metal')
      C(-24.36,3.71,s*11.93-2.66,.77,.466,.77,slate,'metal')
      C(-24.36,.61,s*11.93-2.66,.68,1.336,.68,slate,'metal')
      S(-24.36+s*1.679,4.2,-2.54,5.13,.467,s>0?'LOWER PRECINCT':'UPPER PRECINCT',blue,cream,s*H)
      for(let i=0;i<5;i++){
        B(-24.36+s*.847,3.921,i*5.23-12.81,.201,.081,3.491,light,'lamp')
      }
    }
  }
  P()
}
function seat(b,lod){
  B(0,.179,0,4.4,.434,.91,tile,'stone')
  B(0,.447,0,4.48,.137,.978,chalk,'stone')
  if(lod)return
  D(0,.041,0,6.9,2.1)
  for(let i=0;i<6;i++)B(0,.541,.371-.148*i,4.36,.087,.116,0x9f6541,'wood')
  for(let k=-1;k<=1;k++){
    B(k*1.942,.691,0,.054,.409,.058,steel,'metal')
    B(k*1.942,.891,0,.06,.045,.69,steel,'metal')
  }
}
function mast(b,lod){
  C(0,4.24,0,.158,8.729,.158,gun,'metal')
  C(0,1.16,0,.238,2.419,.238,gun,'metal')
  B(0,8.47,0,1.633,.114,.129,gun,'metal')
  if(lod===2)return
  for(const s of both){
    B(.58*s,8.322,0,.471,.234,.532,gun,'metal',0,0,s*.31)
    B(.543*s,8.207,0,.414,.117,.471,light,'lamp',0,0,s*.31)
  }
  B(.514,5.739,0,.893,2.77,.057,b.seed%2?plum:blue,'cloth')
  for(const y of [4.314,7.166])B(.46,y,0,1.161,.074,.087,gun,'metal')
  for(let j=0;j<3;j++)B(.514,6.662-j*.319,-.039,.327,.327,.025,cream,'cloth',0,0,PI/4)
  S(.52,5.284,-.054,.867,.197,'COVENTRY',b.seed%2?plum:blue,cream)
  S(.52,4.854,-.054,.821,.398,'2021',b.seed%2?plum:blue,cream)
}
function lanes(b,lod){
  const w=b.w,n=b.z===-5971?3:2,h=b.z===-5971?13:10
  T(0,0,-b.d/2)
  B(0,h/2-.122,b.d/2,w,h+.244,b.d,brick,'brick')
  B(0,h+.038,b.d/2,w+.064,.271,b.d+.124,chalk,'stone')
  B(0,h+.214,b.d/2,w+.085,.116,b.d+.161,green,'metal')
  B(0,5.217,-.011,w,.398,.781,tile,'stone')
  B(0,2.492,-.062,w-.184,5.1,.234,gun)
  if(lod<2)for(let j=0;j<n;j++){
    const bay=w/n,idx=b.z===-5971?j:b.z===-5912?j+3:j+5
    const [shop,c]=[['ZIZZI',gun],['BISTROT PIERRE',blue],['LAS IGUANAS',green],
                     ['COSY CLUB',plum],['WAGAMAMA',black],['HOMES',slate],['& LIVING',slate]][idx]
    T((j-(n-1)*.5)*bay,0,0)
    B(0,1.86,-.23,bay-.422,3.802,.106,steel,'display')
    B(0,4.249,-.304,bay-.163,.925,.461,c)
    S(0,4.26,-.553,bay*.767,.591,idx===1?'BISTROT PIERRE   ↑':shop,c,cream)
    if(idx===1){
      B(0,6.15,-1.141,bay,.197,2.548,chalk,'stone')
      B(0,6.767,-2.393,bay,1.119,.073,gun,'rail')
      B(0,7.344,-2.396,bay,.074,.113,gun,'metal')
      S(0,6.806,-2.461,5.039,.587,shop,c,cream)
    }
    B(0,3.598,-1.013,bay-.339,.106,2.133,c,'cloth',0,-.264)
    B(0,3.218,-2.037,bay-.321,.257,.064,c,'cloth')
    for(const k of both){
      B(k*(bay/2-.145),2.5,-.232,.294,5.11,.641,brick,'brick')
      for(const y of h>11?[7.35,10.76]:[7.46]){
        B(k*bay/4,y,-.081,bay*.426,2.922,.182,chalk,'stone')
        B(k*bay/4,y,-.195,bay*.387,2.595,.107,glass,'sash')
      }
      if(!lod){
        for(let i=1;i<=4;i++)B(k*bay*i/8,1.924,-.317,.101,3.786,.14,c,'metal')
        B(k*bay/4,3.651,-1.031,1.664,.081,.18,light,'lamp')
        B(k*.113,1.165,-.443,.068,.564,.079,gold,'metal')
      }
    }
    P()
  }
  // Recessed service side and returns facing the route to St Michael's.
  if(lod<2)for(const [x,z,width,a] of [[0,b.d,w,PI],[-w/2,b.d/2,b.d,-H],[w/2,b.d/2,b.d,H]]){
    T(x,0,z,a)
    B(0,4.356,-.104,width,.416,.268,tile,'stone')
    const n=Math.floor(width/3.6)
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*width/n
      B(x,1.786,-.11,2.81,3.659,.242,gun,'darkglass')
      for(const y of h>11?[6.931,10.747]:[7.202]){
        B(x,y,-.082,2.325,2.994,.192,tile,'stone')
        B(x,y,-.202,2.116,2.793,.128,glass,'sash')
      }
    }
    P()
  }
  P()
}

// The north-west corner of our compressed Burges and Corporation Street.
// Dark mock-Tudor work returns around the pub. Keep the retail parade
// separate from the real frontages on either side of the pedestrian walk.
function burges(b,lod){
  const w=b.w,d=b.d,h=w/2,half=d/2
  const timber=0x4b362e,lead=0x45484c,red=0x834331,pale=0xbba387,gilt=0xe8c480
  const wood=(x,y,z,w,h,d,c=timber,a=0)=>B(x,y,z,w,h,d,c,'wood',0,0,a)
  const innWidth=14.72,start=-h+innWidth,centre=-h+innWidth*.5
  B(centre,5.11,0,innWidth,10.36,d,0x6f4837,'brick')
  G.roof(centre,11.942,0,innWidth+.37,3.68,d+.353,0x4b4143,'slate')
  for(let k of both){
    const u=centre+k*4
    B(u,12.852,-1.408,.997,2.774,.962,red,'brick')
    B(u,14.269,-1.408,1.12,.337,1.089,pale,'stone')
    for(let j of both)C(u+j*.248,14.66,-1.408,.231,.638,.238,brick,'brick')
  }
  function frontage(width){
    B(0,1.893,-.071,width,3.899,.211,timber,'wood')
    B(0,.493,-.16,width,1.091,.286,0x795646,'brick')
    B(0,6.882,-.112,width,6.322,.282,0xd8c6a6,'stone')
    for(let y of [3.423,4.194,7.031,9.929])wood(0,y,-.269,width,.237,.263)
    const count=4,span=width/count
    for(let j=0;j<=count;j++)wood((j-2)*span,5.117,-.258,.212,10.172,.231)
    B(0,3.823,-.293,width,.781,.323,0x342825,'wood')
    S(0,3.814,-.477,width*.728,.467,'T H E   T U D O R   R O S E',0x342825,gilt)
    if(lod===2)return
    for(let j=0;j<count;j++){
      const u=(j-1.5)*span
      for(let level=0;level<3;level++){
        let y=level===2?8.456:level?5.612:1.976
        const n=level===0?4:3,width=span*(level===2?.569:.719)
        if(!level&&j===0){
          wood(u,1.63,-.233,1.674,3.333,.367,0x785344)
          wood(u,1.452,-.448,1.366,2.838,.131,0x473023)
          for(let s of both)B(u+s*.727,1.422,-.47,.105,3.23,.172,pale,'stone')
          if(!lod)for(let y of [.561,1.573,2.484])for(let k of both)
            wood(u+.308*k,y,-.53,.496,.71,.077,0x603d2b)
          continue
        }
        const hh=level===2?1.27:1.608
        B(u,y,-.263,width+.154,hh+.255,.306,pale,'stone')
        for(let k=0;k<n;k++)
          B(u+((k+.5)/n-.5)*width,y,-.411,width/n-.079,hh,.116,level?glass:0x704e37,'glass')
        if(!lod){
          wood(u,y+.148,-.489,width,.072,.044,lead)
          B(u,y-hh/2-.106,-.37,width+.281,.14,.392,pale,'stone')
          if(level===2)for(let s of both)
            wood(u+s*span*.332,7.54,-.317,.085,1.326,.099,timber,s*.742)
        }
      }
      if(!lod)for(let s of both)for(let i=0;i<2;i++)
        wood(u+s*span*.388,5.84+2.881*i,-.282,.094,2.574,.158)
    }
    for(const x of [-width*.425,width*.425]){
      C(x,5.611,-.447,.124,8.568,.124,lead,'metal')
      B(x,7.011,-.443,.329,.47,.271,lead,'metal')
    }
  }
  T(centre,0,-half);frontage(innWidth);P()
  T(-h,0,0,-H);frontage(d)
  if(lod!==2){
    const a=[-half+.28,10.207,-.26],b=[half-.28,10.207,-.26],p=[0,13.607,-.26]
    G.tri(a,p,b,0xd8c6a6,'stone')
    for(let k of both)wood(k*(half-.235)*.5,11.888,-.307,8.783,.225,.214,timber,-.414*k)
    for(let i=-5;i<=5;i++){
      const l=3.41-.551*Math.abs(i)
      wood(i*1.241,10.215+l*.5,-.321,.173,l,.151)
    }
    wood(0,10.155,-.271,d+.181,.284,.323)
  }
  P()
  if(!lod){
    T(centre-5.604,0,-half-1.061,H)
    B(0,5.561,-.02,1.862,.136,.182,gun,'metal')
    B(0,4.756,0,1.29,1.309,.158,timber,'wood')
    for(let k of both){
      T(0,0,0,k>0?0:PI)
      for(let j=0;j<5;j++){
        const a=j*2*PI/5
        C(.271*cos(a),4.834+.271*sin(a),-.118,.413,.08,.413,0xb44b43,'plain',0,H)
      }
      C(0,4.834,-.163,.346,.06,.346,gilt,'plain',0,H)
      S(0,4.303,-.128,1.02,.121,'TUDOR ROSE',timber,cream)
      P()
    }
    P()
  }
  // A shorter 1930s street wall than the historic shopping run. The
  // tenants and upper-floor notices are invented.
  const count=4,span=(w-innWidth)/count
  const shops=[['THE BINDERY',green],['ROLLED OATS',chestnut],['PAPER + PEN',blue],['THREAD',plum]]
  for(let j=0;j<count;j++){
    const x=start+(j+.5)*span,h=11.318+(j%2)*.518
    T(x,0,-half)
    B(0,(h-.08)*.5,half,span-.011,h,d,j===2?0x875447:0x9e6042,'brick')
    B(0,h-.122,half,span,.349,d+.219,pale,'stone')
    B(0,h+.105,half,span-.279,.112,d-.347,lead,'slate')
    for(let k of both)B(k*(span/2-.195),5.5,0,.277,11,.264,pale,'stone')
    const [name,c]=shops[j]
    B(0,2,-.141,span-.284,4.123,.347,c)
    B(0,1.638,-.339,span-.522,2.653,.114,glass,j%2?'darkglass':'display')
    S(0,3.506,-.326,span*.744,.483,name,c,cream)
    B(0,4.114,-.176,span,.19,1.066,pale,'stone')
    if(lod!==2){
      for(const y of [5.756,8.974])for(const k of both){
        const u=k*span*.217
        B(u,y,-.097,2.653,2.304,.249,pale,'stone')
        for(let i of [-1,0,1])B(u+i*.811,y,-.236,.727,2.023,.14,glass,'sash')
        if(!lod)B(u,y-1.127,-.233,2.684,.171,.472,pale,'stone')
      }
      for(let i=-2;i<=2;i++)B(i*.931,1.667,-.393,.082,3.019,.087,c,'metal')
      B(-1.534,1.525,-.428,1.282,2.822,.127,0x273037,'darkglass')
      B(-1.106,1.326,-.521,.069,.709,.087,steel,'metal')
      B(0,3.989,-.428,3.985,.092,.123,light,'lamp')
      if(j===1){
        B(.683,1.009,-.423,3.296,.269,.246,chestnut,'wood')
        S(.683,2.319,-.477,2.864,.383,'PORRIDGE  £2.50',chestnut,cream)
        if(!lod)for(let k=-2;k<=2;k++){
          C(.683+k*.456,1.293,-.477,.201,.307,.191,cream)
          C(.683+k*.456,1.456,-.477,.226,.041,.206,gun)
        }
      }
      if(j===3){
        B(.525,1.665,-.519,3.682,2.698,.164,steel,'metal')
        if(!lod)for(let i=0;i<13;i++)B(.525,.403+i*.204,-.626,3.693,.044,.068,gun,'metal')
        S(.525,1.888,-.665,1.783,.379,'CLOSED',plum,cream)
      }
      if(j===3)S(0,8.117,-.489,4.173,.618,'UPSTAIRS TO LET',plum,cream)
    }
    P()
  }
  T(h,0,0,H)
  B(0,2.056,-.129,d,4.314,.263,plum)
  S(0,3.667,-.287,8.346,.487,'THREAD  /  COVENTRY',plum,cream)
  for(let u of [-5.42,-1.807,1.807,5.42]){
    B(u,1.809,-.206,3.372,2.796,.229,glass,'darkglass')
    for(let y of [5.892,8.933])B(u,y,-.116,2.277,2.117,.203,glass,'sash')
  }
  P()
}

// Bounding walls of Broadgate. Preserve the pedestrian gap beside Cross Cheaping.
function leofric(b,lod){
  const w=b.w,d=b.d
  B(0,8.741,0,w,17.79,d,brick,'brick')
  B(0,17.726,0,w+.31,.331,d+.38,chalk)
  for(const [x,z,span,a] of [[0,-d/2,w,0],[w/2,0,d,H],[0,d/2,w,PI]]){
    T(x,0,z,a)
    B(0,2.039,-.077,span,4.161,.183,steel,'display')
    B(0,4.321,-1.062,span,.434,2.381,chalk,'stone')
    if(lod<2){
      const count=Math.round(span/3.187)
      for(let i=0;i<count;i++){
        const px=(i-(count-1)*.5)*span/count
        if(a===PI&&px> -10)continue // backing onto the north gallery
        C(px,2.053,-1.932,.423,4.216,.423,tile,'stone')
        for(let j=0;j<3;j++){
          const y=6.83+4.14*j
          B(px,y,-.066,2.454,2.763,.172,chalk,'stone')
          B(px,y,-.192,2.228,2.535,.143,glass,'sash')
          if(!lod)B(px,y-1.424,-.189,2.611,.123,.447,tile,'stone')
        }
      }
    }
    P()
  }
  B(-w/2+5.638,13.538,0,10.727,17.611,d+.811,chalk,'stone')
  if(lod<2)for(let y=6.68;y<22;y+=3.523){
    B(-w/2+5.638,y,-d/2-.713,10.329,2.309,.348,glass,'glass')
    for(let i=1;i<=5;i++)B(-w/2+.48+i*1.713,y,-d/2-.875,.122,2.491,.127,steel,'metal')
  }
}
function owen(b,lod){
  const w=b.w,d=b.d,cyan=0x39c2c4
  B(0,10,0,w,20.16,d,brick,'brick')
  B(0,20.27,0,w+.34,.422,d+.389,chalk)
  T(0,0,-d/2)
  B(0,1.988,-.107,w-.782,4.32,.329,steel,'display')
  B(0,4.371,-1.171,w,.427,2.646,gun,'metal')
  B(4.37,12.148,-.363,w-9.43,15.492,.786,glass,'darkglass')
  B(4.37,19.991,-1.068,w-8.831,.561,2.25,tile,'stone')
  B(-w/2+4.479,13.776,-.273,8.667,18.321,1.268,0x844937,'brick')
  if(lod<2){
    const panel=w-9.431
    for(let i=0;i<=18;i++)B(4.37+(i-9)*panel/18,12.201,-.803,.109,15.57,.175,steel,'metal')
    for(let i=0;i<4;i++){
      B(4.37,4.964+3.798*i,-.934,panel,.463,.241,slate,'metal')
      if(!lod)B(4.37,7.318+3.798*i,-.933,panel,.106,.17,steel,'metal')
    }
    for(let i=0;i<11;i++){
      C((i-5)*w/11,2.07,-2.023,.356,4.228,.356,tile,'stone')
      if(!lod)B((i-5)*w/11,4.127,-1.186,2.148,.114,.341,cream,'lamp')
    }
    for(let i=0;i<7;i++)S(-w/2+4.431,20.893-i*2.162,-.939,1.625,2.08,'PRIMARK'[i],gun,cyan)
    B(0,4.937,-2.334,13.375,1.817,.587,gun)
    S(0,4.946,-2.652,10.841,1.436,'P R I M A R K',gun,cyan)
    for(let s of both)for(let i=0;i<4;i++)B(s*w/2,6.791+i*3.604,d/2,.233,2.681,d-.571,glass,'glass')
  }
  P()
}

// Lower Precinct • glazed court, balcony, tiled wall and café drum.
function counter(){
  // Decagonal drum with one pane left out for the serving hatch.
  T(0,0,16)
  C(0,.286,0,6.72,.343,6.72,gun,'stone')
  C(0,3.761,0,7.28,.367,7.28,chalk,'stone')
  C(0,4.041,0,7.08,.272,7.08,chestnut,'wood')
  C(0,6.771,0,7.84,.254,7.84,chalk)
  C(0,7.031,0,7.41,.324,7.41,slate,'metal')
  C(0,7.197,0,5.23,.159,5.23,glass,'glass')
  B(0,1.867,1.363,4.25,3.422,.24,0x804a31,'wood')
  for(let i=0;i<10;i++){
    T(0,0,0,i*PI/5)
    B(0,.693,-3.151,2.142,.763,.194,slate,'metal')
    B(0,3.144,-3.172,2.128,.84,.147,plum,'metal')
    B(0,5.427,-3.197,2.128,2.478,.121,glass,'darkglass')
    B(0,4.708,-3.287,2.118,.071,.07,steel,'metal')
    B(1.036,3.487,-3.183,.163,6.471,.139,cream,'metal')
    B(0,2.729,-3.347,2.191,.075,.131,light,'lamp')
    if(i!==0){
      B(0,1.878,-3.147,2.067,1.633,.098,glass,i%2?'display':'darkglass')
      B(0,1.082,-3.201,2.124,.122,.261,gold,'metal')
      B(0,1.867,-3.236,.068,1.613,.075,gun,'metal')
    }
    if(!(i%2))S(0,3.134,-3.264,2.026,.552,'R O T U N D A',plum,cream)
    P()
  }
  B(0,1.067,-3.109,2.165,.123,.862,0xbe9065,'wood')
  B(-.687,1.316,-3.121,.381,.368,.243,gun,'metal',0,-.171)
  B(.536,1.305,-3.151,.589,.351,.475,0x332c26,'wood')
  for(let i=0;i<6;i++){
    const x=.351+(i%3)*.178
    C(x,1.546,-3.21+.188*(i%2),.137,.141,.137,cream)
    C(x,1.626,-3.21+.188*(i%2),.145,.032,.145,chestnut)
  }
  B(0,2.443,-2.523,1.607,.303,.07,gun)
  S(0,2.443,-2.568,1.56,.257,'TEA   90p     /     COFFEE   £1.40',gun,cream)
  for(const k of both)C(k*.639,3.071,-2.519,.022,.986,.022,gun,'metal')
  cast.person({x:0,z:-2.41,y:.19,yaw:.14,seed:71,speed:0,phase:1},0)
  P()
}
function booth(){
  T(-7.52,0,7.2)
  B(0,1.273,0,2.227,2.35,1.621,plum,'metal')
  B(0,2.576,0,2.392,.321,1.72,gun,'metal')
  S(0,2.578,-.877,2.33,.304,'4    P H O T O S    £ 5',plum,cream)
  B(0,2.413,-.89,2.158,.031,.047,light,'lit')
  B(.427,1.238,-.827,1.101,2.22,.091,black)
  for(let j=0;j<9;j++)C(.319+j*.077,1.438,-.922,.144,1.762,.077,j%2?0x314152:blue,'cloth')
  B(-.501,1.327,-.854,.716,1.211,.097,chalk,'metal')
  B(-.501,1.632,-.922,.511,.313,.062,black)
  B(-.501,1.033,-.932,.51,.123,.089,gun,'metal')
  for(let s of both)B(s*1.098,1.311,-.861,.061,2.391,.184,steel,'metal')
  P()
}
function garden(){
  B(0,.352,0,1.62,.49,5.449,tile,'stone')
  B(0,.593,0,1.689,.086,5.521,chalk,'stone')
  B(0,.676,0,1.47,.117,5.338,0x463c2e,'bark')
  D(0,.133,0,3.081,6.74)
  const random=G.rand(42)
  for(let j=0;j<17;j++)E(random()-.5,.784,random()*4.823-2.4,.712,.311+random()*.53,.72,j%3?0x577352:0x855546,'leaf')
  for(let i=0;i<3;i++){
    const z=i*1.72-1.71
    C(0,1.566,z,.089,1.772,.089,0x614534,'bark')
    for(let k=0;k<7;k++)E(0,2.357,z,.373,.179,1.972,0x668342,'leaf',k*1.234,.198+k*.1)
  }
  for(let k=-2;k<=2;k++)B(1+k*.091,.57,0,.082,.079,3.92,chestnut,'wood')
  for(let s of both)B(1,.332,s*1.6,.441,.44,.11,gun,'metal')
}
function arcade(){
  B(0,0,16,23.2,.24,32,0xc5b9a8,'stone')
  for(let s of both){
    B(s*4.921,.121,16,1.363,.008,31.95,0xc29774,'stone')
    for(let i=0;i<3;i++)B(s*(3.871+i*.157),.121,16,.073,.012,31.95,slate,'stone')
    for(let i=0;i<8;i++)B(s*4.927,.125,2+i*4,.736,.011,.736,plum,'stone',PI/4)
    B(0,4.511,16+16.116*s,23.2,9.02,.251,0xbc9676,'stone')
    B(0,7.17,16+15.914*s,22.674,3.775,.239,glass,'glass')
    for(let j=-7;j<8;j++)B(j*1.494,7.137,16+15.771*s,.103,3.798,.124,chalk,'metal')
    B(s*11.738,4.577,16,.324,9.154,32,chalk,'stone')
    T(s*11.562,0,16,-s*H)
    for(let j=0;j<5;j++){
      T((j-2)*6.392,0,0)
      storefront(6.237,j+(s>0?5:0),0)
      // A quieter ribbon of first-floor casements breaks up the retail level.
      B(0,6.131,-.178,6.279,3.622,.464,tile,'stone')
      B(0,6.337,-.427,5.952,2.494,.106,glass,(j+s+1)%3?'glass':'darkglass')
      for(let k=-1;k<=1;k++)B(k*1.482,6.337,-.521,.061,2.526,.113,steel,'metal')
      B(0,6.885,-.533,6,.081,.127,steel,'metal')
      B(3.174,4.117,-.389,.248,8.39,.356,tile,'stone')
      B(3.174,2.083,-2.428,.259,4.061,.274,tile,'stone')
      B(0,3.887,-1.386,4.5,.081,.183,light,'lit')
      B(0,8.172,-1.41,4.147,.078,.137,light,'lit')
      P()
    }
    B(0,4.12,-1.393,31.98,.425,2.88,cream,'stone')
    B(0,4.779,-2.803,31.98,.989,.077,slate,'rail')
    B(0,5.332,-2.823,31.98,.091,.107,chestnut,'wood')
    B(0,8.562,-1.563,31.976,.582,3.321,cream)
    P()
    // A glass barrel vault, faceted in five bands per half.
    for(let i=0;i<5;i++){
      const a=(i+.5)*.147, x=s*12.6*sin(a),y=.429+12.6*cos(a)
      B(x,y,16,1.875,.144,32,0x9dcdd7,'glass',0,0,-s*a)
      B(x,y-.124,16,.063,.097,32,steel,'metal')
      for(let j=0;j<9;j++)B(x,y-.212,4*j,1.929,.195,.144,chalk,'metal',0,0,-s*a)
    }
    B(s*8.435,9.35,16,.122,1.368,32,glass,'darkglass')
    B(s*8.435,9.793,16,.23,.135,32,cream,'metal')
    for(let j=0;j<9;j++)B(s*8.406,9.151,4*j,.202,1.491,.147,chalk,'metal')
    const end=16+s*15.97
    const edge=a=>[12.6*sin(a),.429+12.6*cos(a),end]
    for(let j=-5;j<5;j++)G.tri([0,8.823,end],edge(.147*j),edge(.147*(j+1)),glass,'glass')
    for(let k of both)G.tri([0,8.823,end],edge(.735*k),[8.465*k,8.823,end],glass,'glass')
    for(let j=0;j<2;j++){
      B(s*(4.487+4.63*j),2.51,.15,4.37,4.892,.207,glass,'display')
      B(s*(2.321+4.639*j),2.526,.012,.157,5.091,.543,gun,'metal')
    }
    T(s*6.824,0,s===1?8.65:23.29,s===1?PI:0);garden();P()
  }
  for(let j=0;j<=8;j++){
    B(0,8.682,j*4,17.774,.151,.144,chalk,'metal')
    C(0,10.764,j*4,.066,4.217,.066,steel,'metal')
    for(let s of both){
      B(4.19*s,10.553,j*4,.081,9.19,.113,steel,'metal',0,0,s*1.134)
      C(5.871*s,7.369,j*4,.042,2.683,.042,gun,'metal')
      C(5.871*s,6.098,j*4,.392,.241,.392,gun,'metal')
      E(5.871*s,5.96,j*4,.301,.216,.301,light,'lit')
    }
  }
  T(0,0,.113,PI);threshold(true);P()
  for(const y of [4.649,5.197])B(0,y,31.581,23.041,.37,.821,gun)
  S(0,4.876,31.137,9.013,.746,'L O W E R   P R E C I N C T',blue,cream)
  // A new tiled image of the two spires. No reproduction of Cullen's mural.
  for(let i=0;i<30;i++)for(let j=0;j<8;j++){
    const high=1+Math.floor((1-Math.min(Math.abs(i-9),Math.abs(i-19))/3)*6)
    const c=j===0||j<=high?(i%2?slate:gun):j===1&&i%3?plum:[tile,0xc6a157,0x91b9ba,0xd4c7a2][(j*i+i*j*j+3*i)%4]
    B((i-14.5)*.619,j*.49+.49,31.838,.6,.479,.128,c,'stone')
  }
  B(0,.287,31.341,19.824,.328,.986,slate,'stone')
  for(let k=0;k<6;k++)B(0,.489,31.011+k*.138,19.951,.101,.126,chestnut,'wood')
  counter();booth()
  for(const [x,z,yaw,id] of [[-5.41,12.72,1.73,92],[-8.71,25.73,4.05,48],[7.41,23.71,1.924,4],[7.558,24.74,-.13,67]]){
    cast.person({x,z,y:.129,yaw,seed:id,phase:0,speed:0},0)
    D(x,.139,z,1.3,1.34)
  }
}
function family(t){
  const stage=window.game?.jobs?.rotunda||0
  if(!stage){
    T(-7.52,0,7.2)
    B(-.501,.879,-.981,.174,.294,.018,cream,'stone',0,-.17)
    for(let j=0;j<4;j++)B(-.51+(j%2)*.065-.022,.829+(j>1?.108:0),-1.003,.056,.088,.014,gun)
    P()
  }
  const together=stage===3
  // As the print changes hands the two people in it meet again at the counter.
  T(1.43,0,11.625,together?1.11:3.97)
  cast.person({x:0,z:0,y:.12,yaw:0,seed:82,speed:0,phase:0,rest:1,social:true},0)
  const h=1.852+.004*sin(2.21*(t+82))
  C(0,h,-.03,.268,.086,.257,gold,'cloth')
  for(let i=0;i<9;i++){
    T(0,h,-.03,i*PI/4.5)
    G.tri([-.045,.04,-.124],[.045,.04,-.124],[0,.119,-.131],gold,'cloth')
    P()
  }
  P()
  T(together?2.19:.941,.12,together?11.26:30.238,together?-1.831:-.51)
  D(0,.014,0,.576,.593)
  // Padded jacket, small boots, mittens and a bobble hat.
  for(const s of both){
    C(s*.068,.314,0,.119,.589,.129,gun,'wool')
    E(s*.071,.07,-.031,.134,.152,.211,black,'cloth')
    C(s*.163,.672,0,.105,.388,.116,plum,'wool',0,0,s*.166)
    E(s*.192,.461,-.021,.106,.153,.14,0xbf302d,'wool')
  }
  for(let i=0;i<4;i++)E(0,.555+.091*i,0,.329,.176,.251,plum,'wool')
  C(0,.869,0,.247,.078,.241,cream,'wool')
  T(0,.997,-.021,.22*sin(t*1.064),together?.221:0)
  E(0,0,0,.197,.243,.221,0xc48354,'skin')
  for(const s of both){
    E(s*.041,.002,-.1,.018,.018,.013,gun)
    E(s*.095,-.013,.002,.035,.051,.031,0xc48354,'skin')
    B(s*.04,.022,-.096,.032,.006,.012,chestnut,'wool',0,0,.08*s)
    E(s*.055,-.021,-.084,.038,.021,.021,0xc47851,'skin')
  }
  E(0,-.019,-.105,.026,.031,.031,0xc48354,'skin')
  E(0,-.05,-.102,.051,.009,.01,0x803f36)
  E(0,.084,.004,.219,.154,.239,blue,'wool')
  C(0,.048,.005,.217,.024,.233,cream,'wool')
  E(0,.169,.004,.072,.071,.073,cream,'wool')
  P();P()
}
// A small find-and-return story. It never redirects an active delivery.
function lostStrip(x,z,title,lines,n,action,reply){
  const stage=()=>game.jobs.rotunda||0
  return {x,z,title,get text(){return lines[stage()]},
    get actions(){
      const out=[]
      if(stage()===n)out.push([action,()=>{
        game.jobs.rotunda=n+1
        if(n===2)game.audio?.snippet('mug')
        else game.audio?.pulse(1682,223,.165,.068,'noise')
        game.say(reply,5);game.save?.()
      }])
      out.push(['Step away'])
      return out
    }}
}
rooms.add({name:'The Precinct',aliases:['Lower Precinct','Shopping Centre','Rotunda café'],
  x:1257,z:-5961.02,yaw:PI,w:23.2,d:32,door:3.12,sound:'hall',draw:arcade,animate:family,
  zones:[{x:0,z:12,r:4.6,sound:'cafe',name:'Rotunda café'}],
  lights:[[-7,3,4,1],[7,3,4,1],[0,2.9,11,1.51],[-6,3,16,1.34],[6,3,16,1.34],[-6,3,26,1.21],[6,3,26,1.21],[0,3,30,1.41],[0,4,5,.88]],
  blocks:[[-7.52,7.2,2.31,1.95],[0,16,6.52,3.24],[0,16,3.24,6.62],[0,16,4.851,4.851,PI/4],[0,12.67,2.26,.49],
          [0,31.41,19.93,1.14],[-6.63,23.29,2.11,5.57],[6.63,8.65,2.11,5.57],
          ...both.flatMap(s=>Array.from({length:6},(_,j)=>[s*9.134,j*6.392+.02,.271,.259]))],
  spots:[
    lostStrip(-7.52,6.081,'Out of order',[
      'Four passport photos curl out of the slot. In the first three, a man in a paper crown tries to keep a straight face. In the fourth a little boy joins him. A biro note on the back reads “Grandad. Meet by the tiled spires.”',
      'The photos are in your pocket. The tiled wall is at the far end of this arcade.',
      'The booth’s curtain is still half open. Someone has hung a little red mitten on the hook.',
      'Beneath OUT OF ORDER somebody has added “you can say that again”.'
    ],0,'Take the photos','Look for the two tiled spires at the far end.'),
    lostStrip(0,30.34,'The tiled spires',[
      'Two churches picked out in the tiles. A boy’s glove print in chocolate. Someone has been waiting here.',
      '“He’ll get us a brew if we miss each other.” A boy on the bench points at the round café. “He lost a fiver in the machine. He’s gone to complain.”',
      '“Tell him I’m staying put. He’s the one who moved.”',
      'The bench is empty. In the gap between the slats, one gold paper star.'
    ],1,'Offer to find Grandad','Try the round café in the centre.'),
    lostStrip(0,11.894,'One tea and a straw',[
      'A man at the counter in a paper crown is asking who owns the photo booth by the entrance. He’s got the exact time of the incident written on his hand.',
      'A man at the counter in a paper crown is explaining his complaint. Best check the tiled wall first.',
      '“I’ve been on hold nine minutes. I’ve missed my bus and I can see him from here.” You tell him the camera worked after all.',
      'Two teas. The little boy is blowing bubbles through a straw while his grandad draws moustaches on three of the photos. He leaves the fourth alone.'
    ],2,'Give him the photos','“Put the kettle on, love. This one’s on me.”')
  ]})
function plot(type,x,z,w,d,h,yaw=0,name=''){
  atlas.buildings.push({type,x,z,w,d,h,yaw,name,seed:Math.round(x*10+z*33)})
}
plot('upperPrecinct',1344.5,-5970,53,16,16,PI)
plot('upperPrecinct',1344.5,-5919,53,16,16)
plot('westOrchards',1344.5,-5955.63,13.6,5.6,7.5,PI)
for(const x of [1333,1356]){
  plot('broadgateSeat',x,-5928.37,4.49,.98,.9)
  plot('broadgateLight',x,-5951.86,.29,.29,8.61,PI)
}
plot('leofric',1375.32,-5971.34,34.05,7.26,22,H)
plot('owen',1427.6,-5993.83,41.6,15.26,23,PI)
plot('trinity',1474,-5986,38,24,72,0,'Holy Trinity')
plot('courtTree',1386,-5983,.9,.9,8.7)
plot('courtTree',1391,-5994,.9,.9,8.1)
plot('courtTree',1459,-5971,.9,.9,6.8)
for(let x of [1381,1420]){
  for(let z of [-5971,-5917])plot('broadgateSeat',x,z,4.49,.98,.9,x>1400?H:-H)
  for(let z of [-5977,-5953,-5923])plot('broadgateLight',x,z,.29,.29,8.61,x>1400?-H:H)
}
plot('burges',1381.94,-6035.19,41.52,16.12,14.97,H)
// The façade lots retain their footprints and all existing approaches.
const standard=window.building
window.building=(b,lod)=>{
  let draw
  switch(b.type){
    case 'courtTree':return worldArt.tree(b.x,b.z,b.h,b.seed,lod)
    case 'precinct':draw=lower;break
    case 'godiva':draw=()=>godiva(lod);break
    case 'leofric':draw=leofric;break
    case 'burges':draw=burges;break
    case 'owen':draw=owen;break
    case 'trinity':draw=()=>trinity(lod);break
    case 'upperPrecinct':draw=upper;break
    case 'westOrchards':draw=escalators;break
    case 'broadgateSeat':draw=seat;break
    case 'broadgateLight':draw=mast;break
    case 'highstreet':
      if(b.x===1430&&[-5971,-5912,-5892].includes(b.z))draw=lanes
  }
  if(!draw)return standard(b,lod)
  T(b.x,0,b.z,b.yaw);draw(b,lod);P()
  if(b.type==='westOrchards')square(lod)
}
// Self Sacrifice · local +X is west towards Upper Precinct, -Z is the horse's left.
function godiva(lod){
  const {box:B,ball:E,cyl:C,push:T,pop:P,sign:S}=G, {PI,hypot,atan2}=Math
  const base=0xd3c8b0,lip=0xe2d8c2,grit=0xb8af9d,edge=0x938c79,
        metal=0x41665a,patina=0x527968,light=0x648873,deep=0x314f47,cut=0x243c37
  const slab=(y,w,h,d,c=base)=>B(0,y,0,w,h,d,c,'stone')
  if(lod===2){
    slab(.15,3.86,.36,2.38,grit)
    slab(.94,3.29,1.3,1.61)
    slab(1.68,3.49,.21,1.84,lip)
  }else{
    G.shadow(0,.044,0,5.7,3.9)
    slab(.066,3.92,.23,2.42,grit)
    slab(.247,3.8,.14,2.11)
    slab(.347,3.67,.077,1.98,lip)
    slab(.431,3.45,.104,1.82,grit)
    slab(.99,3.27,1.055,1.61)
    slab(1.533,3.345,.087,1.68,grit)
    slab(1.631,3.521,.115,1.844,lip)
    slab(1.724,3.433,.08,1.752)
    if(!lod){
      // Roll moulding below, curved undercut below the overhanging cap.
      for(const s of [-1,1]){
        C(0,.343,s*.981,.082,3.68,.082,lip,'stone',0,0,PI/2)
        C(s*1.831,.343,0,.082,1.98,.082,lip,'stone',0,PI/2)
      }
      for(let i=0;i<5;i++){
        const t=i/4,u=(1-t)**2
        slab(.386+.026*i,3.336+.231*u,.032,1.669+.217*u,i===4?edge:base)
        slab(1.486+.024*i,3.306+.198*t*t,.032,1.641+.191*t*t,i===0?edge:base)
      }
      for(let i=0;i<4;i++){
        T(0,.984,0,i*PI/2)
        const z=i%2?-1.637:-.807
        S(0,.18,z,i%2?1.11:1.63,.179,i%2?'LADY GODIVA':'SELF SACRIFICE',base,0x574c3d)
        for(let k=0;k<4;k++){
          const w=(i%2?.79:1.63)*[1,.87,.96,.63][k]
          for(const s of [-1,1])B(s*w*.251,-.017-.069*k,z,w*.476,.019,.008,edge)
        }
        P()
      }
    }
  }
  T(0,1.79,0)
  B(0,-.006,0,3.075,.074,1.038,deep,'metal')
  const cast=(x,y,z,w,h,d,c=metal,roll=0,yaw=0,pitch=0)=>E(x,y,z,w,h,d,c,'metal',yaw,pitch,roll)
  // Articulated contours between successive points, with thicker overlap at joints.
  function wire(points,diam,c,bead=false){
    for(let i=1;i<points.length;i++){
      const [x,y,z]=points[i-1],[X,Y,Z]=points[i],a=X-x,b=Y-y,d=Z-z
      const w=typeof diam==='number'?diam:diam[i-1]
      const L=hypot(a,b,d)
      const part=bead?E:C
      part((x+X)/2,(y+Y)/2,(z+Z)/2,w,L+w*(bead?.73:.28),w,c,'metal',atan2(-a,d),atan2(hypot(a,d),b))
    }
  }
  cast(-.072,1.434,0,2.113,.992,.778)
  cast(.795,1.902,-.008,.658,1.381,.533,patina,-.411)
  cast(1.236,2.183,-.098,.435,.91,.375,metal,.568,-.24)
  cast(-.117,2.338,-.054,.476,.916,.454,patina,-.169)
  cast(.035,2.938,-.099,.306,.39,.315,light,-.38)
  cast(-.228,2.669,-.075,.279,.942,.358,deep,-.361)
  if(lod===2){
    for(const s of [-1,1])for(const f of [-1,1])C(f*.705,.62,s*.213,.163,1.235,.177,metal,'metal',0,0,f*.118)
    cast(-1.211,.98,0,.266,1.633,.218,deep,-.245)
    P();return
  }
  // Shoulder and hindquarter under the patina. The off forefoot is raised.
  for(const s of [-1,1]){
    const z=s*.212
    cast(.57,1.445,z,.659,.875,.416,metal,-.283)
    if(!lod)cast(.596,1.308,z,.398,.771,.37,metal,.231)
    cast(-.724,1.433,z,.687,1.022,.471,patina,.099)
    const fore=s>0?[[.603,1.327,z],[.734,.979,z],[1.065,.701,z],[.866,.398,z],[.856,.314,z]]:
                   [[.61,1.327,z],[.68,.979,z],[.613,.571,z],[.613,.237,z],[.676,.136,z]]
    const hind=s>0?[[-.788,1.361,z],[-.568,1.013,z],[-.741,.664,z],[-.67,.245,z],[-.59,.133,z]]:
                   [[-.777,1.361,z],[-.754,1.013,z],[-1.013,.687,z],[-1.122,.226,z],[-1.067,.137,z]]
    for(const leg of [fore,hind]){
      wire(leg,leg===fore?[.29,.166,.112,.119]:[.372,.206,.12,.112],metal,true)
      cast(...leg[2],.154,.175,.14,patina)
      cast(...leg[3],.155,.158,.137,deep)
      const [x,y]=leg[4],raised=s>0&&leg===fore
      cast(x+.025,y-.036,z,.257,.178,.175,deep,raised?-.61:.035)
      if(!lod){
        wire(leg.slice(1,4),[.124,.088],deep)
        cast(x+.026,y-.071,z,.248,.107,.169,cut,raised?-.52:.021)
        cast(...leg[1],.211,.326,.193,patina,.11)
        wire(leg.slice(1,3).map(([x,y,z],i)=>[x-.044+.034*i,y,z+.027*s]),.108,patina,true)
      }
    }
  }
  const tail=[[-.902,1.703,.017],[-1.173,1.461,.058],[-1.241,1.013,.104],[-1.34,.607,.169],[-1.513,.308,.181]]
  wire(tail,[.211,.254,.288,.158],deep,true)
  // Poll, cheek, and a slight turn towards the rider's side.
  cast(.968,2.314,-.015,.542,.551,.432,patina,-.124)
  T(1.236,2.183,-.098,-.24,0,.568)
  cast(0,-.368,0,.351,.295,.322,patina)
  for(const s of [-1,1]){
    cast(-.11,.124,s*.09,.323,.379,.251,patina)
    G.cone(.045,.58,s*.112,.152,.357,.154,metal,'metal',0,s*.259,-.296)
    if(!lod){
      cast(.114,.174,s*.141,.114,.067,.048,cut,.21)
      cast(.109,.211,s*.155,.143,.042,.063,light,.15)
      cast(.078,-.358,s*.127,.122,.067,.056,cut,.581)
      cast(.009,-.43,s*.104,.265,.016,.072,deep,.068)
      cast(.068,.546,s*.127,.042,.154,.069,deep,-.277)
      wire([[-.155,.34,s*.152],[.002,.041,s*.181],[.024,-.224,s*.168],[.126,-.329,s*.135]],.029,deep)
      wire([[.188,-.208,0],[.143,-.202,s*.112],[.024,-.224,s*.168],[-.122,-.238,s*.112]],.032,light)
    }
  }
  P()
  // Sidesaddle with folded mantle, head bowed, hands gathered over the withers.
  cast(-.165,1.967,-.091,.61,.397,.627,deep)
  cast(-.064,2.566,-.055,.411,.28,.588,patina,-.114,-.39)
  cast(.057,2.852,-.127,.288,.313,.252,patina,-.347,-.341)
  cast(-.011,3.007,-.091,.327,.335,.334,metal,-.23)
  for(const s of [-1,1]){
    const k=s*.118
    wire([[-.111,1.973,-.219],[.127+k,1.715,-.43],[-.033+k,1.278,-.468],[.088+k,1.184,-.469]],[.266,.148,.101],patina,true)
    const arm=[[-.081+.092*s,2.538,-.049+s*.233],[.035,2.23,-.049+s*.242],[.381,2.076,-.089+s*.133],[.48,2.063,-.106+s*.11]]
    wire(arm,[.155,.119,.103],patina,true)
    if(!lod){
      cast(...arm[1],.132,.146,.112,metal)
      cast(...arm[3],.143,.109,.094,light,-.266)
      wire([arm[3],[.721,1.78,-.05+s*.275],[1.109,1.654,-.11+s*.253],[1.439,1.918,-.134+s*.171]],.021,deep)
      cast(.622,2.252,s*.086,.29,.777,.165,deep,-.551)
      for(let i=0;i<9;i++){
        const u=i/8
        cast(.543+.314*u-.06*Math.sin(3.14*u),1.957+.552*u,s*.147,.296,.091,.121,i%3?deep:metal,-.81+.219*u)
      }
      cast(.143,2.894,-.172+s*.063,.046,.019,.042,deep,-.3,-.291)
    }
  }
  cast(-.319,1.694,-.275,.64,.911,.301,metal,-.267)
  if(!lod){
    cast(.168,2.856,-.184,.054,.071,.058,patina,-.431)
    cast(.139,2.815,-.171,.061,.036,.072,metal,-.378)
    cast(-.373,2.262,-.145,.313,.696,.211,deep,-.461)
    cast(-.466,2.188,-.23,.222,.768,.141,metal,-.562)
    for(let i=0;i<6;i++){
      const k=i*.038,bright=i%2?patina:metal
      wire([[-.048-k*.47,3.102,-.154+k],[-.221,2.844,-.218+k],[-.296-k*.19,2.423,-.25+k],[-.551,2.025,-.301+k],[-.771,1.901,-.289+k]],.084,bright,true)
      wire([[-.112,2.826,-.236],[.022+k*.474,2.581,-.325],[.208+k*.311,2.228,-.292],[.411,2.027,-.292+k]],.057,bright,true)
      wire([[-.513+k*2,1.989,-.337],[-.593+k*2.418,1.638,-.42],[-.605+k*2.73,1.277,-.364]],.076,bright,true)
      wire(tail.map(([x,y,z])=>[x+k*.47-.016,y,z+k-.181]),.076,i%2?metal:deep,true)
    }
    G.shadow(.013,.041,0,2.97,.94)
  }
  P()
}
// Holy Trinity, viewed from the west. The churchyard is compressed, but the
// central spire retains its eight facets and change of taper 9 m above the tower.
function trinity(lod){
  const {box:B,push:T,pop:P,roof:R,cone:K,cyl:C,tri:F}=G;
  const {PI,sin,cos,abs,atan2,hypot}=Math, both=[-1,1], close=!lod;
  const ash=0xc19f7d, trim=0xe0c3a0, buff=0xb38969, iron=0x74503f,
        lead=0x584f4d, red=0xa0644b, glass=0x343638;
  const wall=(x,y,z,w,h,d,c=ash)=>B(x,y,z,w,h,d,c,'stone');

  // Nave, low aisles, clerestory, transepts, north porch and crossing.
  wall(0,4,0,35,8.24,15.2);
  wall(0,6,0,35.5,12.16,8.6);
  R(0,12.8,0,35.68,1.54,8.88,lead,'slate');
  wall(1,5.64,0,7.97,11.41,21.8,buff);
  R(1,12.15,0,21.91,1.91,8.13,lead,'slate',PI/2);
  wall(-9.85,2.59,-9.58,4.12,5.3,4.13,buff);
  R(-9.85,5.87,-9.58,4.24,1.45,4.36,lead,'slate',PI/2);
  wall(1,20,0,7.46,20,7.46,red);
  wall(1,29.68,0,8,.61,8,0xb37960);
  for(let i=0;i<8;i++){
    const v=(j,y,r)=>[1+r*sin((j-.5)*PI/4),y,-r*cos((j-.5)*PI/4)];
    const a=v(i,30,3.52),b=v(i+1,30,3.52),p=[1,71.25,0];
    const c=i%2?0x995d47:0xa46a50;
    if(lod===2){F(a,p,b,c,'stone');continue}
    const u=v(i,39,3.05),w=v(i+1,39,3.05);
    F(a,u,b,c,'stone');F(b,u,w,c,'stone');F(u,p,w,c,'stone');
  }
  C(1,71.45,0,.14,1.21,.14,0xb2853f,'metal');

  // Period replica in its former position off the south-east corner.
  T(15.46,0,9.81);
  const cement=0xbba185;
  for(const [y,h,r] of [[0,4.42,1.46],[4.42,4.01,1.27],[8.43,3.6,.96],[12.03,2.4,.64]]){
    C(0,y+h/2,0,2*r,h,2*r,cement,'stone');
    if(lod===2)continue;
    C(0,y+h,0,2*r+.47,.27,2*r+.47,trim,'stone');
    if(!close&&y>0)continue;
    for(let i=0;i<6;i++){
      T(0,0,0,i*PI/3);
      if(close)wall(0,y+h*.5,-r,r*.98,h,.125,cement);
      wall(r*.552,y+h*.54,-r,.19,h*1.09,.29,trim);
      if(close){
        if(y>0)K(r*.552,y+h*1.13,-r,.34,h*.24,.35,ash,'stone');
        if(y>0){
          wall(0,y+h*.51,-r-.09,r*.7,h*.72,.09,iron);
          K(0,y+h*.44,-r-.19,r*.71,h*.67,.37,trim,'stone');
          G.ball(0,y+h*.69,-r-.2,.31,.39,.32,ash,'stone');
        }else {
          wall(0,1.78,-r-.09,1.05,3.56,.11,lead);
          K(0,3.64,-r-.1,1.08,.94,.12,lead,'stone');
        }
      }
      P();
    }
  }
  K(0,15.63,0,1.54,2.42,1.54,buff,'stone');
  C(0,16.93,0,.11,.94,.11,0xbb8840,'metal');
  P();
  if(lod===2)return;

  // One set of profiles for aisle lights, belfry openings and the tall west
  // window. A local -Z face lets all four elevations share the same reveals.
  function light(x,y,z,w,h,n=3,c=glass){
    const a=w*.5,r=Math.min(w*.49,h*.33),k=h-r;
    T(x,y,z);
    B(0,k*.5,-.049,w,k,.118,c,'darkglass');
    F([-a,k,-.107],[0,h,-.107],[a,k,-.107],c,'darkglass');
    if(close||n>5){
      wall(0,-.055,-.087,w+.39,.175,.33,trim);
      for(let s of both){
        wall(s*(a+.04),k/2,-.084,.164,k,.26,buff);
        B(s*a*.5,k+r/2,-.136,.148,hypot(a,r)+.19,.25,buff,'stone',0,0,s*atan2(a,r));
      }
      for(let j=1;j<n;j++){
        const u=j*w/n-a,m=h-r*abs(u)/a;
        wall(u,m/2,-.145,.106,m,.112,ash);
      }
      if(close&&n>5){
        wall(0,k*.87,-.146,w,.12,.117,ash);
        for(let j=0;j<n;j++){
          const u=(j+.5)*w/n-a;
          for(const s of both)B(u+s*w/(4*n),k*.87-w/(4*n),-.144,.081,w*.75/n,.13,ash,'stone',0,0,s*PI/4);
        }
      }
    }
    P();
  }
  function portal(){
    B(0,1.16,-.11,2.28,2.42,.22,0x503329,'wood');
    F([-1.14,2.36,-.22],[0,3.5,-.22],[1.14,2.36,-.22],0x51352c,'wood');
    if(close){
      for(let s of both){
        wall(s*1.23,1.21,-.121,.22,2.51,.37,trim);
        B(s*.605,2.94,-.14,.222,1.84,.34,trim,'stone',0,0,s*PI/4);
      }
      B(0,1.69,-.228,.05,3.38,.03,0x2f241c);
      for(let y of [.42,1.94])B(0,y,-.242,2.29,.061,.041,0x241e1b,'metal');
    }
  }
  for(let j=0;j<4;j++){
    T(1,0,0,j*PI/2);
    for(const s of both)light(s*1.35,20.28,-3.73,1.96,7.23,2,0x231a18);
    wall(3.53,21.35,-3.53,.89,17.41,.89,0xb07356);
    K(3.53,31.36,-3.53,.86,3.56,.86,red,'stone');
    if(close){
      wall(0,19.65,-3.74,7.63,.38,.46,buff);
      T(0,32.21,-3.14,0,.048);
      light(0,0,0,1.09,3.48,2);P();
    }
    P();
  }
  for(let s of both){
    T(0,0,0,s===1?PI:0);
    wall(0,8.1,-7.6,35.11,.43,.52,trim);
    wall(0,.42,-7.6,35.12,.96,.57,buff);
    if(close){
      wall(0,12.09,-4.28,35.59,.53,.39,trim);
      for(let i=-10;i<=10;i++)wall(1.68*i,8.53,-7.47,.9,.59,.51);
    }
    for(const [a,b] of [[-17.35,-s-4.05],[-s+4.05,17.35]]){
      const step=(b-a)/3;
      for(let j=0;j<=3;j++){
        const x=a+step*j,u=x+step/2;
        wall(x,3.37,-7.91,.65,6.94,.85,buff);
        if(close)wall(x,1.32,-8.14,.82,2.69,.86);
        if(j===3)continue;
        if(!(s<0&&abs(u+9.85)<1.8))light(u,1.57,-7.6,2.63,5.74);
        if(close)light(u,8.74,-4.3,2.02,2.76,2);
      }
    }
    light(-s,1.75,-10.9,5.07,8.68,5);
    wall(-s,11.26,-10.9,8.15,.56,.53,trim);
    for(let d of both)wall(-s+d*3.6,5.31,-11.11,.75,10.75,.95,ash);
    P();

    T(s*17.75,0,0,s*PI/2);
    const west=s===-1;
    light(0,west?4:1.54,0,6.35,west?7.67:10.38,7);
    if(west)portal();
    wall(0,12.04,0,8.79,.52,.46,trim);
    for(let q of both){
      wall(q*4.15,6.13,-.21,.69,12.43,.96,buff);
      K(q*4.15,13.26,-.21,.88,2.05,.88,ash,'stone');
      light(q*5.98,1.45,.25,2.04,5.62,2);
      if(close){
        wall(q*4.15,1.61,-.54,.88,3.38,1.02);
        for(let i=0;i<3;i++)wall(q*(.72+i*1.37),12.51,0,.74,.64,.45);
      }
    }
    P();
  }
  T(-9.85,0,-11.65);portal();P();
}
})()
