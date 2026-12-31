// The sports ground and two U1 calls are on opposite sides of Kirby Corner Road.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {inv}=atlas.fit
const lot=name=>atlas.buildings.filter(b=>b.name===name)
const halls=lot('Westwood')
assert.equal(halls.length,9)
const close=(obj,X,Y,r)=>{
  const [u,v]=inv(obj.x,obj.z)
  assert(Math.hypot(u-X,v-Y)<=r,obj.name+' outside plan region')
}
close(lot('University House')[0],550,554,10)
close(lot('Millburn House')[0],662,463,5)
close(lot('National Automotive Innovation Centre')[0],627,607,8)
close(halls[0],596,315,3)
for(const [i,h] of halls.slice(0,5).sort((a,b)=>a.z-b.z).entries())close(h,604-i*3,204+i*36.7,3)
assert.equal(lot('Westwood Teaching Centre').length,1)
let probes=0
bus.init(world.nodes,world.route)
for(const name of ['Westwood','University House']){
  const gate=rooms.gates.find(g=>g.name===name),pin=gate.pin
  assert(pin.entry&&pin.name===name)
  const stop=atlas.stops.find(s=>s.name===name)
  assert(bus.platforms.some(s=>s.name===name&&s.lines.includes('U1')))
  close(stop,...(name==='Westwood'?[648,418]:[523,514]),1)
  const path=world.route(stop,pin,false)
  assert(path.length>=2&&world.dist(path.at(-1),pin)<6)
  path.push(pin,gate)
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],steps=Math.ceil(world.dist(a,b)/.11)
    for(let j=0;j<=steps;j++){
      const x=a.x+(b.x-a.x)*j/steps,z=a.z+(b.z-a.z)*j/steps
      assert(!world.blocked(x,z,.25),name+' walk collision '+x+','+z)
      probes++
    }
  }
}
console.log('Westwood and University House · two U1 approaches and both room thresholds ·', probes,'samples')
