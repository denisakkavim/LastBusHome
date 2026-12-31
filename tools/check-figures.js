// node tools/check-figures.js
// An omitted position in the hat fitting once made a hair colour become a
// depth in metres. All the matrices were finite, but the Parade disappeared.
// Test the drawn vertex positions as well as transform sizes and part budgets.
'use strict';
const assert=require('node:assert/strict');
require('./test-world.js');
const castSeeds={player:18,Immy:24,Dev:31,Ruth:65,Mal:57};
const poses=[
  {speed:0},{speed:0,social:true,rest:2},{speed:1.6,umbrella:true},
  {speed:1.9},{speed:3.7},{speed:5.2,umbrella:true},
  {speed:4.1,air:.74,jump:.01},{speed:2,air:.48,jump:-2.1,umbrella:true}
];
let count=0;
const peak={};
function inspect(p,lod,who){
  G.begin();cast.person(p,lod);
  const desc=who+' seed='+p.seed+' speed='+p.speed+' lod='+lod+(p.prop?' '+p.prop:'');
  let top=-Infinity,parts=0;
  for(const [mesh,a] of Object.entries(G.end())){
    const verts=G.meshes[mesh];
    assert.equal(a.length%16,0,desc+' '+mesh+' has incomplete transforms');
    assert(a.every(Number.isFinite),desc+' '+mesh+' has a non-finite transform');
    parts+=a.length/16;
    for(let i=0;i<a.length;i+=16){
      for(let k=0;k<12;k++)if(k%4!==3&&Math.abs(a[i+k])>4){
        assert.fail(desc+' '+mesh+' transform scale exceeds four ('+a[i+k]+')')
      }
      const x0=a[i+12]-p.x,y0=a[i+13]-p.y,z0=a[i+14]-p.z;
      // Instance matrices are column-major with colour packed into row four.
      for(let j=0;j<verts.length;j+=6){
        const x=verts[j],y=verts[j+1],z=verts[j+2];
        const X=x0+x*a[i]+y*a[i+4]+z*a[i+8];
        const Y=y0+x*a[i+1]+y*a[i+5]+z*a[i+9];
        const Z=z0+x*a[i+2]+y*a[i+6]+z*a[i+10];
        if(!(Math.abs(X)<1.8&&Math.abs(Z)<1.8&&Y>-.19&&Y<3.5)){
          assert.fail(desc+' '+mesh+' vertex escaped the figure at '+[X,Y,Z].join(', '))
        }
        top=Math.max(top,Y);
      }
    }
  }
  assert(parts>0&&parts<=[160,45,10][lod],desc+' outside part budget with '+parts);
  assert(top>1.35+p.air,desc+' lost head or jump height');
  peak[who][lod]=Math.max(peak[who][lod],parts);
  count++;
  return parts;
}
for(const who of ['crowd',...Object.keys(castSeeds)]){
  peak[who]=[0,0,0];
  const seeds=who==='crowd'?[...Array(192).keys(),4123,65535]:[castSeeds[who]];
  for(const seed of seeds)for(let i=0;i<poses.length;i++){
    const angle=seed*.19+i*.77;
    const p=Object.freeze({x:-65.3,z:-189,y:.12,yaw:angle,seed,phase:angle*2,
      role:['player','crowd'].includes(who)?undefined:who,player:who==='player',
      air:0,jump:0,...poses[i]});
    for(let lod=0;lod<3;lod++)inspect(p,lod,who);
  }
}
// At dialogue distance the umbrella shares a budget with Ruth’s props.
// Keep a hand free for each object, even when replaying the other route.
for(const [role,prop] of [['Ruth','notice'],['Ruth','rota'],['Mal','flask'],
                         ['Dev','cups'],['Immy','ticket'],['Immy','suitcase']]){
  for(const umbrella of role==='Ruth'?[false,true]:[false]){
    const p={role,seed:castSeeds[role],x:-65.3,z:-189,y:.12,phase:.5,yaw:1.27,
             speed:0,air:0,social:true,rest:2,umbrella};
    const ordinary=inspect(p,0,role);
    assert.notEqual(inspect({...p,prop},0,role),ordinary,role+' missing '+prop);
  }
}
// Carry the physical parcel through the same poses, including the umbrella.
global.game={};
require('../game/delivery.js');
const order={colour:0x397241,reach:0};
for(const pose of poses){
  const p={player:true,seed:18,x:-65.3,z:-189,y:.12,phase:1.5,yaw:1.27,air:0,...pose};
  game.delivery.carrying=()=>null;
  const ordinary=inspect(p,0,'player');
  game.delivery.carrying=()=>order;
  for(const reach of [0,.6,1]){
    order.reach=reach;
    assert.equal(inspect(p,0,'player'),ordinary+8,'Expected one takeaway in Jo’s hand');
  }
}
for(const seed of [61,88,94]){
  const p={seed,x:-65.3,z:-189,y:.12,phase:1.5,yaw:1.27,air:0,staff:true,social:true,rest:1,speed:0};
  const ordinary=inspect(p,0,'crowd');
  for(const hail of [.1,.55,1])inspect({...p,hail},0,'crowd');
  assert.equal(inspect({...p,customer:{...order,parcel:true}},0,'crowd'),ordinary+8,'Expected one collected parcel');
}
console.table(peak);
console.log(count+' figure poses passed geometry bounds and part budgets');
