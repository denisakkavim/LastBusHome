// The return at the top of the stairs doubles back. Street paths cannot see
// through that corner. Join the street network at either end of the covered
// diagonal, keeping vehicle and bus nodes completely untouched.
;(()=>{
'use strict'
const A=atlas.priors,W=world
if(!A)return
const {dist,walkable}=W,old=W.footRoute
const paths=[],doors=[[-36,-352],[-21,-330]]
const active=o=>o&&A.inside(o.x,o.z,.073)
const p=([x,z])=>({x,z})
const corners=[
  ...doors,[-38.54,-357.301],[-38.54,-370.209],[-41.107,-370.209],
  [-41.107,-364.04],[-45.52,-364.04],[-46.957,-364.04],[-46.957,-359.17],[-46.957,-368.74],
  [-44.438,-359.15],[-44.438,-368.712],[-41.23,-358.561],[-41.23,-374.073],
  [-34.5,-382],[-34.5,-372.4],[-34.5,-363.4],[-37.34,-355.44],
  [-31,-362.1],[-27.32,-362.1],[-23.795,-362.1],[-22.111,-362.1],[-22.111,-357.169],[-22.111,-366.92],
  [-24.465,-357.222],[-24.465,-366.951],[-31.024,-356.406],[-30.679,-369.792],
  [-37.888,-345],[-41.432,-346.437],[-41.272,-341.891],[-41.27,-335.518],
  [-37.102,-331.615],[-26.826,-344.106],[-28.752,-338.799],[-19.167,-333.392],
  [-47.495,-352],[-55,-352],[-45,-329.744],[-55,-329.744],[-20.92,-324.51]
].map(p)
// Build only if the two ordinary approaches both fail. The square's
// exterior graph does almost all the work, including the whole through walk.
function prepare(){
  if(paths.length)return
  for(const origin of corners){
    const adjacent=[]
    if(!W.blocked(origin.x,origin.z,.28)){
      for(let j=0;j<corners.length;j++){
        const v=corners[j]
        if(v!==origin&&dist(v,origin)<20&&walkable(origin,v))adjacent.push([j,dist(origin,v)])
      }
    }
    paths.push(adjacent)
  }
}
function join(a,b){
  if(walkable(a,b))return []
  prepare()
  const lengths=corners.map(v=>walkable(a,v)?dist(a,v):Infinity)
  const prev=corners.map(()=>-1),used=[]
  let best=Infinity,end=-1
  for(let k=0;k<corners.length;k++){
    let i=-1
    for(let j=0;j<corners.length;j++){
      if(!used[j]&&lengths[j]<best&&(i<0||lengths[j]<lengths[i]))i=j
    }
    if(i<0)break
    used[i]=true
    const length=lengths[i],v=corners[i]
    if(length+dist(v,b)<best&&walkable(v,b)){
      end=i;best=length+dist(v,b)
    }
    for(const [j,d] of paths[i])if(length+d<lengths[j]){
      lengths[j]=length+d;prev[j]=i
    }
  }
  if(end<0)return
  const result=[]
  for(let i=end;i>=0;i=prev[i])result.unshift(corners[i])
  return result
}
W.footRoute=(a,b)=>{
  const from=active(a),to=active(b)
  const route=old(a,b)
  if(!from&&!to)return route
  if(from&&to)return join(a,b)||route
  const inside=from?a:b,other=from?b:a,first=from?route[0]:route.at(-1)
  if(walkable(inside,first||other))return route
  const turn=corners[inside.z> -339?1:0],branch=join(inside,turn)
  if(!branch)return route
  return from?[...branch,turn,...old(turn,b)]:[...old(a,turn),turn,...branch.reverse()]
}
})()
