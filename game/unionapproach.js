// Landings and public stairs use the same geometry as the model. A ramp
// on University Road joins the Atrium landing without crossing the steps.
;(()=>{
'use strict'
const {main,duck,south,shift}=atlas.union
const floor=world.surface, cx=Math.cos(duck.yaw), sx=Math.sin(duck.yaw)
function level(x,z){
  if(Math.abs(z-main.z)>22)return
  const u=main.z-z,v=x-main.x
  if(u>=-2&&u<=7.5&&v>=-9&&v<=1)return Math.min(1.55,.05+(v+9)*.5)
  if(u>7.5&&u<19&&v>=-6&&v<=-1)return .05+Math.max(0,16.2-u)*1.5/8.7
  if(v>=-19&&v<=-2.9&&u>=-29.33&&u<=5.64)return (u+4.304)**2+(v+13.661)**2<17.83?.089:.058
  const dx=x-duck.x,dz=z-duck.z
  const w=cx*dx+sx*dz
  const d=cx*dz-sx*dx
  if(Math.abs(w)<=4.2&&d>=-10.6&&d<=1.3)return Math.min(3.4,.05+(d+10.6)*3.35/6.6)
  if(w>-14.44&&w<22.23&&d> -7.43&&d<1.49||Math.abs(w)<7.8&&d>=-14.9&&d<=-7.43)return .025
}
atlas.union.level=level
atlas.union.height=world.surface=(x,z)=>level(x,z)??floor(x,z)
const block=(b,x,z,w,d,yaw=0)=>{
  const p=shift(b,x,z,yaw)
  world.addBlock(p.x,p.z,w,d,p.yaw)
}
block(atlas.piazzaPlan.su,1.7,0,61.6,22)
block(south,0,3,42,36)
block(duck,0,.864,3.478,.904)
for(let i=0;i<5;i++)block(duck,4.53+i*4.286,-3.297,.243,.246)
block(main,-15.5,7.4,25,21.2)
block(main,1.75,9.75,11.5,18.5)
for(const x of [-3.9,-10.6,-17.4,-24.3])block(main,x,-6.3,.21,.21)
for(const x of atlas.union.tables)block(main,x,-10,.89,2.19)
for(const x of [-23,-19.26])block(main,x,-5,1.19,.828)
for(const side of [-1,1]){
  block(duck,side*4.13,-4.7,.14,11.8)
  block(main,2.75+side*4.68,-7.5,.14,3)
  block(main,11.85,-3.5+side*2.43,8.7,.14)
}
block(main,-14.912,-5.051,.754,.671,-.27)
block(main,-1.93,-2.75,.14,6.5)
block(main,7.43,-.25,.14,1.5)

block(duck,20,-1.085,1.968,.846)
for(const u of [6.19,18.542])block(duck,u,-5.33,3.72,1.098)
function light(frame,x,y,z,power){
  const p=shift(frame,x,z)
  world.lights.push([p.x,y,p.z,power])
}
for(const s of [-1,1])light(duck,3.793*s,2.582,-7.527,1.364)
light(duck,9.125,6.772,-2.319,1.68)
light(duck,17.382,6.772,-2.319,1.52)
light(main,-12.39,3.21,-5.83,1.26)
light(main,-6.42,3.21,-5.23,1.088)
light(main,9.772,2.84,-5.782,1.14)
})()
