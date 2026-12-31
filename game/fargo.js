/* The yard on leaving the kitchen. Research and liberties in FARGO.md.
   The route compiler approaches both doors diagonally from the SW corner.
   Keep both walks, the room exit positions and the camera backswing clear. */
(() => {
'use strict'
const {box:B,cyl:C,ball:E,sign:S,push:T,pop:P,shadow:H}=G
const {PI,sin,cos,hypot,atan2}=Math
const coal=0x212429, ink=0x162433, blue=0x367c98, ochre=0xe4a235, pale=0xefe7d3,
  jade=0x2f8d82, red=0xbe4838, peach=0xffb078, sea=0x144948, steel=0x727777, plum=0x793960
const sides=[-1,1], hues=[red,ochre,jade,blue,pale,plum]
const front=-5852, unit=67/7, kitchen=2094-unit
const solid=(...args)=>world.furniture(...args)
const units=new WeakMap()
// Full buildings need camera obstruction as well as collision with players.
// Check their footprints against the same protected walks as the furniture.
function register(lot){
  const {type,x,z,w,d,yaw}=lot
  if(!world.furniture(type,x,z,w,d,yaw,true))return false
  world.addBlock(x,z,w,d,yaw)
  atlas.buildings.push(lot)
  world.feature(x,z,hypot(w,d)*.5+4,lod=>building(lot,lod))
  return true
}
function model(x,z,r,draw,angle=0){
  world.feature(x,z,r,lod=>{T(x,0,z,angle);draw(lod);P()})
}
// The picnic furniture and standing blackboard are drawn by venues.js.
// Keep in sync with the seated readers in life.js.
solid('picnic bench',kitchen,front+.392+3.292,2.28,1.95,PI+.21)
solid('A-board',kitchen+3.63,front+.392+2.64,.77,.47,PI+.18)
solid('serving hatch',kitchen+1.03,front+.74,5.68,.91,PI)

model(2093,-5838.12,46,lod=>{
  B(0,-.048,0,77.5,.159,27.24,0xa29a8e,'paving')
  B(0,.035,4.11,77.5,.01,1.8,0x796f65,'paving')
  B(0,.036,-.49,77.5,.013,.22,0x716a61,'metal')
  if(lod===2)return
  for(const side of sides){
    B(0,.042,4.11+side*.95,77.5,.013,.13,0x89796a,'stone')
    B(0,.045,-.49+side*.087,77.5,.012,.021,steel,'metal')
  }
  // A worn drainage channel, bolted access covers and paired setts.
  for(let j=-4;j<=4;j++){
    B(j*8,.045,4.1,.79,.021,.56,0x5d5b56,'metal')
    B(j*8,.06,4.1,.717,.017,.485,0x6a635d,'metal')
    for(const k of sides)B(j*8+.27*k,.072,4.1,.107,.014,.044,coal)
  }
  if(!lod)for(let j=-114;j<114;j++)B(j*.33,.051,-.49,.169,.012,.082,0x45413c)
})

// Re-skin the five smaller bays with period businesses. Coordinates in this
// elevation face the kitchen from the yard. A physical portal marks the hall.
const arcades=[
  [3,'Leave It to Esmie',jade], [2,'The Big Comfy Bookshop',sea],
  [0,'M A R K E T   H A L L',coal], [-1,'Backhaus & Co',red],
  [-2,'Positive Outlook',ink], [-3,'Twisted Barrel Ale',0x833b30]
]
for(const [i,title,paint] of arcades){
  const x=2094-i*unit
  solid('display window',x,front+.229,unit-.08,.447,PI)
  model(x,front,9,lod=>{
    B(0,2.89,-.141,unit-.18,.56,.389,paint,'metal')
    if(lod===2)return
    S(0,2.883,-.343,i?6.54:7.47,.455,title,paint,pale)
    B(0,3.194,-.177,unit-.15,.062,.76,coal,'metal')
    B(0,2.55,-.347,unit-.31,.035,.048,peach,'lamp')
    for(const k of sides)B(k*(unit/2-.13),1.38,-.211,.14,2.76,.203,paint,'metal')
    if(!i){
      // West half of this bay in world space is the gated approach.
      T(2.45,0,-.29)
      B(0,1.33,0,3.65,2.63,.15,0x11151c)
      for(let k of sides){
        B(k*1.735,1.33,-.16,.212,2.67,.412,coal,'metal')
        B(k*1.551,1.34,-.195,.069,2.67,.252,ochre)
        B(k*.738,1.27,-.097,1.438,2.35,.051,ink,'darkglass')
        B(k*.126,1.18,-.175,.034,.63,.04,steel,'metal')
        B(k*1.12,1.443,-.147,.385,.54,.023,k<0?ochre:pale,'cloth')
      }
      B(0,2.453,-.39,3.54,.139,.712,coal,'metal')
      B(0,2.376,-.618,3.39,.025,.059,peach,'lamp')
      for(let k=-5;k<=5;k++)B(k*.292,1.054,-.13,.185,.027,.022,pale)
      P()
      B(-2.1,1.3,-.25,3.1,1.93,.094,coal,'wood')
      S(-2.12,2.03,-.301,2.66,.249,'THIS WEEK',coal,ochre)
      for(let j=0;j<8;j++){
        const a=-3.14+(j%4)*.69, b=1.44-(j>>2)*.72, paint=hues[j%6]
        B(a,b,-.324,.528,.655,.024,paint,'cloth',0,0,sin(j*32)*.08)
        C(a,b+.058,-.338,.298,.014,.298,ink,'plain',0,PI/2)
        for(let s of sides)B(a,b-.204+s*.035,-.343,.357,.012,.017,pale)
      }
    }
    if(lod)return
    // Light and shadow interrupt the reflections in these closed shop windows.
    const rng=G.rand(293+i)
    if(i)for(let k of [-1,1]){
      const px=k*2.77
      B(px,1.259,-.238,2.951,1.963,.078,i===2?0x3c2d27:ink)
      const n=i===2?4:i===-2?1:3
      for(let j=0;j<n;j++){
        const y=.516+j*.446
        B(px,y,-.327,2.868,.054,.177,0x8b6549,'wood')
        if(i===2)for(let p=0;p<24;p++){
          const h=.16+rng()*.222
          B(px-1.348+p*.117,y+h/2,-.341,.085+rng()*.029,h,.099,hues[Math.floor(rng()*6)],'cloth',0,0,(rng()-.5)*.108)
        }else if(i===-2)for(let p=0;p<3;p++){
          const xx=px-.93+p*.91, dye=hues[(p+(k<0?0:2))%6]
          B(xx,1.36,-.325,.551,.784,.074,dye,'cloth')
          for(const s of sides)B(xx+s*.33,1.652,-.318,.238,.29,.08,dye,'cloth',0,0,s*.42)
          C(xx,1.781,-.362,.114,.03,.114,ink,'plain',0,PI/2)
        }else for(let p=0;p<10;p++){
          const xx=px-1.18+p*.258, palette=i===-3?(p%2?0x482f21:0x352620):0xbd7644
          if(i===-3){
            C(xx,y+.16,-.314,.114,.239,.109,palette)
            C(xx,y+.305,-.314,.053,.089,.051,palette)
            C(xx,y+.151,-.314,.118,.108,.118,hues[p%6],'cloth')
          }else E(xx,y+.109,-.33,.22,.108+rng()*.097,.131,palette)
        }
      }
      for(const k of sides)B(px+k*1.48,1.37,-.429,.065,2.279,.067,paint,'metal')
      B(px,2.168,-.361,2.87,.027,.062,peach,'lamp')
      B(px,.35,-.427,3.01,.226,.159,paint)
    }
  },PI)
}
model(kitchen,front,12,lod=>{
  if(lod===2)return
  B(1.06,1.721,-.949,1.81,.67,.021,coal)
  S(1.06,1.867,-.968,1.62,.209,'THE GLAMORGAN',coal,ochre)
  S(1.06,1.57,-.968,1.4,.175,'Leek + cheese',coal,pale)
  H(0,.086,-3.684,3.88,2.91,.21)
  H(-3.63,.086,-3.032,1.56,1.13,.18)
},PI)

// Stack 20-foot shop containers. The open gap below the higher footbridge
// lines up with the city elephant painted on the gable across the road.
function container(x,z,paint,label,top,angle=0){
  const lot={type:'container',x,z,w:6.03,d:2.55,h:top?5.352:2.72,yaw:angle,name:label,seed:paint}
  if(!register(lot))return
  units.set(lot,lod=>{
    T(x,0,z,angle)
    for(let i=0;i<(top?2:1);i++){
      T(0,.087+2.63*i,0)
      const skin=i?top:paint
      B(0,1.286,0,5.996,2.57,2.39,skin,'metal')
      for(let k of sides){
        for(let y of [.049,2.539])B(0,y,1.191*k,6.076,.114,.112,skin,'metal')
        for(let j of sides)B(2.966*j,1.3,1.184*k,.132,2.598,.129,skin,'metal')
      }
      if(lod<2){
        // Angled ribs and docking castings on the back, visible from the road.
        for(let j=-9;j<10;j++)B(j*.299,1.312,1.19,.113,2.42,.105,skin,'metal')
        for(let k of sides){
          for(let j of sides){
            B(3.016*k,1.276,j*.568,.046,2.339,1.106,coal)
            B(3.044*k,1.276,j*.568,.051,2.281,1.052,skin,'metal')
            if(!lod)for(let t of sides){
              C(3.081*k,1.293,j*.568+t*.289,.046,2.408,.046,steel,'metal')
              B(3.126*k,.937,j*.568+t*.289,.058,.061,.295,steel,'metal')
            }
          }
        }
      }
      B(0,1.181,-1.22,4.67,2.096,.087,coal)
      B(0,1.176,-1.27,4.49,1.971,.031,0x425868,i?'glass':'sash')
      if(lod<2)for(let j=-3;j<=3;j++)B(j*.643,1.181,-1.311,.049,2.038,.052,coal,'metal')
      if(!i){
        B(0,2.322,-1.288,5.28,.496,.141,ink)
        if(lod<2)S(0,2.33,-1.364,4.8,.4,label,ink,pale)
        B(0,2.512,-1.637,5.392,.069,.891,skin,'metal',0,-.112)
        B(0,2.391,-1.942,5.266,.023,.05,peach,'lamp')
        if(!lod){
          for(let j=-3;j<=2;j++){
            const t=(j+.5)*.644
            if(paint===plum){
              B(t,.945,-1.301,.392,.486,.031,pale)
              B(t,.973,-1.325,.316,.377,.022,hues[j+3])
              C(t,.997,-1.342,.232,.013,.232,ink,'plain',0,PI/2)
            }else if(paint===red&&angle===0){
              // An orderly line of clocks is Ronnie’s contribution to the window.
              const y=.94+.193*sin(j*1.6)
              C(t,y,-1.361,.534,.114,.534,0xa77740,'wood',0,PI/2)
              C(t,y,-1.421,.435,.022,.435,pale,'plain',0,PI/2)
              B(t,y+.056,-1.44,.024,.175,.021,ink)
              B(t-.047,y+.011,-1.448,.151,.024,.026,ink,'plain',0,0,-.29)
            }else if(paint===ochre){
              const y=1.1+sin(x*j)*.154
              C(t,y*.5+.147,-1.315,.046,y-.208,.043,ochre,'metal')
              C(t,.354,-1.315,.345,.084,.138,ochre,'metal')
              G.cone(t,y+.152,-1.315,.513,.488,.213,hues[(j+5)%6],'cloth')
              E(t,y-.077,-1.321,.155,.188,.08,peach,'lamp')
            }else{
              for(let i=0;i<2;i++){
                const y=.566+i*.438
                B(t,y,-1.339,.673,.058,.101,0x96643e,'wood')
                for(const side of sides){
                  C(t+side*.121,y+.133,-1.375,.18,.217,.132,hues[(j+4+side)%6])
                  C(t+side*.121,y+.256,-1.375,.182,.043,.136,pale)
                }
              }
            }
          }
          if(label==='CONTAINER  8')S(-2.641,1.643,-1.208,.429,.457,'08',ink,pale)
        }
      }
      P()
    }
    H(0,.06,0,8.5,4.64)
    if(top){
      B(0,2.737,-1.789,6.053,.161,1.081,steel,'metal')
      B(0,3.775,-2.292,6.031,.062,.049,steel,'metal')
      B(0,3.256,-2.292,6.031,1,.031,coal,'rail')
      for(let j=-2;j<=2;j++)B(j*1.49,3.258,-2.306,.05,1.081,.058,steel,'metal')
    }
    P()
  })
  world.lights.push([x+sin(angle)*3,2.45,z-cos(angle)*3,1.82])
}
const line=-5828.85
container(2077.85,line,0x21767b,'CONTAINER  8',red)
container(2092.72,line,ochre,'Auntie Olive’s Attic',blue)
container(2098.81,line,red,'Ronnie’s Stuff',jade)
container(2104.9,line,plum,'Fantayzia Designs',0)
container(2121,-5837,blue,'Totally Vegan',ochre,-PI/2)
container(2059.95,-5837,red,'The Green Unicorn',0,PI/2)

const gate=2085.286
model(gate,line,11,lod=>{
  for(const k of sides){
    B(0,4.544,k*1.163,8.94,.135,.141,coal,'metal')
    B(0,5.617,k*1.163,8.94,.126,.132,coal,'metal')
    B(k*4.267,5.071,0,.134,1.13,2.43,coal,'metal')
    B(0,5.029,k*1.21,8.302,1.15,.09,k<0?ink:coal,'metal')
    if(lod<2){
      S(0,5.036,k*1.263,7.641,.865,k<0?'C O V E N T R Y   /   C V 1':'F a r G o    V I L L A G E',k<0?ink:coal,pale,k>0?PI:0)
      for(let j=-1;j<=1;j++){
        B(j*3,5.742,k*1.48,.081,.077,.577,steel,'metal')
        B(j*3,5.646,k*1.724,.624,.112,.197,coal,'metal')
        B(j*3,5.563,k*1.724,.594,.048,.153,peach,'lamp')
      }
    }
  }
  for(let i=-4;i<=4;i++)B(i,4.517,0,.142,.164,2.414,coal,'metal')
  B(0,4.674,0,8.814,.12,2.331,0x414045,'metal')
  if(lod<2)for(let j=-3;j<=3;j++)B(j,4.421,0,.58,.04,.062,peach,'lamp')
})
// Joined strands. Splitting the quadratic at each socket keeps the actual
// attachment bolts aligned to the wire even where the endpoints differ.
function festoon(x,z,endX,endZ,height,finalHeight){
  const d=hypot(endX-x,endZ-z)
  model(x,z,d+2,lod=>{
    if(lod===2)return
    const n=20, f=t=>height+(finalHeight-height)*t-4.63*t*(1-t)
    for(let i=0;i<n;i++){
      const a=f(i/n),b=f((i+1)/n),dx=d/n
      B((i+.5)*dx,(a+b)/2,0,hypot(dx,b-a)+.015,.033,.029,coal,'metal',0,0,atan2(b-a,dx))
      if(!lod&&i>0)C(i*dx,a-.069,0,.054,.143,.054,coal)
      if(i>0)E(i*dx,a-.18,0,.105,.129,.105,0xffc77f,'lamp')
    }
  },atan2(endZ-z,endX-x))
}
festoon(2065.27,-5851,2077.8,line-1,6.038,5.592)
festoon(2094,-5851,2077.8,line-1,6.038,5.592)
festoon(2094,-5851,2095.35,line-1,6.038,5.592)
festoon(2122.71,-5851,2095.35,line-1,6.038,5.592)
festoon(2122.71,-5851,2120.2,-5837,6.038,5.416)

// An original, geometric elephant and castle. The industrial gable is a
// little over 40 metres from the kitchen. Paint each stencil as its own
// layer and fade small marks at distance to keep the silhouette stable.
model(2084,-5804.97,17,lod=>{
  const dark=0x122935,gold=0xf4ae32,sun=0xff6442,yellow=0xffdc84,aqua=0x45b4b5
  function stencil(depth,color,points) {
    const pts=points.map(([x,y])=>[x,y,-.072-depth*.011])
    for(let j=2;j<pts.length;j++){
      const a=pts[0],b=pts[j-1],c=pts[j]
      if((b[0]-a[0])*(c[1]-a[1])>(b[1]-a[1])*(c[0]-a[0]))G.tri(a,c,b,color,'brick')
      else G.tri(a,b,c,color,'brick')
    }
  }
  function dot(x,y,r,depth,color){
    C(x,y,-.072-depth*.011,r*2,.006,r*2,color,'brick',0,PI/2)
  }
  function stripe(x,y,w,h,depth,color,a=0){
    B(x,y,-.072-depth*.011,w,h,.006,color,'brick',0,0,a)
  }
  B(0,5.576,-.035,23.59,11.08,.055,dark,'brick')
  for(const k of sides){
    stencil(1,blue,[[0,4.96],[k*11.7,2.28],[k*11.7,.18]])
    stencil(1,jade,[[0,4.96],[k*11.69,9.73],[k*11.69,10.97]])
    stencil(1,aqua,[[0,4.96],[k*4.39,11.06],[k*8.177,11.06]])
  }
  dot(.88,5.49,5.121,2,sun)
  stripe(.7,1.018,10.9,.64,3,ink)
  // Body, folded legs, tail, ear and tusk in six screen-printed inks.
  stencil(3,gold,[[-2.95,1.88],[-3.47,3.89],[-2.94,5.34],[-1.97,6.063],
    [1.8,6.063],[3.04,5.073],[3,2.51],[1.46,2.19],[-.74,2.3]])
  stripe(-2.1,2.13,1.42,1.81,4,gold,.1)
  stripe(2.32,2.11,1.34,1.78,4,gold,-.073)
  for(let x of [-2.05,2.34]){
    stripe(x,1.32,1.41,.245,5,yellow)
    stripe(x,1.74,1.147,.176,5,plum)
  }
  stripe(-3.67,3.06,.225,2.645,4,gold,-.43)
  dot(-4.16,1.821,.285,4,gold)
  stencil(5,0xfec354,[[1.72,4.28],[2.42,5.8],[3.73,6.11],[4.92,5.36],[5.13,4.18],[4.58,3.25],[3.06,2.82]])
  stencil(6,plum,[[1.18,4.75],[1.58,5.72],[2.53,5.87],[3.77,5.16],[3.3,3.71],[2.443,3.06]])
  stencil(7,aqua,[[1.52,4.91],[1.84,5.464],[2.489,5.615],[3.374,5.039],[2.606,3.549]])
  dot(4.279,4.894,.228,7,dark)
  dot(4.359,4.977,.081,8,pale)
  const trunk=[[4.57,4.457],[4.89,3.774],[5.43,3.46],[5.976,3.596],[6.363,4.165],[6.294,4.86],[5.963,5.253]]
  for(let j=1;j<trunk.length;j++){
    const [x,y]=trunk[j-1],[u,v]=trunk[j],r=.54-j*.051
    stripe((u+x)/2,(v+y)/2,hypot(u-x,v-y)+.111,r*2,6,gold,atan2(v-y,u-x))
    dot(u,v,r,6,gold)
  }
  stencil(7,pale,[[3.774,3.61],[4.901,3.218],[5.711,3.476],[4.549,2.963],[3.846,3.11]])
  stripe(-.399,5.091,3.68,2.18,5,plum)
  stripe(-.399,4.131,3.68,.19,6,yellow)
  // Three domed towers as in the civic arms.
  for(let k=-1;k<=1;k++){
    const x=k*1.323-.4,h=k?7.52:8.343
    dot(x,h,.623,6,yellow)
    stripe(x,(5.61+h)/2,1.186,h-5.61,7,gold)
    stripe(x,h,1.334,.221,8,dark)
    stripe(x,h-.642,.217,.547,8,dark)
    stripe(x,h+.828,.105,.491,8,gold)
    dot(x,h+1.051,.116,8,yellow)
  }
  if(lod===2)return
  for(let i=-1;i<=1;i++){
    const x=-.4+i*1.11
    stripe(x,4.849,.606,.606,6,yellow,PI/4)
    stripe(x,4.849,.317,.317,7,dark,PI/4)
  }
  for(let k of sides){
    for(let j=0;j<4;j++){
      const x=k*(6.758+j*1.148),y=7.459+sin(3*j+k)
      stripe(x,y,.113,.606,5,pale);stripe(x,y,.533,.104,5,pale)
    }
    C(k*11.491,5.71,-.207,.16,11.431,.16,steel,'metal')
    for(let j=0;j<5;j++)B(k*11.491,1.16+j*2,-.2,.298,.161,.178,coal,'metal')
    B(k*9.53,5.123,-.14,2.951,3.688,.115,coal,'metal')
    for(let j=-1;j<=1;j++)for(let u=0;u<4;u++)
      B(k*9.53+j*.908,3.861+u*.84,-.204,.84,.78,.032,0x394757,'glass')
    B(k*9.53,3.314,-.29,3.213,.192,.478,0x7f7467,'stone')
  }
})
model(2104.9,-5808,34,lod=>{
  B(0,-.111,0,69,.16,6.87,0x766f68,'road')
  if(lod===2)return
  for(let j=0;j<5;j++){
    B(j*7.78-3,.009,-.224,3.36,.012,.22,0xb8a181)
    B(j*7.78-3,.007,.65,.152,.014,1.863,0xb8a181)
  }
})

// Local landmarks at waist level break up the long run of hardstanding.
function planter(x,z,width,yaw=0){
  if(!solid('yard planter',x,z,width,.728,yaw))return
  model(x,z,width+1,lod=>{
    B(0,.377,0,width,.613,.729,0x875c3b,'wood')
    B(0,.686,0,width-.08,.025,.658,0x3f3024)
    if(lod===2)return
    H(0,.064,0,width+1.211,1.813)
    for(const side of sides){
      B(side*(width*.5-.091),.375,0,.093,.691,.762,0x433f36,'metal')
      for(let j=1;j<=3;j++)B(0,.08+j*.148,.367*side,width,.014,.012,0x442c24)
    }
    const rng=G.rand(Math.round(x*138))
    for(let i=0;i<width*4;i++){
      const a=(rng()-.5)*(width-.43),b=(rng()-.5)*.384,h=.28+rng()*.718
      E(a,.727,b,.483,.382,.412,0x465b35,'leaf')
      for(const side of sides){
        E(a,.721+h*.27,b+side*.054,.159,h,.185,side>0?0x527045:0x85905c,'leaf',0,side*.329,(rng()-.5)*1.086)
        if(!lod)E(a,.805+h*.316,b+.18*side,.116,.17,.13,side>0?ochre:plum,'leaf')
      }
    }
  },yaw)
}
planter(2076.98,-5831.584,2.06,PI/2)
planter(2095.813,-5831.578,2.046,PI/2)
planter(2090.61,-5837.348,3.61)
planter(2066.13,-5838.624,2.682)
planter(2112.31,-5836.819,4.216,PI*.5)

// Close the sightline westwards at Vecqueray Street. The former school
// keeps its Victorian gable, pale render and deep green door surrounds.
const steer=atan2(16,119)
function shop(x,z,w,h,seed,name=''){
  const lot={x,z,w,d:13.14,yaw:steer,h,seed,name,type:'highstreet'}
  if(!register(lot))return
  return lot
}
const ordinary=window.building
const school=shop(2039.61,-5805.45,18.48,7.18,147,'Scholars')
for(let j=1;j<=2;j++)shop(2039.61-j*18.62*cos(steer),-5805.45-j*18.62*sin(steer),18.47,8.16+j*.49,145-j*2)
window.building=(b,lod)=>{
  if(units.has(b))return units.get(b)(lod)
  if(b!==school)return ordinary(b,lod)
  T(b.x,0,b.z,b.yaw)
  const {w,d,h}=b, brick=0x994934, stucco=0xcdbaa3, sash=0x174e41, sash2=0x38685b
  B(0,3.47,0,w,7.125,d,brick,'brick')
  B(0,1.641,0,w+.062,3.468,d+.076,stucco,'stone')
  G.roof(0,8.224,0,w+.271,2.412,d+.304,0x464044,'slate')
  B(0,3.483,-6.75,7.716,7.121,.891,brick,'brick')
  B(0,1.704,-6.758,7.77,3.428,.911,stucco,'stone')
  G.roof(0,8.648,-4.174,6.041,3.36,7.7,brick,'brick',PI/2)
  for(const s of sides){
    B(s*1.931,8.679,-4.21,5.312,.151,6.30,0x4b4644,'slate',0,0,-s*.719)
    B(s*1.931,8.693,-7.413,5.374,.214,.156,stucco,'stone',0,0,-s*.719)
    B(s*7.2,8.956,.912,.824,3.014,.782,brick,'brick')
    B(s*7.2,10.274,.912,1.052,.231,1.034,stucco,'stone')
    C(s*7.23,10.662,.912,.355,.39,.355,brick,'brick')
  }
  B(0,-.048,-7.482,w+.15,.089,2.13,0x918477,'paving')
  if(lod<2){
    for(let j=-3;j<=3;j++){
      const x=j*2.536,z=Math.abs(j)<2?-7.259:-6.668
      for(let i=0;i<2;i++){
        const y=i?5.015:1.604,door=!i&&!j
        B(x,y,z,1.818,2.863,.171,i?stucco:sash)
        B(x,y,z-.104,1.532,2.587,.091,i?0x3f5761:door?sash2:0x28383a,door?'wood':'glass')
        B(x,y,z-.175,.083,2.638,.088,sash,'wood')
        B(x,y+.465,z-.179,1.583,.074,.093,sash,'wood')
        B(x,y-1.346,z-.142,1.924,.114,.324,stucco,'stone')
        if(!lod)for(let s of sides)B(x+s*.386,y-.429,z-.19,.037,1.716,.052,sash,'wood')
      }
      B(x,3.126,z-.093,2.561,.191,.228,brick,'brick')
    }
    B(0,7.664,-7.236,4.624,.831,.084,sash)
    S(0,7.661,-7.292,4.266,.721,'Scholars',sash,pale)
    S(0,2.599,-7.476,1.341,.311,'147',sash,pale)
    for(let j=0;j<6;j++){
      const z=(j-2.5)*2.09
      for(const k of sides){
        B(k*9.293,4.879,z,.154,2.381,1.481,stucco,'stone')
        B(k*9.388,4.879,z,.065,2.136,1.268,0x536975,'glass')
        B(k*9.424,4.879,z,.115,2.145,.089,sash)
      }
    }
  }
  P()
}
})();
