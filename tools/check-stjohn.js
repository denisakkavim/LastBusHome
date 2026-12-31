// Local world replay, no browser or network. Run with node tools/check-stjohn.js
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {plots,fixtures,surfaces,trees}=atlas.stjohn
const [church,bonds,school]=plots
assert.deepEqual(plots.map(p=>p.name),['St John the Baptist','Bond’s Hospital','Old Bablake'])
assert.equal(church.w,39)
assert(church.h>35&&church.yaw===0)
assert(bonds.z<church.z&&school.x<bonds.x)
assert.equal(trees.length,3)
const callbacks=[...world.cells.values()].flatMap(c=>c.models)
for(const f of surfaces)assert(callbacks.includes(f),'Detached feature')
for(const o of plots){
  assert(atlas.buildings.includes(o))
  assert(!rooms.all.some(q=>q.name===o.name),'Exterior now has a registered room. Revise this test.')
  assert.equal(callbacks.filter(f=>f.plot===o).length,1)
}
const other=[...world.trees,...world.parked,...world.fittings,...atlas.pois,...atlas.stops,...rooms.gates]
for(const o of [...plots,...fixtures]){
  assert(world.blocked(o.x,o.z,.03),'Lost collision '+JSON.stringify(o))
  for(const p of other){
    if(Math.abs(o.x-p.x)>50||Math.abs(o.z-p.z)>50)continue
    const q=rooms.local(o,p)
    assert(Math.abs(q.x)>o.w*.5+.276||Math.abs(q.z)>o.d*.5+.276,'Obstruction at '+[p.x,p.z])
  }
  // Check the full edges and centre for intrusion into roads.
  for(let i=0;i<=Math.ceil(o.w);i++)for(let k of [-1,0,1]){
    const a=i/Math.ceil(o.w)*o.w-o.w*.5,b=k*o.d*.5
    const p=rooms.worldPoint(o,a,b)
    assert(Number.isFinite(p.x)&&world.nearestRoad(p.x,p.z).gap>.2,'Road conflict at '+[p.x,p.z])
  }
}
for(const o of trees)assert(world.blocked(o.x,o.z,.03),'Missing tree trunk')
assert.equal(fixtures.length,16)
const route=[[1054,-5986.45],[1054,-5991.2],[1043.59,-5991.2],[1043.59,-5992.47],[1043.59,-5991.2],
  [1039,-5991.2],[1039,-6030.6],[1023.5,-6030.6],[1023.5,-6035.6],[1075,-6035.6]]
let distance=0
for(let i=1;i<route.length;i++){
  const [x,z]=route[i-1],[u,v]=route[i],d=Math.hypot(x-u,z-v)
  for(let s=0;s<=d;s+=.09){
    const a=x+(u-x)*s/d,b=z+(v-z)*s/d
    assert(!world.blocked(a,b,.37),'Lost footway at '+[a,b])
  }
  distance+=d
}
// The outside 2018 clock should agree with game time at noon and at
// half three. Isolate its four pairs from other dynamic furniture.
function hands(hour,far=false){
  G.begin()
  leam.draw({view:{x:far?850:1054,z:-5991},hour,time:0})
  const b=G.end().box||[],p=[]
  for(let i=0;i<b.length;i+=16){
    if(Math.abs(b[i+12]-1062.423)<5.45&&Math.abs(b[i+14]+6006.5)<5.45&&Math.abs(b[i+13]-26.544)<1)
      p.push(b.slice(i,i+16))
  }
  return p
}
assert.equal(hands(15,true).length,0)
const noon=hands(12),half=hands(15.5)
assert.equal(noon.length,8)
assert.equal(half.length,8)
for(let i=0;i<8;i+=2){
  assert(noon[i][5]>1.11&&noon[i+1][5]>1.71)
  assert(half[i][5]<-.28&&half[i+1][5]<-1.71)
}
// The four dials must remain visible on the skyline even once
// individual lancet mouldings are dropped.
const labels=G.labels.length,counts=[],caps=[450,225,80]
for(let lod=0;lod<3;lod++){
  let n=0,triangles=0
  for(const f of surfaces){
    G.begin();f(lod)
    const b=G.end()
    G.begin();f(lod)
    assert.deepEqual(G.end(),b,'Site changed between visits')
    if(f.plot){
      G.begin();building(f.plot,lod)
      assert.deepEqual(G.end(),b,'Building query differs from street')
    }
    if(f.plot===church){
      assert.equal(b.guildDial.length,16*4)
      if(!lod){
        assert.equal(b.guildArch6.length,16)
        assert(Math.abs(b.guildArch6[12]-1041)<.21,'West window moved')
        assert.equal(b.guildArch1.length,32)
      }
    }
    for(const [key,m] of Object.entries(b)){
      assert(m.every(Number.isFinite)&&G.meshes[key].every(Number.isFinite))
      const count=m.length/16
      n+=count
      triangles+=count*G.meshes[key].length/18
    }
  }
  assert(n+noon.length<=caps[lod],'Cost at level '+lod+' is '+(n+noon.length))
  counts.push(n+' static / '+triangles+' triangles')
}
assert(G.labels.length-labels<=3)
console.log('St John’s · '+counts.join(' · ')+' · 8 clock hands · '+distance.toFixed(1)+' m sampled')
