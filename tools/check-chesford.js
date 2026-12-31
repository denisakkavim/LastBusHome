// node tools/check-chesford.js. Uses the launcher and the ordinary world build.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {models,plots,solids,board,directions}=avon
const lots=Array.from(plots.keys())
const live=[...world.cells.values()].flatMap(c=>c.models)
const abutment=world.segments.find(s=>s.road.name==='Chesford Bridge')
const names=['Warwickshire Hospital','Ramada Warwick','Chesford Grange']
assert.deepEqual(names.map(n=>lots.filter(l=>l.name===n).length),[1,1,3])
assert.equal(atlas.buildings.filter(b=>b.name==='The Waterline').length,0)
assert.equal(atlas.roads.filter(r=>r.ashlar).length,1)
assert.equal(abutment.road.ashlar,true)
for(const lot of lots){
  const draw=live.filter(f=>f.plot===lot)
  assert.equal(draw.length,1,'world lot '+lot.name)
  assert(world.blocked(lot.x,lot.z,.1),lot.name+' has no collision')
  for(const t of [...world.fittings,...world.trees,...world.parked]){
    if(Math.abs(t.x-lot.x)>40||Math.abs(t.z-lot.z)>40)continue
    const {x,z}=rooms.local(lot,t)
    assert(Math.abs(x)>lot.w*.5+.09||Math.abs(z)>lot.d*.5+.09,
      (t.type||t.kind||'tree')+' through the wall at '+lot.name)
  }
  for(let lod=0;lod<3;lod++){
    G.begin();draw[0](lod)
    const data=G.end()
    G.begin();building(lot,lod)
    assert.deepEqual(G.end(),data,'world differs from inspector '+lot.name)
  }
}
for(const f of solids)assert(world.blocked(f.x,f.z,.08),JSON.stringify(f))
for(const kind of ['waymark','forecourt sign','town sign']){
  const fixtures=world.fittings.filter(t=>t.kind===kind&&t.z< -730&&t.z> -1960)
  assert.equal(fixtures.length,{'waymark':2,'forecourt sign':3,'town sign':1}[kind],kind)
  for(const o of fixtures)assert(world.blocked(o.x,o.z,.08),kind+' has no collision')
}
// A jogger should be able to pass a sign without stepping into traffic.
let walk=0,lanes=0
for(let k of [-1,1])for(let v=-26;v<31;v+=.1){
  const p=world.point(abutment,k*5.1,v),wall=world.point(abutment,k*6.72,v)
  assert(!world.blocked(p.x,p.z,.35),'pavement '+[k,v])
  assert(world.blocked(wall.x,wall.z,.1),'parapet '+[k,v])
  walk++
}
for(const s of world.segments){
  if(s.path||s.rail||s.z> -717||s.z< -3410)continue
  if(!/^(A452|A46 |A429|Kenilworth Road|Chesford Bridge|Old Milverton|Stoneleigh Road)/.test(s.road.name))continue
  for(let k of [-1,1])for(let v=-s.l/2;v<s.l/2;v+=.25){
    const p=world.point(s,k*s.w*(s.road.kind==='motorway'?.365:.25),v)
    assert(!world.blocked(p.x,p.z,1.16),'lane '+[s.road.name,p.x,p.z])
    lanes++
  }
}
const journeys={
  'Blackdown roundabout/Kenilworth Road':['Old Milverton','Kenilworth','Cubbington'],
  'Thickthorn roundabout/A452 • Chesford':['Warwick','Kenilworth','Coventry'],
  'Thickthorn roundabout/A46 • Warwick Bypass':['Kenilworth','Coventry','Leamington'],
  'Stoneleigh roundabout/A46 • Kenilworth Bypass':['University','Coventry','Stoneleigh'],
  'Gibbet Hill roundabout/Kenilworth Road':['University','Coventry','Stoneleigh']
}
let boards=0
for(const s of world.segments){
  if(s.path||s.rail||s.road.kind==='roundabout'||s.l<=36)continue
  for(const f of [true,false]){
    const r=(f?s.b:s.a).edges.find(e=>e.road.kind==='roundabout')?.road
    if(!r)continue
    const labels=board(s,f,r)
    if(!labels)continue
    const key=r.name+'/'+s.road.name
    const names=labels.map(p=>p.place)
    if(key in journeys){
      assert.deepEqual(names,journeys[key],key)
      delete journeys[key]
    }
    G.begin()
    assert(directions(s,f,r,0),key)
    const data=G.end().sign
    const printed=[]
    for(let j=15;j<data.length;j+=16)if(data[j]%32===18)printed.push(G.labels[data[j]>>5][0])
    for(const name of names)assert(printed.includes(name),name+' missing from '+key)
    boards++
  }
}
assert.deepEqual(Object.keys(journeys),[])
assert.equal(boards,15)
const counts=[]
for(let lod=0;lod<3;lod++){
  let n=0
  for(let draw of models){
    G.begin();draw(lod)
    const original=G.end()
    G.begin();draw(lod)
    assert.deepEqual(G.end(),original)
    for(const [shape,b] of Object.entries(original)){
      assert(b.every(Number.isFinite),shape+' contains non-finite transforms')
      n+=b.length/16
    }
  }
  counts.push(n)
}
assert(counts[0]>counts[1]&&counts[1]>counts[2])
console.log({lots:lots.length,boards,lanes,walk,counts})
// Oncoming traffic is absent. Exercise the real driving collision callback
// in both directions, along the shoulder and across the steelwork.
const {crossing}=avon
for(let k of [-1,1]){
  const wall=rooms.worldPoint(crossing,k*17.52,0)
  assert(world.blocked(wall.x,wall.z,.35),'Missing abutment at Glasshouse Wood')
  const road=rooms.worldPoint(crossing,k*5.61,0)
  assert(!world.blocked(road.x,road.z,1.18),'Glasshouse Wood deck occupies road')
}
const bypass=world.segments.filter(s=>s.road.name==='A46 • Kenilworth Bypass')
const targets=bypass.filter(s=>s.l>95)
let contacts=0,passes=0,bends=0
assert(worldArt.railSpan&&worldArt.coatSteel,'Missing steelwork')
for(const s of targets)for(const k of [-1,1]){
  const next=bypass.find(q=>q.a===s.b)
  if(next&&s.b.edges.every(e=>e.road.kind==='motorway')){
    const yaw=(s.yaw+next.yaw)/2
    const r=s.w*.5+.36
    assert(world.blocked(s.b.x+k*r*Math.cos(yaw),s.b.z+k*r*Math.sin(yaw),.37),'Open joint '+[s.a.x,k])
    bends++
  }
  for(const hz of [30,60,120])for(const type of ['pixo','van']){
    const pose=(u,v,yaw)=>({...world.point(s,k*u,v),type,yaw,speed:20,wet:hz===60?1:0})
    const hit=pose(3.91,0,s.yaw+k*Math.PI/2)
    for(let i=0;i<hz&&!hit.bump;i++)cast.drive(hit,{gas:true},1/hz,world.blocked)
    assert(hit.bump,'Missed outer rail '+[s.a.x,k,type,hz])
    assert(k*rooms.local(s,hit).x+cast.size(type)[1]/2>s.w*.5-.22,'Premature barrier collision')
    assert(k*rooms.local(s,hit).x+cast.size(type)[1]/2<s.w*.5+.49,'Penetration')
    contacts++
    const pass=pose(5.71,-k*28,s.yaw+(k>0?Math.PI:0))
    for(let i=0;i<hz*2.5;i++){
      cast.drive(pass,{},1/hz,world.blocked)
      assert(!pass.bump,'Shoulder collision '+[s.a.x,k,type,hz])
    }
    assert(k*rooms.local(s,pass).z>17,'Vehicle stalled')
    passes++
  }
}
console.log({contacts,passes,bends})
// Test all roads using the same draw hook, including dead-end U-turns.
// Check actual generated sign triangles against the world collision shapes.
let noses=0
const steel=[0,0,0],peaks=[0,0,0]
for(const s of world.segments.filter(s=>s.road.kind==='motorway')){
  const near=[]
  for(let lod=0;lod<3;lod++){
    G.begin()
    for(const k of [-1,1])
      worldArt.coatSteel(s,k,lod,worldArt.railSpan(s,k),worldArt.railSpan(s,k,.33))
    const recorded=G.end()
    let parts=0
    for(const [key,b] of Object.entries(recorded)){
      assert(b.every(Number.isFinite),key+' in '+s.road.name)
      parts+=b.length/16
    }
    if(!lod)for(let i=0;i<(recorded.tri?.length||0);i+=16){
      const v=recorded.tri[i+14]
      const p=world.point(s,0,v)
      assert(world.blocked(p.x,p.z,.31),'Keep-left face over a gap at '+[s.road.name,p.x,p.z])
      near.push(v)
    }
    steel[lod]+=parts
    peaks[lod]=Math.max(peaks[lod],parts)
  }
  const terminal=n=>n.edges.length===1||n.edges.some(e=>!['motorway','path'].includes(e.road.kind))
  assert.equal(near.length,Number(terminal(s.a))+Number(terminal(s.b)),s.road.name)
  noses+=near.length
}
assert(steel[0]>steel[1]&&steel[2]===0)
console.log({noses,steel,peaks})

