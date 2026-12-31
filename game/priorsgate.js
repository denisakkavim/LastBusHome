// The shorter two approaches to the covered shops. October 2018.
// Register the two open footprints before world.js. parade-east.js fits
// their solids to the same edges when the collision grid is ready.
;(()=>{
'use strict'
const {PI,cos,sin}=Math,H=PI/2,sides=[-1,1]
const {push:T,pop:P,sign:L,box:B,cyl:C,ball:E}=G
const {buildings}=atlas
function plot(x,z,yaw){
  return buildings.find(b=>b.x===x&&b.z===z&&b.yaw===yaw&&b.d===14&&b.type==='shops'&&!b.name&&!b.venue)
}
const parade=plot(-55.1,-327.5,-H),warwick=plot(-34.5,-383,0)
if(!parade||!warwick)return
// No. 59 occupies 5.6 / 44.31 of the compressed Parade row. Its
// centre is unchanged from the single-frontage model. Width is shared
// with the Warwick entrance, not a measured dimension.
const ratio=parade.w/44.31,span=5.6*ratio,r=span/2,clear=r-.32
const centre=parade.z-parade.w*.5+19.6*ratio
const north={x0:warwick.x-r,x1:warwick.x+r,z0:warwick.z-7,z1:warwick.z+7}
const lower={x0:parade.x-7,x1:parade.x+7.15,z0:centre-r,z1:centre+r}
const walls=[]
for(const b of [parade,warwick]){
  const n=b===warwick,x0=n?warwick.x:centre,z0=n?warwick.z:parade.x
  const a=(n?b.x:b.z)-b.w/2,w=(n?b.x:b.z)+b.w/2
  b.solid=false
  // Two closed footprints joined by the thin front threshold stroke.
  const plan=[]
  for(const [u,v] of [[a,x0-r],[x0+r,w]]){
    const lo=z0-7,hi=z0+7
    plan.push([u,lo],[u,hi],[v,hi],[v,lo],[u,lo])
    const m=(u+v)/2
    walls.push(n?[m,z0,v-u,14]:[z0,m,14,v-u])
  }
  b.outline=n?plan:plan.map(([x,z])=>[z,x])
}
// 'inside' covers the canopy as well as the shop units. For the camera
// the lowest lintel is 3.64 m above the floor. No map transition here.
function inside(x,z,p=0){
  return x>=north.x0-p&&x<=north.x1+p&&z>=north.z0-1.18-p&&z<=north.z1+p||
         z>=lower.z0-p&&z<=lower.z1+p&&x>=lower.x0-1.18-p&&x<=lower.x1+p
}
function install(){
  for(const a of walls)world.addBlock(...a,0)
  for(const k of sides){
    world.addBlock(warwick.x+k*(clear+.16),warwick.z-.04,.32,14.08,0)
    world.addBlock(parade.x+.035,centre+k*(clear+.16),14.23,.32,0)
  }
  for(const d of [2.64,7.09,11.62]){
    world.lights.push([warwick.x,3.35,north.z0+d,.928],[lower.x0+d,3.35,centre,.887])
  }
  // The complete shopping centre covers both approaches in its own
  // surface pass. Standalone views of the two street facades need one.
  if(!atlas.priors){
    const floor=world.surface
    world.surface=(x,z)=>inside(x,z) ? .035 : floor(x,z)
  }
}
atlas.priorsGate={inside,install,north,lower,span,centre,clear}
const ink=0x202529,glass=0x40596a,slate=0x474851,steel=0x74797a,metal=0x303939,teal=0x244348,shadow=0x4b4140,
      plaster=0xe7e1d2,bone=0xd2c6ac,chalk=0xf7f1e4,gold=0xd8af6a,light=0xffe4a3,wood=0x975b3b,
      aubergine=0x562371,wine=0x7c2133,marine=0x1e4558,green=0x1c4c41,pink=0xb52f75
const brass=(x,y,z,w,h,d,c=gold,yaw=0,pitch=0,roll=0)=>B(x,y,z,w,h,d,c,'metal',yaw,pitch,roll)
const stone=(x,y,z,w,h,d,c=plaster)=>B(x,y,z,w,h,d,c,'stone')
const names={
  coffee:['STARBUCKS COFFEE',green,chalk],
  books:['WATERSTONES',metal,chalk],
  jewels:['fabulous',pink,chalk],
  salon:['REGIS',metal,chalk],
  costa:['COSTA',wine,chalk],
  cash:['NatWest',aubergine,chalk]
}
const prior=G.paradeTypeface
G.paradeTypeface=(name,bg,fg)=>{
  if(name==='WATERSTONES'||name==='COSTA'&&bg===wine)return 'bold 43px Georgia,serif'
  if(name==='fabulous'&&bg===pink)return 'italic 52px Georgia,serif'
  return prior?.(name,bg,fg)
}
function arch(y,z,w,h,count,lod){
  const n=lod?8:count
  for(let i=0;i<n;i++){
    const a=PI*i/n,b=a+PI/n
    const x=w*.5*cos(a),v=y+h*sin(a),X=w*.5*cos(b),V=y+h*sin(b)
    const th=Math.atan2(V-v,X-x),l=Math.hypot(X-x,V-v)
    G.tri([0,y,z],[X,V,z],[x,v,z],i%3===2?0x6a8a94:glass,'darkglass')
    brass((x+X)/2,(v+V)/2,z-.047,l+.037,.117,.176,plaster,0,0,th)
    if(!lod&&i)brass(x/2,(v+y)/2,z-.054,Math.hypot(x,v-y),.05,.074,steel,0,0,Math.atan2(v-y,x))
  }
}
function display(kind,x,s,series){
  T(x,0,0)
  if(kind==='books'){
    const covers=[marine,wine,0xc6853e,0x9c9848,plaster,0x864549,0x9b4f2f,green,0x395073]
    const arr=['STAFF PICKS','NEW FICTION','TRAVEL','LOCAL HISTORY']
    for(let j=0;j<2;j++){
      const level=.629+j*.508
      B(0,level,.291,s,.069,.491,wood,'wood')
      for(let k=0;k<6;k++){
        const ix=(series*2+k*4+j)%covers.length,h=.339+.022*(ix%4)
        const q=s*(k-2.5)*.154
        B(q,level+.055+h*.5,.282,s*.128,h,.069,covers[ix],'cloth',0,0,.023*((ix%3)-1))
        B(q,level+.055+h*.62,.244,s*.076,.036,.015,k%3?gold:chalk,'plain')
      }
    }
    B(0,1.882,.191,s*.602,.471,.045,plaster)
    L(0,1.884,.155,s*.564,.266,arr[series],plaster,ink)
    C(0,2.239,.218,.014,.335,.013,metal)
  }else if(kind==='coffee'||kind==='costa'){
    if(series===1){
      B(0,1.554,.089,s*.567,1.19,.045,wood,'wood')
      B(0,1.554,.057,s*.527,1.102,.031,metal)
      const lines=kind==='costa'?['COSTA','FLAT WHITE','ESPRESSO']:['HOT DRINKS','AMERICANO','CAPPUCCINO']
      for(let j=0;j<3;j++)L(0,1.879-j*.299,.027,s*.461,.202,lines[j],metal,j?chalk:gold)
    }else{
      for(const k of sides){
        const q=s*.239*k
        C(q,2.335,.26,.018,.637,.02,steel)
        G.cone(q,2.089,.262,.355,.301,.351,0x9b6e46,'metal')
        C(q,1.936,.262,.299,.032,.293,light,'lit')
        C(q,1.063,.273,.672,.059,.456,wood,'wood')
        C(q,.767,.287,.078,.545,.079,metal,'metal')
        C(q+.106,1.176,.281,.092,.162,.092,series===3?0xad3834:chalk)
        C(q+.106,1.258,.281,.105,.027,.105,metal)
        C(q+.106,1.147,.281,.095,.055,.095,kind==='coffee'?green:wine)
        E(q-.12,1.114,.264,.231,.034,.207,chalk)
        E(q-.12,1.158,.264,.171,.073,.139,0xbd7840)
        B(q-.203,1.049,.537,.396,1.151,.115,series===2?0x7c3d32:0x895141,'wood')
        B(q-.203,1.396,.467,.318,.331,.072,0xa96940,'wool')
        B(q-.203,.916,.297,.382,.099,.357,0xa96940,'wool')
        G.panel(q,1.833,.62,s*.461,1.199,0x453225,'lit')
        G.panel(q,1.908,.612,s*.277,.819,0x906448,'lit')
        G.panel(q,1.901,.605,s*.238,.773,0x5a4130,'lit')
        for(let j=0;j<3;j++)G.panel(q,1.73+j*.153,.584,s*(.113+j*.018),.024,0x9c7752,'lit')
      }
      if(series!==2)L(0,1.606,.076,s*.555,.289,kind==='costa'?'ESPRESSO':series===3?'TO GO':'CAFFÈ LATTE',names[kind][1],chalk)
    }
  }else if(kind==='jewels'){
    B(0,.994,.324,s*.875,.455,.478,0x392b34,'cloth')
    G.panel(0,1.659,.597,s*.929,1.485,0x653f4f,'lit')
    for(let k=-1;k<=1;k++){
      const xx=k*s*.235
      G.paradeVelvet(xx,1.235,.344,.469,.531,.272,k?chalk:0x422c3b,'cloth')
      E(xx,1.422,.212,.079,.089,.063,k?gold:chalk,'lit')
      for(const sign of sides)brass(xx+sign*.071,1.573,.209,.015,.318,.031,gold,0,0,-sign*.456)
    }
    L(0,2.071,.271,s*.437,.271,'SILVER',pink,chalk)
  }else if(kind==='cash'){
    B(0,1.24,.276,1.195,1.878,.443,steel,'metal')
    B(0,1.214,.034,.915,1.654,.057,metal)
    B(0,1.427,-.029,.651,.417,.045,0x658594,'lit')
    B(0,1.041,-.015,.556,.061,.176,steel,'metal')
    B(0,.737,-.01,.517,.057,.042,shadow)
    B(.362,1.134,.004,.152,.044,.06,0x358461,'lit')
    for(const k of [-1,0,1])brass(k*.046,1.081,-.053,.027,.019,.069,chalk)
    L(0,1.854,-.013,.598,.199,'CASH',metal,chalk)
  }else{
    for(const k of sides){
      const xx=k*s*.243
      E(xx,1.758,.593,s*.314,.944,.127,steel,'metal')
      E(xx,1.757,.559,s*.286,.877,.125,glass,'glass')
      B(xx,.976,.245,.648,.459,.144,metal,'cloth')
      B(xx,.831,.336,.642,.117,.342,metal,'cloth')
      C(xx,.49,.336,.385,.061,.354,steel,'metal')
      for(const sign of sides)B(xx+sign*s*.152,1.733,.524,.026,.477,.034,light,'lit')
      for(const sign of sides)brass(xx+sign*.285,.896,.36,.054,.046,.334,steel)
      C(xx,.674,.293,.109,.418,.109,steel)
    }
    L(0,1.877,.11,s*.34,.218,'SALON',metal,chalk)
  }
  P()
}
// Local -z faces the viewer. Cabinets occupy 64 cm of the neighbouring
// shop, with the shelves or counters recessed behind the mullions.
function shop(kind,w,lod,street=false,run=0){
  const [name,c,fg]=names[kind],n=street?4:2
  B(0,1.822,.738,w,3.741,.114,c,'wood')
  B(0,3.159,.304,w-.014,.887,.76,c,'wood')
  if(lod===2)return
  const header=run&&kind==='books'?'BOOKSELLERS':run&&kind==='coffee'?'ESPRESSO BAR':name
  const size=street?Math.min(w*.78,header.length*.397):Math.min(w*.797,header.length*.297)
  L(0,3.159,-.099,size,street?.61:.471,header,c,fg)
  brass(0,2.727,.01,w,.066,.128,gold)
  B(0,2.669,.013,w-.178,.025,.057,light,'lit')
  B(0,.241,.362,w,.419,.696,c,'wood')
  const bay=w/n
  for(let j=0;j<n;j++){
    const x=((j+.5)-n/2)*bay,entry=street?j===1:j===run
    B(x,1.492,entry?.297:.676,bay-.065,2.568,.064,glass,kind==='books'?'display':'darkglass')
    brass(x-bay*.5+.033,1.544,.342,.113,3.195,.711,c)
    if(lod)continue
    if(entry){
      B(x,1.382,.249,.078,2.522,.079,c,'wood')
      if(kind!=='books')for(const side of sides){
        const q=x+side*bay*.25
        G.panel(q,2.33,.24,bay*.453,.036,0xc7915a,'lit')
        G.panel(q,.713,.236,bay*.421,.413,kind==='coffee'||kind==='costa'?0x614331:0x43373a,'lit')
        if(side<0){
          const x=q+.137
          G.panel(x,1.648,.229,.298,.386,chalk)
          G.panel(x,1.753,.213,.236,.072,c)
          for(let k=0;k<3;k++)G.panel(x,1.665-k*.069,.211,.124+.034*k,.023,ink)
        }
      }
      brass(x,1.123,.231,bay-.125,.071,.065,c)
      for(let k of sides)brass(x+.162*k,1.177,.165,.048,.626,.079)
      brass(x,.118,.239,bay,.193,.523,metal)
      brass(x,2.366,.221,bay-.124,.078,.089,c)
      if(!street&&kind!=='cash'){
        const takeaway=kind==='coffee'||kind==='costa'
        const text=takeaway?'TAKEAWAY':kind==='books'?'BOOKS':'MON – SAT'
        L(x+.246*bay,1.833,.239,.801,.238,text,c,fg)
      }
    }else{
      display(kind,x,bay-.239,street?[0,0,1,3][j]:run+2)
      brass(x,.384,.057,bay-.06,.161,.134,c)
    }
  }
  brass(w/2-.064,1.551,.345,.121,3.214,.711,c)
  if(street&&!lod){
    // Projecting panels can be read along Warwick Street.
    const sign=kind==='coffee'?-1:1,xx=sign*(w/2-.544)
    brass(xx,3.327,-.735,.072,.061,1.454,metal)
    for(let i of sides)brass(xx,3.105,-.935+i*.233,.034,.402,.042,metal)
    if(kind==='coffee'){
      C(xx,2.887,-.939,.864,.175,.864,c,'metal',0,0,H)
      for(const k of sides){
        T(xx+k*.093,2.888,-.939,H*k)
        B(0,0,0,.286,.246,.017,fg)
        B(0,.145,0,.342,.039,.019,fg)
        B(0,-.194,0,.439,.046,.021,fg)
        B(-.191,.021,0,.084,.126,.021,fg)
        P()
      }
    }else{
      brass(xx,2.861,-.926,.132,.747,.849,c)
      for(const k of sides)L(xx+k*.077,2.856,-.931,.692,.375,'BOOKS',c,fg,H*k)
    }
  }
}
function passage(n,lod){
  const d=n?14:14.15,left=n?['books','books']:['jewels','salon'],right=n?['coffee','coffee']:['cash','costa']
  stone(0,3.946,d/2,span,.273,d,chalk)
  B(0,-.033,(d-1.18)/2,span,.136,d+1.18,0xcac1a8,'stone')
  if(!lod){
    for(let k=0;k<16;k++){
      const z=(k+.5)*d/16
      B(0,.035,z,span,.008,.022,0x847969,'stone')
      if(k%2===1)for(const sign of sides)B(sign*1.47,.037,z,.18,.008,.18,0x664a3f,'stone',PI*.25)
    }
    for(let i=-1;i<=1;i++)B(i*.912,.0365,d/2,.019,.008,d,0x988872,'stone')
  }
  // The door leaves are shown retracted against the wall.
  // The full clear width is available to the player at all times.
  for(const k of sides){
    stone(k*(r+.586),1.87,d/2,.105,3.799,d,bone)
    if(lod===2)continue
    stone(k*(r-.16),1.887,.162,.32,3.76,.474)
    // Close off the cabinet ends. The stone return occupies the
    // last pier, behind the adjoining shop's street fascia.
    if(!n){
      stone(k*(r+.061),1.84,-.046,.277,3.767,.132)
      stone(k*(r+.319),1.781,.156,.696,3.65,.252,shadow)
    }
    brass(k*(r-.158),1.85,.204,.191,3.638,.393,teal)
    for(let j=0;j<2;j++){
      const len=d/2
      T(k*(r-.224),0,(j+.5)*len,k<0?H:-H)
      shop((k<0?right:left)[j],len-.18,lod,false,j)
      P()
    }
    brass(k*(r-.139),1.864,d-.089,.268,3.705,.182,teal)
    if(!n)stone(k*(r+.136),1.84,d-.074,.35,3.71,.174,bone)
    if(lod)continue
    brass(k*(r-.235),1.817,.241,.168,3.556,.239,steel)
    B(k*(r-.234),1.857,.116,.116,3.27,.031,glass,'glass')
    brass(k*(r-.242),1.081,.072,.174,.107,.059,gold)
    brass(k*1.706,.036,(d-1.18)/2,.089,.015,d+1.18,shadow)
    for(let i=0;i<=4;i++)brass(k*(r-.156),1.846,.327+(d-.643)*i/4,.245,3.669,.143,teal)
    brass(k*1.627,3.738,d/2,.245,.088,d,teal)
    B(k*1.607,3.692,d/2,.086,.033,d,light,'lit')
  }
  if(lod===2)return
  for(let j=0;j<3;j++){
    const z=2.64+j*4.48
    B(0,3.737,z,2.15,.071,.257,teal,'metal')
    B(0,3.692,z,2.001,.033,.199,light,'lit')
  }
  B(0,3.998,-.492,span+.08,.577,1.35,teal,'metal')
  L(0,4.013,-1.178,span-.286,.395,n?'P R I O R S    G A T E':'R O Y A L   P R I O R S',teal,chalk)
  if(lod)return
  B(0,.043,.867,3.084,.018,1.491,shadow,'cloth')
  for(let i=-2;i<=2;i++)brass(0,.054,.867+i*.243,3.085,.008,.026,steel)
  brass(0,3.747,-1.161,span,.033,.073,gold)
  brass(0,4.291,-1.11,span,.065,.177,gold)
  for(const k of sides)brass(k*(r-.118),3.959,-.991,.112,.539,.296,plaster)
  if(!n){
    B(0,4.081,d+.112,span,.745,.192,teal,'metal')
    L(0,4.093,d+.224,span-.541,.417,'THE PARADE',teal,chalk,PI)
    for(const k of sides)brass(0,4.081+k*.319,d+.213,span-.05,.028,.033,gold)
  }
}
function lowerEntrance(lod){
  T(lower.x0,0,centre,-H)
  passage(false,lod)
  if(lod!==2){
    B(0,4.919,-.298,3.391,.76,.302,aubergine,'metal')
    L(0,4.919,-.471,2.185,.541,'NatWest',aubergine,chalk)
    for(const k of sides){
      stone(k*(r-.162),4.995,-.148,.274,2.667,.49)
      if(!lod){
        stone(k*(r-.162),3.812,-.178,.441,.218,.615)
        brass(k*(r-.173),2.123,-.155,.112,1.375,.091,gold)
      }
    }
  }
  P()
}
atlas.priorsGate.lowerEntrance=lowerEntrance
function warwickGate(lod){
  const W=warwick.w,h=11.016,side=W*.5-r
  T(0,0,-7)
  B(0,-.141,4.51,W,.232,19.042,0xb3ad9d,'paving')
  for(const k of sides){
    const x=k*(r+side/2),u=side/4
    stone(x+k*.331,1.924,7.543,side-.662,4.041,12.907,bone)
    stone(x,7.546,7.32,side,7.329,13.36)
    B(x,h+.532,7.364,side-.277,1.246,12.911,slate,'slate')
    stone(x,11.197,.012,side+.091,.302,.703,chalk)
    stone(x,11.414,.04,side+.11,.111,.808,bone)
    stone(x,10.878,.108,side+.052,.249,.437,bone)
    T(x,0,.076)
    shop(k>0?'books':'coffee',side-.23,lod,true)
    P()
    stone(x,3.827,.091,side,.323,.72,chalk)
    if(lod===2)continue
    for(let i=0;i<4;i++){
      const xx=x+(i-1.5)*u
      B(xx,6.938,.501,u-.36,5.671,.144,glass,'darkglass')
      B(xx,9.046,.441,u-.36,1.387,.067,glass,'glass')
      stone(xx,4.106,.119,u,.321,.74,bone)
      stone(xx,8.114,.238,u,.236,.49,chalk)
      stone(xx-u/2+.039,7.329,.29,.394,6.777,.652)
      if(!lod){
        brass(xx,7.061,.375,.094,5.494,.133,steel)
        brass(xx,6.652,.342,u-.348,.084,.141,steel)
        brass(xx,9.212,.332,.063,1.712,.151,steel)
        stone(xx,7.866,.129,u,.113,.548,bone)
        stone(xx-u/2+.039,10.383,.174,.606,.364,.76,chalk)
        stone(xx-u/2+.039,4.244,.159,.521,.311,.744,chalk)
        stone(xx,10.183,.247,u,.222,.562,bone)
        B(xx,5.663,.363,u-.541,.113,.112,0xf3d394,'lamp')
      }
    }
    for(const end of sides){
      const xx=x+(side/2-.098)*end
      stone(xx,5.519,.119,.452,11.061,.543,chalk)
      stone(xx,3.657,-.029,.558,.284,.709,bone)
      stone(xx,.379,.033,.484,.738,.696,shadow)
    }
  }
  passage(true,lod)
  B(0,7.271,7.421,span,6.872,13.164,0x34555d,'darkglass')
  stone(0,10.715,7.015,span,.267,13.89)
  if(lod!==2){
    arch(7.859,.271,span,2.372,16,lod)
    for(let i=0;i<=6;i++)brass(span*(i/6-.5),6.06,.245,.082,3.738,.143,steel)
    brass(0,7.911,.249,span,.121,.176,plaster)
    brass(0,6.645,.265,span,.085,.117,steel)
    B(0,5.349,.158,3.14,1.187,.115,teal,'metal')
    for(let k of sides){
      brass(0,5.347+.586*k,.092,3.16,.045,.058,gold)
      brass(1.562*k,5.347,.092,.042,1.163,.058,gold)
    }
    L(0,5.513,.084,2.794,.452,'ROYAL PRIORS',teal,gold)
    L(0,5.063,.084,2.457,.264,'SHOPPING CENTRE',teal,chalk)
    if(!lod)for(const k of sides)brass(k*1.561,4.913,-.461,.054,.055,2.014,steel,0,-.785)
  }
  P()
}
const old=window.building
window.building=(b,lod)=>{
  if(b!==warwick)return old(b,lod)
  T(b.x,0,b.z,0)
  warwickGate(lod)
  P()
}
})()
