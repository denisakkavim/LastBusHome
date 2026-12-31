// SU South, public side. The route and the draws use the same metre frame.
// x increases towards SUHQ, +z towards Whitefields. See UNION-SURVEY.md.
;(()=>{
'use strict'
const U=window.unionInterior
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L,shadow:shade}=G
const {PI,sin,cos,atan2,hypot,ceil}=Math,H=PI*.5
const ink=0x202127,steel=0x606c70,al=0xb3babd,li=0xffecd1,
  cloud=0xebe9df,rim=0xd5d4c9,cement=0xb3afa6,concrete=0x958e81,
  cork=0xb5835d,oak=0xc48e5e,brass=0xe7b886,copper=0xb36b44,
  dark=0x30343b,chalk=0xfff9e9,mint=0x26764c,cyan=0x17caca,
  gold=0xf5bf29,blue=0x156482,wine=0x762839,purple=0x643076,
  GROUND=.12,UP=4.62,BOOT=7,HEAD=16.6,CENTRE=12.5,WIDTH=4.8
const reds=[0xae6543,0x9f5d3b,0xb46c49,0xa35b38,0xa15c38,0x995639]
const sides=[-1,1]
function plate(x,y,z,w,h,txt,bg=ink,col=chalk,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.04,h+.04,.059,bg)
  L(0,0,-.036,w,h,txt,bg,col)
  P()
}
function beam(x,y,z,X,Y,Z,w,h,c,m='metal'){
  const u=X-x,v=Y-y,l=Z-z
  B((x+X)/2,(y+Y)/2,(z+Z)/2,w,h,hypot(u,v,l),c,m,atan2(-u,l),atan2(-v,hypot(u,l)))
}
function rail(x,z,X,Z,y=UP,Y=UP){
  const n=ceil(hypot(X-x,Z-z)/1.4),dx=(X-x)/n,dz=(Z-z)/n,dy=(Y-y)/n
  for(let i=0;i<=n;i++){
    const a=x+i*dx,b=z+i*dz,h=y+i*dy
    C(a,h+.507,b,.062,1.037,.062,steel,'metal')
    C(a,h+.034,b,.133,.068,.133,al,'metal')
  }
  for(let u of [.22,.451,.687,.924])beam(x,y+u,z,X,Y+u,Z,.027,.023,al)
  beam(x,y+1.078,z,X,Y+1.078,Z,.095,.075,oak,'wood')
  beam(x,y+.067,z,X,Y+.067,Z,.071,.115,dark)
}
function concreteSoffit(x,z,X,Z,low){
  // Three bevels and a dark inner plane per triangular coffer. Vertex
  // order is clockwise as viewed from above, so faces look down.
  const nx=ceil((X-x)/2.8),nz=ceil((Z-z)/2.47),w=(X-x)/nx,d=(Z-z)/nz
  function bay(a,b,c){
    const cx=(a[0]+b[0]+c[0])/3,cz=(a[2]+b[2]+c[2])/3
    const pts=[a,b,c]
    const inner=pts.map(([u,y,v])=>[cx+(u-cx)*.87,y+.207,cz+(v-cz)*.87])
    G.tri(...inner,concrete)
    for(let i=0;i<3;i++){
      const j=(i+1)%3,col=[0xd7cfc0,0xb6ad9c,0xada797][i]
      G.tri(pts[i],pts[j],inner[i],col);G.tri(inner[i],pts[j],inner[j],col)
    }
  }
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const u=x+i*w,v=z+j*d,ul=[u,low,v],ur=[u+w,low,v],br=[u+w,low,v+d],bl=[u,low,v+d]
    if((i+j)%2){bay(ul,ur,br);bay(ul,br,bl)}
    else{bay(ul,ur,bl);bay(ur,br,bl)}
  }
}
function floor(x,z,X,Z,y,c,h=.28){
  B((x+X)/2,y-h*.5,(z+Z)/2,X-x,h,Z-z,c)
}
function circulation(){
  // Treads and the physical walking surface use one 4.5m rise.
  const d=(HEAD-BOOT)/30
  for(let i=0;i<30;i++){
    const y=GROUND+.15*(i+1),z=BOOT+i*d
    B(CENTRE,y-.082,z+d/2,WIDTH,.164,d+.002,0x666967,'stone')
    B(CENTRE,y+.009,z+.034,WIDTH+.011,.016,.073,0xcecec7,'metal')
    for(let s of sides)B(CENTRE+s*2.276,y-.05,z-.018,.085,.028,.025,li,'lamp')
  }
  for(let s of sides){
    const x=CENTRE+s*WIDTH/2
    rail(x,BOOT,x,HEAD,.178,UP+.06)
    beam(x,GROUND-.077,BOOT,x,UP-.077,HEAD,.182,.202,ink)
    beam(x,GROUND+.06,BOOT,x,UP+.06,HEAD,.186,.069,al)
    B(x,2.37,HEAD-.17,.172,4.5,.229,ink)
  }
  // Sealed store beneath the high end of the flight.
  for(let i=0;i<30;i++)
    B(CENTRE,GROUND+.075*(i+.25),BOOT+(i+.5)*d,WIDTH-.17,.15*(i+.25),d+.001,dark)
  B(CENTRE,2.242,HEAD-.048,WIDTH,4.217,.1,copper,'metal')
  for(let i=-10;i<=10;i++)B(CENTRE+.216*i,2.242,HEAD+.012,.209,4.12,.047,reds[(i+12)%6],'metal')
  plate(CENTRE,2.641,HEAD+.067,2.416,.315,'→   CURIOSITEA',ink,chalk,PI)
  // Balcony around the void.
  for(let [x,z,u,v] of [[1,2.6,17.8,2.6],[1,2.6,1,HEAD],[17.8,2.6,17.8,HEAD],[1,HEAD,10.1,HEAD],[14.9,HEAD,17.8,HEAD]]){
    rail(x,z,u,v)
    beam(x,4.409,z,u,4.409,v,.159,.421,copper)
    beam(x,4.227,z,u,4.227,v,.164,.05,li,'lamp')
  }
}
function skylight(){
  // Polished ribs, triangular coffer fields and north light.
  floor(-2,0,26,13,9.4,cement,.22)
  floor(-26,13,26,22,9.4,cement,.22)
  concreteSoffit(-2,0,1,13,8.935);concreteSoffit(17.8,0,26,13,8.935)
  concreteSoffit(-26,13,1,22,8.935);concreteSoffit(17.8,13,26,22,8.935)
  concreteSoffit(1,HEAD,17.8,22,8.935)
  B(9.4,9.127,8.3,16.8,.069,16.6,0xb5cdda,'lit')
  for(let i=0;i<=12;i++)B(1+1.4*i,9,8.3,.072,.229,16.64,cloud)
  for(let j=0;j<=8;j++)
    B(9.4,8.819,2.075*j,16.86,.246,.117,rim)
  for(let x of [1,6.6,12.2,17.8]){
    B(x,8.174,8.3,.113,.188,16.6,steel,'metal')
    for(let j=0;j<8;j++)beam(x,j%2?8.23:8.87,j*2.075,x,j%2?8.87:8.23,(j+1)*2.075,.074,.083,al)
  }
  for(let x of [1,17.8]){
    for(let z of [2.6,9.6,HEAD]){
      B(x,4.698,z,.45,9.157,.51,cement,'stone')
      B(x,.212,z,.524,.184,.588,steel)
      for(let y of [3.81,8.29])B(x,y,z,.492,.082,.563,concrete)
    }
  }
  // Tension rods and soft tubes suspend independently from the truss.
  for(let [x,z,l,y] of [[4.02,6.7,3.6,6.82],[8.58,12.9,3.587,7.55],[14.15,5.5,3.56,7.79],[22.16,5.3,4,7.83],[-17,18,4.66,7.68],[-17,17,4.66,3.25]]){
    B(x,y,z,l,.114,.16,ink,'metal')
    B(x,y-.074,z,l-.063,.046,.155,li,'lamp')
    for(let s of sides)B(x+s*(l/2-.18),(y+(y<4?4.34:9.11))/2,z,.014,(y<4?4.34:9.11)-y,.014,steel)
  }
  for(let x=-24;x<26;x+=3.3)for(let y of [4.274,8.774]){
    C(x,y,19.4,.385,.143,.385,dark)
    C(x,y-.08,19.4,.3,.044,.3,li,'lamp')
  }
}
function shopfront(){
  // Exposed entrance, perforated fascia above Copper 1 opposite the cafe.
  for(let i=0;i<8;i++)for(let j=0;j<4;j++)
    B(-12.12+i*1.48,5.161+j*1.086,21.823,1.47,1.075,.1,reds[(i+j*7)%6],'metal')
  for(let s of sides){
    B(-7+s*2.118,1.618,21.86,.232,2.996,.369,ink)
    B(-7+s*2.341,1.643,21.661,.231,2.946,.083,copper,'metal')
  }
  B(-7,3.674,22,4.026,1.344,.24,ink)
  plate(-7,3.519,21.632,5.234,.586,'THE COPPER ROOMS',ink,0xf7c19f)
  B(-7,3.1,21.61,5.261,.039,.07,0xf1a377,'lamp')
  for(let s of sides)for(let i=0;i<3;i++)
    B(-7+s*(2.71+.22*i),2.183,21.677,.202,4.026,.16,reds[3-i],'metal')
  B(16,8.401,22,4.063,1.558,.24,mint)
  plate(16,8.033,21.76,4.51,.704,'The Dirty Duck',0x26463b,li)
  for(let s of sides)B(16+s*2.083,6.2,21.9,.157,3.19,.267,0x19433a)
  B(16,7.703,21.673,4.697,.062,.064,brass,'metal')
  plate(8.83,7.386,21.73,8.382,1.428,'WARWICK SU',cloud,ink)
  plate(8.83,6.202,21.72,7.6,.41,'←   THE  DIRTY  DUCK              TERRACE  BAR   →',ink,cloud)
  // A two-sided sign over the double-height void leaves the sightline
  // from the entrance to the pub staircase unobstructed.
  for(let s of sides)B(5.99+s*2.45,7.322,11.42,.028,3.397,.028,steel)
  plate(5.99,5.601,11.42,5.45,.498,'↑   Duck   /   Bread Oven   /   Terrace Bar',ink,li)
  plate(5.99,5.078,11.42,5.45,.414,'THE COPPER ROOMS   ·   CURIOSITEA   →',ink,li)
  plate(5.99,5.593,11.495,5.45,.517,'PIAZZA   /   WAY OUT   →',mint,chalk,PI)
  plate(5.99,5.076,11.495,5.45,.414,'POOL   /   LIFT   →',ink,chalk,PI)
  // West street entrance with clerestory and impact strips.
  for(let [x,w] of [[3.75,11.5],[22,8]]){
    B(x,1.934,0,w,3.616,.128,0x708989,'glass')
    B(x,.412,.057,w,.597,.185,0x5c666a)
    B(x,1.15,.077,w,.061,.054,li)
    for(let i=0;i<=5;i++)B(x+(i/5-.5)*w,1.961,.06,.081,3.707,.193,steel,'metal')
  }
  B(12,3.872,0,28,.952,.297,dark)
  plate(13.75,3.828,.205,4.421,.562,'↓    THE PIAZZA   /   EXIT',mint,cloud,PI)
  B(13.75,.132,1.185,8.64,.023,2.367,0x343737,'cloth')
  for(let i=-22;i<=22;i++)B(13.75+i*.185,.148,1.185,.037,.01,2.242,0x414545)
  B(12,6.894,.021,28,4.548,.152,0xa8bac8,'lit')
  for(let x=-2;x<26.1;x+=1.4)B(x,6.899,.092,.087,4.559,.164,ink,'metal')
  B(12,5.555,.124,28,.089,.119,steel,'metal')
  for(let x of [21.339,23.56])plate(x,1.996,21.831,1.738,.317,x<22?'STUDIO 1':'TOILETS',ink,li)
}
function lift(){
  for(let level=0;level<=1;level++){
    const y=GROUND+4.5*level
    B(20,y+2.079,21.476,3.277,4.154,.801,0x706d65,'metal')
    for(let s of sides){
      B(20+s*.49,y+1.199,21.012,.958,2.393,.125,al,'metal')
      B(20+s*1.063,y+1.244,20.983,.14,2.488,.165,steel,'metal')
    }
    plate(20,y+2.757,20.955,1.934,.426,'LIFT   '+(level?'1     ↓':'G     ↑'),ink,chalk)
    B(18.671,y+1.068,20.986,.183,.632,.071,al,'metal')
    C(18.671,y+1.082,20.926,.102,.065,.102,li,'lamp',0,H)
  }
}
function bench(s){
  B(0,.44,s*.803,2.713,.098,.409,oak,'wood')
  for(let e of sides)B(e*1.035,.244,s*.815,.127,.44,.353,steel)
}
function desk(x,z,i,radio=false){
  T(x,GROUND,z)
  shade(0,.009,0,3.755,2.64)
  for(let s of sides){
    B(s*1.022,.35,0,.097,.697,1.081,steel,'metal')
    B(s*1.022,.045,0,.116,.091,1.966,steel,'metal')
    if(!radio||s<0)bench(s)
  }
  B(0,.728,0,2.76,.09,.811,oak,'wood')
  for(let j=0;j<3;j++)B(.27+j*.026,.776+j*.005,.054,.259,.005,.315,[cloud,brass,chalk][j],'',.14-.09*j)
  B(.341,.803,.16,.18,.028,.022,blue,'',.38)
  C(.914,.85,.103,.106,.166,.106,0xa5713e,'wood')
  C(.914,.946,.103,.117,.021,.117,cloud)
  if(i%2){
    B(-.624,.796,0,.46,.032,.319,al,'metal')
    B(-.624,.95,-.183,.456,.344,.032,steel,'metal',0,.274)
  }else{
    B(-.781,.804,-.142,.269,.059,.394,wine,'cloth',.16)
    B(-.786,.818,-.137,.239,.057,.356,chalk,'plain',.16)
  }
  P()
}
function pool(x,z,id){
  T(x,UP,z)
  shade(0,.009,0,2.009,3.042)
  for(let s of sides)for(let t of sides){
    C(s*.53,.326,t*.922,.18,.652,.18,ink)
    C(s*.53,.082,t*.922,.218,.092,.218,steel,'metal')
  }
  B(0,.597,0,1.345,.309,2.371,ink)
  B(0,.756,0,1.132,.109,2.161,0x136e58,'cloth')
  for(let s of sides){
    B(s*.611,.789,0,.132,.142,2.413,cork,'wood')
    B(0,.789,s*1.133,1.171,.142,.141,cork,'wood')
    B(s*.556,.804,0,.063,.076,2.181,0x0e503f,'cloth')
    for(let t of [-1,0,1])C(s*.539,.856,t*1.067,.127,.02,.127,ink)
  }
  for(let j=0;j<11;j++)E(.357*sin(j*4.2+id),.841,.76*cos(j*5.2),.059,.059,.059,j?j===1?ink:j%2?gold:0xc22227:cloud,'lacquer')
  B(-.593,.877,.071,.023,.023,1.337,brass,'wood')
  B(0,2.423,0,.514,.276,1.578,0x29563f)
  B(0,2.273,0,.489,.057,1.532,li,'lamp')
  for(let s of sides)C(0,3.462,s*.6,.022,1.873,.022,steel)
  P()
}
function lunch(){
  // The Bread Oven. Queue stanchions run parallel to the counter.
  B(-18.822,6.873,21.2,12.738,4.512,1.297,0x92502e,'brick')
  plate(-18.85,7.562,20.362,6.447,.846,'THE BREAD OVEN',0x85382a,li)
  for(let s of sides){
    plate(-18.85+s*4.672,7.445,20.367,2.507,.463,s<0?'BAGUETTES':'SALAD BOXES',0x502933,li)
    plate(-18.85+s*4.672,6.976,20.364,2.252,.286,s<0?'Tuna  /  sweetcorn':'Five fillings',0x502933,li)
  }
  B(-18.85,5.176,18.613,11.612,1.105,.877,cork,'wood')
  B(-18.85,5.751,18.613,11.72,.083,1.036,al,'metal')
  B(-18.85,6.312,18.653,11.611,.047,.939,steel,'metal')
  B(-18.85,6.279,18.213,11.57,.041,.073,li,'lamp')
  for(let i=0;i<=6;i++)B(-24.62+i*1.927,6.046,18.64,.051,.51,.912,steel,'metal')
  for(let i=0;i<11;i++){
    B(-24.31+i*.307,5.831,18.469,.29,.098,.697,0xd4cbac)
    E(-24.31+i*.307,5.941,18.469,.242,.142,.733,i%3?0xbd7d35:brass,'',0,.061)
    for(let j=-1;j<=1;j++)B(-24.31+i*.307,6.007-.011*j,18.452+.154*j,.131,.012,.031,li,'',.404)
  }
  for(let j=0;j<10;j++){
    B(-20.443+j*.536,5.844,18.56,.495,.13,.766,steel,'metal')
    let color=[0x75a54d,0xc84c38,0x8c553a,brass,gold][j%5]
    B(-20.443+j*.536,5.906,18.56,.445,.066,.716,color)
    for(let k=0;k<4;k++)E(-20.443+j*.536+.066*sin(k),5.941,18.289+.163*k,.266,.092,.136,color,'',k+j)
  }
  B(-13.84,5.892,18.493,.733,.209,.551,ink)
  B(-13.84,6.127,18.555,.552,.381,.106,dark,'',0,.27)
  plate(-13.84,6.123,18.393,.426,.174,'PAY',ink,li)
  for(let j=0;j<5;j++){
    const x=-23.1+1.859*j
    C(x,5.081,16.141,.057,.936,.057,steel,'metal')
    C(x,4.65,16.141,.364,.06,.364,ink)
    if(j)B(x-.929,5.45,16.141,1.862,.088,.027,wine,'cloth')
  }
  plate(-13.566,5.762,18.027,1.333,.336,'Queue here',ink,li)
}
function leaflets(){
  for(let [x,z,a] of [[22.306,6.181,PI],[22.306,11.181,PI]]){
    T(x,0,z,a);desk(0,0,7,z===6.181);P()
  }
  const notices=[['RaW 1251 AM','TRAINING  /  10 OCT',0x133253],['THE BOAR','NEWS MEETING',wine],['WARWICK TV','CREW CALL',purple]]
  T(25.801,0,7.224,-H)
  B(0,1.951,0,5.413,2.124,.113,cork,'wood')
  for(let i=0;i<3;i++){
    const [title,info,col]=notices[i],x=1.696*(i-1)
    B(x,1.972,-.069,1.443,1.811,.021,col)
    plate(x,2.397,-.113,1.309,.386,title,col,chalk)
    plate(x,1.971,-.113,1.194,.151,info,col,gold)
    for(let t=0;t<5;t++)B(x-.136*sin(t)**2,1.669-t*.08,-.104,1.04-.28*sin(t)**2,.018,.019,cloud)
    C(x,2.763,-.091,.059,.073,.059,gold,'',0,H)
  }
  P()
  // End of the concourse, society offices and lock-up studios.
  for(let y of [GROUND,UP])for(let x of [-24.947,-21.543,-18.139,-14.735]){
    B(x,y+1.664,21.744,1.83,3.034,.201,y===UP?copper:dark,'metal')
    B(x,y+1.541,21.614,1.626,2.774,.103,0x806448,'wood')
    B(x-.471,y+1.676,21.539,.169,1.913,.061,0x5c7075,'glass')
    C(x+.525,y+1.063,21.491,.029,.496,.029,al,'metal')
  }
  plate(-17.682,3.531,21.525,5.639,.609,'WARWICK STUDENTS’ UNION',ink,gold)
  plate(24.16,7.582,21.649,2.94,.448,'Pool tables  →',ink,li)
  // Invented graphics for the Autumn Elections and the regular nights
  // advertised in the Union's 2018 welcome guide. Deliberately no names.
  B(4.99,1.893,21.828,10.751,2.787,.107,steel,'metal')
  for(let [x,head,sub,bg,fg] of [
    [9.065,'VOTE','AUTUMN ELECTIONS',0x1b3c5a,0xffca31],
    [6.34,'POP!','WEDNESDAYS',0x53115c,0xf698bf],
    [3.615,'QUIZ','THU   /   THE DUCK',0x0a4f43,0x9be7cc],
    [.89,'RaW','1251 AM',wine,li]
  ]){
    B(x,1.897,21.758,2.48,2.512,.052,bg)
    plate(x,2.238,21.695,2.18,.656,head,bg,fg)
    plate(x,1.692,21.692,2.086,.211,sub,bg,chalk)
    for(let i=0;i<15;i++)B(x-1.105+i*.158,.999,21.701,.089,.36+.217*sin(i*3.58),.023,fg)
  }
}
U.add('atrium',({block,wall,spot,zone,lamp,stair,draw,animate})=>{
  stair(CENTRE,BOOT,CENTRE,HEAD,WIDTH)
  U.liftPoint(20,18.5)
  for(let l of [0,1]){
    wall(l,26,11,.24,22,cement,'stone')
    wall(l,-26,17.5,.24,9,cement,'stone')
    block(l,20,21.472,3.281,1.108)
    spot(l,20,20.632,'Atrium lift',l?'The little LED arrow points down to the Atrium and Curiositea.':'Next to the call button somebody has drawn a tiny duck with a crisp in its beak.',
      [[l?'Ground floor':'First floor',()=>U.lift(1-l)],['Take the stairs']])
    for(let x of [1,17.8])for(let z of [2.6,9.6,HEAD])block(l,x,z,.53,.591)
    for(let x of [10.1,14.9])block(l,x,(BOOT+HEAD)/2,.205,HEAD-BOOT)
  }
  block(0,CENTRE,HEAD,WIDTH,.136)
  block(0,3.75,0,11.5,.315)
  block(0,22,0,8,.315)
  block(1,12,0,28,.34)
  for(let [x,z,w,d] of [[9.4,2.6,16.8,.193],[1,9.6,.193,14],[17.8,9.6,.193,14],[5.55,HEAD,9.1,.193],[16.35,HEAD,2.9,.193]]){
    block(1,x,z,w,d)
  }
  for(let [level,x,X] of [[0,-26,-9],[0,-5,26],[1,-26,14],[1,18,26]])
    wall(level,(x+X)/2,22,X-x,.24,level?cement:rim,'stone')
  for(let z of [5.253,10.696])block(1,22,z,1.424,2.479)
  block(1,-18.83,20.084,11.748,3.951);block(1,-19.38,16.141,7.61,.153)
  for(let z of [5.8,10.6,14.84])block(0,4.551,z,2.811,2.13)
  for(let z of [6.181,11.181])block(0,22.306,z,2.82,2.13)
  draw(()=>{
    floor(-2,0,26,13,GROUND,0x666566,.16)
    floor(-26,13,26,22,GROUND,0x666566,.16)
    floor(-2,0,26,2.6,UP,0xa29e92)
    floor(-2,2.6,1,13,UP,0xa29e92)
    floor(17.8,2.6,26,HEAD,UP,0xa29e92)
    floor(-26,13,1,HEAD,UP,0xa29e92)
    floor(-26,HEAD,26,22,UP,0xa29e92)
    B(0,4.48,22,52,.28,.24,concrete)
    for(let z of [5.8,10.6,14.84])desk(4.551,z,z===10.6?0:1)
    circulation();skylight();shopfront();lift();lunch();leaflets()
    pool(22,5.253,2);pool(22,10.696,1)
  })
  spot(0,25.317,7.218,'The RaW sign-up sheet','Name. Course. Can you do breakfast? Somebody’s written “cereal, yes”. You add your number underneath. On the way out you notice it’s the rota for taking the recycling down.')
  spot(0,9.03,21.277,'Autumn elections','Three people standing for the same job. They all want more plug sockets in the Library. You sketch a quick coalition agreement on the back of a flyer and staple it up between them.')
  spot(1,-14.217,17.949,'Lunch for two','One chicken baguette, one salad box, one receipt with two completely different sets of initials on the back. Someone’s worked out their share to three decimal places.')
  spot(1,4.503,17.056,'The landing','From up here the table by the window looks almost the way you left it. Seven of you, two extension leads, an essay each. By four o’clock, one essay between you.')
  spot(1,22.062,12.323,'Winner stays on','Somebody has drawn up a knockout table on the back of a bus ticket. Next to the two o’clock match the biro goes straight off the edge. It picks up again on a receipt from the Bread Oven.')
  zone(1,-19.17,17.5,13.65,9,'The Bread Oven','cafe')
  zone(1,22.34,8.62,7.2,15,'Pool tables','hall')
  zone(1,12,10.9,28,21.78,'SU gallery','hall')
  zone(1,-7.17,17.5,10.35,8.99,'SU gallery','hall')
  zone(0,12,10.9,28,21.78,'The Atrium','hall')
  zone(0,-14,17.5,24,8.99,'The Atrium','hall')
  for(let p of [[7.2,5.7,9.6,1.63],[14,6.648,16,1.81],[21.522,3.268,7.44,1.24],[-5.4,3.2,18.26,1.36],[-17,7.364,17.641,1.457],[3.817,3.16,16.583,1.29],[20.886,7.451,8.114,1.187],[-6,7.3,15,1.13]])lamp(...p)
  animate(t=>{
    // Leave standing room at the RaW table when Ruth is covering it.
    if(!window.game?.postscript?.staffed()){T(22.306,GROUND,6.181);bench(-1);P()}
    const hr=window.game?.hour??13
    if(hr<7||hr>23)return
    function person(x,z,l,a,k){
      cast.person({x,z,y:l?UP:GROUND,seed:k,yaw:a,speed:0,social:true,rest:1,phase:t},1)
    }
    if(hr<17){
      person(-15.46,19.576,1,.011,671)
      const len=hr>11.5&&hr<14.5?5:2
      for(let i=0;i<len;i++)person(-21.1+i*1.061,17.193+.127*sin(i),1,PI+.13*sin(i),893+i)
    }
    if(hr>10.5){
      person(20.778,5.196,1,H,744)
      person(23.124,6.153,1,-H,502)
    }
    person(20.116,10.8,0,2.332,506)
    person(20.083,11.773,0,.515,221)
    person(5.73,7.62,0,.037,127)
  })
})
})()
