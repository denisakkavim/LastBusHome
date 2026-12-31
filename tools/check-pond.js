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

// The graph above stays dry. Sample the same compiled water as a player
// during a jump, a recording and an ordinary approach, then force a stuck
// exit to exercise the failsafe. Actual keyboard + save in check-splash.js.
const dip=window.pond
const p={x:pond.x,z:pond.z,yaw:pond.yaw},s={p,focus:()=>p,time:0,jobs:{},say(){}}
assert.equal(dip.bank(s),undefined,'Arrival should be dry')
let recoveries=0,jumps=0
for(let u=-73;u<7;u+=.5)for(let v=58;v<73;v+=.5){
  const [x,z]=g(u,v)
  if(!dip.contains(x,z))continue
  Object.assign(p,{x,z,air:0,jump:0})
  assert(!dip.allows(s,x,z),'Ordinary approach admitted')
  assert(world.blocked(x,z,.25),'Graph opened on water')
  p.air=.27
  s.canRecord=true
  assert(!dip.allows(s,x,z),'Recording allowed jump')
  s.canRecord=false
  jumps+=+dip.allows(s,x,z)
  const q=dip.bank(s)
  assert(q&&q.yaw===p.yaw&&world.dist(p,q)<7,'Dry projection too far')
  assert(!dip.contains(q.x,q.z)&&!world.blocked(q.x,q.z,.32),'Unsafe saved bank')
  recoveries++
}
assert(recoveries>1800&&jumps>recoveries*.98&&jumps<recoveries,'Check water and both fountain bases')
Object.assign(p,{x:ray[0],z:ray[1],air:0,speed:3})
s.warp=q=>{Object.assign(p,q);dip.reset(s)}
assert(dip.land(s)&&s.wading,'Landing')
dip.climb(s)
for(let i=0;i<200&&s.wading;i++)dip.step(s,1/60,0)
assert(!s.wading&&!world.blocked(p.x,p.z,.25),'Stuck recovery')
console.log('Maths Pond, '+recoveries+' dry saves, '+jumps+' airborne openings, stuck exit recovered.')
