/* Mill Weir • The autumn walk
 * Stems carry sprays on intersecting planes rather than sprites that turn
 * with the camera. Each spray and the holes it casts share one GPU mask. */
(() => {
'use strict'
const {sin,cos,atan2,hypot,abs,PI,min,max,floor}=Math
const {box:B,cyl:C,tri:tri,shadow,push,pop}=G
const palette=[
  [0x855021,0xd37b2a,0xffb733], // copper
  [0x775318,0xb88d20,0xebba3b], // amber
  [0x5d511e,0x9d812e,0xd6aa2e], // lime
  [0x5d2b1b,0xa54520,0xed732f], // brick red
  [0x454121,0x787830,0xa9a340], // olive
  [0x49441a,0x8d7026,0xc99134],
  [0x524322,0xa36629,0xd19237]
]
const green=[0x333920,0x545926,0x73702b,0x665325]
const colour=(colors,t)=>colors[t<.28?0:t<.72?1:2]

// Equilateral enclosing triangle. Cover the radial mask without paying
// for the unused corners of a four-sided card.
function sprig(x,y,z,w,h,yaw,lean,col){
  const u=1.73205*w*cos(yaw),v=1.73205*w*sin(yaw)
  const ax=-sin(yaw)*sin(lean)*h, ay=cos(lean)*h, az=cos(yaw)*sin(lean)*h
  tri([x-u-ax,y-ay,z-v-az],[x+u-ax,y-ay,z+v-az],[x+ax*2,y+ay*2,z+az*2],col,'leaf')
}
function limb(x,y,z,u,v,w,width,col){
  const dx=u-x,dy=v-y,dz=w-z
  C((x+u)/2,(y+v)/2,(z+w)/2,width,hypot(dx,dy,dz)+width*.18,width,col,'bark',
    atan2(dz,dx),0,-atan2(hypot(dx,dz),dy))
}
function grassTuft(x,y,z,r,width,height){
  for(let i=0;i<6;i++){
    const u=(r()-.5)*width,v=(r()-.5)*width,a=x+u,b=z+v
    const h=height*(.42+r()*.62)
    tri([a-.037,y,b+.023],[a+.037,y,b-.023],[a+u*.44,y+h,b+v*.44],green[i%4],'grass')
  }
}
// The blades are already bent and the petals already curled before the first
// frame. A whole flush of leaves costs one static instance in a streamed cell.
{
  let v=[],r=G.rand(11666)
  const pt=(x,y,z,u=0,t=1,w=0)=>[x,y,z,u,t,w]
  const draw=(p,q,a)=>v.push(...p,...q,...a)
  for(let j=0;j<16;j++){
    // Keep individual blades broad at the foot. Two facets and a curved tip.
    const a=r()*6.28,c=cos(a),s=sin(a),x=(r()-.5)*.86,z=(r()-.5)*.83
    const h=.4+.6*r(),d=.015+r()*.024,bend=.044+.12*r()
    const edge=(b,y,k,w)=>pt(x+s*b+c*w,h*y,z-c*b+s*w,c*.62,k,s*.62)
    const l=edge(0,0,.24,-d),q=edge(0,0,.29,d),m=edge(bend*.35,.67,.59,-d*.49),n=edge(bend*.35,.67,.6,d*.49)
    draw(l,q,m);draw(m,q,n);draw(m,n,edge(bend,.91+r()*.15,1,0))
  }
  G.define('sward',v)
  v=[]
  // Two swirls of starry petals and a broad domed centre for the late border.
  for(let j=0;j<15;j++){
    const inner=j>=9,a=j*2.39996,c=cos(a),s=sin(a)
    const u=inner?.23:.425,h=inner?.12:.009,d=inner?.103:.139
    const p=(r,y,b)=>pt(c*r-s*b,y,s*r+c*b,c*.56-b,1,s*.56+b)
    const l=p(u,h,-d),q=p(u,h,d),m=p(.043,-.083,0),t=p(u*1.17,h+.043,0)
    draw(m,l,q);draw(l,t,q)
  }
  G.define('michaelmas',v)
  v=[]
  for(let i=0;i<8;i++){
    const a=r()*6.28,c=cos(a),s=sin(a),x=(r()-.5)*.87,z=(r()-.5)*.83,h=r()*.019
    const u=.047+r()*.037
    const p=(f,b,y)=>pt(x+(f*c-b*s)*u,h+y,z+(f*s+b*c)*u,c*.43*b,.8,s*.43*b)
    const core=p(-.28,0,.025)
    for(let k of [-1,1]){
      const stem=p(-.86,0,.014),tip=p(1,0,.034)
      const side=p(.32,k*.74,.012),heel=p(-.46,k*.55,.002)
      draw(core,stem,heel);draw(core,heel,side);draw(core,side,tip)
    }
  }
  G.define('windrow',v)
}
const tuft=[0x78823a,0x697332,0x8d9139,0x969850,0x797b39,0x495528]
const shed=[0xc47c21,0xb59131,0x915722,0xcd5323,0x934626,0x9e6b39,0x914b22,0xdd9436]
const pick=(r,palette)=>palette[floor(r()*palette.length)]
// Branching poppies and heads of Michaelmas daisies on a low green cushion.
function flower(x,y,z,a,c,r){
  const h=1+r()*.39
  G.michaelmas(x,y,z,.137*h,.16*h,.127*h,c,'cloth',a,.19+r()*.92,r()-.5)
  if(r()<.65)G.purl(x-.013*sin(a),y+.016,z+.013*cos(a),.049,.034,.049,0xedaa34,'cloth')
}
function scatter(x,z,h,trunk,spread,r,colors,street){
  const n=street?5:7
  for(let j=0;j<n;j++){
    const a=j*2.4+r(),d=trunk*.65+(.65+r()*.64)*spread*(j/n),u=x+d*cos(a),v=z+d*sin(a)
    const ground=world.surface(u,v)
    if(ground>-.04||world.blocked(u,v,.06))continue
    const w=.97+r()*.83
    G.windrow(u,-.076+r()*.019,v,w,1.37,w*.47,pick(r,colors),'cloth',a+1.34)
    if(j%3===0)G.windrow(u-.09,-.073,v+.17,w*.76,1.12,w*.36,pick(r,shed),'cloth',a+1.3)
    if(j<3||r()<.34)G.sward(u,-.12,v,.68,.13+.14*r(),.43,pick(r,tuft),'grass',a)
  }
  // Roots sit close to the original tree footprint and cannot span a path.
  if(!street)for(let k=0;k<4;k++){
    const a=k*1.56+r()*.83
    limb(x,-.044+trunk*.8,z,x+trunk*1.3*cos(a),-.153,z+trunk*1.3*sin(a),trunk*.28,0x504035)
  }
}
function exclude(x,z){
  if(!atlas.fit)return false
  const [u,v]=atlas.fit.inv(x,z)
  return (u>426&&u<557&&v>372&&v<466)||(u>488&&u<556&&v>234&&v<280)||
    (u>614&&u<762&&v>934&&v<1016)
}
function verges(){
  const choose=new Set(['Gibbet Hill Road','Kirby Corner Road','Sir William Lyons Road','Westwood Way','Scarman Road','Lynchgate Road'])
  for(const s of world.segments){
    const name=s.road.name,line=choose.has(name),country=s.road.kind==='rural',path=s.path
    if(s.l<5||!line&&!country&&!path)continue
    const r=G.rand((1372*s.x+7849*s.z)|0)
    const park=path&&(/Jephson|Lakeside|Victoria|Mill Gardens|Abbey|Pump Room|Walk|Bluebell|Hill|Gibbet/.test(name))
    if(!line&&!country&&!park)continue
    for(let k of [-1,1]){
      if(line)for(let i=8;i<s.l-5;i+=14+8*r()){
        const mid=i-s.l*.5
        const p=world.point(s,k*(s.w*.5+(country?8.4:5.3)+3*r()),mid)
        const x=p.x,z=p.z,h=6.8+5.2*r(),seed=r()*1e9|0
        if(exclude(x,z)||world.nearestRoad(x,z).gap<4.2||world.blocked(x,z,2.5)||
           atlas.pois.some(q=>world.dist(q,p)<12)||atlas.stops.some(q=>world.dist(q,p)<42))continue
        if(!world.furniture('tree',x,z,.32,.32))continue
        world.feature(x,z,h,lod=>tree(x,z,h,seed,lod))
      }
      // Shorter cultivated grass near footpaths, longer tufts at country edges.
      const step=country?7.2:4.38
      for(let j=1;j<s.l-1;j+=step+.93*r()){
        const p=world.point(s,k*(s.w*.5+(s.paved?3.42:.62)+.57*r()),j-s.l*.5)
        const x=p.x,z=p.z,seed=(r()*1e9)|0
        if(exclude(x,z)||world.blocked(x,z,.33)||world.surface(x,z)>=0)continue
        world.feature(x,z,3,lod=>{
          if(lod)return
          const fine=G.rand(seed)
          const count=1+floor(4*fine())
          for(let n=0;n<count;n++){
            const t=(fine()-.5)*step,b=fine()-.5
            const u=x-t*s.sin+b*s.cos,v=z+t*s.cos+b*s.sin
            if(world.surface(u,v)>=0||world.blocked(u,v,.25))continue
            G.sward(u,-.115,v,.41+fine()*.51,(country?.395:.191)*(.54+fine()*.58),.38,pick(fine,tuft),'grass',s.yaw+1.56+fine()-.5)
            if(fine()<.32)G.windrow(u,-.073,v,.62+fine()*.79,1.42,.54,pick(fine,shed),'cloth',s.yaw+1.41)
          }
        })
      }
    }
  }
}

function tree(x,z,h,seed,lod){
  const r=G.rand(seed),detail=G.rand(seed^0x74efc5f)
  const road=world.nearestRoad(x,z),street=road.road?.paved&&road.gap<3.3
  const ground=world.surface(x,z),base=ground-.07
  const row=street&&road.road.road.name==='The Parade'
  const colors=palette[row?floor(r()*3):floor(r()*palette.length)]
  const bark=[0x574338,0x43372e,0x58463c,0x453b32][floor(r()*4)]
  const form=r(),spread=(row?.28:form<.28?.205:form<.7?.34:.42)*h
  const fork=street?max(2.26,h*.28):h*(.17+.105*r())
  const trunk=h*(row?.036:.024+.017*r()),turn=r()*6.28
  const lean=(r()-.5)*trunk*1.2,top=h*.94
  const from=(v)=>lean*(v-base)/(fork-base)
  push(x,0,z,turn)
  limb(0,base,0,lean,fork,0,trunk,bark)
  if(lod===2){
    for(let j=0;j<3;j++)sprig(lean,.64*h,0,spread,h*.41,j*PI/3,.19*j,colors[1])
    pop();return
  }
  limb(lean,fork,0,from(top),top,0,trunk*.52,bark)
  const count=lod===0?11:7
  for(let i=0;i<count;i++){
    const angle=i*2.39996+.42*r(),q=(i+.45)/count
    const d=spread*(.68+.23*r())*(1-.68*q*q)
    const height=max(street?3.5+.14*h:0,fork+(top-fork)*(.28+.68*q+.074*r()))
    const xo=cos(angle)*d+from(height),zo=sin(angle)*d
    const radius=spread*(.42+r()*.19)*(1-.19*q)
    const sizeY=h*(.13+r()*.076),tone=colour(colors,.53*q+.47*r())
    if(!lod){
      const y0=fork+.57*q*(top-fork),xm=from(y0)+cos(angle+.15)*d*.59
      const ym=y0+(height-y0)*.46,zm=sin(angle+.15)*d*.59
      const crease=.61*cos(angle*2.6),mx=xm+sin(angle)*crease,mz=zm+cos(angle)*crease
      limb(from(y0),y0,0,mx,ym,mz,trunk*(.42-q*.18),bark)
      limb(mx,ym,mz,xo,height,zo,trunk*.167,bark)
      const xt=xm+cos(angle-.56)*d*.68,zt=zm+sin(angle-.56)*d*.68
      const yt=height+(detail()-.5)*sizeY*.84
      limb(mx,ym,mz,xt,yt,zt,trunk*.087,bark)
      for(let j=0;j<4;j++){
        const a=angle+j*2.37,ax=xt+.43*radius*cos(a),az=zt+.43*radius*sin(a)
        sprig(ax,yt+(detail()-.5)*sizeY,az,radius*(.32+detail()*.36),sizeY*.45,a,detail()-.6,
          colour(colors,.72*detail()+q*.28))
      }
    }
    for(let j=0;j<(lod?2:3);j++){
      const a=angle+j*(lod?1.57:PI/3),dx=cos(a)*radius*.24,dz=sin(a)*radius*.24
      sprig(xo+dx,height,zo+dz,radius*(lod?1.28:1),sizeY,a,j*.55-.31,tone)
    }
  }
  for(let j=0;j<3;j++)sprig(from(top),h*.88,0,spread*.55,h*.18,j*PI/3,.27,colors[2])
  pop()
  if(lod)return
  shadow(x,ground+.017,z,trunk*6,trunk*6,turn)
  if(street&&ground>.09){
    // A perforated cast-iron grille seats the trunk into the pavement.
    const yaw=road.road.yaw
    push(x,.125,z,yaw)
    B(0,0,0,.97,.035,1.08,0x3b3730,'metal')
    for(let k=-4;k<=4;k++)B(k*.099,.022,0,.039,.012,.93,0x23221c)
    pop()
  }else if(ground<0){
    for(let j=0;j<3;j++){
      const a=j*2.4+turn
      grassTuft(x+.32*cos(a),base,z+.32*sin(a),detail,.47,.37)
    }
  }
  // Leaf litter is placed in world space so pavement height is queried
  // under the actual leaf, independent of the trunk's local rotation.
  if(ground<0)scatter(x,z,h,trunk,spread,detail,colors,street)
  const countLeaves=street?60:8
  for(let i=0;i<countLeaves;i++){
    const a=6.28*detail(),d=(.12+detail())*spread*1.45
    const u=x+d*cos(a),v=z+d*sin(a),y=world.surface(u,v)+.013
    const l=.042+detail()*.047,t=detail()*6.28,dx=cos(t)*l,dz=sin(t)*l
    tri([u-dx,y,v-dz],[u+dx-dz*.74,y+.008,v+dz+dx*.74],[u+dx+dz*.74,y,v+dz-dx*.74],
      colour(colors,detail()),'cloth')
  }
}

const roadBase=worldArt.street
function street(s,lod){
  roadBase(s,lod)
  if(worldArt.verges||lod===2||s.road.kind!=='rural')return
  const r=G.rand((s.x*37+s.z*49)|0)
  for(let k of [-1,1])for(let t=8-s.l/2;t<s.l/2-8;t+=2+r()*2.1){
    const p=world.point(s,k*(s.w/2+2.24),t)
    if(world.nearestRoad(p.x,p.z).gap<1.48)continue
    for(let j=0;j<3;j++){
      sprig(p.x,1.15+r()*.78,p.z,1.07+r()*.63,.37+r()*.64,s.yaw+1.57+r()-.5,r()-.5,
        [0x515d24,0x716c31,0x707629,0x806129][floor(r()*4)])
    }
    if(!lod)grassTuft(p.x-k*s.cos, -.11,p.z-k*s.sin,r,.65,.55)
  }
}
// Seasonal planting and seats. The management plan is a descriptive source.
// Intervals, colours and the positions of individual props are our own.
const flowers=[0xe6962d,0xffdea1,0xbd4441,0xc75893,0x883064]
const benchWood=0x8e562e,iron=0x23322c
function bed(x,z,yaw,lod,seed){
  if(lod===2)return
  const r=G.rand(seed)
  push(x,0,z,yaw)
  C(0,-.038,0,3.24,.13,9.63,0x51351e,'stone')
  C(0,.032,0,2.93,.15,9.22,0x414720,'leaf')
  if(!lod){
    for(let i=0;i<92;i++){
      let a=i*2.39996,rad=.96*Math.sqrt(i/92)
      let u=1.48*cos(a)*rad,v=4.58*sin(a)*rad
      let h=.34-.13*rad+r()*.11
      sprig(u,h*.64,v,.42,h*.89,a,.36,green[i%green.length])
      const col=flowers[rad>.79?1:rad>.55?2:rad>.31?0:4]
      for(let j=0;j<2;j++){
        const t=a+j*1.36,b=u+.11*sin(t),c=v+.11*cos(t)
        flower(b,h+.126,c,a,col,r)
      }
    }
  }else{
    C(0,.147,0,2.78,.1,8.97,0xab4938,'cloth')
    C(0,.218,0,1.62,.086,5.14,0xd78a44,'cloth')
  }
  pop()
}
function bench(x,z,yaw,lod){
  if(lod===2)return
  push(x,0,z,yaw)
  B(0,-.03,0,2.34,.09,1.43,0xa29379,'paving')
  for(let side of [-1,1]){
    const u=side*.79
    for(let k of [-1,1])B(u,.24,k*.21,.069,.52,.069,iron,'metal',0,-.08*k)
    B(u,.409,0,.085,.078,.619,iron,'metal')
    B(u,.68,.29,.061,.74,.08,iron,'metal',0,.16)
    if(!lod){
      B(u,.544,-.165,.044,.274,.044,iron,'metal')
      B(u,.68,.037,.075,.045,.52,iron,'metal')
    }
  }
  for(let j=0;j<5;j++){
    B(0,.485,.11*j-.22,1.96,.055,.089,benchWood,'wood')
    if(j!==4)B(0,.611+j*.118,.22+.019*j,1.96,.099,.049,benchWood,'wood',0,.16)
  }
  if(!lod)B(0,.96,.245,.36,.061,.026,0xbc9551,'metal',0,.16)
  pop()
}
function reeds(px,pz,seed,lod){
  if(lod===2)return
  const r=G.rand(seed)
  for(let m=0;m<(lod?1:2);m++){
    const ax=px+r()*.71-.35,az=pz+r()*.71-.35
    sprig(ax,.28,az,.75+r()*.66,.38+r()*.34,r()*6,r()-.5,green[floor(r()*4)])
    if(!lod){
      grassTuft(ax,-.07,az,r,.71,.74)
      const tx=ax+r()*.65-.3,tz=az+r()*.65-.3,h=.52+r()*.51
      B(tx,h*.5,tz,.021,h,.021,0x716632)
      B(tx,h,tz,.051,.184,.051,0x734328)
    }
  }
}
function fountain(x,z,lod){
  if(lod===2)return
  const jets=lod?7:13,steps=lod?4:8
  C(x,.04,z,1.54,.21,1.54,iron,'stone')
  for(let i=0;i<jets;i++){
    const a=i*2.39996,r=1.13+i/jets*3.41,h=5.65-i/jets*3.32
    const u=cos(a),v=sin(a)
    function p(j,k){
      const t=j/steps,thickness=k*(.064+.126*t)
      return [x+u*r*t-v*thickness,.072+4*h*t*(1-t),z+v*r*t+u*thickness]
    }
    for(let j=0;j<steps;j++){
      const a=p(j,-1),b=p(j+1,-1),c=p(j+1,1),d=p(j,1)
      tri(a,b,c,0xd4e6e6,'water');tri(a,c,d,0xc4dde2,'water')
    }
  }
}
// Rain knocks ripened stems over at the garden edge. Pin each flush to the
// dry side of its own bank, with a slightly heavier run by Academic Square.
function bankMargins(){
  for(const area of atlas.water){
    const pq=area.points,n=pq.length,tended=area.name==='Maths Pond'
    if(!tended&&!/lake|Lakeside|pool/i.test(area.name))continue
    const sign=pq.reduce((t,[x,z],i)=>{const [a,b]=pq[(i+1)%n];return t+x*b-z*a},0)>0?1:-1
    for(let i=0;i<n;i++){
      const [x,z]=pq[i],[u,v]=pq[(i+1)%n],w=hypot(u-x,v-z)
      if(w<.1)continue
      const angle=atan2(v-z,u-x),s=(v-z)/w,c=(u-x)/w,r=G.rand(7112789+i)
      for(let j=.61;j<w;j+=(tended?.64:3.2)+r()*1.47){
        const offset=sign*(.31+r()*.31),a=x+j*c+offset*s,b=z+j*s-offset*c
        if(world.surface(a,b)>=0||world.blocked(a,b,.29))continue
        const seed=r()*1e9|0
        world.feature(a,b,1,lod=>{
          if(lod)return
          const fine=G.rand(seed)
          G.sward(a,-.108,b,.79,.156+.09*fine(),.38,pick(fine,tuft),'grass',angle)
          G.sward(a+.07,-.113,b-.038,.41,.277*fine()+.12,.32,pick(fine,tuft),'grass',angle)
          if(fine()<.67)G.windrow(a,-.075,b,.84,1.08,.42,pick(fine,shed),'cloth',angle)
        })
      }
    }
  }
}
// Beyond the grit shoulder the land drops out of sight at the top of Gibbet
// Hill. A broken second shelter belt stops the road being silhouetted against
// an empty horizon. The same inner trunks and clearway rules apply.
function belt(){
  if(!atlas.fit)return
  for(const [u,v,a,b] of [[691,1276,874,1332],[867,1345,980,1379],[442,989,547,967],[490,930,530,922]]){
    const [x,z]=atlas.fit.p(u,v),[cx,cz]=atlas.fit.p(a,b),l=hypot(x-cx,z-cz),r=G.rand(floor(-x*z))
    for(let i=2;i<l;i+=3.8+4.1*r()){
      const p=x+(cx-x)*i/l+8*r()-4,q=z+(cz-z)*i/l+15*r()-7.5,h=6.4+r()*10.2,seed=r()*1e9|0
      if(world.nearestRoad(p,q).gap<6||world.blocked(p,q,2.54)||!world.furniture('tree',p,q,.35,.35))continue
      world.feature(p,q,h,lod=>tree(p,q,h,seed,min(2,lod+1)))
    }
  }
}

function decorate(){
  verges()
  bankMargins()
  belt()
  // Register the decorations separately from the water polygon. A single
  // strip of river extends across most of town, so decorating it in its
  // own cell would keep kilometres of reeds alive around a single bridge.
  for(const o of atlas.water){
    const r=G.rand((o.points[0][0]*327+o.points[0][1]*19)|0)
    for(let i=0;i<o.points.length;i++){
      const [x,z]=o.points[i],[u,v]=o.points[(i+1)%o.points.length],l=hypot(u-x,v-z)
      if(o.name==='Jephson lake'){
        world.feature((x+u)/2,(z+v)/2,l,lod=>B((x+u)/2,.023,(z+v)/2,.44,.23,l+.13,0x894838,'brick',atan2(u-x,z-v)))
        continue
      }
      for(let j=r()*2;j<l;j+=2.68+r()*3.18){
        if(r()>.63)continue
        const px=x+j/l*(u-x),pz=z+j/l*(v-z),seed=r()*1e9|0
        if(world.nearestRoad(px,pz).gap<2.95)continue
        if(px>138&&px<161&&pz> -22&&pz< -13)continue // Mill Gardens boat hire jetty
        world.feature(px,pz,2,lod=>reeds(px,pz,seed,lod))
      }
    }
  }
  for(const [x,z] of [[121,-93],[157,-100]])world.feature(x,z,8,lod=>fountain(x,z,lod))
  for(const s of world.segments){
    if(!s.path||s.l<15)continue
    const name=s.road.name,jephson=(name==='Jephson Walk'||name==='Lakeside Walk'&&s.x>0)
    if(!jephson&&!['Pump Room Walk','Pump Room Gardens','The Promenade','Lakeside Walk','Abbey Fields'].includes(name))continue
    const r=G.rand((s.x*83+s.z*53)|0)
    for(let k of [-1,1]){
      if(jephson&&s.x>-14&&s.x<230&&s.l>26){
        const p=world.point(s,k*(s.w*.5+2.66),.136*s.l)
        const seed=r()*1e8|0
        if(!world.blocked(p.x,p.z,1.69)&&world.nearestRoad(p.x,p.z).gap>1.82){
          world.feature(p.x,p.z,5,lod=>bed(p.x,p.z,s.yaw,lod,seed))
        }
      }
      if(!jephson&&r()<.59)continue
      const p=world.point(s,k*(s.w*.5+.87),-.251*s.l)
      if(world.blocked(p.x,p.z,1.5)||world.nearestRoad(p.x,p.z).gap<.75||
        atlas.pois.some(q=>world.dist(q,p)<3))continue
      const yaw=s.yaw-k*PI/2
      if(world.furniture("bench",p.x,p.z,1.98,.56,yaw))world.feature(p.x,p.z,2,lod=>bench(p.x,p.z,yaw,lod))
    }
  }
}
const plainLamp=worldArt.lamp
function lamp(x,z,yaw,lod){
  plainLamp(x,z,yaw,lod)
  if(lod||x< -87||x> -53||z< -476||z> -129)return
  const r=G.rand(floor(x*63+z*22))
  push(x,0,z,yaw)
  for(let k of [-1,1]){
    B(k*.323,3.78,0,.716,.041,.038,iron,'metal')
    C(k*.579,3.46,0,.022,.64,.022,iron,'metal')
    C(k*.579,3.145,0,.55,.158,.55,iron,'metal')
    for(let j=0;j<8;j++){
      const a=j*2.39994,u=k*.579+cos(a)*.205,v=sin(a)*.205
      sprig(u,3.14,v,.21,.23+r()*.116,a,r()*.7,green[j%4])
      flower(u,3.17+.14*r(),v,a,flowers[j%4],r)
    }
  }
  pop()
}
Object.assign(worldArt,{tree,street,decorate,lamp})
})();
