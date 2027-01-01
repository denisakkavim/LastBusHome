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
// Garment and head profiles in metres. Share the smooth meshes across students
// and animation frames. Every ring records height, half-width, front and back.
function tailor(name,n,rings,squareness=1,modify,slope=1){
  const points=[],verts=[];
  function point(j,i){
    const [y,w,f,b]=rings[j],angle=tau*i/n,ca=cos(angle),sa=sin(angle);
    const a=x=>Math.sign(x)*abs(x)**squareness;
    const p=[w*a(sa),y,(f+b)*.5-(b-f)*.5*a(ca)];
    if(modify)modify(p,ca,sa,j);
    return p
  }
  const at=(j,i)=>points[j][(i+n)%n];
  const subtract=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
  for(let j=0;j<rings.length;j++)points.push(Array.from({length:n},(_,i)=>point(j,i)));
  // Use the central tangents either side of a vertex rather than assigning
  // each triangle a separate normal. The cheek and the chin flow together.
  for(let j=0;j<rings.length;j++)for(let i=0;i<n;i++){
    const [x,y,z]=subtract(at(j,i+1),at(j,i-1));
    const [u,v,w]=subtract(at(Math.min(j+1,rings.length-1),i),at(Math.max(j-1,0),i));
    const normal=[v*z-w*y,w*x-u*z,u*y-v*x];
    // Correct for a bone modelled at unit length before it is scaled.
    normal[1]*=slope;
    const l=Math.hypot(...normal)||1;
    at(j,i).push(...normal.map(q=>q/l));
  }
  for(let j=1;j<rings.length;j++)for(let i=0;i<n;i++){
    const a=at(j-1,i),b=at(j,i),c=at(j,i+1),d=at(j-1,i+1);
    verts.push(...a,...b,...c,...a,...c,...d);
  }
  G.define(name,verts);
}
tailor('outerwear',12,[
  [-.29,.025,-.016,.016],[-.28,.194,-.136,.122],[-.26,.214,-.15,.138],
  [-.19,.213,-.148,.135],[-.121,.198,-.138,.127],[-.056,.19,-.129,.128],
  [.093,.209,-.146,.129],[.17,.216,-.136,.127],[.229,.221,-.108,.114],
  [.251,.187,-.095,.103],[.283,.121,-.068,.074],[.289,.042,-.032,.028]
],.81);
// A segment is aligned wrist to elbow, ankle to knee or knee to hip.
tailor('sleeve',8,[
  [-.167,.011,-.01,.01],[-.156,.048,-.048,.048],[-.091,.058,-.058,.058],
  [-.036,.067,-.066,.066],[.057,.071,-.072,.072],[.118,.069,-.064,.064],
  [.154,.046,-.043,.043],[.168,.012,-.008,.008]
]);
// The people in the crowd have softer silhouettes than their bounding
// cylinders need, but their tiny facial details rarely occupy a whole pixel.
tailor('purl',6,[
  [-.5,.002,-.002,.002],[-.205,.461,-.461,.461],
  [.205,.461,-.461,.461],[.5,.002,-.002,.002]
]);
tailor('pleat',6,[
  [-.167,.01,-.01,.01],[-.128,.054,-.054,.054],
  [.084,.074,-.074,.074],[.168,.01,-.01,.01]
]);
tailor('trainer',10,[
  [-.049,.01,-.058,-.018],[-.048,.061,-.181,.078],[-.026,.065,-.186,.083],
  [.007,.062,-.177,.077],[.024,.061,-.145,.076],
  [.061,.054,-.073,.072],[.068,.032,-.04,.039]
],.77);
tailor('face',20,[
  [-.12,.007,-.086,-.053],[-.115,.035,-.105,-.036],
  [-.105,.05,-.105,-.005],[-.084,.067,-.11,.033],
  [-.058,.08,-.111,.064],[-.036,.086,-.111,.095],
  [-.017,.091,-.11,.106],[.002,.091,-.105,.112],
  [.02,.09,-.11,.114],[.043,.089,-.108,.112],
  [.07,.084,-.101,.097],[.096,.071,-.081,.084],
  [.119,.043,-.048,.048],[.125,.006,-.01,.01]
],.844,(p,c,s,j)=>{
  if(c<=0)return;
  // The nose has a ridge, narrow bridge and base, bounded by both cheeks.
  const x=abs(p[0]);
  if(j>3&&j<9)p[2]-=[.006,.029,.021,.013,.003][j-4]*Math.max(0,1-x/.023);
  if(j===6&&x>.027&&x<.067)p[2]-=.004;
});
tailor('fringe',16,[
  [-.066,.076,-.059,.11],[-.013,.097,-.103,.128],[.04,.103,-.124,.124],
  [.09,.092,-.109,.113],[.128,.063,-.067,.085],[.143,.007,-.012,.018]
],.93,(p,c,s,j)=>{
  // A lower hairline at one temple, rising over the centre of the brow.
  const hairline=.041+.094*c-.013*s;
  p[1]+=Math.max(0,hairline)*[1,.77,.46,.21,.05,0][j];
  if(j<2&&c>0)p[2]-=.047*c*(j?.21:1)
});
tailor('woolHat',16,[
  [.03,.094,-.102,.11],[.035,.112,-.128,.137],[.075,.114,-.128,.141],
  [.08,.106,-.122,.136],[.112,.098,-.112,.135],[.145,.07,-.083,.116],
  [.159,.042,-.04,.08],[.168,.005,.022,.03]
],.9);
tailor('muffler',10,[
  [-.167,.035,-.009,.01],[-.16,.047,-.019,.015],
  [-.121,.044,-.014,.018],[-.067,.045,-.019,.015],
  [.009,.047,-.009,.014],[.093,.042,-.021,.019],
  [.151,.053,-.005,.033],[.158,.025,.01,.023]
],.55,(p,c,s,j)=>{
  p[0]+=.009*sin(j+.5);
  p[1]+=.014*s;
});
// The canvas under the lash tab flattens as the flap turns over.
// Worn bags use the same envelope for their bottom and front pocket.
tailor('bookBag',12,[
  [-.219,.011,-.021,.016],[-.214,.105,-.067,.072],[-.21,.128,-.083,.086],
  [-.192,.145,-.093,.097],[-.146,.15,-.1,.098],
  [-.091,.155,-.096,.103],[-.034,.152,-.092,.099],[.003,.154,-.094,.096],
  [.029,.151,-.093,.094],[.069,.148,-.093,.085],
  [.141,.139,-.086,.071],[.164,.129,-.081,.064],[.185,.112,-.074,.052],
  [.202,.091,-.064,.044],[.217,.058,-.052,.034],[.224,.006,-.011,.012]
],.641,(p,c,s,j)=>{
  const crease=sin(7*Math.atan2(s,c)+.21*j)
  p[0]+=s*.002*crease
  p[1]+=s*.005-.004*cos(j*2.6-s)
  p[2]+=.0028*crease+.002*sin(15*p[1]+3*p[2])
})
tailor('ruck',12,[
  [-.218,.022,-.016,.016],[-.212,.122,-.077,.085],[-.191,.151,-.094,.093],
  [.066,.152,-.091,.082],[.154,.145,-.086,.073],[.202,.112,-.066,.048],
  [.215,.058,-.041,.032],[.217,.006,-.006,.006]
],.54);
// Shoulder strap centres in a side elevation. Roll each cross section
// around X to keep the webbing flat as it curves over the collarbone.
const strap=[
  [-.154,-.288],[-.102,-.31],[-.041,-.326],[.048,-.337],[.121,-.323],
  [.178,-.298],[.208,-.265],[.224,-.228],[.23,-.188],[.229,-.153],
  [.211,-.11],[.183,-.06],[.135,-.029]
];
tailor('webbing',8,strap.map(([y])=>[y,.026,-.011,.011]),.51,(p,c,s,j)=>{
  const [a,b]=strap[Math.max(0,j-1)], [d,e]=strap[Math.min(j+1,strap.length-1)];
  const length=Math.hypot(d-a,e-b);
  p[1]-=p[2]*(e-b)/length;
  p[2]=strap[j][1]+p[2]*(d-a)/length
});
tailor('palm',8,[
  [-.09,.001,-.002,.001],[-.086,.012,-.019,.016],[-.072,.023,-.037,.039],[-.048,.03,-.042,.035],
  [-.022,.029,-.037,.031],[.003,.022,-.029,.024],[.024,.012,-.018,.017]
],.77);
// A relaxed fingertip tends to curl into the palm. Turning the whole mesh
// half a turn around Y mirrors the direction of this bend for the other hand.
tailor('digit',6,[
  [-.078,.004,-.004,.004],[-.075,.008,-.008,.008],[-.055,.009,-.009,.009],
  [-.032,.01,-.009,.009],[-.006,.011,-.01,.01],[.006,.006,-.007,.007]
],1,(p,c,s,j)=>{p[0]-=[.022,.021,.01,.003,0,0][j]});
// Scalloped canopy. The rim and the narrow binding follow the
// same ten ribs, regardless of the angle the handle takes at full pelt.
const canopy=[
  [-.137,.592,-.592,.592],[-.126,.587,-.587,.587],[-.042,.519,-.519,.519],
  [.038,.415,-.415,.415],[.092,.289,-.289,.289],[.124,.15,-.15,.15],
  [.133,.003,-.003,.003]
];
function scallop(p,c,s,j){
  const rib=Math.pow(Math.max(0,(1+cos(10*Math.atan2(s,c)))*.5),3);
  const tension=rib*[1,.94,.6,.4,.22,.08,0][j];
  p[0]*=1+.034*tension;p[2]*=1+.034*tension;p[1]-=.043*tension
}
tailor('canopy',40,canopy,1,scallop);
tailor('braid',40,canopy.slice(0,2),1,scallop);
function hand(k,grip,gesture,hero,glove,mat){
  const {ball:E}=G;
  G.palm(0,0,0,hero?1.14:1,1,hero?1.13:1,glove,mat);
  E(-.021*k,-.039,-.03,.031,.063,.03,glove,mat,0,.33,-k*.317);
  G.digit(-.029*k,-.048,-.04,.98,.53,1.03,glove,mat,k<0?pi:0,.084,.672);
  const curl=grip?.851:.036+.169*gesture;
  for(let j=0;j<4;j++){
    const f=j-1.5,spread=.016+gesture*.133;
    G.digit(0,-.068+.005*f*f,f*.018,hero?1.139:1,
      [1,1.048,.935,.756][j],hero?1.102:1.011,glove,mat,k<0?pi:0,-k*f*spread,
      -(curl+.079*j));
  }
}
function tintCloth(hex,scale) {
  return ((Math.min(255,(hex>>16)*scale)|0)<<16) |
         ((Math.min(255,((hex>>8)&255)*scale)|0)<<8) |
          (Math.min(255,(hex&255)*scale)|0)
}
// Portraits have their own near mesh. The nose, cheekbones, eye sockets,
// philtrum and jaw share a single skin. Sample densely near the bridge
// and leave broad polygons around the back of the skull under the hair.
// Row dimensions are millimetres here, converted once at registration.
const sculpt=[
  // height, half-width, front, back, bridge, wings, cheek, eye socket
  [-106,6,84,-65],[-104,21,95,-49],[-100,31,102,-40],[-95,40,104,-24],
  [-90,48,104,-7],[-85,54,103,11],[-80,58,103.5,22],[-75,61,105,35],
  [-68,65,107,45],[-63,67,107.5,51],[-58,69,107,57,0,0,1],
  [-53,71,107,63,2,1,2],[-48,72,106,69,13,6,3],
  [-45,73,105.5,74,22,9,4],[-42,74,105,78,26,10,5],
  [-38,76,104,84,26,8,6],[-34,77,104,90,24,4,7],
  [-30,78,104,94,21,2,7],[-24,79,104,100,18,0,7],[-18,80,104,104,16,0,6],
  [-12,80,104,106,13,0,4,1],[-7,80,104,108,11,0,2,2],[-2,80,103,110,10,0,1,4],
  [3,80,103,110,8,0,0,4],[8,80,104,111,7,0,0,3],[13,80,106,111,6,0,0,1],
  [18,79,108,111,4],[24,79,109,110,2],[35,80,107,109],[48,80,105,106],
  [65,79,100,99],[83,74,89,89],[99,63,71,79],[113,42,51,60],[121,14,17,27],[122,1,1,2]
];
const lobe=(u,r)=>Math.exp(-u*u/(r*r));
// Jaw width, cheek, bridge, nostril width, chin depth and projection.
const profiles={
  Immy:[.943,.984,.87,1.04,.981,.98],Ruth:[.915,1.03,1.025,.92,.974,.91],
  Mal:[1.071,.96,.964,.941,1.03,1.077],Dev:[1.05,1.02,1.032,1.12,1.026,1.056],
  Jo:[.949,1.011,.96,1.09,.972,.951]
};
const cranium=sculpt.map(([y,x,f,b])=>[y*.001,x*.001,-f*.001,b*.001]);
for(const [name,[jaw,cheekWidth,bridgeWidth,nostril,chin,nose]] of Object.entries(profiles)){
  const n=32;
  tailor('portrait'+name,n,cranium,1,(p,c,s,j)=>{
    // Twelve stops from nose to temple. The rear eight panels are
    // hidden by hair. Spend that resolution on the visible surface.
    const index=Math.round(Math.atan2(s,c)*n/tau),i=abs(index);
    const [y,w,f,b,bridge=0,ala=0,cheek=0,orbital=0]=sculpt[j];
    const jawRatio=1+(jaw-1)*lobe(y+83,30)+(cheekWidth-1)*lobe(y+23,27);
    if(i>=12){
      const t=(i-12)*pi/8
      p[0]=Math.sign(index)*w*jawRatio*cos(t)*.001
      p[2]=.0005*(b-f+(b+f)*sin(t))
      return
    }
    const a=[0,.058,.12,.18,.242,.319,.42,.522,.634,.752,.855,.954][i],x=w*a;
    const turn=.5*(b+f)*(1-sqrt(Math.max(0,1-a**2.33)));
    const ridge=bridge*lobe(x,(9+3.5*lobe(y+40,13))*bridgeWidth)+ala*.74*lobe(x-13*nostril,8.8);
    const cheekbone=cheek*lobe(x-42,26);
    const underEye=orbital*lobe(x-32,17);
    const lipCorner=1.4*lobe(x-23,5)*lobe(y+64,8);
    const groove=1.17*lobe(y+54,6)*(lobe(x-5,3)-lobe(x,3));
    const socket=.81*lobe(x-33,14)*lobe(y-1,5)-2.52*lobe(x-32,24)*lobe(y-16,6.1);
    const temple=3.2*lobe(y-6,23)*lobe(x-71,8)-2.4*lobe(y+26,21)*lobe(x-61,18);
    const muzzle=-1.76*lobe(y+66,17)*lobe(x,32)+1.36*lobe(y+77,4)*lobe(x,20);
    p[0]=Math.sign(s)*x*.001*jawRatio;
    p[2]=.001*(-f+turn-ridge*nose-cheekbone*.82+underEye+lipCorner-.5*groove+
      socket+temple+muzzle-100*(chin-1)*lobe(y+95,12)*lobe(x,31))
  });
  // Blend the tangent normals with their neighbours and a broader
  // oval, keeping the sharper edges at the nostrils and eye sockets.
  // Each tailor panel writes six XYZ/normal tuples, 36 floats in all.
  const verts=G.meshes['portrait'+name],raw=verts.slice(),panel=[0,1,2,0,2,3];
  for(let v=0;v<verts.length;v+=6){
    const x=verts[v],y=verts[v+1],z=verts[v+2];
    if(z>-.014||y>.045)continue;
    const face=Math.floor(v/36),corner=panel[v/6%6];
    const col=(face+(corner>=2?1:0))%n,line=Math.floor(face/n)+(corner===1||corner===2?1:0);
    if(line<1||line>=sculpt.length-2)continue;
    const t=.96-.54*lobe(x,.015)*lobe(y+.036,.018)-.33*lobe(abs(x)-.033,.019)*lobe(y-.001,.011);
    const hub=(line*n+col)*36+3,low=hub-36*n,high=hub+36*n;
    const left=hub+36*(col===0?n-1:-1),right=hub+36*(col===n-1?1-n:1);
    for(let i=0;i<3;i++){
      const oval=i===0?x*12:i===1?(y+.012)*6:z*8;
      const smooth=.418*oval+.163*(raw[low+i]+raw[high+i])+.128*(raw[left+i]+raw[right+i]);
      verts[v+3+i]+=(smooth-raw[v+3+i])*t
    }
    const q=1/Math.hypot(verts[v+3],verts[v+4],verts[v+5]);
    for(let i=3;i<=5;i++)verts[v+i]*=q
  }
}
// The bow mesh is a softly tapered line. Rotate around the horizontal
// axis in opposite directions for the upper eyelid and lower lashes.
tailor('bow',6,[-1,-.85,-.5,-.22,0,.22,.5,.85,1].map(t=>{
  const r=Math.pow(1-t*t+.001,.62);
  return [t*.5,r*.5,-r*.5,r*.5]
}),1,(p,c,s,j)=>{
  const t=p[1]*2;
  p[0]+=.51*t*t;p[2]+=.39*t*t
});
tailor('strand',7,[-1,-.91,-.75,-.49,-.27,.06,.41,.73,.92,1].map(t=>{
  const r=sqrt(1.001-t*t)*(.89+.255*t);
  return [t*.5,r*.5,-r*.5,r*.5]
}),1,(p,c,s,j)=>{
  const v=p[1]*2;p[0]+=.104*v*v+.06*sin(5*v);p[2]+=.128*v*v
});
tailor('ribKnit',48,[
  [.026,.095,-.112,.114],[.029,.101,-.118,.122],[.033,.104,-.122,.126],
  [.063,.105,-.123,.127],[.067,.102,-.12,.125],[.072,.099,-.119,.122],
  [.082,.101,-.12,.124],[.09,.098,-.115,.119],[.114,.091,-.109,.118],
  [.134,.077,-.089,.1],[.149,.056,-.059,.085],[.159,.032,-.013,.064],
  [.164,.005,.022,.03]
],1,(p,c,s,j)=>{
  const angle=Math.atan2(s,c);
  const fold=.004*sin(5*angle+j*.5)+.0025*sin(9*angle-j*.66);
  if(j>4){p[0]+=s*fold+.001*(j-5);p[2]-=c*fold}
  else{
    const rib=.0023*cos(12*angle+.14*j);
    p[0]+=s*rib;p[2]-=c*rib
  }
  p[1]+=.004*s+.003*sin(4*angle)
});
// A fitted shoulder follows the line of the clavicle. Hem and seam
// puckers pull most tightly near the waist and under the shoulder strap.
tailor('parka',18,[
 [-.29,.028,-.02,.018],[-.285,.181,-.125,.114],[-.279,.207,-.138,.128],
 [-.262,.21,-.141,.133],[-.237,.204,-.136,.129],[-.207,.208,-.143,.133],
 [-.181,.205,-.139,.13],[-.139,.192,-.132,.126],[-.118,.19,-.13,.12],
 [-.108,.197,-.133,.126],[-.073,.184,-.127,.121],[-.05,.191,-.134,.123],
 [-.044,.188,-.128,.12],[.012,.191,-.132,.123],[.102,.204,-.146,.127],
 [.134,.205,-.144,.128],[.182,.211,-.13,.121],[.212,.218,-.112,.119],
 [.231,.213,-.098,.106],[.249,.181,-.089,.094],[.279,.119,-.061,.074],[.295,.05,-.036,.041]
],.86,(p,c,s,j)=>{
 const a=Math.atan2(s,c),r=.5-.5*cos(j*pi/9);
 const fold=(.004*sin(9*a+j*.3)+.004*cos(6*a-j*.47))*(1-r*.55);
 p[0]+=s*fold;p[2]-=c*fold;
 p[1]+=s*.009+sin(a*2+j*.58)*.006
});
tailor('wristFold',9,[
 [-.168,.009,-.008,.008],[-.154,.048,-.049,.049],[-.131,.054,-.054,.054],
 [-.113,.061,-.059,.059],[-.1,.058,-.056,.056],[-.082,.061,-.06,.06],
 [-.06,.059,-.059,.059],[-.048,.065,-.064,.064],[-.04,.063,-.062,.062],
 [-.007,.069,-.068,.068],[.025,.064,-.066,.066],[.042,.071,-.071,.071],
 [.056,.066,-.066,.066],[.084,.07,-.071,.071],[.129,.064,-.063,.063],
 [.156,.041,-.042,.042],[.168,.009,-.009,.009]
],1,(p,c,s,j)=>{
 const a=Math.atan2(s,c);
 p[1]+=.012*sin(a+j*.68)+.004*sin(2*a-j*1.27)
});
tailor('snood',14,[
  [-.49,.03,-.05,.05],[-.43,.31,-.33,.33],[-.26,.46,-.45,.45],
  [-.14,.495,-.49,.49],[0,.48,-.48,.485],[.17,.5,-.5,.5],
  [.33,.453,-.46,.46],[.46,.36,-.37,.37],[.48,.103,-.13,.13]
],1,(p,c,s,j)=>{
  p[1]+=.074*sin(4*s+j*.51)+.05*s
});
// Sweep the two lips and their narrow crease through the same corners.
// The roll on instancing sends mesh Y across the face from ear to ear.
const mouthArc=[-1,-.81,-.54,-.29,0,.29,.54,.81,1];
for(const [name,part] of [['lipTop',1],['lipBottom',-1],['lipEdge',0]]){
  tailor(name,5,mouthArc.map(t=>{
    const full=Math.pow(1.002-t*t,.64);
    return [t*.5,full*.5,-full*.5,full*.5]
  }),1,(v,c,s,j)=>{
    const t=mouthArc[j], a=abs(t), full=1-t*t;
    const curve=t*t*(.63+.06*t)+.073*cos(2*pi*t)+.07*t;
    v[0]-=curve*(part?.79:2.11);
    if(part===1)v[0]-=full*(.239+.248*lobe(a-.29,.19));
    if(part===-1)v[0]+=full*.405;
    v[2]+=(part?.85:2.89)*t*t
  })
}
tailor('earFold',8,[
 [-.029,.002,-.014,-.004],[-.026,.008,-.018,-.002],[-.021,.01,-.019,.001],
 [-.014,.012,-.013,.01],[-.004,.014,-.012,.017],[.009,.014,-.011,.019],
 [.019,.012,-.009,.016],[.026,.009,-.006,.011],[.028,.003,.001,.008]
],.89,(p,c,s,j)=>{
  if(j>1&&j<7)p[0]-=.007*Math.pow(abs(s),6)*s
});
tailor('hairBrow',5,mouthArc.map(t=>[.5*t,sqrt(1.001-t*t)*.47,-.49*sqrt(1.001-t*t),.49*sqrt(1.001-t*t)]),1,
  (p,c,s,j)=>{
    const v=mouthArc[j]
    p[0]+=.622*v*v
    p[2]+=.68*v*v+.2*v*v*v
  });
