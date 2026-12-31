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
// A single tapered open socket. Its rings are shared by the leader, roots,
// arms and twigs. There is no flat cap where one socket meets the next.
{
  // Keep the middle and upper limbs curved. A six-sided socket
  // with radial normals saves two faces on each segment.
  const v=[],n=6
  const rim=(i,top)=>{
    const a=2*PI*i/n+(top?.086:0),r=(top?.381:.526)*(1+.061*cos(a*3))
    return [r*cos(a),top?.5:-.5,r*sin(a),cos(a),.045,sin(a)]
  }
  for(let i=0;i<n;i++){
    const a=rim(i),b=rim(i+1),c=rim(i,true),d=rim(i+1,true)
    v.push(...a,...c,...b,...b,...c,...d)
  }
  G.define('knuckle',v)
}
function limb(x,y,z,u,v,w,width,col){
  const dx=u-x,dy=v-y,dz=w-z
  G.knuckle((x+u)/2,(y+v)/2,(z+w)/2,width,hypot(dx,dy,dz)+width*.27,width,col,'bark',
    atan2(dz,dx),0,-atan2(hypot(dx,dz),dy))
}
// Put a kink in a long reach, with the wood narrowing after the bend.
function crook(x,y,z,u,v,w,width,col,angle,bend){
  const mx=x+.47*(u-x)+bend*cos(angle),my=y+.47*(v-y)+.39*abs(bend),mz=z+.47*(w-z)+bend*sin(angle)
  limb(x,y,z,mx,my,mz,width,col)
  limb(mx,my,mz,u,v,w,width*.761,col)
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

// Specimens are interpretations at existing trunk positions. The council’s
// tree notes locate species by places in the park, not survey coordinates.
const cedar=[0x223626,0x405631,0x778444], oak=[0x2d3519,0x515d28,0x7b8134]
const lime=[0x534c1f,0x9c8929,0xd7b43d], willow=[0x494b23,0x86852e,0xb1a843]
const beech=[0x4a261e,0x853f28,0xb75d38], gum=[0x78291e,0xb33e22,0xf3782a]
const maple=[0x622623,0x923125,0xc0472c], birch=[0x786428,0xb48c2d,0xe1ad42]
function specimen(x,z,h,seed,form){
  // Deliberately local colour. No changes to the master tree or road seed.
  if(x>32&&x<227&&z>18-.253*x&&z<31&&form>.24)return willow
  if(x> -46&&x<333&&z< -17&&z> -194&&z<-.27*x-5){
    if(x>211&&x<255&&z< -104)return gum
    if((x>95&&x<103&&z> -72&&z< -65)||(x>166&&x<183&&z< -81&&z> -95))return lime
    if(x>145&&x<191&&z> -81)return beech
    if(h>11.3&&form<.29)return cedar
    if(h>10&&form>.78)return oak
    if(form<.16)return maple
    if(form>.66&&form<.74)return birch
    if(h>9&&form>.48&&form<.6)return beech
  }
  if(x> -287&&x< -84&&z> -144&&z< -51){
    if(h>7&&form<.47)return lime
    if(h>9&&form>.82)return beech
  }
  if(x> -1050&&x< -931&&z> -4680&&z< -4540)return null
  if(seed>1000000&&form<.081&&h>8)return oak
  if(seed>1000000&&form>.91)return birch
}
function tree(x,z,h,seed,lod){
  const r=G.rand(seed),detail=G.rand(seed^0x74efc5f)
  const road=world.nearestRoad(x,z),street=road.road?.paved&&road.gap<3.3
  const ground=world.surface(x,z),base=ground-.07
  const row=street&&road.road.road.name==='The Parade'
  const original=palette[row?floor(r()*3):floor(r()*palette.length)]
  const wood=[0x574338,0x43372e,0x58463c,0x453b32][floor(r()*4)]
  const form=r(),colors=(!street&&specimen(x,z,h,seed,form))||original
  const dark=colors===cedar||colors===oak,drape=colors===willow||colors===lime
  const pale=colors===birch,spire=colors===cedar
  const spread=h*(row?.267:spire?.38:pale?.245:dark||drape||colors===beech?.47:.237+form*.17)
  const fork=street?max(2.44,h*.31):max(1.87,h*(.155+.102*r()))
  const trunk=min(.39,h*(pale?.023:row?.036:.027+.014*r())),turn=r()*6.28
  const bark=pale?0xbeb49c:wood
  const lean=(r()-.5)*trunk*(street?.45:.86),top=h*(spire?.99:.935)
  const depth=.94+r()*.12,sway=(r()-.5)*spread*.38
  const kx=lean*.68,kz=trunk*(r()-.5)*.41,ky=base+(fork-base)*.53
  const x1=lean+cos(turn)*trunk*.69,y1=fork+.24*(top-fork),z1=sin(turn)*trunk*.86
  const x2=lean+cos(turn+2.3)*trunk,y2=fork+.63*(top-fork),z2=sin(turn-.7)*trunk*.68
  const x3=x2+sway*.68,z3=z2+cos(turn*3)*trunk
  push(x,0,z,turn)
  if(lod===2){
    // At distance the rest of the canopy is already in the triangle
    // batch. Cross two tapering strips, with the tips buried in foliage.
    const r=trunk*.55,tip=[lean,h*.73,0]
    tri([-r,base,0],[r,base,0],tip,bark,'bark')
    tri([0,base,-r],[0,base,r],tip,bark,'bark')
    for(let j=0;j<4;j++){
      const q=j<2,sz=spread*(q?1.02:spire?.38:.66),a=j*2.39996
      sprig(lean+cos(a)*sz*.16,h*(q?.546:.79),sin(a)*sz*.17,sz,h*(q?.34:.232),a,.19*j-.26,colors[q?1:2])
    }
    pop();return
  }
  if(lod){
    limb(0,base,0,lean,fork,0,trunk,bark)
    limb(lean,fork,0,x1,y1,z1,trunk*.67,bark)
    limb(x1,y1,z1,x3,top,z3,trunk*.39,bark)
  }
  else{
    limb(0,base,0,kx,ky,kz,trunk*1.18,bark)
    limb(kx,ky,kz,lean,fork,0,trunk*.87,bark)
    crook(lean,fork,0,x1,y1,z1,trunk*.67,bark,turn+2.34,trunk*.34)
    crook(x1,y1,z1,x2,y2,z2,trunk*.443,bark,turn-.93,trunk*.64)
    crook(x2,y2,z2,x3,top,z3,trunk*.245,wood,turn*1.73,trunk*.70)
  }
  const count=9
  for(let i=0;i<count;i++){
    const angle=i*2.39996+.72*r(),q=(i+.45)/count
    const d=spread*(.66+.279*r())*(spire?1-.86*q:1-.67*q*q)*(1-.16*cos(angle+turn))
    const height=max(street?3.57+.14*h:2.68,fork+(top-fork)*((drape?.18:.261)+.654*q+.108*r()))
    const x0=i<3?lean:i<7?x1:x2, y0=i<3?fork:i<7?y1:y2,z0=i<3?0:i<7?z1:z2
    const xo=cos(angle)*d+x0,zo=sin(angle)*d*depth+z0
    const radius=spread*(.43+r()*.19)*(spire?1-.73*q:1-.22*q)
    const sizeY=h*(spire?.085+.044*r():.139+r()*.066)
    const tone=colour(colors,.56*q+.44*r()),a1=angle+.5*(r()-.5)
    if(!lod){
      // Each fork rises to a high elbow, separates, and turns into the
      // plume. The lime and willow keep their longest shoots below it.
      const yr=height-y0,joint=trunk*(.398-.192*q)
      const reach=d*(.49+.112*cos(turn+i*3.47))
      const mx=x0+cos(a1)*reach,mz=z0+sin(a1)*reach
      const my=y0+yr*(drape?.77:.38+.22*detail())
      const hand=i%2?1:-1
      const nx=xo-.21*d*cos(angle+hand*.76),nz=zo-.21*d*sin(angle+hand*.76),ny=my+(height-my)*.52
      if(i<3)crook(x0,y0,z0,mx,my,mz,joint,bark,angle+1.57,hand*d*(.053+.023*sin(turn*2.19+i)))
      else limb(x0,y0,z0,mx,my,mz,joint,bark)
      limb(mx,my,mz,nx,ny,nz,.636*joint,wood)
      limb(nx,ny,nz,xo,height,zo,.331*joint,wood)
      const spur=angle+hand*(.671+.32*sin(turn*1.63+i*2.89))
      const tx=mx+cos(spur)*d*.548,tz=mz+sin(spur)*d*.548,ty=height+(detail()-.54)*sizeY
      if(i<3)crook(mx,my,mz,tx,ty,tz,.398*joint,wood,spur+1.57,-hand*d*.063)
      else limb(mx,my,mz,tx,ty,tz,.398*joint,wood)
      const fray=angle-hand*.91,fx=nx+cos(fray)*radius*.68,fz=nz+sin(fray)*radius*.68
      const fy=ny+sizeY*(detail()-.38)
      limb(nx,ny,nz,fx,fy,fz,.212*joint,wood)
      for(let j=0;j<4;j++){
        const a=angle+j*2.37,p=j<2?0:1,ax=(p?tx:fx)+.19*radius*cos(a),az=(p?tz:fz)+.19*radius*sin(a)
        const w=radius*(.36+detail()*.275)
        sprig(ax,(p?ty:fy)+(detail()-.42)*sizeY,az,w,sizeY*.51,a,detail()-.52,
          colour(colors,.73*detail()+q*.27))
      }
      if(spire&&i<8){
        sprig(mx,my,mz,spread*(.43-.27*q),sizeY*.81,a1+1.57,-.15,colors[i%2])
        sprig(xo,height-.14*sizeY,zo,radius*1.14,sizeY*.68,a1+1.57,.2,colors[1])
      }
      if(drape&&i<7)for(let j=0;j<3;j++){
        const a=angle+j*.66,dx=radius*.49*cos(a),dz=radius*.49*sin(a)
        const drop=(colors===lime?.71:1.35)*sizeY*(.54+.86*detail())
        sprig(xo+dx,height-.72*drop,zo+dz,radius*.277,drop,a+1.57,.17*(j-1),j?colors[1]:colors[0])
      }
    }else if(i<3)limb(lean,fork,0,xo,height,zo,trunk*.31,bark)
    const scale=lod?1.32:1
    for(let j=0;j<(lod?(i%2?1:2):3);j++){
      const a=angle+j*PI/3,dx=cos(a)*radius*.29,dz=sin(a)*radius*.29
      sprig(xo+dx,height,zo+dz,radius*scale,sizeY*scale,lod?angle+j*1.57:a,j*.55-.31,j===2&&i<4?colors[0]:tone)
    }
  }
  for(let j=0;j<3;j++)sprig(x3,h*.89,z3,spread*(spire?.216:.52),h*.169,j*PI/3,.27,colors[j===1?1:2])
  pop()
  if(lod)return
  shadow(x,ground+.017,z,trunk*6,trunk*6,turn)
  if(street&&(row||ground>.09)){
    // On the Parade the tree pits straddle the outer paving join, just
    // beyond the edge of the player's footstep material test.
    const yaw=road.road.yaw
    push(x,.117,z,yaw)
    B(0,-.077,0,.998,.167,1.021,0x393832,'metal')
    B(0,.008,0,.902,.011,.922,0x221f1e)
    for(let k=-5;k<=5;k++)B(k*.081,.022,0,.04,.017,.912,0x484641,'metal')
    C(0,.025,0,.477,.023,.477,0x514d45,'metal')
    C(0,.034,0,.392,.01,.392,0x302823,'stone')
    for(const s of [-1,1])for(const k of [-1,1])
      B(s*.473,.018,k*.474,.029,.014,.029,0x807c6c,'metal',PI/4)
    pop()
  }else if(ground<0){
    for(let j=0;j<3;j++){
      const a=j*2.4+turn
      grassTuft(x+.32*cos(a),base,z+.32*sin(a),detail,.47,.37)
    }
  }
  // Leaf litter is placed in world space so pavement height is queried
  // under the actual leaf, independent of the trunk's local rotation.
  if(ground<0&&!row)scatter(x,z,h,trunk,spread,detail,colors,street)
  // The shader already scatters leaves on paving. Keep actual folded
  // leaves just on the ironwork, clear of the grating’s central collar.
  if(row){
    for(let j=0;j<7;j++){
      const a=turn+j*2.4,w=.112+.049*detail(),d=.286+.142*detail()
      G.sycamore(x+cos(a)*d,.154+j*.0007,z+sin(a)*d,w,w,w,pick(detail,shed),'cloth',a*2.5,.086)
    }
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
// Two different plantings on the approach from the Parade. Low outer
// bands leave the path and the sightline to the Obelisk open.
function bed(x,z,yaw,lod,seed,herb=false){
  if(lod===2)return
  const r=G.rand(seed)
  const scheme=herb?[0xc39357,0xe2cda6,0x966b39,0x7a632c]:
    z< -51?[0xe59a2d,0xf8d487,0xb62939,0x802141]:[0xe59a3d,0xf4e5c8,0xbb455a,0x87395f]
  push(x,0,z,yaw)
  C(0,-.048,0,3.28,.093,9.57,0x51351e,'stone')
  C(0,.038,0,2.97,.117,9.12,0x424720,'leaf')
  if(!lod){
    for(let i=0;i<87;i++){
      const a=i*2.39996,rad=.974*Math.sqrt(i/87)
      const u=1.48*cos(a)*rad,v=4.58*sin(a)*rad
      const space=1-rad*rad,crest=.028*cos(v*2)
      const h=.176+.19*space+.09*r()+crest
      const col=scheme[rad>.82?1:rad>.591?2:rad>.31?0:3]
      sprig(u,h*.61,v,.36,.27,a,.29,green[i%4])
      if(herb){
        const ht=1.18*h+.23*space+r()*.146
        G.sward(u,.024,v,.71,ht,.59,pick(r,tuft),'grass',a)
        if(i%4!==0){
          const p=[u,.093,v],t=[u+.141,ht+.15,v+.048]
          tri(p,[u+.018,.121,v-.018],t,0x67612d,'cloth')
          sprig(t[0],t[1],t[2],.086,.169,a+1.57,.39,col)
        }
      }else{
        const greenTip=i%4===0
        if(greenTip)G.sward(u,.022,v,.66,h+.115,.46,pick(r,tuft),'grass',a)
        const y=h+.137,scale=1.08+r()*.567
        for(let j=0;j<2;j++){
          const t=a+j*1.36,b=u+.143*sin(t),c=v+.143*cos(t)
          const head=y+(r()-.5)*.089
          G.michaelmas(b,head,c,.132*scale,.142*scale,.125*scale,col,'cloth',t,.26+r()*.618,r()-.5)
          if(!j&&greenTip)G.purl(b-.013*sin(t),head+.018,c+.013*cos(t),.052,.033,.052,0xf8b641,'cloth')
        }
      }
    }
    for(let i=0;i<49;i++){
      const a=i*2*PI/49
      const u=cos(a)*1.453,v=sin(a)*4.56
      const scale=(.14+.07*r())*(herb?1.27:1)
      sprig(u,.119,v,.279,scale,a+.65,r()-.48,i%3?0x657331:0x86864b)
    }
  }else{
    C(0,.129,0,2.72,.107,8.87,herb?0x868544:scheme[2],'cloth')
    C(0,.203,0,1.64,.097,5.12,scheme[0],'cloth')
    for(let j=0;j<12;j++){
      const a=j*2.39996
      sprig(.85*cos(a),.274,3.34*sin(a),.78,herb?.39:.21,a,.33,scheme[j%4])
    }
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
      if(name==='Jephson Walk'&&s.a.x===-45&&s.b.x===-12){
        const p=world.point(s,k*(s.w*.5+2.68),9)
        world.feature(p.x,p.z,5,lod=>bed(p.x,p.z,s.yaw,lod,k+5531,true))
      }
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
// A folded palmate leaf with a narrow stalk. The underside is visible
// during a tumble, so avoid a transparent billboard or facing correction.
{
  const v=[],mid=[0,.067,0,0,1,0]
  for(const side of [-1,1]){
    let p=[-.351,.019,0,0,1,0]
    for(const [x,z] of [[-.24,.23],[-.268,.364],[-.084,.267],[.034,.457],[.14,.219],[.28,.259],[.217,.13],[.5,0]]){
      const q=[x,.015-.142*z,side*z,0,.91,side*.44]
      v.push(...mid,...p,...q);p=q
    }
    v.push(-.653,-.079,0,-.34,.94,0,-.32,.019,.016*side,-.34,.94,0,-.26,.019,0,-.34,.94,0)
  }
  G.define('sycamore',v)
}
// Index only existing *world* trunks. Railway views reuse the same tree
// model in their own coordinate system, so recording draw calls would
// start a ghost wood near the origin whenever Jo boarded a train.
let groves
function indexGroves(){
  groves=new Map()
  const add=p=>{
    const cell=floor(p.x/28)*1000+floor(p.z/28)
    let trees=groves.get(cell)
    if(!trees)groves.set(cell,trees=[])
    trees.push(p)
  }
  for(const p of world.trees)add(p)
  for(const p of world.fittings)if(p.kind==='sweetgum'||p.kind==='sapling'||p.kind==='tree')add(p)
}
function autumn(S){
  if(!S.view||S.menu||S.room||S.episode)return
  if(!groves)indexGroves()
  const {x,y,z}=S.view,t=S.time
  const X=floor(x/28),Z=floor(z/28)
  const radius=S.detail===0?14:25
  for(let i=X-1;i<=X+1;i++)for(let j=Z-1;j<=Z+1;j++){
    const trees=groves.get(i*1000+j)
    if(!trees)continue
    for(const p of trees){
      const dx=x-p.x,dz=z-p.z,d2=dx*dx+dz*dz
      if(d2>radius*radius)continue
      const h=p.h||7.8,key=p.x*138.8+p.z*53.43,phase=abs(key%9)
      const cycle=8.58+phase*.72,clock=t+phase*9.29
      // Each shed leaf has its own wobble and falls in the same broad
      // breeze. The event clock is independent of the rate of rendering.
      const age=clock%cycle,drop=min(7.2,2.7+h*.27)
      if(age>drop+1.8)continue
      const turn=key+floor(clock/cycle)*2.39996
      const f=min(1,age/drop),fall=min(age,drop)
      const reach=.168*h*(.84+.21*sin(turn*3))
      const x0=p.x+cos(turn)*reach,z0=p.z+sin(turn)*reach
      const slide=1.36+.67*sin(turn),eddy=.67-.47*cos(turn)
      const u=x0+f*slide+.283*sin(2.76*fall+turn)
      const v=z0+f*eddy+.226*sin(3.24*fall-turn)
      // Use the eventual landing height throughout the descent. Following
      // each patch beneath a leaf would kick it upwards over a kerb.
      const ground=world.surface(x0+slide+.283*sin(2.76*drop+turn),z0+eddy+.226*sin(3.24*drop-turn))
      const altitude=(1-f)*min(6.2,h*.68)+.065*sin(fall*4.8+turn)*sin(f*PI)
      const b=altitude+ground+.019
      const d=(x-u)**2+(z-v)**2+(y-b)**2
      if(d<1.44)continue
      const k=min(1,(radius*radius-d2)/(radius*6),age*3.5,(drop+1.8-age)*2.25,(d-1.44)*.81)
      if(k<.012)continue
      const speed=1.45+.37*sin(turn),pitch=.71*cos(fall*5.8+turn)
      const scale=(.126+.039*cos(turn*3.9))*k
      const roll=sin(fall*3.56+turn)*1.05
      const air=min(1,altitude*6)
      G.sycamore(u,b,v,scale,scale,scale,shed[floor(phase*8/9)],'cloth',turn+fall*speed,air*pitch,air*roll)
    }
  }
}
Object.assign(worldArt,{tree,street,decorate,lamp,autumn})
})();
