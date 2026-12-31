// Tess D · The two civic fronts on the walk down to Victoria Bridge.
// Local +X follows the facade, +Z runs into the building from the kerb.
// See PARADE-CIVIC.md for the evidence behind each elevation.
;(()=>{
'use strict'
const {box:B,cyl:C,cone:K,ball:E,roof:R,push:T,pop:P,sign:S}=G
const {sin,cos,hypot,atan2,PI}=Math,side=[-1,1],H=PI*.5
const stone=0xd0b79a,cream=0xe5d5b9,edge=0xf2e8d7,damp=0x887465,shadow=0x6a584e,
  roof=0x343944,iron=0x272b30,brass=0xe2b268,light=0xffdf9a,sky=0x385061,deep=0x273444,
  timber=0x553228,white=0xece3ce,brick=0xa65243,front=0xb48469,slate=0x45454a
const station=(j,n,l)=>((j+.5)/n-.5)*l
function wall(x,w,h,z,d,c=brick,m='brick'){B(x,h*.5,(z+d)*.5,w,h,d-z,c,m)}
const band=(x,y,z,w,h,d,c=cream)=>B(x,y,z,w,h,d,c,'stone')
const rim=(x,y,z,w,h,c)=>band(x,y,z,w,h,.22,c)
function tilt(x,y,X,Y,z,r,d,c){
  B((x+X)*.5,(y+Y)*.5,z,hypot(X-x,Y-y)+.015,r,d,c,'stone',0,0,atan2(Y-y,X-x))
}
// A true semicircular fanlight in lieu of overlapping the shaft with
// a full cylinder. Each instanced mesh is aligned in the window plane.
;(()=>{
  const half=[],ring=[],sunburst=[],baluster=[]
  function fan(m,a,b,c){m.push(...a,0,0,0,-1,...b,0,0,0,-1,...c,0,0,0,-1)}
  function quad(m,a,b,c,d){fan(m,a,b,c);fan(m,a,c,d)}
  function arc(m,r,R,n=18){
    for(let i=0;i<n;i++){
      const p=(u,k)=>[k*cos(u*PI/n),k*sin(u*PI/n)]
      if(r)quad(m,p(i,r),p(i+1,r),p(i+1,R),p(i,R))
      else fan(m,[0,0],p(i+1,R),p(i,R))
    }
  }
  arc(half,0,.5);arc(ring,.494,.569)
  arc(sunburst,.152,.169,12)
  for(let i=1;i<8;i++){
    const a=i*PI/8,p=(k,y)=>[k*cos(a)-y*sin(a),k*sin(a)+y*cos(a)]
    quad(sunburst,p(.16,-.008),p(.16,.008),p(.51,.008),p(.51,-.008))
  }
  // Relief vase profile repeated below the capping stones. A single
  // strip carries eight urns with a foot, waist and head.
  for(let i=0;i<8;i++){
    const profile=[[0,.21],[.33,.352],[.774,.137],[1,.278]]
    for(let j=1;j<profile.length;j++){
      const p=(k,s)=>[station(i,8,1)+s*profile[k][1]/8,profile[k][0]]
      quad(baluster,p(j-1,-1),p(j,-1),p(j,1),p(j-1,1))
    }
  }
  G.define('spaFan',half);G.define('spaRing',ring);G.define('spaRays',sunburst);G.define('spaUrns',baluster)
})()
function fan(x,y,z,w,m,trim,detail){
  G.spaFan(x,y,z,w,w,1,deep,m)
  G.spaRing(x,y,z-.02,w,w,1,trim,'stone')
  if(detail){
    G.spaRays(x,y,z-.047,w,w,1,white)
    band(x,y+w*.264*2,z-.066,.11*w,.138*w,.182,trim)
    band(x,y,z-.066,w*1.09,.117,.179,trim)
  }
}
function balusters(x,y,z,w,h,n){
  band(x,y,z,w,.153,.366,stone)
  band(x,y+h,z,w+.094,.161,.43,cream)
  for(let i=0;i<n;i++)G.spaUrns(x+station(i,n,w),y+.032,z,w/n,h-.073,1,cream,'stone')
  for(let i=0;i<=n;i++)band(x+(i/n-.5)*w,y+h*.5,z,w/n*.155,h,.34,stone)
}
function lantern(x,y,z){
  T(x,y,z)
  K(0,.394,0,.528,.281,.528,iron,'metal')
  C(0,0,0,.408,.514,.408,light,'lamp')
  C(0,-.263,0,.421,.095,.421,iron,'metal')
  E(0,-.403,0,.147,.212,.147,iron,'metal')
  for(let s of side)B(.162*s,0,-.124,.028,.56,.033,iron)
  P()
}
function twinDoors(x,z,y,w,h,c,detail){
  B(x,y+h*.5,z,w,h,.116,c,'wood')
  for(let s of side){
    const X=x+s*w*.25
    B(X,y+h*.635,z-.082,w*.403,h*.544,.066,deep,'darkglass')
    B(X,y+h*.687,z-.133,w*.448,.057,.072,c,'wood')
    if(!detail)continue
    const panel=(u,v,a,b)=>B(X+u,y+v,z-.11,a,b,.067,c,'wood')
    panel(0,h*.19,w*.398,h*.25)
    B(X,y+h*.19,z-.152,w*.321,h*.168,.033,shadow,'wood')
    B(X,y+h*.516,z-.144,.047,h*.297,.061,c,'wood')
    panel(-s*w*.237,h*.5,.049,h)
    B(X,y+h*.337,z-.141,w*.417,.064,.12,c,'wood')
    B(X,y+.2,z-.147,w*.376,.123,.046,brass,'metal')
    B(x+s*w*.06,y+h*.421,z-.154,.091,.514,.068,iron,'metal')
    C(x+s*w*.06,y+h*.421,z-.232,.058,.342,.058,brass,'metal')
    for(let a of side)C(x+s*w*.06,y+h*.421+a*.165,z-.192,.056,.103,.056,brass,'metal',0,H)
  }
}
const hall=atlas.buildings.find(b=>b.type==='townhall')
const baths=atlas.buildings.find(b=>b.type==='pump')
function uplights(b,spots){
  const a=cos(b.yaw),c=sin(b.yaw)
  b.floodlights=spots.map(([x,y,z,p])=>[b.x+x*a-(z-b.d/2)*c,y,b.z+x*c+(z-b.d/2)*a,p])
}
uplights(hall,[[-2.45,3.25,-.7,1.43],[2.45,3.25,-.7,1.43],[-15,5.9,-1.62,1.65]])
uplights(baths,[-16.19,-8.11,0,8.11,16.19].map(x=>[x,3.61,.97,1.39]))
// The clock and its weather cap are set back behind the southern oriel.
const dial={x:-14.68,y:25.08,z:5.89,side:7.02}
const face=-dial.side*.5
function hands(hour,a){
  if(!a||hypot(a.x-hall.x,a.z-hall.z)>235)return
  T(hall.x,0,hall.z,hall.yaw)
  for(let k=0;k<4;k++){
    T(dial.x,dial.y,dial.z-hall.d/2,k*H)
    for(const [period,length,depth,width] of [[1,1.44,.397,.095],[12,1.014,.465,.164]]){
      const angle=-hour*2*PI/period
      B(.407*length*sin(angle),.407*length*cos(angle),face-depth,width,1.186*length,.074,iron,'metal',0,0,-angle)
    }
    P()
  }
  P()
}
function turret(lod){
  T(dial.x,0,dial.z)
  const tube=(y,h,w,c)=>band(0,y,0,w,h,w,c)
  B(0,23,0,dial.side,15,dial.side,brick,'brick')
  for(const [y,h,w,c] of [[19.3,.45,7.68],[22.51,.32,7.39],[27.73,.36,7.6],[28.21,.53,8.16],[29.38,.27,8.03],[33.51,.416,7.65],[33.91,.27,7.84]])tube(y,h,w,c)
  for(let i of side)for(let j of side){
    band(i*3.19,25.41,j*3.19,.91,16.43,.91,stone)
    band(i*3.19,34.65,j*3.19,.76,1.37,.76)
    K(i*3.19,35.94,j*3.19,.71,1.3,.71,stone,'stone')
  }
  for(let i=0;i<4;i++){
    T(0,0,0,i*H)
    if(lod!==2)C(0,dial.y,face-.08,4.415,.198,4.415,cream,'stone',0,H)
    C(0,dial.y,face-.18,3.81,.186,3.81,iron,'metal',0,H)
    C(0,dial.y,face-.264,3.413,.116,3.413,white,'lamp',0,H)
    if(!lod)for(let j=0;j<12;j++){
      const t=j*PI/6
      B(-sin(t)*1.399,dial.y+cos(t)*1.399,face-.345,j%3?.116:.213,.349,.037,iron,'metal',0,0,t)
    }
    if(lod<2)G.spaUrns(0,28.442,face-.365,7.48,.917,1,cream,'stone')
    for(let j of [-1,0,1]){
      B(j*1.52,31.06,face,1.12,2.78,.085,iron)
      if(!lod){
        G.spaFan(j*1.52,32.44,face-.043,1.12,1.12,1,iron)
        G.spaRing(j*1.52,32.44,face-.091,1.12,1.12,1,cream,'stone')
        if(!lod)for(let h=0;h<6;h++)B(j*1.52,30+.41*h,face-.101,1.063,.102,.124,0x504947,'wood')
      }
    }
    P()
  }
  B(0,31.16,0,6.94,4.53,6.94,brick,'brick')
  E(0,34.47,0,8.31,7.82,8.31,roof,'slate')
  K(0,38.11,0,5.314,3.58,5.314,roof,'slate')
  C(0,39.12,0,2.162,.241,2.162,stone,'stone')
  C(0,39.96,0,1.385,1.73,1.385,iron,'metal')
  K(0,41.484,0,2.11,1.88,2.11,roof,'slate')
  E(0,42.519,0,.503,.613,.503,brass,'metal')
  C(0,43.14,0,.084,1.72,.084,iron,'metal')
  P()
}
function townHall(b,lod){
  const {w,d}=b,near=lod===0,far=lod===2
  // Five bays, with a projecting centre and two different end windows.
  wall(0,w,15.1,1.94,d)
  R(0,17.08,d*.5+1,w,4.28,d-1.62,roof,'slate')
  band(0,15.073,d*.5+.944,w+.341,.351,d-1.35)
  turret(lod)
  function pediment(x,y,z,width,rise){
    const p=[x-width/2,y,z],q=[x,y+rise,z],r=[x+width/2,y,z]
    G.tri(p,q,r,stone,'stone')
    const radius=width*.048
    rim(x,y,z-.09,width+.174,radius,edge)
    if(!far)for(let s of side)tilt(x,y+rise,x+s*width*.5,y,z-.142,radius,.256,cream)
  }
  function mullion(x,y,z,width,height,n,upper,trim=cream){
    if(!near){
      B(x,y+height*.5,z,width,height,.121,sky,n>1?'sash':'darkglass')
      if(!far&&height>2)rim(x,y,z-.098,width+.231,.177)
      return
    }
    B(x,y+height*.5,z,width,height,.121,sky,'darkglass')
    for(let i=0;i<=n;i++)band(x+width*(i/n-.5),y+height*.5,z-.123,i===0||i===n?.162:.115,height+.05,.217,trim)
    band(x,y+height*.667,z-.142,width,.137,.221,trim)
    if(upper)band(x,y+height*.275,z-.14,width,.118,.203,trim)
    band(x,y+height,z-.095,width+.285,.234,.295,trim)
    band(x,y,z-.089,width+.391,.181,.411,trim)
    for(let i=0;i<n;i++)B(x+station(i,n,width),y+.474*height,z-.087,width/n,.05,.057,white)
  }
  function end(x,s){
    wall(x,7.536,15.68,.55,5.39)
    R(x,17.22,4.09,7.47,3.34,7.69,roof,'slate',H)
    mullion(x,1,.5,4.35,3.31,3,false)
    if(s>0){
      mullion(x,6.109,.507,4.369,3.796,3,false)
      fan(x,9.905,.426,4.369,'darkglass',cream,!far)
    }else{
      // Shallow five-sided oriel, with two transoms on every face.
      for(let i=-2;i<=2;i++){
        const r=i*.363
        T(x+2.565*sin(r),0,2.036-2.565*cos(r),r)
        mullion(0,6.081,0,.937,5.648,1,true)
        if(near){
          band(0,5.818,0,1.015,.39,.366)
          band(0,11.961,0,1.046,.37,.433)
        }
        P()
      }
      for(let j of side)mullion(x+j*2.603,6.073,.5,.942,5.594,2,true)
    }
    for(let j of side){
      const u=x+j*3.294
      band(u,7.49,.39,.866,14.97,.523,stone)
      if(far)continue
      if(near)for(let k of side)band(u+.247*k,9.07,.05,.347,6.8,.261)
      if(near)for(let i=0;i<7;i++)band(u,.78+i*.63,.056,.911,.51,.246)
      band(u,15.657,.13,.802,1.469,.695)
      K(u,17.309,.13,.686,2.195,.686,stone,'stone')
      E(u,18.477,.13,.266,.304,.266,cream,'stone')
    }
    rim(x,12.62,.193,7.888,.353)
    rim(x,14.822,.137,7.89,.476)
    pediment(x,15.1,.236,5.83,1.88)
  }
  for(let [y,h,c] of [[.392,.784,damp],[5.292,.344,stone],[12.897,.338,cream]]){
    band(0,y,1.893,w,h,.804,c)
    for(let s of side)band(s*14.73,y,.478,7.707,h,.416,c)
    if(near&&y>5){
      rim(0,y+.147,1.439,w,.127,edge)
      for(let s of side)rim(s*14.73,y+.146,.172,7.656,.131,edge)
    }
  }
  for(const s of side){
    end(s*14.73,s)
    for(let j=0;j<3;j++){
      const x=s*(5.49+j*2.064)
      mullion(x,.968,1.912,1.525,3.293,2,false)
      mullion(x,6.124,1.912,1.595,5.543,2,true)
    }
    if(!far){
      mullion(s*7.592,13.391,1.9,3.267,1.823,3,false)
      pediment(s*7.592,15.44,1.776,4.49,1.14)
      for(let z of [8.92,19.314]){
        B(s*11.965,17.815,z,1.345,4.259,1.53,brick,'brick')
        band(s*11.965,19.851,z,1.609,.245,1.75)
      }
    }
    T(s*w*.5,0,d*.5+1.4,s*H)
    for(let j=0;j<6;j++){
      const x=station(j,6,d-3.86)
      if(!far)for(let y of [.983,6.24]){
        const tall=y>5
        B(x,y+(tall?2.712:1.678),-.094,1.883,tall?5.428:3.361,.097,sky,'sash')
        if(near){
          rim(x,y-.026,-.142,2.288,.179)
          rim(x,y+(tall?5.492:3.386),-.139,2.226,.165)
          if(tall)B(x,y+3.768,-.183,1.842,.096,.041,cream)
        }
      }
      else B(x,7.54,-.15,1.812,7.027,.12,sky,'sash')
    }
    if(!far)for(let y of [.72,5.3,12.879])band(0,y,-.116,d-2.411,.359,.395)
    P()
  }
  T(0,0,d,PI)
  if(!far){
    band(0,.516,-.045,w,1.046,.213,damp)
    band(0,5.048,-.071,w,.328,.436)
    band(0,12.982,-.091,w,.312,.443)
    for(let j=0;j<10;j++){
      const x=station(j,10,w-2)
      for(let y of [2.811,9.235])B(x,y,-.121,2.052,y>5?5.63:3.46,.118,deep,'sash')
    }
    band(0,6.817,-.111,6.411,13.636,.365)
    for(let j=-1;j<=1;j++){
      let x=j*1.747
      const y=10.855-Math.abs(j)
      B(x,(2.417+y)*.5,-.345,1.395,y-2.417,.127,deep,'sash')
      fan(x,y,-.422,1.401,'darkglass',stone,near)
    }
  }
  P()
  wall(0,8.421,15.684,1.316,5.84,stone,'stone')
  // Single pillars between the assembly windows, pairs at the corners.
  for(let j=-1;j<=1;j++){
    mullion(j*2.047,6.104,.936,1.651,5.514,2,true)
    if(!far)mullion(j*1.86,13.497,1.223,1.453,1.789,2,false)
  }
  for(let s of side)for(let u of [1.028,3.196,3.896]){
    const x=s*u
    C(x,9.33,.628,.526,6.423,.526,cream,'stone')
    if(near)for(let y of [6.312,12.228])band(x,y,.628,.646,.48,.665,stone)
  }
  pediment(0,15.78,.848,7.855,2.569)
  B(0,17.347,5.428,7.42,3.43,8.184,roof,'slate')
  E(0,18.912,5.428,9.257,3.477,9.258,roof,'slate')
  if(!far){
    G.spaFan(0,15.977,.742,3.614,3.52,1,0x576967)
    G.spaRays(0,15.977,.686,3.614,3.52,1,brass)
    for(const s of side)K(s*3.738,16.932,.44,.583,2.185,.583,stone,'stone')
    band(0,20.239,5.428,5.352,.317,5.815)
    for(let j=0;j<4;j++){
      T(0,0,5.428,j*H)
      B(0,20.931,-2.566,5.169,.955,.073,iron,'rail')
      B(0,21.467,-2.566,5.316,.106,.116,iron,'metal')
      P()
    }
  }
  // The portico stands just inside the solid footprint. Its projecting
  // balcony can overhang the pavement while the walker goes past.
  band(0,5.143,.846,8.966,.536,2.841,stone)
  band(0,4.786,.862,8.821,.17,2.679,damp)
  band(0,5.497,.832,9.178,.205,2.98,cream)
  if(!far)balusters(0,5.619,-.391,8.604,.868,4)
  twinDoors(0,.921,.572,2.928,2.53,timber,near)
  fan(0,3.092,.811,2.898,'darkglass',cream,!far)
  if(far)return
  band(0,2.674,1.329,5.393,4.024,.584,damp)
  S(0,5.14,-.602,4.681,.454,'T O W N   H A L L',stone,iron)
  for(let i=0;i<4;i++){
    const y=.07+i*.145,z=.611+i*.175
    band(0,y,z,5.22,.164,3.728-i*.35,0x9f9483)
    if(near)band(0,y+.068,z-1.826+i*.175,5.286,.053,.13,cream)
  }
  for(let s of side){
    for(let col of [2.642,3.873]){
      const x=s*col
      band(x,2.658,.54,.818,4.294,1.016,stone)
      band(x,.497,.61,1.128,.939,1.153,damp)
      for(let y of [1.05,4.557])band(x,y,.531,1.12,.246,1.113)
      if(near)for(let j=0;j<6;j++)band(x,1.482+.515*j,.563,.933,.399,1.153,cream)
    }
    band(s*1.676,1.824,.953,.329,2.651,.392,stone)
    if(near){
      band(s*1.676,2.996,.88,.459,.177,.53)
      B(s*2.638,3.021,-.181,.059,.099,.626,iron)
      lantern(s*2.638,3.469,-.494)
      B(s*3.874,2.31,-.067,.629,.812,.077,iron,'metal')
      S(s*3.874,2.439,-.123,.562,.138,s<0?'COUNCIL':'WARWICK',iron,brass)
      S(s*3.874,2.212,-.123,.564,.118,s<0?'TOWN HALL':'Learning Grid',iron,white)
    }
  }
}
function pumpRooms(b,lod){
  const {w,d}=b,near=lod===0,far=lod===2,W=w*.5,middle=39.41,wing=.5*(w-middle),ends=(middle+wing)*.5
  const ashlar=0xd1be9f,plinth=0x535054,pine=0x204c42
  wall(0,middle,10.29,3.48,d,ashlar,'stone')
  R(0,11.692,17.265,middle+.155,2.824,d-3.259,roof,'slate')
  band(0,10.132,17.136,middle+.485,.246,d-2.64,cream)
  // Mullions face the camera in each return's own coordinates. Feeding
  // the width of the wall into a sash would fill the aperture with putty.
  function lightBay(x,z,width,blank=false,stained=false){
    const y=4.968,r=width*.5,shade=blank?0xa38e72:stained?0x1a5f66:0x293845
    B(x,3.02,z,width,3.922,.082,shade,blank?'stone':'sash')
    if(blank||far){
      G.spaFan(x,y,z-.054,width,width,1,shade,blank?'stone':'darkglass')
      if(!far)G.spaRing(x,y,z-.093,width,width,1,cream,'stone')
      if(near)rim(x,y,z-.149,width+.28,.127)
    }else fan(x,y,z-.046,width,'darkglass',cream,near)
    if(far)return
    rim(x,1.043,z-.086,width+.384,.157)
    if(!near)return
    band(x,.774,z,width,.331,.131,stone)
    for(let s of side){
      band(x+s*(r+.082),3.03,z-.07,.177,3.899,.234,stone)
      if(!blank&&near)B(x+s*width*.248,3,z-.056,.044,3.805,.066,white)
    }
    if(!blank){
      for(let h of [1.797,2.425,3.995])B(x,h,z-.064,width,.04,.04,white)
      if(stained)for(let i=0;i<7;i++){
        const a=i*PI/6
        B(x+cos(a)*r*.656,y+sin(a)*r*.656,z-.073,.196,.196,.045,[0xc49759,0x4b8884,0xa04c38][i%3],'lit',0,0,a)
      }
    }
  }
  function lilParapet(length,n){
    band(0,.41,-.096,length,.856,.268,plinth)
    band(0,6.269,-.098,length,.197,.197,stone)
    band(0,6.579,-.149,length+.09,.385,.334,cream)
    if(far)band(0,7.312,-.076,length,.642,.321,stone)
    else balusters(0,6.838,-.181,length,.654,n)
    rim(0,7.481,-.319,length,.13)
  }
  function pilaster(x){
    band(x,3.878,-.032,.474,6.013,.393,cream)
    if(near)for(let y of [.964,6.124])band(x,y,-.094,.655,.199,.426,stone)
  }
  for(const s of side){
    wall(s*ends,wing,7.314,.287,d,ashlar,'stone')
    R(s*ends,8.124,d*.5,d-.69,1.929,wing-.13,roof,'slate',H)
    T(s*ends,0,.287)
    lilParapet(wing,2)
    for(let i=0;i<=3;i++){
      const n=wing-.387
      pilaster((i/3-.5)*n)
      if(i<3)lightBay(station(i,3,n),-.043,1.454,false,i===1&&s<0)
    }
    P()
    T(W*s,0,(d+.287)*.5,s*H)
    lilParapet(d-.287,6)
    // From town, an arcade of four openings followed by a separate
    // four-window range. The longer, even run faces the river.
    if(s<0){
      const span=14.649
      for(let i=0;i<8;i++){
        const x=station(i%4,4,span)+(i<4?7.444:-7.606)
        if(i<4)lightBay(x,-.052,2.166,i<2)
        else{
          B(x,3.014,-.053,1.907,3.787,.097,deep,'sash')
          if(!far)rim(x,1.038,-.106,2.269,.166)
          if(!far)rim(x,5.005,-.109,2.17,.155)
          if(!far&&(i===5||i===6))fan(x,5.115,-.141,1.944,'darkglass',cream,near)
        }
      }
      for(let j=0;j<5;j++)pilaster(7.444+(j/4-.5)*span)
      pilaster(-14.73)
    }else{
      for(let j=0;j<=6;j++){
        pilaster((j/6-.5)*(d-1.35))
        if(j<6)lightBay(station(j,6,d-1.35),-.051,2.624)
      }
    }
    P()
  }
  // A lower garden elevation with a doorway and the clerestory beyond.
  T(0,0,d,PI)
  if(!far)for(let s of side){
    for(let j=0;j<5;j++){
      const x=s*(3.951+j*3.388)
      B(x,3.226,-.078,1.74,3.989,.139,sky,'sash')
      if(near)rim(x,1.138,-.092,2.156,.162)
    }
    for(let j=0;j<2;j++)lightBay(s*(ends-1.438+j*2.871),-.06,1.981)
  }
  band(0,.483,-.056,w,.949,.189,plinth)
  band(0,6.181,-.119,w,.216,.244,cream)
  if(!far){
    band(0,.115,-.263,3.155,.228,.59,damp)
    twinDoors(0,-.061,.204,2.672,3.316,pine,false)
  }
  if(!far)for(let j=0;j<9;j++)B(station(j,9,middle),8.147,-.096,2.151,2.176,.092,sky,'sash')
  P()
  // Upper range behind the open portico. Outer bays stand forward.
  for(let j=0;j<9;j++){
    const x=station(j,9,middle),end=!j||j===8,z=end?2.947:3.416
    if(end)wall(x,4.319,10.275,3,4,stone,'stone')
    B(x,8.517,z,1.867,2.421,.14,sky,'sash')
    if(!far)rim(x,7.258,z-.061,2.288,.159,cream)
    if(near)rim(x,9.757,z-.081,2.182,.184,cream)
    if(near)for(let s of side){
      B(x+s*.477,8.514,z-.085,.047,2.351,.033,white)
      B(x,8.514+s*.568,z-.085,1.843,.052,.031,white)
    }
    if(j===4||end){
      if(far)B(x,2.485,z-.116,2.41,3.75,.129,pine)
      else{
        twinDoors(x,z-.113,.49,2.413,3.274,pine,near)
        B(x,4.255,z-.123,2.419,.832,.14,deep,'sash')
      }
      if(near)for(let s of side){
        band(x+s*1.355,2.61,z-.063,.285,4.257,.269,cream)
        band(x+s*1.355,4.735,z-.147,.423,.245,.416,cream)
      }
    }else{
      B(x,2.811,z,1.994,3.357,.142,deep,'sash')
      if(!far)rim(x,1.061,z-.113,2.285,.142)
    }
  }
  band(0,5.324,1.972,middle+.132,.33,3.979,stone)
  band(0,5.904,2,middle+.055,.914,4.044,ashlar)
  band(0,6.492,1.948,middle+.089,.319,4.13,cream)
  band(0,6.717,1.841,middle+.096,.134,4.119,stone)
  if(!far)balusters(0,6.818,.057,middle,.663,12)
  else band(0,7.168,.11,middle,.884,.446)
  // Sixteen Doric shafts in local sandstone. Keep the same rhythm and
  // large caps at all distances, including the view from the bridge.
  function shaft(x){
    const z=.476
    C(x,2.951,z,.679,4.883,.679,front,'stone')
    band(x,5.113,z,.992,.218,.984,0xad8069)
    if(!near)return
    band(x,.632,z,.921,.255,.921,0x976c57)
    for(let y of [.847,4.929])C(x,y,z,.843,.169,.843,front,'stone')
    for(let y of [1.031,4.716])C(x,y,z,.731,.076,.731,0x986b57,'stone')
  }
  for(let i=0;i<12;i++)shaft(station(i,12,30.011))
  for(let s of side)for(let x of [16.292,18.629])shaft(x*s)
  for(let i=0;i<4;i++){
    const start=-1.276+i*.284
    band(0,.058+i*.122,(start+4.43)*.5,middle,.146,4.43-start,i<2?damp:stone)
  }
  if(far)return
  if(near)for(let i=0;i<33;i++){
    const x=station(i,33,middle)
    if(Math.abs(x)>6.437)band(x,5.937,-.074,.326,.743,.212,cream)
  }
  S(0,5.935,-.089,12.461,.592,'R O Y A L   P U M P   R O O M S',ashlar,iron)
  for(let s of side){
    let x=s*15.037,c=s<0?0x236765:0x883b30
    B(x,3.106,.329,1.145,3.86,.079,c,'cloth')
    if(near){
      B(x,4.918,.324,1.367,.078,.119,iron,'metal')
      S(x,4.057,.278,1.027,.316,s<0?'ART':'SPA',c,white)
      S(x,3.597,.276,1.059,.174,s<0?'GALLERY':'LIBRARY',c,white)
      C(x,2.16,.25,.859,.036,.857,white,'stone',0,H)
      C(x,2.16,.226,.743,.032,.741,c,'plain',0,H)
      for(let j=-2;j<=2;j++)B(x+.108*j,2.165,.193,.067,.208+.091*(3-Math.abs(j)),.016,white)
    }
  }
  if(!near)return
  for(let x of [-16.19,-8.11,0,8.11,16.19]){
    C(x,4.893,1.637,.046,.772,.046,iron,'metal')
    lantern(x,4.155,1.637)
  }
  // Geometric border in the pavement of the portico.
  for(let z of [1.255,1.694,2.763])B(0,.509,z,middle,.029,.096,shadow,'stone')
  for(let i=0;i<55;i++)B(station(i,55,middle),.512,1.459,.216,.031,.216,0xb07056,'stone',PI*.25)
}
// Surface height on the outside steps only. Return undefined outside the
// flight, so the usual road, path and grass sampling remains unchanged.
function stair(x,z){
  if(x< -75||x> -34||z< -187||z> -43)return
  if(z< -181){
    const v=x+59
    if(Math.abs(z+184)<=2.635&&v>=-1.304&&v<0)return Math.min(.59,Math.max(0,(v+1.304)*.496))
  }else if(z> -85){
    const a=x-baths.x,c=z-baths.z,co=cos(baths.yaw),si=sin(baths.yaw)
    const v=c*co-a*si+baths.d*.5
    if(Math.abs(a*co+c*si)<=19.706&&v>=-1.28&&v<0)return Math.min(.49,Math.max(0,(v+1.28)*.436))
  }
}
window.paradeCivic={hands,pumpRooms,townHall,stair}
})()
