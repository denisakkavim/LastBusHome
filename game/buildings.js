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
    const c=0x98664c, detail=0xbb8a69
    // West towers, nave, aisles and crossing.
    wall(11.5,c,'stone',.55)
    wall(18.3,c,'stone',.66,d-.92,13.7)
    R(0,21.03,D,d,5.61,14.36,slate,'slate',pi/2)
    wall(16.6,c,'stone',d*.55,11.7)
    R(0,19.19,d*.55+5.85,w+.31,5.22,12.04,slate,'slate')
    bar(11.6,.38,D,d,detail,w+.2)
    for(const s of sides) {
      const x=s*10.87
      if(s<0){
        wall(24.41,c,'stone',0,9.6,7.73,x)
      for(const y of [12.02,17.9,24.39])bar(y,.39,4.81,10.03,detail,8.18,x)
      for(const t of sides)for(const q of sides) {
        const xx=x+3.56*t,z=4.79+q*4.53
        B(xx,12.85,z,1.27,25.75,1.44,detail,'stone')
        K(xx,27.41,z,1.71,3.71,1.71,c,'stone')
      }
      if(far)continue
      for(let j=0;j<4;j++){
        T(x,0,4.8,j*pi/2)
        for(const t of sides)arch(t*1.12,j%2?-3.92:-4.89,18.68,1.68,4.43,black,'darkglass',detail)
        P()
      }
      arch(x,-.09,1.85,2.18,7.21,glass,'glass',detail)
      arch(x,-.092,13.28,1.16,3.83,iron,'darkglass',detail)
      }else{
        C(x,9.7,2.36,3.78,19.4,3.78,c,'stone')
        for(let y of [8,13,18.6])C(x,y,2.36,4.21,.32,4.21,detail,'stone')
        K(x,21.31,2.36,4.23,4.12,4.23,slate,'slate')
      }
      if(far)continue
      T(s*W,0,D+4.94,s*pi/2)
      for(let j=0;j<6;j++) {
        const xx=X(j,6,d-9)
        B(xx-2.45,5.95,-.18,.75,11.91,1.27,detail,'stone')
        K(xx-2.45,12.92,-.18,1.11,2.07,1.11,c,'stone')
        arch(xx,-.083,2.44,2.38,7.33,glass,'glass',detail)
        if(j!==3&&j!==4) arch(xx,8.97,13.14,1.84,4.49,glass,'glass',detail)
      }
      P()
    }
    // Tall, narrow lights make a single stepped window behind the tracery.
    for(let i=-2;i<=2;i++)arch(i*1.73,.54,7.16,1.3,11.31-.7*Math.abs(i)**1.52,tint,'glass',detail)
    bar(6.68,.47,.56,.82,detail,13.9)
    arch(0,.26,.16,4.58,6.11,oak,'wood',detail)
    B(0,24.57,1.01,.24,2.71,.24,c,'stone')
    B(0,25.09,1.01,1.61,.23,.24,c,'stone')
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
      ['station','covstation','library','pump','townhall','precinct','oculus','cannon','pool'].includes(type)?6.9:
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
  // Coventry. The old west tower is visible well before the ruins.
  function ruins() {
    const c=0x92614c,stoneEdge=0xb38563
    wall(.53,c,'stone')
    wall(25.8,c,'stone',.58,12.42,12.42)
    B(0,32.77,6.79,10.92,15,10.92,c,'stone')
    for(const y of [11.4,24.95,39.48]) B(0,y,6.79,y>30?12:13.48,.78,y>30?12:13.48,stoneEdge,'stone')
    C(0,43.24,6.79,10.45,7.02,10.45,stoneEdge,'stone')
    K(0,63.31,6.79,10.87,34.56,10.87,0x665651,'stone')
    C(0,81.17,6.8,.26,3.54,.26,brass,'metal')
    for(const s of sides)for(const q of sides) {
      B(s*5.82,20,6.79+q*5.82,1.76,40.22,1.76,stoneEdge,'stone')
      K(s*5.82,43.73,6.79+q*5.82,2.63,7.84,2.63,c,'stone')
    }
    const length=d-7, bays=7, step=length/bays
    function lancet(x,y,width,height,depth) {
      // Short straight stone members describe an arch around an actual opening.
      const half=width*.5
      for(const s of sides)for(let i=0;i<3;i++) {
        const a=i/3,b=(i+1)/3,xa=s*(1-a*a)*half,xb=s*(1-b*b)*half
        B(x+(xa+xb)*.5,y+height*(a+b)*.5,0,.78,Math.hypot(xb-xa,(b-a)*height)+.13,depth,c,'stone',0,0,Math.atan2(xa-xb,height*(b-a)))
      }
    }
    for(const s of sides) {
      T((W-1.01)*s,0,7+length*.5,s*pi/2)
      bar(1.21,2.42,0,1.41,c,length)
      for(let i=0;i<=bays;i++) {
        const x=length*(i/bays-.5), hh=h-.9+2.8*random()
        B(x,hh/2,0,1.86,hh,1.63,c,'stone')
        B(x,hh*.42,-.89,1.66,hh*.84,1.85,stoneEdge,'stone')
        if(i!==bays&&!far){
          lancet(x+step/2,8.63,step,4.52,1.39)
          for(const t of sides)B(x+step*(.5+t*.135),5.71,0,.23,7.93,.58,stoneEdge,'stone')
          if(near) {
            for(const t of sides) B(x+step*(.5+t*.066),10.27,0,.24,2.43,.57,stoneEdge,'stone',0,0,t*.42)
            bar(13.27,.68,0,1.61,c,step+.17,x+step*.5)
            bar(13.75,.29,0,1.82,stoneEdge,step+.11,x+step*.5)
          }
        }
      }
      P()
      B(12.2*s,5.62,6.7,12.4,11.24,1.68,c,'stone')
      if(!far)arch(12.2*s,5.77,2.89,3.56,6.75,glass,'darkglass',stoneEdge)
    }
    for (let j=0;j<5;j++)B(X(j,5,w-2),5.9,d-.93,1.71,11.8,1.85,c,'stone')
    if(far)return
    for(let j=0;j<4;j++){
      T(0,0,6.79,j*pi/2)
      for(const s of sides){
        arch(2.07*s,-5.56,27.08,2.61,10.73,iron,'darkglass',stoneEdge)
        arch(2.17*s,-6.29,13.68,2.92,8.77,iron,'darkglass',stoneEdge)
      }
      P()
    }
    arch(0,.48,.29,5.46,9.59,oak,'wood',stoneEdge)
    B(0,4.96,d-5,.32,8.95,.41,oak,'wood')
    B(0,6.76,d-5,4.26,.34,.43,oak,'wood')
  }
  function cathedral() {
    const c=0x9f6750,green=0x557f72
    wall(h,c,'stone',7.98,d-8.25,w-5.85)
    R(0,h+2.27,D+3.9,d-6,4.65,w+.58,green,'metal',pi/2)
    bar(h-.15,.62,D+3.91,d-7.01,green,w+.36)
    const step=(d-8)/6
    for(const s of sides) {
      for(let i=0;i<6;i++) {
        // Saw-tooth side walls and north lights.
        B(s*(W-2.19),h/2,8+step*(i+.5),1.57,h,step+.54,c,'stone',s*.307)
        B(s*(W-2.06),h*.5,8+step*(i+1),3.97,h-.92,.38,tint,'glass')
        if(!far){
          B(s*(W-3.81),h*.51,8+step*(i+1),.29,h,.61,iron,'metal')
          B(s*(W-.48),h*.51,8+step*(i+1),.43,h,.61,c,'stone')
        }
      }
    }
    // Projecting portico between cathedral and ruins.
    R(0,22.11,4.34,16.14,4.85,w*.84,green,'metal',pi/2)
    for(const s of sides)B(s*W*.789,10.34,.46,1.71,20.68,2.03,stone,'stone')
    curtain(0,7.78,.39,h-1.59,w-7.22,15,6,cement)
    C(0,29.46,d*.72,.41,11.53,.41,brass,'metal')
    for (const s of sides)B(0,31.52,d*.72,6.21,.32,.27,brass,'metal',s*pi*.25)
    if(far)return
    // Three bands of coloured glass, kept luminous after dark.
    const panes=[0xe2ad52,0xc95836,0xd68d49,0x347e9e,0xb94434,0x529671]
    for(let i=-3;i<=3;i++)for(let j=0;j<5;j++){
      if(Math.abs(i)+Math.abs(j-2)>4)continue
      B(2.38*i,5.51+2.76*j,7.64,2.19,2.49,.084,pick(panes),'lamp')
    }
    for(let i=-1;i<=1;i++) {
      B(i*4,.07+2.01,7.37,3.86,4.19,.62,oak,'wood')
      B(i*4,2.07,7.04,.067,4.04,.14,brass,'metal')
    }
    for(let i=0;i<6;i++)bar(.11+.082*i,.144,.165+.36*i,4.09-.27*i,cement,w*.73)
    label(0,4.77,7.18,12,.78,'COVENTRY CATHEDRAL',iron,pale)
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
  function transitHub() {
    const bus=type==='pool', accent=bus?0x186867:0xb72c30
    if(bus){
      wall(6.04,0xa2583d,'brick',3.74)
      bar(5.78,.38,D,d+.7,lead)
      for(let i=0;i<5;i++) {
        const x=X(i,5,w)
        R(x,7.21,4.91,10.91,2.82,w*.20,0x43807b,'metal',pi/2)
        B(x,6.03,2.14,w*.2,.54,6.25,teal,'metal')
      }
    } else {
      wall(h-.42,0x955542,'brick',5.01)
      bar(h,.71,D+1,d+.63,cream,w+.45)
      bar(h-.63,1.18,1,1.17,black,w-1.71)
      for(const s of sides)B(s*(W-6.3),5,D+1,12.6,10,d-2,0x905640,'brick')
    }
    curtain(0,bus?3.57:4.91,.15,bus?5.49:9.74,bus?w-1:w-24,23,bus?2:3,black)
    bar(3.51,.42,.92,8.04,cream)
    bar(3.41,.36,-3.21,.34,accent)
    const bays=bus?10:8
    for(let i=0;i<bays;i++){
      const x=X(i,bays,w)
      C(x,1.82,-2.29,.18,3.54,.18,iron,'metal')
      if(!bus) B(x,6.38,1.42,.21,6.36,.22,cream,'metal',0,-.18)
      if(far)continue
      if(bus){
        B(x,2.75,-2.28,1.53,.89,.36,black)
        label(x,2.79,-2.49,1.33,.78,'B '+(i+1),black,pale)
        B(x,1.83,-.1,.21,3.36,4.21,tint,'darkglass')
        B(x,1.22,-1.31,.34,2.11,.07,accent)
      }
      if(i%3===1)campusDoor(x,bus?3.37:4.63,bus?'DEPARTURES':'ENTRANCE',black,6)
    }
    label(0,bus?5.98:9.36,bus?-1.01:.39,16,.99,bus?'POOL MEADOW':'C O V E N T R Y',bus?teal:black,pale)
    if(!bus)clock(W-6.3,6.18,.79,1.93)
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
    case 'pool':case 'covstation': transitHub();break
    case 'precinct': precinct();break
    case 'fargo': fargo();break
    case 'arts': arts();break
    case 'su': union();break
    case 'library': library();break
    case 'oculus': oculus();break
    case 'cannon': cannon();break
    case 'rootes':case 'jack':case 'arthur':case 'bluebell':case 'lakeside':case 'westwood':
    case 'maths':case 'dcs':case 'uni':case 'gibbet':case 'office':case 'slab':case 'halls':case 'campus':
      if(b.hallWing!==undefined)residence()
      else{academic();if(!far)academicDetail()}
      break
    default: street()
  }
  P();P()
}
})()
