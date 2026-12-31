/* Mill Weir • Kenilworth. A through view, from the tiltyard to the great tower.
   Local +z inside the castle is north, local +x is west. All masonry is procedural. */
(()=>{
'use strict';
const {PI,sin,cos,hypot,atan2}=Math,H=PI/2;
const A=window.atlas,base=window.building;
const {push:T,pop:P,box:B,cyl:C,cone:K,ball:E,roof:R,sign:S}=G;
const castle={name:'Kenilworth Castle',x:-1366,z:-2696,w:76,d:84,h:22,yaw:PI,solid:false,type:'fort',seed:1575};
const clock={name:'Kenilworth Clock Tower',x:-883,z:-2532,w:3.3,d:3.3,h:13,yaw:PI,type:'clock',seed:1906};
A.buildings.push(castle,clock);
A.roads.push({name:'The Tiltyard',kind:'path',width:3.4,points:[[-1245,-2612],[-1278,-2595],[-1315,-2588],[-1366,-2592],[-1366,-2635],[-1366,-2651.5]]});
A.pois.push({name:castle.name,area:'Kenilworth',kind:'landmark',x:castle.x,z:-2652.1},
  {name:clock.name,area:'Kenilworth',kind:'landmark',x:clock.x+3,z:clock.z});
const sides=[-1,1],rust=0x8b5546,clay=0xa66853,ochre=0xbf876c,soot=0x654339,cream=0xe0cead,
  iron=0x323331,oak=0x533d2e,slate=0x504c47,leaf=0x536b38;
const stone=(x,y,z,w,h,d,c=rust,r=0)=>B(x,y,z,w,h,d,c,'stone',0,0,r);
const faces=fn=>{for(let i=0;i<4;i++){T(0,0,0,i*H);fn();P()}};
function rod(x,y,u,v,z,w,d,c,m='stone'){
  B((x+u)/2,(y+v)/2,z,w,hypot(u-x,v-y)+.018,d,c,m,0,0,atan2(x-u,v-y))
}
// Abbey End. Four faces and an open crown with a blacksmith's weather vane.
function tower(lod){
  T(clock.x,0,clock.z,PI);
  const c=0xb3a48e,b=0x817a6a,p=0xd5c5a7;
  for(const [y,h,w,col] of [[0,.38,3.75,b],[.38,.24,3.4,c],[.62,1.6,3,b],[2.22,.34,3.17,p],
    [2.56,4.67,2.43,c],[7.23,.28,2.98,b],[7.51,2.87,2.69,c],[10.38,.26,3.14,p]])
    stone(0,y+h/2,0,w,h,w,col);
  if(lod===2){
    K(0,12,0,2.8,3.1,2.8,b,'stone');
    faces(()=>C(0,8.96,-1.37,1.97,.08,1.97,cream,'plain',0,H));P();return
  }
  faces(()=>{
    stone(-1.23,5,-1.23,.4,5.3,.4,p);
    stone(-1.33,9.48,-1.33,.24,4.15,.24,p);
    K(-1.33,12,-1.33,.41,1.2,.41,c,'stone');
    for(let k of sides){
      rod(k*1.33,10.66,k*.96,11.5,-1.31,.21,.25,c);
      rod(k*.96,11.5,0,11.98,-1.31,.21,.25,p);
      if(!lod){
        stone(k*.52,4.64,-1.22,.14,3.86,.17,p);
        rod(k*.52,6.54,0,7.02,-1.24,.13,.17,p);
        stone(k*.52,9.01,-1.37,.12,.12,.05,b)
      }
    }
    // Diagonal bars converge in the centre, leaving daylight under the crown.
    T(-1.32,0,-1.32,PI/4);rod(0,11.1,1.88,12.72,0,.22,.23,p);P();
    C(0,8.96,-1.37,2.14,.18,2.14,iron,'metal',0,H);
    C(0,8.96,-1.47,1.96,.06,1.96,0xf4e4be,'lamp',0,H);
    for(let j=0;j<12;j++){
      const a=j*PI/6;
      B(.8*sin(a),8.96+.8*cos(a),-1.513,.06,j%3?.16:.26,.04,iron,'plain',0,0,-a)
    }
    if(!lod){
      stone(0,1.48,-1.512,1.49,1.06,.06,p);
      B(0,1.48,-1.55,1.34,.92,.06,iron,'metal');
      S(0,1.65,-1.59,1.21,.18,'IN MEMORIAM',iron,cream);
      S(0,1.33,-1.59,.75,.21,'1906',iron,cream)
    }
  });
  C(0,13.1,0,.09,1.7,.09,iron,'metal');
  E(0,12.68,0,.5,.5,.5,p,'stone');
  B(0,13.56,0,1.3,.046,.05,iron);B(.47,13.56,0,.31,.23,.05,iron);
  for(let k of sides)rod(-.67,13.56,-.41,13.56+k*.12,0,.05,.05,iron);
  P()
}
function hands(g){
  const focus=g.view||g.p;
  if(!focus||hypot(focus.x-clock.x,focus.z-clock.z)>145||(g.room&&!g.room.seamless))return;
  T(clock.x,8.96,clock.z,PI);
  faces(()=>{
    for(const [a,l] of [[g.hour*PI/6,.5],[g.hour*2*PI,.75]])
      rod(sin(a)*.1,-cos(a)*.1,-sin(a)*l,cos(a)*l,-1.56,.092,.052,iron,'metal');
    C(0,0,-1.59,.145,.05,.145,iron,'metal',0,H)
  });P()
}
window.kenilworth={hands,init};

// Wall fragments share a weathered edge at all distances. The near pass adds
// individual discoloured stones on both sides and a darker course at the foot.
function ruin(x,z,w,h,d,lod,c=rust){
  const r=G.rand(Math.round(107*x+71*z+49*w+103*d+31*h));
  stone(x,h/2,z,w,h,d,c);
  if(lod===2)return;
  const n=Math.ceil(w/(lod?4:1.37));
  for(let i=0;i<n;i++){
    let lift=.16+r()**2*.78;
    stone(x+w*((i+.5)/n-.5),h+lift*.48,z,w/n+.009,lift,d*(.84+.16*r()),r()>.45?rust:clay)
  }
  stone(x,.36,z,w+.06,.7,d+.14,soot);
  if(lod)return;
  for(let i=0;i<Math.min(18,w*h*.54);i++){
    let bw=Math.min(w*.75,.32+r()*.56),bh=.12+r()*.29;
    stone(x+(r()-.5)*(w-bw),.66+r()*(h-.55),z+(r()>.5?1:-1)*d/2,bw,bh,.044,r()>.5?clay:0x824b3d)
  }
}
function gate(lod){
  // Remains of Mortimer's Tower. No arch over this passage.
  for(let k of sides){
    let h=k===1?4.4:5;
    C(k*5,h/2,.6,5.42,h,5.42,rust,'stone');
    if(lod<2){
      C(k*5,.45,.6,5.69,.9,5.69,soot,'stone');
      C(k*5,1.18,.6,5.59,.21,5.59,ochre,'stone');
      for(let j=0;j<10;j++){
        let a=j*PI/5,t=.19+.45*(1+sin(j*1.51+k));
        T(k*5,0,.6,a);stone(0,h+t/2,-2.18,1.48,t,.72,j%2?rust:clay);
        if(j%3===0)B(0,2.64,-2.59,.14,1.13,.08,0x392d29);
        P()
      }
    }
    ruin(k*4.6,4.35,4.5,h+.8,6.1,lod);
    if(lod!==2){
      stone(k*2.29,2.12,3.63,.26,4.26,.59,ochre);
      stone(k*2.34,4.36,3.63,.46,.21,.79,clay);
      stone(k*2.86,1.76,7.39,.99,3.48,.3,clay);
      // Capped revetments trace the dam. The dry meadow is on the west.
      stone(k*2.37,.31,-30,.66,.82,55,soot);
      stone(k*2.37,.77,-30,.79,.14,55,clay);
      for(let j=0;j<9;j++)stone(k*2.37,.85,-3.1-6.65*j,.85,.24,.85,ochre)
    }
  }
  if(lod!==2){
    T(-3.64,0,-4.65,.18);notice('KENILWORTH CASTLE','The Tiltyard   •   Mortimer’s Tower');P();
    T(3.9,0,8.9,PI);notice('INNER COURT','Garden   •   Great Hall   •   Stables');P()
  }
}
function notice(name,sub){
  for(let k of sides)B(k*1.23,.9,0,.11,1.8,.11,oak,'wood');
  B(0,1.4,0,2.93,.88,.13,0x322f2a,'wood');
  S(0,1.56,-.072,2.77,.39,name,0x322f2a,cream);
  S(0,1.18,-.072,2.69,.26,sub,0x322f2a,0xd8b58a)
}
// There is sky on the other side of these openings. Jambs and tracery are
// distinct from the masonry. Keep both edges of a reveal visible from inside.
function mullions(x,y,z,w,h,d,lod,cols=3,c=ochre){
  if(lod===2)return;
  for(let i=0;i<=cols;i++)stone(x-w/2+i*w/cols,y,z,i===0||i===cols?.18:.1,h+.18,d,c);
  for(let k of [-1,0,1])stone(x,y+k*h/2,z,w+.32,k?.18:.12,d,c)
}
function lancet(x,y,z,w,h,d,lod){
  const r=w/2,spring=y+h-r*1.15;
  for(let k of sides){
    stone(x+k*(r+.025),(spring+y)/2,z,.2,spring-y+.24,d+.21,ochre);
    rod(x+k*r,spring,x+k*r*.74,spring+r*.58,z,.33,d+.1,clay);
    rod(x+k*r*.74,spring+r*.58,x,spring+r*1.15,z,.32,d+.1,ochre);
    if(lod===0){
      // Two light, cusped heads and a centre mullion under the pointed arch.
      for(let j of sides)rod(x+k*r*.48+j*r*.46,spring-.52,x+k*r*.48,spring+.27,z,.125,d*.42,ochre);
      rod(x+k*r*.43,spring+.34,x,spring+r*.75,z,.122,d*.52,ochre)
    }
  }
  if(lod<2){
    stone(x,(spring+y)/2,z,.145,spring-y,d*.45,ochre);
    stone(x,y,z,w+.45,.23,d+.38,clay);
    stone(x,y+(spring-y)*.58,z,w,.13,d*.48,ochre)
  }
}
function hall(lod){
  T(28,0,37,H);
  ruin(0,0,25,3.85,1.52,lod);
  for(let j=0;j<5;j++){
    let x=j*5-10;
    if(j===0){
      ruin(x-.22,0,4.82,6.64,1.25,lod);
      if(lod===0)for(let k of sides)stone(x+k,3.9,-.81,.3,2.5,.2,clay)
    }else{
      lancet(x,4.04,0,3.14,7.11,1.28,lod);
      stone(x,11.86,0,3.68,1.57,1.23);
      if(lod!==2)for(let k of sides)stone(x+k*1.45,10.7,0,.88,1.75,1.25,clay)
    }
  }
  for(let i=0;i<6;i++){
    let x=i*5-12.5,h=i===0?5.5:i===1?11.75:12.71;
    ruin(x,0,1.74,h,1.59,lod);
    if(lod<2){
      stone(x,4,.99,.92,8.1,1.34,clay);stone(x,8.18,1,.99,.23,1.44,ochre);
      stone(x,8.98,.78,.74,1.42,.89);
      stone(x,.71,-.65,2.2,1.42,.73)
    }
  }
  if(lod<2){
    stone(2.42,12.46,0,20.83,.32,1.85,clay);
    for(let i=0;i<12;i++)stone(i*1.7-7.09,12.88,0,1.42,.55+(i%4)*.21,1.2,i%2?clay:rust)
  }
  P();
  // Broken east wall and traces of the undercroft on the grass.
  ruin(22.6,49.8,11.4,6.47,1.34,lod);
  ruin(23.35,24.22,10.18,3.57,1.27,lod);
  T(17.55,0,37,H);
  ruin(8.26,0,8.83,2.05,1.07,lod);
  ruin(-7.91,0,9.41,1.28,1.07,lod);
  P();
  if(lod<2)for(let i=0;i<4;i++){
    let z=29.41+i*5.1;
    C(22.53,.22,z,1.42,.42,1.42,soot,'stone');
    C(22.53,.48,z,1.25,.21,1.25,clay,'stone');
    C(22.53,.69,z,.84,.26,.84,rust,'stone')
  }
}
// The north wall of the great tower has gone. This is also a short cut
// through the heart of the castle to the garden.
function keep(lod){
  T(4,0,45);
  for(let k of sides){
    ruin(k*6.85,0,2.47,17.62,1.84,lod);
    ruin(k*2.01,0,1.92,17.42,1.82,lod);
    stone(k*4.29,2.85,0,3.06,5.64,1.8);
    stone(k*4.29,10.73,0,3.06,1.48,1.8);
    ruin(k*4.29,0,3.06,.23,1.81,lod);
    stone(k*4.29,16.45,0,3.06,1.79,1.8);
    for(let a of [7.76,13.53])mullions(k*4.29,a,0,2.65,4.21,2.02,lod);
    // Vestiges of the north return.
    ruin(k*5.67,14.62,4.9,k===1?9.5:5.8,1.42,lod);
    T(k*7.75,0,7.31,H);
    ruin(0,0,14.62,k===1?16.91:14.32,1.72,lod);
    if(lod<2){
      for(let y of [1.6,5.51,11.1])stone(0,y,0,14.75,.24,1.97,clay);
      for(let j of sides)for(let y of [3.21,8.67,13.22]){
        stone(j*2.44,y,-k*.87,.32,1.22,.05,0x352a26);
        stone(j*2.44,y-.66,-k*.87,.56,.14,.29,ochre)
      }
    }
    P();
    for(let j=0;j<2;j++){
      let h=(j?16.4:20.54)+(k<0&&j?-4.1:0);
      ruin(k*7.86,j*14.2,3.96,h,3.72,lod,clay);
      if(lod<2){
        for(let y of [1.59,h-2.04,h-.52])stone(k*7.86,y,j*14.2,4.22,.28,4,ochre);
        for(let a of sides)stone(k*7.86+a*1.63,h/2,j*14.2,.62,h,4.04,rust);
        for(let y=3.64;y<h-2;y+=4.4)stone(k*7.86,y,j*14.2-1.87,.28,1.21,.09,soot);
        if(!lod)for(let i=0;i<4;i++)stone(k*7.86+i*.9-1.28,h+.37,j*14.2-1.18,.86,.73+(i*j%2)*.47,.98)
      }
    }
  }
  stone(0,10.61,0,2.69,13.71,1.82);
  if(lod!==2){
    for(let y of [5.35,11.22,17.21])stone(0,y,0,13.24,.27,2.27,clay);
    for(let k of sides)rod(k*1.01,2.71,0,3.87,-.67,.33,.78,ochre);
  }
  P()
}
// Dudley's lodgings. Open sight lines through four levels of window reveals.
function lodging(lod){
  T(10,0,17);
  for(let k of sides){
    ruin(k*4.02,0,1.28,k<0?17.8:16.29,1.43,lod,clay);
    if(lod<2){
      for(let z of [-.88,.88])stone(k*4.03,7.61,z,1,15.22,.47);
      stone(k*4.03,.92,0,1.84,1.92,2.3,soot)
    }
  }
  ruin(-.44,0,1.37,16.41,1.33,lod);
  for(let i=0;i<4;i++){
    let y=4.04*i+.8;
    stone(0,y-.26,0,7.8,1.21,1.29);
    mullions(-2.26,y+1.74,0,2.33,2.85,1.59,lod,2);
    mullions(1.81,y+1.74,0,3.23,2.85,1.59,lod);
    if(!lod)stone(0,y+.3,0,7.84,.19,1.66,ochre)
  }
  stone(0,16.41,0,7.91,.91,1.36);
  T(-4,0,3.77,H);
  ruin(0,0,6.1,13.93,1.38,lod,clay);
  ruin(2.7,0,1.9,15.27,2.28,lod);
  if(lod<2)for(let y=0;y<4;y++){
    stone(-.17,2.21+y*3.48,.71,1.65,1.49,.09,soot);
    stone(-.17,3.03+y*3.48,.75,2,.18,.21,ochre)
  }
  P();P()
}
function stables(lod){
  T(-33.13,0,28.2,-H);
  stone(0,1.55,0,32,3.1,8,clay);
  B(0,4.34,0,31.92,2.51,7.91,0x985847,'brick');
  R(0,7.29,0,32.74,3.64,8.89,slate,'slate');
  if(lod!==2){
    B(0,5.53,-4.27,32.63,.25,.51,oak,'wood');
    B(0,9.09,0,32.8,.21,.32,0x735a47,'slate');
    for(let i=0;i<9;i++){
      let x=i*3.95-15.8;
      B(x,4.31,-4.01,.21,2.46,.23,oak,'wood');
      if(i===8)break;
      B(x+1.97,4.41,-4.012,1.23,1.28,.08,0x65757a,'darkglass');
      if(i===3||i===6){
        B(x+1.97,1.41,-4.02,2.58,2.81,.15,oak,'wood');
        B(x+1.97,2.88,-4.11,2.88,.23,.23,oak,'wood');
        if(!lod){
          for(let k of sides){
            B(x+1.97+k*.64,1.33,-4.12,1.23,2.64,.08,0x715444,'wood');
            rod(x+1.97,2.52,x+1.97+k*1.18,.43,-4.16,.13,.11,oak,'wood')
          }
        }
      }else{
        B(x+1.97,1.88,-4.07,1.4,1.48,.15,0x928671,'glass');
        if(!lod)mullions(x+1.97,1.88,-4.17,1.33,1.55,.14,lod,2,cream)
      }
      if(!lod){
        for(let k of sides)rod(x+1.97+k*1.94,3.2,x+1.97+k*.61,5.51,-4.02,.15,.11,oak,'wood');
        mullions(x+1.97,4.41,-4.08,1.21,1.21,.12,lod,2,oak)
      }
    }
    B(0,3.09,-4.06,32.3,.26,.21,oak,'wood');
    S(-1.98,3.25,-4.21,3.88,.59,'THE STABLES',0x3e322c,cream);
    if(!lod){
      // Tables on the strip outside the tea room.
      for(let x of [-10,5,13]){
        for(let k of sides){
          B(x,.48,-7.12+k*.84,2,.13,.39,oak,'wood');
          rod(x-.95,.12,x+.65,.91,-7.12+k*.42,.13,.17,oak,'wood');
          rod(x+.95,.12,x-.65,.91,-7.12+k*.42,.13,.17,oak,'wood');
          B(x+k*.7,.33,-7.12,.14,.47,1.71,oak,'wood')
        }
        B(x,.93,-7.12,2.06,.12,.92,0x946c48,'wood');
        C(x+.3,1.06,-7.12,.11,.14,.11,cream,'plain')
      }
    }
  }
  P()
}
function gatehouse(lod){
  T(-21.7,0,64.7);
  stone(0,5.09,0,14.3,10.16,10.63,clay);
  R(0,11.31,0,14.51,2.37,10.74,slate,'slate');
  for(let k of sides){
    for(let j of sides){
      T(k*6.95,0,j*5.1);
      C(0,6.75,0,3.84,13.5,3.84,rust,'stone');
      K(0,14.22,0,3.85,1.64,3.85,slate,'slate');
      if(lod!==2){
        for(let y of [1,10.27,12.42,13.42])C(0,y,0,4.03,.2,4.03,ochre,'stone');
        C(0,15.37,0,.142,1.02,.142,iron,'metal');
        E(0,15.93,0,.29,.33,.29,0xbd9e66,'metal');
        for(let y of [2.16,5.68,8.89,11.36]){
          B(0,y,-1.83,.65,1.24,.12,0x705f4c,'glass');
          B(k*1.92,y,0,.12,1.24,.65,0x705f4c,'glass');
          if(!lod)stone(0,y-.62,-1.86,.77,.14,.22,ochre)
        }
      }
      P()
    }
    if(lod!==2){
      T(0,0,0,k>0?PI:0);
      for(let y of [1.33,10.1])stone(0,y,0,14.66,.21,11.07,ochre);
      B(0,1.56,-5.35,2.18,3.09,.16,oak,'wood');
      for(let i of [-1,0,1])for(let y of [2.06,5.22,8.37]){
        if(!i&&y===2.06)continue;
        B(3.51*i,y,-5.34,2.24,2,.21,0x888377,'glass');
        if(!lod)mullions(3.51*i,y,-5.46,2.17,1.98,.17,lod,3,cream)
      }
      P()
    }
  }
  P()
}
// The wings of the gatehouse, keep and lodge are intentionally unlike one
// another. A wide diagonal from the right of the entry frames all three.
function outer(lod){
  stables(lod);gatehouse(lod);
  for(let [x,z,h,d] of [[-34,80,11.6,7.82],[-34,49,7.1,6.81],[34,80,6.42,7.91]]){
    C(x,h/2,z,d,h,d,rust,'stone');
    if(lod!==2){
      C(x,h-.36,z,d+.34,.42,d+.34,clay,'stone');
      C(x,.74,z,d+.51,1.5,d+.51,soot,'stone');
      for(let i=0;i<10;i++){
        T(x,0,z,(i+.5)*PI/5);
        stone(0,h+.23*sin(i),-d*.39,2.06,.64+.4*cos(i*1.87),1);
        if(i%3===2)stone(0,h*.64,-d*.476,.18,1.51,.07,soot);
        P()
      }
    }
  }
}
// An interpretation of the four geometric knots and Carrara marble fountain
// in the Elizabethan garden, reconstructed on the site before the game's year.
function garden(lod){
  T(4,0,72);
  B(0,.099,0,33,.042,20,0xc4ad82,'stone');
  for(let k of sides)for(let j of sides){
    T(k*9.13,0,j*5.72);
    B(0,.13,0,13.66,.07,7.29,0x685442,'grass');
    for(let s of sides){
      B(s*6.56,.37,0,.53,.52,7.42,leaf,'leaf');
      B(0,.37,s*3.45,13.42,.52,.52,leaf,'leaf')
    }
    stone(0,.43,0,1,.64,1,cream);
    K(0,1.91,0,.83,2.68,.83,cream,'stone');
    E(0,3.21,0,.29,.33,.29,0xd8ae62,'metal');
    if(lod!==2)for(let s of sides){
      for(let l of sides){
        B(s*3,.32,l*1.41,5.76,.35,.39,0x618348,'leaf',s*l*.466);
        for(let n of [0,1]){
          let x=s*(1.55+n*4.14),z=l*(1.09+n*1.73);
          C(x,.73,z,.082,.81,.082,oak,'bark');E(x,1.14,z,.86,1.07,.86,0x496a34,'grass')
        }
      }
      if(!lod)for(let i=0;i<21;i++){
        let x=s*(1.64+i%7*.62),z=1.71*(Math.floor(i/7)-1);
        E(x,.35,z,.58,.33,.49,[0xb36055,0xc98145,0xd8b785,0x92483a][(i+2)%4],'grass')
      }
    }
    P()
  }
  const white=0xe1dac3;
  C(0,.25,0,4.84,.31,4.84,white,'stone');
  C(0,.53,0,4.42,.54,4.42,white,'stone');
  C(0,.81,0,4.12,.035,4.12,0x497b79,'water');
  C(0,1.43,0,.65,1.43,.65,white,'stone');
  if(lod<2)for(let i=0;i<4;i++){
    T(0,0,0,H*i);
    E(0,1.5,-.52,.36,1.1,.48,white,'stone');
    E(0,2.14,-.51,.33,.35,.33,white,'stone');
    B(0,2.36,-.51,.84,.12,.21,white,'stone');P()
  }
  C(0,2.49,0,2,.21,2,white,'stone');
  E(0,2.8,0,.48,.59,.48,white,'stone');
  C(0,3.1,0,.11,.31,.11,0xd7b56d,'metal');
  P()
}
// Streams and drops. Keep the spray local to a visitor in the garden.
function spray(t){
  if(!window.game?.p||hypot(game.p.x+1370,game.p.z+2726)>44)return;
  T(4,0,72);
  for(let k=0;k<6;k++){
    T(0,0,0,k*PI/3+.116);
    for(let j=0;j<11;j++){
      let p=(j+t*14)%11/11;
      E(1+p*.81,2.52+.52*p-2.22*p*p,0,.068,.126+.19*p,.068,0xbedaeb,'water')
    }
    P()
  }
  P()
}
// Jo and Kit's field recording exercise. Order matters. Playback is a
// sequence of original Foley gestures, recreated from the saved takes.
const takes=[
  {x:22.4,z:36.6,title:'The Great Hall',cue:'the hall on the west side',name:'Echo',
    text:'From this angle the sky fits neatly in a window. Kit wants one clap, standing between the old pillars. The first take gets both halves of a sneeze from the other side of the wall.',
    play(p,t){
      for(let [s,v] of [[0,.38],[.072,.19],[.17,.11],[.29,.05],[.45,.027]]){
        p(2340,1,.19,v,'noise',t+s);p(225,104,.12,v*.37,'triangle',t+s)
      }
    }},
  {x:-24.42,z:23.2,title:'The Stables',cue:'the tea tables on the east side',name:'Spoon',
    text:'A volunteer has laid out all the teaspoons with their handles pointing due south. “The cup on the end has a crack in it. Take that one. Gives it a bit of character.”',
    play(p,t){
      for(let dt of [0,.26,.74]){
        p(1072,1066,.41,.064,'sine',t+dt);p(2283,2282,.21,.041,'sine',t+dt);
        p(124,111,.14,.079,'triangle',t+dt);p(2832,1,.078,.24,'noise',t+dt)
      }
    }},
  {x:4,z:68.74,title:'Elizabethan Garden',cue:'the fountain through the great tower',name:'Water',
    text:'“When I was little I was convinced they ran this on lemonade for the Queen.” Kit fishes a dead leaf off the microphone. “You could probably leave that bit out.”',
    play(p,t){
      let r=G.rand(1575);
      for(let j=0;j<17;j++)p(495+r()*1450,1,.38,.17,'noise',t+j*.058)
    }}
];
function record(o){
  const g=game,list=g.jobs.kenilworth??=[];
  if(!list.includes(o.name))list.push(o.name);
  if(g.audio?.pulse)o.play(g.audio.pulse,0);
  let next=takes.find(a=>!list.includes(a.name));
  g.say(list.length+' / 3   ·   '+(next?'Try '+next.cue:'Take the three sounds back to Kit at the entrance'),5);
  g.save?.()
}
function playback(){
  const g=game,list=g.jobs.kenilworth||[];
  let next=takes.find(a=>!list.includes(a.name));
  if(next){g.say('Still need '+next.cue,4);return}
  const endings={Water:'“Now it sounds like somebody’s doing the washing up in a cathedral. Mum’ll like that.”',
    Spoon:'“No, leave the third clink. It sounds like somebody answering.”',
    Echo:'“Listen to how long the place lasts after you stop making a noise.”'};
  for(let i=0;i<3;i++)if(g.audio?.pulse)takes.find(a=>a.name===list[i]).play(g.audio.pulse,i*1.18);
  g.jobs.castlePostcard=true;g.save?.();
  g.ui.card('souvenir','Kit   /   '+list.join('   ·   '),'A postcard without a picture',
    '<p>'+endings[list[2]]+'</p><p>Kit writes KENILWORTH and the order of your three sounds on the paper sleeve. “You can have this copy.”</p>',
    [['Play it again',playback],['Pocket the tape']])
}
const spots=[{x:2.38,z:9.94,title:'Kit’s tape swap',
  text:'“We’ve got a drawer of postcards at home. Mum’s sight’s going and there’s only so much I can do with a biro. Can we send her this place on tape?”<br><br>Record a clap in the Great Hall on the left, a spoon at the Stables on the right and water in the garden straight through the big tower. Choose the running order by walking it. Bring all three back to Kit.',
  actions:[['Play the three sounds',playback],['Go exploring']]},
  ...takes.map(o=>({...o,actions:[['Record for Kit',()=>record(o)],['Listen without keeping it',()=>{if(game.audio?.pulse)o.play(game.audio.pulse,0)}]]}))];
function animation(t){
  spray(t);
  if(!window.game?.p)return;
  if(hypot(game.p.x+1369.08,game.p.z+2663.88)<34)
    cast.person({x:3.08,y:.12,z:9.88,yaw:-1.24,phase:0,speed:0,seed:1691,rest:1,social:true},0)
}
// The silhouette behind Abbey End is the old De Montfort Hotel. The location
// and seven floors are useful cues. The bay count and lobby are my invention.
const hotel={name:'Holiday Inn Kenilworth',x:-906,z:-2551,w:35,d:14,h:23.8,yaw:PI-.41,type:'abbey',seed:1967};
A.buildings.push(hotel);
function inn(lod){
  T(hotel.x,0,hotel.z,hotel.yaw);
  const grey=0x8c8981,white=0xd8cbaf,teal=0x2e674e;
   B(0,.013,-8.85,35,.1,7.41,0x89877e,"paving");
  if(lod!==2)for(let k of sides){
    stone(k*10.72,.26,-10.97,7.18,.45,1.23,grey);
    for(let i=0;i<9;i++)E(k*(7.68+i*.76),.57,-10.97,1.27,.96,1.05,i%2?0x525b35:0x617140,"leaf")
  }
  stone(0,11.85,0,35,23.7,14,white);
  stone(0,23.79,0,35.7,.41,14.6,grey);
  stone(-7,24.64,0,7.55,1.44,5.21,grey);
  for(let k of sides){
    T(0,0,0,k>0?PI:0);
    B(0,2,-7.05,34.6,3.8,.18,0x586564,'darkglass');
    B(0,4,-7.35,35.62,.53,1.18,grey,'metal');
    for(let i=0;i<6;i++){
      let y=5.98+i*3.13;
      B(0,y,-7.02,33.17,1.78,.15,0x566366,'darkglass');
      if(lod!==2)for(let j=0;j<10;j++){
        let x=j*3.29-14.8;
        B(x,y,-7.09,2.39,1.76,.18,(i+j)%4?0x627275:0x958c74,'glass');
        if(!lod)stone(x,y-.92,-7.14,2.69,.12,.54,white)
      }
    }
    if(lod!==2){
      for(let j=0;j<=10;j++){
        let x=j*3.29-16.45;
        stone(x,13.91,-7.11,.59,19.16,.44,white);
        stone(x,2,-7.18,.31,4,.41,grey);
        if(!lod&&j<10)B(x+1.64,13.87,-7.18,.089,18.45,.06,white,'metal')
      }
      stone(-17.51,13.41,0,.3,19.97,3.73,grey);
      B(0,3.47,-8.55,10.63,.28,3.52,grey,'metal');
      S(0,3.69,-10.34,5.75,.97,'Holiday Inn',teal,0xfbf6db);
      S(11.77,22.97,-7.42,9.67,1.45,'Holiday Inn',teal,0xfbf6db);
      for(let j of sides)C(j*4.78,1.76,-9.87,.29,3.54,.29,grey,'metal')
    }
    P()
  }
  P()
}
let initialized=false;
function init(){
  if(initialized)return;
  initialized=true;
  // Add the meadow fringe last so the original tree and parking seeds hold.
  const rng=G.rand(1906);
  function tree(x,z,h){
    if(world.blocked(x,z,.56)||world.nearestRoad(x,z).gap<2.5)return;
    const seed=Math.floor(rng()*1e7);
    world.feature(x,z,h,lod=>worldArt.tree(x,z,h,seed,lod));
    world.addBlock(x,z,.42,.42,0)
  }
  for(let i=0;i<19;i++)tree(-1430+6.65*i,-2757-rng()*13,11+rng()*8);
  for(let i=0;i<12;i++)tree(-1416-rng()*9,-2740+i*8,9+rng()*9);
  for(let i=0;i<11;i++)tree(-1303-rng()*11,-2720+i*9,9+rng()*7);
  for(let [x,z] of [[-1394,-2638],[-1389,-2604],[-1375,-2578],[-1357,-2572],[-1338,-2637],[-1310,-2577],
    [-853,-2575],[-850,-2594],[-861,-2608],[-892,-2578],[-934,-2531],[-931,-2557],[-866,-2542]])tree(x,z,8+rng()*6);
  for(let [x,z,yaw,label,line] of [
    [-804.5,-2201.5,2.31,'KENILWORTH','Warwickshire'],
    [-892,-2527.8,PI,'←   Kenilworth Castle','Abbey Fields'],
    [-1226.8,-2591,2.14,'←   Kenilworth Castle','The Tiltyard   •   on foot']
  ]){
    if(world.blocked(x,z,.9))continue;
    const c=label==='KENILWORTH'?0x244c44:0x713e2b;
    world.feature(x,z,3,lod=>{
      if(lod===2)return;
      T(x,0,z,yaw);
      for(let k of sides)C(k*1.44,1.28,0,.091,2.56,.091,0x848788,'metal');
      B(0,2.16,0,4.39,1.57,.126,cream,'metal');
      B(0,2.16,-.065,4.27,1.44,.041,c);
      S(0,2.42,-.094,4.18,.7,label,c,0xfffae6);
      S(0,1.81,-.094,3.69,.41,line,c,cream);P()
    });
    for(let k of sides)world.addBlock(x+1.44*k*cos(yaw),z+1.44*k*sin(yaw),.16,.16,0)
  }
}
// Vary wall height, surface courses and the growth inhabiting a seam. Sparse
// near geometry keeps these details stable as the daylight moves.
function ivy(x,y,z,h,count,seed){
  let r=G.rand(seed);
  for(let i=0;i<count;i++){
    let t=i/count,w=(1-t*.63)*(.57+r()*.86);
    E(x+.39*sin(t*7)+r()*.54,y+t*h,z,w,.38+w*.76,.32+r()*.42,r()>.5?0x596036:0x475232,'leaf')
  }
}
function scars(lod){
  if(lod===2)return;
  let r=G.rand(1215);
  for(let k of sides){
    // Buttresses and saturated courses along the curtain.
    for(let i=0;i<4;i++){
      let x=k*(10.62+i*7.69),h=(k>0?2.53:1.98)-r()*.4;
      stone(x,h/2,-.92,1.46,h,1.29,clay);
      stone(x,h,-.92,1.56,.18,1.36,ochre);
      stone(x,.4,-.96,1.68,.81,1.38,soot);
      if(!lod){
        ivy(x-1.21,.36,-.56,h,9,i+212);
        for(let n=0;n<8;n++)stone(x+(r()-.5)*6.52,.19,-1.1-r()*.95,.41+r()*.61,.17+r()*.4,.44,rust,r()*.38)
      }
    }
    // Rebuild a few projecting blocks around each face of the round towers.
    for(let i=0;i<10;i++){
      T(k*5,0,.6,PI*i/5);
      const top=k>0?4.4:5;
      stone(0,top+.16+r()*.33,-2.13,1.46,.34+r()*.61,.85,clay,r()*.14-.07);
      if(!lod){
        for(let j=0;j<10;j++){
          let y=.44*j+.65;
          if(y>top-.12)continue;
          const col=[0x905544,0x835343,0x794d42,0xa36850][Math.floor(r()*4)];
          stone((r()-.5)*.71,y,-2.533,.33+r()*.73,.41,.156,col);
          if(r()>.45)stone(0,y+.21,-2.556,1.62,.037,.09,soot)
        }
        if((i+k)%4===0)ivy(0,top-.14,-2.56,-1-r()*2.7,8,1630+i)
      }
      P()
    }
    if(!lod){
      let x=4+7.86*k;
      for(let i=0;i<46;i++){
        const y=.77+r()*19.42;
        stone(x+(r()-.5)*2.12,y,43.123,.42+r()*.76,.2+r()*.31,.056,r()>.44?0x8f5848:0xab7860)
      }
      for(let i=0;i<5;i++)stone(x+(i-2)*.72,20.85+r()*.32,43.8,.72,.34+r()*.91,1.43,clay);
      ivy(x+.61,.53,43.09,5.9,19,1541+k);
      ivy(22.47+k*1.41,3.51,49.08,-2.93,12,1460-k);
      ivy(10+k*4.06,1.03,15.8,7.7,24,1970+k)
    }
  }
  if(lod)return;
  // Soft, uneven tufts along the route through the base court.
  for(let j=0;j<88;j++){
    const s=j%2?1:-1,x=s*(2.78+r()*1.11),z=11.4+r()*28.4;
    E(x,.111,z,.42+r()*.82,.12+r()*.22,.36+r()*.32,0x788449,'leaf');
    if(r()>.71)E(x+.23,.22,z,.14,.13,.12,0xb88742,'grass')
  }
}
function fort(lod){
  T(castle.x,0,-2654,PI);
  B(0,.017,42,76,.16,84,0x82914c,'grass');
  B(0,.094,21.81,4.2,.04,49.14,0xb8a789,'paving');
  for(let k of sides){
    ruin(k*22,0,32,k>0?2.64:2,1.1,lod);
    T(k*38,0,42,H);ruin(0,0,84,2.35,.94,lod);P()
  }
  ruin(0,84,76,2.08,1,lod);
  gate(lod);scars(lod);outer(lod);garden(lod);hall(lod);keep(lod);lodging(lod);
  P()
}
window.building=(b,lod)=>b===castle?fort(lod):b===clock?tower(lod):b===hotel?inn(lod):base(b,lod);
rooms.add({name:castle.name,x:castle.x,z:-2654,yaw:PI,w:castle.w,d:castle.d,door:4.5,seamless:true,openAir:true,
  aliases:["Mortimer’s Tower","The Tiltyard","Elizabethan Garden"],sound:'quiet',draw(){},animate:animation,spots,
  zones:[{x:4,z:72,r:15,sound:"quiet",name:"Elizabethan Garden"},{x:23,z:37,r:12,sound:"hall",name:"John of Gaunt’s Great Hall"},{x:-26,z:27,r:14,sound:"cafe",name:"Leicester’s Stables"}],
  blocks:[[3.08,9.88,.52,.52],...sides.flatMap(k=>[0,1,2,3].map(i=>[k*(10.62+i*7.69),-.92,1.46,1.29])),
    [-33.13,28.2,8,32],...[-10,5,13].map(x=>[-26.01,28.2-x,2.08,2.06]),
    [-21.7,64.7,16.9,13.47],[-34,80,7.5,7.5],[-34,49,6.68,6.68],[34,80,7.8,7.8],
    [4,72,4.4,4.4],...sides.flatMap(s=>sides.map(k=>[4+9.13*k,72+5.72*s,13.66,7.4])),
    [28,37,2,26.5],[22.6,49.8,11.4,1.34],[23.35,24.22,10.18,1.27],[17.55,45.26,1.07,8.83],[17.55,29.09,1.07,9.41],
    ...[0,1,2,3].map(i=>[22.53,29.41+i*5.1,1.25,1.25]),
    ...sides.flatMap(k=>[[4+k*4.53,45,7,1.84],[4+k*5.67,59.62,4.9,1.42],[4+k*7.75,52.31,1.72,14.62],
      [4+k*7.86,45,3.96,3.9],[4+k*7.86,59.2,3.96,3.9]]),
    [10,17,9.47,1.94],[6,21,1.54,7.2],
    [-4.83,2.58,5.1,9.5],[4.83,2.58,5.1,9.5],[3.9,8.9,2.95,.28],[-3.64,-4.65,2.95,.28,.18],[-2.37,-30,.72,55],[2.37,-30,.72,55]]
});
})();
