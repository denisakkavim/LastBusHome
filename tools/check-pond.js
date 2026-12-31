// Measured on the compiled world. See MATHS.md for source and approximation notes.
'use strict'
const assert=require('node:assert/strict')
require('./test-world.js')
const place=n=>atlas.pois.find(p=>p.name===n)
const {point:g,toLocal:local,yaw}=atlas.academic
const room=name=>{
  const p=place(name)
  assert(p?.entry,'Missing academic entrance '+name)
  return p
}
const zeeman=room('Mathematics'),dcs=room('Computer Science'),msb=room('Mathematical Sciences Building'),
  imc=room('WMG · International Manufacturing Centre'),idl=room('International Digital Laboratory'),
  iipsi=room('IIPSI'),library=room('The Library'),pond=place('Maths Pond')
const uv=o=>local(o.x,o.z),blocked=(u,v)=>world.blocked(...g(u,v),.25)
const close=(a,b,t)=>Math.abs(a-b)<t
// In this grid, +u points NE along the Computing and Maths façades.
// The WMG laboratories are on the two other sides of the lawn.
assert(close(yaw,-.7155,.025),'Academic Square lost its NE bearing')
assert(uv(dcs)[0]<uv(zeeman)[0]&&close(uv(dcs)[1],uv(zeeman)[1],4),'Computing and Maths frontages')
assert(uv(imc)[0]<uv(msb)[0]&&uv(msb)[0]<uv(dcs)[0]&&uv(msb)[1]<uv(dcs)[1],'Statistics entrance off IMC alley')
assert(uv(idl)[1]>uv(dcs)[1]+35&&uv(iipsi)[0]>uv(zeeman)[0]+15,'Digital Lab and IIPSI entrances')
assert(Math.cos(dcs.yaw-zeeman.yaw)>.995&&Math.cos(dcs.yaw-idl.yaw)<-.995,'Computing should face IDL')
const shore=atlas.water.find(o=>o.name==='Maths Pond').points.map(p=>local(...p))
const extent=i=>Math.max(...shore.map(p=>p[i]))-Math.min(...shore.map(p=>p[i]))
assert(extent(0)>5*extent(1),'The water should be a narrow strip')
assert(!world.segments.some(s=>s.road.name==='Maths footbridge'),'No path across the water')
for(let u=-65;u<=0;u+=5){
  for(let v=46;v<=58;v+=.3)assert(!blocked(u,v),'Obstacle on the lawn')
  assert(blocked(u,68),'Walkable pond near '+u)
}
const ray=[pond.x+7*Math.sin(pond.yaw),pond.z-7*Math.cos(pond.yaw)]
assert(world.blocked(...ray,.26),'Pond should be visible immediately on arrival')
assert(!blocked(25,-19)&&blocked(37,3)&&blocked(31,24),'Zeeman return should follow clipped outline')
assert(!blocked(-31,14),'Path underneath the high link')
const approaches=[zeeman,msb,dcs,imc,idl,iipsi,pond,place('Academic Square'),
  room('IINM'),room('Advanced Materials Manufacturing Centre'),room('Materials Engineering Centre')]
let samples=0
for(const p of approaches){
  const route=world.route(library,p,false)
  assert(route.length,'No route to '+p.name)
  if(p===msb)assert(route.map(uv).some(([u,v])=>u>-84&&u< -77&&v>0&&v<25),'Alley approach missing')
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
console.log('Academic Square on foot from Library, '+approaches.length+' destinations, '+samples+' samples. Lawn clear and pond blocked.')
