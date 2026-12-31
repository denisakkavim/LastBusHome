// Six dispensers under a west-side canopy, off Lynchgate Road. See CANNON-FIT.md.
// The kiosk has a lit counter and a night hatch. It is an exterior scene.
;(()=>{
'use strict'
const A=atlas,{p,lot}=A.fit
const {box:B,cyl:C,ball:E,sign:L,shadow:S,push:T,pop:P}=G
const {PI,sin,cos,atan2,hypot}=Math
const H=PI/2,sides=[-1,1]
const red=0xc93230,blue=0x124b89,navy=0x163456,white=0xf3f2ec,ink=0x202a32,glass=0x485c63
const green=0x187457,yellow=0xf3cb43,steel=0xa3a9a8,charcoal=0x51565a
const [X,Z]=p(912,491)
const shop=lot('fuelKiosk','Tesco petrol station',912,504.4,8.82,7.46,3.61,0)
const previous=window.building
function kiosk(lod){
  const w=shop.w,d=shop.d
  B(0,1.658,0,w,3.396,d,0xa0664c,'brick')
  B(0,.122,0,w+.41,.25,d+.31,charcoal)
  B(0,3.412,-.15,w+.85,.52,d+1.2,white,'metal')
  B(0,3.598,-.15,w+.93,.119,d+1.27,red)
  B(0,3.164,-.15,w+.87,.079,d+1.23,blue)
  T(0,0,-d/2)
  B(0,1.757,-.054,7.94,2.319,.17,navy)
  B(0,1.779,-.163,7.73,2.109,.085,glass,'sash')
  B(.063,2.376,-.255,7.84,.074,.07,white,'metal')
  B(.063,.57,-.192,7.98,.116,.439,0xc7bcaa,'stone')
  for(let j=-3;j<=3;j++)B(j*1.142,1.784,-.217,.071,2.22,.097,white,'metal')
  B(-2.34,1.471,-.316,1.779,2.868,.223,steel,'metal')
  for(const i of sides){
    B(-2.34+i*.414,1.415,-.444,.772,2.639,.063,0x3f637a,'glass')
    B(-2.34+i*.084,1.311,-.506,.047,.576,.046,white,'metal')
  }
  L(-2.34,2.635,-.495,1.529,.245,'PAY IN STORE',blue,white)
  L(1.776,3.382,-.776,3.02,.257,'TESCO   /   KIOSK',white,red)
  if(lod<2){
    B(2.871,1.5,-.291,1.143,.809,.178,ink,'metal')
    B(2.871,1.459,-.386,.997,.501,.05,0x85a998,'glass')
    B(2.871,1.078,-.482,1.191,.11,.582,steel,'metal')
    L(2.871,1.893,-.393,1.147,.196,'NIGHT PAY',navy,white)
    for(let i=0;i<2;i++){
      B(.509+1.16*i,.828,-.297,.979,.056,.276,steel)
      for(let j=0;j<4;j++){
        const h=.175+.022*j
        B(.172+1.16*i+j*.212,.854+h/2,-.281,.185,h,.135,[blue,green,red,yellow][(j+i)%4])
      }
    }
    for(let u=-3;u<=3;u+=2)B(u,3.09,-.517,1.2,.083,.195,0xffefbc,'lit')
  }
  P()
  // The service side faces the roundabout. Drainpipes, compressor cabinet,
  // litter bin and a narrow poster rail soften a very long blank wall.
  T(0,0,d/2,PI)
  B(0,.284,-.032,w+.05,.455,.112,charcoal,'metal')
  B(0,3.423,-.188,w+.141,.527,.285,white,'metal')
  L(0,3.41,-.343,3.264,.302,'TESCO    /    FUEL',white,red)
  if(lod<2){
    for(const i of sides){
      C(i*4.12,1.62,-.098,.102,3.274,.102,charcoal,'metal')
      for(const y of [.823,2.13])B(i*4.12,y,-.105,.149,.052,.149,steel)
      B(1.44+i*.642,1.806,-.065,1.191,1.496,.147,navy)
      B(1.44+i*.642,1.832,-.156,1.073,1.344,.046,i<0?blue:white)
      L(1.44+i*.642,2.163,-.192,.932,.175,i<0?'Clubcard':'PAY HERE',i<0?blue:white,i<0?white:navy)
      B(1.44+i*.642,1.698,-.196,.681,.581,.023,i<0?white:green)
      B(1.44+i*.642,1.731,-.212,.649,.091,.024,i<0?red:yellow,'plain',0,0,.12)
    }
    B(-1.955,1.025,-.239,1.904,1.824,.594,0x777f7f,'metal')
    B(-1.954,1.822,-.51,1.754,.048,.183,steel,'metal')
    C(-3.167,1.61,-.119,.081,3.045,.07,steel,'metal')
    for(let k=0;k<11;k++)B(-1.948,.632+.089*k,-.544,1.563,.043,.056,charcoal,'metal')
    B(-2.421,1.71,-.557,.182,.109,.047,yellow)
  }
  P()
  for(const i of sides){
    T(i*w/2,0,0,-i*H)
    B(0,1.73,-.021,3.863,1.587,.095,navy)
    B(0,1.73,-.094,3.627,1.417,.087,0x647986,'glass')
    B(0,1.73,-.164,.052,1.49,.068,steel)
    B(0,2.14,-.16,3.76,.072,.08,steel)
    B(0,.861,-.112,4.162,.121,.317,0xd9bf9d,'stone')
    P()
  }
  if(!lod)S(0,.109,0,w+2,d+2.4)
}
window.building=(o,lod)=>{
  if(o!==shop)return previous(o,lod)
  T(o.x,0,o.z,o.yaw);kiosk(lod);P()
}
function hose(x,y,X,Y,z){
  B((x+X)/2,(y+Y)/2,z,hypot(X-x,Y-y)+.017,.031,.036,ink,'plain',0,0,atan2(Y-y,X-x))
}
function pump(x,z,n,lod){
  T(x,0,z)
  B(0,.745,0,.694,1.411,1.328,blue,'metal')
  B(0,1.573,0,.722,.758,1.307,white,'metal')
  B(0,2.033,0,.797,.201,1.435,red)
  for(const side of sides){
    T(0,0,0,side*H)
    B(0,1.624,-.381,.96,.46,.061,ink)
    if(lod<2){
      B(-.185,1.629,-.425,.456,.255,.043,0xb7cc9d,'lit')
      B(.259,1.623,-.42,.251,.321,.028,steel)
      L(0,.75,-.354,.94,.246,'Pay at Pump',blue,white)
      for(let i=0;i<3;i++){
        const u=(i-1)*.272
        B(u,1.255,-.389,.23,.1,.077,[ink,green,red][i])
      }
      if(!lod){
        for(let i=0;i<3;i++)B(.257,1.541+i*.057,-.449,.142,.027,.041,ink)
        for(let j=0;j<2;j++){
          const flip=j?-1:1
          T(flip*.37,0,0)
          const points=[[.071,1.02],[.112,.706],[.109,.433],[.045,.309],[-.07,.278],[-.121,.352],[-.142,.63],[-.102,1.112]]
          for(let k=1;k<points.length;k++)hose(...points[k-1],...points[k],-.416)
          B(-.098,1.052,-.465,.064,.217,.068,j?green:ink,'plain',0,0,-.285)
          B(-.12,1.162,-.466,.091,.091,.067,steel)
          P()
        }
      }
    }
    P()
  }
  T(0,0,0,z<0?0:PI)
  L(0,1.614,-.67,.369,.414,String(n),white,blue)
  P();P()
}
function board(lod){
  T(-17.6,0,-3.7,H-.37)
  B(0,2.575,0,2.704,5.067,.469,navy)
  for(const side of sides){
    T(0,0,0,side<0?0:PI)
    B(0,4.493,-.261,2.726,1.372,.122,white,'lit')
    L(0,4.627,-.337,2.397,.574,'TESCO',white,red)
    for(let j=-2;j<=2;j++)B(j*.453,4.132,-.349,.338,.055,.056,blue,'plain',0,0,.067)
    for(let i=0;i<2;i++){
      const y=2.17+i*.842
      B(0,y,-.284,2.502,.772,.104,i?green:ink)
      L(-.609,y,-.357,1.09,.274,i?'Unleaded':'Diesel',i?green:ink,white)
      L(.557,y,-.354,1.121,.493,i?'127.9':'132.9',ink,0xf8f1c4)
    }
    if(lod<2)L(0,.987,-.263,2.207,.298,'Clubcard',navy,white)
    P()
  }
  P()
}
function court(lod){
  // The western apron and the long straight drive across the pumps share
  // a low slab, leaving both the public pavement and the bus path clear.
  B(0,-.026,1.4,36.93,.111,50.313,0x636767,'road')
  B(0,.045,0,28.12,.045,18.671,0xaaa9a0,'paving')
  B(.1,-.017,-25.871,26.898,.077,6.59,0x66696b,'road')
  B(-.067,.024,27.809,24.556,.012,4.356,0x656467,'road')
  B(0,4.979,0,27.921,.418,13.579,white,'metal')
  B(0,5.258,0,27.976,.22,13.617,red)
  B(0,4.778,0,27.996,.074,13.685,blue)
  for(let f=0;f<4;f++){
    T(0,0,0,H*f)
    const z=f%2?-14.009:-6.868
    B(0,4.999,z,f%2?4.21:5.68,.431,.089,white,'lit')
    L(0,5.021,z-.062,3.27,.357,'TESCO',white,red)
    P()
  }
  let n=0
  for(const x of [-8.62,0,8.62]){
    B(x,.097,0,1.19,.175,10.362,0xa5a49d,'stone')
    B(x,2.47,0,.488,4.793,.488,blue,'metal')
    for(const s of sides){
      C(x,.108,5.147*s,1.19,.17,1.19,0xa5a49d,'stone')
      C(x,.601,4.62*s,.126,1.182,.126,red,'metal')
      C(x,.8,4.62*s,.144,.24,.144,white)
      if(lod<2){
        B(x,4.698,4.07*s,1.727,.102,.797,0xfff0d0,'lit')
        T(x,0,0,s<0?0:PI);L(0,3.57,-.262,.466,.46,'24h',blue,white);P()
      }
      pump(x,s*3.31,++n,lod)
    }
  }
  for(const x of [-13.19,-4.27,4.27,13.19]){
    B(x,.074,-13.15,.146,.024,2.53,white)
    for(const i of sides)B(x+i*.322,.071,-12.086,.133,.048,.972,white,'plain',-i*.769)
    if(!lod){
      for(const s of sides){
        B(x+s*1.73,.086,0,.061,.028,9.62,white)
        B(x,.036,10.477+s*.14,3.92,.023,.049,ink)
      }
    }
  }
  // Concrete apron around the kiosk. Leave the pump lanes and the
  // crossover to the north unobstructed for a car with a wide turning arc.
  B(0,.023,19.21,12.27,.142,10.14,0xacafa7,'paving')
  if(lod<2){
    for(const side of sides){
      B(side*6.13,.091,19.2,.201,.119,10.18,0xd0ccbb,'stone')
      B(0,.091,19.2+5.01*side,12.28,.119,.163,0xd0ccbb,'stone')
      B(side*12.72,.042,-18.7,.079,.027,7.454,white)
      for(let i=0;i<7;i++){
        const x=side*(7.453+i*.768)
        B(x,.046,23.147,.074,.033,1.677,yellow,'plain',side*.685)
      }
      for(const x of [-8.62,0,8.62])B(x,.09,side*5.77,1.388,.026,.105,yellow)
    }
    B(0,.04,-9.86,27.144,.02,.271,charcoal)
    if(!lod)for(let i=-45;i<=45;i++)B(i*.294,.054,-9.86,.037,.021,.272,steel)
    for(const x of [-10.252,10.252]){
      B(x,.049,19.148,.681,.054,.698,ink)
      for(let j=-3;j<=3;j++)B(x+.089*j,.087,19.148,.041,.03,.61,steel)
    }
  }
  // Autumn shrub beds sit beyond the south kerb of the court.
  {
    const random=G.rand(20181021)
    for(let i=0;i<28;i++){
      const u=i*.757-10.161,v=31.047+.851*random(),h=.576+.567*random()
      E(u,h*.26,v,1.62,h,1.71,i%6?0x405632:0x855532,'leaf',i*2.132)
      if(!lod)E(u+.202,h*.475,v+.217,1.061,h*.737,1.082,0x687937,'leaf',i*.718)
    }
  }
  board(lod)
  if(lod<2){
    S(0,.111,0,28.62,14.97)
    for(const x of [-8.62,0,8.62])S(x,.128,0,3.448,11.766)
  }
}
const before=A.northGrounds
A.petrol={shop,x:X,z:Z}
A.northGrounds=()=>{
  before?.()
  const fit=(u,v,w,d)=>world.addBlock(X+u,Z+v,w,d,0)
  for(const x of [-8.62,0,8.62]){
    fit(x,0,.488,.488)
    for(const s of sides){
      fit(x,s*3.31,.896,1.42)
      fit(x,s*4.62,.139,.139)
    }
  }
  world.addBlock(X-17.6,Z-3.7,2.704,.49,H-.37)
  fit(1.954,shop.z-Z+3.981,1.92,.582)
  fit(0,31.462,21.291,1.061)
  for(const x of [-8.62,0,8.62])world.lights.push([X+x,4.6,Z,1.66])
  world.feature(X,Z,36,lod=>{T(X,0,Z);court(lod);P()})
}
})()
