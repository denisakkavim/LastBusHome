// The Piazza at the common master-plan scale. Survey points below use a
// 920,1435 inset of the plan, inspected at 3 pixels per PDF point.
// +x runs east, +y runs south. All mesh dimensions remain game metres.
;(()=>{
'use strict'
const {move,lot,path,pin,outline,tree}=atlas.fit
const pi=Math.PI, a=atlas.academic.yaw, k=.64/3
const at=(x,y)=>[588.8+x*k,880+y*k]
const relative=(b,x,z)=>atlas.fit.inv(b.x+x*Math.cos(b.yaw)-z*Math.sin(b.yaw),b.z+x*Math.sin(b.yaw)+z*Math.cos(b.yaw))
const approach=(b,x,d)=>relative(b,x,-b.d/2-d)
// Project the ink back to the ground at door recesses. Roof overhangs
// on the printed plan would otherwise cover the walkway on the radar.
const shape=(b,pts)=>outline(b,pts.map(([x,y])=>at(x,y)))
function facade(name,x,y,w,d,yaw){
  const centre=at(x-Math.sin(yaw)*d*18/11,y+Math.cos(yaw)*d*18/11)
  return Object.assign(move(name,...centre,yaw),{w,d})
}
// Each main entrance is on the local negative-z edge. The real footprint
// bends round service stairs and auditoria. Keep those wings solid too.
const arts=facade('Warwick Arts Centre',407,449,69,68,pi)
const su=facade('Students’ Union',666,469,65,22,a)
const rootes=facade('Rootes Building',470,756,47,39,a)
const oculus=facade('The Oculus',1049,291,48,37,pi+a)
const plaza=approach(rootes,0,19)
pin('The Piazza',...plaza,a)
atlas.piazzaPlan={arts,su,rootes,oculus,plaza}
const hall=lot('concertWing','Butterworth Hall',...at(419,194),45,19.5,14,pi)
const studio=lot('studioWing','Arts Centre East',...at(561,385),24,31,11,pi)
const ballroom=lot('unionWing','Union South',...at(679,650),42,42,11.5,a)
shape(arts,[[293,305],[305,189],[341,159],[388,156],[388,113],[450,165],[484,165],[520,202],[520,265],[528,270],[524,307],[539,348],[504,454],[482,470],[452,476],[446,446],[405,446],[392,476],[354,468],[301,438],[269,403],[264,364]])
shape(hall,[[329,216],[335,167],[379,156],[389,120],[452,174],[482,169],[501,208],[501,216]])
shape(studio,[[497,333],[586,291],[636,342],[634,362],[594,393],[592,435],[555,465],[504,468]])
shape(su,[[596,548],[743,404],[766,423],[778,456],[683,544],[651,551],[628,583]])
shape(ballroom,[[604,603],[604,579],[629,543],[668,536],[703,569],[726,600],[751,620],[782,647],[781,678],[745,714],[703,718],[630,780],[570,723],[588,697]])
shape(rootes,[[409,799],[440,781],[448,764],[461,768],[483,747],[490,738],[529,701],[545,708],[561,699],[577,717],[573,735],[613,788],[614,809],[507,912],[491,899],[466,876],[448,881],[425,858]])
shape(oculus,[[893,244],[923,233],[938,201],[971,173],[1002,165],[1015,138],[1108,233],[1106,253],[1077,266],[1063,258],[1055,282],[1012,317],[1002,315],[990,353]])

// The old bus lane is a pedestrian street through the middle. A single
// diagonal continues through the crossing by the Oculus and back to the
// terraces of the Union. Visitors can approach all facades from that line.
const crossing=at(574,508), foyer=at(473,544), turn=at(390,548)
const suGate=approach(su,-20,6), market=approach(su,-11.39,6), north=approach(su,23.5,6)
const boxOffice=approach(arts,-5,6),cafe=approach(rootes,0,6),lectures=approach(oculus,0,6)
path('University Road',[[620,977],[653,996],turn,foyer,crossing,at(666,421),[741,938],[774,923]],8.4)
path('Arts Centre Walk',[[627,923],[641,930],[641,960],[653,996]],4)
path('Senate House Walk',[[712,937],[741,938]],4.5)
path('Arts Centre steps',[turn,boxOffice],6)
path('SUHQ',[crossing,suGate,market,north],4.3)
path('University Road',[north,[765,949],[774,923]],4)
path('Health Centre Road',[[765,949],[759,986]],3.8)
path('The Piazza',[foyer,at(470,647),plaza,cafe],7.4)
path('Rootes Walk',[[633,1058],at(260,851),at(354,776)],4.1)
path('The Piazza',[at(354,776),plaza],4.1)
path('Rootes Building',[[703,1071],at(633,825),at(697,774),at(795,692),[759,986]],3.3)
path('University Walk',[[765,949],at(976,391),lectures,at(1145,279),[828,925]],4.2)
for(const [name,position] of [['Warwick Arts Centre',boxOffice],['The Oculus',lectures],['Rootes Grocery Store',market],['Students’ Union',suGate]]){
  pin(name,...position)
}
for(const [x,y,h] of [[265,187,9],[344,54,8],[525,184,6],[687,297,8],[762,214,7],
  [262,602,9],[302,728,7],[329,642,8],[238,761,8],[938,436,9],[1010,421,6],[822,361,9]]){
  tree(...at(x,y),h)
}
// Rootes, North and South have independent elevations in headquarters.js and unionfront.js.
const oldBuilding=window.building
window.building=function(b,lod){
  if(b===su)return atlas.drawHQ(b,lod)
  if(b===rootes)return atlas.drawRootes(b,lod)
  if(b===ballroom)return atlas.drawSouth(b,lod)
  if(b!==hall&&b!==studio)return oldBuilding(b,lod)
  const {push:T,pop:P,box:B,cyl:C,sign:L}=G,H=b.h,
    dark=0x303438,metal=0x515d62,slate=0x373943,glass=0x465865,brick=0x9b6351,
    concrete=0xcabfb0,cream=0xddd7c6,plum=0x54344e
  const stage=b===hall
  T(b.x,0,b.z,b.yaw)
  B(0,(H-1)/2,0,b.w,H-1,b.d,brick,'brick')
  B(0,.45,0,b.w+.16,.91,b.d+.16,concrete,'stone')
  B(0,H-.46,0,b.w+.37,1,b.d+.35,metal,'metal')
  B(0,H+.21,0,b.w+.1,.36,b.d+.1,slate,'metal')
  B(0,-.125,0,b.w+4,.242,b.d+4,0xa39b91,'paving')
  if(stage){
    // High ribbed acoustic enclosure and broad fly tower.
    B(1.24,H+1.61,0,b.w*.68,3.2,b.d*.77,0x884939,'brick')
    B(1.24,H+3.16,0,b.w*.7,.31,b.d*.8,metal,'metal')
    for(let i=-4;i<=4;i++)B(1.24+i*3.06,H+3.45,0,.31,.34,b.d*.8,concrete,'metal')
  }else{
    B(-.5,H+2,.37,17,4,18,0x5f6569,'metal')
    B(-.5,H+4,.37,17.39,.43,18.37,slate,'metal')
  }
  for(let side=0;side<4;side++){
    if(side===(stage?0:1))continue
    const yaw=side*pi*.5,w=side%2?b.d:b.w,d=side%2?b.w:b.d
    T(Math.sin(yaw)*d/2,0,-Math.cos(yaw)*d/2,yaw)
    const n=Math.max(3,Math.floor(w/4.3)),pitch=w/n
    B(0,3.57,-.15,w,.34,.37,concrete,'stone')
    B(0,H-1.26,-.15,w,.17,.43,concrete,'stone')
    if(!stage&&side===0){
      for(let i=0;i<2;i++){
        B(0,5.29+i*2.89,-.06,w-.84,2.1,.083,glass,'darkglass')
        B(0,4.18+i*2.89,-.17,w-.73,.18,.35,cream,'metal')
      }
    }
    if(lod<2){
      for(let i=0;i<=n;i++){
        const x=(i-n/2)*pitch
        B(x,H/2-.54,-.188,.49,H-1,.48,brick,'brick')
        if(i===n)continue
        if(stage){
          B(x+pitch/2,7.2,-.048,pitch*.78,5.48,.171,0x743c36,'brick')
          for(let k=1;k<=3;k++)B(x+pitch*k/4,7.2,-.185,.161,5.84,.24,brick,'brick')
        }
      }
      if(side===3){
        B(0,1.57,-.065,4.32,3.14,.139,metal,'metal')
        for(let s of [-1,1]){
          B(s*.91,1.33,-.16,1.76,2.65,.099,dark,'metal')
          B(s*.91,1.63,-.231,.38,.91,.067,glass,'darkglass')
          C(s*(w/2-.55),H*.47,-.422,.11,H-.97,.11,metal,'metal')
        }
        B(0,3.47,-.62,5.43,.26,1.4,metal,'metal')
        if(lod===0){
          for(let j=-2;j<=2;j++)B(j*.68,2.89,-.149,.5,.11,.06,cream,'lamp')
          L(0,3.98,-.414,4.57,.55,stage?'BUTTERWORTH HALL':'WARWICK ARTS CENTRE',plum,cream)
        }
      }
    }
    P()
  }
  P()
}
})()
