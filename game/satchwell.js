// Mill Weir • The Benjamin Satchwell. See SATCHWELL.md for evidence and liberties.
// Looking in from the Parade, -X is the right hand shop (112), +Z heads west.
(() => {
'use strict'
const A=window.atlas, standard=window.building, {PI,sin,cos,abs,min,max}=Math
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:S,shadow:shade}=G
const sides=[-1,1], east=PI/2, w=14.4,d=31.8,x=-81.9,z=-235.7
const navy=0x172e4a,ink=0x101c28,blue=0x294768,gold=0xe7b963,brass=0xb3884d,ivory=0xffedd0,
  amber=0xffcb75,cream=0xe9ddc6,white=0xf4edde,clay=0xb0735c,slate=0x44474d,iron=0x262326,
  oak=0x915234,walnut=0x5a3426,ebony=0x2b1b1b,leather=0x873e36,sage=0x466452,
  russet=0x9e4e2e,carpet=0x723939,tobacco=0xc68d53,beer=0xc47524
const name='The Benjamin Satchwell',doors=[-3.6,3.6],back=3.84
// Split one 29.725 m shop row. Keep its north end, seed and pavement alignment.
const shop=A.buildings.find(b=>b.type==='shops'&&abs(b.z+243.3)<.01&&abs(b.x+88.9)<.01)
if (!shop) throw Error('Missing plot on the Parade at 112–114')
const end=shop.z-shop.w/2
shop.w=z-w/2-end-.025
shop.z=end+shop.w/2
const pub={type:'shops',name,x:x-d/2,z,w,d,h:13.25,yaw:east,seed:112114,solid:false}
A.buildings.push(pub)
A.pois.push({name,area:'Leamington',kind:'pub',x:x+2,z:z+doors[0]})
window.building=(b,lod)=>{
  if(b!==pub)return standard(b,lod)
  T(x,0,z,east)
  terrace(lod)
  P()
}
function terrace(lod){
  B(0,.012,-.935,w,.21,1.87,0xa7a099,'paving')
  // A deep, low return carries the bar behind the two taller listed houses.
  B(0,4.02,(d+12)/2,w,.36,d-12,slate,'slate')
  for(let s of sides){
    let u=s*3.6,no112=s<0,pigment=no112?clay:0xebdfca
    B(u,8.545,6,7.2,9.31,12,pigment,no112?'brick':'stone')
    G.roof(u,14.21,6,7.2,2.08,12,slate,'slate')
    if(lod>1)continue
    for(const [y,h,depth,col] of [[3.98,.24,.33,cream],[7.55,.17,.21,cream],[12.93,.2,.3,cream],[13.14,.23,.45,white]]){
      B(u,y,-depth*.35,7.2,h,depth,col,'stone')
    }
    for(let k of sides){
      let a=u+1.72*k
      for(const [cy,h,rows] of [[5.76,2.63,4],[8.8,2.16,4],[11.547,1.18,2]]){
        const low=cy-h/2,high=cy+h/2
        if(lod){B(a,cy,-.04,1.43,h,.09,0x374555,'sash');continue}
        // Deep reveals, 6-over-6 lights, half-height 3-over-3 at the attic.
        B(a,cy,-.041,1.59,h+.17,.105,0x74685d)
        B(a,cy,-.099,1.435,h,.04,0x354555,'glass')
        B(a,low-.087,-.178,1.87,.13,.37,cream,'stone')
        if(no112)B(a,high+.175,-.084,1.77,.196,.147,cream,'stone')
        for(let i=0;i<4;i++)B(a+(i-1.5)*.488,cy,-.151,(i%3?.031:.076),h+.1,.081,white)
        for(let i=0;i<=rows;i++)B(a,low+i*h/rows,-.16,1.55,i===rows/2||i%rows===0?.073:.029,.094,white)
        B(a,cy,12.012,1.37,h,.075,0x454953,'sash')
      }
    }
    shopfront(s,lod)
  }
  B(-6.23,15.19,6,1.36,2.91,.98,clay,'brick')
  if(lod>1){
    B(0,1.84,d/2,w,4.12,d,navy)
    return
  }
  B(-6.23,16.58,6,1.5,.19,1.17,cream,'stone')
  for(let i=-1;i<=1;i++)C(-6.23+i*.44,16.98,6,.32,.64,.32,0x965140,'brick')
  if(lod)return
  B(-.05,7.923,-.232,.087,10.08,.11,ink,'metal')
  // A projecting board is legible while walking *along* the Parade.
  B(6.59,4.57,-.96,.083,.111,2.1,ink,'metal')
  B(6.59,4.92,-.63,.072,.087,1.64,ink,'metal',0,.439)
  for(let t of sides)B(6.59,4.41,-1.26+t*.43,.04,.351,.04,brass,'metal')
  B(6.59,3.64,-1.26,.131,1.4,1.31,brass,'metal')
  B(6.59,3.64,-1.26,.154,1.34,1.25,navy)
  for(let t of sides){
    T(6.59+.088*t,3.64,-1.26,t*east)
    C(0,.244,0,.682,.035,.682,gold,'metal',0,east)
    E(0,.345,-.02,.275,.295,.109,ink)
    E(0,.129,-.021,.479,.257,.1,ink)
    S(0,-.238,-.017,1.161,.237,'SATCHWELL',navy,ivory)
    S(0,-.455,-.017,1.143,.166,'WETHERSPOON',navy,gold)
    P()
  }
}
function shopfront(side,lod){
  const u=side*3.6
  T(u,0,0)
  B(0,3.36,0,7.198,1.117,.53,navy)
  B(0,3.33,-.31,6.95,.696,.106,ink)
  S(0,3.326,-.371,6.54,.573,'THE BENJAMIN SATCHWELL',ink,gold)
  B(0,3.82,-.121,7.2,.169,.891,navy,'wood')
  B(0,3.713,-.371,7.2,.044,.351,gold,'metal')
  B(0,2.774,-.16,7.2,.116,.617,blue,'wood')
  B(0,2.615,-.09,2.45,.297,.246,navy)
  S(0,2.616,-.22,2.19,.252,'W E T H E R S P O O N',navy,ivory)
  if(lod){
    B(0,1.43,.11,7.19,2.84,.083,0x614535,'glass')
    P();return
  }
  S(0,2.613,.062,.736,.257,'EXIT',0x125842,ivory,PI)
  for(let s of sides){
    // Doors folded back inside the returns. Leave the view out to the Regent.
    T(s*1.174,0,.58,s*east)
    B(0,1.26,0,1.13,2.4,.07,navy,'wood')
    B(0,1.544,-.043,.938,1.534,.03,0x354453,'darkglass')
    B(0,.441,-.039,.865,.398,.064,blue)
    B(.386*s,1.212,-.138,.052,.657,.051,gold,'metal')
    P()
    for(let a of [1.304,3.448]){
      B(s*a,1.391,0,.289,2.78,.52,navy,'wood')
      B(s*a,1.393,-.264,.142,2.002,.038,blue,'wood')
      B(s*a,.306,-.012,.326,.571,.652,ink)
      B(s*a,2.616,-.01,.351,.216,.629,ink)
      B(s*a,2.466,-.118,.359,.052,.496,brass,'metal')
    }
    const a=s*2.381
    B(a,.337,.028,1.905,.689,.335,navy,'wood')
    B(a,.676,-.04,1.977,.092,.579,blue,'wood')
    B(a,2.51,.067,1.903,.381,.11,0xbf8e52,'glass')
    B(a,2.303,-.013,1.941,.078,.296,navy)
    for(let i of sides){
      B(a+i*.482,.367,-.149,.803,.339,.047,blue,'wood')
      B(a+i*.482,.367,-.171,.695,.239,.021,navy,'wood')
      B(a+i*.314,1.72,.029,.062,2,.128,navy)
      B(a+i*.483,2.51,-.008,.193,.193,.043,0x51675f,'glass',0,0,PI/4)
    }
    // Warm transom lights and a glazed menu case just beside each entrance.
    C(a,3.695,-.861,.216,.122,.211,brass,'metal',0,-.49)
    B(a,3.795,-.648,.041,.046,.451,brass,'metal',0,.4)
    C(a,3.617,-.819,.188,.035,.19,amber,'lit',0,-.49)
    if(s===side){
      B(a,1.34,-.09,.574,.954,.115,brass,'metal')
      B(a,1.34,-.16,.519,.907,.037,cream)
      S(a,1.663,-.185,.493,.117,s<0?'CASK ALES':'BREAKFAST',cream,ink)
      for(let i=0;i<8;i++)B(a,1.521-i*.073,-.182,.409,.016,.012,i%3?walnut:russet)
    }
  }
  S(-1.304*side,1.869,-.29,.246,.151,side<0?'112':'114',blue,ivory)
  P()
}
// Three wide shallow risers. The eye follows a continuous grade between treads.
const floor=(u,v)=>.12+.39*min(1,max(0,min(v-1.8,-u)/1.2,(v-26)/1.2))
const blocks=[[-5.503,14,2.999,19.37]]
const bulbs=[]
for(let v of [2.21,7.58,13.36,19.14,24.92,29.01]){
  for(let u of [-3.18,3.18]) bulbs.push([u,2.73,v,.852])
}
const spots=[
  {x:4.52,z:5.44,title:'In the flyleaf',text:'A phone number, written in pencil. Underneath in blue biro, “He’s got the extension lead. We’ve got his slow cooker.”'},
  {x:-3.71,z:10.83,title:'A round for one',text:'The table number on the app is right. A single garden pea arrives on a blue and white plate. Your phone lights up. “Eaten much today?”'},
  {x:5.43,z:22.08,title:'Two men and a spring',text:'In 1784 Benjamin Satchwell and William Abbott found a second spring in Leamington. Somebody’s pencilled “free refills” under the date.'},
  {x:1.96,z:28.92,title:'The annual fixture',text:'A results sheet on a drawing pin. Landlords 2, Tenants 5. Nobody’s filled in the date for the return leg.'}
]
function room(lod){
  if(lod)return
  B(0,0,d/2,w,.24,d,carpet,'cloth')
  B(0,3.91,d/2,w,.19,d,0xe9cea2,'stone')
  B(0,1.92,d-.122,w,3.84,.242,0xbf8d59)
  for(let s of sides)B(s*7.092,1.92,d/2,.216,3.84,d,0xcf9e6f)
  for(let j=0;j<3;j++){
    let rise=.13*(j+1),edge=.2+.4*j,start=1.8+edge,far=26+edge
    B(-(7.2+edge)/2,.12+rise/2,(d+start)/2,7.2-edge,rise,d-start,walnut,'wood')
    B((7.2-edge)/2,.12+rise/2,(d+far)/2,7.2+edge,rise,d-far,walnut,'wood')
    B(-(7.2+edge)/2,.12+rise,start,7.2-edge,.016,.048,brass,'metal')
    B((7.2-edge)/2,.12+rise,far,7.2+edge,.016,.048,brass,'metal')
    B(-edge,.12+rise,13.9+edge,.041,.016,24.2,brass,'metal')
  }
  B(-4.11,.501,14.399,5.99,.02,22.79,carpet,'cloth')
  B(0,.501,29.36,14,.02,4.27,carpet,'cloth')
  // North bar, shelving on the party wall.
  B(-4.468,1.016,14,.86,1.02,19.37,walnut,'wood')
  B(-4.468,1.575,14,1.08,.113,19.51,oak,'wood')
  B(-6.747,1.84,14,.511,2.663,19.37,ebony,'wood')
  furnish()
}
function animate(t){
  for(let [u,v,yaw,seed] of [[-5.61,10.83,1.36,306],[-3.65,14.84,-1.44,645],[-5.71,21.38,1.94,516]]){
    cast.person({x:u,y:.513,z:v,yaw:yaw+.092*sin(t*.69+v),seed,social:true,rest:1},0)
  }
}
function furnish(){}
rooms.add({name,x,z,w,d,yaw:east,door:2.3,doors,seamless:true,draw:room,blocks,floor,
           lights:bulbs,spots,sound:'pub',aliases:['Wetherspoon','Wetherspoons','Spoons'],animate})
})()
