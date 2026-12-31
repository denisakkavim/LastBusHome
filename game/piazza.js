/* Mill Weir • June. Daily life between the interchange and the Library.
   See PIAZZA.md for the period sources. Coordinates below refer to the
   fronts in campus.js, so that the doors still belong to the original lots. */
(() => {
'use strict'
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L}=G
const {PI,sin,cos,atan2,hypot,sqrt,abs}=Math
const sides=[-1,1],ink=0x1c2832,iron=0x3d474a,alloy=0x9b9f9c,cream=0xe8e4d6,white=0xfff9ec,
  concrete=0xbdb5a6,glass=0x44616b,plum=0x57275f,gold=0xf2ac38,warm=0xffd6a2

function add(x,z,yaw,r,model){
  world.feature(x,z,r,lod=>{
    if(lod===2)return
    T(x,0,z,yaw)
    model(lod===0)
    P()
  })
}
// Tangent to the horizontal projection, then rise. Useful for the steel
// ties on the membrane, the scaffolding and the glulam at the Oculus.
function beam([x,y,z],[X,Y,Z],h,d,col,mat='metal'){
  const l=hypot(X-x,Z-z)
  B((x+X)/2,(y+Y)/2,(z+Z)/2,hypot(Y-y,l)+.012,h,d,col,mat,atan2(Z-z,X-x),0,atan2(Y-y,l))
}
function spandrels(x,y,z,n,w,h,col=ink){
  for(let i=0;i<=n;i++)B(x+(i/n-.5)*w,y,z,.075,h,.128,col,'metal')
}
function doubleDoors(x,z,w=2.62){
  for(const s of sides){
    B(x+s*w/4,1.49,z,w/2,2.98,.17,ink,'metal')
    B(x+s*w/4,1.55,z-.09,w/2-.125,2.76,.064,0x477383,'darkglass')
    B(x+s*.16,1.3,z-.17,.043,.62,.059,alloy,'metal')
    B(x+s*w/4,1.61,z-.13,w/2-.17,.042,.019,cream)
  }
}

// Big Screen, Rootes Building. The physical frame is static, the loop is
// bounded to a few labels even after playing for many hours.
const slides=[
  [0x173145,0xf3a349,'ROOTES','Find a room','WARWICK ACCOMMODATION'],
  [0x5c2442,0x86d7cd,'RaW','On air','STUDENT RADIO    /    1251 AM'],
  [0x163b50,0xf7b632,'POP!','Wednesday','THE COPPER ROOMS    /    10 PM']
]
function draw(S){
  const eye=S.view||S.focus()
  if(eye.z> -4331||hypot(eye.x+1103,eye.z+4331)>95)return
  const phase=S.time%28, index=phase<8||phase>=14&&phase<21?0:phase<14?1:2
  const [bg,accent,title,strap,line]=slides[index]
  T(-1103,7.29,-4331.55)
  B(0,0,0,5.58,3.11,.044,bg,'lit')
  L(.93,.45,-.051,3.37,1.04,title,bg,white)
  L(.93,-.46,-.051,3.37,.57,strap,bg,accent)
  B(0,-1.31,-.044,5.57,.45,.02,0x136a96,'lit')
  L(0,-1.32,-.068,4.83,.39,line,0x136a96,white)
  if(!index){
    // A light comes on, another goes off in the tiny block of flats.
    B(-1.73,.06,-.04,1.65,1.8,.032,accent,'lit')
    B(-1.73,1.01,-.04,1.8,.12,.032,white,'lit')
    for(let i=0;i<9;i++)B(-1.2-i%3*.53,.63-Math.floor(i/3)*.57,-.08,.31,.32,.023,
      sin(S.time*1.7+i*8)>.19?white:bg,'lit')
  }else{
    for(let i=0;i<10;i++){
      let h=.2+1.69*abs(sin(i*5.36+S.time*4)*cos(i*8-S.time*1.4))
      B(-1.07-i*.157,.19,-.044,.11,h,.032,i%4?accent:white,'lit')
    }
  }
  P()
}

add(-1103,-4330.5,0,20,near=>{
  B(0,7.54,-.293,25.07,5.49,.27,cream,'stone')
  B(0,10.12,-.4,25.22,.29,.74,alloy,'metal')
  for(let s of sides){
    B(s*7.89,7.42,-.44,8.33,3.87,.12,ink,'metal')
    for(let i=0;i<5;i++)B(s*(4.57+i*1.667),7.4,-.511,1.56,3.68,.06,glass,'glass')
    B(s*7.89,8.23,-.572,8.36,.098,.16,iron,'metal')
    B(s*3.41,7.6,-.49,.54,5.08,.27,cream,'stone')
    B(s*2.31,7.34,-.62,.12,3.16,.4,iron,'metal')
  }
  B(0,7.29,-.8,5.97,3.53,.408,ink,'metal')
  B(0,7.29,-1.006,5.58,3.11,.026,0x203d53,'lamp')
  B(0,3.76,-1.33,23.36,.19,2.52,iron,'metal')
  B(0,3.756,-2.6,23.41,.08,.068,cream,'metal')
  doubleDoors(0,-.61,3.3)
  if(!near)return
  // Café at the end of the glazed parade. No second label over the grocer.
  B(-8,3.31,-.57,6.24,.91,.386,0x742547,'metal')
  L(-8,3.31,-.793,4.67,.78,'C O S T A',0x742547,white)
  for(let i=-5;i<=5;i++){
    if(i)B(i*2,1.83,-.426,.079,3.66,.22,iron,'metal')
    if(i%2===0)B(i*2,3.65,-1.86,1.33,.047,.113,warm,'lamp')
  }
  for(let i=-5;i<=5;i++)if(abs(i)>1)B(i*2-.99*Math.sign(i),1.71,-.383,1.86,2.77,.06,0x485755,'display')
  for(let s of sides)B(s*6.48,1.46,-.43,9.48,.057,.026,cream)
  for(let i=-1;i<=1;i++){
    const x=-8.2+1.64*i
    C(x,.775,-4.16,.784,.05,.784,0x845336,'wood')
    C(x,.392,-4.16,.067,.74,.067,ink,'metal')
    C(x,.043,-4.16,.56,.053,.56,iron,'metal')
    for(let s of sides){
      B(x+.22*s,.438,-4.16+.627*s,.418,.082,.49,iron,'metal')
      B(x+.22*s,.652,-4.16+.842*s,.405,.423,.06,0x7b5437,'wood')
      for(let j of sides)B(x+.22*s+j*.18,.223,-4.16+.627*s,.033,.433,.38,iron,'metal')
    }
    if(!i)C(x,.875,-4.16,.091,.155,.091,0x8b1d3a)
  }
})
world.furniture('café',-1111.2,-4334.66,4.21,1.71)

// The Piazza's red bands and pale aggregate seating have a common centre.
// The chord length keeps the joints closed even in the lower-detail mesh.
add(-1103,-4344,0,49,near=>{
  B(35,-.059,-5,120,.102,38.97,0xb38566,'paving')
  B(0,-.018,0,33,.092,27.12,0xb07251,'paving')
  const n=near?40:22
  for(let r of [4.1,7.91,11.6]){
    for(let i=0;i<n;i++){
      const a=2*PI*i/n
      B(sin(a)*r,.035,-cos(a)*r,(r+.14)*2*Math.tan(PI/n),.029,.266,cream,'stone',a)
    }
  }
  for(let z of [-17.48,.48]){
    B(44,.026,z,61,.037,.26,0xdbccab,'stone')
    B(44,.024,z-.46,61,.037,.073,iron,'metal')
  }
  for(let i=0;i<11;i++){
    B(14+i*6,.015,-8.42,.19,.049,38.12,0xd8c8b0,'stone')
  }
  if(!near)return
  for(let x of [-11,11,28,54,74])for(let z of [-13,9]){
    B(x,.039,z,.423,.017,.62,0x6f6b59,'metal')
    for(let k=-3;k<=3;k++)B(x,.051,z+k*.074,.316,.012,.036,ink,'metal')
  }
})
// Two curved banks clear of The Piazza path. Only the banks are solid.
add(-1103,-4358.7,0,9,near=>{
  for(const s of sides){
    for(let i=0;i<3;i++)for(let k=0;k<5;k++){
      const a=s*(.075+k*.042), r=27.49+i*.96, h=.47+.45*i
      T(r*sin(a),0,28.2-r*cos(a),a)
      B(0,h/2-.065,0,r*.042+.01,h,.972,concrete,'stone')
      B(0,h-.054,0,r*.042+.032,.108,.97,cream,'stone')
      if(near)B(0,h-.135,.484,r*.042,.061,.034,iron)
      P()
    }
    B(s*1.46,.78,-.055,.08,1.64,.092,iron,'metal')
    beam([s*1.46,1.2,1.09],[s*1.46,2.22,-1.34],.072,.084,iron)
    if(near)for(let k of [-1,1]){
      const h=1.71-.47*k
      B(s*1.46,h/2,-.125+1.08*k,.059,h,.053,iron,'metal')
    }
  }
  // Open walking lane between the banks stays at the player's datum.
})
for(const s of sides)for(let j=0;j<3;j++){
  const a=s*(.089+.07*j),r=28.43
  world.furniture('step',-1103+r*sin(a),-4330.5-r*cos(a),1.96,2.85,a)
}

// Tensioned perimeter designed around the four anchors in buildings.js.
add(-1054,-4349.5,0,24,near=>{
  const edge=(u,v)=>[14*u,6.14+4.32*u*v+.6025*(u*u+v*v),12*v]
  for(let a of sides)for(let b of sides){
    const [x,y,z]=edge(a,b)
    C(x,y+1.32,z,.395,.144,.395,iron,'metal')
    C(x,.86,z,.34,.126,.34,alloy,'metal')
    if(!near)continue
    for(let [u,v] of [[.57*a,b],[a,.57*b]]){
      beam([x,y+1.24,z],edge(u,v),.047,.047,iron)
    }
    B(x-.26*a,y-.14,z-.28*b,.428,.194,.348,alloy,'metal',0,.6)
    B(x-.26*a,y-.23,z-.34*b,.367,.062,.282,warm,'lamp',0,.6)
  }
  for(let s of sides)for(let k=0;k<10;k++){
    const u=(k-5)*.2
    beam(edge(s,u),edge(s,u+.2),.093,.092,0x8f8b7b)
    beam(edge(u,s),edge(u+.2,s),.093,.092,0x8f8b7b)
    if(near&&k===0)for(let i=1;i<5;i++){
      const p=edge((i-2.5)*.4,s), q=edge((i-2.5)*.4,s)
      p[1]-=.04
      beam(p,[q[0],q[1]-.29,q[2]],.018,.018,iron)
      E(q[0],q[1]-.34,q[2],.13,.168,.13,warm,'lamp')
    }
  }
})

// The Union. Keep the existing Dirty Duck and Copper Rooms portals open.
// The upper and ground-floor cafés share the western half of a glazed
// frontage. Bursts of copper at the eastern end frame the club entrance.
add(-1054,-4330.5,0,39,near=>{
  const tile=0x694332,china=0xece9de,teal=0x185664
  // Tall sign tower, glazed seam and the pitched strip of tile below it.
  B(-4.07,8.5,4.18,9.48,12.72,9.31,china,'stone')
  B(-4.07,14.99,4.19,9.61,.258,9.52,iron,'metal')
  B(-4.07,3.3,-.506,8.88,6.41,.19,glass,'darkglass')
  spandrels(-4.07,3.31,-.64,6,8.88,6.53)
  B(-4.07,4.08,-.635,8.9,.14,.18,iron,'metal')
  B(-4.07,6.7,-.6,9.61,.3,.85,china,'stone')
  B(-4.07,.37,-.69,9.15,.72,.24,0x914d36,'brick')
  B(-20,9.97,1.04,25.27,.31,5.76,tile,'slate',0,-.568)
  B(-20,8.384,-1.431,25.4,.216,.269,iron,'metal')
  // Wrap the sign tower past the stub of the old front wall.
  B(-4.04,10.9,-.527,9.45,7.83,.177,china,'stone')
  B(-4.04,7.016,-.66,9.56,.146,.29,iron,'metal')
  L(-4.016,12.01,-.665,8.14,1.991,'warwick SU',china,ink)
  for(let i=0;i<8;i++){
    const x=-30.66+2.965*i
    B(x,6.03,-.114,2.97,3.626,.19,ink,'metal')
    B(x,6.16,-.244,2.779,3.15,.097,i%3?glass:0x617579,'glass')
    B(x,6.143,-.32,.087,3.445,.102,ink,'metal')
    if(near){
      B(x,6.982,-.321,2.889,.078,.106,iron,'metal')
      B(x,7.79,-.475,2.88,.062,.11,warm,'lamp')
    }
  }
  B(-20.23,4.217,-1.22,24.491,.258,3.44,concrete,'stone')
  B(-20.23,4.43,-2.83,24.48,.147,.161,china,'metal')
  B(-20.23,5.468,-2.83,24.48,.088,.131,china,'metal')
  for(let i=0;i<=14;i++){
    B(-32.41+i*1.741,4.986,-2.83,.067,1.17,.108,china,'metal')
    if(near&&i<14)B(-31.557+i*1.741,4.966,-2.83,1.644,.953,.021,cream,'rail')
  }
  for(let x of [-32.166,-24.73,-15.33,-8.252])B(x,2.165,-2.53,.15,4.282,.167,ink,'metal')
  B(-28.59,3.26,-.456,7.283,.851,.436,teal,'metal')
  L(-28.59,3.26,-.693,5.061,.714,'Curiositea',teal,white)
  B(-28.59,6.68,-.48,6.762,.922,.272,ink,'metal')
  L(-28.59,6.68,-.651,6.485,.826,'Terrace Bar',ink,white)
  B(-28.59,1.53,-.234,7.04,2.64,.066,0x32555b,'display')
  B(-28.59,.348,-.346,7.04,.649,.186,teal,'wood')
  spandrels(-28.59,1.61,-.329,5,7.03,2.42,ink)
  // Entrance strip. Keep a short sight line from the western path to the
  // main doors below the balcony and to the hanging pub sign.
  B(-20,3.713,-2.869,9.081,.783,.342,ink,'metal')
  L(-20,3.71,-3.062,8.881,.669,'Students’ Union',ink,cream)
  B(-20,3.304,-2.834,8.824,.045,.227,warm,'lamp')
  for(let k=0;k<6;k++){
    const x=3.183+k*5.36
    B(x,5.67,-.107,5.33,3.352,.389,[0x985338,0xa86446,0xab6d4c][k%3],'metal')
    B(x,5.73,-.351,4.61,1.838,.202,ink,'metal')
    B(x,5.762,-.47,4.43,1.613,.101,0x476778,'glass')
    if(!near)continue
    spandrels(x,5.757,-.564,3,4.52,1.715,ink)
    for(let j of [-2,-1,0,1,2])B(x+j,6.997,-.315,.047,.7,.084,0x663122,'metal')
  }
  if(!near)return
  for(let j=0;j<=5;j++)B(-8.05+1.596*j,10.884,-.61,.041,7.432,.034,concrete)
  for(let i=1;i<=2;i++)B(-4.053,8.11+2.842*i,-.619,9.36,.036,.027,0xc7c1b5)
  for(let j=0;j<8;j++)B(-20,8.823+j*.38,-1.09+j*.598,25.23,.084,.136,0x694b36,'metal',0,-.568)
  B(-28.521,2.399,-.345,7.221,.062,.131,ink,'metal')
  for(let x of [-32.358,-23.956,-8.013,1.128])C(x,4.157,-.755,.146,8.283,.146,iron,'metal')
})

// Arts Centre during 20:20. The temporary steelwork sits behind the
// existing hoardings at the west end. The box office is still in service.
add(-1073,-4368.5,PI,40,near=>{
  const paint=0x296e6f
  for(let x of [14.24,18.78,23.32,27.86,32.4]){
    B(x,7.315,-1.11,.191,14.63,.241,alloy,'metal')
    for(let h of [4.602,9.318,14.118]){
      B(x,h,-1.273,.317,.573,.112,iron,'metal')
      B(x,h,1.061,.191,.294,4.774,alloy,'metal')
    }
  }
  for(let h of [4.602,9.318,14.118]){
    B(23.32,h,-1.12,18.41,.242,.352,alloy,'metal')
    if(near){
      B(23.32,h+.853,-1.18,18.41,.072,.134,iron,'metal')
      B(23.32,h+.228,-1.549,18.32,.21,.092,0xeeae3a,'metal')
      B(23.32,h+.186,-.843,18.32,.113,1.412,0x806b56,'wood')
    }
    for(const x of [14.24,27.86]){
      beam([x,h-4.62,-1.261],[x+4.54,h,-1.261],.128,.132,alloy)
      beam([x,h,-1.261],[x+4.54,h-4.62,-1.261],.126,.141,alloy)
    }
  }
  // The green mast and jib were visible above hoardings during Phase 2.
  T(32.4,0,9.27,.26)
  for(let s of sides)for(let t of sides)B(s*.79,13.2,t*.79,.147,26.4,.148,paint,'metal')
  for(let k=0;k<12;k++){
    const h=k*2.19
    B(0,h,0,1.781,.098,1.75,paint,'metal')
    for(let s of sides){
      beam([-.79,h,.79*s],[.79,h+2.19,.79*s],.096,.123,paint)
      beam([.79*s,h,.79],[.79*s,h+2.19,-.79],.096,.123,paint)
    }
  }
  B(-10.1,26.426,0,38.08,.58,1.967,paint,'metal')
  B(-10.1,27.809,0,38.02,.142,.211,paint,'metal')
  for(let j=-15;j<=3;j++)for(let s of sides){
    beam([.89+1.997*j,26.671,.91*s],[1.89+j*1.997,27.835,0],.089,.092,paint)
    beam([1.89+j*1.997,27.835,0],[2.887+j*1.997,26.671,.91*s],.093,.096,paint)
  }
  B(8.012,26.341,0,1.716,2.3,1.745,concrete,'stone')
  B(-1.239,25.582,-.39,1.064,2.19,1.251,cream,'metal')
  B(-1.247,25.735,-.403,1.096,1.58,1.295,glass,'darkglass')
  beam([0,26,0],[.41,30.676,0],.209,.198,paint)
  beam([-23,27.472,0],[.41,30.676,0],.066,.063,iron)
  beam([8.021,27.449,0],[.41,30.676,0],.071,.068,iron)
  B(-20.25,24.05,0,.049,4.706,.058,iron,'metal')
  C(-20.25,21.652,0,.36,.406,.357,gold,'metal')
  P()
  // White tubular foyer fascia, long slot windows, and original graphics.
  for(let k=0;k<=8;k++)B(-33.62+k*6.36,5.966,-.241,.079,2.859,.086,cream,'metal')
  B(-8.98,4.761,-3.163,51.212,.248,.321,cream,'metal')
  B(-8.98,4.482,-3.163,51.212,.146,.29,ink,'metal')
  if(!near)return
  for(let k=0;k<8;k++){
    const x=-30.11+6.09*k
    if(x> -11&&x<1)continue
    B(x,2.07,3.213,5.91,3.851,.162,0x67818a,'display')
    spandrels(x,2.04,3.06,4,5.964,4.07)
    B(x,4.463,-1.639,2.27,.078,.187,warm,'lamp')
  }
  // A fresh temporary entry fascia directly over the accessible doors.
  B(-5,3.738,-1.231,9.001,.814,.271,ink,'metal')
  L(-5,3.751,-1.391,8.081,.646,'BOX OFFICE',ink,white)
  for(let s of sides)B(-5+4.34*s,1.79,-1.183,.217,3.5,.256,cream,'metal')
  for(let i=0;i<9;i++){
    const x=12.5+i*2.5
    B(x,.486,-3.615,2.482,.597,.083,i%2?0x23758a:0xdb6544)
    B(x,2.442,-3.611,2.51,.108,.12,ink)
    if(i%3===0){
      E(x,1.657,-3.673,1.34,1.34,.043,0x295f6e)
      B(x,1.664,-3.712,1.992,.184,.041,cream,'plain',0,0,.616)
    }
  }
})

// The Oculus. Build the fan of structural timber outside the dark envelope.
// Follow the projected arch in buildings.js, then carry the roof forwards,
// broad at the centre and narrow at the ends. The fall under the projecting
// canopy leaves the steel perimeter exposed above the entrance.
add(-967,-4364.5,PI,33,near=>{
  const ash=0xca8b4b,heart=0x9c6032,dark=0x713d25
  const point=(x,t,sag=0)=>{
    const rise=sqrt(Math.max(0,1-(x/26.25)**2))
    return [x,9.57+4.1*rise-.29*t*t+sag,-1.61-(.31+4.17*rise)*t]
  }
  const n=near?24:12
  for(let i=0;i<n;i++){
    let x=51.2*(i/n-.5),u=51.2*((i+1)/n-.5)
    const a=point(x,0),b=point(u,0),c=point(x,1),d=point(u,1)
    G.tri(a,c,b,ash,'wood')
    G.tri(b,c,d,ash,'wood')
    beam(c,d,.432,.306,iron)
    beam(point(x,1,-.246),point(u,1,-.246),.096,.362,cream)
    beam(point(x,0,-.347),point(x,1,-.25),.572,.178,heart,'wood')
    if(!near)continue
    beam(point(x,0,-.548),point(u,.5,-.518),.278,.169,ash,'wood')
    beam(point(x,.5,-.52),point(u,1,-.408),.298,.171,ash,'wood')
    beam(point(x,1,-.406),point(u,.5,-.546),.281,.162,ash,'wood')
    beam(point(x,.5,-.526),point(u,0,-.569),.269,.166,ash,'wood')
    if(i%2)beam(point(x,.46,-.68),point(u,.46,-.68),.065,.085,warm,'lamp')
  }
  // Sandstone wings, each a different height. Two narrow glazed reveals
  // conceal the change from the dark curtain wall to the split stone.
  for(const s of sides){
    const h=s>0?7.16:9.32,x=s*18.78
    B(x,h*.5,.814,10.861,h,4.384,0xa55c40,'stone')
    B(x,h,-.338,11.087,.183,2.292,0x805541,'metal')
    B(x,.277,-1.417,10.965,.582,.153,0x765244,'stone')
    B(s*12.924,4.821,-.446,.77,9.651,.426,ink,'darkglass')
    if(near){
      const tones=[0x985b46,0x9e6855,0xa56f58,0x995b48,0x93513f,0xa8644b,0x995948]
      const r=G.rand(190+s), rows=s>0?9:12,dy=(h-.674)/rows
      for(let i=0;i<rows;i++){
        for(let j=0;j<7-(i%2);j++){
          const dx=10.84/(7-i%2)
          B(x-5.42+dx*(j+.5),.559+dy*(i+.5),-1.403,dx-.023,dy-.025,.11,tones[Math.floor(r()*tones.length)],'stone')
        }
      }
      for(let j=0;j<5;j++){
        B(x+(j-2)*1.82,h-.679,-1.497,1.72,.57,.145,ink,'metal')
        B(x+(j-2)*1.82,h-.679,-1.599,1.58,.412,.121,0x385768,'glass')
      }
      B(x,2.31,-1.488,1.781,2.178,.148,s>0?plum:iron,'metal')
      L(x,2.567,-1.591,1.556,.646,'OC',s>0?plum:iron,cream)
      L(x,1.991,-1.591,1.539,.268,'LECTURES',s>0?plum:iron,white)
    }
    // Glulam forks in front of the curtain wall.
    for(let x of [5.61,11.48]){
      const f=s*x,g=s*(x-.763)
      beam([f,0,-1.176],[g,10.63,-1.13],.411,.44,ash,'wood')
      beam([g,9.086,-1.129],point(f,.71,-.491),.352,.381,heart,'wood')
      beam([g,9.164,-1.123],point(f-2.38*s,.164,-.53),.274,.368,ash,'wood')
      B(f,.458,-1.176,.588,.973,.572,dark,'metal')
      B(f,.42,-1.176,.676,.717,.735,alloy,'metal')
    }
  }
  for(let i=-6;i<=6;i++){
    const x=i*2.04
    B(x,8.717,.04,2.012,8.117,.154,i%3?0x517281:0x567584,'glass')
    if(abs(i)>1)B(x,2.264,.04,2.011,4.542,.154,0x4e6d75,'darkglass')
    B(x-1.003,8.768,-.074,.093,8.257,.168,ink,'metal')
    if(abs(i)>1)B(x-1.003,2.264,-.073,.097,4.532,.155,ink,'metal')
  }
  for(let y of [4.604,6.643,8.682,10.721,12.76])B(0,y,-.075,26.542,.101,.154,ink,'metal')
  B(0,3.48,-1.096,7.694,.163,2.744,iron,'metal')
  B(0,3.781,-2.47,7.694,.771,.153,plum,'metal')
  L(0,3.777,-2.573,7.221,.649,'THE OCULUS',plum,cream)
  if(near)for(let i=-2;i<=2;i++)B(i*1.492,3.382,-1.816,.839,.059,.121,warm,'lamp')
  B(0,-.063,-7.09,48.513,.133,14.377,0xb3a695,'paving')
  for(let s of sides)B(s*7.071,.014,-7.05,.227,.029,14.22,0xcebdac,'stone')
})

// The Library. Retain the original window grid and add a finer, recessed
// layer of transoms, colour variation, blinds and an illuminated coffee bar.
const library=atlas.buildings.find(b=>b.type==='library')
const face={...rooms.worldPoint(library,0,-library.d/2),yaw:library.yaw}
// The usual wide sign texture squeezes a single capital into a hairline.
// Set the tall purple blades in raised lettering, using a 6 × 8 grid.
const letters={
  L:[[0,8,0,0,6,0]],
  I:[[1,8,5,8],[3,8,3,0],[1,0,5,0]],
  B:[[0,4,4,4,5.3,5,5.3,7,4,8,0,8,0,0,4.3,0,5.7,1,5.7,3,4,4]],
  R:[[0,0,0,8,4.3,8,5.5,7,5.5,5,4.3,4,0,4],[3,4,5.8,0]],
  A:[[0,0,3,8,6,0],[1,2.5,5,2.5]],
  Y:[[0,8,3,4,6,8],[3,4,3,0]]
}
function blade(x){
  let y=14.287
  for(let glyph of 'LIBRARY'){
    for(let line of letters[glyph])for(let i=2;i<line.length;i+=2){
      const u=line[i-2],v=line[i-1],a=line[i],b=line[i+1]
      B(x+(6-a-u)*.0625,y+(v+b-8)*.0625,-.817,
        hypot(a-u,b-v)*.125+.087,.146,.094,white,'metal',0,0,atan2(b-v,u-a))
    }
    y-=1.523
  }
}
add(face.x,face.z,face.yaw,44,near=>{
  B(0,20.231,-.338,67.384,1.169,.222,concrete,'stone')
  B(0,19.675,-.433,67.478,.196,.483,cream,'stone')
  for(const s of sides){
    B(s*37.321,10.675,-.266,1.584,20.527,.31,0x614d42,'metal')
    for(let i=0;i<5;i++){
      B(s*37.321,1.893+i*4.06,-.415,1.336,2.982,.183,0x45606a,'glass')
      B(s*37.321,2.688+i*4.06,-.535,1.359,.119,.226,ink,'metal')
    }
    B(s*32.637,9.695,-.611,1.692,11.62,.324,plum,'metal')
    if(near)blade(s*32.637)
  }
  const rng=G.rand(1824)
  for(let i=0;i<5;i++){
    const y=1.744+i*4.06
    for(let j=0;j<16;j++){
      const x=(j-7.5)*4.202
      if(i===0&&abs(x)<5)continue
      const tint=rng()
      B(x,y,-.151,3.971,2.715,.143,tint>.71?0x577581:0x3d5563,'glass')
      if(!near)continue
      B(x,y,-.3,.092,2.861,.115,iron,'metal')
      if(i>0&&tint>.6){
        const drop=.341+(.995-tint)*2.541
        B(x+(j%2?.971:-.971),y+1.337-drop*.5,-.245,1.833,drop,.029,0xb0a588,'cloth')
      }
    }
    B(0,y+.712,-.31,67.177,.09,.071,iron,'metal')
    B(0,y-1.31,-.381,67.46,.11,.315,cream,'stone')
  }
  B(0,3.391,-1.711,22.136,.214,3.33,0x736e69,'metal')
  B(0,3.782,-3.328,10.2,.78,.183,plum,'metal')
  L(0,3.768,-3.443,8.73,.691,'L I B R A R Y',plum,white)
  B(8.348,3.742,-3.331,5.407,.689,.17,0x6c2f35,'metal')
  L(8.352,3.738,-3.442,4.812,.534,'Library Coffee Bar',0x6c2f35,white)
  B(0,-.053,-5.674,81.611,.114,11.473,0xb7aa9c,'paving')
  if(!near)return
  for(let s of sides){
    for(let j=0;j<4;j++){
      B((5.932+j*1.421)*s,1.715,-.391,1.373,2.772,.241,0x6c6c5b,'display')
      B((5.191+j*1.421)*s,1.712,-.55,.129,3.184,.181,ink,'metal')
    }
    B(8.422*s,.301,-.531,6.635,.637,.243,iron,'metal')
    B(10.512*s,1.728,-2.86,.214,3.423,.195,cream,'metal')
    for(let j=0;j<4;j++)B(s*(1.373+j*2.663),3.268,-2.615,1.484,.059,.18,warm,'lamp')
    B(13.27*s,1.27,-1.567,1.196,2.53,.232,ink,'metal')
    L(13.27*s,1.918,-1.711,1.102,.437,'24 / 7',ink,cream)
    L(13.27*s,1.412,-1.711,1.081,.202,'CARD ACCESS',ink,cream)
    for(let i=0;i<3;i++)B(13.27*s,.652+i*.071,-1.702,1.123,.033,.049,0xd6b73d,'lamp')
  }
})

// The 25.5 m span has local +Z facing the Library. Each pier and its
// collision shape share this road frame. The path stays at ground level.
const [bx,bz,turn]=atlas.central?.bridge||[-1104,-4488.75,0]
const bridge={x:bx,z:bz,yaw:turn}
const spans=atlas.central?.bridge?[-7.62,7.62]:[-6,7.62]
// In the revised plan a double-decker can pass beneath. Lift the slab
// with its rails and landings, lengthen just the two pairs of supports.
const lift=atlas.central?.bridge?1.25:0
add(bx,bz,turn,16,near=>{
  for(let s of sides)for(let z of spans){
    B(s*1.928,1.838+lift/2,z,.571,3.681+lift,.591,concrete,'stone')
    B(s*1.928,.263,z,.777,.538,.772,iron,'metal')
  }
  T(0,lift,0)
  B(0,3.842,0,5.156,.501,25.646,concrete,'stone')
  B(0,4.047,0,4.913,.09,25.477,0xb0a599,'paving')
  for(let s of sides){
    B(s*2.53,5.193,0,.097,.092,25.612,cream,'metal')
    B(s*2.53,4.206,0,.087,.116,25.56,cream,'metal')
    B(s*2.53,4.681,0,25.531,.971,.06,alloy,'rail',PI/2)
    B(s*2.53,3.768,0,.096,.257,25.56,ink,'metal')
    for(let j=-6;j<=6;j++){
      B(s*2.53,4.653,j*1.956,.125,1.1,.134,cream,'metal')
    }
    if(near){
      // The old trough for services runs under the outside of the deck.
      B(s*2.316,3.526,0,.129,.16,25.39,iron,'metal')
      for(let i=-4;i<=4;i++)B(s*2.316,3.517,i*2.644,.196,.184,.074,alloy,'metal')
      T(s*2.615,4.682,1.751,s*PI/2)
      B(0,0,0,1.151,.709,.054,white,'metal')
      L(0,-.186,-.049,1.093,.181,'NO SMOKING',white,0xbd383a)
      C(0,.089,-.049,.321,.047,.321,0xc1272d,'plain',0,PI/2)
      C(0,.089,-.078,.228,.039,.228,white,'plain',0,PI/2)
      B(0,.089,-.115,.278,.04,.03,0xc1272d,'plain',0,0,.759)
      P()
    }
  }
  for(let z of spans)B(0,3.477,z,4.751,.321,.783,concrete,'stone')
  for(let z of [-9,-3,3,9])B(0,3.539,z,2.268,.081,.21,warm,'lamp')
  T(0,4.099,12.332,0)
  B(0,1.573,0,5.16,3.336,.66,iron,'metal')
  doubleDoors(0,-.43,4.683)
  L(0,3.18,-.429,4.814,.51,'LIBRARY',plum,cream)
  P()
  if(atlas.central?.bridge){
    T(0,4.099,-12.332,PI)
    B(0,1.568,.078,6.418,3.916,.967,ink,'metal')
    doubleDoors(0,-.51,4.718)
    for(let s of sides){
      B(s*2.759,1.445,-.511,.682,2.832,.075,glass,'glass')
      B(s*2.759,1.362,-.586,.736,.072,.119,alloy,'metal')
    }
    B(0,3.248,-.471,5.168,.562,.231,plum)
    L(0,3.248,-.6,4.862,.476,'SCIENCE CONCOURSE',plum,cream)
    P()
  }
  P()
})

// Solid bases, registered once. Keep these separate from visual LOD
// callbacks, which can execute more than once as the renderer streams.
for(let x of atlas.piazzaBenches)for(let z of [-4359,-4341])world.furniture('bench',x,z,3.1,.76)
for(let x of [-32.166,-24.73,-15.33,-8.252])world.furniture('column',-1054+x,-4333.03,.15,.167)
world.furniture('hoarding',-1095.5,-4365,22.5,.19)
function footing(frame,kind,u,v,w,d){
  const {x,z}=rooms.worldPoint(frame,u,v)
  world.furniture(kind,x,z,w,d,frame.yaw)
}
for(let s of sides){
  for(let t of sides)world.furniture('column',-1054+s*14,-4349.5+t*12,.52,.52)
  world.furniture('column',-1068+s*4.34,-4367.317,.2,.2)
  world.furniture('wall',-967+s*18.78,-4363.793,10.86,1.282)
  for(let x of [5.61,11.48])world.furniture('column',-967+s*x,-4363.324,.661,.717)
  for(let z of spans)footing(bridge,'pier',s*1.928,z,.777,.772)
  footing(face,'totem',s*13.27,-1.567,1.196,.232)
  footing(face,'column',s*10.512,-2.86,.214,.195)
}

// The six existing bays share their locations with the passenger queues.
// Wire-edged roofs, etched bands and a map frame facing the pavement.
for(let s of sides)for(let t of atlas.interchangeBays){
  const z=-4350+t,bay=1+(s<0?0:3)+atlas.interchangeBays.indexOf(t)
  world.furniture('shelter',-1135+s*6.98,z,.661,5.945)
  add(-1135+s*6.51,z,-s*PI/2,6,near=>{
    B(0,2.618,0,6.217,.078,1.749,alloy,'metal')
    B(0,2.414,.688,6.141,.305,.089,ink,'metal')
    for(let k of sides){
      B(k*2.962,1.329,.01,.092,2.37,.092,iron,'metal')
      B(k*2.964,2.345,.039,.123,.212,1.387,iron,'metal')
      B(k*1.835,.341,.313,.164,.459,.279,iron,'metal')
      B(k*2.978,1.324,.243,.042,.14,.781,0xa7d0ca,'glass')
      B(k*2.566,1.397,.592,.682,1.193,.136,iron,'metal')
      B(k*2.566,1.402,.514,.601,1.086,.036,white)
      if(near){
        for(let i=0;i<11;i++){
          B(k*2.566,1.046+i*.077,.489,.498-.06*(i%3),.028,.015,i%5?alloy:plum)
        }
        B(k*2.562,1.903,.469,.615,.136,.041,plum)
      }
    }
    if(near){
      L(0,2.409,.755,5.317,.244,'UNIVERSITY   /   UW'+bay,ink,white,PI)
      for(let i=-3;i<=3;i++)B(i,2.683,0,.049,.063,1.741,iron,'metal')
      for(let i=-10;i<=10;i++)B(i*.2,.997,.615,.114,.04,.033,cream,'metal')
      B(-2.789,2.897,.267,.091,.676,.095,iron,'metal')
      B(-2.789,3.279,.267,.076,.612,.891,plum,'metal')
      for(let k of sides)L(-2.789+.051*k,3.286,.267,.824,.486,'UW'+bay,plum,white,k*PI/2)
    }
  })
}

function bike(x,z,colour,angle){
  T(x,.116,z,angle)
  const back=[-.57,.36,0],front=[.57,.36,0],saddle=[-.217,1.031,0],neck=[.409,.944,0],axle=[-.065,.365,0]
  for(let p of [back,front]){
    for(let j=0;j<12;j++){
      const a=j*PI/6
      B(p[0]+.327*cos(a),.363+.327*sin(a),0,.051,.182,.05,ink,'metal',0,0,a)
      if(j<4)B(p[0],.36,0,.627,.012,.014,alloy,'metal',0,0,j*PI/4)
    }
    C(p[0],.36,0,.074,.135,.074,alloy,'metal',0,PI/2)
  }
  for(let [a,b] of [[back,saddle],[saddle,neck],[saddle,axle],[axle,neck],[back,axle],[front,neck]]){
    beam(a,b,.042,.042,colour)
  }
  B(-.211,1.065,0,.253,.069,.147,ink,'metal')
  B(.411,1.073,0,.043,.312,.041,ink,'metal')
  B(.417,1.176,0,.046,.046,.417,iron,'metal')
  P()
}

// A compressed version of the long cycle shelter west of the road.
if(world.furniture('cycle stand',-1146.93,-4349,2.66,19.44)){
  add(-1146.93,-4349,0,13,near=>{
    B(2.083,.002,0,7.386,.209,22.611,0xbdb095,'paving')
    for(let s of sides){
      B(.694*s,2.531,0,1.557,.078,20.021,0x687f84,'darkglass',0,0,-.14*s)
      B(1.419*s,2.405,0,.112,.142,20.031,iron,'metal')
    }
    for(let i=-2;i<=2;i++){
      for(let s of sides)B(1.277*s,1.204,4.906*i,.126,2.422,.134,iron,'metal')
      B(0,2.406,4.906*i,2.933,.111,.147,iron,'metal')
    }
    if(!near)return
    for(let i=-7;i<=7;i++){
      B(.057,.902,1.261*i,1.286,.052,.061,alloy,'metal')
      for(let s of sides)B(.057+.605*s,.487,1.261*i,.059,.871,.066,alloy,'metal')
    }
    for(let i of [-6,-5,-1,1,2,6])bike(-.028,1.261*i+.16,[0x345879,0x9f392a,ink,0x357364][abs(i)%4],i%2?.086:PI-.098)
  })
}

window.piazza={draw}
})()
