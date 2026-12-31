/* Mill Weir • Vera • Sherbourne courts
   Robothams and the Wienerberger Sherbourne project sheet inform the roof,
   louvres, coloured panels and curved cycle sheds. See Vera's third note.
   Numbers, furnishings and colours per block are artistic choices. */
;(() => {
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:S}=G
const {PI,sin,cos,atan2,hypot,abs}=Math,Q=PI/2,both=[-1,1]
const zinc=0x727c82,alloy=0xacb5b6,steel=0x45545c,ink=0x212b32,glass=0x557987,
  paper=0xebeae4,plum=0x4a2b58,amber=0xffe1a2,cream=0xfbf3ce,
  orange=0xce5926,lime=0x92ae35,gold=0xd6a32a,ocean=0x337984,wood=0x94633a,
  stone=0x969287,green=0x106c54,blue=0x376790,night=0x17232d
const paint=[lime,orange,gold,orange,lime,ocean,gold,ocean,orange]
const court=atlas.courts
const reachOf=b=>court?court.reach[b.sher-1]:b.sher<=3?14:b.sher<=6?20:15
const metal=(x,y,z,w,h,d,c=zinc)=>B(x,y,z,w,h,d,c,'metal')
function feature(x,z,yaw,r,model){
  world.feature(x,z,r,lod=>{
    if(lod===2)return
    T(x,0,z,yaw);model(lod);P()
  })
}
// Reserve the central turning area and sightlines for the Block 5 scene.
// Hardstand and paving may cross it. Furniture and foliage may not.
function fit(kind,x,z,w,d,yaw,model,h=1){
  const radius=hypot(w,d)/2
  if(court?court.clear(x,z,radius):x+radius>=-1603&&x-radius<=-1577&&z+radius>=-4528&&z-radius<=-4504)return false
  if(court){
    const side=Math.max(w,d)
    for(let i=-side/2;i<=side/2+.02;i+=.24){
      const probe=world.nearestRoad(x+i*(w>=d?cos(yaw):-sin(yaw)),z+i*(w>=d?sin(yaw):cos(yaw)))
      if(probe.road&&probe.gap+probe.road.w*.5<1.14+Math.min(w,d)*.5)return false
    }
  }
  // The compiler checks along a fitting's centreline. A trunk just off
  // that line can still come up through a broad bicycle shelter.
  if(w>1&&d>1&&world.trees.some(t=>{
    const u=t.x-x,v=t.z-z
    return abs(u*cos(yaw)+v*sin(yaw))<w*.5+.32&&abs(v*cos(yaw)-u*sin(yaw))<d*.5+.32
  }))return false
  if(!world.furniture(kind,x,z,w,d,yaw))return false
  feature(x,z,yaw,radius+h,model)
  return true
}
function brickOpening(x,y,w,h,lit){
  metal(x,y,-.098,w+.159,h+.138,.256,ink)
  B(x,y,-.269,w,h,.117,glass,lit?'glass':'darkglass')
}
// The letter atlas fits long names. Build the single raised house numerals
// in strokes so the small type on a square plate keeps its proper width.
const figures=[
  [[-2,2],[0,3],[0,-3]],
  [[-2,2],[-1,3],[1,3],[2,2],[2,1],[-2,-3],[2,-3]],
  [[-2,3],[2,3],[0,0],[1,0],[2,-1],[2,-2],[1,-3],[-1,-3],[-2,-2]],
  [[1,-3],[1,3],[-2,-1],[2,-1]],
  [[2,3],[-2,3],[-2,0],[1,0],[2,-1],[2,-2],[1,-3],[-1,-3],[-2,-2]],
  [[2,2],[1,3],[-1,3],[-2,2],[-2,-2],[-1,-3],[1,-3],[2,-2],[2,-1],[1,0],[-2,0]],
  [[-2,3],[2,3],[-1,-3]],
  [[-1,0],[-2,1],[-2,2],[-1,3],[1,3],[2,2],[2,1],[1,0],[-1,0],[-2,-1],[-2,-2],[-1,-3],[1,-3],[2,-2],[2,-1],[1,0]],
  [[-2,-2],[-1,-3],[1,-3],[2,-2],[2,2],[1,3],[-1,3],[-2,2],[-2,1],[-1,0],[2,0]]
]
function numeral(id,x,y,z,unit,tint){
  const points=figures[id-1]
  for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[u,v]=points[i]
    B(x-(a+u)*unit*.5,y+(b+v)*unit*.5,z,(hypot(u-a,v-b)+.66)*unit,.894*unit,.033,tint,'metal',0,0,atan2(v-b,a-u))
  }
}
function endFace(b,accent,lod){
  const id=b.sher
  // The way in from the lake looks directly onto the end elevations.
  metal(-3.874,6.533,-.011,4.02,12.67,.099,steel)
  metal(-1.295,6.561,-.189,1.283,12.671,.511,accent)
  if(lod===2)return
  for(let j=0;j<4;j++){
    const y=1.644+j*3.206
    brickOpening(-3.937,y,3.527,2.752,j<3)
    brickOpening(4.286,y,1.914,2.089,true)
    if(lod)continue
    metal(-3.938,y,-.547,.093,2.771,.236,alloy)
    metal(-3.938,y+.751,-.578,3.824,.088,.116,alloy)
    for(let k=0;k<4;k++)metal(-3.938,y-.944+k*.178,-.618,3.807,.073,.417,zinc)
    metal(4.347,y-.997,-.332,2.038,.09,.266,alloy)
    metal(4.664,y,-.363,.104,2.093,.115,alloy)
    metal(-1.248,y+1.413,-.443,1.295,.04,.047,steel)
  }
  if(!lod){
    metal(1.433,2.236,-.178,1.199,1.33,.472,ink)
    S(1.433,2.351,-.44,.931,.321,'BLOCK',ink,paper)
    numeral(id,1.433,1.968,-.439,.071,paper)
    for(let s of both)C(s*7.249,6.424,-.135,.164,12.834,.164,zinc,'metal')
  }
}
function roof(lod){
  // A shallow rolled metal roof, faceted in section, closed at each end.
  if(lod===2)return
  const half=8.576,height=z=>13.068+1.366*(1-(z/half)**2)
  for(let i=0;i<8;i++){
    const a=half*(i/4-1),b=a+half/4,ya=height(a),yb=height(b)
    B(0,(ya+yb)/2,(a+b)/2,38.839,.191,hypot(yb-ya,b-a)+.026,steel,'metal',0,atan2(ya-yb,b-a))
    for(let s of both)G.tri([19.041*s,12.916,0],[19.041*s,ya,a],[19.041*s,yb,b],zinc,'metal')
    if(!lod)for(let s of both)B(19.283*s,(ya+yb)/2,(a+b)/2,.197,.311,hypot(yb-ya,b-a)+.026,zinc,'metal',0,atan2(ya-yb,b-a))
  }
  for(let s of both)metal(0,12.958,s*half,38.962,.219,.272,ink)
}
function curtains(b,lod,back,accent){
  // Keep the underlying room glass and its night lighting, adding cloth,
  // opening lights and coloured panels between the original window bays.
  const rand=G.rand(b.seed+(back?762:27))
  for(let j=0;j<4;j++){
    const y=1.62+j*3.21
    if(lod===2){
      B(0,y,-.08,33.994,1.958,.165,0x455056,'darkglass')
      continue
    }
    if(lod<2){
      for(let k of both){
        for(let col of [5.82,13.8]){
          if(j<3||col>10)metal(col*k,y+1.594,-.148,1.782,.942,.211,accent)
        }
        if(!lod){
          metal(k*17.392,y,-.151,.553,2.156,.243,accent)
          metal(k*17.713,y,-.172,.046,2.211,.287,steel)
        }
      }
    }
    if(lod)continue
    for(let i=0;i<12;i++){
      // No added glass, curtains or lights on the two fire-scene windows.
      if(b.sher===5&&!back&&j===3&&(i===6||i===7))continue
      const x=(i-5.5)*2.66+(i<6?-1.83:1.83)
      const v=rand(),c=v<.22?0x714c50:v<.52?0x43566a:0x9d978b
      if(v<.62){
        const roll=.263+rand()*.608
        B(x,y+1.027-roll/2,-.238,1.531,roll,.024,c,'cloth')
        metal(x,y+1.026-roll,-.263,1.526,.036,.056,alloy)
      }else if(v<.84){
        B(x-.617,y+.047,-.243,.277,1.92,.02,c,'cloth')
      }else{
        metal(x,y+.759,-.297,1.762,.066,.108,alloy)
        B(x,y+.793,-.312,1.253,.04,.051,cream,'lamp')
      }
      if(i%4===1||i%5===4)metal(x,y+.458,-.295,1.753,.047,.112,zinc)
      if(!back&&j<2&&v<.26){
        B(x+.221,y-.758,-.266,.103,.33,.126,plum,'cloth')
        B(x+.067,y-.793,-.265,.133,.258,.119,ocean,'cloth',0,0,.117)
      }
    }
  }
}
function stair(b,accent,lod,back){
  const bottom=back?0:3.253,h=13.16-bottom,y=bottom+h/2
  metal(0,y,-.569,4.528,h,.248,steel)
  metal(-1.607,y,-.736,1.293,h,.24,accent)
  if(lod===2)return
  for(let j=back?0:1;j<4;j++){
    const level=3.21*j+.069
    B(.637,level+1.545,-.746,3.106,3.099,.143,0x4b6671,'darkglass')
    metal(.637,level+1.082,-.857,3.139,.326,.145,zinc)
    if(!lod){
      metal(-1.607,level+1.313,-.887,1.262,.038,.112,steel)
      metal(.632,level+2.472,-.934,3.021,.062,.186,steel)
      B(.683,level+2.807,-.869,1.47,.073,.068,cream,'lamp')
      for(let i=0;i<6;i++){
        const x=-.56+i*.475
        const y=level+.112+(j%2?5-i:i)*.177
        metal(x,y,-.845,.448,.114,.08,alloy)
      }
    }
  }
  for(let i=0;i<=2;i++)metal(-.953+i*1.577,y,-.886,.116,h,.191,alloy)
  metal(0,13.211,-.582,4.711,.267,1.329,zinc)
}
function porch(b,accent,lod){
  if(lod===2)return
  // The walk-in flat has a bright strip across the lobby. The remaining
  // addresses keep their house numbers but have no interactive door.
  const open=b.sher===1
  metal(0,3.363,-2.217,5.161,.869,.406,open?plum:steel)
  if(lod)return
  S(.389,3.375,-2.439,3.844,.471,'SHERBOURNE',open?plum:steel,paper)
  metal(-1.966,3.368,-2.429,.981,.867,.116,accent)
  numeral(b.sher,-1.966,3.362,-2.507,.085,accent===lime||accent===gold?night:paper)
  for(let s of both){
    B(s*.974,2.789,-1.832,1.461,.069,.128,cream,'lamp')
    metal(s*1.532,1.482,-.966,.161,2.796,.214,steel)
    metal(s*.711,.415,-1.057,1.311,.317,.078,zinc)
    metal(s*.724,2.191,-1.05,1.384,.065,.057,zinc)
    for(let i=0;i<4;i++)B(s*(.397+i*.236),1.354,-1.064,.156,.052,.038,paper)
  }
  metal(1.704,1.337,-1.039,.263,.539,.251,night)
  B(1.704,1.473,-1.169,.182,.056,.013,open?0x75f4bb:0xca732c,'lit')
  for(let j=0;j<3;j++)metal(1.711,1.303-.062*j,-1.176,.168,.023,.017,zinc)
  B(0,.117,-1.602,2.875,.023,.978,ink,'cloth')
  S(0,2.496,-1.074,2.147,.285,open?'MAIN ENTRANCE':'RESIDENTS ONLY',night,paper)
}
const prior=window.building
window.building=(b,lod)=>{
  prior(b,lod)
  if(!b.sher)return
  const accent=paint[b.sher-1]
  T(b.x,0,b.z,b.yaw)
  roof(lod)
  for(let k of both){
    T(19*k,0,0,Q*k);endFace(b,accent,lod);P()
    T(0,0,8*k,k>0?PI:0)
    curtains(b,lod,k>0,accent);stair(b,accent,lod,k>0)
    if(k<0&&b.sher!==5)porch(b,accent,lod)
    P()
  }
  P()
}

