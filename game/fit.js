// North-up control frame for the whole of Warwick. See CAMPUS-PLAN.html.
// These are interpreted plan coordinates, calibrated against Zeeman's long side.
;(()=>{
'use strict'
const A=atlas, scale=2.75/1.92, g=A.academic.point
const p=(x,y)=>[-995+(x-753.69)*scale,-4680+(y-646.63)*scale]
const inv=(x,z)=>[(x+995)/scale+753.69,(z+4680)/scale+646.63]
const pts=points=>points.map(q=>p(...q))
const raw=(name,points,width=7,kind='street')=>{
  const r={name,points,width,kind}; A.roads.push(r);return r
}
const road=(name,points,w,k)=>raw(name,pts(points),w,k)
const path=(name,points,w=3.5)=>road(name,points,w,'path')
const update=(o,X,Y,yaw)=>{[o.x,o.z]=p(X,Y);if(yaw!==undefined)o.yaw=yaw;return o}
const move=(name,X,Y,yaw,i=0)=>update(A.buildings.filter(b=>b.name===name)[i],X,Y,yaw)
let seed=97300
const lot=(type,name,X,Y,w,d,h,yaw=0)=>{
  const b=update({type,name,h,w,d,solid:true,seed:++seed},X,Y,yaw)
  A.buildings.push(b);return b
}
const pin=(name,X,Y,yaw)=>{
  let q=A.pois.find(q=>q.name===name)
  if(!q){q={area:'Warwick',name,kind:'place'};A.pois.push(q)}
  return update(q,X,Y,yaw)
}
const stop=(name,X,Y)=>update(A.stops.find(s=>s.name===name),X,Y)
const water=(name,points)=>A.water.push({name,points:pts(points)})
const park=(name,points,trees=.25)=>A.parks.push({name,points:pts(points),trees})
const tree=(x,y,h=10)=>A.trees.push([...p(x,y),h])
const outline=(b,points)=>{b.outline=pts(points);return b}
A.fit={p,inv,road,path,move,lot,pin,stop,water,park,tree,outline,scale}
const square=new Set(['Academic Loop Road','Academic Square','Statistics Walk','Zeeman Walk','Academic Loop','Materials Walk','Foundry Walk'])
const first=A.roads.findIndex(r=>r.name==='Scarman roundabout')
if(first<0)throw Error('Missing campus road anchor')
A.roads=A.roads.filter((r,i)=>{
  if(r.name==='Charter Avenue')r.points.shift()
  if(i<first)return !['Kirby Corner roundabout','Westwood Heath Road','Gibbet Hill Road'].includes(r.name)
  if(r.name==='Digital Laboratory'){r.points.shift();return true}
  if(r.name==='Library Walk'&&r.points.some(([x])=>x===g(-133,64)[0])){
    r.points=r.points.slice(r.points.findIndex(([x])=>x===g(-133,64)[0]));return true
  }
  return square.has(r.name)
})
A.parks=A.parks.filter(r=>!['Kirby Corner island','Scarman island','Westwood Heath island','Cryfield island','Tocil Wood','Warwick Green','Lakeside','Cryfield','Tocil field','Heronbank','Sherbourne Green'].includes(r.name))
A.water=A.water.filter(o=>!['Lakeside','Tocil lake','Bluebell lake'].includes(o.name))
A.signals=A.signals.filter(([x,z])=>x> -500||z> -3900||z< -4920)
A.trees=A.trees.filter(([x,z])=>x> -512||z> -3900||z< -5150)
function island(name,x,y,r,anchors){
  const ring=Array.from({length:16},(_,i)=>[x+r*Math.cos(i*Math.PI/8),y+r*Math.sin(i*Math.PI/8)])
  for(const i in anchors)ring[i]=anchors[i]
  ring[16]=ring[0]
  road(name+' roundabout',ring,7,'roundabout')
  park(name+' island',ring.slice(0,-1).map(([a,b])=>[x+.57*(a-x),y+.57*(b-y)]),0)
}
island('Westwood Heath',413,604,10,{12:[413,594],14:[422,597],8:[403,604],3:[417,613]})
island('Scarman',521,742,11,{0:[532,742],8:[510,742],11:[517,732],3:[525,752]})
island('University',626,1003,10,{12:[626,993],4:[626,1013]})
island('Cryfield',670,1184,11,{8:[659,1184],12:[670,1173],1:[680,1188]})
road('Westwood Heath Road',[[126,633],[286,648],[339,635],[403,604]],7,'rural')
road('Gibbet Hill Road',[[417,613],[445,661],[464,677],[497,705],[517,732]],9)
road('Gibbet Hill Road',[[525,752],[540,777],[552,800],[573,869],[596,923],[602,939],[613,963],[620,977],[626,993]],10)
road('Gibbet Hill Road',[[626,1013],[633,1058],[638,1122],[648,1153],[670,1173]],9)
road('Gibbet Hill Road',[[680,1188],[745,1221],[797,1257],[893,1290]],9,'rural')
stop('University Interchange',620,977)
pin('University Interchange',624,976)
path('Interchange Walk',[[620,977],[622,950],[627,923]],5)
raw('University Road',[p(798,784),g(-16,193),g(23,182),g(48,167),g(65,131)],7)
raw('Lynchgate Road',[p(895,546),p(912,605),p(936,646),p(982,659),[-541,-4663],[-541,-4575]],8)
stop('Cannon Park',912,605)
path('Cannon Park Walk',[[912,605],[943,598],[969,598]])
pin('Cannon Park Shopping Centre',969,598)
})()
