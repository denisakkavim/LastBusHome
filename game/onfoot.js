// Road navigation can snap to a centre line. A pedestrian may be a few
// metres from a path on the wrong side of a building, or of Maths Pond.
// Keep the bus graph immutable and find local approaches at either end.
;(()=>{
'use strict'
const W=world,{dist,blocked}=W
const {ceil,hypot,abs}=Math
function walkable(a,b){
  const x=b.x-a.x,z=b.z-a.z,n=ceil(hypot(x,z)/.12)
  for(let i=1;i<=n;i++)if(blocked(a.x+x*i/n,a.z+z*i/n,.28))return false
  return true
}
function anchor(p){
  const best=W.nearest(p,false)
  if(!best||best===p||walkable(p,best))return {node:best}
  // Look for another visible junction before trying to go around a
  // nearby trunk, bollard, parked cycle, bench or corner.
  const nearby=[]
  for(let v of W.nodes){
    if(abs(v.x-p.x)>72||abs(v.z-p.z)>72||v===best)continue
    const d=dist(v,p)
    if(d<=72)nearby.push({v,d})
  }
  nearby.sort((a,b)=>a.d-b.d)
  const candidates=[best]
  for(let {v} of nearby.slice(0,16)){
    if(walkable(p,v))return {node:v}
    if(candidates.length<5)candidates.push(v)
  }
  if(!blocked(p.x,p.z,.25)){
    for(let offset of [1.25,3,7,13]){
      for(let v of candidates){
        const d=dist(p,v)
        if(d<.2||d>80||blocked(v.x,v.z,.25))continue
        const nx=(v.x-p.x)/d,nz=(v.z-p.z)/d
        for(let side of [-offset,offset]){
          const via={x:p.x-nz*side,z:p.z+nx*side}
          if(walkable(p,via)&&walkable(via,v))return {node:v,via}
        }
      }
    }
  }
  return {node:best}
}
W.walkable=walkable
W.footRoute=(a,b)=>{
  if(dist(a,b)<=68&&walkable(a,b))return []
  const start=anchor(a),end=anchor(b)
  if(!start.node||!end.node)return []
  const chain=W.route(start.node,end.node,false)
  if(!chain.length)return []
  if(start.via)chain.unshift(start.via)
  if(end.via)chain.push(end.via)
  // Never cut a bend just because the next leg is getting shorter.
  if(chain.length>1&&dist(a,chain[1])<dist(chain[0],chain[1])&&walkable(a,chain[1]))chain.shift()
  return chain
}
})()
