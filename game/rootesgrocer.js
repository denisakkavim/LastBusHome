// Rootes Grocery Store, autumn term. Floor-plan proportions and changes in
// stock position follow Walmsley et al. (2018), Additional file 3, figure S3.
// The paper gives no metre scale. This is a fit to our north building.
// Preserve the existing onion, the recording action and the public door.
;(()=>{
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L}=G
const {PI,cos,sin}=Math,H=PI/2,side=[-1,1]
const ink=0x1c2c30,steel=0x778181,paper=0xfff3d7,cream=0xd8d4c2,white=0xfffbeb,
  ice=0xfffaff,oak=0xb18452,lime=0xb7ce68,leaf=0x376149,blue=0x285678,red=0xbd332f,
  gold=0xf0b23f,amber=0xee8634,violet=0x753a63
const X=u=>(u-276)*.096,Z=v=>(v-306)*.096
const gate=rooms.gates.find(g=>g.name==='Rootes Grocery Store'),a=gate.room
const entry=X(90)
const depth=Z(494),width=X(518)*2
gate.u=entry
Object.assign(a,rooms.worldPoint(gate,-entry,0),{
  w:width,d:depth,doors:[entry],blocks:[],lights:[],draw
})
const pieces=[]
function fixture(x,z,w,d,model,angle=0){
  a.blocks.push([x,z,w,d,angle])
  pieces.push(()=>{T(x,0,z,angle);model();P()})
}
function sign(x,y,z,w,h,words,colour,letters=paper,yaw=0){
  T(x,y,z,yaw)
  B(0,0,0,w+.07,h+.05,.062,colour)
  L(0,0,-.042,w,h,words,colour,letters)
  P()
}
function shopper(x,z,seed,yaw){
  fixture(x,z,.475,.411,()=>cast.person({x:0,y:.128,z:0,seed,yaw,phase:seed*.33,speed:0,rest:1,social:true},0))
}
// The back of the shop steps in twice around the Post Office and once
// beyond the last short rack. Keep the playable floor and the radar together.
const boundary=[
 [34,306],[518,306],[518,427],[405,427],[405,494],[145,494],
 [145,388],[116,388],[116,412],[34,412]
].map(([u,v])=>[X(u),Z(v)])
for(const [u,v,r,s] of [[34,412,116,494],[116,388,145,494],[405,427,518,494]]){
  a.blocks.push([X((u+r)/2),Z((v+s)/2),(r-u)*.096,(s-v)*.096])
}
a.floorPlan=ctx=>{
  ctx.beginPath()
  for(const [x,z] of boundary)ctx.lineTo(x,z)
  ctx.closePath();ctx.fill();ctx.stroke()
}
function shell(){
  B(0,.038,depth/2,width,.18,depth,0xc4bca8,'stone')
  B(0,4.52,depth/2,width,.18,depth,cream)
  for(let j=0;j<boundary.length;j++){
    const [x,z]=boundary[j],[u,v]=boundary[(j+1)%boundary.length]
    const len=Math.hypot(u-x,v-z)
    T((x+u)*.5,0,(z+v)*.5,Math.atan2(v-z,u-x))
    B(0,2.22,0,len+.066,4.44,.143,cream)
    B(0,3.39,.093,len,.742,.118,leaf)
    B(0,2.954,.107,len,.091,.133,lime)
    B(0,.22,.08,len,.18,.11,ink)
    P()
  }
  for(let j=0;j<10;j++){
    const x=-21.33+j*4.69
    for(let k=0;k<3;k++){
      const z=3.18+5.75*k
      if(k===2&&(x<X(145)||x>X(405)))continue
      B(x,4.352,z,.644,.118,4.32,steel,'metal')
      B(x,4.275,z,.598,.054,4.229,ice,'lit')
      B(x,4.218,z,.039,.035,4.231,cream)
    }
  }
  T(entry,0,0)
  for(const s of side){
    B(s*.641,1.551,.165,1.269,2.873,.164,ink,'metal')
    B(s*.64,1.566,.269,1.163,2.625,.057,0x658086,'darkglass')
    B(s*.64,1.397,.314,1.17,.081,.061,lime)
    B(s*2.561,1.567,.136,2.313,2.77,.091,0x71919a,'glass')
    B(s*2.561,1.389,.207,2.314,.077,.053,lime)
  }
  B(0,.138,1.023,2.654,.019,1.876,ink,'cloth')
  sign(0,3.364,.229,2.316,.458,'EXIT   ↑',leaf,white,PI)
  P()
  sign(0,3.41,depth-.193,7.46,.6,'Rootes Grocery Store',leaf)
  sign(-3.55,3.462,.178,4.741,.581,'SELF CHECKOUT',leaf,white,PI)
  sign(2.88,3.462,.179,3.878,.581,'CHECKOUTS',leaf,white,PI)
  for(let j=0;j<6;j++){
    const x=-10.73+j*3.62
    B(x,1.35,depth-.492,3.603,2.461,.84,steel,'metal')
    B(x,1.387,depth-.943,3.41,2.19,.094,0x384642,'display')
    B(x,2.462,depth-1,3.41,.053,.071,ice,'lamp')
    for(let k=-1;k<=1;k++){
      B(x+1.12*k,1.363,depth-1.017,.06,2.191,.089,chrome,'metal')
      B(x+1.12*k+.108,1.435,depth-1.067,.032,.585,.061,ink,'metal')
    }
  }
}
for(let j=0;j<6;j++)a.blocks.push([-10.73+j*3.62,depth-.49,3.6,.996])
for(let x of [-18,-12,-6,0,6,12])for(let z of [4,13])a.lights.push([x,3.66,z,1.11])

function rack(u,v,len,title,colour=leaf,yaw=0,style=0){
  const x=X(u),z=Z(v)
  fixture(x,z,1.055,len,()=>{
    const face=-len*.5
    B(0,1.132,0,.16,2.022,len-.059,steel,'metal')
    B(0,.261,0,1.043,.259,len,ink,'metal')
    for(let s of side){
      B(0,1.175,s*(len*.5-.062),1.07,2.09,.126,oak,'wood')
      // The display material computes shelf depth along local z. Rotate
      // the cabinet, not just its dimensions, to keep that axis correct.
      B(.318*s,1.216,0,len-.18,1.82,.368,ink,'display',s*H)
      const bay=(len-.39)/4
      for(let k=0;k<4;k++){
        const y=.584+k*.441
        for(let j=0;j<4;j++){
          const t=(j-1.5)*bay
          if((k+j+style+1)%2)continue
          const colour=[red,leaf,blue,amber,violet,paper][(k*7+j+style)%6]
          for(let i=-1;i<=1;i++){
            const z=t+i*.208
            if(style===2)C(.472*s,y,z,.186,.328,.186,colour)
            else B(.47*s,y,z,.173,.314-.047*(i+1),.194,colour)
            B(.565*s,y+.023,z,.018,.087,.15,colour===paper?red:paper)
          }
          B(.563*s,y-.191,t,.027,.074,.19,gold)
        }
      }
    }
    for(let j=0;j<5;j++){
      B(0,.365+j*.441,0,1.09,.058,len-.055,cream,'metal')
      B(0,.341+j*.441,0,1.101,.053,len-.064,ink)
    }
    B(0,2.14,0,1.11,.117,len,colour)
    // Real stock at the end caps, parallax shelves along the runs.
    for(let i=0;i<4;i++){
      const y=.426+i*.389
      B(0,y,face-.171,1.051,.048,.375,cream,'metal')
      B(.203,y-.021,face-.372,.216,.083,.018,gold)
      for(let j=0;j<5;j++){
        const x=(j-2)*.188, c=[red,leaf,blue,amber,violet,paper][(i+style+(j>2?1:0))%6]
        if(style===1||style===2){
          C(x,y+.128,face-.192,.162,.211,.162,c)
          C(x,y+.235,face-.192,.17,.021,.17,paper)
          B(x,y+.118,face-.271,.099,.069,.018,gold)
        }else{
          B(x,y+.165,face-.199,.169,.278,.152,c)
          B(x,y+.204,face-.286,.129,.083,.021,paper)
        }
      }
    }
    sign(0,2.008,face-.133,1.099,.307,title,colour)
    if(style===1||style===2){
      for(let j=-1;j<=1;j++){
        const t=len*.317*j
        C(0,3.876,t,.022,1.108,.022,ink)
        E(0,3.172,t,.639,.706,.639,red,'cloth')
        for(const s of side)C(0,3.17+s*.347,t,.283,.062,.283,gold,'metal')
        for(let k=-1;k<=1;k++)C(0,3.17+k*.123,t,k?.613:.657,.012,k?.613:.657,0x812627)
        C(0,2.711,t,.042,.178,.042,gold,'cloth')
      }
    }
  },yaw)
}
// Four cross aisles in the eastern bay, seven in the deep central bay.
for(const [u,v,len,title,colour,style] of [
  [179,424,8.75,'BAKERY',leaf,0],[202,424,8.75,'PASTA',leaf,0],
  [230,422,8.32,'RICE',red,1],[265,424,8.28,'NOODLES',red,2],
  [295,421,7.24,'SAUCES',leaf,0],[324,414,5.94,'CRISPS',leaf,0],
  [353,401,3.41,'TEA',leaf,0]
])rack(u,v,len,title,colour,0,style)
for(let [u,v,n,t] of [[416,342,6.784,'CEREAL'],[416,354,6.784,'CEREAL'],[425,377,6.892,'COFFEE'],[425,401,6.892,'BISCUITS']])rack(u,v,n,t,blue,H)

// The drinks chiller faces the entrance. The produce runs down the
// first aisle on its return. Those positions changed between 2015 and 2016.
fixture(X(130.5),Z(381.2),2.788,1.225,()=>{
  B(0,1.316,0,2.78,2.369,1.221,ink,'metal')
  for(let j=0;j<4;j++){
    const h=.421+j*.438
    B(0,h,-.704,2.73,.044,.263,chrome,'metal')
    for(let i=-7;i<=7;i++){
      const x=i*.167,c=[red,leaf,amber,blue,gold][(j+Math.floor((i+7)/5))%5]
      C(x,h+.168,-.716,.14,.252,.14,c)
      C(x,h+.314,-.716,.057,.047,.057,paper)
      B(x,h+.177,-.79,.106,.093,.019,cream)
    }
  }
  sign(0,2.328,-.641,2.69,.341,'CHILLED DRINKS',leaf)
  for(const s of side)B(s*1.346,1.297,-.823,.051,1.947,.04,ice,'lit')
})
fixture(X(103),Z(351),3.765,1.061,()=>{
  B(0,.378,0,3.741,.494,1.02,leaf)
  B(0,1.147,.293,3.741,1.069,.402,leaf)
  for(let j=0;j<3;j++){
    B(0,.651+.349*j,-.184,3.742,.05,.739,chrome,'metal')
    for(let i=-6;i<=6;i++){
      const x=i*.269,col=j===1?red:i%3?blue:leaf
      B(x,.813+.349*j,-.273,.239,j===1?.19:.263,.346,j===1?ink:cream)
      B(x,.841+.349*j,-.462,.106,.164,.043,col)
    }
  }
  B(0,1.7,0,3.74,.114,1.055,leaf)
  sign(0,1.624,-.62,2.24,.246,'FOOD TO GO',leaf)
  B(0,1.473,-.533,3.631,.031,.032,ice,'lit')
})
const chrome=0xb8bab3
fixture(X(152),Z(432),1.315,8.361,()=>{
  B(0,.47,0,1.307,.69,8.36,oak,'wood')
  B(-.61,1.264,0,.123,2.25,8.36,leaf)
  for(let i=0;i<6;i++){
    const z=(i-2.5)*1.358,col=[0xe2a85c,0xc05b2c,0x96a942,0xb03424,0xee9721,0x558432][i]
    B(0,.849,z,1.24,.137,1.29,ink,'metal')
    B(.635,.899,z,.039,.185,1.286,leaf)
    sign(.663,.898,z,.568,.16,i?'FRESH':'ONIONS',paper,ink,H)
    for(let k=0;k<5;k++)for(let h=-2;h<=2;h++){
      const x=-.343+k*.206,t=z+h*.211
      E(x,.979+.033*sin(k*5+h),t,.204,.178,.204,col)
      if(!i)G.cone(x,1.109,t,.088,.138,.088,0xf2c888)
    }
  }
  sign(-.491,1.973,0,5.83,.539,'Fruit & vegetables',leaf,white,H)
})
// Six self-checkouts, as reported in early 2017. Aim the screens into
// the shop. Preserve a cross aisle between the queue and the shelf ends.
for(let i=0;i<6;i++){
  fixture(-6.748+i*1.455,4.273,1.33,1.112,()=>{
    B(0,.578,0,1.29,.893,.912,steel,'metal')
    B(0,1.06,0,1.33,.086,1.06,chrome,'metal')
    B(.161,1.181,-.091,.683,.194,.729,ink,'metal')
    B(.161,1.292,.077,.418,.023,.28,0x621725,'glass')
    B(.17,1.485,-.261,.112,.661,.092,steel,'metal')
    B(.172,1.711,-.108,.612,.479,.083,ink,'metal',0,.193)
    B(.172,1.727,-.052,.532,.39,.041,blue,'lit',0,.193)
    for(let j=0;j<3;j++)B(.148,1.627+j*.084,-.006,.35-j*.046,.042,.023,0xc1e4cd,'lit')
    B(-.401,1.117,.021,.413,.053,.887,ink,'metal')
    C(.523,1.833,-.366,.041,1.555,.041,steel,'metal')
    C(.523,2.589,-.366,.104,.166,.104,i===3?amber:0x81cf80,'lamp')
    sign(.523,2.291,-.305,.239,.247,String(i+1),leaf,white,PI)
  })
}
fixture(4.386,3.644,5.442,1.357,()=>{
  B(0,.617,0,5.417,.974,1.335,leaf)
  B(0,1.128,0,5.445,.103,1.342,chrome,'metal')
  for(let s of side){
    B(1.331*s,1.19,.134,1.541,.043,.764,ink,'metal')
    B(.391*s,1.398,-.144,.526,.444,.178,ink,'metal')
    B(.391*s,1.392,-.047,.457,.325,.031,0x5686b2,'lit')
  }
})
shopper(4.69,2.409,390,PI)
shopper(-5.21,5.438,311,.171)
shopper(7.94,8.289,177,.81)
// Post Office counter and undelivered parcels, just beyond the entrance.
fixture(X(54),Z(355),3.44,4.46,()=>{
  B(1.106,.647,0,1.039,1.014,4.375,red,'metal')
  B(1.117,1.186,0,1.167,.083,4.405,chrome,'metal')
  B(-1.355,1.203,0,.703,2.141,4.39,oak,'wood')
  for(let j=-2;j<=2;j++){
    B(.938,1.979,.995*j,.071,1.588,.074,steel,'metal')
    B(1.437,1.314,.907*j,.242,.163,.511,paper,'plain',.12*j)
    for(let i=0;i<4;i++){
      B(-.932,.515+.446*i,.807*j,.477,.369,.701,(i+j)%3?0xc79863:0xa2815b)
      B(-.687,.511+.446*i,.807*j,.022,.182,.279,paper)
    }
  }
  sign(1.146,2.686,0,4.41,.682,'POST OFFICE',red,white,H)
  B(1.137,1.424,-.536,.358,.439,.516,ink,'metal')
  cast.person({x:.051,y:.128,z:-.325,yaw:H,rest:1,social:false,speed:0,seed:811,phase:3},0)
})
const messages=[
 ['Say it’s going well','“Done two loads of washing. Can now find the library from either end.”'],
 ['Tell the truth','“Had tea in a measuring jug this morning. Miss the noise the gate makes.”'],
 ['Ask for the recipe','“How much is a knob of butter? And how can you tell when the onions have gone clear?”']
]
function post(){
  const S=game
  if(messages[S.jobs.letterHome]&&Number.isInteger(S.jobs.letterHome)){
    const choice=messages[S.jobs.letterHome]
    return S.ui.card('souvenir','Post Office  /  Coventry','Proof of posting',
      '<p>'+choice[1]+'</p><p>The duplicate slips out of the back of your diary. You turn it over and find a little butter stain, almost transparent.</p>',[['Put it away']])
  }
  S.ui.card('souvenir','Post Office  /  Coventry','Five lines of space',
    '<p>A postcard of the Cathedral. On the back, in your best biro.</p>',
    [...messages.map(([label,words],i)=>[label,()=>{
      S.jobs.letterHome=i
      S.audio?.snippet('shutter')
      S.save?.()
      S.ui.card('souvenir','Post Office  /  Coventry','On its way',
        '<p>'+words+'</p><p>You fold the receipt and slip it into your diary.</p>',[['Pocket the pen']])
    }]),['Keep the card']])
}
a.spots[0].x=X(166)
a.spots[0].z=Z(396)
a.spots.push(
  {x:X(82),z:Z(355),title:'Second class',text:'You can have a stamp on its own. There’s a pen on a chain.',actions:[['Check your post',post],['Carry on']]},
  {x:-1.935,z:5.66,title:'Please wait for assistance',text:'The machine has taken exception to the weight of a sticker. A green light two places down flashes on. Someone behind you says “Go on, mate.” Six people go at once.'},
  {x:X(280),z:Z(409),title:'Two sachets',text:'You turn the noodle pot over. Add the powder first. Add the oil last. Keep the little folding fork for the days you forget cutlery.'}
)
function draw(){
  shell()
  for(const f of pieces)f()
}
})()
