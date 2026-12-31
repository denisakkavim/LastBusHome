/* Library Road, the science precinct and Gibbet Hill. The exhibition
   pieces here are fictitious student work. See FACULTIES.md. */
(() => {
'use strict'
const {PI,sin,cos,sqrt,atan2,abs,min,max}=Math,H=PI/2,side=[-1,1]
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L}=G
const ink=0x192730,navy=0x182c47,teal=0x146d72,plum=0x553165,al=0x848f96,ash=0xd8c099,wood=0xb78352,
      ivory=0xece8d7,paper=0xfff7e1,sky=0xa3c8d5,amber=0xe8a134,rust=0xae4734,ice=0xcfe8ff,lime=0x97b543
function student(x,z,n,r=PI,y=.13){
  cast.person({x,z,seed:n,phase:n/11,y,yaw:r,speed:0,rest:1,social:true},0)
}
function beam(x,y,z,X,Y,Z,r,c){
  let l=Math.hypot(X-x,Z-z)
  C((x+X)/2,(y+Y)/2,(z+Z)/2,r,Math.hypot(l,Y-y),r,c,'metal',atan2(x-X,Z-z),atan2(l,Y-y))
}
function seat(x,z,r,c){
  T(x,0,z,r)
  B(0,.61,0,.512,.085,.481,c,'cloth')
  B(0,.836,.208,.51,.426,.076,c,'cloth',0,.13)
  for(let k of side)for(let j of side)B(.196*k,.363,.185*j,.036,.46,.036,ink,'metal')
  P()
}
function table(x,z,w,d,c=ash){
  B(x,.872,z,w,.079,d,c,'wood')
  for(let k of side)for(let j of side)B(x+(w/2-.103)*k,.494,z+(d/2-.087)*j,.062,.721,.062,al,'metal')
}
function notices(x,z,r,c){
  T(x,0,z,r);B(0,1.74,0,3.82,1.53,.073,ink);B(0,1.74,-.046,3.74,1.45,.04,c,'cloth')
  for(let i=0;i<8;i++){
    T(-1.534+.432*i,1.803+sin(i*9)*.21,-.083,0,0,.12*cos(i*23))
    B(0,0,0,.372,.579,.017,[0xfec165,0xc3ddd1,0xde6c76,ivory,sky][i%5])
    B(0,.191,-.014,.314,.095,.014,ink)
    for(let j=0;j<7;j++)B(0,.073-j*.04,-.014,.279-(j%3)*.044,.011,.012,ink)
    E(0,.26,-.02,.037,.037,.035,rust)
    P()
  }
  P()
}
function shell(w,d,h,c,name,mode){
  const wing=w/2,lecture=mode==='lecture',lab=mode==='lab',tall=h>8
  B(0,.012,d/2,w,.21,d,lecture?0x465364:lab?0x76888c:0xc6b9a4,lab?'metal':'stone')
  B(0,h,d/2,w,.22,d,tall?ink:ivory)
  for(let s of side){
    B(s*wing,h/2,d/2,.18,h,d,lecture?wood:ivory,lecture?'wood':'stone')
    B(0,h/2,(s+1)*d/2,w,h,.18,ivory,'stone')
    B(s*(wing-.11),.249,d/2,.136,.28,d,ink)
    if(tall){
      B(3.1*s,h-.168,d/2,5.88,.112,d-.28,sky,'lit')
      for(let z=1;z<d;z+=1.63)B(3.1*s,h-.287,z,6.1,.18,.11,al,'metal')
    }
    for(let z=2.24;z<d-.5;z+=3.3){
      B(wing*.38*s,h-.23,z,2.94,.17,.355,al,'metal')
      B(wing*.38*s,h-.328,z,2.88,.025,.26,ice,'lit')
      if(!lecture)for(let y=1.95;y<h-1;y+=3.47){
        B((wing-.113)*s,y,z,.088,2.65,3.16,ink)
        B((wing-.184)*s,y,z,.065,2.53,3.043,0x618494,'darkglass')
        for(let l of [-.76,0,.76])B((wing-.27)*s,y,z+l,.09,2.6,.047,al)
        B((wing-.25)*s,y+.76,z,.12,.06,3.09,al)
        B((wing-.25)*s,y-1.34,z,.35,.09,3.19,ash,'wood')
      }
    }
    B(s*.65,1.54,.22,1.28,2.88,.11,ink,'metal')
    B(s*.65,1.67,.294,1.15,2.35,.069,0x557386,'darkglass')
    B(s*.65,1.32,.34,1.16,.085,.04,ivory)
    B(s*.142,1.32,.382,.046,.68,.052,al,'metal')
    for(let j=0;j<3;j++)B(s*(wing-1-j*1.2),1.8,.147,1.1,3.12,.078,0x698ca1,'glass')
    B(s*(wing-1.5),2.88,d-.143,1.72,4.82,.081,c)
  }
  L(0,3.208,.31,2.5,.39,'EXIT    ↑',0x137453,paper,PI)
  L(0,h>8?4.46:3.53,d-.22,min(12,2.5+name.length*.32),.79,name,c,paper)
  notices(-wing+3.1,.187,PI,c)
}
function monitor(x,z,i,code=true){
  B(x,.939,z,.275,.047,.214,ink)
  B(x,1.12,z,.072,.32,.081,ink)
  B(x,1.326,z,.663,.41,.071,ink)
  B(x,1.33,z-.038,.627,.358,.009,code?0x112939:0x245990,'lit')
  for(let j=0;j<12;j++){
    let u=i+j*19
    B(x-.169+sin(u)*.043,1.476-j*.024,z-.048,.16+.127*cos(u*37),.008,.004,[0xd08f8c,0x87b57a,0x6ba9cf][j%3],'lit')
  }
  B(x,.941,z-.395,.413,.043,.134,ink)
  for(let k=-1;k<=1;k++)B(x,.965,z-.395+k*.035,.39,.005,.023,al,'metal')
  E(x+.329,.948,z-.38,.065,.045,.12,ink)
}
function books(x,z,r){
  T(x,0,z,r);B(0,1.322,0,3.88,2.4,.35,0x673e2f,'wood')
  const rand=G.rand(48+Math.floor(x*103))
  for(let j=0;j<5;j++){
    B(0,.16+j*.46,-.11,3.86,.053,.44,ash,'wood')
    for(let k=0;k<36;k++){
      let h=.247+rand()*.165
      B(-1.836+.104*k,.19+j*.46+h/2,-.22,.094,h,.205,[0x653445,plum,0xe4b671,teal,navy,ivory,rust][Math.floor(rand()*7)],'cloth')
    }
  }
  P()
}
function boards(x,z,r,c,label){
  T(x,0,z,r)
  B(0,1.86,0,4.32,2.28,.093,al,'metal');B(0,1.86,-.064,4.21,2.17,.048,c)
  L(0,2.62,-.099,3.73,.405,label,c,paper)
  B(0,.766,-.14,4.37,.041,.18,al)
  for(let i=-19;i<=19;i++){
    let x=i*.091
    B(x,1.76+.46*sin(3*x),-.1,.112,.033,.009,ivory,'plain',0,0,.94*cos(3*x))
    B(x,.81+Math.exp(-x*x*2)*.443,-.098,.079,Math.exp(-x*x*2)*.82,.009,amber)
  }
  P()
}
// The campus sound walk is a set of short, optional interactive exhibits.
const exhibits=[]
function faculty(plot,name,aliases,kind,w,d,h,c,note,opts={}){
  const b=atlas.buildings.find(q=>q.name===plot)
  if(!b)throw Error('Missing faculty '+plot)
  const front=rooms.worldPoint(b,opts.offset||0,-b.d/2-(opts.setback||1.21))
  const lights=[],blocks=[],spots=[],animated=[]
  const lab=['imc','physics','engine'].includes(kind),lecture=['oculus','ramphal'].includes(kind)
  const add=(x,z,w,d,r=0)=>blocks.push([x,z,w,d,r])
  const model=(rng)=>{
    const wide=w/2,tag=name.toUpperCase()
    shell(w,d,h,c,tag,lecture?'lecture':lab?'lab':'')
    if(['stats','maths'].includes(kind)){
      const stats=kind==='stats'
      for(let s of side){
        for(let j=0;j<3;j++){
          const y=3.68+j*3.57
          B(s*(wide-1.73),y,d/2,3.37,.314,d,stats?ash:ivory,'wood')
          B(s*(wide-3.28),y+.67,d/2,.056,1.17,d,stats?0x608386:0x7e96a2,'darkglass')
          B(s*(wide-3.28),y+1.28,d/2,.121,.08,d,c,'metal')
          for(let z=1;z<d;z+=1.4)B(s*(wide-3.28),y+.66,z,.066,1.23,.071,al)
          const bz=j===0?d-6:j===1?7:d-3
          B(0,y,bz,w-6.5,.286,1.9,wood,'wood')
          B(0,y+.74,bz+s*.903,w-6.5,1.211,.085,0x64919c,'darkglass')
          B(0,y+1.342,bz+s*.903,w-6.5,.066,.122,stats?ash:c)
        }
        for(let z=2.75;z<d-1;z+=4.5)C(s*(wide-3.52),h/2,z,.28,h,.28,stats?wood:ivory,stats?'wood':'stone')
        for(let z of [6,12,17]){
          table(s*4,z,3,1.23);for(let j of [-1,0,1])seat(4*s+j,z-.92,PI,c)
          if(stats){monitor(s*4,z+.26,z);monitor(s*4+1,z+.26,z+4)}
          else{B(s*4,.924,z,.48,.027,.329,ivory);C(s*4+.579,.991,z,.117,.137,.117,rust)}
        }
        boards(3.13*s,d-.25,0,0x244441,stats?(s>0?'MB0.14     COMMON ROOM':'MB0.10     COMPUTER ROOM'):(s>0?'ANALYSIS   I':'B0.01     MATHEMATICS'))
      }
      if(stats){
        for(let x=-8;x<8;x++)for(let z=0;z<d;z++){
          const light=((x+z*3)%6+6)%6<2
          B(x+.5,.12,z+.5,.992,.009,.992,light?0xe4d9c5:0xb7ad9b,'stone')
        }
        for(let j=0;j<35;j++){
          const height=.21+2.68*Math.exp(-(((j-17)/7)**2))
          C(-1.77+j*.105,.73+height/2,11,.065,height,.065,j%3?teal:amber,'metal')
        }
        B(0,.445,11,4.2,.59,.89,ivory)
        L(0,.49,10.53,3.92,.44,'A TERM OF LATE BUSES',teal,ivory)
      }else{
        for(let j=0;j<28;j++){
          const t=j*.25;beam(-4.16+1.55*cos(t),9+.9*sin(2*t),7+sin(t),-4.16+1.55*cos(t+.25),9+.9*sin(2*t+.5),7+sin(t+.25),.11,amber)
        }
        books(-wide+1,10,H);books(wide-1,10,-H)
        L(0,3.12,d-.22,6.2,.66,'←   COMPUTER SCIENCE      /      MSB   →',ink,ivory)
      }
      student(2,5,31,1.43);student(2.19,5.69,71,1.42);student(-2.3,13.22,293,-1.63)
    }else if(lecture){
      const radius=wide-1
      for(let i=0;i<10;i++){
        const z=1.8+i*2.44
        for(let j=0;j<16;j++){
          const x=-wide+j*w/16,X=x+w/16,arch=x=>h-.55-3.18*(x/wide)**2
          beam(x,arch(x),z,X,arch(X),z,.324,wood)
          if(!i)B((x+X)/2,arch((x+X)/2)+.116,d/2,w/16+.03,.135,d,ash,'wood',0,0,-.53*x/wide)
        }
        for(let s of side)B(s*wide*.55,h-2.06,z,2.48,.062,.28,paper,'lit')
      }
      for(let j=0;j<11;j++){
        const z=4+j*1.26,level=(10-j)*.222
        B(0,.123+level/2,z,w-.32,level+.04,1.27,0x414756,'cloth')
        for(let s of side){
          B(s*1.12,level+.154,z,.084,.034,.419,amber,'lit')
          B(s*(radius/2+.62),level+.876,z+.32,radius-1.42,.058,.28,ash,'wood')
          for(let k=0;k<10;k++){
            let x=s*(1.51+k*.694);T(x,level,z,PI)
            B(0,.558,0,.61,.113,.48,c,'cloth');B(0,.796,.21,.623,.684,.13,c,'cloth',0,.11)
            B(0,.336,0,.129,.419,.156,ink);P()
            if(rng()<.13){
              C(x,level+.979,z,.443,.5,.31,rng()<.4?teal:0x31333a,'cloth')
              E(x,level+1.377,z,.23,.291,.231,0x714531)
              E(x,level+1.44,z-.032,.244,.24,.225,ink)
            }
          }
        }
      }
      for(let j=0;j<11;j++)B(0,.133+j*.101,1+j*.24,2.34,.034+j*.202,.249,0x484a56)
      B(0,3.715,d-.22,12.2,4.825,.12,ink);B(0,3.72,d-.32,11.94,4.56,.1,ice,'lit')
      L(0,4.63,d-.392,10.7,1.29,kind==='oculus'?'WHO OWNS THE CITY?':'UNDERSTANDING TIME',ice,plum)
      L(0,3.09,d-.391,7.23,.61,'WEEK 4     /     OPEN LECTURE',ice,ink)
      B(-4.32,.69,d-3.45,1.46,1.2,.927,navy);L(-4.32,.98,d-3.93,1.2,.33,'WARWICK',navy,paper)
      student(-3.36,d-3.89,92,0)
    }else if(lab){
      for(let y of [4.5,h-.7]){
        for(let s of side){
          B(s*(wide-1.28),y,d/2,2.42,.308,d,al,'metal')
          B(s*(wide-2.42),y+.9,d/2,.105,.104,d,amber,'metal')
          for(let z=1;z<d;z+=1.53)B(s*(wide-2.42),y+.52,z,.056,1,.065,amber)
        }
      }
      for(let s of side){
        B(s*2,.142,d/2,.095,.017,d,amber)
        for(let z=3;z<d;z+=4.3){
          B(s*(wide-.61),h/2,z,.29,h,.33,al,'metal')
          beam(0,h-.25,z,s*(wide-.59),h-1.95,z,.171,al)
        }
        for(let z of [5.1,10.7,16.3]){
          table(5.2*s,z,4.84,1.4,ink);monitor(3.74*s,z+.18,z)
          for(let j=0;j<3;j++){
            B(6*s,.977+j*.221,z,1.27,.209,.68,ivory)
            B(5.796*s,.977+j*.221,z-.354,.602,.112,.052,teal,'lit')
            for(let k of side)C(6.38*s+k*.115,.977+j*.221,z-.36,.089,.071,.089,ink,'metal',0,H)
          }
        }
      }
      if(kind==='physics'){
        boards(0,d-.26,0,0x223b36,'PLT    P3.35   /   LEVEL 3')
        B(0,3.22,9.9,3.32,.167,.22,al)
        for(let s of side)B(s*1.63,1.7,9.9,.134,3.1,.186,al)
        L(0,3.56,9.9,3.71,.458,'PENDULUM WAVE',ink,ivory)
      }else{
        T(0,.17,11,PI);cast.car({x:0,z:0,yaw:0,type:kind==='engine'?'pixo':'estate',seed:725,speed:0},0);P()
        for(let s of side){
          C(2.8*s,.291,11,.93,.293,.93,ink)
          C(2.8*s,.717,11,.494,.74,.494,amber)
          B(4.36*s,h-1.12,11,1.27,1.48,1.28,amber)
        }
        B(0,h-1.44,11,w-1,.55,.69,amber)
        L(0,3.209,d-.21,7.37,.639,'ENGINEERING HALL     /     03',ink,ivory)
      }
      student(-2.67,6.36,267,-1);student(3,13.85,275,1)
    }else{
      const pc=kind==='cs'||kind==='digital',literary=kind==='human',shop=kind==='grocery'
      for(let s of side){
        if(literary||shop)for(let j of [5,10,15])books((wide-.54)*s,j,-s*H)
        for(let j=0;j<4;j++){
          let z=4.52+j*3.44,x=s*4.16
          if(shop){
            T(x,0,z,0);books(0,0,0);P();continue
          }
          table(x,z,4.48,1.14,pc?0xb6b8bb:wood)
          for(let k=-1;k<=1;k++){
            const u=x+1.41*k
            seat(u,z-1,PI,c)
            if(pc)monitor(u,z+.26,j*7+k)
            else{
              B(u,.928,z,.5,.031,.322,ivory,'plain',rng()-.5)
              C(u+.47,1.02,z,.13,.216,.13,k?ink:rust)
              for(let j=0;j<3;j++)B(u-.13,.953,z+.09*j,.19,.009,.019,navy)
            }
          }
          if(j%2===1){
            C(x,.903,z-1,.47,.572,.32,j===1?teal:ink,'cloth')
            E(x,1.356,z-.97,.239,.299,.243,0xbd7652)
            E(x,1.407,z-1,.262,.265,.25,ink)
          }
        }
        notices(s*4.86,d-.219,0,c)
      }
      if(kind==='press'||kind==='mugs'||kind==='imaging'){
        // The east-WMG corridor has one tabletop stop in each room.
        table(0,11.32,3.22,1.38,kind==='press'?al:ash)
        const title=kind==='press'?'STEEL    /    PRESSINGS':kind==='mugs'?'MEC    /    NEW ARRIVALS':'IINM    /    IMAGES'
        B(0,.686,10.613,2.813,.316,.086,c)
        L(0,.684,10.567,2.604,.221,title,c,ivory)
        if(kind==='press'){
          for(const s of side){
            T(s*.772,.957,11.292,0)
            B(0,.001,0,1.198,.062,.746,0x962d28,'metal')
            for(const j of side){
              B(j*.491,.124,0,.131,.345,.687,0xa52221,'metal',0,0,.19*j)
              for(let i=0;i<4;i++)C(.119*i,.067,.252*j,.052,.022,.052,al,'metal')
            }
            for(let j=-2;j<=2;j++)B(j*.133,.048,0,.041,.085,.781,0xac2c23,'metal')
            P()
          }
        }else if(kind==='mugs'){
          B(.74,1.112,11.41,1.058,.395,.693,0xb1894d,'wood')
          B(.74,1.316,11.41,1.056,.023,.122,0xe3bd82)
          for(let j=0;j<12;j++){
            const x=.25*j%1-1.225,z=10.974+.31*Math.floor(j/4)
            C(x,1.039,z,.168,.244,.168,j%2?ivory:teal,'stone')
            C(x,1.163,z,.138,.008,.138,ink)
            C(x+.113,1.049,z,.043,.134,.043,al,'metal')
            for(const s of side)B(x+.074,1.051+s*.065,z,.11,.022,.024,al)
          }
          B(.042,.936,11.032,.513,.027,.424,ivory)
          for(let i=0;i<12;i++)B(.042,.951,10.87+i*.029,.409,.009,.011,navy)
        }else for(const s of side){
          B(s*.72,1.492,11.377,1.266,1.14,.062,ink)
          B(s*.72,1.492,11.334,1.181,1.057,.062,al,'metal')
          for(let j=0;j<13;j++)for(let k=0;k<10;k++){
            const c=[0x899385,0xb8ada1,0xe7e2d0,0xc6c4ba,0x637677][Math.floor((1+sin((k+3*j)*s*.393)) *2.495)]
            B(s*.72+.089*(j-6),1.024+.103*k,11.297,.091,.106,.014,c)
          }
          B(s*.72+.37,1.054,11.28,.328,.018,.017,ink)
        }
        boards(0,d-.25,0,0x29473e,opts.board)
      }else if(kind==='prototype'){
        // Student demonstrator and parts bench, a fictional exhibit for
        // the sound walk. The model and print head run in room space.
        table(0,11.3,2.84,1.42,ash)
        B(0,1,11.3,1.29,.177,1.09,ink,'metal')
        B(0,1.108,11.3,.97,.036,.78,al,'metal')
        for(const s of side)for(const k of side)B(s*.596,1.551,11.3+k*.461,.058,.992,.074,al,'metal')
        B(0,2.049,11.3,1.282,.103,1.054,ink,'metal')
        B(0,1.973,10.874,.89,.054,.038,ice,'lit')
        B(0,.699,10.584,2.295,.337,.065,navy)
        L(0,.699,10.545,2.17,.216,'WMG    /    PROTOTYPE   06',navy,ivory)
        for(const s of side){
          B(.233*s,1.179,11.27,.083,.121,.372,0xbc3932)
          B(.233*s,1.246,11.37,.083,.118,.15,0xbc3932)
        }
        B(0,1.159,11.27,.439,.069,.317,0xb13027)
        for(let k=0;k<5;k++)C(1.052,.946+k*.087,11.36,.47,.077,.47,k%2?ink:teal)
        monitor(-1.02,11.41,3,false)
        boards(0,d-.25,0,0x29473e,opts.board)
      }else if(kind==='cs'||kind==='digital'){
        B(0,1.48,d-1.1,3.82,2.78,1.38,ink,'metal')
        for(let j=0;j<14;j++){
          B(0,.347+j*.175,d-1.812,3.54,.118,.087,0x364557,'metal')
          for(let k=-5;k<=5;k++)B(k*.286,.347+j*.175,d-1.863,.047,.046,.01,rng()<.84?lime:amber,'lit')
        }
        L(0,3.08,d-1.826,3.78,.456,kind==='cs'?'DCS   /   LINUX LAB':'IDL   /   VISUALISATION',c,ivory)
      }else boards(0,d-.25,0,0x29473e,opts.board||'WEEK 4     •     SEMINAR')
      student(-1.43,6.64,46,-.7);student(1.49,12,883,1.8)
    }
  }
  if(lecture){
    for(let s of side)add(s*(w/4+.61),10.24,w/2-1.22,13.65)
    add(-4.32,d-3.45,1.53,1)
  }else if(kind==='maths'||kind==='stats'){
    for(let s of side){
      for(let z of [6,12,17])add(4*s,z-.3,3.12,2)
      for(let z=2.75;z<d-1;z+=4.5)add(s*(w/2-3.52),z,.29,.29)
    }
    if(kind==='stats')add(0,11,4.2,.89)
  }else if(lab){
    for(let s of side)for(let z of [5.1,10.7,16.3])add(5.2*s,z,4.84,1.4)
    if(kind==='physics'){
      add(0,9.9,3.45,2.3)
      animated.push(t=>{
        for(let j=-7;j<=7;j++){
          const l=1.8+j*.067,r=.52*sin(t*sqrt(9.81/l))
          beam(j*.191,3.19,9.9,j*.191,3.19-l*cos(r),9.9+l*sin(r),.014,ink)
          E(j*.191,3.19-l*cos(r),9.9+l*sin(r),.149,.149,.149,amber,'metal')
        }
      })
    }else{
      add(0,11,2.08,4.74)
      for(let s of side)add(2.8*s,11,.97,.97)
      animated.push(t=>{
        for(let k of side){
          const angle=.61+.32*cos(t*1.07+k),z=11+sin(t*.712+k)*1.27
          const a=2.8*k,b=a-k*sin(angle)*1.37,y=.98+cos(angle)*1.37
          beam(a,.96,11,b,y,11,.283,amber)
          beam(b,y,11,k*.93,1.93,z,.167,amber)
          E(b,y,11,.38,.38,.38,ink,'metal')
          C(.93*k,1.787,z,.103,.345,.131,al,'metal')
          E(.93*k,1.642,z,.089,.058,.083,ice,'lit')
        }
      })
    }
  }else{
    for(let s of side)for(let j=0;j<4;j++)add(4.16*s,4.17+j*3.44,4.54,2)
    if(['press','mugs','imaging'].includes(kind))add(0,11.32,3.22,1.38)
    if(kind==='prototype'){
      add(0,11.3,2.84,1.42)
      animated.push(t=>{
        const x=.234*sin(t*3.6),z=11.32+.13*sin(t*2.3)
        B(0,1.697,z,1.248,.065,.076,al,'metal')
        B(x,1.62,z,.19,.241,.156,ink,'metal')
        C(x,1.436,z,.064,.142,.064,amber,'metal')
        B(x,1.652,z-.088,.067,.063,.026,lime,'lit')
      })
    }
    if(['cs','digital'].includes(kind))add(0,d-1.1,3.88,1.43)
  }
  for(let s of side)for(let z of [3,8,13,d-2])lights.push([s*w/5,3.36,z,lab?.94:1.17])
  const r=lecture?d-4.3:lab?7.58:kind==='stats'?9.24:9.68
  const collect=()=>{
    const S=game,book=S.jobs.campus??=[];
    if(!book.includes(name))book.push(name)
    S.audio?.snippet(lab?'shutter':kind==='grocery'?'mug':'room')
    S.say(book.length+' / '+exhibits.length+'   ·   '+(book.length===exhibits.length?'The whole campus on tape':note[0]),4)
    S.save()
  }
  exhibits.push(name)
  spots.push({x:0,z:r,title:note[0],text:note[1],actions:[['Record for the campus reel',collect],['Keep walking']]})
  if(opts.board)spots.push({x:0,z:d-1.29,title:'On the board',text:opts.board+'<br>Underneath in dry-wipe pen, “If you moved the good chairs could you bring them back?”'})
  const a=rooms.add({name,...front,yaw:b.yaw,w,d,door:2.38,aliases,spots,blocks,lights,
    floor:lecture?(x,z)=>.128+.222*min(10,max(0,min((z-.89)/.24,(16.94-z)/1.26))):()=>.128,
    sound:lab?'hall':kind==='grocery'?'cafe':'quiet',draw:()=>model(G.rand(b.seed)),animate:t=>{for(let f of animated)f(t)}})
  b.academic={spec:a,c}
}
faculty('Zeeman Building','Mathematics',['Zeeman Building','Maths','Mathematics Institute','MS.01','MS.02','MS01','MS02'],'maths',16,21,14.8,0xb4512b,
 ['The squeaky board','Somebody has rubbed out an entire proof except for the words “and hence”. A fine white line crosses the sleeve of every coat on the back row. An arrow in the margin points up the aisle. “Saved you a seat. Fourth row.”'],{setback:2.21})
faculty('Mathematical Sciences','Mathematical Sciences Building',['Statistics','Stats','MSB','New stats'],'stats',16,21,15.4,teal,
 ['A term of late buses','The acrylic rods are a histogram. Delay in minutes, measured at the stop. The final rod is labelled “walked to campus”. The protective plastic is still on the plinth.'])
faculty('Computer Science','Computer Science',['Comp Sci','DCS','Computing','CS'],'cs',16,19,4.57,teal,
 ['Three fans and a space bar','Somebody has left a tiny cardboard sign on the only chair with two arms. “Reserved until I fix this.” Behind it, the terminal has printed “Hello, Wrold” about three thousand times.'])
faculty('IMC','WMG · International Manufacturing Centre',['Warwick Manufacturing Group','IMC'],'imc',18,21,10.71,0x345482,
 ['The cell','Two arms sweep the same arc over a car body. They miss each other by a hand’s breadth. The engineer has drawn a heart round the emergency stop.'])
faculty('International Digital Laboratory','International Digital Laboratory',['WMG','IDL'],'digital',16,19,5.8,0x873549,
 ['After the demo','Someone is trying to use the last of the catering vouchers to prop up a projector. The skyline on the monitor is Coventry, with every traffic light on green.'])
faculty('IIPSI','IIPSI',['Product Innovation','International Institute for Product and Service Innovation','WMG IIPSI'],'prototype',16,19,5.65,0x336270,
 ['A noise from the boot','The print head chatters back and forth. Someone’s measured a broken parcel shelf clip from a Pixo and made a bright red replacement. “Is it yours?” asks the demonstrator. “Because the person who lent it to us has gone home on the bus.”'],{board:'POLYMER TOOLING    /    PROTOTYPES'})
faculty('AMMC','Advanced Materials Manufacturing Centre',['AMMC','Steel research','WMG AMMC'],'press',15.6,18,5.6,0x28477b,
 ['The heavy one','Two small pressings, both painted pillar-box red. You weigh them in your hands. A lad in safety specs asks if you can tell the newer one by feel. You shake them both. Neither rattles. Neither, then, is from your car.'],{board:'SHEET STEEL     /     MATERIAL TRIALS'})
faculty('MEC','Materials Engineering Centre',['MEC','WMG MEC'],'mugs',16,19,6.5,0x16536e,
 ['A new name on the door','The first box through the door contains forty mugs wrapped in newspaper. The lab manager is reading last Tuesday’s crossword aloud, one clue at a time.'],{board:'MATERIALS     /     TERM ONE'})
faculty('IINM','IINM',['International Institute for Nanocomposites Manufacturing','WMG IINM'],'imaging',16,19,6.4,0x265469,
 ['The second postcard','Pinned above the printer are two photographs of exactly the same piece of plastic. In one, it looks like a postage stamp. In the other, the Malvern Hills. A fingernail taps the little scale bar.'],{board:'IINM     /     IMAGING'})
faculty('Physics','Physics',['Science Concourse','PLT','Physical Sciences'],'physics',18,21,9.3,0x205480,
 ['Fifteen pendulums','For a second they all swing together. A moment later each bob appears to be following a different tune. A student holds her breath until they line up again.'])
faculty('Engineering','Engineering',['School of Engineering','Science Concourse'],'engine',18,21,10.7,0xa6482e,
 ['The test mule','It looks alarmingly like your car. Somebody has stuck a printout to the rear screen. “Fault could not be reproduced.”'])
faculty('Sciences','Sciences',['Chemistry','Science Concourse','Materials'],'science',16,19,5.1,0x326f58,
 ['The hour before a practical','A row of safety specs clatters into a plastic box. You take the only pair that doesn’t immediately steam up.'],{board:'LAB ALLOCATIONS'})
faculty('The Oculus','The Oculus',['OC','lecture theatre'],'oculus',19,24,10.62,0x71435f,
 ['A question from the back','“What happens to a city when the students go home?” The lecturer looks up into the timber roof. For a few seconds you can hear the air moving.'])
faculty('Humanities','Humanities',['English','History','H5.06'],'human',17,19,4.79,0x8b3648,
 ['A seminar in the corridor','A blue folder has split its spine. Two people on the floor are arranging photocopies into the right order. They disagree about where the poem starts.'],{board:'ENGLISH   ↑   H5.06'})
faculty('Ramphal','Ramphal',['R0.21','R0.12'],'ramphal',19,24,9.48,0x334f71,
 ['One more question','A hand goes up five minutes after the hour. Forty laptop lids snap shut in reply.'])
faculty('Warwick Business School','Warwick Business School',['WBS'],'business',16,19,5.81,plum,
 ['Feasibility study','The case study is a coffee cart on University Road. The model allows for bad weather but assumes the customers form an orderly queue.'],{board:'MARKETS AND STRATEGY'})
faculty('Social Sciences','Social Sciences',['Law','Economics','PAIS'],'social',16,19,4.68,0x386674,
 ['Office hour','A queue on the landing, three paper cups balanced on the radiator. The tutor keeps coming out to apologise for the queue.'],{board:'OFFICE HOURS   •   TERM ONE'})
faculty('Gibbet Hill','Gibbet Hill',['Life Sciences',...(!atlas.fit?['Medical School']:[]),'Biological Sciences'],'medical',16,19,5.32,0x317261,
 ['The other hill','A muddy pair of trainers sits on a newspaper beside the room. Through the wall comes an impassioned defence of taking the bus just one stop.'],{board:'LIFE SCIENCES     /     MEDICINE'})
if(atlas.buildings.some(b=>b.name==='Medical Teaching Centre')){
  faculty('Medical Teaching Centre','Medical Teaching Centre',['MTC','WMS Reception','Medical School Reception'],'medical',16,19,5.32,0x3b6976,
    ['Before the queue','A page of name stickers sits on the reception desk. Someone has peeled off the last blank one, written “VISITOR” and carefully stuck it to the stapler.'],{board:'OPEN DAY   /   GROUP 3'})
  faculty('Warwick Medical School','Warwick Medical School',['WMS','Medical School'],'medical',16,19,5.32,0x436685,
    ['Three knocks','A row of people in carefully ironed shirts waits outside. Every few minutes a bell rings and everybody moves along exactly one door.'],{board:'MOCK INTERVIEWS   /   14.00'})
}
faculty('University House','University House',['Westwood','Learning Grid'],'grid',16,19,5.88,navy,
 ['The all-nighter','Two people lie under a table discussing whether it counts as tomorrow yet. On the table, six highlighters arranged in order of remaining ink.'],{board:'LEARNING GRID',setback:2.3})
faculty('Senate House','Senate House',['Student services'],'admin',16,19,4.67,plum,
 ['Ticket 87','The display says 86. The last ticket you pulled was 12. It is dawning on you that you are holding two different colours of paper.'],{board:'STUDENT ENQUIRIES'})
faculty(atlas.piazzaPlan.su.name,'Rootes Grocery Store',['Groceries','Post Office','Rootes Grocery'],'grocery',16,19,4.5,0x397351,
 ['A single onion','Two flatmates are buying the same onion by accident. Each insists the other takes it. As they leave, neither has the onion.'],{offset:-11.39})
if(!atlas.cannon)faculty('Cannon Park','Cannon Park Shopping Centre',['Supermarket','Canley'],'grocery',18,20,5.13,0x254d7a,
 ['One good wheel','A shopping trolley outside makes a noise like a chair being dragged along the floor. You hear a student promise to take it back tomorrow.'])
// Automatic wayfinding on the real footprint. Thin Warwicks-purple blades
// make the main entrances legible even when viewed along a path.
const standard=window.building
window.building=(b,lod)=>{
  standard(b,lod)
  if(lod||!b.academic||b===atlas.piazzaPlan.su)return
  const {spec:a,c}=b.academic
  T(a.x,0,a.z,a.yaw)
  B(-2.66,1.13,-.21,.934,2.27,.216,ink,'metal')
  B(-2.66,1.82,-.35,.92,.73,.088,c)
  L(-2.66,1.98,-.408,.83,.201,'WARWICK',c,ivory)
  L(-2.66,1.69,-.41,.86,.227,a.aliases[0].slice(0,17),c,ivory)
  L(-2.66,1.21,-.331,.78,.166,'ENTRANCE  →',ink,ivory)
  B(-2.66,.344,-.332,.84,.049,.03,c,'lit')
  if(b.type==='msb'){
    for(let s of side){
      B(s*.733,1.6,.82,1.464,2.98,.12,ink)
      B(s*.738,1.63,.732,1.33,2.7,.061,0x688192,'darkglass')
      B(s*.164,1.2,.637,.05,.49,.067,ivory,'metal')
    }
    B(0,3.21,.128,5.43,.179,2.38,al)
  }
  P()
}
rooms.academic=exhibits
})()
