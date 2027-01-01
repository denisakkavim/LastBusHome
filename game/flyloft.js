// Albany Theatre • a cue-to-cue run at the back of the stalls.
// Architectural references, measured stage dimensions and liberties in ALBANY-STAGE.md.
;(()=>{
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L}=G
const {sin,cos,PI,sqrt,atan2,hypot,abs,min,max,floor}=Math,H=PI/2,both=[-1,1]
const red=0x9c2534,scarlet=0xc93743,wine=0x571725,ruby=0x81192a,brass=0xc99b51,
      bronze=0x996733,gold=0xf2c57c,oak=0x8b4f36,walnut=0x4a2d27,black=0x16151d,
      ivory=0xf3e5c8,white=0xfff9df,cream=0xecd4ab,lamp=0xffdf94,green=0x1b7055
const sat=n=>min(1,max(0,n))
const slope=1.5/18.6,stall=z=>.12+1.5*sat((28.8-z)/18.6)
function deck(x,z){
  if(z<30.5||abs(x)>=6.92)return stall(z)
  if(abs(x)<5.08||z>=32.6)return 1.29
  return .12+1.17*(1+floor((z-30.5)/.3))/7
}
const blocks=[
  [0,19.45,8.96,17.82],[0,9.55,2.42,.74],
  [0,30.5,10.16,.09],[0,38.93,21.8,9.34]
]
for(const k of both)blocks.push(
  [k*7.61,18.55,2.65,16.02],[k*7.33,5.8,7.14,.22],[k*2.23,5.8,1.34,.22],
  [k*7.9,3,5.1,1.08],[k*6.375,4.127,.631,.694],[k*8.91,32.4,3.98,3.8],[k*5.08,31.52,.05,2.04]
)
function sign(x,y,z,w,h,text,bg=wine,fg=ivory,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.04,h+.04,.026,bg)
  L(0,0,-.017,w,h,text,bg,fg)
  P()
}
function disc(x,y,z,d,r,c,m='plain'){C(x,y,z,d,r,d,c,m,0,H)}
function arch(x,y,z,w,h,r,d,c,n=12){
  for(let i=0;i<n;i++){
    const a=i*PI/n,b=(i+1)*PI/n,dx=(cos(b)-cos(a))*w,dy=(sin(b)-sin(a))*h
    B(x+w*cos(a)+dx/2,y+h*sin(a)+dy/2,z,hypot(dx,dy)+.015,r,d,c,'plain',0,0,atan2(dy,dx))
  }
}
function flutes(x,y,z,w,h,c){
  B(x,y,z,w,h,.2,c)
  for(let i=-3;i<=3;i++)B(x+i*w/7,y,z-.115,w*.094,h,.068,ivory)
  for(const k of both){
    B(x,y+k*(h/2-.134),z-.05,w+.09,.222,.35,cream)
    B(x,y+k*(h/2-.044),z-.065,w+.16,.062,.42,brass,'metal')
  }
}
// A bent upholstered seat/back with eased corners and a thick rolled crest.
// The shared shell keeps the 620 chairs out of the per-frame geometry path.
{
  const loop=[[.234,.363,.91,-.31],[.23,.438,.6,.8],[.161,.457,.04,1],[-.136,.445,.36,.93],
    [-.143,.849,1,.05],[-.164,.917,.68,.73],[-.214,.933,0,1],[-.259,.902,-.87,.49],
    [-.268,.833,-1,0],[-.219,.363,-.62,-.78]]
  const mesh=[]
  function pt(i,j){
    const [z,y,nz,ny]=loop[j%loop.length],edge=abs(i)===2
    return [i*(edge?.117:.173),y-(edge&&y>.82?.035:0)+(edge&&y<.58?.01:0),
      z+(edge?(z<0?.019:-.012):0),i*.198,ny,nz]
  }
  for(let i=-2;i<2;i++)for(let j=0;j<loop.length;j++){
    const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1)
    mesh.push(...a,...d,...b,...b,...d,...c)
  }
  for(const k of both)for(let j=0;j<loop.length;j++){
    const cap=q=>[...pt(k*2,q).slice(0,3),k,0,0]
    mesh.push(k*.234,.427,-.174,k,0,0,...cap(k===1?j+1:j),...cap(k===1?j:j+1))
  }
  G.define('albanyVelvet',mesh)
}
function bank(x,y,z,n,row){
  const span=n*.526
  B(x,y+.116,z-.078,span,.148,.122,black,'metal')
  for(let i=0;i<=n;i++){
    const u=x+i*.526-span/2
    B(u,y+.291,z-.02,.046,.594,.119,black,'metal',0,.145)
    B(u,y+.601,z,.055,.049,.38,walnut,'wood',0,.027)
    if(i!==n)G.albanyVelvet(u+.263,y,z,1,1,1,(i*7+row*3)%5===0?0x982332:0xb32434,'cloth')
    if(!i||i===n){
      B(u,y+.385,z-.043,.051,.382,.29,ruby,'cloth')
      B(u,y+.166,z+.067,.054,.043,.093,lamp,'lamp')
    }
  }
}
function stalls(){
  B(0,.735,19.5,21.8,.26,18.68,0x782332,'cloth',0,Math.atan(slope))
  B(0,.01,29.68,21.8,.22,1.79,0x892739,'cloth')
  // All four aisles use a continuous carpet plane across the raked stalls.
  for(const k of both)for(const x of [4.69,6.025,9.24]){
    B(k*x,.875,19.5,.038,.018,18.658,brass,'cloth',0,Math.atan(slope))
  }
  for(let row=0;row<20;row++){
    const z=28-row*.9,y=stall(z)
    bank(0,y,z,row>2&&row%2===0?17:16,row)
    if(row>=2)for(const k of both)bank(k*7.61,y,z,5,row)
  }
}
function circle(){
  for(let i=0;i<5;i++){
    const y=4.98+i*.32,z=11.5-i*.96
    B(0,(y+4.36)/2,z,21.8,y-4.36,.967,oak,'wood')
    if(i<4)bank(0,y,z,17,i)
    for(const k of both)bank(k*7.61,y,z,min(3+i,5),i)
  }
  B(0,5.199,6.53,21.8,2.14,1.43,walnut,'wood')
  B(0,4.244,8.941,21.8,.239,6.232,cream)
  B(0,5.057,12.19,21.8,1.792,.34,oak,'wood')
  for(let i=-7;i<=7;i++){
    B(i*1.435,5.1,12.392,1.345,1.154,.074,walnut,'wood')
    B(i*1.435,5.1,12.431,1.231,1.041,.033,0x975d41,'wood')
    if(i%2!==0){
      B(i*1.435,4.308,12.512,.174,.206,.443,black,'metal')
      C(i*1.435,4.15,12.756,.304,.47,.304,black,'metal',0,1.74)
      disc(i*1.435,4.11,13.003,.198,.014,lamp,'lamp')
    }
  }
  for(const y of [4.32,5.864])B(0,y,12.391,21.8,.118,.18,brass,'metal')
  B(0,6.006,12.19,21.8,.108,.418,ruby,'cloth')
  B(0,9.4,5.88,21.8,6.29,.18,cream)
  for(const k of both){
    B(k*5.44,7.435,5.993,1.91,2.35,.14,walnut,'wood')
    sign(k*5.44,8.815,6.08,1.12,.25,'EXIT',green,white,PI)
  }
}
function barrel(){
  // The soffit and five principal bays all use the same elliptical section.
  for(let i=0;i<24;i++){
    const a=i*PI/24,b=(i+1)*PI/24,dx=10.99*(cos(b)-cos(a)),dy=3.95*(sin(b)-sin(a))
    B(10.99*cos(a)+dx*.5,8.36+3.95*sin(a)+dy*.5,20.035,hypot(dx,dy)+.03,.16,28.62,ivory,'plain',0,0,atan2(dy,dx))
  }
  for(let i=0;i<=5;i++){
    const z=5.84+i*5.68
    arch(0,8.36,z,10.87,3.805,.21,.36,red,24)
    arch(0,8.36,z,10.77,3.687,.098,.204,brass,24)
    if(i===5)break
    for(const j of [1,2,3])arch(0,8.36,z+1.42*j,10.91,3.833,.056,.064,0xc49f76,24)
    for(const k of [-1,0,1]){
      const x=k*1.245
      B(x,11.96,z+2.84,1.27,.235,3.504,bronze,'metal')
      B(x,11.81,z+2.84,1.11,.101,3.32,lamp,'lamp')
      for(const l of both)B(x,11.75,z+2.84+l*.847,1.156,.022,.04,bronze)
    }
    for(const k of both){
      B(k*6.8,11.03,z+2.84,1.02,.155,1.47,bronze,'metal',0,0,-k*.28)
      B(k*6.78,10.95,z+2.84,.88,.128,1.28,lamp,'lamp',0,0,-k*.28)
      T(k*10.863,0,z+2.84,-k*H)
      B(0,4.186,.116,5.695,8.702,.231,cream)
      const foot=stall(z+2.84)
      B(0,foot+.618,-.076,5.68,1.658,.14,oak,'wood')
      for(let j=-3;j<=3;j++)B(j*.789,foot+.784,-.152,.711,1.11,.041,0x723f2a,'wood')
      B(0,foot+1.468,-.115,5.68,.081,.24,walnut,'wood')
      flutes(-2.84,4.18+foot/2,-.167,.563,8.34-foot,0x955734)
      const spring=5.435
      for(let j=-11;j<=11;j++){
        const x=j*.137,top=spring+sqrt(2.561-x*x)
        C(x,(top+foot+1.51)/2,-.039,.19,top-foot-1.51,.149,j%2?red:scarlet,'cloth')
      }
      arch(0,spring,-.113,1.628,1.622,.125,.205,brass)
      arch(0,spring,-.081,1.77,1.769,.113,.145,ivory)
      for(const l of both){
        B(l*1.628,(spring+foot+1.5)/2,-.113,.122,spring-foot-1.5,.205,brass,'metal')
        B(l*1.77,(spring+foot+1.5)/2,-.081,.113,spring-foot-1.5,.145,ivory)
      }
      disc(0,7.863,-.08,.865,.163,ruby)
      E(0,7.863,-.149,.74,.74,.222,brass,'metal')
      for(let j=-2;j<=2;j++)B(0,7.863+j*.089,-.26,.531-abs(j)*.04,.025,.039,walnut)
      P()
    }
  }
}
function lobby(){
  B(0,1.514,5.1,21.8,.212,10.2,0x673144,'cloth')
  B(0,4.529,2.93,21.8,.185,5.86,ivory)
  B(0,3.036,-.076,21.8,3.126,.145,cream)
  for(const k of both){
    B(k*10.952,3,2.9,.132,3.136,5.8,cream)
    B(k*7.33,3.04,5.8,7.14,2.95,.22,ivory)
    B(k*2.23,3.04,5.8,1.34,2.95,.22,walnut,'wood')
    for(const x of [1.57,2.89,3.77])B(k*x,2.826,5.8,.082,2.415,.295,brass,'metal')
    B(k*7.9,2.093,3,5.05,.946,1.01,oak,'wood')
    B(k*7.9,2.614,3,5.1,.096,1.08,black)
    for(let i=0;i<6;i++){
      const x=k*(5.792+.84*i)
      B(x,2.119,2.481,.779,.746,.052,walnut,'wood')
      B(x,2.115,2.434,.697,.641,.063,ruby,'cloth')
    }
    // Front and reverse. Both the hall and the street must be legible.
    B(k*.576,2.777,.052,1.134,2.31,.097,walnut,'wood')
    B(k*.576,3.232,.112,.945,1.141,.046,0x476272,'darkglass')
    B(k*.576,2.651,.206,.995,.043,.033,brass,'metal')
    sign(k*3.328,4.17,5.628,.928,.237,'STALLS')
    sign(k*3.328,4.011,5.952,.728,.204,'EXIT',green,white,PI)
    for(const x of [1.3,4.62,7.84]){
      B(k*x,4.368,2.79,1.17,.098,.37,brass)
      B(k*x,4.291,2.79,1.08,.084,.32,white,'lamp')
    }
    for(let j=0;j<3;j++){
      const x=k*(4.99+j*1.447)
      B(x,3.107,5.63,1.145,1.631,.076,black)
      B(x,3.107,5.587,1.064,1.565,.025,j===1?0x184051:ruby)
      disc(x,3.248,5.558,.716,.025,j===1?gold:cream)
      for(let i=-2;i<=2;i++)B(x+i*.15,3.04,5.526,.138,.535+sin(i*2)*.2,.03,black)
      sign(x,2.66,5.519,.997,.186,['LATE BUS','AT THE BUTTS','TONIGHT'][j],black,white)
    }
  }
  B(0,4.23,5.8,7.8,.556,.242,walnut,'wood')
  sign(0,4.217,5.64,2.84,.341,'THE ALBANY THEATRE')
  sign(0,4.098,5.956,1.533,.228,'WAY OUT',green,white,PI)
  sign(0,4.124,.208,1.533,.271,'EXIT',green,white,PI)
  // Tickets and a stack of folded programmes on the temporary café counter.
  sign(5.938,2.367,2.382,.974,.224,'BOX OFFICE')
  B(6.128,2.721,2.739,.503,.125,.282,white)
  for(let i=0;i<8;i++)B(6.128,2.67+.016*i,2.738,.514,.004,.289,wine)
  B(6.835,2.688,2.851,.348,.054,.274,black)
  B(6.835,2.832,2.93,.081,.33,.074,black)
  B(6.835,2.983,2.93,.47,.273,.046,black,'metal',0,-.172)
  B(6.835,2.983,2.903,.435,.239,.01,0x236572,'lamp',0,-.172)
  sign(-6.24,2.361,2.382,1.389,.241,'CAFÉ BAR')
  for(let j=0;j<8;j++){
    const x=-5.68-j*.164
    C(x,2.809,2.769,.119,.298,.119,ivory)
    for(let i=0;i<4;i++)C(x,2.834+i*.039,2.769,.125,.015,.125,white)
  }
  B(-7.769,2.956,3,.89,.577,.614,0x454452,'metal')
  for(const k of both){
    C(-7.769+k*.211,3.372,3,.237,.279,.238,black,'darkglass')
    C(-7.769+k*.211,3.54,3,.256,.039,.259,black)
  }
}
function stage(){
  B(0,.703,37.023,10.16,1.174,13.046,0x645048,'wood')
  B(0,.626,30.48,10.16,1.02,.052,walnut,'wood')
  for(let j=-6;j<=6;j++){
    B(j*.77,.633,30.435,.713,.779,.053,oak,'wood')
    B(j*.77,.633,30.4,.623,.677,.027,0x653b29,'wood')
  }
  B(0,1.212,30.491,10.168,.076,.109,brass,'metal')
  B(0,1.291,37.15,10.18,.009,12.769,0x3d3435,'wood')
  B(0,8.812,35.226,21.8,5.46,1.85,ivory)
  B(0,11.962,35.226,21.8,1.161,1.85,ivory)
  B(0,6.168,34.127,10.386,.16,.388,brass,'metal')
  B(0,6.407,34.088,11.201,.293,.436,red)
  B(0,6.618,34.039,11.433,.115,.489,brass,'metal')
  for(let i=-7;i<=7;i++)B(i*.692,6.408,33.849,.343,.1,.047,gold,'metal')
  for(const k of both){
    B(k*8.91,1.894,32.4,3.98,3.6,3.8,oak,'wood')
    B(k*8.91,6.187,32.4,3.98,5.179,3.8,cream)
    B(k*7.989,3.964,35.226,5.978,7.928,1.85,ivory)
    flutes(k*5.626,3.966,34.137,1.212,5.36,bronze)
    B(k*6.601,3.713,34.133,.721,4.865,.28,red)
    B(k*6.002,.696,33.5,1.854,1.187,1.83,0x433638,'wood')
    for(let i=0;i<7;i++){
      const h=1.17*(i+1)/7
      B(6*k,.12+h*.5,30.65+i*.3,1.84,h,.3,0x7b3d36,'wood')
      B(6*k,.111+h,30.504+i*.3,1.84,.021,.041,ivory)
    }
    for(let i=0;i<=3;i++)C(5.077*k,1.056+i*.328,30.592+i*.579,.051,1.017,.051,brass,'metal')
    C(5.077*k,2.037,31.452,.068,2.21,.068,brass,'metal',0,1.053)
    B(8.908*k,1.364,30.469,1.94,2.488,.094,walnut,'wood')
    for(const l of both){
      B(8.908*k+l*.471,1.354,30.407,.894,2.389,.06,0x633123,'wood')
      B(8.908*k+l*.471,1.223,30.354,.819,.071,.054,brass,'metal')
    }
    sign(k*8.908,2.991,30.395,1.422,.334,'FIRE EXIT',green,white)
    flutes(k*8.913,6.076,30.443,1.549,4.555,0xcd8f53)
    for(let j=0;j<8;j++){
      const x=k*(3.886+j*.176)
      C(x,3.81,35.92,.301,5.216,.395,j%2?scarlet:red,'cloth')
      C(x,3.088,35.693,.15,.082,.047,brass,'metal')
    }
    B(k*4.956,3.521,39.73,.21,7.039,7.707,black,'cloth')
  }
  for(let i=-24;i<=24;i++)C(i*.199,5.935+.102*cos(i*.545),35.805,.292,.784,.385,i%2?scarlet:red,'cloth')
  B(2.22,1.301,32.224,.224,.005,.327,ivory)
  for(let n=0;n<7;n++)B(2.22,1.306,32.154+n*.026,n===0?.061:.158,.003,.005,black)
  B(0,6.395,43.456,20.774,12.791,.083,black)
  B(0,12.368,39.867,11.5,.147,7.733,black)
  for(let i=0;i<30;i++)C(0,11.62,35.962+i*.25,.064,10.203,.064,black,'metal',0,0,H)
  for(const k of both){
    for(const z of [37,39.95,42]){
      B(k*3.764,9.22,z,.019,4.87,.019,walnut)
      C(0,6.83,z,.05,9.548,.05,black,'metal',0,0,H)
    }
    B(2.22+.115*k,1.312,32.224,.048,.005,.242,0xf6c63e)
  }
}
function desk(){
  B(0,2.063,9.55,2.42,.883,.74,0x372d38,'wood')
  B(0,2.534,9.55,2.425,.076,.746,black,'metal')
  B(0,2.649,9.536,1.294,.135,.59,0x42414d,'metal',0,-.169)
  for(let i=-7;i<=7;i++){
    B(i*.078,2.726,9.536,.028,.019,.29,black,'metal',0,-.169)
  }
  for(let i=0;i<3;i++){
    const x=(1-i)*.308
    B(x,2.841,9.811,.217,.265,.122,black)
    sign(x,2.813,9.734,.114,.091,String(i+1),black,white)
  }
  B(.871,2.599,9.523,.326,.043,.437,ivory,'plain',.128)
  B(-.865,2.576,9.516,.285,.016,.369,white,'plain',-.074)
  sign(0,2.278,9.154,1.72,.231,'CUE DESK  •  F',black,gold)
}
function draw(){lobby();stalls();barrel();circle();stage();desk()}
// A student matinee. Keep the spectators seated inside the three solid banks.
// Shifting heads and turning programmes are enough to sell the quiet bits.
const guests=[
  [1.28,7], [1.81,7], [-3.41,11],[-2.89,11],[-2.37,11],[2.63,4],
  [-7.61,5],[-7.08,5],[7.61,8],[8.136,8],[3.68,14],[-1.58,16],
  [-1.056,16],[2.891,17],[8.136,15],[8.662,15],[-7.61,13]
]
const coats=[0x43475d,0x8c6b35,0x217874,0x7c4546,0x456471,0x4d304c,0x695343]
const hair=[0x321f1b,0x653723,0xd5a370,0x271d1f,0x462820]
const skins=[0xc98361,0xdfa47a,0x80442a,0xf1b78a]
function audience(t){
  for(const k of both)cast.person({x:6.375*k,y:1.62,z:4.127,yaw:.06*sin(t*.86+k),seed:143+k,staff:true,social:true,rest:1},0)
  const U=G.purl
  for(let i=0;i<guests.length;i++){
    const [x,j]=guests[i],z=28-j*.9,coat=coats[i%coats.length],skin=skins[i%skins.length],locks=hair[(3*i)%5]
    const sway=sin(t*.724+i*3.01)
    T(x,stall(z),z+.023,PI)
    U(0,.707,0,.412,.555,.303,coat,'wool')
    U(0,.945,0,.132,.214,.125,skin,'skin')
    T(.021*sway,1.075+.009*sway,-.044,.158*sin(.947*t+i)+.52*max(0,sin(t*.344+i*2)-.57),.109*sway)
    G.face(0,0,0,1,1,1,skin,'skin')
    G.fringe(0,.013,0,1,1,1,locks,'wool')
    U(0,.019,.081,.209,.243,i%2?.106:.151,locks,'wool')
    if(i%3===0)U(0,-.073,.094,.219,.328,.166,locks,'wool')
    if(i%5===0)G.woolHat(0,0,0,1.06,1.09,1,brass,'wool')
    for(const k of both)U(k*.036,.003,-.101,.019,.015,.012,black)
    P()
    for(const k of both){
      U(.174*k,.719,-.063,.13,.336,.145,coat,'wool',0,.334)
      U(.152*k,.611,-.182,.115,.209,.12,coat,'wool',0,1.517)
      U(.127*k,.631,-.272,.062,.074,.125,skin,'skin')
      U(.091*k,.516,-.154,.184,.172,.419,black,'cloth')
      U(.09*k,.28,-.304,.165,.489,.161,black,'cloth')
    }
    if(i%4===1)B(0,.701,-.282,.284,.219,.011,ivory,'plain',0,-.47+.22*sway)
    P()
  }
}
function skyline(y){
  // Scenic cut-out on the fly bar, painted chipboard windows and a skyline
  // of two church spires and a clock. A terraced street for the night bus.
  T(0,y,40.036)
  B(0,1.031,0,9.266,2.01,.084,0x19273c)
  for(let i=-8;i<=8;i++){
    const h=.91+.298*cos(i*.981)+.114*sin(i*2)
    B(i*.526,h*.5,-.086,.513,h,.117,i%2?0x914337:0x7b3634)
    G.roof(i*.526,h+.124,-.097,.554,.298,.181,0x363145)
    for(let j=0;j<3;j++)for(let k=0;k<2;k++){
      const warm=(i+j+k)%3===0
      B(i*.526+(j-1)*.159,h-.173-k*.248,-.15,.092,.136,.014,warm?lamp:0x364a70,warm?'lamp':'plain')
    }
  }
  for(const k of both){
    const x=-.473+k*.585
    B(x,2.105,0,.426,.966,.087,0x19273c)
    G.roof(x,3.043,0,.46,1.121,.078,0x19273c)
    for(const j of both)B(x+j*.089,2.312,-.064,.068,.267,.029,brass)
  }
  disc(-1.058,1.846,-.06,.341,.041,lamp,'lamp')
  B(-1.058,1.904,-.094,.015,.133,.015,black)
  B(-1.012,1.846,-.094,.111,.015,.015,black)
  P()
}
function bus(x){
  T(x,1.354,37.895)
  B(0,.614,0,2.64,.984,.613,0x317d8e)
  B(0,.519,-.326,2.655,.059,.038,gold)
  for(let i=-3;i<=3;i++)B(i*.371,.813,-.323,.315,.353,.042,0xffd79a,'lamp')
  for(const k of both){
    disc(k*.921,.166,-.335,.337,.125,black)
    disc(k*.921,.166,-.407,.158,.032,cream,'metal')
    B(-1.346,.343,k*.218,.046,.095,.104,white,'lamp')
    B(1.346,.343,k*.218,.046,.095,.104,red,'lamp')
  }
  sign(0,.329,-.352,.864,.194,'NIGHT',0x245461,white)
  P()
}
const cues=['Fly in the city','Moon up','Send the bus']
const standby=[2.4,6,9.6],windowSize=1.18
const atDesk=q=>hypot(q.x,q.z-9.55)<2.65
let run=null
function elapsed(S){return (S.time-run.start)*run.rate}
function start(rate){
  const S=game
  if(S.room!==room||!atDesk(rooms.local(room,S.p)))return
  run={start:S.time,rate,index:0,score:0,marks:[],showing:-1}
  S.yaw=room.yaw+PI
  S.pitch=S.first?.021:-.151
  S.say('Stand by  ·  1  Fly in the city  ·  Wait for GO',2.4/rate)
}
function call(S,n){
  const r=run
  if(!r||r.done||S.room!==room||S.panel||S.menu||S.photo||S.episode||!atDesk(rooms.local(room,S.p)))return
  const t=elapsed(S),i=r.index
  if(i>=3||t<standby[i]-1.75)return
  const late=t>=standby[i]+windowSize
  const hit=n===i+1&&t>=standby[i]&&!late
  r.marks[i]=t;r.index++
  if(hit)r.score++
  const why=late?'Late':t<standby[i]?'Early':'Wrong key'
  S.say(hit?'Good cue  ·  '+cues[i]:why+'  ·  The wings cover '+cues[i].toLowerCase(),1.43/r.rate)
  S.audio?.pulse(2348,330,.067,.22,'noise')
  if(i===0){
    S.audio?.pulse(629,240,1.532,.226,'noise',.07,-.21,.18,.83)
    S.audio?.pulse(251,36,.158,.131,'sine',1.5)
  }else if(i===1){
    S.audio?.pulse(872,721,.093,.122,'triangle',.05)
    S.audio?.pulse(126,116,.441,.069,'sine',.114)
  }else{
    S.audio?.pulse(165,69,1.53,.162,'triangle',.13,-.583,.35)
    S.audio?.pulse(967,250,1.97,.184,'noise',.22,.313,.59)
    S.audio?.pulse(2541,841,.313,.074,'noise',1.84,.51)
  }
}
if(typeof document!=='undefined')document.addEventListener('keydown',e=>{
  if(!run||run.done||e.repeat||e.metaKey||e.altKey||e.ctrlKey||e.target?.tagName==='INPUT')return
  if(/^(Digit|Numpad)[1-3]$/.test(e.code))call(game,+e.code.slice(-1))
})
function walkDeck(S,q){
  S.nearDoor=hypot(q.x,q.z)<2.65?S.gate:null
  if(!atDesk(q)){
    if(run&&!run.done)S.say('The crew hold the scene. F at the desk to restart.')
    run=null
  }
  if(run&&!run.done){
    const t=elapsed(S),i=run.index,d=t-standby[i]
    if(i<3){
      if(d>=windowSize)call(S,0)
      else if(d>=0&&run.showing!==i+3){
        run.showing=i+3
        S.say('GO   [ '+(i+1)+' ]   '+cues[i],windowSize/run.rate)
        S.audio?.pulse(1724,1173,.101,.154,'sine')
      }else if(d>=-1.75&&d<0&&run.showing!==i){
        run.showing=i
        S.say('Stand by  ·  '+(i+1)+'  '+cues[i]+'  ·  Wait for GO',1.75/run.rate)
      }
    }else if(t>=13.2){
      run.done=true
      S.jobs.flyloft=max(S.jobs.flyloft||0,run.score)
      S.save?.()
      S.say(run.score===3?'3 / 3  ·  A bus on time! Curtain call. F for the notes.':
        run.score+' / 3  ·  F for another run. Best '+S.jobs.flyloft+' / 3.',6)
      for(let i=0;i<run.score*4;i++)S.audio?.pulse(880+i*48,40,.143,.142,'noise',i*.081,sin(i)*.57)
    }
  }
  return q.z<-.025
}
function scene(t){
  const u=run?(t-run.start)*run.rate:0
  const age=i=>run?max(0,u-(run.marks[i]??Infinity)):99
  for(let i=-7;i<=7;i++){
    const z=.079*sin(i*2.35)+.063*(2*sat(age(1-Math.round(i/5))/.32)-1)
    B(i*.078,2.761+z*.168,9.536+z,.051,.043,.068,i%2?red:ivory)
  }
  const dusk=age(1)>0
  const down=sat(age(0)/1.56),position=sat(age(2)/2.07)
  B(0,3.96,42.146,10.412,5.876,.078,dusk?0x354886:0xe28f6a)
  if(dusk)for(let i=0;i<39;i++)B(3.897*sin(i*1.781),4.967+1.201*cos(i*.763),41.97,.04,.04,.065,white,'lamp')
  disc(1.937,5.775-.792*sat(age(1)/1.033),41.851,1.389,.076,dusk?white:0xffcc51,'lamp')
  const flown=1.34+5.705*(1-down*down*(3-2*down))
  skyline(flown)
  for(const k of both){
    const rope=11.62-flown-2.03
    B(k*3.621,11.62-rope*.5,40.036,.016,rope,.026,black,'metal')
  }
  bus(6.45-7.62*position*(2-position))
  B(-2.526,2.048,37.09,.042,1.431,.042,0x909eae,'metal')
  sign(-2.526,2.719,37.05,.517,.252,'STOP',red,white)
  const i=run?.index??-1,go=i>=0&&u>=standby[i]&&u<standby[i]+windowSize
  for(const k of both){
    disc(5.623*k,5.613,33.805,.403,.106,black)
    disc(5.623*k,5.613,33.739,.315,.049,go?0x56ffac:lamp,'lamp')
  }
  for(let j=0;j<3;j++)B((1-j)*.308,2.917,9.747,.147,.052,.023,i===j?(go?0x6affa7:scarlet):lamp,'lamp')
}
function lighting(){
  if(!run||run.done)return room.lamps
  return room.lamps.map(([x,y,z,w],i)=>[x,y,z,i<2?w:i<9?w*.24:run.marks[1]!=null?-w*1.82:w])
}
const operator={
  x:0,z:9.55,title:'The missing cue',radius:2.65,
  get visibleRadius(){return run&&!run.done?0:9.1},
  get text(){
    if(run&&!run.done)return 'The company holds. Resume or take it again from the first cue.'
    const best=window.game?.jobs?.flyloft??0
    const page=window.game?.finds?.includes(room.name+'/The last page')
    if(best===3&&page)
      return 'The company pin the torn page back in the book. “Thanks for waiting.” The operator is finally here. The real bus arrived half an hour after the cardboard one.</p><p>Best run  ·  3 / 3. Ready to call it again?'

    return (page?'The company recognise the last page. “Thought we’d lost that. Now let’s try the whole thing.”':best===3?'A note in blue biro. “We got home. You can keep the moon.” The company have signed the back.':
      '“Our operator’s on the actual bus. It’s stuck behind another bus.” The company hand you a script with the last page torn off.')+
      '</p><p>Stand by for each call. When <b>GO</b> appears, press its number. <b>1</b> flies in Coventry, <b>2</b> brings up the moon, <b>3</b> sends in the bus. One try per cue. The crew cover any slips.</p><p>Best run  ·  '+best+' / 3'
  },
  get actions(){
    return run&&!run.done?[['Resume'],['Back to the top',()=>start(1)],['Stop rehearsal',()=>{run=null}]]:
      [['Call the cues',()=>start(1)],['Rehearse at half speed',()=>start(.5)],['Leave the desk']]
  }
}
const room=rooms.add({
  name:'The Albany Theatre',...atlas.albany.door,aliases:['Butts','The Albany','Albany Road','Fly loft'],
  w:21.8,d:43.6,sound:'hall',blocks,floor:deck,draw,walkDeck,lighting,
  lights:[[-4,3.7,2,1.4],[4,3.7,2,1.4],[0,3.6,8.97,1.03],
    [-6,5.8,16,2.08],[6,5.8,16,2.08],[-7,6.3,24,2.48],[7,6.3,24,2.48],
    [0,9.3,16,1.99],[0,9.3,28,1.99],[-4,5.21,31.7,1.92],[4,5.21,31.7,1.92],[0,5.3,37,2.47]],
  zones:[{name:'Café & box office',contains:q=>q.z<5.8},{name:'Forestage',contains:q=>q.z>30.5}],
  spots:[operator,
    {x:6.127,z:2.644,title:'A ticket with no price',text:'One seat, row A. The usher has crossed it out. “You’re needed on the cue desk. Through the middle doors, by the back row. You’ve done lights before, haven’t you?”'},
    {x:-6.19,z:2.644,title:'Half-time oranges',text:'The café bar has twelve carefully labelled mugs and one marked <i>VISITING COMPANY</i>. Someone has drawn a tiny hammer next to it.'},
    {x:2.22,z:32.224,title:'The last page',text:'Two strips of yellow spike tape hold down a torn page. “Cue 3. Bus arrives. Nobody gets on. Nobody wants to be the first to say goodbye.” In pencil, underneath, “Give them a minute.”'}
  ],
  animate(t){scene(t);audience(t)},
  directions(q){return q.z<5.8?'Through the central doors to the cue desk':'The cue desk and green way out are behind the back row'},
  flyloft:{call,get active(){return !!run&&!run.done}}
})
})()
