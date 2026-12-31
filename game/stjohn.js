// St John the Baptist, Coventry and the inner court of old Bablake.
// Lou E. See STJOHN.md for the documented features and the liberties taken.
;(()=>{
'use strict'
const {box:B,panel:A,cyl:C,cone:K,sign:S,push:T,pop:P,roof:R}=G
const {solid,plot,feature,plots,surfaces,fixtures,at}=atlas.albany.street('stjohn',1343)
const {sin,cos,hypot,PI}=Math,H=PI/2,pair=[-1,1]
const ashlar=0x995842,cross=0x85513e,red=0x9e604d,course=0xba7960,shale=0x5d5555,
  iron=0x292c29,peach=0xc58c69,stone=0x987363,edge=0xd7ab81,blue=0x182d43,
  gold=0xe0ad53,oak=0x382c27,copper=0x634131,glass=0x243947,white=0xece5cc
const church={x:1060.5,z:-6006.5,yaw:0},span=39,deep=25,tower=1.923
// Local cutters for the drop arches, blind panels and stone ornament.
// Each window is a pane and a single group of mouldings.
function mesh(name,make,flat=false){
  const v=[]
  const quad=(a,b,c,d,n=[0,0,-1])=>{for(let p of [a,b,c,a,c,d])v.push(...p,...n)}
  function rect(x,y,w,h,z=-.11,d=.18){
    const a=[x-w/2,y-h/2,z],b=[x-w/2,y+h/2,z],c=[x+w/2,y+h/2,z],e=[x+w/2,y-h/2,z]
    const far=([i,j,k])=>[i,j,k+d]
    quad(a,b,c,e)
    if(d&&!flat){
      quad(a,far(a),far(b),b,[-1,0,0]);quad(e,c,far(c),far(e),[1,0,0])
      quad(c,b,far(b),far(c),[0,1,0]);quad(e,far(e),far(a),a,[0,-1,0])
    }
  }
  function bar(x,y,a,b,t,z=-.11){
    const d=hypot(a-x,b-y),m=t*(b-y)/d*.5,n=t*(x-a)/d*.5
    quad([x-m,y-n,z],[a-m,b-n,z],[a+m,b+n,z],[x+m,y+n,z])
  }
  function ring(x,y,r,t,z,n=12){
    for(let i=0;i<n;i++){
      const a=2*i*PI/n,b=2*(i+1)*PI/n
      bar(x+r*sin(a),y+r*cos(a),x+r*sin(b),y+r*cos(b),t,z)
    }
  }
  make(rect,bar,ring,quad)
  G.define(name,v)
}
function rise(x){const t=Math.abs(x*2);return .493-.259*t*t-.16*t}
mesh('guildPane',(rect,bar,ring,quad)=>{
  for(let i=0;i<12;i++){
    const a=i/12-.5,b=(i+1)/12-.5
    quad([a,-.5,0],[a,rise(a),0],[b,rise(b),0],[b,-.5,0])
  }
})
for(const n of [1,2,3,6])mesh('guildArch'+n,(rect,bar,ring)=>{
  const t=n>=4?.025:.043
  for(let k of pair)rect(.5*k,-.214,t,.61,-.59,.811)
  for(let i=0;i<16;i++){
    const a=i/16-.5,b=(i+1)/16-.5
    bar(a,rise(a),b,rise(b),t,-.55)
  }
  rect(0,-.512,1.114,.041,-.788,1.09)
  if(n===1)return
  const s=n===6?.012:.025
  for(let i=1;i<n;i++){
    const x=i/n-.5,h=.51+rise(x)
    rect(x,h*.5-.501,s,h,-.373,0)
  }
  const pitch=1/n
  for(let i=0;i<n;i++){
    const x=(i+.5)*pitch-.5,h=rise(Math.abs(x)+pitch*.5)
    for(let k of pair)for(let j=0;j<4;j++){
      const a=j*PI/8,b=(j+1)*PI/8
      bar(x+k*pitch*.5*cos(a),h-.142+.14*sin(a),x+k*pitch*.5*cos(b),h-.142+.14*sin(b),s,-.319)
    }
  }
  rect(0,-.18,1,s*.87,-.342,0)
  if(n===6)rect(0,.024,1,s*.87,-.342,.174)
  if(n===2){
    ring(0,.25,.137,.019,-.337,16)
    for(let k of pair)bar(k*.25,.074,k*.125,.273,.019,-.346)
  }else{
    for(let k of pair){
      ring(k*.134,.268,.098,s*.79,-.337)
      bar(k*.32,.074,k*.166,.197,s*.79,-.326)
    }
    bar(0,.172,0,.491,s*.79,-.322)
  }
})
mesh('guildMerlons',rect=>{
  for(let i=-3;i<=3;i++){
    rect(i*.142,0,.086,1,-.5,1)
    rect(i*.142,.47,.094,.116,-.582,0)
  }
})
mesh('guildPlanks',rect=>{
  for(let i=-4;i<=4;i++)if(i)rect(i*.108,0,.017,1,-.5,0)
})
mesh('guildDial',(rect,bar,ring)=>{
  ring(0,0,.468,.033,-.22,30)
  ring(0,0,.325,.019,-.22,24)
  for(let i=0;i<12;i++){
    let a=i*PI/6
    bar(.334*sin(a),.334*cos(a),.458*sin(a),.458*cos(a),.028,-.28)
  }
})
function lancet(x,y,z,w,h,n,lod,colour=glass,frame=peach){
  G.guildPane(x,y,z-.046,w,h,.126,colour,n===1?'wood':'darkglass')
  if(!lod||lod===1&&(n===6||n===1||w>=5.4))G['guildArch'+n](x,y,z-.043,w,h,.249,frame,'stone')
}
function rim(x,y,z,w,lod){
  if(lod!==2)G.guildMerlons(x,y+.271,z,w,.741,.479,ashlar,'stone')
  if(!lod)B(x,y-.167,z,w+.153,.236,.597,course,'stone')
}
// Paired lantern windows below small belfry lights, the dial spanning
// both. Three round corner bartizans and a taller NE stair turret.
function crossing(lod){
  const near=!lod,mid=lod<2
  T(tower,0,0)
  B(0,21.46,0,9.594,16.54,9.594,cross,'stone')
  B(0,29.419,0,10.24,.497,10.24,course,'stone')
  if(mid)B(0,24.201,0,9.891,.29,9.891,red,'stone')
  for(let i=0;i<4;i++){
    T(0,0,0,i*H)
    G.guildMerlons(0,29.961,-4.84,9.598,.832,.637,ashlar,'stone')
    for(let k of pair){
      lancet(k*2.061,20.319,-4.82,2.387,6.366,2,lod)
      if(mid)lancet(k*2.061,26.68,-4.82,2.337,3.117,2,lod)
      if(near)B(k*3.766,22.448,-4.81,.367,13.818,.459,course,'stone')
    }
    if(mid)B(0,22.334,-4.897,.473,13.752,.502,red,'stone')
    G.guildDial(0,26.544,-5.227,4.16,4.16,.202,iron,'metal')

    P()
  }
  for(let k of pair)for(let j of pair){
    const x=4.701*k,z=4.701*j,stair=k===1&&j===-1
    if(stair){
      C(x,24.083,z,2.094,15.87,2.094,red,'stone')
      if(near)for(let y of [21.1,27.8])A(x+1.001,y,z,.242,1.049,iron,'darkglass',H)
    }else{
      B(x,21.781,z,.791,13.366,.777,ashlar,'stone',PI*.25)
      K(x,28.404,z,1.972,1.934,1.972,course,'stone',0,PI)
      C(x,29.915,z,1.934,1.463,1.934,red,'stone')
    }
    const y=stair?32.093:30.613
    if(near||stair)C(x,y,z,stair?2.22:2.03,.198,stair?2.22:2.03,course,'stone')
    if(near)for(let i=0;i<5;i++){
      const a=i*2*PI/5
      B(x+.814*sin(a),y+.272,z-.814*cos(a),.718,.497,.35,ashlar,'stone',a)
    }
  }
  C(0,32.316,0,.115,5.777,.115,steel,'metal')
  B(1.436,34.04,.216,2.957,1.818,.047,white,'cloth',.15)
  if(mid){
    B(1.436,34.04,.216,.363,1.841,.069,0xb42623,'cloth',.15)
    B(1.436,34.04,.216,2.967,.304,.069,0xb42623,'cloth',.15)
  }
  P()
}
const steel=0x99a2ab
function nave(lod){
  T(0,0,deep*.5)
  const near=!lod,mid=lod<2
  B(0,4.187,0,span,8.543,deep,ashlar,'stone')
  B(0,11.637,0,span,6.603,10.517,red,'stone')
  B(tower,11.627,0,9.82,6.742,deep,cross,'stone')
  R(0,15.74,0,39.17,1.794,10.58,shale,'slate')
  R(tower,15.706,0,25.17,1.702,9.901,shale,'slate',H)
  crossing(lod)
  for(let k of pair){
    const south=k>0
    T(0,0,0,south?PI:0)
    const x=south?-tower:tower
    B(0,.551,-12.457,39.2,1.129,.592,0x7d4d3c,'stone')
    rim(x,15.029,-12.477,9.833,lod)
    lancet(x,5.528,-12.514,5.432,7.316,3,lod)
    if(mid)for(let j of [-1,0,1])lancet(x+j*2.652,11.999,-12.51,2.197,4.952,2,lod)
    for(let j of pair){
      const d=19.5+j*x-4.91,c=x-j*(4.91+d*.5),n=d>14?4:3
      rim(c,8.454,-12.426,d,lod)
      rim(c,14.972,-5.235,d,lod)
      if(near)B(c,8.651,-9.047,d,.25,7.557,shale,'slate',0,-.078)

      if(mid)for(let i=0;i<n;i++){
        const pos=c+(i+.5-n*.5)*d/n
        lancet(pos,11.809,-5.292,2.809,5.302,south?2:3,lod)
      }
    }
    // The nave and choir aisle windows are deliberately off the
    // spacing of the high lights. Keep the door at the southwest.
    for(let u of [-11.787,-6.148,10.1,16.404]){
      if(mid)lancet(-u*k,4.597,-12.541,3.452,5.452,3,lod)
    }
    if(mid)for(let u of [-19.006,-14.832,-8.964,-3.078,6.982,13.152,19.053]){
      B(-u*k,4.28,-12.801,.926,8.332,1.179,cross,'stone')
      if(near){
        B(-u*k,1.79,-13.224,1.134,3.486,.773,red,'stone')
        B(-u*k,3.588,-13.264,1.171,.234,.974,peach,'stone',0,-.237)
      }
    }
    if(near&&south)for(let u of [8.96,14.832]){
      B(u,10.048,-8.898,.741,.919,8.663,course,'stone',0,-.49)
      B(u,10.482,-9.012,.941,.217,8.713,peach,'stone',0,-.49)
    }
    const door=south?16.908:-16.908
    lancet(door,2.324,-12.819,2.572,4.422,1,lod,oak)
    if(near){
      G.guildPlanks(door,1.344,-12.873,2.353,2.409,.033,copper,'wood')
      for(let j of pair)C(door+j*.198,1.569,-12.949,.112,.097,.112,gold,'metal',0,H)
      B(door,1.529,-12.912,.061,2.925,.079,copper,'wood')
      for(let j of pair)B(door,1.464+j*.729,-12.929,2.391,.085,.1,iron,'metal')
      if(south){
        B(13.527,1.909,-12.872,1.601,1.499,.157,iron,'wood')
        S(13.527,2.326,-12.962,1.49,.35,'ST JOHN’S',blue,white)
        S(13.527,1.768,-12.961,1.491,.549,'Spon Street',white,blue)
      }
    }
    P()
    T(k*19.506,0,0,k*H)
    lancet(0,8.241,-.061,7.219,11.444,k<0?6:3,lod)
    if(near)for(let u of pair){
      B(u*6.615,1.555,.009,11.624,.157,.411,course,'stone')
      B(u*5.155,11.417,-.129,.547,7.214,.436,cross,'stone')
    }
    rim(0,15.012,0,10.531,lod)
    for(let j of pair){
      if(mid)lancet(j*8.926,4.611,-.086,4.076,5.776,3,lod)
      rim(j*8.892,8.433,0,7.131,lod)
    }
    P()
  }
  P()
}
plot(at(church,0,-deep*.5),span,deep,35.31,'St John the Baptist',nave)
for(let k of pair){
  solid(church,0,k*12.692,39,.384)
  for(let x of [-19.006,-14.832,-8.964,-3.078,6.982,13.152,19.053])solid(church,x,k*13.211,1.131,.783)
}
// A short return of the stone school and long timber range of Bond’s.
mesh('guildStud',rect=>{
  for(let i=-5;i<=5;i++)rect(i*.091,0,.024,1)
  for(let j of pair)rect(0,.479*j,1,.044)
  for(let x of [-.25,0,.25])rect(x,0,.022,1,-.33)
},true)
mesh('guildLead',rect=>{
  for(let i=-3;i<=3;i++)rect(i*.163,0,.027,1)
  for(let j of [-.49,.1,.49])rect(0,j,1,.045)
},true)
function court(o,w,d,n,name,school=false){
  plot(o,w,d,11.23,name,lod=>{
    const width=w/n
    B(0,1.724,d*.5,w,3.47,d,school?stone:white,'stone')
    B(0,5.024,d*.5-.116,w,3.235,d+.232,white,'plain')
    R(0,8.227,d*.5-.117,w+.376,3.421,d+.784,shale,'slate')
    B(0,6.651,d*.5-.114,w+.236,.289,d+.469,oak,'wood')
    if(lod===2)return
    for(let i=0;i<n;i++){
      const x=(i+.5)*width-w*.5
      G.guildStud(x,5.026,-.236,width,3.23,.379,oak,'wood')
      if(!school&&!lod)G.guildStud(x,1.688,-.007,width,3.437,.379,oak,'wood')
      for(let k=0;k<2;k++){
        const door=!k&&i%3===1,y=door?1.31:k?4.937:1.881,z=k?-.348:-.168
        if(door)lancet(x,y,z,1.55,2.65,1,lod,oak,school?edge:oak)
        else{
          A(x,y,z,3.463,1.761,glass,'darkglass')
          if(!lod)G.guildLead(x,y,z-.01,3.511,1.817,.44,school?edge:stone,'stone')
        }
      }
      if(i%3===1){
        B(x,9.282,d*.47,1.237,3.813,1.422,cross,'brick')
        if(!lod)B(x,11.018,d*.47,1.456,.286,1.643,red,'brick')
      }
    }
    if(!lod&&school)S(0,3.201,-.211,3.204,.383,'OLD BABLAKE',oak,white)
  })
}
court({x:1049.65,z:-6038,yaw:PI},54,10,10,'Bond’s Hospital')
court({x:1022.57,z:-6030,yaw:H},32,9.4,6,'Old Bablake',true)
// The southern path towards Spon Street stops just shy of its pavement.
feature(church,53,lod=>{
  if(lod===2)return
  B(0,.016,15.314,43.961,.038,3.528,0xb3a697,'paving')
  B(-6.5,.015,18.795,3.55,.038,3.49,0xb3a697,'paving')
  B(-20.957,.014,-2.973,2.741,.037,33.74,0xb3a697,'paving')
  B(-10.5,.015,-24.281,54,.036,8.996,0xb3a697,'paving')
})
// A small group of limes. Reuse the leaf shader’s triangle mask.
// Every second spray stays on the same branch at distance.
function lime(h,x,lod){
  const r=G.rand(x+436),palette=x===997?[0x78601c,0xa66d1e,0xe79a2e]:[0x5d511e,0x9d812e,0xd6aa2e]
  G.knuckle(0,h*.323-.055,0,.389,h*.666,.389,oak,'bark')
  if(!lod)for(let i=0;i<3;i++){
    const a=i*2.094+x
    G.knuckle(.081*h*cos(a),.396*h,.081*h*sin(a),.216,.385*h,.216,copper,'bark',a,0,-.427)
  }
  for(let i=0;i<10;i++){
    const a=i*2.39996+x,q=i/10,rad=h*(.11+.086*r())*(1-q*q)
    const u=rad*cos(a),v=rad*sin(a),y=h*(.478+.411*q),w=h*(.28+.164*r())
    if(lod&&i%2)continue
    const dx=w*cos(a+.8),dz=w*sin(a+.8),shape=.2*h
    G.tri([u-dx,y-shape,v-dz],[u+dx,y-shape,v+dz],[u,y+shape*2,v],palette[i<3?0:i<7?1:2],'leaf')
  }
}
const trees=[]
for(const [x,z,h] of [[997,-5998,12],[1007,-6012,10],[993,-6032,13]]){
  if(world.blocked(x,z,.65)||!world.furniture('St John’s lime',x,z,.36,.36))continue
  trees.push({x,z,h})
  const draw=lod=>{
    T(x,0,z);lime(h,x,lod);P()
  }
  world.feature(x,z,h,draw)
  surfaces.push(draw)
}
// Match the island clock. Only the hands change, the dials stay
// resident in the cell and never invalidate a terrain batch.
const previous=leam.draw
leam.draw=state=>{
  previous(state)
  const x=church.x+tower,z=church.z
  if(hypot(state.view.x-x,state.view.z-z)>145)return
  for(let i=0;i<4;i++){
    T(x,26.544,z,i*H)
    for(let [angle,r,w] of [[state.hour*PI/6,1.12,.124],[state.hour*2*PI,1.716,.098]])
      B(-r*.5*sin(angle),r*.5*cos(angle),-5.434,w,r,.039,gold,'plain',0,0,angle)
    P()
  }
}
atlas.stjohn={plots,surfaces,fixtures,trees}
})()
