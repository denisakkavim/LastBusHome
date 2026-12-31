// node tools/check-regency.js · same rendered structures and route graph as the launcher.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const shop=name=>atlas.pois.find(o=>o.name===name)
const road=name=>atlas.roads.find(r=>r.name===name)
const priors=road('Royal Priors'),court=road('Regent Court'),point=priors.points.at(-1)
assert.deepEqual(point,court.points.at(-1))
assert(road('Regent Street').points.some(([x,z])=>x===point[0]&&z===point[1]))
let samples=0
for(const r of [priors,court]){
  assert.equal(r.kind,'path')
  for(let k=1;k<r.points.length;k++){
    const [x,z]=r.points[k-1],[u,v]=r.points[k],dx=u-x,dz=v-z,len=Math.hypot(dx,dz)
    for(let j=0;j<=Math.ceil(len*8);j++)for(const q of [-1.19,0,1.19]){
      const t=j/Math.ceil(len*8)
      const px=x+dx*t+q*dz/len,pz=z+dz*t-q*dx/len
      assert(!world.blocked(px,pz,.265),r.name+' blocked near '+[px,pz])
      samples++
    }
  }
}
const legs=world.route(shop('Royal Priors'),shop('Regent Court'),false)
assert(legs.some(o=>o.x===point[0]&&o.z===point[1]),'Crossing bypassed')
for(const o of [shop('Royal Priors'),shop('Regent Court'),shop('Regent Street'),shop('Clarendon Street')]){
  const chain=[o,...world.footRoute(o,shop('The Parade')),shop('The Parade')]
  for(let k=1;k<chain.length;k++)assert(world.walkable(chain[k-1],chain[k]),'Obstructed route from '+o.name)
}
const local=atlas.buildings.filter(b=>b.x>-51&&b.x< -10&&b.z> -321&&b.z< -252||b.x===178&&b.z===-442.5||b.x===208&&b.z===-442.5)
const frames=Array.from({length:3},(_,lod)=>{
  G.begin()
  for(const b of local){
    assert(world.blocked(b.x,b.z,.1),'Missing building obstacle')
    building(b,lod)
  }
  const result=G.end()
  const count=name=>result[name]?.length/16||0
  return {lod,parts:Object.keys(result).reduce((total,key)=>total+count(key),0),panels:count('anthemion')}
})
assert(frames[0].parts>frames[1].parts&&frames[1].parts>frames[2].parts,'Detail hierarchy')
assert(frames[0].panels>13&&!frames[1].panels&&!frames[2].panels,'Ironwork detail')
const labels=new Set(G.labels.map(a=>a[0]))
for(const title of ['R B S','T U S T A I N S','28 NOV 2018','CAFÉ ROUGE','LA COPPOLA','TURTLE BAY','SPACE NK'])assert(labels.has(title),title+' absent')
console.log(samples+' pedestrian probes, '+local.length+' surrounding lots, ornament in the close view only.')
console.log(frames)
