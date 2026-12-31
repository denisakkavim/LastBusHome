// Central Campus. The academic grid continues south-west through the
// Library bridge and the Ramphal towards Gibbet Hill Road. See CENTRAL.md.
(() => {
'use strict'
const A=window.atlas,{point:g,yaw}=A.academic,π=Math.PI
const N=0,E=π/2,S=π,W=-π/2
const path=(name,points,width=3.5)=>A.roads.push({name,points,width,kind:'path'})
const walk=(name,coords,width)=>path(name,coords.map(([u,v])=>g(u,v)),width)
const block=(name,x,z,w,d,yaw,index=0)=>{
  const b=A.buildings.filter(b=>b.name===name)[index]
  Object.assign(b,{x,z,w,d,yaw})
  return b
}
const plot=(name,u,v,w,d,face)=>block(name,...g(u,v),w,d,yaw+face)
A.central={bridge:[...g(-214,59),yaw],imcLink:[...g(-155,28),...g(-136,28)]}
plot('Engineering',-174,25.25,38,42,S)
plot('Sciences',-221,26.25,40,38,E)
plot('Physics',-236,-18,35,28,S)
plot('Ramphal',-276,26.25,40,40,S)
plot('Library',-188,90.75,82,38,S)
plot('Humanities',-121,111,63,22,W)
plot('Social Sciences',-296,92,46,33,N)
block('Senate House',-1025,-4399,21,14,E)
block('Warwick Business School',-1253,-4474,47,36,1.13)
block('Warwick Business School',-1285,-4510,30,14,.78,1)
// The existing interchange and bus routes use University Road. Replace
// the extra rotary behind Arts by the Social Sciences approach.
const turning=g(-348,59), bend=[-1218,-4475]
A.parks=A.parks.filter(p=>p.name!=='Arts Centre island')
const superseded=new Set(['Arts Centre roundabout','Library bridge','Senate House Walk',
  'Social Sciences','Academic Walk','Warwick Business School','Library Road approach'])
A.roads=A.roads.filter(r=>!superseded.has(r.name))
for(const r of A.roads){
  const p=r.points
  if(r.name==='Gibbet Hill Road'&&p[1][0]===-1182)p.splice(-2,1,turning,bend)
  if(r.name==='University Road'&&p[1][1]===-4278)p.pop()
  if(r.name==='University Road'&&p[1][0]===-1077)p.splice(0,1,[-1135,-4385],[-1120,-4422],[-1104,-4422])
  if(r.name==='The Piazza')p.splice(1,0,[-1128,-4350])
  if(r.name==='Library Road')r.points=[turning,...[-296,-276,-248,-197,-174,-151].map(u=>g(u,59))]
  if(r.name==='Library Walk'&&p[0][0]===-1135)p.splice(0,3,g(-151,59))
  if(r.name==='Manufacturing')p.splice(-1,1,g(-151,59))
}
A.roads=A.roads.filter(r=>r.name!=='Library Walk'||r.points[0][0]!==-1077)
// Keep the seeded avenue in the new alignment. The old fourth tree
// on the west side came up straight through the bridge deck.
const grove=[[-257,89],[-176,154],[-244,82],[-160,132],[-230,66.5],[-149,124],
             [-229,51.5],[-103,95],[-186,66.5],[-92,78],[-174,66.5],[-101,149]]
for(const p of A.trees)if((p[0]===-1124||p[0]===-1023)&&p[1]< -4430&&p[1]> -4570){
  const [u,v]=grove.shift()
  p.splice(0,2,...g(u,v))
}
path('Warwick Business School',[[-1196,-4715],[-1196,-4637],[-1196,-4571],g(-255,-40),g(-263,-28),bend,[-1231,-4484]])
walk('Ramphal',[[-276,59],[-276,52]])
walk('Science Concourse',[[-248,59],[-248,1],[-236,1],[-197,1],[-197,26.25],[-197,59]],4)
walk('Engineering',[[-174,59],[-174,54]])
walk('Social Sciences',[[-296,59],[-296,70]])
walk('Library Walk',[[-248,59],[-248,118],[-219,118],[-188,118],[-139,118]],4.5)
path('University Walk',[[-1077,-4422],g(-219,118)],4)
path('Arts Centre Walk',[[-1128,-4350],[-1118,-4406],[-1104,-4422],g(-219,118)],4)
path('Social Sciences',[g(-296,70),g(-268,70),g(-248,59)])
path('Senate House Walk',[[-1011,-4350],[-1014,-4399],[-1014,-4422],g(-139,151),g(-139,118),g(-139,111),g(-139,74),g(-133,64)],5)
path('Academic Walk',[[-958,-4422],g(-139,151),[-962,-4522],[-898,-4529]],4)
path('Library Road approach',[[-962,-4522],g(-101,111),g(-101,78),g(-110,69)],4)
})()
