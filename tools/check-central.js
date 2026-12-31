// Use the same map, doors, signs and kerbs as the launcher.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const poi=name=>atlas.pois.find(p=>p.name===name)
const plot=name=>atlas.buildings.find(b=>b.name===name)
const local=b=>atlas.academic.toLocal(b.x,b.z)
const libraryRoad=atlas.roads.find(r=>r.name==='Library Road')
assert(libraryRoad&&libraryRoad.kind==='street','Missing Library Road')
const [first,...next]=libraryRoad.points,last=next.at(-1)
assert(atlas.roads.some(r=>r.name==='Gibbet Hill Road'&&r.points.some(([x,z])=>x===first[0]&&z===first[1])),'Library Road needs a Gibbet Hill turn')
assert(last[0]>first[0]+100&&last[1]<first[1]-90,'Library Road should run north-east')
// The rebuilt junction has a short splay at the Gibbet Hill end.
const across=atlas.academic.toLocal(...last)[1]
if(atlas.fit){
  assert.deepEqual(first,atlas.fit.p(573,869),'Library Road splay has left the common plan')
  assert.deepEqual(last,atlas.academic.point(-152,83),'Missing University Road join')
  assert(atlas.roads.some(r=>r.name==='University Road'&&r.points.some(p=>p[0]===last[0]&&p[1]===last[1])))
  const [u,v]=atlas.academic.toLocal(...atlas.central.bridge)
  assert(Math.abs(u+264)<.001&&Math.abs(v-across)<.001,'The span must straddle the road')
  assert.equal(plot('Library').yaw,atlas.academic.yaw,'Front door should look onto the road')
  const ranges=atlas.buildings.filter(b=>b.social)
  assert.equal(ranges.length,14,'Missing Social Sciences courts or seats')
  for(const b of ranges)assert(world.blocked(b.x,b.z,.25),'Ghost range in Social Sciences')
}
for(const p of next)assert(Math.abs(atlas.academic.toLocal(...p)[1]-across)<1,'Drift off the academic grid')
for(const name of ['Ramphal','Physics','Sciences','Engineering'])assert(local(plot(name))[1]<across,name+' on the wrong side')
for(const name of ['Social Sciences','Library','Humanities'])assert(local(plot(name))[1]>across,name+' on the wrong side')
const gh=atlas.roads.find(r=>r.name==='Gibbet Hill Road'&&r.points.some(p=>p[0]===first[0]&&p[1]===first[1]))
for(const name of ['Warwick Business School','Ramphal','Social Sciences']){
  const b=plot(name)
  const i=gh.points.findIndex((p,j)=>j&&(p[1]-b.z)*(gh.points[j-1][1]-b.z)<=0)
  assert(i>0,'Gibbet Hill Road no longer extends to '+name)
  const [x,z]=gh.points[i-1],[dx,dz]=gh.points[i]
  assert.equal(b.x<x+(b.z-z)*(dx-x)/(dz-z),name==='Warwick Business School',name+' on wrong side of Gibbet Hill Road')
}
bus.init(world.nodes,world.route)
const arrivals=bus.platforms.filter(p=>p.name==='University Interchange')
assert(arrivals.length,'No bus arrival point')
const places=['Physics','Engineering','Sciences','The Library','Mathematics','Humanities',
  'Warwick Business School','Social Sciences','Senate House','The Piazza','The Oculus',
  'WMG · International Manufacturing Centre','Ramphal','Computer Science','Maths Pond','Mathematical Sciences Building']
