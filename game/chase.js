/* Shoulder of the road. The car camera swings upwards when an obstruction
   gets between the lens and the boot. The driver's own yaw and look remain
   independent so looking back out from a wall needs no extra mouse movement. */
;(()=>{
'use strict'
const {abs,min,max,sin,cos,atan2,asin,acos,exp,PI}=Math
const clamp=t=>min(1,max(0,t)),arm=7.85,pivot=2.01
// Heights in metres. Unknown solids keep the wall treatment.
const profiles={
  guardrail:.86,lamp:6,signal:3.7,'postbox':1.47,'bus flag':3.5,direction:3.47,
  kiosk:2.7,shelter:3.36,hedge:1.76,'field gate':1.3,'nameplate':1.7,
  bench:1,seat:1,bollard:1,'cycle hoop':1,'knee rail':.83,bicycle:1.31,
  'front garden':1.33,'back yard':1.91,'litter bin':1.46,planter:1.4
}
// For an infinitely high obstruction at distance d, acos(d / arm)
// is the lift needed to pull the lens back onto the clear side.
// Sample at 16 cm intervals, inside the narrowest shoulder allowance.
const range=arm+1.65,step=.16
const swing=Array.from({length:Math.ceil(range/step)},(_,i)=>acos(min(1,(i+.5)*step/arm)))
let previous,when,tilt,boost=0
function chase(S,car,yaw,pitch){
  const dx=-sin(yaw),dz=cos(yaw)
  const [width,length]=cast.size(car.type)
  const back=min(2.15,(width*abs(sin(car.yaw-yaw))+length*abs(cos(car.yaw-yaw)))*.43)
  let floor=-PI/2,guard=-PI/2
  // Transform the rearward ray into each obstacle's local frame. Gaps
  // outside a padded footprint contribute a gradually smaller correction
  // as the camera sweeps past. The guard keeps the lens out of geometry,
  // independent of the slower movement used to frame the back of the car.
  function probe(x,z,w,d,c,s,height,margin,rate){
    const u=x*c+z*s,v=z*c-x*s,du=dx*c+dz*s,dv=dz*c-dx*s
    if(abs(u)>w+abs(du)*range+2.75||abs(v)>d+abs(dv)*range+2.75)return
    let near=range
    const roof=asin(min(1,(height+.27-pivot)/(arm-1.26)))
    for(let i=0;i<swing.length;i++){
      const t=(i+1)*step
      const gap=max(0,max(abs(u+t*du)-w,abs(v+t*dv)-d)-margin)
      near=min(near,t-step/2+rate*gap)
      let limit=roof
      // A tall moving vehicle can enter the shot faster than the spring.
      // Preserve a sight line to the top of the Pixo, too.
      if(height>3.1&&height<5&&gap<3.1){
        const b=atan2(height-1.31,max(1.54,t-step/2))
        limit=max(limit,b-asin(.7*cos(b)/arm))
      }
      guard=max(guard,min(swing[i],limit)-(.58-.039*t)*gap)
      if(gap===0)break
    }
    if(near>=range)return
    const gain=clamp((range-near)/1.65)
    // Keep the chassis visible over a vehicle's roof, or pull in front
    // of a full-height wall. Angles are measured from the road plane.
    const wall=!Number.isFinite(height)
    const rear=min(back,max(0,(near-1.39)*.94))
    const a=atan2(height+.24-1.11,max(.8,near-rear))
    // Round off acos at the arm tip, where its derivative diverges.
    const slope=wall?(near>7.2?.409-.32*(near-7.2):acos(near/arm)):
      a-asin((rear*sin(a)+(pivot-1.11)*cos(a))/arm)
    floor=max(floor,-pitch+gain*max(0,slope+gain*.042+pitch))
  }
  world.cameraSolids(car.x,car.z,9,o=>{
    const board=o.kind==='direction',lamp=o.kind==='lamp'
    probe(car.x-o.x,car.z-o.z,o.w,o.d,o.c,o.s,profiles[o.kind]??Infinity,
      board?.95:lamp?.38:o.kind?.27:.49,4.5)
  })
  function vehicle(o){
    if(!o||o===car||abs(car.x-o.x)>16||abs(car.z-o.z)>16)return
    const [w,l,h]=cast.size(o.type),a=(o.yaw||0)+(o.swerve||0)
    probe(car.x-o.x,car.z-o.z,w/2,l/2,cos(a),sin(a),h+(o.y||0),.24,3.8)
  }
  for(const o of S.local||[])vehicle(o)
  for(const o of bus.cars)vehicle(o)
  for(const o of cast.traffic)vehicle(o)
  vehicle(S.hire?.car)
  const dt=S.time-when
  const target=max(0,floor+pitch)
  if(car!==previous||!(dt>=0&&dt<.48))boost=target
  else{
    // User tilt towards a clearer angle takes the place of automatic lift.
    boost=max(0,boost+min(0,pitch-tilt))
    boost+=(target-boost)*(1-exp(-dt*(target>boost?12:4.3)))
  }
  previous=car;when=S.time;tilt=pitch
  boost=max(boost,guard+pitch)
  // Shorten the boom slightly and aim over the bonnet at steep angles.
  // This keeps the road ahead visible when a bus is touching the bumper.
  const elevation=min(1.56,-pitch+boost)
  const k=clamp((min(boost,elevation-.18)-.385)/.7),tight=k*k*(3-2*k)
  const radius=arm-1.26*clamp(boost/.93)-1.92*tight
  const distance=radius*cos(elevation)
  const ahead=.72*clamp(boost/.93)+1.15*tight
  const angle=elevation-atan2(ahead*sin(elevation),radius+ahead*cos(elevation))
  return {x:car.x+dx*distance,z:car.z+dz*distance,y:max(.46,pivot+radius*sin(elevation)),pitch:-angle,widen:.18*tight}
}
window.chaseCamera=chase
})()
