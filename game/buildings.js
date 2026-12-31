// Street elevations and landmarks. All measurements in metres in each lot's local frame.
;(() => {
'use strict'
const pi = Math.PI, sides = [-1, 1]
const stone = 0xc6ab89, sandstone = 0x9c6b54, pale = 0xf5edd9, cream = 0xe2d6c1, slate = 0x42434c,
  lead = 0x606364, iron = 0x282e36, brass = 0xdeae68, dark = 0x212126, red = 0xb5242c,
  glass = 0x355063, tint = 0x407173, cement = 0xa9a396, black = 0x162128, oak = 0x6a442e
const stucco = [0xefe6d6,0xe8e5da,0xe0dcca,0xebdec4,0xd5cbae,0xf3ebdb]
const brick = [0xa0583c,0x884a39,0x7e493f,0x964e39,0x8d503f,0xb06c49]
const doors = [0x245456,0x294366,0x333236,0x893839,0x476747,0xcd9b4d,0x584637,0x69354a]
const panes = [0x435361,0x384959,0x566370,0x495d65,0x2f4452,0x465463,0x44565b]
const awnings = [0x183b3c,0x223549,0x783341,0x2d3335,0x255469,0xa64f31,0x42554b,0x3d4440,0x6f4443,0x1a4b4f]
const parade = ['R O W A N','MILLINERY','G. SALTER & SON','COUNTY CAMERAS','FIELDING','KISMET','Fern & Bell','JUNO','THE PRINT ROOM','Higher Ground','SUNDAY','Wren Books','POMONA','SPENCER','Cast on','SIXES','Elliot Shoes','ALTO','Crown & Thimble','OCEAN','T W I L L','OPTICIANS','The Bread House','No. 12']
const town = ['PASTA CLUB','SOUND CHECK','STAR NAILS','PHONE FIX','CHAI STOP','EURO FOOD','WOK 2 GO','CROWN FISH BAR','NIGHT OWL','BARBERS','FRESH CUTS','LATE SHOP','PRINT 4 U','BEAN THERE','THE SPIN CYCLE','MINT LEAF','CAFE 97','PIZZA PAN','STUDENT LETS','MOON PALACE','DANCING WOK','VINYL VAULT']
const pubs = ['The Silver Birch','The Rising Tide','The Lamb & Flag','The Turnpike','The Cuckoo','The Split Second','The Gatehouse','The Ninth Earl','The Two Crows']
const X = (i,n,w) => ((i+.5)/n-.5)*w
const count = (w,k) => Math.max(1, Math.round(w/k))

const faces = new WeakMap()
function flanked(b,s) {
  let v=faces.get(b)
  if (!v) {v={};faces.set(b,v)}
  if (v[s]!==undefined) return v[s]
  const x=b.x+Math.cos(b.yaw)*s*(b.w*.5+.8),z=b.z+Math.sin(b.yaw)*s*(b.w*.5+.8)
  return v[s]=atlas.buildings.some(a=>a!==b&&Math.abs(x-a.x)+Math.abs(z-a.z)<(a.d+a.w)&&
    Math.abs((x-a.x)*Math.cos(a.yaw)+(z-a.z)*Math.sin(a.yaw))<a.w*.5&&
    Math.abs((z-a.z)*Math.cos(a.yaw)-(x-a.x)*Math.sin(a.yaw))<a.d*.5)
}

// West porch. Two intersecting arcs give the window heads their point.
// The flattened entrance has a steeper return and a much lower crown.
// Share these few profiles across the entire ruin, including the shadows.
function cutStone(low,n=7){
  const ring=[],corner=[],pane=[]
  function quad(m,a,b,c,d){
    const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2]
    const n=[y*w-z*v,z*u-x*w,x*v-y*u],l=Math.hypot(...n)
    if(l<1e-7)return
    for(const p of d?[a,b,c,a,c,d]:[a,b,c])m.push(...p,n[0]/l,n[1]/l,n[2]/l)
  }
  for(const s of sides){
    function point(t,z,scale=1){
      const a=t*pi/3,u=1-t
      const x=low?(u*u*u+3*u*u*t+1.47*u*t*t)*.5:Math.cos(a)-.5
      const y=low?1.72*u*u*t+1.89*u*t*t+t*t*t:Math.sin(a)/Math.sqrt(.75)
      return [x*s*scale,y*scale,z]
    }
    for(let j=0;j<n;j++){
      const t=(j+(s<0?1:0))/n,u=t+s/n
      const a=point(t,-.5),b=point(u,-.5),c=point(t,-.5,1.115),d=point(u,-.5,1.115)
      const rear=p=>[p[0],p[1],.5],cap=p=>[p[0],1.022,p[2]]
      quad(ring,a,c,d,b);quad(ring,rear(a),rear(b),rear(d),rear(c))
      quad(ring,a,b,rear(b),rear(a));quad(ring,c,rear(c),rear(d),d)
      quad(corner,a,cap(a),cap(b),b);quad(corner,rear(a),rear(b),cap(rear(b)),cap(rear(a)))
      quad(corner,a,b,rear(b),rear(a));quad(pane,[0,0,-.5],b,a)
    }
  }
  if(n<7){G.define('towerFoil',ring);return}
  G.define(low?'porchRib':'towerRib',ring)
  G.define(low?'porchHead':'towerHead',corner)
  if(!low)G.define('towerPane',pane)
}
cutStone(false);cutStone(true);cutStone(false,3)
// Wall coordinates are measured from the west face. The dial and the
// hands in details.js must agree at all three drawing distances.
const dial=atlas.saintsClock={north:14.34,east:d=>d*.55+14.07,height:19.118}
// All Saints, Priory Terrace. Reuse the same leaded-light profile in
// both tiers, even when the columns project to less than one pixel.
// This saves a separate set of boxes for each little piece of tracery.
;(()=>{
  const aperture=[],frame=[],rose=[],disc=[],{cos,sin,abs,sqrt}=Math
  function face(m,a,b,c){
    m.push(...a,0,0,0,-1,...b,0,0,0,-1,...c,0,0,0,-1)
  }
  function quad(m,a,b,c,d){face(m,a,b,c);face(m,a,c,d)}
  const point=(k,s)=>{
    const a=k*pi/3
    return [s*(cos(a)-.5),.685+.315*sin(a)/sqrt(.75)]
  }
  quad(aperture,[-.5,0],[.5,0],[.5,.685],[-.5,.685])
  for(const s of sides){
    for(let i=0;i<6;i++)face(aperture,[0,.685],point(i/6,s),point((i+1)/6,s))
  }
  function strip(m,a,b,h){
    const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)
    const pt=(p,s)=>[p[0]+s*dy/l*h,p[1]-s*dx/l*h]
    quad(m,pt(a,-1),pt(b,-1),pt(b,1),pt(a,1))
  }
  // The verticals and paired curved heads divide one large opening into five.
  for(let j=-2;j<=2;j++){
    const u=j*.2,base=.613-.048*abs(j)
    for(let s of sides){
      let p=[u+s*.098,base]
      if(s>0||j===-2)strip(frame,[p[0],0],p,.018)
      for(let i=1;i<=4;i++){
        const a=point(i/4,s),q=[u+a[0]*.196,base+(a[1]-.685)*.392]
        strip(frame,p,q,.012);p=q
      }
    }

  }
  const radial=(t,r)=>[sin(t)*r,cos(t)*r]
  function ring(x,y,r,k,n,m=rose){
    const p=(i,d)=>[x+sin(i*2*pi/n)*d,y+cos(i*2*pi/n)*d]
    for(let i=0;i<n;i++)quad(m,p(i,r),p(i+1,r),p(i+1,r-k),p(i,r-k))
  }
  for(const s of sides){
    ring(.199*s,.741,.072,.02,10,frame)
    ring(.351*s,.667,.058,.018,10,frame)
    strip(frame,[s*.101,.637],[s*.127,.783],.012)
    strip(frame,[s*.127,.783],[s*.191,.837],.012)
  }
  ring(0,.816,.099,.019,14,frame)
  for(let i=0;i<40;i++)face(disc,[0,0],radial(i*pi/20,.5),radial((i+1)*pi/20,.5))
  G.define('parishDial',disc)
  ring(0,0,.5,.025,48);ring(0,0,.185,.019,24)
  for(let i=0;i<12;i++){
    let t=i*pi/6,[x,y]=radial(t,.363)
    ring(x,y,.099,.019,12)
    strip(rose,radial(t,.176),radial(t,.27),.011)
    for(const k of sides){
      strip(rose,radial(t,.22),radial(t+k*.26,.338),.012)
      strip(rose,radial(t+k*.26,.338),radial(t+k*.26,.49),.009)
    }
  }
  for(let j=0;j<6;j++)ring(...radial(j*pi/3,.11),.057,.017,8)
  G.define('parishLight',aperture);G.define('parishBars',frame);G.define('parishRose',rose)
})()
// Register fixed light sources once. Re-recording a cell must never add bulbs.
for(const b of atlas.buildings)if(b.type==='ruins'||b.type==='cathedral'){
  const lamps=b.type==='ruins'
    ?[[-5,3.6,-3,2.05],[5,3.6,-3,2.05],[0,11,-3,2.2],[-13,2.5,1.4,1.74],[13,2.5,1.4,1.74],
      [0,4.1,9,1.25],[-21,4,24,2],[21,4,24,2],[21,4,39,2],[-21,4,39,2],[0,3,49,2.35],
      [-11.3,2.88,28.7,1.99],[11.3,2.88,28.7,1.99],[-5.1,3.63,46.14,1.86],[5.1,3.63,46.14,1.86],
      [0,5.7,16.28,2.14]]
    :[[-22.95,9.6,4.36,3.15],[-11,5.3,-3.2,2.15],[10,5.3,-3.2,2.15],[0,3.9,-2,1.6]]
  const a=Math.cos(b.yaw),c=Math.sin(b.yaw)
  b.floodlights=lamps.map(([x,y,z,p])=>[b.x+x*a-(z-b.d/2)*c,y,b.z+x*c+(z-b.d/2)*a,p])
}
// Local layout shared with the walkable nave. +X is north and +Z is east.
// A shorter southern aisle keeps the tower off the centre line.
const ruinPlan=atlas.stMichaels={
  // x,z start and end, number of bays, eaves, lights per opening, glazing.
  walls:[
    [-15.93,6.18,-10.3,5.43,1,9.47,4,true],[-10.3,5.43,-4.01,5.43,1,12.06,4],
    [4.01,4.95,10.69,4.95,1,12.41,5],[10.69,4.95,17.35,4.95,1,10.86,5],
    [17.35,4.95,17.35,16.88,2,10.86,4],[17.35,16.88,17.35,29.06,2,11.43,5],
    [17.35,29.06,17.35,47.96,3,12.7,5],
    [17.35,47.96,8.46,47.96,1,12.7,7],[8.46,47.96,3.41,57.11,1,14.65,7],
    [3.41,57.11,-3.41,57.11,1,14.65,5],[-3.41,57.11,-8.46,47.96,1,14.65,7],
    [-8.46,47.96,-15.93,47.96,1,11.62,5],[-15.93,47.96,-15.93,27.21,3,11.62,5],
    [-15.93,27.21,-15.93,18.96,1,10.56,5],[-15.93,18.96,-15.93,6.18,2,9.47,4,true]
  ],
  benches:[[-9.27,19.84],[9.27,19.84],[-9.27,32.18],[9.27,32.18],[-9.27,44.52],[9.27,44.52]],
  bases:sides.flatMap(s=>[15.26,22.48,29.7,36.92,44.14].map(z=>[s*5.67,z]))
}

