// Northern approach · see NORTH.md. Pairs use the same north-up frame
// as the other fit modules. Keep original graph points at Canley Road.
;(()=>{
'use strict'
const A=atlas,{p,road,path,move,lot,pin,stop,park,tree}=A.fit
const g=A.academic.point,PI=Math.PI
function raw(name,points,width=7,kind='street'){A.roads.push({name,points,width,kind})}
function ring(name,x,y,r){
  const pts=Array.from({length:16},(_,i)=>[x+r*Math.cos(i*PI/8),y+r*Math.sin(i*PI/8)])
  // Canonical cardinal joins even on engines with differing trig rounding.
  pts[0]=[x+r,y];pts[4]=[x,y+r];pts[8]=[x-r,y];pts[12]=[x,y-r]
  road(name+' roundabout',[...pts,pts[0]],7,'roundabout')
  park(name+' island',pts.map(([X,Y])=>[x+(X-x)*.61,y+(Y-y)*.61]),.05)
}
// At University House the U1 follows the curve to the northwest end of
// its journey, with Westwood on the left and Millburn House on the right.
ring('Kirby Corner',895,536,10)
road('Westwood Way',[[413,594],[418,550],[415,501],[411,452],[399,421],[370,395],[328,370],[311,355]],8)
road('Kirby Corner Road',[[422,597],[449,584],[485,550],[523,514],[557,481],[585,463],[626,434],[648,418],[667,403],[689,391],[719,379],[745,368],[777,350],[810,331],[845,302],[864,283],[889,271],[905,277]],8)
road('Millburn Hill Road',[[585,463],[612,491],[626,521],[644,550],[684,525],[716,504],[746,485],[792,473]],7)
road('Sir William Lyons Road',[[792,473],[789,440],[797,414],[819,391],[845,371]],7)
road('Sir William Lyons Road',[[792,473],[807,508],[823,524],[848,534],[885,536]],7)
raw('Lynchgate Road',[p(895,526),[-808,-4871],p(889,461),p(899,402),p(917,323),p(905,277)],8)
raw('Charter Avenue',[p(905,277),p(936,246),p(961,213),p(1000,212)],8)
road('Westwood House',[[689,391],[679,378],[620,361],[618,325],[625,291]],6)
road('Westwood Teaching Centre',[[777,350],[758,324],[719,313],[671,303],[626,293],[625,291],[636,221],[668,228],[705,235],[742,243],[770,251]],6)
stop('University House',523,514)
stop('Westwood',648,418)
raw('University Road',[p(644,550),p(677,568),g(5,-103),g(20,-38)])
raw('University Road',[p(532,742),p(589,703),p(618,689),g(-145,-38)],8)
// Foot mainline and the path down from the Learning Grid.
path('University House Walk',[[485,550],[509,577],[535,603],[550,618],[520,650],[496,680],[510,717],[517,732]],4.1)
path('University House Walk',[[523,514],[529,530],[536,537]],4.1)
path('The Brook',[[557,481],[588,524],[604,576],[573,598],[550,618]])
path('Westwood Path',[[557,481],[537,463],[542,410],[563,381],[589,371],[620,361]])
path('Westwood Path',[[667,403],[676,391],[679,378]])
path('Westwood Walk',[[636,221],[618,211],[613,206]])
path('Westwood Walk',[[625,291],[613,283],[607,278]])
path('Westwood Walk',[[618,325],[608,309],[603,312]])
path('Westwood Walk',[[620,361],[601,357]])
path('Westwood Walk',[[679,378],[698,370],[696,358]])
path('Avon Walk',[[719,313],[726,281],[742,243]])
path('Millburn Walk',[[648,418],[656,436]])
raw('The Spine',[g(-104,-45),p(684,660),p(690,625),p(714,610)],4,'path')
path('Innovation Walk',[[644,550],[620,565],[606,580],[573,598]])
// Five T-shaped ranges run almost due north with a slight stagger.
const fronts=[[596,315],[604,204],[601,241],[599,278],[592,351]]
function fit(name,index,X,Y,w,d,yaw){return Object.assign(move(name,X,Y,yaw,index),{w,d})}
for(const [i,[x,y]] of fronts.entries()){
  fit('Westwood',i,x,y,45,10,1.1)
  lot('halls','',x+3.1,y-13.4,12,12.8,9,1.1)
}
for(const [j,[x,y,ang]] of [[659,321,.26],[681,347,.29],[711,328,.29],[718,357,.29]].entries()){
  fit('Westwood',5+j,x,y,26,10,ang)
  for(const s of [-1,1])lot('halls','',x+s*10,y-s*6.85,11,14,10,ang)
}
// The staff buildings face the high row. Keep all pedestrian gates north of Kirby Corner.
lot('campus','Westwood House',632,387,54,19,9,.12)
lot('halls','',583,394,42,17,9,1.13)
lot('campus','Centre for Lifelong Learning',672,210,42,19,10,.23+PI)
lot('campus','',704,220,20,26,10,.23+PI)
lot('campus','Westwood Teaching Centre',768,265,42,16,9,.21+PI)
lot('campus','Avon',748,295,42,17,9,.23+PI)
lot('campus','Westwood Music Centre',806,274,43,17,9,.24+PI)
lot('campus','',804,301,39,15,9,-1.35)
lot('campus','Tennis Centre',528,370,52,26,9,PI+.19)
fit('University House',0,544,548,77,36,-.71)
lot('campus','',565,572,57,21,12,-.71)
lot('campus','',584,574,12,14,12,-.71)
fit('Millburn House',0,664,466,64,45,-.47)
lot('office','Argent Court',868,396,68,27,11,PI)
lot('office','',848,490,38,27,8,PI)
lot('office','',820,449,29,24,10,-.2)
lot('office','',735,522,38,17,8,.93)
lot('office','',682,591,39,22,8,.13)
lot('office','',627,456,27,21,9,1.12)
lot('office','',666,515,32,18,10,1.1)
lot('office','',853,344,35,26,8,0)
lot('office','',778,400,35,19,8,.01)
const site=lot('office','National Automotive Innovation Centre',624,603,104,67,18,-.715)
site.site2018=true
const wing=lot('office','',655,652,31,31,12,-.715)
wing.site2018=true
park('Westwood Green',[[563,149],[659,179],[623,356],[552,341]],.065)
park('University of Warwick Athletics Track',[[445,369],[551,391],[540,452],[528,487],[427,543],[419,424]],0)
park('Science Park',[[622,438],[790,362],[806,406],[777,468],[701,510]],.061)
for(const [x,y,n,dx,dy] of [[438,570,10,9,-9],[595,444,12,8,-5],[707,387,8,10,-4],[558,371,18,.98,-11],[624,370,7,8,2],[616,236,6,-.45,11],[645,238,8,8,2],[421,438,12,1.6,11],[563,481,7,5.5,8],[717,577,8,12,-2],[531,491,9,4,-4],[737,312,11,3,-8]]){
  for(let i=0;i<n;i++)tree(x+i*dx,y+i*dy,6.7+(i*7%8)*.58)
}
// NAIC in late fit-out. The glass is already in and the lattice canopy is
// up. A visitor still meets a run of boarding at the foot of the wall.
const {box:B,cyl:C,sign:L,push:T,pop:P}=G,ivory=0xe9e6db,slate=0x303745,post=0xc4c4be
const previous=window.building
window.building=(b,lod)=>{
  if(!b.site2018){
    previous(b,lod)
    if(b.type==='uni'&&b.name==='University House'){
      T(b.x,0,b.z,b.yaw)
      // Deep canopy and projecting glass parapet above the Learning Grid.
      B(0,3.92,-19.94,21,.268,3.69,slate,'metal')
      B(0,3.758,-20.31,20.57,.11,2.65,post,'metal')
      for(let j=-4;j<=4;j++){
        B(j*2.3,3.68,-21.21,1.19,.062,.228,0xffeabe,'lit')
        B(j*2.3,9.16,-19.42,.09,10.1,.236,post,'metal')
      }
      B(0,13.12,-19.446,33.4,.147,1.71,slate,'metal')
      if(!lod){
        L(5.32,3.02,-19.55,4.76,.43,'LEARNING GRID    /    24 HRS',0x483555,ivory)
        for(let j of [-1,1])for(let i=0;i<7;i++){
          B(j*(17.21+i*3.28),6.41,-18.319,.375,12.75,.51,0x777d7e,'metal')
        }
      }
      P()
    }
    return
  }
  const {w,d,h}=b
  T(b.x,0,b.z,b.yaw)
  B(0,h/2,0,w,h,d,0x4a5360,'metal')
  B(0,h+.68,0,w+3.4,.79,d+3.4,0xabb7bc,'metal')
  for(let k=0;k<4;k++){
    const a=k%2?d:w,r=(k%2?w:d)*.5,n=Math.round(a/4.1)
    T(0,0,0,k*PI*.5)
    B(0,h*.46,-r,a-.51,h*.87,.235,0x405d67,'darkglass')
    B(0,1.14,-r, a,2.28,.86,0x38394f)
    B(0,2.31,-r-.21,a,.06,.58,post)
    if(lod<2){
      for(let j=1;j<4;j++)B(0,j*h*.24,-r-.18,a,.615,.309,slate,'metal')
      for(let j=0;j<=n;j++){
        const x=a*(j/n-.5)
        B(x,h*.5,-r-.203,.19,h,.36,0x889798,'metal')
        B(x,h-.337,-r-.987,.193,3.4,.2,ivory,'metal',-.55)
        if(j<n){
          B(x+a/n*.5,h-.41,-r-1.414,Math.hypot(a/n,1.59),.165,.182,ivory,'metal',0,0,(j%2?1:-1)*Math.atan2(1.59,a/n))
        }
        if(!lod)B(x,1.22,-r-.436,.049,2.47,.058,post)
      }
      if(b===site){
        L(0,1.36,-r-.453,18,.812,'NATIONAL AUTOMOTIVE INNOVATION CENTRE',0x38394f,ivory)
        L(0,.636,-r-.455,9,.37,'SITE ENTRANCE    /    REPORT TO SECURITY',0x38394f,ivory)
      }
    }
    P()
  }
  P()
}
// Component origins are hand placed against the plan. Race distances
// are compressed in the same way as the buildings around them.
A.northGrounds=()=>{
  const white=0xe4ebe3,green=0x5e793e,[x,z]=p(490,417)
  for(const a of [-1,1])for(const b of [-1,1]){
    const u=x+a*47*Math.cos(.21)-b*49*Math.sin(.21),v=z+b*49*Math.cos(.21)+a*47*Math.sin(.21)
    if(!world.furniture('floodlight',u,v,.39,.39))continue
    world.feature(u,v,20,lod=>{
      C(u,8.9,v,.39,17.9,.39,post,'metal')
      T(u,17.7,v,.21+(b===1?0:PI))
      B(0,0,0,4.13,1.44,.33,slate,'metal')
      if(lod<2)for(let i=-2;i<=2;i++)for(let k of [-1,1]){
        B(i*.77,k*.318,-.191,.69,.54,.16,ivory,'plain',0,-.24)
      }
      P()
    })
  }
  for(const [i,j] of [[499,552],[507,564],[516,575],[527,589],[565,531],[574,541],[587,551],[623,360],[628,359],[631,360],[596,302],[608,333],[610,345],[546,519],[548,512],[571,546],[576,534],[526,529],[532,523],[537,529],[541,525],[525,537]]){
    const [u,v]=p(i,j)
    if(world.furniture('ash',u,v,.35,.35))world.feature(u,v,11,lod=>worldArt.tree(u,v,7.4+i%5,i*31+j,lod))
  }
  world.feature(x,z,94,lod=>{
    T(x,0,z,.21)
    const track=0x567985,half=31
    B(0,.005,0,half*2,.016,90,track)
    for(const s of [-1,1]){
      C(s*half,.011,0,90,.012,90,track)
      C(s*half,.026,0,72,.012,72,green)
      B(0,.019,s*40.5,2*half,.008,9,track)
    }
    B(0,.031,0,half*2,.012,72,green)
    if(lod<2){
      for(const s of [-1,1]){
        const n=lod?12:28
        for(let j=0;j<=6;j++){
          const r=36+j*1.33
          B(0,.049,s*r,half*2,.012,.096,white)
          for(let i=0;i<n;i++){
            const a=(i+.5)*PI/n-PI/2
            B(s*(half+Math.cos(a)*r),.049,Math.sin(a)*r,.106,.012,2*r*Math.tan(PI/(2*n)),white,'plain',s*-a)
          }
        }
        B(0,.054,s*28.7,95,.019,.145,white)
        B(s*47.5,.051,0,.154,.014,57.4,white)
        B(s*40.5,.051,0,.154,.014,25,white)
        for(const d of [-1,1])B(s*44,.051,d*12.5,7,.015,.125,white)
      }
      B(0,.047,0,.145,.012,57.4,white)
      B(19,.044,40.1,.35,.011,8.22,white)
      for(let i=0;i<22;i++){
        const a=i*PI/11
        B(Math.cos(a)*7,.054,Math.sin(a)*7,.148,.017,2.07,white,'plain',-a)
      }
    }
    P()
  })
  for(let k=0;k<2;k++){
    const [a,b]=p(507+30*k,258)
    world.feature(a,b,34,lod=>{
      T(a,0,b,.025)
      B(0,.019,0,39,.052,50,0x50856d)
      B(0,.046,0,28,.02,43,0x577b92)
      for(const s of [-1,1]){
        B(s*14,.059,0,.118,.016,43,white)
        B(0,.059,s*21.5,28,.016,.119,white)
        B(s*10.51,.059,0,.105,.016,43,white)
        B(0,.059,s*11.6,21,.016,.123,white)
      }
      B(0,.059,0,.112,.016,23.2,white)
      P()
    })
  }
}
})()
