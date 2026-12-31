// Reception, the coffee lounge and a short shift in Westwood.
// See ARDEN-ROOMS.md for the two delegate packs and the compressed plan.
;(()=>{
'use strict'
const b=atlas.buildings.find(o=>o.name==='Arden')
if(!b)throw Error('Arden needs the Westwood entrance in remaining.js')
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L,shadow:shade}=G
const {PI,sin,cos,atan2,hypot,min,max}=Math,H=PI/2,tau=PI*2,side=[-1,1]
const white=0xf9f6ee,cream=0xfff2d8,oak=0xd49e5d,maple=0xdfb67c,ink=0x21212b,
      blue=0x205780,duck=0x277e8b,walnut=0x422e2d,metal=0xb1bec5,wine=0x7e1948,
      cherry=0x8e3341,black=0x151c24,leaf=0x9fb933,brass=0xb38b4b
const w=18,d=15.4,ceiling=2.92
function tube(x,y,z,u,v,t,r,col=metal,mat='metal'){
  const dx=u-x,dy=v-y,dz=t-z
  C((u+x)/2,(v+y)/2,(t+z)/2,r,hypot(dx,dy,dz),r,col,mat,atan2(-dx,dz),atan2(hypot(dx,dz),dy))
}
function placard(x,y,z,w,h,s,bg=wine,fg=white,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.041,h+.035,.027,bg)
  L(0,0,-.017,w,h,s,bg,fg)
  P()
}
function skirting(x,z,w,d){
  B(x,.181,z,w+.037,.125,d+.037,oak,'wood')
  B(x,.241,z,w+.04,.011,d+.04,0xeca855,'wood')
}
function partition(x,z,w,d,c=cream){
  B(x,1.49,z,w,2.87,d,c)
  skirting(x,z,w,d)
}
// A stitched line repeated over the dark lobby carpet. A single mesh
// avoids recording thousands of individual stitches as room props.
function weave(){
  const verts=[],rnd=G.rand(2018)
  const tri=(...points)=>{for(const [x,z] of points)verts.push(x,0,z,0,1,0)}
  for(let j=0;j<5;j++)for(let i=0;i<5;i++){
    const x=(i-2)*.182+.024*rnd(),z=(j-2)*.182+.028*rnd(),r=.099+rnd()*.05,u=tau*rnd(),v=rnd()*tau
    function at(a,dr){
      const h=r+dr+.017*cos(2*a+u)
      return [x+h*cos(a)+.051*sin(2*a+v),z+h*sin(a)]
    }
    for(let t=0;t<19;t++){
      const a=t*tau/19,b=a+tau/19
      const p=at(a,-.0054),q=at(a,.0054),r=at(b,.0054),s=at(b,-.0054)
      tri(p,s,r);tri(r,q,p)
    }
  }
  G.define('ardenCarpet',verts)
}
// One-piece cafe chair shell with rounded corners, a curved back and
// a dark reverse. Normals follow the arc through the seat and back.
function chairMesh(){
  const path=[[-.207,.563,-.91,.43],[-.189,.586,-.42,.92],[-.113,.592,.03,1],
    [.079,.58,.05,1],[.142,.59,.42,.92],[.186,.645,.91,.42],
    [.205,.742,.99,.1],[.229,.866,.98,.21],[.25,.956,.94,.35]]
  for(const front of [true,false]){
    const verts=[],s=front?1:-1
    const pt=(i,j)=>{
      const [z,y,nz,ny]=path[j],f=i/5,h=f*f
      const w=.218-(j===0||j===8?.024:0)*h*h*h
      return [f*w,y+.025*h*ny-.027*(j===8?h*h*h:0)+(front?.004:-.006)*ny,
        z-.034*h*nz+(front?-.004:.006)*nz,-s*.18*f,s*ny,-s*nz]
    }
    for(let i=-5;i<5;i++)for(let j=0;j<path.length-1;j++){
      const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1)
      verts.push(...(front?[...a,...d,...b,...b,...d,...c]:[...a,...b,...d,...b,...c,...d]))
    }
    G.define(front?'ardenShell':'ardenBack',verts)
  }
}
weave();chairMesh()
function cafeChair(x,z,yaw){
  T(x,0,z,yaw)
  G.ardenShell(0,0,0,1,1,1,white)
  G.ardenBack(0,0,0,1,1,1,ink,'cloth')
  for(const k of side){
    tube(.16*k,.14,-.198,.151*k,.548,-.101,.023)
    tube(.192*k,.14,.21,.151*k,.548,.118,.023)
    tube(.16*k,.14,-.198,.192*k,.14,.21,.019)
    tube(.15*k,.53,-.101,-.152*k,.218,.16,.014)
    tube(.15*k,.54,.109,-.134*k,.328,-.15,.014)
  }
  P()
}
function bistro(x,z,r){
  shade(x,.132,z,2.39,1.87)
  C(x,.155,z,.52,.045,.52,metal,'metal')
  C(x,.525,z,.071,.744,.071,metal,'metal')
  C(x,.879,z,1.046,.062,1.046,metal,'metal')
  C(x,.912,z,1.04,.016,1.04,white)
  for(let angle of [0,2.108,4.216]){
    const n=angle+r
    cafeChair(x-.749*sin(n),z+.749*cos(n),n)
  }
}
function cup(x,y,z,tea=false){
  C(x,y+.048,z,.078,.093,.078,white)
  C(x,y+.095,z,.081,.006,.081,cream)
  C(x,y+.099,z,.068,.004,.068,tea===null?0xd5cabe:tea?0x9b5430:walnut)
  for(const h of [.023,.073])B(x+.048,y+h,z,.035,.009,.009,white)
  C(x+.064,y+.048,z,.009,.055,.009,white)
}
function club(x,z,yaw,c){
  T(x,0,z,yaw)
  shade(0,.133,0,1.643,1.504)
  for(const s of side)for(const t of side)C(.297*s,.187,.253*t,.049,.121,.049,walnut,'wood')
  B(0,.362,0,.784,.245,.715,c,'cloth')
  E(0,.529,-.066,.789,.219,.721,c,'cloth')
  B(0,.706,.314,.77,.54,.141,c,'cloth',0,.098)
  E(0,.914,.316,.765,.344,.169,c,'cloth')
  for(const s of side){
    C(s*.352,.472,-.269,.156,.439,.156,c,'cloth')
    E(s*.352,.693,.021,.211,.248,.73,c,'cloth',0,-.19)
    B(s*.352,.525,.021,.153,.364,.678,c,'cloth',0,-.19)
    E(s*.352,.787,.261,.191,.354,.219,c,'cloth')
    E(s*.143,.804,.244,.026,.026,.014,walnut)
  }
  P()
}
function leafPot(x,z,n=1){
  const rnd=G.rand(n)
  T(x,0,z)
  shade(0,.131,0,.881,.88)
  C(0,.335,0,.424,.42,.424,0x45352d,'wood')
  C(0,.549,0,.44,.036,.44,brass,'metal')
  C(0,.569,0,.383,.012,.383,0x33221a)
  for(let i=0;i<9;i++){
    const a=i*2.41
    T(.071*cos(a),0,.071*sin(a),a)
    const y=.965+rnd()*.695
    tube(0,.565,0,0,y,.169,.013,0x386939,'plain')
    for(let j=0;j<4;j++)for(let k of side){
      const t=j*.109
      E(k*.054,y+.105*sin(j*.84)-.031,.194+t,.062,.028,.253,
        [0x639446,0x486825,0x4d7939,0x82a254][(i+j)%4],'plain',-.45*k,(j-1.5)*.384,.23*k)
    }
    P()
  }
  P()
}
function ceilingLight(x,z){
  C(x,ceiling-.034,z,.256,.062,.256,metal,'metal')
  C(x,ceiling-.072,z,.192,.029,.192,0xfff3db,'lit')
}
function shell(){
  // The irregular back wall leaves a cutout between reception and bar.
  partition(0,-.087,18,.17)
  partition(-9.079,7.7,.16,15.4)
  reveals()
  partition(-3.25,10.12,11.51,.16,0xf0d7a2)
  partition(2.42,8.65,.16,3.08)
  B(0,.019,7.7,18,.18,15.4,maple,'wood')
  // Vary the boards in the two bright timber areas.
  const random=G.rand(23904)
  for(let i=0;i<77;i++){
    const z=.1+i*.2
    let l=i>=35?2.46:-9
    while(l<8.999){
      const e=min(l+1.1+random()*2.28,9)
      B((l+e)/2,.11,z,e-l-.003,.019,.198,[0xdfb67c,0xe4bc83,0xe4b87e,0xe2bf8f][i%4],'wood')
      l=e
    }
  }
  B(0,.119,1.615,17.95,.013,3.23,0x2c3025,'cloth')
  for(let i=0;i<18;i++)for(let j=0;j<3;j++)G.ardenCarpet(-8.5+i,.128,.569+j*1.039,1.052,1,1.089,0x95a740,'cloth',PI*((i+j)%2))
  B(0,.128,3.24,17.96,.014,.033,metal,'metal')
  B(-3.258,.113,12.8,11.48,.023,5.2,0xa53539,'cloth')
  B(-6.623,.126,12.813,4.69,.018,5.174,0x565356,'cloth')
  B(0,3.01,7.7,18,.184,15.4,cream)
  for(let x of [-8,-4.6,-2.5,.15,2.62,5.32,8])for(let z of [1.17,4.23,6.1,8.64,11.06,13.68]){
    if(z===8.64&&x<2.5)continue
    ceilingLight(x,z)
  }
  for(let i=-10;i<=10;i++){
    B(i*.84,2.914,7.7,.014,.015,15.38,0xd9d4c9)
    B(0,2.913,7.7+i*.72,17.99,.018,.015,0xd9d4c9)
  }
  B(.05,2.816,4.76,6.37,.209,.512,cream)
  B(-6.81,2.752,12.86,.31,.33,5.16,cream)
  // Glazed arrival doors and way back to the bus.
  for(const k of side){
    B(.602*k,1.349,.045,1.202,2.46,.086,metal,'metal')
    B(.602*k,1.352,.096,1.09,2.311,.028,0x7193a4,'darkglass')
    B(.602*k,1.374,.122,1.099,.101,.02,cream)
    C(.183*k,1.273,.218,.035,.52,.035,metal,'metal')
    for(let h of [1.054,1.502])B(.183*k,h,.177,.031,.025,.08,metal,'metal')
    for(let j=0;j<2;j++)B((1.54+j*.73)*k,1.39,.06,.653,2.27,.093,0x67889e,'glass')
  }
  placard(0,2.705,.075,1.42,.328,'EXIT   ↓',0x15674b,white,PI)
}
function frame(x,z,yaw,w,view=0){
  T(x,1.71,z,yaw)
  B(0,0,0,w,.86,.061,walnut,'wood')
  B(0,0,-.032,w-.052,.802,.016,white)
  B(0,0,-.042,w-.205,.634,.014,0x9dc5d1)
  B(0,-.148,-.053,w-.205,.342,.016,0x7a985d)
  if(view===1){
    // Two Midland spires and a low bridge in the dusk.
    B(0,.104,-.054,w-.206,.414,.01,0xf0b46b)
    for(let j=0;j<7;j++){
      const off=.105*sin(7*j),u=(j-3)*.126
      B(u,-.096+off/2,-.068,.13,.161+off,.012,[0x654940,0x876351,0x6e5552][j%3])
    }
    for(const k of side){
      const u=k*.16,h=k>0?.128:.037
      B(u,h-.091,-.079,.126,.26,.012,0x544341)
      B(u,h-.032,-.086,.152,.023,.011,0x3e3740)
      G.tri([u-.061,h+.039,-.086],[u,h+.176,-.086],[u+.061,h+.039,-.086],0x353543,'plain')
      for(const e of side)B(u+e*.026,h-.016,-.092,.011,.042,.005,cream)
    }
    B(0,-.191,-.095,w-.257,.047,.011,0x4e4138)
  }else if(view===2||x<2){
    for(let k=0;k<5;k++){
      const a=k+Math.round(z)
      E((k-2)*w*.131,-.028,-.066,.187,.368+sin(a)*.145,.01,[0xbd6739,0xd47d37,0xe7b34f,0x84713b][(a+30)%4])
    }
  }else{
    for(let k of [-1,1]){
      B(k*.099,-.043,-.065,.212,.275,.016,k===-1?0x988260:0xe2d5b9)
      B(k*.099,.114,-.067,.243,.076,.017,0x543736)
      for(let j=0;j<2;j++)B(k*.099,.016-j*.081,-.078,.061,.049,.012,0x607a8a)
    }
  }
  B(0,-.211,-.071,w-.205,.104,.012,0x526e7a)
  P()
}
function pane(x,z,yaw,width,blinds=false){
  T(x,0,z,yaw)
  for(const s of side)B(0,1.669+s*.9,0,width+.026,.068,.146,white)
  for(let k of [-1,0,1])B(k*width*.485,1.672,-.091,.059,1.844,.067,white)
  B(0,2.119,-.09,width,.061,.055,white)
  B(0,.76,-.106,width+.066,.061,.31,white)
  if(blinds){
    B(0,2.668,-.19,width,.123,.13,maple,'wood')
    for(let i=0;i<22;i++)B(0,2.562-.079*i,-.194,width,.027,.115,maple,'wood',0,.083)
    for(const s of side)C(s*width*.361,1.743,-.24,.009,1.85,.009,cream)
    C(width*.442,1.943,-.25,.018,1.4,.018,cream)
    E(width*.442,1.22,-.25,.042,.074,.042,maple)
  }
  P()
}
function keyboard(x,y,z,yaw=0){
  T(x,y,z,yaw)
  B(0,.024,0,.399,.034,.143,black)
  for(let j=0;j<4;j++)for(let i=0;i<12;i++)B((i-5.5)*.032,.046,.031*j-.047,.026,.019,.023,i===11?ink:0x4c4b52)
  P()
}
function screen(x,y,z,yaw){
  T(x,y,z,yaw)
  B(0,.021,0,.278,.037,.194,ink)
  B(0,.148,0,.071,.266,.056,ink)
  B(0,.31,0,.514,.315,.062,black,'metal',0,.058)
  B(0,.31,-.034,.475,.277,.025,blue,'lit',0,.058)
  for(let i=0;i<4;i++)B(.126,.39-i*.037,-.053,.176,.014,.006,white,'lit')
  B(0,.289,.043,.125,.027,.025,metal)
  P()
}
function caseBag(x,z,c,h=.724){
  T(x,.21,z)
  B(0,h/2,0,.49,h,.31,c,'cloth')
  for(let s of side){
    E(s*.209,h/2,0,.118,h*1.014,.311,c)
    C(s*.19,-.039,0,.093,.063,.093,ink,'plain',0,H)
    B(s*.065,h+.15,0,.016,.299,.016,metal,'metal')
    B(s*.196,h*.53,-.163,.041,h*.95,.023,0x3f4248)
  }
  B(0,h+.302,0,.182,.041,.033,ink)
  B(0,h*.617,-.173,.181,.074,.026,white)
  B(0,h*.629,-.192,.105,.016,.012,ink)
  P()
}
function lobby(){
  // Desktop sightline from the guide. One lower counter between taller bays.
  pane(1.015,7.001,0,1.251)
  pane(-1.521,7.001,0,.852)
  B(-.362,1.729,6.964,.869,2.247,.127,cream)
  B(-.362,1.937,6.879,.748,1.019,.051,metal,'metal')
  L(-.362,2.162,6.848,.607,.126,'Welcome to',metal,ink)
  L(-.362,1.961,6.848,.586,.191,'Arden',metal,ink)
  L(-.362,1.709,6.848,.64,.107,'Warwick Conferences',metal,ink)
  B(-.05,.536,5.71,5.298,.811,.695,0xa88f71,'wood')
  B(-.05,.971,5.71,5.34,.064,.792,white)
  B(-.05,1.038,5.396,5.341,.056,.169,walnut,'wood')
  for(const x of [1.26,-2.38]){
    B(x,.69,5.382,x>0?2.092:1.033,1.128,.185,walnut,'wood')
    B(x,1.28,5.43,x>0?2.125:1.072,.062,.427,walnut,'wood')
  }
  screen(1.136,1.009,5.877,PI-.063)
  screen(-2.26,1.009,5.883,PI+.31)
  // Card reader, phone, bell and the folded requisition slip.
  B(.23,1.089,5.262,.133,.195,.175,ink,'metal',0,-.59)
  B(.23,1.172,5.21,.127,.067,.021,leaf,'lit',0,-.59)
  B(-.21,1.032,5.683,.241,.079,.223,black)
  C(-.204,1.075,5.733,.059,.238,.059,ink,'plain',0,0,H)
  C(.749,1.331,5.393,.149,.039,.149,black)
  E(.749,1.366,5.393,.123,.092,.123,brass,'metal')
  C(.749,1.423,5.393,.032,.042,.032,brass,'metal')
  B(.953,1.321,5.371,.211,.019,.272,white,'plain',.162)
  placard(1.644,1.431,5.426,.616,.147,'RECEPTION',cream,ink)
  for(const [x,z,width,depth] of [[2.51,4.778,.576,.757],[-1.621,4.773,.58,.714],[-3.326,3.575,.678,.7]]){
    partition(x,z,width,depth)
    shade(x,.132,z,width*2.19,depth*2.111)
  }
  B(-3.326,1.296,3.575,1.284,.056,1.249,walnut,'wood')
  for(const s of side){
    B(-3.326+s*.426,1.192,3.575,.139,.199,.063,ink,'metal')
    B(-3.326,1.183,3.575+s*.385,.068,.204,.135,ink,'metal')
  }
  // The porter’s clock keeps game time. Printed hour marks are static.
  T(-3.527,2.092,7.046)
  C(0,0,0,.647,.087,.647,ink,'metal',0,H)
  C(0,0,-.042,.581,.027,.581,white,'plain',0,H)
  for(let i=0;i<12;i++){
    T(0,0,0,0,0,PI*i/6)
    B(0,.231,-.063,i%3?.012:.024,.058,.009,ink)
    P()
  }
  P()
  // Luggage bench and bags beside the blue wall.
  B(-7.913,.333,2.06,.763,.414,3.163,walnut,'wood')
  for(let j=0;j<3;j++){
    B(-7.913,.598,1.025+j,1.034,.169,.984,0x385675,'cloth')
    B(-8.427,.938,1.025+j,.161,.781,.984,blue,'cloth')
    frame(-8.903,1.03+j,H,.868,j===1?1:0)
  }
  for(let j=0;j<4;j++)caseBag(-5.989-.601*j,6.137,[0x662854,0x283743,0x50667b,0x3a8d8b][j],.664+j*.029)
  for(let j=0;j<3;j++)caseBag(-5.313-.614*j,5.624,[wine,blue,0x7f784c][j],.49+j*.046)
  placard(-5.714,2.229,7.012,2.25,.346,'LUGGAGE',blue,white)
  leafPot(-8.231,4.873)
  leafPot(-4.598,1.269,13)
  bistro(-2.144,1.945,.886)
  cup(-2.128,.921,1.835,true)
  B(-2.188,.925,2.063,.299,.007,.152,white,'plain',-.192)
  // The onward teaching corridor is a closed pair of fire doors.
  T(-5.921,0,.104,PI)
  B(0,1.302,0,2.131,2.338,.082,walnut,'wood')
  for(const k of side){
    B(k*.499,1.262,-.063,.981,2.265,.047,oak,'wood')
    B(k*.499,.231,-.091,.963,.188,.014,metal,'metal')
    B(k*.494,1.635,-.09,.266,1.236,.014,walnut)
    B(k*.494,1.637,-.104,.216,1.191,.015,0x4a5361,'darkglass')
    B(k*.121,1.093,-.102,.112,.503,.018,metal,'metal')
    C(k*.121,1.211,-.176,.021,.271,.021,metal,'metal')
    for(const j of side)B(k*.121,1.211+j*.122,-.149,.019,.023,.071,metal,'metal')
    C(k*.12,1.737,-.111,.102,.014,.102,blue,'plain',0,H)
  }
  placard(0,2.626,-.062,1.893,.228,'Lecture rooms',wine,white)
  P()
  // The lime stool and business ledge in the lounge photograph.
  partition(2.786,1.738,.57,1.529)
  B(2.38,1.188,1.745,.611,.053,1.497,walnut,'wood')
  keyboard(2.296,1.211,1.557,-H)
  E(2.295,1.251,1.939,.106,.062,.075,black)
  C(1.785,.157,1.413,.391,.055,.391,metal,'metal')
  C(1.785,.499,1.413,.066,.704,.066,metal,'metal')
  E(1.785,.854,1.413,.437,.138,.4,leaf)
  E(1.785,.91,1.413,.42,.077,.395,white)
  // Scanner on the far side of the ledge. Open output slot faces +x.
  T(3.451,0,1.791,H)
  B(0,.555,0,1.36,.868,.7,0x969b9c,'metal')
  B(0,1.001,0,1.416,.062,.751,cream)
  B(-.081,1.25,0,.818,.463,.61,0x3f454e)
  B(-.079,1.163,-.286,.84,.231,.162,white)
  B(-.081,1.345,-.244,.71,.068,.144,black)
  B(-.081,1.51,.023,.863,.082,.656,0xd9d8d0)
  B(-.073,1.591,.101,.77,.091,.461,white,'plain',0,-.06)
  // Slightly raised control panel, keys, input stack and two paper drawers.
  T(.129,1.424,-.317,0,.296)
  B(0,0,0,.563,.132,.106,black)
  B(.116,0,-.057,.249,.079,.017,0x5daba8,'lit')
  L(.12,0,-.068,.181,.054,'READY',0x65a8a7,ink)
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)B(-.059-i*.038,.018-.039*j,-.063,.031,.029,.014,i||j?metal:0xf2b34b)
  C(-.214,0,-.075,.062,.037,.062,0x5b997a,'plain',0,H)
  P()
  for(let i=0;i<3;i++)B(.441,1.195+.029*i,-.144,.021,.013,.252,ink)
  for(let i=0;i<2;i++){
    const y=.351+.398*i
    B(0,y,-.35,1.317,.379,.035,0xb0b4b3,'metal')
    B(0,y+.099,-.375,.192,.036,.032,walnut)
    B(.451,y,-.381,.163,.078,.012,white)
    L(.451,y,-.389,.119,.059,i?'A4':'A3',white,ink)
  }
  B(-.073,1.644,.115,.465,.047,.297,white,'plain',0,-.06)
  for(const k of side)B(-.073+k*.255,1.652,.128,.032,.066,.305,black,'plain',0,-.06)
  placard(0,1.997,.335,1.14,.212,'Business Centre',metal,ink)
  P()
  placard(5.357,2.31,.084,2.859,.374,'Westwood   /   Arden',wine,white,PI)
  frame(7.673,.105,PI,1.195)
  bistro(6.782,1.862,.2)
  cup(6.819,.921,2.151)
  placard(4.873,2.516,6.901,3.217,.345,'Coffee lounge   /   Bar   ↑',cream,ink)
  B(4.879,2.616,6.975,4.289,.657,.116,cream)
}
function hotDrinks(){
  T(2.989,0,8.625,H)
  B(0,.53,0,2.238,.801,.749,maple,'wood')
  for(let u=-1;u<=1;u++){
    B(.736*u,.532,-.391,.729,.769,.049,oak,'wood')
    B(.736*u+.185,.728,-.427,.119,.021,.027,metal,'metal')
  }
  B(0,.98,0,2.281,.095,.836,ink,'metal')
  B(.253,1.437,.012,1.229,.832,.631,0x7b8387,'metal')
  B(.253,1.221,-.282,.895,.353,.067,ink)
  B(.253,1.071,-.312,.91,.062,.233,metal,'metal')
  for(let x of [.061,.424]){
    C(x,1.353,-.327,.042,.133,.05,metal,'metal')
    B(x,1.61,-.324,.329,.303,.046,black)
    for(let j=0;j<3;j++){
      const y=1.528+.088*j,c=[0xc9955f,cream,0xeabd75][j]
      B(x,y,-.353,.252,.067,.015,c,'lit')
      C(x-.089,y,-.367,.032,.014,.032,ink,'plain',0,H)
      const label=x<.25?['Tea','Water','Decaf'][j]:['White','Black','Espresso'][j]
      L(x+.02,y,-.362,.147,.046,label,c,ink)
      if(label==='Water'){
        // Someone has taped a picture of a pint over the hot water selector.
        T(x+.021,y,-.367,0,0,.074)
        B(0,0,0,.146,.066,.005,0xf8eedb)
        B(.002,.001,-.005,.035,.051,.005,metal)
        B(.002,.001,-.01,.024,.041,.005,0xa9691f)
        E(.002,.018,-.017,.036,.013,.01,white)
        B(-.019,.023,-.006,.051,.012,.009,0xd7c4a4,'plain',0,0,.447)
        P()
      }
    }
  }
  for(let i=0;i<22;i++)B(-.155+i*.039,1.104,-.355,.021,.009,.133,ink)
  placard(-.719,1.655,.468,.372,.13,'Press firmly',white,ink)
  B(.253,1.823,-.321,.913,.127,.042,ink)
  L(.253,1.829,-.347,.787,.109,'TEA   /   COFFEE',ink,cream)
  for(let j=0;j<3;j++){
    B(-.798,1.084+j*.136,.077,.413,.114,.217,black)
    for(let i=-1;i<=1;i++)cup(-.798+i*.111,1.048+j*.136,-.088,null)
  }
  B(0,.126,-.889,1.365,.011,.782,ink,'cloth')
  P()
}
function lounge(){
  for(let z of [2.373,4.69,7.006,9.323,11.642,13.96])pane(8.925,z,-H,2.221,true)
  for(let j=0;j<4;j++){
    const z=4.212+2.303*j
    club(7.826,z,-H-.393,cherry)
    club(7.852,z+1.119,-H+.355,cherry)
    shade(7.35,.131,z+.592,1.343,1.025)
    C(7.284,.157,z+.582,.321,.046,.321,ink,'metal')
    C(7.284,.349,z+.582,.067,.44,.067,metal,'metal')
    C(7.284,.572,z+.582,.502,.053,.502,maple,'wood')
    if(j%2===0)cup(7.253,.6,z+.52)
  }
  leafPot(8.297,13.628,27)
  partition(2.851,6.887,.779,.59)
  frame(2.562,9.667,H,.598)
  hotDrinks()
  // Paired framed prints, water cooler, table and sign into the side room.
  for(let [x,view] of [[1.17,0],[3.4,1],[5.628,2]])frame(x,15.291,0,1.144,view)
  B(7.379,.699,14.876,.461,1.152,.334,0xdddcd6)
  C(7.38,1.492,14.859,.284,.433,.284,0x748ba7,'glass')
  B(7.38,.96,14.685,.314,.29,.112,0x57667d)
  for(const s of side)C(7.377+s*.078,1.051,14.59,.059,.102,.059,s>0?wine:blue)
  bistro(5.797,13.947,H)
  placard(4.274,2.493,10.248,1.811,.317,'BAR   →',wine,white)
  B(4.287,2.538,10.29,2.003,.815,.106,cream)
  placard(4.297,2.486,10.362,1.742,.317,'←   RECEPTION',wine,white,PI)
}
function bar(){
  for(let i=0;i<3;i++){
    const x=-3.121+i*1.91
    pane(x,15.33,0,1.821,true)
  }
  leafPot(-4.444,14.853,9)
  for(let j=0;j<2;j++){
    const x=-.429-2.564*j
    club(x,14.55,-.45,0x234b62)
    club(x+1.186,14.53,.387,0x523056)
    C(x+.567,.166,13.946,.507,.064,.507,black)
    C(x+.567,.371,13.946,.067,.427,.067,metal,'metal')
    C(x+.567,.57,13.946,.776,.073,.776,cream)
    B(x+.382,.619,13.981,.255,.012,.169,white,'plain',.317)
    cup(x+.738,.613,13.905)
    club(x+.596,10.926,PI-.2,j?0x316476:0x463455)
    T(x+.586,.122,11.666,j?.043:-.057)
    const wool=j?0x263f64:0x493553
    B(0,.027,0,.38,.051,.38,ink)
    B(0,.21,0,.433,.337,.433,wool,'cloth')
    B(0,.382,0,.429,.012,.428,ink,'cloth')
    B(0,.412,0,.436,.055,.436,wool,'cloth')
    E(0,.43,0,.452,.086,.45,wool,'cloth')
    P()
    frame(x+.596,10.255,PI,1.309,j)
  }
  shade(-4.824,.143,11.428,1.25,1.23)
  C(-4.824,.162,11.428,.62,.062,.62,black)
  C(-4.824,.699,11.428,.079,1.091,.079,metal,'metal')
  C(-4.824,1.253,11.428,.794,.051,.794,maple,'wood')
  cup(-4.711,1.282,11.693,true)
  cup(-4.909,1.282,11.282)
  B(-4.778,1.283,11.471,.283,.012,.122,white,'plain',.146)
  // Timber counter, custom inset panels and the backlit bottle shelves.
  B(-6.413,.681,12.787,.693,1.114,5.135,0xba824a,'wood')
  B(-6.429,1.249,12.787,.952,.081,5.15,walnut,'wood')
  for(let j=0;j<5;j++){
    const z=10.749+j*1.016
    B(-6.054,.636,z,.059,.789,.921,maple,'wood')
    B(-6.022,.636,z,.012,.725,.844,oak,'wood')
  }
  B(-8.657,.648,12.786,.574,1.042,5.103,oak,'wood')
  B(-8.663,1.898,12.786,.489,1.456,5.103,walnut,'wood')
  for(let j=0;j<5;j++){
    const z=10.738+j*1.025
    B(-8.345,1.862,z,.16,1.239,.911,0xf9c680,'lit')
    C(-8.141,2.547,z,.17,.027,.165,cream,'lit')
  }
  for(let j=0;j<7;j++){
    const z=10.248+.843*j
    B(-8.265,1.835,z,.552,1.639,.054,oak,'wood')
  }
  for(let y of [1.22,1.665,2.119]){
    B(-8.229,y,12.778,.491,.055,5.104,maple,'wood')
    B(-8.012,y+.104,12.778,.022,.022,5.096,brass,'metal')
    for(let j=0;j<6;j++)for(let i=0;i<4;i++){
      const z=10.361+j*.843+i*.192,c=[0x683923,0x3b5556,0x4e6941,0x332f3e][(i+j)%4]
      C(-8.135,y+.147,z,.115,.236,.115,c,'glass')
      C(-8.135,y+.31,z,.048,.116,.048,c,'glass')
      C(-8.135,y+.137,z,.119,.081,.119,j%2?cream:0xe9c06c)
      C(-8.135,y+.368,z,.057,.033,.057,brass,'metal')
    }
  }
  C(-6.239,1.499,13.74,.068,.423,.068,brass,'metal')
  for(let z of [13.429,13.739,14.049]){
    C(-6.243,1.698,z,.151,.285,.151,brass,'metal',0,H)
    C(-6.157,1.698,z,.142,.034,.142,ink,'plain',H,H)
    B(-6.306,1.747,z,.283,.056,.046,ink,'metal')
  }
  // Till with customer display and the promised packets of biscuits.
  T(-6.391,1.292,14.729,H)
  B(0,.058,0,.506,.118,.431,ink)
  B(0,.178,0,.158,.199,.099,ink)
  B(0,.331,.049,.453,.322,.066,black,'plain',0,-.262)
  B(0,.334,.093,.412,.278,.012,blue,'lit',0,-.262)
  B(.073,.225,-.115,.238,.084,.053,black)
  L(.073,.224,-.144,.183,.049,'£0.00',black,leaf)
  P()
  T(-6.081,1.294,13.862,H)
  B(0,.013,0,.399,.025,.164,cream)
  for(let i=0;i<4;i++){
    const x=-.147+i*.099
    B(x,.04,0,.091,.033,.137,i%2?wine:oak,'plain',0,0,.057)
    B(x,.05,-.067,.071,.016,.017,metal,'metal')
    E(x,.058,-.009,.053,.007,.061,white)
  }
  P()
  // Desk copy of a handwritten amendment, tucked under the brass rail.
  B(-6.236,1.308,12.196,.245,.025,.348,white,'plain',-.064)
  for(let i=0;i<6;i++)B(-6.164-i*.028,1.324,12.181,.012,.006,.182+.074*cos(i),blue)
  B(-6.334,1.359,12.121,.034,.059,.202,brass,'metal')
  placard(-6.008,1.476,10.689,.676,.194,'Arden',cream,ink,H)
}
// The lounge blinds have open slats, with a planted border and two short
// bedroom wings behind them. All visible from inside, no additional scene.
function reveals(){
  // Timber transoms over the coffee area.
  for(let [y,h] of [[.38,.76],[2.745,.35]])B(9.074,y,7.7,.158,h,15.4,cream)
  for(let z of [1.214,3.531,5.848,8.165,10.482,12.799,15.116])B(9.073,1.686,z,.163,1.921,.115,white)
  partition(9.079,.605,.16,1.21)
  B(9.07,1.572,15.257,.138,2.071,.286,cream)
  skirting(9.079,7.7,.142,15.4)
  partition(5.305,15.478,7.39,.156)
  partition(-6.532,15.478,4.94,.156)
  for(let [y,h] of [[.38,.76],[2.745,.35]])B(-1.237,y,15.477,5.68,h,.157,cream)
  for(let x of [-4.074,-2.167,-.258,1.651])B(x,1.685,15.477,.145,1.92,.157,white)
  skirting(-1.236,15.477,5.68,.151)
  // The view from the front desk has just the little return of the garden.
  partition(-5.513,7.18,6.974,.16,blue)
  partition(2.085,7.18,.83,.16,duck)
  partition(-.36,7.18,1.509,.16,duck)
  for(let [y,h] of [[.38,.76],[2.745,.35]])B(-.183,y,7.18,3.697,h,.157,duck)
  B(-.217,.066,8.686,4.481,.086,3.02,0x869550,'grass')
  B(-.238,1.768,9.939,4.484,3.479,.036,0x80939e,'glass')
  for(let i=0;i<9;i++){
    const h=1.17+.24*cos(i*4)
    E(-2+i*.484,h/2,8.716,.76,h,.678,[0x9b9949,0x667644,0x718643][i%3],'cloth')
  }
  B(-2.129,1.669,8.484,.17,3.74,3.123,0x80634d,'brick')
  const garden=G.rand(773)
  for(let i=0;i<7;i++){
    const z=7.437+i*.376
    B(-2.011,1.687,z,.062,3.363,.055,walnut,'wood')
    B(-1.989,.281+i*.426,8.64,.034,.041,2.717,walnut,'wood')
    for(let k=0;k<6;k++){
      const t=1.746+1.485*sin((i+k*.615)*1.134)
      E(-1.93,t,z+.254*garden(),.321,.364+garden()*.649,.491,
        [0x66793f,0x999249,0xa15031,0x6e8139][(i+k)%4],'cloth',.152)
    }
  }
  C(.551,1.289,9,.131,2.69,.131,0x482e2a,'bark')
  for(let i=0;i<6;i++){
    tube(.553,1.164,9,.777+1.273*cos(i),1.94+.21*i,9+.22*sin(i),.042,0x664939,'bark')
    E(.777+1.273*cos(i),1.94+.21*i,9+.22*sin(i),.856,.749,.854,[0xb4432b,0xb76a39,0xcc9132][i%3],'cloth')
  }
  // Two layers of clipped hawthorn, brick, window reveals and the far lawn.
  B(0,-.071,3,84,.11,64,0x678144,'grass')
  B(10.31,.013,9,1.86,.081,26,0xb4997e,'paving')
  B(-2.023,.012,16.761,24,.08,1.892,0xb4997e,'paving')
  const rnd=G.rand(37)
  for(let i=0;i<31;i++){
    E(12.26,.392,-5.96+i,.744+rnd()*.51,.92+rnd()*.53,1.35,0x52612f,'cloth')
    E(-11+i,.411,19,1.47,.951+rnd()*.619,1.403,0x606f39,'cloth')
  }
  for(let [x,z] of [[14,3],[15,11],[-7,21],[1.43,25],[8,23]]){
    C(x,2.676,z,.296,5.86,.277,0x4c3426,'bark')
    for(let i=0;i<10;i++){
      const a=i*2.395,h=3.27+i*.281,u=x+1.459*cos(a),v=z+1.459*sin(a)
      tube(x,1.968+.2*i,z,u,h,v,.083,0x4c3829,'bark')
      E(u,h,v,2.792,1.546,2.731,[0x994128,0xa96c2c,0xc38328,0xa85b1f][i%4],'cloth',a)
    }
  }
  for(const [x,z,yaw] of [[24,7,-H],[-3.8,31,0]]){
    T(x,0,z,yaw)
    B(0,4.386,0,34,8.99,4.17,0x805d4b,'brick')
    B(0,8.93,0,34.11,.136,4.31,0x382d29)
    for(let j=0;j<3;j++)for(let i=-5;i<=5;i++){
      const u=2.966*i,h=1.575+2.877*j
      B(u,h,-2.147,1.528,1.626,.147,white)
      B(u,h,-2.223,1.373,1.469,.068,0x628398,'glass')
      B(u,h+.395,-2.274,1.377,.072,.067,white)
      B(u+.156,h,-2.273,.061,1.474,.065,white)
      B(u,h-.868,-2.291,1.621,.069,.328,oak)
    }
    P()
  }
}

