// The drive north. Survey notes and intentional compression in CHESFORD.md.
// Keep registrations after the seeded world build, so the garages and trees
// already on players' saved journeys keep their positions.
;(()=>{
'use strict'
const {box:B,roof:R,cyl:C,ball:E,push:T,pop:P,panel:A,sign:S,shadow:shade}=G
const {cos,sin,PI,hypot,atan2}=Math,H=PI/2,sides=[-1,1]
const oak=0x372824,cream=0xffedce,white=0xf6f2dc,brick=0x974936,
  slate=0x63423b,iron=0x343d3d,glass=0x53717a,red=0x94202c,brass=0xd4ad60
const models=[],solids=[],plots=new Map(),standard=window.building
window.building=(b,lod)=>plots.has(b)?plots.get(b)(lod):standard(b,lod)

function local(o,u,v,yaw=0){
  return {x:o.x+u*cos(o.yaw)-v*sin(o.yaw),z:o.z+u*sin(o.yaw)+v*cos(o.yaw),yaw:o.yaw+yaw}
}
function solid(o,w,d){
  world.addBlock(o.x,o.z,w,d,o.yaw)
  solids.push({...o,w,d})
}
function feature(o,r,draw,lot,alreadyPlaced=false){
  const model=lod=>{T(o.x,0,o.z,o.yaw);draw(lod);P()}
  models.push(model)
  if(lot){
    plots.set(lot,model)
    if(alreadyPlaced)return // the original inn has its own world cell
    model.plot=lot
  }
  world.feature(o.x,o.z,r,model)
}
function wing(name,x,z,w,d,h,yaw,draw){
  const lot={name,x,z,w,d,h,yaw,seed:20181027+plots.size,type:'avon'}
  atlas.buildings.push(lot)
  solid(lot,w,d)
  feature(lot,hypot(w,d)/2+1,draw,lot)
  return lot
}
function marker(o,w,d,r,draw,kind='waymark'){
  if(!world.furniture(kind,o.x,o.z,w,d,o.yaw))return false
  feature(o,r,draw)
  return true
}
function lamp(o){
  if(marker(o,.21,.21,4,lod=>{
    B(0,.18,0,.24,.45,.24,iron,'metal')
    C(0,1.58,0,.1,2.93,.1,iron,'metal')
    C(0,3,0,.39,.38,.39,0xffe2ae,'lamp')
    C(0,3.25,0,.51,.125,.51,iron)
    if(!lod)G.cone(0,3.42,0,.52,.3,.52,iron,'metal')
  },'lamp'))world.lights.push([o.x,3,o.z,1.5])
}
function plant(x,z,h,seed,minimum=0){
  if(world.furniture('riverside',x,z,.45,.45))
    world.feature(x,z,h,lod=>worldArt.tree(x,z,h,seed,Math.max(minimum,lod)))
}

// The Avon crossing has a solid sandstone parapet. The pedestrian walk,
// kerbs, gullies and the road deck still come from streets.js.
const bridge=world.segments.find(s=>s.road.name==='Chesford Bridge')
bridge.road.ashlar=true
const lo=-bridge.l/2+bridge.b.trim,hi=bridge.l/2-bridge.a.trim,mid=(hi+lo)/2,span=hi-lo
for(const k of sides){
  const o=local(bridge,k*(bridge.w/2+2.22),mid)
  solid(o,.54,span)
  for(const e of sides)solid(local(o,0,e*(span/2-.44)),.86,.88)
  feature(o,span/2+1,lod=>{
    B(0,.52,0,.47,1.27,span,0x96755d,'stone')
    B(0,1.16,0,.555,.155,span,0xc4a687,'stone')
    B(0,.129,0,.548,.137,span,0x8a6754,'stone')
    if(lod<2){
      B(0,1.059,0,.51,.071,span,0x77523f,'stone')
      for(const e of sides){
        B(0,.78,e*(span/2-.44),.77,1.81,.83,0x96755d,'stone')
        B(0,1.665,e*(span/2-.44),.88,.18,.91,0xccb293,'stone')
      }
      if(lod===0){
        const pitch=(span-1.7)/33
        for(let j=1;j<33;j++)B(0,1.169,-span/2+.85+pitch*j,.558,.154,.024,0x77604f)
      }
    }
  })
}
for(const k of sides){
  const o=local(bridge,k*5.87,(k<0?hi-2:lo+2),k<0?PI:0)
  marker(o,.095,.095,3,lod=>{
    C(0,1.34,0,.095,2.53,.095,iron,'metal')
    B(0,2.48,-.06,1.42,.53,.06,white)
    if(lod<2){
      S(0,2.542,-.1,1.32,.325,'River Avon',0x205782,white)
      B(0,2.33,-.099,1.32,.1,.016,0x205782)
      for(let i=0;i<12;i++)B((i-5.5)*.09,2.33,-.114,.102,.023,.014,white,'plain',0,0,i%2?.31:-.31)
    }
  })
}

// A half-timbered hotel on the north bank. Cross gables sit in front of
// the ridge. Side rooms carry the silhouette from a diagonal approach.
function windowBay(x,y,w,h,colour,lod,warm=false){
  A(x,y,-.025,w+.14,h+.15,colour,'wood')
  A(x,y,-.038,w,h,warm?0xffcf83:glass,warm?'lit':'glass')
  if(!lod){
    B(x,y-h/2-.068,-.076,w+.23,.104,.21,0xc5b89e,'stone')
    for(const k of sides)A(x+k*w/6,y,-.052,.048,h,colour)
    A(x,y+h*.24,-.052,w,.049,colour)
  }
}
function ridge(x,y,z,w,d,rise,lod){
  R(x,y+rise/2,z,w,rise,d,slate,'slate')
  if(lod<2)B(x,y+rise,z,w,.17,.17,0x9a5c43,'stone')
}
function gable(x,y,z,w,d,rise,lod){
  T(x,y,z)
  R(0,rise/2,d/2,d,rise,w,cream,'stone',H)
  const length=hypot(w/2,rise),angle=atan2(rise,w/2)
  for(const k of sides){
    const roll=-k*angle
    B(k*w/4,rise/2+.04,d/2-.19,length+.32,.18,d+.3,slate,'slate',0,0,roll)
    B(k*w/4,rise/2,-.38,length+.38,.23,.145,oak,'wood',0,0,roll)
    if(lod<2){
      B(k*w/4,rise/2-.1,-.06,length-.12,.136,.12,oak,'wood',0,0,roll)
      B(k*w*.224,rise*.25,-.068,.13,rise*.51,.12,oak,'wood')
      B(k*w*.221,rise*.245,-.057,hypot(.40*rise,w*.39),.105,.096,oak,'wood',0,0,k*atan2(.4*rise,w*.39))
    }
  }
  B(0,rise*.48,-.075,.2,rise,.13,oak,'wood')
  B(0,0,-.102,w,.21,.22,oak,'wood')
  if(lod<2){
    B(0,rise*.38,-.079,w*.59,.136,.115,oak,'wood')
    A(0,rise*.52,-.15,.47,.49,iron,'rail')
  }
  P()
}
function stack(x,z,y,lod){
  B(x,y/2,z,1.05,y,1.51,brick,'brick')
  B(x,y,z,1.27,.24,1.76,0xa85d42,'brick')
  if(lod<2)for(const k of sides)C(x,y+.43,z+k*.36,.36,.67,.36,0xb67048,'stone')
}
function lodge(width,depth,height,bays,lod){
  B(0,height*.5-.16,0,width,height+.31,depth,cream,'stone')
  B(0,1.61,0,width+.055,3.51,depth+.055,brick,'brick')
  B(0,3.38,0,width+.26,.19,depth+.26,oak,'wood')
  ridge(0,height,0,width+.45,depth+.66,3.82,lod)
  const step=width/bays
  for(let i=0;i<bays;i++){
    const x=(i+.5)*step-width/2
    gable(x,height,-depth/2-.115,step-.22,depth*.46,3.21+(i%2)*.37,lod)
  }
  stack(width*.34,1,height+4.76,lod)
  if(lod>1)return
  for(let j=0;j<4;j++){
    const len=j%2?depth:width,n=j%2?3:bays
    T(0,0,0,j*H);T(0,0,-(j%2?width:depth)/2-.042)
    for(let i=0;i<n;i++){
      const x=(i+.5-n/2)*len/n
      B(x+len/n/2-.09,4.94,-.025,.18,3.21,.15,oak,'wood')
      if(j||i!==1||width!==17)windowBay(x,1.82,2.45,1.79,cream,lod,i===j%3)
      windowBay(x,5,2.11,1.62,oak,lod,(i+j)%4===2)
      if(!lod){
        for(const k of sides)B(x+k*1.28,4.87,-.036,.116,3.03,.103,oak,'wood')
        B(x,4,-.023,len/n,.15,.124,oak,'wood')
        B(x,5.98,-.026,len/n,.113,.128,oak,'wood')
      }
    }
    P();P()
  }
}
function portico(lod){
  T(0,0,-7.12)
  B(0,1.45,0,4.11,3.01,.25,oak,'wood')
  for(const k of sides){
    B(k*.92,1.44,-.157,1.71,2.76,.08,glass,'glass')
    B(k*4.2,1.55,-1.97,.43,3.21,.44,oak,'wood')
    B(k*4.2,.38,-1.97,.62,.88,.59,brick,'brick')
    if(!lod){
      C(k*2.42,2.29,-.19,.28,.51,.28,0xffcb76,'lamp')
      B(k*.13,1.24,-.246,.047,.69,.059,brass,'metal')
      B(k*3.74,2.7,-1.97,1.47,.19,.17,oak,'wood',0,0,k*.82)
    }
  }
  B(0,3.23,-1.1,9.6,.49,2.8,oak,'wood')
  B(0,3.69,-1.1,9.71,.62,2.94,0x624137,'slate',0,-.157)
  if(lod<2){
    S(0,3.257,-2.52,5.36,.407,'CHESFORD GRANGE',oak,cream)
    for(const k of sides)C(k*3,3.2,-2.541,.244,.085,.244,brass,'metal',0,H)
  }
  P()
}
const inn=atlas.buildings.find(b=>b.name==='The Waterline')
Object.assign(inn,{type:'avon',name:'Chesford Grange'})
feature(inn,13,lod=>{lodge(17,14,6.54,3,lod);portico(lod)},inn,true)
for(const k of sides)solid(local(inn,k*4.2,-9.09),.62,.59)
wing('Chesford Grange',-421,-1601,24,15,7.13,0,lod=>lodge(24,15,7.13,4,lod))
wing('Chesford Grange',-412,-1587,21,12,6.61,PI,lod=>lodge(21,12,6.61,3,lod))

// Two rows of two-storey bedrooms behind a contrasting reception.
function roomsBlock(lod){
  B(0,3.05,0,56,6.55,15,0x9b5741,'brick')
  B(0,.34,0,56.21,.75,15.19,0x774134,'brick')
  B(0,6.25,0,56.51,.26,15.37,cream,'stone')
  ridge(0,6.33,0,56.78,15.85,3.05,lod)
  for(const k of sides){
    stack(k*23,.31,10.32,lod)
    T(0,0,0,k===1?0:PI)
    for(let i=1;i<=13;i+=2){
      const x=(i-7)*4
      B(x,7.55,-5.5,2.38,1.67,2.51,cream,'stone')
      R(x,8.79,-5.35,3.11,.89,2.66,slate,'slate',H)
      A(x,7.63,-6.77,1.77,1.07,glass,'glass')
      if(!lod)A(x,7.63,-6.79,.08,1.07,cream)
    }
    if(lod<2){
      T(0,0,-7.51)
      B(0,3.31,0,56,.162,.22,0xca936f,'stone')
      for(let i=0;i<14;i++){
        const x=(i-6.5)*4
        for(let j=0;j<2;j++){
          if(k>0&&!j&&Math.abs(x)<4)continue
          windowBay(x,1.72+j*3,1.87,1.66,white,lod,(i*3+j*5)%8===1)
        }
      }
      P()
      T(28.005,0,0,H)
      for(let i=-1;i<=1;i++)for(let j=0;j<2;j++)
        windowBay(i*4.3,1.72+j*3,1.88,1.66,white,lod,i+j===1)
      B(0,7.22,-.021,6.43,.98,.09,red)
      S(0,7.22,-.086,5.26,.86,'RAMADA',red,white)
      P()
    }
    P()
  }
  T(0,0,-7.6)
  B(0,1.63,.005,6.81,3.31,.19,iron)
  for(const k of [-2,-1,1,2])A(Math.sign(k)*(Math.abs(k)-.5)*1.63,1.48,-.113,1.57,2.86,glass,'glass')
  B(0,3.31,-2,9.79,.63,4.65,cream,'stone')
  B(0,3.68,-2,10.03,.19,4.82,red)
  for(const k of sides){
    B(k*4.32,1.46,-3.65,.51,3.11,.57,brick,'brick')
    if(lod<2)B(k*2.66,2.96,-1.95,2.26,.07,.31,0xffdda6,'lamp')
  }
  if(lod<2)S(0,3.336,-4.344,4.55,.53,'RAMADA',cream,red)
  P()
}
const ramada=wing('Ramada Warwick',-402,-1476,56,15,6.33,H,roomsBlock)
for(const k of sides)solid(local(ramada,k*4.32,-11.25),.51,.57)
function drive(o,w,d){
  B(o.x,-.052,o.z,w,.085,d,0x706c63,'road',o.yaw)
}
feature(ramada,42,lod=>{
  drive({x:0,z:-14.2,yaw:0},55,13.42)
  if(lod<2){
    for(const k of sides)for(let i=0;i<=7;i++){
      B(k*(7.55+i*2.58),-.005,-10.1,.091,.021,4.95,white)
    }
    for(let i=-6;i<=6;i++)B(i*3.69,-.001,-18,1.67,.019,.084,white)
  }
})
feature({x:-379,z:-1511,yaw:0},24,lod=>{
  drive({x:0,z:0,yaw:0},19,5.7)
  drive({x:-6,z:7,yaw:0},6.48,19)
})
function logo(o,name,line,col,w=3.25){
  if(!marker(o,w,.39,4,lod=>{
    B(0,1.38,0,w,1.94,.362,col)
    B(0,.39,0,w,.99,.344,0x3d4140,'metal')
    if(lod<2){
      for(let i=0;i<2;i++){
        T(0,0,0,i*PI)
        S(0,1.73,-.19,w*.94,.5,name,col,white)
        S(0,1.05,-.19,w*.74,.336,line,col,white)
        B(0,1.38,-.194,w*.81,.023,.021,white)
        B(0,2.385,-.18,w,.094,.19,iron,'metal')
        B(0,2.327,-.226,w*.88,.038,.045,0xffe0af,'lamp')
        P()
      }
    }
    shade(0,0,0,w+1.2,1.5)
  },'forecourt sign'))return
  lamp(local(o,w*.5+.68,0))
}
logo({x:-373.1,z:-1507.23,yaw:PI-.58},'RAMADA','WARWICK',red)
logo({x:-380,z:-1582.6,yaw:PI-.64},'CHESFORD','GRANGE',0x293532)
for(const k of sides){
  lamp(local(ramada,k*7.38,-16.31))
  lamp(local(inn,k*6,-10.7))
}
for(const [x,z,h] of [[-431,-1625,17],[-437,-1618,15],[-438,-1602,19],
  [-428,-1594,13],[-416,-1578,10],[-400,-1580,11],[-389,-1571,12],[-351,-1567,15],
  [-347,-1569,11],[-326,-1541,15],[-354,-1532,14],[-378,-1524,12],[-411,-1509,18],
  [-386,-1440,12],[-398,-1441,9],[-402,-1441,16],[-378,-1462,15]])plant(x,z,h,-x*z)

// Brick hospital at Blackdown on the south side of Old Milverton Lane.
// The garden frontage looks north with a projecting glazed entrance.
const health=0x00864f,clay=0x863f30,zinc=0x716f6e
function hospital(lod){
  B(0,4.64,0,56,9.62,17,clay,'brick')
  B(0,9.4,0,56.47,.38,17.42,zinc,'metal')
  R(0,10.68,0,56.59,2.43,17.64,zinc,'metal')
  B(-9,11.2,0,8,1.83,5,0x90928d,'metal')
  B(-9,12.18,0,8.19,.19,5.21,zinc,'metal')
  for(const k of sides){
    B(k*21.5,5.12,-9,9.6,10.65,4.62,0xa1543b,'brick')
    B(k*21.5,10.47,-9,9.8,.33,4.94,zinc,'metal')
    R(k*21.5,11.45,-6,11.6,1.71,10.16,zinc,'metal',H)
  }
  T(0,0,-11.88)
  B(0,1.55,1.67,32.7,3.57,3.5,glass,'glass')
  B(0,3.4,1.63,33.11,.31,3.97,white,'metal')
  B(0,3.81,1.92,32.74,.147,3.86,0x73918e,'glass',0,-.207)
  B(0,.36,1.67,32.79,.77,3.59,clay,'brick')
  if(lod<2){
    for(let i=-10;i<=10;i++)B(i*1.61,1.92,-.143,.086,2.86,.108,white,'metal')
    B(0,2.46,-.168,32.76,.083,.092,white,'metal')
    B(0,1.51,-.14,4.32,3.13,.18,iron,'metal')
    for(const k of sides)A(k*.99,1.4,-.25,1.89,2.84,0x8eafb9,'glass')
  }
  B(0,3.47,-1.22,8.67,.86,2.74,health,'metal')
  if(lod<2){
    S(0,3.5,-2.62,6.91,.702,'Nuffield Health',health,white)
    for(const k of sides)B(k*2.21,3,-1.26,2.03,.08,.47,0xffdda2,'lamp')
  }
  P()
  if(lod>1)return
  for(let j=0;j<4;j++){
    T(0,0,0,j*H)
    if(j===0){
      for(const k of sides){
        T(k*21.5,0,-11.34)
        for(let f=0;f<3;f++)for(let i=-1;i<=1;i++)
          windowBay(i*2.89,1.92+f*3.21,1.79,1.64,white,lod,i+f===0)
        P()
      }
    }
    const n=j%2?5:j===0?10:16
    T(0,0,j%2?-28.03:-8.54)
    for(let f=j===0?1:0;f<3;f++)for(let i=0;i<n;i++){
      const x=(i+.5-n/2)*3.12
      A(x,1.83+f*3.02,-.015,1.98,1.77,white)
      const warm=(2*i+f*5+j*3)%7===1
      A(x,1.83+f*3.02,-.034,1.82,1.61,warm?0xffd289:glass,warm?'lit':'glass')
      if(!lod)A(x,1.83+f*3.02,-.053,.048,1.61,white)
    }
    P()
    if(j%2){
      B(0,7.68,-.04-28,12.9,2.39,.16,health)
      S(0,8.08,-28.15,11.1,1.17,'Nuffield Health',health,white)
      S(0,7,-28.15,10.17,.652,'WARWICKSHIRE HOSPITAL',health,white)
    }
    P()
  }
}
const clinic=wing('Warwickshire Hospital',-115,-773,56,17,9.61,0,hospital)
for(const k of sides)solid(local(clinic,k*21.5,-9.905),9.6,2.81)
solid(local(clinic,0,-10.23),32.82,3.46)
feature(clinic,51,lod=>{
  drive({x:0,z:-19.31,yaw:0},53,14.62)
  drive({x:11,z:-33.6,yaw:0},6.2,15)
  if(lod<2)for(let i=0;i<8;i++)for(let k of sides)
    B(k*(5.2+2.53*i),.001,-14.75,.094,.015,4.77,white)
})
logo({x:-90,z:-811.87,yaw:1.02},'Nuffield Health','WARWICKSHIRE',health,3.51)
for(let i=-2;i<=2;i++)lamp(local(clinic,i*12,-25.5))
for(const [x,z,h] of [[-80,-788,11],[-79,-770,13],[-87,-754,15],[-116,-755,13],
  [-126,-749,15],[-144,-755,11],[-152,-772,13],[-77,-797,7],[-143,-801,12],
  [-82,-751,11],[-158,-772,17],[-155,-759,15]])plant(x,z,h,-z*x)

// The verge entering Kenilworth and the town's twin towns.
const edge=world.segments.find(s=>s.road.name==='A452 • Leamington Road'&&s.a.z===-1844)
const welcome=local(edge,-7.51,12,PI-.22)
marker(welcome,3.74,1.42,4,lod=>{
  const ink=0x242626,green=0x173b2d
  B(0,.28,0,3.65,.71,1.42,0xa4593e,'brick')
  B(0,.652,0,3.76,.16,1.49,0x473e3c,'brick')
  B(0,.72,0,3.47,.083,1.16,0x44341e)
  for(const k of sides)C(k*1.32,2,.41,.106,2.8,.106,green,'metal')
  B(0,2.435,.29,3.34,1.918,.124,ink,'metal')
  B(0,2.435,.212,3.22,1.803,.04,white)
  if(lod<2){
    S(0,2.86,.178,3.069,.47,'KENILWORTH',white,ink)
    S(0,2.45,.178,2.12,.275,'TWINNED WITH',white,ink)
    S(0,2.113,.178,2.51,.328,'BOURG-LA-REINE',white,ink)
    S(0,1.791,.178,1.65,.281,'EPPSTEIN',white,ink)
    B(0,3.248,.174,.27,.236,.085,red)
    B(0,3.248,.12,.22,.036,.05,brass,'metal',0,0,.59)
    for(let i=-6;i<=6;i++){
      const x=i*.255,z=.09*sin(i*5),h=.818+.037*cos(1.4*i)
      E(x,h,z,.59,.369,.833,0x4a6629,'leaf')
      if(!lod)for(let k of sides)
        E(x+k*.073,h+.117,z+k*.25,.162,.17,.192,(i+k)%3===0?0xdfbf54:0xa3381f,'leaf')
    }
  }
  shade(0,.01,0,4.4,2.2)
},'town sign')
for(const [x,z,h] of [[-631,-1893,16],[-634,-1915,15],[-621,-1903,14],
  [-618,-1897,11],[-642,-1899,9],[-637,-1877,15],[-646,-1865,13],
  [-569,-1893,13],[-573,-1871,18],[-561,-1869,10]])plant(x,z,h,x*z)

// Exits in clockwise order from north. Name each destination once, then
// rotate the three exit panels for the actual arm the player is driving on.
const exits={
  'Blackdown':['Kenilworth','Cubbington','Leamington','Old Milverton'],
  'Thickthorn':['Kenilworth','Coventry','Leamington','Warwick'],
  'Stoneleigh':['Coventry','Stoneleigh','Warwick','University'],
  'Gibbet Hill':['Coventry','Stoneleigh','Kenilworth','University']
}
const routes={
  'Blackdown':['A452','','A452',''],
  'Thickthorn':['A452','A46','A452','A46'],
  'Stoneleigh':['A46','','A46',''],
  'Gibbet Hill':['A429','','A429','']
}
function board(s,forward,round){
  const name=round.name.replace(' roundabout','')
  if(!exits[name])return
  // Junctions are turned at Gibbet Hill. A429 and its local continuation
  // are north/south even where individual lane vectors suggest otherwise.
  const arm=s.road.name==='Stoneleigh Road'? (forward?3:1):
    s.road.name==='Gibbet Hill Road'?3:s.road.name==='Old Milverton Lane'?3:
    s.road.name==='Bericote Road'?1:
    name==='Thickthorn'&&s.road.kind==='motorway'?(forward?3:1):forward?2:0
  return [1,2,3].map(turn=>{
    const i=(arm+turn)%4
    return {place:exits[name][i],number:routes[name][i]}
  })
}
function directions(s,forward,round,lod){
  const labels=board(s,forward,round)
  if(!labels)return false
  const green=0x086046,amber=0xffd050
  T(.454,2.725,0)
  B(0,0,0,4.01,2.29,.114,0x555d61,'metal')
  if(!lod)for(let k of sides)B(0,k*.585,.081,3.9,.08,.069,0x858e91,'metal')
  B(0,0,-.065,3.95,2.234,.025,white)
  B(0,0,-.086,3.84,2.125,.021,green)
  if(lod<2){
    const y=-.362
    C(0,y,-.126,.666,.04,.666,white,'plain',0,H)
    C(0,y,-.151,.46,.036,.46,green,'plain',0,H)
    for(let i=0;i<4;i++){
      const a=i*H,d=i===2?.518:.446,c=cos(a),s=sin(a)
      A(d*s,y+d*c,-.143,.097,i===2?.487:.391,white,'plain',0,0,-a)
      if(i!==2)for(const k of sides)
        A(.563*s+k*.055*c,y+.563*c-k*.055*s,-.148,.068,.208,white,'plain',0,0,-a+k*.68)
    }
    for(let i=0;i<3;i++){
      const x=(1-i)*1.254,w=i===1?2.39:1.187,h=i===1?.347:.277,z=i===1?.774:.019
      const {place,number}=labels[i]
      S(x,z,-.118,w,h,place,green,white)
      if(number)S(x,z-h*.916,-.118,i===1?1.12:.77,h*.88,number,green,amber)
    }
  }
  P()
  return true
}
// The old concrete crossing at Glasshouse Wood. Its deck was taken out
// in April 2020. This scenery sits above the drive, outside the path graph.
const bypass='A46 • Kenilworth Bypass'
const cutting=world.segments.find(s=>s.road.name===bypass&&s.a.x===-292)
const crossing=local(cutting,0,58)
const concrete=0xaca496,steel=0x65695e,stain=0x7e7267
function apron(lod){
  const run=30,rise=6.72,dx=17.7+run/2,d=hypot(run,rise),slope=atan2(rise,run)
  B(17.52,2.77,0,1.74,6.03,4.83,stain,'stone')
  B(17.52,5.7,0,2.16,.48,5.2,concrete,'stone')
  B(17.52,6.1,0,1.31,.48,4.38,steel,'metal')
  B(dx,3.18,0,d,.48,4.06,0x948571,'paving',0,0,-slope)
  for(let k of sides){
    const z=k*2.02
    G.tri([17.7,6.71,z],[17.7,-.29,z],[47.7,-.29,z],stain,'stone')
    B(dx,3.32,z,d,.48,.31,concrete,'stone',0,0,-slope)
    if(lod<2){
      for(let j=0;j<7;j++)B(18.1+j*4.42,7.07-j*.989,z,.095,1.21,.095,steel,'metal')
      B(dx,4.47,z,d,.099,.104,steel,'metal',0,0,-slope)
      B(dx,3.92,z,d,.069,.083,steel,'metal',0,0,-slope)
      B(17.46,3.1,z*1.18,2.15,5.16,.19,concrete,'stone')
    }
  }
}
feature(crossing,49,lod=>{
  B(0,6.24,0,35.4,.65,2.16,concrete,'stone')
  B(0,6.58,0,35.4,.29,2.76,concrete,'stone')
  B(0,6.74,0,35.38,.05,2.45,0x756e67,'paving')
  B(0,5.89,0,34.1,.23,2.44,stain,'stone')
  for(let k of sides){
    B(0,7.894,k*1.26,35.53,.102,.083,steel,'metal')
    B(0,6.824,k*1.26,35.45,.19,.19,concrete,'stone')
    if(lod<2){
      B(0,6.44,k*1.382,35.38,.074,.062,stain,'stone')
      B(0,7.028,k*1.26,35.42,.071,.059,steel,'metal')
      if(!lod)B(0,7.431,k*1.26,35.4,.88,.033,0x7b7b70,'rail')
      for(let i=-8;i<=8;i++){
        B(i*2.16,7.41,k*1.26,.105,1.04,.115,steel,'metal')
        B(i*2.16,6.865,k*1.26,.194,.158,.203,stain,'metal')
      }
    }
    T(0,0,0,k<0?PI:0);apron(lod);P()
  }
})
for(let k of sides){
  solid(local(crossing,k*17.52,0),1.77,4.94)
  solid(local(crossing,k*33,0),29.51,4.21)
  // Detached trunks, then layered banks of bramble. Leave open ground
  // between the clumps and a wide sight line beneath the beam.
  for(const [x,z,h] of [[26,-18,18],[18,-13,16],[24,-6,13],[36,-9,19],
    [41,-17,17],[24,8,16],[29,15,19],[35,10,14],[44,6,16],
    [24,31,14],[27,-38,15],[39,-32,17],[43,24,16],[58,4,19]]){
    const p=local(crossing,k*x,k*z)
    plant(p.x,p.z,h,7205+x*71+k*z*17,1)
  }
  const o=local(crossing,k*19,0,k<0?PI:0)
  feature(o,43,lod=>{
    for(const side of sides)for(let j=0;j<10;j++){
      const v=side*(5+j*3.82),u=2.4*sin(j*7+side),h=1.2+.93*cos(j*3.1)
      // Crossed sprays break the edge of the woodland without a row
      // of spherical mounds beside the road.
      for(let i=0;i<(lod===2?2:6);i++){
        const a=i*2.4+j,b=(i%3)-1,y=.75+b*.41+h*.36
        const x=u+b*1.67,z=v+.97*sin(a),r=4.7+b*.87
        G.tri([x-cos(a)*r,-.48,z-sin(a)*r],[x+cos(a)*r,-.48,z+sin(a)*r],
          [x+.8,3*y+1,z+.9],[0x474828,0x626029,0x84622c][1+b],'leaf')
      }
    }
  })
}

// Add steel uprights, flanges and studs to the already cut carriageway.
// Inputs are the exact side and centre spans from streets.js, in its frame.
// A safety island always faces the driver joining the road on the left.
const steelRim=0xc3c7bd,steelPost=0x727a78
const terminal=n=>n.edges.length===1||n.edges.some(e=>e.road.kind!=='motorway'&&e.road.kind!=='path')
function island(at,yaw,lod,lead){
  T(0,0,at,yaw)
  B(0,.356,.19,.784,.712,.38,0x858e8d,'metal')
  C(0,.091,.352,.88,.167,.77,0xb6b1a0,'stone')
  B(0,.385,.132,.655,.77,.208,0x292c2d)
  B(0,.696,.116,.482,.971,.209,0x242a2e)
  B(0,.724,-.001,.414,.851,.061,0xf5bd24)
  B(0,.494,-.041,.299,.217,.032,0xffcc4d,'lamp')
  C(0,1.19,.02,.725,.159,.725,0xeae7d9,'plain',0,H)
  C(0,1.19,-.036,.662,.077,.662,0x115bae,'plain',0,H)
  A(-.038,1.228,-.087,.421,.092,white,'plain',0,0,-.79)
  G.tri([.179,1.011,-.09],[.164,1.263,-.09],[-.071,1.03,-.09],white)
  if(!lod){
    B(0,.306,-.014,.632,.083,.107,iron)
    for(const k of sides){
      A(k*.266,.496,-.017,.057,.21,white)
      C(k*.237,.657,-.029,.037,.038,.037,steelRim,'metal',0,H)
    }
  }
  // Taper the painted refuge without painting across another carriageway.
  if(lead>1){
    for(const k of sides){
      B(k*.428,.02,-lead/2,.091,.008,hypot(lead,.643),white,'plain',-k*atan2(.643,lead))
      for(let i=0;i<3;i++){
        const w=.614-i*.147
        B(k*w*.5,.038,-lead*(.165+i*.213),.119,.009,w*1.16,white,'plain',-k*1.029)
      }
    }
  }
  P()
}
function endPost(x,v){
  B(x,.381,v,.217,.856,.203,steelPost,'metal')
  B(x,.65,v,.29,.486,.253,0x252b2e)
  for(const k of sides)B(x,.659,v+k*.139,.218,.332,.04,0xefb332,'lamp')
}
function finish(s,k,lod,outer,centre){
  if(lod>1)return
  const x=k*(s.w*.5+.31),length=outer.hi-outer.lo
  const entrance=terminal(s.a),exit=terminal(s.b)
  if(length>.49){
    const n=Math.ceil(length/(lod?5.2:3.72)),step=length/n
    for(let i=0;i<n;i++){
      const v=outer.lo+(i+.5)*step
      B(x+k*.078,.296,v,.114,.89,.135,steelPost,'metal')
      if(!lod&&i%3===0){
        B(x-k*.102,.837,v,.082,.263,.17,iron)
        B(x-k*.132,.854,v-k*.086,.076,.139,.027,0xd24c24,'lamp')
        B(x-k*.132,.854,v+k*.086,.076,.139,.027,white,'lamp')
      }
    }
    if(entrance)endPost(x,outer.hi-.148)
    if(exit)endPost(x,outer.lo+.148)
  }
  // Median sides share a top surface. Divide the cap to follow the same
  // terrain interpolation as the existing road and restrain overdraw.
  if(k>0)return
  const opposite=worldArt.railSpan(s,1,.33)
  const lo=Math.max(centre.lo,opposite.lo),hi=Math.min(centre.hi,opposite.hi),span=hi-lo
  if(span<.65)return
  const split=s.z-s.l/2< -670&&s.z+s.l/2> -3830
  const n=Math.ceil(span/(split?8:17)),pitch=span/n
  for(let j=0;j<n;j++){
    const v=lo+(j+.5)*pitch
    B(0,.683,v,.804,.116,pitch+.004,steelRim,'metal')
    for(const side of sides){
      const u=side*.57
      B(u,.015,v,.096,.012,pitch+.009,white)
      if(!lod){
        B(side*.547,.052,v,.092,.06,.126,0xecac20,'lamp')
        if(!split||j%2===0){
          B(side*.385,.619,v,.078,.242,.131,iron)
          B(side*.425,.637,v-side*.039,.033,.137,.117,0xf4b438,'lamp')
        }
      }
    }
  }
  if(entrance)island(hi,PI,lod,Math.min(4.02,s.l/2-hi-4.21))
  if(exit)island(lo,0,lod,Math.min(4.02,s.l/2+lo-4.21))
}
worldArt.coatSteel=finish
window.avon={plots,models,solids,directions,board,crossing}
// The suburban return via Cannon Park. Keep the service yards and the
// existing rows intact. All visual variation is a function of the plot.
const suburb=[]
const midlands=[0x964c34,0x98543d,0x9f6043,0x704438,0x984427]
function clearPlot(p,w,d){
  if(!world.furniture('frontage',p.x,p.z,w,d,p.yaw,true))return false
  const c=cos(p.yaw),s=sin(p.yaw)
  for(const group of [world.trees,world.parked,world.fittings])for(const q of group){
    const dx=q.x-p.x,dz=q.z-p.z
    if(Math.abs(dx*c+dz*s)<w*.5+.6&&Math.abs(dz*c-dx*s)<d*.5+.6)return false
  }
  for(const k of sides)for(let j=-3;j<=3;j++){
    const a=local(p,k*w*.5,d*j/6),b=local(p,w*j/6,k*d*.5)
    if(world.blocked(a.x,a.z,.48)||world.blocked(b.x,b.z,.48))return false
  }
  return true
}
function neighbourhood(n,lod){
  const colour=midlands[n%5],door=[0x245442,0x82402b,0x384864,0x8b3332,0x494342][n%5]
  const tile=n%3?0x643e32:0x554843
  B(0,2.72,0,14.4,5.85,9.6,colour,'brick')
  if(n%4!==1)B(0,4.21,0,14.46,2.72,9.66,n%2?0xe5d5bc:0xbfa88a,'stone')
  B(0,5.59,0,14.76,.19,9.95,iron,'wood')
  R(0,6.863,0,14.89,2.55,10.18,tile,'slate')
  B(.02,7.04,.26,.95,3.6,1.17,colour,'brick')
  B(.02,8.85,.26,1.16,.18,1.31,0x9b8568,'stone')
  if(lod>1)return
  for(const k of sides){
    C(k*.238,9.14,.275,.28,.55,.28,0xad6847,'stone')
    const x=k*4.82
    T(0,0,-4.84)
    B(x,1.38,-.34,3.4,3.02,.87,colour,'brick')
    B(x,2.87,-.42,3.79,.21,1.23,iron,'wood')
    B(x,3.078,-.39,3.72,.155,1.22,tile,'slate',0,-.35)
    T(x,0,-.784);windowBay(0,1.62,2.89,1.41,white,lod,(n+k+2)%3!==0);P()
    windowBay(x,4.24,2.56,1.48,white,lod,(n-k)%3===0)
    windowBay(k*1.81,4.31,1.41,1.16,white,lod,(n+2*k)%3===0)
    B(k*1.56,1.157,-.042,1.46,2.42,.116,white,'wood')
    B(k*1.56,1.125,-.142,1.27,2.22,.123,door,'wood')
    A(k*1.56,1.76,-.216,.85,.544,0xffc489,(n+k)%3===0?'lit':'glass')
    B(k*1.56,2.44,-.557,1.97,.183,1.36,0x545354,'stone')
    B(k*1.56,.021,-.696,1.68,.14,1.39,0x968c7e,'paving')
    if(!lod){
      B(k*1.56,.919,-.235,.47,.104,.067,brass,'metal')
      B(k*1.56,1.356,-.224,1.095,.061,.043,cream,'wood')
      B(k*6.963,2.72,-.15,.097,5.58,.105,iron,'metal')
      for(const a of sides)A(x+a*1.18,1.62,-.847,.413,1.398,0xbda789,'cloth')
      B(k*1.56,2.32,-.73,.259,.062,.152,0xffdc97,'lamp')
    }
    P()
    T(0,0,4.822,PI)
    for(const j of [0,1])windowBay(x,1.62+j*2.62,2.25,1.39,white,1,n%3===j)
    P()
    T(k*7.24,0,0,k*H)
    windowBay(.4,3.12,1.2,1.64,cream,1,(n+k)%4===1)
    P()
  }
}
function paired(o,index){
  if(!clearPlot(o,14.9,11.39))return false
  const b=wing('',o.x,o.z,14.4,9.6,5.66,o.yaw,lod=>neighbourhood(index,lod))
  suburb.push(b)
  for(const k of sides){
    solid(local(o,k*4.82,-5.227),3.4,.86)
    const path=local(o,k*1.56,-8.58)
    feature(path,4,lod=>{
      if(lod<2)B(0,-.052,0,1.47,.094,7.28,0xa18e80,'paving')
    })
    const h=local(o,k*4.85,-11.48)
    marker(h,4.3,.54,4,lod=>{
      B(0,.255,0,4.3,.644,.49,midlands[index%5],'brick')
      B(0,.595,0,4.39,.107,.55,0xb5a997,'stone')
      if(lod>1)return
      for(const t of sides){
        B(t*1.99,.467,0,.392,1.04,.551,brick,'brick')
        B(t*1.99,1.037,0,.45,.102,.61,0xd1b999,'stone')
      }
      if((index+k)%3!==0){
        B(0,.83,.3,3.73,.62,.84,0x49562a,'leaf')
        if(!lod)for(let j=0;j<6;j++)E((j-2.5)*.57,1.055,.23,.87,.57,.87,j%2?0x506133:0x49552f,'leaf')
      }
    },'front garden')
  }
  if(index%3!==0){
    const p=local(o,6.01,-6.69)
    marker(p,.62,.69,1.7,lod=>{
      if(lod>1)return
      B(0,.513,0,.608,.95,.664,0x29413c)
      B(0,.998,0,.66,.083,.699,index%2?0x306955:0x365980)
      for(const k of sides)C(k*.257,.12,.258,.194,.089,.194,iron,'plain',0,0,H)
    },'wheelie bin')
  }
  return true
}
function crate(n,w,d,bg,fg,lod){
  const base=n==='HOMEBASE',dark=0x34453f
  B(0,3.941,0,w,8.18,d,0x99958b,'metal')
  B(0,.72,0,w+.14,1.61,d+.15,0x8f5035,'brick')
  B(0,8.123,0,w+.45,.28,d+.47,dark,'metal')
  const pitch=base?16.61:12.32
  for(const k of sides){
    T(0,0,0,k===1?0:PI)
    B(0,6.68,-d/2-.065,w+.07,2.29,.37,bg,'metal')
    if(lod<2){
      B(0,6.95,-d/2-.36,pitch+1.77,2.43,.28,bg,'metal')
      S(0,6.93,-d/2-.529,pitch,2.16,n,bg,fg)
      for(let j=0;j<4;j++){
        const x=(j-1.5)*pitch*.236
        B(x,8.468,-d/2-.777,1.13,.194,.393,dark)
        B(x,8.346,-d/2-.777,1.069,.063,.36,0xffefbf,'lamp')
      }
    }
    P()
  }
  T(w/2+.06,0,0,H)
  B(0,6.332,-.043,d,.611,.376,bg)
  if(lod<2){
    B(0,5.799,-.307,pitch+1.48,2.764,.286,bg,'metal')
    S(0,5.813,-.468,pitch,2.28,n,bg,white)
    B(0,7.227,-.44,pitch+1.59,.142,.523,0xffe2ad,'lamp')
    if(!lod)for(let i=0;i<d-1;i++)B(i-d/2+.83,2.932,-.055,.132,3.897,.137,0x9fa29e,'metal')
  }
  P()
  T(0,0,-d/2)
  B(0,2.52,-.42,16.65,5.21,1.29,dark,'metal')
  for(let j=0;j<10;j++){
    const x=(j-4.5)*1.59
    A(x,2.22,-1.087,1.51,4.29,j%3?0xd4c395:0x81968e,j%3?'lit':'glass')
    if(lod<2)B(x,2.82,-1.129,1.59,.083,.111,dark)
  }
  B(0,4.71,-1.91,17.79,.54,3.98,base?0xd57028:bg,'metal')
  if(lod<2){
    for(let i=1;i<w/2-1;i+=2.38)for(const k of sides){
      if(i<8.5)continue
      B(k*i,3.48,-.108,.123,4.06,.178,0x737970,'metal')
    }
    for(const k of sides){
      B(k*7.79,2.247,-3.26,.18,4.55,.176,dark,'metal')
      B(k*3.69,4.4,-2.38,5.36,.078,.232,0xffe7b1,'lamp')
      S(k*2.03,3.347,-1.167,3.61,.688,k===1?'ENTRANCE':'EXIT',bg,white)
    }
  }
  P()
}
function shop(name,x,z,width,depth,col,word){
  const o=wing(name,x,z,width,depth,8,PI,lod=>crate(name,width,depth,col,word,lod))
  suburb.push(o)
  world.lights.push([x-width/2-1.6,7.3,z,3.78])
  solid(local(o,0,-depth/2-.555),16.65,1.11)
  for(const k of sides)solid(local(o,k*7.79,-depth/2-3.26),.18,.176)
  const p=local(o,0,-depth/2-13)
  feature(p,width/2+11,lod=>{
    B(0,-.056,0,width-.15,.096,26,0x5a605f,'road')
    if(lod>1)return
    for(let i=5;i<width/2-1;i+=2.77)for(const k of sides){
      B(k*i,.005,-6.22,.097,.011,5.21,white)
      if(i>9.71)B(k*i,.005,3.93,.097,.011,5.21,white)
    }
    for(let i=-9;i<=9;i++)B(0,.008,i*.974,3.07,.012,.373,0xefe0b4)
  })
  for(const k of sides)lamp(local(p,k*(width/2-1.1),-3.87))
  world.lights.push([p.x,4.8,p.z-8.61,2.4])
}
// Both warehouse frontages are compressed into the vacant north-east
// corner, preserving the south-facing shops and clear station approach.
shop('pets at home',74,-5402,35,28,0x297640,white)
shop('HOMEBASE',123,-5410,59,35,0x12633d,white)
function fire(lod){
  B(0,3.66,0,36,7.81,20,0xa45b43,'brick')
  B(0,7.622,0,36.39,.27,20.62,cream,'stone')
  B(0,7.912,0,36.58,.307,20.83,iron,'metal')
  T(0,0,-10.024)
  B(4.1,2.69,-.08,25.82,5.59,.35,iron)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*6.29+4.1
    B(x,2.51,-.298,5.78,5.09,.137,0x9c2329,'metal')
    if(lod<2)for(let j=0;j<4;j++){
      const u=(j-1.5)*1.349+x
      A(u,2.88,-.392,1.236,1.394,i===0?0xffdc83:glass,i===0?'lit':'glass')
      if(!lod)B(u,1.43,-.401,.074,2.83,.056,iron)
    }
    B(x,5.15,-.377,5.82,.11,.123,0xffe4a2,'lamp')
  }
  if(lod<2){
    S(3.94,6.488,-.104,22.63,1.098,'CANLEY FIRE STATION',0x9b3131,white)
    for(const j of [0,1])for(let i=0;i<3;i++)
      windowBay(-16.34+i*2.83,2+j*3.18,2.041,1.804,cream,lod,i===1)
    for(let i=0;i<4;i++){
      const x=-5.316+i*6.283
      B(x,7.104,-.477,.96,.187,.319,0xffdfaa,'lamp')
    }
  }
  P()
  B(-11.19,8.65,6,5.51,17.63,5.81,brick,'brick')
  B(-11.19,17.59,6,5.96,.22,6.29,cream,'stone')
  if(lod<2)for(let j=0;j<3;j++){
    A(-11.21,9.78+j*2.78,3.044,2.32,1.693,iron,'darkglass')
    B(-11.19,8.88+j*2.78,2.93,3.2,.216,.422,cream,'stone')
  }
}
const rescue=wing('Canley Fire Station',-19,-5386,36,20,8,2.33,fire)
suburb.push(rescue)
feature(rescue,35,lod=>{
  B(1,-.052,-18.74,33,.095,17.26,0x756d65,'road')
  if(!lod)for(const k of sides)B(4+k*11.39,.004,-18.73,.11,.012,17.08,0xdaba5e)
})
for(const k of sides)lamp(local(rescue,k*16.49,-23.39))
// Two-storey homes here follow the game roads. Setbacks include front
// gardens, low piers and one break in each wall for the front path.
const rows=world.segments.filter(s=>s.road.name==='Sir Henry Parkes Road')
for(const s of rows){
  if(s.x> -115||s.x< -620||s.x> -509&&s.x< -390)continue
  const count=Math.floor((s.l-6)/18)
  for(const k of sides)for(let i=0;i<count;i++){
    const t=(i+.5-count/2)*18.52
    const o=local(s,k*(20.58+.45*sin(i)),t,-k*H)
    const index=suburb.length
    if(paired(o,index)&&index%3===0){
      const p=local(o,-6.53,-9.13)
      plant(p.x,p.z,6.8+index%5,1800+index,1)
    }
  }
}
for(const [x,z,y] of [[-599,-4904,-2.81],[-579,-4908,-2.81],[-653,-4843,.31],
 [-636,-4837,.31],[-618,-4828,.77],[-600,-4816,.77],[-571,-4792,1.36],
 [-558,-4775,1.36],[-43,-5430,1.39],[-42,-5451,1.39],[-50,-5469,1.39],
 [-48,-5351,2.46],[-63,-5335,2.46],[-79,-5320,2.46],[-97,-5305,2.46]]){
  paired({x,z,yaw:y},suburb.length)
}
// The raised verge beside the shops, and the council estate tree belt.
for(const [x,z,h] of [[-616,-4901,9],[-585,-4898,13],[-575,-4873,11],
  [-614,-4856,9],[-631,-4848,12],[-652,-4851,9],[-622,-4810,15],
  [-599,-4799,11],[-562,-4770,13],[-539,-4754,14],[-560,-4863,11],
  [-567,-4878,9],[-592,-4888,7],[50,-5381,11],[58,-5398,9],[46,-5359,8],
  [85,-5349,9],[138,-5344,11],[118,-5335,13],[120,-5319,9],[103,-5310,14],
  [-30,-5412,13],[-66,-5387,14],[-78,-5351,13],[-109,-5255,15]]){
  if(world.nearestRoad(x,z).gap>5)plant(x,z,h,8802+x-z,1)
}

// Lit at the top so the distinction between shopping park and housing
// stays legible on the late bus. Positions follow our shortened corners.
function shoppingSign(o,top,lower,colour){
  marker(o,3.8,.477,5,lod=>{
    B(0,2.137,0,3.724,4.51,.456,0x223037,'metal')
    for(const k of sides){
      B(k*1.781,2.166,0,.178,4.648,.572,steelPost,'metal')
      T(0,0,0,k>0?0:PI)
      B(0,3.45,-.233,3.433,1.381,.062,colour)
      B(0,1.95,-.233,3.433,1.38,.062,0x28574e)
      if(lod<2){
        S(0,3.45,-.29,3.31,.727,top,colour,white)
        S(0,1.95,-.29,3.18,.602,lower,0x28574e,white)
        B(0,4.18,-.34,3.3,.086,.159,0xffe8af,'lamp')
        B(0,.93,-.267,3.39,.047,.055,0xffd883,'lamp')
      }
      P()
    }
  },'retail sign')
  const l=local(o,0,-1.32)
  world.lights.push([l.x,4.2,l.z,1.79])
}
shoppingSign({x:-655,z:-4891,yaw:-2.03},'CANNON PARK','Shopping Centre',0x153a57)
shoppingSign({x:54,z:-5376,yaw:-2.26},'HOMEBASE','pets at home',0x0a6533)
function roadLight(x,z,yaw){
  const o={x,z,yaw}
  if(marker(o,.176,.176,8,lod=>{
    C(0,3.573,0,.144,7.322,.144,0x767c7c,'metal')
    C(0,.79,0,.222,1.763,.222,iron,'metal')
    B(0,7.18,-.55,.105,.105,1.262,0x737a72,'metal',0,.136)
    B(0,7.214,-1.41,.489,.245,1.047,iron,'metal')
    B(0,7.092,-1.403,.417,.117,.855,0xffdb96,'lamp')
    if(!lod)B(0,1.111,-.119,.136,.154,.034,0xd9b763)
  },'street lamp')){
    const l=local(o,0,-1.43)
    world.lights.push([l.x,7.13,l.z,3.82])
  }
}
for(const a of [[-660,-4888,2.61],[-617,-4895,-1.98],[-630,-4852,.43],
  [-603,-4876,-1.48],[-583,-4842,-.58],[-550,-4800,.6],
  [10,-5371,1.82],[48,-5375,-1.98],[51,-5339,-.87],[5,-5361,.71]])roadLight(...a)
// A low, irregular screen between the public pavement and the yard.
function belt(x,z,yaw,n,depth=1){
  for(let i=0;i<n;i++){
    const o=local({x,z,yaw},i*3.29,0)
    marker(o,3.2,.794,4,lod=>{
      const h=depth*(1.06+.246*sin(i*7.633))
      B(0,h*.404,0,3.32,h,1.09,0x414e27,'leaf')
      if(lod<2)for(let j=0;j<5;j++){
        const a=j*.922+i,x=(j-2)*.612,v=.757*cos(j*8+i),w=.96*cos(a),d=.73*sin(a)
        G.tri([x-w,.116,v-d],[x+w,.116,v+d],[x,h*1.48,v-.167],j%2?0x546135:0x716931,'leaf')
      }
    },'boundary hedge')
  }
}
belt(-623,-4896,-.68,8,1.21)
belt(-682,-4882,-.115,7,.98)
belt(-627,-4848,.415,4,.86)
belt(-557,-4864,-.813,9,.984)
belt(11,-5411,H-.164,10,1.39)
belt(-41,-5366,.097,4)
belt(46,-5412,H-.161,9,1.28)
belt(57,-5370,-.127,6,.821)
belt(64,-5334,-.117,14,.913)
belt(37,-5313,-1.74,7)
for(const [x,z,h] of [[-618,-4914,13],[-621,-4925,11],[-611,-4918,8],
  [-665,-4886,11],[-667,-4889,9],[-644,-4902,11],[-554,-4878,11],
  [-618,-4820,8],[-616,-4832,9],[-617,-4857,11],[-578,-4865,7],
  [1,-5374,12],[8,-5386,11],[3,-5401,16],[1,-5416,13],[37,-5386,14],
  [45,-5395,11],[47,-5418,18],[44,-5434,13],[-42,-5383,15],[-29,-5360,8],
  [54,-5340,8],[56,-5329,16],[52,-5318,14],[104,-5346,10]]){
  if(world.nearestRoad(x,z).gap>3.31)plant(x,z,h,3402+x-z,1)
}
const policeRoof=0x71968a
function custody(lod){
  B(0,3.48,0,29,7.39,17,0x965039,'brick')
  B(0,7.017,0,29.63,.327,17.61,white,'stone')
  R(0,8.638,0,29.94,3.074,17.99,policeRoof,'metal')
  B(0,10.19,0,30.02,.207,.21,0x4e726a,'metal')
  if(lod>1)return
  for(const k of sides){
    T(0,0,0,k>0?0:PI)
    T(0,0,-8.53)
    for(let i=-4;i<5;i++){
      if(i!==0||k<0)windowBay(i*3.11,1.77,1.941,1.64,white,lod,(i+4)%3===1)
      windowBay(i*3.11,5.14,1.941,1.64,white,lod,(i+4)%3===0)
    }
    if(k>0){
      B(0,1.624,-.067,3,3.44,.174,iron,'metal')
      for(const side of sides)A(side*.662,1.397,-.17,1.22,2.722,glass,'glass')
      B(0,3.29,-.87,7.216,.75,1.838,0x193468,'metal')
      S(0,3.3,-1.813,3.587,.605,'POLICE',0x193468,white)
      B(0,2.889,-1.31,3.059,.06,.239,0xffecbf,'lamp')
    }
    P();P()
  }
}
const station=wing('Canley Police Station',-10,-5432,29,17,7.21,H,custody)
suburb.push(station)
const yard=wing('Canley police workshops',-23.8,-5433,33,9,5.31,-H,lod=>{
  B(0,2.454,0,33,5.194,9,0x734133,'brick')
  B(0,5,0,33.33,.328,9.34,iron,'metal')
  if(lod<2)for(let i=-2;i<=2;i++){
    B(i*6.382,2.124,-4.622,5.73,4.214,.222,0x325776,'metal')
    if(!lod)for(let j=0;j<9;j++)A(i*6.382,.45+j*.38,-4.767,5.701,.062,0x44678b)
  }
})
suburb.push(yard)
feature(station,24,lod=>{
  B(0,-.051,-14.22,36,.096,11.51,0x605d58,'road')
  if(lod<2)for(let i=-6;i<=6;i++){
    if(Math.abs(i)<2)continue
    B(i*2.66,.004,-11.64,.116,.013,4.89,white)
  }
})
lamp(local(station,4.81,-13.2))
lamp(local(station,-6.39,-16.4))
// Shallow corrugated sheds south of the retail park.
if(clearPlot({x:117,z:-5294,yaw:-.122},53,18)){
  const trade=wing('Fletchamstead Highway Industrial Estate',117,-5294,53,18,6.73,-.122,lod=>{
    B(0,3.208,0,53,6.804,18,0x8b8f8c,'metal')
    B(0,.73,0,53.23,1.689,18.33,brick,'brick')
    for(let i=-1;i<=1;i++){
      const x=i*17.65
      R(x,7.802,0,18.48,2.571,17.685,iron,'metal',H)
      if(lod>1)continue
      B(x,2.45,-9.23,7.909,5.099,.27,0x3b5663,'metal')
      if(!lod)for(let j=0;j<12;j++)A(x,j*.338+.65,-9.41,7.745,.041,0x617276)
      B(x,5.17,-9.42,7.03,.106,.077,0xffd3a8,'lamp')
      for(const k of sides)A(x+k*6.19,3,-9.087,3.332,1.21,0x839c91,'glass')
    }
  })
  suburb.push(trade)
}

window.avon.suburb=suburb

})()
