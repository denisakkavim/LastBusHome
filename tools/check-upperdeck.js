// node tools/check-upperdeck.js • camera, passenger and model contracts
'use strict';
const assert=require('node:assert/strict');
require('./test-world.js');
const near=(a,b)=>Math.abs(a-b)<1e-5;
function parts(batch,type){
  const a=batch[type];
  return Array.from({length:a.length/16},(_,i)=>a.slice(i*16,(i+1)*16));
}
function letters(batch){
  return parts(batch,'sign').map(a=>({a,text:G.labels[a[15]>>>5][0],ink:G.labels[a[15]>>>5][2]}));
}
function stats(batch){
  let n=0,tris=0;
  for(const [type,instances] of Object.entries(batch)){
    assert.equal(instances.length%16,0);
    assert(instances.every(Number.isFinite));
    n+=instances.length/16;
    tris+=instances.length/16*(G.meshes[type].length/18);
  }
  return {n,tris};
}
// Trace the sightline to the sign through the box meshes in local space.
// A sign facing the seat can still be hidden by the shelf or the lights.
function occludes(box,target){
  const eye=[-.56,3.48,-3.93];
  let lo=0,hi=1;
  for(const k of [0,4,8]){
    let p=0,v=0,r=0;
    for(let j=0;j<3;j++){
      const u=box[k+j];
      p+=(eye[j]-box[12+j])*u;
      v+=(target[j]-eye[j])*u;
      r+=u*u*.5;
    }
    if(Math.abs(v)<1e-10){
      if(Math.abs(p)>r)return false;
      continue;
    }
    const a=(-r-p)/v,b=(r-p)/v;
    lo=Math.max(lo,Math.min(a,b));
    hi=Math.min(hi,Math.max(a,b));
    if(hi<lo)return false;
  }
  return true;
}
for(const [from,to] of [['Parade','University Interchange'],['University Interchange','Coventry Station'],
    ['Pool Meadow','University Interchange'],['University Interchange','Parade']]){
  bus.init(world.nodes,world.route);
  const c=bus.call(from,to);
  Object.assign(c,{boarded:true,interior:true,x:0,z:0,yaw:0});
  bus.cars.splice(0,bus.cars.length,c);
  for(const lit of [false,true]){
    let draws=0;
    global.game=lit?{deck:{draw(bus){assert.equal(bus,c);draws++},stopping(){return true}}}:undefined;
    G.begin();bus.draw({x:0,z:0});
    const batch=G.end(),signs=letters(batch),boxes=parts(batch,'box');
    const {n,tris}=stats(batch);
    for(const str of [c.route,'NO STANDING UPSTAIRS','STOPPING','Next stop  •  '+c.nextStop]){
      const sign=signs.find(l=>l.text===str);
      assert(sign,str);
      const {a}=sign;
      assert(a[10]<-.99&&a[14]<-4.9&&a[13]>2.92,'front sign facing inward');
      if(str==='STOPPING')assert.equal(sign.ink>>>16>150,lit);
      for(const u of [-.43,0,.43])for(const v of [-.4,0,.4]){
        const target=[0,1,2].map(j=>a[12+j]+u*a[j]+v*a[4+j]);
        assert(!boxes.some(b=>occludes(b,target)),'hidden lettering on '+str+' at '+u+','+v);
      }
    }
    assert.equal(signs.some(s=>s.text==='The Boar'),from==='Parade');
    const upholstery=parts(batch,'ruck');
    const seats=upholstery.filter(a=>near(a[13],2.925));
    assert.equal(seats.length,24);
    for(const x of [-.97,-.49,.49,.97])for(let j=0;j<6;j++){
      const z=-3.87+1.51*j;
      const seat=seats.find(a=>near(a[12],x)&&near(a[14],z));
      assert(seat);
      assert(Math.abs(2.925+.217*seat[5]-2.982)<.001);
      assert(upholstery.some(a=>near(a[12],x)&&near(a[14],z+.26)));
    }
    assert.equal(draws,lit?1:0);
    console.log(c.route,from,lit?'bell on':'bell off',n+' instances',tris+' triangles',n*64+' B');
  }
  delete global.game;
  c.interior=false;
  for(const lod of [0,1,2]){
    G.begin();cast.car(c,lod);
    const batch=G.end();
    assert(stats(batch).n<=[160,45,10][lod],'boarded model exceeds vehicle budget at '+lod);
    if(!lod)for(const k of [-1,1]){
      const badge=letters(batch).find(l=>l.text===c.route&&k*l.a[12]>1.26);
      assert(badge&&k*badge.a[8]<-.99,'side route facing out');
    }
  }
}
