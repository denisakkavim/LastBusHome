/* Vera • north campus, October 2018. See SCHOLARS.md.
   Entrances are on the centre of the existing lots. A local unit has
   x across the frontage and +z leading away from the public approach. */
(() => {
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L}=G
const {PI,sin,cos,hypot,atan2,round}=Math,Q=PI/2,side=[-1,1]
const ink=0x1d2932,steel=0x65737c,silver=0xa6b0b0,zinc=0x72818a,stone=0xaaa89c,
  ivory=0xece9dc,tile=0xdadbd3,plum=0x503059,cream=0xe1d4ba,slate=0x445968,
  light=0xffe7af,sky=0x628492,wood=0xbd8959,copper=0xbc5d33,
  buff=0xc8b99f,teal=0x246478,wine=0x852e35,blue=0x1a445d,asphalt=0x41484b
const panes=[0x48626b,0x506a74,0x37505d,0x667f83,0x50666d,0x46626a]
const metal=(x,y,z,w,h,d,c=steel)=>B(x,y,z,w,h,d,c,'metal')
const mid=(i,n,w)=>(i+.5)*w/n-w/2

// Common components retain continuity across departments. All elevations,
// including the short end walls, are built from the same orientation.
function faces(w,d,fn){
  fn(w,0)
  T(w/2,0,d/2,Q);fn(d,1);P()
  T(0,0,d,PI);fn(w,2);P()
  T(-w/2,0,d/2,-Q);fn(d,3);P()
}
function door(a,caption,accent=plum,projection=.05,width=6){
  const {lod}=a
  if(lod===2)return
  const r=width/2
  T(0,0,-projection)
  B(0,1.59,-.142,width,3.24,.34,ink,'metal')
  B(0,1.6,-.33,width-.18,2.99,.068,0x39515b,'darkglass')
  metal(0,3.16,-1.02,width+.35,.21,2.15)
  B(0,3.46,-2.024,width+.312,.638,.202,accent)
  const sw=Math.min(width-.22,Math.max(caption.length*.274,3.9))
  L(0,3.485,-2.143,sw,.478,caption,accent,ivory)
  if(!lod){
    B(0,.024,-1.37,width+.81,.18,2.88,stone,'paving')
    B(0,.128,-.851,3.05,.026,.967,ink)
    B(0,2.696,-.395,width-.15,.103,.125,ink)
  }
  for(const s of side){
    metal(s*.769,1.43,-.39,1.47,2.492,.11,ink)
    B(s*.769,1.43,-.463,1.31,2.302,.051,0x557381,'darkglass')
    if(a.allowed('canopy',s*(r-.23)))C(s*(r-.23),1.559,-1.831,.102,3.05,.102,silver,'metal')
    B(s*1.15,3.03,-1.14,1.482,.046,.107,light,'lamp')
    if(!lod){
      metal(s*.117,1.373,-.513,.049,.693,.054,silver)
      B(s*1.16,1.4,-.512,.119,.119,.023,ivory)
      metal(s*1.56,1.44,-.449,.108,2.54,.124)
      for(let i=0;i<4;i++)B(s*(1.918+i*.188),1.35,-.39,.09,.032,.021,ivory)
    }
  }
  if(!lod){
    B(1.673,1.28,-.552,.141,.22,.066,ink,'metal')
    B(1.673,1.305,-.59,.08,.027,.013,0x5be8a1,'lit')
  }
  P()
}
function signpost(a,name,c,x,z){
  if(a.lod||!a.allowed('totem',x))return
  T(x,.045,z)
  B(0,1.06,0,1.44,2.1,.206,ink,'metal')
  B(0,1.72,-.12,1.4,.756,.062,c)
  L(0,1.929,-.162,1.283,.218,'WARWICK',c,ivory)
  L(0,1.512,-.162,1.284,.234,name,c,ivory)
  L(0,1.112,-.122,1.338,.185,'MAIN ENTRANCE   →',ink,ivory)
  for(let j=0;j<4;j++)B(-.199,.89-j*.102,-.131,.893-j*.052,.023,.016,silver)
  B(0,.249,-.127,1.34,.069,.04,c)
  P()
}
function screen(a,x,y,z,w,h,n,k,bar=steel,glass=sky){
  B(x,y,z,w,h,.176,glass,'darkglass')
  if(a.lod===2)return
  for(let j=0;j<=k;j++)metal(x,y+h*(j/k-.5),z-.119,w,.112,.155,bar)
  // Preserve the spacing of the uprights at the middle distance. A
  // long low run can lose every second bar, a tall screen needs them all.
  const step=a.lod===1&&h<4&&n>12?2:1
  for(let i=0;i<=n;i+=step)metal(x+w*(i/n-.5),y,z-.18,.084,h+.086,.142,bar)
  if(a.lod===1)return
  for(let j=0;j<k;j++)metal(x,y+h*((j+.776)/k-.5),z-.11,w,.047,.085,bar)
}
// Give narrow bays an opening light, a restrained variation of glass,
// projecting sill and a reveal deep enough to cast a shadow.
function band(a,x,y,z,w,h,n,frame,casework=0){
  if(a.lod===2)return B(x,y,z,w,h+.108,.216,slate,'darkglass')
  B(x,y,z,w,h+.166,.146,ink,'metal')
  const sw=w/n
  for(let i=0;i<n;i++){
    const px=x+mid(i,n,w),c=panes[(a.rand()*6)|0]
    B(px,y,z-.114,sw-.071,h,.069,c,'glass')
    if(casework&&i%casework===0){
      if(!a.lod)metal(px-sw*.239,y,z-.167,.064,h,.085,frame)
      // Keep the same pane centres (and the same draws from the seeded
      // stream) at both distances. Occupied offices then stay lit.
      if(a.rand()>.65&&!a.lod)B(px+sw*.141,y+h*.224,z-.169,sw*.696,h*.522,.017,0x938979,'cloth')
    }
  }
  if(a.lod===1)return
  metal(x,y+.243*h,z-.172,w,.057,.08,frame)
  metal(x,y-h*.5-.076,z-.157,w+.06,.086,.304,frame)
}
function cap(a,edge=steel,power=false){
  const {w,d,h,lod}=a
  metal(0,h+.113,d/2,w+.28,.24,d+.28,edge)
  if(lod===2)return
  B(w*.203,h+.795,d*.636,w*.265,1.186,d*.28,0x829093,'metal')
  if(lod)return
  const x=w*.211,y=h+.942,z=d*.496
  for(let i=0;i<6;i++)metal(x,y-.53+i*.132,z-.043,w*.203,.061,.091,ink)
  if(power){
    for(let i=0;i<4;i++){
      C(-w*.28+i*.605,h+1.54,d*.45,.485,2.914,.485,silver,'metal')
      C(-w*.28+i*.605,h+3.049,d*.45,.717,.254,.717,steel,'metal')
    }
  }
}
function planter(a,x,z,len,tint){
  if(a.lod||!a.allowed('planter',x))return
  B(x,.23,z,len,.447,.893,0x978d81,'stone')
  B(x,.463,z,len-.139,.045,.759,0x46352d)
  for(let j=0;j<10;j++){
    let px=mid(j,10,len-.193)+x,sz=.42+a.rand()*.44
    E(px,.552,z,.81,sz,.826,j%3?0x546c37:0x81733c,'leaf')
    for(let k of side)E(px+k*.096,.416+sz*.5,z-.231+a.rand()*.24,.136,.266,.156,tint,'leaf')
  }
}
function path(a,reach){
  if(a.lod===2)return
  B(0,-.027,-reach*.5,4.64,.14,reach,0xb5afa3,'paving')
  if(!a.lod)for(let s of side){
    B(s*2.331,.036,-reach*.5,.091,.023,reach,0x958e83,'stone')
    if(a.allowed('bollard',s*2.555)){
      C(s*2.555,.463,-reach*.75,.144,.926,.144,steel,'metal')
      C(s*2.555,.824,-reach*.75,.145,.112,.145,light,'lamp')
    }
  }
}
function apron(a,depth){
  if(a.lod===2)return
  const w=a.w
  B(0,-.051,-depth*.5,w,.152,depth,0xa7a299,'paving')
  if(a.lod)return
  for(let s of side){
    B(s*(w*.25+1.208),.014,-depth,w*.5-2.416,.038,.138,0x9b968a,'stone')
    B(s*(w*.5-.616),.037,.564-depth,.665,.029,.496,asphalt,'metal')
    for(let i=-2;i<=2;i++)metal(s*(w*.5-.616)+i*.099,.061,.564-depth,.047,.024,.465,zinc)
  }
}
// One bicycle in profile on the far side of a U-shaped rack.
function commuter(x,z,lean,colour){
  T(x,.048,z,lean)
  for(let s of side){
    for(let j=0;j<12;j++){
      const theta=j*PI/6
      B(s*.532+.32*cos(theta),.364+.32*sin(theta),0,.049,.181,.041,ink,'metal',0,0,theta)
    }
    for(let j=0;j<4;j++)B(s*.532,.364,0,.011,.614,.019,silver,'metal',0,0,j*PI/4)
    C(s*.532,.364,0,.089,.083,.089,zinc,'metal',0,Q)
  }
  const rail=(x1,y1,x2,y2,c=colour)=>B((x1+x2)/2,(y1+y2)/2,0,.044,hypot(x1-x2,y1-y2),.051,c,'metal',0,0,atan2(x1-x2,y2-y1))
  rail(-.532,.364,-.108,.333)
  rail(-.532,.364,-.219,.882)
  rail(-.108,.333,-.219,.961)
  rail(-.108,.333,.33,.811)
  rail(-.206,.835,.372,.811)
  rail(.532,.364,.286,.996,silver)
  B(-.217,.978,0,.247,.079,.136,ink)
  metal(.286,1,0,.05,.063,.499,silver)
  C(-.108,.333,.043,.183,.05,.183,steel,'metal',0,Q)
  P()
}
function bikePort(lod){
  // The roof folds across four bays. Use a single small collision box
  // for the rack and lock-up, independent of the streamed bike models.
  const [x,z]=g(-75.8,18);T(x,0,z,Q+turn)
  for(let i of side){
    B(0,2.47,i*.662,8.828,.116,1.376,zinc,'metal',0,i*.151)
    metal(0,2.362,i*1.343,8.914,.169,.084)
    for(let j of side)metal(i*4.197,1.23,j*1.049,.108,2.49,.122,ink)
  }
  if(!lod){
    for(let j=-4;j<=4;j++){
      const x=.893*j
      metal(x,.883,0,.062,.072,1.038)
      for(let s of side){
        metal(x,.44,s*.495,.063,.878,.061)
        B(x,2.358,s*.662,.078,.098,1.395,silver,'metal',0,s*.151)
      }
    }
    commuter(-2.418,.038,1.40,copper)
    commuter(.207,-.174,-1.746,teal)
    commuter(2.426,.104,1.506,wine)
  }
  P()
}
// Coordinates are the centres of the connections, taken from lot edges.
// This bridge is scenery. The paths under it keep their full clearance.
function bridge(a,x1,z1,x2,z2,y,d,colour){
  const dx=x2-x1,dz=z2-z1,w=hypot(dx,dz)+.53
  T((x1+x2)/2,y,(z1+z2)/2,atan2(dz,dx))
  metal(0,0,0,w,.463,d+.24,colour)
  B(0,1.512,0,w,2.661,d,0x546e78,'darkglass')
  metal(0,2.89,0,w,.197,d+.326,ink)
  if(!a.lod)for(let s of side){
    T(0,0,0,s<0?0:PI)
    for(let j=0;j<=round(w/1.37);j++){
      let u=w*(j/round(w/1.37)-.5)
      metal(u,1.522,-d/2-.063,.079,2.644,.107,colour)
    }
    for(let m of [.754,1.16,2.38])metal(0,m,-d/2-.04,w,.058,.125,colour)
    for(let i=0;i<8;i++)B(mid(i,8,w),2.637,-d/2-.05,w/8-.81,.052,.062,light,'lamp')
    P()
  }
  P()
}

function zeeman(a){
  // The student street faces the square. Two main courts and the
  // later western court sit behind it. +x joins Computer Science.
  const {w,d,h,lod}=a,half=w/2,floor=h/4
  const white=0xe2e1d9,grey=0xa6acac,soffit=0x7f898b,frame=0x384951,
        low=0x516570,blade=0xabc0bf,base=0xb7b9b2
  const far=lod===2,close=lod===0
  const lip=(x,y,z,l,b,t,c=grey)=>B(x,y,z,l,b,t,c,'metal')
  const block=(l,r,f,b,H,c=white)=>{
    B((l+r)*.5,H*.5,(f+b)*.5,r-l,H,b-f,c,'stone')
    if(!far)lip((l+r)*.5,H+.071,(f+b)*.5,r-l+.129,.162,b-f+.127,soffit)
  }
  const as=-w*.168,bs=w*.077,core=(as+bs)/2,span=bs-as
  const fw=d*.206,bw=d*.806,sw=w*.122,yh=h-.64,east=-21.38
  // Break the outside line at both ends of the foyer and again at
  // the later wing. Keep the passage on the link level at d/2 - 8.
  block(east,as,.884,fw,h-.31)
  block(as,bs,.541,fw,h,frame)
  block(bs,half,0,fw,yh)
  block(east,half,bw,d,h-.54)
  const courts=[east+5.486,-w*.101,w*.184,half-sw]
  block(east,courts[0],fw,bw,h-.226)
  block(courts[3],half,fw,bw,h-.226)
  for(let i=1;i<=2;i++)block(courts[i]-.065*w,courts[i]+.065*w,fw,bw,h-.68)
  // Raised seminar rooms run below the patio nearest the atrium.
  for(let i=0;i<3;i++){
    const x0=courts[i]+(i===0?0:w*.065),x1=courts[i+1]-(i===2?0:w*.065)
    const zf=fw+d*(i===1?.119:.082),zb=bw-d*.085
    block(x0,x1,fw,zf,h-.696,grey)
    block(x0,x1,zb,bw,h-.696,grey)
    B((x0+x1)/2,2.017,(zf+zb)/2,x1-x0,4.034,zb-zf,base,'paving')
    if(!far){
      lip((x0+x1)/2,4.056,(zf+zb)/2,x1-x0-.311,.037,zb-zf-.479,0x738760)
      for(let y=1;y<4;y++){
        const q=(y+.524)*floor
        for(let u of [-1,1]){
          const x=u<0?x0:x1,z=u<0?zf:zb
          B(x,q,(zf+zb)/2,.096,1.89,zb-zf-.49,low,'glass')
          B((x0+x1)/2,q,z,x1-x0-.578,1.89,.096,low,'glass')
        }
      }
    }
  }
  // A shallow pitched roof projects over the horizontal brise soleil.
  function slope(x,l,z,dep,y,rise,c){
    const pitch=atan2(rise,dep),len=hypot(dep,rise)
    B(x,y+rise*.5,z,l,.22,len,c,'metal',0,-pitch)
    if(!far){
      lip(x,y-.055,z-dep*.5,l+.027,.286,.132,soffit)
      lip(x,y+rise-.046,z+dep*.5,l,.278,.128,grey)
      for(let s of side){
        const ux=x+s*l/2
        G.tri([ux,y,z-dep*.5],[ux,y,z+dep*.5],[ux,y+rise,z+dep*.5],grey,'metal')
      }
      if(close)for(let j=0,n=round(l/1.53);j<=n;j++)B(x+l*(j/n-.5),y+rise*.5+.103,z,.035,.061,len,blade,'metal',0,-pitch)
    }
  }
  const west=(bs+half)/2,lw=half-bs
  slope(west,lw+1.329,fw*.5-.728,fw+2.704,yh+.233,1.281,silver)
  slope(core,span+1.035,fw*.5-.722,fw+3.363,h+.553,.921,zinc)
  // Recesses and continuous window bands with dark mullions and a
  // thin transom. Broken runs at return bays give the courts a rhythm.
  function strip(x,z,l,n,shade=false,H=h){
    for(let j=0;j<4;j++){
      const y=j*floor+floor*.489,gl=j===0?2.78:2.334
      band(a,x,y,z-.053,l,gl,n,frame,3)
      // Keep thin transoms on the side facing the pond.
      if(lod===1&&(shade||z===.884))
        lip(x,y+gl*.243,z-.225,l,.077,.085,frame)
      if(j>0&&!far)lip(x,j*floor-.027,z-.125,l+.312,.083,.312,grey)
    }
    if(!far)B(x,.178,z-.12,l+.443,.358,.266,base,'stone')
    if(!shade)return
    if(far){lip(x,H-.562,z-.601,l+.4,.425,.535,soffit);return}
    for(let j=0;j<=4;j++){
      const bar=x+l*(j/4-.5)
      lip(bar,H/2,z-1.102,.128,H+.172,.179,steel)
      if(close)for(let k=0;k<4;k++)lip(bar,2.842+floor*k,z-.663,.091,.089,1.238,soffit)
    }
    for(let i=0;i<4;i++){
      const n=i===3?6:i?4:2
      for(let j=0;j<n;j++){
        const y=3.279+i*floor-j*.389
        B(x,y,z-1.108,l+.431,.078,.432,blade,'metal',0,-.317)
      }
    }
  }
  strip(west,0,lw-.964,12,true,yh)
  // A pale return and a slim glazed stair bay to the right of the hall.
  const rs=east+.216,re=as-.734
  strip((rs+re)/2,.884,re-rs,7)
  // A skew-ended return on the east of the long run. Its oblique bays,
  // including their parapet and window reveals, follow the plan outline.
  const corners=[[east+.12,36.94],[-34.37,37.55],[-38.17,27.18],[-35.22,8.55],[-27.06,.18],[east+.12,.18]]
  const wingH=h-.287
  for(let i=0;i+1<corners.length;i++){
    const [x1,z1]=corners[i],[x2,z2]=corners[i+1],l=hypot(x2-x1,z2-z1)
    T((x1+x2)/2,0,(z1+z2)/2,atan2(z2-z1,x2-x1))
    B(0,wingH/2,.19,l+.124,wingH,.398,i===0?base:white,'stone')
    lip(0,wingH+.034,-.036,l+.229,.255,.554,soffit)
    if(i===4){
      screen(a,0,wingH/2,-.167,l-.29,wingH-.031,3,8,frame,low)
      if(close)for(let y=1;y<4;y++)lip(0,y*floor,-.312,l-.294,.286,.227,grey)
      B(l*.5-.155,wingH/2,.427,.245,wingH,1.235,grey,'metal')
    }else strip(0,0,l-.761,round(l/2.25))
    P()
    G.tri([-28,wingH,17],[x2,wingH,z2],[x1,wingH,z1],grey,'metal')
  }
  G.tri([-28,wingH,17],[east+.12,wingH,36.94],[east+.12,wingH,.18],grey,'metal')
  // Glass link from Computing abuts the western range at z=15.
  T(half,0,d/2,Q)
  strip(-d*.281,0,d*.381,round(d*.181))
  strip(d*.275,0,d*.387,round(d*.181))
  screen(a,0,h*.49,-.056,d*.137,h-.614,3,4,frame,0x47606c)
  if(!far){
    for(let k of side)lip(k*d*.074,h*.485,-.234,.223,h-.373,.639,silver)
    if(close)for(let i=0;i<8;i++)lip(0,.847+i*floor/2,-.315,d*.146,.073,.348,soffit)
  }
  P()
  T(east,0,(d+36.94)/2,-Q)
  strip(0,0,d-37.783,8)
  P()
  T((east+half)/2,0,d,PI)
  for(let s of side)strip(s*(half-east)*.249,0,(half-east)*.462,round((half-east)*.214))
  P()
  // Curtain wall beside the sliding doors, split into public hall and
  // glazed link. Narrow fins cast shadows across the upper floors.
  screen(a,core,h*.505,-.198,span,h+.164,9,8,frame,0x4a6875)
  if(!far){
    for(let s of side){
      const x=core+s*span*.5
      B(x,h*.511,-.122,.513,h+.448,1.957,white,'stone')
      lip(x,h*.5,-1.198,.221,h+.368,.341,silver)
    }
    lip(core,h+.16,-.522,span+1.08,.334,2.487,frame)
    lip(core,h+.381,-1.698,span+1.211,.114,.367,silver)
    for(let i=1;i<4;i++)lip(core,i*floor,-.356,span-.234,.288,.268,zinc)
    for(let i=0;i<6;i++){
      const x=core+span*(i/5-.5)
      lip(x,h*.5,-.647,.095,h,.564,frame)
      if(close)for(let j=1;j<4;j++)lip(x,j*floor-.153,-.836,.145,.161,.657,silver)
    }
    B(0,1.816,-.708,8.48,3.569,1.765,frame,'metal')
    B(0,1.642,-1.604,8.231,2.975,.072,sky,'darkglass')
    if(close){
      for(let i=0;i<13;i++)B(-5.909,1.34+i*.192,-.423-i*.019,3.131,.079,.208,steel,'metal',0,0,.127)
      lip(-5.81,3.95,-.573,3.867,.268,.548,silver)
      B(-5.871,1.427,-.688,1.238,1.733,.081,ink)
      for(let i=0;i<6;i++){
        const x=-6.125+i%2*.506,y=1.955-Math.floor(i/2)*.49
        B(x,y,-.746,.447,.426,.036,[0xd19556,ivory,teal,ivory,wine,grey][i])
        for(let j=0;j<3;j++)B(x,y+.051-j*.054,-.769,.311,.021,.014,ink)
      }
    }
  }
  if(!far){
    // Low winter sun across the tall, shaded lobby.
    for(let j=0;j<=18;j++){
      const x=as+.428+(span-.856)*j/18
      if(!close&&j%2)continue
      B(x,(h+4.3)/2,-1.127,.076,h-4.15,.435,blade,'metal',-.39)
    }
    if(close)for(let level=1;level<4;level++){
      for(let i=0;i<4;i++)B(core+(i-1.5)*2.71,level*floor+.231,-.489,2.019,.036,.058,0xffdfaa,'lamp')
    }
    // Docked green bicycles beside the Maths doors. One collision
    // footprint for the whole stand is installed by the campus pass.
    T(14.36,0,-3.79)
    B(0,-.014,0,7.183,.132,2.3,0xab9e92,'paving')
    for(let i=0;i<8;i++){
      const x=(i-3.5)*.873
      lip(x,.492,.571,.078,.894,.078,steel)
      lip(x,.917,.571,.086,.065,.482,steel)
      if(!close||i===2||i===5)continue
      commuter(x,.032,Q+[.009,-.131,0,.048,-.082,0,.191,.098][i],i===4?0x315a3e:0x57a751)
      B(x,.743,.597,.347,.288,.306,0x4c8152,'metal')
      lip(x,.894,.597,.356,.018,.313,frame)
      lip(x,.743,.437,.229,.072,.017,ivory)
    }
    if(!close)lip(0,.656,.37,6.118,.21,.34,0x57a751)
    P()
  }
}

function statistics(a){
  // The short end faces south-west. The two teaching wings run back
  // towards Zeeman on either side of a six-storey glazed street.
  const {w,d,h,lod}=a,near=lod===0,far=lod===2
  const brick=0xa48064,brick2=0x9d755a,bronze=0xae6942,seal=0x394652
  const core=6.45,wing=(w-core)/2,row=(h-4.12)/5,middle=(w+core)/4,cut=8,r=w/2
  for(const k of side){
    // Opposite corners are cut back on plan. Reflect the same chamfer
    // through the atrium, with a low garden inside each solid apron.
    T(0,0,k>0?0:d,k>0?0:PI)
    B(middle,h/2,(d+cut)/2,wing,h,d-cut,k<0?brick:brick2,'brick')
    const stub=wing-cut
    B(core/2+stub/2,h/2,cut/2,stub,h,cut+.001,k<0?brick:brick2,'brick')
    metal(middle,h+.083,(d+cut)/2,wing+.188,.19,d-cut+.188,seal)
    metal(core/2+stub/2,h+.082,cut/2,stub+.188,.183,cut+.188,seal)
    G.tri([r-cut,h+.177,0],[r-cut,h+.177,cut],[r,h+.177,cut],seal,'metal')
    T(r-cut/2,0,cut/2,PI/4)
    const chord=cut*Math.SQRT2
    B(0,h/2,0,chord,h,.216,k<0?brick:brick2,'brick')
    metal(0,h+.083,0,chord+.196,.19,.472,seal)
    for(let j=0;j<6;j++){
      const y=j?4.032+(j-.5)*row:2.062
      if(far)B(0,y,-.17,chord-1.375,j?1.95:3.61,.161,slate,'darkglass')
      else{
        B(0,y,-.175,chord-1.31,j?2.085:3.663,.15,ink,'metal')
        for(let i=0;i<5;i++)B(mid(i,5,chord-1.425),y,-.263,(chord-1.425)/5-.059,j?1.944:3.545,.051,panes[(i+j)%panes.length],'glass')
        metal(0,y-.48*(j?2:3.65),-.27,chord-1.206,.109,.257,seal)
        if(j)metal(0,y+.472,-.325,chord-1.41,.049,.069,ink)
        else{
          for(let i=0;i<6;i++)metal((i/5-.5)*(chord-1.42),2.055,-.353,.117,3.688,.245,seal)
          metal(0,3.218,-.316,chord-1.397,.101,.094,silver)
        }
      }
    }
    P()
    B(r-cut/2,.183,cut/2,cut,.431,cut,stone,'stone')
    if(!far){
      B(r-cut/2,.397,.081,cut,.466,.167,steel,'metal')
      B(r-.081,.397,cut/2,.167,.466,cut,steel,'metal')
      G.tri([r-cut,.553,0],[r,.553,cut],[r,.553,0],0x484030,'plain')
      if(!near){
        E(r-cut/2,.651,.72,cut-.166,.823,1.359,0x637b40,'leaf')
        E(r-.783,.651,cut/2,1.475,.815,cut-.329,0x6c783f,'leaf')
      }else for(let j=0;j<7;j++){
        const u=j+.55
        E(r-u,.658,.649,1.275,.806,1.006,j%3?0x5e783d:0x788048,'leaf')
        E(r-.683,.63,u,1.033,.743,1.377,j%2?0x526b33:0x748342,'leaf')
        if(j<5)E(r-1.61-j,.686,1.982,1.551,.939,1.698,0x536334,'leaf')
      }
    }
    P()
    // Long façades. A single bronze stair bay breaks the window bands
    // on each run. Its narrow landings are half a storey out of phase.
    T(k*r,0,d/2+k*cut/2,k*Q)
    const stair=6.28,axis=-1.935
    B(axis,h*.5+.226,-.198,stair,h+.452,.517,bronze,'metal')
    if(!far){
      if(near)for(let i=0;i<=12;i++)metal(axis+mid(i,13,stair),h*.5+.21,-.516,.057,h+.4,.157,0x784426)
      for(let j=0;j<5;j++){
        const y=4.19+j*row
        B(axis,y,-.586,1.24,1.875,.086,ink)
        B(axis,y,-.637,1.04,1.643,.05,slate,'glass')
        metal(axis,y-.669,-.71,1.138,.075,.22,steel)
      }
      metal(axis,h+.523,-.259,stair+.16,.142,.821,seal)
    }
    for(const t of side){
      const span=(d-cut-stair)*.5-.872-t*axis,x=axis+t*(stair+span+.332)/2
      for(let j=0;j<5;j++){
        const y=4.032+(j+.5)*row
        band(a,x,y,-.085,span,1.952,round(span/2.04),ink,3)
        if(near){
          metal(x,y+1.053,-.149,span+.216,.095,.31,seal)
          for(let col of [-1,0,1])metal(x+col*span/3,y,-.243,.063,1.984,.123,ink)
        }
      }
      screen(a,x,2.051,-.082,span,3.71,round(span/1.77),1,ink,0x446475)
      if(!far){
        metal(x,4.054,-.221,span+.257,.264,.658,seal)
        if(near)for(let i=-3;i<=3;i++)metal(x+i*span/7,2.012,-.36,.146,3.939,.443,bronze)
      }
    }
    P()
  }
  // Full-height glazed slot between the brick masses. The folded roof
  // rises over the parapet rather than cutting into the plant enclosure.
  B(0,h*.5+.244,d/2,core,h+.487,d-.32,0x3d5362,'darkglass')
  const rise=1.197,run=core/2+.05,pitch=atan2(rise,run)
  for(const k of side){
    B(k*run*.5,h+.48+rise*.5,d/2,hypot(run,rise),.13,d+.126,sky,'darkglass',0,0,-k*pitch)
    if(near)for(let i=0;i<=14;i++)
      B(k*run*.5,h+.576+rise*.5,i*d/14,hypot(run,rise)+.16,.117,.082,steel,'metal',0,0,-k*pitch)
  }
  metal(0,h+.49+rise,d/2,.248,.181,d+.25,seal)
  for(const k of side){
    const front=k<0
    T(0,0,front?0:d,front?0:PI)
    for(const s of side){
      const width=wing-(s>0?cut:0),centre=s*(core+width)/2
      for(let j=0;j<5;j++){
        const y=4.032+(j+.5)*row
        band(a,centre,y,-.082,width-1.232,1.952,s>0?3:6,seal,3)
      }
      if(!front||s>0)screen(a,centre,2.034,-.11,width-1.192,3.693,s>0?4:7,1,ink,slate)
    }
    screen(a,0,h*.5+.194,-.036,core,h+.388,6,6,seal,0x476677)
    if(!far){
      G.tri([-run,h+.409,-.143],[0,h+rise+.483,-.143],[run,h+.409,-.143],sky,'darkglass')
      for(let j=0;j<=6;j++){
        const edge=j===0||j===6
        const bottom=edge?.14:4.077,top=h+.451+rise*(1-Math.abs(j/3-1))
        metal((j/6-.5)*core,(bottom+top)/2,-.337,edge?.218:.114,top-bottom,front?.646:.384,silver)
      }
      if(near)for(let j=1;j<=5;j++){
        const y=4.038+(j-1)*row
        metal(0,y,-.268,core,.215,.271,ink)
        metal(0,y+.961,-.233,core,.081,.22,zinc)
      }
    }
    P()
  }
  if(far)return
  // Reception clues from Warwick's directions to MB0.07. The common
  // door helper adds the sliding pair directly under this overhang.
  metal(0,3.864,-1.079,6.539,.228,2.78,seal)
  B(-6.251,2.716,-.063,4.906,.818,.163,seal)
  screen(a,-13.222,2.034,-.11,7.929,3.693,5,1,ink,slate)
  if(near){
    L(-6.251,2.716,-.158,4.678,.67,'Statistics',seal,ivory)
    B(-6.251,2.184,-.053,4.562,.167,.12,bronze,'metal')
    for(let i=0;i<=4;i++)metal(-13.222+(i-2)*1.589,1.977,-.289,.094,3.765,.413,bronze)
    for(const k of side){
      T(k*3.633,0,-1.211)
      B(0,.481,0,.716,.766,.716,0x30618c,'metal')
      B(0,.868,0,.766,.085,.766,0x4c7c9e,'metal')
      B(0,.916,0,.665,.04,.665,0x44382b)
      for(let i=0;i<8;i++)E(.218*sin(i*2.4),1.038+.162*a.rand(),.218*cos(i*2.4),.332,.391,.354,i%3?0x5c7846:0x839849,'leaf')
      P()
    }
    B(0,3.724,-2.29,5.311,.031,.085,light,'lamp')
  }
}

function computing(a){
  // The pond side has the public entrance. Keep the narrow end clear for
  // the enclosed DIMAP link and return the two materials around the corners.
  const {w,d,lod}=a,near=!lod,distant=lod===2
  const grey=0x848e93,porcelain=0xdfdfd8,clay=0xcbbb9f,graphite=0x343e46
  B(0,4.961,d/2,w,9.86,d,clay,'brick')
  B(0,11.384,d/2,w+1.66,2.877,d+1.66,graphite,'metal')
  metal(0,9.847,d/2,w+2.16,.493,d+2.16,porcelain)
  metal(0,12.751,d/2,w+3.383,.487,d+3.383,ink)
  if(!distant){
    metal(0,.294,d/2,w+.21,.476,d+.21,grey)
    metal(0,13.018,d/2,w+3.44,.087,d+3.44,zinc)
    metal(0,13.431,d*.68,w*.31,.78,d*.234,grey)
    if(near){
      for(let i=-2;i<=2;i++)metal(0,13.427+.127*i,d*.563-.03,w*.276,.048,.074,ink)
    }
  }
  // Front and side openings are comparatively deep, with a recessed
  // dark lining and slim metal sections. The rear serves the MSB alley.
  function ribbon(x,y,z,span,n,reveal,tint){
    B(x,y,z,span,1.994,.206,graphite,'metal')
    const step=span/n
    for(let i=0;i<n;i++){
      const u=x+mid(i,n,span)
      B(u,y,z-.112,step-.082,1.854,.067,panes[(a.rand()*6)|0],'glass')
      if(reveal&&a.rand()>.72){
        const h=.31+a.rand()*.862
        if(near)B(u,y+.93-h*.5,z-.152,step-.112,h,.019,tint,'cloth')
      }
    }
    if(!near)return
    metal(x,y+.419,z-.166,span,.052,.073,tint)
    metal(x,y-.981,z-.127,span+.152,.096,reveal?.446:.18,zinc)
  }
  faces(w,d,(len,idx)=>{
    const long=!(idx%2),half=len*.5,front=idx===0,pool=idx===3
    if(distant){
      for(let f=0;f<3;f++)B(0,1.975+3.203*f,-.069,len-(long?5.85:2.22),2,.157,slate,'darkglass')
      return
    }
    ribbon(0,11.299,-.844,len+1.531,round((len+1.53)/1.868),false,steel)
    for(let f=0;f<3;f++){
      const y=1.975+3.203*f
      if(front){
        for(let s of side)ribbon(s*(half*.5+.313),y,-.063,half-7.461,w<42?6:9,true,silver)
      }else ribbon(0,y,-.063,long?len-6.93:len-2.96,round((len-(long?6.93:2.96))/1.935),pool,silver)
      if(near&&(front||pool)){
        if(front)for(let s of side)metal(s*(half*.5+.313),y-1.349,-.15,half-7.31,.643,.386,f%2?porcelain:grey)
        else metal(0,y-1.349,-.156,len-2.898,.645,.381,f%2?grey:porcelain)
      }
    }
    if(!near)return
    if(long){
      // End stair lights and narrow vertical bays where two runs meet.
      for(let s of side){
        const x=s*(half-1.89)
        B(x,4.852,-.227,3.188,9.582,.586,clay,'brick')
        screen(a,x,5.061,-.533,1.239,8.917,2,3,steel,sky)
        metal(s*(half-3.42),4.951,-.457,.193,9.442,.214,zinc)
        if(front)for(let k=0;k<4;k++)metal(s*(4.061+k*(half-7.467)/3),5.066,-.239,.196,9.403,.46,porcelain)
      }
    }else{
      for(let k=0;k<=5;k++)metal(mid(k,6,(len-2.92)*1.2),5.096,-.183,.18,9.342,.357,porcelain)
    }
    // The rainwater pipe lies just outside the corner pier.
    const drain=half-.256
    C(drain,4.989,-.149,.139,9.703,.139,steel,'metal')
    for(const y of [1.586,4.782,7.975])metal(drain,y,-.146,.167,.074,.229,zinc)
    if(idx===1||idx===2){
      for(const x of [-4,4]){
        B(x,.555,-.094,2.664,.61,.161,ink,'metal')
        for(let i=-2;i<=2;i++)B(x,.555+i*.111,-.205,2.655,.044,.142,steel,'metal',0,.453)
      }
    }
    metal(0,12.396,-1.039,len+1.959,.068,.438,zinc)
    for(let i=0;i<round(len/3.65);i++){
      const x=mid(i,round(len/3.65),len+1.61)
      metal(x,12.448,-1.186,.127,.19,.818,steel)
    }
  })
  // Full-height glazing behind the canopy. The door assembly itself
  // belongs to the common campus entrance and uses the same collider.
  if(!distant)screen(a,0,4.779,-.429,7.75,9.558,5,3,steel,0x4f727f)
  if(!distant){
    for(let s of side)metal(s*3.89,4.906,-.424,.278,9.689,.866,porcelain)
    if(near){
      for(let j=0;j<2;j++)for(let f=0;f<3;f++){
        const y=6.204+j*3.079+f*.124
        B(0,y,-1.097,7.834,.048,.36,silver,'metal',0,-.22)
      }
      for(const x of [-3.646,-1.228,1.228,3.646])metal(x,6.796,-.891,.082,5.546,.169,steel)
    }
    // Students arriving along Zeeman's frontage see this corner first.
    T(-w/2+.737,0,-1.771,-Q)
    for(let s of side)metal(-.979,3.875+s*.481,0,.987,.098,.153,silver)
    metal(0,3.875,0,2.129,1.245,.238,teal)
    for(const z of [-1,1]){
      T(0,0,0,z===-1?0:PI)
      L(0,4.102,-.13,1.931,.417,'Computer',teal,ivory)
      L(0,3.656,-.13,1.662,.417,'Science',teal,ivory)
      P()
    }
    P()
    T(-w/2,0,d*.501,-Q)
    B(0,3.556,-.364,2.645,.86,.394,graphite,'metal')
    L(0,3.562,-.572,2.201,.747,'DCS',graphite,ivory)
    if(near)metal(0,4.021,-.512,2.772,.109,.673,porcelain)
    P()
  }
}

function landing(a){
  T(2,4.09,-.296)
  B(0,1.727,0,6.46,3.97,.722,ink)
  screen(a,0,1.649,-.383,6.318,3.145,5,1,silver,sky)
  if(!a.lod){
    for(let s of side){
      B(1.385*s,1.361,-.569,2.769,2.721,.113,steel,'metal')
      B(1.372*s,1.361,-.652,2.625,2.53,.112,slate,'darkglass')
      B(1.372*s,1.361,-.726,2.625,.065,.036,ivory)
      metal(.277*s,1.382,-.794,.069,.712,.051,silver)
    }
    L(0,3.439,-.406,4.93,.454,'SCIENCE CONCOURSE',ink,ivory)
  }
  P()
}
function panels(a,x,y,w,h){
  B(x,y,-.247,w,h,.317,tile,'stone')
  if(!a.lod){
    for(let i of side)metal(x,y+i*h*.175,-.409,w,.024,.028,0xb0aca4)
    metal(x,y+h/2,-.398,w+.022,.059,.125,silver)
    metal(x,y-h/2,-.313,w,.088,.22,steel)
  }
}
// YRM generation. Recessed ground lobbies, stained concrete columns,
// white tile spandrels and continuous dark laboratory window ribbons.
function modernist(a){
  const {name,w,d,h,lod}=a,physics=name==='Physics',engineering=name==='Engineering',
    arts=name==='Humanities',levels=arts?5:physics?4:3,dy=(h-3.76)/levels
  const accent=arts?wine:physics?blue:engineering?copper:teal
  B(0,h/2,d/2,w,h,d,0xcacbc2,'stone')
  cap(a,silver,!arts)
  const stair=arts?16.16:physics?12.63:engineering?-14.72:-11.95
  faces(w,d,(len,idx)=>{
    const end=idx%2===1,front=idx===0,half=len*.5
    if(lod<2){
      screen(a,0,1.775,-.125,len-.326,3.516,round(len/1.911),1,ink,0x39525b)
      metal(0,3.664,-.351,len+.994,.502,1.011,stone)
      const n=2*round(len/11.316)+1
      for(let i=0;i<=n;i++){
        const x=mid(i,n+1,len+3.56)
        if(front&&Math.abs(x)<3.7)continue
        B(x,1.75,-.541,.529,3.586,.857,0xb6b1a4,'stone')
        if(!lod)B(x,.325,-.55,.576,.661,.901,0x827f77,'stone')
      }
    }
    const span=end?len-(arts?11.37:7.19):len-.881
    if(lod===2){
      // The distant grade keeps the ground band and the bay divisions.
      // One upright spans all the storeys, just as the stair core does.
      B(0,1.775,-.125,len-.326,3.516,.176,0x39525b,'darkglass')
      const count=Math.max(2,round(span/5.74))
      for(let i=1;i<count;i++)metal(span*(i/count-.5),h/2,-.22,.142,h,.106,stone)
    }
    for(let j=0;j<levels;j++){
      const level=j*dy+3.76
      band(a,0,level+dy*.447,-.104,span,dy*.562,round(span/(arts?1.816:2.049)),ink,front||end?2:3)
      if(lod<2)panels(a,0,level+dy*.915,len+.828,dy*.346)
    }
    if(front){
      // Short perpendicular return on the stair core interrupts the long
      // strip windows and identifies each building on the shared walkway.
      B(stair,h/2+.301,-.576,5.31,h+.543,1.501,arts?0xb8b5aa:ivory,'stone')
      screen(a,stair+.293,h/2,-1.376,2.515,h-.32,2,levels+1,zinc,arts?0x787c7a:sky)
      if(!lod){
        B(stair-1.519,h*.491,-1.365,.752,h*.98,.142,steel,'metal')
        for(let k=0;k<levels;k++){
          const u=3.95+dy*k
          metal(stair+.292,u,-1.52,2.555,.289,.189,stone)
          for(let i=0;i<4;i++)metal(stair-1.532,u+.127*i,-1.45,.712,.073,.119,silver)
        }
        B(stair,2.67,-1.715,4.259,.862,.246,accent)
        L(stair,2.669,-1.858,3.934,.578,name.toUpperCase(),accent,ivory)
      }
    }else if(end&&lod<2){
      const wid=(len-span)/2-.213
      for(let s of side){
        const x=(half-wid*.5)*s
        B(x,h/2+1.746,-.359,wid,h-3.176,.34,tile,'stone')
        if(!lod)for(let i=0;i<levels;i++)metal(x,dy*(i+1)+3.582,-.571,wid,.061,.13,zinc)
      }
      if(physics&&idx===1&&!atlas.central)landing(a)
      if(engineering&&idx===3){
        // Machine shop shutters run along the south elevation.
        B(0,-.053,-4.264,29.662,.143,8.652,0x8f8f8b,'paving')
        for(let s of side){
          const x=s*9.773
          metal(x,1.661,-.773,6.437,3.346,.542,ink)
          metal(x,1.631,-1.094,5.993,3.266,.124,zinc)
          if(!lod){
            B(x,.029,-3.24,7.262,.022,.099,0xd5ae4f)
            for(let u=-3;u<=3;u++)B(x+u*.962,.029,-4.412,.126,.023,2.441,0xc5a557,'plain',.337)
            for(let i=0;i<10;i++)metal(x,.323+.298*i,-1.182,5.981,.041,.07,steel)
            for(let u of side){
              C(x+u*3.212,.437,-1.519,.146,.913,.146,0xe3ad42)
              C(x+u*3.212,.617,-1.519,.149,.153,.149,ink)
            }
          }
        }
      }
    }
  })
  if(lod<2){
    B(0,3.567,-1.30,w-.03,.277,2.765,ink,'metal')
    B(0,3.699,-2.61,w-.03,.337,.342,ivory,'stone')
    if(!lod){
      const count=round(w/4.8)
      for(let i=0;i<count;i++){
        B(mid(i,count,w),3.404,-1.751,2.117,.076,.237,light,'lamp')
      }
    }
    if(!arts){
      const s=engineering?-1:1
      for(let j=0;j<(engineering?3:1);j++){
        let x=s*(w*.21+j*.839)
        C(x,h+1.85,d*.258,.814,4.25,.814,silver,'metal')
        C(x,h+3.769,d*.258,.926,.54,.926,slate,'metal')
      }
    }
  }
  if(name==='Sciences'&&lod<2){
    // A chased service riser and window-height vent panels distinguish
    // this lower laboratory range from the taller Physics block.
    metal(12.87,h*.489,-.412,4.255,h*.98,.44,ink)
    for(let j=0;j<3;j++){
      const x=11.51+1.332*j
      C(x,h*.5+1.274,-.756,.777,h+2.535,.777,silver,'metal')
      C(x,h+2.518,-.756,1.062,.216,1.062,zinc,'metal')
      if(!lod)for(let k=1;k<=7;k++)C(x,1.933*k,-.756,.868,.107,.868,steel,'metal')
    }
    if(!lod)for(let i=-3;i<=3;i++){
      const x=i*3.08
      if(Math.abs(x)<4.55)continue
      metal(x,2.011,-.429,2.622,1.775,.317,steel)
      for(let j=0;j<8;j++)metal(x,1.256+.202*j,-.647,2.578,.061,.168,silver)
    }
  }
}

// Twin spine wings around a high engineering hall. Deep grey concrete
// lintels continue down each flank, with a glazed end opening to the south.
// Two brown brick wings straddle the high engineering hall. The side
// nearest DCS now carries a complete 80 m elevation down the passage.
function manufacturing(a){
  const {w,d,h,lod}=a,tan=0x96593e,hall=w*.316,wing=(w-hall)/2,
    offset=(hall+wing)/2,roof=h+1.12,storey=(h-1.28)/3,bays=round(d/8)
  metal(0,roof/2,d/2,hall,roof,d)
  for(const s of side){
    B(s*offset,storey*1.5,d/2,wing,storey*3,d,tan,'brick')
    metal(s*offset,storey*3+.117,d/2,wing+.81,.292,d+1.046)
    T(s*w/2,0,d/2,s*Q)
    for(let j=0;j<3;j++){
      const y=storey*(j+.524)
      band(a,0,y,-.081,d-1.376,2.19,bays*5,silver,4)
      if(lod<2)metal(0,y+1.516,-.183,d,.296,.58,silver)
    }
    if(lod<2)for(let i=0;i<=bays;i++)
      B((i/bays-.5)*(d-.647),storey*1.5,-.212,.61,storey*3,.628,tan,'brick')
    if(!lod){
      metal(0,.224,-.105,d,.405,.266,ink)
      for(const t of side){
        const x=t*d*.25
        metal(x,1.764,-.293,4.083,3.528,.215,steel)
        for(let j=0;j<11;j++)metal(x,.344+j*.268,-.428,3.941,.06,.11,zinc)
        metal(x,3.46,-.547,4.518,.169,1.04,silver)
        B(x,3.324,-.859,1.174,.099,.119,light,'lamp')
      }
      if(s<0)L(-d*.35,3.793,-.597,4.662,.531,'WMG    /    IMC    →',blue,ivory)
    }
    P()
  }
  for(const s of side){
    T(0,0,s<0?0:d,s<0?0:PI)
    screen(a,0,roof/2,-.224,hall-.53,roof-.084,12,4,silver,0x497684)
    for(const t of side){
      const x=t*offset
      for(let j=0;j<3;j++){
        const y=storey*(j+.52)
        band(a,x,y,-.076,wing-1.93,2.349,10,silver,3)
        if(lod<2)metal(x,y+1.49,-.25,wing-1.309,.291,.735,silver)
      }
      B(t*hall*.5,roof*.5,-.418,.542,roof,1.024,tan,'brick')
      if(lod<2){
        metal(t*hall*.417,roof*.5,-.579,.155,roof,.352,ivory)
        for(let j=0;j<4;j++)B(t*hall*.348,(j+.5)*roof/4,-.599,.103,hypot(roof/4,hall*.138),.16,
          silver,'metal',0,0,t*(j%2?1:-1)*atan2(hall*.138,roof/4))
        B(x,storey*1.5,-.292,.553,3*storey,.672,tan,'brick')
      }
    }
    P()
  }
  metal(0,roof+.106,d/2,hall+1.081,.264,d+2.173,ink)
  if(lod===2){
    metal(0,roof+.858,d/2,hall,1.364,d)
    B(0,10.581,-.706,6.99,2.251,.285,ivory)
    L(0,10.581,-.871,5.98,1.869,'WMG',ivory,blue)
  }else{
    metal(0,roof+.297,d*.5,hall+1.091,.173,d+2.148,ivory)
    B(0,10.581,-.706,6.99,2.251,.285,ivory)
    L(0,10.581,-.871,5.98,1.869,'WMG',ivory,blue)
    for(const s of side){
      B(hall*.25*s,roof+.951,d/2,hall*.506,.147,d+.386,sky,'darkglass',0,0,-s*.135)
      if(!lod)for(let k=0;k<=bays*2;k++)
        B(hall*.25*s,roof+1.062,d*k/(2*bays),hall*.512,.142,.218,silver,'metal',0,0,-s*.135)
    }
    metal(0,roof+1.526,d/2,.438,.437,d+.482)
    L(0,9.122,-.448,9.542,.522,'INTERNATIONAL MANUFACTURING CENTRE',blue,ivory)
  }
}

// A full-length rooflight marks the internal street. The southern
// curtain wall shelters behind deep projecting sunbreaks.
// Each full-height aluminium rib projects 81 cm beyond the lot. At the
// pond corner the camera can otherwise swing inside the western return.
const digitalEntry=11.18
function digitalRibs(w,s,visit){
  const wing=(w-digitalEntry)/2
  for(let k=0;k<7;k++){
    const x=s*(wing+digitalEntry)/2+wing*(k/6-.5)
    visit(x,-.512,.16,.593,silver)
    if(k===1||k===5)visit(x,-.389,.424,.329,copper)
  }
}
function digital(a){
  const {w,d,h,lod}=a,entry=digitalEntry,wing=(w-entry)/2,offset=(wing+entry)/2,
    level=h/4,span=d*.252,rise=span*.328,angle=atan2(rise,span)
  B(0,h/2,d/2,w,h,d,0xa8aba3,'metal')
  faces(w,d,(len,idx)=>{
    if(idx===2){
      screen(a,0,h/2,-.156,w-.362,h-.143,round(w/1.7),4,steel,0x58818a)
      if(lod===2)return
      for(let i=1;i<=4;i++){
        const y=level*i
        metal(0,y,-.64,w+.149,.257,1.414,steel)
        if(!lod)for(let k=0;k<3;k++)metal(0,y+.061,-1.542-k*.175,w,.122,.129,silver)
      }
      if(!lod)for(let k=-7;k<=7;k++)metal(k*w/14,h/2,-1.141,.101,h,1.866,ivory)
    }else if(!idx){
      for(const s of side){
        const x=s*offset
        B(x,h/2,-.085,wing,h,.28,0x8b8d87,'metal')
        for(let j=0;j<4;j++){
          band(a,x,level*(.524+j),-.258,wing-1.057,2.072,24,ink,4)
          if(lod<2)metal(x,level*(.924+j),-.373,wing,.295,.661,tile)
        }
        if(!lod)digitalRibs(w,s,(u,z,width,depth,tint)=>metal(u,h/2,z,width,h,depth,tint))
      }
      screen(a,0,h*.5,-.376,entry-.12,h-.075,8,4,ivory,sky)
      for(const s of side)metal(s*entry*.5,h/2,-.336,.362,h,.965,copper)
      if(lod<2){
        B(0,10.642,-.765,4.831,1.503,.178,ink)
        L(0,10.641,-.884,4.01,1.047,'WMG',ink,ivory)
      }
    }else{
      screen(a,0,h*.5,-.087,span,h-.084,6,4,ivory,sky)
      const panel=(d-span)/2
      for(const s of side){
        const x=s*(span+panel)/2
        metal(x,h/2,-.173,panel,h,.403,s<0?copper:silver)
        if(lod===2)continue
        for(let i=0;i<4;i++)band(a,x,level*(.524+i),-.376,panel-1.994,2.001,6,ink)
        if(!lod)for(let i=1;i<=3;i++)metal(x,level*i,-.442,panel,.174,.489,ivory)
      }
    }
  })
  metal(0,h+.025,d/2,w+.936,.296,d+.719,steel)
  B(0,h+rise/2,d/2,w+.366,.245,hypot(span,rise),0x5f8394,'darkglass',0,-angle)
  metal(0,h+rise/2,(d+span)/2,w+.303,rise,.298,ink)
  if(lod<2){
    const count=round(w/3)
    for(let i=0;i<=count;i++)B((i/count-.5)*w,h+rise/2+.12,d/2,.151,.21,hypot(span,rise)+.182,ivory,'metal',0,-angle)
    for(const s of side){
      const x=w*.5*s
      G.tri([x,h,(d-span)/2],[x,h,(d+span)/2],[x,h+rise,(d+span)/2],silver,'metal')
    }
  }
}

// IIPSI, viewed across the water. The round stair sits at image right
// (negative x). Its parapet rises 3.13 m above the main roof.
function iipsi(a){
  const {w,d,h,lod}=a,level=h/4,tower=h+3.13,r=4.43,
    centre=-w/2+4.75,z=r+.02,edge=centre+r-.174,
    wing=w/2-edge,offset=(w/2+edge)/2,
    clay=0x343949,lead=0x35434b,frame=0x9daaa8
  metal(offset,h/2,d/2,wing,h,d,lead)
  metal((edge-w/2)/2,h/2,(d+z)/2,w-wing,h,d-z,lead)
  metal(offset,h-.069,d/2,wing+.38,.229,d+.266,silver)
  metal((edge-w/2)/2,h-.082,(d+z)/2,w-wing+.06,.188,d-z+.19,silver)
  // Continual dark horizontal louvres facing the afternoon sun.
  function ribbon(len,front){
    for(let j=0;j<4;j++){
      const y=level*(j+.51)
      band(a,0,y,-.072,len-.343,level-.974,Math.max(2,round(len/1.662)),ink,front?5:0)
      if(lod===2)continue
      metal(0,y+1.32,-.286,len+.018,.228,.697,ink)
      if(!front||!j)continue
      metal(0,y+1.142,-.683,len+.098,.124,1.297,lead)
      if(!lod){
        for(let k=0;k<3;k++)metal(0,y+1.126-k*.129,-1.342-k*.041,len+.13,.078,.126,frame)
        for(let k=0;k<=10;k++)metal((len-.251)*(k/10-.5),y+1.032,-.796,.066,.143,1.32,steel)
      }
    }
  }
  T(offset,0,0)
  ribbon(wing,true)
  P()
  T(w/2,0,d/2,Q)
  ribbon(d,false)
  P()
  T(0,0,d,PI)
  ribbon(w,false)
  P()
  T(-w/2,0,(d+z)/2,-Q)
  ribbon(d-z,false)
  P()
  if(lod<2){
    B(w/2-3.085,h-2.426,-.294,4.516,1.429,.247,lead,'metal')
    L(w/2-3.085,h-2.426,-.429,3.721,1.027,'WMG',lead,ivory)
    metal(offset,h+.58,d*.78,wing*.536,1.11,4.053,zinc)
    if(!lod)for(let j=0;j<6;j++)metal(offset,h+.139+j*.161,d*.78-2.06,wing*.504,.056,.117,ink)
  }
  if(!lod)for(const s of side){
    C(centre+s*2.42,.046,-.93,.38,.058,.38,ink,'metal')
    C(centre+s*2.42,.078,-.93,.277,.018,.277,light,'lamp')
  }
  // Flat base courses give way to a progressively projecting brick
  // pattern. Facets at close range give the staircase a round silhouette.
  T(centre,0,z)
  if(lod===2)C(0,tower/2,0,r*2,tower,r*2,clay,'brick')
  else{
    const pattern=G.rand(2012),n=lod?16:32,panel=2*(r-.065)*Math.tan(PI/n)
    C(0,tower-.108,0,2*r,.182,2*r,lead,'metal')
    for(let i=0;i<n;i++){
      T(0,0,0,2*PI*i/n)
      B(0,tower/2, .137-r,panel+.012,tower,.156,clay,'brick')
      metal(0,tower-.045,.083-r,panel+.026,.114,.155,ink)
      if(!lod){
        const start=2.52
        for(let k=0;k<16;k++){
          const y=start+(tower-start)*(k+.5)/16,relief=.087+.063*k/15
          if(y<h-.2&&cos(2*PI*i/n)<-.093)continue
          if(pattern()>.18+.052*k)continue
          B((pattern()-.5)*panel*.603,y+round(pattern()*6-3)*.077,.101-r,panel*.32,.23,relief*1.71,
            k%3?0x383e4c:0x333947,'brick')
        }
      }
      P()
    }
  }
  P()
}

// October 2018. The three-storey laboratory interrupts a single tall
// volume for the industrial plant. The translucent wall faces the loop.
function mec(a){
  const {w,d,h,lod}=a
  const frame=0x26313d,anthracite=0x494f58,veil=0xa4b9b7,lip=0x91999a,
        lab=d*.48,r=w*.5,level=h/3,near=lod===0,far=lod===2
  metal(0,h/2,lab/2,w,h,lab,anthracite)
  metal(0,h-.034,lab/2,w+.381,.262,lab+.386,frame)
  const shell=h-.68,depth=d-lab
  metal(0,shell/2,lab+depth/2,w-.448,shell,depth,veil)
  metal(0,shell-.031,lab+depth/2,w-.134,.249,depth+.162,lip)
  // Recessed dark ribbons interrupted by the full-height glass front door.
  function labWall(len,front){
    const offset=front?len*.255:0
    for(let j=0;j<3;j++){
      const y=level*(j+.51),height=level*(j?.47:.62)
      const l=front?(len-10.81)/2:len-2.933
      for(let s of front?side:[0]){
        const x=front?s*(len*.5-l*.5-.793):0
        band(a,x,y,-.104,l,height,round(l/1.645),frame,front?4:0)
        if(!far){
          metal(x,y+height*.5+.106,-.246,l+.276,.193,.527,frame)
          metal(x,y-height*.5-.117,-.253,l+.259,.126,.438,lip)
          if(!near)for(let i=1;i<6;i++)metal(x+l*(i/6-.5),y,-.228,.083,height,.125,ink)
        }
      }
      if(near)metal(0,j*level+.117,-.031,len,.045,.092,frame)
    }
    if(far)return
    metal(0,.249,-.067,len-.068,.49,.147,0x6f797a)
    const n=round(len/2.23)
    if(near)for(let i=0;i<=n;i++)metal(len*(i/n-.5),h/2,-.04,.049,h-.191,.071,frame)
    if(!front)return
    screen(a,0,h*.494,-.304,8.376,h-.431,6,6,frame,0x506978)
    for(let s of side){
      metal(s*4.144,h*.49,-.478,.219,h-.272,.612,lip)
      metal(s*2.304,h*.49,-.489,.129,h-.197,.316,ink)
    }
    for(let j=1;j<3;j++)metal(0,j*level,-.499,8.213,.342,.332,frame)
    // Timber lining beneath the shared door canopy.
    B(0,3.037,-1.701,7.551,.052,2.138,0xaf805e,'wood')
    if(near)for(let s of side)metal(s*3.765,3.458,-1.622,.092,.642,2.165,frame)
    const x=len*.348,y=level*2.893
    metal(x,y,-.274,5.978,1.577,.428,frame)
    L(x,y,-.509,4.619,1.056,'WMG',frame,ivory)
    if(near){
      metal(-offset,1.511,-.421,3.531,1.147,.134,blue)
      L(-offset,1.732,-.508,3.192,.31,'MATERIALS ENGINEERING',blue,ivory)
      L(-offset,1.304,-.511,2.091,.272,'RECEPTION   →',blue,ivory)
    }
  }
  labWall(w,true)
  function veilWall(len,end){
    if(far)return
    metal(0,1.017,-.066,len,2.034,.157,0x69767b)
    const n=round(len/(near?.735:3.4)),row=shell-2.244
    for(let j=0;j<n;j++){
      const x=mid(j,n,len),c=[0x9db0b3,0xa6bdbf,0xabc1bf,0xa1b5ba][(j*17+j%3)%4]
      metal(x,2.02+row/2,-.117,len/n-.056,row,.137,c)
    }
    for(let i=0;i<3;i++)metal(0,2.019+row*i/3,-.153,len,.097,.159,steel)
    if(!end)return
    const x=len*.22
    // The loading apron meets the slanting pavement along Academic Loop.
    // Its far edge is parallel to the section from (93,94) to (65,131).
    const apronEdge=t=>[t,.071,-(93-71-(97.5+t-94)*28/37-6.126)]
    const left=x-3.711,right=x+3.711,corner=[left,.071,.04]
    G.tri(corner,[right,.071,.04],apronEdge(right),0x9c9990,'paving')
    G.tri(corner,apronEdge(right),apronEdge(left),0x9c9990,'paving')
    metal(x,2.418,-.199,6.063,4.836,.383,frame)
    metal(x,2.356,-.416,5.518,4.712,.122,slate)
    if(near){
      for(let j=1;j<19;j++)metal(x,j*.246,-.501,5.516,.027,.069,zinc)
      for(let s of side){
        metal(x+s*2.812,.558,-.486,.189,1.116,.184,0xf7bc4c)
        metal(x+s*2.812,.665,-.491,.194,.141,.198,ink)
      }
      L(x,4.196,-.565,3.335,.355,'DELIVERIES',ink,ivory)
    }
  }
  for(let s of side){
    T(s*r,0,lab/2,s*Q);labWall(lab,false);P()
    T(s*(r-.224),0,lab+depth/2,s*Q);veilWall(depth,false);P()
  }
  T(0,0,d,PI);veilWall(w-.448,true);P()
  if(far)return
  metal(-.171*w,h+.632,lab*.635,.436*w,1.259,.436*lab,zinc)
  for(let i=0;i<4;i++)C(.214*w+i*.931,h+.741,lab*.661,.577,2.31,.577,steel,'metal')
  if(near)for(let k=0;k<7;k++)metal(-.171*w,h+.214+k*.128,lab*.417-.037,.419*w,.058,.094,frame)
}

// International Institute for Nanocomposites Manufacturing, 2014.
// Two modular floors around a nine-metre process space. A second
// metal skin runs in front of the framed building under a single pitch.
function iinm(a){
  const {w,h,d,lod}=a
  const rise=1.187,low=h-rise,slope=atan2(rise,d),near=!lod,far=lod===2
  const skin=0xaeb8ba,frame=0x53616b,shadow=0x26353e,white=0xd0d6d5
  metal(0,low/2,d/2,w-.219,low,d-.211,frame)
  B(0,h-rise/2+.043,d/2,w+.946,.233,hypot(rise,d)+1.493,white,'metal',0,-slope)
  metal(0,h-rise/2,d-.102,w-.206,rise,.197,skin)
  for(let x of [-w/2+.1,w/2-.1])
    G.tri([x,low,0],[x,low,d],[x,h,d],skin,'metal')
  metal(0,low-.022,-.744,w+.944,.245,.177,frame)
  metal(0,h+.029,d+.744,w+.944,.243,.177,frame)
  faces(w,d,(l,idx)=>{
    const front=!idx,flank=idx%2===1,modules=flank?7:6,n=near?14:6
    const l0=front?(l-6.72)/2:l,offset=front?l*.25+1.68:0
    for(let s of front?side:[0]){
      const x=s*offset
      if(far)metal(x,low*.561,-.036,l0,low*.874,.136,skin)
      else{
        // Flat seams open to deep shadows at the ends of the day.
        const t=(low-1.043)/n
        for(let i=0;i<n;i++){
          const y=1.043+(i+.5)*t
          metal(x,y,-.047,l0-.067,t-.053,.148,i%3===1?0x9facae:skin)
          if(near){
            metal(x,y-t*.439,-.151,l0-.103,.047,.071,white)
            metal(x,y+t*.242,-.125,l0-.087,.035,.038,0x79888a)
          }
        }
      }
      const k=front?modules/2:modules
      if(!far)for(let i=0;i<=k;i++){
        const x1=x+l0*(i/k-.5)
        metal(x1,low*.515,-.155,.134,low*.96,.211,frame)
        if(near)metal(x1,low*.528,-.259,.082,low*.936,.042,white)
      }
      if(front){
        band(a,x,2.177,-.272,l0-.841,2.049,6,shadow,3)
        band(a,x,6.317,-.273,l0-.842,1.918,6,shadow,3)
      }else if(flank)for(let k of side)
        band(a,k*l*.279,2.088,-.221,l*.348,1.497,6,shadow,3)
    }
    if(far)return
    metal(0,.279,-.047,l-.092,.553,.201,0x787e7d)
    B(0,low-.027,-.202,l,.076,.119,0xbfe4f2,'lamp')
    if(near&&flank)for(let i=0;i<modules;i++){
      const x=mid(i,modules,l),H=rise*(idx===1?i+.52:modules-i-.48)/modules
      metal(x,low+H/2,-.013,l/modules-.111,H,.134,skin)
    }
  })
  screen(a,0,low*.499,-.297,6.573,low-.222,4,4,shadow,0x526e79)
  if(far)return
  for(let s of side)metal(s*3.314,low/2,-.374,.212,low,.685,frame)
  metal(0,4.178,-.451,6.574,.509,.355,shadow)
  L(0,4.187,-.644,5.993,.308,'NANOCOMPOSITES MANUFACTURING',shadow,ivory)
  metal(-w*.318,8.087,-.334,4.515,1.342,.272,frame)
  L(-w*.318,8.087,-.481,3.799,.91,'WMG',frame,ivory)
  if(near){
    for(let s of side)metal(s*1.468,6.814,-.534,.109,4.423,.213,silver)
    for(let i=-1;i<=1;i++){
      const x=i*3.833
      B(x,h+.071,d*.622,3.69,.139,d*.515,0x384d5b,'darkglass',0,-slope)
      for(let j=-3;j<=3;j++)metal(x,h+.152+rise*.06*j,d*(.622+.06*j),3.69,.051,.058,silver)
    }
    for(let j=0;j<3;j++){
      C(w*.286+j*.682,h+.463,d*.857,.448,1.562,.448,zinc,'metal')
      C(w*.286+j*.682,h+1.226,d*.857,.617,.147,.617,silver,'metal')
    }
  }
}

// AMMC's steel research hall is lit from above. Vary the rectangular
// cladding cassettes without changing the layout seed of the campus.
function ammc(a){
  const {w,d,h,lod}=a,navy=0x2d4452,ash=0x707e86,pale=0xc7cfcf,
    skin=[navy,0x536774,ash,0x88959d,0x9eabad,0xbac5c7,pale],
    pick=G.rand(2016),entry=Math.min(w*.222,12.4),sill=.529
  metal(0,h/2,d/2,w,h,d,0x43545e)
  metal(0,h-.042,d/2,w+.363,.201,d+.352,ash)
  B(0,sill/2,d/2,w+.259,sill,d+.258,0x635e58,'brick')
  faces(w,d,(len,idx)=>{
    const n=Math.max(4,round(len/(lod===2?7.7:3.38))),span=(len-.038)/n,
      rows=lod===2?1:5,rise=(h-sill-.093)/rows
    for(let i=0;i<n;i++){
      const x=mid(i,n,len-.038)
      let colour=(pick()*6)|0
      for(let j=0;j<rows;j++){
        colour=(colour+1+((pick()*5)|0))%skin.length
        metal(x,sill+rise*(j+.5),-.052,span-.032,rise-.032,.119,skin[colour])
      }
    }
    if(lod<2){
      for(const s of side)metal(s*(len/2-.044),h*.5,-.082,.121,h-.036,.127,steel)
    }
    if(idx===0){
      // Staff rooms either side of a tall glazed entrance.
      screen(a,0,(h-.697)/2,-.249,entry,h-.687,8,3,silver,0x355469)
      for(const s of side){
        const width=(w-entry)*.305,x=s*(entry/2+width/2+1.2)
        metal(s*entry/2,(h-.617)/2,-.287,.286,h-.623,.602,navy)
        for(let k=0;k<2;k++){
          const y=h*(.208+k*.393)
          band(a,x,y,-.198,width,h*.222,round(width/1.617),steel,3)
          if(lod<2)metal(x,y+h*.118,-.301,width+.373,.137,.551,navy)
        }
      }
      if(lod<2){
        B(0,h*.682,-.542,5.434,1.841,.194,ivory)
        L(0,h*.682,-.678,4.659,1.279,'WMG',ivory,navy)
      }
    }else if(idx===2){
      for(const s of side){
        const x=w*s*.293
        metal(x,2.736,-.194,6.06,5.473,.236,navy)
        metal(x,2.516,-.312,5.662,5.027,.086,ash)
        if(!lod){
          for(let k=1;k<18;k++)metal(x,k*.279,-.372,5.663,.052,.052,steel)
          for(const j of side)metal(x+j*2.955,1.139,-.387,.195,2.261,.18,0xd8ab4a)
          B(x,5.32,-.364,1.167,.103,.091,light,'lamp')
        }
      }
    }
    if(!lod&&idx){
      const x=len*.268
      for(let k=0;k<7;k++)metal(x,h-.941-.151*k,-.163,3.31,.104,.135,ink)
      const dx=-len*.302
      metal(dx,1.221,-.212,1.27,2.456,.272,ink)
      metal(dx,1.179,-.346,1.088,2.352,.078,ash)
      metal(dx,1.002,-.423,.786,.084,.094,silver)
      L(dx,1.831,-.407,.837,.216,'FIRE EXIT',0x246653,ivory)
    }
  })
  if(lod===2)return
  for(let j=-3;j<=3;j++){
    const x=w*j/8
    metal(x,h+.148,d*.62,2.202,.239,d*.555,navy)
    B(x,h+.347,d*.62,1.931,.189,d*.531,0x718b9c,'darkglass')
    if(!lod)for(let k=-2;k<=2;k++)metal(x,h+.459,d*(.62+k*.128),1.94,.08,.095,pale)
  }
  if(!lod)for(const s of side){
    const x=s*w*.324
    metal(x,h+.662,d*.155,4.424,1.224,2.113,steel)
    for(let j=0;j<6;j++)metal(x,h+.162+j*.177,d*.155-1.103,4.173,.093,.123,ink)
    C(x-2.736,h+1.244,d*.155,.515,2.446,.515,silver,'metal')
    C(x-2.736,h+2.363,d*.155,.853,.256,.853,steel,'metal')
  }
}

function phyto(a){
  // Warwick's 2013 GroDome sits on the dark brick ground floor. Keep
  // the curved silhouette at all distances, including the end profile.
  const {w,d,h,lod}=a,near=!lod,far=lod===2
  const floor=h*.432,base=floor+.2,shoulder=base+1.235,rise=h-shoulder
  const brick=0x56413a,frame=0xd0d3c9,opal=0x9db9b8,deep=0x60777c
  const r=d/2-.36,len=w*.819,span=w-len,centre=span/2-.172,end=centre-len/2
  const bays=round(len/2.45),steps=[14,10,6][lod]
  B(0,floor/2,d/2,w,floor,d,brick,'brick')
  metal(0,floor+.057,d/2,w+.18,.232,d+.21,ink)
  metal(0,floor+.208,d/2,w+.298,.129,d+.278,silver)
  B(centre,(floor+shoulder)/2,d/2,len,shoulder-floor,r*2,0x89a9af,'glass')
  // A continuous shell in elliptical sections. Every third rib has
  // a little more depth than the narrow panel joins in between.
  const section=i=>[shoulder+rise*sin(PI*i/steps),d/2-r*cos(PI*i/steps)]
  for(let i=0;i<steps;i++){
    const [y,z]=section(i),[y1,z1]=section(i+1),cy=(y+y1)/2,cz=(z+z1)/2
    const angle=-atan2(y1-y,z1-z),run=hypot(y1-y,z1-z)
    B(centre,cy,cz,len,.109,run+.044,i%3===1?0xa7c1be:opal,'glass',0,angle)
    for(const s of side){
      const x=centre+s*len/2
      G.tri([x,shoulder,d/2],[x,y,z],[x,y1,z1],0x89a8af,'glass')
    }
    if(far)continue
    metal(centre,y+.015,z,len+.15,.109,.118,frame)
    for(let j=0;j<=bays;j+=near?1:bays){
      const x=end+len*j/bays,heavy=j%3===0||j===bays
      B(x,cy,cz,heavy?.137:.074,heavy?.296:.198,run+.12,frame,'metal',0,angle)
    }
  }
  // Sheet-metal end block against the curved glazing.
  const block=w/2+end+.09,shell=h*.853,bc=end-block/2
  metal(bc,(floor+shell)/2,d*.431,block,shell-floor,d*.808,steel)
  metal(bc,shell,d*.431,block+.183,.194,d*.833,silver)
  if(far)return
  for(const s of side){
    const x=centre+s*(len*.5+.024)
    for(let i=-4;i<=4;i++){
      const z=d*.5+i*r/5,top=shoulder+rise*Math.sqrt(1-i*i/25)
      metal(x,(base+top)/2,z,.139,top-base,.09,frame)
    }
    metal(x,shoulder,d/2,.12,.139,r*2,frame)
    const edge=d*.5+s*r
    metal(centre,shoulder,edge,len+.184,.137,.151,frame)
    metal(centre,base+.228,edge,len+.133,.314,.223,deep)
    for(let j=0;j<=bays;j++)metal(end+len*j/bays,(base+shoulder)/2,edge,.114,shoulder-base,.164,frame)
    if(!near)continue
    for(let j=0;j<bays;j++)if((j+(s+1))%5<2)
      B(end+len*(j+.5)/bays,base+.77,edge+s*.027,len/bays-.112,.659,.016,0x9fae9c,'lamp')
  }
  faces(w,d,(length,idx)=>{
    const long=idx%2===0
    metal(0,.197,-.035,length,.335,.085,0x383c3d)
    const vent=(x,y,width)=>{
      metal(x,y,-.062,width,1.295,.131,ink)
      if(near)for(let i=-4;i<=4;i++)B(x,y+i*.132,-.147,width-.067,.057,.159,steel,'metal',0,.221)
    }
    if(long){
      band(a,-.286*w,2.575,-.113,.241*w,1.492,5,silver,2)
      vent(w*.341,2.771,w*.147)
      if(!idx)vent(w*.171,2.771,1.823)
    }else vent(d*.248,2.79,2.431)
    if(!near)return
    for(const s of side){
      const px=s*(length/2-.94)
      C(px,floor*.509,-.123,.145,floor,.145,zinc,'metal')
      for(let k=0;k<3;k++)metal(px,.72+1.63*k,-.079,.211,.097,.206,steel)
      metal(px*.742,4.131,-.154,.619,.164,.364,ink)
      B(px*.742,4.042,-.171,.522,.033,.24,light,'lamp')
    }
  })
  if(!near)return
  for(let j=1;j<9;j++)metal(bc,floor+(shell-floor)*j/9,d*.431,block+.046,.038,d*.809,ink)
  for(let i=0;i<6;i++)metal(bc+(i/5-.5)*(block-.119),(floor+shell)/2,d*.027,.039,shell-floor,.064,zinc)
  for(let i=-3;i<=3;i++){
    const z=d/2+i*2.09
    metal(end+len+.113,shoulder-.408,z,.121,.854,.102,steel)
  }
  metal(end+len+.113,shoulder,d/2,.12,.112,d-.9,steel)
}

function riley(a){
  // Science Park offices. A partial upper floor behind the long brick
  // wing. The glazed mall takes light through the strip between them.
  const {w,d,lod}=a,far=lod===2,near=!lod
  const shell=0xe0ddd2,brick=0xb76846,rail=0x798589,glass=0x567785
  B(0,3.588,d/2,w,7.164,d,brick,'brick')
  metal(0,7.069,d/2,w+.53,.236,d+.51,rail)
  G.roof(0,7.788,d*.169,w+.47,1.212,d*.354,0x62686d,'slate')
  const top=d*.535
  B(0,8.876,d-top/2,w-.31,3.576,top,shell,'metal')
  metal(0,10.724,d-top/2,w+1.058,.318,top+1.683,steel)
  B(0,8.974,d-top-.081,w-1.656,2.427,.183,glass,'glass')
  B(0,8.924,d+.067,w-1.656,2.319,.182,slate,'darkglass')
  screen(a,0,3.656,-.18,7.986,7.201,6,3,silver,glass)
  faces(w,d,(len,j)=>{
    const front=j===0
    for(let f=0;f<2;f++){
      const y=2.042+f*3.354
      if(!near){
        if(front)for(const s of side)B(s*(len/4+1.602),y,-.067,len/2-6.02,1.818,.17,slate,'darkglass')
        else B(0,y,-.064,len-2.688,1.787,.153,slate,'darkglass')
        continue
      }
      const n=front?4:round(len/4.655),step=(front?len/2-5.113:len-1.28)/n
      for(let i=0;i<n;i++){
        if(front)for(const s of side)band(a,s*(4.408+step*(i+.5)),y,-.039,step-.672,1.751,3,silver,2)
        else band(a,mid(i,n,step*n),y,-.041,step-.762,1.748,3,silver,2)
      }
    }
    if(near){
      metal(0,.247,-.036,len+.11,.402,.134,0x564644)
      for(const s of side)C(s*(len*.5-.435),3.605,-.112,.139,7.143,.139,rail,'metal')
      if(j%2)screen(a,(j===1?1:-1)*(d-top)*.5,8.912,.035,top-1.656,2.283,7,1,silver,glass)
    }
  })
  if(far)return
  // Loading apron, three marked bays and the narrow drive out to the loop.
  B(0,-.033,-2.099,w,.128,4.199,0xb4aba0,'paving')
  B(0,-.048,-7.405,19.2,.109,6.412,0x635f5c,'road')
  B(0,-.051,-17.699,6.294,.107,14.224,0x5e5957,'road')
  if(near){
    for(const s of side){
      B(s*3.192,.018,-16.435,.149,.048,11.671,stone,'stone')
      B(s*6.346,.011,-10.644,6.532,.062,.141,stone,'stone')
      B(s*(w/4+4.8),.016,-4.178,w/2-9.6,.068,.136,stone,'stone')
    }
    for(let i=0;i<4;i++)B(1.402+i*2.532,.012,-6.819,.084,.008,4.837,ivory)
    B(5.201,.013,-4.458,7.663,.011,.086,ivory)
    for(let i=0;i<8;i++)B(-4.93+i*.667,.012,-7.357,.091,.009,4.9,0xdfb84c,'plain',.532)
    for(let i=0;i<5;i++)B(-1.397+i*.689,.009,-19.432,.423,.013,.139,ivory)
    for(let i=0;i<4;i++)B(0,.008,-11.778-i*1.973,.094,.008,1.044,ivory)
  }
  const mall=d*.401
  G.roof(0,7.939,mall,w-.362,1.574,d*.129,glass,'darkglass')
  for(const s of side){
    metal(s*4.089,3.628,-.223,.364,7.288,.708,shell)
    metal(s*w*.25,8.887,d-top-.224,.322,3.39,.313,shell)
  }
  metal(0,7.268,-.533,8.832,.221,2.347,shell)
  metal(0,3.332,-1.055,5.122,.213,1.89,shell)
  metal(0,3.676,-1.972,5.133,.626,.105,ink)
  L(0,3.686,-2.039,4.719,.564,'RILEY COURT',ink,ivory)
  if(lod)return
  B(0,.022,-1.856,8.874,.092,3.871,0xc2b9ab,'paving')
  for(const s of side){
    B(s*.798,1.525,-.437,1.596,3.027,.171,ink,'metal')
    B(s*.798,1.529,-.549,1.453,2.854,.083,slate,'darkglass')
    metal(s*.141,1.39,-.661,.051,.842,.068,silver)
    metal(s*.798,1.027,-.62,1.46,.061,.026,ivory)
    for(let j=1;j<=3;j++)metal(s*(j*1.246),5.75,-.638,.083,2.773,.083,shell)
  }
  for(let i=0;i<=22;i++){
    const x=mid(i,23,(w-1.681)*23/22)
    metal(x,8.911,d-top-.237,.091,2.535,.134,silver)
    metal(x,8.905,d+.19,.084,2.412,.133,rail)
    if(!(i%2))G.roof(x,7.963,mall,.087,1.591,d*.133,rail,'metal')
  }
  metal(0,10.967,d-top-.777,w+1.117,.184,.175,shell)
  metal(0,9.465,d-top-.225,w-1.632,.081,.113,rail)
  metal(0,8.274,d*.169,w+.62,.33,.308,rail)
  B(2.697,1.391,-.457,1.044,.414,.054,shell,'metal')
  L(2.697,1.391,-.494,.965,.213,'VISITORS',shell,ink)
}

function dac(a){
  // The Degree Apprenticeship Centre only opened in September 2019.
  // For October 2018 we show the site being prepared inside the hoarding.
  const {w,d,lod}=a,near=!lod,far=lod===2
  const clay=0x8a6145,ply=0x47585e,navy=0x33454e,yellow=0xe3a122,ochre=0x9b681e
  B(0,.019,d/2,w,.056,d,clay,'stone')
  faces(w,d,(len,j)=>{
    const tint=j%2?navy:ply
    B(0,1.181,.064,len,2.329,.125,tint,'metal')
    if(far)return
    metal(0,2.344,.071,len+.083,.11,.192,slate)
    if(near){
      const n=round(len/2.432)
      metal(0,.212,-.027,len,.279,.074,navy)
      for(let i=0;i<=n;i++)metal(len*(i/n-.5),1.226,-.019,.034,2.184,.039,navy)
    }
    if(!j||j===2){
      const x=-len*.19
      metal(x,1.411,-.056,10.124,1.527,.098,ivory)
      L(x,1.681,-.118,9.495,.605,'Degree Apprenticeship Centre',ivory,ink)
      L(x,1.011,-.118,8.793,.362,'WMG    •    UNIVERSITY OF WARWICK    /    2019',ivory,plum)
    }
    if(!near)return
    const x=len*.353
    metal(x,1.4,-.091,1.798,1.32,.135,ivory)
    L(x,1.793,-.167,1.729,.322,'DANGER',wine,ivory)
    L(x,1.396,-.167,1.564,.21,'Construction site',ivory,ink)
    L(x,1.092,-.167,1.23,.214,'Keep out',ivory,ink)
    if(j===0){
      metal(5.153,1.295,-.097,7.16,2.443,.184,steel)
      for(const s of side){
        metal(5.153+s*1.784,1.3,-.195,3.473,2.36,.166,navy)
        B(5.153+s*1.784,1.31,-.321,4.113,.111,.101,steel,'metal',0,0,s*.56)
        for(const y of [.453,2.132])metal(5.153+s*3.483,y,-.249,.456,.109,.13,ink)
      }
      metal(5.156,1.242,-.393,.576,.207,.093,yellow)
      for(let i=0;i<3;i++)metal(-len*.425+i*.363,1.299,-.075,.184,1.246,.089,yellow)
    }
  })
  // Gravel outside the site gate with tyre marks from deliveries.
  B(5.154,-.041,-4.581,7.672,.091,9.228,0x897560,'stone')
  if(near){
    for(const s of side){
      B(5.154+s*1.311,.009,-4.554,.457,.008,8.866,0x69523d,'stone',-.023)
      for(let i=0;i<22;i++){
        const z=-i*.403-.423
        B(5.26+s*1.311+z*.023,.015,z,.367,.008,.096,0x58402e,'stone',s*.382)
      }
      for(let i=0;i<14;i++){
        const x=5.154+s*(3.578+.376*a.rand())
        E(x,-.037,-8.754*a.rand()-.253,.188+.562*a.rand(),.137,.322+.59*a.rand(),0x756354,'stone')
      }
    }
  }
  // Portable site office and stored pipes behind the fence.
  const cx=-w*.258,cz=d*.691
  B(cx,1.556,cz,8.654,2.982,3.441,0x899299,'metal')
  metal(cx,3.051,cz,8.882,.154,3.58,navy)
  if(!far){
    for(const s of side){
      metal(cx+s*4.228,1.553,cz,.164,2.963,3.541,navy)
      screen(a,cx+s*2.292,2.159,cz-1.738,2.153,1.085,3,1,ivory,slate)
    }
    B(cx,1.379,cz-1.784,1.047,2.308,.197,ink,'metal')
    for(let i=0;i<8;i++){
      C(cx+5.72+(i%3)*.769,.459+Math.floor(i/3)*.748,cz,.729,4.754,.729,copper,'metal',0,Q)
    }
  }
  // Tracked digger. Cylinder pin positions also define boom and dipper.
  T(w*.156,0,d*.453,.274)
  const link=(x1,y1,x2,y2,z,h,t,c)=>{
    B((x1+x2)/2,(y1+y2)/2,z,hypot(x2-x1,y2-y1),h,t,c,'metal',0,0,atan2(y2-y1,x2-x1))
  }
  if(!far){
    for(const s of side){
      B(-.566,.554,s*.891,4.13,.894,.638,ink,'metal')
      for(const x of [-2.62,1.487])C(x,.554,s*.891,.89,.631,.89,ink,'metal',0,Q)
    }
    B(-1.044,1.497,0,3.834,1.161,2.745,yellow,'metal')
    C(-.461,1.238,0,2.61,.233,2.61,ink,'metal')
    B(-2.069,1.691,-1.397,1.254,.444,.081,ink,'metal')
    B(5.148,.666,0,1.789,1.103,.872,0x615044,'metal',0,0,.426)
  }
  B(-.683,2.779,-.813,2.042,1.991,1.201,ink,'metal')
  B(-.683,3.772,-.813,2.17,.139,1.352,yellow,'metal')
  link(.173,1.71,2.846,5.361,0,.734,.67,yellow)
  link(2.846,5.361,4.961,5.716,0,.633,.664,yellow)
  link(4.961,5.716,5.671,1.024,0,.417,.514,yellow)
  if(near){
    for(const s of side){
      B(-.697,2.972,-.813+s*.612,1.826,1.343,.046,sky,'darkglass')
      metal(-.738,2.972,-.813+s*.648,.071,1.404,.056,ink)
      link(.561,1.462,2.626,4.321,s*.427,.169,.177,ochre)
      link(2.031,3.494,3.368,5.298,s*.438,.096,.104,silver)
      for(const [x,y] of [[.173,1.71],[2.846,5.361],[4.961,5.716],[5.671,1.024]])C(x,y,s*.342,.237,.126,.237,ink,'metal',0,Q)
    }
    B(.349,2.983,-.813,.036,1.345,.998,sky,'darkglass')
    C(-1.579,3.949,-.451,.146,.279,.146,0xe68d28,'lamp')
    for(let i=0;i<4;i++)metal(-2.078,1.54+i*.097,-1.448,1.084,.034,.036,steel)
  }
  P()
}

const standard=window.building
// Measurements used by both the visuals and the footprint pass. Reach
// joins the paved path, projection sets the doors back from the canopy.
const {point:g,yaw:turn}=atlas.academic
const models=new Map([
  ['DAC site',{draw:dac,external:true}],
  ['Riley Court',{draw:riley,external:true}],
  ['Phytobiology Facility',{draw:phyto,reach:13.953,projection:.18,opening:4.68,accent:0x325663,title:'PHYTOBIOLOGY',sign:'PLANT SCIENCE',tint:teal}],
  ['AMMC',{draw:ammc,reach:13.0623,projection:.676,opening:7,accent:blue,title:'AMMC',tint:blue}],
  ['IINM',{draw:iinm,reach:3.5,projection:.64,opening:5.6,accent:teal,tint:teal}],
  ['MEC',{draw:mec,reach:3,projection:.68,opening:7.3,accent:blue,title:'MATERIALS ENGINEERING CENTRE',tint:blue}],
  ['Zeeman Building',{draw:zeeman,reach:9,projection:1.635,opening:7.8,accent:blue,
    sign:'Mathematics',planters:[[-11.73,-.973,4.04,0xb48a52]]}],
  ['Computer Science',{draw:computing,reach:6,projection:.784,opening:7.21,accent:teal,
    sign:'DCS',tint:teal,paving:2.644,planters:side.map(s=>[s*10.49,-.896,3.818,0x995ba3])}],
  ['Mathematical Sciences',{draw:statistics,reach:3.5,projection:.29,opening:5.24,accent:0x38444c,
    title:'MATHEMATICAL SCIENCES',sign:'MSB',tint:teal,paving:4.672}],
  ['Physics',{draw:modernist,reach:atlas.fit?8.88:5.52,projection:.755,opening:6.927,accent:blue}],
  ['Engineering',{draw:modernist,reach:7.978,projection:.755,opening:6.927,accent:copper}],
  ['Humanities',{draw:modernist,reach:atlas.fit?7.47:18.54,projection:.755,opening:6.927,accent:wine,
    sign:'Arts',height:19.45,planters:side.map(s=>[s*7.072,-2.558,5.153,0x8b4f5a])}],
  ['Sciences',{draw:modernist,reach:atlas.fit?5.99:8.51,projection:.755,opening:6.927,accent:teal}],
  ['IIPSI',{draw:iipsi,reach:13,projection:.676,opening:6.34,accent:blue,
    title:'IIPSI',tint:blue}],
  ['IMC',{draw:manufacturing,reach:11,projection:.676,opening:7.855,accent:blue,
    title:'WMG     /     IMC',tint:blue}],
  ['International Digital Laboratory',{draw:digital,reach:3,projection:.686,opening:8.957,accent:teal,
    sign:'IDL',tint:teal}]
])
// Registration is separate from the draws. A camera crossing a cell
// boundary must never leave duplicate collision objects behind it.
const fits=new Map()
function install(b){
  const placed=new Set()
  const fit=(kind,u,v,w,d)=>{
    const p=rooms.worldPoint(b,u,v-b.d*.5)
    if(world.furniture(kind,p.x,p.z,w,d,b.yaw))placed.add(kind+u)
  }
  const model=models.get(b.name)
  if(model.external)return
  const {opening,projection,reach,planters=[]}=model
  model.post=[opening/2+(b.type==='msb'?2.46:1.58),-projection-1.04]
  fit('totem',...model.post,1.44,.226)
  if(b.name==='IIPSI')for(const s of side){
    const p=rooms.worldPoint(b,-15.25+s*2.42,-.93-b.d*.5)
    world.lights.push([p.x,.35,p.z,3.25])
  }
  const canopy=rooms.worldPoint(b,0,-b.d*.5-projection-1.39)
  world.lights.push([canopy.x,2.973,canopy.z,1.45])
  for(let s of side){
    fit('canopy',s*(opening/2-.23),-projection-1.831,.108,.108)
    if(reach)fit('bollard',s*2.555,-reach*.75,.144,.144)
  }
  for(const [x,z,w] of planters)fit('planter',x,z,w,.893)
  if(b.name==='Mathematical Sciences')for(const k of side)fit('MSB planter',k*3.633,-1.211,.74,.74)
  if(model.draw===digital){
    // Between the ribs the sill projects 567 mm beyond the lot. When
    // backing away from Maths Pond the camera can otherwise enter the glass.
    const wing=(b.w-digitalEntry)/2
    const guard=(u,v,w,d)=>{
      const p=rooms.worldPoint(b,u,v-b.d*.5)
      world.addBlock(p.x,p.z,w,d,b.yaw)
    }
    for(const s of side){
      guard(s*(wing+digitalEntry)/2,-.284,wing,.568)
      digitalRibs(b.w,s,guard)
    }
  }
  if(b.name==='Zeeman Building')fit('Zeeman cycles',14.36,-3.79,7.16,2.25)
  fits.set(b.name,(kind,u)=>placed.has(kind+u))
}
for(const b of atlas.buildings)if(models.has(b.name))install(b)
if(world.furniture('cycle shelter',...g(-75.8,18),8.575,2.255,Q+turn))
  world.feature(...g(-75.8,18),5,bikePort)
// The final range turns through four angles. A 56 m square collision
// box would fill the rear dogleg and let people walk through the glass.
world.addBlock(...g(-3.31,1),49.38,56,turn)
world.addBlock(...g(24.16,10.25),6.29,37.24,turn)
world.addBlock(...g(29.6,7.2),8.8,29,turn)
const endWall=[[21.26,-7.94],[34.37,-8.55],[38.17,1.82],[35.22,20.45],[27.06,28.82]]
for(let j=1;j<endWall.length;j++){
  const [x,z]=endWall[j-1],[u,v]=endWall[j],y=atan2(v-z,u-x)
  // Four metres of wall depth allow the room/vehicle queries to start
  // safely inside this edge. Its outer face is on the surveyed line.
  world.addBlock(...g((x+u)/2-2*sin(y),(z+v)/2+2*cos(y)),hypot(u-x,v-z),4,turn+y)
}
// The paved grounds between Computing and Manufacturing continue down
// to the concourse. An open strip at the edges of each pavement keeps
// all walkable surfaces below the general paths and building thresholds.
for(const [u,v,w,d] of [
  [-79,15,10,39],[-80.5,-15.5,7,22],[-52.5,1,43,6],
  [-31.9,17.75,7.8,34.5],[-31.5,33.5,9,3],[-29.8,33,96,4],
  [-79,47,10,25],[-112.5,65.2,65,14],[-80.5,66.3,13,18.5],
  [19.5,55,11,40],[50,51.2,7,48],[29,99,6,42]
]){
  world.feature(...g(u,v),hypot(w,d)*.5,lod=>{
    const [x,z]=g(u,v);T(x,0,z,turn)
    B(0,-.044,0,w,.106,d,0xada496,'paving')
    if(!lod&&d>21){
      // Two rows of sett channels frame the centre, catching the light.
      for(const s of side){
        B((w*.5-.3)*s,.012,0,.47,.016,d,0x81796f,'stone')
        B((w*.5-.311)*s,.023,0,.084,.013,d,0x42474b,'metal')
      }
    }
    P()
  })
}

// Additional planting uses its own seeds. Appending to atlas.trees
// would reshuffle the cars and street furniture along every road.
for(const [x,z,h,seed] of [
  [-1003,-4445,7.47,721],[-1007,-4477,10.22,655],[-1092,-4495,8.93,221],
  [-977.2,-4527,7.88,516],[-946,-4527,6.89,879],[...g(-73,113),8.43,213],
  [...g(49,129),6.75,277],[...g(18,71),7.91,477],[...g(22,91),6.73,497],
  [...g(6,115),7.86,328],[...g(65,72),7.17,437],[...g(95,-12),6.57,853],
  [...g(103,27),8.14,951],[...g(28,-72),7.03,53],[...g(89,-38),7.7,468],
  [...g(-143,42),6.74,913],[...g(-112,-31),6.92,127]
]){
  if(world.furniture('sapling',x,z,.31,.31))
    world.feature(x,z,h,lod=>worldArt.tree(x,z,h,seed,lod))
}
window.building=(b,lod)=>{
  const model=models.get(b.name)
  if(!model)return standard(b,lod)
  const a={...b,lod,h:model.height||b.h,rand:G.rand(b.seed),allowed:fits.get(b.name)}
  T(b.x+sin(b.yaw)*b.d*.5,0,b.z-cos(b.yaw)*b.d*.5,b.yaw)
  if(model.external){model.draw(a);P();return}
  apron(a,model.paving||3.727)
  model.draw(a)
  if(model.reach)path(a,model.reach)
  door(a,model.title||b.name.toUpperCase(),model.accent,model.projection,model.opening)
  signpost(a,model.sign||b.name,model.tint||plum,...model.post)
  for(const p of model.planters||[])planter(a,...p)
  P()
  if(b.name==='Computer Science')bridge(a,...g(-36.05,14),...g(-27.93,14),6.4,3.08,silver)
  if(b.name==='Engineering'&&atlas.central?.imcLink)bridge(a,...atlas.central.imcLink,6.4,3.57,tile)
  if(b.name==='Physics'&&!atlas.central)bridge(a,-1082.75,-4527,-1068.5,-4527,6.4,3.57,tile)
}

// Wayfinding on the two paths, where the square joins the faculties.
for(const [x,z,yaw,lines] of [
  [...g(56,127.5),PI+turn,['Materials Walk','←   Academic Square','←   Computer Science','←   IIPSI  /  IDL']],
  [...g(-84,61),PI+turn,['Academic Square','↑   Computer Science','→   Zeeman Building','←   IMC']],
  [...g(-9,42),turn,['Academic Square','↑   Digital Lab','→   Computer Science','→   Statistics']],
  [...g(-77.2,32),PI+turn,['Mathematical Sciences','↑   Statistics','→   Computer Science','←   IMC']]
]){
  if(!world.furniture('directory',x,z,1.88,.232,yaw))continue
  world.feature(x,z,3,lod=>{
    T(x,0,z,yaw)
    B(0,1.235,0,1.88,2.472,.223,ink,'metal')
    B(0,.157,0,1.921,.314,.285,zinc,'metal')
    B(0,2.175,-.116,1.865,.591,.052,plum)
    if(!lod){
      L(0,2.167,-.149,1.78,.289,lines[0],plum,ivory)
      for(let i=1;i<4;i++){
        L(0,2.036-i*.391,-.12,1.619,.211,lines[i],ink,ivory)
        metal(0,1.881-i*.391,-.125,1.682,.014,.013,teal)
      }
    }
    P()
  })
}
})()