// Clip Dev’s own jaw to the grain line, carry its normals through the
// trim and raise the nap only after the roots leave the skin.
{
  const skin=G.meshes.portraitDev,beard=[]
  function edge([X,Y,Z]){
    const x=abs(X)*1000,y=Y*1000,z=Z*1000
    const chin=-83+5*lobe(x,7)+26*clamp((x-16)/42)+56*lobe(z+16,17)
    const beard=Math.min(chin-y,-9-z)
    const extent=32-1.12*(y+58)-.8*abs(x-21)
    const top=-51-.25*x+4*lobe(x-9,8)
    const bottom=-57-.084*x-24*lobe(x-29,9)
    return Math.max(beard,Math.min(top-y,y-bottom,extent,37-x))
  }
  function trim(a,b,da,db){
    const t=da/(da-db)
    return a.map((v,i)=>v+t*(b[i]-v))
  }
  function lift(v){
    const [x,y,z]=v
    const length=.003+.0046*lobe(y+.093,.026)
    const grain=sin(437*x+271*y+146*z)
    const nap=(length+.0006*grain)*clamp(edge(v)/6)+.00084
    v[0]+=v[3]*nap;v[1]+=v[4]*nap;v[2]+=v[5]*nap
    v[4]+=.12*grain
    return v
  }
  for(let n=0;n<skin.length;n+=18){
    const face=[0,6,12].map(j=>skin.subarray(n+j,n+j+6)),d=face.map(edge),cut=[]
    for(let j=0;j<3;j++){
      const k=(j+1)%3
      if(d[j]>0)cut.push(lift(face[j].slice()))
      if((d[j]>0)!==(d[k]>0))cut.push(lift(trim(face[j],face[k],d[j],d[k])))
    }
    for(let i=1;i<cut.length-1;i++)beard.push(...cut[0],...cut[i],...cut[i+1])
  }
  G.define('stubble',beard)
}
// One closed oval instead of nine separate bars per lens. Both ends
// meet behind the bridge. Give the lower edge a shallower curve.
{
  const lens=[]
  const loop=(i,j)=>{
    const a=i*tau/20,b=j*tau/4,u=cos(a),v=sin(a)
    const x=.026*u*(1+.17*v*v),y=.02*v*(1+.25*u*u)
    const nx=cos(b)*u,ny=cos(b)*v,nz=sin(b)
    return [x+.00143*nx,y+.00143*ny,.00183*nz,nx,ny,nz]
  }
  for(let i=0;i<20;i++)for(let j=0;j<4;j++){
    const a=loop(i,j),b=loop(i+1,j),c=loop(i+1,j+1),d=loop(i,j+1)
    lens.push(...a,...b,...c,...a,...c,...d)
  }
  G.define('wireSpecs',lens)
}
// Tape and earcups are separate. Bend the band over the hair.
tailor('headBand',6,Array.from({length:17},(_,j)=>[j,.006,-.014,.014]),.68,
  (p,c,s,j)=>{
    const a=pi*(j/16-.5),r=.1+p[0]
    p[0]=-r*sin(a);p[1]=r*cos(a)
  })
// A side part changes the silhouette above the ears. The bottom of the
// cut rises at the forehead and closes into the nape below the headdress.
tailor('shortBack',24,[
  [-.062,.065,-.087,.102],[-.052,.078,-.103,.118],
  [-.025,.084,-.111,.123],[.012,.089,-.114,.127],
  [.049,.092,-.111,.12],[.081,.084,-.102,.108],
  [.106,.072,-.08,.091],[.121,.055,-.066,.07],
  [.131,.027,-.031,.043],[.131,.005,-.003,.005]
],.97,(p,c,s,j)=>{
  const a=Math.atan2(s,c),t=clamp((c+.32)*.917);
  const level=t*t*(3-2*t);
  p[1]+=level*(.13-.022*abs(s)+.007*s+.004*sin(5*a))*[1,.92,.79,.61,.39,.211,.074,.02,0,0][j]
  const ripple=.0017*sin(13*a+j*.44)+.0015*cos(8*a-j*.52)
  p[0]+=ripple*s+.0013*(j-4)
  p[2]-=ripple*c
});
// Previewed in the fitting room in three-quarter view. Each integral
// lock follows a cubic all the way to the tip, grouped by colour and cut.
function coif(name,paths){
  const vertices=[]
  for(const [root,mid,arc,tip,w,d] of paths){
    function station(t){
      const u=1-t
      const centre=root.map((e,i)=>u*u*u*e+3*u*u*t*mid[i]+3*u*t*t*arc[i]+t*t*t*tip[i])
      const [x,y,z]=root.map((e,i)=>u*u*(mid[i]-e)+2*t*u*(arc[i]-mid[i])+t*t*(tip[i]-arc[i]))
      const len=Math.hypot(x,y,z),q=Math.hypot(x,y)
      const U=[y/q,-x/q,0],V=[-x*z/(q*len),-y*z/(q*len),q/len]
      const radius=.016+.998*Math.pow(4*t*u,.59)*(1.13-.41*t)
      return Array.from({length:6},(_,i)=>{
        const c=cos(i*tau/6),s=sin(i*tau/6)
        const normal=U.map((a,j)=>a*c*d+V[j]*s*w)
        const scale=Math.hypot(...normal)
        for(let j=0;j<3;j++)normal[j]/=scale
        const pt=centre.map((e,j)=>(e+radius*(w*c*U[j]+d*s*V[j]))*.001)
        return [...pt,...normal]
      })
    }
    const stations=[0,.123,.316,.556,.819,1].map(station)
    for(let j=1;j<stations.length;j++)for(let i=0;i<6;i++){
      const a=stations[j-1],b=stations[j],k=(i+1)%6
      vertices.push(...a[i],...b[i],...b[k],...a[i],...b[k],...a[k])
    }
  }
  G.define(name,vertices)
}
coif('devWave',[
  [[-51,70,-59],[-67,102,-97],[-48,143,-59],[28,117,-36],17,19],
  [[-45,73,-72],[-44,122,-122],[2,142,-85],[64,92,-36],21,19],
  [[-33,82,-75],[18,66,-123],[42,129,-58],[68,61,-36],14,18],
  [[-6,69,-87],[24,91,-128],[79,100,-65],[81,33,-30],14,15],
  [[8,99,-41],[59,131,-69],[93,85,-5],[73,44,41],16,17],
  [[-65,68,-51],[-63,145,-54],[19,146,-35],[59,113,6],17,19],
  [[-65,45,-49],[-85,107,-32],[-38,147,-2],[14,127,49],14,14]
])
coif('immSweep',[
  [[-40,85,-71],[-29,53,-131],[45,76,-114],[77,15,-30],15,14],
  [[-34,91,-67],[9,99,-96],[46,54,-120],[72,30,-36],22,18],
  [[-44,85,-61],[-67,92,-91],[-80,51,-54],[-71,24,-26],17,17],
  [[-42,92,-82],[-22,65,-130],[55,66,-113],[80,28,-22],5,7]
])
coif('ruthPart',[
  [[-34,107,-47],[-20,90,-108],[54,73,-113],[75,21,-32],21,15],
  [[-36,103,-71],[-8,45,-126],[72,61,-110],[76,-34,-38],14,11],
  [[-40,81,-69],[-67,69,-108],[-96,47,-53],[-79,-12,-28],21,15],
  [[-65,64,-47],[-103,-8,-72],[-68,-81,-43],[-113,-142,-32],25,25],
  [[73,61,-27],[111,10,-19],[72,-68,-84],[119,-159,-46],24,33],
  [[-45,109,2],[-118,48,-56],[-80,-69,49],[-89,-162,36],32,39],
  [[52,107,21],[99,70,-22],[122,-77,44],[88,-157,37],31,56]
])
coif('ruthLight',[
  [[-62,68,-48],[-98,44,-103],[-75,-56,-70],[-83,-92,-71],13,13],
  [[-53,79,-61],[-115,7,-77],[-64,-108,-23],[-99,-151,-54],12,19],
  [[-39,105,-65],[18,120,-122],[48,64,-96],[73,7,-45],9,14],
  [[59,81,-54],[109,14,-81],[76,-5,-89],[86,-107,-73],11,12],
  [[81,40,-22],[118,-12,-73],[78,-121,-103],[121,-149,-73],8,10],
  [[-44,100,37],[-106,87,65],[-87,-71,98],[-72,-137,56],12,16],
  [[43,88,38],[113,51,63],[108,-46,85],[70,-154,81],13,14],
  [[31,96,-78],[81,102,-79],[104,4,-35],[108,-86,-29],8,16]
])
// Keep the facial features attached to the same bones across glances,
// breathing and speech. Dramatic pauses deliberately freeze open-eyed.
function closeHead(p,n,hero,coat,accent,skin,locks,cap,now,gaze,gesture){
  const {box:B,ball:E,cyl:C,push,pop}=G;
  const immy=p.role==='Immy',ruth=p.role==='Ruth',dev=p.role==='Dev',mal=p.role==='Mal';
  const width=immy?.991:dev?1.056:ruth?.964:mal?1.041:.971;
  const lift=dev?1.05:mal?1.028:ruth?.979:hero?.997:.943;
  const rim=tintCloth(locks,.635),warm=tintCloth(skin,.61);
  const blink=(now*1.13+n*.07)%4.91;
  const lids=p.seated?clamp(p.doze||0):0;
  const open=(1-lids)*(p.role?1:clamp((abs(blink-3.28)-.017)*16,.14,1));
  const smile=(immy?.69:ruth?.58:dev?.11:mal?.08:.38)+gesture*.18;
  const lip=immy?0x984f40:dev?0x733c2e:ruth?0xa15e56:mal?0x975c4a:0x884937;
  G['portrait'+(!hero&&Object.hasOwn(profiles,p.role)?p.role:'Jo')](0,0,0,width,lift,1,skin,'skin');
  for(const k of side){
    G.earFold(k*.08*width,-.016,.006,1,1,1,skin,'skin',-.25*k,.084,-.166*k);
    E(k*.087*width,-.014,.003,.008,.025,.016,tintCloth(skin,.745),'skin',-.25*k,-.113);
    push(k*.0325*width,.001,-.094,k*.454,0,k*.039);
    if(open>.15){
      E(0,0,.0006,.031,.0115*open,.008,0xe4dacf);
      E(gaze-.0008*k,.0004,-.002,.012,.0118*open,.005,dev?0x473424:mal?0x434a47:0x513b2d);
      E(gaze-.0008*k,.0005,-.004,.007,.008*open,.003,0x171116);
      if(open>.43)E(gaze-.0008*k-.0017,.0025,-.0056,.0023,.0022,.0014,paperLight,'lit');
      G.bow(0,.0048*open,-.0033,.0024,.032,.005,rim,'plain',0,0,-pi*.5);
      G.bow(0,-.0038*open,.0001,.0023,.03,.0036,tintCloth(skin,.79),'skin',0,0,pi*.5);
    }else{
      G.bow(0,-.0019,-.0029,.0027,.031,.004,rim,'plain',0,0,pi*.5);
    }
    G.hairBrow(.0019*k,((dev?.0195:.023)+gesture*(k<0?.002:.0015))*lift,-.0073,
      dev?.0067:.0046,.043,.008,locks,fleece,k*.02,0,-pi*.5+k*((dev?.029:ruth?-.061:.002)-.045*gesture));
    pop();
    E(k*.0114,-.047*lift,-.1153,.0059,.003,.0055,warm,'skin',-.25*k,.24,k*.17);
  }
  const mouthY=(-.0655+smile*.0015)*lift,mouthW=(dev?.047:immy?.048:mal?.045:ruth?.042:.044)*width;
  // Give the corners some independent lift. Immy almost smiles,
  // Mal favours one side of his mouth, Dev stays quite level.
  const up=(smile-.33)*.0032;
  const tilt=-pi*.5+(mal?.051:immy?-.017:.003)+gesture*.022;
  G.lipTop(0,mouthY,-.1098,mouthW*.106+up,mouthW,.0064,lip,'skin',0,0,tilt);
  G.lipBottom(0,mouthY,-.1098,mouthW*.126+up,mouthW,.0064,tintCloth(lip,1.28),'skin',0,0,tilt);
  G.lipEdge(0,mouthY,-.1124,.00164+up*.36,mouthW,.0029,tintCloth(lip,.605),'plain',0,0,tilt);
  if(dev)G.stubble(0,0,0,width,lift,1,0x432c28,fleece)
  if(cap)G.fringe(0,-.006,0,width*.88,.836,.91,locks,fleece);
  else G.shortBack(0,0,0,width,lift,1,locks,fleece)
  const shine=tintCloth(locks,ruth?1.19:1.276);
  if(!ruth)for(const k of side)G.strand(k*.073*width,.024,-.04,.026,.096,.057,k>0?shine:locks,fleece,.187*k,-.095,k*.18);
  if(cap){
    G.ribKnit(0,0,0,width,1,1,accent,'wool');
    if(hero){
      B(-.031,.049,-.119,.03,.024,.006,cream,fleece,.29);
      B(-.032,.05,-.124,.017,.004,.004,ink,'plain',.29);
      E(.006,.17,.033,.072,.063,.081,accent,fleece);
      for(let k=0;k<9;k++){
        const r=k*2.4;
        G.purl(.006+.031*cos(r),.172+.019*cos(r*4.15),.034+.029*sin(r),.024,.034,.027,k%4?accent:tintCloth(accent,.754),'wool')
      }
    }
  }else if(dev){
    G.devWave(0,0,0,width,1,1,shine,fleece)
  }else if(ruth){
    G.ruthPart(0,0,0,1,1,1,locks,fleece)
    G.ruthLight(0,0,0,1,1,1,shine,fleece)
    E(-.002,-.036,.074,.208,.343,.125,locks,fleece)
  }else{
    G.immSweep(0,0,0,1,1,1,shine,fleece)
    G.snood(.009,.077,.119,.101,.11,.115,locks,fleece,.24,.14,.114)
    G.strand(-.011,.084,.131,.057,.118,.115,shine,fleece,.42,.14,.591)
  }
  if(immy){
    for(const k of side){
      C(k*.099,0,0,.092,.044,.092,ink,chrome,0,0,pi/2);
      C(k*.121,0,0,.079,.014,.079,0x38a082,fleece,0,0,pi/2);
      C(k*.128,0,0,.056,.004,.056,0x25262d,chrome,0,0,pi/2)
      B(k*.101,.048,.003,.014,.088,.031,ink,chrome,0,0,k*.127)
      B(k*.095,.075,.003,.018,.029,.034,0x38a082,fleece,0,0,k*.17)
    }
    G.headBand(0,.048,.008,1,1,1,ink,fleece)
  }
  if(ruth||mal){
    const wire=ruth?0x613738:0x2b2731;
    for(const k of side){
      push(k*.035,.0003,-.1085,k*.192)
      G.wireSpecs(0,0,0,ruth?.997:.958,ruth?1:.934,1,wire,'metal')
      B(k*.029,.004,0,.008,.005,.005,rim,chrome)
      B(k*.05,.004,.057,.0033,.0048,.123,wire,'metal',-.348*k)
      pop()
    }
    G.bow(0,.005,-.115,.004,.021,.004,wire,'metal',0,0,-pi*.5)
  }
}
function portraitHead(p,n,hero,coat,accent,skin,locks,cap,hood,lod,now,gaze,gesture) {
  const {cyl:C,push,pop}=G;
  const immy=p.role==='Immy',ruth=p.role==='Ruth',dev=p.role==='Dev';
  const curly=dev||(!cap&&!hood&&!immy&&!ruth&&n%8===0);
  const long=ruth||(!hero&&!p.role&&!cap&&!hood&&!curly&&n%4===2);
  const beard=dev||(!hero&&!p.role&&!long&&n%7===5);
  const width=immy?.989:dev?1.076:.958+.027*(n%5);
  const lift=hero||ruth?1.028:1;
  const close=!!p.role||hero,E=close?G.ball:G.purl;
  if(lod){
    E(0,0,0,.199,.255,.237,skin,'skin');
    E(0,.052,.03,.228,.214,.242,hood?coat:locks,fleece);
    if(cap)E(0,.104,.019,.237,.148,.267,accent,fleece);
    if(long)E(0,-.034,.103,.234,.326,.134,locks,fleece);
    return
  }
  if(close)return closeHead(p,n,hero,coat,accent,skin,locks,cap,now,gaze,gesture);
  const rim=tintCloth(locks,.63);
  G.face(0,0,0,width,lift,1,skin,'skin');
  // Ears, lids, irises and eyebrows are skinned to the same head transform.
  const blink=(now*1.13+n*.07)%4.91;
  const open=clamp((abs(blink-3.28)-.017)*16,.14,1)*(p.seated&&p.doze?1-.92*clamp(p.doze):1);
  const smile=.16+gesture*.28;
  for(const k of side){
    E(k*.089*width,-.022,.002,.035,.063,.039,skin,'skin');
    const a=k*.0364*width;
    push(a,.002,-.0975,k*.348,0,k*.081);
    E(0,0,-.003,.039,.014*open,.012,0xe8daca);
    E(gaze,.0008,-.008,.015,.014*open,.007,n%3?0x423126:0x284641);
    E(0,.005*open,-.006,.039,.0038,.009,rim,'plain',0,0,k*.009);
    E(.003*k,.018+gesture*.005,-.007,.045, .007,.014,rim,fleece,0,0,-k*(.13+.11*gesture));
    pop()
  }
  for(const k of side)E(.013*k,-.065+smile*.003,-.113,.029,.005,.007,0x71382c,'plain',k*.144,0,k*smile*.285);
  if(beard){
    E(0,-.099,-.078,.102,.059,.078,rim,fleece);
    for(const k of side){
      E(.054*k,-.077,-.044,.044,.101,.093,rim,fleece,-k*.207,-.31,-.47*k);
      E(.02*k,-.0545,-.111,.048,.011,.011,locks,fleece,-k*.153,0,-k*.123);
    }
  }
  G.fringe(0,cap?-.009:0,0,width,cap?.87:lift,cap?.91:1,locks,fleece);
  const shine=tintCloth(locks,1.23);
  for(const k of side)E(k*.085*width,.022,-.041,.027,.088,.059,k>0?shine:locks,fleece,.187*k,-.095,k*.18);
  if(hood){
    E(0,.042,.073,.292,.339,.253,coat,fleece);
    for(const k of side)E(.115*k,.019,-.006,.062,.273,.194,coat,fleece,0,0,k*.083);
  }else if(cap){
    G.woolHat(0,0,0,1.05,1.04,1.014,accent,'wool');
    C(0,.038,.005,.242,.011,.275,tintCloth(accent,.773),fleece);
  }else if(curly){
    for(let i=0;i<13;i++){
      const a=i*2.4,r=.054+.032*sin(i*8.3);
      E(r*sin(a),.112+r*.38*sin(i*4),r*cos(a)-.017,.079,.089,.09,i%3?locks:shine,fleece)
    }
  }else if(long){
    E(0,-.06,.077,.25,.381,.158,locks,fleece);
    for(const k of side){
      E(.092*k,-.055,-.008,.065,.312,.12,locks,fleece,0,-.147,k*.08);
      E(.093*k,-.044,-.061,.027,.285,.043,shine,fleece,k*.42,.114,.163*k)
    }
    E(-.041,.083,-.078,.142,.094,.096,locks,fleece,.26,0,.44)
  }else{
    E(-.033,.092,-.068,.148,.082,.095,shine,fleece,.22,0,.264);
    if(n%5===2)E(0,.088,.129,.133,.132,.128,locks,fleece)
  }
}
const paperLight=0xfff8e9;
// The trouser pieces meet at the kneecap. Most of the calf sits
// behind the shin, with denim bunching above the trainers. Distances
// along the bone are normalised to one. A knee always gets one radius,
// irrespective of the size of coat over the waistband.
const creases=(p,c,s,j)=>{
  const a=Math.atan2(s,c),pinch=sin(4*a+j*1.41)*.015+.011*cos(3*a-j*.91)
  p[0]+=pinch*s;p[2]-=pinch*c;p[1]+=.014*sin(a+j)+.006*sin(2*a+.94*j)
}
tailor('cutJeans',9,[
  [-.625,.088,-.19,.16],[-.6,.28,-.33,.255],[-.521,.397,-.444,.377],
  [-.46,.42,-.494,.39],[-.415,.418,-.474,.411],[-.33,.436,-.47,.46],
  [-.257,.429,-.478,.48],[-.161,.451,-.496,.505],[-.03,.484,-.532,.547],
  [.114,.515,-.543,.578],[.22,.509,-.526,.594],[.376,.511,-.535,.622],
  [.484,.53,-.531,.606],[.577,.445,-.399,.468],[.66,.095,-.083,.101]
],.97,creases,.217)
tailor('cutCalf',9,[
  [-.567,.108,-.11,.11],[-.535,.364,-.377,.377],[-.47,.391,-.389,.386],
  [-.399,.402,-.418,.383],[-.351,.391,-.406,.371],[-.31,.41,-.398,.406],
  [-.263,.396,-.398,.411],[-.208,.405,-.392,.398],[-.108,.424,-.393,.452],
  [.071,.463,-.395,.557],[.2,.482,-.42,.598],[.327,.483,-.452,.521],
  [.406,.484,-.451,.435],[.48,.478,-.47,.453],[.576,.287,-.296,.241],[.64,.043,-.047,.065]
],.86,creases,.209)
// A single pleated volume includes the shoulder cap. The upper end
// slopes into the jacket and follows the shoulder, even with a raised arm.
tailor('cagoule',10,[
  [-.672,.057,-.057,.057],[-.633,.294,-.306,.315],[-.54,.41,-.393,.445],
  [-.491,.432,-.442,.466],[-.461,.411,-.406,.449],[-.374,.445,-.429,.473],
  [-.27,.45,-.428,.452],[-.225,.465,-.433,.491],[-.183,.449,-.438,.477],
  [-.033,.478,-.484,.491],[.152,.526,-.533,.534],[.261,.529,-.562,.552],
  [.329,.553,-.556,.542],[.411,.539,-.548,.528],[.467,.557,-.562,.535],
  [.551,.517,-.531,.483],[.623,.399,-.412,.389],[.704,.213,-.226,.226],[.727,.043,-.041,.047]
],1,creases,.45)
// The head of the waistband is hidden under the jacket. Keep a
// separate seat behind the thigh so the hip can roll in a long stride.
tailor('pelvis',12,[
  [-.112,.025,-.038,.073],[-.101,.104,-.087,.108],[-.092,.151,-.107,.123],
  [-.064,.171,-.115,.14],[-.031,.18,-.124,.146],[.004,.182,-.119,.142],
  [.056,.178,-.106,.126],[.101,.167,-.097,.113],[.124,.071,-.069,.063]
],.773)
// Samples of the planted heel, toe roll and free stride. Each row is
// phase, fore-aft position in strides, free clearance and sole pitch.
// At zero the loaded foot is below the pelvis. A full step is half a
// cycle. Flatten clearance against the ground only during contact.
const walkTrack=[
  [0,0,0],[.0625,0,0],[.125,0,0],[.1875,0,-.071],
  [.25,0,-.34],[.292,.019,-.677],[.235,.037,-.896],[.123,.049,-.636],
  [.037,.054,-.323],[-.074,.035,-.092],[-.179,.023,.047],[-.237,.017,.195],
  [-.25,0,.225],[-.1875,0,.094],[-.125,0,0],[-.0625,0,0]
]
const runTrack=[
  [0,0,0],[.0625,0,-.056],[.125,.004,-.514],[.188,.054,-1.022],
  [.254,.102,-1.31],[.26,.239,-1.44],[.203,.33,-1.2],[.116,.336,-.875],
  [.014,.279,-.527],[-.065,.225,-.314],[-.131,.176,-.142],[-.172,.142,.017],
  [-.188,.105,.128],[-.171,.058,.136],[-.125,0,.075],[-.0625,0,0]
]
function locomotion(curve,i,t,col){
  // Periodic cubic interpolation. The two samples on either side give
  // the same velocity at a shared key and a continuous end-to-start join.
  const a=curve[(i+15)&15][col],b=curve[i][col],c=curve[(i+1)&15][col],d=curve[(i+2)&15][col]
  return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
}
function shoe(phase,stride,drive,amt,k,idle,bound,wade,frame,leadLeg){
  const u=phase*16/tau,n=Math.floor(u),i=n&15,t=u-n
  const sample=col=>locomotion(walkTrack,i,t,col)*(1-drive)+locomotion(runTrack,i,t,col)*drive
  const lead=.5+.5*k*leadLeg,reach=sample(0)*stride
  const pitch=sample(2)*amt*(1-bound)-bound*(.818-.66*lead)
  // Rotate the sole around the planted heel or toe. A shoe's origin
  // lies 56 mm above its tread and 33 mm below the ankle.
  const pivot=pitch<0?-.181:.077,cp=cos(pitch),sp=sin(pitch)
  const flight=Math.max(0,sample(1)),lift=flight*amt*(1+wade)
  const toe=amt*reach+idle*(k===1?-.061:.09)
  const y=(.089*cp+lift+pivot*sp)*(1-bound)+bound*(.353-.057*lead)
  const z=(toe+pivot*(1-cp)+.089*sp)*(1-bound)+bound*(.201-.475*lead)
  const outside=k*(idle*(k>0?.087:.135)+amt*(.076+.021*flight))*frame
  const hipZ=.047*amt*sin(phase)
  return {y,z,x:outside,hipZ,pitch,toeY:y-.033*cp,toeZ:z-.033*sp}
}