function draw(){
  shell()
  lobby()
  lounge()
  bar()
}
// A separate little radio story. The two documents can be found in either
// order and survive a save at the door. Their text stays available afterwards.
const job=()=>window.game?.jobs?.arden||{}
let brewing=-1e6,printing=-1e6
function keep(k,value=true){
  game.jobs.arden={...job(),[k]:value}
  game.save?.()
}
function print(){
  keep('order')
  printing=game.time
  for(let n=0;n<5;n++){
    game.audio?.pulse(540,380,.118,.043,'triangle',.132*n,-.25)
    game.audio?.pulse(1113,1,.12,.091,'noise',.132*n+.061,-.25)
  }
  game.say(job().amended?'Both slips found   ·   Back to reception':'Check the note at the bar beyond the coffee machine',5)
}
function tea(){
  brewing=game.time
  keep('tea')
  game.audio?.pulse(811,1,1.42,.154,'noise',.047,0,.154,.67)
  game.audio?.pulse(1680,1,.749,.061,'noise',1.042,0,.036,.374)
  game.audio?.pulse(1934,1144,.119,.04,'triangle',1.837)
  game.say('Tea in a proper cup. There are spare biscuits by the till.',3)
}
function ring(){
  for(let n of [0,.26,1.416,1.676]){
    game.audio?.pulse(419,419,.188,.041,'sine',n)
    game.audio?.pulse(532,532,.188,.031,'sine',n)
  }
}
// The delegate pack gives a late porter and two bar shifts. The till
// slip stays accessible throughout the day, even when the counter shuts.
const hour=()=>window.game?.hour??15.5
const onNightDuty=()=>hour()<7||hour()>=23
const host=()=>onNightDuty()?'night porter':'receptionist'
function answer(t){
  if(t==='06.53'){
    keep('alarm',t)
    game.ui.card('souvenir','ARDEN   /   NIGHT SHEET','Ten minutes to spare',
      '<p>The '+host()+' pencils in the call and staples both slips to the night sheet.</p><p>“Apparently he used to take her to school on the back of his bike. They’d do the traffic report together. Two swans on the towpath, delays expected.”</p>',
      [['Test the double ring',ring],['Leave it on the night sheet']])
  }else{
    game.ui.card('souvenir','ARDEN   /   NIGHT SHEET','Check the slips',
      '<p>'+(t==='07.03'?'“He’d be looking for the station during the bulletin. Give him ten minutes to find it.”':'“That’s the time before the running order changed. What did they take out of the show?”')+'</p>',
      [['Try another time',question],['Check the paper copies']])
  }
}
function question(){
  game.ui.card('souvenir','ARDEN   /   NIGHT SHEET','When shall we ring?',
    '<p><b>Running order</b><br>07.00 &nbsp; Headlines &nbsp;·&nbsp; 3 minutes<br>07.03 &nbsp; First record &nbsp;·&nbsp; 4 minutes<br>07.07 &nbsp; Local travel</p><p><b>Change from the studio</b><br>Drop the record and go straight to travel after the headlines. Keep the news on time.</p><p>He wants ten minutes to find the station before his daughter starts.</p>',
    ['06.57','06.53','07.03'].map(t=>[t,()=>answer(t)]))
}
const desk={
  x:.506,z:5.142,
  get title(){return job().alarm?'The night sheet':'A wake-up call'},
  get text(){
    if(job().alarm)return 'A new line in biro. “06.53 &nbsp;·&nbsp; Wake the chap with the little radio. Give it a good long ring.”'
    return '“You’re with student radio, aren’t you? Could you help me with this one?”</p><p>The '+host()+' passes you a note. “My daughter’s reading the travel on breakfast for the first time. Please wake me ten minutes before she starts. She thinks I’ll sleep through it.”</p><p>'+
      (!job().order?'The running order is on the printer, left of the entrance.':!job().amended?'Check the change from the studio at the bar. Go past the coffee machine and turn right.':'You’ve got the running order and the change from the studio.')
  },
  get actions(){
    if(job().alarm)return [['Test the double ring',ring],['Step away']]
    if(job().order&&job().amended)return [['Work out the call time',question],['Check the copies']]
    return [['Have a look',()=>game.say(!job().order?'Printer   ·   Left as you come in':'Bar   ·   Past the coffee machine, then right',5)],['Later']]
  }
}
const printer={
  x:4.258,z:1.791,title:'The running order',
  text:'Westwood. Breakfast. First draft.</p><p><b>07.00</b> &nbsp; Headlines, three minutes.<br><b>07.03</b> &nbsp; First record, four minutes.<br><b>07.07</b> &nbsp; Travel around Coventry and Warwickshire.</p><p>“Check with the studio before you put this up. They’ve already rung the bar once.”',
  get actions(){return [[job().order?'Print another copy':'Print a copy for reception',print],['Leave it']]}
}
const amendment={
  x:-5.852,z:12.204,title:'A change from the studio',
  text:'Under the rail on the counter, half a till roll. “Breakfast show. No opening record. Go straight from the headlines to local travel. News still at seven.”</p><p>Someone’s added “I liked that one” and drawn a small, cross face.',
  get actions(){return [[job().amended?'Check the message':'Copy it for reception',()=>{
    keep('amended')
    game.say(job().order?'Both slips found   ·   Back to reception':'Find the printer by the front door',4)
  }],['Put it back']]}
}
const coffee={
  x:3.645,z:8.621,title:'Tea break',
  text:'A typed sign advises delegates to press firmly on the picture of the drink they require. Somebody has stuck a picture of a pint over “hot water”.',
  actions:[['Press firmly',tea],['Give it a miss']]
}
function animate(t){
  const who=(x,z,yaw,n)=>cast.person({x,z,y:.12,yaw:yaw+.063*sin(t*.9+n),seed:n,phase:n,staff:true,social:true,rest:1},0)
  const time=hour()
  for(const h of [true,false]){
    T(-3.527,2.092,h?6.966:6.949,0,0,time*(h?PI/6:tau))
    B(0,h?.065:.105,0,h?.031:.016,h?.166:.245,.011,h?ink:wine)
    P()
  }
  C(-3.527,2.092,6.933,.04,.026,.04,brass,'metal',0,H)
  who(.493,6.434,-.049,onNightDuty()?431:470)
  if((time>=12&&time<14)||time>=17.5){
    who(-7.494,12.34,H,305)
    who(-5.459,11.498,H-.113,427)
    who(-4.022,11.382,-H-.216,344)
  }else{
    B(-6.176,1.301,13.005,.132,.021,1.102,walnut,'wood')
    placard(-6.176,1.427,13.005,1.067,.214,time<12?'Open from noon':'Back at 17.30',wine,white,H)
  }
  if(job().tea){
    cup(3.308,1.104,8.684,true)
    const elapsed=t-brewing
    if(elapsed<1.69)C(3.32,1.267,8.685,.013,.162,.013,0x8a481d)
  }
  if(job().order){
    const reach=min(1,max(0,(t-printing)/.686))
    B(3.727+.139*reach,1.321,1.716,.275,.008,.213,white)
    for(let j=0;j<6;j++)B(3.694+.139*reach+j*.026,1.328,1.695,.012,.006,.13,ink)
  }
  if(job().alarm){
    placard(1.158,1.43,5.385,.314,.138,'06.53',cream,ink)
    B(-.119,1.085,5.176,.21,.012,.165,cream,'plain',-.17)
  }
}
const gate=rooms.worldPoint(b,0,-b.d/2)
rooms.add({...gate,yaw:b.yaw,name:'Arden',w,d,door:2.26,draw,animate,sound:'cafe',
  aliases:['Westwood','Arden House','Warwick Conferences','Arden Training and Conference Centre','reception','wake up call','coffee lounge'],
  lights:[
    [.063,2.68,3.243,.864],[.172,2.58,5.979,.991],[-4.912,2.428,6.41,.917],
    [-7.092,2.428,6.41,.82],[-3.411,2.574,1.834,.735],[4.614,2.711,1.682,.72],
    [6.757,2.63,4.858,.611],[5.042,2.707,8.693,.913],[5.361,2.625,12.86,.84],
    [1.413,2.717,12.176,.655],[-3.037,2.704,12.574,.668],[-6.92,2.42,12.79,1.184]
  ],
  blocks:[
    [-3.25,8.65,11.5,3.1],[-.051,6.148,5.412,1.906],[2.514,4.778,.611,.799],
    [-1.621,4.773,.621,.744],[-3.326,3.575,1.249,1.205],
    [-7.98,2.056,1.168,3.169],[-6.563,5.924,3.087,1.018],[-5.921,.154,2.126,.201],[-8.231,4.873,.742,.744],
    [-4.598,1.269,.596,.594],[-2.144,1.945,1.804,1.922],
    [2.9,1.791,2.652,1.667],[6.78,1.862,1.983,1.897],
    [7.75,8.221,1.419,8.915],[8.297,13.628,.619,.622],[2.851,6.887,.876,.599],
    [2.991,8.625,.856,2.26],[7.379,14.876,.531,.452],[5.797,13.947,1.945,1.971],
    [-7.46,12.802,3.017,5.177],[-4.784,11.447,2.09,.939],[-4.444,14.853,.581,.581],
    ...[0,1].flatMap(j=>[[.164-2.564*j,14.394,2.211,1.364],[.167-2.564*j,11.253,.949,1.386]])
  ],
  spots:[desk,printer,coffee,amendment],
  zones:[
    {name:'Lounge bar',contains:p=>p.x<2.5&&p.z>=10.2},
    {name:'Coffee lounge',contains:p=>p.x>=2.5&&p.z>6.98},
    {name:'Business Centre',contains:p=>p.x>3.462&&p.z<3.7},
    {name:'Arden reception',contains:p=>p.z<7.1}
  ]
})
})()
