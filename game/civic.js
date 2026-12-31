/* Sal • public rooms off the Parade, with a three-part listening walk.
   The works in the gallery and the glass designs are original. CIVIC.md. */
(() => {
'use strict'
const {cos,sin,abs,PI,hypot,atan2,min,max}=Math,H=PI/2,pair=[-1,1]
const {box:B,ball:E,cone:K,cyl:C,sign:L,push:T,pop:P}=G
const ink=0x182831,coal=0x2e2930,teal=0x185552,aqua=0x5fa19f,green=0x367961,
 sky=0x93c6df,night=0x273a63,blue=0x254989,clay=0xb45437,red=0x9e3230,
 gold=0xe7b151,brass=0xbb8840,cream=0xf6ebcc,white=0xfff6df,ochre=0xe9c083,stone=0xc3a883,
 sand=0xe5c695,slate=0x636069,iron=0x443d42,oak=0x83472a,walnut=0x49251c,
 pine=0xbb8951,amber=0xffcf74,linen=0xf5e1c9,silver=0xaea9a7
const spot=(x,z,title,text,actions)=>({x,z,title,text,actions})
function register(type,gap,spec){
  const lot=atlas.buildings.find(b=>b.type===type)
  // All Saints has its main entrance through the south-west tower.
  if(type==='saints')lot.porch=-10.87
  const p=rooms.worldPoint(lot,lot.porch??0,-lot.d*.5-gap)
  rooms.add({name:lot.name,x:p.x,z:p.z,yaw:lot.yaw,door:2.45,sound:'hall',...spec})
}
function beam(x,y,z,X,Y,Z,r,c,m='metal',w=r){
  const a=X-x,b=Y-y,d=Z-z
  B((X+x)/2,(Y+y)/2,(Z+z)/2,r,hypot(a,b,d)+.014,w,c,m,atan2(-a,d),atan2(hypot(a,d),b))
}
function arc(x,y,z,rx,ry,r,c,start=0,stop=PI,n=12,m='stone'){
  let u=x+rx*cos(start),v=y+ry*sin(start)
  for(let i=1;i<=n;i++){
    const a=start+(stop-start)*i/n,U=x+rx*cos(a),V=y+ry*sin(a)
    beam(u,v,z,U,V,z,r,c,m)
    u=U;v=V
  }
}
function visitor(x,z,n,r,t=0,lod=0,y=.12){
  cast.person({x,y,z,seed:n,yaw:r,speed:0,phase:t,rest:1,social:true},lod)
}
function shell(w,d,h,wall,ground,roof,material='stone'){
  B(0,.021,d/2,w,.198,d,ground,material)
  B(0,h+.09,d/2,w,.18,d,roof)
  for(let s of pair){
    B(s*(w/2+.11),h/2,d/2,.22,h,d,wall,'stone')
    B(0,h/2,d/2+s*(d/2+.11),w,h,.22,wall,'stone')
  }
  T(0,0,0,PI)
  B(0,1.7,-.055,3.1,3.42,.13,walnut,'wood')
  for(let s of pair){
    B(.72*s,1.51,-.136,1.3,2.78,.078,oak,'wood')
    B(.72*s,1.91,-.201,1.063,1.64,.082,0x507984,'darkglass')
    B(.72*s,1.51,-.264,1.206,.12,.05,oak)
    B(.72*s,.64,-.205,1.072,.587,.06,walnut,'wood')
    C(.157*s,1.33,-.326,.047,.69,.047,brass,'metal')
  }
  L(0,3.146,-.168,1.87,.39,'EXIT    ↑',0x15724a,white)
  P()
}
function chandelier(x,y,z,length,arms=8){
  T(x,y,z)
  C(0,length/2,0,.052,length,.052,brass,'metal')
  E(0,-.117,0,.31,.45,.31,gold,'metal')
  for(let i=0;i<arms;i++){
    T(0,0,0,2*PI*i/arms)
    beam(0,-.16,0,.58,-.27,0,.047,brass)
    beam(.58,-.27,0,.76,.01,0,.046,brass)
    C(.76,0,0,.166,.074,.166,gold)
    E(.76,.152,0,.193,.282,.193,white,'lit')
    E(.592,-.414,0,.067,.27,.067,amber,'lit')
    P()
  }
  P()
}
function rosette(x,y,z,r){
  C(x,y,z,r*2,.055,r*2,ink,'metal',0,H)
  for(let j=0;j<12;j++){
    const a=PI*j/6
    E(x+.64*r*sin(a),y+.64*r*cos(a),z-.02,r*.268,r*.658,.108,[0x44a8ad,0xcb4147,0xeac576,0x397bd2][j%4],'lit',0,0,-a)
  }
  C(x,y,z-.06,r*.549,.066,r*.549,gold,'lit',0,H)
  arc(x,y,z-.064,r,r,.121,sand,0,2*PI,r<1?12:18)
}
function sign(x,y,z,w,h,text,bg=teal,fg=cream,r=0){
  T(x,y,z,r)
  B(0,0,0,w+.078,h+.078,.066,bg)
  L(0,0,-.04,w,h,text,bg,fg)
  P()
}
// Agnes is fictional. Three source sounds, deliberately no tunes or samples.
const stops=['Royal Pump Rooms','All Saints Church','Town Hall']
const clues=['the old bathing chair','the café dresser','the clerk’s desk']
function resound(i,delay=0){
  const p=game.audio?.pulse
  if(!p)return
  if(i===0){
    for(let j=0;j<4;j++){
      p(340,92,.129,.188,'noise',delay+j*.225)
      p(934,578,.177,.052,'triangle',delay+.057+j*.225)
    }
  }else if(i===1){
    p(1957,1947,.51,.081,'sine',delay)
    p(1375,1299,.41,.088,'sine',delay+.12)
    p(377,204,.4,.147,'noise',delay+.26)
  }else{
    p(124,72,.068,.26,'triangle',delay)
    p(743,221,.148,.238,'noise',delay+.027)
    p(214,148,.48,.067,'noise',delay+.12)
  }
}
function field(x,z,i,title,text){
  function take(){
    const s=game,list=s.jobs.publicRooms??=[]
    if(!list.includes(i))list.push(i)
    s.save?.()
    resound(i)
    if(list.length===3){
      s.ui.card('souvenir','Agnes’s listening walk    /    3 of 3','Twenty minutes till closing',
        '<p>“The wheels, then the cup, then the stamp.” Agnes splices the sounds together. “That’s a whole working day, isn’t it? Arrive, get the kettle on, try to send something off before five.”</p><p>She leaves you a copy to edit on the spare PC in the Learning Grid, downstairs in the Town Hall.</p>',
        [['Play the three cuts',()=>playEdit(0)],['Close']])
      return
    }
    const next=[0,1,2].find(k=>!list.includes(k))
    s.ui.card('souvenir','Agnes’s listening walk    /    '+list.length+' of 3','Caught it',
      '<p>“Can you get me one more? Try '+clues[next]+' inside '+stops[next]+'. I’m making the shortest possible documentary about work.”</p>',
      [['Show me the way',()=>{if(s.jobs.run)return s.say('Finish your delivery first.');s.navigate(atlas.pois.find(o=>o.name===stops[next]))}],['I’ll find it']])
  }
  return {x,z,title,get text(){
    const list=game.jobs.publicRooms||[]
    return text+'<br><br>'+(!list.length?'Agnes, a sound student, wants three noises from public rooms for her latest piece.':list.includes(i)?'This cut is already on Agnes’s reel.':'Agnes’s reel has room for this.')
  },get actions(){
    const list=game.jobs.publicRooms||[]
    return [[list.length===3?'Listen to Agnes’s edit':list.includes(i)?'Hear this cut':'Record for Agnes',take],['Leave it']]
  }}
}
// Original miniature landscape series. Each piece is built from thin slices
// at a few different depths, so the tiny pier and skyline pick up shadows.
function painting(x,y,z,r,index){
  T(x,y,z,r)
  const t=index%3,rng=G.rand(781+index),haze=[0xa6cacc,0xe6a978,0x938caf][t]
  B(0,0,0,2.52,1.804,.094,walnut,'wood')
  B(0,0,-.061,2.449,1.733,.088,brass,'metal')
  B(0,0,-.106,2.327,1.623,.019,cream)
  B(0,0,-.119,2.088,1.376,.018,haze)
  C(.554-rng(),.299,-.134,.359,.018,.359,[cream,0xffbc72,0xeec5bf][t],'plain',0,H)
  B(0,-.421,-.15,2.084,.532,.037,[0x466673,0x796250,0x383e63][t])
  for(let k=0;k<14;k++){
    const x=-.967+k*.149,height=.1+.194*rng()
    B(x,height/2-.184,-.169,.16,height,.046,[0x324555,0x9d4c37,0x624853][t])
    if((k+index)%4===1)B(x,.134,-.154,.076,.52,.02,ink)
    B(x,-.327-rng()*.296,-.182,.132,.013,.023,haze)
  }
  B(-.391,-.163,-.206,1.291,.074,.039,stone)
  for(let i=0;i<5;i++)B(-.97+i*.282,-.239,-.212,.064,.134,.051,walnut)
  B(.813,-1.002,-.015,.307,.116,.052,ivory)
  P()
}
const ivory=0xe9e3ce
function chairDisplay(){
  // Wheeled bath chair with a hood, front steering wheel and long handle.
  B(0,.238,15,3.24,.235,2.6,sand,'stone')
  T(0,.33,15,-.553)
  for(let s of pair){
    T(.543*s,.533,.363,-s*H)
    arc(0,0,0,.519,.519,.061,walnut,0,2*PI,20,'wood')
    arc(0,0,.004,.467,.467,.033,brass,0,2*PI,20)
    for(let i=0;i<9;i++)B(0,0,.01,.024,.962,.024,oak,'wood',0,0,i*PI/9)
    C(0,0,0,.163,.185,.163,brass,'metal',0,H);P()
    B(s*.428,.981,.102,.076,.52,.77,teal,'wood')
    B(s*.428,1.24,.102,.101,.081,.81,oak,'wood')
    beam(.447*s,1.09,.556,.447*s,1.893,.31,.063,walnut)
  }
  B(0,.714,.112,.94,.176,1.291,teal,'wood')
  B(0,.832,.144,.808,.13,.749,0xa64738,'cloth')
  B(0,1.31,.551,.883,.976,.118,teal,'wood',0,.098)
  B(0,1.933,.264,1.074,.131,.793,teal,'cloth')
  B(0,.536,-.648,.756,.072,.311,oak,'wood')
  C(0,.231,-.713,.429,.094,.429,walnut,'wood',0,0,H)
  beam(0,.231,-.713,0,.951,-1.302,.048,brass)
  B(0,.961,-1.299,.433,.076,.069,walnut)
  P()
  sign(0,.291,13.66,1.23,.178,'BATH CHAIR')
}
const pumpBlocks=[[0,15,3.26,2.64],[0,29.32,1.38,1.38],[9.77,5.31,5.36,1.34],[-9.84,5.31,4.56,1.28]]
for(let s of pair){
  pumpBlocks.push([s*8.26,9.83,11.56,.39],[s*9.975,17.31,.39,14.68],[s*8.03,24.62,11.94,.37],
    [s*4.52,29.324,.36,9.62])
  for(let z of [12.256,16.996,21.736])pumpBlocks.push([s*9.46,z,.66,4.19])
  for(let k of [1,-1])pumpBlocks.push([s*3.206,29.32+k*3.208,4.002,.34,-s*k*PI/4])
}
function baths(){
  // Seven-bay assembly space at the street edge with three plaster roses.
  shell(28,34,9,cream,0xbc945f,ivory,'wood')
  for(let i=0;i<74;i++)B(0,.122,(i+.5)*.466,27.9,.004,.011,0x9c774f)
  for(let i=-3;i<=3;i++){
    let x=i*3.96
    if(i===0){
      B(0,4.896,.054,2.68,2.759,.113,oak)
      for(let j=-1;j<=1;j++)B(j*.846,4.902,.17,.772,2.625,.074,sky,'glass')
      for(let j=-1;j<=1;j++)B(0,4.913+j*.64,.236,2.647,.062,.072,cream)
      continue
    }
    B(x,3.3,.066,2.68,6.3,.113,oak)
    for(let j=0;j<3;j++)B(x+(j-1)*.842,3.3,.149,.776,6.124,.086,sky,'glass')
    for(let j=1;j<8;j++)B(x,.203+j*.767,.206,2.621,.053,.064,cream)
    for(let k of pair)B(x+k*1.92,4.24,.269,.336,8.53,.502,ivory,'stone')
  }
  for(let j of [-1,0,1]){
    let x=j*8.32
    for(let i=0;i<4;i++)C(x,8.81-i*.064,5,3.66-i*.731,.115,3.66-i*.731,i%2?cream:gold,'stone')
    for(let k=0;k<16;k++)E(x+1.17*sin(k*PI/8),8.681,5+1.17*cos(k*PI/8),.241,.18,.517,white,'stone',-k*PI/8)
    chandelier(x,5.91,5,2.71)
  }
  for(let s of pair){
    B(13.17*s,4.26,4.9,1.66,.374,9.82,stone)
    B(12.26*s,5.29,4.91,.169,.125,9.85,brass)
    for(let i=0;i<32;i++)C(12.27*s,4.86,.24+i*.302,.068,.849,.068,brass,'metal')
    B(8.26*s,4.54,9.83,11.56,9,.39,0xe4c69d)
    for(let i=0;i<3;i++){
      const x=s*(3.12+3.96*i)
      C(x,4.414,9.341,.476,8.79,.476,white,'stone')
      for(let y of [.436,.727,7.833,8.123])C(x,y,9.341,.712,.223,.712,cream)
      C(x,7.32,9.34,.498,.155,.498,brass,'metal')
      B(x+1.99*s,2.166,9.53,2.72,4.12,.109,stone)
      B(x+1.99*s,2.166,9.45,2.49,3.788,.115,linen)
      arc(x+1.99*s,4.22,9.412,1.272,.912,.106,white)
    }
    for(let y of [5.65,6.04,8.15,8.44])B(s*8.227,y,9.445,11.564,.184,.553,white)
  }
  B(0,7.428,9.826,5.166,3.032,.43,stone)
  B(0,5.555,9.797,5.169,1.311,.49,teal)
  sign(0,5.53,9.481,4.77,.843,'ART GALLERY & MUSEUM',teal,white)
  sign(5.177,3.19,9.228,3.53,.623,'←  PUBLIC LIBRARY')
  sign(-9.01,3.19,9.228,3.2,.6,'PUMP ROOMS CAFÉ')
  // A small café opposite the returns desk.
  for(let s of pair){
    const x=s*9.77
    B(x,.65,5.32,s>0?5.36:4.49,1.03,1.24,s>0?teal:walnut,'wood')
    B(x,1.18,5.32,s>0?5.48:4.62,.127,1.37,ash,'wood')
    B(x,.358,4.673,s>0?5.38:4.56,.103,.086,brass)
    for(let i=0;i<3;i++){
      B(x+.906+i*.063,1.276+.074*i,5.187,.425,.073,.338,[blue,green,red][i],'cloth')
      C(x-.38-i*.472,1.366,5.06,.175,.236,.175,white)
      C(x-.38-i*.472,1.487,5.06,.147,.011,.147,walnut)
    }
    sign(x,.806,4.655,2.11,.373,s>0?'LIBRARY RETURNS':'TEA   /   COFFEE')
  }
  // Iron truss and red/yellow arcade of the pool, now used to hang art.
  B(0,8.816,17.2,19.35,.133,14.33,sky,'lit')
  for(let j=0;j<4;j++){
    const z=10.18+j*4.708
    B(0,6.015,z,19.61,.139,.168,teal,'metal')
    for(let s of pair){
      beam(0,8.61,z,s*9.77,6.03,z,.161,teal)
      for(let k=0;k<5;k++){
        const x=1.955*k
        beam(x*s,6.013,z,x*s,8.59-.266*x,z,.082,teal)
        beam(x*s,6.013,z,(x+1.955)*s,8.59-.266*(x+1.955),z,.078,teal)
      }
    }
  }
  for(let j=0;j<16;j++)B(0,8.705,10.26+j*.941,19.54,.099,.086,iron)
  for(let s of pair){
    B(s*9.974,4.5,17.31,.398,9,14.66,0xad4933,'brick')
    for(let i=0;i<3;i++){
      const z=12.491+i*4.728
      T(9.532*s,0,z,-H*s)
      B(0,1.84,0,4.05,3.74,.23,ivory)
      for(let k of pair){
        B(k*2.22,2.16,0,.414,4.347,.411,ochre,'brick')
        B(k*2.21,3.649,-.154,.595,.192,.501,cream)
      }
      for(let j=0;j<2;j++)arc(0,3.694,0,2.064+j*.208,1.18+j*.205,.237,j?ochre:cream)
      painting(0,2.116,-.19,0,i+(s>0?3:0))
      P()
    }
    B(7.97*s,4.55,24.63,11.92,9,.399,clay,'brick')
    B(8*s,4.93,24.366,11.84,.133,.26,ochre)
    painting(s*5.23,2.18,24.41,0,s+4)
  }
  B(0,7.05,24.63,4.7,3.94,.4,clay,'brick')
  sign(0,4.754,24.391,3.969,.539,'TURKISH BATHS   /   HAMMAM',teal,white)
  chairDisplay()
  hammam()
  visitor(-4.65,14.35,76,-H+.02)
  visitor(7.59,22.73,178,H)
  visitor(-10,6.52,113,.13)
}
const ash=0xdfbe85
function hammam(){
  // Octagonal return, horseshoe openings and jewel dome.
  T(0,0,29.32)
  C(0,.125,0,11.79,.018,11.79,0xa6c8bc,'paving')
  for(let j=0;j<8;j++){
    T(0,0,0,j*PI/4)
    if(j!==0)B(0,2.93,-4.599,3.838,5.88,.216,0x4b776e)
    for(let s of pair){
      C(s*1.71,1.586,-4.276,.236,3.13,.236,gold)
      C(s*1.71,1.586,-4.276,.204,2.562,.26,cream)
      for(let y of [.271,2.919,3.14])C(s*1.71,y,-4.276,.365,.168,.365,brass)
    }
    arc(0,3.12,-4.291,1.69,1.83,.193,ochre,-.14,PI+.14,12)
    if(j===2||j===6){T(0,0,-4.353,PI);rosette(0,3.14,0,1.22);P()}
    else if(j!==0)for(let a=0;a<4;a++)for(let b=-3;b<=3;b++)B(b*.402,.44+a*.41,-4.446,.281,.281,.046,(a+b)%2?gold:sky,'stone',0,0,PI/4)
    B(0,5.28,-4.291,3.753,.128,.464,gold)
    for(let j=0;j<8;j++)B(-1.62+.454*j,5.592,-4.29,.172,.172,.292,cream,'plain',0,0,PI/4)
    P()
  }
  for(let i=0;i<24;i++){
    T(0,0,0,i*PI/12)
    for(let j=0;j<5;j++){
      const theta=.315*(j+.5)
      B(0,5.823+3.031*sin(theta),-4.344*cos(theta),1.184*cos(theta-.154),.101,1.41,
        j===1||i%3===1?[0xeeb447,0x69a9ce,0xeb8750,0x489791][(i+j)%4]:0x286168,'lit',0,-atan2(3.031*cos(theta),4.344*sin(theta)))
      beam(0,5.83+3.03*sin(.315*j),-4.344*cos(.315*j),0,5.83+3.03*sin(.315*(j+1)),-4.344*cos(.315*(j+1)),.064,brass)
    }
    P()
  }
  C(0,.473,0,.492,.731,.492,white,'stone')
  C(0,.845,0,1.364,.183,1.364,white,'stone')
  C(0,.946,0,1.198,.039,1.198,aqua,'metal')
  P()
}
register('pump',.65,{w:28,d:34,aliases:['Royal Pump Rooms','Leamington Spa Art Gallery & Museum','Public Library','Hammam'],blocks:pumpBlocks,draw:baths,
  lights:[[0,5.71,5,2.81],[8.3,5.71,5,2.5],[-8.3,5.71,5,2.5],[0,3.91,14.6,1.24],[0,5.26,20,1.89],
    [7,3.6,14,1.4],[-7,3.6,14,1.4],[-7,3.6,21.73,1.1],[7,3.6,21.73,1.1],[0,4.52,28.88,2.2]],
  zones:[{x:-10,z:5,r:4,sound:'cafe',name:'Pump Rooms Café'},{x:0,z:17,r:8,name:'Art Gallery & Museum'},{x:0,z:29,r:5,name:'Turkish baths'}],
  spots:[spot(9.51,4.25,'Returns','Two library books on wartime Leamington. Inside one, a bus ticket marking the page on bomb damage. It has lasted longer than the bus company.'),
    spot(-9.18,4.18,'A table in the corner','You’ve just put a tea bag in your pocket. It came with the pot. You’re still trying to work out the last time you owned a teapot.'),
    field(.1,13.02,0,'The bathing chair','A museum assistant in cotton gloves eases the big wheel round. There’s a squeak like the hinges on your front door.'),
    spot(8.37,17.42,'November, opposite the weir','Three bridge studies. A tiny brass label says the works are on loan from a private collection. You can see the same view for free on your way out.'),
    spot(-.19,27.61,'Eight sides','You tilt your head back to see the coloured glass. Everything you say in here comes back with the edges rounded off.')]})
// Pointed Gothic openings. The two circular arcs meet at an acute angle.
// Spandrel triangles leave the actual openings clear.
function lancet(x,y,z,w,r,c,fill=false){
  const R=2*w,segments=w<1?4:6
  for(let s of pair){
    let X=x+s*w,Y=y
    for(let j=1;j<=segments;j++){
      const a=PI*j/(3*segments),u=x+s*(R*cos(a)-w),v=y+R*sin(a)
      beam(X,Y,z,u,v,z,r,c,'stone',r*.78)
      if(fill){
        const t=y+R*.9
        G.tri([X,Y,z],[x+s*w,t,z],[u,v,z],fill,'stone')
        if(j===segments)G.tri([x+s*w,t,z],[u,v,z],[u,t,z],fill,'stone')
      }
      X=u;Y=v
    }
  }
}
function glassLight(x,y,z,w,h,seed){
  T(x,y,z)
  const colors=[0x506599,0x397f99,0xaf484d,0xd99349,0x2d5ba1,0x8cbbbd,0xf6c866,0x4b456d]
  const rand=G.rand(19+128*seed)
  B(0,h/2,0,w,h,.183,iron)
  const rows=h<5?5:8
  for(let i=0;i<rows;i++){
    const y=(i+.5)*h/rows
    for(let s of pair)B(s*.247*w,y,-.11,w*.462,h/rows-.039,.086,colors[Math.floor(rand()*8)],'lit')
    B(0,y,-.16,w*.291,w*.291,.067,colors[(i+seed)%8],'lit',0,0,PI/4)
  }
  for(let s of pair){
    B(.5*s*w,h/2,-.12,.145,h,.17,sand,'stone')
    G.tri([0,h+.839*w,-.096],[w*.48*s,h,-.096],[0,h,-.096],colors[(seed+2+s)%8],'lit')
  }
  lancet(0,h,-.121,w/2,.149,sand)
  P()
}
const saintBlocks=[[0,32.3,4.7,2.41],[0,34.56,5.05,.784],[-8.15,6.38,4.664,1.03],[8.41,5.18,1.42,1.42],
  [8.84,28.1,3.62,5.67],[8.56,20.92,2.66,1.264]]
for(let s of pair){
  for(let i=0;i<7;i++)saintBlocks.push([s*5.17,3.9+4.65*i,1.263,1.263])
  for(let i=0;i<12;i++)saintBlocks.push([s*2.83,6.36+1.309*i,.1+3,.636])
  saintBlocks.push([s*3.42,27.27,1.96,5.591])
}
for(let j=-3;j<=3;j++)saintBlocks.push([5.662*sin(j*.241),30.75+5.662*cos(j*.241),1.32,.31,-j*.241])
// Five narrow windows at the west end. In the east a fan of coloured
// lancets follows the sanctuary wall, beyond the oak stall backs.
function parish(){
  shell(21.4,37,17,stone,0xbfa68f,walnut)
  for(let s of pair){
    B(s*1.15,.129,18.44,.106,.012,36.44,night)
    B(s*1.02,.128,18.44,.066,.017,36.44,clay)
    B(s*2.833,.123,13.617,3.361,.005,16.62,0x90775f,'wood')
    B(s*7.927,9.16,18.5,5.46,.214,37,walnut,'wood')
    B(s*2.794,15.124,18.5,6.67,.19,37,0x724531,'wood',0,0,-s*.491)
    B(s*5.17,11.726,18.5,.546,4.327,37,stone,'stone')
    B(s*5.17,9.789,18.5,.774,.318,37,cream)
    for(let j=0;j<7;j++){
      const z=3.9+4.65*j,x=5.17*s
      C(x,3.11,z,.753,6.02,.753,sand,'stone')
      for(let k=0;k<6;k++){
        const a=k*PI/3
        C(x+.36*sin(a),2.978,z+.36*cos(a),.239,5.471,.239,0xdfc395,'stone')
      }
      for(let [h,r] of [[.273,1.342],[.433,1.153],[.635,1.068],[5.324,1.12],[5.604,1.227],[5.827,1.411]]){
        C(x,h,z,r,.172,r,h>5?sand:stone,'stone')
      }
      // Corbels, hammer beams and their angled supporting braces.
      B(s*4.884,9.71,z,.346,7.91,.442,sand)
      B(s*4.778,9.788,z,.712,.561,.64,cream)
      B(s*3.874,12.443,z,2.672,.274,.301,oak,'wood')
      B(s*2.778,13.87,z,.263,3.528,.297,walnut,'wood')
      K(s*2.778,12.03,z,.303,.633,.303,brass,'metal',0,PI)
      beam(x,10.248,z,s*2.78,12.363,z,.251,oak,'wood')
      beam(x,13.432,z,0,16.395,z,.258,walnut,'wood')
      beam(s*2.78,12.724,z,0,15.211,z,.227,walnut,'wood')
      B(s*1.383,15.136,z,2.863,.248,.269,walnut)
      for(let k=0;k<5;k++)B(s*(.471+k*.49),15.499-k*.011,z,.074,1.452-k*.24,.096,pine,'wood')
      if(j<6){
        T(x,0,z+2.325,H)
        lancet(0,5.788,0,2.325,.451,stone,stone)
        for(let k of pair)lancet(0,5.738,k*.244,2.143,.149,sand)
        P()
        T(10.592*s,0,z+2.325,-s*H)
        for(let u of [-1,0,1])glassLight(u*1.076,1.887,0,.959,4.57,9*j+u+2)
        lancet(0,6.028,-.297,1.702,.223,sand)
        rosette(0,7.039,-.333,.575)
        B(0,1.757,-.228,3.636,.218,.571,sand,'stone')
        P()
        T(s*4.85,0,z+2.325,-s*H)
        B(0,11.702,0,2.721,2.494,.094,iron)
        for(let i=-1;i<=1;i++){
          B(i*.809,11.726,-.084,.689,2.371,.121,0x91adc4,'lit')
          B(i*.809,11.783,-.165,.706,.087,.073,iron)
        }
        P()
      }
    }
    // Two files of seats with folded hymn sheets.
    for(let j=0;j<12;j++){
      const z=6.36+j*1.309
      B(2.83*s,.569,z,2.977,.129,.558,oak,'wood')
      B(2.83*s,.751,z-.246,2.962,.685,.129,0x714028,'wood',0,-.094)
      B(2.83*s,1.082,z-.269,2.972,.099,.176,pine,'wood')
      for(let k of pair){
        B(s*2.83+k*1.387,.586,z,.161,.911,.651,walnut,'wood')
        E(s*2.83+k*1.387,1.019,z-.131,.186,.273,.195,oak,'wood')
      }
      if(j%3===1){
        B(s*2.833,.645,z+.042,.396,.044,.26,red,'cloth',.241)
        B(s*2.823,.673,z+.042,.378,.016,.24,cream,'plain',.241)
      }
    }
    for(let j=0;j<2;j++){
      let x=s*(3.011+j*.812)
      B(x,.883,27.3,.3,1.365,5.44,walnut,'wood')
      B(x,1.705,27.3,.22,1.183,5.44,oak,'wood')
      B(x,.627,27.3,.96,.102,5.44,pine,'wood')
      for(let k=0;k<8;k++){
        B(x-s*.231,1.061,24.623+.75*k,.677,.681,.103,walnut,'wood')
        K(x,2.418,24.623+.75*k,.371,.661,.361,pine,'wood')
      }
    }
  }
  // West balcony.
  B(0,4.528,1.802,20.93,.514,3.62,oak,'wood')
  B(0,5.797,3.8,20.957,.129,.18,pine,'wood')
  for(let j=0;j<70;j++)C(-10.228+j*.297,5.204,3.779,.091,1.228,.085,walnut)
  for(let j=-2;j<=2;j++){
    T(j*1.498,0,.173,PI)
    glassLight(0,6.72,0,1.256,6.71-1.18*abs(j),j+8);P()
  }
  for(let i=0;i<6;i++)chandelier(0,9.906,5.64+i*4.649,5.732,6)
  // The organ case is north-east of the crossing.
  B(8.85,3.482,28.14,3.612,6.74,5.56,walnut,'wood')
  for(let a=0;a<3;a++){
    let h=5+.96*abs(a-1),base=7.672+a*1.178
    B(base,h+.921,25.27,1.177,.186,.629,oak,'wood')
    for(let i=-3;i<=3;i++){
      let X=base+.158*i,L=h-2-.388*abs(i)
      C(X,2.68+L/2,25.08,.144,L,.144,silver,'metal')
      B(X,2.911,24.983,.092,.056,.027,iron)
    }
    K(base,h+1.766,25.291,1.19,1.579,1.19,oak,'wood')
  }
  B(0,.138,27.891,2.211,.023,13.74,0x8a352e,'cloth')
  for(let j=-3;j<=3;j++){
    const h=7.224-.466*abs(j),a=j*.241
    T(0,0,30.75,-a)
    glassLight(0,3.72,5.662,1.227,h,7+j)
    C(.677,6.424,5.682,.164,12.611,.164,cream,'stone')
    P()
  }
  rosette(0,13.511,36.623,1.563)
  B(0,1.62,34.582,5.012,2.851,.691,sand,'stone')
  for(let i=-6;i<=6;i++){
    let x=i*.333
    B(x,1.931,34.207,.27,.836+.22*cos(i),.15,cream,'stone')
    E(x,2.512+.103*cos(i),34.125,.217,.268,.187,cream,'stone')
  }
  B(0,1.014,32.467,4.391,1.587,1.792,linen,'cloth')
  B(0,1.132,31.551,1.788,1.35,.05,0x466251,'cloth')
  for(let [z,w,h] of [[31.492,.102,.91],[31.487,.621,.088]])B(0,1.165,z,w,h,.051,gold)
  for(let s of pair)for(let j=0;j<3;j++){
    let x=s*(1.111+j*.416)
    C(x,2.031,32.313,.071,.421,.071,brass)
    C(x,2.432,32.313,.106,.43,.106,white)
    C(x,2.209,32.313,.196,.056,.196,brass)
  }
  // Café crockery and font by the entrance. A table of votive lights.
  T(-8.15,0,6.38)
  B(0,.667,0,4.664,1.087,1.031,oak,'wood')
  B(0,1.226,0,4.774,.112,1.161,ivory)
  sign(0,.743,-.591,2.53,.396,'ALL SAINTS   /   CAFÉ',walnut)
  for(let i=-4;i<=4;i++){
    C(i*.327,1.429,.07,.184,.252,.184,white)
    C(i*.327,1.553,.07,.143,.009,.143,oak)
    C(i*.327,1.309,.07,.246,.028,.246,cream)
  }
  P()
  C(8.41,.255,5.18,1.396,.27,1.396,stone,'stone')
  C(8.41,.738,5.18,.626,.863,.626,sand,'stone')
  C(8.41,1.158,5.18,1.151,.32,1.151,sand,'stone')
  C(8.41,1.329,5.18,1.038,.031,1.038,aqua,'metal')
  B(8.56,.68,20.92,2.66,1.11,1.264,ink)
  for(let i=0;i<18;i++)C(7.594+i%6*.389,1.336,20.561+Math.floor(i/6)*.356,.116,.236,.116,white)
  visitor(-8.376,7.313,718,.077)
  visitor(7.455,19.675,129,2.778)
}
function flames(t){
  const flame=(x,y,z,i)=>{
    E(x+.006*sin(i*23+6*t),y,z,.044,.079+.024*sin(i*7.28+10*t),.043,amber,'lit')
  }
  for(let s of pair)for(let j=0;j<3;j++)flame(s*(1.111+j*.416),2.688,32.313,j)
  for(let i=0;i<(window.game?.jobs?.litCandle?18:17);i++)flame(7.594+i%6*.389,1.491,20.561+Math.floor(i/6)*.356,i)
}
register('saints',1.13,{w:21.4,d:37,blocks:saintBlocks,aliases:['Parish Church','All Saints’'],draw:parish,animate:flames,
  lights:[[0,4.4,3,1.42],[0,6.24,8,1.38],[0,6.24,15,1.38],[0,5.99,21,1.18],[0,4.12,28,1.62],
    [0,3.731,32.2,1.8],[8.521,2.03,20.99,1.51],[-7.266,4.22,7.297,1.44],[-7.1,4.99,16,1.35],[-6.93,6.22,25,1.59]],
  zones:[{x:-8.1,z:6.28,r:3.88,name:'All Saints Café',sound:'cafe'}],
  spots:[field(-8.12,5.522,1,'The café dresser','A volunteer takes two saucers off the top of a tower of china and sets them down very precisely. “That do? Or do you want the spoons as well?”'),
    spot(8.202,4.284,'The font','Someone’s knitted a tiny white hat and left it on the rim. You wonder how long it will fit.'),
    spot(.089,29.811,'Stone and glass','There’s a slip tucked inside a service book. “Tuesday. Bring your own stand. Mind the step.” In the empty church the page turn sounds as loud as a door.'),
    {x:8.46,z:19.98,title:'A small light',get text(){return game.jobs.litCandle?'The last flame is still alight.':'One candle is still unlit.'},
     get actions(){return game.jobs.litCandle?[['Leave it burning']]:[['Light the candle',()=>{game.jobs.litCandle=true;game.save?.();game.say('A little more light',2)}],['Leave it']]}}]})

// First-floor public meeting, with the hall for hire on the other side
// of the landing. The floor ramps under the individual stone treads.
const stairTop=3.12
const hallBlocks=[[0,12.46,11.25,.474],[0,19.77,.436,14.464],
  [8.12,19.521,5.782,8.015],[8.12,26.56,4.847,.905],
  [12.72,14.941,3.621,1.207],[-8.14,26.228,6.127,1.465],
  [-9.37,4.454,13.304,8.918],[2.591,5.891,.467,6.286],[9.376,8.882,13.259,.319],
  [5.099,5.666,.21,6.56],[5.099,.194,.21,.411],
  [10.563,3.297,7.667,2.18],[10.563,6.671,7.667,2.18],[3.842,3.317,.711,.59]]
for(let s of pair)hallBlocks.push([s*12.733,12.46,6.568,.474])
const programme=['Twenty minutes till closing','The morning after','Back through the doors']
function playEdit(n){
  const times=[[0,1.11,1.97],[1.09,0,.69],[1.03,.46,0]][n]
  for(let i=0;i<3;i++)resound(i,times[i])
}
function recordEdit(n){
  game.jobs.gridEdit=n
  game.save?.()
  playEdit(n)
  game.ui.card('souvenir','Learning Grid Leamington   /   PC 06',programme[n],
    '<p>'+['Agnes’s original. It takes less time to play than it takes to type the filename.',
    'You move the cup right to the start. It sounds like someone’s come round with breakfast. Then the letter hits the mat.',
    'The stamp first, nice and loud. Then the cup and the creaking wheels. It sounds as if someone’s just handed in their notice.'][n]+'</p><p>The file’s on your memory stick.</p>',
    [['Hear it again',()=>playEdit(n)],['Log off']])
}
const studySpot={x:11.44,z:1.76,title:'The spare PC',get text(){
  const n=game.jobs.publicRooms?.length||0
  if(n<3)return 'A folded slip under the keyboard. “Will swap you this seat for three sounds. Wheels at the Pump Rooms, crockery at All Saints and a rubber stamp upstairs. Bring headphones. Agnes.”<br><br>'+n+' of 3 recordings.'
  const last=game.jobs.gridEdit
  return 'You plug in your headphones and lay out Agnes’s three clips on screen. Which sound goes first?'+(last==null?'':'<br><br>Last edit · '+programme[last])
},get actions(){
  return game.jobs.publicRooms?.length===3?[['The wheel',()=>recordEdit(0)],['The cup',()=>recordEdit(1)],['The stamp',()=>recordEdit(2)],['Log off']]:[['Leave the seat free']]
}}
// An off-campus study room was operating in the Town Hall in 2018.
// This is a compact suggestion of it. The media assignment is fictional.
function study(){
  const violet=0x612067,magenta=0xaa2367
  B(9.366,.131,4.38,13.007,.021,8.741,0x455664,'cloth')
  B(9.366,2.953,4.38,13.207,.213,8.744,ivory)
  B(9.366,1.491,8.897,13.314,2.871,.336,teal)
  B(2.688,1.492,5.911,.324,2.812,6.344,stone,'stone')
  B(5.1,1.531,5.683,.216,2.832,6.645,violet)
  B(5.1,1.532,.193,.216,2.832,.391,violet)
  B(5.1,2.622,1.424,.221,.581,2.187,violet)
  sign(4.933,2.627,1.408,2.324,.29,'UNIVERSITY  OF  WARWICK',violet,white,-H)
  sign(3.842,1.955,3.294,1.825,.389,'←  LEARNING GRID',violet,white)
  B(3.842,1.051,3.322,.109,1.856,.139,silver,'metal')
  B(3.836,.189,3.317,.71,.077,.574,ink)
  sign(5.278,2.627,1.408,1.089,.287,'EXIT   ↑',green,white,H)
  sign(10.638,2.343,8.69,4.714,.516,'LEARNING  GRID    /    LEAMINGTON',teal,white)
  T(15.91,0,2.997,-H)
  B(0,1.463,0,3.336,1.516,.114,oak,'wood')
  B(0,1.463,-.067,3.22,1.401,.059,0xad8a65)
  for(let i=-2;i<=2;i++){
    T(i*.614,1.442+.067*cos(i),-.11,0,0,.039*i)
    B(0,0,0,.521,.763,.021,[aqua,white,magenta,linen,night][i+2])
    for(let j=0;j<5;j++)B(0,.11-j*.051,-.021,.29+.086*cos(j*i),.022,.014,i===-1||i===1?teal:cream)
    E(0,.329,-.026,.049,.047,.021,clay)
    P()
  }
  sign(0,2.182,-.19,2.74,.21,'TERM  ONE    /    WHAT’S  ON',violet,cream)
  P()
  for(let i=0;i<4;i++){
    let x=6.477+i*2.711
    for(let z of [1.421,4.741,7.789])B(x,2.825,z,1.937,.052,.266,white,'lit')
    B(x,1.63,.076,2.177,1.822,.162,sky,'glass')
    for(let y of [1.387,1.966])B(x,y,.211,2.185,.061,.135,cream)
    for(let s of pair)B(x+s*.431,1.63,.211,.076,1.865,.135,cream)
  }
  for(let z of [3.297,6.671]){
    T(10.563,0,z)
    B(0,.915,0,7.661,.102,1.184,0xf0ebe5)
    B(0,1.222,.048,7.573,.461,.127,z<4?violet:magenta)
    for(let i=-2;i<=2;i++)B(i*1.854,.529,0,.113,.808,1.17,silver,'metal')
    for(let s of pair)for(let k=0;k<4;k++){
      const x=-2.744+k*1.823
      T(x,.965,.006,s>0?PI:0)
      B(0,.081,-.188,.088,.232,.076,ink)
      B(0,.349,-.181,.654,.402,.076,ink)
      B(0,.349,-.225,.589,.345,.019,(k===2&&z<4)?0x499cb0:night,'lit')
      B(-.078,.033,-.477,.372,.031,.153,coal)
      E(.216,.042,-.471,.083,.049,.111,slate)
      if(k===2&&z<4&&s<0){
        sign(0,.253,-.249,.316,.075,'PC   06',night,cream)
        for(let i=-11;i<=11;i++)B(i*.024,.377,-.238,.019,.024+.122*abs(cos(i)*sin(i*.78)),.016,cream,'lit')
        arc(.339,.493,-.254,.097,.127,.019,ink)
        for(let a of pair)E(.339+.096*a,.486,-.253,.073,.142,.069,ink)
      }else if(k===1||k===3&&z>5){
        B(0,.346,-.238,.351,.283,.01,white,'lit')
        for(let i=0;i<8;i++)B(0,.426-i*.025,-.249,.239+.059*sin(i),.012,.012,slate)
        C(-.379,.111,-.293,.085,.229,.085,aqua,'glass')
        C(-.379,.242,-.293,.049,.046,.049,teal)
        for(let i=0;i<3;i++){
          B(.574,.034+i*.055,-.289,.296,.054,.371,[ink,red,green][i],'cloth',i*.17)
          B(.574,.034+i*.055,-.284,.289,.044,.381,white,'plain',i*.17)
        }
      }else{
        B(0,.339,-.238,.214,.046,.011,ivory,'lit')
        C(.209,-.423,-.448,.074,.78,.074,iron,'metal')
      }
      C(0,-.572,-.875,.076,.313,.076,silver)
      C(0,-.745,-.875,.475,.059,.475,iron)
      G.ball(0,-.399,-.874,.559,.127,.512,(k%2)?violet:magenta,'cloth')
      B(0,-.148,-1.094,.459,.529,.061,(k%2)?violet:magenta,'cloth')
      E(0,.074,-1.096,.453,.181,.066,(k%2)?violet:magenta,'cloth')
      P()
    }
    P()
  }
  visitor(15.209,4.878,791,1.492)
}
function stair(){
  for(let j=0;j<18;j++){
    const h=(j+1)/6,z=3+(j+.5)/3
    B(0,.12+h/2,z,5.618,h,.34,ivory,'stone')
    B(0,.109+h,z,5.622,.043,.376,cream)
    B(0,.043+h,z-.137,2.974,.182,.097,0x712c2d,'cloth')
    B(0,.138+h,z,2.963,.031,.361,0x993431,'cloth')
    C(0,.158+h,z+.11,.053,3.162,.053,brass,'metal',0,0,H)
  }
  for(let s of pair){
    B(10.54*s,4.617,4.364,11.152,3.21,8.961,stone,'stone')
    B(10.54*s,8.117,4.364,11.146,5.18,8.961,linen)
    if(s<0)B(3.82*s,1.544,4.499,2.602,3.102,9.028,stone,'stone')
    B(3.82*s,3.106,4.511,2.602,.092,9.006,cream,'stone')
    for(let j=0;j<3;j++){
      T(4.922*s,0,1.657+2.77*j,-s*H)
      glassLight(0,3.873,-.049,1.84,4.465,j+5)
      B(0,3.65,-.11,2.43,.267,.311,cream,'stone')
      P()
    }
    // Handrails with cast iron doglegs set into the stone stringers.
    for(let j=0;j<2;j++){
      const z=3.21+j*5.631,y=.17+j*2.884,x=2.4*s
      B(x,y+.582,z,.372,1.587,.372,walnut,'wood')
      for(let t of [.223,1.122,1.31])B(x,y+t,z,.425,.079,.418,brass)
      E(x,y+1.495,z,.369,.369,.369,gold,'metal')
    }
    for(let i=1;i<=20;i++){
      let z=3.165+.273*i,y=.12+(z-3)/2
      C(s*2.41,y+.51,z,.069,1.14,.069,iron)
      E(s*2.41,y+.568,z,.142,.236,.142,brass)
    }
    beam(s*2.4,1.323,3.122,s*2.4,4.196,8.87,.146,walnut,'wood')
    B(s*9.32,3.458,8.92,13.3,.92,.251,cream,'stone')
    B(s*9.32,3.961,8.92,13.34,.117,.376,walnut,'wood')
    for(let x of [6,8.36,10.72,13.08])C(s*x,5.624,8.04,.57,5.097,.57,ivory,'stone')
    for(let x of [6,8.36,10.72,13.08])C(s*x,8.19,8.04,.791,.31,.791,cream,'stone')
    // Moulded architraves round two openings on the upper landing.
    B(s*12.733,6.88,12.46,6.568,7.73,.474,linen)
    for(let x of [5.521,9.623]){
      B(s*x,5.311,12.46,.431,4.554,.654,walnut,'wood')
      B(s*x,5.176,12.06,.217,4.214,.156,oak,'wood')
      for(let y of [3.336,7.069,7.245])B(s*x,y,12.45,.618,.238,.897,oak,'wood')
    }
    B(s*7.593,8.78,12.46,4.28,3.852,.473,linen)
    B(s*7.593,6.926,12.373,4.785,.22,.894,walnut,'wood')
    sign(s*7.593,7.571,12.134,3.754,.62,s>0?'COUNCIL CHAMBER':'ASSEMBLY HALL',walnut,gold)
    sign(s*7.593,6.419,12.745,1.758,.32,'EXIT    ↑',green,white,PI)
    sign(s*7.595,4.552,8.831,2.492,.421,'EXIT   '+(s>0?'←':'→'),green,white,PI)
    B(s*7.595,4.251,8.831,.121,.69,.113,iron)
  }
  B(0,6.838,12.46,11.25,7.684,.474,linen)
  for(let s of pair){
    B(s*3.81,6.964,12.136,.436,7.739,.351,ivory)
    for(let y of [3.48,8.288,8.577])B(s*3.812,y,12.042,.726,.211,.516,cream)
  }
  for(let y of [3.392,5.73,8.675,8.916,10.236])B(0,y,12.013,10.811,.117,.351,cream)
  sign(0,5.149,12.071,5.746,.708,'ROYAL LEAMINGTON SPA',night,gold)
  sign(0,4.323,12.071,3.371,.457,'TOWN  HALL',night,cream)
  C(0,7.09,12.141,2.32,.267,2.32,walnut,'wood',0,H)
  C(0,7.09,11.989,2.09,.101,2.09,cream,'stone',0,H)
  for(let i=0;i<12;i++){
    let a=i*PI/6
    B(.831*sin(a),7.09+.831*cos(a),11.926,.063,.184,.044,coal,'plain',0,0,-a)
  }
  chandelier(0,8.69,5.428,2.008,10)
}
function chair(x,z,r){
  T(x,0,z,r)
  for(let s of pair)for(let k of pair)B(.232*s,.234,.216*k,.061,.465,.062,walnut,'wood')
  B(0,.439,0,.588,.117,.531,oak,'wood')
  B(0,.512,0,.549,.112,.53,blue,'cloth')
  B(0,.873,.244,.591,.781,.101,walnut,'wood',0,.154)
  B(0,.901,.191,.521,.661,.134,blue,'cloth',0,.154)
  B(0,1.293,.322,.622,.109,.161,oak,'wood')
  P()
}
function panelling(x,z,r,n,w){
  T(x,0,z,r)
  B(0,1.574,0,w,3.123,.108,walnut,'wood')
  for(let i=0;i<n;i++){
    const x=-w/2+w/n*(i+.5)
    B(x,1.583,-.067,w/n-.146,2.735,.082,oak,'wood')
    B(x,1.602,-.116,w/n-.219,2.651,.039,0x5f3527,'wood')
  }
  for(let y of [.104,1.262,2.964,3.17])B(0,y,-.16,w,.112,.176,oak,'wood')
  B(0,3.064,-.131,w,.054,.129,brass)
  P()
}
// A continuous run of padded chairs, water jugs and agenda papers.
function chamber(){
  T(8.12,stairTop,19.521)
  B(0,.007,.211,15.69,.011,13.886,0x3e5668,'cloth')
  for(let s of pair){
    panelling(s*7.719,.326,-s*H,11,14.133)
    panelling(s*5.216,7.291,0,4,5.012)
    panelling(s*5.743-.53,-6.756,PI,4,5.51)
    for(let i=0;i<=4;i++){
      let z=-5.276+2.751*i
      T(s*7.626,0,z,-s*H)
      glassLight(0,3.588,-.058,1.539,1.967,i+19)
      B(0,3.56,-.089,2.058,.172,.283,cream)
      P()
    }
    B(2.091*s,.819,0,1.262,.134,7.647,oak,'wood')
    B(2.505*s,.396,0,.152,.797,7.606,walnut,'wood')
    for(let i=0;i<6;i++){
      let z=-3.112+i*1.244
      chair(3.093*s,z,-s*H)
      B(s*2.196,.906,z,.296,.034,.231,white,'plain',.047*cos(z))
      B(s*2.196,.931,z-.057,.237,.022,.021,blue)
      C(s*1.638,.943,z,.119,.092,.119,iron)
      beam(s*1.636,.979,z,s*1.968,1.245,z,.024,ink)
      E(s*1.99,1.255,z,.078,.051,.051,coal)
      C(s*1.781,.959,z+.257,.104,.143,.104,sky,'glass')
    }
    // Deep cornice and a square grid of recessed plaster coffers.
    for(let k=0;k<3;k++){
      B(s*(7.712-.21*k),6.889+k*.166,.366,.343,.199,14.236,ivory,'stone')
      B(0,6.889+k*.166,6.892*s+.366-s*.21*k,15.71,.199,.343,ivory,'stone')
    }
  }
  for(let i=-3;i<=3;i++){
    B(i*2.301,7.225,.372,.177,.421,13.559,cream,'stone')
    B(0,7.225,.372+i*2.101,14.429,.421,.171,cream,'stone')
    if(i<3)for(let k=-3;k<3;k++){
      let x=(i+.5)*2.301,z=.372+(k+.5)*2.101
      C(x,7.365,z,1.032,.238,1.032,sand)
      C(x,7.24,z,.819,.105,.819,white)
      E(x,7.194,z,.266,.174,.266,brass)
    }
  }
  // The fireplace, mantel and overmantel.
  B(0,3.36,7.21,4.89,6.622,.451,walnut,'wood')
  for(let s of pair){
    B(s*1.912,1.34,6.913,.61,2.628,.511,cream,'stone')
    for(let h of [.158,2.317])B(s*1.913,h,6.872,.762,.241,.793,ochre,'stone')
    B(s*2.031,4.645,6.927,.312,3.765,.41,oak,'wood')
  }
  B(0,1.124,6.946,3.206,2.191,.24,coal)
  B(0,.991,6.763,2.557,1.794,.131,ink)
  B(0,2.548,6.806,4.681,.452,.622,ivory,'stone')
  B(0,2.832,6.713,4.751,.183,.856,brass,'metal')
  B(0,.71,6.526,2.343,.113,.093,brass,'metal')
  for(let i=-6;i<7;i++)C(.182*i,.371,6.516,.063,.704,.063,brass,'metal')
  rosette(0,4.731,6.932,1.36)
  B(0,.86,3.464,4.374,.162,1.154,oak,'wood')
  B(0,.418,3.149,4.341,.796,.126,walnut,'wood')
  sign(0,.561,3.048,1.104,.219,'CHAIR',walnut,gold)
  chair(0,4.227,0)
  for(let z of [-3.05,2.949])chandelier(0,4.64,z,2.452)
  // Clerk's desk, self-inking rubber stamp and the closed attendance book.
  T(4.6,0,-4.58)
  B(0,.522,0,3.538,1.061,1.096,walnut,'wood')
  B(0,1.067,0,3.701,.137,1.228,oak,'wood')
  B(0,.576,-.571,3.087,.64,.102,oak,'wood')
  sign(0,.591,-.64,1.493,.263,'TOWN CLERK',walnut,gold)
  B(.491,1.175,-.11,.524,.103,.391,night,'cloth')
  C(-.666,1.198,-.139,.17,.119,.17,coal)
  C(-.666,1.302,-.139,.076,.138,.076,brass)
  E(-.666,1.389,-.139,.148,.156,.148,red)
  for(let i=0;i<3;i++)B(-.103,1.147+i*.022,-.126,.293,.022,.411,white,'plain',i*.139)
  P()
  P()
  visitor(12.717,15.811,147,.4,0,0,stairTop)
}
function assembly(){
  T(-8.12,stairTop,19.521)
  B(0,.012,.303,15.66,.021,14.602,0xc4965f,'wood')
  for(let i=-17;i<=17;i++)B(0,.024,.131+i*.399,15.69,.006,.015,0x8e603d)
  for(let s of pair) {
    B(s*7.776,2.044,.398,.236,4.091,14.114,0xf3dfb9)
    B(s*7.624,.418,.398,.183,.832,14.101,stone,'stone')
    B(s*7.466,.934,.398,.229,.166,14.102,white)
    // Stilted sash windows in the hall for hire.
    for(let j=-2;j<=2;j++){
      T(s*7.604,0,.334+j*2.734,-s*H)
      B(0,2.867,-.015,1.911,3.326,.101,ivory)
      for(let k=-1;k<=1;k++)B(k*.57,2.855,-.099,.51,3.121,.116,sky,'glass')
      for(let i=0;i<6;i++)B(0,1.551+i*.496,-.169,1.962,.052,.06,white)
      B(0,1.159,-.129,2.162,.169,.32,cream,'stone')
      arc(0,4.368,-.144,.954,.447,.131,ivory)
      P()
    }
    for(let j=0;j<3;j++)B(s*(7.625-j*.117),4.591+.149*j,.344,.246,.174,14.108,j===1?ochre:cream)
    for(let j=0;j<=6;j++){
      let a=j*PI/14,b=(j+1)*PI/14
      let X=s*7.476*cos(a),Y=4.856+2.521*sin(a),xx=s*7.476*cos(b),yy=4.856+2.521*sin(b)
      // Roll the cross-section along X so the long dimension stays in Z.
      B((X+xx)/2,(Y+yy)/2,.37,hypot(xx-X,yy-Y)+.035,.161,14.22,linen,'stone',0,0,atan2(yy-Y,xx-X))
    }
  }
  for(let j=-2;j<=2;j++)arc(0,4.783,.334+j*2.733,7.446,2.501,.209,white,0,PI,14)
  for(let i of [-1,0,1])chandelier(0,4.027,i*4.171+.312,3.119)
  B(0,.367,6.707,6.126,.735,1.459,oak,'wood')
  for(let s of pair)for(let i=0;i<9;i++){
    let x=s*(3.114+.236*i)
    C(x,2.716,7.157,.362,5.39,.581,i%2?0x7e2731:0xae4043,'cloth')
  }
  B(0,5.324,7.116,10.343,.663,.621,red,'cloth')
  sign(0,3.813,7.233,5.732,.851,'SOCIAL  DANCING',teal,white)
  P()
}
function hall(){
  shell(32,27,10.7,linen,stone,cream)
  B(0,3.001,18,31.99,.231,18.003,0xa67449,'wood')
  B(0,6.865,19.771,.436,7.661,14.464,linen)
  stair()
  study()
  chamber()
  assembly()
}
function keepTime(t){
  const a=2*PI*(window.game?.hour??16)
  for(let [angle,length,r] of [[a,.73,.054],[a/12,.497,.078]]){
    beam(0,7.09,11.886,length*sin(angle),7.09+length*cos(angle),11.886,r,coal)
  }
  const x=-8.11+1.438*sin(t*.456),z=19.71+1.852*cos(t*.456)
  for(let side of pair){
    const r=.91*t+1.32+(side>0?0:PI)
    cast.person({x:x-.664*sin(r),y:stairTop+.022,z:z+.664*cos(r),seed:side===1?376:178,
      yaw:r,speed:.82,phase:4.7*t+r,rest:0,social:true},1)
  }
}
register('townhall',1.1,{w:32,d:27,blocks:hallBlocks,aliases:['Council Chamber','Assembly Hall','Learning Grid Leamington','Leamington Learning Grid'],
  floor:(x,z)=>x>2.72&&z<8.84?.142:.12+max(0,min(3,(z-3)*.5)),draw:hall,animate:keepTime,
  lights:[[0,3.26,3,1.41],[0,6,9.65,2.1],[7.466,6.391,11.886,1.84],[-7.473,6.393,11.887,1.83],
    [8.08,7.194,16.121,2.259],[8.073,7.197,22.533,2.378],[13.681,5.623,15.13,1.46],
    [8.12,6.276,24.965,1.467],[-8.104,6.937,15.671,1.929],[-8.104,6.937,19.7,2.09],[-8.104,6.937,23.144,1.985],[10.42,2.41,4.21,2.02]],
  zones:[{x:-8.1,z:20,r:8.5,sound:'hall',name:'Assembly Hall'},{x:8.1,z:20,r:8.5,sound:'hall',name:'Council Chamber'},
    {x:10.36,z:3.779,r:5.572,sound:'quiet',name:'Learning Grid Leamington'}],
  spots:[studySpot,field(12.712,14.059,2,'The clerk’s desk','The clerk stamps the top copy, lifts it and stamps the second one as well. One sharp knock and a dull one. “That second pad needs a bit of ink.”'),
    spot(7.991,22.163,'Any other business','One agenda paper has been folded into a bus. The destination blind says ANYWHERE. The rear window says SORRY, NOT IN SERVICE.'),
    spot(-8.037,24.91,'Social dancing','A pair of shoes in a Co-op bag at the edge of the stage. The heel of one has been repaired with a drawing pin. Someone has come prepared to stay all evening.')]})
})()
