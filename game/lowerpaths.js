// The Parade, Lower Avenue and Old Town. Follow the visible kerbs without adding
// paving over them or altering route choices for the U1 and other traffic.
;(()=>{
'use strict'
const W=world,{dist}=W,original=W.footRoute,points=new Map(),spans=[]
const path=(name,...pairs)=>{
  const road={name,kind:'path',crossing:name==='Cross the Parade'}
  let a
  for(const [x,z] of pairs){
    const key=x+','+z
    if(!points.has(key))points.set(key,{x,z,edges:[]})
    const b=points.get(key)
    if(a){
      const len=dist(a,b)
      a.edges.push({to:b,road,len})
      b.edges.push({to:a,road,len})
      spans.push({a,b,len,road})
    }
    a=b
  }
}
// Aim for the pale stripe in the middle of a pavement. Draw in to the
// signal at the corners. The dimensions refer to the game's street grid.
const park=[-435,2],west=[-366.70,77.18],east=[-355.75,77.18]
const top=[-67.25,98.25],bottom=[-67.25,109.75],board=[-67.15,222.05]
const grub=[3.18,98.25],cross=[3.18,109.75],high=[3.18,222.05]
path('Victoria Park',park,[-402,52],[-369.4,76.65],west)
path('Adelaide Road',west,east)
path('Avenue Road',east,[-355.45,77.86],[-354,77.94],[-215.59,90.26],[-72.84,98.25],top)
path('Spencer Street',top,grub)
path('Spencer Street',bottom,cross)
path('Spencer Street',grub,cross)
path('Lower Avenue',top,bottom,board)
path('High Street',board,[-55,221.5],[-37,221.5],high,[14.82,222.05],[75,222.05])
path('High Street',board,[-67.15,234.1],[3.18,234.48],[4,233.85],[14.82,233.85],[75,234.1])
path('High Street',high,[3.18,234.48])
path('High Street',[14.82,222.05],[14.82,233.85])
path('Bath Street',cross,[2.5,117],[2.5,157],[1.87,160],[1.87,167],[2.5,170],[2.5,216],high)
path('Bath Street',[14.82,109.75],[14.82,222.05])
path('Bath Street',cross,[14.82,109.75])
path('Victoria Terrace',grub,[15.24,98.25])
path('Victoria Terrace',[15.24,98.25],[14.82,109.75])
path('Victoria Terrace',[2.55,18.66],[2.6,58],grub)
path('Victoria Terrace',[15.4,13.9],[15.45,58],[15.24,98.25])
path('Victoria Bridge',[-14.96,-13.84],[2.55,18.66])
path('Victoria Bridge',[-3.04,-20.16],[15.4,13.9])
path('The Parade',[-55.35,-84.38],[-40.2,-57.89],[-26,-32.3],[-20.7,-22.95],[-14.96,-13.84])
path('The Parade',[-43.02,-91.42],[-3.04,-20.16])
// The bandstand is reached under the two short-arm lamps from the
// Pump Rooms, or across the diagonal from the Dormer Place crossing.
path('Pump Room Gardens',[-55.35,-84.38],[-58.12,-88.54],[-85.64,-73.4],[-95.484,-72.15],[-107,-96],[-118.66,-98.73],[-118.66,-96.1])
path('Pump Room Gardens',[-107,-96],[-77.75,-125])
// The stripes in streets.js have about a metre to spare either side
// of their centre. Favour the inside edge to pass the signal poles.
const nw=[-77.75,-491.65],ne=[-64.95,-491.65],uw=[-79.1,-480.35],ue=[-66.25,-480.35]
const wwn=[-77.75,-404.65],wen=[-64.95,-404.65],wws=[-79.1,-393.35],wes=[-66.25,-393.35]
const rwn=[-77.75,-303.65],ren=[-64.95,-303.65],rws=[-79.1,-292.35],res=[-66.25,-292.35]
const dn=[-77.75,-134.23],en=[-64.5,-134.16]
path('The Parade',nw,uw,[-79.1,-447],[-77.85,-444],[-77.85,-437],[-79.1,-434],[-79.1,-409],wwn,wws,
  [-79.1,-308],[-77.75,-305.37],rwn,rws,[-79.1,-263],[-77.85,-259],[-77.85,-252.7],[-78.62,-251.7],
  [-79.1,-239.3],[-78.34,-237],[-78.34,-235],[-79.1,-232],[-79.1,-225],[-79.1,-212],[-79.1,-140],[-77.75,-136.37],dn)
path('The Parade',ne,ue,[-64.95,-475],wen,wes,[-64.95,-388],[-64.95,-352],ren,res,[-64.95,-287],[-64.95,-258],
  [-64.95,-239],[-65,-228],[-66,-225],[-66,-222],[-64.95,-212],[-65.44,-174],[-64.75,-148],en)
path('Cross the Parade',nw,ne)
path('Cross the Parade',uw,ue)
path('Cross the Parade',wwn,wen)
path('Cross the Parade',wws,wes)
path('Cross the Parade',rwn,ren)
path('Cross the Parade',rws,res)
path('Cross the Parade',dn,en)
// At Newbold Terrace cross beside the war memorial. The two lamp
// columns by the gardens sit in the middle of the eastern pavement.
path('The Parade',dn,[-77.75,-125],[-76.16,-122],[-75.35,-120.2],[-62.89,-97.37],[-55.35,-84.38])
path('The Parade',en,[-65.5,-126.5],[-60.26,-122],[-56.75,-115.62],[-52,-112.03],[-50.58,-108.52],[-43.02,-91.42])
// Regent Grove has no painted stripes. Join the west pavement
// on either side of the side street, clear of the cars by Town Hall.
path('Cross the Parade',[-79.1,-212],[-64.95,-212])
path('Cross the Parade',[-79.1,-225],[-66,-225])
path('Warwick Street',wws,[-89,-392.58],[-102,-393])
path('Regent Street',rws,[-105,-293])
path('Royal Priors',[-64.95,-352],[-48,-352])
path('Regent Court',[-64.95,-258],[-36,-258])
path('Christchurch Gardens',ne,[-43,-515])
// The forecourt runs south of Old Warwick Road. Cross the west arm of
// the Lower Avenue signals to rejoin the terrace outside Jo's.
const station=[-154.57,188.38]
path('Adelaide Road',west,[-366.97,130.8],[-366.97,142.7])
path('Old Warwick Road',[-366.97,142.7],[-362.24,143.57],[-260.4,163.62],station,[-80.99,230.65],[-79.25,233.19],[-67.15,234.1])
path('Station forecourt',station,[-156.04,198.04])
// Project onto a pavement rather than the nearest street corner. This
// matters outside Jo's, halfway along a terrace over 120 metres long.
function anchor(p){
  let nearest=11,hit
  for(const e of spans){
    const {a,b,len}=e,dx=b.x-a.x,dz=b.z-a.z
    const t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.z-a.z)*dz)/(len*len)))
    const v={x:a.x+t*dx,z:a.z+t*dz,edges:[]},d=dist(p,v)
    // A few centimetres towards the kerb shouldn't flip a close
    // choice between crossing here or at the next lights. Until the
    // player steps off the pavement, keep the current bank.
    if(e.road.crossing&&d<nearest&&Math.min(t,1-t)*len<2.6&&W.nearestRoad(p.x,p.z,false).gap>.58)continue
    if(d<nearest&&clear(p,v)){
      nearest=d
      hit={e,v}
    }
  }
  return hit
}
const local=p=>p.x>=-450&&p.x<=82&&p.z>=-521&&p.z<=241
// The shortcut to Shades can look clear on the paving map but pass
// straight through the side of a van. Test a proposed walk against
// parked car rectangles, enlarged by the player's shoulder clearance.
function clear(a,b){
  if(!W.walkable(a,b))return false
  const {abs,sin,cos}=Math,mx=(a.x+b.x)/2,mz=(a.z+b.z)/2,dx=b.x-mx,dz=b.z-mz
  for(const car of W.parked){
    const x=car.x-mx,z=car.z-mz
    if(abs(x)>abs(dx)+5||abs(z)>abs(dz)+5||!car.parked||car===a||car===b)continue
    // Separate on the car's two axes, then the normal to the walk.
    const c=cos(car.yaw),s=sin(car.yaw),[w,l]=cast.size(car.type)
    const u=dx*c+dz*s,v=dz*c-dx*s,r=w/2+.39,t=l/2+.39
    if(abs(x*c+z*s)>abs(u)+r||abs(z*c-x*s)>abs(v)+t)continue
    if(abs(x*dz-z*dx)<=r*abs(v)+t*abs(u))return false
  }
  return true
}
// For nearby venues, leave direct approaches alone unless the line
// runs along a traffic lane or diagonally across the junction.
function cutsRoad(a,b,d){
  if(d<18)return false
  const n=Math.ceil(d/1.55)
  for(let i=1;i<n;i++){
    const t=i/n,hit=W.nearestRoad(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t,false)
    if(hit.gap<-.6)return true
  }
  return false
}
function pavement(from,to){
  if(!from||!to||!local(from)||!local(to))return
  const d=dist(from,to)
  if(d<=68&&!cutsRoad(from,to,d)&&clear(from,to))return
  const start=anchor(from),end=anchor(to)
  if(!start||!end)return
  const a=start.v,b=end.v
  if(start.e===end.e){
    if(d<=68&&clear(from,to))return
    const chain=dist(from,a)<1.85&&clear(from,b)?[b]:[a,b]
    chain.pavement=true
    return chain
  }
  const edge=(p,q,road)=>({to:q,road,len:dist(p,q)})
  for(const p of [start.e.a,start.e.b])a.edges.push(edge(a,p,start.e.road))
  // Only this small private graph sees the temporary exit connections.
  // The car, pedestrian and bus simulations keep their original graph.
  const finish=[end.e.a,end.e.b]
  for(const p of finish)p.edges.push(edge(p,b,end.e.road))
  let chain
  try{chain=W.route(a,b,false)}finally{for(const p of finish)p.edges.pop()}
  if(!chain.length)return
  let length=dist(from,a)+dist(b,to)
  for(let i=1;i<chain.length;i++)length+=dist(chain[i-1],chain[i])
  // The station forecourt needs two marked crossings to reach Lower
  // Avenue. Longer detours are better served by the regional graph.
  if(length>d*1.76+9)return
  // In the last four metres ordinary guidance looks for the *next*
  // junction. Keep the crossing visible through the first steps off
  // the kerb. A projection can attach to a crossing at either tip
  // without actually using it, so check the far end of the leg too.
  for(let i=1;i<chain.length&&dist(from,chain[i-1])<=4.2;i++){
    const p=chain[i-1],q=chain[i],leg=dist(p,q)
    if(leg>2&&p.edges.some(e=>e.to===q&&e.road.crossing)){
      chain.crossing={end:q,underway:start.e.road.crossing&&W.nearestRoad(from.x,from.z,false).gap<0}
      break
    }
  }
  // After a turn resist pulling walkers back onto the junction they
  // just passed. Preserve the bend around a shelter or signal post.
  while(chain.length>1&&dist(chain[0],from)<1.85&&clear(from,chain[1]))chain.shift()
  if(chain.length>1&&(dist(b,to)<.55||dist(b,chain.at(-2))<.25)&&clear(chain.at(-2),to))chain.pop()
  chain.pavement=true
  return chain
}
W.footRoute=(from,to)=>pavement(from,to)||original(from,to)
W.lowerSpans=spans
})()