// The estates stop where existing gardens, routes and forecourts begin.
// Project every pair of rectangles on both local frames, including roads.
const estate=avon.suburb
for(const name of ['HOMEBASE','pets at home','Canley Fire Station','Canley Police Station','Fletchamstead Highway Industrial Estate'])
  assert(estate.some(b=>b.name===name),name+' is missing')
function projected(a,b){
  const v=rooms.local(a,b),angle=a.yaw-b.yaw,c=Math.abs(Math.cos(angle)),s=Math.abs(Math.sin(angle))
  return Math.min((a.w+c*b.w+s*b.d)/2-Math.abs(v.x),(a.d+c*b.d+s*b.w)/2-Math.abs(v.z))
}
for(const a of estate){
  for(const b of atlas.buildings)if(a!==b&&world.dist(a,b)<Math.hypot(b.w,b.d)/2+40)
    assert(Math.min(projected(a,b),projected(b,a))<.01,'Infill overlaps at '+[a.x,a.z,b.name])
  for(const s of world.segments)if(!s.rail&&world.dist(a,s)<s.l/2+60){
    const b={...s,d:s.l}
    assert(Math.min(projected(a,b),projected(b,a))<-.85,'Building on '+s.road.name)
  }
}
for(const s of world.segments.filter(s=>['De Montfort Way','Lynchgate Road','Fletchamstead Road','Sir Henry Parkes Road'].includes(s.road.name))){
  for(const k of [-1,1])for(let v=-s.l/2;v<s.l/2;v+=.25){
    const p=world.point(s,k*s.w*.25,v)
    assert(!world.blocked(p.x,p.z,1.08),'Canley lane blocked on '+s.road.name)
  }
}
console.log(estate.length,'Canley lots clear')
