/* Sid · landmarks visible from the pedestrian network. Survey notes in DETAILS.md */
(() => {
'use strict';
const {box:B,cyl:C,ball:E,cone:K,push:T,pop:P,sign:S,roof:R}=G;
const {cos,sin,PI,abs,hypot,atan2}=Math,H=PI/2,sides=[-1,1];
const pale=0xeee7d2,cream=0xd8cdb7,stone=0xb7a591,slate=0x46505a,glass=0x455c64;
const iron=0x233338,amber=0xffcd74,gold=0xd8ad5b,bronze=0x38473f,patina=0x50635a;
const tea=0xb29373,milk=0xf7f4eb,clay=0x9f5644,ink=0x292b2e,marble=0xe1ddd4;
function register(x,z,yaw,r,build,footprints=[],y=0){
  world.feature(x,z,r,lod=>{T(x,y,z,yaw);build(lod);P()});
  for(const [u,v,w,d] of footprints)world.addBlock(x+cos(yaw)*u-sin(yaw)*v,z+sin(yaw)*u+cos(yaw)*v,w,d,yaw);
}
function place(name,x,z,area='Leamington'){atlas.pois.push({name,x,z,area,kind:'culture'})}
function rod(a,b,d,c,mat='metal'){
  let [x,y,z]=a,[X,Y,Z]=b,r=hypot(X-x,Z-z);
  C((x+X)*.5,(y+Y)*.5,(z+Z)*.5,d,hypot(r,Y-y),d,c,mat,atan2(x-X,Z-z),atan2(r,Y-y))
}
function tier(y,h,w,c,d=w){B(0,y,0,w,h,d,c,'stone')}
function victoria(lod){
  const red=0x995e53,deep=0x734b46;
  tier(.055,.19,2.42,stone);tier(.26,.31,2.19,deep);tier(.54,.27,1.99,red);
  tier(1.92,2.6,1.47,red);tier(3.44,.47,1.62,deep);tier(3.79,.24,1.91,red);
  if(!lod){
    for(let h of [.71,.82,3.17,3.3])tier(h,.09,1.69,deep);
    S(0,2.6,-.741,1.11,.19,'V I C T O R I A',red,0xf0d49d);
    S(0,2.27,-.741,.97,.101,'QUEEN  EMPRESS',red,0xf0d49d);
    S(0,2.07,-.741,.87,.138,'1837   –   1901',red,0xf0d49d);
    B(.744,1.72,0,.03,.41,.74,bronze,'metal');
    S(.762,1.79,0,.65,.088,'14 NOVEMBER 1940',bronze,gold,H);
    S(.762,1.63,0,.64,.084,'ONE INCH',bronze,gold,H);
  }
  // Record the small displacement in metres, along an arbitrary local axis.
  T(.0254,3.91,0);
  tier(.072,.16,1.5,marble);
  K(0,1.29,.07,1.56,2.48,1.44,marble,'stone');
  E(0,1.65,.04,.96,1.44,.82,marble);
  E(0,2.46,-.06,.47,.61,.49,marble);
  C(0,2.76,-.061,.46,.21,.41,pale);
  if(lod<2){
    E(0,2.2,.15,.73,1.12,.68,cream);
    E(0,1.94,-.11,1.17,.51,.77,milk);
    K(0,2.96,-.065,.49,.28,.42,marble);
    E(0,2.44,-.307,.076,.1,.087,cream);
    for(const k of sides){
      rod([.46*k,1.99,0],[.6*k,1.51,-.2],.307,marble,'stone');
      rod([.6*k,1.51,-.2],[.49*k,1.67,-.54],.225,pale,'stone');
      E(.49*k,1.69,-.55,.204,.217,.217,marble)
    }
    C(.5,2,-.585,.056,1.83,.056,marble,'stone',0,0,-.08);
    E(.564,2.93,-.585,.122,.159,.116,pale);
    E(-.49,1.91,-.59,.322,.33,.322,marble);
    B(-.49,2.134,-.59,.026,.158,.026,marble);B(-.49,2.144,-.59,.108,.028,.028,marble);
    if(!lod)for(let i=0;i<12;i++){
      let a=i*PI/6;
      rod([sin(a)*.653,.213,cos(a)*.653+.08],[sin(a)*.379,1.58,cos(a)*.378+.04],.141,i%2?marble:cream,'stone')
    }
  }
  P()
}
register(-63.31,-176.5,-H,7,victoria,[[0,0,2.14,2.14]],.098);
place('Queen Victoria',-65.5,-177.4);
function memorial(lod){
  const g=0xa59e91;
  tier(.033,.23,3.1,stone);tier(.22,.19,2.55,g);tier(.388,.18,2.19,stone);
  tier(1.24,1.62,1.53,g);tier(2.04,.118,1.72,stone);tier(2.16,.13,1.37,bronze);
  if(lod<2)for(let i=0;i<4;i++){
    T(0,0,0,H*i);
    B(0,1.225,-.788,1.227,1.21,.059,bronze,'metal');
    if(!lod){
      S(0,1.639,-.822,.914,.109,i%2?'1939   1945':'1914   1918',bronze,cream);
      for(let j=0;j<12;j++)for(let k of sides)B(k*.251,1.48-j*.065,-.823,.408,.013,.012,0x938c74)
    }P()
  }
  T(0,2.22,0);
  E(0,1.13,0,.53,.89,.369,bronze,'metal',0,-.125);B(0,1.039,0,.504,.074,.359,patina);
  E(0,1.605,-.119,.263,.339,.325,bronze,'metal',0,-.49);
  C(0,1.72,-.162,.43,.036,.46,bronze,'metal',0,-.39);
  E(0,1.771,-.133,.33,.18,.329,patina,'metal',0,-.39);
  for(let k of sides){
    C(.134*k,.49,.017,.197,.89,.208,bronze,'metal',0,.014,-.055*k);
    E(.125*k,.081,-.064,.19,.16,.326,bronze);
    rod([.225*k,1.377,-.018],[.316*k,1.056,-.082],.157,patina);
    rod([.316*k,1.056,-.082],[.008,1.114+k*.049,-.375],.139,bronze)
  }
  B(0,.56,-.376,.065,1.12,.077,patina);B(0,.129,-.376,.088,.26,.122,bronze);
  P();
  if(!lod)for(let k=-1;k<=1;k++)for(let j=0;j<12;j++){
    let a=PI*j/6;
    E(k*.469+sin(a)*.178,.591+cos(a)*.157,-.984+cos(a)*.077,.13,.108,.099,j%2?0xad2f27:0xc82729)
  }
}
register(-55,-120,-H-.41,4,memorial,[[0,0,2.92,2.92]]);
place('War memorial',-56.7,-117.8);
function gardens(lod){
  // Local +z points into the garden, on axis with the break in the palisade.
  B(0,-.055,4.88,4.7,.16,15.13,0xb7a78f,'paving');
  for(const s of sides){
    const x=6.73*s;
    B(x,2.61,3.07,5.88,5.31,6.12,cream,'stone');
    R(x,5.97,3.07,6.21,1.42,6.26,slate,'slate');
    B(x+1.34*s,6.31,4.41,.83,2.36,.85,tea,'stone');
    B(x,5.46,3.04,6.23,.32,6.54,pale);
    B(x,4.91,-.34,6.09,.523,1.59,cream);
    R(x,5.71,-.51,6.22,1.18,1.58,pale,'stone');
    if(lod===2)continue;
    B(x,.24,-.391,6,.46,1.81,stone);
    B(x,4.68,-.39,6.17,.118,1.88,pale);
    for(let j=0;j<4;j++){
      let X=x+(j-1.5)*1.721;
      C(X,2.468,-.876,.404,4.311,.404,pale,'stone');
      for(let y of [.538,4.433])B(X,y,-.876,.568,.184,.565,milk,'stone');
      if(j!==3){
        let dx=X+.858;
        B(dx,j===1?2.02:2.581,-.023,1.112,j===1?3.386:2.509,.111,j===1?iron:glass,j===1?'wood':'sash');
        B(dx,4,-.039,1.35,.123,.215,milk)
      }
    }
    for(let k of sides){
      B(x+2.961*k,2.467,3.02,.14,2.72,1.981,glass,'sash');
      B(x+2.977*k,1.063,3.02,.29,.111,2.21,pale)
    }
    B(x-2.834*s,1.327,-.882,.42,2.89,.483,iron);
    C(x-2.834*s,2.947,-.882,.451,.21,.451,gold,'metal');
    E(x-2.834*s,3.253,-.882,.513,.56,.513,amber,'lamp');
    // Two open leaves and the fixed section of iron fence.
    for(const [u,v,w,yaw] of [[3.48,.94,3.8,H*s],[14.29,.04,9.19,0]]){
      T(s*u,0,v,yaw);
      B(0,1.164,0,w,2.16,.039,iron,'rail');
      for(let y of [.22,.55,1.813,2.133])B(0,y,0,w,.063,.071,iron);
      if(!lod)for(let j=.09;j<w;j+=.28)K(j-w*.5,2.308,0,.107,.252,.104,gold,'metal');
      P()
    }
    S(x,4.937,-1.151,4.445,.418,s>0?'J E P H S O N':'G A R D E N S',iron,0xf2df9d)
  }
}
const gate=-H-.511;
register(-21.65,-59.13,gate,20,gardens,sides.flatMap(s=>[[s*6.73,2.71,6.01,6.86],[s*14.3,0,9.1,.125]]));
place('Parade Lodges',-23.17,-58.24);
function hitchman(lod){
  C(0,.13,0,4.09,.31,4.09,stone,'stone');
  C(0,1.834,0,.713,3.221,.713,tea,'stone');
  for(const [h,r] of [[.34,1.9],[3.4,1.36],[5.029,.84]]){
    for(let j=0;j<(lod===2?1:4);j++){
      let x=cos(j*H)*r*.452,z=sin(j*H)*r*.452;
      C(x,h,z,r*1.203,.238,r*1.203,cream,'stone');
      C(x,h+.099,z,r,.037,r,0x486963,'water')
    }
  }
  K(0,5.64,0,.41,1.109,.421,cream,'stone');
  for(let j=0;j<4;j++){
    T(0,0,0,j*H+PI/4);
    B(1.469,1.125,0,.562,1.75,.54,stone,'stone');
    K(1.469,2.361,0,.721,.885,.734,pale,'stone');
    if(lod<2){
      B(1.469,1.979,0,.765,.175,.721,cream);
      rod([1.469,1.66,0],[.51,2.78,0],.284,cream,'stone');
      C(.39,2.556,0,.137,1.686,.136,cream,'stone');
      C(.318,4.166,0,.157,1.598,.151,cream,'stone');
      E(.318,4.842,0,.293,.361,.291,stone);
      E(1.469,2.766,0,.121,.177,.116,stone)
    }
    P()
  }
}
register(-30,-77,0,6,hitchman,[[0,0,3.75,3.75]]);
place('Hitchman Fountain',-32.78,-76);
function rotunda(lod){
  C(0,.067,0,7.48,.296,7.48,stone);
  C(0,.31,0,6.87,.234,6.87,cream);
  C(0,5.8,0,6.49,.658,6.49,pale);
  C(0,6.146,0,6.79,.171,6.79,cream);
  for(let k=0;k<10;k++){
    let a=k*PI/5,b=(k+1)*PI/5;
    for(let j=0;j<3;j++){
      const cap=(angle,n)=>[3.113*cos(angle)*cos(n*PI/6),6.20+sin(n*PI/6)*1.85,3.113*sin(angle)*cos(n*PI/6)];
      G.tri(cap(a,j),cap(a,j+1),cap(b,j),0x586c69,'metal');
      if(j!==2)G.tri(cap(a,j+1),cap(b,j+1),cap(b,j),0x586c69,'metal')
    }
  }
  for(let j=0;j<10;j++){
    T(0,0,0,j*PI/5);
    C(0,2.94,-2.746,.433,5.197,.433,pale,'stone');
    if(lod<2)for(let y of [.677,5.347])C(0,y,-2.746,.66,.272,.66,cream);
    P()
  }
  tier(1.219,1.63,1.473,cream);tier(2,.193,1.688,milk);
  E(0,3.145,0,.752,2.16,.64,milk);E(0,4.291,0,.375,.484,.399,milk);
  if(!lod){
    E(.37,3.762,-.13,.318,.921,.4,milk);
    E(-.39,3.61,-.114,.29,1.041,.342,milk);
    S(0,1.554,-.743,1.084,.185,'JEPHSON',cream,iron)
  }
}
register(120,-47,0,9,rotunda,[[0,0,1.49,1.49],...Array.from({length:10},(_,j)=>[2.746*sin(j*PI/5),-2.746*cos(j*PI/5),.392,.392])]);
place('Jephson Temple',116.7,-50);
// Two glazed walk-through arcades, one Regency shell and one postwar bridge.
function priors(lod){
  B(0,.006,14,9.99,.049,28,0xb9aea0,'paving');
  B(0,7.173,-.11,9.9,1.022,1.31,cream);
  if(lod===2)return;
  for(let j=0;j<14;j++){
    const t=(j+.5)*PI/14,dx=4.9*cos(t),dy=7.64+4.9*sin(t);
    B(dx,dy,13,1.137,.072,27,0x668087,'darkglass',0,0,H+t);
    B(dx,dy,-.738,1.146,.177,.411,pale,'metal',0,0,H+t);
    for(let k of [0,7,14,21,25])B(dx*.973,dy-.103,k,1.109,.181,.099,cream,'metal',0,0,H+t);
    const trim=[0x558497,0x43717f,0xac784e,0x75a69b][j%4];
    G.tri([0,7.64,-.608],[4.9*cos(j*PI/14),7.64+4.9*sin(j*PI/14),-.608],
      [4.9*cos((j+1)*PI/14),7.64+4.9*sin((j+1)*PI/14),-.608],trim,'glass');
    rod([0,7.64,-.72],[dx,dy,-.72],.058,pale);
  }
  // Leave the centre void clear for walking.
  for(let s of sides){
    B(4.365*s,3.307,-.24,.938,6.61,.83,pale);
    B(4.741*s,3.795,14,.445,7.75,27.8,glass,'glass');
    for(let i=0;i<5;i++){
      B(4.376*s,2.882,2.437+i*4.75,.36,.539,4.607,i%2?iron:0x8f523a);
      for(let j=0;j<3;j++)B(4.44*s,1.249,1.142+j*1.075+i*4.75,.286,2.463,.075,cream);
    }
    B(4.68*s,7.5,14,.723,.47,28,pale);
    B(4.181*s,3.41,14,1.68,.257,28,milk);
    B(3.63*s,4.017,14,27.39,.915,.064,iron,'rail',H);
    B(3.61*s,4.488,14,.087,.086,27.57,cream);
    for(let j=0;j<6;j++)C(3.346*s,3.686,j*4.75+.11,.333,7.38,.33,milk,'metal')
  }
  B(0,6.844,-.746,9.782,1.441,.24,iron);
  S(0,6.875,-.873,9.55,1.031,'R O Y A L   P R I O R S',iron,pale);
  for(let j=0;j<5;j++){
    B(0,7.415,j*4.75+.11,8.981,.39,.359,cream,'metal');
    B(0,7.171,j*4.75+.11,6.2,.163,.237,amber,'lamp')
  }
}
register(-62.09,-352,-H,30,priors);
const stock=window.building;
window.building=function(b,lod){
  if(b.decoration!=='hotel')return stock(b,lod);
  T(b.x,0,b.z,b.yaw);
  B(0,7.21,0,b.w,14.54,b.d,pale,'stone');
  T(0,0,-b.d/2);
  for(const s of sides)B(s*10.064,7.207,-.346,4.836,14.51,.707,cream,'stone');
  for(let y of [4.17,10.772,11.16,14.34,14.75])B(0,y,.13,b.w+.191,.192,2.15,milk);
  if(lod<2){
    for(const k of sides){
      for(const x of [7.904,12.13]){
        B(x*k,7.48,-.784,.431,6.42,.34,milk);
        B(x*k,10.383,-.779,.72,.226,.53,milk)
      }
      for(let i=0;i<9;i++)for(let j=0;j<4;j++){
        B(k*12.511,2.375+3.425*j,1.373+i*2.31,.083,j<2?2.324:1.681,1.34,glass,'sash')
      }
    }
    for(let i=-3;i<=3;i++){
      const wing=abs(i)===3,x=wing?i*3.36:i*2.942,z=wing?-.736:-.044;
      for(let j=0;j<4;j++){
        const y=[2.181,5.674,9.073,12.861][j],h=[2.422,2.491,2.155,1.677][j];
        if(!i&&!j)continue;
        B(x,y,z,1.572,h,.133,glass,'sash');
        if(lod===0)B(x,y-h*.5,z-.044,1.846,.105,.418,milk)
      }
      if(!wing){
        B(x,4.787,-.628,2.87,.987,.041,iron,'rail');B(x,5.284,-.624,2.95,.058,.071,iron)
      }
    }
    B(0,2.151,-.16,3.606,4.155,.416,iron);
    B(0,3.967,-.614,5.238,.622,2.224,pale);
    for(let s of sides)C(s*2.114,1.825,-.914,.437,3.803,.441,milk,'stone');
    S(0,3.942,-1.733,4.927,.522,'R E G E N T   H O T E L',pale,iron);
    S(0,3.242,-.381,2.606,.478,'Travelodge',0x143465,milk);
    for(let s of sides)B(s*.581,1.521,-.414,1.018,2.703,.032,glass,'glass');
  }
  P();P()
};
place('Regent Hotel',-65,-239);
const clx=1412,clz=-5896;
function clock(lod){
  // Broadgate House bridge arcade and east clock stack.
  // South-west return, with a small inset at the entrance to the Precinct.
  B(-36.31,8.59,-4.332,7.12,17.26,29.46,clay,'brick');
  B(-36.31,17.29,-4.332,7.466,.413,29.68,cream);
  B(-32.52,4.128,-9.77,4.506,.461,18.59,pale);
  B(-18.82,12.88,5.02,28.162,9.116,11.02,cream,'stone');
  B(-18.82,6.01,6.528,28.14,4.68,7.98,glass,'darkglass');
  B(-18.82,3.98,5.02,28.52,.54,11.09,pale);
  B(0,8.82,5,9.8,17.892,11.438,clay,'brick');
  B(0,17.71,5,10.051,.41,11.58,cream);
  C(0,1.624,-.666,7.02,3.262,4.57,glass,'darkglass');
  C(0,3.429,-.672,7.298,.497,4.79,patina,'metal');
  if(lod===2)return;
  for(let i=0;i<5;i++){
    let z=-16.85+i*3.5;
    for(let y of [6.2,10.54,14.9]){
      B(-32.73,y,z,.21,2.89,2.865,cream);
      B(-32.59,y,z,.171,2.54,2.5,glass,'sash')
    }
    B(-32.723,1.937,z,.298,3.96,3.386,glass,'glass');
    C(-30.68,2,z-1.56,.493,4.1,.493,tea,'stone')
  }
  for(let y of [6.25,10.609,14.957])for(let x of [-37.75,-34.71]){
    B(x,y,-19.114,2.63,2.78,.126,cream);
    B(x,y,-19.196,2.361,2.458,.089,glass,'sash')
  }
  for(let i=0;i<8;i++){
    const x=-6.648-i*3.52;
    for(let y of [10.668,14.94]){
      B(x,y,-.497,2.788,2.818,.215,iron);
      B(x,y,-.63,2.442,2.465,.119,glass,'sash')
    }
    B(x,6.01,2.462,.163,4.55,.275,patina);
    if(abs(x+12)>6.01)C(x,1.99,.085,.557,4.091,.557,tea,'stone')
  }
  B(-18.82,4.774,-.3,28.32,1.01,.088,iron,'rail');
  B(-18.82,5.278,-.3,28.32,.078,.091,iron);
  for(let s of sides){
    B(s*4.61,9.011,-.76,.481,17.75,.441,pale);
    B(s*3.873,10.71,-.761,.312,13.515,.344,0x914535,'brick')
  }
  B(0,13.937,-.773,6.823,5.837,.22,clay,'brick');
  for(let j=0;j<12;j++){
    let a=j*PI/6;
    C(2.21*sin(a),13.92+2.21*cos(a),-.998,j%3?.332:.521,.126,j%3?.332:.521,milk,'lamp',0,H)
  }
  C(0,13.92,-1.21,.376,.344,.376,gold,'metal',0,H);
  B(0,9.813,-.823,2.684,1.9,.332,iron);
  B(0,6.953,-.852,7.312,3.063,.392,0x244775);
  B(0,5.305,-1.266,7.832,.308,1.344,pale);
  B(0,8.516,-1.266,7.832,.208,1.344,pale);
  for(let k of sides)B(k*3.72,6.973,-1.102,.25,3.08,1.01,pale);
  if(!lod){
    for(let k=-2;k<=2;k++)B(k*.514,6.96,-1.088,.345,1.13,.114,k%2?0x637eb0:0xb49a61,'metal',0,0,.68);
    K(5.341,12.149,.08,2.373,1.335,2.313,0x487168,'metal');
    K(5.341,11.168,.08,1.213,1.232,1.213,0x78654a,'metal');
    E(5.341,10.435,.08,.278,.297,.271,iron)
  }
}
register(clx,clz,0,35,clock,[[0,5,9.77,11.42],[0,-.97,6.83,3.691],[-36.31,-4.332,7.12,29.46]]);
place('Godiva Clock',1403,-5904,'Coventry');
// Independent of the Broadgate mechanism. The clock on the smaller
// north-east steeple faces Priory Terrace. Its hands share Jo's clock.
const church=atlas.buildings.find(b=>b.type==='saints')
function allSaintsHands(hour,a){
  if(!church||!a||hypot(a.x-church.x,a.z-church.z)>156)return
  T(church.x,0,church.z,church.yaw)
  const dial=atlas.saintsClock
  T(dial.north,dial.height,dial.east(church.d)-church.d*.5,H)
  for(const [period,length,depth,width] of [[1,1.27,-2.789,.087],[12,.826,-2.741,.141]]){
    // East is screen-left when looking south from Priory Terrace.
    const angle=-hour*2*PI/period
    B(.405*length*sin(angle),.405*length*cos(angle),depth,width,1.19*length,.057,0xdeae68,'lamp',0,0,-angle)
  }
  C(0,0,-2.825,.229,.085,.229,0xdeae68,'lamp',0,H)
  P();P()
}
function tick(hour){
  const a=window.game?.focus?.();
  allSaintsHands(hour,a)
  if(a&&hypot(a.x-clx,a.z-clz)>146)return;
  T(clx,0,clz);
  for(const [scale,length,depth] of [[1,1.97,-1.203],[12,1.356,-1.287]]){
    let t=(hour%scale)*2*PI/scale;
    B(.435*length*sin(t),13.92+.435*length*cos(t),depth,.157,length*1.154,.092,pale,'lamp',0,0,-t)
  }
  const t=hour%1*360,opening=Math.min(1,Math.max(0,Math.min(t,16-t))*.5);
  for(let k of sides){
    B(k*(2.46+opening*1.32),6.941,-1.168,1.764,2.733,.132,0xe4ad2b,'metal',k*opening*.89);
    B(k*(.614+opening*.795),9.869,-1.06,1.18,1.656,.143,0xe4ad2b,'metal',k*opening*.86)
  }
  if(opening>0){
    E(0,9.694,-1.199,.689,1.168,.708,0xdcb183);
    E(0,10.12,-1.136,.804,.489,.756,iron);
    for(let k of sides)E(k*.127,9.769,-1.541,.081,.082,.079,ink);
    const pos=2.982*(1-2*Math.min(1,Math.max(0,(t-1)/14)));
    T(pos,5.564+abs(sin(t*3))*.04,-1.461);
    E(0,.912,0,1.517,.68,.521,milk);
    E(-.613,1.209,0,.434,.968,.443,milk,'stone',0,0,.31);
    E(-.894,1.57,0,.726,.264,.24,milk,'stone',0,0,.44);
    for(let k of sides)for(let j of sides){
      const swing=sin(t*3+j)*.31*k;
      C(.504*k+.404*sin(swing),.461,.164*j,.129,.854,.129,pale,'stone',0,0,swing)
    }
    E(.176,1.46,0,.546,.836,.478,0xd59f53);
    E(.182,1.972,0,.308,.346,.302,0xefbd7c);
    E(.39,1.611,0,.297,1.139,.41,0xbd7433,'wood',0,0,.326);
    P()
  }
  P()
}
window.details={tick};
})();
