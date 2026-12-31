/* On foot above Library Road. Only crossing the first riser changes
   levels. The street, cars and passers-by keep their usual ground floor. */
;(()=>{
'use strict'
if(!atlas.central?.library)return
const S=game,p=S.p,[x,z,yaw]=atlas.central.bridge,span={x,z,yaw}
const {abs,cos,PI,min,max}=Math,top=5.342
const ramp=(u,v)=>u>=-18.04&&u<=0&&abs(v-12.79)<=1.01
const deck=(u,v)=>abs(u)<=2.18&&abs(v)<=13.84
const clear=(u,v)=>ramp(u,v)||deck(u,v)
const clamp=f=>min(1,max(0,f))
function height(u){
  // Two equal flights of sixteen treads, separated by the landing.
  return .037+(top-.037)*.5*(clamp((u+17.5)/5.306)+clamp((u+10.481)/5.306))
}
function gate(name,side){
  const entry=rooms.gates.find(g=>g.name===name),angle=side>0?yaw:yaw+PI
  return {...entry,upper:{...rooms.worldPoint(span,0,side*11.74),y:top,yaw:angle},
    mark:{...rooms.worldPoint(span,0,side*14.04),yaw:angle}}
}
const library=gate('The Library',1),sciences=gate('Sciences',-1)
function move(x,z){
  if(S.room||S.episode||abs(p.x-span.x)>26||abs(p.z-span.z)>26)return false
  const a=rooms.local(span,p),b=rooms.local(span,{x,z})
  if(!p.onBridge){
    if(a.x> -17.44||b.x<=a.x||b.x< -17.66||!ramp(b.x,b.z))return false
    p.onBridge=true;S.nearCar=S.nearStop=null;S.say('Library bridge',1.6)
  }
  // Slide along railings in their own frame. Walking back down releases
  // movement to the street only after the foot of the flight is clear.
  const u=clear(b.x,a.z)?b.x:a.x,v=clear(u,b.z)?b.z:a.z
  if(u< -17.71){
    const out=rooms.worldPoint(span,u,v)
    if(S.blocked(out.x,out.z,.25,true))return true
    p.onBridge=false
  }
  Object.assign(p,rooms.worldPoint(span,u,v))
  return true
}
function walk(forward){
  const q=rooms.local(span,p),door=q.z>0?library:sciences
  S.nearDoor=null;S.spot=null
  if(abs(q.x)<2.13&&abs(q.z)>11.32){
    S.nearDoor=door
    if(forward&&abs(q.z)>13.29&&abs(q.x)<1.91&&cos(S.yaw-door.upper.yaw)<-.52){
      rooms.use(S)
      return p.y
    }
  }
  return height(q.x)
}
function restore(q){
  if(!q||!Number.isFinite(q.x)||!Number.isFinite(q.z)||!Number.isFinite(q.yaw)||!clear(q.x,q.z))return
  Object.assign(p,rooms.worldPoint(span,q.x,q.z),{y:height(q.x),yaw:q.yaw})
  p.onBridge=true;S.yaw=q.yaw
}
function position(){return {...rooms.local(span,p),yaw:S.yaw}}
function camera(x,z){
  const q=rooms.local(span,{x,z})
  return abs(q.z)>14.12&&q.x> -17&&q.x<17
}
S.bridge={move,walk,restore,position,camera,ground:library.pin,doors:[library,sciences]}
})()
