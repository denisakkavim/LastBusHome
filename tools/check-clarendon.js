// Keep the public square passable, including the gap in the existing hedge.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const cx=-367.7,cz=-521.81
const lots=atlas.buildings.filter(b=>b.squareSide)
assert.deepEqual(lots.map(b=>b.squareSide).sort(),['east','north','south','west'])
assert.deepEqual(atlas.roads.find(r=>r.name==='Clarendon Square').points,[[-340,-547],[-340,-486]])
const park=atlas.parks.find(p=>p.name==='Clarendon Square Gardens')
assert(park&&!park.trees)
const objects=world.fittings.filter(p=>p.x< -347.5&&p.x>= -388.6&&p.z>= -541.4&&p.z<= -502)
for(const [kind,num] of Object.entries({tree:8,bench:4,lamp:4,hedge:7})){
  const props=objects.filter(p=>p.kind===kind)
  assert.equal(props.length,num,kind)
  for(const p of props)assert(world.blocked(p.x,p.z,.08))
}
let steps=0
function walk(points){
  for(let i=1;i<points.length;i++){
    const [ax,az]=points[i-1],[bx,bz]=points[i],dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz)
    const n=Math.ceil(len*8)
    for(let j=0;j<=n;j++)for(const off of [-.55,0,.55]){
      const x=cx+ax+j*dx/n+off*dz/len,z=cz+az+j*dz/n-off*dx/len
      assert(!world.blocked(x,z,.273),'Blocked at '+[x,z]);steps++
    }
  }
}
walk([[-10,-16],[10,-16],[13,-15],[15,-13],[16,-10],[16,10],[15,13],[13,15],[10,16],[-10,16],[-13,15],[-15,13],[-16,10],[-16,-10],[-15,-13],[-13,-15],[-10,-16]])
walk([[16,0],[27.7,0]])
walk([[0,-16],[0,-26]])
walk([[0,16],[0,25]])
walk([[-16,-10],[-45,-10]])
walk([[27.7,-25.19],[27.7,35.81]])
const costs=[]
for(let lod=0;lod<3;lod++){
  G.begin()
  for(const b of lots){
    assert(world.blocked(b.x,b.z,.265),b.squareSide)
    building(b,lod)
  }
  const batch=G.end()
  assert(Boolean(batch.clarSash)===(lod===0)&&Boolean(batch.clarTent)===(lod!==2))
  let parts=0,tris=0
  for(const [mesh,items] of Object.entries(batch)){
    assert(items.every(Number.isFinite))
    parts+=items.length/16
    tris+=items.length/16*G.meshes[mesh].length/18
  }
  costs.push({lod,parts,tris})
}
assert(costs[0].parts>costs[1].parts&&costs[1].parts>costs[2].parts)
console.log(objects.length+' solid garden details, '+steps+' walking probes and '+lots.length+' lots')
console.table(costs)
