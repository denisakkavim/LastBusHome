// SU South's west corner, autumn 2018. Both doors face into the Atrium.
// The diamond markings and amber edge predate the 2024 bar refit.
// Measurements, menus and patrons are interpretations. See UNION-SURVEY.md.
;(()=>{
'use strict'
const {PI,sin,cos,atan2}=Math,H=PI/2
const {box:B,ball:E,cyl:C,sign:L,push:T,pop:P,shadow:shade}=G
const coal=0x2d292a,black=0x161c24,navy=0x253e50,steel=0x687278,brass=0xb68a54,
  cream=0xffeed5,oak=0xb67c54,pale=0xe6be87,rose=0xc48883,mint=0x7eb5a2,
  pine=0x295357,coral=0xda967d,vanilla=0xf7e2aa,lemon=0xf4d66d,amber=0xffb449,
  leather=0x382c28,toast=0x98663e,porcelain=0xfffcf1,plum=0x713c53,
  colours=[rose,mint,lemon,plum,cream],sides=[-1,1]
const floor=[.12,4.62]
const tea='Curiositea',bar='Terrace Bar'
window.unionInterior.add('tea',({draw,animate,block,wall,lamp,zone,spot})=>{
  for(const n of [0,1]){
    zone(n,-14,6.5,24,13,n?bar:tea,n?'pub':'cafe')
    const tint=n?navy:vanilla
    wall(n,-25.9,6.5,.2,13,tint)
    wall(n,-2.10,6.5,.2,13,tint)
    wall(n,-17.35,12.90,17.3,.2,tint)
    wall(n,-3.65,12.90,3.3,.2,tint)
  }
  // Both entrances stand in line with the doors opposite.
  function entries(n){
    const y=floor[n],colour=n?navy:pine,wood=n?coal:mint
    B(-7,y+3.42,12.90,3.41,1.89,.20,colour)
    for(let s of sides){
      B(-7+s*1.71,y+1.267,12.88,.113,2.537,.24,wood,'wood')
      B(-7+s*2.416,y+1.218,12.771,1.154,2.401,.071,wood,'wood')
      B(-7+s*2.416,y+1.566,12.716,.904,1.436,.053,navy,'darkglass')
      C(-7+s*1.978,y+1.061,12.629,.041,.612,.041,brass,'metal')
    }
    B(-7,y+2.932,12.944,5.053,.874,.14,colour)
    L(-7,y+2.963,13.023,4.586,.584,n?'terrace bar':'C U R I O S I T E A',colour,cream,PI)
    B(-7,y+2.501,12.883,5.123,.057,.229,brass,'metal')
    B(-7,y+2.524,12.758,3.994,.019,.077,n?amber:cream,'lit')
    L(-7,y+2.771,12.775,1.18,.32,'EXIT   ↓',0x18744e,porcelain)
  }
  function plant(x,y,z,c){
    C(x,y+.117,z,.244,.233,.244,c)
    C(x,y+.219,z,.261,.049,.261,c)
    for(let j=0;j<7;j++){
      const a=j*2.399
      E(x+.069*cos(a),y+.307+j*.019,z+.069*sin(a),.081,.248,.058,[0x567f53,0x436944,0x72965d][j%3],'leaf',a,0,-.916+j*.285)
    }
  }
  function cup(x,y,z,c){
    C(x,y+.011,z,.207,.02,.207,c)
    C(x,y+.073,z,.114,.107,.114,c)
    C(x,y+.128,z,.094,.008,.094,0x603824)
    C(x+.073,y+.080,z,.052,.049,.028,c)
  }
  function seat(x,y,z,yaw,c,high=false){
    T(x,y,z,yaw)
    shade(0,.017,0,.97,1.11)
    const h=high?.789:.45
    for(let u of sides){
      for(let v of sides)B(.174*u,h/2,.174*v,.045,h,.041,high?coal:toast,'wood',0,-v*.06,u*.05)
      B(.182*u,h+.198,.195,.05,.434,.048,c,'wood',0,.07)
    }
    B(0,h,0,.455,.082,.431,high?0x686f79:c,'cloth')
    B(0,h+.368,.212,.453,.176,.04,c,'wood',0,.07)
    if(high){
      B(0,h+.40,.187,.214,.028,.006,pale)
      B(0,h+.40,.24,.214,.028,.006,pale)
      B(0,.282,-.186,.356,.039,.033,steel,'metal')
    }
    P()
  }
  function roundTable(x,y,z,c,h=.764,diam=.917){
    shade(x,y+.014,z,diam*2.24,diam*2.24)
    C(x,y+.031,z,diam*.52,.06,diam*.52,coal,'metal')
    C(x,y+.5*h,z,.069,h,.069,coal,'metal')
    C(x,y+h-.045,z,diam,.078,diam,c,'wood')
  }
  // The lower shop has a triangular wedge of back-of-house space.
  const slope=atan2(7.1,15)
  block(0,-18.375,8.988,16.66,.266,slope)
  block(0,-16.598,8.626,9.41,2.327,slope)
  // The outside door lines up with the gap between the tables. Keep a
  // clear 2.6 m opening and an uninterrupted path to the till.
  const tables=[-22.61,-18.92,-15.717,-9.417,-5.766]
  const frontage=[[-26,-13.8],[-11.2,-2]]
  for(const [a,b] of frontage)block(0,(a+b)*.5,.1,b-a,.20)
  for(const x of tables){
    block(0,x,1.644,2.330,1.381)
  }
  block(0,-4.049,7.932,2.28,4.39)
  block(0,-9.209,4.823,2.386,1.577,-.152)
  block(0,-24.028,3.642,.695,.725)
  function cakes(){
    T(-18.375,.12,8.988,slope)
    B(0,2.11,0,16.661,4.22,.228,mint)
    for(let i=-7;i<=7;i++)B(i,.536,-.141,.97,1.053,.062,pine,'wood')
    B(0,1.036,-.168,16.563,.094,.106,cream)
    for(let i=0;i<3;i++){
      const x=-1.583+i*2.747
      B(x,2.36,-.145,2.66,1.207,.066,pale,'wood')
      B(x,2.36,-.19,2.574,1.124,.032,0x203938)
      L(x,2.741,-.213,2.316,.217,['TEA & COFFEE','HOT CHOCOLATE','MILKSHAKES'][i],0x203938,cream)
      for(let j=0;j<3;j++)L(x,2.41-j*.225,-.213,2.293,.172,[
        ['Loose leaf tea','Chai latte','Flat white'],
        ['Extra special','Chocolate snowball','Hazelnut'],
        ['Salted caramel','Banoffee pie','Strawberry']
      ][i][j],0x203938,vanilla)
    }
    shade(1.45,.014,-1.648,12.42,3.81)
    B(1.45,.521,-1.648,9.212,1.033,.866,cream,'wood')
    for(let j=0;j<20;j++)B(-2.884+j*.451,.524,-2.10,.406,.859,.038,j%2?rose:0xdbb5a5,'wood')
    B(1.45,1.02,-1.65,9.406,.102,.996,toast,'wood')
    B(1.45,.958,-2.107,9.345,.025,.074,vanilla,'lit')
    // Cake case with exposed sponge, jam, buttercream and cherries.
    for(let s of sides){
      B(.496,1.383+s*.28,-1.668,2.738,.06,.773,pine)
      for(let t of sides)B(.496+s*1.326,1.392,-1.675+t*.333,.053,.564,.055,brass,'metal')
    }
    B(.496,1.361,-1.669,2.669,.018,.734,steel)
    for(let j=0;j<10;j++){
      const x=-.567+(j%5)*.526,y=j<5?1.141:1.379,c=[0x653522,lemon,cream,toast,pale][j%5]
      C(x,y,-1.675,.417,.023,.417,porcelain)
      for(let k=0;k<2;k++){
        C(x,y+.043+k*.07,-1.675,.296,.063,.296,c)
        C(x,y+.079+k*.07,-1.675,.291,.018,.291,k===0?plum:cream)
      }
      E(x,y+.179,-1.675,.05,.051,.050,0xb53542)
    }
    B(3.539,1.237,-1.615,1.411,.31,.611,steel,'metal')
    B(3.539,1.458,-1.615,1.43,.093,.658,pine)
    for(let i=0;i<5;i++)cup(3.009+i*.263,1.501,-1.623,colours[i])
    B(5.277,1.294,-1.889,.456,.406,.073,coal,'metal',0,-.23)
    B(5.277,1.294,-1.944,.392,.323,.014,0x294b56,'lit',0,-.23)
    for(let a of [-5.96,-4.68,6.995])for(let j=0;j<4;j++){
      const y=1.223+j*.364
      B(a,y,-.284,1.231,.052,.331,pale,'wood')
      for(let k=0;k<4;k++)C(a+(k-1.5)*.268,y+.155,-.294,.172,.239,.169,colours[(j+k)%5])
    }
    P()
  }
  function bakery(){
    B(-14,.04,6.50,24,.16,13,0xb08a64,'wood')
    B(-14,4.48,6.5,24,.28,13,0xf5ead9)
    // Window safety marks keep the front open to the campus outside.
    for(let [a,b] of frontage){
      const n=Math.round((b-a)*.5),step=(b-a-.08)/n
      for(let i=0;i<=n;i++){
        const x=a+.04+i*step
        B(x,2.227,.105,.079,4.224,.133,coal,'metal')
        if(i<n)for(let j=0;j<6;j++)B(x+(j+.5)*step/6,1.241,.124,.093,.093,.026,cream)
      }
      for(let y of [.174,.792])B((a+b)*.5,y,.116,b-a,.095,.143,coal,'metal')
    }
    B(-12.5,.126,1.119,2.451,.012,1.946,pine,'cloth')
    for(let s of sides)C(-12.5+1.366*s,1.203,.241,.044,.556,.045,brass,'metal')
    B(-12.5,2.671,.153,2.706,.126,.171,coal,'metal')
    B(-12.5,2.991,.111,2.673,.552,.123,pine)
    L(-12.5,2.937,.186,1.341,.33,'EXIT   ↓',0x18744e,porcelain,PI)
    for(let y of [3.313,4.275])B(-14,y,.116,23.895,.095,.143,coal,'metal')
    B(-14,3.816,.199,23.89,.92,.157,pine)
    L(-13.7,3.702,.286,6.404,.639,'C U R I O S I T E A',pine,cream,PI)
    for(let x of tables){
      roundTable(x,.12,1.62,cream)
      cup(x-.226,.886,1.637,mint)
      cup(x+.252,.886,1.671,rose)
      for(let s of sides)seat(x+s*.802,.12,1.668,-H*s,s>0?mint:rose)
    }
    T(-9.209,.12,4.823,-.152)
    roundTable(0,0,0,pale);plant(0,.764,0,mint)
    for(let s of sides)seat(s*.813,0,.015,-H*s,s<0?plum:lemon)
    P()
    for(let j=0;j<2;j++){
      const z=6.739+j*2.403
      B(-2.681,.47,z,.913,.616,2.159,0x836457,'cloth')
      B(-2.41,1.098,z,.32,.78,2.172,rose,'cloth')
      B(-2.886,.729,z,.788,.179,2.153,rose,'cloth')
      roundTable(-3.837,.12,z,cream,.773,.851)
      cup(-3.822,.894,z,rose)
      seat(-4.61,.12,z,H,mint)
    }
    // Framed botanical prints inside the alcove.
    for(let j=0;j<7;j++){
      const z=5.371+j*.875,y=2.318+.2*(j%2)
      B(-2.235,y,z,.055,.852,.703,oak,'wood')
      B(-2.272,y,z,.038,.779,.628,cream)
      for(let s of sides)E(-2.303,y-.1,z+.064*s,.033,.262,.11,pine,'plain',0,-.4*s)
      E(-2.312,y+.121,z,.033,.293,.221,colours[j%4])
    }
    // Small-scale draped bunting. Side-on triangles carry their own back face.
    for(let i=0;i<5;i++){
      const x=-24+i*4.527
      for(let j=0;j<11;j++){
        const X=x+.42*j,y=3.756-.41*sin(j*.286)
        const a=[X,y,3.066],b=[X+.363,y-.021,3.066],c=[X+.172,y-.348,3.073]
        G.tri(a,b,c,colours[(i+j)%5]);G.tri(b,a,c,colours[(i+j)%5])
      }
      B(x+1.3,3.914,3.822,.034,.85,.034,steel)
      G.cone(x+1.3,3.325,3.822,.68,.434,.68,porcelain)
      E(x+1.3,3.118,3.822,.226,.123,.218,vanilla,'lamp')
    }
    T(-24.028,.12,3.642)
    C(0,.303,0,.445,.606,.445,pine)
    plant(0,.606,0,cream)
    P()
    T(-25.779,.12,2.981,H)
    B(0,2.167,0,2.069,1.807,.058,mint)
    B(0,2.167,-.034,1.944,1.794,.039,0x233833)
    L(0,2.774,-.073,1.841,.302,'TEA OF THE WEEK',0x233833,porcelain)
    L(0,2.311,-.073,1.761,.29,'APPLE &',0x233833,coral)
    L(0,1.998,-.073,1.761,.311,'CINNAMON',0x233833,coral)
    L(0,1.579,-.073,1.542,.192,'Ask for a pot',0x233833,porcelain)
    P()
    cakes()
  }
  // First floor. Leave one straight aisle between the atrium doors and the balcony.
  const panes=[[-25.83,-22.78],[-19.96,-8.7],[-5.3,-2.15]]
  const sofas=[[-17.68,1],[-12.13,-1]],stools=[[-19.72,8.68],[-4.17,6.257],[-4.17,9.515]]
  for(let [a,b] of panes)block(1,(a+b)/2,3.47,b-a,.139)
  for(let [x,s] of sofas)block(1,x,4.744,4.511,2.517)
  for(let [x,z] of stools)block(1,x,z,2.112,1.307)
  block(1,-14,.126,23.9,.152)
  block(1,-24.321,8.852,3.208,7.75)
  block(1,-17.633,11.478,10.218,2.614)
  for(let x of [-24,-15.5,-11,-4.04])block(1,x,1.58,1.987,1.225)
  for(let x of [-18.68,-9.36])block(1,x,7.17,.375,.45)
  function terrace(){
    T(0,4.62,0)
    B(-14,.004,6.535,23.91,.008,12.899,0xb18664,'wood')
    B(-14,.013,1.764,23.884,.014,3.391,0x897e78,'paving')
    B(-14,4.68,6.47,24,.24,13,0x262933)
    B(-14,4.301,.137,23.96,.612,.233,black,'metal')
    B(-14,4.41,1.837,23.86,.065,3.047,coal,'wood')
    for(let i=0;i<=16;i++){
      const x=-25.78+1.47*i
      C(x,.564,.115,.057,1.086,.057,steel,'metal')
      C(x,1.047,.115,.077,.083,.077,brass,'metal')
      if(i%4===0)C(x,2.151,.264,.163,4.31,.163,coal,'metal')
    }
    for(let y of [.128,.973,1.119])B(-14,y,.13,23.825,.041,.052,y>1?brass:steel,'metal')
    B(-8.21,1.184,.143,.187,.081,.094,black,'metal')
    E(-8.309,1.184,.143,.075,.074,.087,steel)
    for(let x of [-24,-15.5,-11,-4.04]){
      roundTable(x,.02,1.562,steel,1.04,.734)
      for(let s of sides)seat(x+.741*s,.02,1.606,-s*H,coal,true)
      C(x,1.068,1.577,.119,.03,.119,coal)
    }
    for(let [a,b] of panes){
      const size=b-a,n=Math.ceil(size/1.91),step=size/n
      for(let i=0;i<=n;i++)B(a+i*step,2.25,3.473,.043,4.5,.042,black,'metal')
      for(let y of [.047,3.564])B((a+b)*.5,y,3.473,size,.078,.083,black,'metal')
      for(let x=a+.185;x<b-.178;x+=.211)for(let s of sides)for(let t of sides){
        B(x+s*.097,1.334+t*.106,3.47,.297,.028,.012,porcelain,'plain',0,0,-s*t*.83)
      }
    }
    // Folding shutters gather at the ends of each opening.
    for(let x of [-22.917,-19.833,-8.794,-5.206]){
      for(let j=0;j<5;j++)B(x+(j-2)*.055,1.734,3.441,.054,3.468,.252,coal,'wood',.451)
      C(x,1.173,3.634,.036,.604,.036,steel,'metal')
    }
    B(-14,4.068,3.47,23.871,.998,.195,navy)
    L(-7,3.847,3.576,2.66,.351,'THE TERRACE',navy,cream,PI)
    for(let x of [-18.68,-9.36])B(x,2.306,7.17,.375,4.61,.45,navy)
    for(let [x,s] of sofas){
      // Tucked, buttoned leather seating with a single return.
      shade(x,.024,4.169,6.673,3.221)
      B(x,.314,3.993,4.182,.312,.858,leather,'cloth')
      B(x,.766,3.741,4.183,.614,.312,leather,'cloth',0,.093)
      B(x-s*1.671,.314,5.042,.831,.312,1.287,leather,'cloth')
      B(x-s*1.965,.748,5.042,.275,.624,1.288,leather,'cloth')
      for(let i=-2;i<=2;i++){
        for(let v of sides)C(x+i*.953,.089,3.991+.329*v,.076,.166,.076,toast,'wood')
        B(x+i*.806,.481,4.149,.797,.141,.662,0x473935,'cloth')
        for(let k=0;k<2;k++)for(let v of [-1,0,1])E(x+i*.805+v*.258+.061*k,.676+.224*k,3.905-.021*k,.046,.046,.026,black)
      }
      for(let v of sides)C(x-s*1.671+.32*v,.089,5.555,.077,.166,.077,toast,'wood')
      for(let v of sides){
        roundTable(x+s*.305+.822*v,.016,5.219,cream,.631,.98)
        cup(x+s*.299+.862*v,.65,5.316,porcelain)
      }
    }
    for(let [x,z] of stools){
      shade(x,.027,z,2.211,2.282)
      for(let s of sides)for(let t of sides)B(x+.461*s,.554,z+.461*t,.061,1.074,.061,steel,'metal')
      B(x,1.048,z,1.024,.076,1.024,steel,'metal')
      B(x,1.091,z,1.025,.044,1.025,pale,'wood')
      for(let s of sides)seat(x+.836*s,.01,z,-s*H,leather,true)
      B(x,1.184,z,.204,.141,.091,cream)
    }
    B(-23.124,.571,8.875,.61,1.102,7.758,leather,'wood')
    B(-17.703,.571,10.49,10.249,1.102,.633,leather,'wood')
    B(-12.704,.602,11.432,.241,1.12,2.524,oak,'wood')
    B(-17.703,.566,12.433,10.249,1.102,.577,leather,'wood')
    B(-24.423,.566,5.198,2.677,1.102,.327,leather,'wood')
    // The timber, low amber strip and foot rail continue around the corner.
    for(let i=0;i<2;i++){
      const length=i?10.227:5.18
      if(i)T(-17.687,0,10.167,0)
      else T(-22.817,0,7.59,H)
      B(0,.615,0,length,1.024,.069,oak,'wood')
      for(let j=0;j<5;j++)for(let k=0;k<3;k++)B((k-1)*length/3,.208+j*.192,-.041,length/3-.011,.188,.035,(j+k)%2?pale:0xe0ae79,'wood')
      B(0,1.081,-.075,length,.049,.115,0xff9633,'lamp')
      B(0,1.156,.232,length+.151,.103,.97,0x574840,'wood')
      B(0,.206,-.233,length,.054,.048,steel,'metal')
      for(let u of sides){
        const x=length*.273*u
        B(x,1.186,.041,.876,.057,.372,steel,'metal')
        C(x,1.472,.091,.074,.597,.074,steel,'metal')
        B(x,1.787,.084,.742,.071,.079,steel,'metal')
        for(let j=0;j<3;j++){
          const X=x+.286*(j-1)
          C(X,1.742,.052,.064,.325,.064,brass,'metal')
          E(X,1.813,-.027,.154,.16,.06,[plum,lemon,coral][j])
        }
      }
      P()
    }
    for(let i=0;i<3;i++){
      const x=-21.208+3.336*i
      // Small textured back-bar panes pick up the warm shelf lighting.
      for(let u=-4;u<=4;u++)for(let v=0;v<4;v++)
        B(x+u*.365,1.449+.348*v,12.755,.351,.332,.049,(u+v)%3?0xb3aa90:0xa49c80,'metal')
      for(let u of sides)B(x+1.614*u,1.92,12.335,.049,1.72,.062,black,'metal')
      for(let y of [1.289,1.789,2.289]){
        B(x,y,12.492,3.231,.056,.366,oak,'wood')
        B(x,y-.029,12.351,3.227,.017,.056,amber,'lit')
        for(let j=0;j<11;j++){
          const X=x+(j-5)*.244,c=[pine,toast,brass,steel,plum][(i+j)%5]
          C(X,y+.154,12.467,.139,.242,.141,c)
          C(X,y+.329,12.467,.047,.114,.048,c)
          B(X,y+.161,12.393,.093,.111,.012,cream)
        }
      }
      B(x,3.442,12.523,2.657,1.358,.184,black)
      const screen=0xc2d1ee
      B(x,3.442,12.404,2.516,1.216,.089,screen,'lit')
      L(x,3.761,12.353,2.389,.364,['COCKTAILS','BUS STOP','ON TAP'][i],screen,navy)
      L(x,3.366,12.353,2.306,.243,['PASSION FRUIT   /   LIME','HAPPY HOUR','CIDER   •   LAGER   •   PURPLE'][i],screen,plum)
      L(x,3.041,12.353,2.306,.243,['GINGER   /   MINT','AFTER LECTURES','BITTER   •   STOUT'][i],screen,navy)
    }
    // Hatch to the service area, louvre above and two monitor speakers.
    T(-25.781,0,8.53,H)
    B(0,1.191,-.04,2.336,2.38,.105,cream)
    B(0,1.184,-.12,2.062,2.257,.105,0x364957)
    B(0,1.823,-.23,1.732,.671,.091,0xa9aba9,'metal')
    B(0,1.371,-.305,1.923,.097,.449,coal,'metal')
    B(0,2.945,-.091,2.087,.536,.149,steel,'metal')
    for(let i=0;i<7;i++)B(0,2.731+.071*i,-.182,1.966,.029,.016,0xc2c2b9)
    for(let s of sides){
      B(s*2.923,3.242,-.225,.635,1.079,.372,black)
      E(s*2.923,3.047,-.421,.396,.396,.054,coal)
      E(s*2.923,3.473,-.421,.188,.188,.052,coal)
    }
    P()
    for(let x of [-22.06,-18.21,-14.36,-10.51,-6.66]){
      for(let j=-1;j<=1;j++)for(let k=-2;k<=2;k++)
        B(x+1.284*j,4.431,8.147+1.522*k,1.274,.211,1.507,x< -11?0x8a959a:0xb4b6b5,'metal')
      for(let z of [5.194,8.147,11.229]){
        C(x,4.326,z,.236,.077,.236,steel,'metal')
        C(x,4.28,z,.192,.021,.192,cream,'lamp')
      }
    }
    B(-14.361,4.238,12.417,19.093,.049,.154,cream,'lit')
    B(-7,4.219,6.624,9.417,.575,1.912,0xece8dd)
    B(-7,3.916,5.809,9.234,.03,.067,cream,'lit')
    P()
  }
  draw(()=>{entries(0);entries(1);bakery();terrace()})
  for(let x of [-20,-13,-6]){
    lamp(x,2.721,4.079,1.32)
    lamp(x,7.587,6.753,1.371)
  }
  lamp(-14.307,2.322,8.37,1.235)
  lamp(-4.27,2.825,8.087,1.263)
  lamp(-17.487,6.652,10.193,1.761)
  lamp(-22.886,6.7,7.611,1.448)
  // Keep titles stable for the field book. Re-read the till and the balcony
  // on every inspection, including a continued save from the front door.
  function counter(n,x,z,title,read){
    Object.defineProperties(spot(n,x,z,title),{
      text:{get:()=>read()[0]},actions:{get:()=>read()[1]}
    })
  }
  const cafeOpen=h=>h>=9&&h<18,barOpen=h=>h>=16||h<1
  const cups=()=>window.game?.jobs?.twoCups
  const leave=['Leave it for now']
  function sip(){
    game.audio?.snippet('mug')
    game.say('There’s a little tide mark of chocolate where the cream used to be.',4)
  }
  function order(order){
    game.jobs.twoCups={order}
    game.save()
    game.audio?.snippet('mug')
    game.say('Take the second cup upstairs. Through Terrace Bar, out to the balcony.',6)
  }
  counter(0,-13.233,7.753,'The second cup',()=>{
    const q=cups()
    if(q&&!q.take)return ['One for you and one for the student in headphones. Upstairs, on the balcony through Terrace Bar. You can take the lift in the Atrium.',[['Mind the lids']]]
    if(!cafeOpen(window.game?.hour??12))return ['The sponge has gone back in the fridge. A scrap of till roll on the counter promises hot chocolate from nine in the morning until six.',[['Leave the lights off']]]
    if(q)return ['The person at the till remembers you. “Just the one this time? And did they ever get that noise they were after?”',[['One hot chocolate',sip],leave]]
    return ['“Can you do us a favour? My flatmate’s recording up on the Terrace Bar balcony. Missed lunch. Again.” Two paper cups are waiting on the counter. “Put whatever you’re having in both. It’s on me.”',
      [['Two hot chocolates',()=>order('hot chocolate')],['Two cups of tea',()=>order('tea')],['Just the one, thanks',sip],leave]]
  })
  function handOver(take){
    const q=cups()
    if(!q||q.take)return
    q.take=take
    game.save()
    game.audio?.snippet(take)
    game.say(take==='mug'?'Two cups on the rail. “That’s my sound of the Piazza, then.”':'The bus pulls off. “Got it. Now, can you get this lid off?”',5)
  }
  counter(1,-8.21,1.313,'Headphones on the rail',()=>{
    const q=cups()
    if(!q)return ['A cable snags on your sleeve. There’s a recorder wedged between the bars and a note in the battery compartment. “Gone to ask about my drink. Curiositea, downstairs.”',[['Untangle the cable']]]
    if(q.take)return ['A message has appeared on your phone. “Thanks for the '+q.order+'. Here’s the clip. Ignore my stomach in the background.”',[['Play it back',()=>game.audio?.snippet(q.take)],['Put the phone away']]]
    return ['The student slides one ear off. “You absolute hero. Can you hear that?” A bus exhales at the interchange. You put the '+q.order+' down on the rail with a hollow double knock. “Hang on, which one shall we keep?”',
      [['Keep the cups',()=>handOver('mug')],['Keep the bus',()=>handOver('bus')],leave]]
  })
  const interchange='University Interchange'
  function markStop(){
    const platform=bus.platforms.find(p=>p.name===interchange)
    if(!platform)return
    game.navigate(platform)
    game.say('University Interchange marked on the map. Back out by the Atrium.',5)
  }
  counter(1,-16.562,9.562,'Bus Stop',()=>{
    const h=window.game?.hour??18
    const intro=barOpen(h)?'“Happy hour’s called Bus Stop. It’s amazing how many people miss theirs.” A phone slides across the bar.':'A flyer for Bus Stop happy hour. The shutters go up at four. You check the buses on your phone.'
    // Report measured route distance, never an invented arrival time.
    const lines=['U1','11'].map(line=>{
      let distance=Infinity
      for(let c of window.bus?.cars||[])if(c.route===line){
        const stop=c.run.calls.find(p=>p.name===interchange)
        if(stop&&c.s<=stop.s)distance=Math.min(distance,stop.s-c.s)
      }
      return line+'   ·   '+(distance===Infinity?'No bus approaching':distance<8?'At the interchange':distance<1000?Math.ceil(distance)+' m away':(distance/1000).toFixed(1)+' km away')
    })
    return [intro+'</p><p>Nearest buses approaching the University Interchange<br>'+lines.join('<br>'),[['Mark the interchange',markStop],['Stay a bit longer']]]
  })
  animate(t=>{
    const h=window.game?.hour??14
    const person=(n,x,z,yaw,seed)=>cast.person({x,y:floor[n]+.012,z,yaw,seed,speed:0,phase:t*.42+seed,rest:1,social:true},1)
    if(cafeOpen(h)){
      person(0,-15.378,9.521,.442,136)
      if(h>=11){
        person(0,-15.816,6.799,PI+.442,71)
        person(0,-16.994,6.334,PI+.241,99)
      }
    }
    if(cups()&&!cups().take)person(1,-8.254,.869,PI-.57,149)
    if(barOpen(h)){
      person(1,-17.937,11.314,0,332)
      if(h>=17||h<1){
        person(1,-18.336,9.423,PI-.25,318)
        person(1,-12.661,1.079,.121,45)
        person(1,-13.478,1.201,1.218,55)
      }
    }
  })
})
})()
