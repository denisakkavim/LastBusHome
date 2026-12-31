// node tools/check-priorsgate.js [--routes] · ground access and return journeys.
// Walk both former solid plots with the shipping controller and serializer.
// The substitute save store is entirely in memory.
'use strict'
require('./test-world')
const assert=require('node:assert/strict')
const {inside,centre,clear,north,lower}=atlas.priorsGate
assert(clear*2>=4.2)
const lanes=[
  {name:'Warwick Street',point:(s,t)=>({x:-34.5+t,z:north.z0+s}),d:north.z1-north.z0,yaw:Math.PI},
  {name:'Parade Lower Arcade',point:(s,t)=>({x:lower.x0+s,z:centre+t}),d:lower.x1-lower.x0,yaw:Math.PI/2}
]
let clearSamples=0,wallSamples=0
for(const {name,point,d} of lanes){
  for(let t=-1.82;t<=1.82;t+=.14){
    let prev
    for(let j=0;j<=343;j++){
      const s=-3+(d+3)*j/343,{x,z}=point(s,t)
      const y=world.surface(x,z),mark=name+' at '+x+', '+z
      assert(!world.blocked(x,z,.28),mark)
      if(s>=-.98){
        assert(inside(x,z),mark)
        assert(Math.abs(y-.035)<.001,mark)
      }
      if(j)assert(Math.abs(prev-y)<.167,mark+' has a step')
      prev=y
      clearSamples++
    }
  }
  for(const k of [-1,1])for(let j=0;j<=56;j++){
    const {x,z}=point(.034+(d-.068)*j/56,k*(clear+.051))
    assert(world.blocked(x,z,.015),name+' inside wall has a gap at '+[x,z])
    wallSamples++
  }
}
// A collision-only test cannot spot the underside of a canopy in view.
// Check the rendered approaches at every level of detail. Signs are
// planes, so their unit transform's depth does not give them volume.
let instances=0
for(const [gate,x,z] of [[north,-34.5,-383],[lower,-55.1,-327.5]]){
  const plot=atlas.buildings.find(b=>b.x===x&&b.z===z)
  assert(plot&&plot.solid===false&&plot.outline?.length,'Missing map opening at '+[x,z])
  const a=gate===north ? .38 : .003,b=gate===lower ? .38 : .003
  for(let lod=0;lod<3;lod++){
    G.begin();building(plot,lod)
    for(const [shape,buf] of Object.entries(G.end())){
      for(let i=0;i<buf.length;i+=16){
        const [px,py,pz]=buf.subarray(i+12,i+15)
        const radius=j=>(Math.abs(buf[i+j])+Math.abs(buf[i+j+4])+
          (shape==='sign'?0:Math.abs(buf[i+j+8])))*.5
        const w=radius(0),h=radius(1),d=radius(2)
        assert(px+w<=gate.x0+a||px-w>=gate.x1-a||pz+d<=gate.z0+b||pz-d>=gate.z1-b||
          py+h<=.08||py-h>=3.674,shape+' blocks opening at LOD '+lod+' near '+[px,py,pz])
        instances++
      }
    }
  }
}
console.log(instances,'render instances outside walking clearance')
if(process.argv.includes('--routes')){
  // The existing pedestrian graph does not know about these new
  // doors. Check how a player standing by a display reaches it.
  const names=['Royal Priors','Royal Pump Rooms','The Piazza','Victoria Park','University Interchange','The Parade']
  const places=names.map(name=>atlas.pois.find(q=>q.name===name))
  assert(places.every(Boolean),'Missing waypoint for gate walk test')
  let routes=0
  for(const {name,point,d} of lanes)for(const t of [-1.82,0,1.82]){
    for(const s of [-1.14,1.1,6.9,d-.33,d+.1]){
      const p=point(s,t)
      for(const q of places)for(const [start,end] of [[p,q],[q,p]]){
        let previous=start
        for(const next of [...world.footRoute(start,end),end]){
          assert(world.walkable(previous,next),name+' to or from '+q.name+' fails at '+[s,t])
          previous=next
        }
        routes++
      }
    }
  }
  console.log(routes,'two-way pedestrian routes to and from the gates')
}
global.location={search:'?test=1&save'}
global.addEventListener=()=>{}
const store=new Map()
global.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}
require('../game/core')
require('../game/story')
require('../game/save')
cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init()
const S=game,p=S.p
let steps=0,resumes=0
for(const {name,point,d,yaw} of lanes)for(const direction of [1,-1])for(const first of [false,true]){
  const from=direction===1?-1.43:d-.16,to=direction===1?d-.19:-1.21
  S.walkView=first
  S.warp(point(from,0),yaw+(direction<0?Math.PI:0))
  const dest=point(to,0)
  let resumed=false
  for(let j=0;j<260;j++){
    S.keys.add('KeyW')
    if(direction<0)S.keys.add('ShiftLeft')
    S.update(1/35)
    steps++
    if(!resumed&&world.dist(p,point(d*.5,0))<.207){
      S.keys.clear()
      const old={x:p.x,z:p.z}
      assert(S.save())
      S.warp(atlas.start)
      S.first=S.walkView=!first
      S.load()
      assert(world.dist(p,old)<.001&&S.first===first&&!S.room,name+' Continue lost position or view')
      resumed=true
      resumes++
    }
    if(world.dist(p,dest)<.133)break
  }
  S.keys.clear()
  assert(resumed&&world.dist(p,dest)<.16,name+' incomplete traversal '+JSON.stringify(p))
}
console.log(clearSamples,'clear positions,',wallSamples,'contacts,',steps,'movement updates and',resumes,'saved crossings')
