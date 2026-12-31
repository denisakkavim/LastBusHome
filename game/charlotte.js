// South Leam elevations. The street survey owns plots and pavement clearances.
// Front is local −Z; house numbers on Charlotte's north side increase toward −X.
;(() => {
'use strict'
const {push:T,pop:P,box:B,ball:E,cyl:C,roof:R,sign:S}=G;
const {sin,cos,PI,min,max,round,atan2,hypot}=Math,H=PI/2,both=[-1,1];
const stucco=[0xeee9dc,0xe6dcc4,0xf2ebdb,0xece4d3,0xded6ca];
const brick=[0x99503e,0x8e493d,0x9e5036,0x994937,0x884939];
const doors=[0x293934,0x253049,0x1d424b,0x773335,0x464740,0x183732,0x873037,0xd7d4cb];
const white=0xf4f0e5,iron=0x282c32,brass=0xc39860,stone=0xb8ae9f,slate=0x50505b,grey=0x4d4944,ink=0x15202b;
const fronts=atlas.buildings.filter(b=>b.south==='Charlotte Street'||b.south==='Tachbrook Road');
const north=fronts.filter(b=>b.south==='Charlotte Street'&&cos(b.yaw)<0).sort((a,b)=>a.x-b.x);
const south=fronts.filter(b=>b.south==='Charlotte Street'&&cos(b.yaw)>0).sort((a,b)=>a.x-b.x);
const pin=atlas.pois.find(p=>p.name==='Charlotte Street');
const store=fronts.filter(b=>b.south==='Tachbrook Road'&&sin(b.yaw)<0&&b.z>610).sort((a,b)=>a.z-b.z)[0];
const plots=new WeakMap(),regular=window.building;
// The smallest repeated custom mesh, a stylised double scroll of flat iron.
// Each face has a back so it remains visible from the opposite pavement.
function ironwork(){
  if(G.minaScroll)return;
  const mesh=[];
  for(const side of both)for(const k of both){
    let last;
    for(let j=0;j<=16;j++){
      const t=j/16,a=t*PI*1.76,r=1-.77*t;
      const x=side*(.206+.212*sin(a)*r),y=k*(.225-.224*cos(a)*r),dx=cos(a)*.023,dy=sin(a)*.022*side*k;
      const pair=[[x-dx,y-dy,0],[x+dx,y+dy,0]];
      if(last)for(const n of both){
        const poly=[last[0],pair[0],pair[1],last[1]];
        for(const i of n<0?[0,1,2,0,2,3]:[2,1,0,3,2,0])mesh.push(...poly[i],0,0,n)
      }
      last=pair
    }
  }
  G.define('minaScroll',mesh)
}
ironwork();
function label(x,y,z,w,h,str,bg,fg,yaw=0){S(x,y,z,w,h,str,bg,fg,yaw)}
function stack(x,y,z,lod,c){
  B(x,y+.55,z,.78,1.4,.61,c,'brick');B(x,y+1.25,z,.92,.16,.72,stone);
  if(lod)return;
  for(const k of both){
    C(x+k*.21,y+1.56,z,.209,.51,.209,0xa86244,'stone');
    C(x+k*.21,y+1.8,z,.264,.091,.264,0xbb795b,'stone');
    C(x+k*.21,y+1.852,z,.174,.017,.174,ink)
  }
}
function light(x,y,z,w,h,lod,georgian=false){
  B(x,y,z-.044,w,h,.091,0x374956,'sash');
  if(lod)return;
  B(x,y-h*.5-.059,z-.085,w+.245,.13,.293,0xd7d0c4,'stone');
  if(georgian){
    for(const k of both){
      B(x,y+k*h*.25,z-.096,w,.028,.019,white);
      B(x+k*w*.395,y,z-.096,.03,h,.019,white)
    }
  }
}
function entrance(x,z,y,number,c,lod,arch=true){
  const h=2.12,top=y+h;
  B(x,y+1.064,z-.028,1.28,2.17,.083,0x201e1f);
  B(x,y+1.05,z-.071,1.04,2.09,.05,c,'wood');
  if(arch){
    C(x,top,z-.07,1.32,.12,1.17,white,'stone',0,H);
    C(x,top,z-.127,1.08,.039,.92,0x435058,'darkglass',0,H)
  }else B(x,top+.05,z-.13,1.32,.15,.31,white);
  B(x,y+1.785,z-.154,1.07,.71,.024,c,'wood');
  if(lod)return;
  B(x,top,z-.188,1.18,.075,.133,white);
  B(x,y+.012,z-.155,1.18,.08,.298,0x867c72);
  if(arch)for(let n=-2;n<=2;n++){
    const a=n*PI/6;
    B(x-.235*sin(a),top+.235*cos(a),z-.155,.023,.49,.018,white,'plain',0,0,a)
  }
  for(const k of both){
    const u=x+k*.595;
    B(u,y+1.036,z-.104,.097,2.1,.18,white);
    B(x+k*.235,y+1.54,z-.184,.362,.811,.042,0x342e29);
    B(x+k*.235,y+1.54,z-.21,.297,.718,.019,number?c:0x425466,number?'wood':'darkglass')
  }
  B(x,y+.461,z-.111,.836,.706,.027,iron);
  B(x,y+.461,z-.133,.77,.65,.031,c,'wood');
  B(x,y+.935,z-.144,.355,.087,.094,brass,'metal');
  E(x+.378,y+1.01,z-.188,.096,.094,.13,brass,'metal');
  if(number)label(x-.774,y+1.49,z-.158,.228,.132,''+number,iron,white);
  B(x-.763,y+1.17,z-.088,.187,.284,.14,iron,'metal');
  for(const n of [-1,0,1])B(x-.748,y+1.17+.065*n,z-.172,.11,.038,.025,0xd2c6ad)
}
function balcony(x,z,y,w,lod,fancy){
  B(x,y-.045,z-.319,w+.12,.123,.71,0x807a74,'stone');
  B(x,y+.874,z-.623,w,.071,.072,iron,'metal');
  if(lod===2)return;
  for(const k of both){
    const xx=x+k*(w-.051)/2;
    B(xx,y+.426,z-.624,.053,.89,.053,iron);
    B(xx,y+.875,z-.349,.055,.06,.549,iron);
    B(xx,y+.441,z-.348,.54,.83,.035,iron,'rail',H);
    if(!lod)B(x+k*w*.399,y-.304,z-.325,.056,.086,.726,iron,'metal',0,-.754)
  }
  B(x,y+.091,z-.623,w,.044,.048,iron);
  if(lod||!fancy){B(x,y+.46,z-.62,w,.776,.042,iron,'rail');return}
  const m=round(w/.4),pitch=w/m;
  for(let i=0;i<m;i++){
    let u=x+(i+.5-m/2)*pitch;
    B(u,y+.47,z-.62,.018,.777,.021,iron);
    G.minaScroll(u,y+.47,z-.629,pitch,.832,.012,iron,'metal')
  }
}
function rail(x,w,z,lod){
  if(w<.46)return;
  B(x,.23,z,w,.29,.19,stone,'stone');
  B(x,1.105,z,w,.068,.067,iron);
  B(x,.692,z,w,.807,.061,iron,'rail');
  if(lod)return;
  for(const k of both){
    const u=x+k*(w-.076)*.5;
    B(u,.81,z,.081,.93,.082,iron,'metal');
    E(u,1.286,z,.115,.151,.115,iron)
  }
}
function steps(x,w,n,lod){
  if(!n)return;
  for(let i=0;i<(lod?1:n);i++){
    const d=(n-i)*.265+.23,h=.119+(lod?n:i+1)*.147;
    B(x,h/2,-d*.5,w,h,d,stone,'stone');
    if(!lod)B(x,h,-d-.005,w+.038,.045,.053,0xd2c6b6)
  }
}
function stuccoHouse(o,lod){
  const {w,d,number:n,index,ledge}=o;
  const dormer=[7,9,19].includes(n),high=n===17,h=high?12.63:dormer?10.18:9.96;
  const c=stucco[index%5],num=dormer?5:3,ww=w/num;
  const porch=dormer?2:[11,15].includes(n)?0:2;
  const u=i=>(1-(i+.5)*2/num)*w/2,dx=u(porch);
  const stepsN=ledge?(n===19?4:n===7?2:3):0;
  B(0,h/2,d/2,w,h,d,0x995441,'brick');
  B(0,h/2,-.035,w,h,.091,c,'stone');
  R(0,h+.646,d/2,w,1.342,d,slate,'slate');
  B(0,h+.265,-.062,w,.56,.295,c,'stone');
  B(0,h+.556,-.108,w+.04,.091,.426,white);
  B(0,h,-.178,w,.177,.513,white);
  if(n!==15)stack(w*.42,h+.631,d*.48,lod,brick[index%5]);
  if(dormer){
    B(0,h+.817,2.016,w*.325,1.46,2.131,slate,'slate');
    B(0,h+1.559,2.06,w*.35,.172,2.38,iron);
    light(0,h+1,.946,w*.285,.849,lod)
  }
  if(lod===2){
    for(let i=0;i<num;i++)for(let j=0;j<(high?4:3);j++)B(u(i),2.03+j*3.16,-.126,1.25,1.87,.11,0x716e68);
    B(0,4.722,-.34,w,.42,.5,iron,'rail');return
  }
  B(0,.365,-.113,w,.66,.162,0xbab1a1,'stone');
  B(0,3.72,-.166,w,.128,.349,white);
  B(0,h-.165,-.143,w,.077,.31,0xc9c2b5);
  if(!lod){
    for(let j=0;j<10;j++)B(0,.77+j*.297,-.088,w,.019,.028,0xb7afa0);
    for(let i=.3-w/2;i<w/2;i+=.336)B(i,h-.127,-.256,.104,.139,.213,white);
    C(w/2-.107,h*.48,-.144,.082,h-.32,.082,iron,'metal')
  }
  for(let i=0;i<num;i++){
    let x=u(i),short=!high&&!dormer&&i===porch;
    if(i!==porch){
      light(x,2.033,-.134,1.348,1.996,lod,true);
      if(!lod)B(x,.482,-.211,1.029,.312,.072,0x68615e)
    }
    light(x,short?5.65:5.401,-.125,short?1:1.357,short?1.73:2.551,lod,true);
    if(!short||dormer)light(x,8.394,-.125,1.264,1.77,lod,true);
    if(high)light(x,11.352,-.125,1.193,1.488,lod);
    if(high)balcony(x,-.111,4.081,1.59,lod,true);
    if(!lod&&i!==porch)for(let j=0;j<2;j++)B(x,1.719+3.015*j,d+.049,1.366,1.67,.115,0x4d5155,'sash')
  }
  if(!high)balcony(dormer?0:-dx/2,-.11,4.081,dormer?w-.16:2*ww-.262,lod,true);
  entrance(dx,-.123,.171+.147*stepsN,n,doors[index%6],lod,!dormer);
  steps(dx,dormer?2.481:1.645,stepsN,lod);
  if(n===7&&!lod){
    const y=1.536;
    E(0,y+.063,-.407,.123,.124,.089,brass,'metal');
    for(let i=0;i<8;i++){
      const a=i*PI*.25;
      B(.066*sin(a),y-.023+.066*cos(a),-.445,.057,.022,.025,brass,'metal',0,0,-a)
    }
  }
  if(dormer&&ledge){
    for(let k of both){
      C(k,2.041,-.922,.211,2.695,.211,white,'stone');
      for(let y of [.834,3.349])B(k,y,-.922,.363,.188,.363,white,'stone');
    }
    B(0,3.512,-.626,2.482,.349,1.325,c,'stone');
    B(0,3.706,-.661,2.686,.111,1.485,white,'stone')
  }
  if((high||n===19||n===9)&&ledge)for(let k of both){
    const post=dx+k*(dormer?1.211:.811);
    B(post,1.31,-.815,.057,.062,1.218,iron,'metal',0,-.361);
    for(let j=0;j<4;j++){
      const z=-1.32+j*.338,y=1.107+.127*j;
      B(post,y-.405,z,.045,.881,.045,iron)
    }
    const gap=dormer?1.24:.808,l=w/2+k*dx-gap;
    rail(dx-k*(gap+l/2),l,-1.334,lod)
  }
}
// The two listed south-side houses differ in height and balcony rhythm.
function southHouse(o,lod){
  const {number:n,index:i,w,d,ledge}=o,short=n===46,h=short?6.652:9.796;
  const c=short?stucco[1]:stucco[0],dx=short?-w*.334:w*.328;
  B(0,h*.5,d*.5,w,h,d,c,'stone');
  B(0,.284,-.055,w,.411,.194,stone,'stone');
  B(0,h-.04,-.131,w,.213,.429,white);
  B(0,3.285,-.087,w,.171,.231,white);
  R(0,h+1.036,d*.5,w,2.09,d+.132,slate,'slate');
  stack(w*.397,h+1.482,d*.5,lod,brick[i%5]);
  for(let j=-1;j<=1;j++){
    const x=j*w*.334;
    if((short&&j!==-1)||(!short&&j!==1))light(x,1.781,-.109,1.275,1.894,lod,short);
    if(short||j!==1)light(x,4.704,-.065,1.264,2.342,lod,true);
    if(!short&&j!==1)light(x,8.129,-.076,1.296,1.713,lod,true);
    if(short&&j!==-1)balcony(x,-.144,3.523,1.51,lod,true)
  }
  if(!short)balcony(-w*.167,-.144,3.523,w*.657,lod,true);
  if(lod===2)return;
  const stepsN=ledge?(short?1:4):0;
  steps(dx,1.683,stepsN,lod);
  entrance(dx,-.15,.169+.146*stepsN,n,short?doors[0]:doors[2],lod,false);
  if(short)for(let k of both){
    C(dx+k*.689,1.435,-.247,.123,2.323,.123,white,'stone');
    B(k*(w*.5-.162),4.951,-.112,.242,3.286,.233,white,'stone')
  }
  if(!short&&!lod)for(let j=0;j<9;j++)B(0,.79+.283*j,-.056,w,.022,.118,stone);
  if(!lod)for(let n=0;n<2;n++)B(0,1.628+3.02*n,d+.048,1.29,1.697,.119,0x404a55,'sash')
}
function bay(x,w,lod,wall){
  const wood=0xf2ead4,half=w/2,s=.49,g=.56;
  B(x,1.445,-.245,w,2.71,.461,wall,'brick');
  B(x,1.465,-.64,w-2*s,2.641,.724,wall,'brick');
  for(const k of both){
    const a=Math.atan(g/s)*k;
    T(x+k*(half-s*.5),0,-.628,a);
    B(0,1.51,.072,hypot(s,g),2.34,.25,wall,'brick');
    light(0,1.756,-.061,.675,1.747,lod);
    B(0,2.722,-.052,.823,.152,.286,wood);
    B(0,.809,-.063,.808,.134,.245,wood);
    B(0,2.921,.012,.834,.138,.321,slate,'slate',0,-.44);
    P()
  }
  light(x,1.756,-1.011,w-2*s,1.747,lod);
  B(x,2.712,-1.02,w-2*s+.146,.158,.28,wood);
  B(x,.81,-1.026,w-2*s+.176,.134,.269,wood);
  B(x,2.959,-.585,w-2*s+.106,.131,1.248,slate,'slate',0,-.34);
  if(!lod)for(const k of both){
    B(x+k*(half-s-.032),1.762,-1.045,.113,1.829,.131,wood);
    B(x+k*(half-s-.032),2.625,-1.073,.19,.153,.163,wood)
  }
}
function bin(x,z,k){
  T(x,0,z,.07*k);
  const c=k===2?0x285439:0x3c4441;
  B(0,.494,0,.508,.826,.471,c);
  B(0,.892,0,.561,.186,.545,c);
  B(0,1.017,-.035,.594,.082,.584,c);
  B(0,1.023,.318,.482,.047,.052,iron);
  B(.069,.776,-.283,.137,.068,.008,0xd6d0c0);
  for(const side of both)C(side*.26,.182,.178,.204,.083,.204,iron,'plain',0,0,H);
  P()
}
function terraced(o,lod){
  const {w,d,index:i,ledge,tach,lightWall,storefront}=o;
  const s=i%2?1:-1,bayX=-s*w*.137,mouth=w*.263*s;
  const h=o.high?9.41:o.h,wall=lightWall?stucco[i%5]:brick[i%5],mat=lightWall?'stone':'brick';
  const lintel=lightWall?white:0xd8ad86,trim=lightWall?0xbeb5a7:0x744435;
  B(0,h*.5,d/2,w,h,d,wall,mat);
  B(0,h-.063,d*.5,w+.017,.209,d+.44,grey);
  R(0,h+1.077,d/2,w+.011,2.217,d+.31,slate,'slate');
  if(i%2===0)stack(w*.381,h+1.56,d/2,lod,brick[i%5]);
  if(lod===2){
    B(mouth,1.185,-.064,1.031,2.25,.141,doors[i%8]);
    B(bayX,1.692,-.054,2.042,1.715,.112,0x5a5d63);
    B(bayX,4.604,-.054,1.448,1.644,.112,0x5a5d63);
    if(o.high)B(bayX,7.61,-.054,1.541,1.695,.112,0x5a5d63);
    return
  }
  B(0,.337,-.018,w,.554,.144,trim,'stone');
  B(0,h-.253,-.075,w,.167,.287,lintel,'stone');
  const bayWidth=min(2.487,w*.474),wy=4.639;
  for(let j=0;j<=(o.high?1:0);j++){
    const y=wy+j*3;
    light(mouth,y,-.036,1.008,1.641,lod);
    light(bayX,y,-.028,1.392,1.641,lod);
    if(!lod){
      for(const x of [mouth,bayX])B(x,y+.901,-.071,x===mouth?1.293:1.732,.189,.211,lintel,'stone');
      B(bayX,y,d+.064,1.308,1.628,.137,0x525753,'sash')
    }
  }
  if(!lod){
    C(w/2-.074,h*.5,-.126,.081,h,.081,iron,'metal');
    B(0,1.605,d+.064,1.668,1.849,.137,0x525753,'sash');
    if(i%7===2){
      C(-w*.461,3.767,-.472,.587,.092,.469,grey,'metal',.51,1.15);
      B(-w*.461,3.597,-.241,.048,.052,.426,iron,'metal')
    }
  }
  if(storefront){
    const bottle=0x20543b;
    B(0,1.365,-.166,w,2.404,.211,bottle,'wood');
    B(0,2.897,-.171,w,.59,.407,bottle);
    B(0,3.184,-.189,w,.033,.419,0xd9ae62);
    B(0,2.614,-.189,w,.027,.419,0xd9ae62);
    light(0,1.463,-.276,w-.699,1.959,lod);
    B(0,1.621,-.376,w-.622,1.945,.14,0x435c63,'display');
    B(0,1.43,-.466,.068,1.798,.138,white);
    if(o.first){
      B(w*.296,1.219,-.48,1.145,2.351,.164,bottle);
      B(w*.296,1.381,-.569,.95,1.793,.077,0x385361,'display');
      B(w*.218,1.21,-.676,.046,.526,.039,brass)
    }
    if(!lod){
      if(!o.first)for(let j=0;j<2;j++){
        const x=j?1.144:-1.173;
        for(let n=0;n<3;n++){
          B(x,.813+n*.288,-.471,1.959,.041,.056,0xd6bb91);
          for(let f=0;f<8;f++)B(x+(f-3.5)*.238,.943+n*.288,-.487,.162,.219,.058,[0x833632,0x426950,0xaf9b64,0x767f92][(n+f)%4])
        }
      }
      label(0,2.896,-.387,o.first?w*.756:w-.286,.438,o.first?'TACHBROOK':'CONVENIENCE STORE',bottle,white);
      label(-w*.241,1.62,-.525,1.08,.421,o.first?'PAPERS':'OFF LICENCE',0xffc558,ink);
      label(-w*.241,1.216,-.525,1.08,.257,o.first?'EVERY DAY':'TOP UP HERE',ink,white);
      if(o.first)label(w*.294,1.372,-.618,.587,.167,'OPEN',0x8e382f,white)
    }
    return
  }
  entrance(mouth,-.048,.184,0,doors[(i+3)%8],lod,tach||i%4!==0);
  if(ledge&&((i%5!==0)||tach))bay(bayX,bayWidth,lod,brick[i%5]);
  else light(bayX,1.678,-.07,1.924,1.762,lod);
  if(!ledge||lod)return;
  steps(mouth,1.312,1,0);
  const opening=1.232,u=mouth-s*opening*.5,l=(w*.5+s*u)-.083;
  const wallX=u-s*l*.5;
  B(wallX,.389,-1.805,l,.654,.17,brick[(i+4)%5],'brick');
  B(wallX,.749,-1.805,l+.013,.078,.212,stone,'stone');
  for(const f of both){
    const x=wallX+f*(l*.5-.118);
    B(x,.521,-1.808,.233,.845,.239,brick[(i+4)%5],'brick');
    B(x,.983,-1.808,.284,.084,.295,0xccbdad,'stone')
  }
  if(i%3!==0)bin(-s*(w/2-.438),-1.318,i%4);
  else for(let j=0;j<3;j++)E(wallX+(j-1)*.674,.796,-1.377,.919,.76+j*.144,.741,0x5e6731,'leaf');
  if(i%6===1) {
    B(wallX,.93,-1.554,.513,.236,.317,0x202321);
    B(wallX,.985,-1.554,.477,.112,.281,0xba8a43,'wood');
    B(wallX,1.054,-1.554,.544,.062,.358,0xcda067,'wood')
  }
}
function advert(x,y,z,lod,letAgreed=false){
  if(lod>1)return;
  const c=0x1d4744,mint=0xcbdf68;
  T(x,y,z);
  B(0,0,.262,.059,.066,.654,iron);
  B(0,.132,0,1.17,1.028,.078,c);
  if(!letAgreed){
    B(.293,-.513,.012,.048,.283,.024,grey);
    B(.293,-.682,-.018,.522,.323,.041,0xf6e9c8,'cloth');
    if(!lod){
      label(.293,-.601,-.041,.491,.091,'SINGLE ROOM',0xf6e9c8,ink);
      label(.293,-.741,-.041,.384,.125,'£98 pw',0xf6e9c8,0x773335)
    }
  }
  B(0,-.227,-.018,1.17,.319,.069,mint);
  if(!lod){
    label(0,.411,-.049,1.092,.325,'Tara & Co',c,white);
    label(0,.079,-.049,1.021,.155,'StudentHomes',c,mint);
    label(0,-.222,-.058,1.082,.254,letAgreed?'LET AGREED':'TO LET',mint,ink);
    for(let k of both)E(.536*k,.604,-.047,.034,.034,.029,brass)
  }
  P()
}
// End elevations are visible for a whole block at Claremont Road. Keep the
// 3 m band clear for the street-name plates placed by the lettering pass.
function returns(b,o,k,lod){
  if(lod===2)return;
  const h=o.high?9.41:o.h;
  const shop=o.storefront&&o.first;
  T(k*b.w/2,0,0,k*H);
  B(0,.258,-.024,b.d,.51,.069,0x745349,'stone');
  B(0,h-.143,-.067,b.d,.175,.223,white,'stone');
  if(shop){
    B(0,2.438,-.081,5.641,.621,.184,0x20543b);
    if(!lod)label(0,2.443,-.181,5.506,.451,'TACHBROOK  •  111–113',0x20543b,white);
    for(let j=-1;j<=1;j++)B(j*1.656,1.329,-.092,1.526,1.393,.183,0x485c65,'display')
  }else{
    B(.54,1.513,-.073,1.256,1.805,.139,0x665a4b,'brick');
    light(.54,1.626,-.148,1.08,1.487,lod);
    light(-2.542,1.615,-.071,1.165,1.511,lod)
  }
  for(const j of both){
    light(j*2.543,4.618,-.062,1.248,1.574,lod);
    if(o.high)light(j*2.543,7.724,-.062,1.208,1.563,lod);
    if(!lod){
      B(j*2.543,5.52,-.127,1.485,.211,.292,0xd4b599,'stone');
      C(j*(b.d/2-.354),h*.477,-.094,.094,h*.948,.094,iron,'metal')
    }
  }
  if(!lod){
    C(1.732,1.883,-.105,.109,3.721,.109,grey,'metal');
    B(1.732,1.475,-.156,.589,.669,.22,0xc9c3b9,'metal');
    B(1.733,1.47,-.275,.486,.544,.037,0xddd8cf,'metal');
    B(1.733,1.561,-.297,.348,.116,.015,0xb3913a);
    const x=-3.866;
    B(x,3.923,-.191,.052,.552,.071,grey,'metal');
    C(x,4.118,-.303,.684,.13,.547,grey,'metal',.543,1.205);
    B(x,3.957,-.48,.039,.047,.409,iron,'metal');
    B(x,3.982,-.656,.081,.088,.169,iron);
    for(let j=0;j<4;j++)B(.48,5.884+j*.061,-.087,.523,.03,.171,iron);
    B(0,h*.514,-.047,b.d,.044,.134,0x5d5145)
  }
  P()
}
function laundry(o,lod){
  if(lod||!o.back)return;
  const {d,w,index:i}=o;
  const c=[0x7a5940,0x875d4b,0x6a6b5b][i%3];
  // Thin garden fences surround a yard. Keep the lane behind it open.
  B(0,.026,d+1.52,w,.116,3.091,0xa59d8c,'paving');
  B(0,.742,d+3,w,1.516,.101,c,'wood');
  B(0,1.507,d+3,w,.091,.161,0x75563c);
  for(let k of both){
    B(k*(w*.5-.06),.818,d+3,.093,1.713,.121,grey);
    B(k*(w*.5-.034),.724,d+1.51,.061,1.504,3,c,'wood')
  }
  B(-.17*w,1.149,d+.039,1.027,2.249,.113,0x31433c,'wood');
  B(-.17*w,1.602,d+.124,.799,.939,.069,0x444f51,'sash');
  C(-w*.436,2.717,d+.14,.089,5.644,.089,grey,'metal');
  if(i%4===1){
    for(const k of both)C(k*(w/2-.348),1.147,d+2.023,.052,2.27,.052,iron,'metal');
    B(0,2.211,d+2.023,w-.66,.018,.018,grey);
    for(let j=0;j<4;j++){
      const x=(j-1.5)*.823;
      B(x,1.81,d+1.992,.63,.807,.046,[0x6b3951,0xddd9d4,0x394256,0xc8b797][j],'cloth',0,.099);
      for(const k of both)B(x+k*.222,2.224,d+2.019,.039,.099,.069,0xe2ba5b)
    }
  }else if(i%2){
    for(let j=0;j<3;j++)E(1+.457*j,1.308,d+1.65,1.291,2.373,1.238,0x496027,'leaf')
  }
}
// Copper drops leave the pole at different heights. Cheap five-segment sag,
// only present in the closest cell, so fine wires do not flash in the distance.
function drops(b,list){
  if(list.length<4)return;
  const p=rooms.worldPoint(b,-1.08,-b.d/2-2.635);
  if(!world.furniture('telephone pole',p.x,p.z,.239,.239))return;
  world.feature(p.x,p.z,20,lod=>{
    C(p.x,4.147,p.z,.211,8.317,.211,0x564438,'wood');
    if(lod)return;
    C(p.x,1.112,p.z,.223,.207,.223,0xf0d167);
    B(p.x,7.804,p.z,.304,.591,.347,grey,'metal');
    for(let j=0;j<list.length;j++){
      const o=list[j],y=o.high?8.722:5.772;
      const dx=o.q.x-p.x,dz=o.q.z-p.z,len=hypot(dx,dz);
      for(let m=0;m<5;m++){
        const at=t=>8.152+(y-8.152)*t-.037*len*sin(PI*t);
        const a=at(m/5),b=at((m+1)/5),t=(m+.5)/5;
        B(p.x+dx*t,(a+b)/2,p.z+dz*t,.015,.015,hypot(len/5,b-a)+.002,iron,'metal',atan2(-dx,dz),atan2(a-b,len/5))
      }
    }
  })
}

// Each frontage reserves a shallow strip for the steps, basement railings or
// walled front garden. Failed clearance switches to a flush design at every LOD.
for(const [lot,b] of fronts.entries()){
  let i=north.indexOf(b),j=south.indexOf(b),tach=b.south==='Tachbrook Road';
  let numbers=i===1?[11,13,15,17]:i===2?[19,0,0,0]:i===0?[7,9]:j===3?[48,46,0,0]:null;
  if(b.w<24)numbers=null;
  const count=numbers?.length||max(1,round(b.w/(tach?5.94:5.452)));
  const list=[];
  const h=6.173+.116*(lot%4);
  for(let k=0;k<count;k++){
    const number=numbers?.[k],w=i===2&&numbers?b.w*(k===0?.4:.2):b.w/count;
    const x=b.w/2-w/2-list.reduce((n,o)=>n+o.w,0);
    const first=k===0;
    const storefront=b===store&&k<2;
    const depth=number?1.49:storefront?.671:1.918;
    const p=rooms.worldPoint(b,x,-b.d/2-depth/2);
    const ledge=world.furniture('front garden',p.x,p.z,w-.081,depth,b.yaw);
    const index=lot*13+k;
    const high=tach?b.z<480:j===2;
    const lightWall=high||j===1||tach&&lot%3!==1||index%5===1;
    const q=rooms.worldPoint(b,x,-b.d/2);
    const rp=rooms.worldPoint(b,x,b.d/2+1.546);
    const back=!number&&world.furniture('back yard',rp.x,rp.z,w-.061,3.06,b.yaw);
    list.push({x,w,d:b.d,h,index,number,ledge,tach,lightWall,high,storefront,first,q,back})
  }
  for(let k of both){
    const p=rooms.worldPoint(b,k*(b.w/2+.76),0);
    if(!world.blocked(p.x,p.z,.09))list[k<0?count-1:0].end=k
  }
  if(tach&&lot%3===0)drops(b,list);
  plots.set(b,list)
}
window.building=(b,lod)=>{
  const list=plots.get(b);
  if(!list)return regular(b,lod);
  T(b.x,0,b.z,b.yaw);
  // The distance to a road edge is 4.45 m here and 4.3 on Tachbrook.
  B(0,.005,-b.d/2-.893,b.w,.19,1.862,0xaba298,'paving');
  for(const o of list){
    if(o.end)returns(b,o,o.end,lod);
    T(o.x,0,-b.d/2);
    if(o.number>=46)southHouse(o,lod);else if(o.number)stuccoHouse(o,lod);else terraced(o,lod);
    laundry(o,lod);
    P()
  }
  P()
};
if(pin&&north.length){
  const cross=world.nodes.find(n=>n.edges.some(e=>e.road.name==='Charlotte Street')&&n.edges.some(e=>e.road.name==='Claremont Road'));
  if(cross){
    const b=north[0],half=3.35;
    world.feature(cross.x,cross.z,8,lod=>{
      T(cross.x,0,cross.z,b.yaw);
      B(0,-.04,half+1.36,2*cross.trim+.006,.30,2.718,0xa7a099,'paving');
      B(0,.06,half+.083,2*cross.trim+.006,.123,.164,0xbfb9a9,'stone');
      P()
    })
  }
  const [o,b]=north.flatMap(b=>plots.get(b).map(o=>[o,b])).sort(([a],[b])=>world.dist(a.q,pin)-world.dist(b.q,pin))[0];
  const v=rooms.local(b,pin),u=max(o.x-o.w*.5+.69,min(o.x+o.w*.5-.69,v.x));
  const q=rooms.worldPoint(b,u,-b.d/2-.527);
  world.feature(q.x,q.z,4,lod=>{T(q.x,0,q.z,b.yaw);advert(0,3.233,0,lod);P()})
}
for(const b of fronts.filter(b=>b.south==='Tachbrook Road'&&b!==store&&b.z>380).slice(1,5)){
  const o=plots.get(b)[1];
  if(!o)continue;
  world.feature(o.q.x,o.q.z,4,lod=>{T(o.q.x,0,o.q.z,b.yaw);advert(.114,3.422,-.538,lod,true);P()})
}
})();
