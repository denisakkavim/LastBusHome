// Spon Street, October 2018. Compressed pedestrian continuation of
// Lower Precinct. North and south addresses and sources in SPON.md.
;(()=>{
'use strict'
const {box:B,cyl:C,ball:E,roof:R,push:T,pop:P,panel:A,sign:S}=G
const {PI,abs,cos,sin}=Math,H=PI/2,pair=[-1,1]
const {plot,solid,feature,plots,surfaces,fixtures,at}=atlas.albany.street('spon',1450)
const oak=0x423027,wood=0x51382c,tar=0x251e1b,white=0xf6efdc,straw=0xe8d4a9
const brick=0x914736,red=0x783539,iron=0x282d2e,glass=0x465155,bronze=0x96703f
const slate=0x575359,rust=0x824e40,clay=0x955f4d,gold=0xeab864,ink=0x1e2d31
const tile=[rust,slate,clay,0x74524b,0x884833],ivory=[0xeee3cb,0xe6d3ae,white,0xe2dad0,0xe6cfad]
const front=(x,z,yaw=0)=>({x,z,yaw})
// The upright timbers on each range share a draw. Set the rails a
// little proud of the studs and run braces from the outsides in.
function flush(name,make){
  const v=[]
  function post(x,y,w,h,a=0,z=0){
    const c=cos(a),s=sin(a)
    for(const [j,k] of [[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]])
      v.push(x+(j*w*c-k*h*s)*.5,y+(j*w*s+k*h*c)*.5,z,0,0,-1)
  }
  make(post)
  G.define(name,v)
}
flush('sponTimber',bar=>{
  for(let i=0;i<=16;i++)bar((i-8)*.0607,0,i%4?.011:.019,1,.014*sin(5*i))
  for(const k of pair){
    bar(0,.466*k,1,.061,0,-.011)
    bar(k*.408,.005,.020,.78,-k*.17,-.021)
  }
  bar(0,.026,.99,.037,0,-.011)
})
flush('sponLead',bar=>{
  for(let i=-4;i<=4;i++)bar(i*.119,0,i%4?.009:.039,1)
  for(let i=-2;i<=2;i++)bar(0,i*.237,.994,i%2?.016:.042,0,-.006)
})
function glazing(x,y,z,w,h,frame,light,lod){
  if(lod===1){
    A(x,y,z-.071,w+.069,h+.055,light,'sash')
    return
  }
  B(x,y,z,w+.163,h+.136,.126,frame,'wood')
  if(lod>1)return
  A(x,y,z-.071,w,h,light,'glass')
  G.sponLead(x,y,z-.082,w,h,1,frame,'wood')
  B(x,y-h*.5-.071,z-.064,w+.27,.094,.297,frame,'wood')
}
function chimney(x,h,z,n,lod){
  B(x,h-.628,z,.745,2.421,1.14,brick,'brick')
  if(lod>1)return
  B(x,h+.577,z,.86,.164,1.227,oak,'stone')
  if(!lod)for(let i=0;i<n;i++)C(x,h+.851,z+(i-(n-1)*.5)*.342,.252,.606,.252,0x9e634b,'stone')
}
function jetty(x,w,z,y,h,coat,timber,lod,bays){
  const mid=y+h*.5
  B(x,mid,z+.426,w,h,.85,coat,'stone')
  G.sponTimber(x,mid,z-.01,w,h,1,timber,'wood')
  B(x,y+.031,z-.021,w,.211,.201,timber,'wood')
  if(lod>1)return
  for(let i=0;i<bays;i++){
    const px=x+w*((i+.5)/bays-.5)
    glazing(px,mid,z-.108,Math.min(2.131,w/bays*.67),1.094,timber,glass,lod)
  }
  if(lod===0)for(const k of pair){
    B(x+k*(w*.5-.194),y-.147,z+.219,.209,.202,.738,timber,'wood',.0,.464)
  }
}
function gable(x,w,z,h,peak,d,coat,timber,lod){
  R(x,h+peak*.5-.019,z+d*.5,d,peak,w,coat,'stone',H)
  const hyp=Math.hypot(peak,w*.5),a=Math.atan2(peak,w*.5)
  for(const k of pair){
    const X=x+w*k*.25,Y=h+peak*.5
    B(X,Y,z+d*.5-.028,hyp+.29,.123,d+.254,0x644034,'slate',0,0,-a*k)
    B(X,Y,z-.172,hyp+.299,.184,.167,timber,'wood',0,0,-a*k)
    if(!lod)B(x+w*k*.167,h+.312*peak,z-.042,.138,peak*.617,.134,timber,'wood')
  }
  B(x,h+peak*.5-.054,z-.029,.178,peak,.149,timber,'wood')
  B(x,h+.036,z-.041,w,.176,.153,timber,'wood')
  if(!lod)B(x,h+peak*.46,z-.136,w*.527,.152,.137,timber,'wood')
}
function entry(x,z,h,color,lod){
  B(x,h*.5,z,1.238,h,.109,color,'wood')
  if(lod>1)return
  A(x,h*.727,z-.064,.902,h*.409,glass,'glass')
  G.sponLead(x,h*.727,z-.073,.911,h*.416,1,oak,'wood')
  for(const k of pair){
    B(x+.668*k,h*.5,z-.038,.121,h,.159,tar,'wood')
    if(!lod)B(x+.231*k,.648,z-.063,.371,.67,.036,wood,'wood')
  }
  if(!lod){
    B(x-.445,1.057,z-.161,.068,.436,.064,bronze,'metal')
    B(x,.097,z-.159,1.54,.088,.288,0x958979,'stone')
  }
}
function whiteboard(x,z,msg,lod){
  if(lod>1)return
  B(x,1.292,z,.854,1.229,.093,oak,'wood')
  S(x,1.567,z-.057,.721,.265,msg,iron,white)
  for(let j=0;j<4;j++)A(x,1.34-.103*j,z-.059,.55-.027*j,.016,straw)
}
function alley(w,d,h,lod,c){
  if(lod)return
  // Soot-stained flanks, end panels and the back upper rooms.
  for(const k of pair){
    T(k*(w*.5+.006),0,d*.55,k*H)
    A(0,h*.655,-.003,d*.74,h*.46,c,'stone')
    G.sponTimber(0,h*.655,-.014,d*.74,h*.46,1,oak,'wood')
    A(0,h*.685,-.037,1.512,1.21,glass,'sash')
    P()
    A(.263*k*w,h*.678,d+.016,1.319,1.181,glass,'sash',PI)
  }
  if(!lod)A(0,1.14,d+.018,1.474,2.26,oak,'wood',PI)
}
function shutter(seed,k){return seed===7||seed===4&&k<0}
function timber(x,z,side,w,d,h,shop,style,seed){
  const o=front(x,z,side>0?0:PI),c=ivory[seed%5],timber=seed%2?oak:tar
  const tall=style==='merchant',gables=style==='twin'||style==='tavern',hall=style==='hall'
  const peak=gables?2.061:2.16+seed*.044
  const paint=shop?.[1]||timber
  plot(o,w,d,h+peak,shop?.[0]||'Spon Street · '+seed,lod=>{
    B(0,h*.5-.076,d*.5,w,h+.15,d,c,'stone')
    B(0,.251,d*.5,w+.039,.465,d+.04,brick,'brick')
    if(gables){
      for(let k of pair)gable(k*w*.25,w*.494,-.557,h,peak,d+.637,c,timber,lod)
    }else{
      R(0,h+peak*.5-.032,d*.5-.279,w+.024,peak,d+.927,tile[seed%5],'slate')
      B(0,h-.04,-.656,w,.142,.239,timber,'wood')
    }
    chimney(w*.305,h+peak-.037,d*.54,seed%2?2:3,lod)
    if(lod===2){
      B(0,h*.5+1.437,-.223,w,h-2.916,.45,c,'stone')
      G.sponTimber(0,h*.5+1.437,-.467,w,h-2.916,1,timber,'wood')
      A(0,1.573,-.058,w-.423,1.933,paint,'glass')
      return
    }
    if(hall){
      // Wealden hall with the first-floor chambers projecting at both ends.
      for(const k of pair){
        jetty(k*w*.352,w*.294,-.541,3.068,h-3.068,c,timber,lod,1)
        if(lod<2)B(k*w*.144,h-.683,-.531,w*.204,.198,.173,timber,'wood',0,0,k*.532)
      }
      if(lod<2)glazing(0,h*.638,-.105,w*.246,2.01,wood,glass,lod)
      B(0,h-.259,-.522,w,.197,.201,timber,'wood')
    }else if(tall){
      jetty(0,w,-.317,3.12,2.51,c,oak,lod,3)
      jetty(0,w,-.642,5.63,h-5.63,c,oak,lod,4)
    }else if(style==='tiki'){
      B(0,4.528,-.049,w,3.853,.117,0xead6ad,'stone')
      B(0,6.305,-.203,w,.279,.379,white,'stone')
      for(const j of [-1,0,1])glazing(j*2.881,4.561,-.176,1.384,1.995,oak,glass,lod)
      if(!lod)for(let j=-5;j<=5;j++){
        B(j*.834,2.382,-.256,.082,.36,.064,iron)
        E(j*.834,2.163,-.261,.189,.277,.189,[0xe4a05b,0xd75331,0x83b8a8][(j+7)%3],'lamp')
      }
    }else jetty(0,w,-.512,3.012,h-3.012,c,timber,lod,w>10?3:2)
    B(0,2.742,-.128,w,.516,.271,paint,'wood')
    const face=shop?.[0]
    if(face&&lod<2)S(0,2.747,-.29,Math.min(w*.83,face.length*.306+.41),.413,face,paint,shop[2]||white)
    const door=style==='tavern'?-w*.229:seed===6?-w*.241:seed===11?w*.241:0
    entry(door,-.071,2.421,paint,lod)
    for(const k of pair){
      const span=w*.5-door*k-.992,px=door+k*(.789+span*.5)
      B(px,.48,-.091,span,.79,.189,paint,'wood')
      if(lod<2){
        const club=seed===7||seed===3||seed===12
        A(px,1.641,-.061,span,1.674,club?paint:glass,seed===9||seed===10?'display':club?'darkglass':'glass')
        if(shutter(seed,k)){
          B(px,1.631,-.102,span,1.628,.096,seed===7?0x333044:0x42413f,'metal')
          if(!lod)for(let q=-4;q<=4;q++)A(px,1.641+q*.173,-.157,span,.027,iron)
          if(seed===7&&k===1&&lod<1){
            S(px,1.846,-.167,2.91,.445,'THURSDAY',0x381a42,0xfabaad)
            S(px,1.468,-.167,2.91,.265,'18 OCT   •   LIVE FROM 8',0x381a42,white)
          }
        }else if(!lod){
          G.sponLead(px,1.641,-.147,span,1.662,1,paint,'wood')
          if(seed===3)S(px,1.574,-.211,1.867,.449,k<0?'TIKI  BAR':'COCKTAILS',paint,gold)
          if(seed===1)S(px,1.488,-.213,1.578,.266,'INDIAN DINING',paint,gold)
          if(seed===11&&span>3){
            B(px,2.612,-.542,span,.109,1.071,0x545948,'cloth',.249)
            B(px,2.429,-1.021,span,.213,.106,0x585340,'cloth')
          }
        }
        B(px,.79,-.114,span+.156,.144,.307,timber,'wood')
        B(k*(w*.5-.14),1.34,-.117,.25,2.686,.281,timber,'wood')

      }
    }
    alley(w,d,h,lod,c)
    if(lod>0)return
    if(seed===1)whiteboard(-w*.244,-.223,'DINNER',lod)
    if(seed===12)whiteboard(-w*.161,-.211,'LOUNGE',lod)
    if(seed===6||seed===12){
      const k=seed===6?1:-1
      S((w*.5+.067)*k,2.324,d*.307,2.284,.346,'SPON STREET',white,ink,k*H)
      B((w*.5+.025)*k,2.324,d*.307,.04,.443,2.38,ink,'metal')
      T((w*.5+.083)*k,0,d*.695,k*H)
      B(0,1.611,0,3.627,2.207,.131,paint,'wood')
      G.sponLead(0,1.649,-.092,3.432,1.857,1,paint,'wood')
      A(0,1.649,-.072,3.436,1.865,glass,'glass')
      B(0,.523,-.045,3.803,.164,.213,oak,'wood')
      if(seed===12)S(0,1.447,-.134,2.297,.315,'ARABELLA',paint,gold)
      P()
    }
  })
}
// At 22–23 the timber is behind painted render. Leave the three low
// and two high openings clear of false exposed framing.
function windmill(){
  const o=front(990.52,-5943.174)
  plot(o,13.742,10.45,8.157,'The Old Windmill',lod=>{
    const lime=0xe6d7b9,green=0x193531
    B(0,2.831,5.225,13.742,5.896,10.45,lime,'stone')
    B(0,4.31,.042,13.742,2.883,1.012,lime,'stone')
    R(0,6.931,4.997,13.893,2.381,11.534,rust,'slate')
    B(0,5.683,-.557,13.934,.142,.192,oak,'wood')
    B(0,2.888,-.473,13.791,.477,.197,green,'wood')
    B(0,.282,-.067,13.774,.613,.16,green,'wood')
    for(const k of pair){
      chimney(k*4.474,8.2,5.094,2,lod)
      glazing(3.458*k,4.331,-.531,1.975,1.312,green,glass,lod)
    }
    for(const x of [-4.884,1.165,4.796])glazing(x,1.625,-.086,2.591,1.582,green,0x604630,lod)
    entry(-1.876,-.12,2.473,green,lod)
    if(lod===2)return
    S(0,2.897,-.584,5.595,.398,'THE  OLD  WINDMILL',green,gold)
    whiteboard(-3.05,-.151,'ALES',lod)
    for(const k of pair)A(6.879*k,3.881,5.545,2.079,1.22,glass,'sash',k*H)
    // Hand-painted mill on the two sides of a hanging board.
    B(5.604,4.891,-1.446,.087,.1,2.153,iron,'metal')
    B(5.604,4.013,-1.72,.131,1.346,1.224,green,'wood')
    for(let k of pair){
      T(5.604,4.013,-1.72,k*H)
      A(0,0,-.077,1.133,1.273,straw,'wood')
      A(0,-.049,-.092,.211,.719,rust,'wood')
      for(let angle of [-.733,.838])A(0,.193,-.113,.929,.057,iron,'plain',0,0,angle)
      S(0,-.494,-.114,.982,.178,'WINDMILL',green,white)
      P()
    }
    if(lod===0){
      S(1.169,2.248,-.183,1.682,.19,'REAL ALE',green,straw)
      for(const x of [-6.468,3.019]){
        B(x,2.576,-.414,.077,.078,.822,iron,'metal')
        C(x,2.21,-.781,.08,.736,.08,iron,'metal')
        E(x,1.746,-.781,.573,.424,.548,0x69342d,'stone')
        E(x,1.876,-.781,.713,.467,.701,0x55532a,'leaf')
        for(let k=0;k<6;k++)E(x+.302*cos(k*1.047),1.883+.073*cos(k*2.094),-.781+.305*sin(k*1.047),.186,.129,.179,k%2?white:0xb03542,'leaf')
      }
    }
  })
}
windmill()
// South side, walking away from the ring. Leave the cut through to the
// watchmaker's yard clear and connect the south end to the IKEA aprons.
timber(1004.537,-5943.094,1,13.893,10.571,5.741,['TRUTH  &  ALIBI',0x292630,gold],'twin',7)
timber(1016.375,-5942.959,1,9.611,9.774,6.547,["SAMOAN JOE'S",0x224034,gold],'tiki',3)
timber(1030.02,-5943.321,1,10.328,9.108,5.667,['16  SPON',tar,white],'ordinary',9)
timber(1041.969,-5943.18,1,13.431,9.842,5.986,null,'twin',2)
timber(1055.997,-5943.042,1,14.389,10.153,5.837,null,'hall',5)
timber(1067.163,-5943.52,1,7.82,10.744,5.481,['No. 9',0x384843,white],'ordinary',6)
// Opposite, the rebuilt merchant plot towers over its neighbours.
timber(991.351,-5956.623,-1,15.021,11.651,5.874,null,'hall',10)
timber(1006.055,-5957.033,-1,14.189,13.793,8.108,null,'merchant',4)
timber(1017.648,-5956.918,-1,8.859,10.92,5.75,['TURMERIC GOLD',0x6d2620,gold],'ordinary',1)
timber(1026.45,-5957.274,-1,8.642,11.441,6.188,null,'ordinary',8)
timber(1039.092,-5956.829,-1,16.459,10.221,5.948,null,'ordinary',11)
timber(1069.071,-5957.1,-1,17.681,13.271,7.159,['ARABELLA',0x243740,gold],'tavern',12)
// A watchmaker's court. The marker rests above the alley. Keep all
// the narrow lower windows and the gate visible from the pedestrian link.
feature(front(1023.012,-5943.081),10,lod=>{
  B(0,3.056,.366,3.772,.882,.729,0x313a38,'wood')
  if(lod<2)S(0,3.22,-.012,3.538,.381,'WATCH MUSEUM',iron,white)
  if(!lod)S(0,2.849,-.012,2.893,.24,'COURT  7',iron,gold)
})
feature(front(1034,-5950),69,lod=>{
  B(0,-.041,0,107.621,.126,6.632,0x626061,'road')
  for(const k of pair){
    B(0,-.023,k*5.331,107.635,.176,4.079,0xb4a994,'paving')
    if(lod<2){
      B(0,.043,k*3.363,107.703,.066,.237,0x817363,'stone')
      for(const v of [2.94,3.082])B(0,.026,k*v,107.622,.005,.064,0xceb462)
    }
  }
  B(0,-.026,-21.756,108,.125,28.81,0x9e998f,'paving')
  B(0,-.022,15.172,107.996,.129,15.823,0xaa9f8c,'paving')
  if(lod===2)return
  for(let x=-48;x<49;x+=19)for(let k of pair)B(x,.033,k*2.562,.587,.035,.398,0x514b40,'metal')
})
// A row of cast-iron posts at the end of the walk, and lanterns with
// tall brackets so the light reaches the wet flagstones below.
function bollard(x,z){
  const o=front(x,z)
  solid(o,0,0,.219,.219)
  feature(o,1.3,lod=>{
    if(lod>1)return
    C(0,.555,0,.194,1.061,.194,iron,'metal')
    C(0,.257,0,.279,.487,.279,iron,'metal')
    C(0,.933,0,.215,.108,.215,straw)
    if(!lod)E(0,1.102,0,.242,.224,.242,iron,'metal')
  })
}
for(let z of [-5953.99,-5952.02,-5950,-5947.98,-5946.01])bollard(982.11,z)
function lamp(x,z){
  const o=front(x,z)
  solid(o,0,0,.33,.33)
  world.lights.push([x,3.943,z,1.78])
  feature(o,5,lod=>{
    C(0,2.164,0,.108,4.32,.108,iron,'metal')
    B(0,4.134,0,.401,.574,.401,0xffd797,'lamp')
    if(lod>1)return
    C(0,.489,0,.305,.949,.305,iron,'metal')
    B(0,3.802,0,.458,.116,.458,iron,'metal')
    C(0,4.496,0,.688,.118,.688,iron,'metal')
    if(!lod){
      G.cone(0,4.656,0,.676,.313,.676,iron,'metal')
      for(const j of pair)for(const k of pair)B(k*.206,4.14,j*.206,.048,.616,.048,iron,'metal')
      C(0,1.548,0,.183,1.099,.183,iron,'metal')
      C(0,1.101,0,.212,.044,.212,bronze,'metal')
    }
  })
}
for(let i=0;i<7;i++)lamp(989+15.05*i,-5950+(i%2?1:-1)*3.779)
for(const [x,z] of [[990,-5944.5],[1005,-5944.55],[1015,-5944.43],[1017.7,-5955.85],[1065.6,-5955]])world.lights.push([x,2.337,z,1.515])
// Timber courtyard cottages beyond the narrow passage at number 18.
const court=front(1023.034,-5934.406)
feature(court,12,lod=>{
  for(const k of pair){
    T(k*1.88,0,1.16,-k*H)
    B(0,2.478,2.199,9.316,5.092,4.217,brick,'brick')
    R(0,5.767,2.084,9.599,1.683,4.661,slate,'slate')
    if(lod<2)for(let j of [-1,0,1]){
      A(j*3.082,3.643,.059,1.04,1.29,glass,'sash')
      A(j*3.082-.794,1.127,.059,1.056,2.2,oak,'wood')
      A(j*3.082+.796,1.471,.059,.964,1.251,glass,'sash')
    }
    P()
  }
})
// The court has two little returns beyond the shop plots. Keep a
// continuous walk out by the mulberry, under the pocket-watch sign.
for(const k of pair)solid(court,k*4.079,1.16,4.217,9.316)
const watch=front(1023.034,-5931.667)
feature(watch,6,lod=>{
  B(0,3.658,0,4.55,.17,.182,iron,'metal')
  C(0,3.457,0,.121,.469,.121,bronze,'metal')
  C(0,2.984,0,1.137,.262,1.137,bronze,'metal',0,H)
  for(const k of pair){
    T(0,2.984,0,k>0?0:PI)
    C(0,0,-.132,.972,.042,.972,white,'lit',0,H)
    if(!lod)for(let j=0;j<12;j++){
      const a=j*PI/6
      B(-.414*sin(a),.414*cos(a),-.157,.021,j%3?.073:.117,.017,ink,'plain',0,0,a)
    }
    P()
  }
})
// Sheltered against the plaster. The same two seats are occupied at
// different times. The shadow and collision footprint remain when empty.
const seats=[front(1043.27,-5955.959,PI),front(999.48,-5944.017)]
for(const o of seats){
  solid(o,0,-.076,2.089,.823)
  feature(o,1.6,lod=>{
    if(lod>1)return
    B(0,.469,0,2.061,.115,.546,wood,'wood')
    B(0,.804,.281,2.055,.332,.097,wood,'wood',-.117)
    if(lod)return
    for(const k of pair){
      B(.797*k,.268,0,.115,.446,.536,iron,'metal')
      B(.797*k,.706,.263,.117,.548,.132,iron,'metal')
    }
  })
}
const previous=leam.draw
leam.draw=S=>{
  previous(S)
  if(Math.hypot(S.view.x-watch.x,S.view.z-watch.z)>76)return
  if(S.rain<.5)for(let i=0;i<seats.length;i++){
    const seat=seats[i],d=world.dist(S.view,seat)
    if(d<1||d>42||S.hour<11+i*3||S.hour>17.3+i*3)continue
    for(const k of pair){
      if(i===0&&k===1)continue
      const p=at(seat,k*.475,0)
      cast.person({...p,y:.069,seed:107+i*117+k*37,seated:true,turn:-k*.192+.17*sin(S.time*.613+k)},d<17?1:2)
    }
  }
  for(const k of pair){
    T(watch.x,2.984,watch.z,k>0?0:PI)
    for(const [angle,r,w] of [[S.hour*PI/6,.273,.041],[S.hour*2*PI,.394,.027]]){
      B(-r*.5*sin(angle),r*.5*cos(angle),-.194,w,r,.019,ink,'plain',0,0,angle)
    }
    C(0,0,-.214,.079,.032,.079,bronze,'metal',0,H)
    P()
  }
}
atlas.spon={plots,fixtures,surfaces,watch}
})()
