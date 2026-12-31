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
  metal(0,3.16,-1.02,width+.35,.21,2.21)
  B(0,3.46,-2.024,width+.312,.638,.202,accent)
  if(!lod){
    const sw=Math.min(width-.22,Math.max(caption.length*.274,3.9))
    L(0,3.485,-2.143,sw,.478,caption,accent,ivory)
    B(0,.024,-1.37,width+.81,.18,2.88,stone,'paving')
    B(0,.128,-.851,3.05,.026,.967,ink)
    B(0,2.696,-.395,width-.15,.103,.125,ink)
    for(const s of side){
      metal(s*.769,1.43,-.39,1.47,2.492,.11,ink)
      B(s*.769,1.43,-.463,1.31,2.302,.051,0x557381,'darkglass')
      metal(s*.117,1.373,-.513,.049,.693,.054,silver)
      B(s*1.16,1.4,-.512,.119,.119,.023,ivory)
      metal(s*1.56,1.44,-.449,.108,2.54,.124)
      if(a.allowed('canopy',s*(r-.23)))C(s*(r-.23),1.559,-1.831,.102,3.05,.102,silver,'metal')
      B(s*1.15,3.03,-1.14,1.482,.046,.107,light,'lamp')
      for(let i=0;i<4;i++)B(s*(1.918+i*.188),1.35,-.39,.09,.032,.021,ivory)
    }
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
  if(a.lod===1)return
  for(let i=0;i<=n;i++)metal(x+w*(i/n-.5),y,z-.18,.084,h+.086,.142,bar)
  for(let j=0;j<k;j++)metal(x,y+h*((j+.776)/k-.5),z-.11,w,.047,.085,bar)
}
// Give narrow bays an opening light, a restrained variation of glass,
// projecting sill and a reveal deep enough to cast a shadow.
function band(a,x,y,z,w,h,n,frame,casework=0){
  if(a.lod)return B(x,y,z,w,h+.108,.216,slate,'darkglass')
  B(x,y,z,w,h+.166,.146,ink,'metal')
  const sw=w/n
  for(let i=0;i<n;i++){
    const px=x+mid(i,n,w),c=panes[(a.rand()*6)|0]
    B(px,y,z-.114,sw-.071,h,.069,c,'glass')
    if(casework&&i%casework===0){
      metal(px-sw*.239,y,z-.167,.064,h,.085,frame)
      if(a.rand()>.65)B(px+sw*.141,y+h*.224,z-.169,sw*.696,h*.522,.017,0x938979,'cloth')
    }
  }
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
  T(-1029.68,0,-4635.9,PI)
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
  const {w,d,h,lod}=a
  B(0,h/2,d/2,w,h,d,ivory,'stone')
  cap(a,silver)
  faces(w,d,(len,idx)=>{
    const front=idx===0||idx===2
    for(let j=0;j<4;j++){
      const y=2.05+3.938*j
      if(front)for(let s of side)band(a,16.74*s,y,-.055,17.67,2.32,7,steel,2)
      else band(a,0,y,-.055,len-1.17,2.18,9,steel,3)
      if(!lod&&j>0){
        metal(0,y+1.329,-.205,len-.56,.118,.498,silver)
        for(let k=0;k<2;k++)metal(0,y+1.248,-.622-.23*k,len-.49,.066,.176,silver)
      }
    }
    if(front){
      screen(a,0,h/2,-.15,15.49,h,10,4,ink,0x41646b)
      if(lod<2){
        for(let s of side){
          B(7.53*s,h/2,-.744,.55,h+.66,1.65,ivory,'stone')
          metal(7.13*s,h/2,-1.398,.157,h+.487,.49,steel)
        }
        metal(0,h+.476,-.97,17.24,.448,3.26,ink)
      }
      if(!lod)for(let j=1;j<4;j++){
        for(let s of side)B(s*3.31,j*3.951+.16,-.251,6.53,.364,.094,0x778683,'metal')
        for(let i=-2;i<=2;i++)metal(i*2.979,j*3.947,-.755,.127,.157,1.138,silver)
      }
    }
  })
  if(lod<2){
    // Glazed projecting stair drum and segmented horizontal rails.
    const x=20.66,z=1.97,r=3.05
    for(let j=0;j<4;j++){
      C(x,j*3.937+2,z,r*2,3.888,r*2,0x457277,'darkglass')
      C(x,j*3.937+3.822,z,r*2+.21,.36,r*2+.21,ivory,'metal')
    }
    if(!lod)for(let i=-2;i<=2;i++){
      const theta=i*.54
      metal(x+sin(theta)*r,7.788,z-cos(theta)*r,.085,15.6,.116,steel)
    }
    B(0,1.82,-.729,9.04,3.478,1.735,ink,'metal')
    B(0,1.615,-1.643,8.82,2.837,.114,sky,'darkglass')
  }
}

