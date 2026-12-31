// Shortest paths and tie handling for public roads and temporary pavement
// links. No graphics context required.
'use strict';
const assert=require('node:assert/strict');
require('./test-world');
const w=world;
function expected(path,start,end,drive=true){
 const actual=w.route(start,end,drive);
 assert.equal(actual.length,path.length);
 for(let i=0;i<actual.length;i++)assert.equal(actual[i],path[i]);
}
function join(a,b,len,kind='street'){a.edges.push({to:b,road:{kind},len})}
const vertex=(x=0,z=0)=>({x,z,edges:[]});
{
 // The first branch enters the queue before the second. A later shortcut
 // lowers the first to exactly the cost of the second. Keep that priority.
 const [a,b,c,d,e]=Array.from({length:5},()=>vertex());
 join(a,b,5);join(a,c,2);join(a,d,1);join(d,b,1);join(b,e,1);join(c,e,1);
 expected([a,d,b,e],a,e);
 expected([a],a,a);
 expected([],e,a);
 assert.deepEqual([a,b,c,d,e].map(q=>Object.keys(q)),Array(5).fill(['x','z','edges']));
}
{
 const [a,b,c,d,e,f]=Array.from({length:6},()=>vertex());
 join(a,b,7,'path');join(b,e,1,'path');
 join(a,c,9);join(c,e,1);
 join(a,d,10,'rural');join(d,e,1,'rural');
 join(a,f,12,'motorway');join(f,e,1,'motorway');
 expected([a,b,e],a,e,false);
 expected([a,f,e],a,e);
}
{
 // Reach a few actual regional and local destinations and check the
 // direction, membership and cost of every step against a separate search.
 const points=['Royal Pump Rooms','The Piazza','Broadgate','Warwick Arts Centre','Royal Leamington Spa station','All Saints Church'].map(name=>atlas.pois.find(p=>p.name===name));
 assert(points.every(Boolean));
 function cost(e,drive){
   const k=e.road.kind;
   if(drive&&k==='path')return Infinity;
   const factor=drive?(k==='motorway'?.73:k==='rural'?.87:1):(k==='path'?1:k==='motorway'?6:1.52);
   return e.len*factor;
 }
 function costsFrom(a,drive){
   const costs=new Map([[a,0]]),pending=new Set([a]);
   while(pending.size){
     const p=pending.values().next().value;pending.delete(p);
     for(const e of p.edges){
       const price=costs.get(p)+cost(e,drive);
       if(price<(costs.get(e.to)??Infinity)){costs.set(e.to,price);pending.add(e.to)}
     }
   }
   return costs
 }
 let count=0;
 for(const drive of [true,false])for(const a of points){
   const start=w.nearest(a,drive),costs=costsFrom(start,drive);
   for(const b of points)if(a!==b){
     const end=w.nearest(b,drive),route=w.route(a,b,drive);
     assert.equal(route[0],start);assert.equal(route.at(-1),end);
     let total=0;
     for(let i=1;i<route.length;i++){
       const links=route[i-1].edges.filter(e=>e.to===route[i]);
       total+=Math.min(...links.map(e=>cost(e,drive)))
     }
     assert(Math.abs(total-costs.get(end))<1e-7,a.name+' to '+b.name);
     count++;
   }
 }
 console.log(count+' least-cost itineraries, plus ties, one-way roads and temporary nodes')
}
