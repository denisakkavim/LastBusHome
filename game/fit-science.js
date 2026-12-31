// The run of departments either side of Library Road. Use the plan for
// road junctions, then the Academic Square axes for the long parallel faces.
(() => {
'use strict'
const A=window.atlas,{p,inv,move,lot,path,tree}=A.fit
const {point:g,yaw}=A.academic,π=Math.PI,N=0,E=π/2,S=π,W=-π/2
const at=(u,v)=>inv(...g(u,v))
const plot=(name,u,v,w,d,face=N,index=0)=>
  Object.assign(move(name,...at(u,v),yaw+face,index),{w,d})
const annex=(name,u,v,w,d,h,face=N)=>lot('campus',name,...at(u,v),w,d,h,yaw+face)
// Connect by the exact vertex objects. Even sub-millimetre differences
// after a second conversion to map coordinates can leave a route isolated.
const link=(name,points,width=3.5,kind='path')=>A.roads.push({name,points,width,kind})
const way=(name,pairs,width)=>link(name,pairs.map(([u,v])=>g(u,v)),width)
const span=83
A.central.imcLink=[...g(-174,28),...g(-136,28)]
plot('Ramphal',-354,51,38,30,S)
plot('Physics',-298,1.5,68,25,S)
annex('Physics laboratories',-270,-33,44,22,14,W)
annex('Research wing',-236,-44,33,20,11,S)
plot('Sciences',-291,50,36,66,E)
plot('Engineering',-209,43.5,70,49,S)
annex('Engineering workshops',-210,-4,28,54,10,E)
plot('Humanities',-202,138,86,21,W)
annex('Humanities wing',-172.5,138,86,17,15,W)
annex('Humanities seminar rooms',-186.25,110,10.5,15,14,S)
annex('Humanities seminars',-186.25,164,10.5,15,14,N)
plot('Senate House',-266,236,50,16,W)
annex('Student services',-286,215,24,14,12,S)
annex('Senate offices',-304,202,18,12,11,S)
plot('Sports Centre',-109,272,56,43,W)
Object.assign(move('Warwick Business School',531,818,1.33),{w:55,d:28})
Object.assign(move('Warwick Business School',507,789,1.01,1),{w:38,d:15})
lot('campus','WBS teaching rooms',540,846,48,12,11,-.16)
// Three distinct volumes. The small projection contains the ground
// entrance, below the first-floor link over Library Road. The extension
// stands clear of the main stack so the service lane passes between them.
{
  const {inv,move,lot}=A.fit,turn=A.academic.yaw,site=(u,v)=>inv(...g(u,v))
  const lobby=move('Library',...site(-264,108),turn)
  Object.assign(lobby,{w:30,d:20,h:13.5})
  A.central.library=lobby
  A.central.bridge=[...g(-264,83),turn]
  lot('stacks','Library main block',...site(-261,128),66,20,21.8,turn)
  lot('archive','Modern Records Centre',...site(-259,158.5),66,17,13.5,turn+Math.PI)
}
// Social Sciences. Two broad courts and the narrower returns towards
// Arts. Keep the ground open under the upper corridor links.
{
  const main=plot('Social Sciences',-367,111,20,10)
  main.h=12.15
  main.social=1
  for(const [u,v,w,d] of [
    [-386,106,9,35],[-377,132,20,9],
    [-351,99,9,43],[-342,99,21,9],[-321,99,9,22],[-342,133,21,9],
    [-321,133,9,43],[-342,168,21,8],[-342,142,9,15],
    [-392,141,10,34],[-369,141,9,34]
  ]){
    const b=annex('',u+w/2,v+d/2,w,d,12.15)
    b.social=2
  }
  way('Social Sciences',[[-355,92],[-367,99]],3.5)
  way('Social Sciences',[[-355,92],[-354,111],[-354,124],[-354,162],[-354,183]],3.2)
  way('Social Sciences',[[-354,124],[-367,124]],2.5)
  way('Social Sciences',[[-303,137],[-307,127],[-332,127]],3)
  way('Social Sciences',[[-354,162],[-327,162]],2.8)
  way('Social Sciences',[[-373,189],[-374,183],[-374,153]],3)
  way('Social Sciences',[[-374,183],[-354,183],[-319,183],[-319,189]],3)
}
// University Road makes the turn by Humanities. Beyond the old Sports
// Centre the walk runs south past the Oculus, towards the Union.
link('University Road',[p(798,784),g(-152,192),g(-152,136),g(-152,span)],7,'street')
link('Library Road',[p(573,869),g(-386,span),g(-354,span),g(-330,span),g(-303,span),
  g(-264,span),g(-252,span),g(-220,span),g(-209,span),g(-152,span)],7,'street')
link('University Walk',[p(774,923),p(798,898),p(802,869),g(-155,248),g(-152,192)],5)
link('Sports Centre',[p(802,869),p(827,876)],4)
way('Sports Centre',[[-155,248],[-140,248],[-140,272]],4)
// The diagonal links at Scarman and Gibbet Hill meet the same points
// parent roads use. The second walk goes west into the Business School.
link('Ramphal',[p(532,742),g(-342,-42),g(-342,0),g(-340,23),g(-330,23),g(-330,span)],4)
link('Ramphal',[p(552,800),g(-342,0)])
way('Ramphal',[[-354,span],[-354,72]])
path('Warwick Business School',[[552,800],[544,808],[544,815]],4)
way('Science Concourse',[[-330,23],[-298,23],[-252,23],[-252,50],[-252,span]],4)
way('Engineering',[[-209,span],[-209,76]])
way('Manufacturing',[[-152,span],[-143,57],[-150,18],[-145,-38]],4)
way('Library Walk',[[-143,57],[-133,64]],4.5)
way('Library Road approach',[[-152,span],[-133,64]],4.5)
way('Library Walk',[[-264,span],[-264,89],[-264,94]],2.7)
way('Library Walk',[[-355,92],[-303,92],[-264,89],[-220,89]],2.6)
way('Social Sciences',[[-303,span],[-303,92],[-303,137],[-303,144],[-303,189]],4)
way('Social Sciences',[[-354,span],[-355,92]])
way('Archive Walk',[[-303,144],[-220,144]])
way('Humanities',[[-220,span],[-220,89],[-220,138],[-220,144],[-220,189]],5)
// Courts and the link past Senate House. Keep the old Arts green open.
path('Social Sciences',[[596,923],[627,923]],4)
link('Social Sciences',[p(627,923),g(-373,189),g(-319,189),g(-303,189),g(-259,189),g(-250,189),g(-220,189),g(-152,192)],4)
way('Modern Records Centre',[[-259,189],[-259,174]])
link('Senate House',[p(712,937),g(-283,236),g(-283,227)],4)
way('Senate House',[[-250,189],[-250,226],[-155,248]],4)
link('Senate House',[p(712,937),g(-283,269),g(-250,269),g(-250,226)],4)
way('Academic Walk',[[-152,136],[-112,130],[-84,111]],4)
// The University Road kerb already exists as part of the road mesh.
// Meet the oblique Social Sciences walk at the pavement, then cross
// squarely to Academic Walk. Keep west of the postbox at (-156.39,150.54).
const off=5.5
;(A.pavements??=[]).push({
  name:'University Road',width:1.2,kind:'path',
  join:[g(-220,189),g(-152,192)],
  points:[g(-152-off,192-3*off/68),g(-152-off,136),g(-152,136)],
  landing(W){
    // The trimmed street stops short of the path at this corner. Slope
    // down 78 mm over the missing flags, from kerb to footpath level.
    const [x,z]=g(-156.86,189.05),floor=W.surface
    W.feature(x,z,1.7,()=>G.box(x,-.004,z,2.72,.15,1.68,0xa7a099,'paving',yaw,.049))
    W.surface=(a,b)=>{
      if(Math.abs(a-x)<3&&Math.abs(b-z)<3){
        const [u,v]=A.academic.toLocal(a,b)
        if(u>=-158.22&&u<=-155.5&&v>=187&&v<=189.91)
          return Math.min(.12,Math.max(.035,.071-.049*(v-189.05)))
      }
      return floor(a,b)
    }
  }
})
for(const [u,v,h] of [
  [-387,103,10],[-339,51,7],[-320,75,9],[-282,75,9],[-241,75,8],
  [-323,96,8],[-300,113,9],[-293,175,7],[-239,177,10],[-232,207,11],
  [-218,208,8],[-194,201,10],[-201,238,8],[-182,214,9],[-237,258,10],
  [-142,203,9],[-126,212,8],[-99,228,10],[-151,257,8],[-143,289,9]
])tree(...at(u,v),h)
// Low brick courts with white reveals, a sheltered door and cantilevered
// links above the passages. Only the Library Road entrance opens.
{
  const prev=window.building,{push:T,pop:P,box:B,sign:L}=G
  const brick=0x914c38,lead=0x3d4248,trim=0xe6d8bd,glass=0x435462,oak=0x995e35
  const ranges=atlas.buildings.filter(b=>b.social)
  for(const [u,v] of [[-369,119],[-334,112]]){
    const seat=annex('',u,v,4.2,.68,.79)
    seat.social=3
  }
  function gallery(x,z,span,angle=0){
    T(x,0,z,angle)
    B(0,5.91,0,span,3.3,3.5,lead,'metal')
    B(0,7.71,0,span,.32,3.82,lead,'metal')
    B(0,4.55,0,span,.84,3.65,brick,'brick')
    B(0,6.09,0,span,2.16,3.58,0x64717b,'darkglass')
    for(let j=-2;j<=2;j++)B(j*span*.18,6.12,0,.102,2.28,3.67,trim,'metal')
    B(0,4.12,0,2.7,.04,.15,0xf6c998,'lamp')
    P()
  }
  window.building=function(b,lod){
    if(!b.social)return prev(b,lod)
    const {w,h,d,x,z,yaw:a}=b,main=b.social===1
    T(x,0,z,a)
    if(b.social===3){
      B(0,.43,0,w,.12,d,oak,'wood')
      B(0,.65,-.3,w,.31,.12,oak,'wood')
      for(const k of [-1,1])B(k*1.73,.2,0,.18,.4,.6,lead,'metal')
      P()
      return
    }
    B(0,h/2,0,w,h,d,brick,'brick')
    B(0,h+.11,0,w+.1,.31,d+.1,lead,'metal')
    if(lod===2){P();return}
    const rand=G.rand(b.seed)
    for(let i=0;i<4;i++){
      const length=i%2?d:w,depth=(i%2?w:d)/2,angle=i*Math.PI/2
      const c=Math.cos(a+angle),s=Math.sin(a+angle)
      T(0,0,0,angle)
      const count=Math.round(length/3.14),pitch=length/count
      for(let j=0;j<count;j++){
        const u=(j+.5)*pitch-length/2
        const X=x+u*c+(depth+.42)*s,Z=z+u*s-(depth+.42)*c
        if(ranges.some(o=>o!==b&&Math.abs((X-o.x)*Math.cos(a)+(Z-o.z)*Math.sin(a))<o.w/2&&Math.abs((Z-o.z)*Math.cos(a)-(X-o.x)*Math.sin(a))<o.d/2))continue
        for(let floor=0;floor<3;floor++){
          if(main&&i===0&&!floor&&Math.abs(u)<4)continue
          const y=2+3.86*floor,v=-depth,span=pitch*(floor?.69:.85)
          const pane=rand()>.25?glass:0x677780
          if(floor){
            B(u,y,v-.055,span,2.18,.16,pane,'sash')
          }else{
            B(u,y,v-.047,span,2.18,.114,trim,'metal')
            B(u,y,v-.095,span-.14,2.04,.052,pane,'glass')
            if(!lod)B(u+.137,y,v-.131,.061,2.05,.063,trim,'metal')
          }
          if(!lod)B(u,y-1.068,v-.11,span+.08,.103,.234,0x9d907d,'stone')
        }
      }
      P()
    }
    if(main){
      T(0,0,-d/2)
      B(0,1.62,-.125,8.11,3.24,.3,lead,'metal')
      B(0,1.57,-.259,7.92,2.91,.08,glass,'darkglass')
      for(const j of [-3,-1,0,1,3])B(j*1.26,1.57,-.318,.102,3.04,.09,trim,'metal')
      for(const k of [-1,1])B(.144*k,1.41,-.42,.058,.67,.07,trim,'metal')
      B(0,3.35,-.98,8.68,.261,2.26,lead,'metal')
      B(0,3.45,-2.02,7.1,.817,.27,0x4d3459,'metal')
      L(0,3.45,-2.17,6.76,.61,'Social Sciences',0x4d3459,0xfff8ed)
      B(0,3.19,-1.24,4.1,.073,.18,0xffdc94,'lamp')
      B(0,-.048,-3.17,9.31,.15,6.44,0xa99982,'paving')
      P()
    }else if(d===43){
      gallery(-7.5,-9.5,6)
      gallery(-7.5,16,6)
    }else if(d===22)gallery(0,17,12,Math.PI/2)
    else if(w===10&&d===34)gallery(11.5,12,13)
    P()
  }
}
// Business School. The staggered 3B wing gives the approach two eras:
// white masonry, the glazed entrance, and a metal lecture drum hanging
// above the apron. Nominal 3.15 m storeys per Associated Architects.
{
  const primary=A.buildings.find(b=>b.name==='Warwick Business School')
  const older=A.buildings.find(b=>b!==primary&&b.name==='Warwick Business School')
  const south=A.buildings.find(b=>b.name==='WBS teaching rooms')
  const {push:T,pop:P,box:B,sign:L,cyl:C}=G,prior=window.building
  const stone=0xd3ccbc,pale=0xe4dcca,iron=0x34404c,zinc=0x717b81,blue=0x095791,rust=0x9c4938
  const sides=[-1,1]
  function wall(w,h,count,lod,seed,wing){
    const rand=G.rand(seed),n=Math.round(w/3.48),span=w/n
    B(0,h/2,-.061,w,h,.17,stone,'stone')
    if(lod===2){
      for(let j=0;j<count;j++)B(0,1.627+j*3.15,-.18,w-.14,2.15,.18,0x384b59,'darkglass')
      return
    }
    for(let k=0;k<n;k++){
      const x=(k+.5)*span-w/2,red=wing&&k%4===1
      B(x,h/2,-.17,span-.11,h-.44,.124,iron,'metal')
      for(let j=0;j<count;j++){
        const y=1.6+j*3.15,shade=rand()
        B(x-.14,y,-.264,span-.62,2.637,.114,shade>.65?0x4a606c:0x354d5d,shade>.9?'lit':'darkglass')
        if(lod===0){
          B(x+.15,y,-.358,.062,2.693,.113,iron,'metal')
          B(x-.14,y+.621,-.356,span-.61,.059,.111,iron,'metal')
          if(shade>.48)B(x-.698,y+1.23-shade*.52,-.342,span*.39,shade,.031,0xb3ad9d,'cloth')
        }
      }
      B(x+span*.5-.215,h/2,-.286,.437,h-.25,red?.97:.63,red?rust:stone,red?'metal':'stone')
    }
    for(let j=0;j<=count;j++)B(0,.046+j*3.15,-.452,w,.24,.36,j===count?pale:0xaaa49b,'stone')
  }
  function drum(lod){
    const count=lod===2?10:26,r=6.51,step=π/count,w=2*r*Math.tan(step/2)
    T(11.15,4.54,.45,0)
    C(0,4.153,0,r*.99,8.19,r*.99,iron,'metal')
    for(let j=0;j<count;j++){
      const t=(j+.5)*step-π/2
      T(r*Math.sin(t),0,-r*Math.cos(t),t)
      B(0,4.221,0,w+.014,8.449,.09,j%3===0?0x62707b:0x6c7980,'metal')
      B(0,.21,-.066,w+.021,.322,.12,iron,'metal')
      B(0,8.408,-.066,w+.021,.16,.126,pale,'metal')
      if(!lod){
        B(w/2-.022,4.23,-.068,.035,8.294,.058,iron,'metal')
        for(const y of [2.195,4.332,6.463])B(0,y,-.062,w,.036,.04,0x435059,'metal')
      }
      P()
    }
    P()
  }
  function lobby(lod){
    B(0,6.52,-.174,9.8,13.04,.44,0x294557,'darkglass')
    B(0,3.308,-1.94,9.995,.278,4.032,iron,'metal')
    B(0,3.496,-3.897,10.209,.185,.322,stone,'stone')
    if(lod===2)return
    for(let i=-3;i<=3;i++)B(i*1.571,7.993,-.434,.13,9.417,.266,zinc,'metal')
    for(let j=0;j<4;j++)B(0,3.24+j*3.15,-.441,9.646,.134,.226,zinc,'metal')
    B(0,1.53,-.558,5.453,3.07,.28,iron,'metal')
    for(let s of sides){
      B(s*1.262,1.547,-.726,2.378,2.83,.113,0x426371,'glass')
      B(s*.146,1.395,-.847,.071,.802,.062,pale,'metal')
      B(s*4.674,1.625,-.808,.38,3.25,.39,stone,'stone')
    }
    for(let i=-2;i<=2;i++)B(i*1.728,3.123,-2.366,.882,.076,.226,0xffdeaf,'lamp')
    B(0,4.262,-.574,9.4,1.197,.297,iron,'metal')
    L(0,4.246,-.733,7.738,.82,'Main Entrance',iron,0xf5f5ec)
    B(-10.215,6.539,-.43,10.681,13.07,.912,stone,'stone')
    L(-10.215,5.78,-.896,10.42,2.538,'wbs',stone,blue)
    L(-10.215,4.165,-.896,7.121,.606,'Warwick Business School',stone,iron)
    // Continue the approach across the last strip of lawn, short of
    // the kerb. The path and drive beneath retain their own heights.
    B(0,-.039,-6.434,37.817,.15,13.18,0xb7b2a6,'paving')
    for(let s of sides)for(let i=1;i<6;i++)B(s*i*3.15,.043,-6.34,.047,.017,12.963,0x918876,'stone')
  }
  window.building=function(b,lod){
    if(b!==primary&&b!==older&&b!==south)return prior(b,lod)
    const {x,z,yaw,w,d,seed}=b,main=b===primary,count=main?4:b===south?5:4,h=count*3.15+.38
    T(x,0,z,yaw)
    B(0,h/2,0,w,h,d,main?stone:0xb9ad95,'stone')
    B(0,h+.187,0,w+.39,.379,d+.39,iron,'metal')
    B(-w*.097,h+.911,d*.029,w*.47,1.723,d*.39,zinc,'metal')
    for(let i=0;i<4;i++){
      const len=i%2?d:w,depth=i%2?w:d,theta=i*π/2
      T(Math.sin(theta)*depth/2,0,-Math.cos(theta)*depth/2,theta)
      if(main&&i===0){
        T(-21.39,0,0,0);wall(12.14,h,count,lod,seed,true);P()
        T(16.194,0,0,0);wall(22.434,h,count,lod,seed+1,true);P()
        lobby(lod);drum(lod)
      }else wall(len,h,count,lod,seed+5*i,b!==older)
      P()
    }
    P()
  }
}
})()
