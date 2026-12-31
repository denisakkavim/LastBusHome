// Academic Square, autumn 2018. Grid and source notes in MATHS.md.
// Called from campus.js in stages to preserve the order of plots,
// their seeded variations and the shared routing graph.
window.makeSquare=function(A,lot,road,path,point){
  'use strict'
  const N=0,S=Math.PI,W=-Math.PI/2
  // Academic Square has its own survey grid. +u follows the long DCS
  // elevation to Zeeman, +v looks across the water to Digital Laboratory.
  // Use unrounded coordinates in this quarter so path joins coincide.
  const yaw=-Math.atan2(.656,.7547), ox=-995, oz=-4680
  const C=Math.cos(yaw),D=Math.sin(yaw)
  const g=(u,v)=>[ox+C*u-D*v,oz+D*u+C*v]
  const local=(x,z)=>[(x-ox)*C+(z-oz)*D,(z-oz)*C-(x-ox)*D]
  A.academic={yaw,point:g,toLocal:local}
  const academic=(type,name,u,v,w,d,h,face=S)=>lot(type,name,...g(u,v),w,d,h,face+yaw)
  const way=(name,pairs,w)=>path(name,pairs.map(p=>g(...p)),w)
  function roads(westGate){
    road('University Road',[westGate.e,[-1196,-4571],[-1135,-4571],g(-145,-38)],8)
    road('Academic Loop Road',[g(-145,-38),g(-104,-45),g(-89,-45),g(-74,-45),g(-30,-46),g(20,-38),g(49,-22),g(67,-6),g(87,22),g(97,60),g(93,94),g(65,131)],6)
    road('University Road',[g(20,-38),g(5,-103)],7)
  }
  function walks(){
    // The frontages of Computing and Maths share a broad, pedestrian-only walk.
    // The small crossing on the Library approach spans a culvert, not the pond.
    path('Library Walk',[[-1135,-4550],[-1098,-4546],[-1077,-4542],g(-143,57),g(-133,64),g(-110,69),g(-81,69),g(-76,75)],4.5)
    path('The Spine',[[-1113,-4713],g(-104,-45),g(-89,-45)],4)
    path('Manufacturing',[[-1135,-4571],g(-150,-29),g(-150,18),[-1077,-4542]],4)
    way('Academic Square',[[-76,38],[-55,38],[-31,38],[0,38],[13,38]],6)
    way('Statistics Walk',[[-81,69],[-80.5,38],[-80.5,14],[-80.5,1],[-80.5,-20],[-89,-45]],4)
    way('Statistics Walk',[[-80.5,38],[-76,38]],4.5)
    way('Zeeman Walk',[[-80.5,1],[-31,1],[-31,38]],3.6)
    way('Academic Square',[[-76,38],[-76,54],[-76,75],[-44,75],[-31,75],[13,75],[13,50],[13,38]],4.2)
    path('Library Road approach',[[-1014,-4522],[-1014,-4542],g(-110,69)],5)
    path('Digital Laboratory',[[-962,-4522],g(-84,111),g(-84,82),g(-76,75)],4.2)
    // The western flank of MEC looks down the path from the water.
    way('Academic Loop',[[13,75],[27,75],[29,89],[29,97.5],[29,113],[29,121],[39.03,122.254],[53,124],[65,131]],3.8)
    way('Materials Walk',[[27,75],[50,75],[50,54],[50,20],[67,-6]],3.5)
    way('Foundry Walk',[[-84,111],[-69,119],[-39,113],[-19,113],[0,114],[29,113]],3.5)
    way('Foundry Walk',[[-69,119],[-55,135],[-44,144],[-33.107,157.314],[-26,166],[-16,193]],3)
  }
  function water(){
    // The 2024 plan shows a thin sheet of water against IDL with a long,
    // curving lip on the lawn side. Shoreline simplified to the principal bends.
    const shore=[[-72.26,61.29],[-61.91,64.11],[-44.09,65.46],[-25.69,65.12],
      [-7.48,61.95],[4.11,58.78],[6.09,70.22],[-71.51,72.1]]
    A.water.push({name:'Maths Pond',points:shore.map(p=>g(...p))})
  }
  function departments(){
    const maths=academic('maths','Zeeman Building',0,1,56,56,16)
    maths.solid=false // scholars.js fits collision to the angled return.
    maths.outline=[[-28,-27],[21.38,-27],[21.38,-7.94],[34.37,-8.55],
      [38.17,1.82],[35.22,20.45],[27.06,28.82],[-28,29]].map(p=>g(...p))
    academic('dcs','Computer Science',-55,18,38,28,13)
    const msb=academic('msb','Mathematical Sciences',-54,-20,36,46,21,W)
    msb.outline=[[-77,-30],[-69,-38],[-31,-38],[-31,-10],[-39,-2],[-77,-2]].map(p=>g(...p))
  }
  function pins(){
    point('Mathematics',...g(0,33))
    point('Computer Science',...g(-55,35))
    point('Maths Pond',...g(-44,74),'water')
    A.pois.find(p=>p.name==='Maths Pond').yaw=yaw+.412
    point('Academic Square',...g(-31,38),'garden')
    A.pois.find(p=>p.name==='Academic Square').yaw=yaw+1.32
    point('Mathematical Sciences Building',...g(-80,-20),'study')
  }
  function industry(){
    academic('campus','IMC',-110,18,52,80,14)
    academic('campus','International Digital Laboratory',-31,93.5,90,31,13,N)
    const iipsi=academic('campus','IIPSI',36,50,40,20,15,W)
    iipsi.outline=[[26,30],[46,30],[46,70],[30.45,70],[28.75,69.34],
      [27.32,68.38],[26.36,66.95],[26,65.25]].map(p=>g(...p))
    academic('campus','MEC',51.5,97.5,36,39,13.25,W)
    academic('campus','IINM',70,54,27,33,10.5,W)
    academic('campus','Phytobiology Facility',24.3,139.2,39,17,11,-yaw)
    academic('campus','AMMC',-14.4,144.7,57,19,11.5,.262-yaw+S)
    academic('campus','Riley Court',57.5,-60.9,46,26,11,.48+S)
    academic('campus','DAC site',117,9,36,20,2,S)
  }
  return {g,roads,walks,water,departments,pins,industry}
}