function statistics(a){
  const {d,h,lod,w}=a
  // Long bands return around the building's two wings. The exposed
  // end of the internal street faces Zeeman across the narrow path.
  B(0,h/2,d/2,w,h,d,0xa38c79,'brick')
  cap(a,steel)
  for(let s of side){
    B(0,h+.838,d/2+s*1.563,w-.387,.206,3.296,sky,'darkglass',0,s*.253)
    if(!lod)for(let i=-9;i<=9;i++)B(i*2.483,h+.983,d/2+s*1.563,.103,.101,3.297,silver,'metal',0,s*.253)
  }
  metal(0,h+1.229,d/2,w-.254,.135,.224)
  for(let k of side){
    T(0,0,k<0?0:d,k<0?0:PI)
    B(-14.08*k,h/2,-.216,6.78,h+.489,.594,0x995935,'metal')
    if(!lod)for(let i of side)for(let m=0;m<5;m++)metal(-14.08*k+i*(.892+m*.55),h/2,-.589,.041,h+.482,.158,0x6b4026)
    if(!lod)for(let i=0;i<5;i++){
      B(-14.08*k,5.34+i*3.335,-.542,.9,1.562,.102,slate,'glass')
      metal(-14.08*k,4.518+i*3.335,-.604,.995,.067,.201)
    }
    for(let j=1;j<=5;j++){
      band(a,6*k,2.431+j*3.332,-.094,31.635,1.946,16,ink,2)
      if(!lod){
        metal(6*k,3.562+j*3.332,-.181,31.92,.167,.327,ink)
        for(let m=-2;m<=2;m++)metal(6*k+m*5.94,2.431+j*3.332,-.216,.126,2.04,.13,zinc)
      }
      band(a,-20.17*k,2.431+j*3.332,-.094,3.77,1.946,2,ink)
    }
    screen(a,6*k,1.99,-.113,31.64,3.83,15,1,ink,0x477184)
    if(lod<2){
      for(let i=0;i<=15;i++){
        let x=k*(6+(i-7.5)*2.11)
        if(Math.abs(x)<3.545)continue
        B(x,1.923,-.461,.187,3.85,.693,wood,'wood')
      }
      metal(6*k,3.975,-.352,32.284,.155,.991,zinc)
    }
    P()
  }
  for(let s of side){
    T(w/2*s,0,d/2,Q*s)
    screen(a,0,10.65,-.081,6.29,21.21,4,6,ink,0x537481)
    for(let i of side)for(let j=0;j<=5;j++)band(a,i*10.129,2.151+3.347*j,-.084,11.94,1.97,6,ink)
    for(let i of side)metal(i*3.218,10.707,-.247,.327,21.459,.536,silver)
    P()
  }
}
function computing(a){
  const {w,d,h,lod}=a
  B(0,6.4,d/2,w,12.8,d,buff,'brick')
  cap(a,ink)
  faces(w,d,(len,idx)=>{
    const half=len/2
    for(let j=0;j<3;j++){
      const y=1.951+j*3.104
      const span=idx%2===0?len-6.61:len-1.25
      band(a,0,y,-.083,span,1.828,round(span/2.31),silver,2)
      if(!lod)metal(0,y-.982,-.204,span+.33,.14,.362,tile)
    }
    // The last storey sits forward of a white shelf under a dark eave.
    if(lod<2){
      metal(0,10.02,-.436,len+.939,.664,1.171,tile)
      band(a,0,11.375,-.88,len+1.34,1.991,round(len/2.216),ink,2)
      metal(0,12.774,-.67,len+2.539,.659,1.532,asphalt)
      metal(0,13.131,-.806,len+2.625,.122,1.922,silver)
    }
    if(!lod&&idx%2===0){
      for(let i=-5;i<=5;i++)metal(3.77*i,5.28,-.279,.284,9.74,.448,tile)
      for(let s of side){
        B(s*(half-2.042),5.26,-.336,3.738,10.523,.736,cream,'brick')
        screen(a,s*(half-2.042),5.53,-.804,1.878,9.222,2,3,steel,sky)
      }
    }
  })
  screen(a,0,4.74,-.47,7.21,9.485,5,3,ink,0x5d8187)
  // At the pond and on the glazed link approach one sees only the
  // departmental side elevations. Carry the canopy colour around here.
  if(lod<2){
    T(-w/2,0,d/2,-Q)
    B(0,9.391,-.43,16.42,.834,.304,teal)
    L(0,9.391,-.597,15.71,.763,'COMPUTER SCIENCE',teal,ivory)
    if(!lod){
      B(0,9.877,-.656,16.56,.168,.767,tile)
      B(0,9.744,-.942,16.14,.049,.085,light,'lamp')
      for(const s of side)metal(8.179*s,9.392,-.524,.115,.862,.209,ink)
    }
    P()
    T(-7.6,0,d,PI)
    B(0,3.512,-.572,10.912,.92,.597,teal)
    L(0,3.514,-.881,10.223,.698,'←   Computer Science',teal,ivory)
    P()
  }
}

