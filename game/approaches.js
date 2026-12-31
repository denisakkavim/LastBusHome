// The 2017 short side of the mall faces the road down to Claycroft.
// See CANNON-FIT.md for evidence, constraints and limits of the Canley joins.
;(()=>{
'use strict'
const A=atlas,{p,inv,stop,road,park}=A.fit
const named=name=>A.roads.find(r=>r.name===name)
const junction=(name,x,y,r)=>{
  const pts=Array.from({length:16},(_,i)=>[x+r*Math.cos(i*Math.PI/8),y+r*Math.sin(i*Math.PI/8)])
  pts[0]=[x+r,y];pts[4]=[x,y+r];pts[8]=[x-r,y];pts[12]=[x,y-r]
  road(name+' roundabout',[...pts,pts[0]],7,'roundabout')
  park(name+' island',pts.map(([a,b])=>[x+(a-x)*.59,y+(b-y)*.59]),.04)
}
// Preserve the shared Canley vertices. The former west end of Canley Road
// and the first part of Charter Avenue cut through the middle of the mall.
const old=named('Charter Avenue').points
const [, ,mitchell,...tail]=old
if(!mitchell||mitchell[0]!==-534)throw Error('Recheck Charter Avenue joins')
named('Canley Road').points.shift()
named('Cannon Hill Road').points.unshift([-541,-4663])
named('Kirby Corner Road').points.splice(-1,1,p(915,269))
A.roads=A.roads.filter(r=>r.name!=='Lynchgate Road'&&r.name!=='Charter Avenue')
// A terrace on the old alignment of Canley Road occupied the retail site.
// Put the row back facing the north side of Charter Avenue.
for(const b of A.buildings){
  const [x,z]=inv(b.x,b.z)
  if(b.type==='terrace'&&Math.hypot(x-1000,z-424)<2){
    ;[b.x,b.z]=p(1021,206)
    b.yaw=Math.PI+.252
  }
}
// One continuous bend at the top of the Science Park, then two islands,
// the Charter Avenue frontage and a compressed join into Canley.
named('Kirby Corner roundabout').name='Lynchgate roundabout'
junction('Kirby Corner',922,269,7)
junction('Charter Avenue',957,214,10)
road('Lynchgate Road',[[895,526],[890,498],[890,467],[900,405],[912,361],[926,321],[926,300],[922,276]],8)
road('Kirby Corner Road',[[922,262],[939,245],[957,224]],8)
road('Charter Avenue',[[877,208],[913,211],[947,214]],8)
A.roads.push({name:'Charter Avenue',width:8,kind:'street',points:[
  p(967,214),p(996,214),p(1045,226),p(1057,279),mitchell,...tail
]})
// The south arm is a separate access to the Claycroft car park. The 11
// rounds the corner on the east, then calls on the south face of Tesco.
junction('De Montfort Way',1005,510,10)
const south=road('Lynchgate Road',[[905,536],[914,532],[935,520],[952,515],[995,510]],9.5)
south.noParking=true
stop('Cannon Park',935,520)
A.roads.push({name:'Sir Henry Parkes Road',width:8,kind:'street',points:[
  p(1015,510),p(1041,527),p(1066,554),[-508,-4775]
]})
})()