// The original graph has two parallel walks. Make the last few metres
// across the grass legible without changing the stops or the route graph.
function strip(x,z,w,d,colour=stone,y=.014){
  B(x,y-.076,z,w,.152,d,colour,'paving')
}
function approach(b,lod){
  const span=reachOf(b)
  const depth=span-1.42,z=-depth/2,apron=b.sher===5?25.4:30.2
  strip(0,-2.474,apron,4.981,0xa29e94,.007)
  strip(0,z,3.855,depth,0xafa99c)
  for(let s of both){
    B(s*1.97,.015,z,.129,.058,depth,0x917f72,'stone')
    B(s*(apron*.25+1.021),.015,-4.948,apron*.5-2.036,.057,.137,0x82776b,'stone')
  }
  if(lod)return
  for(let k of both){
    B(k*1.82,.021,z,.184,.014,depth,0x986959,'brick')
    B(k*2.086,-.041,-4.069,.472,.163,.579,steel,'metal')
    for(let j=-2;j<=2;j++)metal(k*2.086+j*.076,.051,-4.069,.038,.016,.521,night)
  }
  // Narrow joints across the path and a tactile threshold in front of the doors.
  for(let j=0;j<5;j++)B(0,.041,-3.391-.076*j,2.691,.02,.033,0xb8a889,'stone')
  for(let j=5;j<depth;j+=2.647)B(0,.022,-j,3.56,.013,.027,0x877f72,'stone')
}
function hallLamp(lod){
  C(0,1.902,0,.118,3.968,.118,steel,'metal')
  C(0,.432,0,.219,.969,.219,ink,'metal')
  C(0,3.917,0,.314,.417,.314,cream,'lamp')
  C(0,4.171,0,.611,.109,.611,ink,'metal')
  if(!lod){
    for(let s of both)metal(s*.219,3.927,0,.042,.442,.084,steel)
    for(let j=0;j<2;j++)C(0,3.839+j*.143,0,.442,.025,.442,zinc,'metal')
    G.cone(0,4.26,0,.578,.162,.578,steel,'metal')
    C(0,.067,0,.35,.172,.35,steel,'metal')
    C(0,.831,0,.23,.097,.23,alloy,'metal')
  }
}
function pointLamp(x,z){
  if(fit('residence lamp',x,z,.226,.226,0,hallLamp,4.43))world.lights.push([x,3.824,z,1.766])
}
function socket(lod){
  metal(0,.366,0,.159,.828,.165,ink)
  B(0,.778,0,.167,.144,.167,amber,'lamp')
  metal(0,.882,0,.181,.071,.181,steel)
  if(!lod)metal(0,.031,0,.246,.164,.25)
}
function walkBetween(x1,z1,x2,z2,w,colour){
  const dx=x2-x1,dz=z2-z1,len=hypot(dx,dz)
  feature((x1+x2)/2,(z1+z2)/2,atan2(dx,-dz),len*.5+1,lod=>{
    strip(0,0,w,len,colour,-.014)
    for(let s of both)B(s*w/2,-.011,0,.119,.061,len,0x837a6d,'stone')
    if(!lod)for(let i=-len/2+1;i<len/2;i+=3.188)B(0,-.003,i,w,.014,.047,0x776c64,'stone')
  })
}
function sign(x,y,z,w,h,text,c=ink,fg=paper){
  B(x,y,z,w+.041,h+.039,.069,c,'metal')
  S(x,y,z-.041,w,h,text,c,fg)
}
function drinksBank(lod){
  strip(0,0,3.963,2.08)
  for(const s of both){
    B(s*1.897,.801,0,.112,1.548,1.958,wood,'wood')
    metal(s*1.927,.124,-.89,.151,.393,.166,ink)
  }
  B(0,.816,.847,3.723,1.624,.121,wood,'wood')
  if(!lod)for(let i=-8;i<=8;i++)B(i*.208,.818,.737,.169,1.642,.104,0xb88957,'wood')
  for(let i=-1;i<=1;i++){
    let x=i*1.115,tone=[green,blue,ink][i+1]
    B(x,.638,-.044,.986,.994,1.134,0x283436,'metal')
    B(x,1.168,-.052,1.016,.156,1.221,tone,'metal')
    if(!lod){
      for(let s of both)C(x+.382*s,.178,-.451,.237,.089,.237,night,'metal',0,0,Q)
      B(x,1.264,-.141,.691,.046,.297,night)
      sign(x,.794,-.637,.861,.194,['GLASS','RECYCLING','GENERAL'][i+1],tone)
      for(let k=-2;k<=2;k++)metal(x+k*.154,.414,-.643,.031,.329,.059,steel)
    }
  }
}
function bench(lod){
  strip(0,0,2.648,1.513)
  for(let s of both){
    metal(s*.813,.274,0,.119,.493,.492,ink)
    metal(s*.819,.586,.197,.073,.698,.068,ink)
    metal(s*.808,.653,-.063,.089,.07,.544,steel)
  }
  for(let j=0;j<4;j++)B(0,.512,j*.133-.194,2.21,.085,.118,wood,'wood')
  for(let j=0;j<3;j++)B(0,.667+j*.131,.225+j*.017,2.21,.114,.069,wood,'wood',0,.129)
  if(!lod){
    B(.497,.579,.012,.297,.051,.211,0x1e664a,'cloth',.244)
    C(.291,.633,-.066,.094,.163,.094,paper)
    C(.291,.717,-.066,.104,.021,.104,ink)
  }
}
function board(lod){
  for(let s of both)metal(s*.912,1.049,0,.081,2.185,.089,ink)
  B(0,1.36,0,1.933,1.344,.123,steel,'metal')
  B(0,1.29,-.071,1.812,1.079,.071,0xb59370,'wood')
  metal(0,2.101,0,2.173,.126,.379,ink)
  if(lod)return
  sign(0,1.955,-.11,1.823,.207,'RESIDENTIAL LIFE',plum)
  for(let i=-1;i<=1;i++)for(let j=0;j<2;j++){
    const colour=[paper,cream,0xc2d3b9,0xc4c2d8,paper,0xde9f77][i*2+j+2]
    T(i*.551,1.482-j*.442,-.131,0,0,sin(i+j*4)*.114)
    B(0,0,0,.402,.408,.021,colour)
    S(0,.106,-.017,.361,.086,['FILM NIGHT','QUIZ','KEYS FOUND','TEA','CIRCUIT','SWAP'][i*2+j+2],colour,ink)
    for(let k=0;k<4;k++)B(0,.029-k*.039,-.024,.311-.049*(k%3),.012,.009,steel)
    E(0,.178,-.029,.041,.033,.021,orange)
    P()
  }
  B(0,2.015,-.157,1.613,.021,.047,cream,'lamp')
}
function assembly(lod){
  metal(0,1.136,0,.092,2.322,.096,steel)
  B(0,1.933,0,1.376,1.061,.11,green,'metal')
  if(lod)return
  sign(0,1.565,-.093,1.28,.194,'ASSEMBLY POINT',green)
  for(let s of both){
    for(let k of both){
      const u=s*.448,v=2.042+k*.182
      B(u,v,-.074,.311,.044,.019,paper,'plain',0,0,k*s*.577)
      B(u-s*.097,v-k*.075,-.086,.137,.041,.019,paper)
      B(u-s*.146,v-k*.028,-.085,.044,.133,.019,paper)
    }
  }
  for(let i=-1;i<=1;i++){
    E(i*.135,2.166,-.082,.103,.103,.042,paper)
    B(i*.135,1.994,-.076,.104,.213,.042,paper)
    for(let s of both)B(i*.135+s*.032,1.841,-.074,.039,.147,.043,paper)
  }
}
function bicycle(x,z,yaw,col){
  T(x,.045,z,yaw)
  for(let s of both){
    const u=s*.553
    // Tyre mesh registered in kerb.js before the first scene is drawn.
    G.tyre(u,.352,0,.696,.696,.048,ink)
    for(let k=0;k<5;k++)B(u,.352,0,.009,.676,.014,alloy,'metal',0,0,k*PI/5)
    C(u,.352,0,.078,.093,.078,zinc,'metal',0,Q)
  }
  const bar=(x,y,u,v,c=col)=>B((x+u)*.5,(y+v)*.5,0,.039,hypot(x-u,y-v),.046,c,'metal',0,0,atan2(x-u,v-y))
  bar(-.553,.352,-.075,.289);bar(-.553,.352,-.248,.863)
  bar(-.075,.289,-.256,.975);bar(-.075,.289,.309,.837)
  bar(-.207,.795,.364,.835);bar(.553,.352,.282,1.01,alloy)
  metal(-.238,.976,0,.241,.048,.151,ink)
  metal(.282,1.01,0,.051,.063,.492,ink)
  C(-.075,.291,.046,.207,.046,.207,alloy,'metal',0,Q)
  B(-.065,.281,.089,.212,.034,.074,ink,'metal',0,0,.41)
  P()
}
function shelter(lod){
  strip(0,0,7.854,3.48)
  // Bent white steel ribs wrap down behind the parked bikes.
  const curve=[[-1.452,2.096],[-1.013,2.277],[-.395,2.353],[.231,2.301],[.693,2.122],[1.082,1.751],[1.301,1.269],[1.338,.632]]
  for(let i=0;i<curve.length-1;i++){
    const [z,y]=curve[i],[v,u]=curve[i+1],len=hypot(u-y,v-z),tilt=atan2(y-u,v-z)
    B(0,(u+y)*.5,(z+v)*.5,7.088,.067,len+.021,0x7d8f95,'metal',0,tilt)
    if(!lod)for(let j=-1;j<=1;j++)B(j*3.538,(u+y)*.5,(z+v)*.5,.101,.188,len+.062,paper,'metal',0,tilt)
  }
  for(let i=-1;i<=1;i++){
    metal(i*3.531,.932,1.04,.089,1.899,.094,paper)
    metal(i*3.531,1.138,-.95,.092,2.311,.1,paper)
  }
  metal(0,2.04,-1.485,7.212,.116,.097,paper)
  if(lod)return
  for(let i=-3;i<=3;i++){
    const x=.982*i
    metal(x,.839,0,.067,.063,1.124,alloy)
    for(let s of both)metal(x,.436,s*.526,.068,.823,.067,alloy)
  }
  for(const [x,ang,c] of [[-2.736,1.239,orange],[-1.173,-1.453,ocean],[.178,1.401,0xdaae36],[2.193,1.724,plum]])bicycle(x,-.138,ang,c)
  sign(2.525,1.938,-1.511,1.615,.251,'CYCLES',plum)
  B(0,2.219,-.728,2.66,.031,.096,cream,'lamp')
}
function shrub(lod){
  B(0,.067,0,5.947,.233,1.141,0x877d71,'stone')
  B(0,.189,0,5.713,.077,1.018,0x40382c)
  for(let i=-4;i<=4;i++){
    const x=i*.612,h=.486+.276*(1+sin(i*7))*.5
    E(x,.388,0,.957,h,1.005,i%3===0?0x697334:0x49592b,'leaf')
    if(!lod){
      E(x-.224,.467,-.236,.579,h*.77,.511,0x5a732a,'leaf')
      E(x+.213,.564,.231,.447,h*.9,.483,0x7d7832,'leaf')
      E(x+.121,.693,-.19,.164,.219,.19,i%2===0?0x914d46:0x8b8541,'leaf')
    }
  }
}
function wayfinder(lod){
  metal(0,1.171,0,2.071,2.394,.217,ink)
  if(lod)return
  for(let a of [0,PI]){
    T(0,0,0,a)
    sign(0,2.131,-.159,2.026,.347,'SHERBOURNE',plum)
    sign(0,1.619,-.169,1.883,.244,a?'LAKESIDE    ↑':'BLOCKS  1 – 6   ↑',ink)
    sign(0,1.216,-.168,1.887,.228,a?'7 – 9   ←':'BLOCKS  7 – 9   →',ink)
    metal(0,.331,-.136,1.983,.099,.061,lime)
    P()
  }
}
for(let b of atlas.buildings){
  if(!b.sher)continue
  const reach=reachOf(b)
  const position=(u,v)=>rooms.worldPoint(b,u,v-8)
  const add=(kind,u,v,w,d,fn)=>{
    const p=position(u,v)
    return fit(kind,p.x,p.z,w,d,b.yaw,fn,2.5)
  }
  const face=position(0,0),porch=position(0,-1.717)
  feature(face.x,face.z,b.yaw,reach+3,lod=>approach(b,lod))
  world.lights.push([porch.x,2.726,porch.z,b.sher===5?.755:1.387])
  if(b.sher===5)continue
  for(let s of both){
    const post=position(2.26*s,-1.77)
    world.furniture('residence canopy',post.x,post.z,.109,.114,b.yaw)
    if(add('path light',s*2.297,4.05-reach,.218,.218,socket)&&b.sher===1){
      const light=position(s*2.297,4.05-reach)
      world.lights.push([light.x,.889,light.z,.553])
    }
  }
  if([1,6,8].includes(b.sher)){
    add('covered cycle stand',8.211,-2.119,7.181,2.896,shelter)
    add('recycling',-12.964,-2.96,3.919,1.907,drinksBank)
  }else if(b.sher%2===0)add('recycling',12.861,-2.933,3.919,1.907,drinksBank)
  if([1,4,7].includes(b.sher))add('hall notices',-4.159,-3.513,2.072,.286,board)
  if(b.sher===1||b.sher===3||b.sher===7)add('seat',-7.646,-4.007,2.239,.721,bench)
  if(b.sher!==1)add('low bed',-7.303,-1.003,5.935,1.116,shrub)
}
if(court){
  const {p}=atlas.fit
  const post=(label,x,y,w,d,a,fn,h)=>fit(label,...p(x,y),w,d,a,fn,h)
  post('assembly marker',223,830,.122,.142,PI-.313,assembly,2.6)
  post('courtyard sign',260,849,2.078,.222,PI-.795,wayfinder,2.5)
  post('seat',248,843,2.239,.721,.486,bench,2)
  post('low bed',247,845,5.935,1.116,.486,shrub,2)
  post('seat',187,938,2.239,.721,-.29,bench,2)
  const centre=court.at(0,18)
  feature(centre.x,centre.z,court.angle,16,lod=>{
    strip(0,0,23.881,16.769,0x94908a,-.011)
    if(!lod)for(const k of both)B(k*11.762,.008,0,.086,.031,16.623,0xba953e,'plain')
  })
  for(const point of [[219,829],[229,834],[239,838],[255,842],[263,850],[278,859],[296,854],
    [255,866],[241,798],[237,811],[225,819],[218,844],[267,812],[267,831],[202,858],[215,873],
    [177,887],[155,899],[150,911],[161,926],[169,931],[187,940]])pointLamp(...p(...point))
  return
}
fit('assembly marker',-1568.4,-4505.334,.12,.14,.791,assembly,2.563)
fit('courtyard sign',-1520.31,-4512.803,2.078,.222,Q,wayfinder,2.447)
// One stop on the walk back from the lake, clear of the junction.
fit('seat',-1494.69,-4508.707,2.239,.721,-.102,bench)
fit('low bed',-1495.238,-4507.53,5.935,1.116,-.102,shrub)
fit('courtyard sign',-1482.61,-4509.749,.141,.139,-Q,lod=>{
  metal(0,1.221,0,.126,2.492,.129,steel)
  if(lod)return
  sign(0,2.389,-.088,2.073,.289,'LAKESIDE   ↑',plum)
  sign(0,2.019,-.088,2.063,.29,'HERONBANK   →',ink)
  T(0,0,0,PI)
  sign(0,2.384,-.087,2.073,.299,'SHERBOURNE   ↑',plum)
  sign(0,2.024,-.087,2.069,.288,'BLOCKS  1 – 9',ink)
  P()
},2.75)
// The central appliance apron is kept flat and unoccupied.
feature(-1592,-4519,0,16,lod=>{
  strip(0,0,23.881,16.769,0x94908a,-.011)
  if(!lod)for(let k of both)B(k*11.762,.008,0,.086,.031,16.623,0xba953e,'plain')
})
for(let x of [-1569,-1615]){
  walkBetween(x,-4571,x,-4509,3.26,0x97938c)
  pointLamp(x+2.26,-4559)
  pointLamp(x-2.281,-4524)
}
for(let [x,z] of [
  [-1484,-4509.587],[-1503,-4507.694],[-1526,-4512.14],[-1554,-4505.953],[-1574,-4512.338],
  [-1609,-4512.422],[-1641,-4505.628],[-1668,-4512.369],[-1674,-4541],[-1514,-4542],
  [-1540,-4567.878],[-1573,-4574.368],[-1606,-4567.899],[-1643,-4574.18],[-1675,-4567.779]
])pointLamp(x,z)
for(let [x,z,h] of [
  [-1502,-4500,7.28],[-1523,-4501,6.7],[-1559,-4502,7.02],[-1572,-4493,8.16],
  [-1540,-4516,6.23],[-1579,-4498,6.19],[-1602,-4499,6.98],[-1652,-4503,7.07],
  [-1539,-4554,7.97],[-1586,-4562,8.7],[-1610,-4557,9.66],[-1635,-4556,7.21]
]){
  if(world.furniture('residence tree',x,z,.304,.304,0))world.feature(x,z,h,lod=>worldArt.tree(x,z,h,x*319+z,lod))
}
// Beyond the rear windows the grass runs out to the field boundary.
// A light tree screen gives the residences a backdrop from both courts.
for(let j=0;j<13;j++){
  const x=-1541-j*10.264,z=-4457+sin(j*.689)*4.717,h=8.159+cos(j*3)*2.338
  if(world.furniture('field tree',x,z,.319,.319,0))
    world.feature(x,z,h,lod=>worldArt.tree(x,z,h,j*3453+74,Math.max(1,lod)))
}
})()

