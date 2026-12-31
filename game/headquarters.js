// Mill Weir • Ren S. Two places called Rootes. Local z=0 is the public face.
// The big screen's moving picture and the café collision stay with piazza.js.
;(()=>{
'use strict'
const {box:B,cyl:C,push:T,pop:P,sign:L}=G
const ink=0x242f33,steel=0x606767,ironGrey=0x4f595b,chrome=0xb7bab7,black=0x152027,glass=0x52666d,
  ivory=0xe1decf,paper=0xfff5df,red=0x8d3140,plum=0x582a5b,
  milk=0xe9e7de,lime=0xb8cd66,fir=0x36543c,ochre=0xd2ab67,toast=0xe4bb80,brick=0x9c644e,
  half=Math.PI/2,sides=[-1,1]

// The lintel, sill and vertical returns project beyond recessed panes.
// Leave the blank gable walls of the narrower block solid at long range.
function shell(b,lod,north){
  const trim=north?3.4:0, w=b.w-trim,d=b.d
  const wall=north?brick:ivory,mat=north?'brick':'stone'
  T(b.x+Math.cos(b.yaw)*trim/2,0,b.z+Math.sin(b.yaw)*trim/2,b.yaw)
  if(lod<2){
    // Split the plinth around the opening. The wider northern block
    // has been cut back to leave the shared approach to Union South clear.
    const x=north?-11.39-trim/2:0,u=(north?grocery:grid).w
    B(0,7.02,0,w,8.2,d,wall,mat)
    B(0,1.46,2.802,w,2.92,d-5.604,wall,mat)
    for(const s of sides){
      const span=(w-u)*.5-s*x,middle=x+s*(span+u)*.5
      B(middle,1.46,2.803-d*.5,span,2.92,5.606,wall,mat)
      B(middle,.31,2.779-d*.5,span,.61,5.69,steel,'stone')
    }
  }else B(0,5.56,0,w,11.12,d,wall,mat)
  B(0,10.93,0,w+.5,.51,d+.51,milk,'stone')
  B(0,11.27,0,w+.6,.19,d+.61,steel,'metal')
  if(north){
    // Deep fascia, a line of rainwater drains and a chamfered roof edge.
    for(const k of sides){
      B(0,11.72,k*(d/2-1.32),w+.65,.21,3.77,0x593e34,'slate',0,k*.426)
      B(0,10.941,k*(d/2+.472),w+.57,.216,.191,ink,'metal')
      if(!lod)for(const x of [-.42,-.168,.168,.434])
        C(x*w,7.45,k*(d/2+.547),.113,6.83,.113,ink,'metal')
    }
  }
  if(lod<2){
    B(0,11.74,d*.06,w*.68,.86,d*.61,steel,'metal')
    B(0,12.21,d*.06,w*.69,.17,d*.62,chrome,'metal')
    for(let i=-1;i<=1;i++){
      B(i*8.2,12.91,-.64,3.1,1.6,2.86,chrome,'metal')
      B(i*8.2,13.68,-.64,3.24,.18,2.95,steel,'metal')
      if(!lod)for(let j=0;j<4;j++)B(i*8.2,12.58+.18*j,-2.12,2.81,.1,.13,ink,'metal')
    }
  }
  for(let k=0;k<4;k++){
    const theta=k*half,W=k%2?d:w,D=k%2?w:d
    T(Math.sin(theta)*D/2,0,-Math.cos(theta)*D/2,theta)
    const columns=Math.round((W-.46)/(north?4.06:3.58)),bay=(W-.46)/columns
    const near=!lod&&!k
    for(let i=0;i<2;i++){
      const Y=5.465+3.34*i
      B(0,Y,-.08,W-.68,2.9,.151,glass,'darkglass')
      B(0,Y-1.608,-.19,W+.29,.345,.5,north?chrome:ivory,north?'metal':'stone')
      if(lod===2)continue
      B(0,Y-1.36,-.28,W-.36,.147,.19,ink,'metal')
      B(0,Y+1.4,-.254,W-.38,.119,.18,ink,'metal')
      B(0,Y+.72,-.26,W-.42,.074,.149,ink,'metal')
      if(near&&!north)B(0,Y-.89,-.228,W-.41,.109,.148,ivory,'metal')
      for(let j=0;j<columns;j++){
        const x=(j+.5-columns/2)*bay
        if(k&&lod)continue
        if(north){
          // Make the upper rooms legible by night, especially the restaurant.
          B(x,Y,-.176,bay-.31,2.716,.047,0x485961,'sash')
          B(x,Y,-.294,.131,2.71,.184,ink,'metal')
          if(near&&!i&&x>=-16.4&&x<-1.3){
            for(let s of sides){
              B(x+s*.836,Y+.697,-.326,.031,1.246,.044,ink,'metal')
              G.cone(x+s*.836,Y+.051,-.332,.382,.28,.289,0xf6c368,'lamp')
            }
          }
          continue
        }
        B(x,Y,-.232,.093,2.73,.167,ink,'metal')
        if(near){
          for(let s of sides)B(x+s*bay*.25,Y,-.225,.072,2.71,.118,steel,'metal')
          const code=(j+3*i)%7
          if(code===1||code===5||code===6){
            const h=code===1?1.44:.69
            B(x,Y+1.337-h/2,-.183,bay-.34,h,.035,code===1?0xbbb1a2:0xd1cec4,'cloth')
          }
          if(!code||code===3)B(x-.45,Y+.48,-.178,bay*.24,1.7,.032,toast,'glass')
        }
      }
    }
    if(lod<2){
      for(let j=0;j<=columns;j++){
        const x=(j-columns/2)*bay
        B(x,7.19,-.281,north?.432:.287,6.99,.631,wall,mat)
        if(near)B(x,7.12,-.609,.069,6.82,.053,north?0x713d2f:0xb7b3ab,'stone')
      }
      if(k){
        B(0,1.97,-.076,W*.68,2.61,.12,glass,'darkglass')
        for(let j=-3;j<=3;j++)B(j*W*.104,1.97,-.165,.14,2.61,.22,steel,'metal')
      }
    }
    P()
  }
  T(-trim/2,0,-d/2)
}
// Two sensor-operated doors. Measure proximity to the pavement, allowing
// an approaching player to see the opening before crossing the room gate.
// Keep this tiny animation out of the static building batches.
function automatic(b,x,w,colour){
  const z=-b.d/2-.72,c=Math.cos(b.yaw),s=Math.sin(b.yaw)
  return {x:b.x+x*c-z*s,z:b.z+x*s+z*c,yaw:b.yaw,w,colour,open:0,until:0}
}
const grocery=automatic(atlas.piazzaPlan.su,-11.39,2.38,lime)
const grid=automatic(atlas.piazzaPlan.rootes,0,3.3,milk)
const sensors=[grocery,grid]
atlas.slideDoors=S=>{
  if(!S.p)return
  const eye=S.view||S.p
  for(let d of sensors){
    if((eye.x-d.x)**2+(eye.z-d.z)**2>85**2)continue
    const q=rooms.local(d,S.p),time=S.time,dt=time-d.last
    const signal=q.z<.48&&q.z> -5.47&&Math.abs(q.x)<d.w*.5+1.17
    if(!(dt>=0&&dt<1.9)){
      d.until=0
      d.open=signal?1:0
    }
    if(signal)d.until=time+.85
    d.last=time
    const span=dt>=0&&dt<1.9?dt:0
    d.open=time<d.until?Math.min(1,d.open+span*1.96):Math.max(0,d.open-span*.97)
    if(signal&&q.z> -2.67)d.open=1
    const split=d.open*d.open*(3-2*d.open)
    if(rooms.local(d,eye).z>1)continue
    T(d.x,0,d.z,d.yaw)
    for(const s of sides){
      const x=s*d.w*(.25+.485*split)
      B(x,1.457,0,d.w/2,2.88,.112,black,'metal')
      B(x,1.514,-.062,d.w/2-.094,2.642,.044,0x49626b,'darkglass')
      B(x,1.42,-.101,d.w/2-.11,.083,.024,d.colour)
      B(x,.238,-.095,d.w/2-.039,.26,.017,steel,'metal')
    }
    P()
  }
}
// A shallow, three-dimensional view through the opening. Keep the mat,
// reveals and shop fittings behind the plane of the sliding leaves.
function vestibule(x,d,lod){
  const market=d===grocery,w=d.w
  T(x,0,0)
  B(0,2.957,-.488,w+.24,.176,.768,ink,'metal')
  B(0,2.848,-.47,w-.083,.027,.153,milk,'lamp')
  B(0,2.89,-.918,.319,.146,.14,black,'metal')
  B(0,2.89,-.991,.165,.044,.019,0x70cd6a,'lamp')
  B(0,.061,2.512,w+.16,.122,6.361,steel,'paving')
  B(0,.133,.229,w-.066,.029,1.819,ink,'cloth')
  B(0,2.932,2.766,w+.16,.136,5.616,ivory,'stone')
  for(const s of sides){
    B(s*(w+.092)/2,1.426,-.319,.114,2.852,.617,chrome,'metal')
    B(s*(w-.021)/2,1.431,2.817,.066,2.862,5.578,market?fir:ivory)
  }
  B(0,1.46,5.492,w,2.92,.152,market?fir:ivory)
  if(!lod){
    for(let k=0;k<=2;k++)B(0,2.841,.87+1.88*k,1.19,.061,.229,paper,'lamp')
    if(market){
      for(const s of sides)B(s*(w*.5-.148),1.32,3.783,.277,2.19,3.328,fir,'display')
      B(0,1.269,5.17,w-.18,2.146,.179,fir,'display')
      L(0,2.554,4.85,w-.23,.38,'FRESH FOOD',fir,paper)
    }else{
      B(0,2.391,4.545,w-.4,.467,.146,plum,'metal')
      L(0,2.386,4.462,w-.51,.412,'←  GRID      COSTA  →',plum,paper)
      for(let j=0;j<6;j++)B(0,.214+j*.175,3.497+.32*j,2.31,.191,.337,0x928d84,'stone')
      for(const s of sides){
        B(1.156*s,.943,4.29,.084,.084,2.153,chrome,'metal',0,-.502)
        B(1.156*s,1.158,4.93,.076,1.71,.076,chrome,'metal')
      }
    }
  }
  P()
}
function entry(x,z,w,colour){
  B(x,1.459,z,w+.25,2.918,.23,ink,'metal')
  for(let s of sides){
    const u=x+s*w/4
    B(u,1.36,z-.136,w/2-.09,2.62,.082,0x435d63,'darkglass')
    B(u,1.46,z-.191,w/2-.16,.061,.022,colour)
    B(u,.35,z-.19,w/2-.11,.24,.021,steel,'metal')
    B(x+s*.17,1.18,z-.232,.045,.64,.047,chrome,'metal')
  }
  B(x,2.928,z-.192,w+.45,.111,.41,steel,'metal')
  B(x,2.85,z-.288,w-.43,.022,.059,paper,'lamp')
}
function shop(x,w,colour,step,skin='darkglass'){
  B(x,1.69,-.092,w,3.34,.27,ink,'metal')
  B(x,1.635,-.263,w-.17,2.65,.062,0x465967,skin)
  B(x,.284,-.311,w,.46,.146,colour,'metal')
  const n=Math.ceil(w/step)
  for(let i=0;i<=n;i++)B(x+(i/n-.5)*(w-.13),1.61,-.32,.11,3.16,.202,ink,'metal')
  B(x,2.46,-.323,w-.072,.093,.15,steel,'metal')
  B(x,1.53,-.303,w-.15,.058,.014,ivory,'plain')
}
function fascia(x,w,word,colour,letters=paper){
  B(x,3.37,-.47,w,.824,.42,colour,'metal')
  L(x,3.37,-.706,Math.min(w-.27,word.length*.497),.646,word,colour,letters)
}
function eaves(x,w,lod){
  B(x,3.996,-1.02,w,.168,2.19,steel,'metal')
  B(x,3.975,-2.12,w+.12,.184,.112,chrome,'metal')
  if(!lod)for(let j=-2;j<=2;j++){
    B(x+w*j*.2,3.865,-1.142,.108,.121,1.954,ironGrey,'metal')
    B(x+w*j*.2,3.875,-1.724,1.04,.049,.088,paper,'lamp')
  }
}
atlas.drawHQ=(b,lod)=>{
  shell(b,lod,true)
  if(lod<2){
    // SUHQ over the supermarket. Own street door for the upstairs offices.
    shop(-20,6.75,plum,2.25)
    shop(-14.68,3.78,fir,1.81,'display')
    shop(-3.05,14.04,fir,1.81,'display')
    shop(9.68,10.97,steel,1.84)
    shop(22.36,14.04,ink,2.13)
    fascia(-20,6.76,'WARWICK SU HQ',plum)
    fascia(-6.29,20.62,'Rootes Grocery Store',fir,milk)
    B(-6.29,3.006,-.697,20.49,.079,.032,lime)
    entry(-20,-.624,3,ivory)
    vestibule(-11.39,grocery,lod)
    eaves(-9.58,27.75,lod)
    B(-21.9,5.22,-.816,.18,2.51,1.75,plum,'metal')
    for(const s of sides)L(-21.9+.104*s,5.22,-.817,1.65,1.67,'SU',plum,paper,s*half)
    B(-10.41,5.15,-.676,6.15,.94,.143,ink,'metal')
    L(-10.41,5.15,-.772,5.87,.84,'café Xananas',ink,0x84dffa)
    L(-14.605,2.147,-.469,2.46,.54,'POST OFFICE',0xb53331,paper)
    // A recessed cashpoint and a noticeboard for the societies.
    B(6.14,1.415,-.397,1.57,2.815,.255,chrome,'metal')
    B(6.14,1.423,-.564,1.18,1.49,.168,steel,'metal')
    L(6.14,2.47,-.57,1.46,.39,'CASH',ink,paper)
    B(6.14,1.726,-.66,.56,.394,.057,0x84a8ad,'lit')
    B(6.14,1.18,-.704,.78,.11,.3,ink,'metal')
    B(-26.32,1.826,-.246,4.27,1.84,.177,ink,'metal')
    if(!lod){
      const flyers=[ivory,lime,ochre,red,0x5c8d94]
      for(let j=-3;j<=3;j++)for(let r of [0,1]){
        B(-26.32+.574*j,1.426+r*.8,-.355,.53,.739,.027,flyers[(j+6+r)%5],'plain',0,0,.05*(j%2))
        B(-26.32+.574*j,1.576+r*.8,-.38,.38,.09,.029,ink)
      }
      L(-18.074,1.713,-.455,.933,.58,'1   ↑',plum,paper)
      for(const [u,t] of [[-1.826,'BAKERY'],[-7.066,'FRESH'],[.857,'LOCAL']]){
        L(u,1.986,-.477,1.389,.462,t,fir,paper)
        for(let j=0;j<4;j++)B(u-.47+j*.313,.883,-.339,.263,.593,.064,flyers[j],'cloth')
      }
    }
  }else B(-9.58,3.64,-.31,27.75,.816,.65,fir)
  P();P()
}

atlas.drawRootes=(b,lod)=>{
  shell(b,lod,false)
  // The screen backing sits just behind piazza.draw's dynamic projection.
  B(0,7.29,-.8,5.97,3.53,.408,ink,'metal')
  B(0,7.29,-1.006,5.58,3.11,.026,0x203d53,'lamp')
  if(lod<2){
    shop(-10.58,14.94,ink,1.88,'display')
    shop(10.19,14.36,ink,1.9,'sash')
    fascia(-8.2,9.967,'C O S T A',0x78243b)
    fascia(7.88,9.47,'Learning Grid',plum)
    fascia(0,5.93,'ROOTES',ink)
    vestibule(0,grid,lod)
    eaves(.17,26.98,lod)
    // Costa terrace within the original café furniture footprint.
    B(-8.2,.59,-5.011,4.17,.682,.044,red,'cloth')
    L(-8.2,.588,-5.051,1.893,.374,'C O S T A',red,milk)
    for(let x of [-10.28,-8.2,-6.12])C(x,.517,-5.011,.063,1.042,.063,chrome,'metal')
    C(-8.2,1.32,-4.16,.075,2.628,.075,steel,'metal')
    C(-8.2,2.29,-4.16,2.63,.146,2.63,red,'cloth')
    G.cone(-8.2,2.535,-4.16,2.64,.379,2.64,red,'cloth')
    for(let s of sides){
      const x=-8.2+s*2.084
      C(x,.517,-3.334,.063,1.042,.063,chrome,'metal')
      B(x,.59,-4.16,.047,.682,1.614,red,'cloth')
      L(x+s*.031,.588,-4.16,1.289,.39,'COSTA',red,milk,s*half)
    }
    if(!lod)for(let i=-1;i<=1;i++){
      const x=-8.2+1.64*i
      C(x,.775,-4.16,.784,.05,.784,0x845336,'wood')
      C(x,.392,-4.16,.067,.74,.067,ink,'metal')
      C(x,.043,-4.16,.56,.053,.56,steel,'metal')
      for(let s of sides){
        B(x+.22*s,.438,-4.16+.627*s,.418,.082,.49,steel,'metal')
        B(x+.22*s,.652,-4.16+.842*s,.405,.423,.06,0x7b5437,'wood')
        for(let j of sides)B(x+.22*s+j*.18,.223,-4.16+.627*s,.033,.433,.38,ink,'metal')
      }
      if(i)C(x+.218,.873,-4.16,.091,.155,.091,red,'plain')
    }
  }
  P();P()
}
})()
