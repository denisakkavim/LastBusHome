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
shape(su,[[587,540],[743,404],[766,423],[778,456],[683,544],[651,551],[619,575]])
shape(ballroom,[[599,601],[629,543],[668,536],[703,569],[782,647],[781,678],[745,714],[703,718],[630,780],[570,723],[588,697]])
shape(rootes,[[409,799],[440,781],[448,764],[461,768],[483,747],[490,738],[529,701],[545,708],[561,699],[577,717],[573,735],[613,788],[614,809],[507,912],[491,899],[466,876],[448,881],[425,858]])
shape(oculus,[[893,244],[923,233],[938,201],[971,173],[1002,165],[1015,138],[1108,233],[1106,253],[1077,266],[1063,258],[1055,282],[1012,317],[1002,315],[990,353]])

// The old bus lane is a pedestrian street through the middle. A single
// diagonal continues through the crossing by the Oculus and back to the
// terraces of the Union. Visitors can approach all facades from that line.
const crossing=at(574,508), foyer=at(473,544), turn=at(390,548)
const suGate=approach(su,-20,6), duck=approach(su,-11.39,6), copper=approach(su,23.5,6)
const boxOffice=approach(arts,-5,6),grocery=approach(rootes,0,6),lectures=approach(oculus,0,6)
path('University Road',[[620,977],[653,996],turn,foyer,crossing,at(666,421),[741,938],[774,923]],8.4)
path('Arts Centre Walk',[[627,923],[641,930],[641,960],[653,996]],4)
path('Senate House Walk',[[712,937],[741,938]],4.5)
path('Arts Centre steps',[turn,boxOffice],6)
path('Union steps',[crossing,suGate,duck,copper],4.3)
path('University Road',[copper,[765,949],[774,923]],4)
path('Health Centre Road',[[765,949],[759,986]],3.8)
path('The Piazza',[foyer,at(470,647),plaza,grocery],7.4)
path('Rootes Walk',[[633,1058],at(260,851),at(354,776)],4.1)
path('The Piazza',[at(354,776),plaza],4.1)
path('Rootes Building',[[703,1071],at(633,825),at(697,774),at(795,692),[759,986]],3.3)
path('University Walk',[[765,949],at(976,391),lectures,at(1145,279),[828,925]],4.2)
for(const [name,position] of [['Warwick Arts Centre',boxOffice],['The Oculus',lectures],['Rootes Grocery Store',grocery],['Students’ Union',suGate]]){
  pin(name,...position)
}
for(const [x,y,h] of [[265,187,9],[344,54,8],[525,184,6],[687,297,8],[762,214,7],
  [262,602,9],[302,728,7],[329,642,8],[238,761,8],[938,436,9],[1010,421,6],[822,361,9]]){
  tree(...at(x,y),h)
}
// Three wings outside the footprint of the public facades. End elevations
// face Senate House, University Road and Whitefields respectively.
// The western return is the approach from the screen and Rootes. Carry
// the bar balcony and Curiositea glazing around the corner. Its contour is
// fixed to the new lot even when the north-facing detail drops out of view.
const west={x:su.x-su.w*.5*Math.cos(a),z:su.z-su.w*.5*Math.sin(a),yaw:a-pi/2}
const terracePosts=[-8.9,-1.54,5.55,10.64]
atlas.piazzaPlan.decorate=()=>{
  const reg=(kind,x,z,w,d)=>{
    const q=rooms.worldPoint(west,x,z)
    return world.furniture(kind,q.x,q.z,w,d,west.yaw)
  }
  for(const x of terracePosts)reg('column',x,-2.54,.19,.19)
  reg('wall',0,-.216,21.9,.432)
}
function terrace(lod){
  const {push:T,pop:P,box:B,cyl:C,sign:L}=G,
    metal=0x333d40,red=0x9a573b,paper=0xfffae9,teal=0x155467,ivory=0xe5e1d7,
    dark=0x222d36,warm=0xf4c784
  T(west.x,0,west.z,west.yaw)
  B(0,5.24,-.126,21.98,10.48,.269,ivory,'stone')
  B(1,6.21,-.293,19.8,3.56,.117,0x5c737a,'darkglass')
  B(2.82,1.71,-.259,16.16,2.94,.15,0x395b68,'display')
  B(0,4.213,-1.36,22.18,.258,3.1,0xc0bdb4,'stone')
  B(0,4.38,-2.77,22.06,.112,.166,ivory,'metal')
  B(0,5.49,-2.77,22.06,.099,.166,ivory,'metal')
  B(0,8.15,-.362,22.07,.431,.39,dark,'metal')
  B(1,3.18,-.464,19.84,.82,.42,teal,'metal')
  B(2.82,.374,-.354,16.18,.699,.209,teal,'wood')
  for(const x of terracePosts)C(x,2.06,-2.54,.213,4.12,.213,dark,'metal')
  for(let i=0;i<=12;i++){
    const x=-10.95+i*1.825
    B(x,4.939,-2.77,.073,1.18,.132,ivory,'metal')
  }
  if(lod<2){
    L(1,9.209,-.294,11.64,1.51,'warwick SU',ivory,metal)
    L(3.94,3.18,-.699,6.84,.668,'Curiositea',teal,paper)
    L(-4.47,4.79,-2.869,6.47,.838,'Terrace Bar',dark,paper)
    B(-4.47,4.79,-2.788,6.8,.933,.131,dark,'metal')
    for(let i=0;i<=12;i++){
      const x=-10.95+i*1.825
      if(i>0)B(x,6.222,-.4,.087,3.39,.143,metal,'metal')
      if(i>2)B(x,1.642,-.387,.084,2.27,.162,metal,'metal')
      if(!lod&&i<12)B(x+.907,4.92,-2.73,1.76,.97,.021,ivory,'rail')
    }
    B(1,7.142,-.446,19.94,.113,.131,metal,'metal')
    B(-7.992,1.649,-.362,5.83,3.196,.302,red,'brick')
    B(-7.892,1.643,-.54,4.62,1.91,.15,dark,'metal')
    L(-7.892,1.632,-.641,4.18,.684,'UNION    →',dark,paper)
    if(!lod)for(let i=0;i<5;i++){
      const x=-8.65+i*4.32
      B(x,4.068,-1.68,1.92,.062,.168,warm,'lamp')
      B(x,7.825,-.55,1.83,.048,.136,warm,'lamp')
      B(x,5.542,-1.43,.77,.78,.79,0x865a44,'wood')
      B(x,5.947,-1.43,.86,.065,.85,0x5a683d,'leaf')
      for(let k=-1;k<2;k++)C(x+.256*k,6.065+.08*(k+1),-1.41,.294,.392,.301,0x355b3a,'leaf')
      B(x,5.161,-1.43,.14,.657,.17,metal,'metal')
      B(x,4.642,-1.43,.554,.592,.554,0x975742,'brick')
    }
  }
  P()
}
const oldBuilding=window.building
window.building=function(b,lod){
  if(b===su){
    oldBuilding(b,lod)
    terrace(lod)
    return
  }
  if(b!==hall&&b!==studio&&b!==ballroom)return oldBuilding(b,lod)
  const {push:T,pop:P,box:B,cyl:C,sign:L}=G,H=b.h,
    dark=0x303438,metal=0x515d62,slate=0x373943,glass=0x465865,brick=0x9b6351,
    concrete=0xcabfb0,cream=0xddd7c6,plum=0x54344e
  const stage=b===hall,union=b===ballroom
  T(b.x,0,b.z,b.yaw)
  B(0,(H-1)/2,0,b.w,H-1,b.d,union?0xb37a60:brick,'brick')
  B(0,.45,0,b.w+.16,.91,b.d+.16,concrete,'stone')
  B(0,H-.46,0,b.w+.37,1,b.d+.35,metal,'metal')
  B(0,H+.21,0,b.w+.1,.36,b.d+.1,slate,'metal')
  B(0,-.125,0,b.w+4,.242,b.d+4,0xa39b91,'paving')
  if(stage){
    // High ribbed acoustic enclosure and broad fly tower.
    B(1.24,H+1.61,0,b.w*.68,3.2,b.d*.77,0x884939,'brick')
    B(1.24,H+3.16,0,b.w*.7,.31,b.d*.8,metal,'metal')
    for(let i=-4;i<=4;i++)B(1.24+i*3.06,H+3.45,0,.31,.34,b.d*.8,concrete,'metal')
  }else if(union){
    B(6,H+.96,-3,14.4,1.3,17.4,metal,'metal')
    for(let i=-3;i<=3;i++){
      B(6+i*1.97,H+1.6,-3,1.83,.15,16.7,0x74878b,'glass',0,0,.12)
      B(6+i*1.97,H+1.4,-3,.19,.43,17.65,cream,'metal')
    }
  }else{
    B(-.5,H+2,.37,17,4,18,0x5f6569,'metal')
    B(-.5,H+4,.37,17.39,.43,18.37,slate,'metal')
  }
  for(let side=0;side<4;side++){
    if(!union&&side===(stage?0:1))continue
    const yaw=side*pi*.5,w=side%2?b.d:b.w,d=side%2?b.w:b.d
    T(Math.sin(yaw)*d/2,0,-Math.cos(yaw)*d/2,yaw)
    const n=Math.max(3,Math.floor(w/4.3)),pitch=w/n
    B(0,3.57,-.15,w,.34,.37,concrete,'stone')
    B(0,H-1.26,-.15,w,.17,.43,concrete,'stone')
    if(union||!stage&&side===0){
      for(let i=0;i<2;i++){
        B(0,5.29+i*2.89,-.06,w-.84,2.1,.083,glass,'darkglass')
        B(0,4.18+i*2.89,-.17,w-.73,.18,.35,cream,'metal')
      }
    }
    if(lod<2){
      for(let i=0;i<=n;i++){
        const x=(i-n/2)*pitch
        B(x,H/2-.54,-.188,.49,H-1,.48,union?concrete:brick,union?'stone':'brick')
        if(i===n)continue
        if(stage){
          B(x+pitch/2,7.2,-.048,pitch*.78,5.48,.171,0x743c36,'brick')
          for(let k=1;k<=3;k++)B(x+pitch*k/4,7.2,-.185,.161,5.84,.24,brick,'brick')
        }
        if(lod===0&&union){
          B(x+pitch*.5,6.79,-.2,.121,5.17,.19,dark,'metal')
          if(i%4===0)B(x+pitch*.27,8.2,-.118,pitch*.33,2.01,.051,0xc6a46a,'glass')
        }
      }
      if(side===(union?2:3)){
        B(0,1.57,-.065,4.32,3.14,.139,metal,'metal')
        for(let s of [-1,1]){
          B(s*.91,1.33,-.16,1.76,2.65,.099,dark,'metal')
          B(s*.91,1.63,-.231,.38,.91,.067,glass,'darkglass')
          C(s*(w/2-.55),H*.47,-.422,.11,H-.97,.11,metal,'metal')
        }
        B(0,3.47,-.62,5.43,.26,1.4,metal,'metal')
        if(lod===0){
          for(let j=-2;j<=2;j++)B(j*.68,2.89,-.149,.5,.11,.06,cream,'lamp')
          L(0,3.98,-.414,4.57,.55,union?'STUDENTS’ UNION':stage?'BUTTERWORTH HALL':'WARWICK ARTS CENTRE',plum,cream)
        }
      }
    }
    P()
  }
  P()
}
})()