// Cathedral precinct. The street graph and the approach to the memorial
// stay open. Use the same clearance test as the other courtyard plantings.
;(()=>{
  const group=[
    // Autumn planting on the lawns by Holy Trinity.
    [1463,-5956,7.4],[1477,-5954.5,6.4],[1490.4,-5955,8.1],
    [1499.8,-5981.4,7.1],[1503.4,-5993.8,8.7],[1502,-6004,7.5],
    // South churchyard and the approach from Bayley Lane.
    [1467,-5901,6.8],[1478.4,-5897.2,8.1],[1491.8,-5902.3,7.8],
    [1505,-5900.8,7.1],[1517.7,-5902.4,8.6],[1510.8,-5889.3,8.6],
    // Beyond the apse, with a clear view to the east.
    [1534.1,-5915.8,7.3],[1540,-5926.6,5.7],[1559.3,-5925.2,7.7],
    [1574.1,-5923.3,6.8],[1572,-5904.6,8.1],[1549.2,-5903.7,7.4],
    [1542.1,-5916.3,10.2],[1552.3,-5915.4,8.8],[1563.7,-5917.4,10.9],
    [1559.4,-5905.1,8.2],[1576.8,-5914.1,9.4],[1585.3,-5901,8.7],
    // Keep the baptistry clear from the university side of the square.
    [1568.8,-6013.3,8.5],[1570.2,-5997.2,7.4],[1584.9,-6018.2,7.2],
    [1584.5,-5958.5,6.8],[1588.3,-5920.2,7.2],
    [1606,-5946.2,8.4],[1619.3,-5935,7.9],[1631.8,-5923,9.9],
    [1611,-5919.4,7.3],[1629.3,-5906.4,8.7],[1608.4,-5897.1,7.1]
  ]
  for(const [x,z,h] of group){
    if(world.blocked(x,z,Math.max(4.3,h*.47))||world.nearestRoad(x,z).gap<3.7)continue
    if(!world.furniture('precinct tree',x,z,.33,.33))continue
    const seed=(x*811671+z*914573)|0
    world.feature(x,z,h,lod=>{
      worldArt.tree(x,z,h,seed,lod)
      if(!lod&&x>1515&&x<1599&&z< -5952&&z> -5996)
        G.box(x,-.041,z,1.36,.028,1.36,0x46473c,'metal')
    })
  }
  world.feature(1553,-5961,54,lod=>{
    const paving=(x,z,w,d,c)=>G.box(x,-.139,z,w,.205,d,c,'paving')
    paving(1557,-5962.9,85.8,21.8,0x968d81)
    paving(1590.9,-5943.8,17.9,16.4,0x91867c)
    paving(1572,-5985.2,25.9,22.8,0x90847c)
    if(!lod)for(let j=0;j<6;j++)
      G.box(1518+j*13.9,-.047,-5962.9,.368,.035,21.81,0x7a7069,'stone')
  })
})()