// Library bridge ends at x=-1104, z=-4501.5. This bay on the south
// elevation of Physics takes the glazed landing at level +4.1.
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
      if(!lod)for(let i=0;i<=n;i++){
        const x=mid(i,n+1,len+3.56)
        if(front&&Math.abs(x)<3.7)continue
        B(x,1.75,-.541,.529,3.586,.857,0xb6b1a4,'stone')
        B(x,.325,-.55,.576,.661,.901,0x827f77,'stone')
      }
    }
    const span=end?len-(arts?11.37:7.19):len-.881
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
      if(physics&&idx===1)landing(a)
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
function manufacturing(a){
  const {w,d,h,lod}=a,tan=0x96593e
  B(0,7.53,d/2,11.595,15.072,d,steel,'metal')
  for(let s of side){
    B(s*11.44,6.137,d/2,12.108,12.277,d,tan,'brick')
    metal(s*11.44,12.432,d*.5,12.95,.323,d+1.355,steel)
    T(s*w/2,0,d*.5,s*Q)
    for(let j=0;j<3;j++){
      band(a,0,2.288+j*3.995,-.081,d-1.316,2.131,10,silver,2)
      if(!lod)metal(0,3.672+j*3.989,-.247,d,.414,.649,silver)
    }
    if(!lod)for(let i=-2;i<=2;i++)B(i*4.389,6.08,-.293,.478,12.19,.82,tan,'brick')
    P()
  }
  for(let s of side){
    T(0,0,s<0?0:d,s<0?0:PI)
    screen(a,0,7.358,-.224,11.244,14.647,8,4,silver,0x497684)
    for(let t of side){
      const x=t*11.46
      for(let j=0;j<3;j++){
        const y=2.176+j*3.944
        band(a,x,y,-.076,10.33,2.349,5,silver,3)
        if(lod<2)metal(x,y+1.49,-.25,11.06,.291,.735,silver)
      }
      B(t*5.876,7.469,-.418,.415,14.96,1.024,tan,'brick')
      if(!lod){
        metal(t*4.91,7.365,-.59,.155,14.753,.352,ivory)
        for(let j=0;j<4;j++)B(t*3.687,1.792+3.738*j,-.599,.103,4.44,.16,silver,'metal',0,0,t*(j%2?1:-1)*.573)
      }
    }
    P()
  }
  metal(0,15.149,d/2,12.732,.264,d+2.173,ink)
  if(lod<2){
    metal(0,15.349,d*.5,12.765,.173,d+2.148,ivory)
    B(0,10.581,-.706,6.99,2.251,.285,ivory)
    L(0,10.581,-.871,5.98,1.869,'WMG',ivory,blue)
    if(!lod){
      for(let s of side)for(let k=-4;k<=4;k++){
        const z=d/2+k*2.433
        B(3.014*s,15.819,z,6.114,.142,.234,silver,'metal',0,0,-s*.135)
      }
      metal(0,16.204,d/2,.438,.437,d+.382)
      L(0,9.122,-.423,7.542,.522,'INTERNATIONAL MANUFACTURING CENTRE',blue,ivory)
    }
  }
}
// North-facing rooflights over a full length street. The south curtain
// wall gets the deep external shading specified for the Digital Lab.
function digital(a){
  const {w,d,h,lod}=a
  B(0,h/2,d/2,w,h,d,0xa8aba3,'metal')
  faces(w,d,(len,idx)=>{
    if(idx===2){
      screen(a,0,6.38,-.156,w-.362,12.697,18,4,steel,0x58818a)
      for(let i=1;i<=4;i++){
        const y=3.152*i
        metal(0,y,-.64,w+.149,.257,1.414,steel)
        if(!lod)for(let k=0;k<3;k++)metal(0,y+.061,-1.542-k*.175,w,.122,.129,silver)
      }
    }else if(!idx){
      for(let s of side){
        B(s*10.702,6.504,-.085,12.482,13.015,.28,0x8b8d87,'metal')
        for(let j=0;j<4;j++){
          band(a,s*10.702,1.794+j*3.143,-.258,11.775,2.043,7,ink,2)
          if(!lod)metal(s*10.702,2.914+j*3.142,-.373,12.437,.186,.661,silver)
        }
      }
      screen(a,0,6.563,-.376,9.04,12.959,6,4,ivory,sky)
      for(let s of side)B(s*4.523,6.545,-.336,.362,13.095,.965,copper,'metal')
      if(lod<2){
        B(-1.43,10.642,-.765,4.831,1.503,.178,ink)
        L(-1.431,10.641,-.884,4.01,1.047,'WMG',ink,ivory)
      }
    }else{
      screen(a,0,6.546,-.087,6.188,12.848,4,4,ivory,sky)
      for(let s of side){
        B(s*5.821,h/2,-.173,5.491,h,.403,s<0?copper:silver,'metal')
        for(let i=0;i<4;i++)band(a,s*6.188,1.787+i*3.159,-.376,2.542,2.001,2,ink)
      }
    }
  })
  metal(0,h+.025,d/2,w+.936,.296,d+.719,steel)
  B(0,h+1.155,d*.489,w+.366,.245,6.349,0x5f8394,'darkglass',0,-.3)
  B(0,h+1.094,d*.652,w+.303,2.083,.298,ink,'metal')
  if(lod<2){
    for(let i=0;i<=14;i++)B((i/14-.5)*w,h+1.274,d*.489,.151,.21,6.538,ivory,'metal',0,-.3)
    for(let s of side){
      let x=w*.5*s
      G.tri([x,h,d*.324],[x,h,d*.657],[x,h+2.182,d*.657],silver,'metal')
    }
  }
}

