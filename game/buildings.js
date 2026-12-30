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
    pane(x,1.62,-.3,door-.18,1.97,tint,'glass')
    B(x-door*.31,1.24,-.37,.052,.49,.065,brass,'metal')
    for(const s of sides) {
      const xx=x+s*(door+pw+.1)*.5
      B(xx,1.46,-.303,pw+.13,2.71,.21,paint,'wood')
      pane(xx,1.66,-.419,pw,2.02,pub?0x563929:glass,'glass')
      bar(2.32,.074,-.483,.1,paint,pw,xx)
      bar(.6,.09,-.48,.19,paint,pw+.12,xx)
      B(xx,1.66,-.471,.059,2,.09,paint)
      B(x+s*(edge-.125),1.48,-.23,.22,2.8,.42,paint,'wood')
      if (pub) {
        bar(1.28,.47,-.468,.04,0xaf945a,pw,xx)
        E(x+s*(edge-.125),2.19,-.55,.33,.49,.33,0xffcb85,'lamp')
      }
    }
    if (awning) {
      B(x,2.74,-.76,u-.45,.08,1.17,paint,'cloth',0,-.28)
      B(x,2.48,-1.31,u-.45,.21,.08,paint,'cloth')
      for(let k=0;k<6;k++) B(x+X(k,6,u-.45),2.78,-.76,(u-.45)/15,.023,1.16,pale,'cloth',0,-.28)
    } else if (i%3===0||pub) {
      const xx=x+edge-.23
      B(xx,3.59,-.94,.055,.085,1.4,black,'metal')
      B(xx,3.04,-1.01,.13,1.02,.94,paint)
      for(const s of sides) label(xx+.077*s,3.04,-1.01,.86,.87,text.slice(0,2),paint,brass,pi*s/2)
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
      const selection=((b.seed>>>6)+11*i)%words.length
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
        for (let i=0;i<count(d,4.5);i++) B(s*(W+.016),1.71+r*fh,(i+.5)*d/count(d,4.5),.045,1.64,1.13,glass,'sash')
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
        for(const sign of sides) B(wx+sign*1.145,1.68,-.457,.055,1.8,.56,glass,'sash')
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
    const portico=w*.82, n=12
    wall(h-.7,white,'stone',2.5)
    bar(h-.61,.42,D+1,d-2,pale,w+.25)
    for(const s of sides) {
      wall(h,cream,'stone',.43,5,W*.175,s*W*.91)
      bar(h+.12,.41,2.78,5.46,pale,W*.19,s*W*.91)
    }
    bar(7.4,1.23,1.52,3.38,cream,w)
    bar(8.08,.36,1.45,3.89,pale,w+.3)
    bar(6.71,.18,1.51,3.67,pale,w)
    R(0,h+.15,D+2,w*.87,1.76,d-4,slate,'slate')
    for(let i=0;i<n;i++) column(X(i,n,portico),.6,.52,.71,6.11,white)
    if(far)return
    for(let i=0;i<4;i++)bar(.14+i*.13,.19,1.2+.19*i,4.4-.38*i,cream,w-.02*i)
    bar(8.39,.34,.53,1,white,w)
    bar(8.6,.094,.44,1.15,pale,w+.04)
    label(0,7.38,-.19,12,.78,'R O Y A L   P U M P   R O O M S',cream,iron)
    for(let i=0;i<11;i++) {
      const x=X(i,n-1,portico*11/12)
      arch(x,2.39,1.05,1.9,4.87,glass,'glass',pale)
      if(i===5||i===1||i===9) {
        B(x,2.06,2.19,1.99,3.04,.245,0x264437,'wood')
        for(const s of sides) pane(x+s*.435,2.33,2.02,.63,1.78,glass,'glass')
      }
    }
    for(const s of sides) {
      B(W*.91*s,4,-.015,2.46,4.67,.97,white,'stone')
      pane(W*.91*s,4,-.54,1.86,3.91,s<0?0x17645c:0x9f4548,'plain')
      label(W*.91*s,4.82,-.6,1.69,.49,s<0?'SPA':'ART',s<0?0x17645c:0x9f4548,pale)
      T(W*s,0,D+2,s*pi*.5)
      for(let k=0;k<7;k++) arch(X(k,7,d-5),-.07,1.49,2.02,4.84)
      bar(.67,.55,-.06,.55,cream,d-5)
      bar(6.83,.22,-.06,.46,cream,d-5)
      P()
    }
    if(near) for(let i=0;i<40;i++) B(X(i,40,w),7.82,-.219,.38,.19,.28,pale)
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
    wall(23.9,c,'brick',0,8.5,6.7)
    for(const y of [5.05,12.93,15.06])bar(y,.35,1.2,2.9,cream,w+.06)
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
        B(s*3.13,12.01,4.25+t*4.03,.62,23.95,.83,cream,'stone')
        K(s*3.13,25.38,4.25+t*4.03,.98,3.21,.98,stone,'stone')
      }
      T(s*W,0,D+1.5,s*pi*.5)
      for(const y of [5.04,12.96])bar(y,.39,-.09,.49,cream,d-2.1)
      for(let i=0;i<6;i++)for(const y of [1,6.19])arch(X(i,6,d-2),-.11,y,1.92,y===1?3.41:5.52)
      P()
    }
    if(far)return
    for(let i=0;i<3;i++) {
      arch((i-1)*1.73,-.12,6.56,1.42,5.16)
      pane((i-1)*1.53,17.36,-.04,.84,2.18)
    }
    arch(0,-.12,.36,3,4.39,oak,'wood')
    label(0,5.83,-.07,5.17,.7,'TOWN HALL',stone,iron)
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
      wall(24.41,c,'stone',0,9.6,7.73,x)
      for(const y of [12.02,17.9,24.39])bar(y,.39,4.81,10.03,detail,8.18,x)
      for(const t of sides)for(const q of sides) {
        const xx=x+3.56*t,z=4.79+q*4.53
        B(xx,12.85,z,1.27,25.75,1.44,detail,'stone')
        K(xx,27.41,z,1.71,3.71,1.71,c,'stone')
      }
      if (far) continue
      for(let j=0;j<4;j++){
        T(x,0,4.8,j*pi/2)
        for(const t of sides)arch(t*1.12,j%2?-3.92:-4.89,18.68,1.68,4.43,black,'darkglass',detail)
        P()
      }
      arch(x,-.09,1.85,2.18,7.21,glass,'glass',detail)
      arch(x,-.092,13.28,1.16,3.83,iron,'darkglass',detail)
      T(s*W,0,D+4.94,s*pi/2)
      for(let j=0;j<7;j++) {
        const xx=X(j,7,d-9)
        B(xx-2.45,5.95,-.18,.75,11.91,1.27,detail,'stone')
        K(xx-2.45,12.92,-.18,1.11,2.07,1.11,c,'stone')
        arch(xx,-.083,2.44,2.38,7.33,glass,'glass',detail)
        if(j!==3&&j!==4) arch(xx,9.06,13.14,1.84,4.49,glass,'glass',detail)
      }
      P()
    }
    // Tall, narrow lights make a single stepped window behind the tracery.
    for(let i=-3;i<=3;i++)arch(i*1.48,.54,7.16,1.3,11.31-.7*Math.abs(i)**1.52,tint,'glass',detail)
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
  T(b.x,0,b.z,b.yaw)
  T(0,0,-D)
  switch(type){
    case 'terrace':case 'cottage':case 'farm': houses();break
    case 'industrial': shed();break
    case 'pump': pumpRooms();break
    case 'townhall': townHall();break
    case 'saints': saints();break
    case 'pavilion': glasshouse();break
    case 'station': leamStation();break
    default: street()
  }
  P();P()
}
})()
