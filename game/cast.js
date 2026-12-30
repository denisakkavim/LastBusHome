/* Mill Weir Studio • transport and cast
 * World units are metres, seconds, radians. The nose points down local -Z.
 * Models deliberately use the same small set of primitives as the town.
 */
(function () {
'use strict';
const pi=Math.PI, tau=2*pi, sin=Math.sin, cos=Math.cos, abs=Math.abs, sqrt=Math.sqrt;
const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x));
const delta=(x,y)=>Math.atan2(sin(y-x),cos(y-x));
const side=[-1,1];
const tones=[0x724334,0xbb7956,0xd0926d,0xdfaa84,0xf4c396,0x573628,0x98593d,0xf0b088];
const hair=[0x30241d,0x1a1819,0x965533,0xd3a16d,0x382928,0x452b1c,0x251819,0x171419];
const coats=[0x613048,0x997249,0x484954,0x764732,0x29444b,0x422652,0x1e394e,0xc59538,0x313037,0x405e4e,0x923c2d];
const jeans=[0x2b3f54,0x202632,0x615047,0x364760,0x353638,0x263238];
const boots=0x242126, ink=0x191823, cream=0xe7e0cd, fleece='cloth', dark='darkglass', chrome='metal';
function person(p,lod=0) {
  const {push,pop,box:B,cyl:C,ball:E,cone:K}=G;
  const n=(p.seed||0)>>>0, hero=p.player;
  const coat=hero?0x1c5a65:coats[n%coats.length], pants=hero?0x26344a:jeans[(n>>4)%6];
  const accent=hero?0xb84a28:coats[(n>>7)%coats.length], cap=hero||n%4===1, hood=!hero&&n%4===3;
  const skin=hero?0xb87855:tones[(n>>5)&7], locks=hero?0x30201c:hair[(n>>2)&7];
  const amt=clamp(abs(p.speed||0)*1.2), run=clamp((abs(p.speed||0)-1.8)/3);
  const t=p.phase||0, s=sin(t), c=cos(t), walk=amt*s;
  const idle=1-amt, now=(clock||0)+(n%113);
  const breath=idle*sin(2.21*now), nod=.003*sin(t*.5+n)+.009*breath;
  const glance=idle*(.052*sin(now*.91)+.27*sin(now*.44)*Math.max(0,sin(now*.71)));
  const y=p.y??.12, h=hero?1:(.91+(n%18)*.009);
  const x=p.x+(p.avoid||0)*(p.uz||0), z=p.z-(p.avoid||0)*(p.ux||0);
  G.shadow(x,y+.014,z,.72,.71,p.yaw||0);
  push(x,y,z,p.yaw||0);
  if (lod>1) {
    for(const k of side) B(k*.1,.45*h,walk*k*.12,.149,.83*h,.18,pants,fleece,0,-k*walk*.38);
    C(0,1.13*h,0,.52,.65*h,.36,coat,fleece);
    E(0,1.595*h,0,.27,.33*h,.28,cap?accent:locks,fleece);
    if(p.umbrella) K(.13,2*h,0,1.16,.3,1.16,accent,fleece);
    pop(); return;
  }
  // Two equally long bones. Solve a knee in the sagittal plane, pole towards -Z.
  const hip=.898+.03*idle+.0035*breath+(.022+.024*run)*amt*(c*c-s*s);
  const sway=.028*amt*c+.016*idle*sin(now*.97);
  function limb(x,y,z,Y,Z,w,col,extra=0) {
    const H=Y-y,D=Z-z;
    C(x,h*(Y+y)/2,h*(Z+z)/2,w,h*sqrt(H*H+D*D)+.041,w+extra,col,fleece,0,Math.atan2(D,H));
  }
  for(const k of side) {
    const x=k*.098, q=-k*c, lift=Math.max(0,q)*amt, ankle=.099+(.12+.23*run)*lift;
    const back=k*walk*(.302+.113*run)+lift*run*.19;
    const reach=hip-ankle, span=sqrt(reach*reach+back*back);
    const bend=sqrt(Math.max(.001,.422*.422-.25*span*span))/span;
    const knee=(hip+ankle)/2-back*bend, kneeZ=back*.5-reach*bend;
    limb(x,hip,0,knee,kneeZ,.181,pants,.011);
    if(!lod) {
      E(x,knee*h,kneeZ*h,.172,.157,.167,pants,fleece);
      limb(x,ankle,back,ankle+(knee-ankle)*.074,back+(kneeZ-back)*.074,.148,0x333947);
    }
    limb(x,knee,kneeZ,ankle,back,.141,pants,.008);
    const footPitch=-lift*(.4+.65*run)-.13*k*walk;
    push(x,(ankle-.03)*h,back*h,0,footPitch);
    B(0,0,-.045,.144,.113,.269,boots,fleece);
    if(!lod) {
      B(0,-.047,-.05,.15,.031,.28,hero||n%3?cream:boots,fleece);
      B(0,.037,-.069,.109,.036,.087,hero?0x455065:boots,fleece,0,.23);
    }
    pop();
  }
  // Pelvis, jacket, hood, head and bag inherit a single breathing and lean transform.
  push(sway,hip*h,0,-.14*walk,-.075-.185*run+nod,.035*walk);
  C(0,.026*h,0,.377,.172*h,.259,pants,fleece);
  C(0,.30*h,0,.444,.545*h,.302,coat,fleece);
  E(0,.496*h,0,.508,.202*h,.299,coat,fleece);
  C(0,.074*h,0,.474,.114,.319,coat,fleece);
  if (!lod) {
    B(0,.299*h,-.152,.013,.5*h,.012,hero?0xa8beb5:boots,chrome);
    for(const k of side) B(.126*k,.187*h,-.125,.096,.025,.021,ink,fleece,0,0,k*.54);
    E(0,.498*h,.132,.443,.206*h,.201,coat,fleece,0,-.31);
    C(0,.57*h,0,.319,.109,.265,hero?0x26394a:accent,fleece);
  }
  const umbrella=p.umbrella;
  const radio=p.role==='Immy',dev=p.role==='Dev';
  const coffee=!hero&&!radio&&!dev&&n%7===0&&!umbrella;
  const talk=p.social&&p.rest>0;
  for(const k of side) {
    const x=(.247+.023*amt)*k, held=(radio||dev||umbrella||coffee)&&k===1;
    const gesture=talk&&k<0?.5+.5*sin(3.72*now)*cos(1.11*now):0;
    const swing=(.132+.119*run)*walk*k+.011*breath;
    const elbowY=.247+run*.057, elbowZ=held?-.02:.064-swing-.05*gesture;
    const wristY=held?.343:.019+.068*abs(walk)+run*.17+.28*gesture;
    const wristZ=held?-.234:elbowZ-.125-.098*run-swing*.4-.117*gesture;
    limb(x,.49,0,elbowY,elbowZ,.147,coat);
    limb(x,elbowY,elbowZ,wristY,wristZ,.124,coat);
    if(!lod) E(x,(wristY-.035)*h,wristZ*h,.104,.132,.097,hero?boots:skin,fleece);
    if(!lod) E(x,elbowY*h,elbowZ*h,.14,.148,.14,coat,fleece);
    if(!lod&&k>0&&radio){
      push(x,.34*h,-.242*h,0,-.27);
      C(0,.21,0,.026,.68,.026,0x576466,chrome);
      C(0,-.078,0,.029,.049,.029,0x2ba77f);
      C(0,.55,0,.051,.231,.051,ink,'metal',0,pi/2);
      E(0,.546,-.121,.084,.092,.158,0x353743,fleece);
      B(0,.091,-.029,.127,.173,.059,ink,chrome);
      B(0,.118,-.062,.082,.049,.004,0x6faf99,'lamp');
      E(.04,.057,-.064,.017,.017,.007,0xff3a19,'lit');
      pop();
    }
    if(!lod&&k>0&&dev){
      B(x,.297*h,-.308*h,.19,.275,.139,0xb89563,'cloth',0,.14);
      B(x,.403*h,-.287*h,.207,.052,.16,0xddb87c,'cloth',0,.18,.19);
    }
    if(!lod&&coffee&&k>0){
      C(x,.349*h,-.272*h,.084,.127,.084,cream);
      C(x,.345*h,-.272*h,.089,.068,.089,0x9c6546);
      C(x,.421*h,-.272*h,.095,.02,.095,ink);
    }
  }
  if (hero || n%3) {
    const bag=hero?0xc58a32:coats[(n>>10)%coats.length];
    push(0,.299*h+amt*.014*cos(2*t),.202,.058*walk,.029*walk,-.056*walk);
    B(0,0,0,.316,.402*h,.172,bag,fleece);
    if(hero){
      B(0,.058,.081,.301,.023,.03,0x734628,fleece);
      E(0,-.191,0,.321,.094,.183,0x553e30,fleece);
      for(const k of side) {
        C(k*.15,-.062,.011,.073,.251,.129,0xb27b31,fleece);
        B(k*.148,.025,.05,.049,.023,.072,0x734628,fleece);
        B(k*.169,-.094,.055,.039,.019,.049,0x805131,fleece);
      }
      C(.17,.056,.016,.059,.086,.059,0x93a9a0,chrome);
      C(.17,.108,.016,.034,.027,.034,ink);
    }
    E(0,.188*h,0,.321,.127,.193,bag,fleece);
    if(!lod) {
      B(0,-.185*h,.014,.329,.094,.184,0x553e30,fleece);
      B(0,-.062*h,.105,.253,.157,.066,bag,fleece);
      B(0,-.02*h,.142,.236,.012,.009,boots,fleece);
      B(.079,.004*h,.15,.016,.053,.008,0xa7a99c,chrome);
      B(0,.146*h,.091,.093,.075,.012,0x734628,fleece,0,0,.785);
      for(const k of side) {
        B(k*.127,.082,-.322,.056,.32,.04,boots,fleece,0,.146,k*-.2);
        B(k*.141,.225,-.204,.061,.043,.286,boots,fleece,0,.2);
        B(k*.088,.112,.097,.019,.087,.009,cream,fleece);
      }
    }
    pop();
  }
  push(0,.691*h,-.017,.13*walk+.061*sin(.5*t+n)+glance,
       .066+.133*run+nod+(talk?.049*sin(now*3.41):0),-.022*walk);
  E(0,0,0,.247,.294,.248,skin);
  E(0,.054,.028,.264,.232,.249,hood?coat:locks,fleece);
  if (!lod) {
    E(0,-.053,-.036,.194,.184,.178,skin);
    E(0,-.032,-.121,.043,.048,.038,skin);
    B(0,-.08,-.12,.058,.009,.009,0x914e42);
    for(const k of side) {
      E(.114*k,-.021,0,.041,.069,.049,skin);
      E(.049*k,.007,-.115,.02,.018,.011,ink);
      B(.049*k,.031,-.117,.046,.009,.011,locks,fleece,0,0,k*-.098);
    }
    if(hood) E(0,.028,.069,.321,.37,.275,coat,fleece);
    if(!hood&&!cap&&n%5===2) E(0,.044,.153,.175,.178,.181,locks,fleece);
  }
  if(!lod&&radio){
    for(const k of side){
      C(k*.136,0,0,.107,.047,.107,ink,chrome,0,0,pi/2);
      C(k*.159,0,0,.079,.018,.079,0x38a082,chrome,0,0,pi/2);
      B(k*.138,.072,0,.025,.132,.036,ink,chrome,0,0,.116*k);
    }
    E(0,.127,0,.282,.093,.071,ink);
    E(0,.085,.151,.152,.138,.146,locks,fleece);
  }
  if(!lod&&p.role==='Ruth') {
    for(const k of side){
      B(k*.057,0,-.131,.095,.058,.015,0x463635);
      B(k*.057,0,-.14,.084,.043,.013,0x627985,'glass');
    }
    B(0,.008,-.123,.058,.008,.008,ink);
  }
  if(cap) {
    E(0,.108,.016,.302,.22,.301,accent,fleece);
    C(0,.083,.015,.315,.069,.307,accent,fleece);
    if(hero&&!lod){
      B(-.017,.079,-.14,.049,.038,.006,cream,fleece);
      C(0,.057,.015,.317,.011,.309,0x933526,fleece);
    }
  }
  pop(); pop();
  if(umbrella) {
    // Pivot at the wrist so the canopy follows the upper body in the rain.
    push(sway,hip*h,0,-.14*walk,-.075-.185*run+nod,.035*walk);
    push(.247+.023*amt,.31*h,-.234*h,0,.024+.167*run,-.048*walk-.045);
    C(0,.324,0,.018,.913,.018,ink,chrome);
    K(0,.772,0,1.175,.291,1.175,hero?0x364254:accent,fleece);
    C(0,.915,0,.031,.104,.031,boots,fleece);
    if(!lod){
      C(0,-.014,0,.038,.167,.038,boots,fleece);
      for(let i=0;i<10;i++) {
        push(0,.627,0,i*tau/10);
        B(.287,.14,0,.648,.012,.013,0x524f55,chrome,0,0,-.461);
        pop();
      }
    }
    pop();pop();
  }
  pop();
}
const sizes={pixo:[1.60,3.565,1.47],hatch:[1.76,4.04,1.46],estate:[1.83,4.66,1.54],van:[2,5.36,2.33],taxi:[1.88,4.58,1.57],bus:[2.52,10.7,4.22]};
const size=type=>sizes[type]||sizes.hatch;
const bodies=[0x333a43,0xa72c2b,0xf0eae0,0x385878,0x949b9c,0x324544,0x29262f,0x457090,0xb9b6aa,0x872e42,0x56576b,0x2b3643,0xc5b694,0x969da5];
const plates=['BJ17 NRV','CV06 TPE','LM15 OJJ','BF59 SKP','GY11 DSN','WG64 BRW','KS08 BUK','LM18 VDA','LA61 MGL','BG67 EPC','WB53 RUE','YS62 PWL'];
const tyre=0x17191b,hub=0xa5a7a5,rim=0x53575c,glass=0x293944;
function car(car,lod=0) {
  const {box:B,cyl:C,push,pop,sign:S,ball:E}=G;
  const {type,x,z,yaw,brake,lights,interior}=car;
  const pixo=type==='pixo', bus=type==='bus', van=type==='van', taxi=type==='taxi', estate=type==='estate';
  const n=(car.seed||0)>>>0;
  const [w,l,h]=size(type), W=w/2,L=l/2;
  const medical=van&&car.service==='medical';
  const paint=car.color??(medical?0xd5dd42:bus?0xece7da:van?0xe7e8dd:taxi?0x222329:bodies[n%bodies.length]);
  const head=lights?0xffebc0:0xbecacf, tail=brake?0xff4526:(lights?0xd82d1c:0x931b14);
  const hm=lights?'lit':chrome,tm=brake||lights?'lit':chrome;
  const r=bus?.507:van?.379:pixo?.279:.324, axle=bus?2.94:van?1.61:pixo?1.18:.303*l;
  G.shadow(x,.029,z,w*1.2,l*1.06,yaw||0);
  push(x,car.y||0,z,(yaw||0)+(car.swerve||0));
  if(lod>1){
    B(0,.53,0,w,.68,l,paint,chrome);
    B(0,h/2+.37,.23,w*.91,h-.8,l*(bus?.963:van?.86:.665),glass,dark);
    B(0,h-.047,.27,w*.906,.098,l*(bus?.966:van?.851:.601),paint,chrome);
    B(0,.236,0,w*.88,.294,l*.811,tyre);
    if(bus) B(0,2.55,0,w,.49,l,0x234374);
    for(const k of side){
      B(.76*W*k,.586,-L,.319,.155,.038,head,hm);
      B(.76*W*k,.644,L,.316,.181,.038,tail,tm);
    }
    pop(); return;
  }
  // Keep the wheels on the ground while the sprung mass leans over them.
  for(const k of side) for(const j of side) {
    const wz=axle*j+(bus?.49:0);
    if(!lod){
      C((W-.046)*k,r+.021,wz,r*2.222,.107,r*2.258,0x0c0f12,'plain',0,0,pi/2);
      C((W-.043)*k,r+.004,wz,r*1.982,.122,r*1.996,tyre,'plain',0,0,pi/2);
    }
    push((W-.083)*k,r,wz,j<0?car.steer||0:0,car.spin||0);
    C(0,0,0,2*r,.224,2*r,tyre,'plain',0,0,pi/2);
    if(pixo&&k===1&&j===1){
      C(.115,0,0,.35,.022,.35,0x343538,chrome,0,0,pi/2);
      C(.134,0,0,.106,.027,.106,0x655747,chrome,0,0,pi/2);
      pop();continue;
    }
    C(k*.114,0,0,r*1.244,.026,r*1.244,hub,chrome,0,0,pi/2);
    if(!lod){
      C(k*.129,0,0,r*1.015,.019,r*1.015,rim,chrome,0,0,pi/2);
      for(let a=0;a<3;a++) B(k*.139,0,0,.017,r*1.141,r*.117,hub,chrome,0,a*pi/3);
      C(k*.152,0,0,r*.426,.023,r*.426,hub,chrome,0,0,pi/2);
    }
    pop();
  }
  push(0,car.bounce||0,0,0,car.pitch||0,car.roll||0);
  B(0,.24,0,w*.845,.194,l*.912,tyre);
  if(bus) doubleDecker(car,lod,w,l,h,paint);
  else {
    const sill=van?1.092:.878, top=h-.078;
    const start=-L+(van?.47:pixo?.782:1.019), end=L-(taxi?.76:van?.043:.19);
    const F=start+(van?.53:pixo?.721:.643), R=end-(taxi?.501:van?0:.269);
    const gw=w-.134, y=(sill+top)/2, gy=top-sill;
    const X=gw*.5, taper=van?.022:taxi?.105:.088, T=X-taper;
    function pillar(x1,z1,x2,z2,width,depth,col) {
      const dz=z2-z1,dx=x2-x1;
      B((x1+x2)*.5,y,(z2+z1)*.5,width,Math.hypot(dx,gy,dz)+.048,depth,col,chrome,0,Math.atan2(dz,gy),-Math.atan2(dx,Math.hypot(gy,dz)));
    }
    function pane(a,b,c,d){G.tri(a,b,c,glass,dark);G.tri(a,c,d,glass,dark)}

    B(0,.54,0,w,.61,l-.24,interior?tyre:paint,chrome);
    B(0,.542,0,w-.173,.483,l,interior?tyre:paint,chrome);
    B(0,.783,(start-L)/2,w-.087,.082,L+start-.1,paint,chrome,0,-.08);
    if(!interior)B(0,(.76+sill)/2,(L+start)/2-.076,w-.034,sill-.73,L-start,paint,chrome);
    if(!interior&&!lod) {
      pane([-X,sill,start],[X,sill,start],[T,top,F],[-T,top,F]);
      if(!van) pane([X,sill,end],[-X,sill,end],[-T,top,R],[T,top,R]);
      for(const k of side) pane([k*X,sill,start],[k*X,sill,end],[k*T,top,R],[k*T,top,F]);
    } else if(!interior){
      B(0,y,(F+R)/2,gw,gy,R-F+.019,glass,dark);
      B(0,y,(F+start)/2,gw,Math.hypot(gy,F-start),.051,glass,dark,0,Math.atan2(F-start,gy));
      if(!van) B(0,y,(R+end)/2,gw,Math.hypot(gy,end-R),.047,glass,dark,0,Math.atan2(R-end,gy));
    }
    B(0,h-.047,(F+R)/2,(lod?gw:2*T)+.048,.094,R-F+.114,paint,chrome);
    if(!lod&&!van) {
      B(0,h-.046,R+.086,T*2+.052,.079,.16,paint,chrome,0,.071);
      B(0,sill-.032,end-.012,w-.159,.059,.154,paint,chrome,0,.065);
      // Rear wiper and the inset handle above the registration.
      push(0,sill,end,0,Math.atan2(R-end,gy));
      const sweep=car.wet>.12?.5-.5*cos((clock||0)*2.3):0;
      const angle=-.137-sweep*.72;
      B(.081-.229*cos(angle),.073-.229*sin(angle),.021,.489,.019,.02,tyre,'plain',0,0,angle);
      B(.081,.073,.024,.058,.034,.036,rim,chrome);
      pop();
      B(0,.468,L+.012,.599,.16,.034,tyre);
      E(0,.689,L+.023,.095,.084,.028,hub,chrome);
      E(0,.689,L+.034,.073,.063,.014,rim,chrome);
      B(0,.341,L-.017,w-.111,.117,.124,paint,chrome);
      B(0,.214,L-.03,w-.184,.146,.103,tyre);
      B(0,.212,-L+.035,w-.203,.099,.112,tyre);
    }
    if(van){
      B(0,y,(R+start+1.24)/2,w-.02,gy+.103,R-start-1.204,paint,chrome);
      if(!lod) {
        B(0,h+.012,(F+R)/2,w-.345,.035,R-F-.63,paint,chrome);
        B(0,(h+.324)/2,L,.022,h-.391,.013,rim);
        B(.094,1.092,L+.01,.144,.045,.029,tyre);
      }
    }
    if(medical){
      // A non-emergency patient transport van, sharing normal traffic rules.
      B(0,h+.078,F+.39,1.35,.12,.321,0x376ca1,chrome);
      for(const k of side){
        B(W*k,.92,.093,.044,.348,l-.53,0x267551);
        if(!lod){
          for(let i=0;i<7;i++)B(W*k,.91+(i%2?1:-1)*.085,-1.99+i*.69,.052,.177,.69,0xe4df49);
          S(W*k,1.639,.997,2.744,.277,'PATIENT TRANSPORT',paint,0x185839,-k*pi/2);
          if(k===1)S(0,1.67,L+.022,1.492,.21,'AMBULANCE',paint,0x185839,pi);
          for(let i=0;i<4;i++)B(k*.431,.958+.174*i,L+.025,.951,.088,.021,0xde4a2e,chrome,0,0,k*.336);
        }
      }
    }
    if(taxi) {
      B(0,h+.083,.034,.61,.164,.193,0xeac745,'lamp');
      if(!lod) S(0,h+.083,-.066,.479,.143,'TAXI',0xeac745,tyre);
    }
    if(estate){
      for(const k of side) B(.679*k,h+.044,.553,.057,.074,2.39,rim,chrome);
    }
    B(0,.571,-L,.819,.187,.045,ink);
    B(0,.324,-L,w*.793,.106,.046,tyre);
    B(0,.299,L,w*.763,.117,.04,rim);
    if(!lod){
      B(0,.608,-L-.03,.842,.019,.025,hub,chrome);
      E(0,.59,-L-.056,.118,.09,.024,hub,chrome);
      B(0,.599,L,.193,.045,.052,hub,chrome);
      B(0,.249,L,.598,.067,.025,tyre);
      C(-.497,.164,L-.11,.111,.266,.111,hub,chrome,0,pi/2);
      C(-.497,.164,L+.028,.082,.009,.082,tyre,'plain',0,pi/2);
      if(!van) B(0,h-.091,R+.067,.466,.041,.074,tail,tm);
      B(0,sill-.022,end-.037,w-.093,.057,.216,paint,chrome);
    }
    for(const k of side) {
      const cut=k*(lod?X:T);
      pillar(X*k,start,cut,F,.079,.082,paint);
      pillar(X*k,end,cut,R,van?.094:.129,.147,paint);
      pillar(X*k,start+1.236,cut,start+1.236,.061,.095,tyre);
      B((W+.05)*k,sill+.07,start+.151,.235,.114,.162,paint,chrome);
      B((W-.268)*k,.641,-L+.025,.358,.158,.09,head,hm,0,-.062,k*-.103);
      B((W-.217)*k,.704,L-.023,.267,van?.484:.174,.117,tail,tm);
      if(car.blink===k){
        B((W-.133)*k,.698,-L-.041,.104,.07,.035,0xff9b1b,'lit');
        B((W-.149)*k,.727,L+.057,.122,.076,.034,0xff9b1b,'lit');
      }
      if(!lod){
        if(!van){
          B((W-.084)*k,.664,L-.104,.135,.176,.168,tail,tm);
          B((W-.307)*k,.733,L+.045,.211,.057,.016,tail,tm,0,0,-.08*k);
          B((W-.173)*k,.682,L+.046,.184,.039,.015,car.brake?0xffc8a2:0xc9a28e,car.brake?'lit':chrome);
          B((W-.253)*k,.288,L+.049,.175,.039,.015,0x85252a,chrome);
          B((W-.292)*k,.513,L+.021,.009,.162,.013,rim,chrome,0,0,-.236*k);
          B((W-.159)*k,.631,-L+.037,.22,.13,.153,head,hm,-.449*k);
          B((W-.271)*k,.312,-L-.009,.186,.041,.013,head,hm);
        }
        B(k*X,sill-.002,(start+end)/2,.117,.028,end-start,rim,chrome);
        B(W*k,.339,.007,.027,.068,l*.44,rim);
        B(W*k,.706,start+1.018,.029,.039,.174,hub,chrome);
        B(W*k,.56,start+1.213,.009,.591,.016,rim,chrome);
        if(!van) B(W*k,.706,start+1.912,.029,.039,.174,hub,chrome);
        B((W+.063)*k,sill+.072,start+.231,.164,.084,.013,glass,dark);
        B(k*(W-.223),.647,-L-.033,.254,.041,.017,head,hm);
        B(k*(W-.135),.7,-L-.025,.078,.062,.018,0xe29132,chrome);
        B(k*(W-.211),.603,L+.032,.161,.038,.017,car.speed<-.28?0xfff1ce:0xa9755b,car.speed<-.28?'lit':chrome);
      }
    }
    if(pixo&&!lod) {
      // The little five-door. Tall teardrop lamps, black grille, stub aerial,
      // a missing wheel trim and a parking sticker glimpsed through the glass.
      for(const k of side){
        E(k*.658,.801,L-.032,.192,.471,.193,tail,tm,0,-.28,-k*.13);
        E(k*.655,.824,L+.057,.131,.121,.041,0xcdb79f,chrome);
        E(k*.565,.748,-L+.069,.338,.218,.364,head,hm,k*.16,.47);
        B(k*.748,.966,1.125,.07,.33,.046,tyre,chrome,0,.22);
      }
      B(0,.353,-L-.046,.724,.158,.025,tyre);
      B(0,.574,-L-.031,.703,.04,.052,hub,chrome);
      C(.062,h+.116,-.124,.023,.31,.023,tyre,'plain',0,.53);
      B(-.41,1.112,end-.085,.196,.084,.037,0xfde098,'plain',0,-.4);
      S(-.36,.651,L+.054,.253,.082,'P I X O',paint,cream,pi);
      S(.37,.649,L+.054,.247,.069,'NISSAN',paint,cream,pi);
    }
    if(interior) cockpit(w,h,start,van,car);
  }
  if(!lod){
    const plate=plates[n%plates.length];
    S(0,bus?.612:.463,-L-.052,.497,.119,plate,0xf2f0df,tyre);
    S(0,bus?.55:.471,L+.048,.514,.119,plate,0xffc52e,ink,pi);
  }
  pop(); pop();
}
function cockpit(w,h,start,van,car) {
  const {box:B,cyl:C,push,pop}=G;
  const dx=.355*w/1.75, dash=van?1.03:.856;
  B(0,dash-.11,start+.138,w-.082,.252,.436,0x252831);
  B(dx,dash+.014,start+.276,.479,.117,.245,tyre);
  B(0,dash-.051,start+.36,.311,.128,.047,0x1c353c,'lamp');
  for(const k of side){
    C(dx+.091*k,dash+.027,start+.403,.139,.028,.139,0x456068,'lamp',0,pi/2);
    B(dx+.091*k,dash+.028,start+.42,.014,.102,.012,0xec633d,'lit',0,0,k*(car.speed||0)*.088);
    B(k*.374,dash-.184,.14,.4,.619,.216,0x373943,fleece,0,.093);
  }
  push(dx,dash-.021,start+.537,0,.322,-(car.steer||0)*2.55);
  for(let i=0;i<14;i++) B(.17*sin(i*tau/14),.17*cos(i*tau/14),0,.086,.031,.034,tyre,'plain',0,0,-i*tau/14);
  B(0,0,0,.337,.048,.038,rim);
  B(0,0,0,.123,.093,.062,ink);
  pop();
}
function doubleDecker(car,lod,w,l,h,paint) {
  const {box:B,sign:S}=G;
  const W=w/2,L=l/2, blue=0x184171, orange=0xef8137;
  B(0,.739,0,w,1.023,l,blue,chrome);
  B(0,1.774,0,w-.025,1.19,l-.034,glass,dark);
  B(0,2.564,0,w,.549,l,paint,chrome);
  B(0,3.437,0,w-.024,1.303,l-.029,glass,dark);
  B(0,4.107,0,w,.212,l,paint,chrome);
  B(0,.84,0,w+.021,.15,l+.021,orange);
  B(0,1.03,0,w+.022,.184,l+.019,paint);
  B(0,2.549,-L,.022+w,.492,.041,tyre);
  B(0,.694,-L,.884,.259,.036,tyre);
  B(0,2.618,L-.064,w+.013,2.762,.162,paint,chrome);
  B(0,1.748,L+.012,1.371,.729,.033,blue);
  for(const k of side){
    B((W-.273)*k,.673,-L,.416,.212,.066,car.lights?cream:hub,car.lights?'lit':chrome);
    B((W-.195)*k,.726,L,.183,.443,.039,car.brake?0xff4329:0xa72924,car.brake||car.lights?'lit':chrome);
    B(k*(W-.049),2.61,-L+.043,.126,2.92,.143,blue,chrome);
    for(let i=0;i<6;i++) B(k*(W-.034),2.576,-L+1.65+i*1.481,.077,2.92,.075,blue,chrome);
    if(!lod) {
      // Passengers seen through smoked glass, just inside each mullion.
      for(let seat=0;seat<10;seat++){
        const seed=(car.seed||0)+seat*11+(k+1)*3;
        if(seed%5>2)continue;
        const z=-L+2.181+(seat%5)*1.481, y=seat<5?1.72:3.412;
        G.ball(k*(W-.011),y,z,.026,.258,.29,0x202b36,dark);
        G.ball(k*(W-.012),y-.187,z,.026,.215,.423,seed%2?0x405066:0x283648,dark);
      }
      B(k*(W+.13),2.215,-L+.13,.362,.044,.059,tyre);
      B(k*(W+.236),2.039,-L+.126,.167,.351,.135,tyre);
      for(let j=0;j<2;j++) B(k*W,2.103+j*1.719,0,.011,.039,l-.093,rim,chrome);
      for(let i=0;i<7;i++) B(k*W,1.323,L-.937+i*.084,.015,.659,.04,tyre);
      S(k*(W+.016),2.568,.3,5.6,.394,'your campus • your town',blue,cream,k*-pi/2);
    }
  }
  B(-W,.993,-L+.928,.033,1.49,1.242,glass,dark);
  if(!lod){
    for(let i=0;i<3;i++) B(-W-.015,1.249,-L+.33+.586*i,.037,2.051,.062,tyre);
    for(let i=0;i<4;i++) B(0,.265+.046*i,L+.009,1.827,.023,.039,rim,chrome);
    B(.57,1.412,-L,.416,.34,.046,0x24384c);
    G.ball(.57,1.689,-L,.219,.278,.087,0x966a50);
    for(const k of side) B(.57*k,1.429,-L-.03,.923,.032,.025,tyre,'plain',0,0,.211*k);
    S(0,2.539,-L-.028,2.19,.379,(car.route||'U1')+'  '+(car.destination||'University'),tyre,0xffbd44);
    S(.784,3.456,L+.024,.711,.404,car.route||'U1',tyre,0xffbd44,pi);
    S(0,1.748,L+.031,1.311,.603,'give way',blue,cream,pi);
  }
}
// wheelbase, standing acceleration, drag-limited speed, service brake, front lock, spring rate
const tune={pixo:[2.36,3.11,34,8.5,.658,10],hatch:[2.48,4.31,41,9.7,.598,11],estate:[2.82,4.66,48,9.4,.567,9],
  taxi:[2.73,3.82,43,8.9,.64,9],van:[3.24,3.26,35,8.1,.52,8],bus:[5.88,1.86,25,6,.5,6]};
