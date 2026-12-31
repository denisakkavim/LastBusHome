// The east pavement from the corner of Clarendon Avenue to Regent Court.
// Source notes, concessions to street compression and shop dates in PARADE-EAST.md.
;(()=>{
'use strict'
const {box:B,cyl:C,ball:E,sign:L,push:T,pop:P}=G
const {PI,cos,sin,round,min,max,abs}=Math,H=PI/2,sides=[-1,1]
const chalk=0xf5f1e5,bone=0xe8e0ce,plaster=0xeeeadd,arch=0xd5c7b0,shadow=0xa49783,
  glass=0x42576b,iron=0x293039,ink=0x24222a,gold=0xe6c08b,black=0x161e22,clay=0x9e604a,
  green=0x164e42,red=0xbe2436,navy=0x143b6e,roof=0x4b505b
// A single opening carries the glazing bars and its two casing strips.
// Flat faces avoid four little boxes per sash and sub-pixel shadow chatter.
{
  const mesh=[]
  function rectangle(x,y,w,h,z){
    for(const k of [0,2,3,0,3,1])mesh.push(x+((k&1)-.5)*w,y+((k>>1)-.5)*h,z,0,0,-1)
  }
  for(let k of sides){
    rectangle(.535*k,0,.065,1.014,-.026)
    rectangle(0,.25*k,.962,.014,-.012)
  }
  G.define('paradeCasing',mesh)
}
// Walk south with each shop to your left. In a west-facing lot x decreases.
const rows=new Map([
 [-459.25,[
   [1,3,'',iron],[3,3,'',0x314539],[5,3,'',0x552d2e],[7,3,'',0x273b50],
   [9,3,'ORIENTAL STAR',0x761f27,gold],[11,5,'Coventry Building Society',0x225890],[15,3,'The Edinburgh Woollen Mill',0x244634],
   [17,3,'THE OLD POST OFFICE',0x36433e,gold]
 ]],
 [-425.75,[
   [19,4,'Poundland',0x187575],[21,2,'GREGGS',0x155397],[23,3,'MILLETS',0x163248],
   [31,7,'Boots',navy]
 ]],
 [-373,[
   [33,3,'HOTEL CHOCOLAT',ink],[35,3,'Accessorize',0x57354e,gold],
   [37,4,'M O N S O O N',0x353039],[39,3,'THE BODY SHOP',0x18372d],
   [41,3,'Holland & Barrett',0x37543c],[43,3,'COSTA',0x8e263b],
   [45,3,'Thorntons',0x453332,gold],[47,3,'H.SAMUEL',0x3b3430,gold]
 ]],
 [-327.5,[
   [49,4.3,'SMIGGLE',0x1e728a],[51,4.3,'vodafone',red],[53,2.8,'GOHIL + GREY',0x38464d],
   [55,2.6,'TONI&GUY',black],[57,2.8,'O₂',0x052463],[59,5.6,'NatWest',0x482e68],
   [63,3.9,'Santander',0xcc1523],[67,2.92,'Joules',0x243849],
   [69,3.2,'Specsavers',green],[71,2.99,'CHARNLEY’S',0x2e4153,gold],[73,8.9,'LLOYDS BANK',green]
 ]],
 [-276.5,[
   [75,2.2,'TIMPSON',0x1f456b,gold],[77,5.5,'Clarks',ink],
   [79,5.7,'Nationwide',0x214d90],[83,3.7,'ECCO',chalk,black],[85,6.2,'Zizzi',0x3d4037,gold]
 ]]
])
const priorType=G.paradeTypeface
const fonts=new Map([['L’OCCITANE|'+0xf2ad27+'|'+ink,'bold 48px Georgia,serif']])
for(const row of rows.values())for(const [n,,name,bg,fg=chalk] of row){
  const face=[31,35,45,67,77,85].includes(n)?'italic bold 49px Georgia,serif':
    [9,17,33,37,43,47,73].includes(n)?'42px Georgia,serif':'600 41px "Helvetica Neue",Arial,sans-serif'
  if(name)fonts.set(name+'|'+bg+'|'+fg,face)
}
G.paradeTypeface=(text,bg,fg)=>fonts.get(text+'|'+bg+'|'+fg)||priorType?.(text,bg,fg)

// Resolve anonymous plots once. The normal building closure in world.js
// dispatches at draw time. Collisions must exist before any cell is built.
const gate=atlas.priorsGate
if(gate)gate.install()
const blocks=new Map()
for(const b of atlas.buildings){
  const row=rows.get(b.z)
  if(!row||b.type!=='shops'||b.name||b.venue||abs(b.x+55.1)>.11||b.yaw!==-H||b.d!==14)continue
  const scale=b.w/row.reduce((s,u)=>s+u[1],0),head=row[0][0],front=b.x-b.d*.5
  let offset=b.w*.5
  const units=row.map(([n,v,name,bg,fg=chalk])=>{
    const w=v*scale,x=offset-w/2
    offset-=w
    return {n,v,x,w,name,bg,fg}
  })
  blocks.set(b,{units,scale,head})
  if(!window.world)continue
  for(const {n,x,w} of units){
    if(n<9)world.addBlock(front-.389,b.z-x+w*.156,.786,2.064,0)
    if(n===9)world.addBlock(front-.389,b.z-x-w*.25,.786,1.655,0)
    if(n===49)world.addBlock(front-.21,b.z-x+w*.5,.42,2.496,0)
    if(n===73){
      world.addBlock(front-.41,b.z-x,.828,2.22,0)
      world.addBlock(b.x,b.z+b.w*.5+.403,b.d,.819,0)
    }
    if(n===75)world.addBlock(b.x,b.z-b.w*.5-.159,b.d,.331,0)
  }
}

const old=window.building
window.building=(b,lod)=>{
  const layout=blocks.get(b)
  if(!layout)return old(b,lod)
  T(b.x,0,b.z,b.yaw)
  // Pavement reaches the kerb on each return. Short of the next crossing.
  const extension=layout.head===1?1.96:layout.head===19?-1.96:0
  B(extension,-.134,-2.085,b.w+(extension?3.99:7.9),.241,b.d+4.45,0xb5b0a3,'paving')
  T(0,0,-b.d/2)
  run(layout,b.w,b.d,lod)
  P();P()
  if(gate&&layout.head===49)gate.lowerEntrance(lod)
}

function run({units,scale,head},W,D,lod){
  const near=lod===0,mid=lod===1,upper=head<33,first=head===1,corner=head===33,arcade=head===49
  const bar=(x,y,z,w,h,d,c=chalk)=>B(x,y,z,w,h,d,c,'stone')
  // Beyond the middle cells use one envelope per row. Keep the lower
  // roof between the arcade and the bank so it survives the long view.
  if(lod===2){
    function distant(x,w,h,entry=false){
      const bottom=entry?3.81:0
      B(x,(bottom+h)/2,D/2,w,h-bottom,D,plaster,'stone')
      if(entry){
        const shop=units.find(u=>u.n===59)
        const cut=[shop.x-shop.w*.5,shop.x+shop.w*.5]
        for(const [a,b] of [[x-w/2,cut[0]],[cut[1],x+w/2]])if(b-a>.001)B((a+b)/2,1.92,D/2,b-a,3.85,D,bone,'stone')
      }
      G.roof(x,h+.64,D/2,w,1.334,D-.09,roof,'slate')
      bar(x,h-.172,-.104,w,.283,.332)
      for(let y of h>=12.4?[5.66,8.76,11.59]:[5.66,8.76])B(x,y,-.064,w-.213,1.274,.157,0x777b7c,'stone')
    }
    if(arcade){
      const north=scale*16.8,south=scale*8.9
      distant((W-north)/2,north,13.17)
      distant((south-north)*.5,W-north-south,10.116,!!gate)
      distant((south-W)/2,south,13.24)
    }else distant(0,W,upper?13.47:12.91)
    for(const unit of units)if(unit.name&&(!gate||unit.n!==59))B(unit.x,1.819,-.04,unit.w-.017,3.63,.15,unit.bg)
    return
  }
  function pier(x,y,z,w,h,tall){
    B(x,y,z,w,h,.203,bone,'stone')
    if(!near)return
    for(const k of sides){
      bar(x,y+(h/2-.108)*k,z-.018,w+.132,.214,.245)
      if(tall&&k>0)for(const side of sides)C(x+side*w*.46,y+h/2-.144,z-.13,.145,.078,.145,arch,'stone',0,H)
    }
  }
  function rail(x,y,z,w,fancy){
    B(x,y,z,w,.128,.616,bone,'stone')
    B(x,y+.858,z-.27,w,.06,.068,iron,'metal')
    if(fancy&&near&&G.anthemion){
      B(x,y+.123,z-.27,w,.068,.061,iron,'metal')
      const count=max(1,round(w/.746))
      for(let i=0;i<count;i++)G.anthemion(x+w*((i+.5)/count-.5),y+.496,z-.27,w/count,.728,.016,iron,'metal')
    }else B(x,y+.45,z-.27,w,.773,.035,iron,'rail')
  }
  function bay(x,y,z,w,h,crown,blind,closed){
    B(x,y,z-.014,w,h,.086,closed?arch:glass,closed?'stone':'sash')
    if(!near)return
    bar(x,y-h*.5-.06,z-.075,w+.22,.139,.329)
    if(closed)return
    if(crown){
      bar(x,y+h*.5+.092,z-.04,w+.19,.164,.205,bone)
      bar(x,y+h*.5+.202,z-.094,w+.3,.092,.34)
    }
    if(blind)B(x,y+h/2-.13,z-.118,w+.052,.214,.152,0xd3c8b6,'wood')
    if(h>1.51)G.paradeCasing(x,y,z-.067,w,h,1,chalk,'wood')
  }
  function column(x,z){
    C(x,1.993,z,.237,3.12,.237,chalk,'stone')
    for(let k of sides){
      bar(x,1.993+1.484*k,z,.411,.198,.411)
      C(x,1.993+1.298*k,z,.329,.114,.329,bone,'stone')
    }
  }
  function fan(x,w,z,door,paint=iron){
    C(x,2.51,z,w,.146,w,glass,'darkglass',0,H)
    B(x,1.398,z-.016,w,2.286,.156,door?paint:glass,door?'wood':'sash')
    if(!near)return
    for(let i=-2;i<=2;i++){
      const angle=i*.524
      B(x-.248*w*sin(angle),2.51+.248*w*cos(angle),z-.112,.035,.5*w,.041,bone,'wood',0,0,angle)
    }
    bar(x,2.512,z-.107,w+.111,.091,.14)
    for(let k of sides){
      bar(x+k*(w/2+.052),1.388,z-.053,.134,2.29,.19)
      if(door){
        for(let y of [.984,1.924])B(x+k*w*.238,y,z-.104,w*.384,.743,.055,black,'wood')
        E(x+k*.068,1.25,z-.152,.063,.064,.078,gold,'metal')
      }
    }
  }
  function shell(x,w,h,z,c,entry){
    const depth=D-z,bottom=entry?3.827:3.58
    B(x,(h+bottom)/2,z+depth/2,w,h-bottom,depth,c,'stone')
    if(!entry){
      // Allow the Lower Arcade cabinets to sit behind their glazing bars.
      let left=x-w/2,right=x+w/2
      if(gate&&arcade){
        const u=units.find(u=>u.n===59)
        if(abs(left-u.x-u.w/2)<.001)left+=.67
        if(abs(right-u.x+u.w/2)<.001)right-=.67
      }
      B((left+right)/2,1.734,D/2+.348,right-left,3.814,D-.696,arch,'stone')
    }
    G.roof(x,h+.69,D*.5,w,1.41,D-.18,roof,'slate')
    bar(x,h-.201,z,w,.23,.552)
    if(mid){if(!entry)bar(x,3.741,z,w,.241,.317);return}
    bar(x,h+.134,z,w,.449,.197,c)
    bar(x,h+.38,z,w,.085,.31)
    bar(x,h-.456,z,w,.115,.32,bone)
    if(!entry)bar(x,3.693,z,w,.217,.366)
    if(h>=12.4){
      bar(x,10.491,z,w,.183,.383)
      if(near)bar(x,10.273,z,w,.109,.246,arch)
    }
  }
  function block(x,w,count,h,z,c,firstIndex=0,bank=false){
    shell(x,w,h,z,c,gate&&firstIndex===59)
    const u=w/count
    for(let i=0;i<count;i++){
      const bayNo=firstIndex+i+1,xx=x+u*((count-1)/2-i),width=min(1.326,u*.594),
        tip=corner?(bayNo<=4||bayNo>22||bayNo>10&&bayNo<=16):bank
      bay(xx,5.69,z,width,2.42,tip,corner&&bayNo>=8&&bayNo<=16)
      bay(xx,8.791,z,width,1.875,false,false,corner&&bayNo===6)
      if(h>=12.4)bay(xx,11.57,z,width,1.22)
      if(near&&i%3===0)B(xx,5.56,D+.03,width,2.059,.08,glass,'sash')
    }
    if(near&&corner){
      bar(x,9.964,z-.032,w,.095,.17)
      if(firstIndex===0)for(let j=0;j<12;j++)B(x+w*((j+.5)/12-.5),10.388,z-.109,.15,.193,.139,chalk)
    }
    if(near&&(upper||bank||arcade&&firstIndex===49)){
      const steps=upper?max(1,round(count/3)):bank?1:2
      for(let i=0;i<=steps;i++){
        const xx=x+(w-.37)*(i/steps-.5)
        pier(xx,7.14,z-.069,.315,6.01,true)
        pier(xx,11.672,z-.051,.266,2.13,false)
      }
    }
    if(bank||upper||corner||arcade&&[49,53,63].includes(firstIndex))rail(x,4.196,z-.282,w-.056,corner||bank||firstIndex===49)
    if(near&&h>11.9&&(!bank||x>0)){
      const X=x+w/2-.53
      B(X,h+1.02,6.12,.732,1.172,.786,clay,'brick')
      bar(X,h+1.61,6.12,.844,.142,.918)
      for(let s of sides)C(X+s*.159,h+1.874,6.12,.186,.451,.186,0x9f6250,'stone')
    }
  }
  function stately(x,w){
    T(x,0,0)
    const bw=w*.4
    for(let k of sides)block(k*w*.3,bw,2,13.242,-.232,plaster,73,true)
    block(0,w*.2,1,13.242,-.064,plaster,73,false)
    G.roof(0,7.362,-.172,.289,.374,w*.21,bone,'stone',H)
    rail(0,4.196,-.361,w*.2,false)
    bankFace(w,false)
    P()
  }
  function bankFace(w,side){
    B(0,1.799,.178,w,3.694,.684,bone,'stone')
    const ww=w*.2
    const door=side?-ww:0
    for(let i=-2;i<=2;i++)fan(ww*i,min(ww*.694,1.31),-.222,ww*i===door)
    if(!near)return
    for(let k of sides)column(door+k*(min(.79,ww*.48)+.117),-.51)
    for(let i=0;i<(side?5:3);i++)bar(door,.13+i*.083,-.347,1.725,.176,.948-i*.175)
    bar(door,3.692,-.312,2.394,.316,1.042)
    if(side){
      L(ww*.949,3.422,-.371,ww*1.72,.314,'LLOYDS BANK',green,chalk)
      for(let k of [-1,1]){
        const x=(door+k*(w*.5+1.073))/2,len=w*.5-k*door-1.081
        B(x,.567,-.689,len,.793,.041,iron,'rail')
        B(x,.965,-.69,len,.043,.066,iron,'metal')
        B(x,.338,-.69,len,.04,.061,iron,'metal')
        for(let q of sides)C(x+q*len*.5,.625,-.69,.067,1.097,.067,iron,'metal')
      }
    }else for(let k of sides)L(ww*1.523*k,3.264,-.371,ww*1.87,.367,'LLOYDS BANK',green,chalk)
    if(!side){
      B(0,3.131,-.997,.767,.865,.056,green)
      L(0,3.131,-1.039,.701,.539,'73',green,chalk)
    }
  }
  function returnFace(x,side,h,bank,northEnd){
    T(x,0,D/2,side*H)
    if(bank)bankFace(D,true)
    else if(head===75&&side===1){
      // Timpson has a Regent Street address, visible as you turn the corner.
      B(0,1.728,.075,D,3.722,.169,bone,'stone')
      T(-7.821,0,0)
      const paint=0x1f456b
      B(3.934,1.793,-.088,6.178,3.619,.267,paint,'wood')
      if(near){
        L(3.947,3.161,-.244,5.94,.582,'T I M P S O N',paint,gold)
        B(3.917,2.732,-.172,6.136,.081,.209,gold,'metal')
        B(3.69,1.59,-.233,5.19,1.911,.073,glass,'display')
        for(const k of [.91,1.72,5.386,6.79])B(k,1.519,-.251,.128,2.525,.235,paint,'wood')
        B(4.567,1.449,-.273,1.216,2.447,.033,black)
        B(4.567,1.597,-.312,1.069,2.051,.031,glass,'display')
        B(4.927,1.091,-.366,.067,.31,.097,gold,'metal')
        L(2.634,1.876,-.27,1.614,.376,'KEY CUTTING',paint,chalk)
        L(5.943,1.883,-.281,1.266,.346,'REPAIRS',paint,chalk)
        for(let k=0;k<6;k++){
          const x=1.847+.339*k
          C(x,1.46,-.32,.16,.041,.16,k%2?gold:chalk,'metal',0,H)
          B(x,1.31,-.32,.052,.295,.038,k%2?gold:chalk,'metal')
          B(x+.026,1.195,-.32,.098,.049,.039,k%2?gold:chalk,'metal')
        }
      }
      P()
      fan(.101,1.435,-.041,true)
      T(4.01,0,0)
      const ochre=0xf2ad27
      B(0,1.794,-.089,5.977,3.618,.269,ochre,'wood')
      if(near){
        L(0,3.168,-.236,3.359,.497,'L’OCCITANE',ochre,ink)
        B(0,2.727,-.159,5.985,.071,.196,ink,'wood')
        B(0,1.432,-.241,1.374,2.489,.038,glass,'display')
        B(-.506,1.25,-.291,.046,.473,.086,gold,'metal')
        for(const k of sides){
          B(k*1.795,1.547,-.248,1.985,2.126,.062,glass,'display')
          B(k*1.795,.769,-.284,1.88,.526,.069,ochre,'wood')
          for(let i=-2;i<=2;i++){
            const x=k*1.795+i*.304
            B(x,1.191,-.28,.155,.34,.063,[0xf1bf65,0xc68657,0xe5d3bf][(i+2)%3])
            B(x,1.396,-.28,.082,.095,.048,ink)
          }
        }
      }
      P()
    }
    else {
      B(0,1.667,.092,D,3.831,.145,bone,'stone')
      for(let j=0;j<3;j++)fan(D*(j-1)/4,1.557,-.051,j===2)
    }
    for(let j=0;j<5;j++){
      const xx=D*(j-2)/5
      bay(xx,5.69,-.046,1.34,2.368,bank)
      bay(xx,8.82,-.046,1.31,1.811)
      if(h>12)bay(xx,11.614,-.046,1.272,1.16)
      if(northEnd)pier(xx-D/10,7.14,-.059,.341,6.023,true)
    }
    if(bank||northEnd||head===75&&side===1)rail(0,4.196,-.255,D-.345,bank)
    bar(0,h-.201,-.054,D,.233,.442)
    bar(0,3.775,-.075,D,.188,.449)
    P()
  }
  // One line of lamps and a narrow vestibule throw light back onto the displays.
  function retail({n,w,name,bg,fg}){
    if(!name)return
    const u=w-.146,colour=[31,63,79].includes(n)?chalk:bg,big=n===31||n===19,entry=big?0:-u*.307
    if(near)B(0,1.738,.604,w-.012,3.556,.165,bg,'wood')
    B(0,3.191,.047,u,.738,.257,bg,'wood')
    if(mid){B(0,1.6,.234,u-.153,2.42,.247,glass,'display');return}
    for(const k of sides){
      B(k*(w/2-.062),1.83,.182,.112,3.589,.584,colour,'wood')
      B(k*(w/2-.109),3.513,-.137,.192,.233,.263,arch,'stone')
    }
    B(0,3.598,-.045,w-.016,.122,.427,bg,'wood')
    B(0,2.84,-.037,w-.046,.122,.335,bg,'wood')
    B(0,2.796,-.042,w-.312,.04,.086,0xffdd98,'lamp')
    if([31,43,69,85].includes(n)){
      const x=n===31?w/2-.37:-w/2+.223
      B(x,3.544,-.762,.076,.081,1.394,iron,'metal')
      B(x,3.402,-1.089,.062,.27,.053,iron,'metal')
      if(n===31){
        B(x,3.067,-1.083,.166,.794,.267,0x31b855,'lamp')
        B(x,3.067,-1.083,.157,.268,.737,0x32c861,'lamp')
      }else{
        if(n===43)C(x,2.975,-1.061,.817,.139,.817,bg,'wood',0,0,H)
        else B(x,3.011,-1.061,.139,.62,.903,bg,'metal')
        for(let k of sides)L(x+k*.081,n===43?2.975:3.011,-1.061,n===43?.674:.871,.299,n===69?'SPECS':name,bg,fg,H*k)
      }
    }
    if(n===85){
      B(0,2.847,-.611,u-.409,.082,1.036,0x475546,'cloth',0,-.241)
      B(0,2.651,-1.103,u-.414,.166,.062,0x475546,'cloth')
      for(let k of sides)B(k*(u/2-.366),2.64,-.629,.047,.046,1.094,iron,'metal',0,.295)
    }
    const sw=min(n===31?3.77:n===57?1.36:name.length*.3+.27,u-.182)
    L(0,3.194,-.092,sw,[31,57,77,85].includes(n)?.631:.526,name,bg,fg)
    const dw=min(big?2.158:1.164,u*.33)
    B(entry,1.47,.476,dw,2.651,.057,ink)
    B(entry,1.554,.439,dw-.131,2.223,.031,glass,'display')
    B(entry-dw*.278,1.22,.389,.045,.547,.074,gold,'metal')
    B(entry,.16,.221,dw,.073,.531,shadow,'stone')
    B(entry,2.319,.397,dw,.063,.064,colour,'wood')
    const cases=big?2:1
    for(let i=0;i<cases;i++){
      const pw=big?(u-dw)/2-.11:u-dw-.16
      const centre=big?(i*2-1)*(dw+pw+.1)*.5:u/2-pw*.5-.082
      T(centre,0,0)
      B(0,1.476,.31,pw+.088,2.7,.368,colour,'wood')
      B(0,1.618,.111,pw,2.183,.045,0x34434e,'display')
      B(0,.462,.082,pw+.014,.187,.117,colour,'wood')
      B(0,2.458,.035,pw,.062,.072,colour,'wood')
      for(let k of sides)B(k*pw*.48,1.561,.05,.072,2.27,.105,colour)
      if(n===21){
        for(let j=0;j<2;j++){
          B(0,1.013+j*.397,.046,pw-.147,.067,.107,0xb6a491,'metal')
          for(let k=0;k<4;k++)E(pw*(k-1.5)*.21,1.122+j*.397,.041,.204,.155,.088,k%2?0xb87542:0xd39252,'plain')
        }
        L(0,1.972,.028,pw*.902,.281,'HOT FROM THE OVEN',navy,chalk)
      }else if(n===33){
        B(0,1.491,.059,pw-.08,1.91,.026,0xb1a381,'wood')
        for(let q of [-1,0,1])B(q*pw*.246,1.45,.032,pw*.202,1.686,.028,q?bone:arch,'cloth',0,0,q*.036)
        L(0,1.723,.004,pw*.729,.37,'OPENING SOON',ink,chalk)
      }else if([11,59,63,79].includes(n)){
        B(0,1.165,.018,.926,1.296,.125,0x898f91,'metal')
        B(0,1.347,-.053,.528,.326,.12,ink)
        B(0,1.357,-.125,.442,.277,.045,0x6099ac,'lamp')
        B(0,1.087,-.11,.412,.049,.224,ink)
        B(0,.87,-.095,.392,.081,.069,ink)
        if(pw>2.1)L(.324*pw,1.81,.035,.645,.257,'CASH',bg,fg)
      }else if([43,85,17].includes(n)){
        for(let k of sides){
          const dx=.24*pw*k
          B(dx,2.307,.074,.017,.48,.024,iron)
          G.cone(dx,2.099,.059,.291,.252,.039,0xd2a872,'lamp')
          B(dx,1.048,.069,.063,.539,.047,iron)
          B(dx,1.326,.056,.662,.063,.114,0x905732,'wood')
          C(dx+.085,1.439,.023,.091,.147,.078,bone)
        }
        L(0,1.737,.026,pw*.59,.231,n===85?'P I Z Z A':'COFFEE',bg,fg)
      }else if([31,23,19,41,39,49,45,47].includes(n)){
        for(let j=0;j<2;j++){
          const y=.771+j*.61
          B(0,y,.057,pw-.04,.064,.09,shadow,'metal')
          for(let k=0;k<4;k++){
            const h=.16+.08*((n+j+2*k)%4)
            B(pw*((k+.5)/4-.5),y+h/2+.046,.044,pw*.183,h,.05,[0xdfa470,0x929fab,0x8da3aa,0xdcdbca][(k+n+j)%4])
          }
        }
        if(n===31)L(0,2.109,.03,pw*.614,.324,i?'BEAUTY':'PHARMACY',navy,chalk)
      }else{
        B(0,1.13,.038,pw*.76,.107,.058,gold)
        const phones=n===51||n===57
        if(phones){
          for(let j=-1;j<=1;j++)B(j*pw*.224,1.32,.035,.136,.226,.032,j===0?0x95cde4:ink)
        }else if([35,37,67,15].includes(n)){
          const hue=n===37?0x9f3643:n===35?0xcc8d54:n===67?0xf3bf31:0x43666b
          E(pw*.16,2.128,.021,.24,.269,.082,bone)
          B(.16*pw,1.564,.046,.056,.903,.038,iron,'metal')
          B(.16*pw,1.826,.011,.396,.39,.052,hue,'cloth')
          G.cone(.16*pw,1.496,-.005,.591,.851,.087,hue,'cloth')
          for(let k of sides)B(.16*pw+k*.243,1.79,.019,.127,.477,.051,hue,'cloth',0,0,k*.3)
        }else if(n===77||n===83){
          for(let k=0;k<3;k++){
            const x=pw*(k-1)*.282
            E(x,1.247,.038,.419,.154,.062,k===1?0x984039:0xc59154,'cloth')
            B(x,1.181,.032,.409,.041,.056,bone)
          }
        }else if([53,69,71].includes(n)){
          for(let k of sides){
            E(pw*.141+k*.134,1.697,.028,.235,.206,.047,iron)
            E(pw*.141+k*.134,1.697,-.004,.209,.18,.038,0x94a8b7,'glass')
          }
          B(pw*.141,1.731,.027,.102,.034,.039,iron)
        }
        const copy={15:'WOOL',35:'BAGS',37:'AUTUMN',51:'4G',53:'EYE TESTS',55:'CUT & FINISH',57:'4G',67:'WELLIES',69:'TWO PAIRS',71:'FRAMES',75:'KEYS',77:'AW18',83:'LEATHER'}[n]
        if(copy)L(-.218*pw,1.886,.044,pw*.376,.274,copy,bg,fg)
      }
      P()
    }
  }
  if(corner){
    let p=W/2,i=0
    for(let num of [3,7,6,6,3]){
      const w=W*num/25
      block(p-w/2,w,num,13.033,num===7||i===16?-.031:-.213,i===16?bone:plaster,i)
      i+=num;p-=w
    }
  }else if(upper){
    for(let {n,w,x,v} of units)block(x,w,n===31?9:n===19?5:v,n===11||n===19?13.65:13.38,n%3===0?-.05:-.22,n===11?bone:plaster,n)
  }else if(arcade){
    block(W/2-4.3*scale,8.6*scale,5,13.246,-.113,plaster,49)
    block(W/2-12.7*scale,8.2*scale,6,12.951,-.091,bone,53)
    for(let {n,w,x} of units.slice(5))if(n===73)stately(x,w)
    else block(x,w,n===63?4:2,n===59?11.54:10.121,-.081,n===69?arch:plaster,n)
  }else{
    for(let {x,w,n} of units)block(x,w,n===75?1:n===85?4:3,n===85?11.52:12.87,-.05,n===77?plaster:bone,n)
  }
  for(let unit of units){
    const {n,x,w,bg}=unit
    T(x,0,0)
    if(n<9){
      B(0,1.727,.344,w,3.821,.754,bone,'stone')
      fan(-w*.156,1.43,-.076,true,bg)
      if(near){
        fan(.24*w,1.039,-.076,false)
        if(n<7)for(let k of sides)column(-w*.156+k*.833,-.392)
        for(let i=0;i<3;i++)bar(-w*.156,.149+i*.089,-.37,1.912,.151,.82-.177*i)
      }
    }else if(n===9){
      // The fanlight survives beside a modern shopfront at No. 9.
      B(0,1.739,.321,w,3.806,.68,bone,'stone')
      fan(w*.25,1.384,-.077,true,bg)
      const xx=-w*.238,ww=w*.474
      B(xx,1.662,-.114,ww,2.69,.219,bg,'wood')
      if(near){
        for(let i=0;i<3;i++)bar(w*.25,.149+i*.089,-.37,1.647,.151,.82-.177*i)
        B(xx,1.543,-.231,ww-.141,1.951,.041,glass,'darkglass')
        L(xx,2.775,-.234,ww-.042,.345,unit.name,bg,gold)
        L(xx,1.769,-.256,ww*.747,.298,'BUFFET',bg,chalk)
        for(const k of sides){
          C(xx+k*.528,2.212,-.23,.306,.357,.15,0xc43d23,'lamp')
          B(xx+k*.528,2.014,-.235,.145,.064,.139,gold,'metal')
        }
      }
    }else if(n!==73&&(!gate||n!==59))retail(unit)
    P()
  }
  if(near&&arcade){
    for(let c of [-1,0,1])for(let s of sides)column(W/2-4.3*scale+c*.893+s*.148,-.208)
    bar(W/2-4.3*scale,3.754,-.304,2.884,.178,.838)
  }
  if(first||corner||head===75)returnFace(W/2,1,first?13.38:corner?13.033:12.87,false,first)
  if(arcade||head===75||head===19)returnFace(-W/2,-1,arcade?13.242:head===19?13.38:11.52,arcade,false)
}
})()
