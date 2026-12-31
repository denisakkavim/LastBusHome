// A year group in the two wings of Zeeman. The cast, timetable and
// attendance are fictional. Dimensions come directly from Fen’s seats.
;(()=>{
'use strict'
const m=rooms.all.find(a=>a.name==='Mathematics')
if(!m?.theatres)return
const {sin,cos,max,min,hypot,atan2,abs,round,floor,PI}=Math
const {push:T,pop:P,purl:E,box:B,cyl:C,pleat:L}=G
const coats=[0x31536a,0x343748,0xa05530,0x435950,0xae6339,0x643748,0x2b3244,0x586579,0xa88443,0x1a655d,0xcfac85,0xc7bcb2,0x904439]
const skin=[0xddaa86,0xc48555,0xd6a17a,0x854834,0xad6c44,0xf0bb98,0xe7b38b,0x674235]
const locks=[0x331d14,0x211a18,0x402b23,0x141517,0x1b1a1c,0x955b37,0xc4a06e,0x523121]
const cloth='cloth',flesh='skin',ink=0x212026,white=0xf7f0da
const classes=['closed','quiet','revision','lecture']
m.timetable=h=>classes[h<7||h>=22?0:h<8||h>=19?1:h<9||h>=11+5/6&&h<13||h>=16+5/6?2:3]
const cohorts=m.theatres.map((w,index)=>{
  const rand=G.rand(1711+673*index),pick=a=>a[floor(rand()*a.length)]
  const students=[]
  let pair=false
  for(let chair of w.seats){
    const {row,col}=chair
    if(row===3&&col===round(.317*w.counts[row])){w.reservedSeat=chair;pair=false;continue}
    // Friends tend to arrive in pairs. Break up the odd empty row
    // with a student revising, or somebody here to use a power socket.
    const chance=rand()
    const when=chance<.009?1:chance<.039?2:chance<(pair?.42:row<2?.11:.19)?3:4
    pair=when<4&&!!col
    if(when===4)continue
    students.push({chair,when,top:pick(coats),hair:pick(locks),skin:pick(skin),accent:pick(coats),
      style:floor(8*rand()),study:rand(),phase:rand()*62,h:.91+rand()*.14,light:rand()>.53})
  }
  const hand=students.find(p=>p.when===3&&p.chair.row>4&&p.chair.row<9)
  return {w,students,hand}
})
// Join two points without scaling the radius with the length of a sleeve.
function limb(x,y,z,X,Y,Z,c,r=.82){
  const a=X-x,b=Y-y,d=Z-z
  L((x+X)*.5,(y+Y)*.5,(z+Z)*.5,r,(hypot(a,b,d)+.07)/.336,r,c,cloth,atan2(-a,d),atan2(hypot(a,d),b))
}
function pupil(p,time,d2,ask){
  const {chair,top,hair,skin,accent,style,study,h}=p
  const t=time+p.phase,close=d2<33,near=d2<126
  const laptop=study<.16&&chair.row!==4
  const mobile=study>.885
  const hold=style===5||style===3||study>.745&&!mobile
  const idle=hold?(.58+.42*sin(t*.55))*max(0,1-2*ask):0
  const coffee=style===0||style===7
  const writing=!mobile&&!laptop&&study<.82
  const note=(mobile?.94:(.5+.5*sin(.68*t+sin(t*.43)))*(1-idle*.41))*(1-ask)
  const turn=sin(t*.89)*max(0,sin(t*.31)-.53),lean=.035+.108*note+.023*sin(t*1.34)+.037*idle
  T(chair.x,chair.y,chair.z,chair.yaw)
  const legs=p.light?0x394661:0x222330
  if(near){
    for(let k of [-1,1]){
      const x=k*.091
      E(x,.584,-.119,.18,.171,.497,legs,cloth)
      if(close){
        limb(x,.093,-.242,x,.565,-.326,legs,1.05)
        G.trainer(x,.064,-.242,.96,1,.96,ink,cloth,.081*k)
      }
    }
  }
  const neck=.587+.534*h,chin=.587+.681*h
  if(near)G.outerwear(0,.587+.251*h,-lean*.54,.907,h,.89,top,cloth,0,-lean*1.86)
  else C(0,.587+.251*h,-lean*.54,.395,h*.536,.239,top,cloth,0,-lean*1.86)
  C(0,neck,-lean,.134,.173,.138,skin,flesh)
  if(style%3===0||style===2)E(0,neck,-lean,.311,.111,.275,accent,'wool',0,-.17)
  if(near&&(style===4||style===5)){
    E(0,neck-.044,.078-lean,.37,.174,.168,top,'wool',0,-.31)
    for(let k of [-1,1])B(k*.073,neck-.073,-.118-lean,.008,.127,.007,white,cloth,0,.06,k*.11)
  }
  T(.021*turn-.052*idle,chin-.022*idle,-.023-lean,turn*.7,-.046-.496*note,turn*.13+.171*idle)
  if(close){
    G.face(0,0,0,1,1,1,skin,flesh)
    for(let side of [-1,1]){
      E(.091*side,-.02,0,.029,.058,.039,skin,flesh)
      const lid=abs(t%5-1.8)<.065?.16:1
      E(.036*side,.002,-.103,.031,.013*lid,.012,white)
      E(.036*side,.002,-.109,.015,.013*lid,.007,ink)
      if(!p.jo&&(style===6||style===2)){
        const x=.042*side
        B(x,.023,-.119,.076,.006,.005,ink)
        B(x,-.019,-.119,.076,.005,.005,ink)
        B(side*.079,.002,-.119,.005,.046,.005,ink)
        B(side*.011,.002,-.119,.006,.046,.005,ink)
        B(side*.078,.006,-.055,.006,.006,.131,ink,cloth,-side*.22)
      }
      E(.038*side,.022,-.107,.038,.008,.017,hair)
    }
    E(0,-.065,-.111,.042,.006,.009,0x603632)
    if(!p.jo&&(style===6||style===2))B(0,.013,-.12,.023,.006,.007,ink)
    if(style===6)E(0,-.099,-.077,.109,.06,.078,hair,cloth)
  }else E(0,0,-.007,.195,.26,.232,skin,flesh)
  if(near)G.fringe(0,0,0,1.04,1,1.04,hair,cloth)
  else E(0,.057,.037,.226,.213,.219,hair,cloth)
  if(!close)for(let k of [-1,1])E(k*.036,0,-.108,.029,.017,.013,ink)
  if(style===2&&!p.jo)G.woolHat(0,0,0,1,1,1,accent,'wool')
  if(p.jo){G.ribKnit(0,0,0,.98,1,1,accent,'wool');E(.006,.17,.033,.083,.074,.09,accent,'wool')}
  if(style===3||style===5)E(0,-.078,.094,.228,.306,.142,hair,cloth)
  if(style===7)E(0,.102,.106,.135,.127,.123,hair,cloth)
  if(style===1||style===4)E(0,.064,.03,.245,.218,.243,hair,cloth)
  P()
  if(near){
    if(coffee&&close){
      C(-.19,.814,-.408,.082,.115,.082,0xf2e3d7)
      C(-.19,.874,-.408,.09,.016,.09,ink)
      C(-.19,.817,-.408,.083,.049,.083,0xb97a5e)
    }
    if(laptop){
      B(0,.767,-.34,.311,.015,.213,0x807e82,'metal')
      B(0,.866,-.455,.312,.203,.012,ink,'metal',0,-.172)
      B(0,.866,-.448,.297,.183,.01,0x789ea7,'lit',0,-.172)
    }else if(mobile){
      B(0,.955,-.32,.091,.146,.014,ink,'metal',0,-.625)
      B(0,.955,-.31,.083,.129,.014,0xbfd7d9,'lit',0,-.625)
    }else if(writing){
      B(0,.764,-.361,.218,.011,.214,p.light?white:0xe0dcca,'plain',p.phase*.006-.137)
      if(close)for(let k=0;k<3;k++)B(-.024,.77,-.431+k*.014,.112,.002,.002,ink,'plain',p.phase*.006-.137)
    }
  }
  for(let k of [-1,1]){
    const raise=k<0?ask:0,rest=k<0?idle:0
    const ex=k*(.218+.054*raise-.035*rest),ey=.815+raise*.43,ez=-.134-.11*raise-.093*rest
    limb(k*.169,.587+.432*h,-lean*.8,ex,ey,ez,top,.94)
    if(!near&&!raise)continue
    const race=sin(13.47*t)*.012+sin(2*t)*.021
    const hx=k*((mobile?.058:.079)+.114*raise+.006*rest)+(k>0?race*.68:0)
    const hy=(mobile?.916:.81)+.726*raise+rest*(chin-.914)
    const hz=-.343+.167*raise+.09*rest+(mobile?.038:0)
    limb(ex,ey,ez,hx,hy,hz,top,.765)
    E(hx,hy,hz,.080,.063+.057*raise,.091,skin,flesh)
    if(close&&k>0&&writing)C(hx-.025,.83,hz,.011,.156,.011,p.light?0x234684:0x8c3728,'plain',0,.32,-.51)
  }
  P()
}
function render(time){
  const v=window.game?.view
  if(!v)return
  const p=rooms.local(m,v),hour=game.hour
  const now=classes.indexOf(m.timetable(hour))
  const yaw=v.yaw-m.yaw,fx=sin(yaw),fz=-cos(yaw)
  const width=(v.w/v.h)*Math.tan(v.fov/2),side=cos(v.pitch)-Math.tan(v.fov/2)*abs(sin(v.pitch))
  const radius=hypot(width,side)*1.1
  for(const c of cohorts){
    const {w,hand}=c
    // Only the nearer auditorium is visible from within either wing.
    if(p.x< -6&&(p.z<27)!==(w===m.theatres[0])){c.period=undefined;continue}
    const a=rooms.local(w,p),edge=(15+a.z)*Math.tan(w.angle)
    // Hold the register while a player watches the class. A natural
    // bell needn't make sixty people disappear in the same frame.
    // Stepping the clock by hand still gives an immediate change.
    if(c.period===undefined||abs(c.last-hour)>.12||abs(a.x)>edge+.4||a.z<0)c.period=now
    c.last=hour
    const period=c.period
    if(!period)continue
    const question=max(0,min(1,(2.4-abs(time%32-15.5))*2))
    if(period===3){
      T(w.x,0,w.z,w.yaw)
      cast.person({x:-2.56+.17*sin(time*.31),y:.128,z:1.829,yaw:PI-.11*sin(time*.4)-.12*question,
        seed:w===m.theatres[0]?311:422,phase:time,speed:0,staff:true,social:true,rest:1},0)
      P()
    }
    for(const q of c.students){
      if(q.when>period)continue
      const x=q.chair.x-p.x,z=q.chair.z-p.z
      const f=x*fx+z*fz
      if(f< -1||abs(x*fz-z*fx)*side>f*width+radius)continue
      // The camera in The Street can see a slice through one doorway.
      if(abs(a.x)>edge){
        const seat=rooms.local(w,q.chair),k=Math.sign(a.x),outside=abs(a.x)-edge
        const u=outside/(outside+(15+seat.z)*Math.tan(w.angle)-seat.x*k)
        const crossing=(a.z+u*(seat.z-a.z))/cos(w.angle)
        if(crossing<.7||crossing>3.85)continue
      }
      pupil(q,time,x*x+z*z,q===hand?question:0)
    }
  }
}
const doors=m.animate
m.animate=time=>{
  doors(time);render(time)
  const S=window.game
  if(S?.aisle?.active&&!S.first){
    const chair=S.aisle.seat
    pupil({chair,top:0x205c68,hair:0x30201c,skin:0xb87855,accent:0xca4b23,
      style:2,study:.64,phase:2,h:1,light:false,jo:true},time,0,0)
  }
}
})()