let samples=0,walks=0
for(const p of [...arrivals,poi('University Interchange'),poi('The Piazza'),poi('The Library')]){
  for(const name of places){
    if(p===poi(name))continue
    const goal=poi(name),nodes=world.route(p,goal,false)
    assert(nodes.length,'Missing route to '+name)
    if(p.name==='University Interchange'&&name==='The Library'){
      for(let i=1;i<nodes.length;i++){
        const edge=nodes[i-1].edges.find(e=>e.to===nodes[i])
        assert.equal(edge.road.kind,'path','The Interchange route follows a traffic lane')
      }
    }
    const points=[p,...nodes,goal]
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],steps=Math.max(1,Math.ceil(world.dist(a,b)*10))
      for(let j=0;j<=steps;j++){
        const t=j/steps,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t
        assert(!world.blocked(x,z,.32),'On foot from '+p.name+' to '+name+' at '+x+', '+z)
        samples++
      }
    }
    walks++
  }
}
// Mona's deck test. Inspect actual rendered instance transforms and
// collision objects independently so a misplaced support can't pass.
const [x,z,yaw]=atlas.central.bridge
const frame={x,z,yaw}
const fittedLibrary=!!atlas.central.library, height=1.25
for(const t of world.trees){
  const q=rooms.local(frame,t)
  assert(Math.abs(q.x)>2.74||Math.abs(q.z)>(fittedLibrary?15.18:12.93)||t.h<4.4,'Tree through the Library bridge at '+t.x+','+t.z)
}
const library=atlas.buildings.find(b=>b.type==='library')
const gate=rooms.gates.find(g=>g.name==='The Library')
const deck=rooms.worldPoint(frame,0,0)
assert(world.dist(gate,rooms.worldPoint(library,0,-library.d/2-1.8))<.001)
assert.equal(gate.yaw,library.yaw)
const blocks=b=>{
  const key=Math.floor(b.x/58)*10000+Math.floor(b.z/58)
  const out=[]
  for(const model of world.cells.get(key).models){
    G.begin();model(0)
    const arr=G.end().box||[]
    for(let i=0;i<arr.length;i+=16){
      const mm=arr.slice(i,i+16)
      out.push({x:mm[12],y:mm[13],z:mm[14],yaw:Math.atan2(mm[2],mm[0]),w:Math.hypot(mm[0],mm[2]),h:mm[5],d:Math.hypot(mm[8],mm[10])})
    }
  }
  return out
}
const A=blocks(frame),B=blocks(rooms.worldPoint(library,0,-library.d/2))
let tests=0
const check=(blocks,key,point,y,w,d,yaw)=>{
  const match=blocks.find(o=>world.dist(o,point)<.001&&Math.abs(o.y-y)<.001&&Math.abs(o.w-w)<.001&&Math.abs(o.d-d)<.001&&Math.abs(Math.sin(o.yaw-yaw))<.001)
  assert(match,'No mesh for '+key)
  if(key==='slab'){
    const underside=match.y-match.h/2
    assert(underside>4.22)
    console.log('Deck underside',underside)
  }else{
    const f=world.fittings.find(f=>f.kind===key&&world.dist(f,point)<.001&&Math.abs(f.w*2-w)<.001&&Math.abs(f.d*2-d)<.001&&Math.abs(Math.sin(f.yaw-yaw))<.001)
    assert(f,'No matching fitting for '+key+' at '+JSON.stringify(point))
    assert(world.blocked(point.x,point.z,.2),'Ghost fitting '+key)
    const gap=world.nearestRoad(point.x,point.z,false).gap
    assert(gap>Math.max(w,d)/2,'Road struck by '+key)
  }
  tests++
}
check(A,'slab',deck,3.842+height,5.156,fittedLibrary?30.146:25.646,yaw)
for(const s of [-1,1]){
  for(const v of [-7.62,7.62])check(A,'pier',rooms.worldPoint(frame,1.928*s,v),.263,.777,.772,yaw)
  check(B,'totem',rooms.worldPoint(library,s*(fittedLibrary?5.319:13.27),-library.d/2-1.567),1.27,1.196,.232,library.yaw)
  if(fittedLibrary)check(B,'column',rooms.worldPoint(library,s*3.712,-library.d/2-2.96),1.782,.236,.177,library.yaw)
  else check(B,'column',rooms.worldPoint(library,s*10.512,-library.d/2-2.86),1.728,.214,.195,library.yaw)
}
console.log({walks,samples,bridgeAndEntranceChecks:tests})

// Comparing full box transforms includes the centres that select lit
// offices after dark. A whole unlit strip has been substituted before.
G.begin()
G.box(0,0,0,1,1,1,0,'glass')
const glazing=G.end().box[15]
const details=(b,lod)=>{
  G.begin()
  building(b,lod)
  const boxes=G.end().box,glass=[],braces=[]
  for(let i=0;i<boxes.length;i+=16){
    if(boxes[i+15]===glazing)glass.push(...boxes.slice(i,i+16))
    if(Math.abs(boxes[i+1])>.02&&Math.abs(boxes[i+4])>.02&&Math.abs(boxes[i+5])>2)braces.push(...boxes.slice(i,i+16))
  }
  return {glass,braces,total:boxes.length/16}
}
let panes=0
const fittings=world.fittings.length
for(const name of ['IMC','Humanities','Physics','Engineering','Sciences','International Digital Laboratory','Computer Science','Mathematical Sciences','Zeeman Building']){
  const b=plot(name),near=details(b,0),mid=details(b,1),far=details(b,2)
  assert(near.glass.length>16*200,name+' lost the window bands')
  if(name==='IMC')assert.equal(near.braces.length,16*16,'Missing the IMC steelwork')
  assert.deepEqual(mid.glass,near.glass,name+' loses windows when stepping back')
  assert.deepEqual(mid.braces,near.braces,name+' loses steelwork when stepping back')
  assert(far.total<mid.total&&mid.total<near.total,name+' needs distinct detail levels')
  panes+=near.glass.length/16
}
assert.equal(world.fittings.length,fittings,'Drawing a building must not add further collisions')
console.log({matchingPanes:panes})
