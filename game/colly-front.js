// Primrose Hill Street. The old Globe frontage in the local door frame.
// +X goes towards White Street, +Z into the former auditorium.
;(() => {
'use strict'
const normal=window.building
const {box:B,cyl:C,cone:K,ball:E,push:T,pop:P,sign:S}=G
const {PI,hypot,atan2,cos,sin}=Math, H=PI/2, sides=[-1,1]
const white=0xedeae5,cap=0xf9f5ec,stone=0xd6d2ce,lead=0x787b7e,slate=0x46454a,
  dim=0xaba7a5,shadow=0x847f79,black=0x191a20,navy=0x1b2b66,
  pink=0xfc6996,amber=0xffc77c,brass=0xbd8852,brick=0x60453d
const chalk=(x,y,z,w,h,d,c=white)=>B(x,y,z,w,h,d,c,'stone')
function stroke(x,y,x2,y2,z,width,d,c=white,material='stone'){
  B((x+x2)/2,(y+y2)/2,z,hypot(x2-x,y2-y),width,d,c,material,0,0,atan2(y2-y,x2-x))
}
function inscribe(lod){
  if(lod>1)return
  // Freestanding channel letters. Night light catches their faces while
  // the dark returns and bare steel support remain visible from the side.
  const arc=(cx,cy,r,a,b,n)=>Array.from({length:n+1},(_,i)=>[cx+r*cos(a+(b-a)*i/n),cy+r*sin(a+(b-a)*i/n)])
  const glyphs={
    K:[[[.16,0],[.16,1]],[[.59,0],[.18,.52],[.58,1]]],
    A:[[[.04,0],[.31,.998],[.58,0]]],
    S:[[[.53,.82],...arc(.326,.798,.186,.11,PI+.56,5),...arc(.294,.215,.20,.9,-PI+.12,7)]],
    B:[[[.105,0],[.105,1]],[[.10,.964],...arc(.314,.731,.233,H,-H,6),[.097,.498]],
       [[.105,.499],...arc(.319,.27,.233,H,-H,6),[.095,.038]]],
    H:[[[.11,0],[.11,1]],[[.51,0],[.51,1]],[[.09,.49],[.53,.49]]]
  }
  T(0,3.85,-1.075)
  for(let i of [-1,1])B(0,.506+i*.242,.17,4.35,.047,.076,lead,'metal')
  for(let i of [-1,0,1])B(i*2.13,.419,.155,.061,.874,.11,lead,'metal')
  for(let [i,ch] of Array.from('KASBAH').entries())for(let path of glyphs[ch]){
    const x0=2.04-i*.691
    for(let j=1;j<path.length;j++){
      const [u,v]=path[j-1],[a,b]=path[j]
      const dx=a-u,dy=b-v,len=hypot(dx,dy),e=.018/len
      const endpoints=[x0-u+dx*e,.09+.92*v-.92*dy*e,x0-a-dx*e,.09+.92*b+.92*dy*e]
      stroke(...endpoints,.035,.117,.139,navy,'metal')
      stroke(...endpoints,-.039,.083,.015,0xb3d2ff,'lamp')
    }
  }
  P()
}
function boxOffice(lod){
  B(0,1.66,.074,7.82,3.32,.25,black,'metal')
  B(0,3.433,-.553,7.93,.681,1.386,slate,'metal')
  B(0,3.787,-.569,8.054,.079,1.543,black,'metal')
  if(lod>1)return
  B(0,3.447,-1.255,7.86,.536,.041,lead,'metal')
  for(let s of sides){
    B(0,3.447+s*.293,-1.273,7.914,.045,.08,dim,'metal')
    B(s*2.55,1.544,-.064,2.578,2.713,.104,0x70432d,'metal')
    B(s*.601,1.552,-.108,1.16,2.81,.129,0x201a1c,'darkglass')
    B(s*1.222,1.559,-.163,.077,2.992,.105,black,'metal')
    B(s*.177,1.26,-.241,.047,.694,.087,brass,'metal')
    B(s*.59,2.123,-.183,.961,.036,.022,0xae722c,'lamp')
    B(s*3.879,1.56,-.091,.152,3.09,.274,black,'metal')
  }
  for(let x of [-2.83,0,2.83]){
    B(x,3.087,-.981,.34,.072,.21,black,'metal')
    C(x,3.038,-.981,.194,.047,.194,0xffefcc,'lamp')
  }
  if(lod)return
  // A patchwork of brass panels under the marquee. Fixed points per panel
  // keep seams on the same diagonals when the player returns to the street.
  const tones=[0x78573e,0x4d382b,0x936340,0x46332a,0x9e7956,0x846044]
  for(let s of sides){
    const pt=(i,j)=>[s*(1.286+i*.631+(i%4?.134*sin(i*j+s):0)),.211+j*.64+(j%4?.107*cos(2*i+j):0),-.133-(i+j)%2*.025]
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      const p=pt(i,j),q=pt(i+1,j),r=pt(i+1,j+1),t=pt(i,j+1)
      G.tri(p,q,r,tones[(i+3*j)%6],'metal')
      G.tri(r,t,p,tones[(i*3+j+2)%6],'metal')
    }
    B(s*2.505,2.895,-.183,2.422,.046,.047,amber,'lamp')
    B(s*.575,.311,-.191,1.082,.311,.036,slate,'metal')
  }
  for(let i=0;i<41;i++){
    const x=(i-20)*.19
    B(x,3.457,-1.287,.024,.528,.017,i%3?slate:dim,'metal')
  }
  for(let y of [3.336,3.525])B(0,y,-1.292,7.851,.015,.019,dim,'metal')
}
function niche(s,lod){
  T(6.394*s,0,0)
  // Blind openings of the old cinema with shallow segmental hoods.
  chalk(0,4.991,-.042,1.406,2.328,.217,shadow)
  chalk(0,4.938,-.154,1.267,2.232,.087,stone)
  for(let k of sides)chalk(k*.731,4.972,-.143,.122,2.374,.255)
  chalk(0,6.163,-.171,1.62,.105,.373)
  if(!lod){
    for(let i=0;i<10;i++){
      const a0=.611+i*.192,a1=a0+.204
      stroke(.983*cos(a0),5.677+.983*sin(a0),.983*cos(a1),5.677+.983*sin(a1),-.205,.113,.297,cap)
    }
    for(let i of sides)chalk(.213*i,5.921,-.208,.243,.139,.041,lead)
    for(let y of [5.881,5.932])B(0,y,-.248,.68,.026,.031,slate)
    B(0,6.206,-.513,.042,.048,.714,black,'metal')
    C(0,5.886,-.826,.033,.718,.033,black,'metal')
    C(0,5.005,-.826,.492,1.129,.492,0x332e30,'metal')
    C(0,5.005,-.826,.418,1.153,.418,0x946640,'lamp')
    for(let i of sides){
      C(0,5.005+i*.565,-.826,.541,.068,.541,black,'metal')
      K(0,5.005+i*.703,-.826,.514,.236,.514,black,'metal',0,i<0?PI:0)
      E(0,5.005+i*.883,-.826,.11,.178,.11,black,'metal')
    }
    for(let j=-1;j<2;j++)B(j*.142,5.005,-1.081,.023,.872,.032,amber,'lamp')
  }
  P()
}
function pilaster(x,high,lod){
  const top=high?10.47:8.628
  chalk(x,5.872,-.087,1.621,4.191,.368,stone)
  chalk(x,(top+7.86)/2,-.091,1.634,top-7.86,.319,stone)
  chalk(x,top,-.151,1.774,.158,.517,cap)
  if(lod)return
  for(let i=0;i<10;i++)chalk(x,3.973+i*.323,-.266,1.602,.299,.119,i<2?0xf0d7d4:white)
  const n=high?8:2
  for(let i=0;i<n;i++)chalk(x,7.927+i*.325,-.243,1.617,.307,.118,i<2?0xf1dada:white)
  chalk(x,7.106,-.201,1.696,.182,.52)
  chalk(x,7.736,-.229,1.73,.11,.625,cap)
  chalk(x,7.39,-.22,1.734,.093,.552)
  B(x,3.807,-.549,1.591,.047,.057,pink,'lamp')
  B(x,7.821,-.559,1.571,.047,.064,0xe66a8c,'lamp')
  for(let i=-5;i<6;i++){
    B(x+i*.14,3.831,-.577,.063,.037,.021,0xffb4bb,'lamp')
    B(x+i*.14,7.839,-.588,.063,.037,.021,0xffb4bb,'lamp')
  }
}
function frontage(lod){
  chalk(0,3.856,.876,18.94,7.712,1.745)
  chalk(0,8.992,.772,10.489,2.949,1.489)
  chalk(0,8.04,.792,18.847,1.149,1.383)
  chalk(0,10.503,-.039,2.011,1.443,.272)
  chalk(0,11.237,-.041,2.16,.112,.361,cap)
  chalk(0,9.612,-.068,.384,.813,.15)
  chalk(0,10.456,-.039,10.66,.155,.403,cap)
  chalk(0,7.592,-.105,19.367,.333,.633,cap)
  C(0,8.669,-.036,1.073,.289,1.073,stone,'stone',0,H)
  C(0,8.669,-.179,.868,.096,.868,black,'darkglass',0,H)
  boxOffice(lod)
  if(lod>1)return
  inscribe(lod)
  for(let [y,h,d,c] of [[.2,.4,.48,slate],[3.095,.164,.325,cap],[3.72,.151,.907,white],[7.08,.257,.594,white],
                         [7.269,.103,.64,stone],[7.408,.067,.816,white],[7.769,.064,.942,white]]){
    if(y<3.2)for(let s of sides)chalk(s*6.709,y,-.092,5.581,h,d,c)
    else chalk(0,y,-.082,19.082,h,d,c)
  }
  if(!lod)for(let i=-46;i<=46;i++)chalk(i*.203,7.512,-.413,.126,.122,.23,white)
  for(let s of sides){
    const u=2.851*s
    pilaster(4.439*s,true,lod)
    pilaster(8.671*s,false,lod)
    niche(s,lod)
    C(u,5.413,-.158,.369,3.281,.369,white,'stone')
    for(let k of sides){
      C(u,5.414+k*1.459,-.155,.534,.129,.534,stone,'stone')
      chalk(u,5.414+k*1.575,-.152,.609,.143,.612,cap)
    }
    stroke(0,6.622,2.232*s,5.866,-.218,.164,.408)
    chalk(1.428*s,5.498,-.138,1.145,.135,.301)
    chalk(1.428*s,5.729,-.089,1.236,.363,.184,stone)
    if(lod)continue
    stroke(0,6.691,2.304*s,5.908,-.244,.062,.567,cap)
    for(let i=-2;i<=2;i++){
      E(u+.093*i,6.845,-.434,.081,.228,.103,white,'stone')
      E(u+.119*i,6.924,-.483,.107,.115,.097,stone,'stone')
    }
    for(let i=0;i<8;i++)chalk(s*6.716,.521+i*.337,-.119,5.495,.301,.376,white)
    for(let i=-1;i<=1;i++){
      const x=s*6.752+i*1.032
      chalk(x,2.144,-.288,.909,1.349,.224,stone)
      chalk(x,2.144,-.392,.772,1.203,.109)
    }
    for(let y of [1.456,2.834])chalk(s*6.752,y,-.373,3.099,.097,.199,cap)
    B(4.14*s,3.23,-.374,.197,.271,.131,0xd79652)
    B(4.14*s,3.202,-.446,.112,.031,.043,slate)
  }
  for(let y of [4.61,5.023,5.434])chalk(0,y,-.088,1.534,.394,.206)
  C(0,8.669,-.236,.648,.031,.648,0x191819,'metal',0,H)
  if(!lod){
    B(-7.784,1.726,-.461,.475,.239,.029,black)
    S(-7.784,1.725,-.48,.423,.164,'1913',black,stone)
    for(let k=-2;k<=2;k++)B(k*.101,8.669,-.272,.023,.568,.056,slate,'metal')
  }
}
function queue(lod){
  // Collision and people use the same art frame in primrose.js.
  const x=6.75
  for(let i=-2;i<=2;i++){
    const u=x+i*2.2
    C(u,.686,-3.32,.052,1.126,.052,black,'metal')
    if(!lod)B(u,.172,-3.32,.061,.049,.447,lead,'metal')
  }
  for(let y of [.27,1.208])B(x,y,-3.32,8.801,.047,.043,black,'metal')
  for(let i=0;i<4;i++){
    const u=x+(i-1.5)*2.2
    B(u,.756,-3.32,2.124,.79,.029,black,'cloth')
    S(u,.782,-3.346,1.672,.616,'K A S B A H',black,white)
    if(!lod)for(let s of sides)B(u+s*1.018,.755,-3.353,.014,.755,.009,dim)
  }
}
window.building=(b,lod)=>{
  if(b.type!=='kasbah')return normal(b,lod)
  T(b.x,0,b.z,b.yaw)
  T(0,0,-b.d/2)
  B(0,3.42,24.865,b.w,6.84,46.27,brick,'brick')
  B(0,7.12,23.671,21.728,2.431,42.387,slate,'metal')
  G.roof(0,9.053,23.68,42.601,1.561,21.937,slate,'slate',H)
  for(let s of sides){
    chalk(12.748*s,2.522,.924,6.496,5.044,1.679,stone)
    B(12.748*s,5.06,.924,6.523,.153,1.872,lead,'metal')
    if(lod<2){
      B(13.332*s,1.532,.044,2.419,3.065,.189,slate,'metal')
      B(13.332*s,3.226,-.116,2.706,.284,.427,black,'metal')
      if(!lod){
        for(let i=0;i<18;i++)B(13.332*s,.32+.15*i,-.064,2.381,.02,.062,lead,'metal')
        B(s*10.374,2.555,-.026,.138,5.11,.129,lead,'metal')
        for(let j of [1.4,3.7])B(s*10.374,j,-.069,.212,.044,.22,slate,'metal')
      }
    }
  }
  frontage(lod)
  if(lod<2)queue(lod)
  B(0,.003,-1.927,b.w,.227,4.037,0x9a938f,'paving')
  P();P()
}
})()
