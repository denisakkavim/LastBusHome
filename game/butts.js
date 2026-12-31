// The Butts. Documentary references and the local coordinate frame in BUTTS.md.
;(()=>{
'use strict'
const {box:B,ball:E,cyl:C,roof:R,push:T,pop:P,sign:S,panel:A}=G
const {sin,cos,PI,hypot,atan2,abs}=Math,H=PI*.5,both=[-1,1]
const {butts}=atlas.albany
const {plots,fixtures,surfaces,at,orient,plot,solid,feature}=atlas.albany.street('butts',2018)
const ivory=0xf3ebd9,iron=0x373a3d,smoke=0x3f5661,coal=0x24252a,ash=0x989384
const stone=0xc5b99e,buff=0xe1ca98,brick=0x9e4934,red=0x95362d,slate=0x494858
const white=0xeeeada,gold=0xd9af65,lamp=0xffcd87,bark=0x47302a,blue=0x255388
function apron(w,d,z=-d/2,y=.008){
  B(0,y,z,w,.116,d,0x9a9488,'paving')
}
function light(x,y,z,w){
  B(x,y,z,w,.068,.16,lamp,'lamp')
}
function pair(x,y,z,w,h,c=smoke){
  A(x,y,z,w,h,c,'sash')
  B(x,y-h/2-.075,z-.041,w+.22,.118,.197,stone,'stone')
}
function aardvark(o){
  const w=14.2,d=13.1,h=6.64,green=0x203536,wood=0x462b22
  plot(o,w,d,9.355,'The Aardvark',lod=>{
    // Leave actual depth behind both ground-floor windows so the
    // mullions, red bench seats and lights move against the back bar.
    B(0,h*.5-.077,(d+1.773)/2,w,h+.132,d-1.773,brick,'brick')
    B(0,5.201,.887,w,2.781,1.781,brick,'brick')
    R(0,h+1.272,d/2,w+.228,2.621,d+.223,slate,'slate')
    B(0,h-.096,-.134,w+.324,.182,.278,wood,'wood')
    B(0,5.269,-.077,w,2.553,.158,ivory,'stone')
    B(0,.494,.754,w+.122,1.054,2.046,green,'wood')
    B(0,3.533,.754,w+.122,1.207,2.046,green,'wood')
    B(0,1.97,.754,3.159,2.145,2.046,green,'wood')
    B(0,3.347,-.301,w+.227,.867,.28,green)
    S(0,3.358,-.457,6.751,.703,'T H E   A A R D V A R K',green,ivory)
    B(0,1.458,-.277,2.127,2.744,.124,wood,'wood')
    B(0,.091,-.637,2.847,.194,.796,ash,'stone')
    for(let k of both){
      const x=k*3.782
      A(.491*k,1.773,-.357,.821,1.743,smoke,'darkglass')
      B(6.511*k,1.97,.754,1.168,2.145,2.046,green,'wood')
      A(x,1.981,1.523,4.53,2.067,smoke,'display')
      B(x,1.312,1.214,4.349,.561,.176,0x783236,'cloth')
      if(lod<2)for(let j of both){
        const t=x+j*1.036
        B(t,1.327,.546,1.362,.108,.949,0x9b6744,'wood')
        B(t,2.792,.741,.043,.348,.038,bark)
        B(t,2.578,.742,.513,.141,.413,green,'metal')
        light(t,2.492,.729,.382)
        if(!lod){
          B(t,1.179,.546,.124,.248,.133,iron)
          C(t-.281*k,1.495,.359,.118,.227,.118,0xb6601d,'glass')
          C(t-.281*k,1.62,.359,.116,.031,.116,ivory)
          B(t+.24,1.484,.659,.124,.219,.109,0xd39a63,'wood')
        }
      }
      B(x,1.012,-.302,4.581,.145,.41,ash,'stone')
      B(x,5.299,-.179,4.571,1.683,.18,wood,'wood')
      for(let j of [-1,0,1])A(x+j*1.462,5.299,-.296,1.302,1.51,smoke,'sash')
      B(x,4.436,-.191,4.667,.167,.33,ivory,'stone')
      R(x,7.598,.967,2.644,2.034,5.141,ivory,'stone',H)
      B(x,7.48,-.366,.198,1.899,.106,wood,'wood')
      for(let j of both)B(x+1.293*j,7.552,-.379,3.427,.209,.193,wood,'wood',0,0,-j*.676)
      B(6.393*k,8.516,5.946,.746,2.492,1.314,brick,'brick')
      if(lod===2)continue
      B(6.393*k,9.793,5.946,.871,.189,1.416,stone,'stone')
      for(let j of both){
        C(6.393*k,10.112,5.946+.364*j,.34,.586,.34,0xa2533d,'brick')
        B(x+j*.928,7.141,-.379,.161,1.163,.098,wood)
        B(x+j*2.346,5.263,-.19,.208,2.568,.199,wood)
        B(x+j*.919,1.911,-.324,.117,2.116,.14,gold)
      }
      B(.145*k,1.277,-.39,.041,.531,.059,gold,'metal')
      B(1.187*k,1.781,-.32,.261,3.516,.262,green)
      B(5.578*k,3.391,-.492,2.411,.206,.152,green)
      S(5.578*k,3.39,-.581,2.237,.271,k<0?'CASK   ALE':'PUB   FOOD',green,gold)
      B(6.676*k,1.926,-.28,.336,3.834,.368,green)
      for(let j=0;j<3;j++){
        const q=x+(j-1)*1.362
        B(q,.553,-.299,1.218,.618,.108,bark,'wood')
        if(!lod)A(q,.553,-.371,1.119,.514,green,'wood')
      }
      if(!lod){
        for(let i=0;i<9;i++)A(x+(i-4)*.477,2.619,-.364,.036,.581,gold)
        B(x,2.458,-.366,4.311,.052,.109,gold)
        B(x+1.239*k,.71,-.317,1.721,.278,.279,green)
        S(x+1.239*k,.728,-.471,1.578,.194,k<0?'LIVE SPORT':'QUIZ NIGHT',green,white)
        B(.491*k,2.622,-.361,.844,.213,.099,wood)
        light(.491*k,2.644,-.415,.665)
      }
      T(k*w/2,0,d/2,k*H)
      B(0,3.451,-.117,d+.034,.763,.269,green)
      for(let i=-1;i<=1;i++){
        A(i*3.648,5.197,-.071,1.644,1.611,smoke,'sash')
        A(i*3.648,1.995,-.104,2.615,1.674,smoke,'display')
      }
      if(!lod)S(0,3.461,-.262,5.652,.543,'T H E   A A R D V A R K',green,white)
      P()
    }
    for(let y of [3.014,3.894,6.443])B(0,y,-.291,w+.264,.095,.413,y>5?wood:gold)
    if(lod<2){
      for(let i=-1;i<=1;i++)B(i*.933,5.219,-.154,.144,2.464,.166,wood,'wood')
      for(let k of both)B(k*.454,5.278,-.161,2.337,.138,.195,wood,'wood',0,0,1.197*k)
      // A bracket over the pavement. No post at street level.
      B(6.57,4.158,-.866,.081,.077,1.492,coal,'metal')
      B(6.579,3.394,-1.116,.092,1.328,.991,green)
      for(let k of both)B(6.579,4.097,-1.116+k*.343,.054,.186,.042,coal)
      if(!lod){
        B(-6.431,1.762,-.537,.793,1.012,.09,bark,'wood')
        A(-6.431,1.763,-.59,.714,.926,green)
        S(-6.431,2.019,-.603,.691,.18,'PUB QUIZ',green,ivory)
        S(-6.431,1.746,-.603,.684,.173,'3 ROUNDS',green,gold)
        S(-6.431,1.484,-.603,.654,.151,'JOIN IN',green,white)
      }
      for(let k of both){
        S(6.638+(k-1)*.06,3.48,-1.116,.93,.816,'A',green,gold,k*H)
        S(6.638+(k-1)*.06,2.978,-1.116,.927,.16,'AARDVARK',green,white,k*H)
      }
      for(let j=-2;j<=2;j++)A(j*2.414,5.033,d+.118,1.357,1.582,smoke,'sash',PI)
    }
    apron(w,2.1)
  })
}
const door=at(butts,39.4,7.9)
aardvark(at(butts,39.4,8.497))
const porchLamp=at(butts,39.4,7.24)
world.lights.push([porchLamp.x,3.037,porchLamp.z,1.22])
// Liberty Park on Queen's Road · Lou E. A single compressed street
// elevation. The 4/5-storey step is recorded, the bays are interpretations.
function libertyPark(o){
  const pi=Math.PI,D=8.966,pair=[-1,1],step=2.819
  const red=0xa75640,rich=0x8b4431,wire=0x38464c,zinc=0x687581,
    slate=0x485362,sill=0xddc8a9,buff=0xd7b37c,glass=0x3b5263,
    paint=0xedeee1,brand=0x144f66,ink=0x192b39
  const w=26.69,lift=-1.317
  // The shallow sill and light under the lobby canopy stay
  // within the apron. Only the projecting stair has a second ground solid.
  solid(o,lift,-.141,3.091,.282)
  const porch=at(o,lift,-1.08)
  world.lights.push([porch.x,2.733,porch.z,1.15])
  plot(o,w,D,16.22,'Liberty Park',lod=>{
    const near=lod===0,mid=lod<2
    B(0,.012,-.77,26.996,.129,1.671,0xb29e86,'paving')
    if(mid){
      G.shadow(0,.092,-.246,w,1.571)
      B(0,.091,-1.39,w,.019,.118,wire,'metal')
    }
    // Small stepped blocks on either side of a strip of stair glazing.
    for(let k of pair){
      const tall=k>0,n=tall?5:4,bays=tall?5:4,width=tall?13.174:10.54
      const cx=k*(w-width)*.5,h=n*step+.322
      B(cx,h*.5-.061,D*.5,width,h+.122,D,tall?red:rich,'brick')
      B(cx,h+.221,D*.5,width+.17,.468,D+.216,wire,'metal')
      // A shallow pitch and capped gable in quiet blue-grey.
      R(cx,h+.967,D*.5,width+.19,1.064,D+.306,slate,'slate')
      B(cx,h,-.036,width+.106,.158,.373,buff,'stone')
      if(mid){
        B(cx,.316,.045,width,.656,.307,0x754936,'brick')
        B(cx,3.015,-.012,width,.17,.26,sill,'stone')
        B(cx,h+.364,.017,width+.207,.081,.253,zinc,'metal')
        B(cx,h+.046,D*.5,width+.179,.09,D+.329,wire,'metal')
        B(cx,h+1.502,D*.5,width+.161,.097,.168,zinc,'metal')
        if(near){
          B(cx,.682,-.053,width,.083,.226,buff,'stone')
          B(cx,h-.187,-.027,width,.074,.168,rich,'brick')
          for(let j of pair){
            const x=cx+j*(width*.5-.176)
            B(x,h*.5,-.092,.116,h,.109,wire,'metal')
            B(x,h-.137,-.081,.201,.276,.182,zinc,'metal')
          }
          for(let j of [-1.85,1.83]){
            B(cx+j,h+1.284,3.21,.741,.518,.694,zinc,'metal')
            B(cx+j,h+1.566,3.21,.873,.066,.81,wire,'metal')
          }
        }
      }
      // Wider room windows at the ends of the clusters. The room shader
      // supplies curtains, furniture and variation in occupants' lights.
      for(let i=0;i<bays;i++){
        const pitch=width/bays,x=cx+k*((i+.5)*pitch-width*.5),shared=i===bays-1
        const a=shared?1.845:1.305
        if(shared)B(x,h*.5,-.053,2.242,h-.18,.134,sill,'stone')
        for(let r=0;r<n;r++){
          const y=1.856+r*step,z=shared?-.141:-.026,b=shared?1.956:1.536
          A(x,y,z,a,b,glass,'sash')
          if(mid&&shared&&r>0)A(x,y-.587,z-.16,a+.029,.867,wire,'rail')
          if(near){
            B(x,y-b*.5-.05,z-.009,a+.211,.09,.201,shared?wire:sill,'stone')
            if(shared&&r>0)B(x,y-.145,z-.155,a+.119,.062,.079,wire,'metal')
            else B(x,y+b*.5+.088,z+.018,a+.293,.179,.127,buff,'stone')
            if(shared&&r>0){
              for(let edge of pair)B(x+edge*.907,y-.58,z-.163,.047,.904,.073,wire,'metal')
            }
          }
        }
      }
      // The return faces Upper York Street. Keep some visible life on
      // the yard elevation even though the rest of the complex is omitted.
      if(mid){
        const u=k*w*.5
        B(u,.317,D*.5,.081,.648,D,0x754936,'brick')
        B(u,3.015,D*.5,.169,.168,D+.042,sill,'stone')
        B(u,h,D*.5,.141,.156,D+.084,buff,'stone')
        if(near){
          B(u,.682,D*.5,.099,.082,D+.046,buff,'stone')
          for(let j of pair)B(u+k*.081,h*.5,D*.5+j*4.307,.11,h,.116,wire,'metal')
          B(u+k*.061,1.134,D*.5,.105,1.354,.859,zinc,'metal')
          A(u+k*.123,1.282,D*.5,.701,.392,wire,'rail',k*pi*.5)
          A(u+k*.123,.934,D*.5,.701,.046,wire,'metal',k*pi*.5)
          if(k<0)S(u-.092,2.732,1.344,2.269,.242,'UPPER YORK STREET',brand,paint,-pi*.5)
        }
      }
      for(let r=0;r<n;r++){
        const y=1.856+r*step
        for(let j of pair){
          const z=D*.5+j*1.901
          A(k*(w*.5+.032),y,z,1.482,1.526,glass,'sash',k*pi*.5)
          if(near){
            B(k*(w*.5+.052),y-.826,z,.185,.106,1.655,buff,'stone')
            if(r===n-1)B(k*(w*.5+.043),y+.824,z,.167,.12,1.694,buff,'stone')
          }
        }
        if(mid)for(let i=0;i<bays;i++)A(cx+width*((i+.5)/bays-.5),y,D+.051,1.445,1.531,glass,'sash',pi)
      }
    }
    T(lift,0,0)
    B(0,7.831,D*.5-.137,3.092,15.82,D+.287,wire,'metal')
    B(0,15.836,4.213,3.562,.204,9.394,zinc,'metal')
    B(0,9.294,-.305,2.411,12.189,.083,0x386478,'darkglass')
    B(0,1.443,-.327,2.601,2.813,.107,brand,'metal')
    B(0,2.897,-.666,3.183,.139,1.027,zinc,'metal')
    if(mid){
      for(let k of pair){
        B(k*1.298,9.265,-.378,.144,12.542,.147,zinc,'metal')
        B(k*.429,9.281,-.367,.063,12.34,.083,zinc,'metal')
        A(k*.546,1.465,-.408,.982,2.41,0x253847,'darkglass')
      }
      for(let i=1;i<5;i++){
        const y=3.133+step*i
        B(0,y,-.351,2.591,.596,.082,0x557f88,'metal')
        if(near){
          A(0,y-1.318,-.356,.736,1.879,0x55747c,'glass')
          B(0,y+1.144,-.378,2.611,.055,.076,zinc,'metal')
          B(0,y-.297,-.389,2.618,.069,.113,zinc,'metal')
        }
      }
      B(0,3.383,-.39,3.101,.718,.158,brand,'metal')
      S(0,3.375,-.487,2.606,.453,'Liberty Park',brand,paint)
      if(near){
        B(0,.149,-.631,2.654,.143,.707,0xa19581,'stone')
        B(0,2.811,-.906,1.793,.035,.146,0xffdbb4,'lamp')
        for(let k of pair){
          B(k*1.278,3.113,-.744,.058,.046,.873,wire,'metal',0,-.504)
          B(k*.114,1.243,-.455,.042,.611,.049,paint,'metal')
          B(k*.537,.447,-.439,.954,.356,.045,zinc,'metal')
          A(k*.543,1.319,-.452,.936,.056,paint)
          A(k*.543,1.704,-.452,.936,.031,paint)
        }
        S(-.52,1.961,-.459,.774,.189,'Residents only',brand,paint)
        B(1.297,1.357,-.44,.24,.476,.134,zinc,'metal')
        A(1.294,1.402,-.531,.148,.145,ink)
        A(1.294,1.251,-.531,.061,.029,0x6ce390,'lit')
        // A move-in notice in a glazed frame, on the tall wing.
        B(4.058,1.307,-.101,.866,.544,.108,wire,'metal')
        A(4.058,1.307,-.167,.794,.481,paint)
        S(4.058,1.449,-.178,.752,.126,'Liberty Living',brand,paint)
        S(4.058,1.286,-.178,.668,.137,'Welcome',paint,brand)
        S(4.058,1.153,-.178,.693,.082,'AUTUMN 2018',paint,ink)
      }
    }
    P()
  })
}
libertyPark(orient(butts,69,-8.43,PI))
// York Street starts by the old car park parcel and runs up to the
// surviving multi-storey. It is a service yard, outside the bus graph.
function deck(o){
  const w=59.8,d=24,grey=0x9b9488
  plot(o,w,d,11.67,'Queens Road car park',lod=>{
    B(0,4.783,d*.5,w-7.335,9.48,d-6.499,0x39383b)
    for(let k of [0,1,2,3,4]){
      const y=.16+k*2.588
      B(0,y,d*.5,w,.316,d,grey,'stone')
      for(let side of both){
        B(0,y+.508,side<0?.248:d-.248,w,.913,.478,stone,'stone')
        B(side*(w*.5-.224),y+.501,d*.5,.438,.901,d,stone,'stone')
        if(lod<2){
          B(0,y+1.093,side<0?.223:d-.223,w,.071,.095,iron,'metal')
          if(!lod&&k>0&&k<4)for(let i=-2;i<=2;i++){
            const x=i*10.54+k*.627
            light(x,y+2.312,side<0?1.738:d-1.738,2.42)
          }
        }
      }
    }
    for(let k of both){
      for(let i=-5;i<=5;i++)B(5.937*i,5.329,k>0?d-.392:.392,.511,10.763,.719,grey,'stone')
      for(let i=-1;i<=1;i++)B(k*(w*.5-.365),5.343,d*.5+i*6.019,.709,10.807,.543,grey,'stone')
    }
    B(-20.871,5.962,d-4.44,7.879,12.171,7.631,slate,'brick')
    if(lod===2)return
    B(-20.892,5.418,-.121,7.494,1.662,.365,blue,'metal')
    S(-20.892,5.69,-.318,6.41,.563,'P   QUEENS ROAD',blue,white)
    S(-20.892,5.053,-.318,6.39,.389,'PAY ON FOOT   •   24 HRS',blue,white)
    // Cars on the upper decks are silhouettes behind the guard walls.
    if(!lod)for(let [x,k] of [[-25.5,2],[-21.3,1],[-16.4,3],[-5.3,4],[16.81,4]]){
      cast.car({type:'hatch',x,z:2.94,y:.326+k*2.588,yaw:k%2?0:PI,seed:1421+k},2)
    }
    T(-w/2,0,d*.5,-H)
    B(0,1.594,-.265,10.46,3.162,.784,0x252632)
    B(0,3.121,-.523,10.88,.693,.881,blue)
    S(0,3.121,-.989,9.661,.506,'QUEENS ROAD   /   PARKING',blue,ivory)
    for(let k of both){
      B(k*2.51,2.531,-.912,4.907,.207,.223,0xebc962)
      B(k*2.51,.876,-.961,4.963,.141,.195,white)
      if(!lod)for(let j=-3;j<=3;j++)B(k*2.51+j*.725,.876,-1.075,.337,.144,.073,red)
    }
    P()
  })
  solid(o,-w/2-.49,d/2,.983,10.63)
}
deck(at(butts,109.2,36.2))
function fencedParcel(){
  const o=at(butts,86.388,10.159),w=23.1,d=22.6
  solid(o,0,d/2,w,d)
  feature(o,27,lod=>{
    B(0,.054,d/2,w,.084,d,0x756d66,'paving')
    for(let k of [0,1,2,3]){
      const length=k%2?d:w
      T(0,0,d/2,k*H);T(0,0,-(k%2?w:d)*.5)
      B(0,.321,0,length,.724,.211,0x8b7669,'stone')
      if(lod<2){
        B(0,1.392,0,length,1.492,.061,0x4b5b57,'rail')
        B(0,1.942,0,length,.086,.081,iron,'metal')
        for(let i=-4;i<=4;i++)B(length*i/8,1.138,0,.095,2.124,.092,iron,'metal')
      }
      P();P()
    }
    if(!lod){
      for(let k of both){
        B(k*6.936,1.533,-.094,1.048,.732,.073,white)
        S(k*6.936,1.727,-.141,1.006,.219,'DANGER',red,white)
        S(k*6.936,1.412,-.141,.952,.193,'KEEP OUT',white,iron)
      }
      for(let j=0;j<13;j++)E(9.947*sin(j*4.681),.533,6.862+5.43*cos(j*2.597),2.336,1.011+.371*sin(j),1.382,0x685f3a,'leaf')
    }
  })
}
fencedParcel()
feature(at(butts,68.436,7.023),46,lod=>{
  apron(10.95,46,23)
  B(0,.041,22.6,7.104,.067,45.107,0x565a61,'road')
  B(5.317,.043,40.736,3.593,.079,10.68,0x55575b,'road')
  B(8.865,.028,40.736,3.481,.104,10.68,0x55575b,'road')
  for(let k of both){
    const z=k>0?17.623:22.705
    B(k*3.661,.072,z,.183,.133,z*2,ash,'stone')
    if(lod<2)for(let a of [3.205,3.383])B(k*a,.079,z,.062,.006,z*2,0xe6bc58)
  }
  if(!lod)for(let x=-1;x<=1;x++){
    B(x*1.011,.081,.863,.476,.01,.144,ivory)
    B(x*1.011,.081,1.099,.476,.01,.144,ivory)
  }
})
function hotel(o){
  const crimson=0xa22130
  for(let k of both)solid(o,3.553*k,-3.348,.239,.239)
  solid(o,0,-.732,6.463,1.471)
  feature(o,18,lod=>{
    B(0,1.794,-.746,6.464,3.483,1.486,0x43494d,'metal')
    for(let k of both){
      B(3.553*k,1.953,-3.348,.239,3.827,.239,steel,'metal')
      A(2.223*k,1.722,-1.512,1.604,2.944,smoke,'display')
      A(.653*k,1.541,-1.517,1.218,2.816,0x3d4c58,'glass')
      B(k*1.336,1.634,-1.532,.112,3.183,.156,steel,'metal')
      B(k*.091,1.353,-1.586,.073,.636,.086,brass,'metal')
    }
    B(0,3.812,-2.132,9.122,.613,4.358,crimson,'metal')
    S(0,3.831,-4.335,5.863,.524,'R A M A D A',crimson,white)
    B(0,3.476,-2.132,9.207,.109,4.441,iron,'metal')
    if(lod<2){
      for(let j=-2;j<=2;j++)light(j*1.704,3.388,-3.689,.647)
      S(0,3.181,-1.535,3.673,.237,'H O T E L   &   S U I T E S',iron,ivory)
      for(let k of both){
        B(k*2.269,1.257,-1.547,1.576,.098,.054,ivory)
        B(k*.672,1.131,-1.551,1.207,.08,.059,white)
      }
    }
  })
}
const steel=0x968d82,brass=0xc7a059
hotel(at(butts,111,17))
function kitchen(o){
  const w=17.13,d=15.687,clay=0x89352c,shale=0x2b393e
  plot(o,w,d,4.53,'Queens Road Mediterranean Kitchen',lod=>{
    B(0,2.108,d/2,w,4.332,d,shale,'stone')
    B(0,4.279,d/2,w+.184,.381,d+.194,0x74675e,'metal')
    B(0,3.657,-.18,w+.122,.938,.416,shale,'metal')
    B(0,.293,-.123,w,.565,.324,clay,'brick')
    if(lod<2){
      S(-.266,3.816,-.405,7.572,.473,'Q U E E N S   R O A D',shale,white)
      S(-.266,3.394,-.412,7.209,.237,'MEDITERRANEAN   KITCHEN',shale,gold)
    }
    for(let i=-3;i<=3;i++){
      const x=i*2.416
      A(x,1.883,-.114,2.332,2.593,smoke,'display')
      B(x-1.197,1.951,-.196,.105,2.894,.428,steel,'metal')
      if(!lod){
        A(x,1.068,-.159,2.322,.536,0x75312b,'cloth')
        B(x,1.301,-.239,1.873,.096,.143,stone)
        B(x,2.821,-.25,.037,.582,.084,coal)
        C(x,2.472,-.256,.417,.217,.201,0xd8954e,'metal')
        light(x,2.358,-.262,.213)
      }
      if(lod<2)A(w*.5+.104,1.899,d*.5+i*2.013,1.813,2.466,smoke,'display',H)
    }
    if(lod<2){
      B(0,3.246,-.449,w+.271,.163,.971,clay)
      light(0,3.109,-.731,w-.08)
      S(0,1.616,-.205,2.221,.199,'BREAKFAST  •  SUPPER',shale,ivory)
    }
  })
}
kitchen(at(butts,130.365,15.161))
// One continuous slab above the kerb. The drop-off is open to players.
feature(at(butts,106,6.767),42,lod=>{
  apron(73.72,29.51,14.773)
  B(4,.032,3.937,32.734,.092,6.989,0x676967,'road')
  if(lod<2){
    for(let i=-9;i<=9;i++)B(4+1.59*i,.086,3.692,1.073,.011,.093,0xe6c255)
    B(4,.079,7.536,32.776,.144,.213,stone,'stone')
  }
})
const receptionLamp=at(butts,111,13.743)
world.lights.push([receptionLamp.x,3.287,receptionLamp.z,1.35])
// Upper York Street and the odd numbers on the south frontage.
// The broad 7–9 unit lies next to a narrower residential bay at No. 5.
function south(o){
  const w=59.93,d=10.7,top=6.48
  const units=[
    [27,6,'BLUE ROOSTER',0x29437e,0x974b36],
    [21,6,'TAILOR',0x35332c,0xe9ded1],
    [15,6,'PIZZA',0x984331,0xc2926d],
    [9,6,'ESPRESSO',0x633b34,0x98432b],
    [3,6,'M I N T',0x244b49,0x97432a],
    [-3,6,'ACCOUNTS',0x294562,0xd6ccb8],
    [-12,12,'A K B A R S',0x312826,0xefe7d5],
    [-21,6,'',0x3b503f,0x924d34],
    [-27,6,'K E B A B',0x683126,0x9c4933]
  ]
  plot(o,w,d,8.97,'The Butts · 3–21',lod=>{
    R(0,7.671,d/2,w+.118,2.414,d+.214,slate,'slate')
    B(0,6.438,-.134,w+.075,.189,.177,coal,'metal')
    B(0,3.194,-.069,w,.21,.267,stone,'stone')
    apron(w,1.77)
    for(const [west,width,name,c,col] of units){
      const x=-west
      const n=width/3,special=n===4
      T(x,0,0)
      B(0,3.174,d/2,width-.02,6.59,d,col,'brick')
      for(let j=0;j<n;j++){
        const dx=3*(j+.5)-width/2
        A(dx,4.821,-.056,1.511,1.845,smoke,'sash')
        if(lod!==2)B(dx,3.812,-.117,1.708,.176,.251,buff,'stone')
        if(!lod){
          B(dx,5.852,-.104,1.774,.184,.299,x>0?ivory:brick,'brick')
          A(dx,4.681,d+.043,1.418,1.641,smoke,'sash',PI)
          A(dx,1.522,d+.064,1.464,2.234,bark,'wood',PI)
        }
      }
      if(abs(x)%4===1||special){
        const dx=width*.5-.38
        B(dx,8.764,5.21,.737,1.742,1.32,brick,'brick')
        if(!lod)for(let k of both)C(dx,9.813,5.21+k*.241,.302,.511,.302,0xbc6c46,'brick')
      }
      if(!name){
        B(-1.581,1.324,-.079,1.268,2.554,.267,c,'wood')
        A(1.112,1.842,-.115,1.823,1.675,smoke,'sash')
        B(-1.594,2.661,-.196,1.694,.146,.524,ivory,'stone')
        if(!lod){
          S(-1.581,1.838,-.221,.34,.311,'5',c,gold)
          A(-1.581,1.081,-.228,.26,.057,gold,'metal')
        }
        P();continue
      }
      B(0,1.513,-.103,width-.25,3.072,.34,c,'wood')
      B(0,2.753,-.307,width-.119,.748,.187,c,'wood')
      if(lod<2)S(0,2.788,-.415,special?6.896:4.816,.561,name,c,special?gold:ivory)
      const door=special?0:-2.064
      A(door,1.239,-.291,special?2.183:1.218,2.322,smoke,'darkglass')
      for(let k of special?both:[1]){
        const dx=special?k*3.476:.747
        A(dx,1.422,-.303,special?4.272:3.963,1.759,smoke,'display')
        B(dx,.5,-.299,special?4.461:4.057,.158,.224,ash,'stone')
        if(!lod){
          B(dx,1.444,-.362,.07,1.817,.076,c)
          B(dx,1.912,-.367,special?4.395:4.041,.074,.096,c)
          if(special)S(dx,1.32,-.369,3.284,.253,'INDIAN   CUISINE',c,gold)
        }
      }
      if(lod<2){
        B(door+.526,1.104,-.39,.059,.357,.093,gold,'metal')
        B(-width/2+.016,3.297,-.102,.082,6.321,.114,iron,'metal')
        if(special||x===-27||x===-9)B(0,2.338,-.616,width-.139,.168,.881,c,'cloth',0,-.174)
        if(!lod){
          B(door,.536,-.352,special?2.214:1.199,.871,.093,c)
          if(special){
            B(0,1.529,-.398,.066,2.186,.117,gold,'metal')
            B(-.533,1.105,-.39,.044,.331,.079,gold,'metal')
          }
          light(0,2.274,-.465,width-.379)
        }
      }
      P()
    }
    if(!lod){
      T(w*.5,0,d*.5,H)
      S(-4.129,3.471,-.074,2.082,.251,'UPPER YORK ST',blue,ivory)
      for(let j of both)pair(j*2.316,4.914,-.073,1.372,1.562)
      P()
    }
  })
}
south(orient(butts,123,-8.479,PI))
function orchid(o){
  const w=13.914,d=12.35,deep=0x203e66
  plot(o,w,d,8.91,'Blue Orchid',lod=>{
    B(0,3.383,d*.5,w,6.987,d,0xdac8b7,'stone')
    R(0,7.949,d*.5,w+.157,2.249,d+.303,slate,'slate')
    B(0,3.578,-.031,w+.16,.956,.284,deep,'wood')
    S(0,3.7,-.194,7.883,.511,'B L U E   O R C H I D',deep,ivory)
    B(0,1.556,-.138,w,3.141,.284,deep)
    A(0,1.652,-.299,2.041,2.885,smoke,'darkglass')
    for(let k of both){
      A(3.818*k,1.806,-.318,4.947,2.093,smoke,'display')
      for(let j of [1,2])pair((j*3-1.471)*k,5.228,-.061,1.647,1.638)
      if(lod<2){
        B(3.816*k,.727,-.223,5.136,.136,.401,stone)
        B(.584*k,1.478,-.371,.068,.586,.059,gold,'metal')
        for(let j of [2.914,4.689])B(k*j,1.764,-.356,.163,2.692,.136,deep)
      }
      if(!lod){
        T(k*w/2,0,d/2,k*H)
        for(let j=-1;j<=1;j++)pair(j*3.348,5.138,-.085,1.383,1.746)
        if(k>0)S(-4.533,3.338,-.076,2.016,.284,'YORK STREET',blue,ivory)
        P()
      }
    }
    if(lod<2){
      S(0,3.281,-.211,5.337,.206,'THAI   &   INDIAN CUISINE',deep,buff)
      B(0,3.071,-.425,w+.112,.112,.865,iron)
      light(0,2.996,-.643,w-.114)
    }
    apron(w,1.755)
  })
}
orchid(at(butts,55.732,8.435))
feature(at(butts,87.778,-6.713),26,lod=>{
  apron(10.478,24.942,-12.518)
  B(0,.032,-12.562,7.315,.092,24.892,0x575657,'road')
  for(let k of both){
    B(k*3.737,.075,-12.516,.176,.113,24.824,stone,'stone')
    if(lod<2)for(let i of [3.338,3.487])B(i*k,.088,-12.521,.068,.009,24.723,0xf3c652)
  }
  for(let i=-2;i<=2;i++){
    C(i*1.583,.574,-24.363,.131,1.063,.131,iron)
    if(!lod)C(i*1.583,.933,-24.363,.148,.113,.148,white)
  }
})
for(let i=-2;i<=2;i++)solid(butts,87.778+i*1.583,-31.076,.148,.148)
feature(at(butts,123,-23.199),32,lod=>{
  apron(59.942,8.314,0)
  if(!lod){
    for(let j=-8;j<=8;j++)B(j*3.177,.076,-.664,.09,.01,4.002,ivory)
    B(0,.076,1.333,50.887,.01,.067,ivory)
  }
})
feature(at(butts,48.946,-10.536),10,()=>apron(12.817,7.393,0))
feature(at(butts,47.639,14.137),10,()=>apron(2.181,14.365,0))
feature(at(butts,29.923,12.129),10,()=>{
  apron(4.731,10.695,0)
  B(0,.251,4.887,4.612,.364,.718,bark,'wood')
  E(0,.617,4.887,4.79,.929,.729,0x6f7438,'leaf')
})
solid(butts,29.923,17.016,4.612,.675)
atlas.butts={door,plots,fixtures,surfaces}
})()
