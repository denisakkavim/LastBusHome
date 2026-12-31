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
  // A nearby car and a post can hide the same corner. Before
  // suggesting a distant junction, try walking round the car.
  if(dist(p,best)<80){
    const car=obstacle(p,best),detour=car&&around(p,best,car)
    if(detour)return {node:best,detour}
  }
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
// The shortcut to Shades can look clear on the paving map but pass
// straight through the side of a van. Test a proposed walk against
// parked car rectangles, enlarged by the player's shoulder clearance.
function obstacle(a,b){
  const {abs,sin,cos}=Math,mx=(a.x+b.x)/2,mz=(a.z+b.z)/2,dx=b.x-mx,dz=b.z-mz
  for(const car of W.parked){
    const x=car.x-mx,z=car.z-mz
    if(abs(x)>abs(dx)+5||abs(z)>abs(dz)+5||!car.parked||car===a||car===b)continue
    // Separate on the car's two axes, then the normal to the walk.
    const c=cos(car.yaw),s=sin(car.yaw),[w,l]=cast.size(car.type)
    const u=dx*c+dz*s,v=dz*c-dx*s,r=w/2+.39,t=l/2+.39
    if(abs(x*c+z*s)>abs(u)+r||abs(z*c-x*s)>abs(v)+t)continue
    if(abs(x*dz-z*dx)<=r*abs(v)+t*abs(u))return car
  }
}
const clear=(a,b)=>walkable(a,b)&&!obstacle(a,b)
// If a walk starts or ends at the roadside, a direct line to the
// nearest junction can clip a parked car. Try the nearer and further
// corners of its footprint. Slightly favour staying on the pavement.
function around(a,b,car){
  const {x,z,yaw}=car,c=Math.cos(yaw),s=Math.sin(yaw),[w,l]=cast.size(car.type)
  const point=(u,v)=>({x:x+c*u-s*v,z:z+s*u+c*v})
  let best=Infinity,route
  const u=w/2+.89,v=l/2+.89
  const corners=[point(u,v),point(u,-v),point(-u,-v),point(-u,v)]
  for(let j=0;j<4;j++){
    const ends=[corners[j],corners[(j+1)%4]].sort((p,q)=>dist(p,a)-dist(q,a))
    for(const pair of [[corners[j]],ends]){
      let cost=0,from=a
      for(const q of [...pair,b]){
        cost+=dist(from,q)
        if(q!==b&&W.nearestRoad(q.x,q.z,false).gap<0)cost+=2
        if(cost>=best||!clear(from,q)){cost=Infinity;break}
        from=q
      }
      if(cost<best){best=cost;route=pair}
    }
  }
  return route
}
function avoid(a,b,path){
  // Only the two short approaches need this test. Interior graph
  // links stay untouched. Process the far end before the near one.
  const legs=path.length?[[path.at(-1),b,path.length],[a,path[0],0]]:[[a,b,0]]
  for(const [p,q,i] of legs){
    const length=dist(p,q)
    if(length<.1||length>80)continue
    const car=obstacle(p,q)
    if(!car)continue
    const via=around(p,q,car)
    if(via){
      path.splice(i,0,...via)
      path.pavement=true
    }
  }
  return path
}
function route(a,b){
  if(dist(a,b)<=68&&walkable(a,b))return []
  const start=anchor(a),end=anchor(b)
  if(!start.node||!end.node)return []
  const chain=W.route(start.node,end.node,false)
  if(!chain.length)return []
  if(start.detour)chain.unshift(...start.detour)
  if(end.detour)chain.push(...end.detour.reverse())
  if(start.detour||end.detour)chain.pavement=true
  if(start.via)chain.unshift(start.via)
  if(end.via)chain.push(end.via)
  // Never cut a bend just because the next leg is getting shorter.
  if(chain.length>1&&dist(a,chain[1])<dist(chain[0],chain[1])&&clear(a,chain[1]))chain.shift()
  return chain
}
W.walkable=walkable
W.clearWalk=clear
W.footRoute=(a,b)=>avoid(a,b,route(a,b))
})()
