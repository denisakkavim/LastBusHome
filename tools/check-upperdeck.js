// node tools/check-upperdeck.js • model-space contracts with the bus rider
'use strict';
const assert=require('node:assert/strict');
require('./test-world.js');
bus.init(world.nodes,world.route);
const near=(a,b)=>Math.abs(a-b)<1e-5;
for(const [from,to] of [['Parade','University Interchange'],['University Interchange','Coventry Station']]){
  bus.init(world.nodes,world.route);
  const c=bus.call(from,to);
  Object.assign(c,{boarded:true,interior:true,x:0,z:0,yaw:0});
  bus.cars.splice(0,bus.cars.length,c);
  for(const lit of [false,true]){
    let draws=0;
    global.game=lit?{deck:{draw(bus){assert.equal(bus,c);draws++},stopping(){return true}}}:undefined;
    G.begin();bus.draw({x:0,z:0});
    const batch=G.end();
    let n=0,tris=0;
    for(const [type,instances] of Object.entries(batch)){
      assert.equal(instances.length%16,0);
      assert(instances.every(Number.isFinite));
      n+=instances.length/16;
      tris+=instances.length/16*(G.meshes[type].length/18);
    }
    function parts(type){
      const a=batch[type];
      return Array.from({length:a.length/16},(_,i)=>a.slice(i*16,(i+1)*16));
    }
    const letters=parts('sign').map(a=>({a,text:G.labels[a[15]>>>5][0],ink:G.labels[a[15]>>>5][2]}));
    for(const str of [c.route,'NO STANDING UPSTAIRS','STOPPING','Next stop  •  '+c.nextStop]){
      const sign=letters.find(l=>l.text===str);
      assert(sign,str);
      assert(sign.a[10]<-.99&&sign.a[14]<-4.9&&sign.a[13]>2.92,'front sign facing inward');
      if(str==='STOPPING')assert.equal(sign.ink>>>16>150,lit);
    }
    const seats=parts('ruck').filter(a=>near(a[13],2.925));
    assert.equal(seats.length,24);
    for(const x of [-.97,-.49,.49,.97])for(let j=0;j<6;j++){
      const z=-3.87+1.51*j;
      const seat=seats.find(a=>near(a[12],x)&&near(a[14],z));
      assert(seat);
      assert(Math.abs(2.925+.217*seat[5]-2.982)<.001);
      assert(parts('ruck').some(a=>near(a[12],x)&&near(a[14],z+.26)));
    }
    assert.equal(draws,lit?1:0);
    console.log(c.route,lit?'bell on':'bell off',n+' instances',tris+' triangles',n*64+' B');
  }
}
