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
