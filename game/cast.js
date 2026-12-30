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
  const t=p.phase||0, s=sin(t), c=cos(t), walk=amt*s, nod=.003*sin(t*.5+n);
  const y=p.y??.12, h=hero?1:(.91+(n%18)*.009);
  G.shadow(p.x,y+.014,p.z,.72,.71,p.yaw||0);
  push(p.x,y,p.z,p.yaw||0);
  if (lod>1) {
    for(const k of side) B(k*.1,.45*h,walk*k*.12,.149,.83*h,.18,pants,fleece,0,-k*walk*.38);
    C(0,1.13*h,0,.52,.65*h,.36,coat,fleece);
    E(0,1.595*h,0,.27,.33*h,.28,cap?accent:locks,fleece);
    if(p.umbrella) K(.13,2*h,0,1.16,.3,1.16,accent,fleece);
    pop(); return;
  }
  // Two equally long bones. Solve a knee in the sagittal plane, pole towards -Z.
  const hip=.898 + (.022+.024*run)*amt*(c*c-s*s), sway=.028*amt*c;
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
  const umbrella=p.umbrella && !hero;
  for(const k of side) {
    const x=.241*k, held=umbrella&&k===1;
    const swing=(.132+.119*run)*walk*k;
    const elbowY=.247+run*.057, elbowZ=held?-.02:.064-swing;
    const wristY=held?.343:.019+.068*abs(walk)+run*.17;
    const wristZ=held?-.234:elbowZ-.125-.098*run-swing*.4;
    limb(x,.49,0,elbowY,elbowZ,.147,coat);
    limb(x,elbowY,elbowZ,wristY,wristZ,.124,coat);
    if(!lod) E(x,(wristY-.035)*h,wristZ*h,.104,.132,.097,hero?boots:skin,fleece);
    if(!lod) E(x,elbowY*h,elbowZ*h,.14,.148,.14,coat,fleece);
  }
  if (hero || n%3) {
    const bag=hero?0xc58a32:coats[(n>>10)%coats.length];
    push(0,.299*h+amt*.014*cos(2*t),.202,.058*walk,.029*walk,-.056*walk);
    B(0,0,0,.325,.432*h,.18,bag,fleece);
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
  push(0,.691*h,-.017,.13*walk+.061*sin(.5*t+n),.066+.133*run+nod,-.022*walk);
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
  if(cap) {
    E(0,.098,.009,.297,.224,.282,accent,fleece);
    C(0,.076,.007,.299,.067,.288,accent,fleece);
    if(hero&&!lod) B(-.017,.079,-.14,.049,.038,.006,cream,fleece);
  }
  pop(); pop();
  if(umbrella) {
    C(.249,1.555*h,-.196,.018,.913*h,.018,ink,chrome);
    K(.249,1.995*h,-.196,1.175,.291,1.175,accent,fleece);
    C(.249,2.124*h,-.196,.031,.104,.031,boots,fleece);
  }
  pop();
}
const sizes={hatch:[1.76,4.04,1.46],estate:[1.83,4.66,1.54],van:[2,5.36,2.33],taxi:[1.88,4.58,1.57],bus:[2.52,10.7,4.22]};
const size=type=>sizes[type]||sizes.hatch;
window.cast={person,size};
})();