// A paper bag narrows under a folded top. Pull the two gussets in as
// they reach the fold. The bottom corners spread under the weight of chips.
tailor('chippy',16,[
  [-.207,.006,-.007,.006],[-.206,.063,-.042,.046],[-.201,.074,-.049,.051],
  [-.18,.081,-.055,.058],[-.151,.079,-.057,.059],[-.134,.076,-.053,.058],
  [-.088,.081,-.055,.054],[-.065,.084,-.048,.051],[-.049,.081,-.047,.04],
  [-.029,.081,-.034,.028],[-.02,.081,-.021,.024],[-.006,.079,-.016,.016],
  [.012,.079,-.012,.011],[.018,.078,-.01,.01]
],.35,(p,c,s,j)=>{
  const a=Math.atan2(s,c)
  p[0]+=s*(.0015*sin(5*a+j*3)+.0024*cos(4*a-j*3)-.014*(1-abs(c))**4*clamp(j/7))
  p[2]+=c*(.003*sin(4*a+j*2)+.003*sin(11*a-j))
  p[1]+=.004*sin(a*3+j*.327)+.002*sin(a+j*2.4)
})
function chips(){
  const {box:B,cyl:C}=G
  G.chippy(0,0,0,1,1,1,0xc9935a,'cloth')
  B(0,.015,0,.165,.026,.031,0xe1b778,'cloth',0,.17,-.037)
  B(0,.003,-.018,.161,.005,.006,0xb9824e,'cloth',0,.081,-.031)
  // A little red V printed on a round label.
  C(.009,-.105,-.054,.071,.014,.071,0xf1dfb6,'plain',0,1.565)
  for(const k of side)B(.009+k*.009,-.105,-.062,.01,.042,.002,0xa63323,'plain',0,0,-.382*k)
}
// Curl fingers around a takeaway cup. Build the arc once with the
// inside surface just touching the sleeve on a 92 mm diameter cup.
tailor('cupGrip',6,[
  [-.44,.005,-.005,.005],[-.38,.01,-.009,.009],[-.13,.011,-.009,.009],
  [.16,.01,-.008,.008],[.36,.01,-.009,.009],[.48,.009,-.009,.009],
  [.83,.009,-.009,.009],[1.05,.009,-.008,.008],[1.16,.009,-.009,.009],
  [1.33,.008,-.008,.008],[1.44,.005,-.006,.006],[1.48,.001,-.002,.002]
],1,p=>{
  const a=p[1],r=.05+p[0]
  p[0]=cos(a)*r;p[1]=p[2];p[2]=-sin(a)*r
})
function hold(k,skin,fold,pole){
  if(fold){
    // Knuckles over the paper fold. The thumb goes behind it.
    G.palm(-.009,.014,-.039,1,1,1.091,skin,'skin',0,1.966,.04)
    G.ball(-.028,.02,-.049,.082,.033,.032,skin,'skin',.45,.1,-.23)
    for(let i=0;i<4;i++){
      const x=.013-.018*i,y=.056-.002*(i-2)**2
      G.ball(x,y,-.118,.02,.021,.064,skin,'skin',0,.185)
      const l=[.546,.704,.748,.655][i]
      G.digit(x,y,-.143,.94,l,1,skin,'skin',-pi*.5+.023*i,0,.23)
      G.ball(x,y-.058*l,-.152,.011,.014,.005,tintCloth(skin,1.078),'skin')
    }
    return
  }
  if(pole){
    G.palm(.004,.012,-.002,.886,.951,1.018,skin,'skin',0,1.687,.049)
    G.ball(-.018,.044,-.043,.055,.028,.032,skin,'skin',.58,.1,.1)
    for(let i=0;i<4;i++)G.cupGrip(-.021,.042-.017*i,-.071,.568,.922,.548,
      skin,'skin',-.471+.037*(i-1.5)**2,0)
    return
  }
  G.palm(.003*k,.012,0,.911,1.011,1,skin,'skin',0,1.737,.117*k)
  G.ball(-.031*k,.028,-.05,.075,.033,.032,skin,'skin',k*.495,.1,-k*.25)
  for(let i=0;i<4;i++){
    const f=i-1.5
    const twist=k*(.081*f*f+.031*f-.05)
    G.cupGrip(-.043*k,.018-.017*f,-.085,1,.926,1,skin,'skin',(k>0?0:pi)+twist,k>0?0:pi)
    G.ball(-.031*k+twist*.053,.018-.017*f,-.142,.015,.01,.005,tintCloth(skin,1.078),'skin',-.231*k-twist)
  }
}

// Mal's mug has been dropped. A sharp dent sits below the label,
// inside the rolled steel foot. Keep the shoulder clear for the hand.
tailor('flaskWall',18,[-.092,-.079,-.072,-.065,-.058,-.052,-.045,-.034,-.021,.024,.072,.09]
  .map(y=>[y,.0435,-.0435,.0435]),1,(p,c,s)=>{
    const x=(s+.43)*4,y=(p[1]+.056)*132-.32*x
    if(c<0)return
    const dent=.007*Math.exp(-.47*(x*x+y*y))-.0011*Math.exp(-.11*(x*x+y*y))
    p[0]-=s*dent;p[2]+=c*dent
  })

