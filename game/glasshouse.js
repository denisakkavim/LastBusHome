// Jephson Gardens, 2003 Temperate House. See GLASSHOUSE.md for the
// elevation sources and the compromises in turning this plot to fit.
;(()=>{
'use strict'
const {box:B,cyl:C,sign:S,push:T,pop:P,tri}=G
const {PI,cos,sin,atan2}=Math
const ivory=0xeeeae0,steel=0xc2c6c5,battens=0x6b7880,ink=0x23403d,white=0xfffef4
const blue=0x597c87,tall=0x3f696a,low=0x184a43,slate=0x343d3b,glow=0xffcd83
const metal=(x,y,z,w,h,d,c=ivory,a=0,p=0,r=0)=>B(x,y,z,w,h,d,c,'metal',a,p,r)
const pane=(x,y,z,w,h,d,c=blue)=>B(x,y,z,w,h,d,c,'darkglass')
const quad=(a,b,c,d,colour,material='darkglass')=>{
  tri(a,b,c,colour,material);tri(a,c,d,colour,material)
}
// The two halves of a banana leaf never lie on the same plane. A dip
// in the outer edge of the last section suggests a split along the ribs.
{
  let mesh=[]
  const add=(...points)=>{for(const p of points)mesh.push(...p)}
  for(let k of [-1,1]){
    const p=(u,w=0)=>[u,1.4*u-1.14*u*u-.085*w,k*w*.169,
                       .92*u-.49,.84,k*(w?.59:.23)]
    const base=p(0),tip=p(1),mid=p(.48),a=p(.33,.78),b=p(.62,1),c=p(.889,.67)
    add(base,a,mid,a,b,mid,b,tip,mid,b,c,tip)
  }
  G.define('bananaBlade',mesh)
  mesh=[]
  for(let i=0;i<9;i++){
    let a=i/9,b=(i+1)/9
    const m=(u,v,h=0)=>[u,1.21*u-1.32*u*u+h,v,.68*(u-.5),.91,-.29]
    const l=m(a,-.012),r=m(a,.012),p=m(b,-.012),q=m(b,.012)
    add(l,p,q,l,q,r)
    for(let k of [-1,1]){
      const d=sin(PI*(a*.8+.13))
      add(m(a,0),m(b,0),m(b+.122*d,k*.236*d,-.19*d))
    }
  }
  G.define('palmBlade',mesh)
  mesh=[]
  // A tray of overlapping, drooping leaves for ground cover at the sill.
  const r=G.rand(90434)
  for(let i=0;i<14;i++){
    const a=i*2.4,dx=cos(a),dz=sin(a),y=r()*.46+.53
    const p=(u,v=0)=>[.45*u*dx-.15*v*dz,y*u*(1.73-u),.45*u*dz+.15*v*dx,
                         .5*dx,.38+.51*u,.5*dz]
    const l=p(.6,-1),t=p(1.25),m=p(.64),q=p(.6,1),s=p(0)
    add(l,m,s,q,s,m,l,t,m,q,m,t)
  }
  G.define('temperateFern',mesh)
}
const shades=[0x57783d,0x7d9239,0x305d37,0x6b8a3d,0x327248,0x819849]
function crown(x,y,z,h,shape,i,r,lod){
  const palm=shape==='palmBlade',lift=palm?.69:.51
  const top=y+lift*h,reach=h*(palm?.323:.488)
  B(x,y+lift*h*.5,z,palm?.127:.091,lift*h,.098,0x6f5c3b,'wood')
  const n=lod?5:palm?9:12
  for(let j=0;j<n;j++){
    const k=j%2===0?1:-1,span=reach*(.66+.32*r()),a=k<0?PI:0
    G[shape](x,top-.027*j,z,span,reach,Math.min(1.25,reach),shades[(j+i)%6],
      j%5===4?'darkglass':'cloth',a+(r()-.5)*.148,.31*r()-.16,
      (palm?-.242:-.67)+1.59*j/n+.19*r())
  }
}
function garden(lod){
  // Steel uprights and fittings occupy the front plane. The vegetation is
  // real geometry set back inside the frame, with a deep glass backing.
  for(let side of [-1,1]){
    const front=side<0
    const r=G.rand(front?2018:1998)
    T(-1,0,front?0:18,front?0:PI)
    const sill=front?.36:2.9
    B(0,sill/2,.51,30,sill,1.02,ivory,'stone')
    pane(0,sill+1.27,1.12,30,2.54,.28,low)
    pane(0,(sill+2.54+7.22)/2,1.12,30,7.22-sill-2.54,.28,0x294d4a)
    if(!lod)for(let i=0;i<22;i+=(front?1:2)){
      const x=(i-10.5)*1.31
      if(front&&Math.abs(x-6)<1.9)continue
      const h=1.81+r()*1.94
      G.temperateFern(x,sill,.481,1.39+r()*.86,1.83+r()*1.28,.874,shades[(i+1)%6],'cloth',i*PI)
      G.temperateFern(x-.34,sill,.416,1.33+r()*.69,.68+r()*.93,.797,shades[(i+3)%6],'cloth',0)
      crown(x,sill,.46,h,'bananaBlade',i,r,1)
    }
    for(let i=0;i<9;i++){
      const x=(i-4)*3.22
      if(front&&Math.abs(x-6)<1.9)continue
      crown(x,sill,.64,(front?5.39:2.15)+r()*1.85,i%3===1?'palmBlade':'bananaBlade',i,r,lod)
    }
    for(let i=0;i<=20;i++){
      const x=(i-10)*1.5,post=i%4===0
      if(lod&&!post&&i%2)continue
      const y=post?8.61:8.56-(i%4)*.244
      metal(x,y/2,.036,post?.102:.045,y,post?.177:.067,post?ivory:steel)
      if(post&&!lod)for(const h of [3.24,5.4]){
        metal(x,h,-.095,.36,.029,.041,battens)
        for(const s of [-1,1])metal(x+s*.163,h,-.078,.05,.062,.22)
      }
    }
    for(const y of [1.38,3.24,5.4,7.48]){
      if(y<sill)continue
      metal(0,y,.041,30,.047,.076,steel)
    }
    if(front){
      // Louvred canopy above the walking side of the house.
      for(let i=0;i<=(lod?0:6);i++){
        const z=lod?-.562:-.125-i*.177
        metal(0,3.31+.06*z,z,30.32,.054,lod?1.15:.182,steel,0,.21)
      }
      for(let i=0;i<=5;i++){
        const x=(i-2.5)*6
        metal(x,3.184,-.594,.068,.133,1.36,ivory)
        if(!lod)metal(x,3.64,-.531,.04,.044,1.53,battens,0,-.675)
      }
      T(6,0,0)
      pane(0,1.505,.12,3.412,3,.33,0x375152)
      for(let i=-2;i<=2;i++)metal(i*.84,1.506,-.047,.076,3,.098)
      for(const h of [.14,2.52])metal(0,h,-.062,3.4,.128,.068,battens)
      metal(0,2.789,-.09,3.44,.489,.086,ink)
      S(0,2.79,-.139,3.284,.412,'THE GLASSHOUSE',ink,white)
      B(0,-.093,-5.444,2.736,.133,5.742,0xa59e91,'paving')
      B(0,.119,-.139,3.397,.203,.532,0xb9b5a3,'stone')
      for(const k of [-1,1])B(k*1.119,3.094,-.624,.21,.06,.21,glow,'lamp')
      if(!lod)for(const k of [-1,1]){
        metal(k*.126,1.12,-.156,.039,.79,.039)
        metal(k*1.246,1.46,-.072,.464,.411,.036,ink)
        S(k*1.246,1.48,-.095,.404,.125,k===1?'OPENING':'FREE',ink,ivory)
        S(k*1.246,1.34,-.095,.404,.097,k===1?'TIMES':'ENTRY',ink,ivory)
      }
      P()
    }
    P()
  }
}
function wings(lod,interior=false){
  const width=15,delta=6,n=5,flat=6.54
  // Each spine has two shallow ramps falling to a central valley. The
  // next light begins a metre higher, leaving a band of vent glazing.
  for(let k of [-1,1]){
    const corner=9+9*k
    const p=(x,d,drop=0)=>[x,flat+d*.234-drop,9+k*d]
    for(let i=0;i<n;i++){
      const x=-1-width+i*delta
      if(!interior)quad(p(x,0),p(x,9.34),p(x+6,9.34,.98),p(x+6,0,.98),0x70999e)
      quad(p(x,0),p(x,9),p(x,9,.98),p(x,0,.98),0x24484f)
      for(const u of [0,1]){
        const drop=u*.98
        metal(x+u*delta,7.633-drop,9+k*4.666,.142,.132,9.635,ivory,0,-k*.23)
      }
      metal(x+3,8.22,9+k*9.315,6.13,.105,.107,ivory,0,0,-.162)
      if(lod===2)continue
      for(let j=1;j<4;j+=lod?2:1){
        metal(x+j*1.5,7.633-j*.245,9+k*4.667,.062,.056,9.611,steel,0,-k*.23)
        if(!lod)metal(x,flat+j*.53-.52,9+k*2.26*j,.083,1,.079,ivory)
      }
      // Roof rises above the outer wall and casts a narrow shadow.
      const a=p(x,9),b=p(x+delta,9,.98)
      if(interior)continue
      quad(a,b,[x+delta,7.2,corner],[x,7.2,corner],tall)
      quad([x,7.185,corner],[x+delta,7.185,corner],[x+delta,7.185,corner-k],[x,7.185,corner-k],tall,"metal")
    }
    if(interior)continue
    for(const x of [-16,14]){
      quad(p(x,0),p(x,9),[x,4.36,corner],[x,4.36,9],tall)
      if(lod<2)for(let j=0;j<6;j++){
        const h=flat+j*1.5*.234
        metal(x+(x>0?.56:-.09),(h+4.4)/2,9+k*j*1.5,.09,h-4.4,.089)
      }
    }
  }
}
function table(x,z,a){
  T(x,.705,z,a)
  B(0,.71,0,.764,.07,.628,0xbfa481,'wood')
  metal(0,.337,0,.072,.666,.074,slate)
  metal(0,.033,0,.467,.061,.384,battens)
  for(const k of [-1,1]){
    T(.69*k,0,0,k>0?-.08:.15)
    B(0,.458,0,.418,.052,.381,0x926c43,'wood')
    B(k*.191,.684,0,.024,.408,.391,0xb29462,'wood',0,0,-k*.084)
    for(const m of [-1,1])metal(0,.212,.147*m,.289,.411,.031,battens)
    P()
  }
  C(0,.82,0,.123,.164,.117,ivory)
  G.temperateFern(0,.89,0,.342,.261,.356,0x526433,'cloth',a)
  P()
}
function restaurant(lod){
  // The solid approach ends at the rail, enclosing a fan of folding doors.
  T(14,0,9)
  B(4.5,.34,0,9,.73,18,ivory,'stone')
  if(lod!==2){
    for(const d of [.86,1.61]){
      metal(8.89,d,0,.057,.055,17.91,battens)
      for(const k of [-1,1])metal(4.5,d,k*8.89,9,.055,.057,battens)
    }
    for(let i=0;i<=16;i++){
      const z=(i-8)*1.107
      metal(8.89,1.161,z,.069,.976,.069,battens)
      if(!lod)for(let j=1;j<5&&i<16;j++)metal(8.89,1.217,z+.221*j,.017,.681,.017,steel)
      if(i%2===0&&i<10)for(const k of [-1,1])metal(.02+i*1.1,1.16,k*8.89,.066,.941,.066,battens)
    }
  }
  if(!lod){
    table(2.47,-7.51,.34);table(2.47,7.51,-.34)
    for(let k of [-1,1]){
      table(6.06,k*4.717,-k*.806)
      table(7.61,k*1.672,-k*1.321)
      B(6.68,1.046,k*7.35,.69,.73,.69,0x875839,'stone')
      G.temperateFern(6.68,1.4,k*7.35,1.526,1.577,1.529,0x6b9242,'cloth')
    }
  }
  const n=lod===2?8:16
  for(let i=0;i<n;i++){
    const a=PI*(i/n-.5),b=a+PI/n,m=(a+b)/2
    const strip=(radius,y)=>[[0,y,0],[cos(a)*radius,y,sin(a)*radius],[cos(b)*radius,y,sin(b)*radius]]
    for(const y of [4.24,4.57])tri(...strip(8.98,y),y>4.3?battens:ivory,'metal')
    const radius=6.46,arc=8.98,alpha=PI/(2*n)
    T(0,0,0,m)
    metal(arc*cos(alpha),4.41,0,.081,.35,arc*2*sin(alpha)+.026,ivory)
    pane(radius*cos(alpha),2.43,0,.137,3.44,radius*2*sin(alpha)+.013,blue)
    if(lod!==2){
      if(!lod){
        B(radius*cos(alpha)+.104,2.735,0,.079,.34,.37,0xbc7c34,'lamp')
        metal(radius*cos(alpha)+.121,3.014,0,.041,.361,.039,slate)
      }
      metal(radius*cos(alpha)+.058,2.43,-radius*sin(alpha),.155,3.49,.061,steel)
      metal(radius*cos(alpha)+.092,3.35,0,.063,.083,radius*2*sin(alpha)+.048,ivory)
      if(!(i%3))metal(7.87,2.43,0,.095,3.54,.109,ivory)
      if(!(i%2))B(6.71,3.412,0,.191,.129,.25,glow,'lamp')
    }
    P()
  }
  P()
}
function studio(lod){
  T(-19.5,0,9)
  B(0,3.049,0,7,6.222,18,ivory,'stone')
  metal(0,6.18,0,7.32,.244,18.5,white)
  for(let k of [-1,1]){
    pane(0,4.37,k*9,5.85,2.33,.128)
    pane(0,1.56,k*9,4.83,2.68,.144,tall)
    if(lod===2)continue
    metal(0,2.99,k*9,6.42,.214,1.566,white)
    for(let j=-2;j<=2;j++)metal(j*1.16,2.85,k*9.07,.081,5.3,.13,ivory)
    if(!lod)S(0,2.747,k*9.145,3.125,.276,'JEPHSON   |   STUDIO',ink,ivory,k<0?0:PI)
  }
  for(const y of [1.671,4.514]){
    pane(-3.51,y,0,.126,1.915,15.756,blue)
    if(lod!==2)for(let j=-6;j<=6;j++){
      metal(-3.581,y,j*1.3,.138,1.936,.066,steel)
      if(!lod&&j%3===0)metal(-3.58,y+.365,j*1.3,.146,.071,3.776,steel)
    }
  }
  P()
}
window.jephsonGlasshouse=lod=>{
  if(lod!==2){
    // The crowns visible above the restaurant eaves are behind the
    // steel bars on the outer face. At the middle range keep two.
    const r=G.rand(231454)
    T(14.28,0,9,PI/2)
    for(let i=-2;i<=2;i++){
      if(lod&&!(i%2))continue
      crown(i*3.228,4.403,.103,(i===0?1.843:2.849)+Math.abs(i)*.216,i%2?'palmBlade':'bananaBlade',i+2,r,lod)
    }
    P()
  }
  T(-1,0,9);pane(0,2.72,0,29.839,5.56,15.74,tall);P()
  wings(lod)
  if(lod<2)garden(lod)
  else {
    B(-1,.19,9,29.85,.44,18,ivory,'stone')
    pane(-1,3.74,9,29.88,6.7,17.94,tall)
  }
  studio(lod)
  restaurant(lod)
}

// The visitor's room occupies the full glass nave. Its west and east ends
// stop at the venue and studio doors. The park is visible through both
// long elevations, using the same world-space models as the walk outside.
const {ball:E}=G
const half=PI/2,tau=PI*2,plot=atlas.buildings.find(b=>b.type==='pavilion')
const origin=rooms.worldPoint(plot,-1,-9),door=6
const labels={water:'Goldfish pond',hive:'Observation hive',desk:'The quietest place'}
const shell=0xded7c9,wood=0x986846,pink=0xda6597
const pool={x:5.75,z:10.95,w:3.48,d:2.23}
const beds=[
 [-6.27,.873,17.388,1.722],[11.48,.873,6.994,1.722],
 [-14.02,9.476,1.917,15.447],[13.989,9.476,1.975,15.447],
 [0,16.453,26.181,3.17],[-7.37,13.318,7.58,3.141],
 [-2.819,10.385,4.264,2.846],[10.572,6.775,3.573,2.558],
 [1.39,5.448,3.543,1.889]
]
const desk={x:-3.231,z:5.014},hive={x:-10.17,z:10.113}
const blocks=[
  ...beds,[desk.x,desk.z,3.236,1.042],[hive.x,hive.z,3.05,1.05],
  [1.08,12.81,1.838,1.71]
]
// Overlap five shallow boxes to follow the coping around both ends.
for(let i=-2;i<=2;i++){
  const q=pool.w*.4
  blocks.push([pool.x+q*i,pool.z,q+.032,2*pool.d*Math.sqrt(1-(i*.4)**2)])
}
function panel(x,y,z,w,h,t,a=0,c=ink){
  T(x,y,z,a)
  B(0,0,0,w+.042,h+.033,.031,c)
  S(0,0,-.02,w,h,t,c,white)
  P()
}
function outlook(){
  B(plot.x,-.222,plot.z,415,.186,410,0x788541,'grass')
  for(const cell of world.cells.values()){
    if(world.dist(cell,plot)>264)continue
    for(const model of cell.models){
      if(model.plot===plot||!model.location)continue
      const p=rooms.local(plot,model.location)
      // Include the tower of All Saints and the row on the other bank.
      // Farther east and west the solid end walls screen the view.
      if(Math.abs(p.z)<8.7)continue
      if(model.plot&&p.z<0&&p.z> -190&&Math.abs(p.x)<136)model(model.plot.type==='regency'||model.plot.type==='terrace'?1:2)
      else if(Math.abs(p.x)<87&&Math.abs(p.z)<124)model(Math.abs(p.z)<36?1:2)
    }
  }
}
function shellInside(){
  B(0,.027,9,30,.186,18,0xb1aa99,'paving')
  // The same fins as outside with light metal tie bars beneath each joint.
  T(1,0,0);wings(1,true);P()
  for(const k of [-1,1]){
    const z=9+9*k
    B(k*15,2.792,9,.171,5.593,18,shell,'stone')
    for(const m of [-1,1]){
      const h=6.55,g=8.667
      quad([15*k,h,9],[15*k,g,9+m*9],[15*k,5.56,9+m*9],[15*k,5.56,9],blue)
    }
    for(let j=-6;j<=6;j++){
      const a=j*2.23
      if(Math.abs(j)>3){metal(a,1.93,z,.035,3.72,.143);continue}
      if(k===1||Math.abs(a-door)>1.03)metal(a,1.93,z,.035,3.72,.143)
      metal(k*14.851,4.63,9+a,.123,1.862,.067)
      pane(k*14.914,4.619,9+a,.19,1.63,2.189)
    }
    for(const y of [1.36,3.298]){
      if(k<0&&y<3){
        metal(-5.05,y,z,19.87,.064,.129,steel)
        metal(11.08,y,z,7.85,.064,.129,steel)
      }else metal(0,y,z,30,.064,.129,steel)
    }
    metal(0,5.414,z,30,.087,.138,ivory)
    metal(0,7.29,z,30,.056,.087,steel)
    if(k===1)B(0,1.57,z,30,3.012,.25,shell,'stone')
    else for(const [x,w] of [[-5.11,19.786],[11.048,7.999]])
      metal(x,.357,z,w,.531,.154)
    for(let j=0;j<=5;j++){
      const x=(j-2.5)*6
      metal(x,4.25,z-k*.17,.185,8.43,.211)
      metal(x,5.1,z-k*4.517,.154,.192,9.055)
      metal(x,5.606,z-k*4.517,.038,.059,9.181,steel,0,k*.126)
      if(j===5)continue
      B(x+3,5.04,z-k*4.51,2.987,.083,.193,0xffebbb,'lamp')
      for(let i=1;i<=3;i++){
        metal(x+i*1.5,5.59,z,.069,4.71,.104,steel)
        metal(x+i*1.5,5.11,z-k*4.517,.048,.042,9.054,steel)
      }
    }
  }
  metal(0,5.15,9,30,.23,.23,ivory)
  for(const k of [-1,1]){
    pane(k*14.882,1.503,5.681,.174,2.733,2.73,tall)
    metal(k*14.724,1.5,5.68,.157,2.687,.096)
    panel(k*14.687,2.518,5.681,2.397,.291,k<0?'STUDIO':'RESTAURANT',-k*half)
  }
  metal(door,2.58,0,2.36,.215,.17)
  for(const k of [-1,1])metal(door+k*1.14,1.358,0,.128,2.55,.193)
  panel(door,2.58,.145,1.477,.278,'WAY OUT',PI,0x24624a)
  panel(door,3.528,.116,3.69,.378,'JEPHSON GARDENS',PI)
}
function bedInside(bed,i){
  const [x,z,w,d]=bed
  T(x,0,z)
  const r=G.rand(1018+i*11582),n=Math.ceil(w*d*.49)
  B(0,.336,0,w,.451,d,0x76685e,'stone')
  B(0,.574,0,w+.024,.087,d+.024,shell,'stone')
  B(0,.617,0,w-.18,.057,d-.18,0x3e3822)
  for(let j=0;j<n;j++){
    const x=(r()-.5)*(w-.92),z=(r()-.5)*(d-.71),h=.59+r()*.89
    G.temperateFern(x,.586,z,1.218,h,1.33,shades[j%6],'cloth',r()*6.28)
    if(j%4){
      G.temperateFern(x+.182,.596,z-.197,.829,h*1.39,.861,shades[(j+2)%6],'cloth',r()*5)
      continue
    }
    T(x,.588,z,r()*6.28)
    const H=i===6||i===8?2+r()*1.9:3.56+r()*2.31
    for(let k=0;k<2;k++){
      T(0,0,0,k*half)
      crown(0,0,0,H,i%3?'bananaBlade':'palmBlade',j,r,0)
      P()
    }
    P()
  }
  for(let j=0;j<n/3;j++){
    const a=(r()-.5)*(w-.48),b=(r()-.5)*(d-.48),h=.66+r()*.873
    B(a,.64+h*.5,b,.025,h,.025,0x365831)
    if(j%2===0){
      for(let k=0;k<4;k++)G.bananaBlade(a,.641+h,b,.181,.318,.26,k===0?0x5c56bc:0xef8626,'cloth',j*.6+k*.08,0,.443+k*.28)
    }else{
      G.michaelmas(a,.64+h,b,.285,.285,.244,pink,'cloth',r(),.288)
      G.michaelmas(a,.63+h,b,.247,.214,.25,0xdc6d8d,'cloth',r(),1.591)
    }
  }
  P()
}
{
  // Arc meshes use radial normals between rim segments. A horizontal
  // ring can be rescaled independently of its lip and the submerged fish.
  function ring(name,inside,flat){
    const v=[]
    const pt=(i,r,h)=>[r*cos(i*tau/40),h,r*sin(i*tau/40),flat?0:cos(i*tau/40),flat?1:0,flat?0:sin(i*tau/40)]
    for(let i=0;i<40;i++){
      const a=pt(i,1,0),b=pt(i+1,1,0),c=pt(i+1,inside,flat?0:1),d=pt(i,inside,flat?0:1)
      if(inside)v.push(...a,...d,...c)
      v.push(...a,...c,...b)
    }
    G.define(name,v)
  }
  ring('pondLip',.913,true)
  ring('pondSide',1,false)
  ring('pondFloor',0,true)
  ring('poolWave',.948,true)
  // A single low-poly abdomen with a pointed head replaces both of
  // the high-detail spheres initially used on each wandering bee.
  const b=[]
  for(let i=0;i<6;i++){
    const pt=(j,k)=>[0,.42*cos(j*tau/6),.42*sin(j*tau/6),k,cos(j*tau/6),sin(j*tau/6)]
    for(const k of [-1,1])b.push(...pt(i,k),...pt(i+1,k),k*.58,0,0,k,0,0)
  }
  G.define('bee',b)
  // A blunt snout grows to a rounded belly and narrows again into a
  // flexible tail. Keep the two pectoral fins below the dorsal ridge.
  const fish=[],rings=[
    [-.161,.012,.01,.003],[-.121,.042,.037,.009],[-.044,.069,.053,.008],
    [.031,.066,.044,0],[.112,.037,.025,.002],[.166,.023,.016,.004]
  ]
  const pos=(i,j)=>{
    const [x,h,w,m]=rings[i],a=j*tau/8
    return [x,m+h*sin(a),w*cos(a),.31*(i-2),sin(a),cos(a)]
  }
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<8;j++)
    fish.push(...pos(i,j),...pos(i+1,j),...pos(i+1,j+1),...pos(i,j),...pos(i+1,j+1),...pos(i,j+1))
  for(let j=0;j<8;j++)fish.push(...pos(0,j),...pos(0,j+1),-.163,0,0,-1,0,0)
  fish.push(-.052,.068,0,0,.76,.56,.036,.114,0,0,.76,.56,.103,.038,0,0,.76,.56)
  G.define('goldfish',fish)
  // A pair of bow waves fading away to either side of the fish.
  const wake=[]
  for(const k of [-1,1]){
    const point=(j,r)=>{
      const a=.941+j*.137,d=.183+r*.0028*(6-j)/6
      return [-d*cos(a),0,d*k*sin(a),0,1,0]
    }
    for(let j=0;j<6;j++)wake.push(...point(j,0),...point(j+1,0),...point(j,1),...point(j,1),...point(j+1,0),...point(j+1,1))
  }
  G.define('goldfishWake',wake)
}
function pond(){
  const {x,z,w,d}=pool
  T(x,0,z)
  G.pondSide(0,.114,0,w,.623,d,0x50494a,'stone')
  G.pondLip(0,.738,0,w,1,d,0xc8bfab,'stone')
  G.pondSide(0,.471,0,w*.912,.267,d*.912,slate,'stone')
  G.pondFloor(0,.478,0,w*.914,1,d*.914,0x1b4a41,'darkglass')
  for(let i=0;i<40;i++){
    const a=i*tau/40
    metal(.954*w*cos(a),.739,.954*d*sin(a),.097*w,.003,.017,0x47423d,a)
  }
  for(let j=0;j<3;j++){
    const a=j*.43+.16,u=cos(a)*2.59,b=sin(a)*1.62
    for(let k=0;k<5;k++)G.pondFloor(u+.163*sin(k*2.2),.496+.003*k,b+.198*cos(k*2.2),.139,.01,.127,shades[(k+j)%6],'cloth')
    G.michaelmas(u,.548,b,.186,.168,.184,j===0?pink:ivory,'cloth',a)
  }
  for(let i=0;i<3;i++){
    const a=-1.05+i*.31
    B(w*cos(a),.837,d*sin(a),.081,.295,.076,steel,'metal')
    B((w-.277)*cos(a),.953,(d-.277)*sin(a),.611,.072,.067,steel,'metal',a)
  }
  P()
  // Small abstract stack as a marker on the way to the bees.
  B(1.08,.284,12.81,1.83,.35,1.7,0x5d635e,'stone')
  for(let j=0;j<33;j++){
    const x=1.08+.334*sin(j*.147),w=1.001+.147*sin(j*.31)
    B(x,.492+.064*j,12.81,w,.058,.491,0x49504c+j%3*0x060606,'slate',.012*j)
  }
}
function swim(t){
  const {x,z,w,d}=pool
  T(x,0,z)
  for(let i=0;i<9;i++){
    const k=i%3===2?-1:1,r=.286+i*.067,omega=k*(.424-.023*i)
    const a=omega*t+i*2.387+.18*sin(.719*t+i)
    const dx=r*(w-.391),dz=r*(d-.442)
    const u=dx*cos(a),v=dz*sin(a)
    const yaw=atan2(-k*dz*cos(a),k*dx*sin(a))
    G.pondFloor(u+.029,.481,v+.027,.166,.012,.053,0x24413a,'cloth',yaw)
    G.goldfishWake(u,.492,v,.764+.048*sin(t*3.3+i),.03,.588,0x527c7c,'cloth',yaw)
    T(u,.513+.014*sin(a*2+i),v,yaw,.128*sin(t+i))
    const c=[0xed7e22,0xe94319,0xfcba41,0xf2e0bf][i%4],bend=.57*sin(t*6.2+2.07*i)
    G.goldfish(0,0,0,1,.86,1,c,'cloth')
    for(let m of [-1,1]){
      G.bee(-.103,.017,m*.043,.023,.022,.021,0x1f2930)
      const flap=.026*sin(t*4.236+i)
      tri([-.042,.003,m*.041],[.043,flap,m*.099],[.014,0,m*.039],i%2?0xd19861:c,'cloth')
      tri([-.042,.003,m*.041],[-.011,flap*.8,m*.097],[.043,flap,m*.099],c,'cloth')
    }
    T(.13,0,0,bend*.85)
    for(let j of [-1,1]){
      const tip=[.169,j*.091,.061*bend],a=[.013,j*.019,0],b=[.023,-.008*j,0],end=[.122,0,.024*bend]
      tri(a,tip,b,c,'cloth')
      tri(b,tip,end,i%2?0xdb985e:c,'cloth')
    }
    P();P()
  }
  for(let i=0;i<3;i++){
    const a=-1.05+i*.31
    const x=(w-.536)*cos(a),z=(d-.536)*sin(a)
    for(let j=0;j<5;j++){
      const h=(j+(t*10.1+i)%1)/5
      G.bee(x-h*.054*cos(a),.921-.385*h*h,z-h*.054*sin(a),.103,.03,.03,0x8baab9,'darkglass',a,0,1.376)
    }
    const r=.03+.16*((t*2.441+i*.3)%1)
    G.poolWave(x,.496,z,r,.012,r,0x6e928b,'darkglass')
    G.poolWave(x,.499,z,r+.11,.012,r+.11,0x617978,'cloth')
  }
  P()
}
{
  const meshes=[[],[],[]],r=G.rand(73)
  const vertex=(m,x,y)=>meshes[m].push(x,y,0,0,0,-1)
  for(let i=-12;i<=12;i++)for(let j=-7;j<=6;j++){
    const x=.046*i,y=.0529*(j+.5+.5*(i&1))
    if(y>.35)continue
    const m=Math.min(2,Math.floor((r()*.78+Math.abs(x)*.38)*3))
    for(let k=0;k<6;k++){
      vertex(m,x,y)
      for(const a of [k,k+1])vertex(m,x+.0276*cos(a*tau/6),y+.0276*sin(a*tau/6))
    }
  }
  for(let j=0;j<3;j++)G.define('comb'+j,meshes[j])
}
function apiary(){
  T(hive.x,0,hive.z)
  const honey=0x995a20
  B(0,.606,0,2.631,.931,.811,wood,'wood')
  B(0,1.067,0,3.043,.081,1.043,0x56381f,'wood')
  B(0,1.602,0,1.379,1.066,.368,0x64341a,'wood')
  for(const k of [-1,1]){
    T(0,0,0,k>0?PI:0)
    B(0,1.604,-.184,1.21,.825,.033,0xe8ab43)
    for(let i=0;i<3;i++)G['comb'+i](0,1.62,-.209,1,1,1,[honey,0xb67a1e,0x773e0f][i])
    for(let j of [-1,1]){
      B(j*.647,1.608,-.182,.114,.998,.167,0xbc8755,'wood')
      B(0,1.608+j*.449,-.19,1.418,.088,.181,0xdba265,'wood')
      B(j*.948,1.582,-.126,.457,.938,.089,0x795031,'wood',-j*.357)
      T(j*.948,1.582,-.126,-j*.357)
      for(let p of [-1,1])metal(-j*.14,p*.295,-.059,.179,.057,.041,0xb18339)
      P()
    }
    panel(0,.869,-.436,1.82,.197,'OBSERVATION HIVE',0,ink)
    P()
  }
  B(0,2.223,0,.091,.322,.097,steel)
  B(-1.94,2.384,0,4.011,.116,.106,steel)
  P()
}
function bees(t){
  T(hive.x,1.627,hive.z)
  for(let k of [-1,1]){
    T(0,0,0,k===1?PI:0)
    for(let i=0;i<39;i++){
      const a=.365*t+.311*i
      const x=.476*sin(i*3.67)+.063*cos(a+sin(i*1.97))
      const y=.268*sin(i*8.483)+.047*sin(.291*t+i)
      T(x,y,-.232,0,0,atan2(cos(.291*t+i),-sin(a+sin(i*1.97))))
      G.bee(0,0,0,.037,.021,.024,0x35200b)
      G.bee(-.009,0,0,.015,.021,.021,0xe6ad45)
      const flutter=.011+.003*sin(i+t*20.4)
      for(let j of [-1,1])tri([.008,0,-.005],[-.014,j*flutter,-.016],[-.014,j*.002,-.011],0xd6d7b8)
      P()
    }
    P()
  }
  P()
}
function worktop(){
  T(desk.x,0,desk.z)
  B(0,1.026,0,3.207,.117,1.011,wood,'wood')
  for(const k of [-1,1]){
    B(k*1.473,.552,0,.078,.883,.883,wood,'wood')
    B(k*1.358,1.658,.341,.055,1.246,.051,ink,'metal')
  }
  B(0,.736,0,3.017,.329,.084,wood,'wood')
  panel(0,2.019,.339,2.77,.474,'T H E   L I S T E N I N G   T A B L E')
  for(const k of [-1,1]){
    if(k===1)panel(0,2.031,.38,2.77,.474,'T H E   L I S T E N I N G   T A B L E',PI)
    panel(k*.683,1.556,.337,1.294,.266,k<0?'HIVE  ›':'‹  POND')
    panel(k*.683,1.556,.378,1.294,.266,k>0?'POND  ›':'‹  HIVE',PI)
    E(.1+k*.125,1.168,.011,.088,.139,.157,slate,'metal')
  }
  for(let j=0;j<7;j++){
    const a=j*PI/7,b=(j+1)*PI/7
    B(.1-.126*(cos(a)+cos(b))*.5,1.134,.008+.152*(sin(a)+sin(b)),
      .118,.03,.049,ink,'metal',atan2(.304*(sin(b)-sin(a)),.126*(cos(a)-cos(b))))
  }
  for(let j=0;j<11;j++)B(.234+.039*j,1.096,-.011-.047*sin(j*.624),.051,.012,.012,ink,'cloth',-.667*cos(j*.624))
  for(let i=0;i<3;i++){
    B(-.692+i*.036,1.091+i*.005,-.101,.281,.004,.34,white,'cloth',i*.116)
    B(-.861+i*.021,1.104,.049,.022,.019,.193,i===0?ink:0xdead36,'wood',i*.246)
  }
  B(.741,1.125,-.019,.361,.075,.376,ink)
  B(.74,1.17,-.008,.193,.019,.127,0x80d5a2,'lit')
  P()
}
function draw(){
  shellInside()
  beds.forEach(bedInside)
  pond();apiary();worktop()
}
function animate(t){swim(t);bees(t)}
// Selected takes survive through the ordinary souvenir collection. Volume,
// room acoustics and focus use the same local graph as the radio recorder.
const recordID=k=>plot.name+'/Take '+k
const kept=k=>!!window.game?.finds?.includes(recordID(k))
const count=()=>Number(kept('water'))+Number(kept('hive'))
function sound(k,offset=0){
  const tone=(f,g,d,v,m,t,x,attack=.03,hold=.01)=>game.audio?.pulse(f,g,d,v,m,t+offset,x,attack,hold)
  if(k==='hive'){
    for(let i=0;i<4;i++){
      const note=[191,214,227,203][i]
      tone(note,note*(1.16-.089*i),1.92,.017,'sawtooth',.233*i,-.69+i*.381,.33,1.3)
      tone(note*3,487,1.433,.047,'noise',.243*i,-.57+i*.338,.253,.778)
    }
  }else{
    tone(1381,842,2.44,.121,'noise',0,.05,.171,1.81)
    for(let i=0;i<19;i++){
      const at=i*.118+.042*cos(i*2)
      tone(598+i%4*169,2004+i%3*376,.096,.023,'sine',at,.519*sin(i*.388))
      tone(1829,361,.196,.064,'noise',at+.047,.543*sin(i*.387))
    }
  }
}
function take(k){
  game.finds??=[]
  if(!kept(k)){game.finds.push(recordID(k));game.save?.()}
  sound(k)
  const suffix=count()===2?'Both takes  ·  Return to the listening table':'1 / 2  ·  Find the '+(k==='water'?'hive':'pond')
  game.say((k==='water'?'A drip, a double drip':'The glass is humming')+'  ·  '+suffix,5)
}
function listen(k){
  const other=k==='hive'?'water':'hive'
  sound(k);sound(other,1.84)
  game.say(k==='hive'?'A low hum swells into the pump. The last drop lands by itself.':'The patter gives way to a hum. Is that the bees or the bus home?',5)
}
const spots=[
  {x:5.773,z:8.184,title:labels.water,
   text:'The goldfish have got six people in a row to stop talking. The pond pump has ruined it. Hold the recorder just here, by the little pipes.',
   get actions(){return [[kept('water')?'Play the water again':'Record the water',()=>take('water')],['Watch the fish']]}},
  {x:hive.x,z:hive.z-1.064,title:labels.hive,
   text:'A tube takes the bees outside and back. A little trail of yellow crosses the glass. One bee stops to have a thorough wash in the middle of the traffic.',
   get actions(){return [[kept('hive')?'Play the hive again':'Record the hive',()=>take('hive')],['Step back']]}},
  {x:desk.x,z:4.216,title:labels.desk,
   get text(){
     return count()===2?'On the back of the worksheet, in Jo’s biro. “The quietest place in Leamington. You should hear it.”<br><br>Two takes fit on the tape with just enough room to overlap. Which way round?':
      'A school worksheet asks you to draw the quietest thing you can hear. The box for drawing it in is about an inch across.<br><br>'+(!count()?'Try recording the observation hive and the goldfish pond.':kept('water')?'One take left. Listen at the hive.':'One take left. Try the little pipes at the pond.')
   },
   get actions(){return count()===2?[['Start with the bees',()=>listen('hive')],['Start with the pond',()=>listen('water')],['Leave the headphones']]:[['Take the recorder']]}}
]
const nave=rooms.add({...origin,yaw:plot.yaw,name:plot.name,w:30,d:18,door:2.23,doors:[door],blocks,draw,animate,spots,
  sound:'gallery',outlook,canSeeOut:()=>true,
  lighting(v){
    // Slots between the spines admit direct sunlight. Keep weather
    // outside and bring up the exhibition lighting as daylight fades.
    const light=Math.max(0,Math.min(1,(v.hour-6.47)/1.86,(17.6-v.hour)/1.86))
    v.indoor=1-.49*light
    return nave.lamps
  },
  aliases:['Temperate House','Jephson Gardens Glasshouse','observation hive','goldfish pond','listening table'],
  zones:[{name:'Glasshouse  ·  The bees',contains:p=>p.x< -6},{name:'Glasshouse  ·  The pond',contains:p=>p.x>1&&p.z>5},{name:'Temperate House',contains:()=>true}],
  lights:[[-10.211,3,9,.876],[-5.113,3,5.013,.887],[6,3,9.3,.865],[7,2.82,1,.578],[12,3,11,.684],[-6,2.854,13,.719]],
  directions:()=>count()===2?'Try the headphones at the listening table. The exit faces the pond.':'At the door, go ahead for the pond, right for the hive. Listen with F.'
})
})()
