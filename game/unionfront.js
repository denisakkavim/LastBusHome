// Union South, University of Warwick. Distances in metres. In the Atrium
// door frame +x runs north, +z towards Whitefields. The older hall behind
// is on the campus diagonal. Its north-east wall carries the Duck stair.
;(()=>{
'use strict'
const {su}=atlas.piazzaPlan, south=atlas.buildings.find(b=>b.type==='unionWing')
south.solid=false // three intersecting wings and two raised public approaches
su.solid=false // the west end is set back to clear the ramp
const {sin,cos,PI}=Math
const shift=(b,x,z,a=0)=>({
  x:b.x+cos(b.yaw)*x-sin(b.yaw)*z,z:b.z+sin(b.yaw)*x+cos(b.yaw)*z,yaw:b.yaw+a
})
const [x,z]=atlas.fit.p(588.8+601.5*.64/3,880+601.5*.64/3)
const main={x,z,yaw:-PI/2}, copper=shift(main,3.8,0)
const duck=shift(south,22.3,-1,PI/2)
const hq=shift(su,-20,-12.42),grocery=shift(su,-11.39,-12.21)
const U=atlas.union={main,copper,duck,hq,grocery,shift,south}
U.tea=shift(main,-12.491,-4.75)
U.tables=[-9.33,-14.18,-17.38]
const pathPoint=(b,x,z)=>{const p=shift(b,x,z);return atlas.fit.inv(p.x,p.z)}
const front=(x,z)=>pathPoint(main,x,z)
const crossing=[588.8+574*.64/3,880+508*.64/3]
const ring=[588.8+470*.64/3,880+647*.64/3]
atlas.fit.path('Union steps',[ring,front(0,-13),front(0,-3.5),front(3.8,-3.5),front(7.5,-3.5)],3.6)
atlas.fit.path('Atrium ramp',[front(7.5,-3.5),front(15.7,-3.5),front(17.3,-7.6),crossing],2.1)
atlas.fit.path('Curiositea',[front(0,-13),front(-7.39,-13),front(-7.39,-7.56),front(-12.491,-7.56)],2.27)
atlas.fit.path('Whitefields steps',[[759,986],pathPoint(duck,0,-12),pathPoint(duck,0,-2)],3.7)

const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L,tri,shadow}=G
const {atan2,hypot,ceil}=Math
const charcoal=0x283139,steel=0x42484b,chrome=0xa8acab,glass=0x435761,
      cream=0xe4dece,ivory=0xf4f0e4,paper=0xfff9eb,stone=0xb4aa97,rust=0x843c2f,
      warm=0xffce86,dark=0x182225,teal=0x357f74,bronze=0x8a5037
const sides=[-1,1]
function bar(x,y,z,X,Y,Z,h,d,c,mat='metal'){
  const l=hypot(X-x,Z-z)
  B((x+X)/2,(y+Y)/2,(z+Z)/2,hypot(l,Y-y)+.009,h,d,c,mat,atan2(Z-z,X-x),0,atan2(Y-y,l))
}
function rail(x,y,z,X,Y,Z,c,lod){
  const n=ceil(hypot(X-x,Z-z)/1.68)
  for(let i=0;i<=n;i++){
    const a=i/n
    B(x+(X-x)*a,y+.545+(Y-y)*a,z+(Z-z)*a,.069,1.09,.069,c,'metal')
  }
  for(const dy of lod?[1.09]:[.15,.59,1.09])bar(x,y+dy,z,X,Y+dy,Z,.052,.065,c)
}
function steps(x,w,start,d,h,count,trim,lod){
  const rise=(h-.05)/count, tread=d/count
  for(let i=0;i<count;i++){
    const y=.05+rise*(i+1),z=start+tread*i
    B(x,y*.5-.025,z+tread/2,w,y+.05,tread+.001,i%3?0xc4bdab:0xbfb7a9,'stone')
    if(!lod)B(x,y-.021,z+.012,w+.006,.044,.047,i===0||i===count-1?ivory:0x70695e,'metal')
  }
  for(const side of sides){
    const u=x+side*(w/2-.07)
    rail(u,.05,start,u,h,start+d,trim,lod)
    bar(u,.081,start,u,h+.031,start+d,.148,.154,trim)
  }
}
// Volumes in the old diagonal block. A standing seam lantern runs down
// the Atrium. The pale end walls and clay roofs survive on the returns.
function rear(lod){
  T(south.x,0,south.z,south.yaw)
  B(0,4.3,3,42,8.6,36,cream,'stone')
  B(0,1.11,3,42.08,2.22,36.09,0x984e40,'brick')
  B(0,8.57,3,42.38,.253,36.41,steel,'metal')
  for(const s of sides){
    G.roof(s*12.75,10.3,3,36.62,3.34,16.69,s<0?0x594c46:0x685951,'slate',PI/2)
    B(s*4.56,10,2,.27,3.85,33.71,steel,'metal')
  }
  B(0,11.16,2,9.24,.31,34.12,chrome,'metal')
  G.roof(0,12.04,2,34.42,1.53,9.23,0x71868b,'glass',PI/2)
  for(let j=-5;j<=5;j++)for(const s of sides)
    B(s*2.32,12.07,2+3.41*j,4.88,.18,.115,steel,'metal',0,0,-s*.323)
  // The two rendered wings meet the existing diagonal. Continue those
  // bands across the flank that faces the path from Rootes.
  for(const side of [2,3]){
    const w=side===2?42:36
    T(side===2?0:-21,0,side===2?21:3,side*PI/2)
    B(0,5.81,-.041,w-.83,2.36,.143,glass,'darkglass')
    B(0,4.64,-.219,w-.31,.21,.39,stone,'stone')
    if(lod<2)for(let i=-5;i<=5;i++){
      let u=i*(w-.8)/11
      B(u,5.87,-.189,.119,2.46,.14,steel,'metal')
      B(u+.81,5.87,-.164,.072,2.42,.11,steel,'metal')
      B(u-.81,5.87,-.164,.072,2.42,.11,steel,'metal')
      if(!lod&&i%3===0){
        B(u+.422,5.87,-.118,.717,2.11,.04,0xcea067,'glass')
        B(u+.422,6.49,-.173,.808,.11,.114,steel,'metal')
      }
      if(i%2===0)B(u-.98,4.24,-.34,.173,8.37,.148,chrome,'metal')
    }
    B(0,6.51,-.216,w-.82,.085,.064,steel,'metal')
    P()
  }
  P()
}
// Original entrance volume. The tall blockwork shaft, four dark grilles,
// asymmetrical slate roof and two-line identification panel are visible
// before the low doors come into view.
function atrium(lod){
  B(1.75,3.905,9.75,11.5,7.81,18.5,cream,'stone')
  B(1.75,.63,5.74,11.53,1.26,10.52,rust,'brick')
  B(3.92,9.61,6.87,6.28,8.14,5.36,0xd8d4c6,'stone')
  B(3.92,13.77,6.87,6.42,.21,5.52,stone,'metal')
  for(let j=-1.5;j<=1.5;j++){
    const u=3.92+.669*j
    B(u,12.31,4.17,.322,1.81,.103,0x4f5556,'metal')
    if(!lod)for(let i=0;i<8;i++)B(u,11.54+i*.214,4.096,.35,.04,.083,0xa8a394,'metal')
  }
  tri([-3.99,7.806,.497],[7.5,11.06,.497],[7.5,7.806,.497],cream,'stone')
  B(7.445,9.365,7.2,.11,3.31,13.38,cream,'stone')
  B(1.75,9.473,7.83,12.33,.247,15.21,0x584b43,'slate',0,0,.276)
  bar(-4.18,7.852,.179,7.69,11.22,.179,.14,.172,stone)
  B(6.953,5.59,.178,.112,11.06,.128,steel,'metal')
  // Warmer side wall tying the concrete entrance and the tea room together.
  B(-2.86,2.639,.31,2.26,5.28,2.82,0xd5cfc0,'stone')
  B(-2.86,5.312,.31,2.34,.122,3.08,stone,'metal')
  B(-2.86,2.312,-1.148,1.52,2.17,.154,cream,'metal')
  B(-2.86,2.63,-1.232,1.17,.141,.042,chrome,'metal')
  for(const i of [0,1]){
    const u=i?3.8:0
    B(u,3.131,.374,3.49,3.18,.368,steel,'metal')
    B(u,3.029,.149,3.33,2.99,.146,0x39515b,'darkglass')
    B(u,4.49,-.033,3.58,.469,.294,0x3a3940,'metal')
    if(lod===2)continue
    L(u,4.48,-.191,3.29,.37,i?'THE COPPER ROOMS':'SU    /    ATRIUM',i?0x75392b:0x414147,paper)
    for(let j=-1.5;j<=1.5;j++){
      const p=u+j*.819
      B(p+(.414),2.98,.041,.068,2.84,.123,steel,'metal')
      B(p,2.69,.014,.814,.09,.082,ivory,'metal')
      B(p,1.699,.001,.819,.219,.09,chrome,'metal')
      if(!lod){
        for(let n=-1;n<=1;n++)B(p+n*.221,2.963,-.029,.13,.082,.017,ivory)
        B(p,3.29,.036,.7,.34,.033,j===.5?0x76847c:0x485c65,'glass')
      }
    }
    if(!lod)for(const s of sides)C(u+s*.128,2.589,-.085,.043,.74,.043,chrome,'metal')
  }
  B(1.82,4.82,.02,7.44,.18,1.15,0xbdb9aa,'metal')
  B(1.82,4.728,-.421,7.21,.046,.09,warm,'lamp')
  // The period sign uses a stout U with a completely rounded base.
  const navy=0x33343c
  B(3.14,7.099,.384,5.96,3.919,.284,navy,'metal')
  L(3.14,8.212,.218,5.12,.917,'warwick',navy,paper)
  // Rounded returns cut as flat faces. Building the bends out of separate
  // rectangular blocks left a conspicuous row of teeth around the U.
  function stroke(x,y,w,h){
    const a=[x,y,.164],b=[x+w,y,.164],c=[x+w,y+h,.164],d=[x,y+h,.164]
    tri(a,d,b,paper,'plain')
    tri(b,d,c,paper,'plain')
  }
  function bend(x,y,r,R,start){
    const n=lod?8:20
    const pt=(j,l)=>[x+l*cos(start+PI*j/n),y+l*sin(start+PI*j/n),.164]
    for(let i=0;i<n;i++){
      tri(pt(i,r),pt(i+1,R),pt(i,R),paper,'plain')
      tri(pt(i,r),pt(i+1,r),pt(i+1,R),paper,'plain')
    }
  }
  bend(2.034,6.661,.276,1.041,PI)
  stroke(.993,6.661,.765,.963)
  stroke(2.31,6.661,.765,.963)
  stroke(3.32,7.064,1.425,.56)
  bend(4.745,7.004,.06,.62,-PI/2)
  stroke(3.922,6.384,.823,.56)
  bend(3.922,6.324,.06,.62,PI/2)
  stroke(3.922,5.704,1.443,.56)
  if(lod===0){
    for(let k=0;k<2;k++){
      const u=6.462-k*.732,c=k?0x9b4439:0x4b285c
      B(u,3.189,.255,.688,1.45,.319,steel,'metal')
      L(u,3.432,.068,.661,.67,k?'POP!':'SKOOL',c,k?paper:warm)
      L(u,2.943,.063,.661,.263,k?'WEDNESDAY':'FRIDAY',c,paper)
      L(u,2.711,.063,.661,.20,'10PM   /   £4',dark,paper)
    }
    for(let u of [-.84,4.75])E(u,4.98,.32,.276,.276,.292,paper,'lamp')
  }
}
function approach(lod){
  const stepsTop=1.55
  B(2.75,.714,-2.75,9.5,1.43,6.5,0xcbc4b5,'stone')
  B(2.75,1.49,-2.75,9.52,.119,6.51,0xb7ac9b,'paving')
  steps(2.75,9.5,-9,3,stepsTop,10,ivory,lod)
  rail(-1.93,stepsTop,-6,-1.93,stepsTop,.5,ivory,lod)
  rail(7.43,stepsTop,-1,7.43,stepsTop,.5,ivory,lod)
  // Ramp with a solid brick return and continuous white-painted rail.
  const dx=8.7,run=hypot(dx,1.5)
  B(11.85,.696,-3.5,run,.203,5,0xb3a99a,'paving',0,0,-atan2(1.5,dx))
  for(const s of sides){
    const edge=-3.5+s*2.43
    rail(7.5,1.55,edge,16.2,.05,edge,ivory,lod)
    bar(7.5,1.498,edge,16.2,-.002,edge,.191,.185,ivory,'stone')
    tri([7.5,-.075,edge],[7.5,1.447,edge],[16.15,-.075,edge],rust,'brick')
    tri([7.5,1.447,edge],[7.5,-.075,edge],[16.15,-.075,edge],rust,'brick')
  }
  if(lod===0)for(const u of [1.07,4.91]){
    B(u,1.558,-.096,1.78,.022,.895,charcoal,'cloth')
    B(u,1.57,-.322,1.74,.015,.049,chrome,'metal')
  }
}
// Curiositea on the aggregate paving. The upstairs canopy carries over
// the balcony, the dark columns continuing right down to the chairs.
function tea(lod){
  B(-15.5,4.172,8.47,25,8.344,19.06,0x423e36,'brick')
  B(-14.43,5.922,-2.242,23.652,4.573,2.124,charcoal,'metal')
  B(-14.56,2.029,-1.325,23.92,4.091,.617,0x17413e,'wood')
  B(-26.739,4.194,-2.192,2.616,8.373,2.532,0x5a4035,'wood')
  B(-14.17,.172,-2.365,23.124,.312,2.374,0x704e37,'wood')
  B(-14.27,.352,-2.447,23.155,.062,2.202,0xb28d6f,'wood')
  B(-14.212,3.426,-2.354,23.191,.169,2.392,charcoal,'metal')
  B(-14.16,2.606,-3.436,23.15,.049,.11,steel,'metal')
  B(-14.16,1.345,-3.426,23.118,.021,.01,0xa5bcae,'plain')
  B(-3.046,1.842,-2.496,.475,3.554,2.328,steel,'metal')
  B(-15.5,8.47,7.4,25.19,.343,21.38,steel,'metal')
  B(-14.16,3.734,-5.06,23.23,.321,3.79,charcoal,'metal')
  B(-14.16,3.562,-5.06,23.14,.046,3.67,0x996e4a,'wood')
  B(-14.16,3.937,-5.11,23.21,.115,3.66,0x906e5a,'wood')
  B(-14.16,3.941,-6.983,23.3,.255,.14,steel,'metal')
  B(-14.16,5.117,-6.985,23.26,.092,.107,steel,'metal')
  // The timber soffit falls towards the south corner.
  T(-14.71,8.58,-4.22,0,.071,.053)
  B(0,0,0,24.96,.321,8.38,steel,'metal')
  B(0,-.173,0,24.81,.054,8.27,0x85644b,'wood')
  B(0,.05,-4.227,25.044,.37,.139,0x414446,'metal')
  B(0,.238,-4.217,25.055,.041,.158,chrome,'metal')
  if(!lod)for(let j=-5;j<=5;j++){
    B(j*2.116,-.209,0,.027,.04,8.325,charcoal,'metal')
    for(const s of sides)C(j*2.116+.738,-.229,-1.11+1.54*s,.167,.045,.167,paper,'lamp')
  }
  P()
  for(const x of [-3.9,-10.6,-17.4,-24.3]){
    const h=8.61+.053*(x+14.71)
    C(x,h/2,-6.3,.284,h,.284,0x343f42,'metal')
    C(x,.272,-6.3,.357,.552,.357,steel,'metal')
    if(!lod){
      C(x,3.477,-6.3,.54,.143,.54,steel,'metal')
      C(x,h-.168,-6.3,.401,.163,.401,chrome,'metal')
      B(x,3.498,-5,.178,.116,3.667,steel,'metal')
    }
  }
  // The dark corner glass continues round the short return.
  for(const s of sides){
    let u=-14.14+s*11.53
    B(u,4.546,-5.097,.061,1.053,3.751,0x536364,'darkglass')
    B(u,5.108,-5.103,.086,.087,3.826,steel,'metal')
    B(u,2.156,-3.178,.103,4.128,.656,bronze,'metal')
  }
  for(let i=0;i<14;i++){
    const u=-25.713+1.651*i+.822
    B(u,2.99,-3.414,1.614,.713,.085,i%4===0?0x497269:0x305452,'darkglass')
    if(lod===2)B(u,1.478,-3.404,1.618,2.251,.092,0x447069,'darkglass')
    else{
      B(u,1.473,-1.71,1.643,2.192,.143,i%5===0?0x7f7561:0x55746a,'glass')
      if(i<7||i>8)windowBay(u,i,lod)
    }
    B(u,5.911,-3.411,1.636,4.038,.081,i%3===0?0x5c655e:0x414d4e,i%4===0?'glass':'darkglass')
    if(i===3||i===4||i===9||i===10||lod)B(u,4.533,-6.992,1.604,1.083,.024,0x405453,'darkglass')
    else B(u,4.192,-6.992,1.604,.334,.026,0x374948,'darkglass')
    B(u+.823,4.568,-7.04,.067,1.09,.125,charcoal,'metal')
    if(i%2===0)B(u+.823,4.534,-7.103,.163,.952,.078,0x996550,'wood')
    B(u+.829,1.772,-3.487,.063,3.517,.101,charcoal,'metal')
    B(u+.829,5.948,-3.492,.071,4.048,.092,charcoal,'metal')
    B(u,3.369,-6.204,.832,.048,.136,warm,'lamp')
    if(lod)continue
    // Frosted bands, with the overlapping lozenge motif above the bar.
    for(let j=-1;j<=1;j++){
      const a=u+j*.531
      for(const k of sides){
        bar(a-.257,5.518,-3.526,a,5.518+k*.301,-3.526,.043,.019,0xe9e9dc,'plain')
        bar(a+.257,5.518,-3.526,a,5.518+k*.301,-3.526,.043,.019,0xe9e9dc,'plain')
        B(a+.102*k,1.472,-3.465,.106,.113,.018,0xa5bcae)
      }
    }
  }
  // Brushed timber at the door, slender pulls, the original lower-case
  // bar treatment suspended behind the lip of the soffit.
  B(-12.491,1.61,-3.524,3.182,3.208,.197,0x693a29,'wood')
  for(const s of sides){
    B(-12.491+.757*s,1.739,-3.629,1.271,2.361,.083,0x517069,'darkglass')
    for(const f of [.628,1.313,2.417])B(-12.491+.757*s,f,-3.705,1.378,.091,.073,0x693c27,'wood')
    B(-12.491+.757*s,.238,-3.676,1.436,.201,.089,0x957443,'metal')
    B(-12.491+.157*s,1.439,-3.723,.053,.898,.068,chrome,'metal')
  }
  B(-7.188,3.035,-3.621,5.218,.726,.23,0x356f68,'metal')
  L(-7.188,3.028,-3.767,4.932,.554,'C U R I O S I T E A',0x356f68,cream)
  B(-14.092,6.774,-6.526,6.339,.939,.132,charcoal,'metal')
  L(-14.092,6.78,-6.622,6.181,.852,'terrace bar',charcoal,ivory)
  for(const s of sides)B(-14.092+s*2.53,7.63,-6.518,.044,.99,.06,steel,'metal')
  for(let i=0;i<2;i++){
    const u=-19.115+i*9.906
    L(u,4.566,-7.144,2.608,.442,'terrace bar',0x364449,0x738386)
  }
  if(lod<2){
    // The side wall is mainly seen on the walk up from the accommodation.
    B(-28.1,5.85,7.424,.22,2.62,19.56,0x4a5c5e,'darkglass')
    for(let i=-4;i<=4;i++){
      B(-28.231,5.777,7.424+i*2.139,.123,2.696,.143,steel,'metal')
      B(-28.12,2.173,7.424+i*2.139,.271,4.413,.359,cream,'stone')
    }
    B(-28.225,4.476,7.424,.48,.271,21.44,cream,'stone')
    B(-28.24,7.155,7.424,.49,.266,21.38,cream,'stone')
    for(let i=0;i<5;i++){
      const u=-22.65+i*3.82
      B(u,4.929,-5.56,1.363,.088,.674,bronze,'wood')
      for(const s of sides)B(u+s*.421,4.466,-5.56,.131,.932,.481,steel,'metal')
      if(!lod)for(const k of sides){
        B(u+.937*k,4.626,-5.514,.422,.112,.514,bronze,'wood')
        B(u+1.11*k,4.821,-5.514,.119,.681,.541,bronze,'wood')
        B(u+.951*k,4.291,-5.514,.076,.596,.082,steel,'metal')
      }
      for(let j=0;j<3;j++){
        C(u+(j-1)*.377,5.103,-5.588,.082,.267,.082,j===1?0x304f39:0xb89263,'glass')
        C(u+(j-1)*.377,5.254,-5.588,.052,.101,.052,0x284732,'glass')
      }
    }
    if(!lod){
      T(-14.912,.058,-5.051,-.27)
      for(const s of sides)B(0,.63,s*.166,.749,1.203,.052,0x533620,'wood',0,-s*.239)
      T(0,.67,-.206,0,.239)
      B(0,0,0,.673,.942,.068,0x233c38)
      L(0,.271,-.061,.611,.219,'TEA',0x233c38,paper)
      L(0,.024,-.061,.621,.143,'OF THE WEEK',0x233c38,warm)
      L(0,-.231,-.061,.613,.198,'CHAI',0x233c38,paper)
      P();P()
    }
    for(const u of U.tables)teaTable(u,lod)
    for(const u of [-23,-19.26]){
      B(u,.52,-5.001,1.133,.96,.768,0x714e3c,'wood')
      B(u,.965,-5.001,1.192,.113,.827,0x976b46,'wood')
      for(let j=0;j<3;j++)E(u+.28*(j-1),1.122+.141*cos(j),-5.011,.549,.776,.64,j===1?0x4f733e:0x365531,'leaf')
    }
  }
}
function teaTable(u,lod){
  T(u,.058,-10,0)
  const green=0x3baba0
  C(0,.741,0,.82,.066,.82,0x736453,'wood')
  C(0,.357,0,.084,.734,.084,steel,'metal')
  C(0,.04,0,.513,.057,.513,steel,'metal')
  for(const s of sides){
    B(0,.414,s*.75,.48,.064,.511,green,'metal')
    B(0,.723,s*.982,.447,.292,.05,green,'metal',0,.094*s)
    for(const k of sides){
      B(k*.204,.434,s*.971,.043,.842,.049,green,'metal',0,.061*s)
      B(k*.203,.212,s*.552,.047,.416,.049,green,'metal',0,-.093*s)
      if(lod)continue
      B(k*.212,.622,s*.771,.057,.051,.436,green,'metal')
      B(k*.211,.532,s*.584,.051,.233,.044,green,'metal')
    }
    if(!lod&&u===U.tables[1]){
      C(.117*s,.846,-.125*s,.111,.169,.111,cream,'plain')
      C(.117*s,.931,-.125*s,.123,.026,.123,0xd9d7cb,'plain')
    }
  }
  P()
}
// Set the café window displays well behind the mullions. Retain the
// continuous frosted line and reflected transom across the open view.
function windowBay(u,i,lod){
  const tea=0x4d7d70
  if(i===3||i===9||i===12){
    B(u,1.612,-2.114,1.134,1.584,.126,0x795230,'wood')
    B(u,1.612,-2.192,1.031,1.455,.039,0x1a3734,'cloth')
    if(!lod){
      L(u,1.999,-2.214,.872,.236,['BLENDS','CAKE','HOT'][i%7%3],0x1a3734,paper)
      for(let j=0;j<5;j++)B(u-.054+j*.009,1.767-j*.115,-2.221,.571+.121*sin(u*27+j),.036,.014,cream)
      L(u,1.074,-2.217,.794,.211,'TO GO',0x1a3734,warm)
    }
  }else if(i%4===2){
    B(u,1.322,-1.953,1.471,1.774,.219,0x382323,'wood')
    for(let k=0;k<3;k++){
      const y=.611+.486*k
      B(u,y,-2.084,1.473,.111,.34,0x764b2f,'wood')
      if(!lod)for(let j=-2;j<=2;j++){
        const x=u+j*.262
        C(x,y+.237,-2.169,.214,.341,.214,[0xb5803d,0xe2dac9,0x457e7c,0x8c4640][(k+j+6)%4],'metal')
        C(x,y+.415,-2.169,.239,.039,.24,0x52372a,'metal')
        B(x,y+.208,-2.278,.163,.087,.021,paper)
      }
    }
  }else{
    B(u,.806,-2.021,1.552,.893,.399,i%3?tea:0xb87e55,'cloth')
    B(u,.642,-2.267,1.553,.216,.421,0x6d5342,'cloth')
    if(i%2===0){
      C(u,.897,-2.669,.88,.079,.88,0xb5956a,'wood')
      C(u,.618,-2.669,.073,.558,.073,steel,'metal')
      if(!lod){
        C(u+.191,1.018,-2.665,.129,.157,.128,cream)
        C(u-.146,1.014,-2.467,.131,.155,.127,0xa68c4d)
        B(u-.32,.822,-3.09,.421,.383,.069,tea,'wood')
      }
    }else{
      B(u,1.748,-1.825,.809,.862,.071,0x805e3b,'wood')
      B(u,1.748,-1.879,.735,.793,.051,paper)
      B(u,1.84,-1.931,.612,.317,.042,i%4===3?0x985844:0x43847a,'cloth',0,0,i%2?.13:-.17)
      B(u,1.534,-1.931,.498,.065,.019,steel,'plain')
    }
  }
  if(!lod&&i%2===0){
    C(u,2.832,-2.655,.029,1.253,.029,charcoal,'metal')
    G.cone(u,2.311,-2.649,.492,.356,.492,0xaa6941,'metal')
    C(u,2.108,-2.649,.436,.074,.436,warm,'lamp')
    E(u,2.046,-2.649,.194,.221,.193,paper,'lamp')
  }
}
// Whitefields. The route that reaches this landing joins the upper pub
// directly. The other route climbs the public stair inside the Atrium.
function pub(lod){
  const plum=0x43282f,amber=0xf7af4d,parchment=0xf1dfb9,oak=0x714322,
        ale=0x855933,slate=0x414549,paint=0x2c3939
  B(4,8.18,1.08,36.17,.916,.508,0x665547,'wood')
  B(4,7.726,.89,36.35,.118,.649,steel,'metal')
  B(4,2.827,1.187,36,1.518,.306,0x905644,'brick')
  B(4,3.412,.942,36.22,.326,.657,stone,'stone')
  B(4,5.741,1.046,35.99,3.863,.592,ale,'wood')
  B(4,7.209,.649,36.12,.226,.348,oak,'wood')
  B(4,6.341,.615,36.07,.24,.337,oak,'wood')
  B(4,4.195,.641,36.12,.199,.312,oak,'wood')
  for(let k=-4;k<=6;k++){
    if(k===0)continue
    const p=k>0?3.17*k+.98:3.11*k+.11
    B(p,5.364,.638,2.681,1.851,.147,k%3?0x74543c:0x836b47,k%3?'glass':'darkglass')
    B(p,6.829,.636,2.673,.706,.147,0x6e5746,'glass')
    B(p,4.349,.475,2.799,.124,.321,stone,'stone')
    if(lod===2)continue
    for(const s of sides){
      B(p+s*.431,5.827,.497,.079,2.671,.124,paint,'metal')
      B(p+s*1.322,5.792,.509,.099,2.722,.138,paint,'metal')
      if(!lod)B(p+s*.879,5.104,.502,.026,1.248,.11,steel,'metal')
    }
    B(p,5.839,.482,2.738,.103,.127,paint,'metal')
    if(!lod){
      const side=k%2?1:-1
      bar(p+.96*side,6.252,.323,p+.96*side,5.916,.323,.041,.041,plum)
      C(p+.96*side,5.804,.309,.292,.219,.288,warm,'lamp')
      C(p+.96*side,5.956,.311,.173,.082,.173,bronze,'metal')
      for(let j=-2;j<=2;j++){
        const u=p+.293*j
        C(u,4.525,.438,.105,.221,.11,j%2?0x304233:0x975130,'glass')
        C(u,4.688,.439,.065,.111,.061,0x2f4938,'glass')
      }
    }
  }
  // The return of the balcony wraps the Whitefields-facing wall.
  B(13.12,3.256,-1.115,17.66,.317,4.713,slate,'metal')
  B(13.12,3.421,-1.115,17.71,.087,4.716,ale,'wood')
  B(13.12,7.536,-1.037,17.62,.21,4.967,paint,'metal',0,-.067)
  B(13.12,7.299,-3.548,17.79,.324,.167,slate,'metal')
  for(let i=0;i<5;i++){
    const j=4.53+i*4.286
    B(j,3.582,-3.297,.243,7.181,.246,paint,'metal')
    B(j,3.437,-3.315,.33,.506,.326,steel,'metal')
    if(!lod){
      B(j,7.017,-1.053,.192,.218,4.741,paint,'metal',0,-.046)
      B(j,6.888,-2.312,.246,.056,.496,warm,'lamp')
    }
  }
  rail(4.432,3.407,-3.324,21.727,3.407,-3.324,paint,lod)
  rail(21.727,3.407,-3.324,21.727,3.407,.66,paint,lod)
  if(lod<2){
    B(13.13,3.894,-3.333,17.193,.811,.036,paint,'rail')
    for(let i=0;i<4;i++){
      const u=6.66+i*4.213
      B(u,4.313,-1.463,1.652,.122,.673,ale,'wood')
      for(const s of sides){
        B(u+s*.573,3.883,-1.463,.109,.826,.651,paint,'metal')
        B(u,3.952,-1.472+.72*s,1.669,.12,.335,ale,'wood')
        if(!lod)for(const t of sides)
          B(u+t*.56,3.695,-1.482+.72*s,.116,.398,.232,paint,'metal')
      }
      if(!lod){
        C(u+.301,4.489,-1.46,.122,.241,.123,amber,'glass')
        C(u+.301,4.594,-1.46,.12,.042,.12,paper)
      }
    }
  }
  B(0,1.655,-1.354,8.4,3.45,5.31,0x934d3e,'brick')
  B(0,3.339,-1.36,8.515,.122,5.313,stone,'paving')
  steps(0,8.4,-10.6,6.6,3.4,22,paint,lod)
  for(const s of sides){
    rail(4.13*s,3.4,-4,4.13*s,3.4,1.191,paint,lod)
    B(4.13*s,3.935,-1.774,4.399,.885,.031,paint,'rail',PI/2)
  }
  // A timber vestibule embedded in the row of upper windows.
  T(0,0,.449)
  B(0,4.962,.591,3.478,3.179,1.209,paint,'wood')
  for(const s of sides){
    const u=.711*s
    B(u,4.819,-.029,1.362,2.832,.146,0x754427,'wood')
    B(u,4.994,-.128,1.1,1.885,.082,0x76624a,'glass')
    for(let j=-1;j<=1;j++){
      B(u+j*.27,4.994,-.178,.038,1.879,.044,oak,'wood')
      B(u,4.994+j*.436,-.186,1.117,.048,.044,oak,'wood')
    }
    B(u,3.66,-.132,1.217,.288,.055,0x9e7640,'metal')
    C(s*.153,4.48,-.281,.054,.619,.054,0xb58a4f,'metal')
    B(s*1.903,5.44,.034,.097,.109,.808,paint,'metal')
    C(s*1.903,5.214,-.362,.247,.354,.247,warm,'lamp')
    C(s*1.903,5.429,-.362,.393,.118,.393,paint,'metal')
    C(s*1.903,5.018,-.362,.294,.084,.295,paint,'metal')
  }
  B(0,6.432,-.182,5.921,1.078,.634,plum,'wood')
  B(0,6.41,-.515,5.722,.894,.081,parchment,'wood')
  L(-.314,6.418,-.584,4.893,.714,'The Dirty Duck',parchment,plum)
  E(2.211,6.439,-.57,.188,.271,.111,plum)
  E(2.331,6.331,-.563,.58,.302,.103,plum)
  E(2.188,6.562,-.564,.254,.246,.125,plum)
  B(2.014,6.548,-.583,.277,.073,.088,0xac6623)
  E(2.139,6.591,-.637,.033,.034,.02,paper)
  B(0,7.056,-.181,6.087,.227,.861,oak,'wood')
  if(lod===0){
    T(0,0,-.232)
    B(-3.233,5.263,.271,1.341,1.618,.351,oak,'wood')
    B(-3.233,5.263,.067,1.219,1.493,.084,paint)
    L(-3.233,5.688,-.003,1.138,.347,'CLEVERDUCKS',paint,parchment)
    L(-3.233,5.235,-.003,1.119,.411,'PUB QUIZ',paint,paper)
    L(-3.233,4.827,-.003,1.069,.228,'THURS   /   8PM',paint,amber)
    P()
    // Matching brushed brass push plates. A card reader sits at the right.
    B(-1.509,4.672,-.073,.196,.298,.134,paint,'metal')
    B(-1.509,4.736,-.148,.127,.067,.016,0x98c994,'lamp')
    B(0,3.414,-.639,2.218,.026,.828,charcoal,'cloth')
    for(const s of sides){
      B(s*4.13,1.033,-10.588,.134,.241,.138,chrome,'metal')
      B(s*4.13,1.029,-10.668,.095,.163,.041,paper,'lamp')
    }
  }
  P()
}
function whitefields(lod){
  // Inlaid landing pavers meet the walkway. The short leg of the path
  // used to reach the lowest tread across open grass.
  B(3.89,-.067,-2.98,36.72,.149,8.95,0xac9379,'paving')
  B(.043,-.055,-10.043,15.61,.137,9.768,0xa18e77,'paving')
  for(const s of sides){
    B(7.806*s,-.007,-11.193,.157,.141,7.663,stone,'stone')
    B(6.426*s,.041,-14.812,2.776,.043,.198,stone,'stone')
    for(let j=0;j<4;j++){
      const z=-9.797+j*1.639,y=.998+j*.833
      B(s*4.137,y,z,.118,.254,.157,charcoal,'metal')
      B(s*4.078,y,z,.057,.133,.113,warm,'lamp')
    }
  }
  // Purposeful service side. Rain pipes thread through the older masonry.
  for(const u of [-12.976,-7.06,5.417,21.07]){
    C(u,4.172,.202,.133,8.344,.133,charcoal,'metal')
    for(let k=0;k<3;k++)C(u,1.06+k*2.76,.202,.184,.117,.184,steel,'metal')
    B(u,.026,.014,.39,.062,.617,steel,'metal')
    if(!lod)for(let k=-1;k<2;k++)B(u,.062,.044+.113*k,.337,.027,.065,dark)
  }
  if(lod<2){
    for(let i=0;i<3;i++){
      const x=8.624+i*5.236
      B(x,1.853,1.027,4.368,1.537,.212,steel,'metal')
      B(x,1.894,.889,4.22,1.343,.167,glass,'darkglass')
      B(x,1.873,.768,4.38,.084,.131,steel,'metal')
      for(let j=-2;j<=2;j++)B(x+.703*j,1.899,.749,.08,1.42,.115,steel,'metal')
    }
    B(-8.858,1.924,.876,3.461,1.963,.235,bronze,'wood')
    B(-8.858,1.921,.731,3.346,1.864,.137,0x3a312e)
    for(let j=-1;j<=1;j++){
      const u=-8.858+j*1.058,c=[0x6b295f,0x214254,0x384438][j+1]
      B(u,1.954,.629,.956,1.531,.109,c,'cloth')
      L(u,2.267,.552,.904,.59,['POP!','LIVE','QUIZ'][j+1],c,paper)
      L(u,1.794,.551,.9,.292,['WED','TUE','THU'][j+1],c,warm)
      if(!lod)for(let k=-2;k<=2;k++)B(u,1.415+.064*k,.559,.667-.053*k,.024,.021,cream)
    }
    // Litter and recycling beneath the end of the balcony.
    for(const s of sides){
      const x=20+s*.53,c=s===1?0x346b5a:0x33444b
      B(x,.511,-1.085,.899,1.017,.789,c,'metal')
      B(x,1.079,-1.085,.928,.178,.846,steel,'metal')
      B(x,1.198,-1.085,.831,.111,.784,chrome,'metal')
      B(x,.888,-1.486,.69,.171,.086,dark)
      L(x,.557,-1.497,.738,.301,s===1?'RECYCLING':'LITTER',c,paper)
    }
    for(let i=0;i<2;i++){
      const u=6.19+12.352*i
      B(u,.372,-5.33,3.613,.722,1.05,0x995a41,'brick')
      B(u,.753,-5.33,3.714,.127,1.098,stone,'stone')
      B(u,.821,-5.33,3.451,.046,.849,0x47372b)
      for(let j=-3;j<=3;j++)E(u+.467*j,1.086+.07*sin(j*9),-5.316,.842,.674+.218*cos(j*3),.872,j%2?0x345e36:0x506d35,'leaf')
    }
  }
}
U.drawVisitors=S=>{
  if(!(S.hour>11.4&&S.hour<23.5)||S.rain>.715||world.dist(S.view,duck)>64)return
  const guest=(x,z,angle,seed)=>{
    const p=shift(duck,x,z,angle)
    cast.person({...p,y:3.466,social:true,rest:1,speed:0,seed,phase:S.time+seed},world.dist(S.view,p)<33?0:1)
  }
  guest(8.152,-2.074,1.181,570)
  guest(9.469,-2.134,-1.156,579)
  if(S.hour>16.1){
    guest(16.68,-2.087,1.166,723)
    guest(17.949,-2.319,-1.797,716)
  }
}
atlas.drawSouth=(b,lod)=>{
  rear(lod)
  T(main.x,0,main.z,main.yaw)
  atrium(lod)
  approach(lod)
  tea(lod)
  P()
  T(duck.x,0,duck.z,duck.yaw)
  pub(lod)
  whitefields(lod)
  P()
}
})()