// The simulation moves the pelvis along the street. Solve the rest in
// metres relative to the paving, including a kneel before standing up.
function tumble(f){
  const progress=clamp(f.age/f.land),getUp=clamp((f.age-f.rise)/(f.stand-f.rise));
  const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
  const fall=ease(progress),kick=sin(pi*progress),force=clamp(f.speed/16);
  const press=ease(getUp*2.7),plant=ease((getUp-.25)*3.2),stand=ease((getUp-.55)/.45);
  const landed=clamp((f.age-f.land)/.18);
  const recoil=sin(pi*landed)*(1-landed)*force;
  const prone=fall*(1-press),kneel=press*(1-stand),upright=(1-fall)+stand;
  const lean=-.028*upright-1.557*prone-(.99-.29*plant)*kneel+.11*recoil;
  const twist=f.side*(kick*(.23+.29*force)+.14*prone-.113*kneel);
  // Blend the flight arc with the support height of both knees and toes.
  // A planted knee limits the drop even with the other leg still airborne.
  let hip=.923+(.205-.923)*progress**2+4*progress*(1-progress)*(.06+.47*force)+.095*recoil;
  const limbs=[];
  for(const k of side){
    const lead=k===f.side,step=lead?plant:0;
    const thigh=-.145*upright+(1.35+.012*k)*prone+(.35-1.59*step)*kneel+
      kick*(.18+.38*k*f.side);
    const shin=.265*upright+(1.845+.066*k*f.side)*prone+(1.86-1.63*step)*kneel+
      kick*(.74-.31*k*f.side);
    const ky=-.42*cos(thigh),kz=.42*sin(thigh);
    const ay=ky-.42*cos(shin),az=kz+.42*sin(shin);
    const foot=-.74*prone-.65*kneel*(1-step)-kick*.43;
    hip=Math.max(hip,.126-ky,.096-.18*sin(foot)-ay);
    // Swing out from the shoulders, fold the elbows to cushion contact,
    // then bring the hands towards the leading knee to push upright.
    const spread=.067*upright+.211*prone+.133*kneel+.084*kick;
    const arm=-.149*upright+.60*prone+.153*kneel+.49*kick;
    const fore=Math.min(arm+2.64,.43*upright+3.03*prone+1.22*kneel+1.22*kick);
    const upper=sqrt(.29**2-spread**2);
    const ey=.44-upper*cos(arm),ez=-upper*sin(arm);
    const wy=ey-.228*cos(fore),wz=ez-.228*sin(fore);
    limbs.push({ky,kz,ay,az,foot,spread,ey,ez,wy,wz,fore});
  }
  return {hip,lean,twist,limbs,prone,kick,kneel};
}
function person(p,lod=0){
  const {push,pop,box:B,cyl:C,cone:K}=G;
  const fall=p.fall&&tumble(p.fall);
  if(fall){
    lod=Math.min(1,lod);
    p={...p,air:0,speed:0,seated:false,umbrella:false,hail:0,customer:null,
      social:false,prop:null,lens:null,grip:null}
  }
  const n=(p.seed||0)>>>0, hero=p.player, named=!!p.role;
  // Seat height comes from the bus interior in metres. Keep the
  // passengers' pelvis on the cushion while the shoulders follow a look.
  const seated=!!p.seated,turn=seated?clamp(p.turn||0,-1.56,1.56):0
  const doze=seated?clamp(p.doze||0):0
  if(seated)p={...p,speed:0,air:0,pondKit:null,prop:'journey',umbrella:false,hail:0,customer:null}
  const close=hero||named,E=close?G.ball:G.purl,sleeve=close?G.wristFold:G.pleat;
  // Rooms often use small consecutive seeds. Taking just the high bits
  // used to put almost everybody in the same hat and rucksack.
  const mix=Math.imul(n+29,0x9e3779b1)>>>0,style=(mix^(mix>>>15))>>>0;
  const headgear=(style>>>5)%5,stance=fall||seated||close||p.staff||p.queue||p.travel?0:(style>>>11)%4;
  const radio=p.role==='Immy',dev=p.role==='Dev',ruth=p.role==='Ruth',mal=p.role==='Mal';
  const wet=hero&&p.pondKit,damp=wet?wet.damp:0;
  const wade=wet&&!p.air&&!p.jump?wet.balance:0;
  const coat=hero?tintCloth(0x205c68,1-.19*damp):radio?0x6f4651:dev?0x296058:ruth?0xa74329:mal?0x32445f:coats[(style>>>3)%coats.length];
  const pants=hero?tintCloth(0x283b52,1-.42*damp):jeans[((named?n:style)>>>4)%6],trim=tintCloth(coat,.677);
  const accent=hero?0xca4b23:radio?0xd09841:dev?0x2b3440:ruth?0x2e5858:mal?0xe8a754:coats[(style>>>24)%coats.length];
  const cap=hero||mal||(!named&&headgear===1),hood=!close&&headgear===3;
  const skin=hero?0xb87855:radio?0xb36c48:dev?0xa36747:tones[(named?n>>>5:style>>>10)&7];
  const locks=hero?0x30201c:ruth?0x663326:dev||radio?0x2a1d1a:hair[(named?n>>>2:style>>>17)&7];
  const speed=abs(p.speed||0),amt=clamp(speed*1.2),run=clamp((speed-1.8)/3)
  const fitted=!!fall||seated||close&&!lod
  const fast=clamp((speed-1.68)/4.5),drive=fast*fast*(3-2*fast)
  // Accelerate the point of heel contact to keep the audible footstep
  // at the same phase when spanning more ground in the air.
  const lead=clamp((speed-2.11)/1.1)
  const t=(p.phase||0)+(fitted?tau*.124*lead*lead*(3-2*lead):0),s=sin(t),c=cos(t),walk=amt*s,air=p.air||0;
  const idle=1-amt, now=(clock||0)+(n%113);
  const breath=idle*sin(2.21*now),weight=sin(1.3*now)*idle;
  const talk=!seated&&p.social&&p.rest>0;
  const gesture=talk&&!stance?.5+.5*sin(3.72*now)*cos(1.11*now):0;
  const phone=p.prop==='burst'||stance===1&&!p.umbrella&&idle>.65&&!lod;
  // Follow a glance with the chin, then let the shoulders catch up.
  // Keep the head steady through the hardest part of a running stride.
  const speaking=named&&talk&&!lod;
  const nod=.014*breath+(talk?.045*sin(now*3.41):0)
    +(close&&!lod?-.022*amt*cos(t*2-.56)+.018*idle*sin(now*1.6):0);
  const glance=idle*(.052*sin(now*.91)+.27*sin(now*.44)*Math.max(0,sin(now*.71)));
  const y=p.y??.12,h=hero?1:(.91+(n%18)*.009);
  const frame=hero?.988:radio?.945:dev?1.029:ruth?.92:.9+.037*(n%7);
  const x=p.x+(p.avoid||0)*(p.uz||0),z=p.z-(p.avoid||0)*(p.ux||0);
  if(fall)G.shadow(x,y+.014,z,.72+.32*fall.prone,.71+h*(1.34*fall.prone+.72*fall.kneel+.58*fall.kick),p.yaw||0);
  else G.shadow(x,y+.014,z,.72,.71,p.yaw||0);
  push(x,y+air,z,p.yaw||0);
  if(lod>1){
    if(seated){
      for(const k of side){
        B(k*.119,.524,-.187,.151,.16,.438,pants,fleece)
        B(k*.131,.254,-.401,.135,.503,.137,pants,fleece)
      }
      C(0,.762,0,.51*frame,.619,.326,coat,fleece,.14*turn)
      E(0,.532+.68*h,-.039,.232,.308*h,.258,cap?accent:locks,fleece,turn,-.425*doze)
      pop();return
    }
    for(const k of side)B(k*.1,.45*h,walk*k*.12,.149,.83*h,.18,pants,fleece,0,-k*walk*.38);
    C(0,1.13*h,0,.52*frame,.65*h,.36,coat,fleece);
    E(0,1.595*h,0,.244,.309*h,.269,cap?accent:locks,fleece);
    if(p.umbrella)K(.13,2*h,0,1.16,.3,1.16,accent,fleece);
    pop();return;
  }
  // Keep Jo's foot fixed to the paving during contact. Its fore-aft
  // velocity is set from the exact distance which advances p.phase.
  const stride=hero?1.55+.25*Math.max(0,speed-2):tau/4.25
  // During flight advance into a bound as the lighter shoe tucks up.
  // Preserve the leading knee even when the running cycle wraps in air.
  const bound=clamp(1.42*air)
  const leadLeg=bound?clamp(-3.8*sin(t+.56-(3.95-(p.jump||0))*.151*speed/stride),-1,1)*amt:0
  const left=fitted&&!fall&&!seated&&shoe(t+pi,stride,drive,amt,-1,idle,bound,wade,frame,leadLeg)
  const right=fitted&&!fall&&!seated&&shoe(t,stride,drive,amt,1,idle,bound,wade,frame,leadLeg)
  const sway=fall?0:seated?.004*weight:fitted?(.022*(1-drive)+.029*wade)*amt*c+idle*(.022+.016*weight):(.021+.031*wade)*amt*c+.025*weight
  let hip=.894-.046*wade+.031*idle+.0035*breath+(.021+.023*run)*amt*cos(2*t)
  if(fall)hip=fall.hip
  else if(seated)hip=.532/h
  else if(fitted){
    // A runner dips over the supporting leg, a walker rises. Lower
    // the hip a little if both moving ankle constraints cannot be met.
    hip=.898+.025*idle-.041*wade+.002*breath+amt*(.017*cos(2*t)-drive*(.034+.075*cos(2*t)))+.013*air
    for(const shoe of [left,right]){
      const dz=shoe.z-shoe.hipZ
      hip=Math.min(hip,shoe.y+sqrt(Math.max(.25,.848**2-dz*dz)))
    }
  }
  function limb(x,y,z,Y,Z,w,col,depth=1,T=null,X=x){
    const H=Y-y,D=Z-z,dX=X-x,rise=h*sqrt(H*H+D*D),pitch=Math.atan2(D,H);
    if(T)T((x+X)/2,h*(Y+y)/2,h*(Z+z)/2,w,sqrt(rise*rise+dX*dX),depth*w,col,fleece,0,pitch,-Math.atan2(dX,rise));
    else if(lod)C(x,h*(Y+y)/2,h*(Z+z)/2,w,rise+.042,w*depth,col,fleece,0,pitch);
    else sleeve(x,h*(Y+y)/2,h*(Z+z)/2,w/.14,(rise+.088)/.336,depth*w/.14,col,fleece,0,pitch)
  }
  for(const k of side){
    if(fall){
      const q=fall.limbs[k<0?0:1],base=k*.097*frame;
      const spread=k*(.039*fall.prone+.124*fall.kick+.052*fall.kneel);
      const kneeX=base+spread,ankleX=base+spread*1.46;
      limb(ankleX,hip+q.ay,q.az,hip+q.ky,q.kz,.139,pants,1.079,G.cutCalf,kneeX);
      limb(kneeX,hip+q.ky,q.kz,hip,0,.174*frame,pants,1.042,G.cutJeans,base);
      push(ankleX,(hip+q.ay-.033)*h,q.az*h,k*.12,q.foot)
    }else if(seated){
      const x=k*.109*frame,j=k*.145*frame
      const z=-.415+.024*k+.031*sin(n),ankle=.089/h,bend=.517/h
      limb(j,ankle,z,bend,-.402,.139,pants,1.079,G.cutCalf,k*.129*frame)
      limb(k*.129*frame,bend,-.402,hip,0,.174*frame,pants,1.042,G.cutJeans,x)
      push(j,.056,z*h,.096*k)
    }else if(fitted){
      const q=k<0?left:right,base=k*.097*frame
      const reach=hip-q.y,back=q.z-q.hipZ,span=sqrt(reach*reach+back*back)
      const bend=sqrt(Math.max(.0001,.425**2-.25*span*span))/span
      const hipX=base+sway,kneeX=.586*hipX+.414*q.x-.009*k*amt
      const knee=(hip+q.y)/2-back*bend,kneeZ=(q.z+q.hipZ)*.5-reach*bend
      limb(q.x,q.y,q.z,knee,kneeZ,.139,pants,1.079,G.cutCalf,kneeX)
      limb(kneeX,knee,kneeZ,hip,q.hipZ,.174*frame,pants,1.042,G.cutJeans,hipX)
      C(q.x+(kneeX-q.x)*.13,(q.y+.13*(knee-q.y))*h,(q.z+(kneeZ-q.z)*.13)*h,.123,.033,.124,tintCloth(pants,1.272),fleece,0,Math.atan2(kneeZ-q.z,knee-q.y))
      push(q.x,q.toeY*h,q.toeZ*h,(.044*amt+idle*(k===1?.09:.162))*k,q.pitch)
    }else{
      const leg=k*.097*frame, q=-k*c,lift=Math.max(0,q)*amt+air*(k>0?.71:.38);
      const ankle=.091+(.109+.207*run+.112*wade)*lift;
      const back=k*(q<0?Math.asin(s)*.63:s)*amt*(.307+.138*run)+lift*run*.209+k*idle*.049;
      const reach=hip-ankle,span=sqrt(reach*reach+back*back);
      const bend=sqrt(Math.max(.0001,.422*.422-.25*span*span))/span;
      const knee=(hip+ankle)/2-back*bend,kneeZ=back*.5-reach*bend;
      limb(leg,ankle,back,knee,kneeZ,.14,pants,1.04);
      limb(leg,knee,kneeZ,hip,0,.172*frame,pants,1.095);
      if(!lod){
        E(leg,knee*h,kneeZ*h,.15,.144,.153,pants,fleece);
        C(leg,(ankle+.063)*h,(back+(kneeZ-back)*.166)*h,.124,.044,.133,tintCloth(pants,1.32),fleece,0,Math.atan2(kneeZ-back,knee-ankle))
      }
      const footPitch=-lift*(.35+.59*run)-.087*k*walk;
      push(leg,(ankle-.033)*h,back*h,.076*k,footPitch)
    }
    if(lod)B(0,0,-.045,.133,.1,.26,boots,fleece);
    else{
      G.trainer(0,.01,0,1,1,1,boots,fleece);
      G.trainer(0,-.043,0,1.037,.263,1.034,hero||n%3?cream:boots,fleece);
      if(close){
        for(let i=0;i<3;i++)B(0,.036+i*.011,-.127+i*.02,.071,.009,.009,hero?0x9aa59f:0x544745,fleece,0,.34);
        B(k*.059,.002,-.048,.012,.018,.083,hero?cream:0x785d4b,fleece,0,.32)
      }
    }
    pop()
  }
  const prop=p.prop;
  // Packed for the station. Keep the wheels planted as Immy shifts her weight.
  if(prop==='suitcase'&&!lod){
    push(.414,0,-.113,-.195);
    const shell=0xb14e3d,rim=0x733a31;
    G.ruck(0,.36,0,1.246,1.38,1.24,shell,fleece);
    G.ruck(0,.366,.012,1.27,1.414,.114,rim,fleece);
    G.ruck(0,.31,-.092,1.108,.942,.52,0x9c4134,fleece);
    B(0,.419,-.164,.108,.052,.012,cream);
    B(-.022,.42,-.172,.041,.024,.008,0x2c747a);
    for(const k of side){
      C(.142*k,.045,.045,.075,.053,.075,ink,chrome,0,0,pi/2);
      C(.094*k,.85,.054,.017,.56,.017,aluminiumCoat,chrome);
      C(.094*k,.993,.054,.022,.03,.022,ink)
    }
    B(0,1.124,.054,.23,.044,.038,ink);
    // Battery radio. A tuning scale, one red LED, a bent aerial.
    push(0,.724,-.041,0,-.125);
    B(0,0,0,.258,.153,.106,0xe6d5b9);
    C(.053,0,-.056,.119,.012,.119,ink,chrome,0,pi/2);
    for(let j=-3;j<=3;j++)B(.053,j*.013,-.064,.104-j*j*.005,.004,.005,0x626359,chrome);
    B(-.061,.031,-.056,.087,.021,.008,ink);
    B(-.05,.031,-.061,.005,.018,.004,0xf68329,'lamp');
    for(const k of side)C(-.061+k*.024,-.024,-.064,.033,.027,.033,ink,chrome,0,pi/2);
    C(.164,.229,.025,.008,.337,.008,aluminiumCoat,chrome,0,0,-.372);
    pop();pop()
  }
  const pitch=fall?fall.lean:seated?-.081+.009*breath:-.028-.061*amt-.171*run+nod*.3-.088*wade;
  const slant=fall?fall.twist:seated?.139*turn:named?(radio?.134:dev?-.107:ruth?.159:-.144):hero?0:.107*(stance-1.5)*idle;
  push(sway,hip*h,0,-.139*walk+slant+(speaking?.026*sin(now*1.78-.35):0),pitch,
    fall?p.fall.side*(.34*fall.kick-.076*fall.prone):seated?.006*weight:.041*walk+.03*weight-.03*gesture);
  if(fitted)G.pelvis(0,.011*h,0,frame*.976,h*.86,.856,pants,fleece,.326*walk);
  else C(0,.019*h,0,.371*frame,.155*h,.252,pants,fleece);
  const long=ruth||radio||(!close&&(style>>>14)%6===0);
  const base=seated?.279:long?.206:hero?.246:.268,length=seated?.968:long?1.222:hero?1.092:1;
  if(lod)C(0,base*h,0,.427*frame,.552*h*length,.277,coat,fleece);
  else{
    const jacket=close?G.parka:G.outerwear;
    jacket(0,base*h,0,frame,length*h,1,coat,fleece);
    for(const k of side){
      if(!fitted)E(.186*k*frame,.442*h,0,.187,.163*h,.186,coat,fleece,0,0,-k*.47);
      B(.123*k*frame,.129*h,-.129,.026,.146,.019,trim,fleece,k*.451,.05,k*.46);
      B(.142*k*frame,.072*h,-.117,.021,.023,.017,hero?cream:ink,chrome,k*.451);
    }
    // Stop the zip below the knitted collar, including the longer coats.
    const zipFrom=base-.242*length,zipTo=close?.438:base+.242*length;
    B(0,(zipTo+zipFrom)*h/2,-.144,.011,(zipTo-zipFrom)*h,.012,trim,chrome);
    B(0,(close?.412:.434)*h,-.154,.018,.047,.01,hero?cream:0xd2b886,chrome);
    if(hero||dev){
      for(let j=0;j<4;j++)C(0,(.117+.087*j)*h,0,(.411+.014*abs(j-1))*frame,.0046,.301,trim,fleece)
    }
    if(long){
      for(const k of side){
        E(k*.039,.397*h,-.143,.043,.219,.022,accent,'wool',0,.105,.287*k);
        for(let j=0;j<3;j++)C(k*.034,(.05+.093*j)*h,-.144,.016,.053,.016,0xd89c54,'wood',0,0,pi/2)
      }
    }
    E(0,.486*h,.115,.42*frame,.177*h,.217,trim,fleece,0,-.41)
  }
  C(0,.564*h,0,close?.104:.136,.176*h,close?.119:.133,skin,'skin');
  (close&&!lod?G.snood:E)(0,(close?.54:.521)*h,-.011,(close?.309:.351)*frame,.128,close?.265:.303,accent,'wool');
  if(!lod){
    (close&&!lod?G.snood:E)(.035,.487*h,-.034,(close?.272:.293)*frame,.1,close?.256:.271,tintCloth(accent,.88),'wool',0,-.035,.187);
    if(long){
      push(.079,.319*h,-.159,.225,.119,-.111);
      G.muffler(0,0,0,1,1,1,accent,'wool');
      if(close)for(let i=-3;i<=3;i++)C(.011*i,-.166+i*.005,0,.008,.036+.007*sin(i*3.28),.008,accent,'wool',0,.071,.112*sin(i));
      pop()
    }
  }
  const umbrella=p.umbrella;
  // Ruth lifts the canopy to talk in the rain. Move the elbow and
  // handle together, leaving the fingers wrapped around the shaft.
  const raise=umbrella&&ruth&&p.lens ? .294 : 0
  const coffee=!fall&&!seated&&!close&&n%7===0&&!umbrella&&!phone;
  const pole=!fall&&radio&&!prop,cups=prop==='cups';
  const order=!seated&&!lod&&(p.customer||hero&&window.game?.delivery?.carrying());
  const bagged=!fall&&dev&&!seated&&!cups&&!umbrella
  const paper=prop==='notice'||prop==='rota'||prop==='ticket';
  for(const k of side){
    const arm=order&&k===(hero?-1:1),parcel=arm&&(hero||order.parcel);
    const reach=arm?order.reach:0;
    const x=(.219*frame+.011+.027*amt+(parcel?.031:0))*k;
    const held=!fall&&(k===1?pole||!seated&&dev||umbrella||coffee||phone||prop==='flask':cups||paper);
    const wave=k<0&&!parcel?(stance===2?.59*idle:gesture):0;
    // Rotate a free arm at the shoulder. The hand and cuff follow
    // the same arc, even if rain brings the umbrella back at the lip.
    const brace=!lod&&!held&&!parcel&&(wade||.781*bound);
    if(brace){
      const angle=.59+.166*amt+.167*k*c*amt+.12*sin(2.64*now+k);
      push(x,.446*h,0,0,0,k*brace*angle);push(-x,-.446*h,0)
    }
    const swing=(.128+.121*run-.053*wade)*walk*k+.009*breath;
    let elbowY=.194+run*.06+.081*abs(walk)+.021*wade,elbowZ=held?-.016:.06-swing-.065*wave-air*.18;
    let wristY=held?(cups&&k<0?.282:.318):-.018+.106*abs(walk)+run*.187+.276*wave+air*.125+.116*wade;
    let wristZ=held?-.232:elbowZ-.109-.101*run-swing*.4-.118*wave-.062*wade;
    if(reach){
      elbowY+=(.216-elbowY)*reach;elbowZ+=(-.128-elbowZ)*reach;
      wristY+=(.162-wristY)*reach;wristZ+=(-.394-wristZ)*reach
    }
    // A waiting customer raises the upper arm, then waves from the elbow.
    const hail=!lod&&k>0&&p.hail;
    if(hail){push(x,.446*h,0,0,0,hail*1.54);push(-x,-.446*h,0)}
    // The free arm pumps from the shoulder, with a tighter elbow as the
    // pace picks up. Props use their original wrist positions, including
    // the hand which must meet the waiting customer's bag.
    let wristX=x,elbowX=x
    if(fitted){
      const shoulder=.181*frame*k,elbow=.223*frame*k
      elbowX=x+.016*k
      if(fall){
        const q=fall.limbs[k<0?0:1];
        elbowX=shoulder+k*q.spread;elbowY=q.ey;elbowZ=q.ez;
        wristX=elbowX-k*.082;wristY=q.wy;wristZ=q.wz;
      }else if(raise&&k>0){
        elbowY=.365;elbowZ=-.185
        wristX=x+.025;wristY=.318+raise;wristZ=-.224
      }else if(seated){
        elbowX=.219*k*frame
        elbowY=.169+.009*breath
        elbowZ=-.101
        wristX=k*.123*frame
        wristY=.149+.002*breath
        wristZ=-.303
      }else if(!held&&!parcel&&!reach&&!hail){
        const front=k*amt*sin(t-.123)
        const swing=(.36+.365*run-.063*wade)*front-.104*amt-.392*run
        const a=(swing+.009*breath-.18*idle+.072*idle*k-.102*wave)*(1-bound)
          +bound*(-.056-.769*k*leadLeg)
        const b=a+.438+(.877*run+.066*wade)*(1-bound)+.256*wave+.214*bound
        elbowZ=-.289*sin(a)
        elbowY=.441-.289*cos(a)
        wristY=elbowY-.234*cos(b)+.15*wave
        wristZ=elbowZ-.234*sin(b)-.038*wave
        elbowX=elbow+k*(.014+.021*amt+.008*idle*weight)
        wristX=k*(.235*frame+.018+.012*amt-.035*run*Math.max(0,front))-.014*idle
      }
      limb(elbowX,elbowY,elbowZ,.437,.008,.155*frame,coat,1.07,G.cagoule,shoulder)
    }else limb(x,elbowY,elbowZ,.446,0,.147*frame,coat,1.056);
    if(hail){
      push(x,elbowY*h,elbowZ*h,0,0,hail*(1.42+.39*sin(now*8)));
      push(-x,-elbowY*h,-elbowZ*h)
    }
    if(fitted){
      const a=(elbowY-wristY)*h,b=(elbowZ-wristZ)*h
      const len=sqrt(a*a+b*b),dx=elbowX-wristX
      const pitch=Math.atan2(b,a),roll=-Math.atan2(dx,len),span=sqrt(len*len+dx*dx)
      // Cut the sleeve off at the wrist. Align the ribbing with the
      // forearm so a bent hand cannot poke the cuff through the coat.
      const u=.5+.014/span
      G.wristFold(wristX+dx*u,wristY*h+a*u,wristZ*h+b*u,.872*frame,
        (span+.074)/.336,.929*frame,coat,fleece,0,pitch,roll)
      const v=.002/span
      if(!lod)C(wristX+dx*v,wristY*h+a*v,wristZ*h+b*v,.109*frame,.041,.115*frame,trim,'wool',0,pitch,roll)
    }else limb(x,wristY,wristZ,elbowY,elbowZ,.129*frame,coat,1.053);
    if(lod)continue;
    if(!fitted)E(x,elbowY*h,elbowZ*h,.13,.131,.139,coat,fleece);
    const glove=hero?boots:skin,mat=hero?fleece:'skin';
    const carrying=cups||k>0&&(bagged||prop==='flask'||raise)
    const curl=fall?fall.limbs[k<0?0:1].fore:seated?1.432:carrying?1.912:held?1.33:Math.atan2(elbowZ-wristZ,elbowY-wristY)*.73
    push(wristX,wristY*h,wristZ*h,seated?-.112*k:-k*(.093+.47*wave),curl,seated?0:-k*.118)
    if(seated)push(0,0,0,-k*1.181)
    if(!fitted)C(0,.026,0,.108*frame,.048,.115,trim,'wool');
    if(!carrying){
      if(close||hail)hand(k,held||parcel||run>.62,hail||wave,hero,glove,mat);
      else{
        E(0,-.035,0,.075,.13,.085,glove,mat);
        E(-.025*k,-.032,-.038,.039,.078,.037,glove,mat,0,.203,-k*.31)
      }
    }
    if(seated)pop()
    pop();
    if(carrying){
      push(wristX,wristY*h,wristZ*h)
      hold(k,skin,bagged,raise)
      pop()
    }
    // Attach before unwinding the shoulder and elbow of a wave.
    if(k>0&&p.grip)p.grip(wristX,wristY*h,wristZ*h);
    if(hail){pop();pop();pop();pop()}
    if(parcel)game.delivery.bag(order,x,wristY*h,wristZ*h,swing,k);
    if(brace){pop();pop()}
    if(k>0&&pole){
      push(x,.34*h,-.242*h,0,-.211,.149);
      C(0,.21,0,.032,.69,.032,0x576466,chrome);
      C(0,-.078,0,.029,.049,.029,0x2ba77f);
      C(0,.55,0,.051,.231,.051,ink,'metal',0,pi/2);
      E(0,.546,-.121,.084,.092,.158,0x353743,fleece);
      B(0,.091,-.029,.127,.173,.059,ink,chrome);
      B(0,.118,-.062,.082,.049,.004,0x6faf99,'lamp');
      E(.04,.057,-.064,.017,.017,.007,0xff3a19,'lit');
      for(let j=-1;j<=1;j++)C(j*.03,.082,-.063,.014,.008,.014,cream,chrome,0,pi/2);
      pop()
    }
    if(cups){
      // One each at FarGo. Stagger the hands and distinguish the sleeves.
      const colour=k>0?0xab4124:0x236b65;
      push(x-.043*k,wristY*h+.02,wristZ*h-.085);
      C(0,0,0,.088,.145,.088,cream);
      C(0,.002,0,.092,.081,.092,colour);
      C(0,.065,0,.094,.015,.094,cream);
      C(0,.078,0,.103,.013,.103,ink);
      C(0,.088,0,.093,.009,.093,ink);
      B(-.011,.093,-.029,.019,.007,.018,0xcbb286);
      C(0,.01,-.047,.028,.005,.028,cream,'plain',0,pi/2);
      pop()
    }else if(k>0&&bagged){
      push(x-.049,wristY*h+.024,wristZ*h-.108,.15,-.121,.057)
      chips();pop()
    }
    if(k>0&&prop==='flask'){
      push(x-.043,wristY*h+.02,wristZ*h-.085,.12,-.094);
      G.flaskWall(0,0,0,1,1,1,0x369893,chrome)
      C(0,-.091,0,.094,.022,.094,aluminiumCoat,chrome);
      C(0,.09,0,.094,.022,.094,aluminiumCoat,chrome);
      C(0,.109,0,.095,.022,.095,ink);
      C(-.012,.125,-.013,.054,.019,.046,ink);
      B(0,.055,-.043,.078,.028,.008,cream);
      G.sign(0,.055,-.0475,.076,.024,'LOWER AVE',cream,ink)
      pop()
    }
    if(k<0&&paper){
      push(x+.063,.341*h,-.329,.221,-.146,.117);
      if(prop==='ticket'){
        // The orange bands of the old paper single.
        B(0,0,0,.103,.069,.006,cream);
        for(const j of side)B(0,j*.027,-.004,.102,.011,.004,0xf8842b);
        G.sign(0,.007,-.004,.091,.018,'COVENTRY',cream,ink)
        B(-.016,-.007,-.004,.038,.005,.003,ink)
      }else if(prop==='rota'){
        B(0,0,0,.114,.114,.009,0xeacb87);
        G.sign(0,.033,-.006,.105,.025,'STAFF ROTA',0xeacb87,ink)
        for(let j=-1;j<=1;j++)B(.005,j*.012,-.006,.061,.004,.003,ink);
        // Five chords in red biro on the back of the beer mat.
        for(let i=0;i<5;i++){
          const a=i*tau/5
          B(-.029+.0045*sin(a),-.032+.0045*cos(a),-.006,.027,.003,.002,0xad3826,'plain',0,0,-a)
        }
      }else{
        B(.038,.016,0,.173,.201,.006,cream);
        G.sign(.038,.079,-.004,.134,.028,'ROOM TO LET',0x2b606a,cream)
        for(let j=0;j<4;j++)B(.049,.051-j*.016,-.004,.096+.029*sin(j*4),.006,.003,ink);
        for(let j=0;j<7;j++)B(-.033+j*.022,-.084,-.001,.017,.063,.005,cream,'plain',0,.213*sin(j))
      }
      pop()
    }
    if(k>0&&coffee){
      C(x,.349*h,-.306*h,.084,.127,.084,cream);
      C(x,.345*h,-.306*h,.089,.068,.089,0x9c6546);
      C(x,.421*h,-.306*h,.095,.02,.095,ink)
    }
    if(k>0&&prop==='burst'){
      B(x,.381*h,-.278*h,.147,.078,.014,ink,chrome,0,-.06)
      B(x,.381*h,-.269*h,.126,.068,.004,0x86afb5,'lamp',0,-.06)
      E(x+.055,.402*h,-.287*h,.014,.014,.009,0x567588,'glass')
    }else if(k>0&&phone){
      B(x,.373*h,-.285*h,.079,.142,.013,ink,chrome,.263,-.56);
      B(x-.003,.376*h,-.277*h,.066,.116,.014,0x90a7ab,'lamp',.263,-.56);
    }
  }
  if(!seated&&(hero||!named&&n%3&&!p.staff)){
    const bag=hero?tintCloth(0xc58a32,1-.126*damp):coats[(style>>>15)%coats.length];
    const satchel=!hero&&(style>>>8)%3===0;
    if(satchel){
      B(-.018,.266*h,.137,.042,.512*h,.026,boots,fleece,0,-.117,.64);
      if(!lod){
        B(-.028,.306*h,-.148,.04,.472*h,.026,boots,fleece,0,.061,.577);
        B(-.148,.5*h,.002,.043,.038,.25,boots,fleece);
      }
    }
    // Let the loaded pack lag the body as she plants the leading foot.
    push(satchel?.128:hero?-.012*walk:0,(satchel?.013:.299)*h+
      (hero?amt*(.012+.009*run)*cos(2*t-.83):amt*.014*cos(2*t)),.198,
      .058*walk+(satchel?.307:0),.029*walk,-.056*walk);
    if(lod)B(0,0,0,.304,(satchel?.244:.403)*h,.161,bag,fleece);
    else if(satchel){
      G.ruck(0,0,0,1.15,.56,.821,bag,fleece);
      G.ruck(0,.055,.05,1.151,.352,.47,tintCloth(bag,.83),fleece);
      B(0,-.002,.096,.048,.096,.018,0x513631,fleece);
      B(0,.009,.108,.063,.027,.012,aluminiumCoat,chrome)
    }
    else if(hero){
      // A scuffed leather base, the two slots of a lash tab and a brass
      // pull on a woven loop which swings a little behind each step.
      const leather=0x74452b,thread=0xf5dca8
      G.bookBag(0,0,0,1,1,1,bag,fleece)
      G.bookBag(0,-.175,.002,1.011,.223,1.063,0x613f2c,fleece)
      G.bookBag(0,-.055,.095,.866,.393,.43,tintCloth(bag,1.07),fleece)
      G.bow(0,-.019,.137,.013,.242,.039,boots,fleece,pi,0,pi/2)
      B(0,.103,.083,.069,.069,.008,leather,fleece,0,-.164,.785)
      for(const k of side){
        B(k*.011,.102,.089,.007,.043,.004,boots,fleece,0,-.164)
        G.webbing(k*.127,0,0,1,1,1,boots,fleece,0,0,-.035*k)
        B(k*.127,.036,-.349,.043,.025,.014,aluminiumCoat,chrome,.34*k)
        B(k*.088,.095,.077,.015,.069,.009,thread,fleece,-.252*k,-.167,.027*k)
        C(k*.147,-.066,.004,.07,.185,.115,tintCloth(bag,.863),fleece)
        C(k*.148,.019,.006,.073,.018,.118,leather,fleece,0,0,-.071*k)
        B(k*.039,.223,.004,.017,.062,.023,boots,fleece,0,0,.463*k)
      }
      B(0,.246,.005,.066,.016,.022,boots,fleece)
      C(.156,.041,.018,.06,.11,.06,0x8cafaf,chrome)
      C(.156,.104,.018,.041,.028,.041,ink)
      push(.087,-.016,.134,0,-.096-.026*cos(2*t)*amt,.153+.41*amt*sin(t-.36))
      B(0,-.016,0,.018,.031,.008,aluminiumCoat,chrome)
      B(0,-.047,.002,.013,.05,.008,boots,fleece)
      C(0,-.076,.008,.029,.007,.029,0xf4cf8f,chrome,0,pi/2)
      pop()
    }
    else{
      G.ruck(0,0,0,1,h,1,bag,fleece);
      G.ruck(0,-.18*h,.013,1.012,.179*h,1.053,0x553e30,fleece);
      G.ruck(0,-.056*h,.098,.867,.366*h,.353,bag,fleece);
      B(0,-.023*h,.13,.221,.011,.009,boots,fleece);
      B(.079,-.044*h,.14,.016,.052,.011,aluminiumCoat,chrome);
      B(0,.093*h,.086,.082,.082,.012,0x734628,fleece,0,0,.785);
      for(const k of side){
        B(k*.131,.058,-.323,.049,.351,.044,boots,fleece,.34*k,.072,k*-.116);
        B(k*.127,.036,-.349,.043,.025,.014,aluminiumCoat,chrome,.34*k);
        B(k*.09,.095,.089,.014,.083,.011,cream,fleece);
      }

    }
    pop()
  }
  // Tip the chin towards the listener when offering the flask, keeping
  // the eyes on Jo above the rim rather than following the hand.
  const offering=prop==='flask',lens=p.lens
  // A camera low enough to see a shop sign should catch the speaker's
  // eye. Follow the listener partly with the chin and partly with the gaze.
  const tilt=lens?clamp(Math.atan2(lens.y-y-(hip+.69)*h,Math.hypot(x-lens.x,z-lens.z)),-.47,.27):0
  const look=lens?delta(p.yaw,Math.atan2(lens.x-x,z-lens.z)):0
  const yaw=fall?p.fall.side*(.97*fall.prone-.26*fall.kick):seated?turn+.218*glance:lens?.57*look+.036*glance:
    .122*walk+.054*sin(.5*t+n)+(offering?.12:named?.25:1)*glance
  const pitchHead=lens?.024+.605*tilt+nod*.34:
    (seated?.063-.427*doze:.036)+.23*run+nod-(offering?.137:phone?.372:0)
  push(0,(close?.69:.668)*h,-.027,yaw-slant,pitchHead,
    -.022*walk-.035*weight+.071*gesture+.153*doze)
  portraitHead(p,n,hero,coat,accent,skin,locks,cap,hood,lod,now,lens?look*.009:glance*(offering?.004:.016),gesture)
  pop();
  if(umbrella){
    push(.219*frame+.011+.027*amt,(.31+raise)*h,-.292*h,0,.212+.162*run,-.047*walk+.141);
    C(0,.409,0,.016,1.106,.016,ink,chrome);
    if(lod)K(0,.827,0,1.175,.291,1.175,hero?0x364254:accent,fleece);
    else G.canopy(0,.824,0,1,1,1,hero?0x283e51:accent,fleece);
    C(0,.953,0,.029,.089,.029,boots,fleece);
    if(!lod){
      G.braid(0,.824,0,1.007,1.002,1.007,hero?0xbd8050:trim,fleece);
      C(0,-.014,0,.038,.167,.038,boots,fleece);
      C(0,.641,0,.031,.091,.031,aluminiumCoat,chrome);
      if(close)for(let i=0;i<10;i++){
        push(0,.668,0,i*tau/10-pi*.5);
        B(.15,.131,0,.35,.008,.008,aluminiumCoat,chrome,0,0,.543);
        G.purl(.612,-.021,0,.026,.031,.025,ink,chrome);
        pop()
      }
    }
    pop()
  }
  pop();pop();
}
const aluminiumCoat=0xa7a99c;
const sizes={pixo:[1.60,3.565,1.47],hatch:[1.76,4.04,1.46],estate:[1.83,4.66,1.54],van:[2,5.36,2.33],taxi:[1.88,4.58,1.57],bus:[2.52,10.7,4.22]};
const size=type=>sizes[type]||sizes.hatch;
const bodies=[0x333a43,0xa72c2b,0xf0eae0,0x385878,0x949b9c,0x324544,0x29262f,0x457090,0xb9b6aa,0x872e42,0x56576b,0x2b3643,0xc5b694,0x969da5];
const plates=['BJ17 NRV','CV06 TPE','LM15 OJJ','BF59 SKP','GY11 DSN','WG64 BRW','KS08 BUK','LM18 VDA','LA61 MGL','BG67 EPC','WB53 RUE','YS62 PWL'];
const tyre=0x17191b,hub=0xa5a7a5,rim=0x53575c,glass=0x293944;
// A five-door pressing, lofted once at load time. Stations run longitudinally
// from the number plate to the boot. Sills, shoulders and roof gutters turn
// the corners independently. Shape changes are measured in local metres.
const shells={};
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
function strip(list,rows){
  const normals=rows.map((row,i)=>row.map((_,j)=>{
    const [a,b,c]=sub(row[Math.min(row.length-1,j+1)],row[Math.max(0,j-1)]);
    const [x,y,z]=sub(rows[Math.min(rows.length-1,i+1)][j],rows[Math.max(0,i-1)][j]);
    const n=[b*z-c*y,c*x-a*z,a*y-b*x],len=Math.hypot(...n);
    return n.map(q=>q/(len||1))
  }));
  const vert=(i,j)=>list.push(...rows[i][j],...normals[i][j]);
  for(let i=1;i<rows.length;i++)for(let j=1;j<rows[i].length;j++){
    vert(i-1,j-1);vert(i-1,j);vert(i,j);
    vert(i-1,j-1);vert(i,j);vert(i,j-1)
  }
}
const intervals=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
// The turned profile carries a rolled shoulder and a bead. Model the
// hubcap separately so the offside rear Pixo wheel can keep losing one.
function wheelTooling(){
  const rubber=[],steel=[],split=[],solid=[];
  function turn(mesh,profile,n=20){
    strip(mesh,profile.map(([x,r])=>intervals(n,t=>[x,cos(t*tau)*r,sin(t*tau)*r])))
  }
  turn(rubber,[[-.109,.75],[-.069,1],[.069,1],[.093,.968],
    [.115,.847],[.116,.602],[.098,.594]]);
  turn(steel,[[.098,.63],[.12,.627],[.099,.581],
    [.088,.491],[.111,.284],[.117,.169],[.125,.114],[.127,0]],16);
  // Fractional radius in y and z. Axial positions in metres.
  for(const mesh of [split,solid]){
    turn(mesh,[[.11,.648],[.131,.635],[.13,.585],[.113,.561]]);
    turn(mesh,[[.113,.217],[.139,.176],[.146,0]],12);
    const count=mesh===split?6:5;
    for(let j=0;j<count;j++){
      const at=(r,angle,x)=>[x,r*cos(angle),r*sin(angle)];
      const centre=tau*j/count;
      for(const k of mesh===split?side:[0]){
        const beam=(r,a,w,x)=>[at(r,a-w,x-.016),at(r,a-w*.85,x),at(r,a+w*.85,x),at(r,a+w,x-.016)];
        strip(mesh,[beam(.17,centre,.39,.137),beam(.325,centre+k*.073,.14,.139),
          beam(.59,centre+k*.24,k?.055:.121,.129)]);
      }
    }
  }
  for(const [name,mesh] of Object.entries({rubber,steel,split,solid}))G.define('road_'+name,mesh)
}
wheelTooling();
function coachwork(type,style=type){
  const [w,l,h]=size(type), W=w/2,L=l/2;
  const pixo=type==='pixo',estate=type==='estate',taxi=type==='taxi',compact=style==='mini';
  const start=-L+(pixo?.81:estate?1.246:compact?.906:1.11),end=L-(taxi?.644:.118);
  const F=start+(pixo?.695:compact?.678:estate?.746:.824);
  const R=end-(taxi?.54:estate?.184:compact?.302:pixo?.317:.435);
  const pillar=F+(R-F)*(taxi?.45:estate?.37:.409),width=W-.082;
  const sill=pixo?.814:compact?.799:estate?.865:.848, rise=pixo?.151:compact?.186:estate?.065:.127;
  const belt=z=>sill+clamp((z-start)/(end-start))*rise;
  const bow=z=>(z-(F+R)/2)/((R-F)/2);
  const roofY=z=>h-.051-(compact?.087:estate?.029:.056)*bow(z)**2;
  const roofX=z=>width-(estate?.09:.124)-.039*bow(z)**2;
  const paint=[],windows=[],trim=[],front=[],back=[],alloy=[],seams=[],wipers=[];

  // A broad saloon nose, a short rounded city-car nose, a flat estate.
  const snub=pixo||compact, top=pixo?.591:compact?.576:estate?.665:.618;
  const station=[
    [-L,.602,top],[-L+.018,.72,top+.039],[-L+.092,.864,top+.066],
    [-L+.193,.944,top+.099],[-L+.342,.981,snub?.732:estate?.79:.751],
    [start-.17,1,sill-.039],[start,1,sill],
    [start+.38,.994],[pillar,.99],[pillar+.449,.991],[end-.42,1],[end,1]
  ];
  if(taxi)station.push([L-.264,.985]);
  station.push([L-.09,.947,belt(end)-.046],[L-.024,.827,belt(end)-.086],[L,.68,belt(end)-.116]);
  station.sort((a,b)=>a[0]-b[0]);
  const sections=station.map(([z,u,y=belt(z)])=>{
    const half=W*u,drop=(1-u)*.21;
    return [[half*.913,.183+drop,z],[half*.973,.221+drop,z],[half*.988,.32,z],
      [half*.99,.442,z],[half*.991,y-.137,z],[half,y-.099,z],[half-.024,y-.046,z],[half-.082*u,y,z]]
  });
  for(const k of side)strip(paint,sections.map(row=>row.map(([x,y,z])=>[k*x,y,z])));
  for(const row of [sections[0],sections.at(-1)])strip(paint,row.map(([x,y,z],j)=>
    intervals(8,t=>[x*(t*2-1),y+(j===row.length-1?.035*4*t*(1-t):0),z])));
  for(const rows of [sections.slice(0,7),sections.slice(11)]){
    strip(paint,rows.map(row=>{
      const [x,y,z]=row.at(-1);
      return intervals(8,t=>[x*(t*2-1),y+.035*4*t*(1-t),z])
    }))
  }
  // Curve the windscreen cross-section and move the posts onto its
  // surface. The glass shader reads these points in vehicle metres.
  function corner(k,t,bottom,top){
    const x=width+(roofX(top)-width)*t+.025*sin(pi*t);
    return [k*x,belt(bottom)+(roofY(top)-belt(bottom))*t,bottom+(top-bottom)*t]
  }
  for(const [base,cap] of [[start,F],[end,R]]){
    const at=(t,u,inset=0)=>{
      const [x,y,z]=corner(1,t,base,cap),crown=1-u*u;
      return [x*u,y+(.035+.021*t)*crown+inset,z+Math.sign(base)*.052*crown*sin(pi*t)]
    };
    const row=(t,a,b,n)=>intervals(n,u=>at(t,a+u*(b-a)));
    const extent=t=>.946-.061*(t**9+(1-t)**10);
    const steps=[0,.066,.16,.34,.55,.77,.9,.95,1];
    strip(windows,steps.map(t=>row(t,-extent(t),extent(t),12)));
    for(const k of side){
      strip(trim,steps.map(t=>row(t,k*extent(t),k*.974,1)));
      strip(paint,steps.map(t=>row(t,k*.974,k,1)));
    }
    for(const [t,a] of [[0,.063],[1,.958]])strip(trim,[t,a].map(q=>intervals(12,u=>at(q,(u*2-1)*extent(q),.004))));
    if(base===start){
      for(const k of side){
        const left=k>0?-.064:-.84;
        strip(wipers,intervals(9,u=>[at(.096+.018*u,left+u*.736,.011),at(.115+.018*u,left+u*.736,.011)]));
        strip(wipers,intervals(5,u=>[at(.04+.06*u,left+.58-.202*u,.011),at(.04+.06*u,left+.615-.202*u,.011)]));
      }
    }
  }
  for(const k of side){
    const q=end-(taxi?.146:estate?.174:compact?.542:.345),p=R-(taxi?.163:estate?.176:.206);
    const steps=[0,.052,.15,.47,.78,.91,.948,1];
    const band=(bottom,top,bottom2,top2,to,round=0)=>strip(to,steps.map(t=>{
      const inset=round*(.079*t**8+.041*(1-t)**8);
      return [corner(k,t,bottom+inset,top+inset),corner(k,t,bottom2-inset,top2-inset)]
    }));
    band(start,F,start+.091,F+.066,paint);
    band(start+.091,F+.066,pillar-.037,pillar-.059,windows,1);
    band(pillar-.037,pillar-.059,pillar+.061,pillar+.034,trim,-1);
    band(pillar+.061,pillar+.034,q,p,windows,1);
    band(q,p,end,R,paint);
    for(const [a,b,j] of [[start+.091,F+.066,1],[q,p,-1]]){
      strip(trim,steps.map(t=>[corner(k,t,a,b),corner(k,t,a+j*(.018+.079*t**8+.041*(1-t)**8),b+j*(.018+.079*t**8+.041*(1-t)**8))]))
    }
    for(const [a,b] of [[0,.038],[.953,1]]){
      strip(trim,[a,b].map(t=>intervals(6,u=>{
        const v=corner(k,t,start+.081+(q-start-.081)*u,F+.053+(p-F-.053)*u);
        v[0]+=k*.006;return v
      })))
    }
    // Dark undercut beneath the rocker. Creases on the door skins.
    strip(trim,[-.21*l,.21*l].map(z=>[[k*(W-.024),.217,z],[k*(W-.017),.247,z]]));
    const axle=pixo?1.18:.303*l,r=pixo?.279:.324;
    for(const j of side){
      // Keep the arch on the body and leave the rubber on the suspension.
      const project=(t,x,offset)=>{
        const a=t*pi*1.09-.045*pi;
        return [k*(W+x),r+(r+offset)*sin(a),j*axle+(r+offset)*cos(a)]
      };
      strip(trim,intervals(16,t=>[project(t,.003,-.051),project(t,.008,.007),project(t,.008,.039)]));
      strip(paint,intervals(16,t=>[project(t,.01,.039),project(t,.016,.055),project(t,-.037,.092)]));
    }
    for(const [startZ,endZ] of [[start+.226,-axle+r+.139],[pillar,pillar-.012],[q-.123,axle-r-.154]]){
      // Trace the same pressing stations as the panels. Interpolate
      // along each crease separately so the door gaps follow the paint.
      strip(seams,[0,0,0,.019,.11,.55,.96,1].map((t,row)=>{
        const z=startZ+(endZ-startZ)*t;
        const i=station.findIndex(a=>a[0]>=z);
        const d=(z-station[i-1][0])/(station[i][0]-station[i-1][0]);
        const [x,y]=sections[i-1][7-row].map((a,j)=>a+(sections[i][7-row][j]-a)*d);
        const edge=[k*(x+.004),y+.002,z];
        return [edge,[edge[0],edge[1],z+.008]];
      }))
    }
    if(estate){
      const roofRail=(t,lift)=>{
        const z=F+.112+(R-F-.224)*t;
        return [k*.532,roofY(z)+.021+lift,z]
      };
      strip(trim,intervals(10,t=>[roofRail(t,.047),roofRail(t,.071)]));
      for(const [a,b] of [[0,.06],[.94,1],[.48,.52]])
        strip(trim,[a,b].map(t=>[roofRail(t,.06),roofRail(t,-.024)]))
    }
  }
  strip(paint,intervals(12,t=>{
    const z=F+(R-F)*t,x=roofX(z),y=roofY(z);
    return intervals(12,u=>[x*(u*2-1),y+.056*4*u*(1-u),z])
  }));
  // Pressed faces sit against the bumper, tapering with its corners.
  const profile=(j,x)=>{
    const u=abs(x)/W;
    return j*(L-(j<0?.017*clamp((u-.592)/.117)+.071*clamp((u-.709)/.142)+.128*clamp((u-.851)/.089):
      .023*clamp((u-.654)/.155)+.067*clamp((u-.809)/.123)));
  };
  function insert(mesh,j,centre,width,depth,profilePoints){
    strip(mesh,intervals(20,t=>{
      const x=centre+width*(t-.5);
      return profilePoints.map(([y,z])=>[x,y,profile(j,x)+j*(z+depth)])
    }))
  }
  if(pixo){
    // The black rub strip follows the return round the corners of a Pixo.
    for(const j of side)insert(trim,j,0,2*W*.951,.002,[[.335,-.015],[.359,.025],[.461,.031],[.492,.026],[.514,-.018]]);
    // Small rubbed patches on the driver's side. Follow the actual
    // straight runs of the bumper so the marks stay on its surface.
    const scuffs=[];
    function scrape(j,x0,x1,y,tilt,depth){
      const step=W*.951/10;
      strip(scuffs,intervals(6,t=>{
        const x=x0+(x1-x0)*t,lo=Math.floor(x/step)*step;
        const z=profile(j,lo)+(profile(j,lo+step)-profile(j,lo))*(x-lo)/step;
        const mark=y+tilt*t+.0018*sin(t*17), d=depth*(.08+sin(pi*t));
        return [[x,mark,z+j*.035],[x,mark+d,z+j*.035]]
      }))
    }
    scrape(-1,.593,.731,.417,-.018,.007);
    scrape(-1,.656,.714,.42,-.009,.004);
    scrape(1,.577,.718,.398,.029,.009);
    scrape(1,.642,.711,.425,.018,.004);
    G.define('pixo_scuffs',scuffs)
  }else{
    insert(trim,-1,0,estate?1.071:compact?.742:.935,.009,[[.267,-.018],[.284,.003],[.343,.008],[.351,-.018]]);
    insert(alloy,-1,0,estate?1.044:.722,.012,[[.299,0],[.307,.005]]);
    insert(trim,1,0,w*.81,.003,[[.201,-.011],[.257,.01],[.273,-.009]]);
  }
  const grille=pixo?.677:compact?.532:estate?.832:.769;
  const chin=pixo?.5:compact?.518:estate?.512:.511;
  const brow=pixo?.61:compact?.593:estate?.687:.627;
  strip(trim,intervals(12,t=>{
    const x=(t-.5)*grille;
    return [[x*.835,chin,-L-.02],[x,brow-.019,-L-.014],[x*.944,brow,-L-.007]]
  }));
  if(!pixo)for(const y of [chin+.019,(chin+brow)/2,brow-.018]){
    const t=(y-chin)/(brow-chin),x=grille*(.412+t*.082),z=-L-.023+t*.007;
    strip(alloy,side.map(k=>[[k*x,y,z],[k*x,y+.009,z+.002]]))
  }
  let lamp,indicator;
  // Three distinct lens profiles. The high outside corners just clear the
  // bonnet. Lamp brightness changes in one instanced draw per pair.
  for(let k of side){
    const rows=pixo?[
      [.366,.526,-L-.017,.51,.526,-L-.011],
      [.368,.595,-L-.031,.593,.582,-L-.004],
      [.385,.656,-L+.016,.663,.636,-L+.039],
      [.468,.722,-L+.138,.715,.689,-L+.144],
      [.58,.755,-L+.291,.721,.731,-L+.306],
      [.645,.779,-L+.417,.697,.763,-L+.403],
      [.657,.781,-L+.436,.681,.777,-L+.434]
    ]:estate||taxi?[
      [.424,.557,-L-.012,W-.221,.565,-L-.002],
      [.424,.604,-L-.016,W-.102,.601,-L+.065],
      [.435,.673,-L-.022,W-.046,.687,-L+.112],
      [.46,.702,-L-.014,W-.055,.74,-L+.169]
    ]:[
      [.349,.55,-L-.012,W-.233,.549,-L-.018],
      [.362,.612,-L-.008,W-.117,.605,-L+.021],
      [.457,.668,-L+.019,W-.073,.681,-L+.091],
      [W-.208,.717,-L+.084,W-.061,.742,-L+(compact?.245:.186)]
    ];
    const optics=rows.map(([x,y,z,u,v,a])=>intervals(6,t=>[k*(x+(u-x)*t),y+(v-y)*t+.014*sin(pi*t),z+(a-z)*t-.014*sin(pi*t)]));

    strip(front,optics);
    // Build each reflector in lens coordinates. The silver rim and the
    // darker outer bowl follow the bend of the lens at the wing.
    function project(row,col,depth){
      const i=Math.floor(row),j=Math.floor(col),a=row-i,b=col-j;
      const at=n=>optics[i][n].map((x,m)=>x*(1-a)+optics[i+1][n][m]*a);
      const q=at(j+1),[x,y,z]=at(j).map((v,m)=>v*(1-b)+q[m]*b);
      return [x,y+depth*.37,z-depth]
    }
    lamp=project(1.24,2.59,.01);indicator=project(1.17,5.28,.012);
    for(const [to,outer,inner,depth] of [[alloy,1,.816,.009],[trim,.816,.672,.01],[alloy,.678,.476,.011]]){
      strip(to,intervals(14,t=>[outer,inner].map(r=>project(1.24+r*.798*sin(t*tau),2.59+r*1.59*cos(t*tau),depth))))
    }
    // A narrow bright flute tracks the upper edge.
    strip(alloy,optics.map(row=>[row[4],row[5]].map(([x,y,z])=>[x,y+.003,z-.003])));

    for(let j of [0,6]){
      strip(trim,optics.map(row=>{
        const [x,y,z]=row[j];
        return [row[j],[x+k*(j?.01:-.01),y-.009,z+.006]]
      }));
      strip(paint,optics.map(row=>{
        const [x,y,z]=row[j];
        return [[x+k*(j?.01:-.01),y-.009,z+.006],[x*.96,y-.076,z+.069]]
      }))
    }
    const lens=pixo?[
      [.545,.551,L+.008,.621,.558,L-.011],
      [.516,.659,L+.016,.752,.661,L-.084],
      [.503,.79,L+.003,.768,.782,L-.118],
      [.532,.877,L-.026,.768,.898,L-.148],
      [.591,.93,L-.073,.742,.962,L-.181],
      [.661,.992,L-.143,.701,1.005,L-.192]
    ]:[
      [W-.328,.57,L+.01,W-.139,.58,L-.012],
      [W-.378,.692,L+.018,W-.036,.695,L-.117],
      [W-.371,.796,L+.008,W-.032,.802,L-.176],
      [W-.249,.804,L-.016,W-.047,.842,L-.219]
    ];
    const turns=lens.map(([x,y,z,u,v,a])=>intervals(6,t=>[k*(x+(u-x)*t+.022*sin(pi*t)),y+(v-y)*t,z+(a-z)*t+.048*sin(pi*t)]));
    strip(back,turns);
    const band=(row,t)=>turns[row].map(([x,y,z],j)=>[x+k*.002,y+.002,z+.006].map((v,n)=>v+(turns[row+1][j][n]-turns[row][j][n])*t));
    strip(alloy,[band(1,.1),band(1,.422)]);
    strip(trim,[band(1,.51),band(1,.549)]);
    if(pixo)strip(alloy,[band(2,.43),band(2,.489)]);
    for(const j of [0,6])strip(trim,turns.map(row=>[row[j],row[j].map((v,n)=>v+[k*(j?.009:-.009),-.003,-.024][n])]))

  }

  for(const [name,verts] of Object.entries({paint,windows,trim,front,back,alloy,seams,wipers}))if(verts.length)G.define(style+'_'+name,verts);
  return{start,end,F,R,pillar,roofY,belt,lamp,indicator}
}
for(const key of ['pixo','hatch','estate','taxi'])shells[key]=coachwork(key);
shells.mini=coachwork('hatch','mini');
function saloon(car,lod,paint,head,tail,hm,tm){
  const {type,interior}=car,{box:B,cyl:C,ball:E,sign:S,push,pop}=G;
  const [w,l,h]=size(type),W=w/2,L=l/2;
  const pixo=type==='pixo',estate=type==='estate',taxi=type==='taxi';
  const style=type==='hatch'&&((car.seed||0)>>>8)%2?'mini':type;
  const {F,R,start,end,pillar,roofY,belt,lamp,indicator}=shells[style];
  const panel=(name,c,m)=>G[style+'_'+name](0,0,0,1,1,1,c,m);
  panel('paint',paint,'lacquer');panel('trim',tyre,'plain');
  if(!interior){panel('windows',0x374555,'vehicle');panel('wipers',tyre,'plain')}
  panel('front',head,hm);panel('back',tail,tm);
  panel('alloy',0xadb0b1,chrome);
  // No daylight between the skirt and the driver's legs.
  B(0,.248,0,w-.23,.149,l-.415,tyre);
  B(0,.428,-L-.019,.552,.149,.041,tyre);
  B(0,.424,L+.021,.564,.152,.033,tyre);
  if(pixo)B(0,.287,-L-.006,.816,.086,.041,tyre);
  if(taxi)B(0,h+.065,.124,.57,.148,.186,0xeac745,'lamp');

  for(const k of side){
    E((W+.026)*k,belt(start)+.087,start+.191,.226,.135,.154,paint,'lacquer');
    if(car.blink===k){
      B(k*(W-.173),.675,-L+.063,.133,.062,.093,0xffa10a,'lit',.15*k);
      B(k*(W-.157),.7,L+.041,.092,.069,.041,0xffa10a,'lit')
    }
  }
  if(lod)return;

  panel('seams',0x332f31,'plain');
  if(pixo){
    panel('scuffs',0x787977,'plain');
    const lock=pillar-.054;
    C(W+.005,belt(lock)-.143,lock,.032,.013,.032,hub,chrome,0,0,pi/2);
    B(W+.013,belt(lock)-.143,lock,.003,.016,.005,tyre);
    B(0,.307,-L-.029,.754,.009,.022,rim);
    E(0,.584,-L-.026,.133,.126,.04,hub,chrome);
    E(0,.584,-L-.043,.104,.095,.017,rim,chrome);
    B(0,.585,-L-.055,.141,.031,.012,hub,chrome)
  }else{
    E(0,.595,-L-.038,estate?.127:.096,.092,.027,hub,chrome);
    E(0,.595,-L-.047,estate?.114:.078,.076,.022,estate?0x1e354f:rim,chrome)
  }
  for(const k of side){
    if(pixo){
      for(let j=0;j<3;j++)B((.106+j*.073)*k,.556,-L-.026,.016,.112,.013,paint,'lacquer',0,.09);
      B(.208*k,.555,-L-.025,.232,.011,.014,paint,'lacquer')
    }
    const fog=k*(W-.263);
    E(fog,.305,-L+.006,.152,.115,.049,tyre);
    E(fog,.304,-L-.007,.093,.076,.029,head,hm);
    E((W-.235)*k,.349,L+.012,.156,.032,.024,car.speed<-.2?cream:0x9b2017,car.speed<-.2?'lit':'plain');
    B(k*(W-.072),belt(start)+.05,start+.171,.124,.034,.061,tyre,'plain',0,0,k*.304);
    E(k*(W+.023),belt(start)+.091,start+.248,.185,.103,.046,0x7b9098,dark,k*.174);
    if(pixo)B(k*(W-.014),.369,0,.021,.046,l*.42,tyre);
    for(let z of [pillar-.138,end-.575]){
      E(k*(W-.006),belt(z)-.124,z,.042,.061,.184,rim);
      B(k*(W+.014),belt(z)-.112,z,.027,.034,.148,paint,'lacquer')
    }
    if(!interior){
      E(k*lamp[0],lamp[1],lamp[2],.041,.039,.026,cream,hm,k*.08,.245);
      E(k*indicator[0],indicator[1],indicator[2],.04,.027,.024,0xfab144,chrome)
    }
  }
  if(taxi)S(0,h+.07,.024,.479,.139,'TAXI',0xeac745,tyre);
  if(!taxi){

    B(0,roofY(R)+.037,R,.879,.035,.108,paint,'lacquer');
    B(0,roofY(R)+.036,R+.056,.357,.019,.021,tail,tm);
    C(0,h+.078,F+.188,.018,.291,.018,tyre,'plain',0,.62);
    push(0,belt(end)+.039,end,0,Math.atan2(R-end,roofY(R)-belt(end)));
    const angle=-.159-(car.wet>.12?.482-.482*cos((clock||0)*2.31):0);
    B(.046-.198*cos(angle),.063-.198*sin(angle),.046,.472,.015,.019,tyre,'plain',0,0,angle);
    B(.071,.058,.053,.066,.039,.032,rim,chrome);

    if(pixo){
      B(-.423,.212,.067,.158,.064,.012,0xf1ddaa);
      B(-.423,.222,.076,.126,.012,.011,0x363f40);
      B(-.423,.2,.076,.093,.009,.011,0x7a1c16)
    }
    pop()
  }
  E(0,.788,L+.015,.102,.103,.022,hub,chrome);
  E(0,.788,L+.023,.077,.076,.019,rim,chrome);
  B(0,.789,L+.043,.101,.023,.012,hub,chrome);
  B(0,.684,L+.025,.175,.039,.042,tyre);
  C(-.393,.165,L-.113,.087,.264,.087,rim,chrome,0,pi/2);
  C(-.393,.165,L+.026,.069,.019,.069,tyre,'plain',0,pi/2);
  if(pixo){
    S(-.316,.692,L+.024,.191,.051,'P I X O',paint,cream,pi);
    S(.315,.693,L+.024,.203,.049,'NISSAN',paint,cream,pi)
  }
  if(interior)cockpit(w,h,start,false,car)
}
function vanBody(car,lod,paint,head,tail,hm,tm,medical){
  const {box:B,cyl:C,ball:E,sign:S}=G;
  const [w,l,h]=size('van'),W=w/2,L=l/2;
  const sill=1.092,top=h-.078,start=-L+.47,cap=start+.53,X=W-.067;
  B(0,.24,0,w*.845,.194,l*.912,tyre);
  B(0,.572,0,w,.66,l-.218,paint,chrome);
  B(0,.639,0,w-.173,.631,l,paint,chrome);
  B(0,.963,(start-L)/2,w-.093,.143,.463,paint,chrome,0,-.18);
  B(0,1.074,(L+start)/2,w-.058,.126,L-start,paint,chrome);
  B(0,h-.047,(cap+L)/2,w-.084,.094,L-cap+.114,paint,chrome);
  // The driver's eye is at the model origin. Keep the opaque cargo
  // compartment behind it when looking out from the cab.
  const bulkhead=car.interior?.18:start+1.222;
  B(0,(top+sill)/2,(L+bulkhead)/2,w-.02,top-sill+.103,L-bulkhead,paint,chrome);
  if(!car.interior){
    B(0,(sill+top)/2,(cap+start)/2,w-.132,Math.hypot(top-sill,cap-start),.051,glass,dark,0,Math.atan2(cap-start,top-sill));
    B(0,(sill+top)/2,(cap+L)/2,w-.125,top-sill,L-cap+.018,glass,dark);
    if(!lod)for(let k of side)G.tri([k*X,sill,start],[k*X,top,cap],[k*X,sill,cap],glass,dark)
  }
  for(const k of side){
    B(k*X,(sill+top)/2,(cap+start)/2,.074,Math.hypot(top-sill,.53)+.058,.089,paint,chrome,0,.43);
    B(k*X,(sill+top)/2,start+1.23,.101,top-sill,.113,tyre);
    B((W+.056)*k,sill+.248,start+.46,.193,.31,.131,tyre);
    B((W-.253)*k,.668,-L,.367,.181,.093,head,hm,0,-.102,k*-.147);
    B((W-.159)*k,.726,L,.183,.542,.102,tail,tm);
    if(car.blink===k){
      B((W-.133)*k,.698,-L-.041,.104,.07,.035,0xff9b1b,'lit');
      B((W-.149)*k,.727,L+.057,.122,.076,.034,0xff9b1b,'lit');
    }
    if(!lod){
      B(k*(W+.06),sill+.248,start+.527,.149,.263,.029,0x7c929e,dark);
      B(W*k,.83,start+1.061,.021,.041,.16,tyre);
      B(W*k,.68,start+1.202,.031,.658,.016,rim,chrome);
      B(W*k,.39,.1,.044,.086,l*.5,rim)
    }
  }
  B(0,.708,-L,.948,.226,.045,ink);
  B(0,.315,-L,w*.863,.132,.067,tyre);
  B(0,.299,L,w*.891,.141,.077,tyre);
  if(!lod){
    B(0,.753,-L-.03,.902,.016,.023,hub,chrome);
    E(0,.691,-L-.069,.13,.113,.026,hub,chrome);
    B(0,h+.012,(cap+L)/2,w-.345,.035,L-cap-.63,paint,chrome);
    B(0,(h+.324)/2,L,.022,h-.391,.041,rim);
    B(.094,1.092,L+.01,.144,.045,.039,tyre)
  }
  if(medical){
    B(0,h+.078,cap+.39,1.35,.12,.321,0x376ca1,chrome);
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
  if(car.interior)cockpit(w,h,start,true,car)
}
// A single low-detail pressing keeps the raked windscreen and short
// bonnet beyond the full model's cut-off. Both meshes use unit dimensions.
function farPressing(){
  const paint=[],glass=[];
  const loops=[
    [-.5,.425,.39],[-.442,.49,.46],[-.237,.5,.566],[.426,.5,.615],[.5,.457,.502]
  ];
  const sections=loops.map(([z,x,y])=>[[-x,.155,z],[-x,y,z],[x,y,z],[x,.155,z]]);
  strip(paint,sections);
  for(const j of [0,4])strip(paint,[sections[j].slice(0,2),sections[j].slice(2).reverse()]);
  const pillar=(x,y,z)=>side.map(k=>[x*k,y,z]);
  strip(glass,[pillar(.47,.556,-.237),pillar(.378,.95,-.046)]);
  strip(glass,[pillar(.47,.613,.426),pillar(.378,.95,.345)]);
  strip(paint,[pillar(.378,.95,-.046),pillar(.378,.997,.09),pillar(.378,.95,.345)]);
  for(const k of side)strip(glass,[[[.47*k,.556,-.237],[.378*k,.95,-.046]],[[.47*k,.613,.426],[.378*k,.95,.345]]]);
  G.define('distant_body',paint);G.define('distant_cabin',glass)
}
farPressing();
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
  G.shadow(x,.029,z,w*1.49,l*1.36,yaw||0);
  if(!lod)for(const axle of [-.325,.325]){
    let u=Math.sin(yaw||0),v=Math.cos(yaw||0);
    G.shadow(x-l*axle*u,.032,z+l*axle*v,w*1.57,l*.42,yaw||0);
    for(let side of [-.43,.43])G.shadow(x-l*axle*u+v*w*side,.033,z+l*axle*v+u*w*side,w*.32,.59,yaw||0)
  }
  push(x,car.y||0,z,(yaw||0)+(car.swerve||0));
  if(lod>1){
    if(bus||van){
      B(0,.53,0,w,.68,l,paint,chrome);
      B(0,h/2+.37,.23,w*.91,h-.8,l*(bus?.963:.86),glass,dark);
      B(0,h-.047,.27,w*.906,.098,l*(bus?.966:.851),paint,chrome);
      B(0,.236,0,w*.88,.294,l*.811,tyre);
      if(bus)B(0,2.55,0,w,.49,l,0x234374)
    }else{
      G.distant_body(0,0,0,w,h,l,paint,chrome);
      G.distant_cabin(0,0,0,w,h,l,glass,dark);
      for(const k of side)B(0,r*.61,k*axle,w*.968,r*1.22,r*1.66,tyre)
    }
    for(const k of side){
      B(.76*W*k,.586,-L,.319,.155,.038,head,hm);
      B(.76*W*k,.644,L,.316,.181,.038,tail,tm);
    }
    pop(); return;
  }
  // Keep the wheels on the ground while the sprung mass leans over them.
  for(const k of side) for(const j of side) {
    const wz=axle*j+(bus?.49:0);
    push((W-.083)*k,r,wz,j<0?car.steer||0:0,car.spin||0);

    if(!lod){
      G.road_rubber(0,0,0,k,r,r,tyre);
      G.road_steel(0,0,0,k,r,r,0x39393c,chrome);
      if(pixo&&k===1&&j===1){
        C(.134,0,0,.081,.027,.081,0x655747,chrome,0,0,pi/2);
        for(let a=0;a<6;a++)C(.119,.117*sin(a*pi/3),.117*cos(a*pi/3),.047,.019,.047,0x161615,'plain',0,0,pi/2)
      }else{
        G[pixo||taxi||n%2?'road_split':'road_solid'](0,0,0,k,r,r,hub,chrome);
        C(k*.148,0,0,r*.211,.013,r*.211,0x666860,chrome,0,0,pi/2)
      }
    }else{
      C(0,0,0,2*r,.224,2*r,tyre,'plain',0,0,pi/2);
      C(k*.114,0,0,r*1.244,.026,r*1.244,hub,chrome,0,0,pi/2)
    }
    pop();
  }
  push(0,car.bounce||0,0,0,car.pitch||0,car.roll||0);
  if(bus)doubleDecker(car,lod,w,l,h,paint);
  else if(van)vanBody(car,lod,paint,head,tail,hm,tm,medical);
  else saloon(car,lod,paint,head,tail,hm,tm);
  if(!lod){
    const plate=car.plate||(pixo?plates[3]:plates[(n%11+(n%11>=3?1:0))]);
    S(0,bus?.612:van?.463:.43,-L-.056,.513,.116,plate,0xf2f0df,tyre);
    S(0,bus?.55:van?.471:.43,L+.048,.52,.116,plate,0xffc52e,ink,pi);
  }
  pop(); pop();
}
// Intersect the glass plane rather than the screen. U and V are measured
// on the windscreen. The plane passes between the two A-pillars, with
// the opaque body and moving blades in front of it in the depth buffer.
// Horizontal datum, tip reach (fractions of lower half-width), park
// angle and stroke, in radians. The driver's blade parks above the other.
const blades=[[-.115,.798,.029,1.23],[.685,.978,.087,1.48]];
let sweep=0;
function windscreen(c){
  const [w,l,h]=size(c.type);
  if(c.type==='bus')return {lo:1.063,hi:1.063,y:2.99,z:-5.31,dy:.944,dz:0};
  if(c.type==='van')return {lo:w/2-.09,hi:w/2-.09,y:1.092,z:-l/2+.47,dy:h-1.17,dz:.53};
  const style=c.type==='hatch'&&((c.seed||0)>>>8)%2?'mini':c.type;
  const {belt,start,F,roofY}=shells[style]||shells.hatch;
  const y=belt(start)+.02;
  return {lo:w/2-.08,hi:w/2-(c.type==='estate'?.2:.24),y,z:start,dy:roofY(F)+.032-y,dz:F-start}
}
function pane(c,v){
  const {lo,hi,y,z,dy,dz}=windscreen(c),length=Math.hypot(dy,dz);
  // Rotate the local basis with the sprung body, in the same order as G.
  const Y=c.yaw+(c.swerve||0),P=c.pitch||0,R=c.roll||0;
  const a=cos(Y),b=sin(Y),d=cos(P),e=sin(P),f=cos(R),g=sin(R);
  const x=[a*f-b*e*g,d*g,b*f+a*e*g];
  const up=[-a*g-b*e*f,d*f,-b*g+a*e*f],back=[-b*d,-e,a*d];
  const rise=up.map((t,i)=>(dy*t+dz*back[i])/length);
  const normal=up.map((t,i)=>(dy*back[i]-dz*t)/length);
  const eye=[v.x-c.x,v.y-(c.y||0)-(c.bounce||0),v.z-c.z]
    .map((t,i)=>t-y*up[i]-z*back[i]);
  const dot=u=>u[0]*eye[0]+u[1]*eye[1]+u[2]*eye[2];
  return [...x,dot(x),...rise,dot(rise),...normal,dot(normal),
    lo,hi,length,c.type==='bus'||(!sweep&&v.rain<=.17)?-1:sweep,...blades[0],...blades[1]]
}
// Right-hand drive. The speed needle is geared to road speed in mph.
// One dial and two shades of graphite, as in the UK launch car.
function cockpit(w,h,start,van,car) {
  const {box:B,cyl:C,push,pop,ball:E,sign:S}=G;
  const dx=.355*w/1.75, eye=1.14*h/1.46, dash=eye-.252;
  const charcoal=0x303238, middle=0x626666, pewter=0x929a9f;
  const base=van?-1.63:-.91, column=-.665;
  const live=car.running||car.crank>0;
  const backlight=live?'lit':'plain', display=live?0x89b98d:0x212522;
  B(0,dash-.178,(base-.47)*.5,w-.035,.198,-base-.41,middle);
  B(0,dash-.114,(base-.472)*.5,w-.088,.116,-base-.288,charcoal,'plain',0,.094);
  B(0,dash-.057,base+.046,w-.041,.066,.126,tyre);
  for(const k of side) {
    B(k*(w/2-.051),dash-.244,-.463,.117,.403,1.19,tyre);
    B(k*(w/2-.094),dash-.123,-.55,.064,.041,.619,pewter,'metal');
    B(k*(w/2-.079),dash-.081,-.48,.079,.046,.97,0x15181a);
  }
  // Curved binnacle and a bevelled silver rim around the dial.
  push(dx,dash,column,0,-.113);
  C(0,-.007,-.12,.294,.218,.275,tyre,'plain',0,pi/2);
  C(0,0,-.017,.231,.047,.233,pewter,'metal',0,pi/2);
  C(0,0,.012,.216,.021,.216,0x141819,'plain',0,pi/2);
  const speed=clamp(abs(car.speed||0)*2.23694/110), angle=-2.22+speed*4.44;
  for(let i=0;i<=22;i++){
    const a=-2.22+i*4.44/22;
    B(.092*sin(a),.092*cos(a),.024,.0031,i%2?.006:.012,.002,i<19?cream:0xd04325,backlight,0,0,-a);
    if(!(i%4)){
      S(.072*sin(a),.072*cos(a),.025,.028,.016,String(i*5),0x16191c,cream,pi)
    }
  }
  B(.043*sin(angle),.043*cos(angle),.031,.0052,.086,.0043,0xff5628,backlight,0,0,-angle);
  C(0,0,.034,.023,.009,.023,0x565960,chrome,0,pi/2);
  B(0,-.047,.026,.073,.023,.006,display,backlight);
  if(live){
    window.pixoLog?.draw(car,tyre);
    if(!car.running)E(.038,-.019,.033,.019,.012,.011,0xff9426,'lit');
    if(car.lights)E(-.038,-.019,.033,.013,.011,.01,0x54e497,'lit');
  }
  pop();
  // Stereo, vents and hazard switch.
  push(0,dash-.042,-.576,0,-.144);
  B(0,-.131,.009,.28,.332,.157,middle);
  for(let k of side) {
    B(k*.065,-.007,.093,.083,.098,.033,tyre);
    for(let j=-2;j<=2;j++) B(k*.065,j*.016-.007,.112,.08,.006,.013,charcoal);
  }
  B(0,-.018,.108,.031,.036,.018,0xb6231c,'lit');
  B(0,-.115,.104,.234,.081,.017,tyre);
  S(0,-.114,.115,.133,.038,'FM    87.5',display,tyre,pi);
  for(let k of side)C(k*.096,-.112,.121,.038,.021,.038,pewter,chrome,0,pi/2);
  pop();
  C(w*.5-.156,dash-.059,-.614,.115,.132,.115,pewter,chrome,0,pi/2);
  C(w*.5-.156,dash-.059,-.541,.096,.027,.096,tyre,'plain',0,pi/2);
  for(let i=-2;i<=2;i++)B(w*.5-.156,dash-.06+i*.016,-.525,.077,.007,.011,middle);
  // Wheel and column stalks share the front-wheel steering angle.
  for(let k of side)B(dx+k*.157,dash-.061,-.547,.115,.025,.029,tyre,'plain',k*.2,0,k*.06);
  push(dx,dash-.034,-.421,0,-.268,-(car.steer||0)*2.55);
  for(let i=0;i<28;i++){
    const a=i*tau/28;
    B(.18*sin(a),.18*cos(a),0,.051,.032,.032,0x272932,'plain',0,0,-a);
  }
  for(let k of side){
    B(.122*k,0,0,.134,.042,.029,charcoal,'plain',0,0,k*.18);
    B(.132*k,-.014,.014,.099,.012,.009,pewter,chrome,0,0,k*.18)
  }
  B(0,-.116,0,.042,.134,.027,charcoal);
  E(0,-.014,-.004,.209,.166,.082,0x262932);
  E(0,0,.038,.065,.065,.011,pewter,chrome);
  E(0,0,.044,.047,.047,.005,tyre,chrome);
  B(0,0,.05,.073,.017,.006,hub,chrome);
  pop();
  // Arms lie just inside the sloping plane, so the depth test masks them.
  const {lo,y,z,dy,dz}=windscreen(car),lift=(1-cos(tau*sweep))*.5;
  push(0,y,z,0,Math.atan2(dz,dy));
  for(let [pivot,tip,park,arc] of blades){
    const mid=.5*(tip+.171)*lo;
    push(lo*pivot,.014,0,0,0,-park-lift*arc);
    B(-mid*.5,0,.019,mid,.014,.017,tyre,'plain');
    B(-mid,0,.012,(tip-.171)*lo,.021,.019,0x262a2e,'plain');
    B(-mid,.006,.022,mid*.98,.004,.006,0x48515a,'plain');
    B(-mid,0,.024,.067,.029,.016,tyre,'plain');
    pop()
  }
  pop();
}
// The window frames, mirrors, stamped metalwork and grilles have no
// moving parts. Press each finish into one mesh before renderer startup.
function busTrim(){
  const [w,l,h]=size('bus'),W=w/2,L=l/2;
  const frame=[],detail=[],steel=[],unit=G.meshes.box;
  function stamp(list,x,y,z,width,height,depth){
    for(let i=0;i<unit.length;i+=6)list.push(x+unit[i]*width,y+unit[i+1]*height,z+unit[i+2]*depth,
      unit[i+3],unit[i+4],unit[i+5]);
  }
  stamp(frame,0,2.549,-L,.022+w,.492,.041);
  stamp(frame,0,.694,-L,.884,.259,.036);
  stamp(frame,0,3.45,L-.044,w-.26,1.173,.088);
  stamp(frame,.802,3.456,L,.576,.54,.057);
  for(const k of side){
    stamp(frame,(W-.203)*k,.717,L+.009,.208,.861,.062);
    for(let i=0;i<6;i++)stamp(frame,k*(W-.034),2.576,-L+1.65+i*1.481,.077,2.92,.075);
    stamp(detail,k*(W+.13),2.215,-L+.13,.362,.044,.059);
    stamp(detail,k*(W+.236),2.039,-L+.126,.167,.351,.135);
    stamp(detail,k*.876,.68,-L-.018,.473,.238,.063);
    for(let i=0;i<7;i++)stamp(detail,k*W,1.323,L-.937+i*.084,.015,.659,.04);
    for(let j=0;j<2;j++)stamp(steel,k*W,2.103+j*1.719,0,.011,.039,l-.093);
    stamp(steel,0,h-.002,k*2.466,.802,.041,.973);
    for(const a of side)stamp(steel,a*.237,h+.059,k*2.89,.115,.04,.083);
  }
  stamp(detail,0,3.458,-L+.007,.043,1.042,.042);
  stamp(detail,0,3.992,-L+.001,2.322,.058,.045);
  stamp(detail,-.282,3.801,L+.019,1.555,.029,.014);
  stamp(detail,-.285,3.423,L+.021,.033,.879,.017);
  stamp(detail,0,.548,L+.023,.614,.15,.039);
  for(let i=0;i<3;i++)stamp(detail,-W-.015,1.249,-L+.33+.586*i,.037,2.051,.062);
  for(let i=0;i<4;i++)stamp(steel,0,.265+.046*i,L+.009,1.827,.023,.039);
  for(let i=0;i<8;i++)stamp(steel,0,1.303+.078*i,L+.045,1.704,.039,.024);
  stamp(steel,-.646,3.005,L+.021,.219,.061,.02);
  stamp(steel,0,.775,L+.018,1.798,.042,.015);
  G.define('bus_frame',frame);
  G.define('bus_detail',detail);
  G.define('bus_steel',steel);
}
busTrim();
function doubleDecker(car,lod,w,l,h,paint) {
  const {box:B,sign:S,cyl:C}=G;
  const W=w/2,L=l/2,nx=car.route==='11',number=car.route||'U1';
  const blue=nx?0x1c628c:0x163a67,sash=nx?0x6dc2de:0xef8137,flash=nx?0x163d65:0xc3242a;
  const fleet=nx?'4768':'10040',tail=car.brake?0xff4329:0xa72924,tm=car.brake||car.lights?'lit':chrome;
  // Smoked glazing, waist and header, with a rolled shoulder on the
  // upper deck. Leave the full-size wheel positions and glass datum alone.
  G.bus_frame(0,0,0,1,1,1,tyre);
  if(!lod){
    G.bus_detail(0,0,0,1,1,1,tyre);
    G.bus_steel(0,0,0,1,1,1,rim,chrome);
  }
  B(0,.739,0,w,1.023,l,blue,chrome);
  B(0,1.774,0,w-.025,1.19,l-.034,glass,dark);
  B(0,2.564,0,w,.549,l,paint,chrome);
  B(0,3.437,0,w-.024,1.292,l-.029,glass,dark);
  B(0,.84,0,w+.021,.15,l+.021,sash);
  B(0,1.03,0,w+.022,.184,l+.019,paint);
  B(0,4.112,0,w-.242,.2,l,paint,chrome);
  B(0,4.021,0,w,.103,l,paint,chrome);
  // The rear reflects the upper-deck escape window. The route occupies
  // the offside corner of the glazing, above the engine access panel.
  B(0,2.054,L-.064,w+.01,1.63,.162,paint,chrome);
  B(-.284,3.456,L,1.558,.934,.032,glass,dark);
  B(0,2.59,L+.019,w-.187,.498,.037,blue);
  B(0,1.576,L+.021,1.786,.732,.032,blue);
  B(0,1.18,L+.012,w+.01,.122,.031,flash);
  for(const k of side){
    C(k*(W-.129),h-.14,0,.262,l,.268,paint,chrome,0,pi/2);
    C(k*(W-.098),3.447,L-.086,.214,1.244,.214,paint,chrome);
    B((W-.273)*k,.673,-L,.416,.212,.066,car.lights?cream:hub,car.lights?'lit':chrome);
    if(lod)B((W-.203)*k,.699,L+.038,.162,.364,.036,tail,tm);
    B(k*(W-.049),2.61,-L+.043,.126,2.92,.143,blue,chrome);
    if(!lod) {
      // Passengers seen through smoked glass, just inside each mullion.
      for(let seat=0;seat<10;seat++){
        const seed=(car.seed||0)+seat*7+(k+1)*3+(seat<5?0:2);
        if(seed%5>2)continue;
        const z=-L+2.181+(seat%5)*1.481, y=(seat<5?1.769:3.46)+.017*(seed%4);
        G.ball(k*(W-.011),y,z,.026,.256,.241,seed%3?0x1e2630:0x303441);
        G.ball(k*(W-.012),y-.402,z+.037,.026,.669,.396,seed%2?0x334056:0x222c38);
      }
      // A dark wheel well around each tyre and side marker lights.
      for(const a of side){
        C(k*(W+.008),.659,.49+2.94*a,.908,.015,1.212,tyre,'plain',0,0,pi/2);
        B(k*(W+.02),.547,a<0?-5.137:4.131,.021,.056,.113,0xe39525,car.lights?'lit':chrome);
      }
      // Side lettering faces out, just clear of the mullions.
      B(k*(W+.011),2.563,0,.023,.477,l,blue);
      S(k*(W+.027),2.568,-.49,nx?5.68:3.09,.411,nx?'National Express Coventry':'U N I B U S',blue,cream,k*pi/2);
      S(k*(W+.028),2.567,-L+.872,.631,.392,number,tyre,0xffbd44,k*pi/2);
      B(k*(W+.025),2.564,L-.948,.018,.464,1.91,sash);
      B(k*(W+.036),2.564,L-1.815,.019,.421,.29,flash,'plain',0,.54);
      B(k*(W+.044),2.564,L-1.516,.02,.421,.238,sash,'plain',0,.54);
      // Upper marker and the separate brake, direction and reversing lamps.
      B(k*1.012,3.967,L+.013,.205,.056,.039,car.lights?0xf63121:0x971819,car.lights?'lit':chrome);
      for(let j=0;j<4;j++){
        const blink=car.blink===k&&j===3;
        C(k*(W-.203),.426+j*.195,L+.063,.154,.023,.154,
          j===3?0xe79023:j===0?hub:tail,blink?'lit':j===3||!j?chrome:tm,0,pi/2);
      }
      // Rain gutters and the two shallow roof ventilators with seals.
      B(k*.983,h-.006,0,.033,.051,l-.139,0xb4b3a9,chrome);
      B(0,h+.025,k*2.466,.737,.058,.898,paint,chrome);
      B(0,h+.051,k*2.466,.628,.014,.734,0xbbbdaf);
      B(k*.962,1.845,L+.022,.078,.343,.038,0xe7d7a3);
    }
  }
  B(-W,1.258,-L+.928,.033,2.028,1.242,glass,dark);
  if(!lod){
    G.ruck(.57,1.417,-L,1.41,.895,.43,0x263c51,'cloth');
    G.ball(.57,1.69,-L,.211,.262,.087,0x8d684f);
    G.ball(.57,1.772,-L,.224,.127,.093,0x25232a);
    B(.57,1.504,-L-.036,.384,.033,.05,tyre);
    for(const k of side) B(.57*k,1.429,-L-.03,.923,.032,.025,tyre,'plain',0,0,.211*k);
    for(const k of side){
      B(k*(W+.236),2.039,-L+.197,.137,.307,.014,0x75878b,dark);
      B(k*1.149,.68,-L-.029,.088,.136,.061,0xe79822,car.blink===k?'lit':chrome);
      if(car.boarded){
        G.ruck(k*.494,3.285,-L+.012,1.203,.899,.207,k<0?0x3d3440:0x203344);
        G.ball(k*.494,3.541,-L+.006,.216,.261,.035,0x50423e);
        G.ball(k*.494,3.606,-L+.004,.23,.172,.038,k<0?0x26232e:0x232832);
      }
      B(k*1.025,4.087,-L-.008,.141,.04,.032,cream,car.lights?'lit':chrome);
      for(let j=0;j<2;j++)C(k*(.797+.182*j),.684,-L-.049,.153,.038,.153,
        car.lights?cream:hub,car.lights?'lit':chrome,0,pi/2);
    }
    B(0,3.104,-L+.002,2.19,.026,.031,nx?0xc6ab20:0xac6728,chrome);
    S(0,2.539,-L-.028,2.19,.379,number+'  '+(car.destination||'University'),tyre,0xffbd44);
    // On the rear blind the close chase view can resolve individual
    // strokes. Three segments form the U, a stem and flag form a 1.
    const led=(x,y,a,b,r=0)=>B(x,y,L+.039,a,b,.011,0xffb73a,'lit',0,0,r);
    if(number==='U1'){
      led(.633,3.453,.029,.212);led(.772,3.453,.029,.212);
      led(.702,3.349,.161,.029);
    }
    if(number!=='U1'&&!nx)S(.802,3.456,L+.035,.547,.331,number,tyre,0xffbd44,pi);
    else for(const x of nx?[.696,.929]:[.929]){
      led(x,3.448,.031,.224);led(x-.026,3.53,.03,.083,-.8);
    }
    // Seat silhouettes under the escape window.
    for(const x of [-.834,-.487,.041,.359]){
      B(x,3.154,L+.021,.267,.223,.009,0x1b2733,dark);
      B(x,3.277,L+.02,.224,.026,.012,nx?0x726a48:0x765444,chrome);
    }
    S(0,2.594,L+.041,2.09,.363,nx?'National Express Coventry':'U N I B U S',blue,cream,pi);
    S(-.096,2.17,L+.024,1.546,.201,'Please let buses out',paint,blue,pi);
    S(.976,2.174,L+.024,.36,.129,fleet,paint,blue,pi);
    // Transverse joints on the white roof and the third stop light.
    for(let i=-2;i<=2;i++)B(0,h-.007,2*i,w-.371,.014,.023,0x9a9a8f,chrome);
    B(0,4.024,L+.021,.501,.059,.027,tail,tm);
  }
}

