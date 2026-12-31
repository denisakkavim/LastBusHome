// Coventry, Croft Road. See CROFT.md for the 2006 revision and 2010
// advertisement application. The lot faces west for the Ring Road views.
;(()=>{
'use strict'
const {box:B,panel:A,sign:S,push:T,pop:P,cyl:C}=G
const street=atlas.albany.street('croft',2007)
const {plots,fixtures,surfaces,solid,plot,feature}=street
const {hypot,PI}=Math,H=PI/2,pair=[-1,1]
const blue=0x074d99,sea=0x144577,dusk=0x1c3d5e,gold=0xffd025,cobalt=0x195fa7
const silver=0xb9bfc3,tin=0x89939a,stone=0x88847d,iron=0x56636c,steel=0xabb3b8,
  shade=0x283645,black=0x18252b,glass=0x416079,amber=0xffcb85,oak=0xa4774c,
  trim=0xe3e3dd,white=0xf7f3df,red=0xb92b2b
const centre={x:1042,z:-5869.5,yaw:0}
const south={x:1042,z:-5822,yaw:PI},east={x:1076,z:-5857,yaw:H},
  west={x:1008,z:-5857,yaw:-H},north={x:1042,z:-5892,yaw:0}
// Cut four block letters from local coordinates. The western letters
// are five metres tall and need to hold their shape at road distance.
// The face looks along -Z, with +X on the viewer's left.
function lettering(){
  const v=[]
  function quad(a,b,c,d){
    const [i,j,k]=b.map((p,m)=>p-a[m]),[x,y,z]=d.map((p,m)=>p-a[m])
    const n=[j*z-k*y,k*x-i*z,i*y-j*x],s=1/hypot(...n)
    for(let p of [a,b,c,a,c,d])v.push(...p,n[0]*s,n[1]*s,n[2]*s)
  }
  function cut(l,r,b,t,s=0,e=s){
    const p=[[l,b],[r,b],[r+e,t],[l+s,t]].map(([x,y])=>[.5-x/5.6,y-.5,-.5])
    const q=p.map(([x,y])=>[x,y,.5])
    quad(...p)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      quad(p[j],p[i],q[i],q[j])
    }
  }
  function stem(l,r){
    cut(l,r,0,1)
    for(const t of [0,.898])cut(l-.078,r+.078,t,t+.102)
  }
  stem(.078,.685)
  stem(1.031,1.544);cut(1.456,1.922,.401,1,.569);cut(1.94,2.589,0,.611,-.578)
  cut(1.871,2.593,.899,1)
  stem(2.769,3.287)
  cut(3.236,3.943,.403,.596)
  for(let t of [0,.796]){
    cut(3.216,4.052,t,t+.204)
    cut(3.908,4.052,t?.699:.197,t?.798:.301)
  }
  cut(4.142,4.583,0,1,.408)
  cut(4.972,5.599,0,1,-.433)
  cut(4.354,5.117,.169,.337)
  cut(4.476,5.213,.906,1)
  G.define('croftLetters',v)
}
lettering()
// Mullions and sheet joints never move relative to one another. Record
// a bank of eight, with the same -Z normal as a G.panel. A run of
// windows uses one indexed instance rather than nine tiny boxes.
function grid(name,n,m,w,h){
  const v=[]
  function strip(x,y,a,b){
    for(let [i,j] of [[x,y],[x,b],[a,b],[x,y],[a,b],[a,y]])v.push(i,j,0,0,0,-1)
  }
  for(let i=1;i<n;i++)strip(i/n-.5-w*.5,-.5,i/n-.5+w*.5,.5)
  for(let j=1;j<m;j++)strip(-.5,j/m-.5-h*.5,.5,j/m-.5+h*.5)
  G.define(name,v)
}
grid('croftMullions',8,1,.005,0)
grid('croftSeams',14,6,.00092,.0021)
// Actual narrow aperture gratings alias at street distance. Group them
// as strips of geometry so they benefit from the renderer’s antialiasing.
grid('croftSlats',159,5,.0018,.022)
function mark(x,y,z,w=8.6,h=1.5,grey=false,angle=0){
  G.croftLetters(x,y,z,w,h,.144,grey?iron:gold,grey?'metal':'lamp',0,0,angle)
}
function cap(x,y,z,w,h,d,c){B(x,y,z,w,h,d,c,'metal')}
// The west advertisement is an interpretation. A bentwood chair cut
// from seven strips, printed on a coloured field. No imported image.
function poster(x,y,z,s,lod,westAd=false){
  const ink=0x304555,wood=0xd89f62,cloth=0xdbac48,paper=0xf1e6cd
  T(x,y,z)
  B(0,0,0,s*1.778,s,.188,ink)
  if(westAd){
    // A bowl and two pieces of cutlery, a second artwork on the road side.
    C(.374*s,0,-.138,.612*s,.056,.612*s,paper,'plain',0,H)
    C(.374*s,0,-.163,.518*s,.054,.518*s,wood,'plain',0,H)
    S(-.453*s,.101*s,-.137,.728*s,.216*s,'Restaurant',ink,paper)
    S(-.437*s,-.151*s,-.137,.666*s,.154*s,'Level 6',ink,gold)
    if(!lod){
      for(let k of pair)A(.374*s+k*.383*s,0,-.138,.028*s,.455*s,paper)
      for(let j=0;j<5;j++)C((.361+.108*Math.cos(1.257*j))*s,(.017+.124*Math.sin(1.257*j))*s,-.198,.138*s,.036,.138*s,0x704129,'plain',0,H)
    }
  }else{
    T(s*.264,s*-.074,-.136)
    function stripe(x,y,w,h,c,a=0,d=0){
      A(x*s,y*s,d,w*s,h*s,c,'plain',0,0,a)
    }
    stripe(0,-.318,.68,.041,wood)
    stripe(-.294,-.067,.042,.522,wood,.157)
    stripe(-.027,.181,.574,.044,wood,.023)
    stripe(.23,-.022,.048,.432,wood,.41)
    stripe(-.028,-.053,.655,.113,cloth,.103,-.022)
    stripe(.337,.136,.13,.591,cloth,-.342,-.024)
    stripe(.422,.347,.162,.154,paper,-.342,-.047)
    P()
    S(-s*.481,s*.146,-.133,s*.724,s*.164,'Autumn',ink,paper)
    S(-s*.481,-s*.024,-.133,s*.742,s*.168,'at home',ink,paper)
    A(-s*.481,-s*.249,-.136,s*.213,s*.029,gold)
  }
  P()
}
// Broad metal sheets above the car park. The silver fields face the
// medieval street and Ring Road. A screen of finer seams appears up close.
function silverFace(o,w,lod,ring){
  T(o.x,0,o.z,o.yaw)
  const mid=lod<2,cc=w/2-5.702
  for(let k of pair){
    const x=k*cc
    cap(x,23.081,-.274,11.413,23.909,.69,blue)
    mark(x,32.336,-.815)
    if(mid){
      A(x+3.625*k,21.436,-.665,2.656,20.883,glass,'darkglass')
      cap(x+2.243*k,21.435,-.74,.179,21.161,.377,cobalt)
      if(!lod)G.croftMullions(x+3.625*k,21.436,-.709,20.883,2.656,1,tin,'metal',0,0,H)
    }
  }
  const tx=ring?4.8:0
  mark(tx,26.956,-.207,28,5,true)
  if(mid){
    // Exposed metal letters above a thin halo, read by the pub window too.
    G.croftLetters(tx,26.956,-.078,28.162,5.198,.046,0xeae5cb,'lamp')
    cap(0,11.472,-.106,w,.669,.389,iron)
    if(!lod)G.croftSeams(0,23.061,-.042,w-22.85,23.53,1,0x97a2ab,'metal')
  }
  if(ring)poster(-17.304,22.41,-.28,6.669,lod,true)
  P()
}
// The grating is a filtered screen, not one object for every real bar.
// A yellow emergency door punctuates the west and rear grids.
function decks(o,w,lod,exit){
  T(o.x,0,o.z,o.yaw)
  for(let i=0;i<3;i++){
    const y=.138+i*3.573
    B(0,y+.412,-.155,w,.824,.461,i?tin:stone,'stone')
    if(lod<2){
      const n=Math.round(w/7.18)
      G.croftSlats(0,y+2.054,-.264,w,2.559,1,i?oak:tin,i?'wood':'metal')
      if(!lod)A(0,y+3.224,-.167,w-.146,.148,0x68767c,'metal')
      if(!lod){
        for(let j=0;j<n;j++){
          const x=w*((j+.5)/n-.5)
          if((i+j)%3===2)A(x,y+2.949,-.165,1.847,.12,amber,'lamp')
          if((i+j)%4===1)A(x,y+2.003,-.166,w/n-.318,1.974,0x364355,'metal')
        }
      }
    }
  }
  if(lod<2){
    const n=Math.round(w/7.18)
    for(let j=0;j<=n;j+=lod?2:1)cap(w*(j/n-.5),5.421,-.201,.251,10.824,.441,steel)
    B(exit,1.74,-.421,2.29,3.288,.232,black)
    cap(exit,1.632,-.544,2.076,3.025,.093,gold)
    if(!lod){
      A(exit,1.661,-.612,.04,2.891,iron)
      S(exit,2.131,-.615,.965,.237,'Fire exit',0x216944,white)
      A(exit,1.103,-.617,1.819,.079,iron)
    }
  }
  P()
}
function corner(lod){
  // The yellow entrance and high canopy wrap onto the eastern return.
  const mid=lod<2,near=!lod
  cap(1067.54,22.954,-5829.365,26.18,24.18,24.585,blue)
  cap(1067.54,11.216,-5829.365,26.318,.762,24.738,sea)
  B(1067.54,10.795,-5829.365,26.181,.134,24.519,gold)
  for(let j=0;j<2;j++){
    const o=j?east:south
    T(o.x,0,o.z,o.yaw)
    const x=j?27.635:-25.54,z=j?-4.63:-4.927,base=j?25.85:-23.134
    const width=j?24.585:26.18,w=j?18.28:21.66
    cap(base,5.238,-.239,w,10.706,.576,gold)
    A(base,5.996,-.552,w-.637,5.86,0xeabf24,'metal')
    A(x,23.589,z-.064,width-.713,8.362,glass,'darkglass')
    A(x,14.275,z-.068,width-.709,3.685,glass,'glass')
    mark(x,31.157,z-.203,j?17:8.6,j?2:1.5)
    if(mid){
      G.croftMullions(x,23.589,z-.14,width-.723,8.36,1,tin,'metal')
      G.croftMullions(x,14.275,z-.14,width-.723,3.68,1,steel,'metal')
      for(let k of pair)cap(x,23.576+1.451*k,z-.128,width-.528,.117,.156,tin)
      if(near)for(let i=-2;i<=2;i++){
        const q=base+i*3.61
        cap(q,6.971,-.592,.07,7.334,.09,0xd2921e)
        B(q,10.715,z+.792,1.654,.081,.192,amber,'lamp')
      }
      if(near){
        for(let y of [5.216,6.991,9.607])A(base,y,-.579,w-.132,.039,0xd48c23)
        for(let y of [17.846,29.57])A(x,y,z-.083,width-.11,.06,sea,'metal')
        for(let k of pair)cap(x+k*(width*.5-.203),23.093,z-.076,.113,23.614,.19,cobalt)
      }
    }
    P()
  }
  T(south.x,0,south.z,PI)
  // Street glazing and paired sliding doors. The grille and closed doors
  // keep the exterior collision readable on foot.
  B(-23.107,1.693,-.53,20.593,3.296,.379,iron,'metal')
  for(let k of pair){
    const x=-23.107+k*4.956
    A(x,1.664,-.759,9.493,2.948,glass,'display')
    if(mid){
      S(x,4.132,-.79,4.077,.832,k===1?'Entrance':'Exit',gold,black)
      A(x,1.656,-.811,3.093,2.859,glass,'darkglass')
      cap(x,3.351,-1.019,9.988,.151,1.213,iron)
      if(near)for(let j=-2;j<=2;j++)cap(x+1.63*j,1.665,-.832,.092,3.012,.173,steel)
      A(x,1.168,-.851,9.591,.112,gold)
      if(near){
        A(x,.314,-.836,9.591,.251,iron)
        A(x,2.619,-.837,9.591,.084,iron)
        A(x,1.637,-.849,.059,2.786,steel)
        A(x,1.785,-.862,3.092,.077,trim)
        A(x,1.264,-.864,3.092,.035,trim)
        for(let j of pair)B(x+j*2.53,3.264,-1.345,1.641,.049,.139,white,'lamp')
      }
    }
  }
  P()
}
// The Croft Road displays on the south and two little shop fronts
// toward Corporation Street on the east. Set the glass behind its jambs.
function windowWall(x,w,n,lod){
  B(x,5.648,-.089,w,10.963,.288,glass,'darkglass')
  A(x,1.958,-.264,w-.251,3.351,glass,'display')
  B(x,3.726,-.327,w+.133,.321,.771,steel,'metal')
  if(lod===2)return
  B(x,6.834,-.238,w,.112,.189,iron,'metal')
  B(x,9.346,-.238,w,.111,.188,iron,'metal')
  G.croftMullions(x,5.612,-.334,w,10.729,1,tin,'metal')
  for(let k of pair)cap(x+k*w*.5,5.538,-.319,.187,10.977,.244,tin)
  if(!lod)for(let i=0;i<n;i+=3){
    const u=x+w*((i+1.5)/n-.5)
    cap(u,5.531,-.343,.156,10.964,.264,cobalt)
    A(u,2.95,-.349,2.75*w/n,.103,amber,'lamp')
  }
}
function display(lod){
  const mid=lod<2
  T(south.x,0,south.z,PI)
  cap(28.493,23.038,-.218,11.226,23.864,.548,blue)
  mark(28.511,31.326,-.608)
  poster(11.793,23.883,-.212,9,lod)
  B(-6.483,23.308,-.089,5,5,.253,gold)
  S(-6.483,23.367,-.247,4.619,2.478,'Hej!',gold,sea)
  windowWall(.952,26.537,9,lod)
  B(24.218,5.58,-.029,19.563,11.286,.26,stone,'stone')
  // The mapped car park ends at shutters and a pair of lowered barriers.
  B(22.293,2.015,-.208,15.422,4.297,.197,black)
  cap(22.293,4.625,-.369,15.635,1.317,.557,sea)
  if(mid){
    if(!lod)G.croftSeams(5.143,23.124,-.045,34.26,23.4,1,0x9ca9b1,'metal')
    for(let k of pair){
      const x=22.293+3.769*k
      A(x,1.964,-.34,7.131,3.604,tin,'rail')
      S(x,4.649,-.677,4.608,.994,k>0?'Welcome':'Goodbye',sea,white)
      B(x,1.027,-.567,6.584,.147,.103,white,'metal')
      if(!lod){
        for(let j=-3;j<=3;j++)A(x+j*.93,1.026,-.63,.494,.144,red)
        A(x,3.489,-.496,6.34,.208,gold)
      }
    }
    B(22.293,1.987,-.285,.416,4.093,.609,stone,'stone')
    S(1.116,4.478,-.501,6.925,.973,'Swedish Food Market',sea,white)
    cap(22.197,6.833,-.529,8.713,1.408,.136,sea)
    S(22.197,6.833,-.619,8.367,1.276,'4h free with £10 spend',sea,white)
    for(let i=0;i<3;i++){
      const x=-8.989+i*4.336
      B(x,7.685,-.413,3.586,3.282,.207,i===0?cobalt:i===1?gold:sea)
      A(x,7.853,-.539,2.985,2.369,0xb5805c,'display')
    }
    if(!lod){
      for(let i=0;i<=6;i++)cap(15.529+2.813*i,8.661,-.27,.17,4.54,.413,i?iron:cobalt)
    }
  }
  P()
  T(east.x,0,east.z,H)
  cap(-29.346,22.876,-.326,11.422,24.08,.712,blue)
  mark(-31.906,23.149,-.791,8.6,1.5,false,H)
  A(-26.285,21.243,-.746,3.226,18.887,glass,'darkglass')
  cap(-4.985,24.061,-.14,37.851,16.53,.384,blue)
  for(let y of [19.364,29.166])A(-4.916,y,-.386,37.586,2.809,glass,'glass')
  windowWall(-10.135,49.661,15,lod)
  cap(25.91,1.469,-.511,17.834,3.004,.206,glass,'darkglass')
  if(mid){
    for(let y of [19.364,29.166])G.croftMullions(-4.916,y,-.431,37.576,2.826,1,tin,'metal')
    for(let j of pair)S(-9.68+j*11.04,4.481,-.511,6.376,.986,j<0?'Home Delivery':'Café',sea,white)
    G.croftMullions(25.91,1.469,-.628,17.834,3.004,1,steel,'metal')
    S(25.91,4.473,-.644,8.32,1.231,'home furnishings',gold,black)
  }
  P()
}
function shop(lod){
  // Work from the same west-facing origin as collision and map plots.
  T(0,0,0,H);T(-1008,0,5869.5)
  B(1042,5.619,-5869.5,68,11.544,95,black)
  B(1042,23.152,-5857,68,23.615,70,silver,'metal')
  cap(1042,34.964,-5857,68.266,.177,70.323,tin)
  cap(1042,35.832,-5857,37.19,2.231,37.221,tin)
  cap(1042,10.91,-5869.5,68.622,.343,95.611,tin)
  if(!lod){
    for(let j of pair)cap(1042+j*6.871,36.291,-5857,5.532,1.618,16.412,steel)
  }
  silverFace(west,70,lod,true)
  silverFace(north,68,lod,false)
  decks({x:1008,z:-5869.5,yaw:-H},95,lod,-27.351)
  decks({x:1042,z:-5917,yaw:0},68,lod,18.712)
  decks({x:1076,z:-5904.5,yaw:H},25,lod,-6.513)
  display(lod)
  corner(lod)
  for(let x of [1056.413,1078.632]){
    C(x,5.41,-5818.783,.606,10.864,.606,tin,'metal')
    if(lod<2)C(x,1.302,-5818.783,.693,2.562,.693,stone,'stone')
  }
  P();P()
}
plot({x:1008,z:-5869.5,yaw:-H},95,68,37,'IKEA',shop)
function block(x,z,w,d){solid(centre,x-centre.x,z-centre.z,w,d)}
block(1031.183,-5821.682,46.366,.636)
block(1065.183,-5821.561,21.634,.878)
block(1076.334,-5831.398,.668,18.796)
block(1007.782,-5869.5,.436,95)
block(1042,-5917.223,68,.446)
block(1076.223,-5865.986,.446,50.376)
block(1007.469,-5829.649,.19,2.29)
block(1060.712,-5917.538,2.29,.184)
block(1076.538,-5911.013,.184,2.29)
for(let x of [1056.413,1078.632])block(x,-5818.783,.683,.683)
for(let x of [1060.61,1069.897])world.lights.push([x,3.812,-5820.09,1.48])
world.lights.push([1019.71,4.744,-5820.619,1.337])

// The forecourt sits just below the existing public pavement.
const plaza={x:1042,z:-5813.136,yaw:0}
feature(plaza,47,lod=>{
  B(0,.016,.164,76,.108,18.108,0xb7aea0,'paving')
  B(0,.008,9.836,76,.098,8.072,0xb7aea0,'paving',.10149)
  B(-22.293,.054,-1.174,15.74,.056,14.873,0x626568,'road')
  if(lod<2){
    for(let j=-1;j<=1;j++)B(-22.293+j*7.264,.087,-2.45,.108,.009,10.674,white)
    for(let j of pair){
      B(-22.293+j*3.604,.089,-3.137,.278,.009,3.419,white)
      for(let k of pair)B(-22.293+j*3.604+k*.402,.089,-3.137+j*.976,.273,.009,1.386,white,'plain',j*k*.642)
    }
  }
})
feature({x:1083,z:-5860,yaw:0},62,()=>B(-1.99,.008,3.984,13.684,.097,120.907,0xb7aea0,'paving'))
// Keep the Skydome to Spon pedestrian link on the ground only. No
// change to the through roads, bus paths or the existing trees.
feature({x:1002,z:-5869,yaw:0},57,lod=>{
  B(2.126,.006,.027,8.831,.103,96.361,0xaba391,'paving')
  B(-9.799,.004,-31.617,15.887,.102,33.088,0x9e998f,'paving')
  if(lod<2){
    B(-3.115,.047,-31.599,.38,.046,33.041,iron,'stone')
    B(-2.613,.046,-31.599,.117,.051,33.04,trim,'stone')
  }
})
feature({x:1036,z:-5922,yaw:0},54,lod=>{
  B(0,.01,0,103.922,.112,9.977,0xa9a292,'paving')
  if(lod<2)B(0,.051,.586,103.922,.05,.374,iron,'stone')
})
// Eighteen flagpoles in three groups. The two national flags are at
// the pedestrian entrance. The other two groups mark the parking and
// Spon Street approaches respectively.
function pole(x,z,h,national=0){
  const o={x,z,yaw:x>1078?-.894:.183}
  block(x,z,.655,.655)
  feature(o,h+.6,lod=>{
    if(lod===2)return
    C(0,h*.5,0,.101,h,.101,steel,'metal')
    if(!lod)B(0,.397,0,.651,.814,.651,stone,'stone',.41)
    const w=national?2.72:1.688,y=h-(national?1.267:1.852)
    const fx=.056+w*.5
    B(fx,y,0,w,national?1.621:3.148,.033,national===1?0x175b86:blue,'cloth')
    for(let j of pair){
      if(lod)continue
      T(fx,y,0,j<0?PI:0)
      if(national===1){
        A(.377*j,0,-.041,.322,1.62,gold)
        A(0,0,-.042,w,.322,gold)
      }else if(national===-1){
        for(let k of pair)A(0,0,-.036,3.081,.202,white,'plain',0,0,k*.532)
        for(let k of pair)A(0,0,-.037,3.081,.086,red,'plain',0,0,k*.532)
        A(0,0,-.039,.461,1.617,white)
        A(0,0,-.039,w,.454,white)
        A(0,0,-.042,.253,1.617,red)
        A(0,0,-.042,w,.242,red)
      }else{
        T(0,0,0,0,0,H)
        S(0,0,-.057,2.571,.743,'IKEA',blue,gold)
        P()
      }
      P()
    }
  })
}
for(let i=0;i<8;i++){
  pole(1006.726+i*3.117+(i>1?14.61:0),-5811.54,12)
  pole(1079.037,-5916.512+i*3.271,8)
}
pole(1059.291,-5810.71,12,1)
pole(1072.377,-5810.71,12,-1)
// Flatbed trolleys on the Croft Road forecourt, beside the Food Market.
// Nested handles face the pavement and stop short of the walking route.
const carts={x:1048.17,z:-5819.732,yaw:.061}
solid(carts,0,0,2.623,1.515)
feature(carts,2.1,lod=>{
  if(lod===2)return
  for(let i=-1;i<=1;i++){
    const x=i*.912
    B(x,.291,.049,.783,.069,1.246,steel,'metal')
    cap(x,.761,.666,.812,.126,.158,sea)
    for(let k of pair){
      cap(x+k*.339,.638,.615,.048,.762,.054,iron)
      if(!lod){
        for(let j of pair)C(x+k*.314,.173,.018+j*.493,.209,.076,.209,black,'metal',0,0,H)
        cap(x+k*.343,.323,.026,.039,.081,1.193,tin)
      }
    }
    if(!lod){
      cap(x,1.024,.622,.805,.073,.082,gold)
      A(x,.761,.761,.746,.096,trim,'metal',PI)
      G.shadow(x,.085,.043,.954,1.592)
    }
  }
})
// A survivor of the old Spon Street gardens, with a long, almost
// horizontal limb above its retaining wall. Keep the crooked fork in a
// single reusable mesh. It never changes the world's random tree order.
function mulberry(){
  const o={x:1005.23,z:-5914.206,yaw:0}
  solid(o,0,0,2.267,5.544)
  const limbs=[],{cos,sin}=Math
  function branch(a,b,r,s){
    const v=b.map((x,i)=>x-a[i]),length=hypot(...v),[x,y,z]=v.map(n=>n/length),h=hypot(x,z)
    // Two perpendicular directions in the branch cross section.
    function rim(i){
      const t=i*PI/3,c=cos(t)/h,k=sin(t)/h
      const n=[c*z+k*x*y,-k*h*h,-c*x+k*z*y]
      const end=(p,w)=>[...p.map((q,j)=>(q+w*n[j])/7),...n]
      return [end(a,r),end(b,s)]
    }
    for(let i=0;i<6;i++){
      const [p,q]=rim(i),[u,w]=rim(i+1)
      limbs.push(...p,...u,...q,...q,...u,...w)
    }
  }
  const root=[.161,.489,.149],bend=[-.138,1.423,-.011]
  branch(root,bend,.518,.354)
  // Low spreading leaders alongside the upright stems.
  for(const [x,y,z] of [[-.48,4.955,.721],[.394,4.426,-1.88],[-.741,3.607,2.556],
      [.923,3.194,1.713],[-.434,2.966,-2.889],[-1.136,4.647,-.701],
      [.636,4.882,.329],[-.525,2.108,3.329],[-1.294,2.667,1.577]]){
    const fork=[x*.47+.121,1.109+(y-1)*.363,z*.769]
    branch(y<3?root:bend,fork,.194,.136)
    branch(fork,[x,y,z],.146,.055)
    branch(fork,[x*.42-.658,y-.343,z*.62+.76],.119,.053)
  }
  G.define('croftBoughs',limbs)
  feature(o,7,lod=>{
    B(0,.417,0,2.208,.831,5.466,0x924b36,'brick')
    B(0,.864,0,2.268,.153,5.551,0xc79666,'stone')
    if(lod<2){
      B(0,.952,0,1.914,.072,5.19,0x55462f,'bark')
      G.croftBoughs(0,0,0,7,7,7,0x473322,'bark')
    }else C(0,2.204,0,.573,3.225,.582,0x473322,'bark')
    const palette=[0x5a6123,0xaf9227,0x7d7321,0x94832c,0xb18b22]
    const r=G.rand(1851)
    for(let i=0;i<(lod===2?9:lod?15:21);i++){
      const a=i*2.4,x=cos(a)*1.112-.213,z=sin(a)*2.514
      const y=4.469+r()*.882-Math.abs(z)*.529,w=2.481+r()*.482,h=1.393+r()*.47
      const u=w*cos(2*a),v=w*sin(2*a),t=.59*(r()-.5)
      G.tri([x-u,y-h,z-v],[x+u,y-h,z+v],[x+t,y+h*2,z-t],palette[i%5],'leaf')
    }
    if(!lod)G.windrow(-.217,.949,1.721,1.367,1.345,.971,0xa98926,'cloth',.051)
  })
}
mulberry()
atlas.croft={plots,fixtures,surfaces}
})()