const standard=window.building
// Measurements used by both the visuals and the footprint pass. Reach
// joins the paved path, projection sets the doors back from the canopy.
const models=new Map([
  ['Zeeman Building',{draw:zeeman,reach:9.14,projection:1.635,opening:7.8,accent:blue,
    sign:'Mathematics',planters:[[-11.73,-.973,4.04,0xb48a52]]}],
  ['Computer Science',{draw:computing,reach:9.5,projection:.784,opening:7.21,accent:teal,
    sign:'DCS',tint:teal,paving:2.644,planters:side.map(s=>[s*10.49,-.896,3.818,0x995ba3])}],
  ['Mathematical Sciences',{draw:statistics,reach:10.33,projection:.29,opening:7.18,accent:plum,
    sign:'Statistics',tint:teal,paving:4.672,planters:[[-6.52,-1.211,3.67,0x9a70ae]]}],
  ['Physics',{draw:modernist,reach:5.52,projection:.755,opening:6.927,accent:blue}],
  ['Engineering',{draw:modernist,reach:7.978,projection:.755,opening:6.927,accent:copper}],
  ['Humanities',{draw:modernist,reach:18.54,projection:.755,opening:6.927,accent:wine,
    sign:'Arts',height:19.45,planters:side.map(s=>[s*7.072,-2.558,5.153,0x8b4f5a])}],
  ['Sciences',{draw:modernist,reach:8.51,projection:.755,opening:6.927,accent:teal}],
  ['IMC',{draw:manufacturing,reach:4.5,projection:.676,opening:7.855,accent:blue,
    title:'WMG     /     IMC',tint:blue}],
  ['International Digital Laboratory',{draw:digital,reach:6.5,projection:.686,opening:8.957,accent:teal,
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
  const {opening,projection,reach,planters=[]}=model
  model.post=[opening/2+1.58,-projection-1.04]
  fit('totem',...model.post,1.44,.226)
  const canopy=rooms.worldPoint(b,0,-b.d*.5-projection-1.39)
  world.lights.push([canopy.x,2.973,canopy.z,1.45])
  for(let s of side){
    fit('canopy',s*(opening/2-.23),-projection-1.831,.108,.108)
    if(reach)fit('bollard',s*2.555,-reach*.75,.144,.144)
  }
  for(const [x,z,w] of planters)fit('planter',x,z,w,.893)
  fits.set(b.name,(kind,u)=>placed.has(kind+u))
}
for(const b of atlas.buildings)if(models.has(b.name))install(b)
if(world.furniture('cycle shelter',-1029.68,-4635.9,8.524,2.216,PI))
  world.feature(-1029.68,-4635.9,5,bikePort)
// Additional planting uses its own seeds. Appending to atlas.trees
// would reshuffle the cars and street furniture along every road.
for(const [x,z,h,seed] of [
  [-1003,-4445,7.47,721],[-1007,-4477,10.22,655],[-1092,-4495,8.93,221],
  [-977.2,-4527,7.88,516],[-946,-4527,6.89,879],[-922,-4559,8.43,213],
  [-1013,-4579,6.74,913],[-1062,-4616,6.92,127]
]){
  if(world.furniture('sapling',x,z,.31,.31))
    world.feature(x,z,h,lod=>worldArt.tree(x,z,h,seed,lod))
}
window.building=(b,lod)=>{
  const model=models.get(b.name)
  if(!model)return standard(b,lod)
  const a={...b,lod,h:model.height||b.h,rand:G.rand(b.seed),allowed:fits.get(b.name)}
  T(b.x+sin(b.yaw)*b.d*.5,0,b.z-cos(b.yaw)*b.d*.5,b.yaw)
  apron(a,model.paving||3.727)
  model.draw(a)
  if(model.reach)path(a,model.reach)
  door(a,model.title||b.name.toUpperCase(),model.accent,model.projection,model.opening)
  signpost(a,model.sign||b.name,model.tint||plum,...model.post)
  for(const p of model.planters||[])planter(a,...p)
  P()
  if(b.name==='Computer Science')bridge(a,-1006.5,-4617.45,-1006.5,-4638.15,6.4,3.08,silver)
  if(b.name==='Physics')bridge(a,-1082.75,-4527,-1068.5,-4527,6.4,3.57,tile)
}

// Wayfinding on the two paths, where the square joins the faculties.
for(const [x,z,yaw,lines] of [
  [-990.64,-4581,PI,['Academic Square','↑   Zeeman Building','←   Computer Science','←   Statistics']],
  [-990.66,-4625,0,['Academic Square','↑   Library','→   Computer Science','→   Statistics']],
  [-1056.58,-4579.85,PI,['Mathematical Sciences','↑   Statistics','→   Computer Science','←   IMC']]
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