// wheelbase, standing acceleration, drag-limited speed, service brake, front lock, spring rate
const tune={pixo:[2.36,3.11,34,8.5,.658,10],hatch:[2.48,4.31,41,9.7,.598,11],estate:[2.82,4.66,48,9.4,.567,9],
  taxi:[2.73,3.82,43,8.9,.64,9],van:[3.24,3.26,35,8.1,.52,8],bus:[5.88,1.86,25,6,.5,6]};
const approach=(x,y,step)=>x+clamp(y-x,-step,step);
const sqDist=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2;
const traffic=[], people=[];
// Walkers keep a little more room when passing a vehicle than they need
// for physical contact. Keep this steering margin out of the driving model.
const shoulders=.46;
function pedestrianGap(dx,dz,s,u,w,l){
  return Math.max(abs(dx*u+dz*s)-w*.5,abs(dx*s-dz*u)-l*.5);
}
// The walking graph owns the route. An impact temporarily owns the actor's
// pose, including while the player gets out or points the camera elsewhere.
// Scripted groups rebuild their poses each frame, so use a stable cast ID.
const falls=new Map();
function fallen(p){return falls.get(p.streetId??p)}
function clearFalls(){falls.clear()}
function streetPerson(p,lod){
  if(!fallen(p))person(p,lod);
}
// A conversation breaks off when somebody falls nearby. Use a temporary
// pose so glances can't accumulate in the actor's scheduled bearing.
function witness(p){
  if(!falls.size||p.speed||p.seated)return p;
  let nearest,dist=6.5**2;
  for(const f of falls.values()){
    const d=sqDist(p,f);
    if(f.age<f.stand&&d<dist){nearest=f;dist=d}
  }
  if(!nearest)return p;
  const f=nearest,delay=.1+(p.seed%7)*.04,elapsed=f.age-delay;
  const turn=clamp(elapsed*3.2)*clamp((f.stand-f.age)*1.6);
  if(!turn)return p;
  const yaw=p.yaw+turn*delta(p.yaw,Math.atan2(f.x-p.x,p.z-f.z));
  const hail=p.umbrella||p.seed%3?0:turn*clamp((1.8-elapsed)*2)*.95;
  return {...p,yaw,social:false,hail};
}
const bumperGap=(x,z,yaw,w,l)=>{
  const s=sin(yaw),u=cos(yaw);
  const side=abs(x*u+z*s)-w*.5, end=abs(x*s-z*u)-l*.5;
  return side<=0||end<=0?Math.max(side,end):Math.hypot(side,end);
};
function knockDown(p,x,z,heading,across,speed){
  const side=Math.sign(across)||((p.seed||0)%2?1:-1);
  const yaw=heading+side*(.12+.93*clamp(abs(across))**2);
  const land=.45+clamp(speed/25)*.27,rise=land+2.1+clamp(speed/18)*2.3;
  const range=.38+Math.min(speed,19)*.26;
  falls.set(p.streetId??p,{
    p,x,z,yaw,side,speed,age:0,land,rise,stand:rise+1.2,
    dx:sin(yaw)*range,dz:-cos(yaw)*range
  });
}
function underVehicle(x,z,ctx){
  function covers(c){
    if(abs(x-c.x)>8||abs(z-c.z)>8)return false;
    return bumperGap(x-c.x,z-c.z,c.yaw||0,...size(c.type))<.4;
  }
  return ctx.car&&covers(ctx.car)||ctx.nearby.some(covers)||traffic.some(covers);
}
function stepFalls(dt,ctx){
  for(const [id,f] of falls){
    if(sqDist(f,ctx)>145**2){falls.delete(id);continue}
    // Integrate the same decelerating slide at any frame rate. Stop short
    // of solid scenery, but let the car pass over the fallen pedestrian.
    const coast=t=>1-(1-clamp(t/(f.land+.32)))**2;
    const travel=coast(f.age+dt)-coast(f.age);
    if(travel){
      const n=Math.max(1,Math.ceil(travel*Math.hypot(f.dx,f.dz)/.18));
      for(let i=0;i<n;i++){
        const x=f.x+travel*f.dx/n,z=f.z+travel*f.dz/n;
        if(ctx.blocked?.(x,z,.28)){f.dx=f.dz=0;break}
        f.x=x;f.z=z;
      }
    }
    // A stopped car may still be over them even after the driver gets out.
    if(f.age+dt>=f.rise&&f.age<f.stand&&underVehicle(f.x,f.z,ctx)){
      f.age=Math.min(f.age,f.rise);continue
    }
    f.age+=dt;
    if(f.age<f.stand)continue;
    // Walk back to the visible position on the original route. This also
    // keeps a displaced quest giver available at their usual meeting place.
    const p=f.p,q=p.avoid||0;
    const dx=p.x+q*(p.uz||0)-f.x,dz=p.z-q*(p.ux||0)-f.z;
    const d=Math.hypot(dx,dz),step=Math.min(d,dt*1.54);
    if(d<.04){falls.delete(id);continue}
    const x=f.x+dx*step/d,z=f.z+dz*step/d;
    f.stepping=!underVehicle(x,z,ctx);
    if(!f.stepping)continue;
    f.x=x;f.z=z;f.yaw=Math.atan2(dx,-dz);
    f.walk=(f.walk||0)+step;
  }
}
function drawFalls(ctx){
  for(const f of falls.values()){
    const d=sqDist(f,ctx);
    if(d>145**2)continue;
    const y=window.world?.surface?.(f.x,f.z)??f.p.y??0;
    person({...f.p,x:f.x,y,z:f.z,yaw:f.yaw,avoid:0,umbrella:false,hail:0,rest:0,
      fall:f.age<f.stand?f:null,speed:f.stepping?1.54:0,phase:(f.walk||0)*4.25},d<23**2?0:d<58**2?1:2);
  }
}
function drive(c,input,dt,blocked) {
  if(!(dt>0)) return 0;
  const [wb,power,maximum,braking,lock,spring]=tune[c.type]||tune.hatch;
  const [w,l]=size(c.type),r=w*.478, reach=l*.5-r;
  const wet=clamp(c.wet||0), dirt=!!c.offroad;
  const hand=!!input.handbrake, steer=+!!input.right-+!!input.left;
  let x=c.x,z=c.z,yaw=c.yaw||0,v=c.speed||0,turn=c.steer||0;
  const n=Math.ceil(dt*60), t=dt/n;
  // Check the pavement position we actually draw, including any step aside.
  // Street queues and named actors are supplied by their own scene owners.
  const walkers=[],range=l+2.5+abs(v)*dt;
  let contacts=0;
  function collect(list){
    for(const p of list){
      const f=fallen(p);
      if(f){f.p=p;continue}
      if(abs(p.x-x)>range||abs(p.z-z)>range)continue;
      const q=p.avoid||0;
      walkers.push({p,x:p.x+q*(p.uz||0),z:p.z-q*(p.ux||0)});
    }
  }
  collect(people);
  if(input.walkers)collect(input.walkers);
  // Once upright they can be hit again, even if a parked car is preventing
  // them from rejoining a queue. Test their current feet, not the queue.
  for(const f of falls.values())if(f.age>=f.stand)walkers.push({p:f.p,x:f.x,z:f.z,returning:f});
  function advance(X,Z,heading){
    // Test only the motion accepted by the solid collision model. Sweeping
    // the turning corners catches glancing blows and reversing at full lock.
    if(v&&walkers.length){
      const steps=Math.max(1,Math.ceil((abs(v*t)+l*abs(heading-yaw))/.17));
      for(const a of walkers){
        if(fallen(a.p)!==a.returning)continue;
        let gap=bumperGap(a.x-x,a.z-z,yaw,w,l);
        for(let i=1;i<=steps;i++){
          const k=i/steps,h=yaw+k*(heading-yaw);
          const dx=a.x-x-k*(X-x),dz=a.z-z-k*(Z-z);
          const next=bumperGap(dx,dz,h,w,l);
          if(next<.32&&next<gap-1e-9){
            const direction=h+(v<0?pi:0);
            const across=(dx*cos(direction)+dz*sin(direction))/(w*.5);
            knockDown(a.p,a.x,a.z,direction,across,abs(v));
            contacts++;
            break
          }
          gap=next;
        }
      }
    }
    x=X;z=Z;yaw=heading;
  }
  function hits(X,Z,R,station,lateral=0) {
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
        const bx=x+sin(yaw)*station+cos(yaw)*lateral-a.x;
        const bz=z-cos(yaw)*station+sin(yaw)*lateral-a.z;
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
    // A single rounded nose lets a diagonal wall cut 33 cm into the Pixo.
    // Protect the ends of each bumper, retaining a small corner radius.
    const corner=.2, lateral=w*.5-corner;
    for(let end=-1;end<=1;end+=2){
      const a=end*(l*.5-corner),px=X+S*a,pz=Z-U*a;
      if(hits(px-U*lateral,pz-S*lateral,corner,a,-lateral) ||
         hits(px+U*lateral,pz+S*lateral,corner,a,lateral))return true;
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
    const brake=hand || (input.brake && (input.gas||input.stopOnly)) || dir*v<-.08;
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
      if(abs(v)<3 && !crash(X,Z,yaw)){advance(X,Z,yaw);turn*=.81}
      else {
        c.bump=Math.max(c.bump,clamp(speed/13));c.brake=true;
        v=speed>1.5?-.152*v:0;c.slip=0;
      }
    } else advance(X,Z,heading);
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
  return contacts;
}
// Local simulation. A road has two directed lanes, a roundabout just the
// clockwise one supplied by the atlas. A timetable influences demand, while
// deliberate clock jumps recast the people still out on the pavement.
let nodes,links,goals,plazas,rng,footRand,clock,spawnAt,last,timetable;
// A driver commits on reaching the turn curve, up to 6.9 m before a
// roundabout. Stop on the straight while there is still room to give way.
const roundabout={
  setback:8.5,
  occupied(v,nearby){
    for(const o of traffic)if(o.e?.ring&&sqDist(o,v)<132)return true;
    // A booked taxi and the player's car don't have an ambient lane.
    // Test which side of the island's tangent they're on. A second car
    // in the queue behind us is close, but still outside the circle.
    if(nearby&&v.cars){
      const e=v.cars.find(j=>j.ring);
      if(e)for(const o of nearby){
        if(o.parked||sqDist(o,v)>=132)continue;
        if((o.x-v.x)*e.dz-(o.z-v.z)*e.dx<2.4)return true;
      }
    }
    return false
  }
};
function init(atlas,graph) {
  clearFalls();
  traffic.length=people.length=0;
  // A rain shower sends walkers indoors. It shouldn't change a driver's
  // random choice of exit at the next roundabout.
  rng=G.rand(20181018);footRand=G.rand(20181019);sweep=clock=spawnAt=0;last=null;
  nodes=new Map();links=[];goals=[];plazas=[];
  const gates=new Map();
  const signals=new Set(atlas.signals.map(p=>p.join(',')));
  for(const n of graph){
    nodes.set(n,{n,x:n.x,z:n.z,cars:[],walk:[],signal:signals.has(n.x+','+n.z),ring:false,until:0,
      travel:0,study:0,night:0,garden:0});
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
    const q={a:v,b:u,len:e.len,road,dx,dz,lane,access:e.access,yaw:Math.atan2(dx,-dz),path,walk,ring,speed};
    const key=v.n.id<u.n.id?v.n.id+','+u.n.id:u.n.id+','+v.n.id;
    if(!gates.has(key))gates.set(key,{until:0});
    q.pass=gates.get(key);
    if(!path&&!e.access)v.cars.push(q);
    if(road.width>=12)v.wide=u.wide=true;
    if(walk)v.walk.push(q);
    if(path&&road.width>17&&v.n.id<u.n.id)plazas.push(q);
    if(ring)v.ring=u.ring=true;
    links.push(q);
  }
  for(const v of nodes.values()){
    v.setback=v.ring?roundabout.setback:v.wide?11.3:v.signal?10.65:9.3;
    // Acute forks need extra clearance for an outward turn across the
    // approaching lane. The coach curve starts up to 10.5 m before the
    // apex, so also leave room for a car's bonnet on the inside approach.
    if(v.cars.length>2)for(const a of v.cars)for(const b of v.cars){
      if(a===b)continue;
      const angle=abs(delta(a.yaw,b.yaw));
      if(angle<1.06)v.setback=Math.max(13.5,v.setback,Math.min(18,(a.lane+b.lane+2.24)/sin(angle)+4.38));
    }
  }
  const hubs={club:'night',late:'night',travel:'travel',study:'study',library:'study',garden:'garden'};
  for(const goal of atlas.pois.concat(atlas.stops)){
    const kind=purpose(goal);
    const pull=hubs[kind];
    let at=null,dist=Infinity;
    for(const v of nodes.values()){
      if(!v.walk.length)continue;
      const d=sqDist(v,goal);
      if(d<dist){at=v;dist=d}
      // A stop and a station can share a forecourt. Count that pull once.
      if(pull&&d<196**2)v[pull]=Math.max(v[pull],1-d/196**2);
    }
    if(at)goals.push({name:goal.name,kind,x:goal.x,z:goal.z,at});
  }
}
// Offset to the left looking along the direction of travel.
function along(e,d,offset=e.lane) {
  return [e.a.x+e.dx*d+e.dz*offset,e.a.z+e.dz*d-e.dx*offset];
}
function nextRoad(c,e) {
  const exits=e.b.cars;
  // Pick the arm when joining an island. A succession of independent
  // coin tosses used to take some drivers past even the only exit.
  if(e.ring){
    if(!c.exit){
      const arms=[],seen=new Set();
      for(let f=e;f&&!seen.has(f);f=f.b.cars.find(j=>j.ring)){
        seen.add(f);
        for(const j of f.b.cars)if(!j.ring&&j.a!==e.a)arms.push(j);
      }
      c.exit=arms.length?arms[Math.floor(rng()*arms.length)]:e.a.cars.find(j=>!j.ring);
    }
    return c.exit?.a===e.b?c.exit:exits.find(j=>j.ring)||exits[0];
  }
  c.exit=null;
  if(exits.length<2)return exits[0];
  let best=0, out;
  for(const j of exits){
    if(j.b===e.a)continue;
    const straight=cos(j.yaw-e.yaw)>.83;
    const chance=rng()**(straight?3:1);
    if(chance>=best){best=chance;out=j}
  }
  return out||exits[0];
}
// Fit a tangent-continuous cubic through the two lane centres. Urban kerbs
// produce tight left turns and broad right turns. A dead end gets a bulb.
function route(c,e,s) {
  const j=nextRoad(c,e);
  if(!j){c.gone=true;return}
  const bend=abs(delta(e.yaw,j.yaw)),turnBack=j.b===e.a;
  const d=turnBack?3.4:e.ring&&j.ring?1.65:6.9;
  const start=Math.min(e.len*.446,d),end=Math.min(j.len*.446,d);
  const [x,z]=along(e,e.len-start), [X,Z]=along(j,end);
  const chord=Math.hypot(X-x,Z-z), arm=turnBack?3.41:chord*(.334+.035*bend);
  c.stoppedCar=null;c.rejoin=false;
  c.e=e;c.next=j;c.s=s;c.cut=e.len-start;c.out=end;c.arrival=0;
  c.curve=[x,z,x+arm*e.dx,z+arm*e.dz,X-arm*j.dx,Z-arm*j.dz,X,Z];
  c.span=Math.max(.2,turnBack?7.29:chord*(1+.052*bend*bend));
  c.cornerSpeed=turnBack?2.7:bend>.68?4.6:bend>.36?8.35:Math.min(e.speed,j.speed);
}
function pose(c,dt) {
  const old=c.yaw, e=c.e;
  if(c.s<=c.cut&&!c.rejoin) {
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
function allowed(c,remaining,nearby) {
  const {e,next}=c,v=e.b;
  if(e.ring||(!v.signal&&!v.ring&&v.cars.length<=2))return true;
  if(remaining<v.setback+1.75&&!c.arrival)c.arrival=clock;
  if(v.signal && window.signal(v.n,e.yaw,hourNow)!=='green')return false;
  // Bus drivers follow a separate timetable and never bid for v.owner.
  // A side road must still see the bus before its nose reaches the turn.
  // Hold at the give-way line until the rear has cleared, never in the turn.
  if(remaining<45)for(const b of nearby){
    if(b.type!=='bus'||abs(cos(b.yaw-e.yaw))>.86)continue;
    const x=v.x-b.x,z=v.z-b.z,fx=sin(b.yaw),fz=-cos(b.yaw);
    const along=x*fx+z*fz;
    if(along< -6.4||along>6.4+3.25*b.speed)continue;
    if(abs(x*fz-z*fx)<5.5)return false;
  }
  // At the give-way line, circulating traffic has priority.
  if(v.ring)return !roundabout.occupied(v,nearby);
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
// Two drivers can see one another indefinitely on the tangent of a bend.
// After a joint stop, check the rest of the actual curve against the four
// separating axes of both bodies. Existing nose-to-corner contacts can only
// get looser. Never allow a new one.
function bodyGap(a,b) {
  const [w,l]=size(a.type),[W,L]=size(b.type),x=b.x-a.x,z=b.z-a.z;
  const s=sin(a.yaw),u=cos(a.yaw),S=sin(b.yaw),U=cos(b.yaw);
  const co=abs(s*S+u*U),si=abs(s*U-u*S);
  return Math.max(
    abs(x*s-z*u)-(l+W*si+L*co)/2,abs(x*u+z*s)-(w+W*co+L*si)/2,
    abs(x*S-z*U)-(L+w*si+l*co)/2,abs(x*U+z*S)-(W+w*co+l*si)/2);
}
function clearTurn(c,o,ctx) {
  function clear(path,detour) {
    const v={...path};
    let prev=bodyGap(v,o);
    // A bumper can brush a corner inside the first decimetre.
    const count=Math.ceil((path.cut+path.span-path.s)/(prev<.18?.02:.14));
    if(count<1||prev<-.03)return false;
    for(let i=1;i<=count;i++) {
      v.s=path.s+(path.cut+path.span-path.s)*i/count;
      pose(v,0);
      const gap=bodyGap(v,o);
      if(gap<.18&&gap<=prev)return false;
      prev=gap;
      if(!detour)continue;
      for(const a of ctx.nearby)if(a!==o&&sqDist(a,v)<100&&bodyGap(v,a)<.25)return false;
      for(const a of traffic)if(a!==c&&sqDist(a,v)<100&&bodyGap(v,a)<.25)return false;
      const [w,l]=size(v.type);
      for(const k of [-1,0,1]) {
        const d=k*(l-w)/2;
        if(ctx.blocked?.(v.x+d*sin(v.yaw),v.z-d*cos(v.yaw),w/2+.12))return false;
      }
    }
    return prev>=.18&&(o.x-v.x)*sin(v.yaw)-(o.z-v.z)*cos(v.yaw)<0;
  }
  if(clear(c,false))return true;
  // A stationary bonnet can protrude into a broad right turn. Finish
  // further down the same outgoing lane, preserving both tangent headings.
  const j=c.next,turn=delta(c.yaw,j.yaw),out=Math.min(13,j.len*.446);
  if(!c.e.b.signal||c.e.ring||j.ring||turn<.52||turn>1.35||out<10||c.rejoin)return false;
  const [x,z]=along(j,out),chord=Math.hypot(x-c.x,z-c.z);
  const a=.267*chord,b=.206*chord;
  const plan={cut:c.s,span:chord*1.055,out,rejoin:true,curve:[
    c.x,c.z,c.x+a*sin(c.yaw),c.z-a*cos(c.yaw),x-b*j.dx,z-b*j.dz,x,z]};
  if(!clear({...c,...plan},true))return false;
  Object.assign(c,plan);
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
  if(c.s<c.cut&&line>=-.09&&line<122&&!allowed(c,remaining,ctx.nearby)){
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
    // Only the car the player is driving may grant this exception.
    // Any movement ends the agreement. Earlier signal, crossing and
    // vehicle limits still apply, and subsequent obstacles can stop us.
    if(turning&&o===window.game?.car&&c.s>=c.cut&&gap<2&&!o.speed) {
      let watch=c.stoppedCar;
      if(!watch||watch.x!==o.x||watch.z!==o.z||watch.yaw!==o.yaw)
        c.stoppedCar=watch={x:o.x,z:o.z,yaw:o.yaw,check:clock+.65};
      if(!watch.clear&&c.speed<.05&&c.waited>1.25&&clock>=watch.check){
        watch.check=clock+.75;
        watch.clear=clearTurn(c,o,ctx);
      }
      if(watch.clear){target=Math.min(target,1.3);return}
    }
    const closing=human?0:Math.max(0,(o.speed||0)*cos(c.yaw-o.yaw));
    const following=Math.min(13,1.9+c.speed*.71);
    if(gap<following+.6*c.speed) target=Math.min(target,Math.max(0,closing+(gap-following)*.95));
    if(gap<1.1)target=0;
    clearance=Math.min(clearance,Math.max(0,gap-.26));
  }
  for(const o of traffic)obstacle(o,false);
  for(const o of ctx.nearby)if(o.parked)pass(o);else obstacle(o,false);
  if(ctx.player)obstacle(ctx.player,true);
  for(const p of people)if(p.e.path||p.crossing&&!p.wait)obstacle(fallen(p)||p,true);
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
// Informal reasons to walk somewhere. The hours are illustrative.
function purpose(g){
  if(!g.kind||g.kind==='bus'||g.kind==='rail')return 'travel';
  if(g.name==='The Library')return 'library';
  if(/Vialli|Sicilian Pizza|Spicy Bites/.test(g.name))return 'late';
  if(/Curiositea|Procaffeinate/.test(g.name))return 'food';
  if(/Whitefields|Claycroft|Heronbank|Cryfield/.test(g.name))return 'halls';
  if(/Physics|Engineering|Sciences|Humanities|Ramphal|Centre for|WMG|Laboratory|Warwick Medical/.test(g.name))return 'study';
  if(g.kind==='square'||g.kind==='river'||g.kind==='water')return 'garden';
  if(g.kind==='street'||g.kind==='district')return 'home';
  return g.kind;
}
function schedule(h,rain=0){
  const band=(a,b,r,t=h)=>clamp(Math.min(t-a,b-t)/r);
  const day=band(5,21,3),morning=band(6,10.5,1.4),home=band(15,20,1.6);
  const lunch=band(10.75,15,1.37),lessons=band(7,18.5,1.6),evening=band(16,24,2);
  const late=h<5?h+24:h,clubs=band(19,26,1.45,late),food=band(21,27.45,1.6,late);
  const rush=Math.max(morning,home);
  return {
    foot:.08+.73*day+.08*lessons+.11*lunch+.29*evening*(1-day)+.12*clubs,
    wet:rain,rush,lessons,lunch,late:Math.max(clubs,.67*food),
    trips:{
      travel:.13+day+5*morning+4*home+evening,
      study:lessons*(1.94+3*morning),library:.35+2*lessons+3*evening,
      halls:.85+3*home+2*(1-day),
      garden:(day+2*lunch)*(1-.94*rain),shopping:band(8,19,1.42)*(1.8+rain),
      food:.41*day+4*lunch+2*morning,late:1.2*lunch+2*evening+8*food,
      home:.35+home+1.5*(1-day),student:1.5*lunch+evening,
      pub:lunch+4.6*evening,club:8*clubs,culture:day+1.4*evening
    }
  };
}
function destination(p) {
  let best=Infinity,goal;
  for(const g of goals){
    const d=sqDist(p,g.at);
    if(d<196||d>600*600||g===p.goal)continue;
    const interest=timetable.trips[g.kind]??timetable.trips.garden*.45;
    if(!interest)continue;
    // Exponential races sample relative weights. The nearest popular
    // destination still gets passing trade bound for somewhere else.
    const score=-Math.log(1-footRand())*(1+d*.000028)/interest;
    if(score<best){best=score;goal=g}
  }
  p.goal=goal;p.destination=goal?.name||p.e.road.name;p.travel=goal?.kind==='travel';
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
  p.detour=undefined;p.probe=0;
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
    if(p.goal){
      p.rest=(p.travel?5.1:2)+footRand()*5;
      p.facing=Math.atan2(p.goal.x-p.x,p.z-p.goal.z);
    }
    destination(p);
  }else if(timetable.trips[p.goal.kind]===0)destination(p);
  const cost=p.goal&&costs(p.goal);
  let best=Infinity,choice;
  for(const j of v.walk){
    if(j.b===p.e.a&&v.walk.length>1)continue;
    for(const k of side){
      const [x,z]=along(j,endDistance(j,v),curb(p,j,k)), gap=Math.hypot(x-p.x,z-p.z);
      // Prefer a nearby pavement and avoid walking diagonally through a box
      // junction. Straight crossings are staged parallel to the kerb.
      const diag=abs(p.x-x)>5&&abs(p.z-z)>5&&!j.path&&!p.e.path;
      const score=(cost?.get(j.b)??0)+gap*1.7+j.len+footRand()*2+(diag?150:0);
      if(score<best){best=score;choice={j,k,x,z,gap}}
    }
  }
  if(!choice){p.gone=true;return}
  const {j,k,x,z,gap}=choice;
  p.next=j;p.k=k;p.join=true;p.cross=p.crossing=gap>6.4&&!j.path&&!p.e.path;
  p.wait=p.crossing;
  walkTo(p,x,z);
}
// Look ahead along the pavement. Keep the walking line clear of a bin
// or lamp until the heels have passed it.
function sidestep(p,aim,ctx){
  if(!ctx.blocked||p.wait||p.rest>0||p.dist<.55||sqDist(p,ctx)>78**2)return aim;
  if(p.probe>clock)return p.detour??aim;
  p.probe=clock+.2;
  const free=q=>{
    if(!p.join&&!p.e.path&&q*p.k+p.margin<.3)return false;
    const x=p.x+q*p.uz,z=p.z-q*p.ux,front=Math.min(1.74,p.dist);
    return !ctx.blocked(x+front*p.ux,z+front*p.uz,.3)
      &&!ctx.blocked(x+.53*p.ux,z+.53*p.uz,.28)
      &&!ctx.blocked(x,z,.23);
  };
  if(p.detour!==undefined&&p.clear>clock&&free(p.detour))return p.detour;
  p.detour=undefined;
  if(free(aim))return aim;
  const lean=Math.sign(aim)||p.k;
  for(const q of [.64,-.64,1.1,-1.1,1.56,-1.56,0]){
    if(free(lean*q)){
      p.clear=clock+.72;
      return p.detour=lean*q;
    }
  }
  return aim;
}
function crossingBusy(p,vehicles){
  for(const c of vehicles){
    if(c.parked||!c.speed||abs(c.speed)<.8||sqDist(c,p)>46**2)continue;
    const dx=p.x-c.x,dz=p.z-c.z,s=sin(c.yaw),u=cos(c.yaw);
    if(abs(dx*u+dz*s)>6.5)continue;
    // Include the back of a double decker. The driver braking for a
    // pedestrian already crossing is the second line of defence.
    const along=(dx*s-dz*u)*Math.sign(c.speed),end=size(c.type)[1]*.5+.55;
    if(along> -end&&along<end+1.65*abs(c.speed))return true;
  }
  return false;
}
// Check the next *visible* foot position. A pedestrian can reach a door
// or a wing even when the driver is stationary. Walk around a stopped car
// if the pavement continues, otherwise wait for it to move and look up.
function passDriver(p,c,ctx,dt,rate,avoid){
  const dx=c.x-p.x,dz=c.z-p.z,s=sin(c.yaw),u=cos(c.yaw),[w,l]=size(c.type);
  const clearance=(step,q)=>pedestrianGap(dx-step*p.ux-q*p.uz,dz-step*p.uz+q*p.ux,s,u,w,l);
  const current=p.avoid||0,gap=clearance(0,current);
  if(rate&&!p.wait&&abs(c.speed)<1){
    const side=dx*p.uz-dz*p.ux,front=dx*p.ux+dz*p.uz;
    const a=abs(p.ux*u+p.uz*s),b=abs(p.ux*s-p.uz*u);
    // Project the whole buffered rectangle onto the walking axes. At a
    // diagonal both margins contribute to the distance around a corner.
    const halfW=w*.5+shoulders+.14,halfL=l*.5+shoulders+.14;
    const width=halfW*b+halfL*a,depth=halfL*b+halfW*a;
    if(front> -depth&&front<depth+2.4&&abs(side)<width){
      const dir=Math.sign(current-side)||p.k;
      for(const q of [side+dir*width,side-dir*width]){
        if(abs(q)>2.5||(!p.e.path&&!p.join&&q*p.k+p.margin<.3))continue;
        const x=p.x+q*p.uz,z=p.z-q*p.ux;
        if(ctx.blocked?.(x,z,.3)||ctx.blocked?.(x+p.ux,z+p.uz,.3))continue;
        avoid=q;p.passingCar=true;break
      }
    }
  }
  const next=approach(current,avoid,dt*1.5);
  const limit=Math.min(gap,shoulders+.04)-1e-9;
  if(clearance(Math.min(p.dist,rate*dt),next)<limit){
    rate=0;
    p.avoid=clearance(0,next)>=limit?next:current;
  }else p.avoid=next;
  if(!rate&&gap<1.6){
    p.yaw+=clamp(delta(p.yaw,Math.atan2(dx,-dz)),-dt*3.8,dt*3.8);
    if(!p.umbrella)p.hail=approach(p.hail||0,1,dt*4);
  }
  return rate;
}
function stroll(p,dt,ctx){
  p.umbrella=ctx.rain>p.threshold&&!atlas.priors?.inside(p.x,p.z);
  let rate=p.pace*(1+(p.travel ? .18*timetable.rush : 0)+timetable.wet*(p.umbrella ? .14 : .23));
  if(p.dist<.03){
    // A car can occupy the last metre of a crossing. Carry the detour's
    // actual end into the turn instead of rotating it back into the car.
    if(p.passingCar){
      p.x+=p.avoid*p.uz;p.z-=p.avoid*p.ux;p.avoid=0;p.passingCar=false
    }
    if(p.join)walkSegment(p,p.next);else walkTurn(p);
  }
  if(p.rest>0){
    if(p.facing!==undefined)p.yaw+=clamp(delta(p.yaw,p.facing),-dt*2.8,dt*2.8);
    p.rest-=dt;rate=0;
  }
  if(p.wait&&rate){
    const v=p.e.b;
    p.wait=(v.signal&&window.signal(v.n,p.e.yaw,hourNow)!=='green')
      ||crossingBusy(p,traffic)||crossingBusy(p,ctx.nearby);
    if(p.wait){
      const scan=Math.atan2(p.ux,-p.uz)+.51*sin(1.7*clock+p.phase);
      p.yaw+=clamp(delta(p.yaw,scan),-dt,dt);
      rate=0;
    }
  }
  // Give pedestrians on the same pavement a little room. Keep this shift
  // lateral to the current route so it cannot accumulate into route drift.
  let avoid=0;
  if(!p.join&&!p.wait&&p.dist>2) {
    for(const q of people){
      if(q===p||fallen(q))continue;
      const dx=q.x-p.x,dz=q.z-p.z;
      if(abs(dx)>3.8||abs(dz)>3.8)continue;
      const front=dx*p.ux+dz*p.uz;
      if(front<-.58||front>3.43)continue;
      const lateral=dx*p.uz-dz*p.ux;
      const width=p.umbrella||q.umbrella?1.02:.72;
      if(abs(lateral)>width)continue;
      if(front>0&&front<1.55&&q.ux*p.ux+q.uz*p.uz>.86&&abs(lateral)<.46)rate=Math.min(rate,(q.speed??q.pace)*.8+.088);
      if(front>-.25)avoid=(lateral>.13?-.54:.54)*width*clamp((3.5-front)/1.95);
    }
  }
  if(ctx.player&&!p.wait&&sqDist(ctx.player,p)<24){
    const a=ctx.player;
    const x=a.x-p.x,z=a.z-p.z;
    const front=x*p.ux+z*p.uz,lateral=x*p.uz-z*p.ux;
    const wide=p.umbrella||a.umbrella?1.02:.77;
    if(front>-.65&&abs(lateral)<wide){
      // Someone running towards us needs the space earlier.
      const closing=rate-(a.speed||0)*(p.ux*sin(a.yaw||0)-p.uz*cos(a.yaw||0));
      if(front<2.1+.58*closing){
        avoid=(abs(lateral)<.09?p.k:-Math.sign(lateral))*wide;
        if(front>0&&front<.94&&abs(lateral-(p.avoid||0))<.53)rate*=.38;
      }
    }
  }
  avoid=sidestep(p,avoid,ctx)*clamp((p.dist-.23)*1.25);
  if(p.hail)p.hail=approach(p.hail,0,dt*2);
  if(ctx.car&&sqDist(ctx.car,p)<9*9)rate=passDriver(p,ctx.car,ctx,dt,rate,avoid);
  else p.avoid=approach(p.avoid||0,avoid,dt*1.16);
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
function nearbyLinks(ctx,radius,fresh){
  const cars=[],walk=[],r2=radius**2;
  let carMetres=0,footMetres=0,weight=0,capacity=0;
  for(const e of links){
    const dx=ctx.x-e.a.x,dz=ctx.z-e.a.z;
    const along=dx*e.dx+dz*e.dz, side=dz*e.dx-dx*e.dz;
    if(abs(side)>radius||along<-radius||along>e.len+radius)continue;
    const half=sqrt(Math.max(0,r2-side*side));
    const a=Math.max(0,along-half),b=Math.min(e.len,along+half),len=b-a;
    if(len<4)continue;
    if(e.walk&&e.len>7){
      const factor=e.path?1.45:e.road.name==='The Parade'?3.2:e.road.width>8?1.35:1;
      const u=e.a,v=e.b;
      const interest=timetable.foot+.21*timetable.rush*(u.travel+v.travel)+.13*timetable.lessons*(u.study+v.study)
        +.26*timetable.late*(u.night+v.night)+.11*timetable.lunch*(u.garden+v.garden);
      const shelter=1-timetable.wet*(.19+(e.path ? .11*(u.garden+v.garden) : 0));
      const metres=len*factor*interest*shelter;
      capacity+=len*factor;footMetres+=metres;
      // Give the nearby pavements a little more of the simulation budget
      // on arrival. Subsequent walkers still arrive from the outskirts.
      const near=fresh?clamp(1-(side*side+((a+b)*.5-along)**2)/96**2):0;
      weight+=metres*(1+near);
      walk.push({e,a,b,sum:weight});
    }
    if(!e.path&&!e.ring&&!e.access&&e.len>21){
      const factor=e.road.kind==='motorway'?2.6:e.road.kind==='rural'?1.88:e.road.width>8?1.65:1;
      carMetres+=len*factor;
      cars.push({e,a,b,sum:carMetres});
    }
  }
  return {cars,walk,carMetres,footMetres,capacity,weight};
}
function sample(list,total,rand=rng){
  const t=rand()*total;
  for(const item of list)if(item.sum>=t)return item;
  return list[list.length-1];
}
// Leave room for the 4.48 m chase camera and a passing umbrella in the
// first frame after an arrival or clock jump. Normal walking closes the gap.
const arrivalClearance=6.5;
// Pairs pause on the wider pedestrian concourses before walking off
// separately. They join the same pavement graph as passers-by.
function gather(ctx,reset,limit) {
  if(ctx.hour<8||ctx.hour>20.7||ctx.rain>.81)return;
  for(const e of plazas) {
    if(people.length+2>limit)break;
    if(!reset&&e.again>clock)continue;
    const [x,z]=along(e,.46*e.len,e.road.width*.281*(e.a.n.id%2?1:-1));
    const d=(ctx.x-x)**2+(ctx.z-z)**2;
    if(d>111**2||d<(reset?arrivalClearance+.83:29)**2)continue;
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
function populate(ctx,reset,cut) {
  timetable=schedule(ctx.hour,ctx.rain);
  const {cars,walk,carMetres,footMetres,capacity,weight}=nearbyLinks(ctx,183,reset||cut);
  const hour=ctx.hour;
  const commuters=(hour>=7&&hour<10)||(hour>=15.5&&hour<18.7);
  const day=hour>6.8&&hour<19.5;
  const flow=commuters?1.22:day?1:(hour<5.5?.31:.67);
  const vehicles=carMetres?clamp(Math.round(carMetres/232*flow),3,Math.round(28*flow)):0;
  const pedestrians=capacity?Math.min(52,Math.ceil(Math.min(52,capacity/151)*footMetres/capacity)):0;
  // In continuous play, release one distant actor at a time. A walker
  // who has reached their destination behind the camera can go inside.
  for(const [list,goal] of [[people,pedestrians],[traffic,vehicles]]){
    if(list.length<=goal)continue;
    const eye=window.game?.view;
    let far=list===people?145**2:128**2,drop=-1;
    for(let i=0;i<list.length;i++){
      const p=list[i];
      let d=sqDist(p,ctx);
      if(list===people&&eye&&d>43**2&&p.rest>0&&p.facing!==undefined
        &&(p.x-eye.x)*sin(eye.yaw)-(p.z-eye.z)*cos(eye.yaw)<-4)d+=145**2;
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
  gather(ctx,reset||cut,pedestrians);
  for(let i=0;i<pedestrians*4&&people.length<pedestrians;i++){
    const {e,a,b}=sample(walk,weight,footRand), d=a+footRand()*(b-a);
    if(d<endDistance(e,e.a)||d>e.len-endDistance(e,e.b)) continue;
    const p={seed:Math.floor(footRand()*2147483647),k:footRand()<.5?1:-1,margin:.63+footRand()*1.057,
      pace:1.04+footRand()*.68,phase:footRand()*tau,threshold:.1+footRand()*.91,rest:footRand()<.113?footRand()*8:0};
    [p.x,p.z]=along(e,d,curb(p,e));p.yaw=e.yaw;p.y=e.path?.032:.12;
    if(sqDist(p,ctx)<(reset||cut ? arrivalClearance : 95)**2||people.some(o=>sqDist(o,p)<2.2)||ctx.blocked?.(p.x,p.z,.22)) continue;
    walkSegment(p,e);destination(p);people.push(p);
  }
}
function prune(list,ctx,radius){
  for(let i=list.length-1;i>=0;i--) if(list[i].gone||sqDist(list[i],ctx)>radius*radius) list.splice(i,1);
}
function update(dt,ctx) {
  if(!links)return;
  // Integrate blade phase continuously through changing weather. Scaling
  // elapsed game time by the current rain rate made the arms go backwards.
  if(ctx.rain>.17||sweep){
    sweep=(sweep+dt*(.52+.63*(ctx.rain||0)))%1;
    if(!(ctx.rain>.17)&&sweep<dt*.7)sweep=0
  }
  const reset=!last||sqDist(ctx,last)>184*184;
  // T and story waits can skip several hours between two frames. A normal
  // midnight rollover is a continuous walk and must keep the cast in shot.
  const elapsed=abs(ctx.hour-hourNow),cut=elapsed>.5&&elapsed<23.5;
  if(reset||cut)clearFalls();
  if(reset){traffic.length=people.length=0;spawnAt=0}
  else if(cut){people.length=0;spawnAt=0}
  last={x:ctx.x,z:ctx.z};clock+=dt;hourNow=ctx.hour;
  if(clock>=spawnAt) {
    prune(traffic,ctx,213);prune(people,ctx,196);
    populate(ctx,reset,cut);spawnAt=clock+.65;
  }
  if(dt<=0)return;
  if(falls.size)stepFalls(dt,ctx);
  for(const p of people)if(!fallen(p))stroll(p,dt,ctx);
  for(const c of traffic)motor(c,dt,ctx);
}
function draw(ctx) {
  const level=window.atlas?.union?.level;
  if(falls.size)drawFalls(ctx);
  for(const p of people){
    if(fallen(p))continue;
    const d=sqDist(ctx,p);
    if(d>=145**2)continue;
    // On the Union steps sample the feet after the lateral passing shift.
    // Keep the underlying footpath height for the next stretch of road.
    const offset=p.avoid||0;
    const y=p.e?.path&&level?level(p.x+offset*p.uz,p.z-offset*p.ux):undefined;
    person(witness(y===undefined?p:{...p,y}),d<23**2?0:d<58**2?1:2);
  }
  for(const c of traffic){
    const d=sqDist(ctx,c);
    if(d<180**2)car(c,d<33**2?0:d<83**2?1:2);
  }
}
window.cast={person:streetPerson,size,car,pane,drive,traffic,people,init,draw,update,roundabout,fallen,clearFalls,witness};
})();
