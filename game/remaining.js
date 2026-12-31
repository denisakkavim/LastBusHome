// Two neighbours on the walk up from Kirby Corner Road. See WESTWOOD.md.
// Uses the same master scale and axis as the campus survey.
;(()=>{
'use strict'
const A=atlas,{p,inv,lot,path,pin}=A.fit
const {cos,sin,PI,max,min,round,abs}=Math
const {push:T,pop:P,box:B,ball:E,cyl:C,sign:L,shadow:S}=G
const H=PI/2,R=.474,c=cos(R),s=sin(R)
const previous=window.building
const entrance=(b,d=1.9)=>inv(b.x+sin(b.yaw)*(b.d/2+d),b.z-cos(b.yaw)*(b.d/2+d))
function build(name,site,w,d,h,yaw,role){
  const b=lot('westwood',name,...site,w,d,h,yaw)
  b.west=role
  return b
}
// The initial pass represented each group with one box. Keep their
// positions documented so a later survey cannot silently duplicate them.
const old=(x,z)=>{const [a,b]=p(x,z);return A.buildings.find(o=>Math.hypot(a-o.x,b-o.z)<.02)}
const oldArden=old(583,394),oldHouse=old(632,387)
if(oldArden?.type!=='halls'||oldHouse?.name!=='Westwood House')throw Error('Recheck Westwood site')
A.buildings=A.buildings.filter(b=>b!==oldArden&&b!==oldHouse)
// The conference centre has a through range between staggered bedroom wings.
// This local coordinate frame follows the kink at the front car park.
const [x0,z0]=p(582.656,391.04)
const at=(u,v)=>inv(x0+c*u+s*v,z0-s*u+c*v)
const ar=(role,u,v,w,d,theta=H-R,h=9.28)=>build(role==='porch'?'Arden':'',at(u,v),w,d,h,theta,role)
ar('dining',-14,14,20,14)
ar('dining',-14,26.85,5.70,17.8,H-R,8.98)
ar('dining',-13.7,34.775,10.15,7.6,H-R,8.85)
ar('stairs',-23.3,10.3,8.8,4.6,H-R,8.96)
ar('stairs',-15.9,-2.125,12.25,6.44,H-R,9.59)
ar('link',-8.8725,-.1,7.615,8.2,-R,9.08)
const arden=ar('porch',4.945,1.044,20.02,10.232,PI-R,9.62)
ar('lodge',8.52,-19.302,30.46,9.88,H-R,9.42)
ar('rooms',23.565,2.38,17.22,7.4,-R,9.84)
const ardenPoint=entrance(arden)
pin('Arden',...ardenPoint,arden.yaw+PI)
// Separate offices and teaching wing, with a dogleg on the south elevation.
const house=build('Westwood House',[635,377.8],37.8,10.7,9.4,.186,'house')
const emb=build('Engineering Management Building',[635,393.1],29.4,16.05,11.85,PI+.186,'emb')
// Align the inside corner of the bend and the short glass stair tower
// with the two straight ranges. Each footprint ends at the party wall.
const yaw=.186,theta=yaw+.48
const across=emb.w/2+(14.1*cos(theta)+13.7*sin(theta))/2
const shift=(u,v)=>inv(emb.x+cos(yaw)*u-sin(yaw)*v,emb.z+sin(yaw)*u+cos(yaw)*v)
build('',shift(-across,4.76),14.1,13.7,11.87,PI-.48,'bend')
const gap=(emb.z-house.z)*cos(yaw)-(house.d+emb.d)/2
build('',shift(-2.6,-(emb.d+gap)/2),9.7,gap,7.75,yaw,'glazing')
const embPoint=entrance(emb)
pin(emb.name,...embPoint,emb.yaw+PI)
// Keep clear of the north bedroom wing on the walk to the tennis courts.
const route=A.roads.find(r=>r.name==='Westwood Path'&&r.points.length>4)
route.points.splice(4,1,p(566,369),p(575.6,360.75),p(588,365),p(601,370),p(611,369))
path('Arden',[at(30,14),at(34,7),at(36,-6),[611,369]],3.1)
path('Arden',[at(30,14),at(16,14),at(4.945,14),ardenPoint],3.6)
path('Arden',[at(30,14),[612,407],[630,406]],3.2)
path('Engineering Management',[[648,418],[641,408],[630,406],embPoint],3.7)
path('Westwood House steps',[[620,361],[632,369],entrance(house)],3.2)
pin(house.name,...entrance(house),house.yaw+PI)
A.westwood={arden,emb,house}
const {northGrounds}=A
A.northGrounds=()=>{
  northGrounds?.()
  const block=(b,u,v,w,d)=>{
    const {x,z}=rooms.worldPoint(b,u,v)
    world.addBlock(x,z,w,d,b.yaw)
  }
  const f=-arden.d/2
  for(const i of [-1,1]){
    block(arden,1.77*i,f-2.84,.157,.157)
    block(arden,2.12*i,f-.5,.25,1.17)
    block(emb,i*3.34,-emb.d/2-2.12,.234,.234)
  }
  for(const [u,v,w,d] of [[-3.09,-2.09,.89,.89],[-7.61,-2.13,1.45,1.16],[5.7,-2.27,.42,.42]])block(arden,u,f+v,w,d)
  block(arden,-6.36,f-.64,7.46,1.36)
  block(arden,8.68,f-2.36,.126,.126)
  for(const side of [-1,1]){
    block(emb,side*7.3,-emb.d/2-1.14,5.32,2.57)
    block(emb,side*2.4,-emb.d/2-3.54,.156,.156)
  }
}
// A three-storey 1980s conference centre. The entrance canopy, the transoms
// propped open on autumn afternoons and the acer come from a 2015 guide.
const stone=0xddd4be,frame=0xeeeae0,tile=0x594537,gutter=0x372f2e,bronze=0x5f564a
const blue=0x006786,black=0x192129,steel=0x899398,gold=0xeac67b,leaf=0xa12422
const sides=[-1,1]
function line(x,y,a,b,z,r,col,d=.04,material='metal'){
  B((x+a)*.5,(y+b)*.5,z,Math.hypot(a-x,b-y)+r*.16,r,d,col,material,0,0,Math.atan2(b-y,a-x))
}
function beam(x,y,z,X,Y,Z,w,col){
  C((x+X)*.5,(y+Y)*.5,(z+Z)*.5,w,Math.hypot(X-x,Y-y,Z-z),w,col,'bark',
    Math.atan2(x-X,Z-z),Math.atan2(Math.hypot(x-X,z-Z),Y-y))
}
function hipped(w,d,h,y){
  if(w<d){T(0,0,0,H);hipped(d,w,h,y);P();return}
  const X=w*.5+.26,Z=d*.5+.26,F=max(.05,X-Z*.79)
  const v=[[-X,y,-Z],[-X,y,Z],[X,y,Z],[X,y,-Z],[-F,y+h,0],[F,y+h,0]]
  for(const [i,j,k] of [[0,1,4],[1,2,4],[4,2,5],[2,3,5],[3,0,5],[5,0,4]])G.tri(v[i],v[j],v[k],tile,'slate')
  B(0,y+h,0,F*2+.09,.14,.164,0x685145,'slate')
}
function windows(b,lod){
  const office=['emb','bend','house'].includes(b.west)
  const col=office?0x75604b:b.west==='porch'?0x936449:0x9c7252
  const {w,d,h}=b,high=b.west==='emb'||b.west==='bend',rows=high?4:3,random=G.rand(b.seed+250)
  B(0,h*.5-.07,0,w,h+.14,d,col,'brick')
  B(0,.24,0,w+.045,.53,d+.045,0x594737,'brick')
  B(0,h+.01,0,w+.42,.16,d+.42,stone)
  B(0,h+.121,0,w+.48,.09,d+.48,gutter,'metal')
  hipped(w,d,min(1.94,min(w,d)*.22),h+.14)
  if(lod===0)S(0,.134,0,w+2.35,d+2.1)
  for(let face=0;face<4;face++){
    const len=face%2?d:w,J=-(face%2?w:d)/2
    const count=max(1,round(len/(office?2.38:2.98))),step=len/count
    const approach=!face&&['emb','porch','house'].includes(b.west)
    T(0,0,0,H*face);T(0,0,J)
    for(let i=0;i<count;i++){
      const u=(i+.5)*step-len/2
      // At the joints two ranges share masonry. Check projecting lights
      // against the adjacent block instead of tiling windows into a wall.
      const r=b.yaw+face*H,X=b.x+cos(r)*u-sin(r)*(J-.18),Z=b.z+sin(r)*u+cos(r)*(J-.18)
      if(siblings.some(k=>{
        if(k===b)return false
        const x=X-k.x,z=Z-k.z
        return abs(x*k.cx+z*k.sx)<k.w/2+.2&&abs(z*k.cx-x*k.sx)<k.d/2+.2
      }))continue
      if(approach&&b.west==='porch'&&u< -2.15)continue
      if(approach&&b.west==='emb'&&abs(u)<4.54)continue
      const wid=min(step-.51,office?1.94:1.19),wh=office?1.54:1.62
      for(let j=0;j<rows;j++){
        const y=(j+.56)*h/rows
        if(approach&&!j&&abs(u)<(b.west==='porch'?2.58:2.15))continue
        const opened=random()<.21&&j>=1,lit=random()<.28
        B(u,y,-.043,wid+.137,wh+.126,.121,office?bronze:frame)
        B(u,y,-.118,wid,wh,.039,lit?0xe5b970:0x6a838a,lit?'sash':'glass')
        if(lod>1)continue
        B(u,y+.49,-.157,wid+.03,.064,.067,office?bronze:frame)
        B(u,y-wh/2-.091,-.108,wid+.36,.08,.273,stone,'stone')
        if(office||i%3===0)B(u+.12,y,-.156,.05,wh,.056,office?bronze:frame)
        if(opened&&!office&&!lod){
          B(u,y+.653,-.227,wid+.08,.342,.056,frame,'metal',0,-.47)
          B(u,y+.647,-.256,wid-.04,.246,.051,0x789593,'glass',0,-.47)
        }
        if(!lod&&j===2&&i%2)B(u+.82,y+.53,-.04,.23,.14,.08,0x5b412f,'metal')
      }
    }
    if(lod<2&&len>7){
      const x=len*.5-.53
      C(x,h/2,-.121,.115,h-.083,.115,gutter,'metal')
      for(let i=1;i<rows;i++)B(x,i*2.86,-.126,.194,.094,.173,bronze,'metal')
    }
    P();P()
  }
}
// Metal stand-off lettering. A light bevel on each letter survives the
// oblique approach where a painted nameplate all but disappears.
function letters(){
  const glyphs=[
    [[0,0,.32,.8,.041],[.32,.8,.67,0,.092],[.12,.295,.53,.295,.038],[-.08,0,.12,0,.047],[.5,0,.77,0,.047]],
    [[.84,0,.84,.49,.072],[.84,.35,.98,.475,.054],[.98,.475,1.09,.462,.08],[.73,.47,.84,.49,.045],[.74,0,.96,0,.04]],
    [[1.55,0,1.55,.81,.085],[1.555,.79,1.44,.78,.041],[1.53,0,1.68,0,.048]],
    [[1.792,.269,2.171,.269,.036]],
    [[2.366,0,2.366,.49,.083],[2.265,.47,2.366,.49,.047],[2.366,.359,2.493,.474,.048],[2.493,.474,2.624,.484,.056],[2.624,.484,2.704,.416,.066],[2.704,.416,2.704,0,.083],[2.259,0,2.466,0,.043],[2.61,0,2.809,0,.043]]
  ]
  for(const [n,x,from,to] of [[2,1.371,.72,2*PI-.72],[3,1.982,.08,2*PI-.56]]){
    for(let j=0;j<11;j++){
      const v=k=>[x+.187*cos(k),.25+.245*sin(k)]
      const a=from+(to-from)*j/11,b=from+(to-from)*(j+1)/11
      glyphs[n].push([...v(a),...v(b),.035+.054*abs(cos(a))])
    }
  }
  for(const g of glyphs)for(const [x,y,a,b,w] of g){
    line(-x+.018,y-.026,-a+.018,b-.026,.035,w,0x513d2c,.079)
    line(-x,y,-a,b,0,w,y>.285?0xf5e8bd:gold,.066)
  }
}
function maple(x,z){
  T(x,0,z)
  const random=G.rand(371)
  C(0,.655,0,.116,1.28,.116,0x604532,'bark')
  for(let n=0;n<19;n++){
    const a=n*2.397,r=1.294*random(),u=cos(a)*r,v=sin(a)*r,h=1.47+random()*1.06-r*.17
    beam(0,.697,0,u,h,v,.048,0x694637)
    E(u,h,v,.83,.61,.8,[0x9a1c24,leaf,0x7e1d24,0xc53d25][n%4],'leaf',a)
    for(let j=0;j<11;j++){
      const k=cos(j*5.42),l=sin(j*5.42)
      E(u+k*.36,h+random()*.6-.2,v+l*.33,.29,.119,.24,j%2?0xd55338:0xbf2720,'leaf',a+j,random()*.5)
      for(let g=0;g<2;g++)B(u+k*(.38+random()*.173),h+random()*.71-.31,v+l*(.38+random()*.161),.114,.028,.167,
        [0xf27d2e,0xd34420,0xa01d21,0xd44430,0xbc1c12][j%5],'leaf',a+j+g,.86*random(),random()-.53)
    }
  }
  S(0,.18,0,3.29,2.86)
  P()
}
function bay(x,z){
  T(x,.077,z,H)
  const butter=0xe6be52
  for(const j of sides)B(j*1.721,0,0,.079,.009,4.81,butter)
  B(0,.002,2.4,3.45,.009,.088,butter)
  for(let n=0;n<16;n++){
    const a=n*PI/8
    if(a>4.6&&a<6.1)continue
    B(-.23+.495*cos(a),.007,.21+.495*sin(a),.21,.012,.086,butter,'plain',a+H)
  }
  C(-.336,.01,-.77,.356,.011,.356,butter)
  B(-.275,.01,-.226,.105,.012,.78,butter,'plain',-.116)
  B(.031,.012,.087,.683,.012,.1,butter)
  B(.44,.012,.342,.093,.014,.66,butter,'plain',-.315)
  B(.646,.014,.63,.35,.011,.096,butter,'plain',-.237)
  P()
}
function porch(lod){
  const white=0xf1efe8
  const Z=-arden.d*.5
  T(0,0,Z)
  // The projecting stair wall catches the late light behind the letters.
  B(-6.36,4.68,-.656,7.46,9.35,1.342,0x8f5a43,'brick')
  B(-6.36,9.456,-.675,7.74,.193,1.743,stone)
  B(-6.36,9.611,-.725,7.85,.145,1.895,gutter)
  B(-6.36,9.784,-.547,7.871,.188,2.185,tile,'slate',0,-.37)
  C(-4.184,4.756,-1.447,.094,9.489,.094,gutter,'metal')
  for(const x of [-8.083,-5.307])for(let j=0;j<3;j++){
    const y=1.618+j*3.19
    B(x,y,-1.367,1.408,1.753,.136,frame)
    B(x,y,-1.469,1.273,1.642,.082,0x667a7e,j?'glass':'sash')
    B(x,y+.525,-1.576,1.303,.055,.07,frame)
    B(x+.283,y,-1.57,.061,1.653,.066,frame)
    B(x,y-.907,-1.474,1.628,.089,.278,stone)
  }
  B(0,.067,-.71,4.23,.12,2.84,0x985c45,'brick')
  B(0,1.48,-.242,4.44,2.997,.5,0x064b64,'metal')
  B(0,1.43,-.541,3.07,2.79,.15,frame)
  B(0,1.54,-.647,2.91,2.53,.095,0x255566,'darkglass')
  B(0,1.38,-.717,.085,2.63,.084,steel,'metal')
  B(0,2.419,-.718,2.966,.068,.104,steel,'metal')
  B(0,3.122,-1.46,3.86,.143,3.19,white)
  for(const i of sides){
    B(i*2.06,1.54,-.63,.331,3.08,1.25,0x006883,'metal')
    B(i*1.71,3.02,-1.63,.16,.19,3.41,white)
    C(i*1.77,1.544,-2.84,.157,3.088,.157,white,'metal')
    B(i*.899,3.422,-1.695,2.011,.141,3.455,0x7395a4,'glass',0,0,-i*.406)
    for(let j=0;j<=5;j++)B(i*.905,3.481,-.116-j*.673,2.106,.107,j===5?.205:.084,white,'metal',0,0,-i*.406)
    if(lod<2){
      B(i*.139,1.199,-.856,.052,.573,.054,frame,'metal')
      B(i*.706,1.469,-.714,1.27,.052,.028,white)
    }
  }
  B(0,3.908,-1.688,.174,.136,3.63,white,'metal')
  L(-3.33,2.82,-1.404,1.26,.27,'Reception    ›',white,blue)
  if(lod<2){
    T(-4.74,3.01,-1.588)
    letters()
    P()
    T(2.063,.991,-1.29,0,0,H)
    L(.45,0,0,1.44,.343,'Arden',blue,white)
    P()
  }
  if(lod===0){
    B(0,3.038,-1.625,.957,.035,.113,0xffd7a7,'lit')
    C(-3.09,.414,-2.09,.872,.86,.872,0x302e29,'metal')
    C(-3.09,.826,-2.09,.94,.109,.94,0x393831,'metal')
    E(-3.09,1.24,-2.09,.947,1.02,.947,0x495b32,'leaf')
    E(-3.09,1.78,-2.09,.668,.787,.668,0x354e2f,'leaf')
    B(-7.61,.239,-2.13,1.59,.55,1.217,0x684431,'brick')
    for(let i=0;i<25;i++)E(-7.61,.933,-2.18,.059,1.145,.156,i%3?0x657243:0x404d2d,'leaf',i*2.34,.31+i*.042)
    C(8.68,.499,-2.36,.126,.998,.126,black,'metal')
    C(8.68,.833,-2.36,.129,.169,.129,0xffdb9a,'lit')
    C(8.68,.995,-2.36,.142,.125,.142,black,'metal')
    for(let j=0;j<12;j++){
      const a=j*2.39,x=8.73+cos(a)*.523,z=-1.545+sin(a)*.687
      E(x,.622+sin(a)*.156,z,1.155,.986,1.133,j%3?0x47562b:0x6f7e38,'leaf')
    }
    maple(5.7,-2.27)
    C(5.7,.126,-2.27,1.17,.283,1.17,0x774937,'brick')
    const random=G.rand(34)
    for(let i=0;i<98;i++){
      const x=random()*15-7.5,z=-.96-random()*5.66
      B(x,.159+random()*.018,z,.119,.017,.062,i%4?0xb46a2e:leaf,'leaf',random()*PI,.177)
    }
  }
  B(-2.49,.012,-7.16,27.499,.088,7.58,0x434344,'road')
  B(.1,.046,-2.246,7.46,.152,4.922,0x985d44,'brick')
  B(-4.67,.039,-1.223,3.98,.117,2.472,0x89503b,'brick')
  B(7.04,.031,-1.79,8.304,.103,3.6,0x9c6046,'brick')
  if(lod<2){
    bay(5.352,-6.89)
    B(-11.7,.059,-10.884,8.11,.11,.129,0xb6ab9e,'stone')
    B(3.146,.059,-10.884,13.7,.11,.129,0xb6ab9e,'stone')
    B(-8.13,.047,-1.66,5.8,.096,3.617,0x9c6046,'brick')
  }
  P()
}
function management(b,lod){
  const Z=-b.d*.5,white=frame
  T(0,0,Z)
  // Teaching rooms behind a northern reception range and a glazed stair.
  B(0,.039,-1.72,8.004,.073,3.452,0x968578,'paving')
  for(const i of sides){
    B(i*7.3,.179,-1.14,5.32,.425,2.57,0x695541,'brick')
    B(i*7.3,.405,-1.14,5.43,.107,2.61,stone)
    B(i*7.3,.46,-1.14,5.14,.064,2.328,0x473425,'bark')
    C(i*2.4,.597,-3.54,.156,1.185,.156,black,'metal')
    C(i*2.4,.99,-3.54,.167,.186,.167,0xffd99d,'lit')
    if(lod<2)for(let j=0;j<31;j++){
      E(i*(4.98+j*.149),.836+.163*cos(j),-1.17+.615*sin(j*3.93),1.119,.889,.945,
        [0x6a8144,0x43582a,0x536f3c,0x778a50][j%4],'leaf',j*.83)
    }
  }
  B(0,b.h/2,-.117,9.3,b.h,.32,0x283740,'metal')
  for(let j=0;j<4;j++){
    B(0,1.52+j*2.92,-.343,9.16,2.504,.156,j===0?0x54717b:0x7398aa,'darkglass')
    B(0,2.781+j*2.92,-.437,9.32,.23,.136,0xa19b83,'metal')
  }
  for(let n=-3;n<=3;n++)B(n*1.492,b.h/2,-.494,.089,b.h,.151,steel,'metal')
  B(0,1.353,-.626,3.69,2.71,.22,frame)
  B(0,1.361,-.757,3.481,2.473,.103,0x2f4954,'darkglass')
  B(0,1.327,-.829,.096,2.38,.094,frame)
  for(const i of sides){
    C(i*3.34,1.567,-2.12,.234,3.134,.234,steel,'metal')
    B(i*.102,1.18,-.952,.049,.647,.076,gold,'metal')
    B(i*.876,1.428,-.831,1.504,.066,.024,white)
  }
  B(0,2.99,-1.278,7.36,.271,2.91,0x302d31,'metal')
  B(0,3.142,-1.334,7.5,.1,2.97,0xbcb5a9,'metal')
  L(0,3.006,-2.751,5.23,.32,'ENGINEERING MANAGEMENT BUILDING',0x25313a,frame)
  B(5.191,1.673,-.127,1.171,1.7,.269,0x52305f)
  L(5.191,2.046,-.272,1.093,.419,'WMG',0x52305f,frame)
  L(5.191,1.47,-.272,1.093,.328,'EMB',0x52305f,frame)
  if(!lod){
    for(let j=-1;j<=1;j++)B(j*2.18,2.851,-2.13,.991,.045,.165,0xfae7b8,'lit')
    for(let j=0;j<9;j++)B(-2.103,1+j*.13,-.534,1.51,.026,.046,stone,'metal')
    for(let j=0;j<6;j++)B(2.06+j*.185,2.11,-.564,.168,.45,.049,j%2?gold:frame)
  }
  P()
}
function annex(b,lod){
  const {w,h,d}=b
  B(0,h/2,0,w,h,d,0x577c83,'darkglass')
  for(const i of sides){
    for(let n=-2;n<=2;n++)B(i*(w/2+.056),h/2,n*d/4,.11,h,.094,steel,'metal')
    for(let y=.16;y<h;y+=2.99)B(i*(w/2+.057),y,0,.11,.268,d,stone,'metal')
  }
  B(0,h,0,w+.17,.24,d+.17,steel,'metal')
}
const siblings=A.buildings.filter(b=>b.west).map(b=>Object.assign(b,{cx:cos(b.yaw),sx:sin(b.yaw)}))
window.building=(b,lod)=>{
  if(!b.west)return previous(b,lod)
  T(b.x,0,b.z,b.yaw)
  if(b.west==='glazing')annex(b,lod)
  else{
    windows(b,lod)
    if(b.west==='porch')porch(lod)
    if(b.west==='emb')management(b,lod)
    if(b.west==='house'){
      B(0,1.46,-b.d/2-.147,3.36,2.955,.31,0x33576b,'darkglass')
      B(0,3.06,-b.d/2-.717,5.22,.214,1.88,frame)
      L(0,3.065,-b.d/2-1.675,3.77,.302,'WESTWOOD HOUSE',stone,black)
    }
  }
  P()
}
})()
