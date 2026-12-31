// Mill Weir • Closing time. Original room plans, frontages by Dee.
// Research and qualifications are in NIGHTLIFE.md. Local +Z is inward.
(() => {
'use strict'
const {box:B,cyl:C,ball:E,sign:S,push:T,pop:P,shadow:shade}=G
const {sin,cos,PI,max,min,abs}=Math, Q=PI/2, sides=[-1,1]
const ink=0x12111a, iron=0x29282d, silver=0xb3b5b9, white=0xf4f3e9, cream=0xfce5bc,
  amber=0xffc551, red=0xcc2825, rose=0xff325f, mint=0x30f6c5, sky=0x2ca9fd, blue=0x2968ea,
  violet=0xb047e2, plum=0x3f2141, plumLight=0x8f416d, brick=0x853e32, oak=0x995435, gold=0xcc8843,
  pine=0x25644d, walnut=0x462922, wine=0x6d2534
const clip=(v)=>min(1,max(0,v))
const mascot=(x,y,z,yaw,seed,lod=1)=>cast.person({x,y,z,yaw,seed,rest:1,social:true},lod)
function add(name,offset,a){
  let b=atlas.buildings.find(o=>o.venue===name)
  if(!b)throw Error('No venue lot for '+name)
  const {x,z}=rooms.worldPoint(b,offset(b.w),-b.d/2-.515)
  rooms.add({name,x,z,yaw:b.yaw,...a})
}
function plaque(x,y,z,w,h,text,bg=ink,fg=cream,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.047,h+.047,.061,bg)
  S(0,0,-.039,w,h,text,bg,fg)
  P()
}
function shell(w,d,h,col,door,mat='plain'){
  B(0,h+.088,d/2,w,.176,d,iron)
  for(let s of sides){
    B(s*(w/2+.09),h/2,d/2,.18,h,d,col,mat)
    B(0,h/2,s<0?-.09:d+.09,w,h,.18,col,mat)
    B(s*(w/2-.026),.214,d/2,.092,.207,d,ink)
  }
  T(0,.12,.075,PI)
  B(0,1.226,0,2.31,2.452,.119,ink)
  for(let k of sides){
    B(k*.565,1.214,-.074,1.069,2.383,.098,door)
    B(k*.565,1.596,-.14,.782,1.097,.061,0x303844,'darkglass')
    B(k*.565,1.064,-.191,1.011,.107,.121,silver,'metal')
    B(k*.565,.181,-.144,1.029,.274,.049,iron,'metal')
  }
  plaque(0,2.653,-.045,1.423,.325,'↓   EXIT',0x186740,white)
  B(0,2.849,-.087,1.386,.04,.118,0x86f7bb,'lit')
  P()
}
function flat(w,d,col,material='plain'){B(0,.04,d/2,w,.16,d,col,material)}
function counter(u,y,v,span,finish,neon,angle){
  T(u,y,v,angle)
  B(0,1.227,2.131,span,2.414,.227,iron,'metal')
  B(0,.57,.139,span,1.123,.719,finish,'wood')
  B(0,1.097,.096,span+.048,.127,.874,ink)
  B(0,1.007,-.246,span,.053,.046,neon,'lit')
  B(0,.171,-.246,span,.026,.046,neon,'lit')
  for(let y of [1.22,1.873]){
    B(0,y,1.913,span,.091,.366,silver,'metal')
    for(let j=0;j<span*3-1;j++){
      const a=.397-span/2+j*.331
      C(a,y+.194,1.864,.133,.316,.133,[pine,brick,plum,blue,gold][j%5],'metal')
      C(a,y+.395,1.864,.063,.131,.068,j%2?mint:gold)
      C(a,y+.223,1.864,.14,.153,.143,j%2?cream:neon)
    }
  }
  for(let s of sides){
    let a=s*span*.257
    B(a,1.367,.108,.487,.393,.179,ink,'metal',0,-.182)
    for(let j=1;j<5;j++)C(a+s*j*.211,1.257,.086,.105,.197,.098,white,'metal')
  }
  mascot(.46,0,1.263,.133,522,0)
  P()
}
function banquette(x,y,z,angle,width,col){
  T(x,y,z,angle)
  B(0,.201,0,width,.426,.74,ink)
  B(0,.435,0,width,.19,.741,col,'cloth')
  B(0,.803,.274,width,.752,.291,col,'cloth',0,.105)
  for(let i=1;i<width*3;i++)E(-width/2+i*.327,.857,.129,.046,.047,.049,silver)
  for(let s of sides)B(s*(width/2-.109),.476,0,.22,.51,.792,col,'cloth')
  C(0,.333,-.847,.112,.65,.112,iron,'metal')
  C(0,.64,-.847,.827,.079,.827,ink,'metal')
  for(let s of sides)C(s*.144,.766,-.793+s*.062,.092,.177,.091,s===1?red:amber)
  P()
}
function turntable(u,y,v,length,tint,angle=0){
  T(u,y,v,angle)
  B(0,.595,0,length,1.21,.931,ink)
  for(let i=0;i<3;i++)B(0,.772-i*.167,-.475,length,.059,.035,tint,'lit')
  for(let s of sides){
    C(s*.627,1.233,-.058,.568,.077,.566,iron)
    C(s*.627,1.278,-.058,.198,.023,.196,tint,'lit')
    B(s*(length/2+.407),.933,0,.764,1.876,.698,iron,'metal')
    for(let j=0;j<2;j++){
      C(s*(length/2+.407),.486+j*.807,-.362,.61,.095,.61,ink,'metal',0,Q)
      C(s*(length/2+.407),.486+j*.807,-.426,.268,.067,.268,0x4d4953,'metal',0,Q)
    }
  }
  mascot(0,0,.916,0,627,0)
  P()
}
function spot(x,z,title,text,actions){return {x,z,title,text,actions}}
let lampMode=0,shotTime=-9
// No. 24 Victoria Terrace. Keep the existing map pin 515 mm forward of
// the glazing. The inside and outside are one mesh, even around the bend.
{
  const shop=atlas.buildings.find(o=>o.venue==="Vialli's")
  const sill=.515, door=shop.entry, w=shop.w, d=shop.d+sill
  const berry=0xa51d26, rust=0x631d24, paper=0xe2d9c2, steel=0x899395,
    wall=0xb7b2a6, chrome=0xc1c4c3, flour=0xffefca, toast=0xe4a842, charcoal=0x292a2d
  const menu=[['PIZZAS','Margherita','Farmhouse','Pepperoni'],['BURGERS','Quarter pound','Chicken fillet','Triple cheese'],
    ['KEBABS','Chicken shish','Doner meat','Mixed kebab'],['CHIPS','Large chips','Cheesy chips','Nuggets']]
  function casework(){
    // Tiles and a dropped ceiling on a metal grid. The little strip of
    // threshold outside the room is the lower step of the shopfront.
    const R=shop.radius,left=w/2-R,start=R+sill,slab=0xa19a8a
    B(-R/2,.04,(d+sill)/2,w-R,.16,d-sill,slab,'stone')
    B(left+R/2,.04,(d+start)/2,R,.16,d-start,slab,'stone')
    const edge=i=>[left+R*sin(i*PI/12),.12,start-R*cos(i*PI/12)]
    for(let i=0;i<6;i++)G.tri([left,.12,start],edge(i+1),edge(i),slab,'stone')
    for(let i=-5;i<=5;i++){
      const x=i*.68,z=x<=left?sill:start-Math.sqrt(R*R-(x-left)**2)
      B(x,.122,(z+11.05)/2,.008,.004,11.05-z,0x594e48)
    }
    for(let j=1;j<16;j++){
      const z=j*.68,x=z>=start?w/2:left+Math.sqrt(R*R-(z-start)**2)
      B((x-w/2)/2,.122,z,x+w/2,.004,.009,0x615850)
    }
    B(door,.126,.997,1.781,.012,1.293,0x464345,'cloth')
    for(let j=0;j<12;j++)B(door,.133,.437+.1*j,1.758,.004,.013,0x343237)
    B(0,3.309,d*.5,w,.163,d,wall)
    for(let i=-6;i<=6;i++)B(i*.604,3.212,5.769,.019,.037,11.48,0xddd6c8)
    for(let j=0;j<19;j++)B(0,3.208,.374+.604*j,w,.04,.019,0xd2c9bd)
    for(let x of [-1.815,1.815])for(let z of [1.89,4.303,8.54]){
      B(x,3.171,z,1.214,.082,.587,steel,'metal')
      B(x,3.125,z,1.163,.024,.525,0xffe6c6,'lit')
      for(let i=-4;i<=4;i++)B(x+.125*i,3.107,z,.017,.044,.537,chrome,'metal')
    }
    B(-3.969,1.656,d/2,.155,3.193,d,0xe0d8c2)
    B(-3.861,1.514,3.63,.077,.139,6.291,berry)
    B(-3.816,1.623,3.63,.027,.037,6.291,rust)
    B(-3.865,.672,3.64,.088,1.086,6.314,0x9b795a,'wood')
    B(0,1.61,11.34,w,3.221,.211,wall)
    B(0,1.61,d-.061,w,3.221,.12,berry)
    B(3.959,1.632,11.107,.078,3.228,8.82,0x8a8279)
    for(let j=0;j<4;j++){
      B(3.936,1.348,7.75+j*2.229,.122,1.791,2.172,0x42484d,'darkglass')
      for(let i=0;i<6;i++)B(3.999,1.187+.157*i,7.75+j*2.229,.045,.027,2.146,0x776957,'metal')
      B(3.902,.818,7.75+j*2.229,.131,.423,2.154,rust)
    }
    T(door,2.736,.659,PI)
    plaque(0,0,0,1.115,.283,'EXIT ↓',pine,white)
    P()
    for(const [x,z,width,angle] of [[.491,.926,2.953,0],[3.609,4.443,4.323,Q]]){
      T(x,0,z,angle)
      B(0,.687,0,width,1.093,.19,rust)
      B(0,1.155,.094,width,.091,.587,0xa27b53,'wood')
      B(0,1.146,.391,width,.053,.042,chrome,'metal')
      P()
    }
    B(-3.608,1.151,3.666,.599,.094,5.081,0x996c44,'wood')
    for(const s of sides)for(let j=0;j<3;j++){
      const x=s*(s<0?3.164:2.986),z=2.808+j*1.204
      shade(x,.133,z,.594,.559)
      C(x,.179,z,.338,.091,.338,iron,'metal')
      C(x,.509,z,.079,.665,.079,silver,'metal')
      C(x,.533,z,.263,.035,.263,steel,'metal')
      C(x,.823,z,.418,.188,.418,berry,'cloth')
      C(x,.789,z,.428,.022,.428,chrome,'metal')
    }
    // Three little framed advertisements on the party wall.
    for(const [z,copy,price] of [[1.93,'Lunch deal','£3.50'],[3.54,'Any two','£6.95'],[5.15,'Large chips','£2.00']]){
      T(-3.799,2.267,z,Q)
      B(0,0,0,1.17,1.04,.054,charcoal)
      B(0,0,-.037,1.077,.946,.029,berry)
      S(0,.31,-.057,1.019,.216,copy,berry,white)
      if(z<2)burger(0,.026,-.111,.46)
      else if(z<5){
        for(let i=0;i<2;i++){
          T((i-.5)*.25,.02-.085*i,-.117-.039*i,0,0,.292-i*.752)
          C(0,0,0,.414,.041,.414,toast,'plain',0,Q)
          C(0,0,-.025,.348,.033,.348,flour,'plain',0,Q)
          for(let j=0;j<5;j++)C(.113*sin(j*1.256),.113*cos(j*1.256),-.044,.072,.011,.072,berry,'plain',0,Q)
          P()
        }
      }else{
        for(let j=-3;j<=3;j++)B(j*.044,.066+.017*sin(9*j),-.103,.039,.291,.019,j%2?toast:cream,'plain',0,0,-j*.104)
        B(0,-.094,-.131,.298,.206,.053,paper)
        S(0,-.094,-.161,.245,.106,'Vialli’s',paper,berry)
      }
      S(0,-.341,-.057,.729,.178,price,berry,cream);P()
    }
    // Next to the bin at half two, with the person you've just met.
    B(2.21,.537,1.577,.572,.817,.533,0x4a4a48,'metal',-.441)
    B(2.21,.973,1.577,.586,.086,.544,iron,'metal',-.441)
    B(2.21,1.017,1.577,.394,.012,.346,ink,'plain',-.441)
    T(2.21,.79,1.577,PI-.441);S(0,0,-.275,.403,.114,'LITTER',iron,white);P()
    B(-3.57,1.223,2.761,.232,.013,.111,flour,'plain',.337)
    for(let i=0;i<4;i++)B(-3.64+.029*i,1.231,2.762,.006,.004,.071,0x366577,'plain',.337)
    shaker(-3.617,1.201,2.964)
    // Two abandoned ketchup sachets, a paper bag with a folded top, and
    // the open box of nuggets under the window by the bin.
    T(1.366,1.206,1.096,-.431)
    for(const k of sides){
      B(k*.076,0,0,.106,.009,.079,paper,'plain',k*.33)
      B(k*.076,.006,0,.081,.009,.071,berry,'plain',k*.33)
    }
    P()
    T(3.491,1.202,4.178,.203)
    B(0,.141,0,.21,.284,.128,0xcda474,'cloth')
    B(0,.295,-.023,.217,.059,.071,0xb68551,'cloth',0,.591)
    S(0,.113,-.071,.189,.056,'Vialli’s',0xcda474,rust)
    P()
    T(1.682,1.204,1.044,.241)
    B(0,.032,0,.279,.061,.187,paper)
    B(0,.117,-.109,.291,.191,.016,paper,'plain',0,-.255)
    for(let j=0;j<6;j++)E((j%3-1)*.079,.077,j<3?.043:-.043,.071,.047,.075,j%2?0xb56d2a:toast)
    P()
  }
  function burger(x,y,z,size){
    E(x,y+.169*size,z,size,.374*size,.089,toast)
    for(let i=0;i<3;i++)E(x+(i-1)*size*.205,y+size*(.24+.034*sin(i)),z-.042,.024,.012,.014,cream)
    for(const [h,c] of [[.021,0x5b793b],[-.057,red],[-.136,0x56352a],[-.245,toast]])
      E(x,y+h*size,z-.002,size,.18*size,.094,c)
  }
  function shaker(x,y,z){
    C(x,y+.071,z,.069,.142,.069,paper)
    C(x,y+.15,z,.077,.038,.077,steel,'metal')
    E(x,y+.168,z,.071,.027,.071,chrome,'metal')
  }
  function oven(){
    B(0,.599,10.556,7.91,.959,1.241,steel,'metal')
    B(0,1.1,10.55,7.921,.123,1.335,chrome,'metal')
    for(let i=-5;i<=5;i++){
      B(i*.698,1.929,11.208,.026,1.64,.022,steel,'metal')
      B(i*.698,.655,9.894,.537,.047,.072,iron)
    }
    B(-2.486,1.638,10.598,2.227,.959,1.296,0x565960,'metal')
    for(let j=0;j<2;j++){
      const y=1.398+.432*j
      B(-2.592,y,9.903,1.813,.342,.081,ink)
      B(-2.588,y,9.846,1.619,.179,.032,0xc95c2b,'lit')
      B(-2.58,y+.098,9.77,1.773,.047,.049,chrome,'metal')
      for(let i=0;i<2;i++)C(-1.586,y+.142*i-.074,9.937,.11,.096,.11,steel,'metal',0,Q)
    }
    for(let j=0;j<2;j++)for(let i=0;i<10-4*j;i++){
      B(-2.931+j*.884,2.158+i*.066,10.439,.78,.063,.78,i%2?paper:0xbd9864,'plain',.17*sin(4*i))
    }
    B(1.188,2.813,10.363,4.639,.511,1.615,chrome,'metal')
    B(1.188,2.551,10.363,4.631,.078,1.656,iron)
    for(let j=0;j<12;j++)B(-.994+j*.37,2.522,10.367,.09,.122,1.471,steel,'metal')
    for(const x of [.091,1.328]){
      B(x,1.816,10.984,.847,1.281,.194,iron,'metal')
      for(let i=0;i<7;i++)B(x,1.313+i*.173,10.874,.709,.082,.033,0xe96425,'lit')
      C(x,1.817,10.414,.043,1.355,.043,steel,'metal')
      C(x,1.193,10.414,.67,.061,.67,steel,'metal')
    }
    for(let j=0;j<3;j++){
      B(2.28+j*.527,1.182,10.421,.493,.12,.805,ink)
      for(let k=0;k<6;k++)B(2.057+k*.088+j*.527,1.266,10.419,.026,.047,.672,steel,'metal')
      C(2.273+j*.527,1.381,9.94,.041,.592,.041,iron,'metal',0,-.932)
    }
    // Stacked drink cans in a fridge facing the room.
    T(3.497,0,8.471,-Q)
    B(0,1.279,0,1.641,2.276,.739,0x292b30,'metal')
    B(0,1.338,-.369,1.511,1.91,.053,0x2d3745,'darkglass')
    S(0,2.175,-.403,1.471,.251,'COLD DRINKS',berry,white)
    for(let j=0;j<5;j++){
      B(0,.566+.293*j,-.475,1.457,.039,.245,steel,'metal')
      for(let i=-5;i<=5;i++){
        const c=[berry,pine,0x2c5a8e,0xc5722a][(j+(i>0?1:0))%4]
        C(i*.128,.697+.293*j,-.473,.109,.219,.109,c,'metal')
        C(i*.128,.712+.293*j,-.473,.111,.051,.111,cream)
      }
    }
    P()
  }
  function boards(){
    B(0,2.725,7.124,7.924,1.014,.306,iron,'metal')
    B(0,2.25,6.929,7.933,.057,.157,berry)
    for(let i=0;i<4;i++){
      const x=(i-1.5)*1.95
      B(x,2.745,6.948,1.898,.931,.074,0x322c2f)
      S(x,3.037,6.899,1.821,.251,menu[i][0],berry,white)
      for(let j=0;j<3;j++){
        const y=2.79-j*.181
        S(x+.225,y,6.899,1.227,.166,menu[i][j+1],0x322c2f,paper)
        S(x-.656,y,6.899,.454,.151,['£3.90','£2.50','£4.25','£2.00','£2.90','£3.20'][(i+j)%6],0x322c2f,0xe6ad57)
      }
    }
  }
  function counterFront(){
    B(0,.62,6.851,7.94,1.021,.879,rust)
    B(0,1.12,6.849,7.981,.114,1.027,chrome,'metal')
    B(0,1.035,6.375,7.952,.022,.086,0xffc175,'lit')
    B(0,.19,6.41,7.937,.115,.115,steel,'metal')
    for(let i=-5;i<=5;i++)B(i*.704,.637,6.396,.698,.762,.046,i%2?berry:0xa22025)
    for(const s of sides)B(2.818*s,.631,6.319,.027,.757,.064,chrome,'metal')
    plaque(0,.622,6.325,2.021,.497,'Vialli’s',berry,white)
    // A display cabinet to the right of the main till as seen from the door.
    B(-2.912,1.2,6.869,1.627,.081,.828,steel,'metal')
    for(const i of sides)for(const j of sides)B(-2.912+i*.773,1.581,6.856+j*.326,.034,.748,.037,chrome,'metal')
    B(-2.912,1.971,6.863,1.592,.101,.784,berry)
    B(-2.912,1.911,6.888,1.507,.031,.674,0xf4d199,'lit')
    S(-2.912,1.967,6.461,1.438,.091,'CHOCOLATE SHORTBREAD',berry,white)
    for(let j=0;j<2;j++){
      const y=1.259+j*.332
      B(-2.912,y,6.864,1.53,.031,.721,chrome,'metal')
      for(let i=0;i<8-j*2;i++){
        const x=-3.527+.179*i
        B(x,y+.061,6.717,.156,.088,.237,j?paper:0xa5683d)
        B(x,y+.12,6.717,.157,.031,.241,j?0x77432b:0x4e3023)
        if(j)B(x,y+.142,6.711,.024,.013,.222,white,'plain',.298)
      }
    }
    // Stainless salad pans beneath a sneeze guard.
    for(const x of [1.803,3.637])B(x,1.537,6.541,.048,.786,.077,steel,'metal')
    B(2.72,1.911,6.837,1.894,.087,.673,steel,'metal')
    B(2.72,1.857,6.812,1.773,.021,.557,0xffdbac,'lit')
    for(let j=0;j<4;j++){
      const x=2.057+j*.439
      B(x,1.204,6.838,.428,.059,.538,steel,'metal')
      B(x,1.234,6.838,.389,.029,.481,iron)
      for(let i=0;i<7;i++)E(x+.108*sin(4*i),1.264+.026*cos(2*i),6.84+.134*cos(5*i),
        .135,.075,.142,[0x789038,red,0x964f6a,0xc0d68f][j],'plain',.28*i)
    }
    for(let j=0;j<4;j++){
      const x=1.623+j*.119
      C(x,1.323,6.443,.098,.289,.098,[red,cream,berry,0xf1af27][j])
      C(x,1.474,6.443,.078,.044,.078,paper)
      G.cone(x,1.532,6.443,.034,.096,.034,red)
    }
    shaker(-.518,1.181,6.501)
    shaker(-.641,1.181,6.507)
    B(.893,1.243,6.848,.641,.131,.492,iron)
    C(.895,1.444,6.865,.063,.421,.063,steel,'metal')
    B(.896,1.598,6.831,.566,.314,.078,ink,'plain',0,-.18)
    B(.896,1.598,6.789,.499,.23,.017,0x244238,'plain',0,-.18)
    S(.899,1.585,6.751,.443,.133,'ORDER',0x244238,0x9cdb98)
    B(.535,1.219,6.46,.143,.083,.193,iron,'metal',0,.244)
    for(let j=0;j<4;j++)for(let i=0;i<3;i++)B(.494+i*.04,1.266-j*.007,6.39+j*.032,.033,.008,.025,j===3?[red,amber,pine][i]:steel)
    B(.262,1.247,6.711,.244,.153,.273,ink)
    B(.261,1.387,6.706,.151,.14,.009,white,'plain',0,.317)
    // Enough space to see two staff moving below the serving numbers.
    B(-1.811,1.619,6.75,.639,.439,.121,ink,'metal')
    C(-1.811,1.31,6.75,.077,.268,.077,steel,'metal')
    B(-1.811,1.204,6.75,.327,.04,.249,iron,'metal')
    S(-1.811,1.756,6.679,.589,.096,'COLLECTION',ink,paper)
    S(-1.686,.638,6.363,.971,.214,'COLLECT',berry,white)
    S(1.636,.638,6.363,.894,.214,'ORDER',berry,white)
  }
  function draw(){
    casework();oven();boards();counterFront()
  }
  function digits(value){
    for(let j=0;j<2;j++){
      const number=j?Math.floor(value/10):value%10
      const bits=[63,6,91,79,102,109,125,7,127,111][number]
      const x=-1.917+j*.212
      let i=0
      for(const [u,v] of [[0,1],[1,1],[1,-1],[0,-1],[-1,-1],[-1,1],[0,0]]){
        const live=bits&(1<<i++)
        B(x-u*.074,1.564+v*(u?.058:.116),6.678,u?.022:.138,u?.102:.019,.009,live?0xff941c:0x483130,live?'lit':'plain')
      }
    }
  }
  function carton(x,z,kind){
    T(x,1.186,z,.143)
    B(0,.041,0,.392,.092,.269,paper)
    B(0,.17,.148,.403,.267,.016,paper,'plain',0,.341)
    B(0,.092,0,.361,.007,.237,0xaf7535)
    for(let j=0;j<21;j++)B(.122*cos(j*5),.116+.0019*j,.092*sin(9*j),.123,.018,.021,j%2?toast:0xedba5d,'plain',j,.157,j*.049)
    if(kind===1)for(let j=0;j<11;j++)B(.117*cos(j),.166,.075*sin(j*3),.082,.016,.012,flour,'plain',.555*j)
    if(kind===2){
      C(-.27,.047,0,.121,.096,.121,paper)
      C(-.27,.095,0,.109,.012,.109,white)
    }
    P()
  }
  function people(t,h,near){
    const late=h>=23||h<4
    const person=(x,z,yaw,seed,staff=false)=>{
      cast.person({x,y:.131,z,yaw,seed,staff,phase:t+seed,rest:1,social:true},near?0:1)
      if(staff){
        const h=.91+(seed%18)*.009
        T(x,.131,z,yaw-.151)
        C(0,1.047*h,-.034,.432,.238,.295,0x22272a,'cloth')
        B(0,1.208*h,-.155,.255,.381,.062,0x8c1d28,'cloth',0,.033)
        for(const k of sides)B(k*.094,1.411*h,-.119,.037,.129,.055,rust,'cloth',0,.794)
        B(.037,1.294*h,-.193,.102,.049,.012,paper)
        P()
      }
    }
    person(.227+.219*sin(.64*t),7.646,-.119+.186*sin(t*.8),229,true)
    if(!near)return
    if(h>16||h<3.67)person(-.861,8.891,-1.64+1.53*cos(.77*t),358,true)
    if(h>18||h<3.41)person(2.806,1.464,-1.26+.242*sin(t),393)
    if(late){
      for(const s of sides){
        const x=s*(s<0?2.895:2.734)
        for(const z of [2.359,5.678]){
          C(x,.639,z,.04,1.011,.04,chrome,'metal')
          C(x,.183,z,.289,.081,.289,steel,'metal')
        }
        for(let i=0;i<8;i++){
          const a=(i-3.5)/4
          B(x,.968+a*a*.173,4.02+a*1.66,.035,.04,.426,berry,'cloth',0,-.205*a)
        }
      }
      person(2.651,4.981,-2.046+.236*sin(.783*t),519)
      person(-2.842,4.91,2.785+.161*sin(1.106*t),651)
    }
  }
  const till=()=>game.jobs.vialli??={orders:0,shared:0}
  const tell=(title,line,choices)=>game.ui.card('souvenir','Vialli’s   /   No. 24',title,'<p>'+line+'</p>',choices)
  const now=()=>window.game?.time??0
  let announced=-1
  function animate(t){
    const s=window.game,h=s?.hour??12,near=s?.room===room||s?.p&&world.dist(s.p,room)<16
    const job=s?.jobs?.vialli
    people(t,h,near)
    const serving=job?.ticket!==undefined&&t>=job.ready
    digits(serving?38:37)
    if(serving&&announced!==job.ready&&s.room===room&&!s.panel){
      announced=job.ready
      s.audio?.pulse(839,832,.163,.047)
      s.say('Number 38  ·  F at collection',3)
    }
    if(near){
      for(const x of [.091,1.328])for(let j=0;j<14;j++){
        const size=.267+.018*j+.018*sin(j*1.1)
        const a=t*.829+j*.584
        C(x,1.275+.081*j,10.409,size,.092,size,[0x814732,0xad6332,0x914c2c][j%3],'plain',a)
        E(x+sin(a)*size*.473,1.283+.081*j,10.409-cos(a)*size*.473,.094,.05,.077,0x7a3f24)
        E(x-cos(a)*size*.462,1.246+.081*j,10.409-sin(a)*size*.462,.081,.033,.096,0xbd7841)
      }
      if(serving)carton(-1.031,6.593,job.ticket)
    }
  }
  function order(kind){
    return ()=>{
      const h=till()
      if(h.ticket!==undefined)return game.say('You’ve got number 38. Check the collection board.',4)
      if(h.box!==undefined)return game.say('You’ve still got chips. Find a space by the bin.',4)
      h.ticket=kind;h.ready=now()+4.5
      game.save();game.audio?.pulse(1457,253,.274,.078,'noise')
      game.say('Your ticket is 38. Watch the orange number at collection.',5)
    }
  }
  function collect(){
    const h=till()
    if(h.ticket===undefined)return game.say(h.box===undefined?'Choose your chips at the till.':'Got them. Eat by the bin in the curved window.',4)
    if(h.ready>now())return game.say('Still on 37. Give it a second.',2)
    h.box=h.ticket;delete h.ticket;delete h.ready;h.orders++
    game.save();game.audio?.pulse(2231,415,.377,.09,'noise')
    game.say('Number 38! Eat by the bin in the curved window.',5)
  }
  function finish(){
    const h=till()
    if(h.box===undefined)return game.say(h.ticket===undefined?'There’s a till at the back.':'Number 38. Listen out for your chips.',3)
    const one=['a wooden fork','a string of cheese','a huge pot of garlic mayo'][h.box]
    const night=game.hour>=22||game.hour<2
    const ending=night?'Across the road the volunteers at All Saints have got the kettle on. Look left of the church door.':'A scrap of tissue is stuck to the box. “Free tea. All Saints. Fridays after ten.”'
    const saved=h.shared?'Dev’s sent you a photograph of a single chip on a saucer. “Your half.”':'Your phone vibrates on the ledge. Dev wants to know how many chips you get in a large.'
    const eat=share=>()=>{
      if(share)h.shared++
      delete h.box;game.save()
      tell(share?'Half each':'A very scientific answer',share?
        'You send the picture of the box with a line down the middle. “You’ve given me the bit with all the salt.”<br><br>'+ending:
        '“Forty-three and a load of bits.”<br><br>“That’s very good of you to count.”<br><br>“You did ask.”<br><br>'+ending,
        [['Fold up the ticket'],...(night&&!game.jobs.run?[['Set a route to All Saints',()=>{
          game.navigate(atlas.pois.find(p=>p.name==='All Saints Church'));game.save()
        }]]:[])])
    }
    tell('Room for one',saved+'<br><br>You wedge the box next to the bin. Seven napkins, two sachets and '+one+'. Somehow you’ve still got both elbows on the windowsill.',[
      ['Leave half for Dev',eat(true)],['Count them as you eat',eat(false)]])
  }
  const current=()=>window.game?.jobs?.vialli
  const ordered=()=>current()?.ticket!==undefined
  const collected=()=>current()?.box!==undefined
  const tillSpot={
    x:.875,z:6.255,title:'Order chips',
    get text(){
      if(collected())return 'You’ve still got hot chips in your hands. There’s space on the ledge by the bin, at the curved window.'
      if(ordered())return 'You unfold your ticket. <b>38</b>. Collection is on the right, beside the shortbread.'
      return '“Chips, was it? What on them?” Behind you a man in a pirate hat is patiently trying to find the chip in his debit card.'
    },
    get actions(){
      if(collected())return [['Head for the window']]
      if(ordered())return [['Keep the ticket']]
      return [['Just chips',order(0)],['Cheese',order(1)],['Garlic mayo',order(2)]]
    }
  }
  const collection={
    x:-1.247,z:6.257,title:'Collection',
    get text(){
      if(collected())return 'There’s a free bit of windowsill by the bin. Take the chips over before they go cold.'
      if(!ordered())return '“Have you got a number?”<br><br>You’re at the collection end. Order at the till on the left, by the drinks fridge.'
      return now()<current().ready?'Still on 37. You flatten the crease down the middle of your ticket.':
        '“Thirty-eight!”<br><br>Someone’s got the same order as you. You both take a step forward.'
    },
    get actions(){
      if(collected())return [['Head for the window']]
      if(!ordered())return [['Look for the till']]
      return [[now()<current().ready?'Check your ticket':'Collect chips',collect],['Wait here']]
    }
  }
  const ledge={
    x:2.017,z:1.618,title:'By the bin',
    get text(){
      if(collected())return 'You can see the crossing from the only free bit of the windowsill.'
      return ordered()?'The orange number is by the cake cabinet. That’s where they’ll call you.':
        'There’s space for one more here. Chips first, though. The till’s by the drinks fridge.'
    },
    get actions(){return collected()?[['Open your chips',finish],['Look outside']]:[['Look outside']]}
  }
  const seat={...spot(-2.952,2.856,'Seat by the window','A bus ticket folded into a salt cellar. The return half of a week’s shopping list. In the space for cereal somebody’s drawn a tiny map of the way home.'),radius:1.31}
  const room=rooms.add({name:shop.venue,...rooms.worldPoint(shop,0,-shop.d/2-sill),yaw:shop.yaw,w,d,door:1.72,doors:[door],
    seamless:true,sound:'cafe',draw,animate,aliases:['24 Victoria Terrace','cheesy chips','Viallis','takeaway'],
    lights:[[-1.815,2.872,1.889,.42],[1.815,2.875,4.302,.37],[.671,2.13,6.32,.659],[-1.37,2.253,6.87,.49],[0,2.484,9.296,.63]],
    blocks:[[0,10.94,8,9.218],[-3.471,3.735,1.154,4.981],[3.452,4.224,1.424,4.262],
      [2.282,1.468,.99,.899,-.418],[.491,.874,2.953,.824],[3.291,1.486,.613,1.694,-.824]],
    // The camera can remain on the pavement for the first few steps.
    // A marker on the back of the threshold would point straight ahead.
    exitMarks(){return !window.game?.view||rooms.local(room,game.view).z>.18?[{x:door,z:.18}]:[]},
    spots:[tillSpot,seat,collection,ledge]})
}
function backline(){
  // The microphone and a guitar on a stand wait for the next band.
  T(-1.693,.579,14.376)
  C(.33,.721,.116,.038,1.442,.038,silver,'metal')
  C(.33,.027,.116,.284,.045,.284,iron,'metal')
  C(.33,1.409,.116,.072,.222,.072,silver,'metal',0,-1.23)
  E(.332,1.453,.044,.113,.113,.123,ink)
  T(-.23,.04,.373,0,.143,-.219)
  E(0,.251,0,.466,.477,.142,oak,'wood')
  E(0,.476,0,.357,.311,.136,oak,'wood')
  C(0,.374,-.067,.132,.036,.132,ink,'plain',0,Q)
  B(0,.873,0,.076,.789,.069,walnut,'wood')
  for(let j=0;j<9;j++)B(0,.587+.051*j,-.037,.072,.005,.011,silver)
  P();P()
  for(let j=-4;j<=4;j++){
    C(j*.802,3.656,15.338,.204,.327,.207,ink,'metal',0,.574)
    C(j*.802,3.513,15.239,.161,.071,.162,j%2?rose:amber,'lit',0,.574)
  }
  B(0,3.838,15.421,7.4,.134,.117,iron,'metal')
  for(let s of sides){
    for(let j=1;j<=15;j++){
      const v=(j+.5)*.943
      B(s*6.643,3.222+.169*cos(v),v,.023,.025,.966,iron,'plain',0,.188*sin(v))
    }
  }
  // Gig bills overlap in layers on the bare brick.
  const copy=[['THU','OPEN MIC'],['FRI','BANDS'],['SAT','BASEMENT'],['MON','KELSEY’S']]
  for(let j=0;j<4;j++){
    T(6.902,2.064,6.313+j*1.43,-Q,0,.043*sin(j*6.84))
    const col=[pine,blue,wine,iron][j]
    B(0,0,0,1.216,1.723,.076,cream)
    B(0,0,-.046,1.125,1.626,.045,col)
    S(0,.499,-.076,.991,.413,copy[j][0],col,white)
    S(0,.097,-.076,1.052,.259,copy[j][1],col,amber)
    for(let i=0;i<9;i++)B((i-4)*.097,-.361,-.079,.065,.27+.231*cos(i-j),.043,i%2?amber:cream)
    P()
  }
  for(let [u,v] of [[-4,11.77],[-1.629,9.551]]){
    C(u,.57,v,.184,.827,.174,iron,'metal')
    C(u,.189,v,.789,.141,.784,ink,'metal')
    C(u,1.064,v,1.191,.129,1.197,walnut,'wood')
    for(let s of sides){
      C(u+.26*s,1.204,v,.106,.174,.101,gold)
      C(u+.26*s,1.297,v,.106,.022,.101,white)
    }
  }
  // Some people stay to watch even when there's nothing on the stage.
  for(let [u,v,a,n] of [[-3.794,5.2,-1.571,684],[-3.492,6.004,-2.492,543],[4.417,9.199,2.592,993],[5.121,11.194,-.368,672],[3.838,6.364,-1.64,318],[-1.11,10.421,-.913,642],[-3.192,11.893,-1.281,714],[-2.361,9.088,2.126,374]]){
    mascot(u,.12,v,a,n,0)
  }
}
function preparations(t){
  T(-2.832,.12,5.474,-.851)
  C(0,.425,0,.077,.797,.077,silver,'metal')
  C(0,.818,0,.869,.077,.869,iron)
  C(0,.038,0,.479,.074,.478,ink)
  for(let j=0;j<4;j++)C(j*.119-.239,.87+j*.012,0,.087,.032+j*.025,.087,gold,'metal')
  B(0,.861,.166,.232,.012,.149,cream)
  P()
  mascot(-3.442,.12,5.768,1.174+.131*cos(t),927,0)
}

function kelsey(){
  backline()
  shell(14,17,4.31,brick,iron,'brick')
  flat(14,17,oak,'wood')
  counter(-4.752,.12,6.343,8.605,walnut,amber,Q)
  plaque(-6.674,3.021,6.343,4.681,.533,'KELSEY’S',wine,cream,Q)
  // Free pool, a football table and a small live stage.
  T(2.363,.12,6.022)
  for(let s of sides)for(let j of sides)B(.534*s,.412,1.069*j,.174,.802,.173,walnut,'wood')
  B(0,.701,0,1.497,.28,2.688,walnut,'wood')
  B(0,.84,0,1.306,.036,2.446,pine,'cloth')
  for(let s of sides){
    B(s*.715,.871,0,.155,.081,2.66,oak,'wood')
    B(0,.871,s*1.273,1.48,.073,.156,oak,'wood')
    for(let j=-1;j<=1;j++)C(s*.644,.904,j*1.196,.127,.023,.127,ink)
  }
  B(.782,.917,-.237,.032,.044,1.164,cream,'wood')
  G.roof(0,2.418,0,1.18,.474,2.25,pine,'metal')
  B(0,2.172,0,1.134,.024,2.15,cream,'lit')
  for(let s of sides)B(0,3.404,.742*s,.036,1.758,.034,ink)
  P()
  T(4.866,.12,10.24)
  B(0,.797,0,1.594,.227,.818,oak,'wood')
  B(0,.931,0,1.518,.063,.768,pine)
  for(let s of sides)for(let j of sides)B(s*.56,.373,j*.287,.111,.707,.119,ink)
  for(let j=-3;j<=3;j++){
    B(j*.205,1.022,0,.038,.038,1.13,silver,'metal')
    for(let s of sides)B(j*.205,1.036,s*.221,.069,.201,.081,j%2?red:blue)
  }
  P()
  B(0,.344,15.117,8.171,.468,3.746,iron)
  plaque(0,3.161,16.923,5.79,.85,'CHEAP   MONDAYS',ink,amber)
  for(let s of sides){
    B(s*3.046,1.379,14.859,1.025,1.598,.921,ink)
    for(let j=0;j<2;j++)C(s*3.046,1.086+j*.626,14.35,.563,.086,.557,iron,'metal',0,Q)
  }
  for(let j=-1;j<=1;j++)C(j*.597,1.149,15.59,.659,.494,.644,wine,'metal')
  C(0,.986,15.19,.933,.74,.933,white,'metal',0,Q)
  for(let s of sides){
    C(s*.912,1.201,15.5,.029,1.281,.028,silver,'metal')
    C(s*.912,1.796,15.5,.635,.053,.626,gold,'metal')
  }
  for(let i=-2;i<=2;i++)banquette(6.686,.12,3.14+2.322*i/2,-Q,1.11,wine)
  for(let j=1;j<17;j++)for(let s of sides){
    let v=j*.943
    E(s*6.64,3.192+.189*cos(v),v,.139,.184,.141,amber,'lit')
  }
}
function pool(t){
  T(2.363,.12,6.022)
  let p=shotTime<0?0:clip((t-shotTime)*1.9),q=shotTime<0?0:clip((t-shotTime-.43)*1.46)
  E(.049,.896,-.882+p*.932,.073,.073,.073,white)
  if(q<1)E(.053+.588*q,.896,.139+1.044*q,.073,.073,.073,ink)
  for(let j=0;j<6;j++)E(.414*sin(j*2),.896,.604+.162*cos(j),.072,.072,.072,j%2?red:amber)
  P()
}
add("Kelsey's",()=>0,{
  w:14,d:17,sound:'pub',draw:kelsey,animate:pool,
  lights:[[-4,2.746,5,1.226],[2.36,2.15,6.01,1.344],[3.4,3.26,11,.71],[-1,3.414,13.56,.94]],
  blocks:[[-4,11.77,1.132,1.132],[-1.629,9.551,1.132,1.132],[-5.716,6.343,2.914,8.605],[2.363,6.022,1.601,2.691],[4.866,10.24,1.64,1.213],[0,15.117,8.171,3.746],[6.281,3.14,1.568,5.81]],
  spots:[spot(1.263,5.113,'Winner stays on','You’ve got the black. Bottom left, past the three people trying to remember where the chalk went.',[
    ['Call the pocket',()=>{shotTime=game.time;game.say('Straight in. They want a rematch.',3)}],['Pass the cue']]),
    spot(0,12.611,'The running order','Three names are crossed out. Four are written in. One of the bands has left their drummer’s bicycle chained to the fire escape.'),
    spot(4.761,9.311,'Table football','The red keeper is playing with his back to the game. It’s a bold approach to the second half.')],
  zones:[{x:0,z:15.25,r:5,name:'Live at Kelsey’s',sound:'club'}],
})
function shades(){
  shell(9.6,13.6,3.658,plum,ink)
  flat(9.6,13.6,wine,'cloth')
  counter(2.56,.12,4.681,4.18,wine,rose,-Q)
  for(let s of sides){
    for(let v of [8.358,11.581])banquette(4.431*s,.12,v,-Q*s,2.919,wine)
    for(let j=1;j<13;j++){
      B(4.766*s,1.946,j,.093,2.896,.922,0x644052,'darkglass')
      B(4.671*s,3.304,j,.035,.048,.939,rose,'lit')
    }
  }
  C(0,.311,10.796,3.119,.382,3.119,ink)
  C(0,.484,10.796,3.135,.044,3.135,rose,'lit')
  C(0,.513,10.796,3.081,.038,3.081,iron)
  C(0,2.058,10.796,.063,3.238,.063,silver,'metal')
  C(0,3.539,10.796,2.967,.104,2.967,wine)
  plaque(0,2.501,13.245,3.786,.611,'S H A D E S',ink,silver)
  for(let j=-10;j<=10;j++)C(j*.423,1.887,13.491,.494,3.523,.224,j%2?wine:plum,'cloth')

}
add('Shades',()=>0,{
  w:9.6,d:13.6,door:1.96,sound:'quiet',draw:shades,animate:preparations,
  lights:[[2.343,2.91,4.62,.605],[0,3.417,10.79,.688]],
  blocks:[[-2.832,5.474,.822,.822],[3.676,4.681,2.688,4.247],[0,10.796,3.061,3.061],[-4,10,1.666,6.455],[4,10,1.666,6.455]],
  spots:[spot(1.483,4.401,'Before opening','Somebody is counting pound coins into little plastic bags. “Put your coat there if you like. Mind the paint.”'),
    spot(0,8.619,'Lighting check','A little square of masking tape on the desk. In black marker, “Red 4. Leave it alone.”')]
})
function club(neon){
  const low=.12,high=2.356,y=neon?low:high,Y=neon?high:low
  const color=neon?rose:mint,w=15,d=31,h=6.421
  const floor=(_,v)=>y+(Y-y)*clip((v-15)/4)
  const blocks=[[-6.229,6.484,2.742,7.933],[5.821,11.68,3.631,4.837],[0,29.729,5.343,2.591],[-6.219,24.641,2.732,7.741]]
  for(let s of sides)blocks.push([4.451*s,17,6.075,4.056])
  for(let v of [4.61,24.499])blocks.push([6.649,v,1.878,v<10?7.011:9.726])
  if(neon)blocks.push([4.964,5.542,.32,.47])
  // People keep their own bit of floor. Leave the centre lane open
  // through both rooms and keep the upstairs landing free.
  const crowd=[],moving=[]
  for(let j=0;j<19;j++){
    const upper=j>10,v=j%5
    const cx=(j%2?1:-1)*(3.329+(j%3)*.389)
    const cz=upper?20.648+v*1.744:j===10?2.895:4.476+v*1.976
    crowd.push([neon?cx*.852:cx,upper?Y:y,cz+(neon?.326:0),(cx>0?-1.844:1.733)+.226*cos(j),j+(neon?11:4),j*.51])
  }
  for(let j=0;j<11;j++){
    const upper=j>5,v=upper?j-6:j
    const a=(v%2?1:-1)*(1.496+.475*sin(j*3.87+neon*1.5))
    moving.push([a,upper?Y:y,(upper?21.738:5.108)+v*1.366,a<0?2.233:-2.091,j+(neon?32:7)])
  }
  for(const [x,,z] of [...crowd,...moving])blocks.push([x,z,.35,.315])
  function draw(){
    T(0,y-.12,0)
    shell(w,d,h-y+.12,neon?plum:iron,neon?plumLight:ink)
    P()
    if(y>.12){
      for(let s of sides)B(7.579*s,1.179,d/2,.185,2.367,d,iron)
      B(0,1.178,d+.077,w,2.366,.157,iron)
    }
    B(0,y-.08,7.5,w,.16,15,neon?0x262138:0x4b4c53)
    B(0,Y-.08,25,w,.16,12,neon?plum:ink)
    for(let s of sides){
      B(4.514*s,2.922,17,6,5.842,4.028,neon?plum:iron)
      B(1.518*s,3.012,14.974,.097,5.222,.088,color,'lit')
    }
    for(let j=0;j<13;j++){
      let z=15+(j+.5)*4/13,h=floor(0,z)
      B(0,h-.146,z,3,.292,.317,iron)
      B(0,h,z-.135,2.953,.027,.025,color,'lit')
    }
    plaque(0,5.139,14.944,2.889,.44,neon?'UPSTAIRS':'↓   LED ROOM',ink,color)
    counter(-5.253,y,6.484,7.921,ink,color,Q)
    counter(-5.253,Y,24.641,7.726,ink,color,Q)
    turntable(5.921,y,11.68,3.524,color,-Q)
    turntable(0,Y,29.652,3.56,neon?violet:blue)
    plaque(-4.218,y+2.987,14.902,4.231,.687,neon?'N E O N':'S M A C K',ink,color)
    clubFit(neon,y,Y)
    for(const pose of crowd)dancer(...pose)
  }
  add(neon?'Neon':'Smack',w=>neon?0:-.122*w,{
    w,d,draw,blocks,floor,sound:'club',
    animate:t=>{for(const pose of moving)dancer(...pose,t);dance(t,neon,y,Y)},
    lights:[[-2.74,y+2.85,6.1,-2.945],[3.734,y+3.181,11.62,-3.537],[-3.257,Y+3.066,23,-3.587],[0,Y+2.775,28.44,-3.09]],
    spots:neon?[spot(4.583,10.532,'Request slip','A receipt from the church stop. On the back, “Play the one we danced to in Freshers.” The DJ turns it over, looking for a year.'),
      spot(0,27.167,'The last coat','The cloakroom ticket is stapled to a library slip. Your book is overdue. Your coat is still here.')]:
      [spot(3.659,11.154,'Switch the LEDs','Three light cues on a strip of white tape. The engineer presses the headset tighter to one ear.',[
        ['Lagoon',()=>{lampMode=0}],['Cherry',()=>{lampMode=1}],['Ultraviolet',()=>{lampMode=2}]]),
       spot(0,27.167,'Low ceiling','A hoop earring, distilled water and a strip of plasters on the shelf. “If you find the other one, put it in the till.”')],
    zones:[{x:0,z:24.792,r:8.219,name:neon?'Neon upstairs':'Smack · LED room',sound:'club'}]
  })
}
// Articulated dancers. Reuse the street tailor's shirt, trainer and face
// meshes. A soft upper cuff covers the exact elbow rather than extending
// the hard edge of a cylinder up towards the cheek.
function dancer(x,y,z,bearing,seed,t){
  const S=window.game,v=S?.room&&S.view?rooms.local(S.room,S.view):null
  const near=!v||(x-v.x)**2+(z-v.z)**2<67
  const style=Math.imul(seed+37,0x9e3779b1)>>>0
  const coats=[0xbb3951,0x6754af,white,0x253653,0x923665,0x165793,ink,gold,0x2761a0,0x116557,plum]
  const skin=[0xe2a471,0xc28665,0x8d503c,0xf0ba8c,0x865038][style%5]
  const coat=coats[(style>>>8)%coats.length],locks=[ink,walnut,0xc4825b,iron,0x6d4328][(style>>>15)%5]
  const jeans=[0x13182d,0x191521,0x243854,0x252530][(style>>>6)%4]
  const foot=seed%3?ink:cream,mode=(style>>>13)%7
  const beat=(5.983+(style%4)*.086)*t+seed*7.165,phase=sin(beat)
  const height=.924+(style>>>20)%16*.009,frame=.923+.039*((style>>>17)%5)
  const sway=.071*phase,hip=height*(.86+.042*cos(beat*2)),step=.046*cos(.48*beat)
  const E=near?G.ball:G.purl
  function sleeve(x,y,z,a,b,c,w,col,cloth='cloth'){
    const dx=a-x,dy=b-y,dz=c-z,h=Math.hypot(dx,dz),len=Math.hypot(h,dy)
    const part=near?G.sleeve:G.pleat
    part((x+a)/2,(y+b)/2,(z+c)/2,w/.14,(len+.078)/.336,w/.132,col,cloth,
      Math.atan2(dz,dx),0,-Math.atan2(h,dy))
  }
  T(x,y,z,bearing+.189*sin(beat*.5))
  shade(0,.015,0,.69,.72)
  for(let s of sides){
    const l=s*(.139+.044*sin(seed)),lift=.085*max(0,s*phase)
    const h=.072+lift,knee=.425*height+lift*.45
    const m=l*.8+sway*.39,a=-.106+step*s
    G.trainer(l,h,step*s,1,1,1,foot,'cloth',s*.151)
    if(near)G.trainer(l,h-.044,step*s,1.074,.266,1.075,cream,'cloth',s*.151)
    sleeve(l,h,step*s,m,knee,a,.138,jeans)
    sleeve(m,knee,a,sway+.09*s,hip,0,.179,jeans)
  }
  T(sway,hip,0,.253*phase,-.061,.057*phase)
  E(0,.03,0,.398,.18,.272,jeans,'cloth')
  G.outerwear(0,.272*height,0,frame,height,.97,coat,'cloth')
  C(0,.57*height,0,.124,.149*height,.127,skin,'skin')
  if(mode===1||mode===4){
    E(0,.505*height,0,.285,.115,.298,mode===1?iron:coat,'cloth')
    E(0,.386*height,.134,.306,.226,.17,mode===1?iron:coat,'cloth')
  }
  T(0,.713*height,-.018,-.297*phase,.114*cos(beat),-.065*phase)
  if(near){
    G.face(0,0,0,1.044,1.064,1.041,skin,'skin')
    G.fringe(0,0,0,1.044,1.064,1.041,locks,'wool')
    for(let s of sides){
      E(.093*s,-.017,0,.042,.068,.039,skin,'skin')
      E(.039*s,.004,-.103,.032,.014,.017,white)
      E(.039*s,.003,-.108,.014,.013,.015,ink)
      E(.043*s,.023,-.103,.049,.009,.013,locks)
      if(mode===3)E(.094*s,-.051,.001,.022,.041,.021,gold,'metal')
    }
    E(0,-.069,-.118,.052,.01+.015*max(0,phase),.012,walnut)
  }else{
    E(0,0,0,.212,.266,.249,skin,'skin')
    E(0,.056,.03,.232,.221,.251,locks,'cloth')
  }
  if(mode===0||mode===3||mode===5)E(.002,-.094,.103,.235,.347,.129,locks,'wool')
  if(mode===6)E(.003,.131,.081,.147,.133,.151,locks,'wool')
  P()
  for(let s of sides){
    const raised=mode===2||mode===4||s===1&&mode===0
    const swing=sin(s*beat+seed)
    const reach=s*(.266+(raised?.074:.051)+.071*swing)
    const shoulder=.464*height,elbow=shoulder+(raised?.247:-.223)+.041*cos(beat+s)
    const z=-.115+.065*cos(beat)
    const wrist=elbow+(raised?.226:.128)+.067*swing
    const a=reach+s*(raised?.061:-.09)+.073*phase,c=z-(raised?.12:.201)
    const short=mode===1||mode===3||mode===5
    sleeve(reach,elbow,z,s*.188*frame,shoulder,0,.157,coat)
    E(.193*s*frame,shoulder,0,.182,.158,.169,coat,'cloth')
    sleeve(a,wrist,c,reach,elbow,z,.108,short?skin:coat,short?'skin':'cloth')
    T(a,wrist,c,s*.15,raised?-.45:-1.11)
    E(0,.027,0,.099,.136,.101,skin,'skin')
    if(near){
      E(-s*.042,.03,-.032,.036,.072,.063,skin,'skin')
      C(0,-.021,0,.111,.029,.118,(style>>>7)%3?rose:mint,'cloth')
    }
    P()
  }
  P();P()
}
function arch(x,y,z,width,height,col){
  const r=width*.5,cy=y+height-r
  for(let s of sides)B(x+r*s,(y+cy)/2,z,.089,cy-y,.137,col,'lit')
  for(let j=0;j<17;j++){
    const a=(j+.5)*PI/17
    B(x+r*cos(a),cy+r*sin(a),z,.095,r*PI/17+.039,.137,col,'lit',0,0,a)
  }
}
function clubFit(neon,y,Y){
  const c=neon?rose:mint
  for(let v of [3,6.2,9.4,12.6,21.8,25,28.2]){
    const level=v<15?y:Y
    B(0,level+3.721,v,14.997,.184,.157,iron,'metal')
    for(let j=-3;j<=3;j++){
      C(j*1.844,level+3.544,v,.164,.237,.174,ink,'metal')
      C(j*1.844,level+3.422,v,.16,.043,.178,j%2?c:blue,'lit')
    }
  }
  for(let s of sides){
    for(let [z,h] of [[7.5,y],[25,Y]]){
      B(s*7.44,h+3.261,z,.086,.112,z>15?11.81:14.97,c,'lit')
      B(s*7.436,h+.19,z,.106,.053,z>15?11.81:14.97,c,'lit')
    }
    B(s*1.442,(y+Y)/2+.979,17,.058,.058,4.638,silver,'metal',0,Math.atan((y-Y)/4))
    for(let j=0;j<=4;j++)B(s*1.454,y+(Y-y)*j/4+.465,15+j,.062,1.039,.061,iron,'metal')
  }
  if(neon){
    // The old cinema is the cue for the glowing proscenium and balcony.
    for(let i=0;i<3;i++)arch(-4.299,y+.32,14.82-i*.09,4.859-i*.436,3.911-i*.205,i%2?violet:rose)
    for(let i=0;i<3;i++)arch(0,Y+.06,30.75-i*.12,5.366-i*.453,3.847-i*.248,i%2?rose:violet)
    for(let j=0;j<2;j++){
      T(7.275,y,3.967+3.088*j,-Q)
      arch(0,.05,0,2.773,3.532,j?sky:rose)
      plaque(0,2.119,-.114,2.301,.407,j?'ONE MORE':'FRIDAY',ink,rose)
      P()
    }
    // Red curtain, original lettering, arc lights on the old stage line.
    for(let j=0;j<13;j++)C(2.364+j*.369,y+2,14.924,.388,4.01,.224,j%2?plumLight:wine,'cloth')
    for(let j=-2;j<=2;j++){
      B(j*2.093,y+.011,10.169,.038,.015,8.414,0x664965)
      B(0,y+.012,10.169+j*2.09,8.398,.018,.024,0x805763)
    }
    plaque(4.445,y+2.576,14.692,3.297,.506,'BATH CINEMA',ink,white)
    B(0,y+3.243,5.542,14.973,.441,.447,plum)
    B(0,y+3.011,5.314,14.963,.038,.048,rose,'lit')
    for(let s of sides)B(4.964*s,y+1.57,5.542,.322,3.134,.471,plum)
    for(let j=0;j<29;j++)B(0,Y+3.191,19.743+j*.382,9.9,.043,.068,j%4?violet:rose,'lit')
    plaque(4.71,Y+2.738,30.881,3.514,.453,'NEON   /   UPSTAIRS',ink,rose)
  }else{
    // Monochrome vinyl, wireframe walls, a strip of instant photographs.
    for(let i=-5;i<=5;i++){
      for(let s of sides){
        let shift=1.104*i,span=9.6-abs(shift)*1.53
        B(shift*.5,y+.008,8.829-shift*.5*s,.117,.012,span,0xbfbeca,'plain',-s*PI/4)
        B(7.423,y+1.868,7.224+.935*i,.063,.047,4.124,s===1?white:mint,'metal',0,s*1.061)
      }
    }
    let rand=G.rand(2016)
    for(let i=0;i<28;i++){
      T(-6.916+.389*(i%14),y+1.21+.616*Math.floor(i/14),14.761,0,0,rand()*.2-.1)
      B(0,0,0,.341,.429,.046,white)
      B(0,.031,-.032,.293,.292,.033,[iron,plum,blue,wine][i%4])
      E(-.034,.049,-.057,.102,.132,.025,cream)
      E(.071,.025,-.054,.092,.119,.025,gold)
      P()
    }
    B(0,Y+3.058,25,14.833,.178,11.971,ink)
    for(let j=0;j<18;j++){
      B(0,Y+2.942,19.378+j*.624,14.852,.047,.111,0x263659,'lit')
      for(let s of sides)B(s*7.326,Y+1.517,19.378+j*.624,.114,2.90,.107,0x28335d,'lit')
    }
    for(let j=-9;j<=9;j++)B(j*.68,Y+1.571,30.851,.22,2.743,.129,0x25284c,'lit')
    plaque(0,Y+2.507,30.654,3.59,.434,'S M A C K',ink,mint)
  }
  for(let j=0;j<3;j++)banquette(7.117,Y,21.136+j*3.368,-Q,2.875,neon?plumLight:iron)
  for(let j=0;j<3;j++)banquette(7.117,y,2.211+j*2.333,-Q,2.146,neon?wine:ink)
}
function dance(t,neon,y,Y){
  if(neon){
    T(.6,y+3.348,9.516,t*.513)
    C(0,1.605,0,.034,3.21,.034,silver,'metal')
    E(0,0,0,.874,.874,.874,silver,'metal')
    for(let j=0;j<12;j++){
      let a=j*PI/6
      for(let i of sides)B(.421*sin(a),.126*i,-.421*cos(a),.191,.193,.041,[violet,sky,white,rose][(j+i+1)%4],'lit',a)
    }
    P()
    for(let j=0;j<9;j++){
      let a=.851*t+j*.698,b=1.917*t+j*.617
      C(3.517*sin(a),y+.035+(.002*j),9.111+3.795*cos(b),.267,.007,.301,j%2?rose:sky,'lit')
    }
  }else{
    // A slowly travelling wave, no strobe.
    let pair=[[mint,blue],[rose,amber],[violet,white]][lampMode]
    for(let i=0;i<18;i++){
      let z=19.378+i*.624,lift=.5+.5*sin(.671*i-1.827*t),color=pair[i%2]
      B(0,Y+2.893,z,.47+13.894*lift,.028,.134,color,'lit')
      for(let s of sides)B(s*7.269,Y+2.812-lift*1.347,z,.056,.218+2.673*lift,.139,color,'lit')
    }
    for(let j=-9;j<=9;j++){
      let h=1.49+1.039*cos(j*1.368+t*2.937)
      B(.68*j,Y+.323+h*.5,30.75,.198,h,.052,pair[j%2?1:0],'lit')
    }
  }
}

rooms.dancer=dancer // Shared with the Kasbah, across town.
club(true)
club(false)
})()
