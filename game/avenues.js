/* Mill Weir • Gibbet Hill Road and the windbreak above Cryfield.
 * Anchor stands to the site plan and let the streets and doors have first
 * refusal on individual stems. See AVENUES.md for the limits of the survey. */
;(()=>{
'use strict'
const {cos,sin,hypot,min,floor}=Math
const {tri,push,pop,rand}=G
const {p}=atlas.fit,W=world

// A flared base, an off-axis leader, low angled boughs and then finer
// upright twigs. Reuse each taper at every tree, including its normals.
// Distances along the tree are fractions of the height.
const branches=[],wood=[]
function shoot(a,b,ra,rb,n){
  const [dx,dy,dz]=b.map((v,i)=>v-a[i]),h=hypot(dx,dz),len=hypot(h,dy)
  const u=h?dz/h:1,v=h?-dx/h:0
  const point=(centre,r,i)=>{
    const yaw=2*Math.PI*i/n,c=cos(yaw),s=sin(yaw)
    const x=u*c-dy*v/len*s,y=-h/len*s,z=v*c+dy*u/len*s
    return [centre[0]+x*r,centre[1]+y*r,centre[2]+z*r,x,y,z]
  }
  for(let i=0;i<n;i++){
    const l=point(a,ra,i),r=point(a,ra,i+1),q=point(b,rb,i),t=point(b,rb,i+1)
    wood.push(...l,...q,...r,...r,...q,...t)
  }
}
const trunk=[[0,0,0],[-.003,.058,.001],[.013,.227,-.004],[-.008,.46,.013],[.049,.622,.005],[.028,.856,-.019]]
const radii=[.024,.019,.016,.013,.009,.002]
for(let i=1;i<trunk.length;i++)shoot(trunk[i-1],trunk[i],radii[i-1],radii[i],10-i)
for(let i=0;i<9;i++){
  const a=i*2.39996,c=cos(a),s=sin(a),q=i/9
  const reach=(.224-.078*q)*(1+.175*cos(i*2)),y=.459+q*.441+.04*sin(4*i)
  const origin=trunk[i<3?2:i<7?3:4],x=c*reach,z=s*reach
  const elbow=[x*.56-.03*s,origin[1]+(y-origin[1])*.39,z*.56+.03*c]
  const fork=[x-.081*s,y+.053*sin(i),z+.081*c]
  shoot(origin,elbow,.010-q*.005,.005,5)
  shoot(elbow,[x,y,z],.005,.0017,4)
  shoot(elbow,fork,.004,.0009,3)
  branches.push({a,x,y,z,fork})
}
G.define('coppice',wood)
// Keep the leader and six main boughs at middle distance. Straightening
// the elbows brings the 286 triangles of the close mesh down to 74.
wood.length=0
for(let i=1;i<trunk.length;i++)shoot(trunk[i-1],trunk[i],radii[i-1],radii[i],i<3?5:3)
branches.slice(0,6).forEach(({x,y,z},i)=>{
  shoot(trunk[i<3?2:3],[x,y,z],.008,.002,3)
})
G.define('bough',wood)

// Fronds of spent bracken. The paired leaflets get shorter and turn
// up towards the tip. Each rosette is a single instance in its world cell.
{
  const v=[]
  for(let j=0;j<5;j++){
    const a=j*2.4,c=cos(a),s=sin(a),l=.37+.17*cos(a*2),h=.71+.18*sin(a*3)
    const point=(t,x,b=0)=>[c*l*t*t-s*x,h*(1.63*t-.7*t*t)+b,s*l*t*t+c*x,
                            c*t-s*x*7,.58,s*t+c*x*7]
    for(let i=0;i<5;i++){
      const t=i/5,q=t+.2
      const lo=point(t,-.007),hi=point(q,-.006)
      v.push(...lo,...hi,...point(t,.007),...hi,...point(q,.006),...point(t,.007))
      if(i===0)continue
      for(let side of [-1,1]){
        const len=(1-t)*side*.178
        v.push(...point(t,0),...point(q-.04,0),...point(q,len,-.046))
      }
    }
  }
  G.define('bracken',v)
}

// Warm outer crown, a dark heart, and some still green on the field side.
const colours=[
 [0x54371a,0x925222,0xc98b35,0xeaad42],
 [0x40431b,0x696728,0x9e962b,0xcfaf3c],
 [0x483e18,0x84601d,0xb78d28,0xe6b53b],
 [0x403212,0x725322,0xa56c27,0xd29238],
 [0x2c3717,0x4e5524,0x7c782c,0xb89a39],
 [0x582d18,0x893e1e,0xbd5a24,0xdf7823],
 [0x263318,0x3f5128,0x5e6b2a,0x8f922f]
]
function spray(x,y,z,w,h,a,t,col){
  const c=cos(a),s=sin(a),u=c*w*1.73205,v=s*w*1.73205
  const ax=-s*sin(t)*h,ay=cos(t)*h,az=c*sin(t)*h
  tri([x-u-ax,y-ay,z-v-az],[x+u-ax,y-ay,z+v-az],[x+2*ax,y+2*ay,z+2*az],col,'leaf')
}
function crown(x,z,h,w,a,tone,seed,lod,white){
  const r=rand(seed),bark=white?0xbcb2a0:tone===1?0x5d5144:0x544435,shade=colours[tone]
  push(x,-.128,z,a)
  if(lod===2){
    G.cyl(0,h*.235,0,w*.037,h*.49,w*.037,bark,'bark')
    for(let i=0;i<5;i++){
      const angle=1.25664*i,u=i<3?.131:.064
      spray(w*u*cos(angle),h*(i<3?.484:.783),w*u*sin(angle),
        .263*w,h*(i<3?.285:.27),angle+1.57,.19-i*.097,shade[i<3?1:2])
    }
    pop()
    return
  }
  const stem=lod?G.bough:G.coppice
  stem(0,0,0,w,h,w,bark,'bark')
  for(let i=0;i<branches.length;i++){
    const b=branches[i],d=.158*w*(.89+.28*r()),f=h*(.131+.065*r())
    const u=w*b.x,y=h*b.y,v=w*b.z
    const col=shade[i<2?1:i<6?1+(i%2):2]
    for(let j=0;j<(!lod&&i%3===0?2:1);j++)spray(u,y,v,d*1.13,f,b.a+1.57*j+1.19,.75*j-.27,col)
    if(!lod){
      const [fx,fy,fz]=b.fork
      // Move the tips of the sprays around the fork, leaving gaps between
      // branches through which the shadow pass can see the ground.
      for(let j=0;j<2;j++){
        const t=b.a+j*2.41+r()*.61
        spray(w*fx+d*.52*cos(t),h*fy+f*(r()-.41),w*fz+d*.52*sin(t),
          d*(.54+.32*r()),f*.57,t,r()-.47,shade[(i>4?1:0)+floor(3*r())])
      }
    }
  }
  for(let j=0;j<3;j++)spray(w*.029,h*.858,0,.186*w,.174*h,j*1.05,.18,shade[j===1?3:2])
  pop()
  if(lod)return
  G.shadow(x,-.054,z,w*.41,w*.36,a)
  if(h>10&&tone!==5&&r()>.34){
    for(let i=0;i<5;i++){
      const t=i*2.4+a,d=.51+r()*.64,u=x+d*cos(t),v=z+d*sin(t)
      spray(u,.14+r()*.36,v,.54+r()*.58,.47+r()*.37,t+1.5,r()-.56,bracken[(tone+i)%6])
    }
  }
  for(let i=0;i<6;i++){
    const t=i*2.4+a,d=w*(.035+.1*r()),u=x+d*cos(t),v=z+d*sin(t)
    if(W.surface(u,v)>-.04||W.blocked(u,v,.06))continue
    G.windrow(u,-.056,v,1.37,1.34,.97,shade[i%3+1],'cloth',t+1.5)
    if(i%2===0)G.sward(u,-.115,v,.89,.16+.22*r(),.57,0x67652e,'grass',t)
    if((i===1||i===3)&&tone<4&&h>11){
      G.bracken(u,-.116,v,1.31,.37+r()*.35,1.18,bracken[(i+tone)%6],'cloth',t)
    }
  }
}
// Dense on the road side. Let younger saplings and hawthorn interrupt
// the light between the big stems, leaving the way through the wood open.
const bracken=[0x575425,0x5d6625,0x766a27,0x8d5e26,0x9b672e,0x69752f]
function cover(x,z,a,w,h,s,lod){
  const r=rand(s),leaf=bracken[floor(r()*bracken.length)]
  push(x,-.101,z,a)
  const f=h*.47
  for(let k=0;k<3;k++){
    const b=k*2.4+1.6,u=cos(b)*w*.31,v=sin(b)*w*.19
    spray(u,f+r()*.15,v,.78*w,f*1.23,b,-.49+k*.43,k===1?leaf:0x41471e)
  }
  if(!lod){
    G.bough(0,0,0,w*2.34,h,w*2.41,0x514430,'bark')
    for(let k=0;k<7;k++){
      const b=k*2.4+r()*.83,u=cos(b)*w*.54,v=sin(b)*w*.42
      spray(u,f*(.65+r()*.88),v,w*.46,f*(.41+r()*.5),b+1.42,r()-.48,
            k%3?leaf:bracken[floor(6*r())])
      if(k%2)G.sward(u,.004,v,w*.54,h*.22,w*.46,0x787538,'grass',b)
      if(k===1)G.bracken(u*1.4,.007,v*1.4,1.12,h*.43,1.14,0x7d732c,'cloth',b)
    }
    G.shadow(0,.049,0,w*2.4,w*1.9)
  }
  pop()
}
function hedge(a,b,n,key,high=false){
  const r=rand(key),angle=Math.atan2(b[1]-a[1],b[0]-a[0])
  for(let i=0;i<n;i++){
    const t=i/n,k=high?1.52:1
    const [x,z]=p(a[0]+t*(b[0]-a[0])+k*(r()-.5),a[1]+t*(b[1]-a[1])+k*(r()-.5))
    const w=(1.16+r()*.49)*k,h=(.72+.39*r())*(high?1.14:1),turn=angle+.37*(r()-.5),s=r()*1e9|0
    if(W.nearestRoad(x,z).gap<2.28||W.nearestRoad(x,z,false).gap<4.23||W.blocked(x,z,1.14))continue
    if(atlas.pois.some(b=>W.dist(b,{x,z})<6.5)||atlas.stops.some(b=>W.dist(b,{x,z})<11))continue
    if(!W.furniture('hawthorn',x,z,w*.68,w*.42,turn))continue
    W.feature(x,z,3,lod=>cover(x,z,turn,w,h,s,lod))
  }
}

const stems=[]
function plant(X,Y,h,s,white){
  const [x,z]=p(X,Y),r=rand(s)
  const w=h*(white?.56+.13*r():.78+.4*r()),width=w*.042,turn=r()*6.283,tone=white?2:floor(colours.length*r())
  const near=W.nearestRoad(x,z)
  if(near.gap<2.25||W.nearestRoad(x,z,false).gap<4||W.blocked(x,z,min(2.95,h*.226)))return
  const q={x,z}
  if(atlas.pois.some(b=>W.dist(b,q)<6.5)||atlas.stops.some(b=>W.dist(b,q)<11))return
  if(stems.some(b=>W.dist(b,q)<.24*(w+b.w)))return
  // Check clearways and pavement furniture, then reserve the solid base
  // as a tree so the following camera also stops before crossing the bark.
  if(!W.furniture('copse',x,z,width,width,0,true))return
  W.addBlock(x,z,width,width,0)
  const tree={x,z,w,h,grove:true}
  stems.push(tree)
  W.trees.push(tree)
  W.feature(x,z,h,lod=>crown(x,z,h,w,turn,tone,s,lod,white))
}
// The hill is mostly open. In plan the wood widens south of the island,
// then follows the north boundary of the Cryfield courts around the field.
function line(a,b,n,low,span,key,jitter=1.6,white=false){
  const r=rand(key)
  for(let i=0;i<n;i++){
    const t=i/n
    plant(a[0]+(b[0]-a[0])*t+(r()-.5)*jitter,
          a[1]+(b[1]-a[1])*t+(r()-.5)*jitter,
          low+r()*span,r()*1e9|0,white)
  }
}
function stand(rows,key){
  const r=rand(key)
  for(let i=1;i<rows.length;i++){
    const [y,l,u]=rows[i-1],[b,left,right]=rows[i]
    for(let j=y;j<b;j+=5.5){
      const t=(j-y)/(b-y)
      for(let k=l+t*(left-l)+r()*4;k<u+t*(right-u);k+=5+r()*2.7){
        const x=k+r()*2.8,z=j+r()*3,h=8.8+r()*10.5
        plant(x,z,h,r()*1e9|0)
      }
    }
  }
}
// Mature trees beside the roundabout. Keep the crossing, bus bays and
// opposite lawn open. Smaller gaps at the field edge admit people on foot.
line([600,973],[612,1012],6,15,8,1407)
line([615,1019],[624,1063],7,13,8,2178)
line([600,1054],[568,1053],5,12,7,1911)
line([568,1054],[532,1082],7,12,6,1708)
line([532,1091],[471,1133],12,10,8,1921)
stand([[960,579,594],[969,563,599],[988,552,601],[1013,548,613],
       [1035,552,619],[1056,569,621]],632)
stand([[995,517,523],[1011,510,550],[1030,533,556]],904)
// Between Radcliffe and Gibbet Hill Road, and the boundary by the lakes.
stand([[923,580,585],[944,562,595],[960,566,575]],380)
line([517,999],[548,966],7,9,7,4312)
line([502,1003],[478,967],7,7,7,492)
line([478,967],[447,938],6,9,7,961)
// Broken woodland above Scarman Road, tapering towards Community Safety.
stand([[703,474,486],[720,467,495],[742,482,502],[755,491,499]],84)
line([469,721],[431,701],8,9,8,837)
line([441,676],[460,692],5,8,7,1061)
line([621,962],[630,986],4,10,6,1218)
line([589,923],[595,953],6,10,9,1131)
// The thinner eastern fringes of the central precinct, near the south
// Library lawn, Senate House and Whitefields. Keep the atrium view open.
line([681,868],[714,849],6,8,6,2307)
line([726,868],[743,848],5,8,6,1327)
line([747,905],[768,928],6,9,6,911)
line([753,976],[756,1019],8,7,5,842)
line([758,1055],[785,1014],8,11,6,123)
line([647,1082],[648,1147],10,10,7,778)
// Self-seeded lower storey in sheltered gaps. Avoid the path clearings.
line([563,984],[598,975],9,5,4,984,6)
line([589,962],[606,1005],11,5,4,738,6)
line([604,1019],[619,1053],10,5,4,193,6)
line([566,1031],[597,1036],9,5,4,324,6)
// Sheltered fringes and broken patches within the stand.
hedge([591,969],[601,995],14,847,true)
hedge([603,1004],[585,991],11,886,true)
hedge([609,1023],[618,1053],16,890,true)
hedge([605,1056],[585,1049],11,290,true)
hedge([582,1042],[559,1026],15,238,true)
hedge([560,997],[586,980],17,388,true)
hedge([531,1088],[560,1065],21,973,true)
// Right-angle hedges at Scarman and on the way out past Bluebell.
// The campus trail also notes white-barked birches near WBS.
hedge([507,732],[495,741],10,222)
hedge([526,760],[538,754],9,112)
hedge([535,773],[547,767],9,678)
hedge([649,1165],[637,1174],10,481)
hedge([688,1182],[697,1170],10,772)
hedge([680,1196],[672,1208],9,687)
line([500,773],[513,763],6,9,5,67,2.2,1)
line([516,758],[510,752],3,10,5,189,3.4,1)
line([651,1160],[670,1167],4,12,6,177)
line([655,1201],[699,1203],8,9,6,411)
})()