const approach=(x,y,step)=>x+clamp(y-x,-step,step);
const sqDist=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2;
const traffic=[], people=[];
function drive(c,input,dt,blocked) {
  if(!(dt>0)) return;
  const [wb,power,maximum,braking,lock,spring]=tune[c.type]||tune.hatch;
  const [w,l]=size(c.type),r=w*.478, reach=l*.5-r;
  const wet=clamp(c.wet||0), dirt=!!c.offroad;
  const hand=!!input.handbrake, steer=+!!input.right-+!!input.left;
  let x=c.x,z=c.z,yaw=c.yaw||0,v=c.speed||0,turn=c.steer||0;
  const n=Math.ceil(dt*60), t=dt/n;
  function hits(X,Z,R,station) {
    if(blocked(X,Z,R)) return true;
    for(let i=0;i<traffic.length;i++){
      const a=traffic[i], dx=X-a.x,dz=Z-a.z;
      if (dx*dx+dz*dz>20) continue;
      const [W,L]=size(a.type),s=sin(a.yaw),u=cos(a.yaw);
      const gap=Math.max(0,abs(dx*u+dz*s)-W*.5);
      const end=Math.max(0,abs(dz*u-dx*s)-L*.5);
      const separation=gap*gap+end*end;
      if (separation<R*R) {
        // A moving neighbour can intrude slightly between physics steps.
        // Permit an input which separates an existing contact. Reject any
        // new contact and anything which would deepen the overlap.
        const bx=x+sin(yaw)*station-a.x,bz=z-cos(yaw)*station-a.z;
        const oldSide=Math.max(0,abs(bx*u+bz*s)-W*.5);
        const oldEnd=Math.max(0,abs(bz*u-bx*s)-L*.5);
        const before=oldSide*oldSide+oldEnd*oldEnd;
        if(separation>before+1e-10 || (before===0&&dx*dx+dz*dz>bx*bx+bz*bz))continue;
        a.speed=0;a.hold=.8;
        return true;
      }
    }
    return false;
  }
  function crash(X,Z,heading){
    const S=sin(heading), U=cos(heading), m=Math.ceil(reach/r);
    for(let i=-m;i<=m;i++){
      if(hits(X+S*reach*i/m,Z-U*reach*i/m,r,reach*i/m)) return true;
    }
    return false;
  }
  c.handbrake=hand;
  for(let i=0;i<n;i++){
    const speed=abs(v), prev=v;
    const grip=(1-.24*wet)*(dirt?.58:1);
    const target=steer*lock/(1+speed*speed*.0037), rate=steer&&steer*turn>=0?1.51:2.24;
    turn=approach(turn,target,t*rate/(1+.04*speed));
    const dir=+!!input.gas-+!!input.brake;
    const brake=hand || (input.gas && input.brake) || dir*v<-.08;
    c.brake=!!(brake || (input.brake && v>=0));
    if(brake) v=approach(v,0,t*braking*grip*(hand?.83:1));
    else if(dir){
      const ratio=speed/(dir>0?maximum:7.8), torque=dir>0?power:power*.64;
      v+=t*dir*torque*(1-ratio*ratio)*(dirt?.78:1);
    }
    v=approach(v,0,t*(.223+(dir?0:.413)+speed*.012+(dirt?.042*speed*speed:0)));
    const yawMax=9.7*grip/Math.max(5,speed);
    const yawRate=clamp(v/wb*Math.tan(turn),-yawMax,yawMax)*(hand?1.68:1);
    const heading=yaw+yawRate*t, middle=yaw+yawRate*t*.5;
    // Rear wheels trail the turn. A locked rear axle can step out further.
    c.slip=approach(c.slip||0,hand?-.44*steer*clamp(speed/9):0,t*(hand?2.6:1.7));
    const travel=middle+c.slip+.33*turn*clamp(1-speed/24);
    const X=x+sin(travel)*v*t, Z=z-cos(travel)*v*t;
    c.bump=approach(c.bump||0,0,t*2.81);
    if(v!==0 && crash(X,Z,heading)){
      // Allow backing away with the wheel turned at a corner.
      if(abs(v)<3 && !crash(X,Z,yaw)){x=X;z=Z;turn*=.81}
      else {
        c.bump=Math.max(c.bump,clamp(speed/13));c.brake=true;
        v=speed>1.5?-.152*v:0;c.slip=0;
      }
    } else { x=X;z=Z;yaw=heading; }
    c.spin=((c.spin||0)-v*t/(c.type==='van'?.379:c.type==='pixo'?.279:.324))%tau;
    const pitch=clamp((v-prev)/t,-13,7)*.0033, roll=clamp(yawRate*v,-11,11)*(c.type==='van'?.008:.0049);
    for(const axis of ['pitch','roll']){
      const val=c[axis]||0, key=axis+'Rate', aim=axis==='pitch'?pitch:roll;
      const velocity=(c[key]||0)+t*((aim-val)*spring*spring-1.31*spring*(c[key]||0));
      c[key]=velocity; c[axis]=val+velocity*t;
    }
  }
  c.x=x;c.z=z;c.yaw=yaw;c.speed=v;c.steer=turn;
  c.bounce=.025*c.bump+(dirt?.014:.003)*sin(c.spin*2)*clamp(abs(v)*.14);
}
// Local simulation. A road has two directed lanes, a roundabout just the
// clockwise one supplied by the atlas. A timetable influences demand, while
// individual agents keep continuous positions until well outside draw range.
let nodes,links,goals,plazas,rng,clock,spawnAt,last;
function init(atlas,graph) {
  traffic.length=people.length=0;
  rng=G.rand(20181018);clock=spawnAt=0;last=null;
  nodes=new Map();links=[];goals=[];plazas=[];
  const gates=new Map();
  const signals=new Set(atlas.signals.map(p=>p.join(',')));
  for(const n of graph){
    nodes.set(n,{n,x:n.x,z:n.z,cars:[],walk:[],signal:signals.has(n.x+','+n.z),ring:false,until:0});
  }
  for(const v of nodes.values()) for(const e of v.n.edges) {
    const u=nodes.get(e.to), road=e.road, kind=road.kind;
    if(!u||kind==='rail'||v===u||e.len<.05) continue;
    const ring=kind==='roundabout';
    if(ring && !road.points.some((p,i)=>i&&p[0]===u.x&&p[1]===u.z&&road.points[i-1][0]===v.x&&road.points[i-1][1]===v.z)) continue;
    const dx=(u.x-v.x)/e.len, dz=(u.z-v.z)/e.len;
    const path=kind==='path', walk=path||kind==='street'||kind==='bridge';
    const lane=ring?0:kind==='motorway'?road.width*.363:clamp(road.width*.217,1.46,2.05);
    const speed=ring?6.9:kind==='motorway'?26:kind==='rural'?18:kind==='bridge'?10:road.width>8?11.7:8.8;
    const q={a:v,b:u,len:e.len,road,dx,dz,lane,yaw:Math.atan2(dx,-dz),path,walk,ring,speed};
    const key=v.n.id<u.n.id?v.n.id+','+u.n.id:u.n.id+','+v.n.id;
    if(!gates.has(key))gates.set(key,{until:0});
    q.pass=gates.get(key);
    if(!path)v.cars.push(q);
    if(road.width>=12)v.wide=u.wide=true;
    if(walk)v.walk.push(q);
    if(path&&road.width>17&&v.n.id<u.n.id)plazas.push(q);
    if(ring)v.ring=u.ring=true;
    links.push(q);
  }
  for(const v of nodes.values()){
    v.setback=v.ring?5.3:v.wide?11.3:v.signal?10.65:9.3;
    // Acute forks need extra clearance for an outward turn across the
    // approaching lane, especially Queens Road by Coventry station.
    if(v.cars.length>2)for(const a of v.cars)for(const b of v.cars){
      if(a===b)continue;
      const angle=abs(delta(a.yaw,b.yaw));
      if(angle<1.06)v.setback=Math.max(v.setback,Math.min(18,(a.lane+b.lane+2.24)/sin(angle)+4.38));
    }
  }
  for(const goal of atlas.pois.concat(atlas.stops)){
    let at=null,dist=Infinity;
    for(const v of nodes.values()){
      if(!v.walk.length)continue;
      const d=sqDist(v,goal);
      if(d<dist){at=v;dist=d}
    }
    if(at)goals.push({name:goal.name,text:goal.name+' '+(goal.kind||'stop'),at});
  }
}
// Offset to the left looking along the direction of travel.
function along(e,d,offset=e.lane) {
  return [e.a.x+e.dx*d+e.dz*offset,e.a.z+e.dz*d-e.dx*offset];
}
function nextRoad(e) {
  const exits=e.b.cars;
  if(exits.length<2)return exits[0];
  let best=0, out;
  for(const j of exits){
    if(j.b===e.a)continue;
    const straight=cos(j.yaw-e.yaw)>.83;
    const chance=rng()**(e.ring?1:straight?3:1);
    if(chance>=best){best=chance;out=j}
  }
  return out||exits[0];
}
// Fit a tangent-continuous cubic through the two lane centres. Urban kerbs
// produce tight left turns and broad right turns. A dead end gets a bulb.
function route(c,e,s) {
  const j=nextRoad(e);
  if(!j){c.gone=true;return}
  const bend=abs(delta(e.yaw,j.yaw)),turnBack=j.b===e.a;
  const d=turnBack?3.4:e.ring&&j.ring?1.65:6.9;
  const start=Math.min(e.len*.446,d),end=Math.min(j.len*.446,d);
  const [x,z]=along(e,e.len-start), [X,Z]=along(j,end);
  const chord=Math.hypot(X-x,Z-z), arm=turnBack?3.41:chord*(.334+.035*bend);
  c.e=e;c.next=j;c.s=s;c.cut=e.len-start;c.out=end;c.arrival=0;
  c.curve=[x,z,x+arm*e.dx,z+arm*e.dz,X-arm*j.dx,Z-arm*j.dz,X,Z];
  c.span=Math.max(.2,turnBack?7.29:chord*(1+.052*bend*bend));
  c.cornerSpeed=turnBack?2.7:bend>.68?4.6:bend>.36?8.35:Math.min(e.speed,j.speed);
}
function pose(c,dt) {
  const old=c.yaw, e=c.e;
  if(c.s<=c.cut) {
    const d=e.lane-(c.offset||0);
    c.x=e.a.x+e.dx*c.s+e.dz*d;
    c.z=e.a.z+e.dz*c.s-e.dx*d;
    c.yaw=e.yaw;
  } else {
    const t=clamp((c.s-c.cut)/c.span),u=1-t;
    const [a,b,x,z,X,Z,A,B]=c.curve;
    const p=a*u*u+2*x*u*t+X*t*t, q=b*u*u+2*z*t*u+Z*t*t;
    const r=x*u*u+2*X*u*t+A*t*t, s=z*u*u+2*Z*u*t+B*t*t;
    c.x=p*u+r*t; c.z=q*u+s*t;
    c.yaw=Math.atan2(r-p,q-s);
  }
  const rate=dt?delta(old,c.yaw)/dt:0;
  c.steer=clamp(rate*.31,-.5,.5);c.roll=clamp(rate*c.speed*.009,-.06,.06);
}
function blockDistance(v){return v.setback}
function allowed(c,remaining) {
  const {e,next}=c,v=e.b;
  if(e.ring||(!v.signal&&!v.ring&&v.cars.length<=2))return true;
  if(remaining<v.setback+1.75&&!c.arrival)c.arrival=clock;
  if(v.signal && window.signal(v.n,e.yaw,hourNow)!=='green')return false;
  // At the give-way line, circulating traffic has priority.
  if(v.ring){
    for(const o of traffic){
      if(o!==c&&o.e.ring&&sqDist(o,v)<132)return false;
    }
    return true;
  }
  const opposite=v.owner&&cos(v.ownerYaw-e.yaw)<-.94&&cos(next.yaw-e.yaw)>.91&&v.through;
  if(v.until>clock&&v.owner!==c&&!opposite)return false;
  if(remaining<=blockDistance(v)+2 && !opposite){
    if(v.owner!==c||v.until<=clock)for(const o of traffic) {
      if(o===c||o.e.b!==v||!o.arrival||o.s>=o.cut||o.e.len-o.s<v.setback-.1)continue;
      if(v.signal&&window.signal(v.n,o.e.yaw,hourNow)!=='green')continue;
      if(!c.arrival||o.arrival<c.arrival)return false;
    }
    v.owner=c;v.ownerYaw=e.yaw;v.through=cos(next.yaw-e.yaw)>.91;v.until=clock+.42;
  }
  return true;
}
let hourNow;
function motor(c,dt,ctx) {
  const e=c.e, remaining=e.len-c.s, line=remaining-blockDistance(e.b);
  const S=sin(c.yaw),U=cos(c.yaw);
  let target=e.speed*c.temper*(1-.148*ctx.rain);
  target=Math.min(target,sqrt(c.cornerSpeed**2+5.85*Math.max(0,c.cut-c.s)));
  const near=size(c.type), front=near[1]/2;
  let offset=0, clearance=1e3;
  // Keep the junction reserved until the tail has actually cleared, including
  // time spent waiting for a crossing. A fixed timer can expire mid-turn.
  if(e.a.owner===c&&c.s<blockDistance(e.a))e.a.until=clock+.42;
  if(e.b.owner===c&&line<0)e.b.until=clock+.42;
  if(c.s<c.cut&&line>=-.09&&line<122&&!allowed(c,remaining)){
    target=Math.min(target,sqrt(7.6*Math.max(0,line)));
    clearance=Math.max(0,line);
    if(line<.19)target=0;
  }
  // Two parked cars opposite one another can leave just one clear lane.
  // Let the first approaching vehicle reserve the pinch point. Its followers
  // can proceed too, while the other side waits on the original centreline.
  function pass(o) {
    const dx=o.x-c.x,dz=o.z-c.z;
    const ahead=dx*S-dz*U;
    if(ahead< -5.6||ahead>19||c.s>c.cut||abs(cos(o.yaw-c.yaw))<.83)return;
    const side=dx*U+dz*S+c.offset;
    if(side>-.22||side< -2.6)return;
    const space=near[0]*.5+size(o.type)[0]*.5+side+.19;
    if(space<.005)return;
    if(space>e.lane-1.08){
      const g=e.pass;
      if(g.until>clock&&g.from!==e.a&&ahead>4.8){
        const gap=Math.max(0,ahead-9.5);
        target=Math.min(target,sqrt(6*gap));
        clearance=Math.min(clearance,gap);
        return;
      }
      if(ahead<17.7){g.from=e.a;g.until=clock+.36}
    }
    offset=Math.max(offset,Math.min(e.lane-.03,space)*clamp((19-ahead)/10));
    target=Math.min(target,6.9);
  }
  function obstacle(o,human) {
    if(c===o)return;
    if(e.b.owner===c&&e.b.until>clock&&o.e?.b===e.b&&e.a!==o.e.a&&o.s<o.cut)return;
    if(e.a.owner===c&&e.a.until>clock&&o.e?.b===e.a&&o.s<o.cut)return;
    const dx=o.x-c.x,dz=o.z-c.z;
    if(abs(dx)>55||abs(dz)>55)return;
    const ahead=dx*S-dz*U;
    if(ahead<.02||ahead>48)return;
    const side=dx*U+dz*S;
    const dims=human?null:size(o.type);
    const turning=!human&&o.parked===false;
    const co=turning?abs(cos(c.yaw-o.yaw)):1,si=turning?abs(sin(c.yaw-o.yaw)):0;
    const sideReach=near[0]*.5+(human?.415:(co*dims[0]+si*dims[1])*.5)+.125;
    if(abs(side)>=sideReach)return;
    // A pair of stopped cars at a bend can see each other forever. If they
    // are offset, allow each to creep past on its left once both have yielded.
    if(!human&&o.e&&c.waited>1.25&&cos(c.yaw-o.yaw)<-.9&&side>.74){
      offset=Math.min(offset,-.44);target=Math.min(target,1.9);return
    }
    const gap=ahead-front-(human?.37:(si*dims[0]+co*dims[1])*.5);
    const closing=human?0:Math.max(0,(o.speed||0)*cos(c.yaw-o.yaw));
    const following=Math.min(13,1.9+c.speed*.71);
    if(gap<following+.6*c.speed) target=Math.min(target,Math.max(0,closing+(gap-following)*.95));
    if(gap<1.1)target=0;
    clearance=Math.min(clearance,Math.max(0,gap-.26));
  }
  for(const o of traffic)obstacle(o,false);
  for(const o of ctx.nearby)if(o.parked)pass(o);else obstacle(o,false);
  if(ctx.player)obstacle(ctx.player,true);
  for(const p of people)if(p.crossing||p.e.path)obstacle(p,true);
  const prev=c.offset;
  c.offset=approach(c.offset,offset,dt*1.62);
  const angle=Math.atan2(c.offset-prev,dt*Math.max(6,c.speed));
  c.swerve=approach(c.swerve||0,angle,.55*dt);
  if(c.hold>0){c.hold-=dt;target=0}
  const turn=delta(e.yaw,c.next.yaw);
  c.blink=remaining<19&&abs(turn)>.66&&((clock+c.seed%2)%.72<.36)?Math.sign(turn):0;
  c.wet=ctx.rain;
  c.lights=ctx.hour>16.97||ctx.hour<7.26||ctx.rain>.31;
  const v=approach(c.speed,target,dt*(target<c.speed?5.88:2.54));
  c.waited=v<.4?(c.waited||0)+dt:Math.max(0,(c.waited||0)-.14*dt);
  c.brake=v<c.speed-.01||v<.4;
  c.speed=Math.min(v,clearance/dt);
  const ds=c.speed*dt;c.s+=ds;c.spin=(c.spin-ds/.324)%tau;
  if(c.s>=c.cut+c.span)route(c,c.next,c.out+c.s-c.cut-c.span);
  pose(c,dt);
}
// Distances to a destination are shared by everyone going there. The queue
// revisits a node only after a shorter path to it has been found.
function costs(goal) {
  if(goal.cost)return goal.cost;
  const cost=goal.cost=new Map([[goal.at,0]]), q=[goal.at];
  for(let head=0;head<q.length;head++){
    const v=q[head];
    for(const e of v.walk){
      const d=cost.get(v)+e.len;
      if(cost.has(e.b)&&d>=cost.get(e.b))continue;
      cost.set(e.b,d);q.push(e.b);
    }
  }
  return cost;
}
function schedule(hour){
  if(hour<6.5||hour>=22.5)return /stop|station|student|halls|pub/i;
  if(hour<11)return /station|stop|math|science|library|university/i;
  if(hour<14)return /garden|piazza|centre|park|precinct|square|market/i;
  if(hour<18)return /arts|library|garden|street|campus|shop/i;
  return /union|pub|stop|village|square|arts|station|bar/i;
}
function destination(p) {
  const pref=schedule(hourNow);let best=0,goal;
  for(const g of goals){
    const d=sqDist(p,g.at);
    if(d<196||d>600*600)continue;
    const score=rng()*(pref.test(g.text)?1.9:1)/(1+d*.000011);
    if(score>best){best=score;goal=g}
  }
  p.goal=goal;p.destination=goal?.name||p.e.road.name;
}
function curb(p,e,k=p.k){
  if(e.path)return k*(e.road.width>6?e.road.width*(.08+.032*(p.seed%9)):e.road.width*.163);
  return k*(e.road.width*.5+p.margin);
}
function endDistance(e,node) {
  return Math.min(e.len*.28,e.path?.28:node.walk.length>2?7.2:2.46);
}
function walkTo(p,x,z) {
  p.tx=x;p.tz=z;
  const dx=x-p.x,dz=z-p.z, len=Math.hypot(dx,dz);
  p.ux=len?dx/len:0;p.uz=len?dz/len:0;p.dist=len;
}
function walkSegment(p,e) {
  p.e=e;p.cross=p.crossing=false;p.join=false;
  walkTo(p,...along(e,e.len-endDistance(e,e.b),curb(p,e)));
}
function walkTurn(p) {
  const v=p.e.b;
  if(!p.goal||p.goal.at===v){
    if(p.goal)p.rest=1.9+rng()*6;
    destination(p);
  }
  const cost=p.goal&&costs(p.goal);
  let best=Infinity,choice;
  for(const j of v.walk){
    if(j.b===p.e.a&&v.walk.length>1)continue;
    for(const k of side){
      const [x,z]=along(j,endDistance(j,v),curb(p,j,k)), gap=Math.hypot(x-p.x,z-p.z);
      // Prefer a nearby pavement and avoid walking diagonally through a box
      // junction. Straight crossings are staged parallel to the kerb.
      const diag=abs(p.x-x)>5&&abs(p.z-z)>5&&!j.path&&!p.e.path;
      const score=(cost?.get(j.b)??0)+gap*1.7+j.len+rng()*2+(diag?150:0);
      if(score<best){best=score;choice={j,k,x,z,gap}}
    }
  }
  if(!choice){p.gone=true;return}
  const {j,k,x,z,gap}=choice;
  p.next=j;p.k=k;p.join=true;p.cross=p.crossing=gap>6.4&&!j.path&&!p.e.path;
  p.wait=p.crossing;
  walkTo(p,x,z);
}
function stroll(p,dt,ctx){
  p.umbrella=ctx.rain>p.threshold;
  let rate=p.pace*(p.umbrella?1.14:1);
  if(p.wait){
    const v=p.e.b;
    if(!v.signal||window.signal(v.n,p.e.yaw,hourNow)==='green'){
      p.wait=false;
      for(const c of traffic){
        if(sqDist(c,p)<9*9&&c.speed>1.3){p.wait=true;break}
      }
    }
  }
  if(p.rest>0){p.rest-=dt;rate=0}
  if(p.wait)rate=0;
  if(p.dist<.03){
    if(p.join)walkSegment(p,p.next);else walkTurn(p);
  }
  // Give pedestrians on the same pavement a little room. Keep this shift
  // lateral to the current route so it cannot accumulate into route drift.
  let avoid=0;
  if(!p.join&&!p.wait&&p.dist>2) {
    for(const q of people){
      if(q===p)continue;
      const dx=q.x-p.x,dz=q.z-p.z;
      if(abs(dx)>3.8||abs(dz)>3.8)continue;
      const front=dx*p.ux+dz*p.uz;
      if(front<-.58||front>3.43)continue;
      const lateral=dx*p.uz-dz*p.ux;
      if(abs(lateral)>.72)continue;
      if(front>0&&front<1.55&&q.ux*p.ux+q.uz*p.uz>.86&&abs(lateral)<.46)rate=Math.min(rate,(q.speed??q.pace)*.8+.088);
      if(front>-.25)avoid=(lateral>.13?-.33:.33)*clamp((3.5-front)/1.95);
    }
  }
  if(ctx.player&&!p.wait&&sqDist(ctx.player,p)<11){
    const x=ctx.player.x-p.x,z=ctx.player.z-p.z;
    const front=x*p.ux+z*p.uz,lateral=x*p.uz-z*p.ux;
    if(front>-.66&&abs(lateral)<.66)avoid=lateral<0?.58:-.58;
  }
  p.avoid=approach(p.avoid||0,avoid,dt*.69);
  const step=Math.min(p.dist,rate*dt);
  p.speed=rate;
  p.phase=(p.phase+step*4.25+dt*(rate?.06:.46))%tau;
  const x=p.x+step*p.ux,z=p.z+step*p.uz;
  if(step>0){
    p.yaw+=clamp(delta(p.yaw,Math.atan2(p.ux,-p.uz)),-dt*4,dt*4);
    p.x=x;p.z=z;p.dist-=step;
  }
  const y=p.e.path?.032:p.crossing&&p.dist>1.29&&sqDist(p,p.e.b)<7.6**2?.017:.12;
  p.y=approach(p.y,y,dt*.65);
}
function nearbyLinks(ctx,radius){
  const cars=[],walk=[],r2=radius**2;
  let carMetres=0,footMetres=0;
  for(const e of links){
    const dx=ctx.x-e.a.x,dz=ctx.z-e.a.z;
    const along=dx*e.dx+dz*e.dz, side=dz*e.dx-dx*e.dz;
    if(abs(side)>radius||along<-radius||along>e.len+radius)continue;
    const half=sqrt(Math.max(0,r2-side*side));
    const a=Math.max(0,along-half),b=Math.min(e.len,along+half),len=b-a;
    if(len<4)continue;
    if(e.walk&&e.len>7){
      const factor=e.path?1.45:e.road.name==='The Parade'?3.2:e.road.width>8?1.35:1;
      footMetres+=len*factor;
      walk.push({e,a,b,sum:footMetres});
    }
    if(!e.path&&!e.ring&&e.len>21){
      const factor=e.road.kind==='motorway'?2.6:e.road.kind==='rural'?1.88:e.road.width>8?1.65:1;
      carMetres+=len*factor;
      cars.push({e,a,b,sum:carMetres});
    }
  }
  return {cars,walk,carMetres,footMetres};
}
function sample(list,total){
  const t=rng()*total;
  for(const item of list)if(item.sum>=t)return item;
  return list[list.length-1];
}
// Pairs pause on the wider pedestrian concourses before walking off
// separately. They join the same pavement graph as passers-by.
function gather(ctx,reset) {
  if(ctx.hour<8||ctx.hour>20.7||ctx.rain>.81)return;
  for(const e of plazas) {
    if(!reset&&e.again>clock)continue;
    const [x,z]=along(e,.46*e.len,e.road.width*.281*(e.a.n.id%2?1:-1));
    const d=(ctx.x-x)**2+(ctx.z-z)**2;
    if(d>111**2||d<(reset?4.5:29)**2)continue;
    const rand=G.rand((e.a.n.id+44)*3141+Math.floor(clock));
    for(const k of side){
      const p={x:x+k*e.dx*.83,z:z+k*e.dz*.83,seed:Math.floor(rand()*2147483647),
        social:true,k,margin:.72+rand()*.79,y:.034,phase:rand()*tau,threshold:.21+.37*rand(),
        yaw:e.yaw+(k>0?pi:0),speed:0,pace:1.17+.36*rand(),rest:15+rand()*5,destination:e.road.name};
      if(!ctx.blocked?.(p.x,p.z,.32)){walkSegment(p,e);people.push(p)}
    }
    e.again=clock+55;
  }
}
function populate(ctx,reset) {
  const {cars,walk,carMetres,footMetres}=nearbyLinks(ctx,183);
  const hour=ctx.hour;
  const commuters=(hour>=7&&hour<10)||(hour>=15.5&&hour<18.7);
  const day=hour>6.8&&hour<19.5;
  const flow=commuters?1.22:day?1:(hour<5.5?.31:.67);
  const demand=day?1:(hour>=19.5&&hour<22.6?.68:.27);
  const vehicles=carMetres?clamp(Math.round(carMetres/232*flow),3,Math.round(28*flow)):0;
  const pedestrians=footMetres?Math.min(Math.ceil(footMetres/151*demand),Math.round(52*demand)):0;
  // Retire only distant actors when the evening rush recedes.
  for(const [list,goal] of [[people,pedestrians],[traffic,vehicles]]){
    if(list.length<=goal)continue;
    let far=128**2,drop=-1;
    for(let i=0;i<list.length;i++){
      const d=sqDist(list[i],ctx);
      if(d>far){far=d;drop=i}
    }
    if(drop>=0)list.splice(drop,1);
  }
  for(let i=0;i<vehicles*4&&traffic.length<vehicles;i++){
    const {e,a,b}=sample(cars,carMetres);
    const s=a+(b-a)*rng();
    if(s<7||e.len-s<15)continue;
    const f=rng(), type=f<.51?'hatch':f<.755?'estate':f<.88?'taxi':'van';
    const c={type,seed:Math.floor(rng()*2147483647),temper:.8+rng()*.26,speed:e.speed*.576,spin:0,offset:0};
    if(type==='van'&&c.seed%7===0)c.service='medical';
    route(c,e,s);if(c.gone)continue;
    pose(c,0);
    if(sqDist(ctx,c)<(reset?10:106)**2||traffic.some(o=>sqDist(o,c)<121)||ctx.nearby.some(o=>sqDist(o,c)<(o.parked?225:74))) continue;
    traffic.push(c);
  }
  gather(ctx,reset);
  for(let i=0;i<pedestrians*4&&people.length<pedestrians;i++){
    const {e,a,b}=sample(walk,footMetres), d=a+rng()*(b-a);
    if(d<endDistance(e,e.a)||d>e.len-endDistance(e,e.b)) continue;
    const p={seed:Math.floor(rng()*2147483647),k:rng()<.5?1:-1,margin:.63+rng()*1.057,
      pace:1.04+rng()*.68,phase:rng()*tau,threshold:.1+rng()*.91,rest:rng()<.113?rng()*8:0};
    [p.x,p.z]=along(e,d,curb(p,e));p.yaw=e.yaw;p.y=e.path?.032:.12;
    if(sqDist(p,ctx)<(reset?2:95)**2||people.some(o=>sqDist(o,p)<2.2)||ctx.blocked?.(p.x,p.z,.22)) continue;
    walkSegment(p,e);destination(p);people.push(p);
  }
}
function prune(list,ctx,radius){
  for(let i=list.length-1;i>=0;i--) if(list[i].gone||sqDist(list[i],ctx)>radius*radius) list.splice(i,1);
}
function update(dt,ctx) {
  if(!links)return;
  const reset=!last||sqDist(ctx,last)>184*184;
  if(reset){traffic.length=people.length=0;spawnAt=0}
  last={x:ctx.x,z:ctx.z};clock+=dt;hourNow=ctx.hour;
  if(clock>=spawnAt) {
    prune(traffic,ctx,213);prune(people,ctx,196);
    populate(ctx,reset);spawnAt=clock+.65;
  }
  if(dt<=0)return;
  for(const p of people)stroll(p,dt,ctx);
  for(const c of traffic)motor(c,dt,ctx);
}
function draw(ctx) {
  for(const p of people){
    const d=sqDist(ctx,p);
    if(d<145**2)person(p,d<23**2?0:d<58**2?1:2);
  }
  for(const c of traffic){
    const d=sqDist(ctx,c);
    if(d<180**2)car(c,d<33**2?0:d<83**2?1:2);
  }
}
window.cast={person,size,car,drive,traffic,people,init,draw,update};
})();
