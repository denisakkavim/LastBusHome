// Rapid coverage and walking checks. Add --routes to include every local
// point as an origin and destination, including the two stair landings.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const A=atlas.priors
assert(A&&atlas.priorsGate,'Missing centre')
const {print,camera,counter}=A.spots
const find=name=>atlas.pois.find(o=>o.name===name)
const centre=find('Royal Priors')
const q=([x,z])=>({x,z})
const gates=Object.values(A.portals).map(q)
const mid=q([-38.53,-364.04]),upper=q([-41.35,-370.214])
for(const p of [centre,print,camera,counter,...gates,mid,upper])assert(!world.blocked(p.x,p.z,.28),'Blocked visit '+JSON.stringify(p))
assert(centre.x===-48&&centre.z===-352&&A.inside(centre.x,centre.z))
assert.equal(world.surface(camera.x,camera.z),A.deck)
assert.equal(world.surface(counter.x,counter.z),.035)
// A disconnected two-metre pocket behind the escalator was a valid
// old save destination. Check full 0.25 m grid connectivity now.
const all=new Set(),n=206,m=346
for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const x=-65+i*.25,z=-394+j*.25
  if(!world.blocked(x,z,.28))all.add(i*m+j)
}
const start=(centre.x+65)*4*m+(centre.z+394)*4,open=[start]
assert(all.delete(start))
let rises=0
for(let i=0;i<open.length;i++){
  const k=open[i],x=-65+Math.floor(k/m)*.25,z=-394+(k%m)*.25,h=world.surface(x,z)
  for(const d of [1,-1,m,-m]){
    if(d===1&&k%m===m-1||d===-1&&k%m===0)continue
    if(all.delete(k+d)){
      open.push(k+d)
      const y=world.surface(x+(d===m?.25:d===-m?-.25:0),z+(d===1?.25:d===-1?-.25:0))
      if(h>.2||y>.2){assert(Math.abs(y-h)<.135,'Drop at '+[x,z,h,y]);rises++}
    }
  }
}
for(const k of all){
  const x=-65+Math.floor(k/m)*.25,z=-394+(k%m)*.25
  assert(!A.inside(x,z),'Stranded point at '+[x,z])
}
for(const s of [-1,1]){
  assert(world.blocked(-62.519,-352-s*4.33,.03))
  for(let j=0;j<4;j++)assert(world.blocked(-62.083+j*4.696,-352-s*3.414,.055))
}
assert(world.blocked(-41.435,-344.47,.03),'Missing booth')
assert(world.blocked(-24.732,-319.616,.03),'Missing outdoor table')
assert(rises>450,'Escalator or balcony unavailable')
let legs=0
function journey(from,to){
  const path=[from,...world.footRoute(from,to),to]
  for(let k=1;k<path.length;k++){
    const a=path[k-1],b=path[k]
    assert(world.walkable(a,b),'Bad walk from '+[a.x,a.z]+' to '+[b.x,b.z])
    const n=Math.ceil(world.dist(a,b)/.175)
    if(A.inside(a.x,a.z)||A.inside(b.x,b.z)){
      let y=world.surface(a.x,a.z)
      for(let i=1;i<=n;i++){
        const h=world.surface(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n)
        assert(Math.abs(h-y)<.191,'Bad landing in '+[a.x,a.z,b.x,b.z])
        y=h
      }
    }
    legs++
  }
}
const local=[centre,print,camera,counter,mid,upper,...gates]
const ends=process.argv.includes('--routes')?atlas.pois:[find('The Parade'),find('The Piazza'),find('Regent Court')]
for(const p of local){
  for(const o of local)if(p!==o)journey(p,o)
  for(const o of ends){journey(p,o);journey(o,p)}
}
// Camera probes include large pitch changes at both ends of the bridge.
let views=0
for(const [x,z] of [[-34.5,-351.834],[-34.5,-346.659],[-38.51,-363.742],[-41.51,-363.17],[-34.5,-383.6],[-57,-329.74]]){
  const p={x,z,y:world.surface(x,z)}
  for(let i=0;i<48;i++)for(const pitch of [-1.21,-.91,-.4,.1,.91]){
    const yaw=i*Math.PI/24,back=4.48*Math.cos(pitch),v={x:x-back*Math.sin(yaw),z:z+back*Math.cos(yaw),y:Math.max(.46,p.y+1.77-4.48*Math.sin(pitch)),pitch}
    A.view({p,focus:()=>p,hour:17.8},v)
    assert([v.pitch,v.y].every(Number.isFinite)&&!v.rain&&v.indoor,'Camera rain')
    if(p.y<.1)assert(v.y<3.49,'Behind bridge at '+[v.x,v.z,v.y])
    views++
  }
}
console.log(open.length+' grid points connected, '+rises+' upstairs samples, '+legs+' route legs, '+views+' camera checks')
