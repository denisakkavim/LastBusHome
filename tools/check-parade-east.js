// node tools/check-parade-east.js · East Parade, from Clarendon to Regent Court.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const plots=atlas.buildings.filter(b=>b.type==='shops'&&Math.abs(b.x+55.1)<.11&&
  b.d===14&&b.z< -255&&b.z> -480&&b.yaw===-Math.PI/2).sort((a,b)=>a.z-b.z)
assert.equal(plots.length,5,'Recheck the five shop rows in game/parade-east.js')
function batch(b,lod){
  G.begin()
  building(b,lod)
  return G.end()
}
const samples=[]
const fittings=new Set(['Mac','Last','Bag','Boot','Wash','Velvet'].map(k=>'parade'+k))
const present=new Set()
let vertices=0
for(let lod=0;lod<=2;lod++){
  let parts=0,triangles=0
  for(const b of plots){
    const buffers=batch(b,lod)
    assert.deepEqual(buffers,batch(b,lod),'Unstable frontage at '+b.z)
    for(const [kind,mesh] of Object.entries(buffers)){
      assert(mesh.every(Number.isFinite),kind)
      parts+=mesh.length/16
      triangles+=mesh.length/16*G.meshes[kind].length/18
      if(!fittings.has(kind))continue
      assert.equal(lod,0,kind+' must be omitted at distance')
      present.add(kind)
      // Transform each corner as the vertex shader does. A rotated
      // boot can overhang its stand even if the transform origin fits.
      const form=G.meshes[kind],face=b.x-b.d/2
      for(let j=0;j<mesh.length;j+=16)for(let v=0;v<form.length;v+=6){
        const x=mesh[j+12]+form[v]*mesh[j]+form[v+1]*mesh[j+4]+form[v+2]*mesh[j+8]
        const y=mesh[j+13]+form[v]*mesh[j+1]+form[v+1]*mesh[j+5]+form[v+2]*mesh[j+9]
        // The display forms in Fabulous face into the Lower Arcade,
        // a quarter turn from the ones in H. Samuel on the street.
        let depth=x-face
        if(kind==='paradeVelvet'&&b.z===-327.5){
          const z=mesh[j+14]+form[v]*mesh[j+2]+form[v+1]*mesh[j+6]+form[v+2]*mesh[j+10]
          depth=atlas.priorsGate.lower.z0+.224-z
        }
        assert(depth>0&&depth<.504&&y>.49&&y<2.399,kind+' outside the case at '+[depth,y,b.z])
        vertices++
      }
    }
  }
  samples.push({lod,parts,triangles,bytes:parts*64})
}
assert.deepEqual(present,fittings,'Missing display form')
console.log(vertices,'merchandise vertices within the close display cases')
assert(samples[2].parts<samples[1].parts&&samples[1].parts<samples[0].parts)
const names=new Set(G.labels.map(a=>a[0]))
for(const sign of ['ORIENTAL STAR','Boots','M O N S O O N','LLOYDS BANK','TIMPSON','L’OCCITANE','Clarks','Zizzi'])
  assert(names.has(sign),'Missing '+sign)
for(const [x,z] of [[-62.71,-474.32],[-62.72,-459.57],[-62.41,-343.18],
  [-62.77,-311.96],[-60,-307.44],[-49,-307.41],[-59,-289.18]])
  assert(world.blocked(x,z,.02),'Unprotected step, porch or rail at '+x+', '+z)
// Static foot clearance only. Crossings are live in the game.
let clear=0
for(const x of [-63.32,-64.7])for(let j=0;j<=4240;j++){
  const z=-476+j*.05
  assert(!world.blocked(x,z,.25),'Obstructed promenade at '+x+', '+z)
  clear++
}
console.table(samples)
console.log(plots.length,'east Parade rows, 7 collision contacts and',clear,'clear samples.')
