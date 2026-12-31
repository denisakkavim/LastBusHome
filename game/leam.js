/* Aoife · The Leam. Sources and compressed distances in LEAM.md */
(() => {
'use strict';
const {box:B,cyl:C,ball:E,cone:K,roof:R,push:T,pop:P,sign:S}=G;
const {sin,cos,PI,hypot,atan2}=Math,H=PI/2,sides=[-1,1];
const marine=0x255276,cream=0xfff2c9,iron=0x253235,gilt=0xcd9c48,stone=0xab927c,slate=0x495465;
function register(x,z,yaw,r,draw,blocks=[]){
  world.feature(x,z,r,lod=>{T(x,0,z,yaw);draw(lod);P()});
  for(let [u,v,w,d] of blocks)world.addBlock(x+cos(yaw)*u-sin(yaw)*v,z+sin(yaw)*u+cos(yaw)*v,w,d,yaw)
}
function place(name,x,z){atlas.pois.push({name,x,z,area:'Leamington',kind:'garden'})}
// These are hand-built features, registered after the world compiler.
// Keep their footprints visible on both maps, with collisions to match.
function footprint(name,x,z,w,d,h,yaw=0){
  atlas.buildings.push({name,x,z,w,d,h,yaw,type:'riverside',seed:1903});
  world.addBlock(x,z,w,d,yaw)
}
function rod([x,y,z],[a,b,c],d,col=marine){
  const l=hypot(a-x,c-z);
  C((x+a)/2,(y+b)/2,(z+c)/2,d,hypot(l,b-y),d,col,'metal',atan2(x-a,c-z),atan2(l,b-y))
}
// Historic England's 26 metre span works best with the river's width here.
// One bent path underneath, one straight, uninterrupted walking corridor.
const mx=121,mz=-18.3,ma=-.207;
function portal(lod){
  for(let s of sides){
    T(s*1.71,0,0);
    B(0,.25,0,.62,.58,.58,marine,'metal');
    B(0,.51,0,.68,.08,.63,cream,'metal');
    if(lod>0)B(0,2.88,0,.31,4.79,.33,marine,'metal');
    else{
      for(let u of sides)for(let v of sides)rod([u*.26,.54,v*.225],[u*.154,5.26,v*.14],.088);
      for(let j=0;j<6;j++){
        const y=.54+j*.78,x=.26-j*.017,d=.225-j*.014;
        for(let u of sides){
          rod([u*x,y,-d],[u*(.017-x),y+.78,-d+.014],.048);
          rod([u*x,y, d],[u*(.017-x),y+.78, d-.014],.048);
          rod([s*x,y,u*d],[s*(x-.017),y+.78,u*(.014-d)],.045)
        }
      }
    }
    B(0,5.23,0,.54,.2,.51,marine,'metal');
    B(0,5.36,0,.62,.073,.62,cream,'metal');
    K(0,5.67,0,.47,.63,.47,marine,'metal');
    E(0,5.99,0,.107,.14,.107,gilt,'metal');
    P()
  }
  B(0,5.18,0,3.49,.13,.28,marine,'metal');
  if(lod===2)return;
  const arch=a=>[1.49*cos(a),3.36+1.49*sin(a),0];
  for(let i=0;i<16;i++){
    let [x,y]=arch(i*PI/16);
    rod([x,y,0],arch((i+1)*PI/16),.13);
    if(i%2)rod([x,y,0],[x,5.18,0],.044)
  }
  C(0,4.6,0,.038,.48,.038,iron,'metal');
  K(0,4.36,0,.52,.21,.52,marine,'metal');
  E(0,4.11,0,.32,.42,.32,0xffcf88,'lamp');
  C(0,3.9,0,.127,.1,.127,iron,'metal')
}
function bridge(lod){
  B(0,-.06,0,3.37,.219,26,0x887568,'wood');
  for(let s of sides){
    B(0,-.036,s*15.74,3.78,.145,5.63,0xae9c86,'paving');
    T(0,0,s*13,s===1?PI:0);portal(lod);P();
    const x=s*1.5;
    B(x,.089,0,.16,.21,26.1,marine,'metal');
    B(x,1.15,0,.11,.102,26,marine,'metal');
    if(lod<2){
      B(x,.64,0,26,.92,.035,cream,'rail',H);
      for(let y of [.24,.93,1.065])B(x,y,0,.048,.051,26,cream,'metal');
      for(let i=-5;i<=5;i++)B(x,.62,i*2.166,.075,1.09,.071,marine,'metal')
    }
    for(let k of sides){
      const a=[s*1.73,5.23,k*13];
      rod(a,[s*1.73,.11,k*4.333],.086);
      rod(a,[s*1.95,.62,k*18],.086);
      B(s*1.73,.17,k*4.333,.27,.34,.4,marine,'metal');
      B(s*1.99,.368,k*15.7,.52,.862,5.4,stone,'stone');
      B(s*1.99,.806,k*15.7,.59,.098,5.45,0xe0cba7,'stone');
      B(s*1.99,.559,k*18.17,.732,1.24,.75,stone,'stone');
      B(s*1.99,1.219,k*18.17,.85,.122,.86,cream,'stone')
    }
  }
  if(!lod){
    for(let j=-40;j<41;j++)B(0,.05,j*.32,2.94,.005,.01,0x615144,'wood');
    for(let s of sides){
      T(s*1.988,0,-18.17);S(0,.881,-.381,.506,.173,s>0?'1903':'MILL BRIDGE',marine,cream);P()
    }
  }
  // A low curved weir on the downstream side with broken white foam.
  const n=lod?8:24,rand=G.rand(1903);
  for(let i=0;i<n;i++){
    const a=(i+.5)/n*2-1;
    T(-5.5+2*a*a,0,a*9.64,-atan2(4*a,9.64));
    B(0,.006,0,.54,.057,20.9/n,0x657875,'stone');
    B(-.36,.015,0,.33,.029,20.7/n,0xc6dad9);
    if(!lod)for(let j=0;j<4;j++)E(-.39-rand()*.69,.015,rand()*.7,.18+rand()*.32,.061+rand()*.081,.19+rand()*.35,j%2?0xeff5ee:0xa2c5bd);
    P()
  }
}
const parapets=[];
for(let s of sides){
  parapets.push([s*1.5,0,.13,26]);
  for(let k of sides)parapets.push([s*1.99,k*15.7,.59,5.86]);
  world.lights.push([mx-sin(ma)*s*13,4.11,mz+cos(ma)*s*13,.64])
}
register(mx,mz,ma,20,bridge,parapets);
place('Mill Bridge',120,-25);
// Mill Road. The hire window faces the walk in from Mill Bridge. Four
// individually tethered hulls lie parallel with the current.
const bx=151,bz=-9,ba=-.265;
function ring(x,y,z){
  T(x,y,z);
  for(let j=0;j<12;j++){
    const a=j*PI/6;
    B(.256*cos(a),.256*sin(a),0,.11,.15,.119,j%3?0xf65a25:cream,'plain',0,0,a)
  }
  P()
}
function boathouse(lod){
  const red=0x984b39,timber=0x315361;
  B(0,.046,0,15.65,.193,6.82,stone,'stone');
  B(.48,1.61,0,14.16,3.03,6.45,red,'brick');
  B(0,3.06,0,15.78,.23,7.02,timber,'wood');
  R(0,4.24,0,16,2.24,7.22,slate,'slate');
  B(0,5.35,0,16.15,.13,.18,red,'brick');
  B(0,-.05,-5.52,21.45,.125,6.69,0x9b8e77,'wood');
  B(0,.025,-8.94,21.48,.155,.175,0x695143,'wood');
  if(lod===2)return;
  for(let s of sides){
    T(0,0,0,s>0?0:PI);
    for(let x of [-4.91,0,4.91]){
      B(x,1.5,-3.25,3.93,2.94,.16,timber,'wood');
      B(x,2.22,-3.346,3.63,.96,.056,0x70828c,'darkglass');
      B(x,1.52,-3.393,.123,2.73,.08,cream,'wood');
      if(!lod){
        for(let u of [-1.74,-.87,.87,1.74])B(x+u,2.22,-3.386,.049,1.07,.066,cream);
        for(let u of sides)B(x+u*.91,1.02,-3.386,1.69,1.19,.047,0x40697b,'wood');
        for(let y of [.29,1.65,2.77])B(x,y,-3.39,3.67,.108,.08,cream)
      }
    }
    for(let x of [-7.31,-2.44,2.44,7.31]){
      B(x,1.53,-3.39,.174,3.01,.182,cream,'wood');
      B(x,.42,-3.39,.235,.8,.221,timber,'wood')
    }
    P()
  }
  T(-7.52,0,0,-H);
  for(let s of sides){
    B(s*2.29,1.55,0,1.92,3.02,.22,red,'brick');
    B(s*1.21,1.53,-.11,.139,3.05,.25,cream,'wood');
    B(s*1.83,4.22,-.49,4.38,.146,.185,cream,'wood',0,0,-s*.543)
  }
  B(0,.53,.12,2.4,1.12,.42,timber,'wood');
  B(0,1.05,.26,2.52,.105,1.14,0x876443,'wood');
  B(0,1.74,.826,2.6,1.37,.089,0x15232b);
  B(0,2.67,0,2.54,.53,.18,timber,'wood');
  S(0,2.66,-.121,2.31,.354,'LEAM BOAT CENTRE',timber,cream);
  B(0,3.67,-.464,2.77,.642,.13,timber,'wood');
  S(0,3.67,-.536,2.67,.562,'MILL GARDENS',timber,cream);
  B(-.52,1.32,-.087,1.09,.428,.047,cream);
  S(-.52,1.32,-.119,1.02,.31,'BOAT HIRE',cream,timber);
  if(!lod){
    // Red enamel kettle on the far side of the counter.
    E(.093,1.245,.41,.302,.275,.3,0xd84636,'metal');
    C(.093,1.38,.41,.182,.038,.182,iron,'metal');
    C(.093,1.41,.41,.056,.05,.057,iron);
    rod([.176,1.206,.41],[.313,1.36,.41],.079,0xdc4c39);
    for(let a of [-.84,0,.84])B(-.071+.058*cos(a+PI),1.263+.122*sin(a),.41,.038,.128,.039,iron,'plain',0,0,a);
    ring(-2.29,1.54,-.23)
  }
  P();
  for(let x of [-9.44,-4.966,-.492,3.982,8.456]){
    C(x,.22,-8.82,.27,.74,.27,timber,'wood');
    C(x,.559,-8.82,.28,.086,.28,cream)
  }
  if(lod)return;
  for(let i=-16;i<=16;i++)B(i*.64,.015,-6.22,.013,.009,5.26,0x665044);
  for(let x of [-3.34,3.34]){
    R(x,4.63,-1.96,2.73,1.19,2.88,slate,'slate',H);
    B(x,4.08,-2.61,2.32,.87,.193,cream);
    B(x,4.092,-2.72,1.97,.673,.031,0x496178,'darkglass');
    for(let k of [-1,0,1])B(x+k*.504,4.092,-2.75,.064,.68,.075,cream)
  }
  T(8.59,0,0,H);
  B(0,2.382,.958,4.885,.717,.168,timber,'wood');
  S(0,2.381,.862,4.644,.557,'LEAM BOAT CENTRE',timber,cream);
  for(let s of sides)B(s*1.092,.89,0,.1,1.84,.09,timber,'metal');
  for(let i=0;i<3;i++){
    const y=.28+i*.558;
    B(0,y,0,2.49,.064,.843,timber,'metal');
    E(0,y+.19,0,3.94,.411,.813,[0xe86c3c,0xf6c13c,0x2788b8][i],'lacquer');
    E(0,y+.379,0,1.22,.096,.457,iron)
  }
  P()
}
register(bx,bz,ba,16,boathouse,[[8.59,0,.85,3.86]]);
footprint('Leam Boat Centre',bx,bz,15.5,6.7,5.35,ba);
place('Leam Boat Centre',141.7,-6.47);
// The shallow, enclosed boating pond is separate from the river. The map
// and sound engine use the same eight corners as the retaining wall. It is
// built after the water compiler, so the collision strips are explicit.
const px=184,pz=-12.66,pa=-.341;
const rim=[[-20.6,-6],[20.6,-6],[23,-3.6],[23,3.6],[20.6,6],[-20.6,6],[-23,3.6],[-23,-3.6]];
atlas.water.push({name:'Mill Gardens boating pond',points:rim.map(([u,v])=>
  [px+cos(pa)*u-sin(pa)*v,pz+sin(pa)*u+cos(pa)*v])});
function pond(lod){
  const rope=0x4d6461;
  for(let j=0;j<rim.length;j++){
    const [x,z]=rim[j],[u,v]=rim[(j+1)%rim.length],w=hypot(u-x,v-z);
    G.tri([0,-.026,0],[u,-.026,v],[x,-.026,z],0x4f7475,'water');
    T((x+u)/2,0,(z+v)/2,atan2(v-z,u-x));
    B(0,.009,0,w+.169,.198,.369,0x855944,'brick');
    B(0,.112,0,w+.183,.072,.437,cornice,'stone');
    B(0,-.071,-1.051,w+1.63,.129,1.723,0xb1a695,'paving');
    if(!lod)for(let x=-w/2+.44;x<w/2;x+=1.258)B(x,.15,0,.018,.007,.441,0x887961);
    P()
  }
  if(lod===2)return;
  // Two short pontoons at the service end. A few craft stay out between
  // summer sessions. Keep all the floating parts inside the water bounds.
  for(let s of sides){
    B(-20.23,.046,s*3.456,5.53,.249,.781,0x806148,'wood');
    for(let x of [-21.97,-17.842]){
      C(x,.338,s*3.459,.157,.772,.157,rope,'metal');
      C(x,.694,s*3.459,.166,.083,.166,cream)
    }
  }
  if(lod)return;
  T(-23.252,0,2.91,-H);
  B(0,.682,0,.162,1.429,.178,rope,'wood');
  ring(0,1.031,-.137);
  P();
  for(let u of [-6,10]){
    B(u,.419,7.985,2.43,.091,.547,0x8b5943,'wood');
    for(let y of [.722,.922])B(u,y,8.237,2.397,.158,.064,0x8b5943,'wood');
    for(let k of sides){
      B(u+k*.947,.219,7.929,.091,.536,.431,rope,'metal');
      B(u+k*.947,.513,8.252,.083,1.074,.089,rope,'metal')
    }
  }
}
register(px,pz,pa,27,pond,[
  ...Array.from({length:7},(_,i)=>[0,0,41.42+i*.8,12.22-i*.8]),
  [-23.252,2.91,.232,.232],[-6,8,2.33,.5],[10,8,2.33,.5]
]);
function pedalo(t,i){
  T(-20.231,.033+.02*sin(t*1.61+i),i*2.263,H+.042*cos(t+i*1.49),0,.023*sin(t*2.15+i));
  const paint=[0xdf4c26,0x1a849e,0xedae3b][i+1];
  for(let s of sides){
    E(s*.615,.082,0,.467,.528,2.751,paint,'lacquer');
    B(s*.61,.249,.127,.46,.174,1.946,paint,'lacquer');
    E(s*.61,.214,-.827,.47,.274,.935,paint,'lacquer');
    B(s*.318,.318,.155,.53,.159,.522,paint,'lacquer');
    B(s*.321,.512,.422,.562,.411,.121,paint,'lacquer',0,.185);
    C(s*.321,.718,.461,.109,.557,.109,cream,'plain',0,0,H);
    B(s*.321,.558,.508,.319,.092,.019,iron,'plain',0,.185);
    rod([s*.309,.291,-.252],[s*.309,.494,-.474],.027,iron);
    B(s*.311,.492,-.481,.235,.05,.133,iron)
  }
  B(0,.132,.045,1.145,.144,2.133,paint,'lacquer');
  C(0,.336,-.76,.463,.661,.461,paint,'lacquer',0,0,H);
  B(0,.267,.921,1.411,.171,.314,paint,'lacquer');
  S(0,.262,1.09,.362,.124,'LBC 0'+(i+2),paint,lime,PI);
  P()
}
function boat(t,i,near){
  const x=-7.2+i*4.474,phase=t*1.77+i*1.52;
  rod([x-2.24,.41,-8.82],[x-1.97,.292,-10.14],.037,0xc6aa7c);
  T(x,.026+.025*sin(phase),-10.14+.084*cos(phase*.53),.048*sin(.67*phase),.023*cos(phase));
  const hull=[0x4e92b3,0xb5402a,0xe4b744,0x347963][i];
  B(0,.048,0,3.4,.144,.835,0x846447,'wood');
  for(let s of sides){
    B(.16,.138,s*.502,2.83,.37,.151,hull,'lacquer',0,-s*.29);
    B(.16,.321,s*.555,2.83,.061,.148,cream,'wood');
    for(let k of sides){
      const a=s*(k<0?.599:-.267),u=k<0?-1.61:1.74,v=s*(k<0?.279:.449),w=k<0?.94:.466;
      B(u,.152,v,w,.39,.14,hull,'lacquer',a,-s*.24);
      B(u,.342,v+s*.044,w,.077,.137,cream,'wood',a)
    }
  }
  B(1.922,.131,0,.141,.38,.895,hull,'lacquer');
  B(1.922,.314,0,.148,.063,.908,cream);
  if(near){
    for(let u of [-1,.18,1.23])B(u,.255,0,.291,.089,.993,0xb28f5f,'wood');
    for(let s of sides){
      rod([-1.496,.36,s*.387],[.923,.36,s*.24],.053,0x987654);
      B(1.26,.36,s*.213,.72,.05,.144,0x967248,'wood',-s*.061)
    }
  }
  P()
}
// The end wall of the first Victoria Terrace lot becomes the eastern
// half of the Colonnade. Its western wing continues along the river.
const stucco=0xede0c0,lime=0xfdf7ec,cornice=0xd9c9ad;
function colonnade(lod){
  B(-7.564,5.96,6.84,15.93,12.17,13.62,stucco,'stone');
  R(-7.564,12.9,6.84,16.25,1.74,13.84,slate,'slate');
  B(0,5.95,0,31.27,12.16,.51,stucco,'stone');
  B(0,12.37,-.12,31.32,.72,.46,stucco,'stone');
  B(0,12.76,-.12,31.64,.14,.82,cornice);
  B(0,11.98,-.26,31.76,.26,.84,lime,'stone');
  B(0,4.025,-1.76,31.62,.51,3.5,stucco,'stone');
  B(0,4.31,-3.36,31.71,.136,.52,lime,'stone');
  B(0,-.061,-3.24,31.66,.145,6.56,0xb1a491,'paving');
  for(let x of [-14,-5.84,5.98]){
    B(x,13.13,3.55,1.19,3.75,.986,stucco,'stone');
    B(x,15,3.55,1.38,.238,1.153,cornice,'stone');
    for(let s of sides)C(x+s*.303,15.48,3.55,.365,.717,.361,0x905e4b,'brick')
  }
  for(let i=0;i<14;i++){
    const x=(i-6.5)*2.34;
    C(x,1.83,-3,.45,3.93,.446,lime,'stone');
    B(x,3.679,-3,.729,.201,.691,cornice,'stone');
    if(!lod){
      C(x,3.49,-3,.572,.177,.572,lime);
      C(x,.178,-3,.568,.332,.562,cornice);
      B(x,.093,-3,.621,.173,.624,stucco);
      for(let u of [-1.17,0])B(x+u,4.006,-3.541,.225,.324,.098,cornice)
    }
  }
  for(let i=0;i<8;i++){
    let x=(i-3.5)*3.81;
    const w=i===0||i===7?2.49:1.577;
    for(let [y,h,u] of [[6.061,2.969,w],[9.975,2.115,1.506]]){
      B(x,y,-.298,u+.212,h+.153,.134,lime);
      B(x,y,-.387,u,h,.051,0x3a505a,'sash');
      B(x,y-h*.5-.09,-.432,u+.337,.149,.362,cornice);
      if(lod<2){
        B(x,y+h*.5+.17,-.421,u+.477,.179,.413,lime);
        if(y<7)for(let k of sides)B(x+k*.682,y,-.45,.067,h,.065,stucco);
        if(!lod){
          B(x,y,-.453,.073,h,.069,lime);
          B(x,y+(y<7?.889:0),-.451,u,.062,.068,lime)
        }
      }
    }
  }
  for(let x of [-15.096,-11.34,11.34,15.096]){
    C(x,8.003,-.481,.609,7.54,.617,lime,'stone');
    for(let y of [4.61,11.57])C(x,y,-.481,.915,.367,.902,cornice,'stone');
    if(!lod)for(let s of sides)E(x+s*.262,11.414,-.744,.356,.402,.38,lime)
  }
  if(lod===2)return;
  for(let j=1;j<11;j++)B(0,j*.341,-.27,31.26,.019,.058,0xb3a68d);
  for(let i=0;i<11;i++){
    T((i-5)*2.776,0,-.319);
    if(i===1||i===5||i===9){
      B(0,1.47,0,1.47,2.94,.138,iron,'wood');
      B(0,3.159,0,1.49,.438,.171,0x415967,'sash');
      B(0,3.44,-.131,1.86,.133,.729,lime);
      if(!lod){
        for(let y of [.63,1.95])for(let s of sides)B(s*.325,y,-.087,.513,1.01,.089,0x344d4f,'wood');
        B(0,1.265,-.156,.42,.116,.058,gilt,'metal')
      }
    }else{
      B(0,1.434,0,1.594,2.202,.167,0x273740,'darkglass');
      C(0,2.517,0,1.587,.169,1.585,0x273740,'darkglass',0,H);
      B(0,.316,-.041,1.829,.172,.35,cornice);
      B(0,1.856,-.092,1.615,.062,.058,lime);
      if(!lod){
        for(let k of [-1,0,1])B(k*.398,1.879,-.093,.049,2.981-.215*k*k,.058,lime);
        B(0,2.537,-.09,1.594,.064,.074,lime)
      }
    }
    P()
  }
  B(0,4.841,-3.409,31.578,.89,.036,iron,'rail');
  for(let y of [4.473,5.248])B(0,y,-3.409,31.597,.055,.061,iron,'metal');
  for(let i=-10;i<=10;i++)B(i*1.568,4.84,-3.409,.081,.89,.081,iron,'metal');
  S(11.09,1.445,-.54,1.215,.531,'FOR SALE',0x8f3432,0xfaf7ef);
  S(13.918,2.013,-.54,1.746,.483,'VICTORIA COLONNADE',marine,lime)
}
register(-16.25,26.914,0,27,colonnade,
  Array.from({length:14},(_,j)=>[(j-6.5)*2.34,-3,.506,.506]));
footprint('Victoria Colonnade',-23.814,33.754,15.93,13.62,12.12);
// Keep the north side of the arcade open to the water. The service strip
// ends here, before the unrealised boardwalk in the 2018 masterplan.
register(-20,5.33,.263,22,lod=>{
  B(0,-.088,0,32.14,.326,.44,stone,'stone');
  B(0,-.074,1.528,32.18,.146,2.84,0xb4a995,'paving');
  B(0,1.023,0,32.16,.092,.074,iron,'metal');
  if(lod===2)return;
  B(0,.532,0,32.052,.928,.041,iron,'rail');
  B(0,.156,0,32.091,.085,.087,iron);
  for(let k=-5;k<=5;k++){
    C(k*3.198,.512,0,.104,1.105,.104,iron,'metal');
    E(k*3.198,1.119,0,.151,.151,.151,iron,'metal')
  }
  if(!lod)ring(10.598,.651,.084)
},[[0,0,32.14,.168]]);
register(-18.39,17.94,0,20,()=>{
  B(0,-.09,0,35.223,.139,5.204,0x787577,'road');
  for(let s of sides)B(0,-.051,s*2.658,35.261,.108,.156,0xb0aa96,'stone')
});
for(let [x,z,h] of [[-40,12,12],[-52,24,13],[132,13,8.8],[93,14,10.3]]){
  world.feature(x,z,h,lod=>worldArt.tree(x,z,h,1903001+x,lod));
  world.addBlock(x,z,.32,.32,0)
}
// A park notice on the northern lodge, sized to the actual opening in
// details.js. The title stays high enough to read over the palisade.
register(-21.65,-59.13,-H-.511,12,lod=>{
  if(lod===2)return;
  T(9.78,2.493,3.02,H);
  B(0,0,0,2.164,2.79,.123,0x27413c,'wood');
  B(0,.06,-.07,1.972,2.435,.056,cream);
  S(0,1.049,-.103,1.896,.381,'JEPHSON GARDENS',0x27413c,cream);
  B(0,.017,-.113,1.782,1.445,.026,0x779259);
  E(0,.13,-.144,1.183,.391,.056,0x537e97,'plain',0,0,-.3);
  B(-.012,-.443,-.144,1.795,.14,.026,0x52768a,'plain',0,0,-.16);
  B(0,-.206,-.161,.036,1.24,.023,cream,'plain',0,0,.23);
  B(.026,.037,-.161,1.69,.041,.023,cream,'plain',0,0,.36);
  S(0,-.946,-.118,1.833,.324,'OCTOBER   •   2018',cream,iron);
  P()
});
// Five greens inside the existing loop of the Promenade. The long side
// follows the angle of the northern footpath, leaving it clear throughout.
const club=0x224f47;
function green(lod,i){
  B(0,-.033,0,18.89,.091,18.89,0x263b36);
  B(0,.003,0,18.32,.031,18.32,0x71984d,'grass');
  if(lod===2)return;
  for(let u=-4;u<=4;u+=2)B(u*1.977,.023,0,1.975,.004,18.25,0x679444,'grass');
  for(let s of sides){
    B(0,.039,s*9.411,18.853,.115,.133,club,'wood');
    B(s*9.411,.039,0,.133,.115,18.853,club,'wood');
    B(s*9.418,.392,s*9.418,.086,.901,.086,lime);
    if(!lod){
      for(let j=-2;j<=2;j++){
        B(j*3.61,.174,s*9.386,.314,.363,.056,lime);
        B(j*3.61,.172,s*9.386,.192,.165,.064,iron)
      }
    }
  }
  B(9.434,.422,7.238,.153,.939,.998,club,'wood');
  S(9.517,.49,7.238,.923,.372,'GREEN '+'ABCDE'[i],club,lime,H);
  if(i===0)E(6.08,.084,7.54,.121,.12,.118,lime)
}
for(let [i,u,v] of [[0,1,-.5],[1,0,-.5],[2,-1,-.5],[3,-1,.5],[4,0,.5]]){
  const a=-.094,x=-469+(u*cos(a)-v*sin(a))*21.9,z=-6+(u*sin(a)+v*cos(a))*21.9;
  register(x,z,a,14,lod=>green(lod,i),[[9.434,7.238,.153,.998]])
}
function pavilion(lod){
  B(0,1.61,0,23.51,3.42,7.82,0xad6550,'brick');
  R(0,4.649,0,24.27,2.764,8.36,slate,'slate');
  B(0,3.01,-5.023,24.274,.22,3.611,club,'wood',0,-.203);
  B(0,2.678,-6.79,24.33,.307,.199,lime);
  B(0,-.042,-5.042,24.517,.153,4.69,0xab9d86,'paving');
  if(lod===2)return;
  for(let j=-4;j<=4;j++){
    B(j*2.932,1.372,-6.628,.153,2.831,.153,club,'wood');
    B(j*2.932,.488,-6.628,.212,1,.211,lime,'wood');
    if(j===4)continue;
    T((j+.5)*2.932,0,-3.944);
    B(0,1.508,0,2.182,2.242,.19,lime);
    B(0,1.53,-.131,1.95,1.976,.13,0x38645c,'wood');
    if(!lod)for(let i=-2;i<=2;i++)B(i*.384,1.56,-.211,.045,1.67,.05,club,'wood');
    P()
  }
  R(0,3.861,-3.47,6.373,2.25,6.77,slate,'slate',H);
  B(0,3.343,-6.844,5.48,.934,.185,lime,'wood');
  S(0,3.36,-6.953,5.272,.545,'ROYAL LEAMINGTON SPA BOWLING CLUB',lime,club);
  for(let s of sides)B(s*1.527,3.857,-6.865,3.979,.148,.169,lime,'wood',0,0,-s*.62)
}
register(-476,-39.216,PI-.087,16,pavilion,Array.from({length:9},(_,i)=>[(i-4)*2.932,-6.628,.199,.199]));
footprint('Bowls pavilion',-476,-39.216,23.51,7.82,6,PI-.087);
// Davis Clock plaza. Four dials are static. Eight hands share game time.
const cx=211.88,cz=-99.4,ca=PI-.571,granite=0xbbb6ad;
function clock(lod){
  C(0,-.056,0,12.57,.138,12.57,0xbdab94,'paving');
  for(let j=0;j<3;j++)B(0,.086+j*.152,0,3.437-j*.45,.165,3.437-j*.45,granite,'stone');
  B(0,.959,0,2.08,1.031,2.08,0x908e88,'stone');
  B(0,1.511,0,2.229,.158,2.229,granite,'stone');
  B(0,2.946,0,1.46,2.81,1.46,granite,'stone');
  B(0,4.367,0,1.824,.205,1.824,lime,'stone');
  B(0,5.242,0,1.709,1.653,1.709,granite,'stone');
  B(0,6.154,0,1.991,.208,1.991,lime,'stone');
  B(0,6.334,0,1.735,.165,1.735,granite,'stone');
  if(lod===2)return;
  for(let a of [.33,.62,.91,1.2,1.49]){
    const x=5.894*cos(a),z=5.894*sin(a);
    E(x,.214,z,1.742,.751,1.523,0x526237,'leaf',a);
    if(!lod)for(let j=0;j<6;j++)E(x+.527*cos(j),.52,z+.527*sin(j),.385,.184,.319,0x8e5c42,'leaf',j)
  }
  for(let j=0;j<4;j++){
    T(0,5.227,0,j*H);
    C(0,0,-.864,1.372,.105,1.372,iron,'metal',0,H);
    C(0,0,-.922,1.231,.036,1.231,lime,'plain',0,H);
    if(!lod)for(let i=0;i<12;i++){
      const angle=i*PI/6;
      B(-.51*sin(angle),.51*cos(angle),-.945,.051,.163,.025,iron,'plain',0,0,angle)
    }
    P()
  }
  S(0,.989,-1.047,1.137,.365,'WILLIAM DAVIS',iron,gilt);
  // The scarf from the field book. End tassels hang over the dedication.
  B(0,2.364,0,1.54,.233,1.54,0x992949,'wool');
  B(0,2.41,0,1.548,.049,1.548,0xf0b455,'wool');
  E(-.438,2.341,-.772,.315,.293,.36,0xaf3056,'wool');
  for(let i=0;i<2;i++){
    T(-.449+i*.115,2.271,-.854,0,0,i?.226:-.166);
    const l=.585+i*.242;
    B(0,-l/2,0,.213,l,.058,0x992949,'wool');
    for(let j of [0,1])B(0,.064+j*.086-l,0,.216,.038,.064,0xf0b455,'wool');
    if(!lod)for(let j=-3;j<=3;j++)B(j*.032,-l-.049,0,.011,.099,.017,0xb4525b,'wool');
    P()
  }
}
register(cx,cz,ca,7,clock,[[0,0,2.927,2.927]]);
place('Davis Clock Tower',213.23,-96.66);
function hands(hour){
  for(let j=0;j<4;j++){
    T(cx,5.227,cz,ca+j*H);
    for(let [a,r] of [[hour*PI/6,.307],[hour*PI*2,.499]]){
      B(-r*.5*sin(a),r*.5*cos(a),-.974,.055,r,.027,iron,'plain',0,0,a)
    }
    C(0,0,-.987,.123,.039,.123,gilt,'metal',0,H);
    P()
  }
}
// The Aviary. The public portico is open at the centre and both ends.
const ax=215,az=-80.4,aa=-.61,ironwork=0x315146;
function aviary(lod){
  B(0,-.051,-1.37,14.213,.134,9.584,0xccb39b,'paving');
  B(0,-.064,-7.664,5.491,.133,3.193,0xb8a388,'paving');
  B(0,1.948,.151,13.652,4.102,5.269,0xa3674e,'brick');
  B(0,3.992,-1.341,14.866,.356,9.511,cream,'wood');
  B(0,4.177,-1.341,15.077,.142,9.633,ironwork,'metal');
  for(let s of sides){
    const a=[-7.538,4.22,-1.341+s*4.81],b=[7.538,4.22,-1.341+s*4.81],
      c=[3,6.566,-1.341],d=[-3,6.566,-1.341];
    G.tri(a,b,c,slate,'slate');G.tri(a,c,d,slate,'slate');
    G.tri([s*7.538,4.22,-6.151],[s*7.538,4.22,3.469],[s*3,6.566,-1.341],slate,'slate')
  }
  B(0,6.583,-1.341,6.18,.106,.12,ironwork);
  if(lod===2)return;
  for(let s of sides){
    T(s*6.86,0,.151,s*H);
    for(let i=-1;i<=1;i++){
      const x=1.588*i;
      B(x,1.644,0,1.326,2.222,.106,0x627576,'sash');
      C(x,2.767,0,1.327,.104,1.327,0x627576,'darkglass',0,H);
      B(x,2.763,-.061,1.345,.085,.084,cream);
      B(x,3.049,-.062,.056,.654,.085,cream)
    }
    P();
    for(let x of [1.596,1.962,4.81,6.601]){
      C(s*x,1.976,-5.56,.17,3.997,.17,ironwork,'metal');
      C(s*x,.349,-5.56,.325,.658,.325,ironwork);
      C(s*x,3.243,-5.56,.364,.206,.364,cream)
    }
    for(let y of [.144,.941])B(s*3.396,y,-5.56,2.89,.077,.09,ironwork);
    for(let k of sides)for(let i=-2;i<=2;i++)B(s*3.396+i*.55,.545,-5.56,.042,.922,.063,ironwork,'metal',0,0,k*.593);
    for(let u of [2.668,5.383]){
      B(s*u,1.837,-2.532,2.526,2.647,.144,0x43616b,'sash');
      B(s*u,.521,-2.584,2.633,.129,.14,cream)
    }
    C(s*4.49,.437,-4.103,.09,.859,.09,iron);
    C(s*4.49,.869,-4.103,.954,.067,.954,cream);
    if(!lod){
      for(let k of sides){
        B(s*4.49+k*.819,.492,-4.103,.456,.091,.485,ironwork);
        B(s*4.49+k*1.029,.71,-4.103,.075,.597,.481,ironwork);
        B(s*4.49+k*.819,.213,-4.103,.278,.476,.305,ironwork)
      }
      C(s*4.49,.988,-4.103,.121,.174,.121,lime);
      C(s*4.49,1.078,-4.103,.093,.012,.093,0x774529)
    }
  }
  B(0,1.673,-2.576,2.508,3.349,.206,ironwork,'wood');
  B(0,2.171,-2.694,2.206,1.603,.122,0x567077,'sash');
  for(let x of [-5.714,0,5.714]){
    const r=x?.846:1.58;
    for(let j=0;j<10;j++){
      const p=i=>[x+cos(i*PI/10)*r,3.003+sin(i*PI/10)*.864,-5.61];
      rod(p(j),p(j+1),.094,ironwork)
    }
  }
  R(0,4.751,-5.598,1.334,1.375,4.633,cream,'wood',H);
  for(let s of sides)B(s*1.149,4.781,-6.282,2.806,.172,.169,ironwork,'wood',0,0,-s*.539);
  S(0,4.458,-6.285,2.729,.466,'THE  AVIARY',cream,ironwork)
}
const arcade=[];
for(let s of sides)arcade.push([s*3.248,-5.56,3.423,.113],[s*6.601,-5.56,.227,.227],[s*4.49,-4.103,2.099,1]);
register(ax,az,aa,12,aviary,arcade);
footprint('The Aviary',ax-sin(aa)*.151,az+cos(aa)*.151,13.652,5.269,6.58,aa);
// Willes Obelisk, seen between the paths just inside the Parade entrance.
function obelisk(lod){
  for(let j=0;j<3;j++)B(0,.068+j*.143,0,3.695-j*.45,.155,3.695-j*.45,cornice,'stone');
  B(0,1.254,0,1.931,1.743,1.931,0x8e8881,'stone');
  B(0,2.142,0,2.182,.258,2.182,granite,'stone');
  if(lod<2)for(let s of sides)for(let k of sides){
    C(s*.895,1.165,k*.895,.204,1.597,.204,granite,'stone');
    E(s*.895,1.931,k*.895,.377,.283,.385,cornice)
  }
  const g=0x9b9792;
  for(let i=0;i<4;i++){
    T(0,0,0,i*H);
    const a=[-.763,2.235,-.763],b=[.763,2.235,-.763],c=[.389,9.472,-.389],d=[-.389,9.472,-.389];
    G.tri(a,c,b,g,'stone');G.tri(a,d,c,g,'stone');G.tri(d,[0,10.18,0],c,g,'stone');
    P()
  }
  if(!lod)S(0,1.323,-.971,1.396,.303,'EDWARD WILLES',0x8e8881,iron)
}
register(25.82,-92.17,-2.762,11,obelisk,[[0,0,3.03,3.03]]);
// Geese balance on the downstream lip. On the water each pair follows a
// loop that fits the local banks, facing along its instantaneous tangent.
function bird(swan,time,near,standing){
  const back=swan?0xeee9df:0x806b56,chest=swan?0xf8f4ed:0xbaa891,
    neck=swan?0xf7f5ef:0x292728,w=swan?.34:.29,l=swan?.85:.694;
  E(0,.127,0,w*1.26,w,l,chest);
  E(0,.225,.062,w*1.23,w*.788,l*.955,back);
  if(near)for(let s of sides){
    E(s*w*.374,.213,.108,w*.536,.223,l*.878,swan?0xf6f4e8:0x604f41,'plain',-s*.178,-.152,s*.38);
    if(standing){
      C(s*.067,-.09,.04,.037,.164,.037,iron);
      E(s*.072,-.173,-.022,.087,.036,.178,iron)
    }
  }
  const bow=Math.max(0,sin(.413*time)-.862)*9;
  T(0,.178,-.313*l,sin(.796*time)*.321, -.039*sin(time)-bow);
  E(0,.192,-.052,.133,.512,.139,neck,'plain',0,-.215);
  if(swan)E(0,.45,-.079,.119,.354,.124,neck,'plain',0,.19);
  T(0,swan?.604:.436,swan?-.096:-.139,.213*cos(time*.612),-.159-.196*cos(time));
  E(0,0,0,.155,.162,.219,neck);
  E(0,-.019,-.137,.08,.071,.163,swan?0xdf6b20:0x252327,'plain',0,-.23);
  if(near){
    if(swan)E(0,.022,-.094,.1,.098,.094,iron);
    for(let s of sides){
      if(!swan)E(s*.063,-.033,.01,.049,.071,.099,0xfaf4e4);
      E(s*.067,.018,-.047,.021,.025,.029,0x111418)
    }
  }
  P();P()
}
function swim(x,z,a,t,near,swan){
  T(x,0,z,a);
  for(let s of sides){
    const u=.004+.003*sin(2*t);
    G.tri([s*.136,u,-.266],[s*.572,u,1.256],[s*.23,u,.265],0x98ada8);
    if(near)G.tri([s*.24,u+.002,.016],[s*.733,u+.002,1.68],[s*.411,u+.002,.487],0xb3c2b9)
  }
  T(0,-.047+.015*sin(t*2.3),0,0,.042*sin(t));
  bird(swan,t,near,false);
  P();P()
}
function pair(x,z,t,ox,oz,rx,rz,slope,swan){
  const d=hypot(x-ox,z-oz);
  if(d>49+rx)return;
  for(let j of [0,1]){
    const a=t*.067+j*.39,b=rx-j*1.61,c=rz-j*.58;
    const u=b*cos(a),du=-b*sin(a);
    swim(ox+u,oz+c*sin(a)+u*slope,atan2(du,-c*cos(a)-du*slope),t+j*6,d<31,swan)
  }
}
function draw(S){
  const {x,z}=S.view,d=hypot(x-bx,z-bz);
  if(hypot(x-cx,z-cz)<90)hands(S.hour);
  if(hypot(x-165,z+6)<55){
    T(px,0,pz,pa);
    for(let i=-1;i<=1;i++)pedalo(S.time,i);
    P()
  }
  pair(x,z,S.time+41,21,-.76,9.42,4.57,-.059,true);
  pair(x,z,S.time+13,137,-88.74,8.22,3.48,-.16,true);
  pair(x,z,S.time+21,101,-13.6,7.52,3.35,-.26,false);
  if(hypot(x-mx,z-mz)<42){
    T(mx,0,mz,ma);
    for(let a of [-.426,.029,.187,.373]){
      T(-5.5+2*a*a,.206,a*9.64,a*4.373-H);
      bird(false,S.time+21*a,true,true);
      P()
    }
    P()
  }
  if(d<87){
    T(bx,0,bz,ba);
    for(let i=0;i<4;i++)boat(S.time,i,d<42);
    P()
  }
}
window.leam={draw};
})();
