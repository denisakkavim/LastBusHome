// Lou E · The Earlsdon clock. The four corner views are fitted to the
// existing compressed four-arm junction. See EARLSDON.md for provenance.
;(()=>{
'use strict'
const {push:T,pop:P,box:B,ball:E,roof:R,cyl:C,cone:K,sign:S,tri:F}=G
const {cos,sin,hypot,atan2,PI}=Math,H=PI/2,pair=[-1,1]
const oak=0x302629,ash=0x4e4036,red=0x974b36,dark=0x6e392d,clay=0x773f30,
  cream=0xe7dbc1,sand=0xc7af8c,slate=0x465360,ink=0x22292c,glass=0x344451,
  brass=0xc69845,verdigris=0x407671,iron=0x1b292a,stone=0xa7a099
const x0=644,z0=-5462
const sites=new Map(),original=window.building
function site(name,x,z,w,d,h,yaw,draw,reuse){
  const b=reuse||{name,x,z,w,d,h,yaw,type:'earlsdon',seed:1913}
  if(reuse){
    // The original block and lazy world feature still refer to this exact plot.
    b.name=name;b.type='earlsdon';b.h=h
  }else{
    atlas.buildings.push(b)
    world.addBlock(x,z,w,d,yaw)
    world.feature(x,z,hypot(w,d)*.5,Object.assign(lod=>building(b,lod),{plot:b}))
  }
  sites.set(b,draw)
  return b
}
window.building=(b,lod)=>{
  const draw=sites.get(b)
  if(!draw)return original(b,lod)
  T(b.x,0,b.z,b.yaw);draw(lod,b);P()
}
function bar(x,y,u,v,z,w,d,c,mat='stone'){
  B((x+u)*.5,(y+v)*.5,z,hypot(u-x,v-y),w,d,c,mat,0,0,atan2(v-y,u-x))
}
function gable(x,y,z,span,rise,color){
  F([x-span*.5,y,z],[x,y+rise,z],[x+span*.5,y,z],color,'brick')
}
function pane(x,y,z,w,h,lod,frame=cream){
  B(x,y,z-.019,w,h,.095,glass,'sash')
  if(lod===2)return
  for(const k of pair)B(x,y+k*(h*.5+.052),z-.091,w+.27,.126,.206,frame,'stone')
  if(!lod){
    for(const k of pair)B(x+k*(w*.5+.032),y,z-.062,.088,h,.109,frame,'stone')
    B(x,y+.255*h,z-.091,w,.064,.056,frame)
  }
}
function paving(w,depth,front){
  B(0,-.055,-front-depth*.5,w,.127,depth,stone,'paving')
}
function chain(lod,x,y,z,w){
  B(x,y,z,w,.119,.187,cream,'stone')
  if(!lod)for(let i=.14;i<w;i+=.36)B(x+i-w*.5,y-.153,z-.043,.134,.178,.152,sand,'stone')
}
// The current clock is a post in the centre of the island. The low
// planting and street signs here belong to county.js.
function clock(lod){
  C(0,.34,0,1.07,.62,1.07,iron,'metal')
  C(0,2.64,0,.275,4.94,.275,iron,'metal')
  C(0,.99,0,.486,1.656,.486,iron,'metal')
  for(let y of [1.75,1.89,4.18,4.78])C(0,y,0,.54,.08,.54,brass,'metal')
  B(0,5.61,0,1.39,1.42,1.39,iron,'metal')
  for(let y of [4.9,6.32]){
    B(0,y,0,1.53,.105,1.53,iron,'metal')
    B(0,y+.04,0,1.55,.033,1.55,brass,'metal')
  }
  for(let n=0;n<4;n++){
    T(0,5.61,0,n*H)
    F([-.803,.782,-.803],[0,1.232,0],[.803,.782,-.803],iron,'metal')
    C(0,0,-.699,1.331,.128,1.331,brass,'metal',0,H)
    C(0,0,-.747,1.219,.064,1.219,0xfaf0d6,'lit',0,H)
    if(lod<2)for(let i=0;i<12;i++){
      const a=i*PI/6
      B(-.497*sin(a),.497*cos(a),-.79,.04,i%3?.095:.155,.022,ink,'plain',0,0,a)
    }
    for(let k of pair){
      if(lod===0){
        B(k*.674,0,-.709,.054,1.36,.043,brass,'metal')
        bar(k*.114,-1.33,k*.597,-.762,-.029,.066,.073,iron,'metal')
      }
    }
    P()
  }
  E(0,6.864,0,.211,.248,.211,brass,'metal')
  K(0,7.085,0,.093,.289,.093,brass,'metal')
}
site('Earlsdon Clock',x0,z0,1.07,1.07,7.24,.079,clock)
const previous=leam.draw
leam.draw=S=>{
  previous(S)
  const d=hypot(S.view.x-x0,S.view.z-z0)
  if(d>157)return
  if(d<98)for(let p of beacons)E(p.x,2.936,p.z,.326,.326,.326,0xffaa13,Math.floor(S.time*1.68)%2?'lit':'plain')
  const h=S.hour
  for(let j=0;j<4;j++){
    T(x0,5.61,z0,.079+j*H)
    for(const [a,r,w] of [[h*PI/6,.324,.072],[h*2*PI,.467,.051]])
      B(-r*.5*sin(a),r*.5*cos(a),-.813,w,r,.031,ink,'plain',0,0,a)
    C(0,0,-.828,.11,.037,.11,brass,'metal',0,H)
    P()
  }
}
// The Carnegie entrance has a raised open segmental pediment, smaller
// triangular pediment, dentilled stone cornice and domed roof lantern.
function library(lod){
  const w=21.4
  paving(22.41,6.7,7.2)
  B(0,2.767,0,w,5.779,14.4,red,'brick')
  B(0,.469,0,w+.25,1.04,14.58,dark,'brick')
  B(0,1.03,0,w+.4,.19,14.69,sand,'stone')
  B(0,5.394,0,w+.35,.286,14.67,cream,'stone')
  B(0,5.598,0,w+.63,.173,14.94,sand,'stone')
  for(const k of pair){
    const e=k*7.56
    F([-11.12,5.69,e],[11.12,5.69,e],[4.11,9.16,0],slate,'slate')
    F([-11.12,5.69,e],[4.11,9.16,0],[-4.11,9.16,0],slate,'slate')
    F([k*11.12,5.69,-7.56],[k*4.11,9.16,0],[k*11.12,5.69,7.56],slate,'slate')
    for(let x of [3.81,6.35,8.85])pane(k*x,3.22,-7.208,1.74,2.759,lod)
    for(let x of [2.25,10.37]){
      B(k*x,2.984,-7.242,.54,4.86,.358,sand,'stone')
      B(k*x,4.98,-7.292,.752,.312,.48,cream,'stone')
      B(k*x,1.071,-7.302,.696,.598,.47,cream,'stone')
    }
    T(k*10.692,0,0,k*H)
    for(let x of [-4.85,-1.68,1.68,4.85])pane(x,3.18,0,1.88,2.774,lod)
    P()
  }
  B(0,9.165,0,8.37,.142,.24,slate)
  C(0,9.09,0,3.014,.73,3.014,verdigris,'metal')
  C(0,10.17,0,2.29,1.65,2.29,glass,'darkglass')
  if(lod!==2)for(let i=0;i<10;i++){
    const a=PI*.2*i
    C(1.154*cos(a),10.07,1.154*sin(a),.162,1.69,.162,cream,'stone')
  }
  C(0,10.92,0,2.87,.24,2.87,verdigris,'metal')
  E(0,10.978,0,2.819,2.75,2.819,verdigris,'metal')
  C(0,12.48,0,.126,.61,.126,ink,'metal');E(0,12.83,0,.238,.226,.238,brass,'metal')
  B(0,2.786,-7.266,4.13,5.708,.67,sand,'stone')
  B(0,1.679,-7.6,2.36,3.41,.174,oak,'wood')
  for(let k of pair){
    B(k*.51,1.65,-7.702,.92,2.84,.065,0x385563,'wood')
    B(k*.51,2.01,-7.751,.659,1.483,.055,glass,'darkglass')
    B(k*1.543,1.901,-7.553,.527,3.575,.614,cream,'stone')
    bar(k*1.97,3.63,0,4.264,-7.86,.162,.303,cream)
    bar(k*1.977,3.803,0,4.444,-7.835,.086,.211,sand)
    chain(lod,k*6.43,5.195,-7.388,7.46)
    for(let i=0;i<6;i++){
      const a=.385+i*.181,dx=b=>k*2.647*cos(b),dy=b=>4.923+1.66*sin(b)
      bar(dx(a),dy(a),dx(a+.184),dy(a+.184),-7.83,.223,.408,cream)
    }
  }
  B(0,3.436,-7.781,3.876,.36,.368,cream,'stone')
  B(0,4.792,-7.438,4.639,.684,.491,cream,'stone')
  S(0,4.761,-7.704,4.262,.377,'PUBLIC LIBRARY',cream,oak)
  B(0,5.346,-7.53,5.124,.287,.632,sand,'stone')
  B(0,5.823,-7.537,3.6,.97,.4,red,'brick')
  C(0,5.929,-7.735,.723,.121,.723,sand,'stone',0,H)
  if(!lod){
    S(0,5.938,-7.815,.527,.209,'1913',sand,oak)
    S(1.544,1.69,-7.871,.447,.604,'OPEN',0x266777,cream)
    B(-3.513,1.59,-7.407,1.506,1.26,.219,iron,'metal')
    S(-3.513,2.043,-7.528,1.379,.267,'EARLSDON',iron,cream)
    S(-3.513,1.442,-7.539,1.205,.535,'Volunteers wanted',cream,iron)
    for(let j=0;j<3;j++)B(0,.04+j*.068,-7.92+j*.19,3.339,.13,1.414-j*.38,sand,'stone')
  }
}
const lib=site('Earlsdon Library',622,-5486,21.4,14.4,12.97,2.41,library)
// A pointed light is two off-centre arc segments meeting above a
// mullion. Small lancets nest inside the principal window.
function lancet(x,y,z,r,stem,lod,count){
  const h=r*1.16,w=.1+r*.059
  T(x,y,z)
  B(0,stem*.5,0,2*r,stem,.178,glass,'darkglass')
  B(0,-.054,-.05,2*r+w*3,w,.32,cream,'stone')
  for(let k of pair){
    B(k*r,stem*.5,-.077,w,stem,.307,sand,'stone')
    const n=lod?3:7
    const px=a=>k*r*(1-a*a),py=a=>stem+h*(1.53*a-.53*a*a)
    for(let j=0;j<n;j++){
      const a=j/n,b=(j+1)/n
      const u=[px(a),py(a),-.048],v=[px(b),py(b),-.048],c=[0,stem,-.048]
      F(c,k>0?v:u,k>0?u:v,glass,'darkglass')
      bar(u[0],u[1],v[0],v[1],-.119,w,.278,sand)
    }
  }
  if(lod<2){
    for(let j=1;j<count;j++){
      const u=r*(j*2/count-1),t=Math.sqrt(1-Math.abs(u)/r)
      const top=stem+h*(1.53*t-.53*t*t)-w*.4
      B(u,top*.5,-.131,w*.54,top,.156,cream,'stone')
    }
    B(0,stem*.43,-.123,2*r,.13,.13,cream,'stone')
    if(!lod||r>1.1){
      for(let j=0;j<count;j++){
        const u=r*(j*2/count-1)+r/count
        for(let k of pair)
          bar(u+k*r/count,stem-r*1.14/count,u,stem,-.145,.092,.107,cream)
      }
      if(count>3)for(let k of pair){
        bar(0,stem+.328*h,k*r*.711,stem,-.173,.135,.114,cream)
        bar(0,stem+.328*h,k*r*.381,stem+.623*h,-.173,.135,.114,cream)
      }
    }
  }
  P()
}
function chapel(lod){
  B(0,5.01,0,17.91,10.32,12,red,'brick')
  R(0,13.679,6.881,25.664,7.124,16.28,clay,'slate',H)
  gable(0,10.085,-6.05,16.5,7.274,red)
  B(0,17.282,6.866,.206,.17,25.73,clay,'stone')
  B(0,17.503,-6.093,.174,1.399,.211,sand)
  B(0,17.805,-6.093,.826,.146,.17,sand)
  B(0,1.013,-6.034,17.994,2.198,.231,dark,'brick')
  paving(18.27,10.17,6)
  lancet(0,4.21,-6.169,3.84,5.825,lod,6)
  for(let k of pair){
    bar(k*8.28,10.121,0,17.364,-6.14,.294,.542,cream)
    B(k*5.009,5.483,-6.19,.538,11.07,.691,dark,'brick')
    B(k*5.009,10.989,-6.24,.663,.28,.803,cream,'stone')
    B(k*5.009,7.103,-6.243,.568,.293,.781,sand,'stone')
    T(k*7.317,0,-5.499)
    C(0,6.338,0,3.233,12.926,3.233,red,'brick',PI*.1)
    for(let u of [1.004,3.71,9.883,12.689])C(0,u,0,3.433,.247,3.433,sand,'stone',PI*.1)
    for(let j=0;j<(lod===2?4:8);j++){
      const a=j*PI/(lod===2?2:4)
      const x=cos(a),z=sin(a)
      C(x*1.126,14.021,z*1.126,.403,2.528,.403,cream,'stone')
      if(lod!==2){
        C(x*1.13,13.929,z*1.13,.521,.147,.521,sand)
        K(x*1.322,15.86,z*1.322,.512,1.74,.512,cream,'stone')
        B(x*1.499,7.164,z*1.499,.31,6.102,.345,dark,'brick',a)
      }
    }
    C(0,15.149,0,3.189,.291,3.189,sand,'stone')
    K(0,16.989,0,2.066,3.621,2.066,cream,'stone')
    E(0,18.862,0,.274,.425,.274,sand,'stone')
    P()
    T(k*8.99,0,.33,k*H)
    for(let x of [-3.45,0,3.45])lancet(x,3.185,0,1.239,4.176,lod,3)
    P()
    B(k*1.041,1.667,-6.234,2.059,3.503,.193,oak,'wood')
    B(k*.982,1.463,-6.373,1.714,2.901,.152,0x613b23,'wood')
    if(lod<2){
      for(let j=-3;j<=3;j++)B(k*.991+j*.2,1.47,-6.464,.022,2.89,.032,ash)
      for(let j of [.554,2.22])B(k*1.014,j,-6.482,1.456,.102,.047,ink)
      C(k*.317,1.235,-6.536,.171,.087,.171,brass,'metal',0,H)
    }
    B(k*2.211,1.679,-6.387,.309,3.379,.391,cream,'stone')
    if(!lod){
      B(k*3.513,1.835,-6.212,1.77,1.735,.124,iron)
      S(k*3.513,2.433,-6.29,1.604,.288,k<0?'THIS WEEK':'WELCOME',iron,cream)
      S(k*3.513,1.674,-6.291,1.521,.655,k<0?'Coffee morning':'Sunday 10.30',0xede7d8,iron)
    }
  }
  B(0,3.536,-6.321,9.63,.528,.501,cream,'stone')
  S(0,3.564,-6.582,8.047,.409,'EARLSDON METHODIST CHURCH',cream,oak)
}
function transept(lod){
  B(0,4.99,0,13.6,10.278,13.75,red,'brick')
  for(let k of pair){
    T(k*6.785,0,0,k*H)
    for(let x of [-4.339,0,4.339])lancet(x,3.172,0,1.342,4.086,lod,3)
    P()
  }
  T(0,0,6.866,PI)
  gable(0,10.08,0,14.76,7.09,dark)
  lancet(0,3.62,0,2.447,5.44,lod,4)
  P()
}
const corner=atlas.buildings.find(b=>b.x===662&&b.z===-5491&&b.type==='pub')
if(corner){
  site('Earlsdon Methodist Church',662,-5491,18,12,19,PI,chapel,corner)
  site('',662,-5503.91,13.6,13.75,17.23,PI,transept)
}
// Interwar timber framing. Ground floor brick nogging, jettied bays
// under twin gables, little oak pendants and stepped chimney stacks.
function leaded(x,y,z,w,h,lod){
  B(x,y,z,w+.32,h+.34,.26,oak,'wood')
  B(x,y,z-.13,w,h,.043,0x394347,'sash')
  if(lod<2){
    B(x,y+.241*h,z-.181,w,.068,.073,ash,'wood')
    for(let k of pair)B(x+k*w*.164,y,z-.174,.068,h,.073,ash,'wood')
    B(x,y-h*.5-.116,z-.091,w+.479,.198,.38,oak,'wood')
    if(!lod)for(let j=-4;j<=4;j+=2)
      B(x+j*w*.09,y-.13*h,z-.16,.026,h*.702,.026,ash,'metal')
  }
}
function framedGable(x,y,z,w,h,lod){
  T(x,y,z)
  F([-w/2,0,0],[0,h,0],[w/2,0,0],0xf3e7cd,'stone')
  for(let k of pair){
    bar(k*w*.523,-.131,0,h+.082,-.136,.269,.302,oak,'wood')
    if(lod<2){
      bar(k*w*.327,.023,k*w*.089,h*.717,-.124,.178,.144,oak,'wood')
      B(k*w*.216,h*.239,-.059,.123,h*.523,.169,oak,'wood')
      B(k*w*.492,-.293,-.117,.171,.492,.175,oak,'wood')
      E(k*w*.492,-.516,-.117,.223,.238,.212,oak,'wood')
    }
  }
  B(0,h*.5,-.072,.174,h,.189,oak,'wood')
  B(0,.063,-.092,w,.232,.24,oak,'wood')
  B(0,h+.196,-.127,.144,.407,.166,oak,'wood')
  P()
}
function cityArms(lod){
  paving(21.7,4.69,5.3)
  B(0,1.709,0,20.3,3.704,10.6,0x974b3b,'brick')
  B(0,5.12,-.041,20.59,3.248,10.846,0xf1ead4,'stone')
  R(0,8.676,0,20.899,4.281,11.318,0x62443a,'slate')
  for(let y of [.539,3.535,6.524])B(0,y,0,20.782,.264,11.065,oak,'wood')
  for(let j=-3;j<=3;j++){
    let x=j*2.828
    for(let y of [1.886,5.074]){
      if(j||y>4)leaded(x,y,y>4?-5.52:-5.403,2.179,1.63,lod)
      if(j!==3)B(x+1.414,y,-5.377,.147,3.107,.487,oak,'wood')
    }
  }
  for(let k of pair){
    let x=k*5.8
    R(x,8.564,-2.806,6.416,4.038,6.968,0x5c3e36,'slate',H)
    framedGable(x,6.575,-6.03,6.87,3.952,lod)
    B(x,10.892,1.144,1.312,4.84,1.393,red,'brick')
    for(let y of [11.365,12.923,13.282])B(x,y,1.146,1.57,.185,1.608,dark,'brick')
    if(lod<2){
      for(let i of pair)for(let j of pair)
        C(x+i*.349,13.723,1.144+j*.351,.416,.829,.416,0xa65537,'stone')
      for(let u of [.477,2.32,3.24,4.37,5.179,6.141,7.17,8.059,9.015,10.067]){
        for(let y of [3.881,6.208])B(k*u,y,-5.505,.107,.602,.137,oak,'wood')
      }
      B(k*10.124,3.473,-5.431,.286,6.09,.316,oak,'wood')
      bar(k*9.7,3.732,k*8.123,6.431,-5.505,.154,.136,oak,'wood')
      bar(k*9.7,6.372,k*8.123,3.701,-5.504,.154,.136,oak,'wood')
    }
    T(k*10.133,0,0,k*H)
    framedGable(0,6.664,-.346,10.975,4.089,lod)
    for(let j of [-1,0,1]){
      for(let y of [1.873,5.1])leaded(j*3.276,y,-.243,2.21,1.566,lod)
      if(j<1)B(j*3.276+1.637,3.194,-.204,.146,6.384,.334,oak,'wood')
    }
    P()
    B(k*.547,1.395,-5.358,1.068,2.733,.225,ash,'wood')
    B(k*.547,1.898,-5.481,.725,1.276,.061,glass,'darkglass')
    if(!lod){
      C(k*.157,1.169,-5.521,.105,.285,.093,brass,'metal')
      B(k*1.239,1.604,-5.445,.188,3.011,.311,oak,'wood')
      B(k*1.416,2.72,-5.899,.071,.084,.967,iron,'metal')
      C(k*1.416,2.51,-6.252,.331,.398,.327,0xffdea1,'lamp')
      K(k*1.416,2.779,-6.252,.467,.178,.462,iron,'metal')
    }
  }
  B(0,3.469,-5.647,7.008,.857,.288,oak,'wood')
  S(0,3.508,-5.812,6.781,.548,'THE CITY ARMS',oak,cream)
  if(lod<2){
    B(0,2.895,-5.537,2.611,.329,.192,oak,'wood')
    S(0,2.911,-5.647,2.579,.231,'WETHERSPOON',oak,cream)
  }
}
const pub=site('The City Arms',618,-5442.4,20.3,10.6,13.66,.9,cityArms)
// The old co-operative grocer marks the corner opposite the pub.
function shop(lod){
  const w=18.6,d=11
  paving(19.347,4.31,5.5)
  B(0,4.776,0,w,9.814,d,0x994931,'brick')
  B(0,9.705,0,w+.269,.241,d+.224,cream,'stone')
  B(0,8.798,0,w+.29,.199,d+.267,sand,'stone')
  B(0,6.258,0,w+.232,.144,d+.211,cream,'stone')
  R(0,10.637,0,w,1.928,d,slate,'slate')
  for(let i=-3;i<=3;i++){
    const x=i*2.54
    pane(x,4.879,-5.483,1.359,1.995,lod)
    pane(x,7.674,-5.483,1.415,1.473,lod)
    if(i){
      B(x,1.608,-5.519,2.289,2.412,.142,glass,'glass')
      if(lod<2){
        B(x,2.358,-5.627,2.286,.105,.089,iron,'metal')
        if(i%2){
          S(x,1.554,-5.612,1.416,.693,i===-1?'Linens':i===1?'Quilts':'Autumn',0xece5d3,0x6a3541)
          for(let k of pair)B(x+k*.583,2.108,-5.627,.023,.458,.017,cream)
        }
      }
    }
    else{
      B(0,1.471,-5.508,2.294,2.943,.115,iron,'metal')
      for(let k of pair)B(k*.55,1.633,-5.592,.933,2.287,.06,glass,'darkglass')
    }
    if(lod!==2)for(let k of pair)B(x+k*1.216,1.491,-5.563,.201,2.932,.227,iron)
  }
  for(let k of pair){
    T(k*9.295,0,0,k*H)
    for(let x of [-3.508,0,3.508])for(let y of [4.879,7.674])pane(x,y,0,1.716,1.786,lod)
    P()
  }
  B(0,3.131,-5.614,w,.848,.298,iron,'wood')
  S(0,3.132,-5.789,4.369,.577,'BEDLAM',iron,cream)
  S(0,9.243,-5.521,3.625,.286,'1907',dark,cream)
}
const bed=site('Former Co-op',664.34,-5444.01,18.6,11,11.7,-.858,shop)

// Dress the corners between the outside of the ring and the four
// existing approaches. End each fan against the road's actual edge.
const roads=world.segments.filter(s=>s.road.kind==='street'&&[s.a,s.b].some(p=>Math.abs(hypot(p.x-x0,p.z-z0)-15)<.02))
const arms=roads.map(s=>{
  let a=s.a,b=s.b
  if(hypot(a.x-x0,a.z-z0)>16)[a,b]=[b,a]
  const yaw=atan2(b.x-a.x,a.z-b.z),base=atan2(a.x-x0,z0-a.z)
  return {x:a.x,z:a.z,yaw,s,base:(base+2*PI)%(2*PI)}
}).sort((a,b)=>a.base-b.base)
const beacons=[]
if(arms.length===4){
  world.feature(x0,z0,33,lod=>{
    T(x0,0,z0)
    for(let j=0;j<4;j++){
      const a=arms[j],b=arms[(j+1)%4]
      const trim=(e,r,side)=>{
        const delta=atan2(sin(e.yaw-e.base),cos(e.yaw-e.base))
        return delta+Math.asin((side*4.023-15*sin(delta))/r)
      }
      const pos=(t,r)=>{
        const phi=a.base+(1-t)*trim(a,r,1)+t*(H+trim(b,r,-1))
        return [sin(phi)*r,-.027,-cos(phi)*r]
      }
      const n=lod===2?4:9
      for(let i=0;i<n;i++){
        const a0=pos(i/n,18.31),a1=pos((i+1)/n,18.31)
        const b0=pos(i/n,32.18),b1=pos((i+1)/n,32.18)
        F(a0,b0,b1,stone,'paving');F(a0,b1,a1,stone,'paving')
        if(lod!==2){
          const l=pos(i/n,18.5),r=pos((i+1)/n,18.5),dx=r[0]-l[0],dz=r[2]-l[2]
          B((l[0]+r[0])*.5,.017,(l[2]+r[2])*.5,hypot(dx,dz)+.021,.119,.169,0xb8b3a9,'stone',atan2(dz,dx))
        }
      }
    }
    P()
  })
  // The council's 2019 account mentions three arms with crossings.
  // The chosen arms in this four-way layout are an interpretation.
  for(let a of arms.slice(0,3)){
    const p=rooms.worldPoint(a,0,-9.389)
    const markers=pair.map(k=>rooms.worldPoint({...p,yaw:a.yaw},k*4.458,k*.997))
    if(!markers.every(m=>world.furniture('Belisha beacon',m.x,m.z,.14,.14,0,true)))continue
    for(let m of markers){
      world.furniture('Belisha beacon',m.x,m.z,.14,.14)
      beacons.push(m)
    }
    world.feature(p.x,p.z,7,lod=>{
      if(lod===2)return
      T(p.x,0,p.z,a.yaw)
      for(let i=-4;i<=4;i++)B(i*.822,.022,0,.426,.014,2.868,0xe5dfcb)
      for(let k of pair){
        const x=k*4.458,z=k*.997
        C(x,1.419,z,.128,2.81,.128,ink,'metal')
        for(let j=0;j<3;j++)C(x,1.073+j*.638,z,.141,.308,.141,cream,'metal')
        C(x,2.766,z,.194,.164,.194,iron,'metal')
        B(k*4.68,.133,0,1.087,.04,2.99,0xb47f67,'paving')
        if(!lod)for(let i=-5;i<=5;i++)for(let j=-1;j<=1;j++)
          B(k*4.696+j*.299,.162,i*.26,.097,.017,.086,0xd29976,'stone')
      }
      P()
    })
  }
}
// Collision follows the two projecting corner towers and projecting entrances.
if(corner){
  for(let k of pair)for(let i=0;i<3;i++)
    world.addBlock(662+7.317*k,-5485.501,2.94,1.211,i*PI/3)
  world.addBlock(662,-5484.805,5.022,.446,0)
  world.lights.push([662,3.53,-5483.617,1.4])
}
const offset=(b,u,v)=>rooms.worldPoint(b,u,v)
function extra(b,u,v,w,d){
  const p=offset(b,u,v)
  world.addBlock(p.x,p.z,w,d,b.yaw)
}
extra(lib,0,-7.54,4.64,.719)
extra(pub,0,-5.466,20.41,.342)
extra(bed,0,-5.569,18.56,.133)
for(let k of pair){
  const p=offset(pub,k*1.416,-6.25)
  world.lights.push([p.x,2.49,p.z,1.33])
}
const light=offset(lib,0,-8.45)
world.lights.push([light.x,3.15,light.z,1.36])
// Low hedges, gate piers, flowers and a free-standing nameboard.
for(let k of pair){
  const p=offset(pub,k*5.986,-8.452)
  if(!world.furniture('City Arms hedge',p.x,p.z,6.937,.612,pub.yaw))continue
  world.feature(p.x,p.z,4,lod=>{
    T(p.x,0,p.z,pub.yaw)
    B(0,.184,0,6.963,.496,.487,dark,'brick')
    B(0,.627,0,6.869,.739,.649,0x425a2a,'leaf')
    for(let j of pair){
      B(j*3.383,.43,0,.437,1.02,.709,red,'brick')
      B(j*3.383,.977,0,.561,.171,.77,sand,'stone')
    }
    if(!lod)for(let i=-8;i<=8;i++)E(i*.379,.916,.024*cos(i*3.381),.598,.29+.104*cos(i*3.527),.692,i%2?0x52642b:0x425e31,'leaf')
    P()
  })
}
const pole=offset(pub,-2.67,-7.51)
if(world.furniture('City Arms sign',pole.x,pole.z,.212,.212,pub.yaw)){
  world.feature(pole.x,pole.z,5,lod=>{
    T(pole.x,0,pole.z,pub.yaw)
    B(0,2.28,0,.159,4.727,.17,iron,'metal')
    B(.709,4.411,0,1.917,.126,.162,iron,'metal')
    B(.812,3.645,0,1.286,1.182,.15,oak,'wood')
    if(lod!==2)for(let j of [0,1]){
      T(.812,3.655,0,j*PI)
      S(0,.339,-.089,1.189,.237,'THE CITY ARMS',oak,cream)
      C(0,-.084,-.1,.529,.038,.529,brass,'metal',0,H)
      S(0,-.079,-.128,.29,.186,'1930',brass,oak)
      P()
    }
    P()
  })
}
})()
