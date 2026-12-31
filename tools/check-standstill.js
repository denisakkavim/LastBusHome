// node tools/check-standstill.js
// Two stops recorded driving the Pixo from the Parade towards campus.
// Recreate the last few metres, with the human driver now holding the brake.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {sin,cos}=Math
function separation(a,b){
  // Project all four corners, independently of the traffic's obstacle code.
  function project(c,t){
    const [w,l]=cast.size(c.type),values=[]
    for(const x of [-w/2,w/2])for(const z of [-l/2,l/2]){
      const X=c.x+x*cos(c.yaw)-z*sin(c.yaw),Z=c.z+x*sin(c.yaw)+z*cos(c.yaw)
      values.push(X*cos(t)+Z*sin(t))
    }
    return [Math.min(...values),Math.max(...values)]
  }
  let gap=-Infinity
  for(const t of [a.yaw,b.yaw])for(const d of [0,Math.PI/2]){
    const [A,B]=project(a,t+d),[C,D]=project(b,t+d)
    gap=Math.max(gap,A-D,C-B)
  }
  return gap
}
function trial(name,hz=30){
  const ring=name==="Blackdown"||name==="grazing corner"
  function vertex(x,z){
    const n=world.nodes.find(n=>n.x===x&&n.z===z)
    assert(n,'Missing road at '+[x,z])
    return {x,z,n,ring,signal:n.signal,setback:ring?8.5:10.65,cars:[],until:0}
  }
  function road(a,b,lane){
    const len=world.dist(a,b),dx=(b.x-a.x)/len,dz=(b.z-a.z)/len
    const e={a,b,lane,len,dx,dz,yaw:Math.atan2(dx,-dz),speed:ring?6.9:11.7,ring}
    a.cars.push(e)
    return e
  }
  const a=ring?vertex(-52.73,-805.45):vertex(-72,-443)
  const b=ring?vertex(-60,-804):vertex(-72,-399)
  const d=ring?vertex(-67.27,-805.45):vertex(-149,-399)
  const e=road(a,b,ring?0:2.05),next=road(b,d,ring?0:1.953)
  const c={type:'estate',e,next,seed:12,speed:0,waited:0,offset:0,temper:1,spin:0,
    ...ring?{x:-58.714532,z:-804.26271,yaw:-1.730532,s:6.093048,cut:5.763191,
      span:3.262347,out:1.65,cornerSpeed:8.35,
      curve:[-58.381871,-804.322736,-59.485639,-804.102589,-60.514361,-804.102589,-61.618129,-804.322736]}:
    {x:-71.35,z:-401.158,yaw:-2.5675,s:42.163441,cut:37.1,span:14.204014,out:6.9,cornerSpeed:4.6,
      curve:[-69.95,-405.9,-69.95,-401.003232,-74.003232,-397.047,-78.9,-397.047]}}
  const car={type:'pixo',speed:0,parked:false,...ring?
    {x:-61.1316,z:-801.0954,yaw:6.0307}:{x:-73.9023,z:-395.5368,yaw:6.28291}}
  const ctx={x:car.x,z:car.z,rain:.2,hour:15,nearby:[car],blocked:world.blocked}
  if(name==='blocked exit')ctx.nearby.push({type:'van',x:-82,z:-397,yaw:-Math.PI/2,speed:0,parked:true})
  if(name==='bonnet in way')car.z-=.85
  if(name==="grazing corner"){car.x-=.16;car.yaw+=.04;}
  if(name==='red'){
    Object.assign(c,{x:-69.95,z:-409.65,yaw:Math.PI,s:e.len-b.setback})
    while(signal(b.n,e.yaw,ctx.hour)!=='red')ctx.hour+=.001
  }
  global.game={car}
  cast.init(atlas,world.nodes)
  cast.update(0,ctx)
  cast.traffic.splice(0,cast.traffic.length,c)
  cast.people.length=0
  if(name==='crossing')cast.people.push({x:-73,z:-398.7,y:.12,ux:1,uz:0,dist:1,phase:0,
      yaw:0,pace:1,rest:10,crossing:true,e,threshold:1})
  const start={x:c.x,z:c.z},initial=separation(car,c)
  let min=initial,prev=initial
  for(let i=0;i<hz*6;i++){
    cast.update(1/hz,ctx)
    const gap=separation(car,c)
    min=Math.min(min,gap)
    if(ring&&gap<.16)assert(gap>=prev-.00001,'A close contact deepened')
    prev=gap
    if(c.s>=c.cut+c.span-.22)break
  }
  const moved=world.dist(c,start)
  if(name==="grazing corner"){
    assert(min>0&&moved<.005,"Brushed a corner while pulling away")
  }else if(ring){
    assert(moved>2.5&&prev>.17,'Still blocking Blackdown')
    assert(min>-.025&&min>=initial-.00001,'Made the corner contact worse')
  }else if(name==='Warwick Street'){
    assert(moved>5,'Still blocking Warwick Street')
    assert(min>.24,'Grazed the Pixo')
  }else assert(moved<.005,name+' should hold the estate')
  return [name,hz,moved.toFixed(2),min.toFixed(3)]
}
const rows=[]
for(const hz of [30,60])for(const name of ['Warwick Street',"Blackdown","grazing corner","bonnet in way",'blocked exit','red','crossing'])rows.push(trial(name,hz))
console.table([['case','Hz','travel m','min gap m'],...rows])
