// Check the installed draw functions, including the sign atlas. The same
// 22-word pool used to hand five Kenilworth shops identical fascias.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
// Head south from Victoria Terrace. Smith and Gloucester face one
// another across Bath Street. Regent Place is the next turn east.
const turn=(name,dir)=>world.nodes.find(n=>n.edges.some(e=>e.road.name==='Bath Street')&&
  n.edges.some(e=>e.road.name===name&&dir*(e.to.x-n.x)>0))
const smith=turn('Smith Street',-1),gloucester=turn('Gloucester Street',1),regent=turn('Regent Place',1)
assert(smith&&gloucester&&regent,'Missing Old Town turn')
assert.equal(smith,gloucester)
assert(regent.z>gloucester.z,'Regent Place should be south of Gloucester Street')
G.begin()
G.sign(0,0,0,1,1,'test label',0xbc142d,0xf9f6e9)
const signType=G.end().sign[15]%32
const bath=atlas.buildings.filter(b=>b.type==='highstreet'&&b.d===13&&(b.x===-6.6||b.x===24.5)&&b.z>110&&b.z<220)
assert.equal(bath.length,6)
function render(lots,lod){
  G.begin()
  for(const b of lots)building(b,lod)
  return G.end()
}
const samples=Array.from({length:3},(_,lod)=>{
  const data=render(bath,lod)
  const parts=Object.values(data).reduce((a,t)=>a+t.length/16,0)
  const tris=Object.entries(data).reduce((a,[mesh,t])=>a+t.length/16*G.meshes[mesh].length/18,0)
  return {lod,parts,tris}
})
assert(samples[0].parts>samples[1].parts&&samples[1].parts>samples[2].parts)
const here=new Set(G.labels.map(a=>a[0]))
for(const label of ['SPAR','THE OLD LIBRARY','Temperance','PAPA JOHN’S','Millennium Balti','MAJESTIC WINE','Iceland','P A R T H E N O N','Coventry']){
  assert(here.has(label),'Missing Bath Street frontage '+label)
}
assert(!here.has('STAR NAILS'))
let metres=0
for(const b of bath){
  assert(world.blocked(b.x,b.z,.1))
  const side=b.x<0?1:-1,edge=b.x+side*b.d/2
  for(let i=.25;i<b.w;i+=.25){
    assert(world.blocked(edge-side*.34,b.z+i-b.w/2,.17),'Hole in row')
    // The bus queue and bollards are expected. The continuous walking
    // strip is close to the building, a metre off the shop wall.
    assert(!world.blocked(edge+side,b.z+i-b.w/2,.27),'Blocked pavement at '+[edge,b.z+i-b.w/2])
    metres+=.25
  }
}
const seen=new Map()
let nearest=Infinity,drawn=0,multiples=0
for(const b of atlas.buildings){
  if(b.type!=='highstreet'||b.name||b.venue)continue
  const data=render([b],0),names=new Set()
  for(let j=0;j<Math.max(1,Math.round(b.w/7.35));j++){
    const fit=streetFitting(b,j)
    if(fit)names.add(fit.name)
  }
  for(let i=15;i<(data.sign?.length||0);i+=16){
    const packed=data.sign[i],name=G.labels[Math.floor(packed/32)]?.[0]
    if(!names.has(name)||packed%32!==signType)continue
    const x=data.sign[i-3],z=data.sign[i-1]
    const other=seen.get(name)||[]
    for(const [a,c] of other){
      const d=Math.hypot(x-a,z-c)
      nearest=Math.min(nearest,d)
      assert(d>696,'Repeated sign '+name+' after '+d+' m')
      multiples++
    }
    other.push([x,z]);seen.set(name,other)
    drawn++
  }
}
assert(drawn>400&&seen.size>145&&multiples>500&&nearest<Infinity,'Missing trade signs')
console.table(samples)
console.log(bath.length+' Bath Street rows, '+metres+' m of pavement, '+seen.size+' distinct infill names on '+drawn+' fascias, nearest repeat '+nearest.toFixed(1)+' m')
