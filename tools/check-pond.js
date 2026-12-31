// Academic Square, measured on the same world the launcher loads.
'use strict'
const assert=require('node:assert/strict')
require('./test-world.js')
const place=n=>atlas.pois.find(p=>p.name===n)
const zeeman=place('Mathematics'),dcs=place('Computer Science'),msb=place('Mathematical Sciences Building'),
      imc=place('WMG · International Manufacturing Centre'),library=place('The Library')
assert(zeeman.entry&&dcs.entry&&msb.entry&&imc.entry,'Missing academic entrance')
assert(imc.x<msb.x&&msb.x<dcs.x&&dcs.x<zeeman.x,'Manufacturing to the left of Computer Science, Maths to the east')
assert(msb.z<dcs.z&&zeeman.z<dcs.z,'Statistics and Mathematics must be behind Computing from the south')
const bridge=world.segments.find(s=>s.road.name==='Maths footbridge')
const water=atlas.water.find(o=>o.name==='Maths Pond')
assert(water&&bridge&&bridge.path,'Missing pedestrian crossing')
const rails=world.fittings.filter(o=>o.kind==='Maths footbridge')
assert.equal(rails.length,2,'Missing bridge handrail collision')
for(const r of rails){
  assert(world.blocked(r.x,r.z,.25),'Ghost handrail')
  assert(!world.blocked(bridge.x,r.z,.35),'Blocked crossing')
}
const sampleX=bridge.x+6,z=rails[0].z
assert(world.blocked(sampleX,z,.25),'Missing water collision beside the footbridge')
const approaches=[zeeman,msb,dcs,imc,place('Maths Pond'),place('Academic Square')]
let samples=0
for(const p of approaches){
  const route=world.route(library,p,false)
  assert(route.length,'No route to '+p.name)
  if(p===zeeman)assert(route.includes(bridge.a)&&route.includes(bridge.b),'The route across Academic Square bypasses the bridge')
  if(p===dcs)assert(!route.includes(bridge.b),'Computing should be reached without a loop around the lake')
  if(p===msb)assert(route.some(n=>n.x>imc.x&&n.x<dcs.x&&n.z<dcs.z&&n.z>msb.z),'Alley approach missing')
  const points=[library,...route,p]
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],steps=Math.ceil(world.dist(a,b)*10)
    for(let j=0;j<=steps;j++){
      const t=steps?j/steps:0,x=a.x+t*(b.x-a.x),z=a.z+t*(b.z-a.z)
      assert(!world.blocked(x,z,.32),'Obstruction on path to '+p.name+' near '+x+', '+z)
      samples++
    }
  }
}
console.log('Academic Square on foot from Library, '+approaches.length+' destinations, '+samples+' samples. Both rails and open water blocked.')
