// Albany Road and the Butts. Sightlines, plot data and corrections in ALBANY.md.
// Local +u heads citywards, +v is the right-hand verge. Elevations face -Z.
;(()=>{
'use strict'
const {box:B,ball:E,cyl:C,roof:R,push:T,pop:P,sign:S,panel:A}=G
const {sin,cos,PI,hypot,atan2,abs}=Math,H=PI*.5,both=[-1,1]
const iron=0x2c3339,blue=0x234861,cream=0xeee2c9,slate=0x4b4952,black=0x212429
const stone=0xd5b986,buff=0xe3cca7,brick=0x9d4933,dark=0x73352c,ash=0xa29683
const bricks=[0x9a4c38,0xac573d,0x943f2a,0x9d4230,0x964637,0x924635]
const doors=[0x2b3b4f,0x568a7a,0x35494a,0x893930,0xd0c4ac,0x182e46,0x534140]
const white=0xf0eada,brass=0xd2a963
const elevations=new Map()
const building=window.building
// The map and model inspectors should see exactly the street's geometry.
window.building=(lot,lod)=>{
  const draw=elevations.get(lot)
  if(draw)return draw(lod)
  return building(lot,lod)
}
function at(o,u,v){
  const c=cos(o.yaw),s=sin(o.yaw)
  return {x:o.x+c*u-s*v,z:o.z+s*u+c*v,yaw:o.yaw}
}
function axis(name,x){
  const seg=world.segments.find(s=>s.road.name===name&&s.a.x===x)
  return {...seg.a,yaw:atan2(seg.b.z-seg.a.z,seg.b.x-seg.a.x),l:seg.l}
}
function orient(line,u,v,yaw=0){
  return {...at(line,u,v),yaw:line.yaw+yaw}
}
// Each street owns its own lists. Tests can replay one set of
// model callbacks without replacing another road in the same cells.
function street(type,origin){
  const plots=[],fixtures=[],surfaces=[]
  function solid(o,u,v,w,d){
    const p=at(o,u,v)
    world.addBlock(p.x,p.z,w,d,p.yaw)
    fixtures.push({...p,w,d})
  }
  function feature(o,r,fn,lot){
    const draw=lod=>{T(o.x,0,o.z,o.yaw);fn(lod);P()}
    if(lot){draw.plot=lot;elevations.set(lot,draw)}
    world.feature(o.x,o.z,r,draw)
    surfaces.push(draw)
  }
  // Hold collision at the proper depth. Shop fronts face the pavement,
  // and the projecting bays have their own static collision shape.
  function plot(o,w,d,h,name,fn){
    const mid=at(o,0,d*.5)
    const lot={...mid,w,d,h,name,type,seed:origin+plots.length,area:'Coventry'}
    atlas.buildings.push(lot);plots.push(lot)
    world.addBlock(mid.x,mid.z,w,d,o.yaw)
    feature(o,hypot(w*.5,d),fn,lot)
  }
  return {plots,fixtures,surfaces,solid,plot,feature,at,orient,disc,arch}
}
const {plots,fixtures,surfaces,solid,plot,feature}=street('albany',1898)
function disc(x,y,z,d,c,mat='stone'){
  C(x,y,z,d,.055,d,c,mat,0,H)
}
function arch(x,y,z,r,t,c,steps=10,squash=1){
  for(let i=0;i<steps;i++){
    const a=i*PI/steps,b=(i+1)*PI/steps,dx=(cos(b)-cos(a))*r,dy=squash*(sin(b)-sin(a))*r
    B(x+r*cos(a)+dx/2,y+r*squash*sin(a)+dy/2,z,hypot(dx,dy)+.031,t,.113,c,'stone',0,0,atan2(dy,dx))
  }
}
// One indexed stone surround replaces a dozen overlapping lintel and
// jamb boxes per house. Only front and return faces can be seen.
function surround(){
  const ring=[]
  function section(x,y,n,m){
    return [.51,.662].map(r=>[(x+n*r)/1.33,(y+m*r-1.46)/2.92])
  }
  ring.push(section(0,.102,1,0))
  for(let i=0;i<=16;i++)ring.push(section(0,2.14,cos(i*PI/16),sin(i*PI/16)))
  ring.push(section(0,.102,-1,0))
  const stonework=[]
  function face(a,b,c,d,n=[0,0,-1],m=n){
    for(let v of [a,b,c,a,c,d])stonework.push(...v,...(v===a||v===d?n:m))
  }
  for(let j=1;j<ring.length;j++){
    const [a,b]=ring[j-1],[c,d]=ring[j]
    face([...a,-.5],[...c,-.5],[...d,-.5],[...b,-.5])
    for(let side of [-1,1]){
      const outer=side>0,p=outer?b:a,q=outer?d:c
      function normal(i){
        const t=Math.min(16,Math.max(0,i-1))*PI/16
        return [side*cos(t),side*sin(t),0]
      }
      face([...p,-.5],[...q,-.5],[...q,.5],[...p,.5],normal(j-1),normal(j))
    }
  }
  G.define('albanySurround',stonework)
}
surround()
function windowPane(x,y,z,w,h,lod,pale=white){
  // The bays project in stone. Keep the glass seated on the masonry,
  // with real sills that still cast a shadow, even at grazing angles.
  A(x,y,z-.068,w,h,0x365064,'sash')
  if(lod===2||lod===1&&w<1)return
  B(x,y-h*.5-.065,z-.075,w+.19,.129,.244,pale,'stone')
  if(!lod)B(x,y+h*.5+.06,z-.067,w+.176,.132,.184,pale,'stone')
}
function bay(x,lod,render){
  B(x,2.967,-.326,2.336,5.9,.69,render,'stone')
  if(lod<2)for(let k of both)B(x+1.053*k,2.967,-.425,.902,5.906,.44,render,'stone',k*.91)
  B(x,5.951,-.34,2.71,.152,1.129,cream,'stone')
  if(lod<2){
    B(x,3.195,-.366,2.61,.12,1.002,cream,'stone')
    B(x,.51,-.354,2.6,.53,.98,render,'brick')
    if(!lod)B(x,5.85,-.38,2.68,.081,1.167,ash)
    if(!lod)for(let i=-3;i<=3;i++)B(x+i*.345,6.135,-.827,.204,.319,.171,render,'stone')
  }
  for(let y of [1.83,4.683]){
    windowPane(x,y,-.712,1.57,1.865,lod)
    if(lod===2)continue
    for(let k of both){
      T(x+1.083*k,0,-.525,k*.89)
      windowPane(0,y,-.086,.571,1.855,lod);P()
    }
  }
}
function porch(x,c,lod){
  const y=2.14
  B(x,1.201,-.065,1.103,2.165,.165,c,'wood')
  if(lod===2)return
  disc(x,y,-.125,1.032,blue,'darkglass')
  if(!lod)B(x,1.581,-.143,1.011,1.2,.108,c,'wood')
  B(x,.16,-.288,1.297,.16,.561,ash,'stone')
  if(lod)return
  G.albanySurround(x,1.46,-.113,1.33,2.92,.208,cream,'stone')
  B(x,y+.635,-.119,.236,.209,.233,stone,'stone')
  B(x,1.024,-.231,.295,.057,.035,brass,'metal')
  E(x+.366,1.177,-.223,.118,.113,.091,brass,'metal')
  for(let k of both){
    A(x+k*.211,1.618,-.204,.282,.716,0x475463,'darkglass')
    A(x+k*.211,.64,-.163,.313,.574,0x1e2a2e)
    A(x+k*.211,.64,-.178,.271,.521,c,'wood')
    B(x+k*.196,2.326,-.174,.026,.455,.023,cream,'plain',0,0,k*.7)
  }
}
function chimney(x,z,y,c,lod){
  B(x,y+.4,z,.667,1.485,.931,c,'brick')
  if(lod===2)return
  B(x,y+1.108,z,.801,.124,1.057,buff,'stone')
  for(let k of both){
    C(x,y+1.375,z+k*.24,.272,.457,.272,0xaf6143,'brick')
    if(!lod)C(x,y+1.627,z+k*.24,.31,.097,.31,0xb77c60,'stone')
  }
}
// Door bays and party walls follow a repeated pair. Allow the occasional
// painted half of a pair or a glazed shop at the end of a row.
function shop(x,w,c,lod,name){
  B(x,1.501,-.132,w-.192,2.91,.27,c,'wood')
  A(x+.592,1.487,-.279,w-1.92,1.79,blue,'display')
  A(x-w*.5+.729,1.326,-.286,1.081,2.28,0x345061,'darkglass')
  B(x,2.756,-.31,w-.092,.604,.163,c)
  if(lod===2)return
  S(x,2.756,-.399,w-.385,.479,name,c,cream)
  if(lod)return
  for(let i=0;i<5;i++)B(x+.591+(i-2)*(w-1.92)/5,1.537,-.318,.047,1.703,.059,c)
  B(x,3.142,-.286,w-.042,.092,.584,ash)
  B(x+.588,1.933,-.348,w-1.914,.056,.038,c)
  B(x-w*.5+.729,.52,-.348,1.022,.636,.147,c)
  B(x-w*.5+1.166,1.231,-.388,.034,.4,.04,cream,'metal')
  B(x-w*.5+.728,2.221,-.339,1.042,.038,.047,c)
}
function terrace(line,start,n,side,opt={}){
  const span=opt.span||5.51,w=span*n,setback=opt.setback||10,d=opt.d||10.24
  const o=orient(line,start+w/2,side*setback,side<0?PI:0),seed=plots.length*7+32
  const items=[]
  for(let i=0;i<n;i++){
    const k=i%2?1:-1,x=(i+.5)*span-w/2,c=bricks[(i+seed)%bricks.length]
    const j=side===1?i:n-1-i
    const painted=opt.paint||((seed+j*7)%11===0)
    const wall=painted?[0xe1d1ba,0xd2cbb6,0xe0d6c1][j%3]:c
    const xx=x+1.085*k,left=x-1.411*k,commercial=opt.shops?.[j]
    const col=doors[(seed+j*13)%doors.length]
    if(!commercial){
      solid(o,xx,-.456,2.568,.91)
      solid(o,xx,7.113-setback,span-2.353,.241)
    }
    items.push({k,x,c,xx,left,wall,col,commercial})
  }
  plot(o,w-.018,d,8.94,'',lod=>{
    const top=6.46,roof=2.02
    R(0,top+.5*roof,d/2,w+.036,roof,d+.326,opt.tile?0x744538:slate,'slate')
    B(0,top,-.075,w+.034,.153,.241,iron)
    B(0,top-.225,-.052,w,.21,.182,opt.paint?white:dark,'brick')
    B(0,.01,(6.558-setback)/2,w,.14,setback-6.532,0x9b8b7d,'paving')
    if(!lod){
      B(0,top,d+.075,w+.034,.153,.241,iron)
      B(0,.261,d+.047,w,.511,.129,dark,'brick')
      // End party walls in brick, including the gable below the slate ridge.
      for(let k of both){
        T(k*w/2,0,d*.5,k*H)
        for(let j of both)B(j*(d*.5-.121),3.06,-.068,.12,6.32,.112,iron,'metal')
        const phi=atan2(roof,d*.5)
        for(let j of both)B(j*d*.25,top+roof*.5,-.066,hypot(roof,d*.5)+.081,.143,.141,iron,'wood',0,0,-j*phi)
        B(0,.281,-.046,d,.554,.147,dark,'brick')
        if(seed%3===0)S(d*.261,2.863,-.061,2.34,.319,line===first||line===last?'ALBANY ROAD':'EARLSDON AVE NORTH',blue,white)
        P()
      }
    }
    if(lod<2)G.shadow(0,.091,-.41,w,2.3)
    for(let i=0;i<n;i++){
      const {k,x,c,xx,left,wall,col,commercial}=items[i]
      B(x,top/2-.061,d/2,span-.005,top+.121,d,wall,'brick')
      if(i%2===0)chimney(x+span*.474,d*.5,top+roof-.165,c,lod)
      if(commercial){
        shop(x,span,col,lod,commercial)
        for(const s of both)windowPane(x+s*1.156,4.645,0,1.383,1.806,lod)
      }else{
        bay(xx,lod,opt.paint?wall:((seed+i)%4?cream:stone))
        porch(left,col,lod)
        windowPane(left,4.605,0,1.183,1.683,lod)
        if(lod<2){
          const z=7.113-setback,wide=span-2.353
          B(xx,.403,z,wide,.67,.241,c,'brick')
          B(xx,.757,z,wide+.08,.082,.306,ash,'stone')
          if(!lod)for(let k of both){
            const j=xx+k*(wide/2-.154)
            B(j,.537,z,.342,.856,.339,c,'brick')
            B(j,.989,z,.395,.1,.396,buff,'stone')
          }
          if(!lod){
            B(left,.087,z/2,1.218,.018,-z,0xb2a294,'paving')
            B(left,5.508,-.085,1.517,.13,.213,cream,'stone')
            if(i%3===0)E(xx,.905,z+.518,2.617,.86,.952,0x546b40,'leaf')
          }
        }
      }
      if(!lod){
        const px=x-span/2+.072
        B(px,3.224,-.114,.083,6.337,.091,iron,'metal')
        // Face the kitchen and landing panes out into the back yard.
        // The lower scullery door clears the brick plinth.
        A(xx,4.774,d+.056,1.223,1.52,0x365064,'sash',PI)
        A(xx,1.861,d+.056,1.466,1.43,0x365064,'sash',PI)
        A(left,1.104,d+.135,1.062,2.198,col,'wood',PI)
        A(left,1.551,d+.161,.854,.975,0x274356,'darkglass',PI)
        if(k>0)B(px,3.224,d+.114,.083,6.337,.091,iron,'metal')
        for(let j=-2;j<=2;j++)B(left+j*.332,6.168,-.124,.18,.183,.119,cream)
      }
    }
  })
}
function pediment(x,y,z,w,h,col,lod){
  R(x,y+h*.5,z,.437,h,w,col,'stone',H)
  B(x,y,z,w+.14,.189,.532,buff,'stone')
  if(lod===2)return
  const q=w*.5
  for(let k of both)B(x+q*.5*k,y+h*.5,z,hypot(q,h)+.177,.208,.527,buff,'stone',0,0,-k*atan2(h,q))
}
function shop69(o){
  plot(o,7.344,10.2,10.39,'69 Albany Road',lod=>{
    B(0,3.983,5.1,7.344,8.039,10.2,dark,'brick')
    R(0,8.968,5.1,10.31,2.056,7.49,slate,'slate',H)
    B(0,4.97,-.061,7.485,6.089,.27,brick,'brick')
    for(let i=0;i<4;i++)B(0,8.188+i*.476,-.075,6.089-1.217*i,.545,.36,brick,'brick')
    shop(0,7.41,blue,lod,'COMPUTIME')
    windowPane(0,5.137,-.181,4.344,2.775,lod)
    if(lod===2)return
    for(let k of both){
      B(k*2.548,4.972,-.251,.308,3.41,.302,stone,'stone')
      B(k*.91,5.107,-.389,.178,2.868,.188,buff,'stone')
      disc(k*1.224,7.329,-.276,.813,buff)
      disc(k*1.224,7.329,-.321,.558,blue,'glass')
    }
    disc(0,7.68,-.315,1.45,buff)
    disc(0,7.68,-.375,1.046,blue,'sash')
    for(let i=0;i<17;i++){
      const a=(i+.5)*PI/17
      B(2.55*cos(a),6.608+2.55*sin(a),-.279,.474,.377,.292,i%2?brick:buff,'stone',0,0,a-H)
    }
    if(!lod)S(0,9.506,-.282,1.191,.328,'1915',buff,dark)
  })
}
// Three fanlights, four blue casements and two round windows in the
// Astoria's red-brick front. Nine steps below the former cinema.
function astoria(o){
  const w=15.422
  solid(o,0,-1.303,10.16,2.606)
  plot(o,w,22.47,13.1,'Nexus Institute of Creative Arts',lod=>{
    B(0,5.541,11.235,w,11.203,22.47,brick,'brick')
    R(0,12.067,11.235,22.71,1.92,w+.037,slate,'slate',H)
    B(0,5.611,-.04,w,11.235,.248,brick,'brick')
    B(0,.681,-.077,w,1.466,.246,dark,'brick')
    for(let [i,h] of [[0,1.47],[1,6.389],[2,10.691]])B(0,h,-.21,w+.103,.152,.32,i===2?buff:dark,'stone')
    pediment(0,11.132,-.091,15.76,2.124,brick,lod)
    for(let j=0;j<9;j++)B(0,.168+j*.154,-2.49+j*.281,10.29,.177,.312,ash,'stone')
    for(let k of [-1,0,1]){
      const x=3.458*k
      disc(x,4.079,-.222,2.773,blue)
      B(x,2.965,-.214,2.765,2.354,.139,blue,'darkglass')
      if(lod===2)continue
      arch(x,4.083,-.304,1.438,.17,dark)
      if(!k)B(x,1.664,-.236,2.755,.455,.153,blue,'glass')
      for(let j of both){
        B(x+j*1.36,2.823,-.292,.088,2.531,.092,blue)
        B(x+j*.484,2.833,-.292,.068,2.59,.092,blue)
      }
      B(x,3.968,-.284,2.748,.096,.12,buff)
    }
    for(let i of [-3,-1,1,3]){
      const x=1.155*i
      B(x,8.137,-.214,1.628,2.73,.151,blue,'darkglass')
      if(!lod){
        for(let s of [-1,0,1])B(x+s*.735,8.168,-.323,.099,2.725,.091,blue)
        for(let n=0;n<6;n++)B(x,6.927+n*.513,-.3,1.652,.064,.086,blue)
      }
    }
    for(let k of both){
      disc(5.647*k,8.1,-.281,1.561,stone)
      disc(5.647*k,8.1,-.349,1.212,blue,'glass')
      for(let x of [5.105,6.923,7.433])B(k*x,6,-.177,.313,9.46,.492,dark,'brick')
      if(!lod)for(let j=0;j<8;j++)B(k*7.136,1.31+j*1.304,-.439,.784,.18,.188,brick,'brick')
    }
    if(lod<2){
      B(0,5.77,-.246,5.793,.901,.306,black,'metal')
      S(0,5.831,-.41,4.66,.581,'N E X U S',black,white)
      if(!lod)S(0,5.478,-.412,4.63,.163,'INSTITUTE OF CREATIVE ARTS',black,white)
    }
    if(!lod){
      for(let i=-14;i<=14;i++)B(i*.46,10.422,-.19,.23,.244,.321,dark,'brick')
      for(let k of both){
        B(k*5.027,1.758,-1.365,.072,.086,3.067,iron,'metal',0,-.504)
        for(let j=0;j<4;j++)B(k*5.027,1.997-.401*j,-.298-j*.691,.057,1.126,.058,iron,'metal')
      }
    }
  })
}
function pubFace(lod,w,front){
  const n=front?5:4,pitch=w/n
  B(0,.474,-.049,w+.114,.968,.221,dark,'brick')
  for(let y of [1.049,3.972,4.211,7.126,7.707])B(0,y,-.027,w+.267,.167,.42,stone,'stone')
  B(0,3.557,-.076,w,.682,.194,0x193531,'wood')
  if(front&&lod<2)S(0,3.564,-.184,7.127,.582,'T H E   A L B A N Y',0x193531,buff)
  if(!front&&lod<2)S(-2.283,3.564,-.184,5.42,.43,'A L B A N Y   H O T E L',0x193531,buff)
  for(let j=0;j<n;j++){
    const x=(j+.5)*pitch-w/2
    A(x,5.656,-.057,1.785,2.169,0x41454b,'darkglass')
    const door=front&&j===1||!front&&j===3
    B(x,door?1.595:2.112,-.127,door?1.53:2.54,door?2.97:2.195,.164,door?0x342e2c:0x232d2e,door?'wood':'darkglass')
    B(x-pitch/2,2.166,-.053,.375,4.466,.394,brick,'brick')
    if(lod===2)continue
    for(let k of both){
      B(x+k*.987,5.694,-.102,.167,2.258,.249,buff,'stone')
      B(x+k*.321,5.69,-.17,.073,2.21,.088,buff)
      B(x+k*(door?.854:1.348),door?1.586:2.097,-.182,.159,door?3.023:2.25,.223,buff,'stone')
      B(x+k*.44,2.044,-.218,.082,2.239,.075,stone,'stone')
    }
    B(x,6.801,-.11,2.271,.189,.326,stone,'stone')
    B(x,4.464,-.086,2.296,.163,.357,stone,'stone')
    B(x,6.237,-.182,1.891,.096,.098,buff)
    B(x,2.586,-.223,door?1.6:2.565,.117,.105,stone)
    if(!lod){
      B(x-pitch/2,3.124,-.098,.538,.247,.476,buff,'stone')
      for(let k of both)B(x+k*.525,1.88,-.286,.518,.598,.04,door?0x91857b:0x383837,'wood')
      if(door){
        B(x,1.262,-.329,.409,.594,.032,0xddd9c7)
        S(x,1.378,-.351,.351,.091,'CLOSED',cream,black)
        for(let i=0;i<4;i++)B(x,1.266-i*.047,-.351,.268,.011,.012,ash)
      }
    }
  }
}
// By October 2018 the Albany had been closed for over a year.
// Leave the blinds dark. Its reopening as the New Albany came in November.
function albanyPub(o){
  const w=17.8,d=13.87
  plot(o,w,d,11.392,'The Albany',lod=>{
    B(0,3.864,d/2,w,7.824,d,brick,'brick')
    R(0,9.419,d/2,w+.367,3.535,d+.256,slate,'slate')
    B(0,7.813,d/2,w+.323,.183,d+.342,iron,'wood')
    for(let k of both){
      chimney(k*7.293,d/2,11.042,brick,lod)
      T(k*7.121,0,0)
      R(0,8.86,1.645,3.557,2.174,3.82,brick,'brick',H)
      pediment(0,7.81,-.181,3.825,2.151,brick,lod)
      disc(0,8.45,-.458,.833,buff)
      disc(0,8.45,-.523,.653,dark)
      P()
    }
    pubFace(lod,w,true)
    T(-w*.5,0,d*.5,-H);pubFace(lod,d,false);P()
    if(lod<2){
      S(0,7.433,-.116,1.651,.382,'AD  1907',stone,dark)
      S(-7.728,4.796,-.324,2.012,.337,'BROOMFIELD RD',blue,white)
    }
  })
}
function footway(w,z,d){
  B(0,.003,z,w,.133,d,0xb3ac9e,'paving')
}
// Clipsham piers above the rusticated base. Keep the pitch of the 27 and
// 19 bays even in the distant silhouette. The two façades share the corner.
function collegeFace(n,lod,main){
  const pitch=3.23,w=pitch*n,h=14.83,tan=0xc9af80,pale=0xe2c99c
  B(0,h*.5,.265,w,h,.616,tan,'stone')
  for(let y of [.31,4.388,4.716,13.936,14.294])B(0,y,-.231,w+.263,.214,.517,pale,'stone')
  for(let j=0;j<n;j++){
    const x=pitch*(j+.5-n/2),corner=j<3||j>=n-3,centre=abs(x)<pitch*(main?1.5:3.5)
    const portico=main&&centre,entrance=!main&&j===15
    const front=corner||centre?-.232:0
    T(x,0,front)
    if(corner||centre){
      B(0,7.518,.198,pitch-.003,15.008,.54,corner?0xd8c496:tan,'stone')
      B(0,15.384,.127,pitch,.861,.438,tan,'stone')
      B(0,15.804,.073,pitch,.132,.633,pale,'stone')
    }else if(lod===0){
      B(0,14.627,-.006,pitch,.668,.168,pale,'rail')
      B(0,14.966,-.082,pitch,.132,.414,pale,'stone')
    }
    const glass=portico?0x293338:0x37424e
    for(let i=0;i<3;i++){
      const y=[2.411,6.866,11.512][i],height=[2.47,3.297,2.976][i],width=i?2.24:2.031
      if(!i&&entrance)continue
      A(0,y,-.149,width,height,glass,'sash')
      if(lod===0){
        for(let k of both)B(k*width*.292,y,-.215,.044,height,.029,iron,'metal')
        for(const k of [-.306,.298])B(0,y+k*height,-.216,width,.038,.039,iron,'metal')
        B(0,y-height/2-.053,-.197,width+.22,.103,.267,pale,'stone')
      }
    }
    if(!portico){
      B(pitch*.5,9.345,-.21,.597,9.277,.402,buff,'stone')
      if(lod<2){
        B(0,9.135,-.091,2.396,.611,.138,pale,'stone')
        B(pitch*.5,13.54,-.251,.741,.308,.523,pale,'stone')
        B(pitch*.5,5.088,-.251,.733,.342,.519,pale,'stone')
        if(!lod)for(let i=0;i<5;i++)B(pitch*.5,1.386+i*.582,-.146,.944,.044,.111,ash,'stone')
      }
    }
    if(entrance){
      B(0,2.303,-.217,2.572,2.546,.154,blue,'glass')
      B(0,3.857,-.285,3.13,.647,.222,0x51232a,'metal')
      S(0,3.872,-.416,2.91,.487,'THE ALBANY',0x51232a,white)
      B(0,2.314,-.302,.066,2.374,.072,cream)
      B(0,1.074,-1.021,3.183,.182,1.535,iron,'metal')
      for(let k of both){
        B(.781*k,2.051,-.401,.054,.657,.079,cream,'metal')
        B(1.442*k,.614,-1.844,.083,1.162,.084,iron,'metal')
      }
      for(let i=0;i<4;i++)B(0,.219+i*.258,-2.622+i*.228,2.735,.262,.248,ash,'metal')
      if(lod<2){
        B(0,3.486,-.636,2.97,.076,1.082,0x5a4a3d,'metal')
        B(0,3.419,-1.012,2.716,.07,.184,0xf9c483,'lamp')
      }
      B(-5.551,.62,-1.14,8.152,.164,1.334,0x7e7869,'metal',0,0,.118)
      for(let k of both){
        B(k*2.438,1.879,-.206,1.059,3.435,.18,0x782536)
        if(lod<2)S(k*2.438,2.438,-.313,.973,.314,'WELCOME',0x782536,white)
        B(-5.55,1.649,-1.134+k*.645,8.16,.059,.066,0xc0c7c4,'metal',0,0,.118)
        if(lod<2){
          B(-5.55,1.14,-1.134+k*.645,8.16,.054,.06,ash,'metal',0,0,.118)
          for(let j=0;j<=6;j++)B(-9.48+j*1.301,.605+.159*j,-1.134+k*.648,.062,1.173,.065,0xbab5a6,'metal')
        }
      }
    }
    P()
  }
  if(main){
    B(0,14.613,-1.433,12.462,1.881,3.068,tan,'stone')
    B(0,13.623,-1.388,12.631,.295,3.407,pale,'stone')
    pediment(0,15.615,-2.913,13.047,2.331,tan,lod)
    for(let i of [-3,-1,1,3])for(let k of both){
      const x=i*1.701+k*.479
      C(x,8.986,-2.268,.783,9.15,.783,pale,'stone')
      if(lod<2){
        B(x,13.378,-2.268,.911,.235,.915,cream,'stone')
        B(x,4.74,-2.268,.909,.519,.93,cream,'stone')
      }
    }
    for(let i of [-1,0,1]){
      disc(i*3.422,14.691,-2.987,1.237,buff)
      disc(i*3.422,14.691,-3.048,.918,0xa88751)
      if(!lod)disc(i*3.422,14.691,-3.115,.517,stone)
    }
    B(0,2.476,-1.963,11.87,4.97,3.792,tan,'stone')
    for(let k of [-1,0,1]){
      B(2.809*k,2.689,-3.877,1.834,2.765,.111,0x352f2b,'glass')
      B(2.809*k,2.607,-3.965,.083,2.823,.113,buff,'stone')
      for(let m of both){
        B(2.809*k+.912*m,2.607,-3.968,.081,2.793,.121,iron,'metal')
        B(2.809*k+.144*m,2.611,-4.043,.036,.428,.076,brass,'metal')
      }
      B(2.809*k,3.61,-3.969,1.91,.084,.113,iron,'metal')
    }
    B(0,4.803,-2.201,12.181,.269,3.945,pale,'stone')
    for(let j=0;j<8;j++)B(0,.159+.162*j,-6.399+j*.33,10.379,.186,.352,ash,'stone')
    if(lod<2){
      S(0,15.886,-3.198,9.706,.447,'COVENTRY TECHNICAL COLLEGE',0xe3cca7,dark)
      S(0,4.393,-3.887,3.485,.506,'A D     1 9 3 5',tan,0x48382c)
      for(let k of both)S(k*4.731,2.485,-3.892,1.546,.406,'Premier Inn',0x40235c,white)
    }
  }else if(lod<2)S(0,15.309,-.481,13.017,.546,'COVENTRY TECHNICAL COLLEGE',tan,0x63513d)
}
function college(o){
  const width=19*3.23,depth=27*3.23,wing=12.9
  // Three parallel halls. The open courts, rear and fly tower are a
  // compressed interpretation of the reversed E on the historic survey.

  const face=orient(o,width*.5,depth/2,H)
  const row=orient(o,-wing/2,0)
  solid(o,15.38,-1.19,11.397,2.279)
  solid(o,-11.981,-7.592,37.412,.301)
  solid(o,20.667,-7.592,7.995,.301)
  solid(face,0,-2.008,11.95,4.033)
  solid(face,0,-5.123,10.306,2.645)
  plot(face,depth,wing,18.5,'Coventry Technical College',lod=>{
    B(0,7.216,wing*.5,depth,14.578,wing,brick,'brick')
    B(0,15.74,wing*.5,depth-3.26,2.604,wing-4.236,0x9a9185,'stone')
    collegeFace(27,lod,true)
    footway(depth,-10.286,20.43)
    if(lod<2)for(let x of [-38,-26,-17,17,26,38]){
      B(x,.102,-11.554,.116,.013,5.12,cream)
      B(x+.145,.129,-9.13,.097,.115,.193,cream,'stone')
    }
  })
  // An individual solid for each wing keeps both courtyards open.
  for(let i=0;i<3;i++){
    const y=i===1?17.4:14.53,span=width-wing-.04,d=i===1?21:13.1
    const pos=at(row,0,i===0?0:i===1?depth/2-d/2:depth-d)
    plot(pos,span,d,y,i===0?'The Albany Theatre':'',lod=>{
      B(0,y*.5-.06,d*.5,span,y+.12,d,brick,'brick')
      B(0,y+.19,d*.5,span,.484,d+.086,slate,'slate')
      if(i===0){
        // Align the end of this frontage with the stone return of the long wing.
        T(wing/2,0,0)
        B(0,15.74,6.195,width-4.3,2.597,9.172,0x9a9185,'stone')
        collegeFace(19,lod,false)
        footway(width+1.554,-4.03,7.593)
        for(let [x,w] of [[-11.981,37.412],[20.667,7.995]])B(x,.346,-7.592,w,.704,.301,stone,'stone')
        if(lod<2){
          // Short surviving iron sections. Leave a gap opposite the ramp.
          for(let x of [-27,-21,-15,-9,-3,3,21])B(x,1.137,-7.589,5.944,.854,.086,0x6a3334,'rail')
        }
        P()
      }else if(i===1)B(-9.638,19.32,d/2,13.54,5.374,d-.531,0x7f4635,'brick')
      for(let s of both){
        if(s<0&&i===0)continue
        for(let j=-5;j<=5;j++)for(let k=0;k<3;k++)A(j*4.249,2.46+k*4.361,s<0?-.027:d+.027,2.17,2.719,blue,'sash',s<0?0:PI)
      }
      for(let j=-1;j<=1;j++)for(let k=0;k<3;k++)A(-span*.5-.053,2.63+k*4.31,d*.5+j*3.611,2.041,2.819,blue,'sash',-H)
    })
  }
}
function telecom(o){
  const h=58,w=21,d=16.1,grey=0x9b9383
  plot(o,w,d,h,'Ramada',lod=>{
    B(0,2.325,d*.5,w,4.914,d,0x474349,'stone')
    B(0,27.871,d*.5,w-1.113,53.596,d-1.263,0x394454,'darkglass')
    B(0,55.242,d*.5,w-3.13,5.488,d-2.318,0x786d5e,'stone')
    for(let i=0;i<4;i++){
      const width=i%2?d:w,pairs=i%2?3:4
      T(0,0,d*.5,i*H);T(0,0,-(i%2?w:d)*.5)
      for(let j=0;j<=pairs;j++){
        const x=(j/pairs-.5)*(width-1.519)
        B(x,27.885,.051,1.153,55.74,1.393,grey,'stone')
        if(!lod)B(x-.531,28.779,-.626,.097,53.613,.11,0x766754,'stone')
      }
      for(let j=0;j<16;j++){
        const y=5.818+3.093*j
        B(0,y+.984,.286,width-1.024,1.284,.614,0x555760,'metal')
        if(lod===2)continue
        for(let k=0;k<pairs;k++){
          const x=((k+.5)/pairs-.5)*(width-1.519)
          A(x,y-.479,.382,3.396,1.597,blue,'sash')
          if(!lod)A(x,y-.479,.289,.091,1.719,black,'metal')
        }
      }
      if(i%2===0){
        B(0,53.761,-.685,13.67,2.619,.451,0x8b252f,'metal')
        S(0,53.753,-.93,12.656,1.932,'R A M A D A',0x8b252f,white)
      }
      B(0,2.447,-.171,width-1.195,3.202,.262,iron,'darkglass')
      if(lod<2)for(let x=-6;x<=6;x+=2)B(x,2.468,-.341,.074,3.446,.161,grey,'metal')
      P();P()
    }
  })
}
const [first,last]=[704,847].map(x=>axis('Albany Road',x))
const [lower,viaduct,north,curve]=[644,654,704,777].map(x=>axis('Earlsdon Avenue North',x))
// The game condenses the section under the railway into the Avenue.
for(let side of both){
  terrace(lower,47,5,side,{tile:side>0})
  terrace(viaduct,side===1?58:47,10,side,{paint:side>0,shops:side>0?{6:'STATIONERY',7:'OPTICIANS',9:'CAFÉ'}:{}})
}
terrace(north,9,14,-1)
terrace(curve,6,16,-1)
terrace(curve,12,8,1)
terrace(curve,66,7,1,{tile:true})
terrace(first,15,6,1,{paint:true,shops:{1:'FRUIT & VEG',2:'DRY CLEANING',4:'NEWSAGENT'}})
terrace(first,48.09,6,1)
terrace(first,65,7,-1,{tile:true})
terrace(first,103.6,7,-1,{paint:true,shops:{3:'EARLSDON • PRINT',4:'TELLY REPAIRS',5:'HI-FI'}})
terrace(first,96.1,4,1)
astoria(at(first,129.35,10.245))
shop69(at(first,141.151,9))
terrace(last,10,5,1,{paint:true,shops:{0:'CYCLES',2:'GROCER',3:'HAIR STUDIO'}})
terrace(last,6,8,-1)
albanyPub(orient(last,60,-7.93,PI))
terrace(last,80,6,-1,{span:5.53,tile:true,shops:{0:'BROOMFIELD',3:'HARDWARE',5:'TAKE AWAY'}})
college(at(last,103.2,15.415))
const butts=axis('The Butts',986)
telecom(at(butts,111,17))
// The pedestrian cut is kept out of the moving traffic graph. The
// clipped fork on the game map leaves room for a short yard, not
// Broomfield Road's full length.
function passage(o,width,length,count){
  feature(o,length,lod=>{
    B(0,.013,length*.5,width,.112,length,0xb2a692,'paving')
    B(0,.044,length*.5,width-3.47,.064,length-.15,0x686663,'road')
    for(let s of both){
      B(s*(width*.5-1.664),.039,length*.5,.143,.14,length,0xbbada1,'stone')
      if(lod<2)for(let i of [.18,.353])B(s*(width*.5-1.757-i),.081,length*.5,.075,.008,length-.42,0xd5ad4a)
    }
    for(let k=0;k<count;k++){
      const x=(k-(count-1)*.5)*1.354
      C(x,.525,1.043,.147,.905,.147,iron,'metal')
      if(lod<2){
        C(x,.869,1.043,.166,.105,.166,0xd8c386,'lamp')
        E(x,.963,1.043,.158,.101,.158,iron)
      }
    }
  })
  for(let k=0;k<count;k++)solid(o,(k-(count-1)*.5)*1.354,1.043,.151,.151)
}
function trees(line,specs){
  let i=0
  for(let [u,v,h] of specs){
    const p=at(line,u,v),seed=3904+(i++)*139
    if(world.blocked(p.x,p.z,.7)||!world.furniture('Albany lime',p.x,p.z,.37,.37))continue
    world.feature(p.x,p.z,h,lod=>worldArt.tree(p.x,p.z,h,seed,lod))
  }
}
function bridge(){
  // The game railway already carries the trains on a concrete beam.
  // Wrap the unsupported span in flanking brickwork and a plate girder.
  const rail=axis('Coventry line',628)
  for(let [start,end] of [[-1.5,28.91],[51.47,94.44]]){
    const w=end-start,u=(start+end)*.5
    solid(rail,u,0,w,6.433)
    feature(at(rail,u,0),w*.55,lod=>{
      B(0,2.151,0,w,4.64,6.433,0x714031,'brick')
      for(let k of both){
        B(0,4.085,k*3.318,w,.262,.367,0x594639,'stone')
        B(0,.318,k*3.287,w,.771,.271,dark,'brick')
        if(lod===2)continue
        let n=Math.round(w/7.66)
        for(let i=0;i<n;i++){
          let x=(i+.5)*w/n-w*.5
          B(x,2.234,k*3.208,w/n-.993,3.292,.101,0x603126,'brick')
          B(x+w*.463/n,2.263,k*3.281,.642,4.509,.342,0x753d2b,'brick')
        }
      }
    })
  }
  feature(at(rail,40.19,0),17,lod=>{
    B(0,4.445,0,23.643,.177,6.01,iron,'metal')
    for(let k of both){
      B(0,5.081,3.106*k,23.613,1.323,.192,0x494f4e,'metal')
      B(0,5.748,3.106*k,23.729,.122,.267,0x242728,'metal')
      B(0,4.424,3.106*k,23.729,.142,.295,iron,'metal')
      if(lod<2){
        B(0,4.351,1.602*k,2.325,.038,.276,0xffc884,'lamp')
        for(let j=-10;j<=10;j++){
          B(j*1.114,5.081,3.226*k,.057,1.264,.125,iron,'metal')
          if(!lod)for(let y of [4.733,5.384])B(j*1.114,y,3.301*k,.095,.094,.05,0x6f6761,'metal')
        }
      }
    }
  })
}
bridge()
passage(orient(last,74.473,-6.675,PI),10.857,35,4)
passage(at(first,88.817,6.641),12.584,29,5)
feature(at(last,86.3,11.17),52,()=>{
  B(0,.007,0,123,.107,9.293,ash,'paving')
  B(-31,.039,6,17.61,.072,11.869,0xa79c89,'paving')
})
feature(at(last,84.444,-8.487),37,()=>B(0,.009,0,66,.097,3.841,0xa19c94,'paving'))
feature(at(last,114.2,-15.115),21,()=>B(0,.026,0,7.684,.104,16.824,0x968b7c,'paving'))
trees(viaduct,[[8,15,8.8],[17,14,11.9],[23,-16,8.7],[41,-9.8,11.6],[53,14,8.2],[45,23,8],[66,24,8.5]])
trees(first,[[33,-8.62,8.81],[42,-10.135,6.7],[55,-13.736,11.52],[8,13.962,8.1],[138,-25,6.6]])
trees(last,[[41.673,9.762,7.623],[48.856,15.196,8.412],[66.5,12.142,6.221],[83.486,12.8,7.3],[138.753,11.937,7.2],[145.636,18.288,8.738],[151.262,29.615,7.43],[115.971,-9.531,6.723],[128.544,-10.133,8.579]])

atlas.albany={plots,fixtures,surfaces,street,butts,door:at(last,122.58,12.71)}
})()
