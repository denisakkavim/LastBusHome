/* Mill Weir Studio • compile the memory map into local cells */
(() => {
'use strict'
const {abs,sin,cos,hypot,PI,min,max,floor}=Math;
const sides=[-1,1],A=atlas;
const nodes=[],segments=[],cells=new Map(),junctions=new Map(),obstacles=new Map(),grid=new Map();
const water=[],trees=[],lights=[],parked=[],fixtures=[];
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
function node([x,z]){
  let k=x+','+z;
  if(!junctions.has(k)){
    let n={id:nodes.length,x,z,edges:[],name:'',signal:A.signals.some(p=>p[0]===x&&p[1]===z)};
    nodes.push(n);junctions.set(k,n)
  }
  return junctions.get(k)
}
function index(map,r,x,z,w,d,obj){
  for(let i=floor((x-w)/r);i<=floor((x+w)/r);i++)for(let j=floor((z-d)/r);j<=floor((z+d)/r);j++){
    let k=i*10000+j;if(!map.has(k))map.set(k,[]);map.get(k).push(obj)
  }
}
const at=(map,r,x,z)=>map.get(floor(x/r)*10000+floor(z/r))||[];
function feature(x,z,r,draw){
  let i=floor(x/58),j=floor(z/58),k=i*10000+j;
  if(!cells.has(k))cells.set(k,{x:i*58+29,z:j*58+29,r:42,models:[],lods:[]});
  let cell=cells.get(k);cell.r=max(cell.r,dist(cell,{x,z})+r);
  draw.location={x,z};cell.models.push(draw)
}
function addBlock(x,z,w,d,yaw){
  let r=hypot(w,d)/2+.1;
  index(obstacles,24,x,z,r+3,r+3,{x,z,w:w/2,d:d/2,c:cos(yaw),s:sin(yaw)})
}
function inside(points,x,z){
  let yes=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    let [u,v]=points[i],[a,b]=points[j];
    if((v>z)!==(b>z)&&x<(a-u)*(z-v)/(b-v)+u)yes=!yes;
  }
  return yes
}
function roadGap(s,x,z){
  const dx=x-s.x,dz=z-s.z;
  return hypot(max(0,abs(dx*s.sin-dz*s.cos)-s.l/2),dx*s.cos+dz*s.sin)-s.w/2
}
function nearestRoad(x,z,all=true){
  let best=Infinity,road=null;
  for(let r of at(grid,50,x,z)){
    if(!all&&r.path)continue;
    let d=roadGap(r,x,z);if(d<best){best=d;road=r}
  }
  return {road,gap:best}
}
function surface(x,z){
  const rise=window.paradeCivic?.stair(x,z);if(rise!==undefined)return rise;
  let {road,gap}=nearestRoad(x,z);
  if(!road)return -.04;
  if(gap<=0)return road.path?.035:0;
  if(road.paved&&gap<2.4)return .12;
  return -.04
}
function blocked(x,z,r=.3,camera=false){
  for(let o of at(obstacles,24,x,z)){
    if(camera&&o.kind)continue;
    const dx=x-o.x,dz=z-o.z,u=abs(dx*o.c+dz*o.s)-o.w;
    if(u>=r)continue;
    const v=abs(dz*o.c-dx*o.s)-o.d;
    if(v>=r)continue;
    // The large round probes on a van used to acquire square corners
    // beside a narrow lamp. Test distance to the actual base instead.
    if(!o.kind||u<=0||v<=0||u*u+v*v<r*r)return true
  }
  for(let o of water)if(abs(o.x-x)<o.w&&abs(o.z-z)<o.d&&inside(o.points,x,z)){
    if(!at(grid,50,x,z).some(s=>roadGap(s,x,z)<(s.paved?2:0)))return true
  }
  return x< -1950||x>2600||z< -6740||z>900
}
function nearest(p,drive){
  if(p.edges)return p;
  let n=null,d=Infinity;
  for(const v of nodes){
    const t=(v.x-p.x)**2+(v.z-p.z)**2;
    if(t<d&&(!drive||v.edges.some(e=>e.road.kind!=='path'))){n=v;d=t}
  }
  return n
}
function route(a,b,drive=true){
  const start=nearest(a,drive),end=nearest(b,drive);
  if(!start||!end)return [];
  // The estimate stays constant for a given node and destination.
  // Preserve the insertion order of tied alternatives when the cost falls.
  const state=new Map(),queue=new Set();
  function consider(node,cost,from){
    let step=state.get(node);
    if(!step){
      step={node,guess:dist(node,end)*.65};state.set(node,step)
    }else if(cost>=step.cost)return;
    step.cost=cost;step.score=cost+step.guess;step.from=from;
    queue.add(step)
  }
  consider(start,0);
  while(queue.size){
    let next,least=Infinity;
    for(const q of queue)if(q.score<least){least=q.score;next=q}
    queue.delete(next);
    if(next.node===end){
      const out=[];
      for(let step=next;step;step=step.from)out.push(step.node);
      return out.reverse()
    }
    for(let {to,len,road} of next.node.edges){
      if(drive&&road.kind==='path')continue;
      // A footpath can be longer and still cost less than walking along a
      // busy carriageway. The interchange otherwise sends people into a
      // waiting bus. Keep ordinary streets usable where no path exists.
      const price=drive
        ? (road.kind==='motorway'?.73:road.kind==='rural'?.87:1)
        : (road.kind==='path'?1:road.kind==='motorway'?6:1.52);
      consider(to,next.cost+len*price,next)
    }
  }
  return []
}
window.signal=(node,yaw,hour)=>{
  const cycle=(hour*360+node.id*3+(abs(cos(yaw))<.7?13:0))%26;
  return cycle<9?'green':cycle<11?'amber':cycle<24.8?'red':'prepare'
};
const point=(s,u,v)=>({x:s.x+u*s.cos-v*s.sin,z:s.z+u*s.sin+v*s.cos});
for(let road of A.roads){
  let rail=road.kind==='rail';
  for(let i=1;i<road.points.length;i++){
    const a=rail?{x:road.points[i-1][0],z:road.points[i-1][1]}:node(road.points[i-1]);
    const b=rail?{x:road.points[i][0],z:road.points[i][1]}:node(road.points[i]);
    const l=dist(a,b);if(l<.01)continue;
    const yaw=Math.atan2(b.x-a.x,a.z-b.z);
    let s={a,b,x:(a.x+b.x)/2,z:(a.z+b.z)/2,l,w:road.width,yaw,sin:sin(yaw),cos:cos(yaw),road,
      paved:['street','bridge'].includes(road.kind),path:road.kind==='path',rail};
    if(!rail){
      // Destinations remain reachable by private car, on foot and by cab.
      // Through traffic has no turning space at this final short-stay bay.
      const access=s.access=!!road.dropOffEnd&&i===road.points.length-1;
      a.edges.push({to:b,len:l,road,access});if(road.kind!=='roundabout')b.edges.push({to:a,len:l,road,access});
      index(grid,50,s.x,s.z,abs(a.x-b.x)/2+38,abs(a.z-b.z)/2+38,s)
    }
    segments.push(s)
  }
}
// Fit the base, not the whole silhouette. Keep centre lines and last walks
// clear before submitting a prop to either the collision or the art cells.
const fittings=[],clearways=new Map();
function protect(p,q,r){
  const dx=q.x-p.x,dz=q.z-p.z,l=hypot(dx,dz);
  index(clearways,50,(p.x+q.x)/2,(p.z+q.z)/2,abs(dx)/2+r,abs(dz)/2+r,{p,dx,dz,l2:l*l||1,r})
}
for(const p of A.pois){
  protect(p,nearest(p,false),.51);
  protect(p,p,.86)
}
protect(A.start,A.start,1);
// Insert foot-only turns on existing paving after the road graph is
// complete. Keep every original node ID and every drive edge. Adding
// a second mesh here would overlay the existing kerb and change its height.
for(const road of A.pavements||[]){
  const [a,b]=road.join.map(node),path=road.points.map(node),corner=path[0]
  const ab=a.edges.find(e=>e.to===b&&e.road.kind==='path')
  const ba=b.edges.find(e=>e.to===a&&e.road.kind==='path')
  if(!ab||!ba)throw Error('Missing footpath at '+road.name)
  for(const [from,edge] of [[a,ab],[b,ba]]){
    edge.to=corner;edge.len=dist(from,corner)
    corner.edges.push({to:from,len:edge.len,road:edge.road})
  }
  for(let i=1;i<path.length;i++){
    const p=path[i-1],q=path[i],len=dist(p,q)
    p.edges.push({to:q,len,road});q.edges.push({to:p,len,road})
    protect(p,q,.51)
  }
}
for(const s of segments)if(!s.rail){
  for(const u of s.path||s.road.kind==='roundabout'?[0]:[-s.w/4,s.w/4])
    protect(point(s,u,-s.l/2),point(s,u,s.l/2),s.path?.51:1.43)
}
function acrossRoute(px,pz,radius){
    for(const {p,dx,dz,l2,r} of at(clearways,50,px,pz)){
      const u=px-p.x,v=pz-p.z,a=max(0,min(1,(u*dx+v*dz)/l2));
      if((u-a*dx)**2+(v-a*dz)**2<(radius+r)**2)return true
    }
    return false
}
function furniture(kind,x,z,w,d,yaw=0,preview=false){
  if(![x,z,w,d,yaw].every(Number.isFinite)||w<=0||d<=0)throw Error('Invalid footprint for '+kind);
  // A post on one pavement can be in the next road at an acute fork.
  if(nearestRoad(x,z,false).gap<min(w,d)/2+.12)return false;
  const r=hypot(w,d)/2,c=cos(yaw),s=sin(yaw);
  // Use a row of small volumes for a long railing rather than reserving
  // a circle the diameter of a bridge.
  const n=ceilParts(max(w,d)),radius=hypot(min(w,d),max(w,d)/n)/2;
  for(let i=0;i<n;i++){
    const t=(i+.5)/n-.5,px=x+t*(w>=d?c*w:-s*d),pz=z+t*(w>=d?s*w:c*d);
    if(blocked(px,pz,.06))return false;
    if(acrossRoute(px,pz,radius))return false
  }
  if(preview)return true;
  const solid={kind,x,z,w:w/2,d:d/2,c,s,yaw};
  index(obstacles,24,x,z,r+3,r+3,solid);fittings.push(solid);
  return true
}
function ceilParts(length){return Math.ceil(length/.42)}

for(const n of nodes){
  const exits=n.edges.filter(e=>e.road.kind!=='path');
  n.junction=exits.length>2||exits.length===2&&abs(sin(Math.atan2(exits[0].to.z-n.z,exits[0].to.x-n.x)-Math.atan2(exits[1].to.z-n.z,exits[1].to.x-n.x)))>.35;
  n.trim=n.junction?max(3,...exits.map(e=>e.road.width/2+.2)):.14
}
for(const b of A.buildings){
  if(b.solid!==false)addBlock(b.x,b.z,b.w,b.d,b.yaw);
  if(b.floodlights)lights.push(...b.floodlights)
  feature(b.x,b.z,hypot(b.w,b.d)/2,Object.assign(lod=>building(b,lod),{plot:b}))
}
// A bay's seed and position identify its car in saved journeys. These
// states come from the 1.4 generator immediately before the named joins.
// Resume each unchanged stretch independently when editing a road or
// inserting a new one. Keys use map coordinates, never array indices.
const streetSeeds=new Map([
  ['Cannon Hill Road/-541/-4575',3865650519],
  ['Canley Road/-590/-4984',3715710763],
  ['Bishop Street/1400/-6320',4288799771],
  ['Regent Street/1/-298',3267420211],
  ['Christchurch Gardens/-72/-486',2017233495],
  ['Social Sciences/-1203/-4378',2525447838],
  ['Westwood Way/-1483/-4755',1077058922],
  ['Millburn Hill Road/-1237/-4943',4130952604],
  ['Westwood House/-1088/-5046',572103214],
  ['Charter Avenue/-534/-5098',3863801],
  ['The Tiltyard/-1245/-2612',250097161]
])
let rng=G.rand(2018);
function plant(x,z,h){
  let seed=floor(rng()*1e9);
  if(A.courts?A.courts.clear(x,z,.25):x> -1603&&x< -1577&&z> -4528&&z< -4504)return; // Sherbourne Block 5 forecourt
  if(x> -526&&x< -450&&z> -42&&z<34)return; // Victoria Park bowling greens
  // Reserve late-built river features in game/leam.js after consuming
  // the seed. An upstream map edit can change the park tree sequence.
  if(x>21&&x<226&&z> -106&&z<9){
    if(hypot(x-25.82,z+92.17)<2.8||hypot(x-211.88,z+99.4)<4.8)return; // Obelisk and clock
    if(x>204&&x<224&&abs(z+82+.69*(x-214))<7.1)return; // Aviary and portico
    if(x>138&&x<161&&abs(z+11+.271*(x-151))<8.1)return; // Boat centre and jetty
    if(x>159&&x<209&&abs(z+12.66+.355*(x-184))<8.34)return; // Boating pond
  }
  if(blocked(x,z,.17)||acrossRoute(x,z,.23)||A.pois.some(p=>dist(p,{x,z})<2.6))return;
  feature(x,z,h,lod=>worldArt.tree(x,z,h,seed,lod));trees.push({x,z,h});
  addBlock(x,z,.32,.32,0)
}
for(const [x,z,h] of A.trees)plant(x,z,h||8);
for(const s of segments){
  const {x,z,l,w,paved,path,yaw,road,a,b}=s,r=w/2;
  const resume=streetSeeds.get(road.name+'/'+Math.round(a.x)+'/'+Math.round(a.z));
  if(resume!==undefined)rng=G.rand(resume);
  feature(x,z,l/2+w,lod=>worldArt.street(s,lod));
  if(s.rail)continue;
  if(paved&&road.kind!=='bridge'){
    for(const side of sides){
      for(let v=13-l/2;v<l/2-9;v+=30){
        const p=point(s,side*(r+.51),v);
        // At the Parade Lodges the regular lighting rhythm put a post in the gate.
        if(hypot(p.x+25.04,p.z+57.32)<.2){p.x+=2.6;p.z+=4.61}
        if(furniture('lamp',p.x,p.z,.213,.213)){
          lights.push([p.x,5.5,p.z,1.8]);
          feature(p.x,p.z,6,lod=>worldArt.lamp(p.x,p.z,yaw+side*PI/2,lod))
        }
        if(rng()<.17){
          const q=point(s,side*(r+.89),v+1.54);
          // Leave the initial line of travel clear on the Town Hall side.
          if(road.name==='The Parade'&&hypot(q.x+65.81,q.z+143.54)<.02)q.x-=.27;
          if(furniture('postbox',q.x,q.z,.59,.59))feature(q.x,q.z,2,lod=>worldArt.postbox(q.x,q.z,lod))
        }
      }
      if(w>=7.8)for(let v=15-l/2;v<l/2-12;v+=9+rng()*11){
        if(rng()>.58||road.name==='The Parade'&&abs(z+139)<30)continue;
        let p=point(s,side*(r-.79),v);
        let type=['hatch','hatch','estate','van','taxi'][floor(rng()*5)];
        const seed=floor(rng()*1e8);
        // At a fork a bay along one road can stick into the next. Reserve
        // the largest van's horizontal half diagonal, after seeding.
        if(road.noParking||s.access||at(grid,50,p.x,p.z).some(q=>q!==s&&roadGap(q,p.x,p.z)<2.9))continue;
        parked.push({...p,parked:true,type,seed,speed:0,yaw:yaw+(side>0?PI:0)})
      }
    }
    for(let [n,sign] of [[a,-1],[b,1]])if(n.signal){
      let p=point(s,-sign*(r+.46),sign*(6.6-l/2));
      if(furniture('signal',p.x,p.z,.16,.16))fixtures.push({...p,node:n,yaw:yaw+(sign<0?PI:0)})
    }
  }
  if(road.kind==='rural'||road.kind==='motorway'){
    for(let v=11-l/2;v<l/2-10;v+=11+rng()*10){
      let p=point(s,(r+6+rng()*9)*(rng()<.5?-1:1),v);
      if(nearestRoad(p.x,p.z).gap>3)plant(p.x,p.z,6+rng()*10)
    }
  }
}
for(let i=parked.length-1;i>=0;i--)if(A.stops.some(p=>dist(p,parked[i])<35)||narrow(parked[i])||A.start&&dist(parked[i],A.start)<14)parked.splice(i,1);
function narrow(p){const s=nearestRoad(p.x,p.z,false).road;return s&&s.w<=8.1&&cos(s.yaw-p.yaw)>0}
// Two converging roads can both claim the same parking bay. Award it
// once in road order, after seeding, so the rest of the town stays put.
const occupied=new Map();
let count=0;
for(const p of parked){
  if(at(occupied,12,p.x,p.z).some(q=>dist(p,q)<5.2))continue;
  index(occupied,12,p.x,p.z,5.2,5.2,p);
  parked[count++]=p;
}
parked.length=count;
for(const p of parked){
  const s=nearestRoad(p.x,p.z,false).road;
  if(s)(s.bays??={})[cos(s.yaw-p.yaw)>0?-1:1]=true
}
parked.unshift({x:4.42,z:-127,...A.pixo,yaw:PI,seed:3,speed:0,type:'pixo',color:0xdf2726,parked:true},
  {x:-4.42,z:-122,...A.estate,yaw:0,seed:6,speed:0,type:'estate',parked:true});
for(let [polys,kind] of [[A.water,'water'],[A.parks,'park'],[A.fields,'field']]){
  for(let o of polys){
    let xs=o.points.map(p=>p[0]),zs=o.points.map(p=>p[1]);
    let x=(min(...xs)+max(...xs))/2,z=(min(...zs)+max(...zs))/2,w=max(...xs)-x,d=max(...zs)-z;
    if(kind==='water')water.push({...o,x,z,w,d});
    const tris=triangulate(o.points);
    feature(x,z,hypot(w,d),lod=>worldArt.land(o,kind,tris,lod));
    for(let j=0;j<min(550,w*d*(o.trees||0)/37);j++){
      let a=x+w*(rng()*2-1),b=z+d*(rng()*2-1);
      if(inside(o.points,a,b)&&nearestRoad(a,b).gap>1.5)plant(a,b,5+rng()*9)
    }
  }
}
function triangulate(points){
  const p=points.slice(),res=[];
  const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  if(p.reduce((s,a,i)=>s+cross([0,0],a,p[(i+1)%p.length]),0)<0)p.reverse();
  while(p.length>=3){
    let ok=false;
    for(let i=0;i<p.length;i++){
      let a=p[(i+p.length-1)%p.length],b=p[i],c=p[(i+1)%p.length];
      if(cross(a,b,c)<=0)continue;
      if(p.some(t=>t!==a&&t!==b&&t!==c&&cross(a,b,t)>0&&cross(b,c,t)>0&&cross(c,a,t)>0))continue;
      res.push([a,c,b]);p.splice(i,1);ok=true;break
    }
    if(!ok)break
  }
  return res
}
let tick=0;
function visible(view){
  let result=[];tick++;
  const {x,z,yaw,far,detail}=view,dx=sin(yaw),dz=-cos(yaw);
  for(let cell of cells.values()){
    let vx=cell.x-x,vz=cell.z-z,d=hypot(vx,vz),q=max(0,d-cell.r);
    if(q>far||q>83&&vx*dx+vz*dz+cell.r*1.6<.45*d){
      if(tick%60===1&&tick-cell.last>180)cell.lods=[];
      continue
    }
    let lod=d<55+detail*23?0:d<130+detail*35?1:2;
    cell.last=tick;
    if(!cell.lods[lod]){
      G.begin();for(let f of cell.models)f(lod);
      cell.lods[lod]=G.end()
    }
    result.push(cell.lods[lod])
  }
  return result
}
// Broad-phase query for an exterior camera. Repeated records at cell
// boundaries are harmless because each ray selects the nearest contact.
function cameraSolids(x,z,r,visit){
  for(let i=floor((x-r)/24);i<=floor((x+r)/24);i++)
    for(let j=floor((z-r)/24);j<=floor((z+r)/24);j++)
      for(const o of obstacles.get(i*10000+j)||[])visit(o)
}
window.world={cameraSolids,furniture,fittings,addBlock,feature,nodes,route,nearest,nearestRoad,segments,surface,blocked,lights,trees,parked,fixtures,visible,cells,point,dist};
if(window.worldArt)worldArt.decorate?.();
for(const road of A.pavements||[])road.landing?.(world)
A.lakes?.();
A.northGrounds?.();
A.cannon?.yard?.();
window.primrose?.street?.();
// Draw and collide from the same trimmed edge. These fittings are low
// enough for the camera to pass overhead. The verge and the two sides
// of the centre reservation stay clear of every drive lane.
if(window.worldArt?.railSpan)for(const road of segments)if(road.road.kind==='motorway'){
  const {yaw,cos:c,sin:s}=road
  for(const k of [-1,0,1]){
    const radius=k?road.w*.5+.31:0
    const {lo,hi}=worldArt.railSpan(road,k,radius)
    if(hi<=lo)continue
    const {x,z}=point(road,k*radius,(lo+hi)*.5),d=(hi-lo)*.5
    const solid={kind:'guardrail',x,z,w:k?.06:.39,d,c,s,yaw}
    index(obstacles,24,x,z,abs(d*s)+3.1,abs(d*c)+3.1,solid)
    fittings.push(solid)
  }
}
})();
