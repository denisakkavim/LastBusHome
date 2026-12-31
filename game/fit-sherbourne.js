// Mill Weir • Vera • Sherbourne courtyards, Warwick plan north-up.
// The plan establishes two compact groups of six and three. The wing
// numbering, door orientations and last stretch from the path are inferred.
;(()=>{
'use strict'
const A=atlas
if(!A.fit)return
const {p,inv,move,pin,path,park,tree,scale}=A.fit
const {sin,cos,PI}=Math
const plots=[
  [243,824,PI-.337],[254,795,PI-.337],[230,781,PI-.337],
  [210,809,PI-.337],[194,837,1.179],[223,858,.404],
  [131,892,1.179],[142,923,1.179],[169,944,.404]
]
const blocks=plots.map(([x,y,yaw],i)=>move('Sherbourne',x,y,yaw,i))
function approach(index,m){
  const [x,y,a]=plots[index-1]
  return [x+sin(a)*(8+m)/scale,y-cos(a)*(8+m)/scale]
}
const one=approach(1,8),two=approach(2,8),three=approach(3,9),four=approach(4,8)
const five=approach(5,20),six=approach(6,8),seven=approach(7,10),eight=approach(8,10),nine=approach(9,9)
pin('Sherbourne',...approach(1,3.236),blocks[0].yaw+PI)
const walk=[five,[220,833],[232,838],one,[257,846],[269,852],[281,856],[303,859]]
path('Sherbourne Walk',walk,3.7)
path('Sherbourne Green',[[257,873],[257,860],[257,846],[263,827],[264,813],two,[241,809],three])
path('Sherbourne Court',[three,[226,806],[227,814],four,five])
path('Sherbourne Court',[[241,809],[226,806]])
path('Sherbourne Court',[four,[220,833]])
path('Sherbourne Green',[[220,833],six,[238,846],[232,838]])
path('Sherbourne Green',[[238,846],[257,846]])
path('Sherbourne Court',[[196,943],[186,937],nine,[161,923],eight,[153,904],seven])
path('Sherbourne Green',[[153,904],[172,885],[202,879],[211,869],[204,852],[207,846],five])
path('Sherbourne Green',[[202,879],[219,882],[242,875],[257,873]])
park('Sherbourne Green',[[115,868],[184,819],[189,789],[238,751],[281,779],[274,856],[196,907],[189,961],[114,932]],0)
for(const [x,y,h] of [[120,907,10],[134,910,7],[150,942,7],[175,953,8],[185,920,9],[167,899,8],[161,902,5],[164,868,9],[173,841,8],[190,816,10],[205,788,7],[235,768,8],[271,802,8],[268,831,7],[244,849,7],[221,842,6],[209,869,9],[225,877,7],[247,864,6],[281,848,8]])tree(x,y,h)
const b=blocks[4],angle=b.yaw-PI,c=cos(angle),s=sin(angle)
// Block 5 has one local reference frame, shared by scenery, collision
// and the optional 2019 episode. Coordinates in this frame use metres,
// with the stair core at zero and the court on its positive z side.
function at(u,v){return {x:b.x+c*u-s*v,z:b.z+s*u+c*v}}
function local(x,z){return {u:(x-b.x)*c+(z-b.z)*s,v:(z-b.z)*c-(x-b.x)*s}}
function clear(x,z,r=0){
  const {u,v}=local(x,z)
  return u>=-12-r&&u<=16+r&&v>=9-r&&v<=32+r
}
const near=p=>({x:p[0],z:p[1]})
const checkpoint=near(p(257,846)),end=near(p(306,902))
A.courts={blocks,angle,at,local,clear,checkpoint,end,walk,approach,
  reach:[8,8,9,8,20,8,10,10,9]}
})()