// Coventry • Cross Cheaping and the north approach to Broadgate.
// The compressed graph retains the original southbound turn under
// Bishop Street. The pedestrian connection passes west of Primark.
;(()=>{
'use strict'
const {box:B,cyl:C,ball:E,sign:S,push:T,pop:P}=G
const {PI}=Math,H=PI/2,both=[-1,1]
const black=0x182631,ink=0x364047,steel=0x99a2a8,paper=0xf7f3df,
      stone=0xc0ad99,wall=0x965443,blue=0x1e5382,cyan=0x58d6d8
const metal=(x,y,z,w,h,d,c=ink)=>B(x,y,z,w,h,d,c,'metal')
const tile=(x,z,w,d,top,c)=>B(x,top-.071,z,w,.142,d,c,'paving')
// Existing kerb paint can reserve a free bay without generating a parked
// vehicle. Leave the main road and every route to the statue unchanged.
const last=world.segments.find(s=>s.road.name==='Bishop Street'&&s.b.z===-6012)
if(last)(last.bays??={})[-1]=true
// Cover the old turf beneath the pedestrian streets. At the three road
// ends the path is cut short by half the carriageway width, even when the
// road itself stops there. The granite apron takes up that missing length.
for(const [x,u,z,v] of [
  [1098,1339,-5966,-5911],[1098,1339,-6060,-5966],[1098,1339,-5911,-5870],
  [1339,1492,-6060,-5993],[1339,1460,-5887,-5870],
  [1492,1501,-6012,-5999],[1458,1469,-5953,-5869],
  [1098,1492,-6076,-6069],[1314,1591,-5862,-5856]
]){
  const n=Math.ceil((u-x)/87)
  for(let j=0;j<n;j++){
    const w=(u-x)/n,cx=x+(j+.5)*w,cz=(z+v)/2
    world.feature(cx,cz,Math.hypot(w,v-z)*.5,()=>tile(cx,cz,w,v-z,-.041,0xa5998e))
  }
}
// Trinity Street and the northern end of Queen Victoria Road.
world.feature(1497,-6010,8,()=>tile(1497,-6009.965,13.44,4.15,.023,0xa89f8e))
world.feature(1205,-5868,9,()=>tile(1205,-5867.986,13.438,4.044,.026,0xaaa192))
// The clock and horse already have a separate evening light field.
// Add only the canopy and pub pools here.
world.lights.push([1408.3,3.709,-6002.99,2.15],[1417.43,3.709,-6002.74,2.185],
  [1405.381,3.79,-5992.39,1.84],[1391.81,3.374,-6048.17,1.72])
for(const [x,z,h] of [[1366.4,-6011.1,6.5],[1379.81,-6004.76,7.15],[1354.72,-6047,7.69],
  [1365.72,-6045.7,6.86],[1434.11,-6016.77,6.45],[1446.47,-6016.31,6.85],
  [1421.88,-6042.65,6.38],[1431.61,-6043.18,6.73]]){
  if(world.furniture('Cross Cheaping tree',x,z,.311,.311))
    world.feature(x,z,h,lod=>{
      worldArt.tree(x,z,h,(x*4989+z*61824)|0,lod)
      if(!lod)metal(x,-.029,z,1.121,.052,1.12,0x544f49)
    })
}
world.feature(1400,-6003,42,lod=>{
  tile(1400,-6009.965,13.44,4.15,.023,0xa89f8e)
  tile(1399.825,-6011.713,8.46,.333,.028,0x7c7876)
  tile(1400,-6007.61,13.94,.655,.045,0x786e68)
  for(const side of both){
    tile(1400+side*5.087,-5993.954,.416,27.19,.051,0xa18878)
    tile(1400+side*4.736,-5993.96,.207,27.18,.053,0x867465)
  }
  if(lod===2)return
  for(let j=0;j<6;j++)tile(1400,-6004.82+j*4.56,9.362,.287,.047,0xc6b49d)
  metal(1400,.035,-6011.69,7.86,.024,.096,0x474342)
  if(!lod){
    for(let j=-26;j<=26;j++)metal(1400+j*.149,.049,-6011.69,.047,.012,.092,steel)
    for(const s of both)for(let j=0;j<3;j++)
      tile(1400+s*4.701,-6011.67+j*1.26,.674,1.123,.044,0xab7658)
  }
})
// North elevation of the old Owen Owen store. A grid of round openings,
// brick spandrels, a blue wordmark and a glazed head to the building.
const store=atlas.buildings.find(b=>b.type==='owen')
if(store)world.feature(store.x,store.z,31,lod=>{
  const {x,z,w,d}=store
  T(x,0,z-d*.5)
  B(0,20.043,-.17,w+.147,.397,.457,stone,'stone')
  B(0,21.394,3.64,w-7.16,2.43,5.117,0x5a7480,'darkglass')
  B(0,22.62,3.64,w-6.88,.266,5.411,stone,'stone')
  for(let j=-3;j<=3;j++)C(j*5.33,21.86,.128,.093,5.251,.093,steel,'metal')
  if(lod!==2){
    for(let j=-9;j<=9;j++)metal(j*1.841,21.418,1.045,.103,2.278,.186,steel)
    for(let i=-6;i<=6;i++)for(let j=0;j<4;j++){
      const u=i*2.95,y=6.62+j*2.531
      C(u,y,-.085,1.181,.193,1.181,0xab7356,'brick',0,H)
      C(u,y,-.187,.89,.092,.89,0x283038,'darkglass',0,H)
      if(!lod)C(u,y,-.155,1.031,.087,1.031,0xaea494,'metal',0,H)
    }
  }
  B(0,17.821,-.061,17.825,2.458,.202,wall,'brick')
  S(0,17.825,-.193,16.887,1.835,'P R I M A R K',wall,cyan)
  // A short row of autumn window displays. Lit panels alternate with
  // simple linen dummies in coats. At street scale a full-height book
  // texture here reads as a surprisingly large library.
  function display(width,n){
    const span=width/n
    B(0,2.07,-.144,width,4.269,.308,black,'metal')
    B(0,2.101,-.302,width-.126,3.691,.111,0x49636e,'darkglass')
    B(0,4.236,-.673,width+.068,.413,1.422,ink,'metal')
    metal(0,4.183,-1.418,width+.06,.167,.126,steel)
    if(lod===2)return
    for(let i=0;i<n;i++){
      const u=(i+.5-n/2)*span
      metal(u-span/2,2.087,-.407,.113,3.777,.165)
      B(u,3.987,-.762,1.388,.09,.172,0xfce2b7,'lamp')
      if(i===n-2){
        B(u,2.023,-.434,2.886,3.248,.124,black,'darkglass')
        for(const k of both){
          metal(u+k*1.386,2.06,-.554,.126,3.34,.128,steel)
          metal(u+k*.132,1.409,-.56,.052,.782,.098,steel)
        }
      }else if(i%4===0||i===n-1){
        const bg=i===n-1?0xb6583f:i===8?0x294066:i===4?0x4d3643:0x345356
        B(u,2.088,-.431,span-.484,2.764,.144,bg)
        S(u,2.791,-.531,span*.576,.32,i===n-1?'NEW IN':i===8?'DENIM':i===4?'BASICS':'KNITWEAR',bg,paper)
        S(u,1.981,-.531,span*.558,.848,i===n-1?'£12':i===8?'£10':i===4?'£5':'£8',bg,paper)
        S(u,1.301,-.531,span*.524,.195,'AUTUMN  •  18',bg,paper)
      }else if(i%2){
        const coat=[0xad7732,0xbeb9ab,0x9e4733][i%3]
        B(u,.623,-.465,span-.191,.41,.278,0x7b898e,'metal')
        for(let s of both){
          const p=u+s*.611,y=1.91+s*.037
          const c=s>0?coat:i%3===0?0x466363:0x773f42
          E(p,y+.643,-.509,.251,.329,.194,paper)
          B(p,y+.453,-.509,.128,.217,.129,paper)
          E(p,y+.149,-.489,.561,.685,.234,c,'cloth')
          G.cone(p,y+.073,-.482,.582,.871,.272,c,'cloth')
          for(let side of both){
            B(p+side*.111,y-.686,-.478,.136,.844,.155,black,'cloth',0,0,.07*side)
            B(p+side*.298,y+.075,-.475,.121,.599,.147,c,'cloth',0,0,.216*side)
          }
          if(!lod){
            B(p,y+.461,-.55,.377,.105,.208,stone,'cloth')
            B(p+.106,y+.24,-.613,.093,.488,.073,stone,'cloth',0,0,.08)
          }
        }
      }
    }
    B(0,.135,-.306,width,.356,.394,ink,'stone')
  }
  display(w,12)
  T(-w*.5,0,d*.5,-H)
  display(d,5)
  S(0,4.272,-1.501,9.483,.925,'P R I M A R K',black,cyan)
  if(lod!==2){
    for(let j=0;j<4;j++){
      const y=6.79+j*3.604
      for(let k=-4;k<=4;k++)metal(k*1.61,y,-.181,.116,2.697,.219,0x859499)
      B(0,y-1.364,-.192,d-.144,.127,.538,stone,'stone')
    }
    S(3.906,5.146,-.257,4.552,.431,'CROSS CHEAPING',0x293744,paper)
  }
  P();P()
})
// Whole fittings are submitted only if the street compiler approves their
// collision volumes. Keep the central path and both vehicle lanes open.
function post(kind,x,z,w,d,draw){
  if(world.furniture(kind,x,z,w,d))
    world.feature(x,z,5,lod=>{T(x,0,z);draw(lod);P()})
}
for(let s of both){
  for(const [u,v] of [[1.09,0],[3.086,.246],[5.079,.738],[7.091,1.407]]){
    const x=1400+s*u,z=-6006.729+v
    post('granite sphere',x,z,.653,.653,lod=>{
      E(0,.331,0,.683,.683,.683,0x797975,'stone')
      C(0,.042,0,.612,.117,.612,ink,'stone')
      if(!lod)G.shadow(0,.082,0,1.285,1.285)
    })
  }
}
post('Bishop Street parking',1404.841,-6022.37,.154,.154,lod=>{
  C(0,1.584,0,.105,3.028,.105,ink,'metal')
  B(0,2.839,0,.874,1.081,.176,paper)
  B(0,2.986,-.104,.665,.641,.046,blue)
  B(.119,2.977,-.129,.073,.452,.025,paper)
  B(-.017,3.169,-.134,.229,.072,.026,paper)
  B(-.017,2.974,-.134,.229,.074,.026,paper)
  B(-.119,3.069,-.138,.067,.213,.022,paper)
  S(0,2.495,-.096,.781,.199,'Short stay',paper,ink)
})
post('Cross Cheaping guide',1394.706,-6008.48,.723,.255,lod=>{
  B(0,1.757,0,.728,3.538,.244,ink,'metal')
  metal(0,3.474,-.032,.799,.158,.318,0xdfb455)
  S(0,3.112,-.138,.645,.234,'COVENTRY',ink,paper)
  if(lod===2)return
  for(const [i,name] of [[0,'↑  Broadgate'],[1,'↗  Precinct'],[2,'←  Cathedral']]){
    const a=2.72-.378*i
    B(0,a,0,1.934,.366,.282,black,'metal')
    S(0,a,-.163,1.547,.246,name,black,paper)
  }
  B(0,1.311,-.138,.552,.731,.041,stone)
  S(0,2.72,.159,1.487,.239,'↑  The Burges',black,paper,PI)
  S(0,2.342,.159,1.628,.221,'→  Pool Meadow',black,paper,PI)
  S(0,1.965,.159,1.574,.21,'←  West Orchards',black,paper,PI)
  if(!lod)for(let j=-2;j<=2;j++){
    B(.112*j,1.311,-.173,.016,.681,.018,paper)
    B(0,1.311+.144*j,-.178,.515,.021,.016,paper)
  }
})
for(let [x,z] of [[1394.77,-6003.456],[1404.589,-5994.419]]){
  post('Cross Cheaping bin',x,z,.672,.672,lod=>{
    C(0,.494,0,.636,.944,.636,0x233235,'metal')
    C(0,1.02,0,.706,.124,.706,ink,'metal')
    if(lod)return
    for(let j=0;j<4;j++){
      T(0,0,0,j*H)
      B(0,.839,-.304,.361,.158,.054,0x121213)
      S(0,.693,-.322,.268,.072,'LITTER',ink,0xebbe54)
      P()
    }
    for(let y of [.126,.583,.958])C(0,y,0,.651,.033,.651,0xab8e47,'metal')
  })
}
})()
