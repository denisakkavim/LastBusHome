// Old Town's industrial edge and the Grand Union frontage. See SOUTH.md.
(() => {
'use strict';
const {box:B,ball:E,cyl:C,roof:R,push:T,pop:P,sign:L}=G;
const {PI,sin,cos,hypot,atan2}=Math,H=PI/2,sides=[-1,1];
const dark=0x242729,rail=0x2a423c,slate=0x4b4b50,wood=0x7e4e35,glass=0x324758,brick=0x873f33,
  rust=0x783f2e,clay=0xaa6248,cream=0xf5eacf,amber=0xd4a449,steel=0x959184,stone=0xafa191;
function fit(x,z,yaw,r,model){
  world.feature(x,z,r,lod=>{T(x,0,z,yaw);model(lod);P()})
}
// The existing bridge model depicts Victoria Bridge. Keep its roadway here,
// but give both canal bridges their own enclosed parapets and painted nosings.
const original=worldArt.street;
const crossings=world.segments.filter(s=>s.road.kind==='bridge'&&s.z>320&&s.z<377);
worldArt.street=function(s,lod){
  if(!crossings.includes(s))return original(s,lod);
  original({...s,road:{...s.road,kind:'street'}},lod)
};
for(const s of crossings){
  const no=s.x>0?'40':'41',width=s.w/2+2.52,half=s.l/2-2.5;
  for(const k of sides){
    const p=world.point(s,k*width,0);
    world.addBlock(p.x,p.z,.37,2*half,s.yaw);
    fit(p.x,p.z,s.yaw+H,half+1,lod=>{
      B(0,.314,0,half*2,.68,.39,no==='40'?cream:brick,'brick');
      B(0,.68,0,half*2,.13,.424,stone,'stone');
      B(0,1.307,0,half*2,.076,.11,dark,'metal');
      B(0,.91,0,half*2,.039,.08,rail,'metal');
      if(lod<2){
        const count=Math.ceil(half*2/1.65),inc=half*2/count;
        for(let j=0;j<=count;j++){
          const x=j*inc-half;
          B(x,.993,0,.09,.73,.09,rail,'metal');
          if(j===0||j===count){
            B(x,.667,0,.59,1.31,.6,brick,'brick');
            B(x,1.37,0,.67,.138,.67,stone,'stone')
          }
          if(j===count||lod)continue;
          for(let q=1;q<8;q++)B(x+q*inc/8,1.01,0,.026,.566,.027,rail,'metal')
        }
        for(const t of sides){
          C(0,.72,t*.247,.88,.073,.562,dark,'metal',0,H);
          L(0,.719,t*.291,.525,.366,no,dark,cream,t===1?PI:0)
        }
      }
    })
  }
}
// Narrowboat on the mooring line. Local X is bow to stern, -Z faces town.
function mooring(x,z,yaw,name,coat,accent){
  fit(x,z,yaw,11,lod=>{
    B(0,.213,0,14.85,.58,2.08,dark,'metal');
    for(const s of sides)C(s*7.405,.216,0,2.21,.58,2.083,dark,'metal');
    B(.28,.49,0,13.42,.28,2.049,coat,'metal');
    B(.12,1.265,0,13.26,1.372,1.88,coat,'metal');
    B(.12,2.013,0,13.321,.125,1.97,cream);
    B(.12,2.074,0,13.351,.035,1.79,steel,'metal');
    for(const s of sides){
      B(.1,.617,s*.998,13.79,.082,.091,accent,'metal');
      B(.12,1.854,s*.945,13.21,.068,.036,accent);
      B(.12,.865,s*.947,13.21,.039,.036,accent);
      B(.15,.38,s*1.045,14.858,.13,.059,rust,'metal');
      if(lod>1)continue;
      for(const u of [-5.39,-3.61,-1.82,.305,2.13]){
        B(u,1.4,s*.954,1.06,.714,.063,cream,'metal');
        B(u,1.4,s*.97,.978,.633,.045,glass,'darkglass');
        B(u,1.456,s,1.028,.025,.041,cream)
      }
      C(3.71,1.41,s*.96,.476,.077,.476,amber,'metal',0,H);
      C(3.71,1.41,s,.402,.034,.402,glass,'darkglass',0,H);
      B(5.269,1.385,s*.972,2.14,.846,.07,accent);
      L(5.27,1.393,s*1.013,1.86,.394,name,accent,cream,s===1?PI:0);
      B(s*6.764,1.278,0,.17,1.32,.92,wood,'wood');
      B(s*6.845,1.531,0,.045,.59,.725,glass,'darkglass');
      C(s*7.95,.681,0,.141,.42,.141,steel,'metal');
      C(s*7.95,.902,0,.24,.052,.24,cream,'metal');
      if(!lod)for(const u of [-6.35,-3.25,.34,4.5,6.57]){
        C(u,.454,1.076*s,.19,.682,.199,dark,'metal',0,0,.17);
        B(u,.851,1.033*s,.034,.211,.034,steel)
      }
    }
    C(-4.6,2.473,.417,.24,.83,.24,dark,'metal');
    C(-4.6,2.919,.417,.298,.109,.298,amber,'metal');
    if(lod>1)return;
    for(const u of [-3.41,1.28,3.85]){
      C(u,2.175,0,.249,.166,.249,amber,'metal');
      E(u,2.269,0,.434,.13,.433,amber,'metal')
    }
    B(-1.431,2.207,0,1.613,.217,1.316,wood,'wood');
    B(-1.431,2.33,0,1.559,.065,1.278,glass,'glass');
    for(const u of [4.13,5.08,6.047]){
      C(u,2.248,-.437,.391,.315,.391,clay);
      if(!lod)for(let j=0;j<7;j++){
        const x=u+.172*cos(j*2.71),z=-.437+.18*sin(j*2.71),h=2.452+.073*sin(j*2.34);
        G.tri([x-.317,h-.184,z+.09],[x+.317,h-.184,z-.128],[x,h+.397,z],0x596324,'leaf');
        if(j%3===0)E(x,h+.041,z,.103,.079,.104,0xac3934,'cloth')
      }
    }
    B(7.738,1.13,0,1.021,.059,.056,amber,'metal');
    B(8.188,.831,0,.064,.511,.076,amber,'metal')
  })
}
mooring(-44,340.61,.1253,'ALBION',0x193e57,0x9f302c);
mooring(-129,343.51,.026,'LAUREL',0x225041,0xb38a3d);
mooring(49,356.98,.1253,'ECHO',0x833532,0x254154);
mooring(106,356.69,.051,'VESPER',0x2a3545,0x8f342a);
// Albion Row's screened yard, beside the west approach to the cafés.
fit(-46,328,.115,32,lod=>{
  B(0,1.03,0,56,2.08,.172,brick,'brick');
  B(0,2.138,0,56,.15,.234,slate,'stone');
  if(lod===2)return;
  const rand=G.rand(3102);
  for(let j=-7;j<=7;j++){
    B(3.87*j,1.184,0,.334,2.32,.332,brick,'brick');
    B(3.87*j,2.394,0,.394,.143,.4,stone);
    // Irregular trails of ivy breaking the roofline over the brickwork.
    for(let i=0;i<(lod?3:14);i++){
      const x=3.87*j+rand()*3.2-1.6,y=.819+rand()*1.61,w=.33+rand()*.987;
      G.tri([x-w,y-.66,.376],[x+w,y-.72,.361],[x+.124,y+1.243,.257],
        [0x354423,0x637334,0x57682a][i%3],'leaf')
    }
  }
  B(0,1.361,-4.69,50.22,2.803,.213,0x6d7777,'metal');
  for(let j=-6;j<=6;j++){
    B(3.87*j,1.465,-4.69,.174,2.894,.367,dark,'metal');
    B(3.87*j,2.813,-4.72,3.88,.146,.382,slate,'metal')
  }
});
world.addBlock(-46,328,56,.29,.115);
world.addBlock(-45.46,323.34,50.22,.14,.115);
// Hardstanding and the foundry’s long red-brick frontage south of the canal.
fit(208,389,.047,53,lod=>{
  B(0,3.867,0,87,7.812,19,brick,'brick');
  B(0,7.703,0,87.15,.473,19.16,slate,'metal');
  for(let j=-5;j<6;j++){
    B(j*7.78,3.779,-9.544,.879,7.674,.29,clay,'brick');
    B(j*7.78,8.167,0,.673,1.191,11,slate,'metal');
    for(const k of [-1,1]){
      const x=j*7.78+k*1.754;
      B(x,4.224,-9.541,2.764,4.945,.139,glass,'sash');
      if(!lod){
        B(x,1.734,-9.749,2.994,.143,.428,stone);
        B(x,6.843,-9.71,3.04,.351,.325,clay,'brick');
        B(x,4.266,-9.631,.12,4.973,.163,rail,'metal')
      }
    }
  }
  if(!lod){
    B(.13,6.312,-9.85,15.684,2.537,.291,cream);
    L(.13,6.33,-10.01,15.21,2.13,'RANGEMASTER',cream,dark);
    C(31.94,11.45,1.237,1.614,11.24,1.614,steel,'metal');
    C(31.94,17.1,1.237,1.84,.392,1.84,dark,'metal')
  }
});
world.addBlock(208,389,87,19,.047);
atlas.buildings.push({x:208,z:389,w:87,d:19,yaw:.047,h:7.91,type:'industrial',seed:1909,name:'Rangemaster'});

// The narrow strip of ground between front gates and kerb was grass on
// each long row. Keep the ground plane continuous beneath the thresholds.
const streets=new Set(['Clemens Street','High Street','Brunswick Street','Ranelagh Terrace','Claremont Road','Grove Place','Shrubland Street','Ranelagh Street','Clarence Street','Aylesford Street','St John’s Road','St George’s Road']);
for(const b of atlas.buildings)if(streets.has(b.south)){
  const edge=rooms.worldPoint(b,0,-b.d/2);
  fit(edge.x,edge.z,b.yaw,b.w/2+3,lod=>{
    B(0,.035,-1.35,b.w+.075,.128,3.33,0x988e81,'paving');
    if(!lod&&b.type==='terrace'){
      // A different life to the same gable. Drainpipes and a little side light.
      for(const side of sides){
        const p=rooms.worldPoint(b,side*(b.w/2+.78),0);
        if(world.blocked(p.x,p.z,.25))continue;
        T(side*(b.w/2+.038),0,b.d/2,side*H);
        B(0,4.52,0,1.19,1.38,.091,glass,'sash');
        B(0,3.768,-.106,1.331,.134,.264,stone,'stone');
        B(0,5.27,-.066,1.34,.12,.15,brick,'brick');
        C(2.864,3.04,-.157,.126,6.19,.126,rail,'metal');
        for(const y of [.61,3.41,5.69])C(2.864,y,-.157,.17,.093,.17,dark,'metal');
        P()
      }
    }
  })
}
// Ropes, mooring irons and the coping stones by the towpath.
function line(a,b,width,colour){
  const [x,y,z]=a,[u,v,w]=b;
  C((x+u)/2,(y+v)/2,(z+w)/2,width,hypot(u-x,v-y,w-z),width,colour,'wood',
    atan2(w-z,u-x),0,-atan2(hypot(u-x,w-z),v-y))
}
for(const [x,z,yaw,gap] of [[-44,340.61,.1253,3.21],[49,356.98,.1253,3.41],[106,356.69,.051,3.18]]){
  fit(x,z,yaw,12,lod=>{
    if(lod>1)return;
    for(const s of sides){
      const a=[s*7.95,.847,0],b=[s*9.4,.225,-gap],mid=[s*8.77,.413,-gap*.51];
      line(a,mid,.037,0xad8b5b);line(mid,b,.037,0xad8b5b);
      C(b[0],.11,b[2],.193,.361,.193,dark,'metal');
      C(b[0],.309,b[2],.3,.093,.3,dark,'metal')
    }
  });
}
for(const [x,z,w,yaw] of [[-172,332.77,140,.026],[-39,338.29,76,.1253],[41,348.37,44,.1253],[131,354.395,127,.051]]){
  fit(x,z,yaw,w/2+1,lod=>{
    B(0,-.078,0,w,.23,.78,0x8d735d,'stone');
    if(!lod)for(let i=0;i<w-1;i+=1.25){
      B(i-w/2+.62,.043,0,1.22,.082,.76,0xa19479,'stone');
      if((i*4)%20===0)C(i-w/2+.62,.095,-.16,.098,.029,.098,dark,'metal')
    }
  });
}
// Spaced to leave the long sightline towards the railway. Fixed seeds so
// the tree that a player knows is still there on the way back.
const trees=[[-123,322,10],[-98,326,9],[-72,327,11],[-64,328,9],[-33,332,13],[-23,333.5,8],
  [37,340,11],[48,341,8],[71,342,12],[91,345,8],[117,347,13],[-119,352,14],[-102,352,12],
  [-73,354,12],[-69,359,8],[-48,359,13],[-29,364,14],[-5,365,11],[1,369,8],[26,366,12],
  [33,370,8],[56,369,9],[70,368,12],[90,372,10],[114,375,13],[139,375,9],[160,375,8],
  [25,474,10],[-23,436,8],[-34,448,8],[12,483,9],[45,621,12],[37,583,11],
  [136,475,10],[114,550,12],[94,650,9],[138,584,13],[-89,632,10],[-85,482,9],
  [-133,396,11],[-128,405,10],[-157,426,13],[-189,451,14],[-199,472,11],
  [-173,305,9],[-69,294,9],[91,263,9],[145,264,12]];
for(const [x,z,h] of trees){
  if(world.blocked(x,z,.95)||!world.furniture('tree',x,z,h*.032,h*.032))continue;
  world.feature(x,z,h,lod=>worldArt.tree(x,z,h,(x*3+z*2357)|0,lod));
}
// Railway utility steel girder skins below the station throat.
// Reuse the actual elevated tracks above so trains and portals stay matched.
for(const [x,z,yaw,width] of [[9,273,0,15.61],[-76.3,264.45,.119,16.24]]){
  fit(x,z,yaw,13,lod=>{
    for(const s of sides){
      B(s*(width/2-.98),.023,0,2.7,.149,13.74,0x8f8b84,'paving');
      T(0,0,s*2.897,s>0?PI:0);
      B(0,4.921,0,width+1.5,1.17,.21,0x2a494f,'metal');
      for(const y of [4.356,5.46])B(0,y,0,width+1.68,.149,.413,0x496467,'metal');
      B(0,4.363,-.213,width+1.37,.136,.036,amber);
      if(!lod){
        for(let i=-7;i<=7;i++){
          B(i,4.92,-.111,.131,1.086,.174,0x5b7773,'metal');
          for(const y of [4.51,5.262])C(i,y,-.22,.067,.06,.067,dark,'metal',0,H)
        }
      }
      P()
    }
    for(const k of sides){
      const at=k*(width/2+.483);
      B(at,2.2,0,.976,4.448,5.983,brick,'brick');
      B(at,4.184,0,1.18,.377,6.47,stone,'stone');
      B(at,.502,0,1.123,1.06,6.167,0x635051,'brick')
    }
  });
  for(const k of sides)world.addBlock(x+k*(width/2+.483)*cos(yaw),z+k*(width/2+.483)*sin(yaw),1.08,6.191,yaw)
}
})();
