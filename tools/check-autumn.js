// node tools/check-autumn.js. Exercise the registered meshes and camera
// hooks without requiring a WebGL driver or an active player save.
'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs')
require('./test-world')
assert(/worldArt\.autumn\(S\)/.test(fs.readFileSync(__dirname+'/../game/core.js','utf8')))
const areaCounts=[0,0,0],peak=[0,0,0]
function cost(parts){
  let sum=0
  for(const [k,a] of Object.entries(parts)){
    assert.equal(a.length%16,0)
    assert(a.every(Number.isFinite))
    sum+=G.meshes[k].length/18*a.length/16
  }
  return sum
}
function draw(actor){G.begin();actor();return G.end()}
function centres(a){
  const points=[]
  for(let i=0;i<a.length;i+=16)if(a[i+15]===11)
    points.push([0,1,2].map(k=>a[i+k+12]+(a[i+k]+a[i+4+k])/3))
  return points
}
let joints=0
// Every bough must grow out of a previous joint. Undo the deliberate
// overlap at both ends of the wood before comparing centre lines.
function connected(a){
  const ends=[]
  for(let i=0;i<a.length;i+=16){
    const width=Math.hypot(a[i],a[i+1],a[i+2])
    const length=Math.hypot(a[i+4],a[i+5],a[i+6])
    assert(length>.27*width)
    const extent=.5*(1-.27*width/length)
    const point=k=>[0,1,2].map(j=>a[i+12+j]+a[i+4+j]*k)
    const start=point(-extent),end=point(extent)
    if(i&&start[1]>.5){ // short surface roots are independent
      assert(ends.some(p=>Math.hypot(p[0]-start[0],p[1]-start[1],p[2]-start[2])<.002),'Detached branch')
      joints++
    }
    ends.push(end)
  }
}
let stable=0
const parked=world.parked.map(p=>p.seed)
for(const [x,z,h] of [[-63.9,-162,8.43],[-33,-111,7],[99,-68,14],[214,-13,9],[-988.69,-4628.04,8],[-130,-1067,12]]){
  for(let i=0;i<24;i++){
    const layers=[0,1,2].map(level=>{
      const a=draw(()=>worldArt.tree(x,z,h,928273*i+493,level))
      const n=cost(a)
      areaCounts[level]++
      peak[level]=Math.max(n,peak[level])
      if(level<2)connected(a.knuckle)
      if(!level)assert(a.knuckle.length/16*G.meshes.knuckle.length/18<=800)
      return a
    })
    const near=centres(layers[0].tri),middle=centres(layers[1].tri)
    // Keep shared leaf centres anchored to the same tree across the switch.
    assert(middle.length>=15)
    for(const p of middle){
      assert(near.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<.002))
      stable++
    }
  }
}
assert(peak[0]<2000&&peak[1]<100&&peak[2]<=8)
assert.deepEqual(parked,world.parked.map(p=>p.seed))
let beds=0,clearance=0
for(const c of world.cells.values()){
  if(Math.abs(c.x+34)>52||Math.abs(c.z+93)>52)continue
  const a=draw(()=>{for(const model of c.models)model(1)}).cyl||[]
  for(let i=0;i<a.length;i+=16){
    if(Math.abs(a[i+13]+.048)>.0001||Math.abs(a[i+5]-.093)>.0001||Math.abs(a[i+12]+34)>5||Math.abs(a[i+14]+93)>4)continue
    beds++
    for(let k=0;k<64;k++){
      const u=Math.cos(k*Math.PI/32)*.5,v=Math.sin(k*Math.PI/32)*.5
      const x=a[i+12]+a[i]*u+a[i+8]*v,z=a[i+14]+a[i+2]*u+a[i+10]*v
      assert(world.nearestRoad(x,z).gap>.55&&!world.blocked(x,z,.25))
      clearance++
    }
  }
}
assert.equal(beds,2)
let frames=0,leaves=0,max=0
for(const [x,z] of [[-65.46,-160.01],[-34,-93],[-984,-4628],[-1266,-4143]]){
  const S={view:{x,y:1.68,z},time:0,detail:2}
  const snap=()=>draw(()=>worldArt.autumn(S)).sycamore||[]
  for(const key of ['room','menu','episode']){
    S[key]=true;assert.equal(snap().length,0);S[key]=false
  }
  let seen=false
  for(let i=0;i<360;i++){
    S.time=i/10
    const a=snap()
    if(i%20===0)assert.deepEqual(snap(),a)
    assert(a.every(Number.isFinite))
    if(a.length)seen=true
    max=Math.max(max,a.length/16)
    leaves+=a.length/16;frames++
  }
  assert(seen)
}
console.log({trees:areaCounts,peak,stable,joints,beds,clearance,frames,leaves,max})