window.building = function (b,lod) {
  const {box:B,cyl:C,cone:K,ball:E,roof:R,push:T,pop:P,sign:S} = G
  const {w,d,h,type,name} = b, W=w/2, D=d/2, near=lod===0, far=lod===2
  const random = G.rand(b.seed|0), pick=a=>a[Math.floor(random()*a.length)]
  const masonry=pick(brick), white=pick(stucco), roof=pick([slate,0x504c4c,0x493f42,0x675451])
  const label = (x,y,z,width,height,text,bg=iron,fg=pale,yaw=0) => {
    if (!near || !text) return
    S(x,y,z,width,height,text,bg,fg,yaw)
  }
  const bar=(y,height,z,depth,color,width=w,x=0,mat='plain')=>B(x,y,z,width,height,depth,color,mat)
  const wall=(height,color,mat='stone',z=0,depth=d-z,width=w,x=0)=>B(x,height/2,z+depth/2,width,height,depth,color,mat)
  const pane=(x,y,z,ww,hh,c=glass,mat='sash')=>B(x,y,z,ww,hh,.09,c,mat)
  const column=(x,y,z,width,height,c=pale) => {
    C(x,y+height/2,z,width,height,width,c,'stone')
    if (!near) return
    for (const side of sides) {
      const Y=y+height*(side+1)/2
      B(x,Y-.09*side,z,width*1.38,.18,width*1.38,c,'stone')
      C(x,Y-.26*side,z,width*1.19,.17,width*1.19,c,'stone')
      C(x,Y-.44*side,z,width*1.07,.055,width*1.07,stone,'stone')
    }
  }
  // Each arch is a full round light on a rectangular opening. The lower half is hidden.
  function arch(x,z,base,ww,hh,c=glass,mat='glass',border=cream) {
    const r=ww/2, spring=base+hh-r
    C(x,spring,z,ww,0.14,ww,c,mat,0,pi/2)
    B(x,(spring+base)/2,z,ww,spring-base+.01,.15,c,mat)
    if (!near) return
    if (border) {
      C(x,spring,z+.055,ww+.27,.12,ww+.27,border,'stone',0,pi/2)
      for (const s of sides) B(x+s*(r+.05),(spring+base)/2,z,.12,spring-base,.105,border,'stone')
      B(x,spring+r,z-.06,.22,.32,.16,border,'stone')
    }
    B(x,spring,z-.09,ww,.075,.085,cream)
    B(x,base+hh*.5,z-.09,.055,hh,.08,cream)
  }
  function chimney(x,y,z,c=masonry) {
    B(x,y+.8,z,.92,1.8,.75,c,'brick')
    if (!near) return
    B(x,y+1.57,z,1.04,.16,.88,stone,'stone')
    for (const s of sides) C(x+.23*s,y+1.94,z,.24,.54,.24,0xa36246,'stone')
  }
  function bin(x,z,c) {
    B(x,.63,z,.54,.89,.55,c)
    B(x,1.1,z,.59,.09,.61,c)
    for (const s of sides) C(x+s*.264,.219,z+.155,.197,.075,.197,iron,'plain',0,0,pi/2)
  }
  function merchandise(x,pw,s,i,text) {
    const barista=/CHAI|BEAN|PIZZA|WOK|PASTA|CAFE|MINT|FISH|PALACE|Ground|Bread/.test(text)
    const shopkeeper=type==='highstreet'
    const warm=0xffc179, redcard=0x9d3437
    const post=(u,y,ww,hh,colour,mat='plain')=>B(x+pw*u,y,-.474,ww,hh,.02,colour,mat)
    if(pw<1.1)return
    // The window graphics sit just behind the mullion. Keep them shallow to
    // preserve the illusion when the camera travels along the facade.
    if(barista) {
      const bulb=x+s*pw*.26
      B(bulb,2.089,-.485,.017,.42,.018,iron,'metal')
      K(bulb,1.928,-.49,.34,.24,.029,0xf8a553,'lamp')
      B(bulb,1.804,-.494,.32,.055,.038,warm,'lit')
      post(0,.877,pw,.32,oak,'wood')
      post(0,1.06,pw,.046,brass)
      for(let j=0;j<3;j++) post(-s*.264,1.097+j*.097,.181,.082,cream)
      if(s===1)label(bulb,1.49,-.501,.82,.29,'LUNCH',iron,pale)
    } else if(s===1) {
      const stock=[0xb06950,0xc79053,0xd6c290,0x69908c,0xa35d61]
      post(0,.857,pw,.086,stone)
      for(let j=0;j<5;j++) {
        const tall=.18+.16*((i+2*j)%3)
        post(X(j,5,.86),.91+tall*.5,pw*.138,tall,stock[(j+i)%5])
      }
      if(shopkeeper)post(0,1.48,pw,.065,stone)
      else post(0,2.5,pw*.47,.038,warm,'lamp')
    } else {
      const promo=shopkeeper?'2 FOR 1':i%2?'SALE':'20% OFF'
      post(-.24,1.67,pw*.36,.99,redcard)
      label(x-pw*.24,1.72,-.497,pw*.344,.239,promo,redcard,pale)
      post(.23,1.39,.071,.91,lead,'metal')
      post(.23,.88,pw*.31,.124,stone)
      post(.23,1.79,pw*.28,.43,cream,'cloth')
      post(.23,1.56,pw*.27,.041,warm,'lamp')
    }
  }
  function shop(x,u,i,text,paint,awning,pub=false) {
    if (!near) {B(x,1.82,-.035,u-.08,3.63,.29,paint);pane(x,1.59,-.18,u-.52,2.34,glass,'glass');return}
    const edge=u*.5, door=Math.min(1.33,u*.25), pw=(u-.65-door)*.5
    B(x,1.82,-.08,u-.04,3.49,.29,paint,'wood')
    bar(3.56,.13,-.29,.34,paint,u-.02,x)
    bar(3.45,.055,-.36,.25,brass,u-.12,x)
    bar(2.86,.09,-.29,.34,black,u-.02,x)
    label(x,3.16,-.245,u-.54,.48,text,paint,pub?brass:pale)
    // A threshold set back from the two projecting shop windows.
    B(x,.19,-.36,door,.2,.52,cement,'stone')
    B(x,1.52,-.251,door,2.52,.08,dark)
    pane(x,1.62,-.3,door-.18,1.97,tint,'display')
    B(x-door*.31,1.24,-.37,.052,.49,.065,brass,'metal')
    for(const s of sides) {
      const xx=x+s*(door+pw+.1)*.5
      B(xx,1.46,-.303,pw+.13,2.71,.21,paint,'wood')
      pane(xx,1.66,-.419,pw,2.02,pub?0x563929:glass,'display')
      bar(2.32,.074,-.483,.1,paint,pw,xx)
      bar(.6,.09,-.48,.19,paint,pw+.12,xx)
      B(xx,1.66,-.498,.059,2,.09,paint)
      B(x+s*(edge-.125),1.48,-.23,.22,2.8,.42,paint,'wood')
      if (pub) {
        bar(1.28,.47,-.468,.04,0xaf945a,pw,xx)
        E(x+s*(edge-.125),2.19,-.55,.33,.49,.33,0xffcb85,'lamp')
        label(xx,1.31,-.507,pw-.2,.28,s>0?'REAL ALE':'SUNDAY ROAST',0xaf945a,iron)
      } else merchandise(xx,pw,s,i,text)
    }
    if((b.seed+i)%3===1)label(x,1.69,-.367,.54,.211,'OPEN',0x2a4c42,pale)
    if (awning) {
      B(x,2.74,-.76,u-.45,.08,1.17,paint,'cloth',0,-.28)
      B(x,2.48,-1.31,u-.45,.21,.08,paint,'cloth')
      for(let k=0;k<6;k++) B(x+X(k,6,u-.45),2.78,-.76,(u-.45)/15,.023,1.16,pale,'cloth',0,-.28)
    } else if (i%3===0||pub) {
      const xx=x+edge-.23
      B(xx,3.59,-.94,.055,.085,1.4,black,'metal')
      B(xx,3.04,-1.01,.13,1.02,.94,paint)
      for(const s of sides) label(xx+.086*s,3.04,-1.01,.86,.44,pub?'PUB':text.replaceAll(' ','').slice(0,5),paint,brass,pi*s/2)
    }
  }
  function street() {
    const pub=type==='pub', retail=type!=='regency', coated=type==='regency'||type==='shops'
    const units=count(w,7.35), u=w/units, n=pub?count(w,2.4):units*(u<6.2||!near?2:3)
    const levels=Math.max(1,count(h-3.67,3.14)), fh=(h-3.67)/levels
    const color=coated?white:masonry, trim=coated?pale:stone, base=coated?cream:sandstone
    const paint=pick(awnings)
    wall(h,color,coated?'stone':'brick')
    R(0,h+.93,D,w,1.88,d+.15,roof,'slate')
    bar(h,.32,D,d+.55,trim,w+.19)
    bar(3.68,.3,-.12,.69,trim,w+.08)
    if (far) {
      if(retail) bar(1.74,3.51,-.085,.37,paint)
      for(let r=0;r<Math.min(3,levels);r++) bar(3.68+fh*(r+.5),fh*.42,-.058,.15,0x747371,w-.46)
      return
    }
    // Parapet and base. A separate high parapet conceals most of the pitched roof.
    bar(h+.35,.6,0,.4,color)
    bar(h+.7,.12,0,.55,trim)
    if(near) {
      bar(h-.32,.12,-.09,.22,base)
      bar(h-.17,.088,-.12,.36,cream)
      bar(3.89,.1,-.16,.49,trim)
      bar(.41,.64,.03,.26,base)
      if (coated&&!retail) for(let j=1;j<8;j++)bar(.37+j*.39,.026,-.02,.12,0xbaae9d)
      for(let i=0;i<=units;i++) {
        const x=(i/units-.5)*(w-.36)
        B(x,1.92,-.13,.38,3.55,.31,trim,'stone')
        if(i%2===0) B(x,1.79+h/2,-.076,.084,h-3.5,.14,coated?cream:iron,'metal')
      }
    }
    for (let i=0;i<units;i++) {
      if (i%2===0) chimney(X(i,units,w)-u*.4,h+.99,D,color)
      const x=X(i,units,w)
      const words=pub?pubs:coated?parade:town
      const selection=((b.seed>>>6)+7*i)%words.length
      const c=pub?paint:awnings[selection%awnings.length]
      const central=i===Math.floor(units/2)
      const text=pub&&!central?(i%2?'REAL ALES':'FREE HOUSE'):name&&central?name:words[selection]
      if (retail) shop(x,u,i,text,c,((i+b.seed)%3)===0&&!pub,pub)
      else {
        const dx=x+u*.29
        arch(dx,-.11,.35,1.44,2.98,glass,'glass',trim)
        B(dx,1.45,-.22,1.23,2.23,.097,doors[((b.seed>>>0)+i)%doors.length],'wood')
        if(near) {
          B(dx,.22,-.42,1.77,.31,.93,cement,'stone')
          B(dx,.38,-.26,1.6,.24,.55,cream,'stone')
          B(dx,1.17,-.28,.38,.092,.08,brass,'metal')
          E(dx-.42,1.41,-.32,.094,.094,.094,brass,'metal')
          label(dx,2.11,-.279,.31,.19,''+((b.seed>>>8)%65+2*i+1),dark,brass)
        }
        for(const s of sides) pane(x+u*(-.144+.135*s),1.92,-.04,u*.198,2.19,glass)
      }
    }
    const ww=Math.min(1.36,w/n*.59), balconies=coated&&levels>1&&(b.seed&3)!==0
    for (let r=0;r<levels;r++) {
      const y=3.67+(r+.46)*fh, hh=fh*(r===0?.73:r===levels-1?.53:.64)
      for(let i=0;i<n;i++) {
        const x=X(i,n,w)
        pane(x,y,-.05,ww,hh,pick(panes))
        if(!near) continue
        B(x,y-hh/2-.06,-.11,ww+.28,.125,.31,trim,'stone')
        if (!r || !coated) {
          B(x,y+hh/2+.1,-.088,ww+.29,.19,.26,trim,'stone')
          if (coated&&(b.seed&4)) R(x,y+hh/2+.41,-.118,.29,.44,ww+.38,trim,'stone',pi/2)
        }
      }
    }
    if (near&&balconies) {
      bar(4.04,.14,-.38,.91,trim)
      bar(4.91,.068,-.8,.071,iron)
      bar(4.18,.042,-.8,.048,iron)
      B(0,4.55,-.8,w,.79,.037,iron,'rail')
    }
    if (near) {
      const rear=count(w,4.2)
      for (let i=0;i<rear;i++) for(let r=0;r<=levels;r++) pane(X(i,rear,w),1.81+r*fh,d+.038,ww*.91,1.78,glass)
      for (const s of sides) if(!flanked(b,s)) for(let r=0;r<=levels;r++)
        for (let i=0;i<count(d,4.5);i++) B(s*(W+.016),1.71+r*fh,(i+.5)*d/count(d,4.5),1.13,1.64,.045,glass,'sash',s*pi/2)
    }
  }
  function houses() {
    const farm=type==='farm', cottage=type==='cottage', singles=farm||cottage
    const units=singles?1:count(w,5.54), u=w/units
    const c=cottage||b.seed%7===0?white:masonry
    const pitch=singles?Math.min(3.5,d*.3):2.35
    wall(h,c,c===white?'stone':'brick')
    bar(h-.13,.25,D,d+.36,iron,w+.063)
    R(0,h+pitch*.5,D,w,pitch,d+.23,roof,'slate')
    if(far) {
      for(let i=0;i<Math.min(3,units);i++)chimney(X(i,Math.min(3,units),w),h+pitch-.57,D)
      bar(h*.7,.89,-.06,.13,0x665e58,w-.61)
      return
    }
    const bay=!singles&&(b.seed&3)!==0
    bar(.35,.55,-.04,.15,0x65544a)
    for (let i=0;i<units;i++) {
      const x=X(i,units,w), side=i%2===0?1:-1, dx=x+u*.288*side
      const wx=x-u*.136*side, cDoor=doors[(b.seed+3*i)%doors.length]
      if (i%2===0) chimney(x-u*.447*side,h+pitch-.48,D,c)
      const wy=h*.714
      pane(wx,wy,-.048,1.41,1.61,pick(panes))
      pane(dx,wy,-.048,1.04,1.61,pick(panes))
      B(dx,1.34,-.052,1.31,2.44,.21,0x453a38)
      B(dx,1.38,-.139,1.04,2.3,.084,cDoor,'wood')
      if(!near) {pane(wx,1.71,-.059,2.02,1.97,pick(panes));continue}
      B(dx,.22,-.33,1.35,.25,.59,cement,'stone')
      B(dx,2.68,-.062,1.41,.21,.31,cream,'stone')
      B(dx,1.09,-.189,.32,.084,.06,brass,'metal')
      pane(dx,1.89,-.173,.63,.83,pick(panes))
      B(wx,wy-.87,-.08,1.62,.13,.24,cream,'stone')
      B(dx,wy-.87,-.08,1.25,.13,.24,cream,'stone')
      B(wx,wy+.91,-.06,1.65,.23,.15,stone,'stone')
      B(dx,wy+.91,-.06,1.31,.23,.15,stone,'stone')
      if (bay) {
        B(wx,1.56,-.36,2.28,3.05,.83,c,c===white?'stone':'brick')
        pane(wx,1.68,-.797,1.91,1.8,pick(panes))
        for(const sign of sides) B(wx+sign*1.145,1.68,-.457,.56,1.8,.055,glass,'sash',sign*pi/2)
        B(wx,2.69,-.38,2.59,.17,1.21,cream,'stone')
        B(wx,2.99,-.42,2.53,.15,1.17,roof,'slate',0,-.38)
      } else {
        pane(wx,1.69,-.083,1.83,1.86,pick(panes))
        B(wx,.71,-.14,2.07,.18,.33,cream,'stone')
      }
      B(x+u*.469*side,h*.5,-.076,.1,h,.115,iron,'metal')
      for (const xx of [wx,dx]) for (const y of [1.71,wy]) pane(xx,y,d+.036,1.37,1.58,glass)
      if ((i+b.seed)%3===0) {
        bin(x-u*.404*side,-.49,(i+b.seed)%2?0x325440:0x34404b)
      } else if((i+b.seed)%7===0) {
        B(dx,2.87,-.63,.085,1.05,1.25,0x8c2738)
        for(const s of sides) label(dx+.058*s,3,-.63,1.19,.62,'TO LET',0x8c2738,pale,s*pi/2)
      }
    }
    if (singles) {
      for(const s of sides) for (const y of [1.7,h*.72]) pane(s*W*.74,y,-.061,1.31,1.38,glass)
      if (near) {
        for(const s of sides) B(w*.284+s*.8,1.42,-.74,.14,2.84,.14,oak,'wood')
        B(w*.284,2.89,-.41,2.04,.18,1.52,roof,'slate',0,-.25)
      }
    }
  }
  function shed() {
    wall(h,masonry,'brick')
    R(0,h+1.09,D,w,2.22,d+.15,lead,'metal')
    bar(h-.1,.29,D,d+.19,slate)
    if(far)return
    const n=count(w,7.9)
    for(let i=0;i<n;i++) {
      const x=X(i,n,w)
      B(x,2.32,-.09,w/n*.69,4.41,.22,iron,'metal')
      if (near) {
        B(x,2.3,-.221,w/n*.64,4.22,.08,lead,'metal')
        for(let j=0;j<13;j++) B(x,.39+.31*j,-.274,w/n*.64,.038,.045,slate,'metal')
      }
      pane(x,h-.91,-.046,w/n*.71,.79,glass,'glass')
    }
  }
  function pumpRooms() {
    // HE 1381439. Twelve central columns, two flanking pairs, two pavilions.
    const run=w*.568, col=0xb98062, stone=0xd1b291, range=w*.746, wing=w*.127
    wall(10.21,stone,'stone',3.26,d-3.26,range)
    R(0,11.51,D+1.59,range+.18,2.76,d-3.19,slate,'slate')
    for (const [y,h,z,d] of [[5.42,.32,1.63,3.49],[6.04,1.04,1.68,3.64],[6.64,.24,1.67,3.87],[7.48,.15,1.75,3.99],[10.26,.34,3.27,.98]])
      bar(y,h,z,d,pale,range+.12)
    for (let i=0;i<12;i++)column(X(i,12,run),.55,.42,.61,4.87,col)
    for(const sign of sides) {
      for(let j=0;j<2;j++)column(sign*(run*.5+.67+j*1.66),.55,.42,.62,4.87,col)
      const centre=sign*(W-wing*.5)
      wall(7.31,stone,'stone',.11,d-.11,wing,centre)
      R(centre,8.3,D,d,2.11,wing+.14,slate,'slate',pi*.5)
      bar(6.77,.38,D,d+.73,pale,wing+.14,centre)
      bar(7.66,.24,0,.51,pale,wing+.27,centre)
      if(far){
        for(let j=0;j<3;j++)B(centre+X(j,3,wing*.97),3.5,-.04,wing*.22,4.98,.15,glass,'sash')
        for(let j=0;j<6;j++)B(sign*(W+.08),3.56,D+1+X(j,6,d-4),.14,4.86,2.35,glass,'sash')
      }else{
        for(let i=0;i<3;i++){
          let x=centre+X(i,3,wing*.97)
          arch(x,-.04,.99,wing*.22,5,glass,'sash',pale)
          B(x+wing*.16,3.6,-.025,.31,6,.34,cream,'stone')
        }
        T(sign*W,0,D+1,sign*pi*.5)
        for(let k=0;k<6;k++)arch(X(k,6,d-4),-.08,1.13,2.35,5.04,glass,'sash')
        bar(.67,.55,-.06,.55,cream,d-2)
        bar(6.83,.22,-.06,.46,cream,d-2)
        P()
      }
    }
    if(far){
      for(let i=0;i<9;i++)for(const y of [2.88,8.51])
        B(X(i,9,range),y,3.16,1.84,y>5?2.4:3.57,.2,glass,'sash')
      return
    }
    for(let i=0;i<4;i++)bar(.106+i*.11,.14,.91+.16*i,5.14-.32*i,stone,range+.14)
    for(let i=0;i<9;i++){
      let x=X(i,9,range)
      pane(x,8.51,3.18,1.76,2.43,glass,'sash')
      bar(7.21,.18,3.12,.41,cream,2.19,x)
      if(!i||i===4||i===8){
        B(x,2.19,3.14,2.23,3.57,.23,0x234937,'wood')
        for(const sign of sides)pane(x+sign*.49,2.64,2.97,.77,1.81,glass,'glass')
        pane(x,4.52,3.09,2.18,.74,glass,'sash')
      }else pane(x,2.87,3.15,1.92,3.54,glass,'sash')
    }
    label(0,6.03,-.167,12,.62,'R O Y A L   P U M P   R O O M S',pale,iron)
    for(let i=0;i<17;i++)bar(7.07,.79,.24,.53,cream,.49,X(i,17,range))
    if(near){
      for(let i=0;i<78;i++)C(X(i,78,range),7.1,.21,.116,.72,.116,pale,'stone')
      for(let i=0;i<35;i++)if(Math.abs(X(i,35,range))>6.2)bar(6.04,.79,-.149,.19,cream,.31,X(i,35,range))
      for(let k of sides){
        let x=k*range*.465
        B(x,3.34,.018,1.06,3.24,.102,k===1?0x305e61:0x963825)
        label(x,4.3,-.061,.87,.44,k===1?'SPA':'ART',k===1?0x305e61:0x963825,pale)
      }
    }
  }
  function clock(x,y,z,r) {
    C(x,y,z,2.29*r,.23,2.29*r,iron,'metal',0,pi/2)
    C(x,y,z-.1,2*r,.22,2*r,pale,'lamp',0,pi/2)
    if(far)return
    for(let i=0;i<12;i++) {
      const a=pi*i/6
      B(x-r*.84*Math.sin(a),y+r*.84*Math.cos(a),z-.225,r*.061,r*.173,.065,black,'plain',0,0,a)
    }
    B(x+r*.23,y+r*.21,z-.24,r*.082,.692*r,.084,iron,'plain',0,0,-.82)
    B(x-r*.32,y+r*.12,z-.251,.078*r,.78*r,.084,black,'plain',0,0,1.18)
  }
  function townHall() {
    const c=0xa54e38
    wall(h,c,'brick',1.92)
    bar(h,.49,D+1,d-1.41,cream,w+.19)
    R(0,h+1.73,D+1,w,3.5,d-1.5,slate,'slate')
    const tx=-W+3.55 // southern end, not the middle, of the west elevation
    wall(23.9,c,'brick',0,8.5,6.7,tx)
    wall(14.9,stone,'stone',0,4.7,7.42)
    for(const y of [5.05,12.93,15.06])bar(y,.35,1.2,2.9,cream,w+.06)
    T(tx,0,0)
    for(const y of [15.62,19.21,23.84])bar(y,.35,4.24,9.06,cream,7.26)
    K(0,26.41,4.2,8.9,5.4,8.9,slate,'slate')
    C(0,28.59,4.2,2.79,3.01,2.79,cream,'stone')
    E(0,30.1,4.2,3.12,2.17,3.12,slate,'metal')
    C(0,31.89,4.2,.13,2.22,.13,brass,'metal')
    for(let j=0;j<4;j++) {
      T(0,0,4.24,pi/2*j)
      clock(0,21.56,j%2?-3.41:-4.28,1.56)
      P()
    }
    P()
    for(const s of sides) {
      const x=s*(W-3.14)
      wall(15.62,c,'brick',.7,6.51,6.28,x)
      R(x,17.22,4.09,6.93,3.34,6.93,slate,'slate',pi/2)
      if(far)continue
      arch(x,.6,1.34,3.44,3.46)
      arch(x,.59,6.41,3.4,5.38)
      for (let j=0;j<3;j++) {
        const xx=s*(4.95+3*j)
        arch(xx,1.76,.85,1.91,3.52)
        arch(xx,1.76,6.34,1.91,5.38)
      }
      for (const t of sides) {
        const xx=x+t*2.67
        B(xx,8,.44,.65,15.98,.63,stone,'stone')
        C(xx,16.65,.44,.52,1.54,.52,cream,'stone')
        E(xx,17.41,.44,.74,.76,.74,cream,'stone')
        B(tx+s*3.13,12.01,4.25+t*4.03,.62,23.95,.83,cream,'stone')
        K(tx+s*3.13,25.38,4.25+t*4.03,.98,3.21,.98,stone,'stone')
      }
      T(s*W,0,D+1.5,s*pi*.5)
      for(const y of [5.04,12.96])bar(y,.39,-.09,.49,cream,d-2.1)
      for(let i=0;i<6;i++)for(const y of [1,6.19])arch(X(i,6,d-2),-.11,y,1.92,y===1?3.41:5.52)
      P()
    }
    if(far)return
    for(let i=0;i<3;i++) {
      arch((i-1)*1.73,-.12,6.56,1.42,5.16)
      pane(tx+(i-1)*1.53,17.36,-.04,.84,2.18)
    }
    arch(0,-.12,.36,3,4.39,oak,'wood')
    bar(5.21,.67,-.73,2.39,pale,8.55)
    for(let s of sides)for(let x of [1.71,3.32,3.86]){
      column(x*s,-1.62,.72,.43,4.18,cream)
      column(x*s,-.39,.72,.43,4.18,cream)
      column(x*s,-.43,6.14,.46,6.18,pale)
    }
    label(0,5.21,-1.96,5.17,.57,'TOWN HALL',stone,iron)
    for(let i=0;i<6;i++)bar(.12+.12*i,.16,-.64+.1*i,1.72-.2*i,cement,5.14)
  }
  function saints() {
    // West porch in the bell tower, not the centre of the nave. The survey
    // gives the four stages, 145 ft and the window counts. See NIGHTLIGHT.md.
    const c=0x96674f, detail=0xb88968, arris=0xcaa27d, recess=0x523b35, bronze=0x624735
    const centre=b.porch??-10.87, cast=0x2d3032
    // Equilateral arch cut by two circles through the springing points.
    // The stone roll and the infill use precisely the same sampled curve.
    function archway(x,z,y,r,h,colour,mat,edge=.11,trim=detail,n=near?5:3){
      const spring=y+h
      if(colour)B(x,y+h*.5,z,2*r,h,.043,colour,mat)
      for(const side of sides){
        if(edge)B(x+side*r,y+h*.5,z-.034,edge,h,edge*1.18,trim,'stone')
        let a=x+side*r,f=spring
        for(let j=1;j<=n;j++){
          const theta=pi*j/(3*n),u=x+side*r*(2*Math.cos(theta)-1),v=spring+2*r*Math.sin(theta)
          if(colour){
            const o=[x,spring,z-.0215],p=[a,f,z-.0215],q=[u,v,z-.0215]
            G.tri(o,side>0?q:p,side>0?p:q,colour,mat)
          }
          if(edge)B((a+u)*.5,(f+v)*.5,z-.034,Math.hypot(a-u,f-v)+.023,edge,edge*1.18,trim,'stone',0,0,Math.atan2(v-f,u-a))
          a=u;f=v
        }
      }
    }
    function lancets(x,z,y,width,h,n,colour,mat='darkglass'){
      const span=width/n
      for(let i=0;i<n;i++){
        const u=x+X(i,n,width),rise=h-Math.abs(i-(n-1)*.5)*span*.34
        archway(u,z,y,span*.432,rise,colour,mat,.081,detail,3)
        if(!near)continue
        for(let k=1;k<rise/1.31;k++){
          B(u,y+1.31*k,z-.052,span*.864,.039,.033,iron,'metal')
          // The small coloured lozenges catch the light after sunset.
          B(u,y+1.31*k,z-.077,.287,.287,.045,bronze,'metal',0,0,.785)
          B(u,y+1.31*k,z-.106,.203,.203,.028,[0x935349,0x428a85,0xc18b52][(k+i)%3],'lamp',0,0,.785)
        }
        B(u,y+rise*.5,z-.047,.04,rise*1.09,.022,lead,'metal')
        B(u,y-.016,z-.065,span,.127,.22,arris,'stone')
      }
    }
    function boss(x,y,z,r){
      C(x,y,z,2*r,.1,2*r,arris,'stone',0,pi/2)
      C(x,y,z-.059,1.72*r,.064,1.72*r,recess,'stone',0,pi/2)
      if(!near)return
      for(let i=0;i<4;i++){
        const a=i*pi/2
        C(x+.452*r*Math.cos(a),y+.452*r*Math.sin(a),z-.103,.668*r,.082,.668*r,detail,'stone',0,pi/2)
      }
      E(x,y,z-.14,r*.531,r*.531,.128,arris,'stone')
    }
    // Complete the nave, crossing and the north-west turret.
    wall(11.5,c,'stone',.55)
    wall(18.3,c,'stone',.66,d-.92,13.7)
    R(0,21.03,D,d,5.61,14.36,slate,'slate',pi/2)
    wall(16.6,c,'stone',d*.55,11.7)
    R(0,19.19,d*.55+5.85,w+.31,5.22,12.04,slate,'slate')
    bar(11.6,.38,D+.43,d-.86,detail,w+.2)
    C(10.87,9.7,2.36,3.78,19.4,3.78,c,'stone')
    for(let y of [8,13,18.6])C(10.87,y,2.36,4.21,.32,4.21,detail,'stone')
    K(10.87,21.31,2.36,4.23,4.12,4.23,slate,'slate')
    // Most of the west apron is paved. End at the dropped kerb.
    B(0,-.089,-6.01,w,.174,12.072,0xa49585,'paving')
    B(-19.568,-.092,-5.63,7.169,.179,9.38,0xa49585,'paving')
    // Bell stage and the four corner spires stay in the skyline at long range.
    T(centre,0,4.8)
    wall(39.22,c,'stone',-4.8,9.6,7.86)
    for(const y of [11.74,18.41,24.82,37.44,39.21])
      B(0,y,0,8.218,.374,9.975,detail,'stone')
    for(const s of sides)for(const t of sides){
      B(s*3.46,19.69,t*4.286,1.17,39.45,1.365,detail,'stone')
      B(s*3.46,39.897,t*4.286,1.357,1.158,1.496,arris,'stone')
      K(s*3.46,41.931,t*4.286,1.728,3.379,1.728,c,'stone')
      C(s*3.46,43.687,t*4.286,.173,.941,.173,arris,'stone')
      if(far)continue
      for(let i=0;i<3;i++){
        const y=i*5.955,h=5.74-i*.047
        B(s*3.46,y+h*.5,t*4.604,1.671-i*.157,h,2.059-i*.384,c,'stone')
        B(s*3.46,y+h,t*4.65,1.77-i*.165,.368,2.014-i*.38,arris,'stone',0,-t*.162)
      }
    }
    for(let j=0;j<4;j++){
      T(0,0,0,j*pi/2)
      const z=j%2?-3.942:-4.815
      if(far){
        for(const s of sides)G.parishLight(s*1.32,26.17,z-.071,2.13,10.093,.098,black,'plain')
      }
      else{
        for(const s of sides){
          archway(s*1.32,z-.058,26.17,1.108,8.176,black,'plain',.194,arris)
          B(s*1.32,30.67,z-.148,.142,9.068,.18,detail,'stone')
          if(near)for(let i=0;i<14;i++)B(s*1.32,26.41+i*.582,z-.114,1.968,.165,.156,cast,'metal',0,-.295)
          B(s*2.061,21.37,z-.039,.338,3.06,.083,recess)
          archway(s*.769,z-.071,13.01,.565,3.25,cast,'darkglass',.123)
        }
        if(near){
          for(let i=-3;i<=3;i++)boss(i*.732,38.34,z-.047,.287)
          B(0,25.1,z-.14,6.11,.118,.282,arris,'stone')
        }
      }
      P()
    }
    P()
    const crossing=d*.55+5.85, start=d*.55
    const ash=0x957660, honey=0xc19877, cold=0x23313e, ochre=0xad8564
    const arr=0xcaa78b, cap=0x76584c
    const stoneBox=(x,y,z,w,h,t,col=ash,r=0)=>B(x,y,z,w,h,t,col,'stone',0,0,r)
    function verge(x,y,z,w,rise){
      G.tri([x-w/2,y,z],[x,y+rise,z],[x+w/2,y,z],ash,'stone')
      for(const s of sides){
        const a=Math.atan2(rise,w/2)*-s
        stoneBox(x+w*.25*s,y+rise*.5,z-.058,Math.hypot(w/2,rise)+.32,far?.348:.233,.379,honey,a)
        if(near)stoneBox(x+w*.25*s,y+rise*.5-.38,z-.073,Math.hypot(w/2,rise)-.313,.098,.321,cap,a)
      }
    }
    function light(x,y,z,width,height,panes=5,candle=false){
      G.parishLight(x,y,z,width,height,.1,far?black:0x263741,'plain')
      if(candle){
        // This narrow strip survives both detail changes. The exterior
        // lights in evening.js pick out the coping and buttresses.
        B(x,y+.282*height,z-.042,width*.173,height*.545,.016,0x8e5e3e,'lamp')
      }
      if(far){
        if(height>4.9&&!candle)stoneBox(x,y+height*.38,z-.07,.227,height*.75,.106,ochre)
        return
      }
      const spring=y+.685*height
      G.towerFoil(x,spring,z-.063,width,height*.315,.205,ochre,'stone')
      for(const k of sides)stoneBox(x+k*width*.528,(y+spring)/2,z-.059,width*.056,.685*height,.2,ochre)
      if(panes===5){
        G.parishBars(x,y,z-.089,width,height,.1,honey,'stone')
      }else for(let i=1;i<panes;i++){
        const h=height*(panes===2?.95:.864)
        stoneBox(x+(i/panes-.5)*width,y+h*.5,z-.083,.118,h,.166,honey)
      }
      stoneBox(x,y-.074,z-.043,width*1.17,.162,.344,arr)
      if(!near)return
      const span=width/panes
      for(let j=0;j<panes;j++){
        const u=x+X(j,panes,width)
        const spanY=height*(panes===5?.61-.048*Math.abs(j-2):.661)
        const candles=candle&&j===1
        if(!candle||j!==(panes-1)/2)
          B(u,y+spanY*.5+.02,z-.048,span*.816,spanY-.025,.04,candles?0x935e37:cold,candles?'lamp':'darkglass')
      }
      for(let i=1;i<=3;i++)B(x,y+i*height*.12,z-.119,width,.055,.063,iron,'metal')
    }
    function buttress(x,z,y){
      if(far){stoneBox(x,y*.5,z-.131,.918,y,.571,honey);return}
      const h=y/3
      for(let i=0;i<3;i++){
        const w=1.011-.138*i,k=z-.334+.104*i
        stoneBox(x,(i+.5)*h,k,w,h,.958-i*.167,i===2?honey:ochre)
        B(x,(i+1)*h,k-.092,w+.082,.331,1.092-i*.171,arr,'stone',0,-.186)
        if(near)stoneBox(x,(i+1)*h-.206,k,w+.05,.078,1.001-i*.169,cap)
      }
      K(x,y+.968,z-.133,.982,1.765,.982,ash,'stone')
    }
    function roseWindow(x,y,z,r){
      // The rose is clear glass. The blue is borrowed from the sky.
      G.parishDial(x,y,z-.072,2.197*r,2.197*r,.1,honey,'stone')
      G.parishDial(x,y,z-.121,2.069*r,2.069*r,.1,recess,'stone')
      G.parishDial(x,y,z-.181,1.979*r,1.979*r,.1,cold,'plain')
      if(far)return
      G.parishRose(x,y,z-.312,r*1.96,r*1.96,.1,arr,'stone')
      if(!near)return
      for(let i=0;i<12;i++){
        const a=i*pi/6,s=r*Math.sin(a),t=r*Math.cos(a)
        C(x+s*.715,y+t*.715,z-.275,.291*r,.047,.292*r,0x375163,'darkglass',0,pi/2)
        stoneBox(x+s*1.03,y+t*1.03,z-.155,.31,.421,.289,arris,-a)
      }
      C(x,y,z-.328,r*.209,.124,r*.209,honey,'stone',0,pi/2)
    }
    function transept(){
      // The steep triangular wall belongs to the gable, not the slate.
      stoneBox(0,8.335,-.117,11.69,16.65,.362,ash)
      verge(0,16.563,-.322,11.986,5.277)
      roseWindow(0,12.15,-.354,3.937)
      for(const s of sides)buttress(s*5.164,-.214,16.45)
      stoneBox(0,7.481,-.352,10.326,.331,.6,honey)
      G.parishLight(0,.1,-.385,4.717,6.454,.11,recess,'plain')
      if(far)return
      G.towerRib(0,4.523,-.572,4.712,2.029,.529,ochre,'stone')
      G.parishLight(0,.27,-.435,3.062,5.319,.14,oak,'wood')
      G.towerRib(0,3.903,-.621,3.052,1.727,.424,arr,'stone')
      for(let k of sides){
        stoneBox(k*2.491,2.371,-.559,.371,4.38,.581,ochre)
        stoneBox(k*1.621,2.031,-.571,.213,3.839,.472,arr)
        light(3.621*k,1.77,-.427,1.183,4.102,2)
      }
      stoneBox(0,.141,-.581,5.234,.288,.884)
      stoneBox(0,21.95,-.398,.172,1.97,.213,honey)
      stoneBox(0,22.339,-.398,1.115,.179,.213,honey)
      if(near){
        for(const j of [-1,0,1])G.parishLight(j*.938,17.308,-.384,.631,j===0?2.89:1.996,.1,cap,'plain')
        for(let i=-3;i<=3;i++){
          const x=i*.853
          G.parishLight(x,6.77,-.626,.583,.522,.07,cap,'plain')
        }
        for(const k of sides){
          C(k*2.124,2.24,-.611,.321,4.381,.321,honey,'stone')
          for(let y of [.571,1.561,2.629])
            B(k*.822,y,-.53,1.297,.112,.153,cast,'metal')
        }
        B(0,2.037,-.536,.048,3.661,.126,iron,'metal')
      }
    }
    // The clock stands east of the north transept. The separate bell
    // chamber is almost diagonally opposite at the west end of the nave.
    function steeple(){
      T(dial.north,0,dial.east(d),pi/2)
      stoneBox(0,10.85,0,4.489,21.7,4.672,ash)
      stoneBox(0,21.63,0,4.756,.283,4.942,honey)
      K(0,26.506,0,5.704,9.745,5.704,slate,'slate')
      C(0,31.399,0,.173,1.18,.173,ochre,'stone')
      G.parishLight(0,1.725,-2.369,1.67,14.687,.122,far?black:cold,'plain')
      C(0,dial.height,-2.447,3.666,.3,3.666,honey,'stone',0,pi/2)
      G.parishDial(0,dial.height,-2.632,3.206,3.206,.1,brass,'metal')
      G.parishDial(0,dial.height,-2.668,3.064,3.064,.1,iron,'metal')
      if(!far){
        for(let y of [1.394,16.968,17.297,21.211])
          stoneBox(0,y,0,4.668,.215,4.889,y===17.297?cap:ochre)
        for(let k of sides){
          stoneBox(k*1.954,10.601,-2.256,.352,21.19,.454,honey)
          stoneBox(k*.895,6.81,-2.367,.169,10.112,.231,ochre)
          T(k*2.259,0,0,k*pi/2)
          light(0,12.65,-.055,1.167,3.566,2)
          stoneBox(0,19.064,-.076,.472,2.783,.084,recess)
          P()
        }
        G.towerRib(0,11.806,-2.391,1.662,4.603,.285,honey,'stone')
        G.parishLight(0,12.64,2.384,1.418,3.633,.095,cold,'plain',pi)
        for(let j=0;j<12;j++){
          const a=j*pi/6
          B(1.33*Math.sin(a),dial.height+1.33*Math.cos(a),-2.707,j%3?.107:.158,j%3?.235:.286,.056,brass,'lamp',0,0,-a)
        }
        if(near){
          for(let i=0;i<7;i++)B(0,2.959+i*1.254,-2.401,1.648,.091,.091,honey,'stone')
          for(let i=0;i<2;i++){
            T(0,0,0,i*pi)
            for(let k of sides)K(k*1.942,22.679,-1.995,.723,2.098,.723,ash,'stone')
            P()
          }
        }
      }
      P()
    }
    for(const s of sides){
      T(s*W,0,0,s*pi/2)
      // Along both sides of the nave. The first two faces of the
      // southern aisle are inside the south-west bell tower.
      const bay=(start-.61)/6
      for(let i=0;i<6;i++){
        const u=.61+bay*(i+.5),x=u*s
        if(s===1||i>1){
          buttress(s*(u-.5*bay),0,11.91)
          if(s!==1||i!==0)light(x,2.196,-.051,3.169,7.871,5,i%3===1)
          else light(x,3.149,-.054,1.031,4.114,2)
        }
        light(x,12.977,9.097,3.15,4.373)
      }
      const a=(start+.65)*s*.5
      stoneBox(a,1.65,-.105,start-.65,.31,.44,ochre)
      stoneBox(a,.496,-.079,start-.65,.955,.251,cap)
      stoneBox(a,18.153,9.033,start-.65,.296,.481,detail)
      if(!far)for(let i=0;i<24;i++)stoneBox(s*(.93+i*1.21),11.928,-.046,.555,.738,.461,ochre)
      T(s*crossing,0,0);transept();P()
      if(s===-1)light(-44.031,2.073,-.067,2.947,7.65,3,true)
      light(s*49.873,2.061,-.067,3.368,7.65,3)
      buttress(s*(d-.618),0,11.91)
      P()
    }
    steeple()
    // East: five tall lights in the chancel, lower chapels either side.
    // The return walls stay within the rectangular collision outline.
    T(0,0,d,pi)
    for(let j=-2;j<=2;j++)light(j*2.469,3.008,-.09,1.831,12.521,3,j===0)
    verge(0,18.308,-.102,14.353,5.567)
    for(const k of sides){
      buttress(k*6.674,-.016,17.881)
      light(k*11.41,1.878,-.093,4.079,7.855,3)
      stoneBox(k*11.199,.409,-.084,9.183,.887,.364,cap)
      stoneBox(k*11.199,1.458,-.118,9.183,.227,.538,honey)
    }
    P()
    verge(0,18.273,-.148,14.417,5.59)
    if(far){
      light(0,3.628,.451,9.246,13.464)
      light(8.25,1.896,.418,1.984,6.574,2)
      light(14.28,1.896,.418,1.984,6.574,2)
      light(centre,.141,-.082,4.433,6.37,2)
      light(centre,7.312,-.098,4.071,3.804,3)
      return
    }
    // Set five individual lights, mullions and an upper fan into one deep arch.
    B(0,9.21,.567,13.67,18.37,.262,c,'stone')
    archway(0,.35,3.67,4.74,5.832,recess,'stone',.31,detail,7)
    lancets(0,.267,3.87,8.86,7.99,5,tint,'darkglass')
    bar(3.44,.32,.151,.809,detail,13.977)
    bar(3.218,.13,.159,.72,arris,13.69)
    bar(.279,.532,.183,.847,detail,13.97)
    if(near){
      archway(0,.232,3.64,4.973,5.828,null,null,.146,arris,8)
      for(let i=-2;i<=2;i++)boss(i*1.442,13.781-.931*Math.abs(i),.096,.339)
      boss(0,15.042,.059,.849)
      for(let i=-3;i<=3;i++)archway(i*1.793,.357,.62,.69,1.27,bronze,'stone',.134)
      for(let j=0;j<13;j++)B(X(j,13,13.64),18.71,.511,.64,.83,.681,detail,'stone')
    }
    for(const s of sides){
      B(s*5.937,.283,-.201,1.429,.566,1.836,detail,'stone')
      B(s*5.937,9.28,.065,1.054,18.559,1.35,detail,'stone')
      for(let j=0;j<3;j++){
        B(s*5.937,3.146+j*5.45,-.176,1.247-.128*j,5.592,1.747-.271*j,c,'stone')
        B(s*5.937,5.86+j*5.45,-.226,1.356-.122*j,.34,1.884-.27*j,arris,'stone',0,.164)
      }
      B(s*5.937,18.51,.063,1.264,.553,1.549,arris,'stone')
      K(s*5.937,20.04,.063,1.48,3.33,1.48,detail,'stone')
    }
    // Narrow windows in the west wall of the north aisle.
    for(const x of [8.139,14.08]){
      archway(x,.419,1.79,1.033,5.38,glass,'darkglass',.169)
      if(near){
        B(x,4.93,.336,.124,6.317,.225,detail,'stone')
        for(let i=0;i<4;i++)B(x,2.271+1.323*i,.31,1.91,.074,.107,detail,'stone')
        B(x,1.689,.329,2.378,.202,.473,detail,'stone')
      }
    }
    B(11.107,.368,.279,9.764,.736,.724,detail,'stone')
    B(11.107,.753,.154,9.793,.124,.817,arris,'stone')
    for(let j=0;j<10;j++)B(6.992+j*.95,11.926,.654,.512,.743,.69,detail,'stone')
    B(11.166,11.474,.661,9.987,.374,.614,detail,'stone')
    C(0,24.57,1.01,.24,2.71,.24,c,'stone')
    B(0,25.09,1.01,1.61,.23,.24,c,'stone')
    // South-west porch. The door and point of arrival use the same offset.
    T(centre,0,0)
    archway(0,-.044,.09,2.41,2.61,recess,'stone',.327,detail,7)
    lancets(0,-.087,7.563,4.293,2.688,3,glass,'darkglass')
    archway(0,-.104,.132,1.624,2.464,oak,'wood',.126,arris)
    B(0,.078,-.61,4.64,.148,1.36,detail,'stone')
    B(0,.029,-1.455,4.973,.068,.398,arris,'stone')
    // Shallow access through the centre of the stepped plinth.
    B(0,.073,-1.698,1.853,.095,1.462,detail,'paving',0,-.124)
    if(near){
      for(let s of sides)B(s*.979,.1,-1.694,.119,.161,1.456,arris,'stone',0,-.124)
      for(let j=0;j<3;j++){
        const r=1.804+j*.21,z=-.231-j*.172
        archway(0,z,.121,r,2.541,null,null,.163,j===1?arris:detail,8)
        for(const s of sides){
          C(s*r,1.474,z-.051,.214,2.45,.214,j===1?arris:detail,'stone')
          for(const y of [.369,2.523,2.705])C(s*r,y,z,.362,.152,.362,arris,'stone')
        }
      }
      for(let i=-8;i<=8;i++){
        const x=i*.178,h=2.449+Math.sqrt(3.248**2-(1.624+Math.abs(x))**2)
        B(x,.154+h*.5,-.142,.162,h,.028,i%3?oak:bronze,'wood')
      }
      B(0,2.601,-.176,.053,4.933,.059,iron,'metal')
      for(const s of sides){
        for(let y of [.553,1.176,2.607]){
          B(s*.919,y,-.19,1.268,.093,.053,cast,'metal')
          for(let j=0;j<4;j++)C(s*(.45+.316*j),y,-.232,.059,.042,.059,brass,'metal',0,pi*.5)
        }
        C(s*.175,1.449,-.297,.072,.598,.072,brass,'metal')
        for(const y of [1.182,1.711])B(s*.175,y,-.258,.068,.077,.193,brass,'metal')
        for(let j=0;j<3;j++)boss(s*(2.115-.44*j),5.157+.578*j,-.251,.276-j*.036)
        B(s*3.46,.311,-.385,1.821,.622,.722,detail,'stone')
        B(s*3.46,.654,-.437,1.862,.142,.779,arris,'stone',0,.093)
        for(let j=1;j<6;j++) B(s*3.46,1.181+j*.784,-.564,1.683,.023,.188,0x785039,'stone')
        B(s*2.986,2.624,-.957,.247,.534,.306,0xffcc7a,'lamp')
        for(let y of [2.341,2.892])B(s*2.986,y,-.961,.328,.075,.393,cast,'metal')
        B(s*2.986,2.615,-.866,.039,.492,.508,cast,'metal')
      }
      B(0,7.284,-.254,5.137,.241,.756,arris,'stone')
      B(0,7.046,-.184,5,.135,.621,detail,'stone')
      B(0,3.147,-.217,2.62,.454,.051,cast)
      S(0,3.142,-.253,2.524,.385,'ALL SAINTS',cast,cream)
    }
    P()
  }
  function glasshouse() {
    const c=0x46747b
    wall(5.17,c,'darkglass')
    R(0,7.34,D,w,4.44,d,c,'darkglass')
    bar(5.12,.26,D,d+.24,lead,w+.19)
    bar(9.58,.16,D,.33,lead)
    if(far)return
    for (const s of sides) {
      bar(2.37,.14,D+s*D,.23,lead)
      for(let i=0;i<=19;i++) {
        const x=(i/19-.5)*w
        B(x,2.59,D+s*D,.115,5.19,.24,lead,'metal')
        B(x,7.39,D+s*D*.5,.116,.23,Math.hypot(D,4.4),lead,'metal',0,s*Math.atan2(4.4,D))
      }
    }
    bar(2,.32,-.53,1.51,lead,5.21)
  }
  function leamStation() {
    const buff=0xc8a578
    wall(5.42,buff,'brick',1.49)
    wall(8.25,buff,'brick',0,12,20.33)
    for (const y of [5.31,4.71])bar(y,.23,1,1.76,cream)
    bar(8.23,.31,5.91,12.51,cream,21.21)
    bar(3.59,.36,-.26,3.91,cream,w*.72)
    bar(4.51,1.12,-.15,.31,iron,17.26)
    clock(0,6.7,-.06,1.03)
    if(far)return
    for(const s of sides) label(s*4.34,4.54,-.335,7.98,.77,'LEAMINGTON SPA',iron,pale)
    for(let j=0;j<22;j++){
      const x=X(j,22,w)
      pane(x,2.09,Math.abs(x)<10?-.063:1.42,2.19,2.4,glass)
      if(j%2===0&&Math.abs(x)<w*.36)C(x,1.88,-1.83,.17,3.6,.17,cream,'metal')
    }
    for(const s of sides)for (let k=0;k<5;k++) pane(s*(2.51+k*1.49),6.64,-.08,1.21,2.01)
  }
  const purple=0x593368, teal=0x16767e, aqua=0x508f9a
  function campusDoor(x,z,text,accent=purple,size=6) {
    B(x,1.8,z-.124,size,3.52,.34,black,'metal')
    for(const s of sides) {
      pane(x+s*.756,1.62,z-.298,1.42,2.86,tint,'glass')
      B(x+s*.195,1.2,z-.39,.05,.63,.069,cement,'metal')
      pane(x+s*size*.367,1.62,z-.301,size*.217,2.86,glass,'glass')
      B(x+s*(size*.5-.27),1.77,z-1.57,.13,3.43,.14,lead,'metal')
    }
    bar(3.41,.25,z-1.05,2.24,lead,size+.47,x,'metal')
    if(text){
      bar(3.68,.75,z-2.16,.17,accent,size+.39,x)
      label(x,3.68,z-2.259,size+.15,.67,text,accent,pale)
    }
    if(near)for(let k=-1;k<=1;k++) B(x+1.5*k,3.27,z-1.31,.88,.048,.13,0xffd893,'lamp')
  }
  // Large glazed elevation, segmented so emissive panes break up independently.
  function curtain(x,z,base,height,length,n=8,levels=2,accent=lead) {
    const step=length/n, dy=height/levels
    B(x,base+.5*height,z,length,height,.17,glass,'darkglass')
    if(far)return
    for(let j=0;j<=levels;j++) B(x,base+dy*j,z-.16,length,.15,.22,accent,'metal')
    for(let i=0;i<=n;i++) {
      const xx=x+(i/n-.5)*length
      B(xx,base+.5*height,z-.1,.134,height,.33,accent,'metal')
      if(i===n||!near)continue
      for(let j=0;j<levels;j++) pane(xx+step*.5,base+dy*(j+.5),z-.11,step-.13,dy-.15,pick([glass,glass,tint,0x3c5664]),'glass')
    }
  }
  function arts() {
    const brickRed=0x9e553e
    wall(9.51,brickRed,'brick',3.72)
    wall(18.17,brickRed,'brick',12.41,d-15,w*.57,-w*.074)
    bar(18.13,.37,D+4.64,d-14.7,iron,w*.58,-w*.074)
    wall(14.85,0xa4583e,'brick',0,d,17.78,W-8.89)
    bar(14.73,.31,D,d+.27,iron,18.04,W-8.89)
    bar(9.54,.7,D-1,d+2.82,lead,w-16.76,-8.32,'metal')
    curtain(-8.97,3.6,.19,8.94,w-18.57,16,3,iron)
    for(let i=0;i<9;i++)B(X(i,9,w-18)-9,4.7,.081,.22,9.34,.27,cream,'metal')
    bar(8.14,1.53,.07,.36,black,w*.61,-8)
    bar(4.69,.37,.09,6.46,lead,w-17.97,-9.02)
    if(far)return
    label(-8,8.17,-.14,24.91,1.28,'warwick arts centre',black,pale)
    campusDoor(-5,3.34,null,black,9) // The projecting fascia is in piazza.js.
    for(const s of sides) {
      const xx=W-8.95+s*3.5,colour=s===1?0xe8a24a:0x8a3746
      B(xx,7.03,-.14,6.61,10.69,.31,colour)
      E(xx,8.84,-.29,5,5,.143,s===1?0x33495d:pale)
      B(xx,8.9,-.397,4.42,.53,.039,s===1?pale:purple,'plain',0,0,s*.47)
      label(xx,4.97,-.31,6.27,.84,s===1?'LIGHT LEAK':'AFTER HOURS',colour,pale)
      label(xx,3.68,-.31,6.27,.49,s===1?'14 — 28 OCT':'THU 8 PM',colour,pale)
    }
    T(-W,0,D+2,-pi/2)
    curtain(0,-.11,.51,7.83,d-4,14,2)
    P()
    T(W,0,D,pi/2)
    for(let j=0;j<4;j++) {
      B(X(j,4,d),7.83,-.12,2.82,11.04,.41,j%2?purple:teal)
      label(X(j,4,d),8.18,-.34,2.65,1.94,'ART',j%2?purple:teal)
    }
    P()
  }
  function union() {
    const yellow=0xdeaa36
    wall(7.54,0xa2694e,'brick',2)
    wall(10.49,0xe7e4dc,'stone',0,d,25.01,-W+12.51)
    bar(7.41,.44,D,d+3.12,lead,w+.28)
    bar(10.61,.34,D,d+1.77,iron,25.8,-W+12.64)
    curtain(12.48,1.91,.16,6.82,w-25.42,13,2,iron)
    for(let k=0;k<=6;k++)B((w-25)*(k/6)-W+25,3.64,-.54,.26,7.31,.31,iron,'metal')
    if(far)return
    campusDoor(-W+12.5,-.07,null,iron,9)
    campusDoor(W-9,1.62,null,0x835139,7)
    // The Big Screen belongs to Rootes, across the square. See piazza.js.
    // Posters in the lane to Rootes, clear of Curiositea's glazing.
    T(-W,0,6.82,-pi/2)
    for(let i=0;i<6;i++) {
      const x=(i-2.5)*1.21
      B(x,1.76,-.11,1.04,1.58,.12,[purple,teal,red,yellow][i%4])
      label(x,1.81,-.183,1,.56,['GIG','POP','SOCS','QUIZ','LAB','RUN'][i], [purple,teal,red,yellow][i%4],pale)
    }
    P()
  }
  function oculus() {
    // Sloped strips form the timber-lined curve of the roof.
    const v=x=>h-2.43+4.1*Math.sqrt(Math.max(0,1-(x/(W+2.25))**2))
    const n=far?9:21
    wall(8.02,glass,'darkglass',.91,d-1.89)
    for(let i=0;i<n;i++) {
      const l=(i/n-.5)*(w+4.31),r=((i+1)/n-.5)*(w+4.31),yl=v(l),yr=v(r)
      const x=(l+r)*.5,y=(yl+yr)*.5,angle=Math.atan2(yr-yl,r-l),width=Math.hypot(yr-yl,r-l)
      B(x,y,D,width+.07,.5,d+3.52,iron,'metal',0,0,angle)
      if(!far) B(x,y-.245,D,width+.013,.23,d+3.17,0xca8c51,'wood',0,0,angle)
      if(Math.abs(x)>W)continue
      B(x,(y-.21)*.5,D,r-l+.02,y-.21,d-1.72,glass,'darkglass')
      if(!far)for(const s of sides) {
        const z=D+s*(D-.86)
        B(x,y*.5,z,.119,y-.39,.28,iron,'metal')
        if(near) {
          B(x,y*.5,z+s*.29,.181,y-.56,.37,0xb28051,'wood',0,0,-.1)
          B(x,5.23,z,r-l+.07,.15,.42,iron,'metal')
        }
      }
    }
    for(const s of sides){
      T(s*W,0,D,s*pi/2)
      curtain(0,-.412,.09,v(W)-.51,d-1.6,13,3,iron)
      P()
    }
    if(far)return
    campusDoor(0,.46,null,purple,7)
    for (const s of sides) for(let j=0;j<5;j++) B(s*(W-2),4.97,(d-2)*j*.25+.91,.29,10.03,.39,oak,'wood',0,0,s*.09)
  }
  function library() {
    const buff=0xb99673
    wall(h,buff,'brick',2.15,d-4,w-6)
    wall(h,0xb99e7d,'brick',0,d,7.35,W-3.68)
    wall(h+1.44,0xc1a586,'brick',0,d,7.35,-W+3.68)
    bar(h+.09,.43,D,d+.42,cement,w+.29)
    B(0,h+.82,D,w*.41,1.51,d*.49,lead,'metal')
    for(let i=0;i<5;i++) {
      const y=1.74+4.06*i
      bar(y,2.79,D,d-.24,glass,w-14.39,0,'darkglass')
      if(far)continue
      bar(y+1.43,.49,D,d+.56,cream,w-14.53)
      bar(y-1.37,.35,D,d+.65,lead,w-14.55)
      if(near)for(const s of sides)for(let j=0;j<16;j++) {
        const xx=X(j,16,w-14.8)
        B(xx,y,D+s*(D-.056),2.34,2.51,.18,glass,'glass')
      }
      for(const s of sides)B(s*(W-3.66),y,-.07,.93,2.5,.21,glass,'glass')
    }
    if(far)return
    for(const s of sides)for(let j=0;j<=16;j++) B((j/16-.5)*(w-14.76),h*.5,D+s*D,.24,h,.44,cement)
    campusDoor(0,-.42,null,purple,10)
    for(const s of sides){
      T(s*W,0,D,s*pi/2)
      curtain(0,-.116,1,h-1.84,d*.35,5,5)
      P()
    }
  }
  // The accommodation blocks share a kit of parts. Fit bays, stair lights
  // and doors to each real width, including Tocil's very short cross wings.
  function residence() {
    const tall=name==='Bluebell',whitefields=name==='Whitefields',rootes=name==='Rootes'
    const jack=name==='Jack Martin',arthur=name==='Arthur Vick',tocil=name==='Tocil'
    const unit=tall?3.55:rootes?2.67:tocil?2.52:3.03
    const frame=tall?0x263338:whitefields?0x695247:rootes?0xe6e2d5:0xd5cec2
    const shades=tall?[0x9b5949,0x975945]:whitefields?[0x84503c,0x855740]:jack?[0x9c644e,0xa1654a]:arthur?[0xa97a59,0xb88963]:tocil?[0x975f46,0x92634e]:rootes?[0x8d523c,0x9d5d43]:[0x944b35,0x9c573e]
    const facing=pick(shades),roofTone=jack?0x694639:whitefields?0x554137:0x43444a
    const floors=whitefields?2:tall?5:3,n=Math.max(2,count(w,unit)),fw=w/n,fh=h/floors
    const main=b.hallWing===0,flat=tall||rootes||tocil, lit=0xe5bb7d
    const accent=tall?0x304d57:whitefields?0x884b2c:rootes?0x435458:tocil?0x744e33:jack?0x833e37:arthur?0x396358:0x536576
    wall(h,facing,'brick')
    bar(h,.22,D,d+.45,flat?lead:cream,w+.37)
    if(!flat)R(0,h+.87,D,w+.37,1.86,d+.69,roofTone,'slate')
    else if(w>14)B(w*.17,h+.51,D,w*.21,1.04,d*.37,iron,'metal')
    for(let j=0;j<floors;j++){
      const y=fh*(j+.57)
      if(far||!near&&w>17) {
        bar(y,fh*.46,D,d+.22,glass,w-1.27,0,'darkglass')
        if(!far&&rootes)bar(y-fh*.436,.18,D,d+.29,cement,w+.06)
        continue
      }
      for(const s of sides){
        const z=D*(1+s), wh=fh*(tall?.71:whitefields?.5:.55),ww=fw*(tall?.78:rootes?.72:.56)
        if(rootes)bar(y-fh*.439,.192,z,.26,cement,w+.09)
        for(let i=0;i<n;i++){
          const xx=X(i,n,w)
          if(main&&j===0&&s<0&&Math.abs(xx)<Math.min(w*.34,2.77))continue
          const colour=pick(panes)
          B(xx,y,z+.079*s,ww+.15,wh+.16,.15,frame,'metal')
          B(xx,y,z+.165*s,ww,wh,.06,colour,tall?'glass':'sash')
          if(!near)continue
          B(xx+ww*.167,y,z+.204*s,.062,wh,.061,frame,'metal')
          B(xx,y-wh*.5-.064,z+.12*s,ww+.27,.079,.31,cement)
          if(tall){
            B(xx+ww*.342,y,z+.227*s,ww*.25,wh-.04,.062,pick([0x986742,0x9a7047,0x765539]),'wood')
            B(xx,y-wh*.295,z+.298*s,ww+.061,.058,.074,lead,'metal')
          }else if((b.seed+i+j)%8===1)B(xx-.18,y-wh*.44,z+.244*s,.313,.18,.137,pick([lit,teal,red]),'cloth')
        }
      }
    }
    if(far)return
    for(const s of sides){
      if(tall||w>14) {
        T(s*W,0,D,-s*pi*.5)
        const strip=tall?d*.59:1.26
        B(0,h*.52,-.05,strip+.237,h*.87,.11,tall?iron:frame,'metal')
        for(let j=0;j<floors;j++){
          B(0,(j+.499)*fh,-.127,strip,fh*.74,.065,pick(panes),'darkglass')
          if(tall)B(.038,(j+.499)*fh,-.172,.061,fh*.75,.087,iron,'metal')
        }
        P()
      }
      if(!near)continue
      const end=s*(W-.253)
      C(end,h*.5,-.193,.052,h,.052,lead,'metal')
      B(end,.438,-.17,.148,.841,.16,iron,'metal')
      if(rootes)for(let k=1;k<n;k+=2)B(-W+k*fw,h*.5, D*(1+s)+s*.175,.17,h,.31,frame)
    }
    if(main){
      const span=Math.min(5.26,w*.56),z=-.326
      B(0,1.407,z+.12,span,2.79,.59,iron,'metal')
      for(const side of sides){
        pane(.686*side,1.326,z-.212,1.27,2.45,glass,'darkglass')
        B(side*.113,1.18,z-.264,.041,.52,.07,cream,'metal')
        if(span>4)pane((span*.5-.355)*side,1.361,z-.205,.55,2.35,tint,'glass')
      }
      B(0,2.758,-.882,span+.39,.138,1.84,lead,'metal')
      B(0,2.656,-1.123,.918,.042,.127,lit,'lamp')
      B(0,2.926,-1.751,span+.38,.512,.18,accent,'metal')
      label(0,2.938,-1.85,span*.815,.361,name,accent,pale)
      if(!near)return
      B(1.475,1.293,z-.189,.118,.261,.139,iron,'metal')
      B(1.475,1.376,z-.27,.051,.039,.018,0x76f0b5,'lamp')
      if(w>=12)hallBoard(Math.min(5.07,W-1.32),-.242)
      if(w>=16){
        cycleStand(-W*.69,-2.49,-.86)
        for(let j=0;j<2;j++)bin(W-.981-j*.728,-.719,j?0x374752:0x25483d)
      }
    }else if(near&&w>12&&b.hallWing%3===1){
      B(-.16,1.37,-.246,1.317,2.64,.29,accent,'metal')
      B(.222,1.29,-.421,.077,.52,.079,lead,'metal')
      B(-.16,2.7,-.514,1.89,.109,1.18,iron,'metal')
    }
  }
  function academic() {
    const office=['campus','dcs','gibbet','uni','maths','office'].includes(type)
    const modern=['bluebell','maths','uni','office'].includes(type)
    const roofed=['arthur','jack','lakeside','halls'].includes(type)
    const stair=['slab','rootes','westwood'].includes(type)
    const c=modern?white:type==='rootes'?0x9b5c42:office?(b.seed&1?masonry:0xb29c85):masonry
    const mat=modern?'metal':'brick'
    const levels=count(h,office?3.74:3.23), fh=h/levels
    const n=count(w,office?3.34:2.98)
    const frame=modern?lead:stair?cream:iron
    const accent=type==='bluebell'?aqua:type==='maths'?0xec762e:type==='dcs'?0x137881:purple
    wall(h,c,mat)
    bar(h,.32,D,d+.43,frame,w+.27)
    if(roofed)R(0,h+1.33,D,w+.11,2.77,d+.23,roof,'slate')
    else if(w>20)B(w*.14,h+.67,D,w*.25,1.32,d*.34,lead,'metal')
    for(let j=0;j<levels;j++){
      const y=(j+.527)*fh
      if(!near) {
        if(far&&levels>5&&j%2===0)continue
        bar(y,fh*.52,D,d+.17,glass,w-1.82,0,'darkglass')
        continue
      }
      for(const s of sides) {
        const z=D+s*D
        if(office||modern) B(0,y,z,w-1.14,fh*.61,.17,iron,'darkglass')
        for(let i=0;i<n;i++) {
          const xx=X(i,n,w)
          B(xx,y,z+s*.091,w/n*(office?.88:.58),fh*.55,.16,pick(panes),modern||office?'glass':'sash')
          if(type==='bluebell') B(xx,y-fh*.374,z+s*.088,w/n*.58,.51,.18,pick([aqua,tint,teal,0x9cbab4]),'metal')
        }
        if(modern||stair)B(0,y+fh*.323,z,w-.81,.21,.46,modern?cream:cement)
        if(j===0&&office)B(0,y+fh*.44,z,w-.44,.43,.87,accent,'metal')
      }
      if(office||modern)for(const s of sides)B(s*W,y,D,.18,fh*.56,d-3,glass,'darkglass')
    }
    if(far)return
    const step=type==='rootes'?2:4
    if(near)for(let j=0;j<=n;j++) {
      if(!office&&j%step!==0)continue
      B((j/n-.5)*(w-.38),h*.5,-.113,stair?.29:.12,h,.31,frame,'metal')
    }
    if(stair)for(const s of sides){
      B(s*w*.314,h*.5,-.45,3.87,h+.24,1.08,c,mat)
      B(s*w*.314,h*.5,-1.017,1.54,h-.83,.18,glass,'darkglass')
      for(let j=1;j<levels;j++)B(s*w*.314,fh*j,-1.08,1.76,.36,.17,cream)
    }
    if(type==='maths'||type==='uni') {
      const ext=type==='uni'?w*.41:w*.33
      curtain(0,-1.35,0,h+.07,ext,8,4,frame)
      bar(h+.39,.43,-1.37,5.32,iron,ext+.61)
      for(const s of sides)B(s*ext*.5,h*.5,-.76,.45,h,1.78,accent,'metal')
    }
    if(name==='Rootes Building')return // One shopfront, supplied by piazza.js.
    if(name) campusDoor(0,(type==='maths'||type==='uni')?-1.56:-.27,name,accent,Math.min(8,w*.6))
    else if(near) {
      B(0,1.48,-.21,2.56,2.96,.28,black,'metal')
      pane(0,1.57,-.39,2.21,2.56,tint,'glass')
      bar(3.12,.26,-.69,1.76,cement,4.02)
    }
  }
  // Shelters and a bicycle pulled up to a Sheffield stand. The wheel rims
  // are open, so the surrounding building remains visible through the spokes.
  function cycleStand(x,z,yaw=0) {
    T(x,0,z,yaw)
    for(let j=0;j<4;j++){
      B(0,.79,j*.86,1.07,.061,.061,lead,'metal')
      for(const s of sides)B(.55*s,.388,j*.86,.061,.79,.061,lead,'metal')
    }
    T(.093,0,.156)
    const spoke=0x767568,frame=(b.seed&1)?0xde6a32:0x2b6668
    for(const x of [-.54,.54]){
      for(let j=0;j<12;j++){
        const a=j*pi/6
        B(x+.32*Math.cos(a),.36+.32*Math.sin(a),0,.048,.179,.054,black,'plain',0,0,a)
        if(j%2===0)B(x,.36,0,.009,.62,.013,spoke,'metal',0,0,a)
      }
    }
    function tube(a,b,c,d,color=frame) {
      B((a+c)*.5,(b+d)*.5,.02,.038,Math.hypot(a-c,b-d),.041,color,'metal',0,0,Math.atan2(a-c,d-b))
    }
    tube(-.54,.36,-.18,.83)
    tube(-.54,.36,-.048,.32)
    tube(-.048,.32,-.21,.982)
    tube(-.048,.32,.34,.77)
    tube(.34,.77,-.18,.83)
    tube(.54,.36,.282,.988)
    B(-.21,.98,0,.266,.071,.149,black)
    B(.281,1,0,.042,.04,.56,iron,'metal')
    C(-.05,.32,.04,.195,.05,.195,lead,'metal',0,pi/2)
    P();P()
  }
  function hallBoard(x,z) {
    B(x,1.64,z,2.02,1.47,.11,oak,'wood')
    B(x,1.64,z-.063,1.91,1.31,.028,0xbb9463)
    for(let i=0;i<7;i++) {
      const c=[0xf3e9d0,0xdccbae,0xe8d65f,0x76b2bf,0xf4dfa8,0xdaa2a7,0xefdaa2][i]
      B(x+X(i%4,4,1.85),i<4?1.936:1.34,z-.094,.397,.51,.021,c,'plain',0,0,.15*Math.sin(i+3))
    }
    label(x-.24,1.89,z-.129,.37,.14,'FOUND',0xdccbae,iron)
    label(x+.2,1.31,z-.129,.38,.12,'WEEK 4',0xefdaa2,iron)
  }
  function academicDetail() {
    if (type==='dcs') {
      const xx=-W*.62
      B(xx,h*.5,-.89,7.52,h+1.02,2.13,0x965742,'brick')
      bar(h+.53,.34,-1.01,2.47,0x66757b,7.83,xx)
      curtain(xx,-2.02,.48,h-.32,3.18,3,4)
      if(near){
        B(W*.55,4.9,-.24,7.33,2.03,.41,0x137881)
        label(W*.55,4.9,-.463,7.18,1.12,'COMPUTER SCIENCE',0x137881,pale)
        cycleStand(W-5,-3,.18)
      }
    }
    if(type==='maths') {
      const radius=3.94
      for (let j=0;j<5;j++) {
        const y=(j+.5)*h*.2
        C(W-radius,y,2,2*radius,h*.19,2*radius,tint,'darkglass')
        C(W-radius,y+h*.094,2,2*radius+.19,.47,2*radius+.19,cream,'metal')
      }
      if(near)for(let j=0;j<7;j++) {
        const a=-1.26+j*.39
        B(W-radius+radius*Math.sin(a),h*.5,2-radius*Math.cos(a),.15,h,.15,lead,'metal')
      }
    }
    if(type==='bluebell'&&near) {
      for (const s of sides) {
        T(s*W,0,D,s*pi/2)
        curtain(0,-.22,.76,h-1.31,d*.44,5,5)
        for(let j=0;j<4;j++)B(-d*.33+j*.484,h*.5,-.19,.356,h,.29,j%2?0xad7b54:0xb38b6b,'wood')
        P()
      }
    }
    if (near&&['rootes','lakeside','arthur','jack','westwood','bluebell'].includes(type)) {
      hallBoard(5.97,-.37)
      cycleStand(-W*.63,-3.27,-.9)
      for (let j=0;j<3;j++)bin(W-2-j*.71,-.74,[0x25483d,0x374752,0x295176][j])
    }
    if(near&&type==='halls'&&(b.seed&3)===0)hallBoard(4.97,-.247)
  }
  function forecourt() {
    // Overlap the street footway from underneath. Keeping the slab below
    // road level avoids clipping the carriageway on unusual angled lots.
    const pad=type==='su'||type==='arts'?11:type==='godiva'?1:
      ['station','covstation','library','pump','townhall','precinct','oculus','cannon'].includes(type)?6.9:
      type==='pool'?18.66:
      type==='terrace'||type==='farm'||type==='cottage'?2.33:4.17
    bar(-.134,.241,D-pad*.5,d+pad+.28,0xa59e91,w+.14,0,'paving')
    if(!near)return
    if(type==='su') {
      cycleStand(W-4,-3.37,-pi/2)
      hallBoard(-W+20.04,-.153)
    }
    if(type==='library') {
      cycleStand(-W+4,-4.7,pi*.5)
      cycleStand(W-4,-4.7,pi*.5)
    }
    if(type==='station'||type==='covstation') {
      cycleStand(-W+7,-3.77,pi*.5)
      for(const s of sides) {
        const x=(W-1.13)*s
        C(x,1.84,-2.19,.116,3.71,.116,iron,'metal')
        B(x,3.51,-2.19,1.24,.79,.154,red)
        label(x,3.51,-2.29,1.23,.48,'RAIL',red,pale)
        B(x,1.43,-2.19,1.04,1.68,.15,iron,'metal')
        B(x,1.43,-2.28,.88,1.51,.05,0xf0da87)
        for(let j=0;j<9;j++)B(x,1.98-j*.124,-2.319,.68,.031,.02,j%3?lead:iron)
      }
    }
  }
  function cannon() {
    wall(h,0xb47b55,'brick',2.38)
    bar(h-.06,.41,D,d+.25,lead)
    bar(6.31,2.15,.11,.52,0xe8e2cf,w)
    bar(4.99,.61,-.49,6.31,0x2f6376)
    wall(10.97,0xb68765,'brick',1.15,11.44,21)
    R(0,12.21,6.34,11.96,2.63,21.11,slate,'slate',pi/2)
    if(far)return
    for(let i=0;i<16;i++) {
      const x=X(i,16,w)
      C(x,2.45,-2.44,.27,4.91,.27,lead,'metal')
      pane(x,2.16,2.24,6.41,3.58,tint,'glass')
    }
    campusDoor(0,.9,'SHOPPING CENTRE',0x2f6376,11)
    label(0,8.9,1.04,18.76,1.87,'CANNON PARK',0x2f6376,pale)
    label(-32,6.38,-.17,20,1.46,'FOOD HALL',pale,0x15486e)
    label(32,6.38,-.17,20,1.46,'HOME & MORE',pale,red)
  }
  // St Michael's. Keep the tower truly hollow at the bottom to frame the
  // cross through a pair of open gates. Door origin and plot stay fixed.
  function ruins() {
    const ash=0x805646, clay=0x915f51, smoke=0x644745, dust=0xa07866, buff=0xb28b72, cut=0x473537
    const chisel=[0x875651,0x875d53,0x825243,0x684a44,0x915c4b,0x7a5144,0x795448]
    const {sin,cos,hypot,atan2,abs,sqrt,max}=Math
    const F=(x,y,z,w,h,d,c=ash,u=0,p=0,r=0)=>B(x,y,z,w,h,d,c,'stone',u,p,r)
    const link=(x,y,z,a,b,c,w,d,col)=>F((a+x)/2,(b+y)/2,(c+z)/2,w,hypot(a-x,b-y,c-z)+.017,d,col,
      atan2(c-z,a-x),0,-atan2(hypot(a-x,c-z),b-y))
    const pillar=(x,y,z,w,h,c)=>C(x,y,z,w,h,w,c,'stone')
    function crocket(x,y,z,r,h,col){
      K(x,y+h*.5,z,r,h,r,col,'stone')
      if(near){
        F(x,y,z,r*1.04,.169,r*1.04,dust)
        pillar(x,y+h,z,r*.172,h*.22,buff)
      }
    }
    // Centre, sill, spring, rise. Return openings above real stone jambs.
    function tracery(x,z,sill,top,rise,w,n,depth,glazed=false,large=false){
      const mid=(sill+top)*.5
      if(glazed){
        B(x,mid,z,w,top-sill,.065,0x243038,'darkglass')
        G.towerPane(x,top,z,w,rise,.065,0x243038,'darkglass')
      }
      G.towerRib(x,top,z-.073,w,rise,depth,dust,'stone')
      for(const s of sides)F(x+s*w*.526,mid,z-.066,w*.056,top-sill,depth,dust)
      F(x,sill,z,w*1.12,.184,depth+.14,dust)
      if(far)return
      const k=w/n
      const apex=u=>top+rise*sqrt(max(0,1-(.5+abs(u/w))**2)/.75)
      for(let j=1;j<n;j++){
        const u=X(j-.5,n,w),y=near?apex(u)-.017:top+rise*.42
        F(x+u,(sill+y)/2,z-.068,k*.16,y-sill,depth*.67,buff)
      }
      if(!near)return
      if(large||glazed){
        G.towerRib(x,top,z-.012,w*.936,rise*.924,depth*.74,smoke,'stone')
        F(x,top,z-.061,w,.123,depth*.68,dust)
      }
      for(let j=0;j<n;j++){
        const u=X(j,n,w),r=apex(u)
        G.towerFoil(x+u,top-.18,z-.077,k*.925,k*.704,depth*.59,buff,'stone')
        if(r-top>k*1.6)G.towerFoil(x+u,r-k*1.13,z-.079,k*.93,k*.836,depth*.623,dust,'stone')
        if(!large)continue
        for(let s of sides){
          F(x+u+s*k*.364,top-k*.395,z-.108,k*.069,k*.512,depth*.38,dust,0,0,s*.438)
          F(x+u+s*k*.414,(sill+top)*.5,z-.044,k*.082,top-sill,depth*.43,dust)
        }
      }
    }
    // Canopied niches. A tapering robe, bent arm and shadow over the head
    // matter much more from below than an attempt at a face on a high wall.
    function niche(x,y,z,r,col){
      T(x,y,z)
      F(0,1.37*r,0,.88*r,2.56*r,.11*r,cut)
      F(0,.089*r,-.21*r,1.07*r,.265*r,.647*r,col)
      G.towerRib(0,2.62*r,-.148*r,.86*r,.746*r,.412*r,col,'stone')
      for(let s of sides){
        pillar(s*.467*r,1.441*r,-.128*r,.132*r,2.677*r,col)
        crocket(s*.457*r,2.728*r,-.128*r,.196*r,.676*r,col)
      }
      pillar(0,.329*r,-.232*r,.61*r,.216*r,dust)
      K(0,1.284*r,-.215*r,.562*r,1.823*r,.496*r,dust,'stone')
      E(0,1.64*r,-.195*r,.539*r,.775*r,.392*r,col,'stone')
      E(.023*r,2.123*r,-.193*r,.312*r,.399*r,.337*r,buff,'stone',0,-.17,.095)
      F(-.096*r,1.61*r,-.392*r,.127*r,.412*r,.143*r,col,0,0,-.88)
      F(.195*r,1.414*r,-.348*r,.089*r,.784*r,.11*r,dust,0,0,-.103)
      K(0,3.419*r,-.202*r,.751*r,1.37*r,.478*r,col,'stone')
      P()
    }
    const t=6.79,L=4.57
    // Ground up to the spring, in feet in the old survey (SANDSTONE.md).
    wall(.53,0x957869,'paving',1.55,d-1.55,w-.34)
    for(let k=0;k<3;k++)F(0,.072+.164*k,.307+k*.525,10.33-.08*k,.17,.531,k===2?dust:ash)
    const front=t-L
    // Low entry at street level opens into the base of the belfry. The
    // high pointed arch on the nave side is open the full width above.
    for(const s of sides){
      F(s*3.869,7.63,t,1.402,15.26,2*L,ash)
      F(s*2.292,2.14,front+.864,1.748,4.26,1.728,smoke)
      F(s*2.292,2.14,front+.113,1.748,4.26,.24,clay)
    }
    G.porchHead(0,3.071,front+.864,2.842,1.224,1.728,smoke,'stone')
    F(0,9.773,front+.809,6.342,11.02,1.62,ash)
    F(0,14.778,t+.809,6.339,.96,7.522,smoke)
    G.towerHead(0,9.648,t+3.849,6.347,4.647,1.44,ash,'stone')
    if(!far){
      T(0,0,t+L,pi)
      for(let k=0;k<(near?4:1);k++){
        const x=3.079+.132*k,a=k*.148+.063,c=[dust,smoke,ash,dust][k]
        G.towerRib(0,9.641,-a,2*x,4.61+.133*k,.238,c,'stone')
        for(const s of sides)pillar((x+.149)*s,4.981,-a,.288,9.356,c)
      }
      if(near){
        F(0,15.976,-.158,6.905,.239,.383,dust)
        for(let s of sides){
          link(3.304*s,16.421,-.211,0,20.268,-.211,.21,.374,dust)
          link(3.304*s,16.123,-.139,0,19.97,-.139,.122,.245,cut)
          pillar(2.983*s,4.177,6.72,.402,7.73,clay)
          pillar(2.983*s,4.177,1.78,.402,7.73,clay)
          T(0,0,4.245,s*pi*.229)
          G.towerRib(0,7.976,0,7.691,4.806,.237,buff,'stone')
          P()
        }
        G.towerRib(0,7.976,4.245,5.951,4.806,.24,dust,'stone')
        E(0,12.715,4.245,.557,.338,.572,dust,'stone')
        label(0,5.083,7.52,1.53,.346,'EXIT  ↓',0x1b5549,pale)
      }
      P()
    }
    // West below the traceried five-light window. Receding orders of
    // shafts and bands lead the eye to the ironwork either side of the way.
    for(let k=0;k<(near?6:2);k++){
      const u=1.39+k*.119,z=front-.07-k*.149,colour=[dust,cut,ash,smoke,buff,clay][k]
      G.porchRib(0,3.071,z,u*2,1.09+.115*k,.355,colour,'stone')
      for(let s of sides){
        const x=s*(u+.077)
        pillar(x,1.79,z,.205,2.618,colour)
        if(near){
          pillar(x,2.963,z,.292,.173,buff)
          pillar(x,.789,z,.271,.54,colour)
          pillar(x,1.084,z,.246,.094,dust)
        }
      }
    }
    if(near){
      // Open leaves of an iron gate. The small gap under them is intentional.
      for(let s of sides){
        T(1.349*s,0,front+.452,-s*1.448)
        for(let i=0;i<8;i++){
          const x=-s*(.062+i*.168),h=2.72+i*.058
          B(x,h/2+.617,0,.039,h,.046,iron,'metal')
          K(x,h+.661,0,.087,.172,.075,brass,'metal')
          if(i%2===0)B(x,1.11,0,.104,.108,.068,iron,'metal',0,0,.724)
        }
        for(let y of [.785,1.276,2.494,3.174])B(-s*.62,y,0,1.312,.077,.09,iron,'metal')
        P()
        for(let k=0;k<2;k++){
          const z=front+.31+k*1.159
          G.porchRib(0,3.071,z,2.68,1.057,.321,clay,'stone')
          F(1.383*s,1.75,z,.146,2.731,.336,dust)
        }
        for(let j=0;j<5;j++)for(let k=0;k<2;k++){
          const y=.71+j*.675,z=front-.015
          F(s*(2.388+.78*k),y,z,.735,.595,.046,pick(chisel))
        }
        F(2.652*s,2.353,front-.17,.79,1.259,.081,0x262732)
        label(s*2.652,2.749,front-.221,.703,.107,s>0?'CATHEDRAL':'ST MICHAEL’S',0x262732,pale)
        label(s*2.652,2.437,front-.222,.603,.126,s>0?'Tower climb':'Ruins',0x262732,brass)
        label(s*2.652,2.166,front-.223,.665,.089,s>0?'Tickets inside':'Please take care',0x262732,pale)
        B(2.65*s,2.003,front-.217,.247,.018,.014,brass)
      }
      F(0,4.951,front-.102,8.66,.178,.357,dust)
      F(0,5.055,front-.079,8.78,.092,.558,smoke)
      for(let k=-8;k<=8;k++)F(k*.401,4.833,front-.152,.204,.204,.136,k%2?smoke:clay,0,0,.786)
    }
    for(const y of [15.24,21.34,30.48,42.1]){
      const w=y<16?9.41:y<30?9.22:9.19
      F(0,y,t,w,.331,w,dust)
      if(near){
        F(0,y-.293,t,w-.07,.11,w-.07,smoke)
        F(0,y+.167,t,w+.136,.108,w+.136,buff)
      }
    }
    for(let k=0;k<4;k++){
      T(0,0,t,k*pi/2)
      // Square buttresses break into shafts and paired flying arches
      // beneath the eight faces of the lantern.
      for(let s of sides){
        F(s*4.076,7.095,-5.29,1.293,14.19,2.023,dust)
        F(s*4.076,22.183,-4.992,1.168,16.257,1.746,ash)
        F(s*4.076,36.241,-4.772,.933,12.233,1.596,dust)
        if(s>0)crocket(5.061,42.42,-5.061,.683,4.87,dust)
        if(far)continue
        for(let j=0;j<4;j++){
          const [y,z,w,q]=[[1,5.29,1.579,2.285],[7.635,5.28,1.481,2.267],[14.458,5.14,1.368,1.961],[30.34,4.917,1.258,1.773]][j]
          F(s*4.076,y,-z,w,j?.294:.93,q,j?dust:ash)
          F(s*4.076,y+(j?.37:.612),-z+.024,w-.082,.453,q-.141,clay,0,.244)
        }
        link(s*5.022,44.696,-5.066,s*2.656,45.212,-4.005,.259,.386,dust)
        link(s*2.656,45.212,-4.005,s*1.623,46.686,-3.923,.253,.354,dust)
        if(near){
          for(const a of sides){
            pillar(s*4.076+a*.438,9.033,-6.259,.127,10.089,buff)
            pillar(s*4.076+a*.339,22.18,-5.838,.145,16.21,dust)
            pillar(s*4.076+a*.303,36.54,-5.546,.12,11.853,buff)
          }
          for(let j=0;j<2;j++){
            const y=2.038+6.128*j
            F(s*4.076,y+2.203,-6.276,.638,4.428,.076,0x855f53)
            G.towerRib(s*4.076,y+4.399,-6.312,.658,.672,.145,ash,'stone')
            F(s*4.076,y+2.197,-6.335,.078,4.365,.12,clay)
            for(let t of sides)F(s*4.076+t*.335,y+2.197,-6.331,.057,4.369,.109,ash)
          }
          if(!k)niche(3.009*s,5.564,-4.805,.889,dust)
          else if(k===1||k===3)niche(3.009*s,8.12,-4.805,.738,dust)
          niche(2.898*s,32.126,-4.46,.753,dust)
        }
      }
      if(!far){
        if(k!==2)tracery(0,-4.66,5.38,9.15,3.677,4.59,5,.384,true,true)
        tracery(0,-4.554,16.12,18.31,1.509,1.233,1,.247,true)
        for(let j=-1;j<=1;j++)tracery(1.609*j,-4.529,22.144,26.517,1.413,1.29,1,.297,true)
        for(let s of sides){
          tracery(s*1.157,-4.399,31.189,36.351,2.629,1.971,2,.309,true)
          if(near)for(let j=0;j<14;j++)F(s*1.157,31.563+j*.338,-4.453,1.859,.166,.135,smoke,0,.392)
        }

      }

      P()
    }
    // Lantern and spire. Eight true planes and an interrupted slender
    // taper keep the silhouette readable on the approach across Broadgate.
    const radius=4.218
    C(0,45.226,t,8.182,5.43,8.182,smoke,'stone')
    for(let j=0;j<8;j++){
      const a=j*pi/4
      T(0,0,t,a)
      F(0,45.471,-3.703,3.244,5.973,.365,ash)
      F(0,48.362,-3.775,3.493,.464,.406,dust)
      if(!far){
        if(j%2===0)tracery(0,-3.928,43.244,45.309,1.819,1.952,2,.229,true)
        crocket(1.575,48.489,-3.831,.51,1.635,dust)
        if(near){
          F(1.575,45.298,-3.844,.268,5.407,.25,dust)
          F(0,54.043,-3.28,.473,2.96,.25,cut,0,-.087)
          G.towerRib(0,55.527,-3.219,.481,.694,.209,dust,'stone')
        }
      }
      P()
      const end=(i,y,r)=>[sin(a+i*pi/8)*r,y,t-cos(a+i*pi/8)*r]
      const lo=end(-1,48.082,radius),hi=end(1,48.082,radius)
      const tip=[0,89.8,t],col=j%2?0x644e49:0x6e5148
      if(far)G.tri(lo,tip,hi,col,'stone')
      else{
        const mid=end(-1,59.824,2.668),mid2=end(1,59.824,2.668)
        G.tri(lo,mid,hi,col,'stone');G.tri(hi,mid,mid2,col,'stone');G.tri(mid,tip,mid2,col,'stone')
        link(...lo,...mid,.094,.103,dust)
        link(...mid,...tip,.083,.086,ash)
      }
    }
    C(0,90.17,t,.082,2.52,.082,brass,'metal')
    B(0,90.752,t,.11,.101,.942,brass,'metal')
    // A simple board and two racks at the foot of the tower stair. The
    // counter sits in the north wall, within the room's solid boundary.
    if(near){
      T(2.871,0,7.436,-pi/2)
      B(0,1.03,.081,2.443,1.045,.482,0x583932,'wood')
      B(0,1.583,-.026,2.545,.092,.528,0x83604d,'wood')
      F(0,2.684,.158,2.618,2.216,.16,smoke)
      for(let s of sides){
        B(s*1.169,2.51,.037,.095,1.83,.354,0x795543,'wood')
        for(let j=0;j<3;j++)for(let i=0;i<4;i++)
          B(s*(.14+.265*i),1.759+j*.208,-.031,.211,.186,.079,pick([0x924634,0xb88a53,0xd9c399,0x50717d]),'cloth')
      }
      B(0,2.457,.03,2.374,.097,.418,oak,'wood')
      B(0,2.982,-.041,2.112,.859,.11,0x242c38)
      label(0,3.084,-.105,1.799,.284,'TOWER CLIMB',0x242c38,pale)
      label(0,2.782,-.105,1.564,.179,'Tickets and gifts',0x242c38,brass)
      P()
    }
    // Viewing gallery. Give the visitor just over a metre between the
    // lantern and parapet, including a way round each pinnacle.
    F(0,42.399,t,10.587,.298,10.587,smoke)
    for(let k=0;k<4;k++){
      T(0,0,t,k*pi/2)
      F(0,42.804,-5.068,10.364,.545,.345,ash)
      if(near){
        F(0,43.078,-5.068,10.359,.136,.422,dust)
        for(let i=-4;i<=4;i++){
          if(abs(i)<2)continue
          F(i*1.176,43.394,-5.059,.603,.546,.409,ash)
          F(i*1.176,43.67,-5.059,.69,.094,.465,dust)
        }
        B(0,43.689,-5.019,9.774,.032,.035,iron,'metal')
        for(let s of sides)B(s*1.116,43.368,-5.018,.037,.651,.035,iron,'metal')
      }
      P()
    }
    if(near){
      B(0,43.746,t+3.948,1.077,2.39,.121,0x594236,'wood')
      for(let j=-3;j<=3;j++)B(j*.138,43.746,t+4.015,.017,2.321,.028,0x342f30,'metal')
      label(0,44.21,t+4.049,.822,.229,'STAIRS',0x135651,pale,pi)
      B(.376,43.661,t+4.079,.112,.087,.104,brass,'metal')
    }
    // The nave has no roof. Looking back on the walk from Priory Street
    // should show the sky through more than one layer of tracery.
    function aisle(x,z,X,Z,n,H,lites,glazed){
      const L=hypot(X-x,Z-z),step=L/n,sill=z===57.11&&Z===z?3.61:2.23
      const aperture=step-1.542,rise=Math.min(4.72,aperture*.714)
      const peak=H-.695,spring=peak-rise
      T(x,0,z,atan2(Z-z,X-x))
      F(L*.5,sill*.5,0,L,sill,.946,ash)
      F(L*.5,H-.167,0,L,.546,1.06,clay)
      if(!far){
        F(L*.5,sill-.16,0,L,.161,1.18,dust)
        F(L*.5,H-.513,0,L,.168,1.113,dust)
        if(near)for(let k=0;k<n*5;k++){
          const y=.091+random()*.416
          F((k+.5)*step/5,H+.103+y*.5,.013,step*.193,y,1,pick(chisel))
        }
      }
      for(let i=0;i<n;i++){
        const u=(i+.5)*step
        for(let s of sides){
          const a=u+s*(step+aperture)*.25
          F(a,(sill+H)/2,0,.772,H-sill,.941,pick(chisel))
        }
        if(!far||H>14){
          G.towerHead(u,spring,0,aperture+.001,rise,.941,clay,'stone')
          tracery(u,glazed?-.491:0,sill,spring,rise,aperture,lites,glazed?.26:.862,glazed,H>14)
          if(near&&H>12){
            G.towerRib(u,spring,0,aperture*.973,rise*.953,1.147,ash,'stone')
            F(u,spring-.045,.017,aperture,.194,.848,dust)
          }
          if(near&&glazed)F(u,(sill+H)/2,0,aperture+.016,H-sill,.614,ash)
        }else{
          F(u,H-1.33,0,aperture,2.16,.94,ash)
          F(u,H*.5,0,.22,H-.8,.49,dust)
        }
        const p=i*step
        F(p,H*.397,-.544,1.057,H*.794,1.084,ash)
        if(!far){
          F(p,H*.78,-.536,.944,.806,.994,dust,0,.587)
          F(p,1.29,-.737,1.328,2.425,1.355,smoke)
          F(p,2.636,-.65,1.317,.614,1.369,dust,0,.498)
          if(near){
            F(p,H*.443,-.567,1.193,.196,1.254,dust)
            F(p,H*.907,-.279,.658,H*.233,.822,pick(chisel))
            if(i%2===0&&H>10) {
              F(p,H+.446,-.26,.348,.98,.481,dust)
              crocket(p,H+.964,-.26,.442,.807,dust)
            }
            F(p,H*.554,.532,.447,H*.889,.324,pick(chisel))
            F(p,1.193,.603,.786,1.377,.569,dust)
            for(let j=0;j<3;j++){
              const x=p+step*(.177+j*.312)
              F(x,.992,.47,step*.207,.65,.093,pick(chisel))
            }
          }
        }
      }
      P()
    }
    for(const line of ruinPlan.walls)aisle(...line)
    // One roofed chapel. The copper green is kept for the modern wing.
    F(-10.38,4.738,12.389,10.31,9.436,12.856,smoke)
    R(-10.38,10.458,12.389,12.942,2.073,10.441,slate,'slate',pi/2)
    if(!far){
      T(-5.177,0,12.399,pi/2)
      for(let s of sides)tracery(3.108*s,-.063,2.54,6.164,2.62,4.199,4,.29,true)
      P()
      F(-10.602,4.74,18.891,10.312,9.474,.512,ash)
      T(-10.55,0,19.26,pi)
      tracery(0,-.011,2.33,6.051,2.56,5.49,5,.331,true)
      P()
    }
    // The altar and the lettering behind it occupy separate depth planes.
    F(0,.714,52.672,7.15,.366,3.44,dust)
    F(0,.626,52.171,7.73,.19,3.52,ash)
    F(0,1.367,52.979,4.358,.924,1.708,ash)
    F(0,1.945,52.979,4.704,.194,1.818,buff)
    B(0,4.463,53.303,.242,5.026,.308,0x30231e,'bark',0,0,.018)
    B(0,5.706,53.279,3.098,.235,.33,0x271f1d,'bark',0,0,-.089)
    B(0,-.136,-7.331,6.648,.259,14.901,0x9a8b81,'paving')
    if(far)return
    for(let s of sides){
      B(s*1.743,.5315,30.32,.278,.016,48.79,0xa98e7f,'stone')
      B(s*1.941,.5334,30.305,.071,.017,48.73,0x5c4742,'stone')
    }
    // Truncated footings still mark out the former colonnades.
    for(const [x,z] of ruinPlan.bases){
      pillar(x,.684,z,1.594,.341,ash)
      if(near){
        const u=x+Math.sign(x)*.479
        B(u,1.306,z,.216,.236,.414,iron,'metal',0,0,-.527*Math.sign(x))
        B(u+Math.sign(x)*.056,1.411,z,.174,.039,.324,0xffd798,'lamp',0,0,-.527*Math.sign(x))
      }
      pillar(x,.922,z,1.274,.153,dust)
      if(near){
        pillar(x,1.082,z,1.074,.187,smoke)
        for(let j=0;j<6;j++)pillar(x+.483*cos(j*pi/3),1.121,z+.483*sin(j*pi/3),.318,.235+random()*.22,pick(chisel))
      }
    }
    for(let [x,z] of ruinPlan.benches){
      T(x,0,z,x>0?-pi/2:pi/2)
      for(let s of sides){
        F(s*1.577,.742,0,.31,.44,.593,smoke)
        F(s*1.577,.946,0,.38,.083,.645,dust)
      }
      if(!near)B(0,1.038,0,3.948,.12,.646,oak,'wood')
      else{
        for(let j=-2;j<=2;j++)B(0,1.038,j*.143,3.948,.116,.127,0x744c38,'wood')
        if(x<0&&z<24){
          B(.542,1.125,.037,.379,.068,.725,0x86282d,'wool',.072)
          B(.519,.971,.384,.381,.339,.064,0x86282d,'wool',.071,-.108)
          for(let j=0;j<10;j++)B(.347+j*.037,.776,.412,.021,.102,.02,0xad832e,'wool',0,0,j*.036-.188)
        }
      }
      P()
    }
    if(!near)return
    for(let k=0;k<4;k++){
      const n=k%2?10:7,r=4.293/n
      for(let j=0;j<n;j++){
        const x=(j+.5-n*.5)*r
        F(x,1.015+.227*k,52.068+random()*.081,r-.021,.191+random()*.038,.173,pick(chisel),0,0,random()*.104-.052)
      }
    }
    for(let j=0;j<6;j++)B(0,5.601+j*.045,53.235,.301,.024,.466,iron,'metal',0,0,-.113)
    F(0,2.611,56.47,6.371,.715,.378,0x755046)
    label(0,2.609,56.268,5.85,.507,'F A T H E R   F O R G I V E',0x755046,0xe9c171)
    // Carry the approach edging into the churchyard wall.
    for(let s of sides){
      F(s*3.432,-.076,-7.331,.219,.141,14.88,smoke)
      for(let j=0;j<6;j++){
        const x=s*(5.347+2.123*j)
        F(x,.267,1.327,2.093,.528,.579,pick(chisel))
        F(x,.633,1.328,2.094,.184,.681,dust)
      }
    }
  }
  // Coventry University on Priory Street. Two generated office plots stand
  // for one low, panelled administration wing on the 2018 side of the square.
  function prioryWing() {
    const bronze=0x56524c,gold=0xd6af61,copper=0x4c6663,block=0x36393a
    const main=b.x<1555, edge=w/2
    wall(8.241,0x6c716a,'stone',.126,d-.252,w-.251)
    B(0,8.263,D,w,.388,d,block,'metal')
    B(0,.402,D,w-.024,.62,d-.025,slate,'stone')
    for(let j=0;j<4;j++){
      const size=(j%2?d:w)-.323,z=(j%2?w:d)*.5,n=j%2?7:11
      T(0,0,D,j*pi/2)
      for(let q=0;q<2;q++){
        B(0,2.62+3.821*q,-z+.086,size,2.673,.121,0x385266,'darkglass')
        B(0,1.011+3.821*q,-z+.063,size,1.04,.124,copper,'metal')
        if(far)continue
        B(0,3.273+3.821*q,-z+.012,size,.098,.095,bronze,'metal')
        B(0,1.515+3.821*q,-z+.013,size,.076,.133,0x99a290,'metal')
        if(near)for(let i=0;i<n;i++){
          const x=X(i,n,size)
          B(x,2.394+3.821*q,-z+.042,size/n-.14,1.63,.056,pick([0x314349,0x314754,0x434f58]),'glass')
          B(x,2.753+3.821*q,-z-.015,.039,2.245,.055,copper,'metal')
        }
      }
      if(!far)for(let i=0;i<=n;i++)B(i*size/n-size/2,4.258,-z+.025,.092,7.66,.156,copper,'metal')
      P()
    }
    if(main){
      T(-edge+.044,0,D+.43,-pi/2)
      B(0,4.846,.802,10.946,9.686,1.696,block,'stone')
      B(0,2.599,-.093,8.702,5.014,.103,0x1d2f3f,'darkglass')
      if(!far){
        // Lettering and a small original rising bird in folded brass.
        label(0,6.102,-.056,8.816,.734,'COVENTRY UNIVERSITY',block,gold)
        for(let s of sides)for(let k=0;k<3;k++){
          G.tri([.023*s,7.01,-.118],[s*(1.093-k*.113),9.027-.34*k,-.118],[s*.166,7.718-.232*k,-.157],gold,'metal')
        }
        for(let k=-3;k<=3;k++)B(k*1.369,2.622,-.196,.079,5.057,.088,iron,'metal')
        B(0,3.198,-.197,8.672,.107,.083,bronze,'metal')
        B(0,5.204,-.41,9.234,.204,.944,bronze,'metal')
        for(let k=-3;k<=3;k++)B(k*1.273,5.061,-.656,.214,.067,.111,0xfad09a,'lamp')
      }
      P()
    }else{
      B(0,4.306,.409,8.31,8.331,1.104,0x854e3e,'brick')
      B(0,4.513,-.185,4.189,7.069,.146,0x284251,'darkglass')
      if(!far)for(let k=-2;k<=2;k++)B(k*.943,4.513,-.251,.075,7.092,.188,bronze,'metal')
    }
  }
  // Anonymous blocks around the Ring Road. Separate structural ribs
  // survive the middle distance, where a single ribbon looked striped.
  function ringOffice(){
    const floors=count(h,type==='office'?3.583:3.275),dy=h/floors
    const style=b.seed%5,grid=style===1||style===4
    const wall=style===0?0x9a6650:style===1?0xbca68d:style===2?0x784d41:style===3?0x717575:0xad9a89
    const trim=style===4?0x6c7e79:style===3?0x4a535a:style===2?0x93684c:0x807970
    const mat=style===2||!style?'brick':'stone'
    const glass=pick([0x424d56,0x384554,0x4c5255,0x435156])
    const n=count(w,style===2?3.886:grid?2.957:4.876),bay=(w-.616)/n
    B(0,h*.5,D,w-.467,h,d-.221,glass,'darkglass')
    B(0,.41,D,w-.327,.839,d-.113,trim,'stone')
    for(let i=1;i<floors;i++){
      B(0,dy*i,D,w-.428,dy*(grid?.31:.459),d-.101,wall,mat)
      if(near)B(0,dy*(i+.156),D,w-.432,.096,d-.052,trim,'metal')
    }
    for(let j=0;j<=n;j++){
      const x=j*bay+(.616-w)*.5
      B(x,h*.5,D,bay*(grid?.088:.179),h,d-.042,j%2&&!grid?trim:wall,mat)
    }
    // Lift core, vents and parapet catch the sunset above the street.
    const x=(b.seed&1?1:-1)*w*.263
    B(x,h*.525,D,w*.134,h*1.05,d-.024,trim,'stone')
    B(0,h-.134,D,w,.384,d-.015,trim,'stone')
    B(0,h+.043,D,w-.523,.089,d-.32,0x514e4d,'slate')
    B(x,h+.613,D,w*.174,1.209,d*.373,wall,mat)
    // One through-pane serves both elevations. Keep occupied windows
    // at every distance so whole floors don't go dark on the approach.
    const office=type==='office'
    for(let i=0;i<floors;i++)for(let j=0;j<n;j++){
      const xx=X(j,n,w-.616)
      if(Math.abs(x-xx)<w*.078)continue
      const use=random(),pane=pick(panes)
      const cool=office&&use<.061,lit=use<(office?.365:.579)
      if(!near&&!lit)continue
      B(xx,dy*(i+.5),D,bay*(grid?.898:.805),dy*(grid?.658:.508),d-.118,
        cool?0x92a9b0:pane,cool?'lamp':lit?'glass':'darkglass')
    }
    if(far)return
    for(let s of sides){
      B(s*(W-.186),h*.5,D,.211,h,d*.314,wall,mat)
      for(let j=0;j<=3;j++)
        B(s*(W-.126),h*.5,D+X(j,4,d)*1.278,.172,h,.569,trim,'stone')
    }
    B(x,h+1.294,D,w*.185,.141,d*.385,slate,'metal')
    B(-x,h+.723,D-1.67,2.128,1.286,3.73,lead,'metal')
    if(!near)return
    for(let s of sides){
      C(-x+.51*s,h+1.433,D-1.663,.877,.214,.877,0x3b4145,'metal')
    }
    B(0,1.518,.008,3.199,3.032,.164,iron,'metal')
    B(0,1.552,-.091,2.925,2.819,.074,glass,'darkglass')
    B(0,1.556,-.153,.123,2.832,.112,lead,'metal')
    B(0,3.245,-.316,4.526,.207,1.197,trim,'metal')
    for(let s of sides)B(s*1.387,3.131,-.621,.648,.023,.157,0xffd498,'lamp')
  }

  function cathedral() {
    // From the ruins the liturgical west entrance faces south. Local -X
    // looks out on Priory Street. Keep the vestibule at the playable door.
    const {cos,sin,hypot,atan2}=Math,{tri}=G
    const rose=0x895543,pink=0x996350,dun=0xb37f63,roofEdge=0x477265,
      bronze=0x40362d,patina=0x36544f,ash=0xbab4a9,rift=0x46554f
    const screen=3.72,dy=2.5,dx=1.4
    function beam(x,y,z,u,v,t,width,c,material='metal'){
      const a=u-x,b=v-y,k=t-z,len=hypot(a,b,k)
      B((x+u)/2,(y+v)/2,(z+t)/2,len,width,width,c,material,atan2(k,a),0,Math.asin(b/len))
    }
    // Shallow copper-clad nave roof. An open nave gives real parallax
    // through the plate-glass screen, including the back of the chairs.
    B(0,.11,35.5,38,.22,71,0x716456,'paving')
    B(0,11,70.43,36.2,22,1.14,rose,'stone')
    B(0,21.82,37.45,36.84,.43,67.5,roofEdge,'metal')
    B(0,21.55,37.51,29.24,.24,67.52,0x807563,'wood')
    R(0,23.59,37.36,67.4,3.22,36.8,0x50776d,'metal',pi/2)
    // The five pairs of vertical windows face the altar. Their returns
    // conceal the glass from a visitor looking north down the main axis.
    for(const s of sides) {
      for(let j=0;j<5;j++) {
        const z=21+j*9.8
        B(s*16.55,10.97,z+4.9,.95,21.94,10.72,pink,'stone',-s*.352)
        B(s*16.68,11,z+9.8,4.37,22,.33,far?glass:0x18232d,'darkglass')
        if(far)continue
        B(s*18.68,11.09,z+9.8,.45,21.87,.54,rose,'stone')
        if(!near){
          B(s*16.69,11,z+10.03,3.53,20.85,.16,0x345775,'darkglass')
          continue
        }
        const light=[0x283353,0x873737,0x3a5142,0x593859,0x815a28][j]
        for(let i=0;i<4;i++) {
          const x=s*(15.34+i*.877)
          B(x,11,z+10.05,.803,20.72,.155,light,'lamp')
          B(x+s*.431,11,z+10.11,.077,20.89,.23,ash,'stone')
        }
        for(let i=0;i<5;i++)B(s*16.65,4.2+i*3.44,z+10.19,3.54,.077,.145,bronze)
      }
      B(s*15.42,11,19.6,1.4,22,3.8,rose,'stone')
      B(s*13.8,11,4.97,1.07,22,2.57,rose,'stone')
    }
    // The high concrete porch links the two cathedral axes. Three
    // short vaults on each wing stand on eight round sandstone piers.
    for(const s of sides){
      B(s*13.56,10.54,1.95,1.17,21.08,3.8,rose,'stone')
      for(let i=0;i<4;i++){
        const x=s*(14.81+i*1.93)
        C(x,10.1,.79,1.08,20.2,1.08,pink,'stone')
        if(near){
          C(x,.35,.79,1.23,.55,1.23,rose,'stone')
          C(x,20.08,.79,1.24,.63,1.24,dun,'stone')
          for(let j=1;j<9;j++)C(x,.42+j*2.25,.79,1.093,.027,1.093,0x74483b,'stone')
        }
        if(i===3||far)continue
        for(let j=0;j<4;j++){
          const a=j*.25,b=a+.25
          const y=t=>20.02+2.75*t*(1-t)
          B(x+s*(a+b)*.965,(y(a)+y(b))*.5,.34,hypot(.483,y(a)-y(b))+.03,.24,11.1,ash,'stone',
            0,0,s*atan2(y(b)-y(a),.483))
        }
      }
    }
    B(0,21.13,.35,44,.25,11.4,roofEdge,'metal')
    if(far)B(0,20.14,0,44,1.37,11.33,rose,'stone')
    else{
      // A barrel vault spans the central walk. Keep the dark gap
      // between shell and fascia so the underside reads from ground level.
      for(let i=-10;i<10;i++){
        const a=i/10,b=(i+1)/10,y=t=>20.69-1.64*t*t
        const len=hypot(1.366,y(b)-y(a))+.021,t=atan2(y(b)-y(a),1.366)
        B((a+b)*6.83,(y(a)+y(b))/2,-.6,len,.26,9.12,ash,'stone',0,0,t)
        B((a+b)*6.83,(y(a)+y(b))/2+.071,-5.17,len+.015,.36,.32,dun,'stone',0,0,t)
      }
      B(0,20.82,-5.318,44,.47,.15,rose,'stone')
      B(0,21.14,-5.38,44,.21,.19,roofEdge,'metal')
      for(const s of sides)B(s*13.48,19.56,-.75,.77,1.92,9.48,pink,'stone')
    }
    // Bow the 195 baptistry panes towards University Square, east of
    // the screen. The radial design continues the colours of the room.
    const curve=t=>[-21.52+2.78*t*t,13.95+6.46*t]
    B(-16.19,11,4.66,5.35,22,1.92,pink,'stone',-.016)
    B(-18.89,11,4.93,1.04,22,5.6,pink,'stone')
    B(-16.39,11,2.97,4.64,22,1.6,rose,'stone')
    if(!far){
      // A short Priory Street stair at the end of the porch.
      for(let i=0;i<8;i++)B(-21.81+.326*i,.109+i*.082,4.83,.37,.108,5.86,ash,'stone')
      for(const s of sides){
        const z=4.83+s*2.86
        B(-20.55,.417,z,2.58,.85,.33,dun,'stone')
        if(near){
          for(let j=0;j<4;j++)B(-21.65+j*.68,1.2,z,.059,.92,.063,iron,'metal')
          B(-20.56,1.659,z,2.23,.077,.083,bronze,'metal')
        }
        E(-21.48,.497,z+s*.59,.793,.811,.793,rose,'stone')
      }
    }
    B(-17.13,11,20.66,4.87,22,1.34,rose,'stone')
    B(-17.4,21.66,13,9.17,.67,16.76,roofEdge,'metal')
    const n=far?5:13
    for(let i=0;i<n;i++){
      const [x,z]=curve(2*i/n-1),[X,Z]=curve(2*(i+1)/n-1)
      const l=hypot(X-x,Z-z)
      T((x+X)/2,0,(z+Z)/2,atan2(Z-z,X-x))
      B(0,11,0,l+.054,21.98,.32,glass,'darkglass')
      if(!far)B(-l/2,11,.15,.134,21.84,.48,dun,'stone')
      const rows=near?15:5
      for(let j=0;j<rows;j++){
        const r=hypot((i+.5)*13/n-6.5,(j+.5)*15/rows-7.5)+((i*7+j*11)%13)/14
        const c=r<1.57?0xffe693:r<2.59?0xe9a334:r<3.51?0xb75222:r<4.55?0x923832:
          [0x30497c,0x1e4470,0x235570,0x402759,0x183457][(j*7+i*13)%5]
        B(0,.52+(j+.5)*20.84/rows,.204,l-.125,20.84/rows-.069,.06,c,'lamp')
      }
      P()
    }
    // The green slate Chapel of Unity and the laterally glazed chapel
    // tucked into the opposite corner soften the angular nave.
    C(16.24,4.88,12.43,10.6,9.73,10.6,rift,'slate')
    C(16.24,9.79,12.43,10.82,.33,10.82,roofEdge,'metal')
    B(14.77,11.06,12.66,2.38,21.9,15.54,rose,'stone')
    C(-17.84,4.42,64.2,8.14,8.84,8.14,glass,'darkglass')
    C(-17.84,8.86,64.2,8.31,.31,8.31,roofEdge,'metal')
    if(!far)for(let i=0;i<10;i++){
      T(16.24,0,12.43,i*pi/5)
      B(0,4.91,-5.086,1.64,9.45,.19,0x425663,'darkglass')
      for(const s of sides)B(s*.592,4.94,-5.157,.39,9.63,.706,rift,'slate',0,.052)
      P()
      T(-17.84,0,64.2,i*pi/5)
      for(let j=0;j<3;j++)B((j-1)*.73,4.44,-3.93,.16,8.7,.36,ash,'stone')
      P()
    }
    // Bronze lattice flèche, rising above the baptistry. The two
    // rising blades at its crown are an original interpretation.
    for(const s of sides) {
      if(!far)for(const t of sides){
        beam(.52*s,24,13+.52*t,.14*s,48.9,13+.14*t,.124,patina)
        if(near)for(let i=0;i<11;i++){
          const y=24.8+i*2.13,r=.5-.033*i
          beam(s*r,y,13+r*t,-s*(r-.033),y+2.13,13+(r-.033)*t,.052,bronze)
        }
      }
      beam(0,50.21,13,2.23*s,51.49,13,.29,bronze)
      beam(0,50.22,13,0,51.51,13+2.25*s,.27,bronze)
    }
    C(0,38.22,13,far?.64:.18,28.49,far?.64:.18,bronze,'metal')
    // Preserve the grid and entrance at every distance.
    for(let i=0;i<=19;i++)B((i-9.5)*dx,10.26,screen,far?.138:.066,20.02,.127,bronze,'metal')
    for(let j=0;j<=8;j++)B(0,.26+dy*j,screen-.062,26.6,far?.118:.058,.107,bronze,'metal')
    B(0,1.59,2.06,5.82,2.92,4.1,bronze,'wood')
    B(0,3.11,2.11,6.31,.25,4.82,patina,'metal')
    if(far){
      B(0,10.09,screen+.12,26.6,20.18,.14,glass,'darkglass')
      T(-19.446,0,4.809,-pi/2)
      for(const s of sides)tri([0,6.64,-.49],[2.13*s,13.41,-.96],[.36*s,10.2,-.41],patina,'metal')
      E(0,8.33,-.79,1.16,5.8,.76,patina,'metal')
      P()
      return
    }
    // Keep the foreground threshold aligned with the entrance trigger.
    B(0,.108,-.84,26,.102,1.36,cement,'stone')
    B(0,.176,-.26,25.88,.098,1.36,ash,'stone')
    if(near)for(const s of sides){
      for(let j=0;j<3;j++){
        B(s*2.951,1.83,.721+j*1.29,.094,1.78,1.161,glass,'darkglass')
        B(s*2.982,1.49,.15+j*1.29,.062,2.66,.078,patina,'metal')
      }
    }
    B(0,2.84,-.054,5.64,.46,.21,bronze)
    for(const s of sides){
      for(let i=0;i<2;i++){
        const x=s*(.699+1.38*i)
        B(x,1.47,-.063,1.29,2.5,.18,0x785039,'wood')
        B(x,1.76,-.17,1.09,1.59,.099,glass,'darkglass')
        if(near){
          B(x-s*.48,1.22,-.273,.036,.98,.084,brass,'metal')
          B(x,.43,-.175,1.18,.25,.038,bronze,'metal')
        }
      }
      if(near){
        B(2.92*s,1.57,-.054,.17,2.68,.27,patina,'metal')
        B(5.57*s,3.1,3.37,.22,4.93,.28,bronze,'metal')
        E(5.57*s,5.61,3.28,.43,.47,.45,0xffd99b,'lamp')
        B(6.66*s,1.22,3.43,1.76,1.87,.15,patina,'metal')
        label(6.66*s,1.84,3.334,1.56,.38,s<0?'SERVICES':'WELCOME',patina,pale)
        const words=s<0?['Morning Prayer','Eucharist','Evensong']:['The Nave','The Chapel of Unity','The Tower']
        for(let j=0;j<3;j++) {
          label(s*6.66,1.436-.34*j,3.32,1.48,.254,words[j],patina,cream)
          B(s*6.66,1.269-.34*j,3.322,1.43,.02,.043,stone)
        }
        B(s*1.83,3.035,-.278,.124,.054,.029,0xffcc89,'lamp')
        B(s*1.46,1.147,-.236,.055,.174,.036,brass,'metal')
      }
    }
    label(0,2.851,-.17,5.26,.386,'C O V E N T R Y   C A T H E D R A L',bronze,pale)
    // Nineteen lights, eight bands, six pairs of ties. The openings
    // frame the room beyond. Use reflective panes at the margins only.
    for(const s of sides){
      B(s*11.23,10.25,screen+.09,4.14,20,.067,0x365264,'darkglass')
      for(let i=0;i<3;i++) {
        const x=(i*3+1.5)*dx*s
        beam(x,10.26,screen,x,20.96,-2.81,.04,bronze)
        beam(x,10.26,screen,x,21.57,8.82,.04,bronze)
        if(near)B(x,10.26,screen-.074,.118,.205,.144,brass,'metal')
      }
    }
    B(0,18.991,screen+.09,18.22,2.43,.067,0x41545a,'darkglass')
    // The far end is a much lighter model of the actual interior.
    B(0,10.17,68.52,16.88,19.8,.22,0x284e43,'lamp')
    for(let i=0;i<(near?8:3);i++)E(0,12,68.33-i*.095,13-i*1.17,16-i*1.69,.094,
      [0x375851,0x9f7138,0x1b4e42][i%3],'lamp')
    B(0,1.26,60.84,6.24,.52,1.27,pale,'lamp')
    B(0,3.72,60.8,.18,4.56,.26,brass,'lamp')
    B(0,4.65,60.8,3.36,.25,.22,brass,'lamp')
    for(const s of sides){
      B(s*12.08,10.84,57.84,4.2,19.76,3.47,bronze,'wood')
      if(near){
        for(let j=0;j<6;j++){
          const z=10+j*9.35
          beam(s*14.36,19.36,z,s*7.18,21.43,z+4.65,.169,ash,'stone')
          beam(s*14.36,19.36,z,s*7.18,21.43,z-4.65,.169,ash,'stone')
          B(7.33*s,12.11,z,.131,1.21,.13,0xf9d3a2,'lamp')
          B(7.33*s,16.79,z,.024,8.02,.024,bronze,'metal')
        }
        for(let j=0;j<14;j++){
          const z=14+j*2.07
          B(s*2.4,.61,z+.21,.13,.86,.32,0x4f3021,'wood')
        }
      }
      for(let i=0;i<(near?13:4);i++)
        B(s*(10.52+i*.256),11.4,55.96,.183,12.42+2.2*sin(i*.45),.21,stone,'metal')
      for(let i=0;i<6;i++){
        const z=10+i*9.35
        B(s*14.33,10.74,z,.55,21.29,.46,ash,'stone')
        beam(s*14.32,19.36,z,0,21.48,z,.29,ash,'stone')
        B(s*7.33,19.29,z,.34,.19,.32,0xffd495,'lamp')
      }
      for(let j=0;j<(near?20:6);j++) {
        const z=14+j*2.07
        B(6.02*s,near?.99:.73,z,7.52,near?.52:1.04,.16,j%3?oak:0x815e42,'wood')
        if(near)B(6.02*s,.482,z+.2,7.56,.52,.62,bronze,'wood')
      }
    }
    // Bronze relief on the baptistry wall. Build a folded wing on
    // either side of a tilted shield, with a broken ring below.
    T(-19.446,0,4.809,-pi/2)
    const darkBronze=0x223931,verdigris=0x355346,edge=0x5d6b52
    function limb(x,y,z,u,v,t,width,c=patina){
      const a=u-x,b=v-y,k=t-z,len=hypot(a,b,k)
      E((x+u)/2,(y+v)/2,(z+t)/2,len+width*.51,width,width,c,'metal',atan2(k,a),0,Math.asin(b/len))
    }
    for(const s of sides){
      const a=s*.96
      tri([0,6.64,-.49],[a*2.13,13.41,-.96],[a*.69,11.64,-.41],patina,'metal')
      tri([0,6.64,-.48],[a*.69,11.64,-.4],[a*.12,10.33,-.34],bronze,'metal')
      if(near)for(let i=0;i<9;i++){
        const x=.33+i*.187,y=7.43+i*.386
        tri([s*.21,y,-.58],[x*s,y+2.57,-.93],[s*(x+.18),y+2.79,-.91],i%2?verdigris:darkBronze,'metal')
        beam(s*.26,y,-.61,s*x,y+2.57,-.96,.052,edge)
      }
    }
    E(.202,10.86,-.923,.693,.923,.698,patina,'metal',0,0,.32)
    E(.007,9.38,-.76,1.316,2.503,.711,darkBronze,'metal',0,0,-.186)
    E(.13,10.04,-.845,1.712,.814,.842,verdigris,'metal',0,0,-.189)
    for(const s of sides){
      const k=.58*s-.23,h=.75*s+.14
      limb(s*.37,8.37,-.78,k,6.983,-.99,.466)
      limb(k,6.983,-.99,h,5.568+s*.14,-.89,.313)
      limb(h,5.568+s*.14,-.89,h+s*.324,5.466+s*.14,-1.176,.201,darkBronze)
      limb(s*.562,10.134-s*.089,-.907,s*1.08,9.38+s*.51,-1.071,.412)
      limb(s*1.08,9.38+s*.51,-1.071,s*1.31,8.72+s*1.142,-1.17,.267)
      tri([0,9.04,-1.19],[s*.72,7.632,-1.18],[-.23,6.766,-1.431],s===1?patina:bronze,'metal')
      if(near){
        E(s*1.313,8.72+s*1.142,-1.17,.223,.353,.236,edge,'metal')
        for(let j=0;j<3;j++)beam(.174*s,8.76-j*.041,-1.12,s*(.68-j*.169)-.137,7.587-.291*j,-1.362,.034,edge)
        tri([.21,11.212,-1.206],[.17+s*.23,10.92,-1.197],[.094,10.61,-1.297],s===1?patina:darkBronze,'metal')
      }
    }
    beam(-.08,5.097,-1.106,1.866,11.998,-1.399,.089,bronze)
    if(near){
      tri([1.693,11.74,-1.417],[2.02,12.641,-1.427],[1.947,11.682,-1.506],edge,'metal')
      beam(.14,11.118,-1.324,.068,10.806,-1.377,.052,edge)
      limb(.691,10.723,-.898,.15,11.371,-.78,.324,darkBronze)
      limb(-.367,11.113,-.799,.151,11.376,-.78,.311,darkBronze)
    }
    const curl=t=>[1.79*cos(t),4.793+.402*sin(t*2),-.827+.31*sin(t)]
    const bends=near?24:12
    for(let i=0;i<bends;i++){
      const a=i/bends*5.43,b=(i+1)/bends*5.43
      beam(...curl(a),...curl(b),.188,i%4?patina:edge)
    }
    if(near)for(let i=0;i<7;i++){
      const [x,y,z]=curl(i*.84)
      beam(x,y,z,x,y,-.013,.081,bronze)
    }
    P()
    // Sixty-six little designs cut from a narrow palette of strokes.
    // The silhouette and gesture vary across each row. No traced glass.
    for(let j=1;j<=7;j++)for(let i=-9;i<=9;i++){
      if((i+j)%2!==0||(!i&&j===2))continue
      const x=i*dx,y=.26+(j+.5)*dy,z=screen-.033,u=.09*sin(i*7+j*2)
      const c=[0x99a6ab,0x94a4ad,0x889ca1][(i+10+j)%3]
      if(!near){
        for(const s of sides)tri([x,y+.34,z],[x+s*.49,y+.11,z-.019],[x+s*.21-u,y-.76,z-.021],c)
        continue
      }
      tri([x+u,y+.614,z],[x+u-.089,y+.46,z-.018],[x+u+.089,y+.46,z-.016],c)
      tri([x+u,y+.324,z],[x+u+.089,y+.46,z-.016],[x+u-.089,y+.46,z-.018],c)
      const sweep=sin(i*3.6+j*1.56)
      tri([x+u,y+.37,z],[x-.117,y-.24,z-.03],[x+.11,y-.29,z-.029],c)
      tri([x-.118,y-.24,z-.03],[x+.11,y-.29,z-.029],[x-.169*sweep,y-.96,z-.01],c)
      for(const s of sides) {
        const X=x+s*.57,Y=y+.24+.65*sin(i*.35+j*1.89+s*.3)
        tri([x+u,y+.23,z],[X,Y,z-.028],[X-.16*s,Y-.15,z-.023],c)
        tri([x+u,y+.18,z],[X-.075*s,Y-.142,z-.027],[X-.198*s,Y-.232,z-.023],c)
        tri([x+u,y+.13,z],[X-.124*s,Y-.24,z-.031],[X-.20*s,Y-.35,z-.036],c)
        tri([x+u,y+.19,z],[x+s*.32-u-.086*sweep,y-.76,z-.018],[x+s*.17-u,y-.82,z-.015],c)
        if(j<4)beam(x,y+.183,z,x+s*.43,y-.383+u*s,z,.019,c,'plain')
      }
    }
  }

  function godiva() {
    const bronze=0x436459,patina=0x4c7362
    bar(.21,.4,D,3.1,cement,3.8)
    bar(.89,1.18,D,1.55,stone,3.18)
    bar(1.56,.21,D,1.81,slate,3.34)
    label(0,1.03,D-.791,1.77,.3,'LADY GODIVA',iron,brass)
    T(0,1.67,D,.16)
    E(0,1.26,0,1.94,.88,.66,bronze,'metal')
    E(.77,1.69,0,.53,1.34,.49,patina,'metal',0,0,-.44)
    E(1.16,2.11,0,.83,.4,.33,bronze,'metal',0,0,-.48)
    for (const s of sides)for(const q of sides){
      const x=s*.68,z=q*.2, high=s*q===1
      E(x,1.08,z,.52,.88,.37,bronze,'metal')
      C(x+s*.03,.71,z,.18,.74,.18,bronze,'metal',0,0,s*(high?.47:-.2))
      C(x+s*(high?.08:-.11),high?.33:.29,z,.148,.63,.15,bronze,'metal',0,0,s*(high?-.3:-.12))
      E(x+s*(high?.02:-.126),.077,z,.25,.17,.19,bronze,'metal')
    }
    E(-1.05,.98,0,.22,1.57,.24,bronze,'metal',0,0,-.396)
    // Sculpted rider in a flowing mantle.
    E(-.17,2.07,0,.55,1.04,.43,patina,'metal',0,0,-.18)
    E(-.11,2.69,0,.33,.43,.34,patina,'metal',0,0,-.22)
    E(-.32,2.51,.01,.31,.82,.39,bronze,'metal',0,0,-.31)
    for(const s of sides) {
      K(.997,2.414,s*.12,.101,.262,.12,bronze,'metal',0,0,.18)
      E(-.24,1.52,.318*s,.72,1.11,.24,patina,'metal',0,0,-.47)
      E(.2,2.14,s*.2,.83,.14,.15,patina,'metal',0,0,-.67)
    }
    P()
  }
  // Fairfax Street before the City of Culture work. The door, rather
  // than the middle of the lot, sets out the stonework and tactile path.
  function poolMeadow(){
    const stone=0xe5d4b3,ochre=0xbca986,red=0x974f37,orange=0xdd5b18,navy=0x183c6a
    const gate=-3.4
    wall(5.51,red,'brick')
    bar(.25,.49,-.03,.12,0x684039)
    bar(5.46,.18,-.021,.51,stone)
    bar(5.05,.105,-.05,.19,ochre)
    for(let i=0;i<5;i++)R(X(i,5,w),6.23,D+2.82,d-5.58,1.51,w*.20,0x566562,'metal',pi/2)
    // Brick spandrels between dark glazed lights. The waiting groups
    // and the two departure boards either side belong to life.js.
    for(let i=-5;i<=6;i++){
      if(Math.abs(i)<2)continue
      const x=gate+5.44*i
      if(i===2){
        // PA’s World, Kiosk 1. Interpret the sign from Fairfax Street.
        B(x,2.04,-.088,4.61,4.05,.21,navy,'metal')
        if(far)continue
        pane(x-1.48,1.44,-.212,1.314,2.57,glass,'darkglass')
        pane(x+.674,1.86,-.209,2.83,1.76,0xb1a792,'lit')
        label(x,3.624,-.22,4.44,.416,'PA’S WORLD INTERNET CAFE',navy,pale)
        label(x,3.056,-.22,4.39,.323,'PRINTING    •    SCANNING    •    COPYING',orange,black)
        if(!near)continue
        C(x-.981,1.28,-.31,.046,.52,.046,cream,'metal')
        for(let j=0;j<3;j++){
          B(x-.127+j*.826,1.493,-.291,.688,.398,.112,iron,'metal')
          B(x-.129+j*.826,1.197,-.296,.104,.231,.111,iron,'metal')
        }
        B(x+.716,1.076,-.346,2.953,.108,.242,lead,'metal')
        B(x-1.411,1.696,-.288,.67,.373,.021,pale)
        label(x-1.411,1.7,-.31,.59,.158,'KIOSK 1',pale,navy)
        continue
      }
      B(x,2.78,-.054,4.21,3.68,.169,iron,'metal')
      if(far)continue
      for(let j=-1;j<=1;j++)pane(x+1.361*j,2.79,-.157,1.295,3.52,tint,'glass')
      B(x,3.54,-.218,4.14,.12,.066,black,'metal')
      B(x,.91,-.121,4.39,.153,.33,stone,'stone')
      B(x,4.67,-.098,4.48,.19,.281,ochre,'stone')
    }
    T(gate,0,0)
    B(0,2.14,-.15,15.89,4.3,.51,red,'brick')
    B(0,2.01,-.445,5.27,4.04,.142,navy,'metal')
    for(const k of [-2,-1,0,1,2]){
      const x=k*.981
      B(x,1.4,-.574,.98,2.8,.121,orange,'metal')
      pane(x,1.51,-.646,.85,2.37,0x416777,'darkglass')
      if(!far)pane(x,3.67,-.521,.908,.667,0x7e9d9e,'lit')
      if(!near)continue
      B(x,.99,-.721,.962,.084,.04,orange,'metal')
      B(x,.159,-.697,.917,.19,.03,lead,'metal')
      for(let i=-2;i<=2;i++)B(x+.166*i,1.49,-.706,.077,.076,.027,pale)
    }
    B(0,3.057,-.59,5.14,.403,.204,navy,'metal')
    label(0,3.05,-.71,4.74,.295,'Welcome to Pool Meadow Bus Station',navy,pale)
    B(0,4.646,-.711,16.81,1.03,1.68,stone,'stone')
    label(0,4.658,-1.569,15.48,.596,'COVENTRY  POOL MEADOW  BUS STATION',stone,0x574433)
    B(0,4.125,-.73,16.57,.126,1.671,ochre,'stone')
    B(0,5.229,-.69,17.16,.199,1.994,pale,'stone')
    R(0,6.62,-.17,2.862,2.65,16.85,stone,'stone',pi/2)
    // Roundel and a simplified bus pictogram, also legible across the road.
    C(0,6.301,-1.63,1.615,.128,1.615,ochre,'stone',0,pi/2)
    C(0,6.301,-1.706,1.463,.072,1.463,navy,'metal',0,pi/2)
    B(0,6.3,-1.755,.788,.802,.045,orange,'metal')
    B(0,6.364,-1.788,.655,.35,.025,navy,'metal')
    for(const s of sides){
      B(4.301*s,6.663,-.218,9.014,.21,3.141,pale,'stone',0,0,-s*.305)
      B(4.085*s,6.421,-1.592,8.448,.092,.16,ochre,'stone',0,0,-s*.305)
      if(near){
        C(.247*s,6.03,-1.794,.112,.033,.112,pale,'metal',0,pi/2)
        B(.262*s,5.834,-1.76,.111,.19,.044,orange,'metal')
      }
      for(const offset of [2.96,7.52]){
        const x=s*offset
        column(x,0,-.861,.69,4.11,stone)
        if(near)for(let j=-4;j<=4;j++){
          const angle=j*pi/9
          C(x+.336*Math.sin(angle),2.04,-.861-.336*Math.cos(angle),.063,3.285,.063,ochre,'stone')
        }
      }
      if(far)continue
      const u=5.22*s
      B(u,1.83,-.467,2.89,2.01,.19,navy,'metal')
      B(u,1.673,-.572,2.719,1.565,.046,cream)
      label(u,2.631,-.582,2.61,.211,s<0?'Bus information':'Coach departures',navy,pale)
      if(!near)continue
      for(let j=-1;j<=1;j++){
        const x=u+j*.871
        B(x,1.661,-.609,.812,1.421,.037,pale)
        for(let k=0;k<8;k++)B(x,2.268-k*.161,-.639,.531+(k%3)*.097,k%4?.039:.09,.017,k%4?lead:orange)
      }
      B(u,4.023,-.814,1.54,.065,.17,0xffd995,'lamp')
      B(s*5.81,-.019,-9.38,.294,.029,17.79,0x676461,'stone')
    }
    if(!far){
      B(-.48,-.025,-9.57,.832,.033,17.39,0xc7ac81,'stone')
      if(near)for(let j=-4;j<=4;j++)
        B(-.48+j*.091,-.004,-9.57,.036,.014,17.34,0xe1c8a2,'stone')
    }
    P()
  }
  function railStation(){
    wall(h-.42,0x955542,'brick',5.01)
    bar(h,.71,D+1,d+.63,cream,w+.45)
    bar(h-.63,1.18,1,1.17,black,w-1.71)
    for(const s of sides)B(s*(W-6.3),5,D+1,12.6,10,d-2,0x905640,'brick')
    curtain(0,4.91,.15,9.74,w-24,23,3,black)
    bar(3.51,.42,.92,8.04,cream)
    bar(3.41,.36,-3.21,.34,0xb72c30)
    for(let i=0;i<8;i++){
      const x=X(i,8,w)
      C(x,1.82,-2.29,.18,3.54,.18,iron,'metal')
      B(x,6.38,1.42,.21,6.36,.22,cream,'metal',0,-.18)
      if(!far&&i%3===1)campusDoor(x,4.63,'ENTRANCE',black,6)
    }
    label(0,9.36,.39,16,.99,'C O V E N T R Y',black,pale)
    clock(W-6.3,6.18,.79,1.93)
  }
  function precinct() {
    wall(h,0xae6b4d,'brick',3)
    for(const y of [3.95,7.27,10.46,13.24])bar(y,.27,D,d+.37,cream)
    bar(4.01,.43,-.11,5.14,cement)
    bar(4.94,1.47,-.11,4.81,cream)
    bar(1.89,3.55,2.75,.58,glass,w,0,'darkglass')
    for(let i=0;i<11;i++) {
      const x=X(i,11,w)
      B(x,1.98,-2.11,.39,4.03,.49,cream,'stone')
      if(far)continue
      T(x,0,2.43)
      shop(0,w/11,i,parade[i],awnings[i%awnings.length],false)
      P()
      for(let j=0;j<3;j++) {
        pane(x,5.84+3.17*j,2.92,w/11-.13,2.21,tint,'glass')
        if(near)for(const s of sides)B(x+s*1.24,5.84+3.17*j,2.78,.19,2.44,.22,cream,'metal')
      }
      B(x-w/22,8.62,2.67,.26,9.43,.74,cream,'stone')
    }
    label(0,4.96,-2.53,18,1.23,'UPPER PRECINCT',cream,iron)
    if(near)bar(6.08,.92,-2.49,.041,iron,w*.93,0,'rail')
  }
  function fargo() {
    const colors=[0x287276,0xb75043,0xe9b53e,0x5f3667,0x347e97,0x9b5141,0xe5973e]
    const labels=['TYPECAST','LOST VINYL','BREW','KEEP QUIET','THE YARD','LIVE LATE','SMALL PRESS']
    wall(6.97,masonry,'brick',6)
    for(let i=0;i<4;i++)R(X(i,4,w),8.76,D+3,d-5,3.71,w*.25,slate,'slate',pi/2)
    for(let i=0;i<7;i++) {
      const x=X(i,7,w),u=w/7
      B(x,1.58,3,u-.09,3.12,6,colors[i],'metal')
      if(i%3===0)B(x,4.59,3.5,u-.09,2.91,5.93,colors[(i+5)%7],'metal')
      if(far)continue
      pane(x,1.41,-.084,u-.69,2.39,glass,'glass')
      for(let k=1;k<=5;k++) B(x+X(k,7,u-.69),1.42,-.181,.091,2.53,.16,black)
      label(x,2.84,-.062,u-.3,.44,labels[i],colors[i],pale)
      for(const s of sides)B(x+s*(u*.5-.12),1.57,-.14,.14,3.09,.21,lead,'metal')
      if(near&&i%3===0)for(let k=0;k<22;k++)B(x+X(k,22,u),4.58,.54,.09,2.79,.16,iron,'metal')
    }
    B(0,8.86,3.89,20.66,2.91,.22,black)
    label(0,8.87,3.74,20.15,2.51,'F a r G o   V I L L A G E',black,pale)
    if(near)for(let i=0;i<52;i++) {
      const x=X(i,52,w)
      G.tri([x-.53,5.8,-.72],[x+.53,5.8,-.72],[x+.19,4.79,-.61],colors[i%7],'cloth')
    }
    B(0,5.82,-.72,w,.08,.08,black)
    for(const s of sides)C(s*W,2.94,-.72,.13,5.88,.13,iron,'metal')
  }
  T(b.x,0,b.z,b.yaw)
  T(0,0,-D)
  forecourt()
  switch(type){
    case 'terrace':case 'cottage':case 'farm': houses();break
    case 'industrial': shed();break
    case 'pump': pumpRooms();break
    case 'townhall': townHall();break
    case 'saints': saints();break
    case 'pavilion': glasshouse();break
    case 'station': leamStation();break
    case 'ruins': ruins();break
    case 'cathedral': cathedral();break
    case 'godiva': godiva();break
    case 'pool': poolMeadow();break
    case 'covstation': railStation();break
    case 'precinct': precinct();break
    case 'fargo': fargo();break
    case 'arts': arts();break
    case 'su': union();break
    case 'library': library();break
    case 'oculus': oculus();break
    case 'cannon': cannon();break
    case 'rootes':case 'jack':case 'arthur':case 'bluebell':case 'lakeside':case 'westwood':
    case 'maths':case 'dcs':case 'uni':case 'gibbet':case 'office':case 'slab':case 'halls':case 'campus':
      if(type==='office'&&b.z===-5943&&b.x>1529&&b.x<1582){prioryWing();break}
      if((type==='office'||type==='slab')&&!name&&b.z< -5560&&b.z> -6390&&b.x>1050&&b.x<1685){ringOffice();break}
      if(b.hallWing!==undefined)residence()
      else{academic();if(!far)academicDetail()}
      break
    default: street()
  }
  P();P()
}
})()
