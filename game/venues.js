/* Mill Weir • street-level venues. Field notes and sources in VENUES.md.
   Run after atlas, buildings & district corrections, before world.js.
   Every coordinate below is local to a lot's street-facing edge. */
(() => {
'use strict'
const A=window.atlas, standard=window.building, {PI,sin,cos}=Math
const dark=0x191920, coal=0x252932, silver=0xb3b6b9, white=0xeeeae2, cream=0xf4e6ce, glass=0x314858, stone=0xbaa896, gold=0xdaa438, copper=0xb86942, red=0xbf372e
const blue=0x2168a5, mint=0x28c0c2, pink=0xff437e, yellow=0xffca54, light=0xffd18a, charcoal=0x30343b
const sides=[-1,1], anchors=new Map()
const B=(...a)=>G.box(...a),C=(...a)=>G.cyl(...a),S=(...a)=>G.sign(...a),T=(...a)=>G.push(...a),P=()=>G.pop()
function place(name,area,kind,x,z,bx,bz,model){
  const custom=A.buildings.find(b=>b.venue===name)
  const lot=custom||A.buildings.find(b=>Math.abs(b.x-bx)<.1&&Math.abs(b.z-bz)<.1)
  if(!lot)throw Error('Missing venue lot for '+name)
  if(custom){
    const gap=lot.d/2+2.7
    ;[x,z]=lot.venuePoi||[lot.x+sin(lot.yaw)*gap,lot.z-cos(lot.yaw)*gap]
  }
  const list=anchors.get(lot)||[]
  list.push(model);anchors.set(lot,list)
  A.pois.push({x,z,name,area,kind})
}
// Only the top block is Tavistock in this compressed grid. Keep every
// through-node so roads, traffic, route choice and stop positions agree.
const bedford=A.roads.find(r=>r.name==='Bedford Street')
if(!A.roads.some(r=>r.name==='Tavistock Street')&&bedford?.points[0][1]===-394) {
  A.roads.push({...bedford,name:'Tavistock Street',points:bedford.points.slice(0,2)})
  bedford.points.shift()
}
place('Smack','Leamington','club',-96,-343,-104.5,-354,smack)
place('Neon','Leamington','club',-29,116,-33.75,125,neon)
place("Vialli's",'Leamington','food',-6.6,94,-17,81.25,viallis)
place("Kelsey's",'Leamington','pub',-44,211,-41.5,220,kelsey)
place('Shades','Leamington','club',-30,199,-33.75,190,shades)
place('Gourmet Food Kitchen','Coventry','food',2084,-5846,2094,-5873,gfk)
// All three signs, triggers and pins share the same frontage coordinates.
// campusrooms.js moves each pin to the pavement at the selected door.
const union=A.buildings.find(b=>b.type==='su')
const gates=union.entrances={main:-20,copper:union.w/2-9,duck:-11.39}
function unionPlace(name,kind,u,model){
  const {x,z,yaw}=union,d=union.d/2+3.4
  place(name,'Warwick',kind,x+u*cos(yaw)+d*sin(yaw),z+u*sin(yaw)-d*cos(yaw),x,z,model)
}
unionPlace('The Copper Rooms','club',gates.copper,copperRooms)
unionPlace('The Dirty Duck','pub',gates.duck,duck)
window.building=function(b,lod){
  const models=anchors.get(b)
  if(!models)return standard(b,lod)
  const mixed=b.type==='su'||b.type==='fargo'
  if(mixed)standard(b,lod)
  if(lod>1&&mixed)return
  T(b.x,0,b.z,b.yaw)
  T(0,0,-b.d/2)
  if(!mixed)B(0,.002,-1.11,b.w,.064,2.22,0xb1a99f,'paving')
  for(const model of models)model(lod,b)
  P();P()
}
function housing(lod,b,h,color,mat='stone',pitch=1.75){
  B(0,h/2,b.d/2,b.w,h,b.d,color,mat)
  if(pitch)G.roof(0,h+pitch/2,b.d/2,b.w+.075,pitch,b.d+.18,0x444d54,'slate')
  if(lod===2)return
  B(0,h-.08,-.08,b.w+.06,.2,.35,white)
  if(!lod){
    B(0,h-.31,-.05,b.w,.09,.21,stone)
    C(.48*b.w,h*.5,-.16,.105,h,.105,coal,'metal')
    if(pitch){
      B(-b.w*.39,h+pitch-.05,b.d*.45,.89,2,.71,0x995e4c,'brick')
      for(const v of sides)C(-b.w*.39+.2*v,h+pitch+1.14,b.d*.45,.23,.45,.23,0xa96643,'stone')
    }
  }
}
function sash(lod,x,y,w,h){
  B(x,y,-.061,w,h,.118,glass,'sash')
  if(!lod){
    B(x,y-h/2,-.13,w+.24,.088,.27,white)
    B(x,y+h/2,-.075,w+.18,.14,.17,white)
  }
}
function doubleDoors(lod,x,width,finish,glassColor=glass){
  T(x,0,-.17)
  B(0,1.34,0,width,2.56,.22,finish)
  for(const s of sides){
    B(s*width*.25,1.41,-.116,width*.423,2.01,.03,glassColor,'darkglass')
    if(!lod){
      C(.118*s,1.32,-.191,.036,.61,.04,silver,'metal')
      B(s*width*.25,.26,-.132,width*.437,.19,.013,silver,'metal')
      B(s*width*.25,1.46,-.145,width*.44,.048,.017,finish)
    }
  }
  P()
}
function barrier(x,z,length,lod,finish=silver){
  if(lod>0)return
  B(x,.72,z,length,.82,.039,finish,'rail')
  for(const y of [.31,1.12])B(x,y,z,length+.075,.053,.056,finish,'metal')
  for(const s of sides){
    C(x+s*length/2,.673,z,.057,.91,.057,finish,'metal')
    B(x+s*length/2,.18,z,.091,.11,.59,finish,'metal')
  }
}
// Victoria Terrace. The south-east corner turns past the church.
function viallis(lod,b){
  const w=b.w,d=b.d,W=w/2,R=Math.min(w*.205,1.76),last=W-R
  const red=0xd82e24,ivory=0xf7f0da,h=10.94
  B(W+1.72,.001,d/2-1.08,3.48,.068,d+2.2,0xb1a99f,'paving')
  B(-R/2,h/2,d/2,w-R,h,d,white,'stone')
  B(last+R/2,h/2,(d+R)/2,R,h,d-R,white,'stone')
  C(last,h/2,R,R*2,h,R*2,white,'stone')
  G.roof(0,h+.76,d*.53,w,1.52,d*.88,0x494952,'slate')
  if(lod===2)return
  function strip(length,n,front,arc=false){
    B(0,1.69,-.032,length+.06,3.21,.13,red,'metal')
    B(0,1.39,-.115,length-.06,2.22,.059,0x6d594b,'darkglass')
    B(0,2.97,-.169,length+.01,.79,.145,red,'lamp')
    B(0,3.54,-.29,length+.22,.21,.81,white)
    B(0,4.09,-.663,length+.29,.93,.035,coal,'rail')
    B(0,4.57,-.666,length+.29,.065,.071,coal)
    B(0,10.78,-.171,length+.12,.29,.35,white)
    if(arc)return
    for(let i=0;i<n;i++){
      const x=length*((i+.5)/n-.5)
      sash(lod,x,5.08,1.44,2.74)
      sash(lod,x,8.47,1.31,1.88)
      if(!lod){
        B(x,6.72,-.185,1.87,.132,.31,ivory)
        for(const side of sides)B(x+.728*side,6.55,-.129,.17,.28,.21,ivory)
        B(x,2.12,-.182,length/n-.2,.51,.02,ivory,'lamp')
        B(x,1.55,-.182,length/n-.12,.098,.04,red)
        B(x,.735,-.18,length/n-.15,.54,.07,0x856855,'wood')
        B(x,1.01,-.194,length/n-.15,.066,.145,silver)
        B(x,.39,-.189,length/n,.15,.098,red)
        for(let j=0;j<5;j++){
          let u=x+(j-2)*.24
          C(u,1.155,-.213,.127,j%2?.224:.274,.106,[white,gold,red][j%3],'metal')
        }
      }
    }
    const columns=[-length/2+.24,length/2-.24]
    for(const x of columns){
      B(x,1.37,-.19,.17,2.45,.16,red)
      C(x,7.12,-.101,.47,6.74,.47,ivory,'stone')
      if(!lod){
        for(const y of [3.84,9.97,10.27])C(x,y,-.115,.62,.16,.59,white,'stone')
        for(const s of sides)C(x+.247*s,10.21,-.368,.18,.19,.18,white,'stone',0,PI/2)
        B(x,10.37,-.119,.75,.116,.6,white)
      }
    }
    for(let i=1;i<n*2;i++)B((i/(2*n)-.5)*length,1.42,-.179,.068,2.36,.067,red)
    if(front)doubleDoors(lod,-length*.199,1.64,red)
    else if(!lod)S(0,2.16,-.228,length*.79,.325,'PIZZAS    KEBABS    BURGERS    FRIED CHICKEN    FISH & CHIPS',ivory,dark)
    S(0,3.10,-.251,Math.min(length*.9,5.9),.48,"Vialli’s",red,white)
    S(0,2.734,-.253,Math.min(length*.96,5.7),.21,'R E S T A U R A N T   •   T A K E - A W A Y',red,white)
    if(!lod)for(let i=0;i<length*4;i++)B((i/4-length/2)+.125,10.529,-.235,.137,.143,.134,ivory)
  }
  T(-R/2,0,0);strip(w-R,2,true);P()
  T(W,0,(d+R)/2,PI/2);strip(d-R,Math.max(2,Math.round((d-R)/3.17)),false);P()
  const step=PI/8
  for(let i=0;i<4;i++){
    const a=(i+.5)*step
    T(last+sin(a)*R,0,R-cos(a)*R,a)
    strip(R*step,1,false,true)
    for(const [y,v] of [[5.14,2.63],[8.54,1.85]])B(0,y,-.064,R*step,v,.17,glass,'sash')
    P()
  }
}
function kelsey(lod,b){
  const w=b.w
  housing(lod,b,9.36,0x994f39,'brick')
  if(lod>1)return
  for(let i=0;i<5;i++){
    let x=w*((i+.5)/5-.5)
    for(let j=0;j<2;j++)sash(lod,x,4.8+j*2.87,1.26,1.68)
  }
  B(0,1.86,-.05,w,3.51,.31,dark,'wood')
  B(0,2.94,-.251,w-.13,.81,.18,coal,'wood')
  B(0,3.45,-.21,w+.01,.11,.51,silver)
  for(const s of sides){
    B(s*w*.302,1.39,-.24,w*.286,1.78,.12,0x423537,'darkglass')
    B(s*w*.302,1.92,-.32,w*.216,.36,.05,0xefbe65,'lamp')
    if(lod===0)for(let i=-2;i<=2;i++)B(s*w*.302+i*w*.0563,1.4,-.368,.063,1.88,.067,dark)
    barrier(s*w*.311,-1.54,w*.35,lod,dark)
  }
  T(0,0,-.117);doubleDoors(lod,0,2.16,coal);P()
  B(0,2.905,-.35,w*.48,.757,.07,0xffdf8b,'lamp')
  S(0,2.921,-.391,w*.446,.605,"KELSEY’S   BAR & CLUB",dark,0xffedbd)
  if(lod)return
  for(let j=0;j<33;j++){
    let x=(j/32-.5)*w,y=3.53-.33*Math.abs(sin(j*PI/8))
    G.ball(x,y,-.607,.104,.125,.104,0xffca70,'lit')
    if(j!==32)B(x+w/64,y+.09,-.602,w/32+.026,.022,.022,dark,'plain',0,0,-.24*cos(j*PI/8)*Math.sign(sin((j+.5)*PI/8)))
  }
  for(const s of sides){
    B(s*1.65,1.61,-.32,.73,1.24,.095,s>0?0x3f395a:0x274848)
    S(s*1.65,1.74,-.38,.68,.24,s>0?'LIVE':'POOL',s>0?0x3f395a:0x274848,white)
    S(s*1.65,1.4,-.38,.68,.154,s>0?'SATURDAY':'FREE',s>0?0x3f395a:0x274848,yellow)
    C(s*w*.461,.396,-1.11,.572,.561,.572,coal)
    G.ball(s*w*.461,.899,-1.11,.68,.758,.68,0x536330,'leaf')
  }
}
function neon(lod,b){
  const ivory=0xebdfc9,purple=0x583866,redstone=0x945942
  const w=b.w,H=11.87
  housing(lod,b,H,ivory,'stone',0)
  B(0,8.19,-.08,w*.69,6.91,.37,white,'stone')
  B(0,11.32,-.16,w*.735,1.07,.51,purple)
  B(0,12,-.21,w*.757,.28,.67,white)
  B(0,3.56,-.53,w+.06,.41,1.63,purple)
  if(lod>1)return
  const arch=(x,base,width,height,niche=false)=>{
    const r=width/2,cy=base+height-r,tint=niche?0x958478:0x33293a
    B(x,(base+cy)/2,-.32,width,cy-base,.16,tint,niche?'stone':'darkglass')
    C(x,cy,-.32,width,.15,width,tint,niche?'stone':'darkglass',0,PI/2)
    if(lod!==0)return
    const border=niche?stone:ivory
    for(const s of sides){
      B(x+s*(r+.096),(cy+base)/2,-.443,.189,cy-base,.43,border,'stone')
      B(x+s*(r+.096),cy,-.443,.353,.16,.49,white,'stone')
    }
    const step=PI/11
    for(let j=0;j<11;j++){
      const u=step*(j+.5),dist=r+.09
      B(x+cos(u)*dist,cy+sin(u)*dist,-.443,(j===5?.36:.202),step*(r+.212),.341,j===5?white:border,'stone',0,0,u)
    }
    B(x,base,-.426,width+.52,.205,.44,white,'stone')
    if(!niche){
      for(let j=-1;j<=1;j++)B(x+j*r*.5,(base+cy)/2,-.429,.047,cy-base,.085,silver)
      for(let j=0;j<4;j++)B(x,cy-j*(cy-base)/4,-.429,width,.051,.084,silver)
      for(let j=1;j<=5;j++){
        let a=PI*j/6
        B(x+r*.5*cos(a),cy+r*.5*sin(a),-.43,r,.052,.073,silver,'plain',0,0,a)
      }
    }
  }
  for(let i=-1;i<=1;i++){
    arch(i*w*.202,4.91,w*.15,5.19)
    doubleDoors(lod,i*w*.202,w*.175,purple,0x2c2335)
    B(i*w*.202,2.86,-.14,w*.175,.47,.19,dark)
  }
  for(const s of sides){
    arch(s*w*.412,5.26,w*.081,3.79,true)
    B(s*w*.408,1.78,-.105,w*.124,3.26,.255,purple)
    for(let j=0;j<2;j++){
      let x=s*w*(j?.341:.486)
      B(x,7.46,-.27,w*.027,7.37,.33,white,'stone')
      B(x,10.93,-.33,w*.052,.245,.52,ivory,'stone')
    }
    if(lod===0){
      B(s*w*.408,1.706,-.271,1.16,1.86,.14,dark)
      S(s*w*.408,1.835,-.345,1.071,.49,'FRIDAY',dark,pink)
      S(s*w*.408,1.36,-.345,1.063,.208,'10.30  /  03.00',dark,white)
      barrier(s*w*.36,-1.97,w*.214,lod)
    }
  }
  B(0,3.672,-1.39,w*.69,.753,.147,dark)
  B(0,3.272,-1.456,w*.68,.046,.087,pink,'lamp')
  S(0,3.67,-1.474,4.11,.686,'N E O N',dark,pink)
  if(!lod)for(let j=0;j<20;j++)C(w*(j/20-.474),3.32,-.93,.107,.081,.107,pink,'lamp')
}
function smack(lod,b){
  const w=b.w,H=7.8
  housing(lod,b,H,0x99513b,'brick',.72)
  if(lod>1)return
  const opening=w*.191
  for(let i=0;i<7;i++){
    const x=w*((i+.5)/7-.5)
    B(x,5.68,-.071,w*.09,1.91,.11,0x2d3033,'darkglass')
    B(x,4.69,-.138,w*.1,.143,.3,stone)
    if(!lod){
      for(let j=-1;j<=1;j++)B(x+j*w*.044,5.68,-.148,.073,1.93,.087,dark)
      B(x,6.03,-.148,w*.092,.079,.081,dark)
      B(x,6.766,-.114,w*.096,.193,.216,0x763b30,'brick')
    }
  }
  for(let s of sides){
    let x=w*s*.359
    B(x,1.91,-.097,opening,3.71,.22,dark)
    B(x,3.871,-.192,opening+.361,.214,.49,0x94513a,'brick')
    if(!lod)for(let j=0;j<23;j++)B(x,.255+j*.146,-.224,opening-.122,.046,.085,charcoal,'metal')
    barrier(x,-1.34,opening,lod)
  }
  B(w*.119,1.859,-.136,w*.186,3.67,.287,0x0a0c12)
  for(let s of sides)B(w*(.119+s*.083),1.794,-.38,.19,3.52,.36,coal)
  B(-w*.122,1.858,-.109,w*.179,3.613,.285,0x111116)
  T(-w*.122,0,-.136);doubleDoors(lod,0,2.38,dark,0x101014);P()
  S(-w*.122,3.183,-.265,w*.161,.486,'SMACK',dark,white)
  if(!lod){
    for(let i=-3;i<=3;i++){
      B(-w*.122+i*.32,1.349,-.464,.04,1.96,.019,i%2===0?white:0x6a7283,'metal',0,0,.417)
      B(-w*.122+i*.32,1.349,-.468,.04,1.96,.019,0x636373,'metal',0,0,-.417)
    }
    B(w*.118,3.594,-.291,opening,.066,.151,0x8544bf,'lamp')
    for(let i=0;i<2;i++){
      B((i-.5)*1.094,1.477,-.18,.938,1.352,.12,coal)
      S((i-.5)*1.094,1.601,-.249,.828,.56,i?'THU':'TUE',coal,i?mint:cream)
      S((i-.5)*1.094,1.231,-.249,.828,.16,'DOORS 10PM',coal,white)
    }
    for(let i=0;i<3;i++)barrier((i-1)*3.21,-2.31,3.05,lod)
  }
}
function shades(lod,b){
  const w=b.w
  housing(lod,b,8.17,0xc9bcad)
  if(lod>1)return
  for(let s of sides)sash(lod,s*w*.229,5.45,1.14,1.84)
  B(0,1.73,-.094,w,3.46,.29,coal)
  T(0,0,-.171);doubleDoors(lod,0,1.96,dark,0x0e1115);P()
  S(0,3.032,-.247,Math.min(w-.25,3.28),.561,'S H A D E S',coal,cream)
  if(lod)return
  S(-1.245,1.813,-.242,.294,.231,'6A',dark,cream)
  S(1.26,1.813,-.242,.312,.267,'18+',cream,dark)
  for(let s of sides){
    B(s*(w*.47),1.837,-.25,.164,3.21,.18,dark)
    B(.98*s,2.634,-.416,.24,.07,.33,light,'lamp')
  }
}
// FarGo Village, one of Fern's seven street-level units.
function gfk(lod,b){
  const u=b.w/7
  T(u,0,-.392)
  B(0,1.52,0,u-.29,3.09,.265,0x625346,'wood')
  B(0,1.366,-.149,u-.65,2.29,.091,glass,'darkglass')
  B(0,2.931,-.248,u-.26,.683,.24,coal)
  S(.05,2.932,-.375,u-1.6,.542,'GOURMET FOOD KITCHEN',coal,cream)
  B(-1.03,1.22,-.236,5.71,1.87,.081,0x8b6952,'wood')
  T(2.91,0,-.157);doubleDoors(lod,0,2.08,dark);P()
  B(-1.03,.789,-.48,5.81,.093,.72,0x875133,'wood')
  B(-1.03,.406,-.411,5.72,.727,.211,coal)
  B(0,.01,-3.46,b.w+3,.098,9.85,0x807777,'paving')
  B(0,.068,-6,b.w+3,.02,.45,0xc39e47,'paving')
  B(-2.05,.072,-6.19,.451,.023,3.96,0xc39e47,'paving')
  if(lod){P();return}
  for(let j=0;j<14;j++)B(-3.66+j*.404,.416,-.535,.084,.701,.059,0x8c5a3f,'wood')
  for(let j=0;j<6;j++){
    B(-3.27+.881*j,1.571,-.31,.084,1.76,.067,coal)
    C(-3.27+.881*j,2.251,-.382,.188,.123,.194,light,'lit')
    C(-3.03+.882*j,.94,-.461,.149,.224,.151,cream,'stone')
    B(-3.141+.881*j,1.464,-.319,.642,.58,.034,dark)
    for(let i=0;i<4;i++)B(-3.141+.881*j,1.341+i*.097,-.34,.43+i*.032,.019,.024,i===3?yellow:cream)
  }
  B(-3.82,1.776,-.376,.623,.625,.093,coal)
  S(-3.82,1.786,-.426,.551,.449,'2H',coal,white)
  T(-3.63,0,-2.64,.18)
  for(let s of sides)B(0,.672,.122*s,.771,1.181,.055,0x995c3f,'wood',0,-s*.221)
  T(0,.672,-.171,0,.221)
  B(0,0,0,.692,1.016,.106,coal)
  for(let [i,word] of ['GFK','BRUNCH','PORK PIES','COFFEE'].entries())S(0,.31-i*.211,-.056,.601,.135,word,coal,i?white:yellow)
  P();P()
  // Bench with a pair of empty mugs. Two places deliberately left free.
  T(0,0,-3.292,.21)
  for(let j=0;j<5;j++)B(0,.767,(j-2)*.179,2.28,.088,.166,0xbd7840,'wood')
  for(const s of sides){
    B(0,.491,s*.77,2.28,.103,.427,0xb67743,'wood')
    for(let t of sides)B(t*.901,.404,s*.537,.11,.966,.113,dark,'metal',0,-s*.673)
    C(s*.74,.916,.019,.159,.208,.159,white)
    C(s*.74,.981,.019,.162,.024,.162,0xb59077)
  }
  P()
  B(0,3.882,-2.914,15.01,.044,.041,dark)
  for(let j=-9;j<=9;j++)G.ball(j*.811,3.791,-2.913,.14,.169,.14,light,'lamp')
  P()
}
function copperRooms(lod,b){
  const brown=0x773d2b
  T(b.entrances.copper,0,-.82)
  B(0,3.747,-.12,8.371,.856,.61,brown,'metal')
  S(0,3.747,-.433,7.983,.677,'THE COPPER ROOMS',brown,white)
  B(0,3.349,-.392,8.239,.04,.127,0xffaa54,'lamp')
  for(const s of sides){
    B(s*3.964,1.676,-.14,.391,3.357,.59,copper,'metal')
    B(s*3.052,1.902,.074,.922,1.471,.294,dark)
    S(s*3.052,2.099,-.08,.815,.57,s>0?'POP!':'SKOOL',s>0?0xb53770:blue,white)
    S(s*3.052,1.62,-.081,.811,.235,s>0?'WEDS':'FRI',dark,yellow)
    barrier(s*3.335,-1.451,3.182,lod)
  }
  P()
}
function duck(lod,b){
  const pine=0x25352e
  T(b.entrances.duck,0,-.62)
  B(0,1.525,.202,6.49,3.121,.413,pine,'wood')
  S(0,2.825,-.199,6.09,.548,'The Dirty Duck',pine,0xfceec8)
  doubleDoors(lod,0,1.721,pine)
  for(const s of sides){
    B(s*1.969,1.515,-.043,1.842,1.697,.112,0x74543a,'glass')
    B(s*1.969,1.536,-.121,.063,1.72,.091,pine,'wood')
    B(s*1.969,1.738,-.125,1.91,.087,.091,pine,'wood')
    B(s*1.969,.635,-.084,2.023,.149,.34,0x8c5a40,'wood')
    if(!lod){
      C(s*2.671,2.421,-.246,.17,.252,.17,light,'lamp')
      for(let j=0;j<5;j++)C(s*(1.317+.312*j),.817,-.178,.091,.224,.092,j%2?0x836638:0x2b4634,'glass')
    }
  }
  if(!lod){
    B(.026,3.21,-.076,6.832,.132,.46,gold)
    B(-2.851,3.506,-.48,.11,.08,1.54,dark)
    B(-2.85,2.847,-.928,.085,1.077,.87,pine)
    for(let s of sides)S(-2.85+.049*s,2.928,-.928,.842,.539,'DUCK',pine,white,s*PI/2)
    B(2.652,.669,-1.113,.843,1.27,.13,0x8d5834,'wood')
    B(2.652,.679,-1.2,.781,1.171,.077,pine)
    S(2.652,.908,-1.244,.746,.237,'QUIZ',pine,yellow)
    S(2.652,.641,-1.244,.712,.195,'TONIGHT',pine,white)
  }
  P()
}
})();
