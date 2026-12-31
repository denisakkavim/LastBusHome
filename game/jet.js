// Brunswick Street. One threshold for the pub and the street, one quiz answer
// for each of three decades. The sources and invented details are in JET.md.
(() => {
'use strict'
const {PI,cos,sin}=Math,half=PI/2,sides=[-1,1]
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:S,shadow:H}=G
const name='The Jet',front=atlas.jet||{x:85,z:590,yaw:-half-Math.atan(.25)}
const w=22.8,d=13.1,previous=window.building
const pub={...rooms.worldPoint(front,0,d/2),yaw:front.yaw,type:'jet',name,w,d,h:9.5,seed:67,solid:false}
atlas.buildings.push(pub)
window.building=(b,lod)=>{
  if(b!==pub)return previous(b,lod)
  T(front.x,0,front.z,front.yaw)
  outside(lod)
  P()
}
const paper=0xffecc8,snow=0xececdf,ink=0x242124,iron=0x2c3130,rose=0x8c3e37,burg=0x682a28,teal=0x235247,
  oak=0x964f32,dark=0x462619,honey=0xae7647,gold=0xe9b548,steel=0x95978d,navy=0x203041,
  brick=0xa45339,biscuit=0xe9d3a3,glass=0x40545a,orange=0xffbe53,beer=0xe1952c
// Careful with these getters. The room is registered before game exists.
const state=()=>window.game?.jobs?.jet||{}
function update(data){
  game.jobs.jet={...state(),...data}
  game.save?.()
}
const evidence=[
  ['A strip of negatives','On the window ledge, a contact sheet dated 1986. A Cortina with a strip of silver tape down one side. Across the roof of the car, in the very last frame, you can read JET &amp; WHITTLE.', '1986  ·  Jet & Whittle'],
  ['A trophy with one handle','RUNNERS UP, 2001. The plaque says BRUNSWICK. Someone’s given the missing handle back to the cup in blue biro on the wall behind it.', '2001  ·  Brunswick'],
  ['A receipt for a ladder','OCT 2003. On the back of the receipt a signwriter has drawn three letters nearly as tall as the ladder. J E T. In the margin, a division sum gone horribly wrong.', '2003  ·  Jet']
]
function clue(x,z,i){
  return {x,z,title:evidence[i][0],get text(){
    return evidence[i][1]+(state().ending?'':'</p><p>Pat’s collecting evidence for a pub quiz at the bar.')
  },get actions(){
    if(state().ending||state().bits&(1<<i))return [['Leave it there']]
    return [['Make a note',()=>{
      const bits=(state().bits||0)|(1<<i)
      update({bits})
      game.say(bits===7?'All three names  ·  Take your notes to Pat':evidence[i][2],3.5)
    }],['Leave it there']]
  }}
}
const outcomes=[
  ['Read the three names','“Most weeks they fight over half a point. You’ve got them fighting over twenty years.” Pat unpins the score sheet, turns it over and writes the name of every team in first place.','JOINT WINNERS'],
  ['Take the question out','Pat draws a line through question ten. “Fair. I’ll put the one about the capital of Belgium back in. Don’t tell Brussels Sprouts. They got it wrong last week.”','NINE QUESTIONS'],
  ['Make each team use a different name','Pat writes three new team names on the board. “Same building, different years. I’ll give them ten minutes to come up with a chant.”','THREE PUBS CUP']
]
function finish(i){
  update({ending:i+1})
  game.ui.card('souvenir','BRUNSWICK STREET   /   PAT','The adjudication','<p>'+outcomes[i][1]+'</p>',[['Check the scoreboard']])
}
const pat={x:0,z:9.24,title:'Question ten',get text(){
  const {bits=0,ending}=state()
  if(ending)return ['“Nobody’s bought their own crisps since you were here. Everyone’s still claiming a share of the prize.”',
    '“Belgium came up again. They’ve got it now. Asked me if I could do their geography paper.”',
    '“The Brunswick are top of the league. We don’t talk about the Jet. Not since the tie-break.”'][ending-1]
  if(bits===7)return 'Pat lines up your notes. “Oh, very good. Three correct answers. One bag of crisps. You can tell them.”'
  const notes=evidence.filter((e,i)=>bits&(1<<i)).map(e=>e[2])
  return 'Pat slides over the quiz sheet. “What was this pub called when I came here for my first pint? Three teams, three answers. I’ve remembered the pint. I’ve forgotten the year.”</p><p>Check the window ledge, trophy and receipt at the other gold dots. Make a note at each one.'+
    (notes.length?'</p><p>'+notes.join('<br>'):'')
},get actions(){
  const {bits,ending}=state()
  if(ending)return [['Ask about the result',()=>finish(ending-1)]]
  return bits===7?outcomes.map(([a],i)=>[a,()=>finish(i)]):[['Have a look round']]
}}
const spots=[pat,clue(6.2,1.1,0),clue(-9.67,9.63,1),clue(9.89,9.64,2)]
const blocks=[[0,11,10.37,4.1],[-9.97,11.6,2.76,2.98],[9.97,11.6,2.76,2.98]]
const lights=[]
for(const u of [-7.64,-2.91,2.91,7.64])for(const v of [2.74,7.72,11.12])lights.push([u,2.47,v,.93])
for(const k of sides){
  blocks.push([10.7*k,5.23,1.25,8.39],[7.98*k,5.23,1.07,8.39])
  for(const v of [2.17,5.23,8.29])blocks.push([9.31*k,v,1.45,1.35])
  blocks.push([3.81*k,4.23,2.08,2.25],[4.32*k,8.28,.51,.51])
}
const quiz={...front,name,w,d,seamless:true,door:2.04,draw:inside,blocks,lights,spots,animate,
  aliases:['Brunswick Arms','The Jet and Whittle','Jet & Whittle','67 Brunswick Street','Quiz night','South Leam'],sound:'pub'}
rooms.add(quiz)
function animate(t){
  // A little brass-edged clock over the bar. Same accelerated hour as the HUD.
  const angle=2*PI*(window.game?.hour??15.35)
  for(const [a,length] of [[angle/12,.127],[angle,.18]]){
    B(2.45+.5*length*sin(a),2.278+.5*length*cos(a),12.26,.016,length,.022,ink,'plain',0,0,-a)
  }
  const end=state().ending
  S(0,2.094,12.53,2.15,.35,end?outcomes[end-1][2]:'QUIZ NIGHT',ink,paper)
  if(end===3)S(0,1.357,12.53,2.22,.217,'JET   /   BRUNSWICK   /   J&W',ink,gold)
  for(const [x,z,yaw,seed] of [[0,10.71,.11,318],[-4.32,8.28,-2.3,714],[4.32,8.28,2.44,604]]){
    cast.person({x,z,y:.12,yaw:yaw+.11*sin(t*.89+seed),seed,social:true,rest:1,phase:t+seed,speed:0},0)
  }
}
// Sign and planter have their own footprint, well outside the threshold.
function streetPart(u,v,w,d,h,draw){
  const lot={...rooms.worldPoint(front,u,v),yaw:front.yaw,type:'jetProp',w,d,h,seed:67}
  atlas.buildings.push(lot)
  const old=window.building
  window.building=(b,lod)=>{
    if(b!==lot)return old(b,lod)
    T(lot.x,0,lot.z,lot.yaw)
    draw(lod)
    P()
  }
}
function plane(y,z){
  // Draw the aircraft out of coloured enamel, pointing upward on the sign.
  T(0,y,z,0,0,.41)
  E(0,0,0,1.29,.131,.043,snow)
  B(.17,.029,-.021,.809,.026,.026,0x6995da)
  E(.198,.057,0,.35,.11,.043,steel,'metal')
  B(-.431,.122,0,.114,.257,.028,paper,'plain',0,0,.41)
  B(-.427,.05,0,.28,.034,.038,0x71a7dc)
  for(const side of sides){
    B(-.079,.152*side,0,.152,.401,.035,paper,'plain',0,0,side*.485)
    E(-.16,.145*side,-.027,.286,.088,.07,0x79a4e5,'metal')
  }
  P()
}
streetPart(-15.12,-2.21,.27,.27,5.8,lod=>{
  C(0,2.82,0,.196,5.6,.196,ink,'metal')
  C(0,.23,0,.31,.46,.31,iron,'metal')
  B(0,4.34,0,.24,2.11,1.62,0x533c2e,'wood')
  for(const k of sides){
    T(0,0,0,k*half)
    B(0,4.34,-.119,1.52,2.01,.036,ink)
    if(!lod){
      plane(4.101,-.155)
      S(0,4.879,-.146,1.39,.386,'THE JET',ink,snow)
      B(0,4.581,-.143,1.197,.023,.012,steel,'metal')
    }
    P()
  }
  E(0,5.689,0,.31,.38,.31,iron,'metal')
})
for(const k of sides)streetPart(k*6.15,-.837,4.43,1.15,.78,lod=>{
  B(0,.36,0,4.43,.56,1.15,brick,'brick')
  B(0,.65,0,4.49,.085,1.21,stone,'stone')
  B(0,.697,0,4.13,.046,.89,dark)
  if(lod>1)return
  const r=G.rand(981+k)
  for(let i=0;i<16;i++){
    const x=r()*3.88-1.94,z=r()*.44-.22
    E(x,.794,z,.697,.321+.37*r(),.674,i%3?0x4b682f:0x718943,'leaf')
    if(!lod)E(x,.956,z-.236,.175,.146,.185,[0xb1473b,0xd89832,0xa2654a][i%3],'leaf')
  }
})
const stone=0xcac1ae,paint=0xe5dfcc,casing=0x282c30
function upperWindow(x,y,z,w,h,lod){
  B(x,y,z,w+.195,h+.21,.18,casing)
  B(x,y,z-.109,w,h,.065,glass,'glass')
  B(x,y-h/2-.071,z-.131,w+.317,.159,.363,snow,'stone')
  if(lod)return
  for(const k of sides)B(x+k*w*.255,y,z-.134,.057,h,.094,casing)
  B(x,y+h*.24,z-.155,w,.067,.078,casing)
  B(x,y+h*.412,z-.18,w*.46,.078,.16,casing)
}
function outside(lod){
  B(0,.018,-1.45,w+.78,.183,3.38,0xa09787,'paving')
  B(-15.55,-.016,5.23,8.316,.074,16.62,0x675d55,'road')
  B(0,3.798,d/2,w+.27,.36,d+.31,ink,'slate')
  B(.68,5.32,6.24,15.89,3.17,9.75,paint,'brick')
  G.roof(.68,7.946,6.24,15.89,2.16,9.75,paint,'brick')
  for(const k of sides){
    B(.68,7.94,6.24+k*2.552,16.34,.197,5.584,0x654136,'slate',0,k*.42)
    B(.68,6.777,6.24+k*5.15,16.34,.281,.17,paper)
    B(.68,6.914,6.24+k*5.249,16.41,.139,.113,ink,'metal')
  }
  C(.68,9.087,6.24,.224,16.35,.224,0x673e34,'slate',0,0,half)
  B(-6.5,8.07,6.54,1.25,3.69,1.876,brick,'brick')
  B(-6.5,9.87,6.54,1.46,.262,2.035,stone,'stone')
  for(const k of sides)C(-6.5,10.23,6.54+k*.476,.51,.65,.51,brick,'brick')
  // The outside shell remains visible in every cell. Furniture is in the
  // seamless room recorder, which only runs for the near cell.
  B(0,1.86,d,w,3.73,.205,brick,'brick')
  for(const k of sides)B(k*w/2,1.86,d/2,.213,3.73,d,paint,'brick')
  B(0,3.52,.023,w,.424,.25,paint,'brick')
  B(0,3.253,-.23,w+.18,.37,1.049,stone,'stone')
  B(0,3.291,-.766,w+.24,.297,.096,paint,'wood')
  B(0,3.236,-.236,4.29,.875,1.46,paint)
  S(0,3.239,-.974,3.871,.696,'T H E   J E T',paint,ink)
  if(lod>1){
    B(0,1.55,.021,w,3.106,.189,glass,'glass')
    return
  }
  for(const k of sides){
    T(k*w/2,0,0,k*half)
    // Public bar side windows, ripple vents in the frosted glass.
    for(const z of [2.31,5.38,8.45]){
      const x=z*k
      B(x,1.842,-.14,2.35,1.667,.13,navy,'wood')
      B(x,1.842,-.198,2.21,1.514,.091,glass,'glass')
      B(x,2.169,-.235,2.219,.073,.093,casing)
      B(x,.981,-.219,2.579,.162,.304,stone,'stone')
      for(const j of sides)B(x+.437*j,1.856,-.24,.062,1.547,.088,casing)
      if(!lod)for(let j=-3;j<=3;j++)B(x+.309*j,2.393,-.267,.017,.356,.057,casing,'metal')
    }
    B(k*11.647,1.24,-.166,1.33,2.56,.145,navy,'wood')
    B(k*11.647,1.621,-.245,1.111,1.292,.049,glass,'darkglass')
    S(k*11.647,1.635,-.279,.614,.197,'EXIT ONLY',teal,paper)
    C(k*10.43,1.82,-.178,.107,3.693,.107,ink,'metal')
    B(k*11.647,2.859,-.211,1.89,.163,.832,stone,'stone')
    B(k*11.647,2.754,-.362,.811,.057,.119,0xffdd91,'lit')
    P()
  }
  T(-7.265,0,6.33,-half)
  B(0,6.018,-.051,3.258,2.515,.131,navy)
  S(0,5.742,-.134,2.899,.517,'THE JET',navy,snow)
  S(0,5.219,-.134,2.682,.271,'BRUNSWICK STREET',navy,gold)
  T(0,.18,-.014)
  plane(6.499,-.133)
  P()
  P()
  for(const x of [-4.95,-1.05,2.582,6.36])upperWindow(x,5.317,1.29,2.236,1.48,lod)
  for(const k of sides){
    B(.68+k*7.7,5.28,1.17,.102,2.933,.104,iron,'metal')
    B(k*6.23,.367,.013,10.261,.79,.362,paint,'brick')
    B(k*6.23,2.872,.013,10.261,.461,.362,paint,'brick')
    B(k*6.23,.826,-.091,10.261,.155,.629,stone,'stone')
    for(const x of [1.301,4.62,7.94,11.26]){
      B(k*x,1.74,0,.408,3.52,.452,paint,'brick')
      B(k*x,.27,-.114,.531,.451,.495,0x48352d,'brick')
    }
    for(const x of [2.959,6.28,9.6]){
      const u=k*x
      B(u,1.753,-.004,2.925,1.812,.126,navy,'wood')
      B(u,1.756,-.026,2.763,1.642,.201,glass,'glass')
      if(!lod){
        for(const j of [-1,1])B(u+j*.596,1.753,-.126,.071,1.693,.124,casing)
        B(u,2.123,-.127,2.822,.087,.124,casing)
        B(u,1.222,-.127,2.822,.038,.124,gold,'metal')
        for(let i=-3;i<=3;i++)B(u+i*.38,2.396,-.151,.029,.413,.051,casing,'metal')
      }
    }
    if(lod)continue
    T(k*1.052,0,.541,k*half)
    B(0,1.348,0,1.067,2.492,.091,navy,'wood')
    B(0,1.666,-.072,.857,1.42,.042,glass,'darkglass')
    B(0,.571,-.089,.825,.572,.086,teal,'wood')
    B(-.36*k,1.143,-.102,.044,.593,.144,gold,'metal')
    P()
    B(k*1.291,2.453,-.397,.129,.061,.428,ink,'metal')
    E(k*1.291,2.305,-.56,.293,.355,.321,0xffdd91,'lit')
    C(k*1.291,2.49,-.56,.327,.081,.327,ink,'metal')
    B(k*1.391,1.558,-.318,.462,.689,.088,navy)
    S(k*1.391,1.578,-.368,.395,.165,k>0?'67':'BAR',navy,snow)
    if(k>0)for(let j=0;j<3;j++){
      B(-15.321,.032,.86+j*3.12,6.575,.022,.071,stone)
      B(-18.506,.041,2.37+j*3.12,.178,.128,2.079,stone,'stone')
    }
  }
  B(0,2.713,0,2.3,.271,.39,navy)
  S(0,2.706,.21,.693,.242,'EXIT',teal,snow,PI)
}
function pint(x,y,z,ale=beer){
  C(x,y+.006,z,.139,.01,.139,paper,'cloth')
  C(x,y+.094,z,.081,.172,.081,ale,'glass')
  C(x,y+.173,z,.085,.021,.085,paper)
  B(x-.018,y+.116,z-.038,.006,.115,.008,snow)
}
function pendant(u,v){
  T(u,0,v)
  C(0,3.125,0,.017,.862,.017,iron,'metal')
  E(0,2.572,0,.28,.284,.28,0xffe089,'lit')
  C(0,2.777,0,.102,.311,.102,gold,'metal')
  G.cone(0,2.76,0,.712,.344,.712,teal,'metal')
  C(0,2.583,0,.733,.042,.733,gold,'metal')
  C(0,2.561,0,.674,.031,.674,0xffe48b,'lit')
  P()
}
function table(x,z,square=false){
  T(x,0,z)
  H(0,.139,0,2.57,2.17)
  C(0,.212,0,.542,.123,.542,iron,'metal')
  C(0,.482,0,.121,.512,.121,iron,'metal')
  for(const [y,h,col,dia] of [[.779,.109,dark,1.27],[.849,.032,honey,1.241]]){
    if(square)B(0,y,0,1.513,h,1.246,col,'wood')
    else C(0,y,0,dia,h,dia,col,'wood')
  }
  B(.134,.874,.059,.208,.012,.266,paper,'cloth',.36)
  for(let j=0;j<7;j++)B(.094+j*.013,.882,.163-j*.032,.141,.006,.005,navy,'plain',.36)
  B(.216,.889,.113,.169,.017,.019,ink,'plain',-.731)
  pint(.338,.873,-.197)
  pint(-.299,.873,.242,0x682609)
  if(!square)for(const k of sides){
    T(.119*k,0,.882*k,k<0?PI-.11:.26)
    for(const u of sides)for(const v of sides)B(.177*u,.297,.171*v,.041,.386,.041,dark,'wood')
    B(0,.511,0,.467,.088,.442,dark,'wood')
    B(0,.572,0,.464,.058,.446,rose,'cloth')
    B(0,.831,.201,.467,.584,.079,oak,'wood',0,.137)
    B(0,.931,.168,.429,.311,.069,burg,'cloth',0,.137)
    P()
  }
  P()
}
function bar(){
  H(0,.147,9.464,12.1,2.376)
  B(0,.636,9.646,10.17,1.124,1.164,dark,'wood')
  B(0,1.17,9.543,10.377,.117,1.276,honey,'wood')
  B(0,1.092,8.933,10.391,.045,.065,gold,'metal')
  C(0,.32,8.887,.056,10.17,.056,gold,'metal',0,0,half)
  for(let j=-5;j<=5;j++){
    B(.91*j,.654,9.04,.873,.739,.137,oak,'wood')
    B(.91*j,.654,8.965,.683,.576,.034,dark,'wood')
    B(.91*j,.654,8.943,.612,.51,.02,oak,'wood')
    C(.91*j,.319,8.976,.049,.182,.049,gold,'metal',0,half)
  }
  B(0,1.22,12.851,10.381,2.44,.341,dark,'wood')
  B(0,1.53,12.633,2.51,1.393,.126,ink)
  // Handwritten scores and the result change while the pub stays loaded.
  for(const k of sides){
    B(k*3.147,1.645,12.651,3.56,1.623,.146,glass,'darkglass')
    for(const y of [.922,1.398,1.881]){
      B(k*3.15,y,12.466,3.737,.075,.427,honey,'wood')
      for(let j=0;j<13;j++){
        const x=k*(1.529+j*.271),col=[teal,steel,oak,burg,dark][(j+Math.round(y*37))%5]
        const h=j%2?.243:.207
        C(x,y+.04+h/2,12.41,.14,h,.14,col,'glass')
        C(x,y+.083+h,12.41,.067,.129,.067,col,'glass')
        C(x,y+.16+h,12.41,.079,.031,.079,j%4?gold:rose,'metal')
        B(x,y+.15,12.344,.116,.093,.032,j%4?paper:orange)
      }
    }
    const x=2.31*k
    B(x,1.232,9.282,1.541,.02,.45,ink)
    for(const u of sides){
      C(x+u*.493,1.52,9.417,.087,.566,.087,gold,'metal')
      pint(3.571*k,1.232,9.634+u*.225)
    }
    C(x,1.802,9.417,.12,1.212,.12,gold,'metal',0,0,half)
    for(const u of [-1,0,1]){
      const px=x+u*.328
      C(px,1.79,9.337,.287,.151,.287,iron,'metal',0,half)
      C(px,1.79,9.247,.233,.068,.233,[gold,paper,rose][u+1],'lit',0,half)
      B(px,1.597,9.278,.047,.199,.066,iron,'metal')
      C(px,1.964,9.382,.069,.227,.069,ink,'wood',0,.18)
    }
  }
  B(0,1.239,9.264,.461,.02,.32,paper,'cloth',.173)
  for(let i=0;i<3;i++)B(0,1.63-i*.204,12.55,2.157,.018,.011,stone)
  B(-4.27,1.392,9.485,.681,.321,.36,iron,'metal')
  B(-4.27,1.46,9.289,.411,.099,.021,0x427261,'lit')
  B(0,2.924,9.93,10.78,.353,2.427,dark,'wood')
  B(0,2.732,8.731,10.796,.084,.176,honey,'wood')
  for(let j=-4;j<=4;j++)C(j*1.151,2.721,9.129,.206,.072,.206,0xffca81,'lit')
}
function inside(){
  B(0,.021,d/2,w,.202,d,burg,'cloth')
  B(0,3.562,d/2,w,.112,d,paper)
  // Faded carpet border and the brickwork below the windows.
  for(const k of sides){
    B(k*6.327,.128,6.59,2.677,.009,12.99,0x894036,'cloth')
    for(const x of [5.127,7.52])B(k*x,.136,6.58,.084,.011,13.03,honey,'cloth')
    for(let j=0;j<16;j++){
      B(k*6.328,.137,.458+j*.794,.517,.009,.519,0x652f29,'cloth',PI/4)
      B(k*6.328,.143,.458+j*.794,.196,.009,.198,0xba8a53,'cloth',PI/4)
    }
    B(k*11.282,1.731,d/2,.13,3.419,d,biscuit)
    B(k*11.176,.692,d/2,.144,1.221,d,dark,'wood')
    B(k*6.313,.438,.192,10.21,.666,.098,dark,'wood')
    B(k*6.313,.881,.253,10.21,.084,.423,honey,'wood')
    for(const i of [2.959,6.28,9.6]){
      const x=i*k
      B(x,1.757,.118,2.757,1.612,.053,0x465351,'glass')
      B(x,2.193,.192,2.771,.095,.082,oak,'wood')
      for(const j of sides){
        B(x+j*.62,1.765,.193,.079,1.664,.082,oak,'wood')
        for(let n=0;n<5;n++)C(x+j*(1.143+n*.074),1.81,.287+n%2*.057,.178,1.857,.132,n%2?burg:rose,'cloth')
      }
      B(x,2.734,.261,3.07,.261,.391,burg,'cloth')
    }
    for(const x of [10.629,7.998]){
      B(k*x,.346,5.23,1.142,.413,8.39,dark,'wood')
      B(k*x,.596,5.23,1.165,.173,8.39,rose,'cloth')
      const u=x<9?-1:1
      B(k*(x+.415*u),.983,5.23,.311,.973,8.393,dark,'wood')
      for(let j=0;j<14;j++)B(k*(x+.244*u),1.02,1.352+j*.597,.196,.773,.58,burg,'cloth',0,0,-k*u*.11)
    }
    for(const z of [2.17,5.23,8.29])table(9.31*k,z,true)
    table(3.81*k,4.23)
    B(9.989*k,.751,11.577,2.73,1.253,2.986,dark,'wood')
    B(9.989*k,1.42,11.577,2.741,.119,3.052,honey,'wood')
    B(9.989*k,2.07,11.289,2.498,1.231,.087,teal,'cloth')
    S(9.989*k,2.356,11.227,2.194,.286,k<0?'BRUNSWICK':'WHAT’S ON',teal,paper)
    for(let i=0;i<5;i++)B(9.989*k+.411*(i-2),1.923,11.204,.326,.412,.052,i%2?stone:paper,'cloth',0,0,i*.067-.12)
    if(k>0)for(const z of [3.719,6.724,9.661])B(0,3.419,z,w,.24,.247,dark,'wood')
  }
  for(let i=0;i<5;i++)B(6.023+i*.093,.929,.314,.084,.009,.174,i%2?ink:navy)
  B(-9.762,1.581,10.374,.507,.187,.467,ink,'wood')
  C(-9.762,1.749,10.374,.099,.186,.099,gold,'metal')
  E(-9.762,1.881,10.374,.392,.367,.391,gold,'metal')
  C(-9.762,2.035,10.374,.406,.169,.405,gold,'metal')
  for(let j=0;j<11;j++){
    let a=-2.152+j*.411
    C(-9.531+.109*cos(a),1.968+.133*sin(a),10.374,.026,.069,.029,gold,'metal',0,0,a)
  }
  B(9.909,1.488,10.463,.185,.013,.328,paper,'cloth',-.261)
  for(const [x,,z] of lights)pendant(x,z)
  for(const x of [-7.019,7.019]){
    B(x,1.843,12.836,2.77,1.627,.231,dark,'wood')
    B(x,1.843,12.692,2.46,1.34,.143,navy)
    for(let i=0;i<5;i++)B(x+.156,2.203-i*.181,12.606,1.772-i*.175,.019,.031,paper)
    S(x,2.323,12.606,1.821,.162,x>0?'LEAGUE TABLE':'HOUSE RULES',navy,paper)
    B(x,1.191,12.571,2.687,.104,.321,oak,'wood')
    B(x,1.261,12.523,.221,.042,.053,snow,'cloth',.128)
  }
  for(const k of sides){
    B(k*5.13,1.702,12.688,.169,3.267,.647,dark,'wood')
    B(k*5.13,1.824,12.278,.301,.761,.13,gold,'metal')
    C(k*5.13,1.981,12.121,.242,.457,.234,0xffdc9c,'lit')
    B(k*4.738,1.23,9.201,.163,.037,.118,teal,'cloth')
  }
  C(2.45,2.278,12.352,.486,.093,.486,gold,'metal',0,half)
  C(2.45,2.278,12.297,.414,.049,.414,paper,'cloth',0,half)
  // Diamond runner from the front step to the foot rail.
  B(0,.128,4.476,2.137,.009,8.901,0x652f29,'cloth')
  for(const k of sides)for(const x of [.893,.975])B(k*x,.135,4.476,.023,.008,8.837,honey,'cloth')
  for(let j=0;j<8;j++){
    B(0,.136,.619+j*1.093,.687,.009,.687,0x773934,'cloth',PI/4)
    for(const k of sides)B(k*.36,.142,.619+j*1.093,.229,.009,.229,0xa96f48,'cloth',PI/4)
  }
  bar()
}
})()
