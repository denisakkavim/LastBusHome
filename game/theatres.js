// The Street, Zeeman. Keep the academic entrance and the campus recording.
// In each theatre, local +Z runs from the chalk rail up to the back row.
// See THEATRES.md for floor plan, reference evidence and artistic licences.
;(() => {
'use strict'
const {sin,cos,tan,atan2,hypot,abs,min,max,PI,round,floor}=Math
const {box:B,sign:L,cyl:C,ball:E,push:T,pop:P}=G
const H=PI/2,F=.128,sides=[-1,1],ink=0x20262d,white=0xeceadf,sky=0xb7d7ee,
  ash=0xe5bf90,oak=0xaa6941,steel=0xb7b7af,green=0x1b6153,blue=0x123878
const maths=rooms.all.find(a=>a.name==='Mathematics')
const blocks=[],lights=[[0,4,5,2],[0,4,17,2],[0,4,28,2],[0,4,41,2]]
const d=15,first=19.12,pitch=.936,rise=.299
const wings=[
  {name:'MS.01',x:-7,z:18,yaw:2.06,angle:.397,counts:[17,18,19,20,21,22,23,24,25,26,27,28]},
  {name:'MS.02',x:-7,z:39,yaw:H,angle:.449,counts:[20,21,22,23,24,25,26,27,28,29,30,31,32,32]}
]
function arcPoint(r,a){return [r*sin(a),r*cos(a)-d]}
function point(w,x,z){return rooms.worldPoint(w,x,z)}
function solid(w,x,z,width,depth,yaw=0){
  const p=point(w,x,z)
  blocks.push([p.x,p.z,width,depth,w.yaw+yaw])
}
function inside(w,p){
  const {x,z}=rooms.local(w,p)
  return z>0&&abs(x)<(z+d)*tan(w.angle)&&hypot(x,z+d)<w.back
}
function floorAt(x,z){
  for(const w of wings)if(inside(w,{x,z})){
    const p=rooms.local(w,{x,z})
    const h=2*(hypot(p.x,p.z+d)-first)/pitch
    return F+rise*.5*max(0,min(2*w.counts.length,floor(h)+1))
  }
  return F
}
function door(w,k){
  const yaw=-k*w.angle
  return {yaw:w.yaw+yaw,...point(w,k*d*tan(w.angle),0)}
}
// Replace the rectangular minimap base with the public part of the plan.
// Keep the same collision overlay and exit pin as every other interior.
function floorPlan(ctx){
  const [one,two]=wings
  ctx.beginPath()
  ctx.moveTo(-4.15,0)
  for(const [x,z] of [[5.4,0],[5.4,1.97],[11.47,1.97],[11.47,5.68],
      [5.4,5.68],[5.4,50.14],[-15,50.14]])ctx.lineTo(x,z)
  for(const p of [door(two,1),door(two,-1)])ctx.lineTo(p.x,p.z)
  ctx.lineTo(-15,27.91);ctx.lineTo(-15,23.08)
  for(const p of [door(one,1),door(one,-1)])ctx.lineTo(p.x,p.z)
  ctx.lineTo(-8.82,6.61);ctx.lineTo(-4.15,6.61)
  ctx.closePath();ctx.fill();ctx.stroke()
  for(const w of wings){
    ctx.save()
    ctx.translate(w.x,w.z);ctx.rotate(w.yaw)
    ctx.fillStyle='#49696a'
    ctx.beginPath();ctx.moveTo(-w.front,0);ctx.lineTo(w.front,0)
    ctx.arc(0,-d,w.back,H-w.angle,H+w.angle)
    ctx.closePath();ctx.fill();ctx.stroke()
    for(let k of sides){
      ctx.save()
      ctx.translate(k*w.front,0);ctx.rotate(-k*w.angle)
      ctx.fillStyle='#b9d6c9';ctx.fillRect(-.32,1.49,.64,1.63)
      ctx.restore()
    }
    ctx.restore()
  }
}
function place(w){
  const {angle:a,counts}=w
  const front=w.front=d*tan(a)
  const back=w.back=first+counts.length*pitch+1.32
  w.length=back-d/cos(a)
  solid(w,0,0,2*front,.25)
  for(const k of sides){
    const o=door(w,k)
    solid(o,0,.745,.19,1.49)
    solid(o,0,(3.12+w.length)*.5,.21,w.length-3.12)
  }
  for(let i=-8;i<8;i++){
    const t=(i+.5)*a/8
    solid(w,...arcPoint(back,t),2*back*tan(a/16)+.015,.24,-t)
  }
  // No passage beneath the radial writing shelves. The aisles follow the
  // same angles as the seat blocks, open at the stage and the back row.
  w.banks=[];w.seats=[]
  for(let i=0;i<counts.length;i++){
    const n=counts[i],outer=round(n*.317),r=first+pitch*(i+.5)
    let col=0
    // Hold the four gangways at a constant angle. Rounding a row to
    // whole chairs must never force a walker to zigzag up the flight.
    const middle=a*.35,centre=n-2*outer,b=middle-.66/r
    for(let k of [-1,0,1]){
      const count=k?outer:centre,span=k?a-middle-1.87/r:2*b
      const t=k*(middle+.66/r+span*.5)
      w.banks.push({r,t,i,count,span})
      for(let j=0;j<count;j++){
        const angle=t+span/count*(j-(count-1)*.5)
        w.seats.push({...point(w,...arcPoint(r+.088,angle)),yaw:w.yaw-angle,y:F+rise*(i+1),row:i,col:col++})
      }
      solid(w,...arcPoint(r,t),2*r*sin(span*.5),1.03,-t)
    }
  }
  solid(w,-2.55,2.23,2.16,1.36)
  solid(w,0,.22,front*1.84,.42)
  for(let [x,y,z,n] of [[-3,4,2,1.8],[3,4,2,1.8],[-4,6.6,10,2],[4,6.6,10,2]]){
    const p=point(w,x,z)
    lights.push([p.x,y,p.z,n])
  }
}

// Curved treads and desks share vertices at every joint along a row.
// One mesh per finish. No per-chair draw calls or per-frame remeshing.
function arcMeshes(){
  const meshes={}
  function strip(mat,l,h,r,s,y,b,n=18){
    const v=meshes[mat]??=[]
    function pt(radius,t,height){// Renderer bounds are derived from the unit cube of each instance.
      // Normalise both the curve and its origin so turning your back to
      // the chalkboards never culls the whole bank of seats.
      return [radius*sin(t)/32,height/32,(radius*cos(t)-d-9)/32]}
    function quad(A,B,C,D,N){v.push(...A,...N,...B,...N,...C,...N,...A,...N,...C,...N,...D,...N)}
    for(let i=0;i<n;i++){
      const a=l+(h-l)*i/n,c=l+(h-l)*(i+1)/n,t=(a+c)*.5
      const A=pt(r,a,y),B=pt(r,c,y),C=pt(s,c,y),D=pt(s,a,y),
        E=pt(r,a,b),J=pt(r,c,b),K=pt(s,c,b),M=pt(s,a,b)
      quad(A,D,C,B,[0,1,0])
      quad(A,B,J,E,[-sin(t),0,-cos(t)])
      if(mat==='carpet'||mat==='lip')continue
      quad(D,M,K,C,[sin(t),0,cos(t)])
      quad(E,J,K,M,[0,-1,0])
      if(!i)quad(A,E,M,D,[-cos(a),0,sin(a)])
      if(i===n-1)quad(B,C,K,J,[cos(c),0,-sin(c)])
    }
  }
  for(const w of wings){
    const a=w.angle
    for(let i=0;i<2*w.counts.length;i++){
      const r=first+i*pitch*.5,y=F+(i+1)*rise*.5
      strip('carpet',-a,a,r,i===2*w.counts.length-1?w.back:r+pitch*.5,y,y-rise*.5-.01,32)
      strip('lip',-a,a,r-.004,r+.038,y+.005,y-.025,32)
    }
    for(const bank of w.banks){
      const {t,i,r,span}=bank,l=t-span*.5,h=t+span*.5,y=F+rise*(i+1)
      strip('birch',l,h,r-.427,r-.135,y+.756,y+.715,10)
      strip('rail',l,h,r-.396,r-.348,y+.714,y+.417,10)
    }
    w.meshes=Object.keys(meshes).map(key=>{
      const name='zeeman'+w.name.slice(-1)+key
      G.define(name,meshes[key])
      meshes[key]=[]
      return name
    })
  }
}
// Soft radiused seat and back, with a thin laminated shell behind.
function cushion(){
  const v=[],n=12
  function ring(i,s,z){
    const t=i*PI*2/n,rounded=x=>Math.sign(x)*abs(x)**.44
    return [.5*s*rounded(cos(t)),.5*s*rounded(sin(t)),z]
  }
  for(const [s,z,S,Z] of [[0,-.5,.85,-.49],[.85,-.49,1,-.23],[1,-.23,1,.23],[1,.23,.85,.49],[.85,.49,0,.5]]){
    for(let i=0;i<n;i++){
      const a=ring(i,s,z),b=ring(i+1,s,z),c=ring(i+1,S,Z),e=ring(i,S,Z)
      const ta=(i+.5)*PI*2/n,tb=atan2(s-S,Z-z)
      const normal=[cos(ta)*cos(tb),sin(ta)*cos(tb),sin(tb)]
      v.push(...a,...normal,...b,...normal,...c,...normal,...a,...normal,...c,...normal,...e,...normal)
    }
  }
  G.define('msSeat',v)
}
function banks(w){
  const rand=G.rand(w.counts.length*42)
  w.meshes.forEach((name,i)=>G[name](0,0,9,32,32,32,[0x575962,0xc1bbad,ash,0x815336][i],['cloth','plain','wood','wood'][i]))
  for(const {t,i,r,span,count} of w.banks){
    const y=F+rise*(i+1),step=span/count,width=min(.532,r*step-.038)
    for(let j=0;j<count;j++){
      const a=t+step*(j-(count-1)*.5),[x,z]=arcPoint(r,a)
      const cloth=[0x365473,0x304766,0x2b4867,0x375173][floor(rand()*4)]
      T(x,y,z,-a)
      B(0,.238,.128,.092,.475,.127,ink,'metal')
      B(0,.464,.309,.085,.212,.037,ink,'metal',0,.13)
      B(0,.386,.208,.086,.038,.229,ink,'metal')
      G.msSeat(0,.724,.324,width,.53,.058,oak,'wood',0,.132)
      G.msSeat(0,.739,.277,width*.94,.463,.115,cloth,'cloth',0,.132)
      G.msSeat(0,.465,.088,width,.439,.105,cloth,'cloth',0,H-.052)
      if(j===0||j===count-1||j%3===0)B(.36*width,.37,-.321,.043,.71,.045,ink,'metal')
      if(rand()<.045){
        const skew=rand()*.4-.2
        B(0,.765,-.279,.271,.011,.218,white,'plain',skew)
        B(.06,.774,-.251,.153,.009,.016,blue,'plain',skew+.49)
      }
      if(i===4&&j===2&&t===0){
        B(0,.769,-.286,.36,.021,.204,steel,'metal')
        B(0,.878,-.419,.36,.214,.018,ink,'metal',0,-.22)
        B(0,.878,-.406,.338,.191,.008,0x426789,'lit',0,-.22)
        for(let n=0;n<6;n++)B(.018*sin(n),.933-n*.024,-.393-.0054*n,.196+.056*sin(n),.006,.009,white,'lit')
      }
      P()
    }
  }
}
function threshold(w,k){
  const name=w.name
  T(k*w.front,0,0,-k*w.angle)
  B(0,4.9,1.56,.26,4.88,3.16,white)
  B(0,1.28,.87,.109,2.27,1.19,oak,'wood')
  for(let z of [.25,3.12])B(0,1.3,z,.27,2.38,.115,ink,'metal')
  B(0,2.46,1.68,.26,.105,2.93,ink,'metal')
  B(0,1.28,.126,.22,2.38,.254,white)
  B(0,.273,.866,.122,.25,1.17,steel,'metal')
  B(0,1.55,.468,.131,1.18,.139,ink)
  B(k*.077,1.55,.468,.038,1.089,.083,0x8da3a7,'darkglass')
  for(const s of sides){
    C(s*.132,1.14,1.318,.024,.394,.024,steel,'metal')
    for(const y of [.966,1.326])B(s*.091,y,1.318,.108,.026,.019,steel)
  }
  L(-k*.148,2.721,1.869,1.248,.269,'↓    EXIT',0x186644,white,-k*H)
  L(k*.148,2.785,1.806,1.92,.485,name,0x223a62,white,k*H)
  // The little square is drawn separately, leaving only the pads behind.
  for(const y of [1.51,1.68])B(k*.064,y,.965,.015,.02,.174,0xe2d4ad)
  if(k>0||w===wings[0])plaque(name,k)
  P()
}
function plaque(name,k){
  B(k*.08,1.595,.965,.019,.245,.245,0xfffefa)
  L(k*.091,1.595,.965,.232,.081,name,0xfffefa,blue,k*H)
}
function wing(w){
  const {length:l,angle:a,front:f,back:r}=w
  B(0,3.688,0,f*2,7.39,.24,white)
  for(let k of sides){
    threshold(w,k)
    T(k*f,0,0,-k*a)
    B(0,3.69,(l+3.12)*.5,.22,7.39,l-3.12,white)
    for(let i=0;i<9;i++){
      const len=(l-3.22)/9,z=3.22+len*(i+.5)
      B(-k*.121,2.47+.123*i,z,.034,4.9+i*.246,len-.026,ash,'wood')
      B(-k*.142,3.5+.21*i,z,.031,1.43,len-.11,0x97867a,'cloth')
      B(-k*.156,4.33+.21*i,z,.058,.044,len-.04,steel)
      if(i%3===0){
        B(-k*.195,3.51+.21*i,z,.12,.89,.27,ink)
        B(-k*.263,3.51+.21*i,z,.05,.81,.22,0xfadde4,'lamp')
      }
    }
    P()
  }
  for(let i=-8;i<8;i++){
    const t=(i+.5)*a/8,[x,z]=arcPoint(r,t),width=2*r*tan(a/16)
    T(x,0,z,-t)
    B(0,3.69,0,width+.014,7.38,.23,0xc0a995,'wood')
    B(0,5.808,-.13,width-.031,2.668,.043,0x857669,'cloth')
    for(let k=0;k<3;k++)B(0,4.991+k*.544,-.166,width-.034,.037,.027,oak,'wood')
    P()
  }
  B(0,7.45,9.46,2*r*sin(a)+.12,.2,19.56,0xe3dfd5)
  for(let z=1;z<r-d-.5;z+=1.55){
    const span=(z+d)*tan(a)
    B(0,7.324,z,2*span,.069,.038,0xa49c8f)
    for(let k of [-.72,-.24,.24,.72]){
      B(k*span,7.269,z+.466,.338,.102,1.263,steel)
      for(let s of sides)B(k*span+s*.068,7.208,z+.466,.085,.038,1.187,0xfff2df,'lamp')
    }
  }
  // Projector, suspension and pull-down screen above the blackboards.
  C(0,6.83,9,.066,.899,.066,steel,'metal')
  B(0,6.343,9,.586,.229,.453,white)
  C(-.149,6.357,8.752,.121,.081,.121,ink,'metal',0,H)
  B(0,6.496,.232,6.273,.19,.221,steel)
  B(0,5.621,.236,6.12,1.63,.02,0xf9f8f3)
  B(0,4.816,.245,6.164,.035,.039,ink)
  B(0,4.415,.466,f*1.684,.176,.421,steel)
  B(0,4.317,.521,f*1.643,.031,.167,0xfff1e0,'lamp')
  for(let k of sides){
    B(k*(f-1),4.21,.44,.43,.754,.36,ink,'metal')
    for(let j=0;j<2;j++)C(k*(f-1),4.056+j*.339,.243,.28,.055,.28,0x404245,'cloth',0,H)
  }
  B(f-1,1.56,.163,1.33,1.067,.088,steel)
  B(f-1,1.56,.221,1.25,.993,.031,0xf9f9f2)
  B(f-1,1.036,.248,1.33,.035,.132,steel)
  B(f-1.15,1.067,.257,.142,.022,.019,blue)
  L(f-1,1.843,.239,.927,.135,'PLEASE ERASE',0xf9f9f2,blue,PI)
  podium()
  banks(w)
}
function podium(){
  T(-2.55,0,2.48)
  B(0,.186,0,2.059,.12,.751,ink,'metal')
  B(0,.664,0,1.967,.861,.704,oak,'wood')
  B(0,.663,.357,1.877,.76,.019,ash,'wood')
  for(const k of sides)B(k*.929,.661,.38,.032,.78,.029,steel)
  B(0,1.104,0,2.209,.08,.883,0x4a4b50)
  L(0,.688,.375,1.013,.215,'Mathematics',ash,0x332645,PI)
  B(0,1.221,.2,.062,.27,.104,ink)
  B(0,1.38,.2,.56,.332,.052,ink,'metal',0,.28)
  B(0,1.399,.168,.529,.283,.009,0x315c8c,'lit',0,.28)
  B(0,1.165,-.164,.464,.037,.169,ink)
  B(.369,1.261,-.116,.205,.206,.043,ink,'metal',0,.71)
  B(.369,1.278,-.135,.169,.164,.011,0x365787,'lit',0,.71)
  for(let k of sides){
    B(.733*k,1.169,.034,.373,.049,.49,steel,'metal')
    B(.733*k,1.202,.034,.302,.012,.393,white)
    C(.883*k,1.396,.249,.021,.429,.021,steel,'metal')
    B(.883*k,1.613,.136,.023,.023,.259,ink)
    B(.865*k,1.576,.028,.084,.065,.106,ink)
  }
  P()
}
function chalk(w){
  const q=w===wings[1]?1:.926
  const size=[2.64,4.34,2.64],dust=0xe1dfc1
  const sets=w===wings[0]
  const writing=sets?
    [['and hence'],['Sets'],['A ⊆ B','Bᶜ ⊆ Aᶜ'],['A ⊆ B   ⇒   Bᶜ ⊆ Aᶜ'],['x ∉ B','⇒  x ∉ A'],['e.g.  A ⊆ B']]:
    [['3    5    10','minutes'],['Wait times'],['Mean  =  18 / 3','=  6 min'],['3 + 5 + 10  =  18'],['Median','=  5 min'],['U1']]
  const a=w.slide||0
  for(let j=0;j<3;j++){
    const width=size[j]*q,u=(j-1)*3.544*q
    B(u,2.293,.181,width+.063,3.729,.111,steel)
    B(u,2.293,.242,width,3.645,.049,0xfafaf5)
    for(let s of sides)B(u+s*width*.5,2.292,.366,.083,3.794,.276,steel,'metal')
    for(let k=0;k<2;k++){
      const y=1.507+1.737*(k?(1-a):a),z=.333+k*.098
      B(u,y,z,width-.09,1.737,.072,steel,'metal')
      B(u,y,z+.042,width-.156,1.641,.022,green)
      const lines=writing[2*j+k]
      for(let i=0;i<lines.length;i++){
        const text=lines[i],h=j===1?.427:.322
        L(u,y+(i?-.274:.312),z+.057,min(width*.91,max(h*3.8,text.length*.166+.26)),h,text,green,dust,PI)
      }
      if(j===2&&k){
        if(sets){
          for(const [rad,x,letter] of [[.373,0,'B'],[.19,.136,'A']]){
            for(let i=0;i<24;i++){
              const t=PI*i/12
              B(u+x+rad*cos(t),y-.222+rad*sin(t),z+.071,.018,.268*rad,.013,dust,'plain',0,0,t)
            }
            L(u+(letter==='A'?.14:-.169),y-.217,z+.061,.484,.179,letter,green,dust,PI)
          }
        }else{
          for(let i=0;i<3;i++){
            const h=[.185,.305,.609][i]
            B(u+.381*(i-1),y-.478+h*.5,z+.071,.195,h,.015,dust)
          }
          B(u,y-.486,z+.07,1.391,.016,.01,dust)
        }
      }
    }
    B(u,.591,.394,width,.054,.36,steel,'metal')
    for(let i=0;i<5;i++)B(u-.63+i*.107,.63,.481,.071,.016,.018,i%2?dust:white,'plain',i*.41)
  }
}
function slide(w){
  w.target=w.target?0:1
  game.audio?.pulse(633,1400,.58,.052,'triangle')
  game.audio?.pulse(1100,1,.688,.079,'noise')
}
function toggle(){
  const S=game,carry=S.jobs.ms02=!S.jobs.ms02
  S.audio?.pulse(1520,811,.126,.117,'noise')
  S.audio?.pulse(493,271,.068,.112,'triangle',.12)
  S.say(carry?'It catches on the zip. One sharp tug and it’s in.':'Slightly wonky. No one will notice.',3)
  S.save()
}
const taken=()=>!!window.game?.jobs?.ms02
function interactions(){
  const [one,two]=wings
  const reel=maths.spots[0]
  Object.assign(reel,point(one,0,.68))
  reel.actions.splice(1,0,['Slide the boards',()=>slide(one)])
  maths.spots.push({...point(two,0,.68),title:'Sliding boards',
    text:'The person before you has left six inches of board within reach. There’s a tiny piece of yellow chalk in the runner. Somebody’s drawn a little arrow up the aisle and written “Row 4”.',
    actions:[['Slide the boards',()=>slide(two)],['Leave it']]})
  maths.spots.push({...point(door(two,-1),-.59,.965),radius:.892,title:'MS.02',
    get text(){return taken()?'Two rectangles of sticky foam. You can just about pick out the unfaded square between them.':'A small white square, blue lettering. The bottom corner lifts when you brush past it.'},
    get actions(){return [['Keep walking'],[taken()?'Stick it back on':'Nick the sign',toggle]]}})
}
function animate(time){
  for(let w of wings){
    const dt=max(0,min(.12,time-(w.last??time)))
    w.last=time
    w.slide=max(0,min(1,(w.slide||0)+dt*(w.target?1:-1)*1.43))
    T(w.x,0,w.z,w.yaw)
    chalk(w)
    if(w===wings[1]&&!taken()){
      T(-w.front,0,0,w.angle)
      plaque(w.name,-1)
      P()
    }
    P()
  }
}
const shell=[
  // x, z, width, depth, wall height
  [5.4,27.83,.24,44.32,11.9],[5.4,.99,.24,2.0,11.9],
  [8.43,1.969,6.31,.21,4.05],[8.43,5.682,6.31,.21,4.05],[11.47,3.8,.25,3.69,4.05],[-4.15,3.36,.27,6.74,11.9],[-6.49,6.61,4.72,.27,11.9],
  [-15,25.48,.28,4.935,7.4],[-4.9,50.14,20.76,.25,11.9],
  [-3.1,0,4.02,.21,11.9],[3.3,0,4.35,.21,11.9]
]
const counters=[
  [3.993,22.5,1.71,5.73],[-14.12,25.18,1.24,3.98],
  [4.74,8.4,1.02,3.48],[3.62,16.32,.42,.42],[3.62,31,.42,.42],
  [3.62,40.08,.42,.42],[4.346,44.77,1.597,6.675],[4.748,34.88,1.01,4.11],[-1.22,49.31,7.05,.97]
]
function foyer(){
  B(0,.008,27,55,.24,54,0xbeb6a5,'metal')
  for(const [x,z,w,d,h] of shell)B(x,h*.5,z,w,h,d,white)
  for(let k=1;k<54;k+=1.52)B(0,.132,k,54.8,.005,.014,0x9b988c)
  for(let x=-25.8;x<12;x+=1.52)B(x,.131,27,.012,.004,53.8,0x827f76)
  // A short branch off The Street, to the keycard doors.
  B(5.4,7.85,3.81,.246,8.16,3.78,white)
  B(8.43,4.003,3.82,6.3,.236,3.66,white)
  B(8.437,3.819,3.82,2.082,.069,.327,0xf3f5e4,'lamp')
  for(let k of sides){
    B(11.281,1.411,3.821+k*.703,.156,2.596,1.366,oak,'wood')
    B(11.177,1.753,3.821+k*.535,.096,1.374,.522,0x7c94a7,'darkglass')
    C(11.153,1.203,3.821+k*.112,.037,.427,.036,steel,'metal')
    if(k<0)B(-3.84,1.329,3.307,.032,.341,.14,ink)
    E(-3.81,1.319+.063*k,3.307,.031,.057,.057,k<0?steel:0x99eb52,'lamp')
  }
  L(11.271,3.073,3.82,2.055,.306,'CARD ACCESS',blue,white,-H)
  L(5.203,3.273,3.825,2.874,.384,'Mathematics   ↑',blue,white,-H)
  // Entrance and lift.
  for(let k of sides){
    B(k*.65,1.55,.038,1.3,2.81,.134,steel)
    B(k*.65,1.6,.108,1.21,2.58,.046,0x6893aa,'darkglass')
    B(k*.65,1.289,.146,1.22,.073,.019,white)
    B(k*.83,1.42,.16,.048,.475,.04,steel)
    B(-3.982,1.34,4.49+k*.491,.153,2.42,.942,0x919ca0,'metal')
  }
  B(0,7.374,0,2.58,9.04,.202,white)
  L(0,3.26,.154,1.33,.35,'EXIT   ↑',0x145647,white,PI)
  L(-3.862,2.817,4.492,1.74,.333,'LIFT    0',ink,white,H)
  for(let z=1;z<52;z+=2.91){
    B(.29,11.95,z,10.86,.21,2.91,sky,'lamp')
    B(.29,11.753,z,10.81,.188,.124,0x8998a1,'metal')
    B(-13,11.89,z,16,.28,2.91,white)
  }
  // The stripe wall sits on the long back of the nearer lecture stage.
  const w=wings[0],rand=G.rand(51477),palette=[0xdfe0c9,0xc88747,0xb4cfd4,0x627763,0x173250,0xd2482e,0x6f4b63,0x93a2a7,0xe6b150,0xa9bc7c,0x156ba0,0xd6d6cb,0xe2baaf,0x632f27]
  T(w.x,0,w.z,w.yaw)
  B(0,8.93,0,w.front*2,3.31,.249,white)
  for(let x=-5.33;x<5.33;){
    const width=.023+rand()*.097
    B(x+width*.5,4.81,-.159,width,.01+9.14,.057,palette[floor(rand()*palette.length)])
    x+=width
  }
  P()
  T(-7,0,39,H)
  B(0,9.54,0,14.41,4.442,.246,white)
  L(0,3.45,-.168,7.036,.848,'Mathematics Institute',white,ink)
  for(let j=-5;j<=5;j++){
    B(j,1.58,-.161,.919,1.47,.085,0x224d5e)
    B(j,1.55,-.217,.833,1.328,.054,j%3===0?0xfcbe51:0xe4e4db)
    for(let i=0;i<10;i++)B(j,1.947-i*.092,-.261,.576+rand()*.11,i===0?.108:.014,.011,ink)
  }
  P()
  // Gallery, tied back to the tall windows with slim metal columns.
  for(const [x,z] of counters.slice(3,6))C(x,5.87,z,.394,11.8,.394,0xa6a4a0,'metal')
  for(let y of [4.02,7.744]){
    B(4,y,y<5?20.73:25,2.73,.244,y<5?41.45:49.97,0xe6dfcf)
    if(y<5)B(4,y,49.074,2.73,.244,2.12,0xe6dfcf)
    B(2.683,y+1.123,25,.094,.092,49.96,steel)
    if(y<5)B(3.023,4.024,44.725,.808,.226,6.746,0xe6dfcf)
    for(let i=0;i<5;i++)B(2.707,y+.254+i*.161,25,.027,.027,49.93,steel)
    for(let z=.17;z<50;z+=1.27)C(2.7,y+.548,z,.051,1.122,.051,steel)
    for(let z=1.61;z<49;z+=3.191){
      B(5.236,y+1.788,z,.127,2.913,3.142,0x7c9099,'darkglass')
      B(5.12,y+2.194,z,.12,.065,3.165,steel)
      B(5.12,y+1.808,z,.12,2.931,.055,steel)
    }
  }
  for(let z=2;z<41;z+=4.81){
    B(3.944,3.848,z,.343,.126,2.37,steel)
    B(3.944,3.77,z,.287,.049,2.33,0xfff1d8,'lamp')
  }
  for(let [x,z,txt] of [[-2.5,7.62,'MS.01   →'],[-1,14.12,'MS.02   ↑'],[-2.223,24.82,'MS.02   →']]){
    B(x,3.231,z,2.833,.574,.123,blue)
    L(x,3.231,z-.067,2.596,.473,txt,blue,white)
    for(let k of sides)C(x+k,7.676,z,.023,8.436,.023,steel,'metal')
  }
  // Gallery stair, closing notice and benches on The Street.
  for(let i=0;i<22;i++){
    const y=.179*i+.308,z=41.617+.298*i
    B(4.33,y-.091,z,1.63,.183,.307,0xd4d4ca)
    B(4.33,y+.007,z-.128,1.63,.014,.042,ink)
    if(i%2===0)for(const x of [3.568,5.049])C(x,y+.43,z,.053,.926,.053,steel,'metal')
  }
  for(const x of [3.568,5.049]){
    C(x,3.092,44.749,.083,7.67,.083,steel,'metal',0,1.03)
    B(x,1.507,41.577,.104,2.814,.103,steel,'metal')
  }
  for(let n=0;n<4;n++)B(4.32,.582+n*.31,41.59,1.451,.186,.076,0x8f9693,'metal')
  L(4.32,1.398,41.53,1.369,.239,'CLOSED',blue,white)
  L(-1.21,3.05,49.976,4.814,.413,'Mathematics  •  The Street',white,ink)
  for(let [x,z,r,l] of [[4.713,34.88,-H,3.79],[-1.22,49.38,0,6.894]]){
    T(x,0,z,r)
    for(let k=-2;k<=2;k++)B(0,.562,k*.123,l,.061,.109,ash,'wood')
    for(let k=-1;k<=1;k++)B(0,.84+k*.118,.274,l,.104,.069,ash,'wood')
    for(let k of [-.44,0,.44]){
      B(l*k,.343,0,.066,.399,.452,ink,'metal')
      B(l*k,.774,.312,.064,.482,.067,ink,'metal')
    }
    P()
  }
  // Enquiries, pigeonholes and refreshments.
  B(4,.73,22.5,1.69,1.147,5.68,oak,'wood')
  B(4,1.319,22.5,1.9,.102,5.81,ash,'wood')
  B(4,1.624,22.5,1.72,.591,5.7,0xd9cfaf)
  B(3.207,1.624,22.5,.269,.504,5.46,0xacbcc4,'darkglass')
  B(4,2.047,22.5,1.856,.297,5.817,0x482644)
  L(3.054,2.039,22.5,2.377,.252,'RECEPTION',0x482644,white,-H)
  B(4.853,1.54,8.4,.943,2.62,3.49,0x503524)
  for(let i=0;i<=13;i++)B(4.37,.3+.188*i,8.4,.091,.032,3.49,ash)
  for(let i=0;i<=8;i++)B(4.37,1.526,6.721+i*.418,.091,2.48,.034,ash)
  for(let i=0;i<31;i++)B(4.246,.365+floor(rand()*12)*.188,6.926+floor(rand()*8)*.418,.263,.015,.282,white,'plain',rand()*.34)
  for(let i=-1;i<=1;i++){
    const z=25.212+i*1.153
    B(-14.23,1.104,z,1.02,1.943,1.114,ink,'metal')
    L(-13.702,1.82,z,.95,.184,['CRISPS','COFFEE','WATER'][i+1],ink,white,H)
    B(-13.7,.493,z,.09,.213,.72,0x0c0c0c)
    for(let j=0;j<4;j++)for(let k=0;k<5;k++)B(-13.69,.779+j*.229,z+(k-2)*.177,.123,.18,.148,palette[floor(rand()*palette.length)])
  }
}
for(const w of wings)place(w)
cushion()
arcMeshes()
interactions()
blocks.push(...shell.map(b=>b.slice(0,4)),...counters)
Object.assign(maths,{
  theatres:wings,theatreSeating:wings.flatMap(w=>w.seats),
  w:55,d:54,blocks,lights,floor:floorAt,floorPlan,animate,
  zones:[...wings.map(w=>({...point(w,0,9.18),contains:p=>inside(w,p),name:w.name,sound:'quiet'})),
         {x:0,z:25,r:27,name:'The Street',sound:'quiet'}],
  draw(){
    foyer()
    for(let w of wings){T(w.x,0,w.z,w.yaw);wing(w);P()}
  }
})
})()
