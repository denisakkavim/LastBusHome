/* The Coventry shuttle, autumn 2018. The ride only commits a move on arrival.
   The street bus and traffic systems remain independent. */
;(() => {
'use strict';
const {PI,sin,cos,hypot,min,max,abs,atan2,floor}=Math, H=PI/2, both=[-1,1];
const {box:B,cyl:C,ball:E,sign:L,push:T,pop:P,shadow:D}=G;
const stone=0xd9cdb4,ivory=0xf9f1da,cream=0xeaddc1,granite=0x504d4a,ink=0x20272f,iron=0x33363b,
  brass=0xba914c,oak=0x73442c,teal=0x244d50,gold=0xf8b835,lit=0xffebba,glass=0x405b6b;
const names=['Royal Leamington Spa station','Kenilworth railway station','Coventry railway station'];
const stations=['Leamington Spa','Kenilworth','Coventry'];
const spa=atlas.buildings.find(b=>b.type==='station'),ken={x:-677,z:-2390,w:17,d:8,h:6,yaw:-H,
  type:'kenStation',name:names[1],seed:153};
atlas.buildings.push(ken);
atlas.pois.push({name:names[1],area:'Kenilworth',kind:'rail',x:ken.x,z:ken.z});

// Faces -Z, centre of clock at (0,0). The big hall clock follows game time.
function clock(x,y,z,r,hands,hour){
  T(x,y,z);
  if(!hands){
    C(0,0,.013,r*2.13,.14,r*2.13,ink,'metal',0,H);
    C(0,0,-.06,r*2,.06,r*2,brass,'metal',0,H);
    C(0,0,-.09,r*1.91,.022,r*1.91,ivory,'lamp',0,H);
    for(let j=0;j<12;j++){
      T(0,0,0,0,0,-j*PI/6);
      B(0,.785*r,-.11,r*(j%3?.058:.096),.21*r,.016,ink);P()
    }
  }
  if(hour!=null){
    for(let j of [0,1]){
      T(0,0,0,0,0,hour*(j?PI*2:PI/6));
      B(0,(j?.32:.21)*r,-.134,r*(j?.04:.078),r*(j?.9:.64),.024,ink);P()
    }
    C(0,0,-.15,r*.152,.035,r*.152,brass,'metal',0,H)
  }
  P()
}
function glazed(x,z,w,h,trim,site='darkglass'){
  const pane=site==='booking'?G.foyer:B;
  T(x,0,z);
  B(0,h*.5,0,w,h,.12,trim,'metal');
  for(let k of both){
    pane(k*w*.25,h*.525,-.064,w/2-.134,h*.83,.055,glass,site);
    B(k*w*.25,.87,-.097,w/2,.1,.04,trim,'metal');
    B(k*.15,1.26,-.125,.05,.46,.07,brass,'metal')
  }
  P()
}
function poster(x,z,yaw,title,c){
  T(x,1.73,z,yaw);
  B(0,0,0,1.06,1.43,.095,iron,'metal');B(0,0,-.062,.976,1.353,.038,cream);
  B(0,.12,-.086,.895,.936,.022,c);
  C(.13,.26,-.102,.4,.01,.4,gold,'plain',0,H);
  for(let j=0;j<6;j++)B(-.33+.135*j,-.18,-.12,.132,.33+.196*sin(j*5),.03,teal);
  L(0,-.49,-.093,.88,.193,title,cream,ink);P()
}
function spaFront(lod){
  B(0,-.109,-4.42,66,.183,9.841,0x777671,'road');
  B(0,-.079,-1.791,55,.174,4.51,0xac9e8d,'paving');
  // Left office range, entrance and single-storey subway range.
  for(const [u,w,h,d] of [[-21.3,23.4,7.73,1.01],[0,19.2,10.77,0],[21.3,23.4,4.63,1.02]]){
    B(u,h/2,(spa.d+d)*.5,w,h,spa.d-d,stone,'stone');
    B(u,h-.12,d,w+.22,.26,.49,cream);
    if(lod>1)continue;
    B(u,.384,d-.034,w,.764,.21,granite,'stone');
    B(u,3.93,d-.06,w,.188,.31,cream);
    B(u,h-.44,d-.01,w,.116,.32,ivory);
    for(let j=1;j<=7;j++)B(u,.764+.39*j,d-.028,w,.023,.065,0xa49c87)
  }
  if(lod>1)return;
  function sash(x,y,w,h,z){
    B(x,y,z,w+.275,h+.275,.23,cream);
    B(x,y,z-.127,w,h,.118,glass,'glass');
    B(x,y-h*.5-.084,z-.098,w+.385,.13,.35,ivory);
    if(lod)return;
    for(let k of both)B(x+k*w/6,y,z-.204,.044,h,.035,ivory);
    for(let j=1;j<5;j++)B(x,y-h*.5+j*h/5,z-.204,w,j===3?.073:.037,.037,ivory)
  }
  for(let j=-4;j<=4;j++){
    if(abs(j)>1)sash(j*2.03,2.11,1.26,2.29,0);
    sash(j*2.03,5.81,1.23,1.84,0);
    if(j)sash(j*2.03,8.68,1.23,1.84,0)
  }
  for(let j=0;j<14;j++)for(let y of [2.16,5.89])if(y<5||j%3===0)sash(-10.56-j*1.65,y,1.04,1.92,1);
  for(let j=0;j<3;j++){
    const x=14.37+j*3.61;
    B(x,1.54,.92,3.54,3.07,.46,granite,'stone');B(x,1.49,.654,3.01,2.96,.1,ink,'darkglass')
  }
  B(0,1.76,-.16,6.07,3.52,.46,granite,'stone');
  glazed(0,-.44,3.28,2.84,iron,'booking');
  for(let k of both){
    G.foyer(k*2.12,1.66,-.442,.79,2.24,.09,glass,'booking');
    L(k*5.95,4.16,-.36,5.48,.618,'LEAMINGTON SPA',ink,ivory)
  }
  L(0,3.14,-.409,3.17,.427,'E N T R A N C E',granite,ivory);
  B(0,3.622,-1.47,19.62,.12,3.07,glass,'glass');
  B(0,3.577,-3,19.75,.187,.12,iron,'metal');
  clock(0,8.68,-.08,.871,false);
  if(lod)return;
  for(let j=-5;j<=5;j++){
    B(j*1.92,3.55,-1.48,.064,.15,3.12,iron,'metal');
    if(abs(j)===5||abs(j)===2)C(j*1.92,1.8,-2.74,.112,3.48,.112,iron,'metal')
  }
  poster(-12.19,.5,0,'London',0x977571);poster(24.91,.882,0,'Chiltern',0x77899a)
}
// Keep the face in the static facade, only move the two hands.
atlas.spaClock=S=>{
  const eye=S.view||S.focus();
  if(abs(eye.z-spa.z)>86||abs(eye.x-spa.x)>86)return;
  T(spa.x,0,spa.z,spa.yaw);
  clock(0,8.68,-spa.d/2-.08,.871,true,S.hour);
  P()
};
const original=window.building;
window.building=(b,lod)=>{
  if(b!==spa&&b!==ken)return original(b,lod);
  T(b.x,0,b.z,b.yaw);T(0,0,-b.d/2);
  if(b===spa)spaFront(lod);else kenFront(lod);
  P();P()
};

// New station built around two pieces of the original one.
const newBrick=0x9d4f36;
function fan(x,z){
  T(x,2.23,z);
  for(let j=0;j<15;j++){
    const a=PI*(j-7)/15;
    T(0,0,0,0,0,a);
    B(0,1.61,0,.336,.3,.224,j%2?0xa96043:0xbb6547,'brick');
    B(0,1.415,-.06,.305,.128,.12,iron);
    B(0,.676,-.14,.039,1.38,.071,ink);
    B(0,.882,-.05,.202,.474,.045,[0xaf462c,0xd4a258,0x418879,0x9bad96][j%4],'lamp');
    P()
  }
  B(0,.03,-.124,2.95,.108,.13,ink);
  E(0,.12,-.164,.65,.65,.16,gold,'lamp');P()
}
function kenFront(lod){
  B(0,-.091,-9.469,42,.147,20.174,0x716f6a,'road');
  B(0,-.065,-1.871,22,.154,5.322,0xb4afa2,'paving');
  for(let k of both){
    B(k*13.722,.674,5.824,12.148,1.976,5.364,0x646632,'leaf');
    B(k*7.202,1.732,10.413,37.612,3.574,5.765,0x657136,'leaf');
    B(k*9.119,2.31,-2.19,.105,4.654,.104,iron,'metal');
    B(k*9.119,4.624,-2.499,.332,.126,.782,ivory,'lamp');
    if(!lod)for(let j=0;j<6;j++)B(k*(5.42+j*2.59),-.008,-13.99,.102,.014,4.91,ivory)
  }
  B(0,2.14,4,17,4.28,8,newBrick,'brick');
  G.roof(0,5.19,4,17.5,1.91,8.51,0x444751,'slate');
  B(0,4.153,0,17.49,.2,.48,cream);
  if(lod>1)return;
  for(let j of [-1,0,1]){
    const x=j*5.31;
    C(x,2.26,-.021,2.951,.163,2.954,glass,'glass',0,H);
    glazed(x,-.066,2.96,2.33,ink);if(!lod)fan(x,-.155)
  }
  L(0,3.89,-.334,5.3,.525,'KENILWORTH STATION',ink,ivory);
  for(let k of both){
    C(k*7.942,2.12,-.143,.123,4.225,.123,ink,'metal');
    if(!lod)poster(k*2.609,-.124,0,'West Midlands',0xee6c39)
  }
}
function tile(x,z,w,yaw){
  T(x,0,z,yaw);
  B(0,2.44,.09,w,4.88,.177,0xe1cba6,'stone');
  B(0,.466,.039,w,.935,.19,granite,'stone');
  for(let j=0;j<=15;j++)B(0,.94+j*.238,-.012,w,.01,.02,0xb5a38b);
  for(let j=1;j<w/.471;j++)B(j*.47-w*.5,2.72,-.012,.013,3.57,.02,0xb5a38b);
  for(let y of [.929,3.54,3.62,4.41])B(0,y,-.036,w,.057,.071,teal,'metal');
  B(0,4.56,-.06,w,.13,.14,oak,'wood');P()
}
function wickets(){
  // Three lacquered oak frames and a brass talking hole on the left.
  T(6.28,0,4.3,-H);
  B(0,1.61,.89,6.83,3.22,1.722,oak,'wood');
  for(let j=-1;j<=1;j++){
    const x=j*2.2;
    B(x,1.91,0,2.078,1.55,.117,glass,'darkglass');
    B(x,.523,0,1.933,.78,.135,0xa56a44,'wood');
    B(x,.523,-.08,1.823,.684,.09,oak,'wood');
    B(x,2.978,0,1.892,.393,.119,teal);
    L(x,2.98,-.061,1.611,.273,j?'Tickets':'Collection',teal,ivory);
    B(x,1.076,-.152,2.207,.126,.586,granite,'stone');
    B(x,1.164,-.057,.586,.119,.25,iron,'metal');
    C(x,1.683,-.078,.228,.054,.228,brass,'metal',0,H);
    for(let i=-2;i<=2;i++)B(x,1.68+.026*i,-.111,.152,.009,.018,ink);
    for(let k of both)B(x+k*.786,1.9,-.089,.048,1.62,.071,brass,'metal');
    if(j)B(x+.635,1.215,-.222,.26,.149,.254,ink,'metal',0,.32)
  }
  P()
}
function chandelier(x,z){
  C(x,4.392,z,.046,1.343,.046,oak,'metal');
  for(let [y,w,h,c] of [[3.8,.89,.093,teal],[3.693,.848,.158,lit],[3.579,.674,.106,lit],[3.489,.454,.095,lit],[3.43,.196,.058,brass]])C(x,y,z,w,h,w,c,c===lit?'lit':'metal')
}
function bench(x,y,z){
  T(x,y,z);
  for(let k of both){
    B(k*1.034,.226,0,.122,.46,.51,iron,'metal');
    B(k*1.034,.643,-.227,.064,.832,.061,iron,'metal',0,-.11);
    B(k*1.034,.677,0,.078,.067,.533,iron,'metal')
  }
  for(let j=0;j<4;j++){
    B(0,.47,.202-.118*j,2.489,.076,.097,oak,'wood');
    B(0,.61+.12*j,-.228-.0132*j,2.489,.092,.058,oak,'wood',0,-.11)
  }
  D(0,.012,.04,3.35,1.52);P()
}
function traveller(x,y,z,yaw,seed,bag=false){
  cast.person({x,y,z,yaw,speed:0,phase:0,seed},1);
  D(x,y+.01,z,.745,.623);
  if(!bag)return;
  T(x,y,z,yaw);
  B(.436,.347,.032,.438,.521,.263,0x803b3a,'cloth');
  for(let k of both){
    B(.436+k*.096,.743,.137,.024,.428,.031,iron,'metal');
    E(.436+k*.15,.063,.073,.096,.096,.086,ink)
  }
  B(.436,.939,.137,.232,.04,.04,ink);P()
}
const stair=z=>.12+min(3.36,max(0,.48*(z-9)));
function stairs(){
  for(let j=0;j<21;j++){
    const y=(j+1)*.16;
    B(0,.12+y*.5,9+(j+.5)/3,4.724,y,.3334,0x9f9788,'stone');
    B(0,.117+y,9.048+j/3,4.724,.024,.098,ivory)
  }
  B(0,1.724,16.87,4.731,3.512,1.74,0xac9c88,'stone');
  for(let k of both){
    const x=k*2.22;
    B(k*5.42,1.74,13.056,6.147,3.48,8.88,0xae8162,'brick');
    B(k*2.414,2.012,12.528,.132,.54,8.495,cream,'stone',0,-.44752);
    for(let j=0;j<45;j++){
      const z=8.65+j*.21,y=stair(z);
      if(j%4===0){
        for(let i=0;i<7;i++)B(x,y+.138+i*.121,z+.043*sin(i*1.31),.038,.136,.036,iron,'metal',0,.42*cos(i*1.31))
      }else B(x,y+.496,z,.044,.909,.043,iron,'metal')
    }
    for(let [z,d,pitch] of [[8.544,1.015,0],[12.5,7.788,-.44752],[16.859,1.78,0]]){
      B(x,stair(z)+1.018,z,.122,.099,d,oak,'wood',0,pitch);
      B(x,stair(z)+.174,z,.047,.046,d,iron,'metal',0,pitch)
    }
    for(let z of [8.45,17.515]){
      B(x,stair(z)+.572,z,.099,1.101,.099,iron,'metal');
      E(x,stair(z)+1.122,z,.17,.159,.172,brass,'metal');
      for(let j=0;j<12;j++){
        const a=PI*j/6;
        B(x,stair(z)+.673+.239*cos(a),z+.24*sin(a),.057,.041,.135,iron,'metal',0,a)
      }
    }
  }
}
function bookingHall(lod,unoccupied=false){
  B(0,.022,4.52,17,.196,9.04,0xc8bca8,'stone');
  for(let k of both){
    for(let d of [1.945,2.082,5.47])B(k*d,.122,4.51,.051,.008,8.97,granite);
    tile(k*8.5,4,8,-k*H);tile(k*4.911,0,7.23,PI);tile(k*5.447,8,6.112,0);
    B(k*2.433,2.618,8,.32,5.234,.581,cream,'stone');
    B(k*2.433,.51,8,.385,1.032,.621,granite,'stone');
    for(let j=0;j<4;j++)B(k*2.406,4.939-j*.107,8,.54+j*.275,.11,.664,stone);
    for(let j=0;j<6;j++){
      const z=j*1.33+.67;
      B(k*3.68,.123,z,.414,.006,.415,0x9a8164,'stone',PI/4)
    }
    for(let z of [1.93,5.81])chandelier(k*3.373,z);
    bench(k*4.244,.12,.577)
  }
  B(0,1.591,.028,2.59,3.18,.164,glass,'glass');
  T(0,0,.083,PI);glazed(0,0,2.553,2.956,teal);P();
  B(0,4.177,.012,2.645,2.177,.28,stone,'stone');
  L(0,2.652,.228,2.023,.47,'EXIT   ·   Taxis',0x166249,ivory,PI);
  B(0,5.16,4.214,17.45,.294,8.59,0xefe4d0);
  for(let k of both)B(k*5.397,4.954,4.031,.11,.178,8.19,stone);
  B(0,4.161,8.13,4.97,2.358,.538,cream,'stone');
  B(0,2.953,8.07,5.064,.155,.712,teal);
  L(0,3.244,7.849,3.691,.387,'↑  Platforms   1 – 4',ink,ivory);
  clock(0,4.167,7.75,.602,false);
  wickets();
  for(let j=0;j<4;j++)poster(-8.34,1.3+1.77*j,H,['Oxford','Bicester','London','Warwick'][j],[0x986d51,0x907367,0x517982,0x786784][j]);
  T(-8.173,1.439,3.538,H);
  B(0,0,0,.612,.714,.038,ivory);
  L(0,.206,-.021,.545,.114,'8 minutes?',ivory,ink);
  for(let j=0;j<5;j++)B(-.015,.089-j*.047,-.023,.474-j*.027,.012,.016,granite);
  for(let j=0;j<7;j++)if(j!==5)B(.259-.086*j,-.328,-.038,.074,.163,.017,cream,'plain',0,-.17);
  P();
  B(-5.31,2.218,7.832,4.203,1.325,.234,ink);
  for(let j=0;j<4;j++)L(-5.31,2.611-.278*j,7.706,3.98,.224,
    ['DEPARTURES     Platform','Coventry via Kenilworth     4','Birmingham Moor St      3','London Marylebone      2'][j],ink,j?gold:cream);
  if(!unoccupied){
    traveller(5.307,.12,4.248,H,1304,true);traveller(-3.448,.12,6.28,PI,129)
  }
  stairs();
  platform(0,3.48,24)
}

// A short accessible slice of the platform. Track and scenery extend
// well beyond the playable rectangle, which ends at the white line.
function planter(x,z){
  B(x,.288,z,1.92,.53,.547,oak,'wood');B(x,.53,z,1.99,.091,.618,teal);
  for(let j=0;j<9;j++){
    E(x-.834+j*.214,.695,z,.435,.212+.113*cos(j*4),.504,0x60642b,'leaf');
    E(x-.786+j*.201,.831+.097*sin(j),z+.105*sin(4*j),.18,.17,.175,j%3?0xbc5039:gold,'leaf')
  }
}
function platform(stop,y,end){
  T(0,y,end);
  const n=stop?1:4,rng=G.rand(918);
  B(0,-.611,-3.084,146,1.221,6.47,0x807b75,'road');
  B(0,-.069,-.017,146,.151,.37,ivory,'stone');
  B(0,.009,-1.08,146,.009,.124,gold);
  for(let j=-26;j<=26;j++)B(j*.593,.019,-.422,.521,.033,.283,stone,'paving');
  B(0,-1.622,1.914,167,1.089,4.17,0x534d49,'stone');
  for(let j=-57;j<=57;j++)B(j*.692,-1.036,1.99,.196,.125,2.812,oak,'wood');
  for(let k of both)B(0,-.908,1.99+k*.743,162,.19,.103,0xa5a599,'metal');
  for(let j=-8;j<=8;j++){
    const x=j*6.24;
    B(x,-.12,5.92,6.243,2.46,3.306,0x5c6c38,'leaf');
    B(x,1.216,5,.122,3.15,.123,ink,'metal');
    for(let k=0;k<3;k++)B(x,1.089+.502*k,5,6.25,.061,.091,iron,'metal');
    const h=6+rng()*7;
    worldArt.tree(x,10+rng()*2,h,811+j*238,abs(j)<3?0:1);
    const ht=5.624+1.463*sin(j*1.3);
    B(x,ht/2-1,28,6.245,ht+2,11,j%2?0xb17b61:0xb4a48f,'brick');
    G.roof(x,ht+1.379,28,6.24,2.76,11.233,0x444c53,'slate');
    B(x+2.241,ht+2.115,28,.894,2.779,1.118,0x9f6744,'brick');
    for(let k of both){
      B(x+k*1.469,ht-1.398,22.492,1.423,1.719,.235,glass,'sash');
      C(x+2.241,ht+3.44,28+k*.291,.31,.7,.31,0x99543b)
    }
  }
  B(0,-6,20,240,2,145,0x626338,'grass');
  for(let k of both){
    B(k*30,1.425,-6.119,41,2.864,.277,0x9d694d,'brick');
    for(let j=0;j<4;j++){
      const x=k*(8.225+j*7.059);
      C(x,2.058,-5.35,.111,4.12,.114,teal,'metal');
      B(x,4.08,-4.721,.254,.123,1.406,iron,'metal');
      B(x,4.007,-4.141,.216,.046,.435,ivory,'lamp')
    }
    B(k*6.082,1.886,-6.165,7.451,3.771,.303,stop?newBrick:0xbc8556,'brick');
    B(k*6.082,.214,-5.991,7.451,.43,.119,granite,'stone');
    T(k*5.124,0,-5.976,PI);
    L(0,2.856,-.031,4.91,.624,stations[stop],ivory,ink);
    for(let j=0;j<2;j++)glazed((j-.5)*1.571,-.047,1.512,2.295,teal);
    P();
    bench(k*5.185,0,-5.119);
    planter(k*7.417,-.765);
    if(!stop){
      for(let j of [0,1,2]){
        const x=k*(3.217+j*7.55);
        for(let z of [-1.847,-5.49]){
          C(x,1.808,z,.143,3.618,.143,teal,'metal');
          for(let [h,w] of [[.222,.295],[.429,.223],[3.319,.224],[3.491,.292]])C(x,h,z,w,.214,w,teal,'metal');
          B(x,3.239,z+(z< -3?.4:-.4),.103,.109,1.23,teal,'metal',0,z< -3?-.753:.753)
        }
        B(x,3.614,-3.315,.127,.228,7.669,teal,'metal');
        B(x+2.91,3.587,-3.221,2.117,.088,.202,lit,'lit')
      }
    }
  }
  if(!stop){
    B(0,3.864,-3.355,42,.276,7.688,0xe2d9be);
    for(let k of both)B(0,3.752,-3.355+k*3.817,42,.262,.124,teal,'metal');
    B(0,3.11,-6.298,4.84,1.118,.261,cream);
    L(0,2.992,-6.142,2.45,.464,'Way out   ↓',ink,gold,PI)
  }else{
    // A footbridge for the public and a second for station access.
    for(let x of [-16,-10]){
      B(x,4.945,2.754,2.467,.452,16.537,teal,'metal');
      for(let k of both){
        B(x+k*1.183,5.637,2.754,.163,1.158,16.537,teal,'metal');
        B(x+k*1.183,6.219,2.754,.173,.11,16.537,x===-10?gold:teal,'metal')
      }
      for(let z of [-3.11,7.8])B(x,2.559,z,.82,5.117,1.68,teal,'metal')
    }
    B(-12.845,3.657,-3.167,3.11,7.32,3.71,newBrick,'brick');
    B(0,3.775,-5.117,18,.161,2.746,iron,'metal');
    B(0,2.852,-6.079,4.956,1.807,.133,newBrick,'brick');
    L(0,2.466,-5.998,2.561,.39,'Way out  →',ink,gold,PI)
  }
  for(let k of both){
    const x=k*(stop?2.831:3.217);
    B(x,2.819,-1.91,.814,.754,.184,iron,'metal');
    if(stop)C(x,1.512,-1.91,.093,3.024,.093,iron,'metal');
    L(x,2.81,-2.009,.661,.671,String(n),ink,ivory)
  }
  traveller(-3.693,0,-2.728,PI,503,true);traveller(2.706,0,-3.812,2.723,1032);
  P()
}
function kenHall(){
  B(0,.024,4,17,.192,8.032,0xb9aea0,'paving');
  B(0,3.835,4,17,.24,8.93,cream);
  for(let k of both){
    B(k*8.48,1.84,4,.159,3.8,8,newBrick,'brick');
    for(let z of [0,7.882]){
      B(k*5.264,1.899,z,6.471,3.792,.218,newBrick,'brick');
      T(k*5.264,0,z,z?0:PI);glazed(0,-.142,3,2.35,ink);fan(0,-.245);P()
    }
    bench(k*5.246,.12,7.058);
    B(k*2.187,3.667,4,.347,.102,4.051,lit,'lit');
    if(k===1)poster(8.282,3.399,-H,'Kenilworth',teal);
    else{
      T(-8.261,1.727,2.683,H);
      B(0,0,0,2.407,.962,.16,oak,'wood');
      for(let j=-5;j<=5;j++){
        B(.212*j,0,-.104,.203,.852,.045,0x71999b,'lamp');
        B(.212*j,.328,-.145,.196,.143,.043,j%2?0xbe874a:0x933d2c,'lamp');
        B(.212*j,-.328,-.145,.196,.143,.043,j%2?0xbe874a:0x933d2c,'lamp')
      }
      L(0,0,-.179,2.241,.361,'K E N I L W O R T H',0xd6c38d,ink);P()
    }
  }
  T(0,0,.063,PI);glazed(0,-.159,4.24,3.856,ink);
  L(0,2.876,-.259,2.61,.451,'EXIT   ·   Taxis',0x166249,ivory);P();
  B(0,3.173,8,4.137,1.174,.358,newBrick,'brick');
  L(0,3.018,7.77,3.867,.423,'↑  Platform  1',ink,ivory);
  B(6.936,1.095,4.962,3.127,2.216,1.502,teal,'metal');
  L(6.921,1.846,4.138,2.522,.398,'Tickets',teal,ivory);
  B(6.733,1.277,4.108,1.167,.643,.251,ink,'darkglass');
  B(7.66,1.124,4.099,.392,.266,.253,gold);
  platform(1,.12,14)
}

// 23 m single-car diesel. Kinematic approach, dwell with sliding doors,
// departure. The platform clock runs independently of the ride cutaway.
let lastTrain=0;
function shuttle(t,stop){
  const q=(t+3)%32,dx=q<7?-.775*(7-q)**2:q<22?0:(q-22)**2*.734;
  const open=max(0,min(1,(q-7.42)*1.24,(21.375-q)*1.24));
  const S=window.game;
  if(S?.room&&lastTrain<6.3&&q>=6.3&&q<6.5)S.audio?.pulse(1380,1,1.48,.121,'noise');
  if(S?.room&&lastTrain<19.701&&q>=19.701&&q<20.1)
    for(let j=0;j<4;j++)S.audio?.pulse(1488,1488,.127,.049,'sine',j*.184);
  lastTrain=q;
  T(dx,stop?-.736:2.624,stop?15.99:25.99);
  const green=0x76ad3d,black=0x1b2127,pearl=0xd5d6cf;
  if(stop===2)coventryRail.diesel();
  else {
    B(0,1.049,0,22.848,1.155,2.742,pearl,'lacquer');
    B(0,2.213,0,22.789,1.195,2.844,black,'metal');
    B(0,.937,-1.396,22.806,.229,.074,green,'lacquer');
    B(0,1.142,-1.399,22.813,.137,.073,0x2b6645,'lacquer');
  }
  B(0,3.09,0,22.702,.582,2.782,pearl,'lacquer');
  B(0,3.411,0,22.727,.081,2.751,0xe27b34);
  B(0,3.612,0,22.728,.36,2.479,0x62686a,'metal');
  B(0,.427,0,12.213,.507,2.011,iron,'metal');
  for(let j=-4;j<=4;j++){
    const x=j*1.803;
    B(x,2.217,-1.449,1.657,.994,.064,0x74868d,'glass');
    B(x,2.487,-1.495,1.64,.063,.041,ink,'metal');
    for(let k of both){
      B(x+k*.504,1.855,-1.489,.315,.241,.023,0x354857,'cloth');
      if((2*j+k)%4===-1||j===3){
        if(stop===2){coventryRail.reader(x+k*.445,k,j,dx);continue}
        E(x+k*.412,1.986,-1.492,.338,.326,.03,j===3?0x6d4741:0x41505e,'cloth');
        E(x+k*.445,2.183,-1.494,.186,.24,.049,0x856350);
        E(x+k*.46,2.277,-1.5,.211,.142,.041,0x423730)
      }
    }
    B(x,3.791,0,.948,.142,.782,0x52575b,'metal');
    B(x,2.741,-1.484,1.627,.04,.028,lit,'lamp')
  }
  for(let k of both){
    B(k*8.201,.398,0,3.11,.493,2.189,black,'metal');
    for(let j of both){
      C(k*8.201+j,.362,0,.776,2.166,.776,iron,'metal',0,H);
      C(k*8.201+j,.367,-1.128,.34,.243,.34,0x605952,'metal',0,H)
    }
    B(k*10.609,2.227,-1.455,.872,1.02,.057,glass,'darkglass');
    if(stop!==2){
      B(k*9.415,1.898,-1.447,1.412,2.241,.097,ink,'metal');
      B(k*9.415,1.841,-1.504,1.255,2.059,.036,0xad986a,'lamp');
    }
    for(let j of both){
      const u=k*9.415+j*(.328+open*.679);
      B(u,1.892,-1.548,.633,2.128,.064,green,'lacquer');
      B(u,2.156,-1.582,.47,1.059,.043,black,'metal');
      B(u,2.156,-1.609,.374,.96,.022,glass,'glass')
    }
    B(k*9.415,.786,-1.53,1.391,.087,.271,gold);
    B(k*11.352,1.876,0,.318,2.816,2.657,gold,'lacquer');
    T(k*11.352,0,0,k*H);
    B(0,2.363,-.17,2.619,1.114,.149,black);
    for(let j of both){
      B(j*.882,2.359,-.256,.757,.885,.057,glass,'darkglass');
      B(j*.951,1.273,-.224,.579,.343,.158,black);
      E(j*.971,1.273,-.314,.222,.221,.104,k===1?lit:0xf32911,'lit')
    }
    B(0,1.801,-.362,.966,2.597,.294,iron,'metal');
    B(0,1.801,-.523,.763,2.321,.058,black);
    B(0,2.101,-.557,.608,1.639,.08,glass,'darkglass');
    L(.88,2.993,-.221,.947,.186,'153 365',gold,ink);
    B(.87,2.271,-.302,.028,.711,.028,ink,'metal',0,0,.651);
    B(0,.426,-.491,.411,.23,.42,ink,'metal');P()
  }
  L(5.223,1.372,-1.398,1.913,.202,'West Midlands Railway',pearl,ink);
  L(-10.55,1.377,-1.398,.795,.179,'153 365',pearl,ink);
  P()
}

// A small optional story on the new service. Travel by another mode,
// cancellation and a blocked arrival all leave Clive at Kenilworth.
const jobStage=()=>window.game?.jobs?.clive||0;
function nextStage(value,line){
  game.jobs.clive=value;
  game.say(line,5);
  game.save?.()
}
const favour='Eight minutes';
const jobHint=['A torn-off notice in the fare case at Leamington Spa.',
  'Find Clive at the old glass inside Kenilworth station.',
  'Catch the local from Kenilworth to Coventry with Clive.',
  'Clive is on the bridge inside Coventry station.',
  'Clive’s daughter sends you a photo of an empty seat. “He’s gone to Leam again. On his own.”',
  'A text from Clive. “Made the 11 by the skin of my teeth. Bus won by two minutes. Rematch?”'];
const notice={x:-6.801,z:3.634,title:'The fare case',get text(){
  if(jobStage())return jobHint[jobStage()];
  return 'A notice in among the fares. “Could someone from the uni spare eight minutes? My dad keeps buying tickets for the new train and coming home with both halves. I’ll get him as far as the old glass in Kenilworth station. Ask for Clive.”'
},get actions(){
  return jobStage()?[['Fold the slip away']]:[
    ['Tear off a slip',()=>nextStage(1,jobHint[1])],['Leave it for someone else']]
}};
const salvage={x:-5.318,z:2.19,title:'Salvage',get text(){
  if(jobStage()===1)return '“She’s put another one up, has she?” Clive folds a newspaper exactly in half. “Thirty-seven years I drove buses down that road. Now they reckon they can do it in eight minutes.” He shows you his watch. “You time ’em.”';
  if(jobStage()===2)return 'Clive has already started the stopwatch. “Time on the platform still counts if it’s raining.”';
  return 'Some of the glass in the new station is older than your grandad. One of the stained-glass panels turned up at a re-use centre in Leamington.'
},get actions(){
  if(jobStage()===1)return [['Take the stopwatch',()=>nextStage(2,jobHint[2])],['Come back later']];
  if(jobStage()===2)return [['Board for Coventry with Clive',()=>ride(1,2)],['Meet him on the platform']];
  return [['Look at the colours']]
}};
function answerClive(){
  const reply=value=>{
    nextStage(value,jobHint[value]);
    game.ui.card('souvenir',favour,'The return half','<p>'+(value===4?
      'You let the watch run all the way to the café. Clive buys two teas. “I’ve spent half my life giving people another minute to get to the stop. Never occurred to me anyone might do it for me.”':
      'He bets you a bag of chips the 11 can beat the train back. By the time you reach the bus stop he’s waved to two drivers and told three strangers which way to the cathedral.')+'</p>',[['Pocket the ticket']])
  };
  game.ui.card('souvenir',favour,'Eight minutes, give or take',
    '<p>“Do I look daft?” Clive has taken out the return half of his ticket. “It’s the first time I’ve been up here since we lost my wife. We always met under the clock.”</p><p>The watch is still running.</p>',
    [['There’s time for tea',()=>reply(4)],['Race you back on the bus',()=>reply(5)],['Give him a minute']])
}
function clive(x,y,z,yaw,close=false){
  if(close)cast.person({x,y,z,yaw,seed:61,role:'Clive',rest:1,social:true},0)
  else traveller(x,y,z,yaw,61);
  T(x,y,z,yaw);
  E(0,1.736,.007,.289,.115,.29,granite,'cloth');
  B(0,1.704,-.143,.228,.028,.119,granite,'cloth');
  P()
}
const remarks=['“Faster out of Kenilworth, I’ll give them that.”',
  '“See that gap? Could have got a double-decker through there.”',
  '“My wife used to meet me at Coventry. She’d be under the clock.”',
  '“I’ll wait on the bridge. You hang on to the watch.”'];
function tickets(from){
  return [...stations.flatMap((name,to)=>to===from?[]:[[name+'   ·   '+minutes(from,to)+' min',()=>ride(from,to)]]),['Stay here']]
}
const minutes=(a,b)=>abs([0,8,16][a]-[0,8,16][b]);
const landing=(x,z,title,text,from)=>({x,z,title,get text(){
  if(from===0&&jobStage()===0)return text+' There’s a small handwritten notice in the fare case downstairs.';
  if(jobStage()===1||jobStage()===2)return text+' '+jobHint[jobStage()];
  return text
},actions:tickets(from)});
function fences(end){
  const blocks=[];
  for(let k of both)blocks.push([k*7.417,end-.765,1.99,.618],[k*5.185,end-5.119,2.489,.633],
    [k*(end===14?2.831:3.217),end-1.884,.236,.236]);
  blocks.push([-3.693,end-2.728,.51,.43],[2.706,end-3.812,.51,.43]);
  return blocks
}
const origin=b=>({...rooms.worldPoint(b,0,-b.d/2-1.2),yaw:b.yaw});
rooms.add({name:names[0],...origin(spa),w:17,d:24,door:2.55,sound:'hall',aliases:['Leamington railway station','trains','LMS'],
  floor:(x,z)=>stair(z),draw:bookingHall,
  animate(t){clock(0,4.167,7.75,.602,true,window.game?.hour??15.35);shuttle(t,0)},
  blocks:[[7.248,4.3,2.672,6.852],[5.307,4.248,.578,.551],[-3.448,6.28,.473,.474],
    ...both.flatMap(k=>[[k*4.244,.577,2.49,.58],[k*5.4,12.817,6.516,9.877],[k*3.217,18.51,.223,.224]]),...fences(24)],
  lights:[[3.37,3.57,1.93,1.48],[-3.37,3.57,1.93,1.48],[3.37,3.57,5.81,1.73],[-3.37,3.57,5.81,1.73],
    [0,3.3,8.93,1.67],[0,5.43,13,1.28],[0,6.74,17.419,1.291],[4,6.8,21.201,1.778],[-4,6.8,21.201,1.77]],
  spots:[landing(4.838,3.544,'Tickets to Coventry','“If you’re only going as far as Kenilworth, it stops there now. Round to number four. You’ll think you’ve missed it. It’s that short.”',0),
    notice,
    landing(0,21.27,'Platform 4','One little diesel car and a trainful of people still looking down the platform for the rest of it. The next local calls at Kenilworth and Coventry.',0)]});
rooms.add({name:names[1],...origin(ken),w:17,d:14,door:2.5,sound:'hall',aliases:['train','KNW'],
  draw:kenHall,animate(t){shuttle(t,1);if(jobStage()===1||jobStage()===2)clive(-6.121,.12,2.078,H)},
  blocks:[[6.94,4.97,3.22,1.783],...both.flatMap(k=>[[k*5.26,7.877,6.72,.355],[k*5.246,7.058,2.49,.58]]),...fences(14)],
  lights:[[2,3.56,4,1.831],[-2,3.56,4,1.831],[-1.73,3.18,9,1.43],[2.237,3.21,9.315,1.43]],
  spots:[landing(5.68,3.54,'Ticket machine','The screen protector still has a bubble in one corner. Your ticket comes out warm.',1),
    salvage,
    landing(0,11.313,'Platform 1','One platform. Check the front of the train. Or ask the bloke with the lanyard. He’s answered this one before.',1)]});
const cov=rooms.all.find(a=>a.name===names[2]);
for(const spot of cov.spots)if(['Ticket collection','On the bridge','Platform 4'].includes(spot.title)){
  spot.text+=' The local to Leamington Spa now stops at Kenilworth.';
  spot.actions=tickets(2);
  if(spot.title==='On the bridge'){
    const original=spot.text;
    Object.defineProperties(spot,{
      text:{get(){return jobStage()===3?'Clive has stopped by the glass. He nods towards the big clock.':original}},
      actions:{get(){return jobStage()===3?[['Stop with Clive',answerClive],...tickets(2)]:tickets(2)}}
    })
  }
}

const animateCov=cov.animate;
cov.animate=t=>{
  animateCov(t);
  if(jobStage()===3)clive(1.993,cov.floor(1.993,17.347),17.347,-H,true)
  // Coventry's end of the same single-car service.
  T(0,0,65.59,PI);shuttle(t,2);P()
};

// Use the same three rail polylines as the landscape. Trim to the
// stations and interpolate the middle stop on the Kenilworth tangent.
const line=name=>atlas.roads.find(r=>r.name===name).points;
const branch=line('Leamington branch'),main=line('Leamington line'),city=line('Coventry line');
const near=(p,[x,z])=>hypot(x-p.x,z-p.z);
const nearest=(line,p)=>line.reduce((a,b)=>near(p,a)<near(p,b)?a:b);
const railStart=main.indexOf(nearest(main,spa)),junction=main.indexOf(nearest(main,{x:branch[0][0],z:branch[0][1]}));
const points=[...main.slice(junction+1,railStart+1).reverse(),...branch,nearest(city,cov)];
const way=[],stops=[0];let length=0;
for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[xx,zz]=points[i],l=hypot(xx-x,zz-z);
  if(z>=ken.z&&zz<ken.z)stops.push(length+l*(ken.z-z)/(zz-z));
  way.push({x,z,start:length,end:length+l,dx:(xx-x)/l,dz:(zz-z)/l});length+=l
}
stops.push(length);
function track(d){
  const s=way.find(o=>d<=o.end)||way.at(-1),q=d-s.start;
  return {x:s.x+s.dx*q,z:s.z+s.dz*q}
}
// The outdoor game looks along the roads. A side window sees behind
// them, so dress the reverse angles in short, deterministic strips.
// These batches are scenery for this travelling shot only.
const strips=new Map(),stripLength=52;
function position(d){
  const p=track(d),a=track(d-9),b=track(d+9);
  p.yaw=atan2(b.x-a.x,a.z-b.z);return p
}
function halt(i){
  const p=position(stops[i]),one=i===1;
  T(p.x,5.55,p.z,p.yaw);
  for(let k of both){
    if(!one||k===-1){
      B(k*5.664,.342,0,6.381,.93,87,0x888781,'road');
      B(k*2.586,.808,0,.33,.084,87,ivory,'stone');
      B(k*3.284,.819,0,.106,.034,87,gold);
      if(!one)B(k*6.218,4.614,0,6.67,.222,82,i===2?iron:teal,'metal');
      for(let j=-3;j<=3;j++){
        C(k*6.571,2.591,11*j,.137,3.894,.137,teal,'metal');
        B(k*6.13,4.34,11*j,.964,.146,2.482,lit,'lamp');
        if(j%2===0){
          T(k*6.071,.815,j*11,-k*H);
          B(0,2.287,0,5.128,.784,.126,ink);
          L(0,2.288,-.094,5.029,.682,stations[i],ivory,ink);
          T(0,0,-.338,PI);bench(0,0,0);P();
          if(j===0)traveller(2.053,0,-.9,0,982+i*24);
          P()
        }
      }
    }
    B(k*8.174,-1.829,0,.169,8.239,92,teal,'metal');
    B(k*8.201,2.285,0,.169,.12,92,cream);
    if(one&&k===1){
      for(let j=-5;j<=5;j++)worldArt.tree(16,8.41*j,7.538+2*sin(j*65),958+j*779,1);
      for(let j=-3;j<=3;j++){
        T(12,2.876,j*13,-H);
        B(0,-1.583,0,.142,3.171,.133,teal,"metal");
        B(0,0,0,5.118,.731,.144,ink);
        L(0,0,-.092,5,.638,'Kenilworth',ivory,ink);P()
      }
    }
  }
  B(0,5.012,-16.07,24,.822,3,one?teal:iron,'metal');
  for(let k of both)B(k*9.64,2.74,-16.07,2.92,5.61,2.94,one?newBrick:0xbb9e83,'brick');
  P()
}
function strip(j){
  if(strips.has(j))return strips.get(j);
  const d=j*stripLength,p=position(d),rand=G.rand(75481*j+55683);
  const urban=d<754||length-d<927||abs(d-stops[1])<391;
  const close=stops.findIndex(s=>abs(s-d)<=stripLength/2);
  G.begin();
  if(close!==-1)halt(close);
  if(stops.every(s=>abs(s-d)>68)){
    T(p.x,0,p.z,p.yaw);
    for(const k of both){
      // Fencing and bramble below eye level. Avoid lines very close to
      // the eye which strobe at the compressed speed of this sequence.
      const fence=k*(11.52+rand()*4);
      for(let i=-3;i<=3;i++)B(fence,1,7.357*i,.16,2.18,.16,oak,'wood');
      for(let h of [1,1.817])B(fence,h,0,.126,.115,stripLength+.12,0x6a5344,'wood');
      const palette=[0x576438,0x717538,0x696025,0x827139];
      for(let n=0;n<8;n++)E(fence+k,1.241,n*6.5-23,3.128,2.57+rand()*1.381,8.973,palette[floor(rand()*4)],'leaf');
      if(urban){
        T(k*(36+rand()*16),0,0,-k*H);
        const h=5.76+rand()*2,col=rand()<.42?0xa77458:0x8e5e4b;
        B(0,h*.5,0,41.2,h,8.29,col,'brick');
        G.roof(0,h+1.391,0,41.8,2.85,8.68,0x4b4e54,'slate');
        for(let n=-3;n<=3;n++){
          const x=n*5.843;
          B(x+2.781,h+2.402,0,.965,2.296,1.314,col,'brick');
          for(let k of both)B(x+1.272*k,h-1.653,-4.151,1.322,1.72,.18,glass,'sash');
          B(x,1.552,-4.187,1.781,1.873,.19,glass,'glass');
          B(x+2.436,1.113,-6.357,.21,2.42,4.722,oak,'wood')
        }
        P()
      }else{
        T(k*(89+rand()*45),0,0,k*rand()*.242);
        for(let n=0;n<5;n++)B(0,1.116,n*10.61-21,3.08,1.681+rand()*1.542,12.549,palette[n%4],'leaf');
        B(0,2.356,0,.268,9.07,.226,oak,'wood');
        if(rand()<.34){
          B(6,2.81,0,20,5.65,13.79,0xa68869,'brick');
          G.roof(6,7.09,0,20.529,2.892,14.184,0x695447,'slate');
          B(6,8,3,1.254,2.38,1.435,0x965443,'brick');
          for(let n=-2;n<=2;n++)B(6+n*3.194,3.829,-6.894,1.473,1.691,.19,glass,'glass')
        }
        P()
      }
      const count=rand()<.21?5:2;
      P();
      for(let n=0;n<count;n++){
        const q=rooms.worldPoint(p,k*(19+rand()*35),rand()*51-25.5);
        worldArt.tree(q.x,q.z,7.1+rand()*8.6,j*149+n*19+k,1)
      }
      T(p.x,0,p.z,p.yaw)
    }
    P()
  }
  const data=G.end();
  if(strips.size>=17)strips.delete(strips.keys().next().value);
  strips.set(j,data);return data
}
function cabin(v){
  // Local frame at the passenger's eyes. The terrain shader applies the
  // same elevation offset to the carriage and camera as to the rails.
  T(v.x,v.y,v.z,v.yaw);
  B(0,-.918,-.741,4,1.12,.129,0x787474);
  B(0,.953,-.671,4,1.106,.165,0xbcb5a6);
  for(let k of both){
    B(k*1.386,0,-.717,1.216,2.271,.179,0xaaa497);
    B(k*.781,0,-.683,.04,.874,.084,ink);
    B(0,k*.401+.025,-.653,1.608,.063,.138,ink);
    B(k*.67,-.415,-.381,.244,.734,.386,0x364958,'cloth');
    E(k*.676,-.054,-.388,.24,.123,.37,0x415973,'cloth')
  }
  B(0,-.372,-.675,1.812,.073,.41,0x999c95,'metal');
  B(0,.308,-.663,1.58,.026,.05,iron,'metal');
  B(-.469,.288,-.61,.181,.045,.033,iron,'metal');
  B(-.52,-.284,-.433,.042,.254,.043,0xe7a358,'metal');
  B(-.52,-.392,-.424,.246,.056,.388,0xe7a358,'metal');
  C(.37,-.288,-.517,.106,.093,.106,ivory);
  C(.37,-.235,-.517,.117,.026,.117,iron,'metal');
  C(.37,-.291,-.517,.111,.056,.111,0xa96544,'cloth');
  P()
}
function passView(S,d,direction,side,elapsed,hour){
  const p=track(d),a=track(d-38*direction),b=track(d+38*direction);
  const yaw=atan2(b.x-a.x,a.z-b.z)+side*H;
  const v={...S.view,...p,yaw,y:7.564+.011*sin(14*elapsed),pitch:-.071+.004*cos(8*elapsed),
    hour,time:S.time+elapsed,rain:S.rain,far:Math.min(S.view.far,303),fov:1.148,interior:true,indoor:0,lights:[]};
  const groups=world.visible(v),centre=Math.round(d/stripLength);
  for(let j=max(0,centre-4);j<=min(Math.ceil(length/stripLength),centre+4);j++)groups.push(strip(j));
  G.begin();
  for(let j=-39;j<=39;j++)B(v.x,-.224,floor(v.z/9)*9+j*9,1200,.2,9.009,0x808941,'grass');
  cabin(v);
  S.renderer.frame(v,groups,G.end())
}
const railCSS=`<style>
#sheet[data-kind=railway]{background:linear-gradient(#08131de3,transparent 25%,transparent 68%,#08131def);color:var(--paper);padding:var(--top) var(--edge);display:flex;flex-direction:column;justify-content:space-between}
#sheet[data-kind=railway] button{background:#102127ce;color:var(--paper);border:1px solid #fff5dd55;border-radius:5px;padding:.68em .9em;font:600 15px var(--face);cursor:pointer}
#sheet[data-kind=railway] button:hover,#sheet[data-kind=railway] button:focus{color:var(--mint);border-color:var(--mint)}
#railControls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
#railCall{font-weight:700;letter-spacing:-.04em;font-size:clamp(24px,3.28vw,54px)}
#railLine{width:min(390px,70vw);height:3px;background:#fff5dd3c}
#railLine i{display:block;width:100%;height:100%;transform-origin:0 0;background:var(--mint)}
</style>`;
function ride(from,to){
  const S=game;
  if(S.jobs.run){S.say('Finish the delivery before catching a train.',4);return}
  const pin=atlas.pois.find(p=>p.name===names[to]),dir=to>from?1:-1;
  const escort=from===1&&to===2&&jobStage()===2;
  const title=stations[from]+'   →   '+stations[to];
  const sheet=S.ui.panel('railway',railCSS+
    '<div><small>Local service   /   '+title+'</small><div id="railCall"></div><div id="railLine"><i></i></div></div>'+
    (escort?'<p id="railRemark" style="background:#0c1c23e8;padding:1em;margin:auto 0 1em;max-width:38em;font-size:clamp(15px,1.37vw,22px)"></p>':'')+
    '<div id="railControls"><button>1   ·   Skip to '+stations[to]+'</button><button>2   ·   Change seats</button><button>Esc   ·   Cancel trip</button></div>');
  const [skip,swap,cancel]=sheet.querySelectorAll('button');
  const label=sheet.querySelector('#railCall'),bar=sheet.querySelector('#railLine i'),remark=sheet.querySelector('#railRemark');
  const travel=23,wait=2,legs=abs(to-from),duration=travel*legs+(legs-1)*wait;
  let side=-dir,elapsed=0,time=performance.now(),lastTick=-1,departure=S.hour;
  function arrive(){
    if(!skip.isConnected)return;
    S.ui.close();
    if(!S.fastTravel(pin))return;
    S.hour=(departure+minutes(from,to)/60)%24;
    S.jobs.rail=(S.jobs.rail||0)+1;
    S.audio?.pulse(775,1,.69,.126,'noise');
    S.say(stations[to]+'    ·    '+S.ui.time()+'    ·    '+title,3);
    if(escort)nextStage(3,jobHint[3]);else S.save?.()
  }
  skip.onclick=arrive;swap.onclick=()=>{side=-side;S.audio?.click()};cancel.onclick=S.ui.close;
  S.audio?.pulse(945,1,.682,.193,'noise');
  function frame(now){
    if(!skip.isConnected||S.panel!=='railway')return;
    const delta=(now-time)/1000;
    if(delta>0&&(!S.limit||delta>=.031)){
      time=now;elapsed+=min(.17,delta);
      if(elapsed>=duration){arrive();return}
      const i=floor(elapsed/(travel+wait)),u=min(1,(elapsed-i*(travel+wait))/travel),stop=from+i*dir;
      const f=u*u*(3-2*u),d=stops[stop]+f*(stops[stop+dir]-stops[stop]);
      const caption=(u===1?'At ':'Next stop   ·   ')+stations[stop+dir];
      if(caption!==label.textContent)label.textContent=caption;
      if(escort){
        const words='Clive   ·   '+remarks[min(remarks.length-1,floor(u*remarks.length))];
        if(remark.textContent!==words)remark.textContent=words
      }
      bar.style.transform='scaleX('+((i+f)/legs)+')';
      passView(S,d,dir,side,elapsed,(departure+(i+f)*8/60)%24);
      const tick=floor(elapsed*2.9);
      if(tick!==lastTick){
        lastTick=tick;
        const level=4*u*(1-u);
        S.audio?.pulse(103+level*154,1,.812,.17+level*.094,'noise');
        S.audio?.pulse(63+level*14,48,.56,.116+level*.17,'triangle');
        if(level>.22)for(let delay of [0,.092])S.audio?.pulse(1261,1,.136,.12*level,'noise',delay)
      }
    }
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
})();
