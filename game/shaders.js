/* Mill Weir • shared GLSL ES 3.00. Sun depth, reflected view, world,
   contact occlusion and scattering, then water and lens response. */
(() => {
'use strict';
const head=`#version 300 es
precision highp float;
precision highp int;
// One perspective depth range for the street and the horizon, 0.1–2,000 m.
float projectDepth(float z){return 1.0001*z-.20001;}
float depthMetres(float z){return .100005/(1.00005-z);}
uniform vec4 eye,rt,up,fw,sun,sx,sy,env,weather,screen,beam,bulbs[16],room,tileInfo;
`;
const terrain=`float level(float z){
  if(z> -690.||z< -3810.)return 0.;
  float t=z> -1600.?clamp((-z-690.)/776.,0.,1.):z> -2700.?clamp((-z-1780.)/519.,0.,1.):clamp((-z-2970.)/840.,0.,1.);
  float a=sin(t*3.14159265);
  return a*a*(z> -1600.?9.:z> -2700.?5.6:9.8);
}
`;
const inst=head+terrain+`
layout(location=0) in vec3 pt;
layout(location=1) in vec3 norm;
layout(location=2) in vec4 A;
layout(location=3) in vec4 B;
layout(location=4) in vec4 C;
layout(location=5) in vec4 D;
vec3 world(){
  vec3 p=A.xyz*pt.x+B.xyz*pt.y+C.xyz*pt.z+D.xyz;
  // Flat fallback grass extends 600 m from the camera. Its remote
  // corners can hit Gibbet Hill even while the player stands in town.
  if(D.w!=13.||dot(C.xyz,C.xyz)<1000000.)p.y+=level(p.z)-level(eye.z);
  return p;
}
// Each leaf spray moves as a whole, sampled at the centre of its triangle.
// Two travelling waves, a slow gust and a quicker flutter higher up.
vec3 leafSway(){
  if(D.w!=11.||dot(C.xyz,C.xyz)!=0.||room.x>.5)return vec3(0.);
  vec3 centre=D.xyz+(A.xyz+B.xyz)/3.;
  vec2 gap=centre.xz-eye.xz;
  float tip=smoothstep(1.9,8.3,centre.y)*(1.-smoothstep(576.,7056.,dot(gap,gap)));
  if(tip<=0.)return vec3(0.);
  vec2 phase=env.w*vec2(.237,.621)-mat2(.036,.182,.015,.072)*centre.xz+vec2(0.,.146*centre.y);
  vec2 gust=2.*smoothstep(vec2(0.),vec2(1.),abs(fract(phase)*2.-1.))-1.;
  return tip*(.65+.46*env.z)*(gust.x*vec3(.058,.003,.021)+gust.y*vec3(.015,.012,-.017));
}
vec3 shadowSpace(vec3 p){
 vec3 d=p-eye.xyz;
 return vec3(dot(d,sx.xyz)+sun.w,dot(d,sy.xyz)+sy.w,-dot(d,sun.xyz)*.42)/sx.w;
}
`;
const quad=head+`
out vec2 uv;
void main(){
 uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 gl_Position=vec4(uv*2.-1.,.999999,1.);
}
`;
const v=`
out vec3 pos,col,N,sc;
out vec2 local,span;
out vec3 unitRay;
out float elevation;
flat out int mat;
flat out float label,seed;
`;
const geom=inst+v+`
void main(){
 vec3 rest=world(); pos=rest+leafSway(); vec3 d=pos-eye.xyz;
 elevation=dot(vec3(A.y,B.y,C.y),pt)+D.y;
 if(room.z>.5)d.y=-pos.y-eye.y;
 float z=dot(d,fw.xyz);
 gl_Position=vec4(dot(d,rt.xyz)*rt.w,dot(d,up.xyz)*up.w,projectDepth(z),z);
 sc=shadowSpace(pos)*.5+.5;
 col=vec3(A.w,B.w,C.w);
 N=length(C.xyz)<.00001?normalize(cross(A.xyz,B.xyz)):
   normalize(normalize(A.xyz)*norm.x+normalize(B.xyz)*norm.y+normalize(C.xyz)*norm.z);
 local=pt.xy;span=vec2(length(A.xyz),length(B.xyz));
 vec3 jitter=fract(floor(D.xyz*3.)*vec3(.1031,.103,.0973));
 jitter+=dot(jitter,jitter.yzx+33.33);
 seed=fract((jitter.x+jitter.y)*jitter.z);
 mat=int(mod(D.w,32.));label=floor(D.w/32.);
 if(mat==11&&dot(C.xyz,C.xyz)==0.)label=1.;
 if(mat==19)local=pt.xz;
 unitRay=vec3(0.);
 // The same stationary texture coordinates feed the shadow and colour masks.
 if(mat==11)unitRay=rest;
 else if(mat==13)unitRay.xy=pos.xz-16.*floor(eye.xz*.0625);
 else if(mat==23){
   // Project the view ray into the coachbuilder's metre coordinates.
   span=vec2(pt.z,abs(norm.x));
   unitRay=vec3(dot(d,A.xyz),dot(d,B.xyz),dot(d,C.xyz));
 }else if(mat==10||mat==22||mat==25)unitRay=pt*vec3(span,length(C.xyz));
 else if(mat>=26&&mat<=28&&abs(norm.z)>.99){
   local=pt.xy*span+vec2((label-12000.)*.001,D.y);
   unitRay=vec3(dot(d,A.xyz)/span.x,room.z>.5?-d.y:d.y,dot(d,normalize(C.xyz)));
 }
 // Upright office windows on the sciences side of central campus.
 // Exclude the tall curtain walls, thin shelters and vehicle glass.
 else if((mat==5||mat==9)&&abs(norm.y)<.001&&B.y>1.44&&B.y<3.71&&
         abs(D.x+1030.)<193.&&abs(D.z+4534.)<216.&&
         dot(B.xz,B.xz)<.0001&&all(equal(abs(pt),vec3(.5)))){
   // Select the wide side of upright glazing, including a row
   // turned through ninety degrees. Save the incident ray in panel
   // coordinates so the interior sits still when the player moves.
   bool side=abs(norm.x)>.99;
   vec3 flatAxis=side?C.xyz:A.xyz;
   vec3 depthAxis=side?A.xyz:C.xyz;
   float thickness=dot(depthAxis,depthAxis);
   if(thickness>.0025&&thickness<.04&&dot(flatAxis,flatAxis)>2.19){
     // Neighbouring panes open onto one continuous room, even
     // when the architect assigned each a separate draw instance.
     vec3 along=normalize(flatAxis);
     local=vec2(dot(pos,along),pt.y);
     unitRay=vec3(dot(d,along),room.z>.5?-d.y:d.y,dot(d,normalize(depthAxis)));
   }
 }
 else if(mat==14){
   unitRay=vec3(pt.x*span.x,dot(pos.xz,C.xz)/max(.001,length(C.xz)),span.x);
 }else if((mat<5||mat==6)&&all(equal(abs(pt),vec3(.5)))&&dot(C.xyz,C.xyz)>.00001){
   vec3 xyz=vec3(span,length(C.xyz));
   float edge=mat==1||mat==2?.022:mat==4?.012:.008;
   edge=min(edge,.179*min(xyz.x,min(xyz.y,xyz.z)));
   span=abs(norm.z)>.999?xyz.xy:abs(norm.y)>.999?xyz.xz:xyz.zy;
   unitRay=vec3((abs(norm.z)>.999?pt.xy:abs(norm.y)>.999?pt.xz:pt.zy)*span,edge);
 }else if((mat==17||mat==21)&&dot(C.xyz,C.xyz)>.00001){
   vec3 ray=vec3(d.x,room.z>.5?-d.y:d.y,d.z);
   unitRay=vec3(dot(ray,A.xyz)/span.x,dot(ray,B.xyz)/span.y,dot(ray,normalize(C.xyz)));
 }

}
`;
const common=head+`
uniform highp sampler2D palette,grain,scene,floorMap,turf,foyerViews;
uniform highp sampler3D spill;
uniform vec4 spillOrigin;
uniform highp sampler2DArray ink,middleInk,moreInk;
uniform highp sampler2DShadow depthMap;
out vec4 frag;
float noise(vec2 p){return texture(grain,p/256.).r;}
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 horizon(){
 vec3 overcast=mix(vec3(.86,.91,.93),vec3(.54,.62,.68),env.z);
 vec3 c=mix(vec3(.086,.122,.212),overcast,env.x);
 return mix(c,vec3(1.,.665,.435),env.y*(.71-env.z*.33));
}
// Ground, distant scenery and sky must meet at the same radiance.
// Distance in metres for clearance, optical depth for a weather front.
vec3 veil(vec3 air,float metres){
 float cool=smoothstep(92.,568.,metres)*(1.-smoothstep(1020.,1870.,metres));
 return air*(vec3(1.)-vec3(.121,.085,.042)*cool*(env.x-env.y*.25)*(1.-env.z*.65));
}
float transmission(float tau,float metres){
 float slope=.748-.573*env.z;
 float air=tau/(1.+slope*max(.0,tau-.244))+max(.0,metres-210.)*(.000408+.00113*env.z);
 return exp(-air);
}
vec3 haze(vec3 dir){
 float w=pow(max(0.,dot(dir,sun.xyz)),7.);
 vec3 air=horizon()+vec3(.261,.145,.092)*env.x*w*(1.-env.z*.65);
 if(env.x<.96&&room.x<.5){
   // Diffuse sodium glow under cloud over the two denser settlements.
   vec2 spot=eye.xz+dir.xz*910.;
   vec2 c=(spot-vec2(1410.,-5940.))/vec2(1880.,1500.);
   vec2 l=(spot-vec2(-40.,-120.))/vec2(1170.,1470.);
   float glow=exp(-dot(c,c))+.72*exp(-dot(l,l));
   air+=vec3(.148,.071,.025)*glow*(.96-env.x)*(.86+.81*env.z);
 }
 return air;
}
vec3 sky(vec3 dir){
 // A cloud deck seen below zero elevation gets stretched into a
 // vertical curtain if projected onto a level plane. Let it vanish in
 // the haze before that plane, including in wet-road reflections.
 if(dir.y<=0.)return haze(dir);
 float t=pow(max(0.,dir.y),.49);
 float light=env.x,amber=env.y,wet=env.z;
 vec3 zenith=mix(vec3(.009,.027,.092),vec3(.094,.298,.562),light);
 zenith=mix(zenith,vec3(.22,.305,.381)*(.22+.89*light),wet*.89);
 vec3 c=mix(horizon(),zenith,t);
 float sunward=max(0.,dot(dir,sun.xyz));
 float warm=pow(sunward,4.);
 c+=vec3(.48,.23,.069)*warm*amber;
 vec2 q=dir.xz/(dir.y+.088)*2.26+env.w*vec2(.016,-.004);
 // Two layers of low stratocumulus. Wind shears the low deck.
 q+=.62*(texture(grain,q*.81/256.).gb-.5);
 vec2 p=vec2(q.x*.86+q.y*.51,-q.x*.51+q.y*.86)*vec2(1.,1.42);
 float high=noise(p*.71-vec2(.05*env.w,0.));
 float n=noise(p*1.51)*.43+noise(p*3.98)*.236+noise(p*9.)*.153+noise(p*21.1)*.102+noise(p*44.3)*.049+noise(p*91.)*.03;
 float density=n+.13*(high-.5)+.24*wet;
 float cover=smoothstep(.422,.636,density);
 float edge=1.-smoothstep(.48,.85,density);
 float scatter=edge*edge*(.58+.74*warm);
 vec3 base=mix(vec3(.72,.777,.83),vec3(.378,.465,.536),wet);
 base*=.642+.426*high;
 vec3 cloud=mix(vec3(.027,.045,.087),base,light);
 cloud+=vec3(.351,.303,.261)*(.862*light+.116)*scatter;
 cloud+=amber*vec3(.528,.208,.061)*(.161+1.24*scatter);
 c=mix(c,cloud,cover*.963);
 c+=vec3(1.,.72,.45)*(.22*pow(sunward,10.)+pow(sunward,150.)*.43+pow(sunward,2100.)*.92+smoothstep(.99991,.99998,sunward))*
      (1.-cover*.77)*(1.-wet*.85)*light;
 return mix(haze(dir),c,smoothstep(.0,.145,dir.y));
}
`;
// A leaf cluster occupies the inscribed ellipse of a single triangle.
// The same world-sized holes are punched out in the sun and camera passes.
const sprig=`
vec3 foliage(vec2 bary,vec2 scale,vec3 worldPos){
 vec2 p=vec2(3.4641*bary.x+1.73205*(bary.y-1.),3.*bary.y-1.);
 vec2 st=p*scale*.29+worldPos.xz*.19;
 vec2 fine=texture(grain,st*vec2(19.,28.)/256.).rg;
 vec2 mass=texture(grain,st*vec2(3.6,5.1)/256.).gb;
 float a=dot(p,p)*.72+.32;
 if(.90*mass.x+.45*mass.y+.66*fine.x<a+.36)discard;
 return vec3(mass.y,fine.y,p.y);
}
`;
const main=common+sprig+v.replaceAll('out ','in ')+`
float grid(vec2 p,vec2 line){
 vec2 d=min(fract(p),1.-fract(p));
 vec2 fw=max(vec2(.0001),fwidth(p));
 vec2 b=1.-smoothstep(line-fw*.5,line+fw*.5,d);
 return max(b.x,b.y)*(1.-smoothstep(.4,2.,max(fw.x,fw.y)));
}

// Analytic opposite side of the street. Sample a plane across the road
// along the reflected eye ray. Direction and distance move the reflection.
vec3 streetGlass(vec3 ray,vec3 n){
 if(room.x>.5){
   // Interior glass catches overhead strip lights instead of a street.
   vec2 p=pos.xz+ray.xz*max(.12,(4.9-pos.y)/max(.1,ray.y));
   vec2 st=abs(fract(p*vec2(.217,.32))-.5);
   float strip=(1.-smoothstep(.034,.069,st.y))*(1.-smoothstep(.24,.32,st.x));
   return mix(vec3(.08,.113,.15),vec3(.48,.461,.38)+.41*strip,smoothstep(.1,.66,ray.y));
 }
 vec2 normal=abs(n.x)>.65?vec2(1.,0.):vec2(0.,1.);
 vec3 hit=pos+ray*16./max(.15,abs(dot(ray.xz,normal)));
 vec2 st=vec2(dot(hit.xz,normal.yx),hit.y);
 float lot=hash(vec2(floor(st.x/7.67),2.));
 float roof=9.+floor(lot*3.3)*3.;
 vec3 haze=mix(horizon(),vec3(.32,.56,.73)*env.x,smoothstep(.06,.6,ray.y));
 vec2 bay=fract(st/vec2(2.55,3.13)-vec2(.0,.1));
 float glass=step(.26,bay.x)*step(bay.x,.74)*step(.13,bay.y)*step(bay.y,.82);
 vec3 wall=mix(vec3(.92,.86,.76),vec3(.62,.32,.24),step(.68,lot));
 wall*=1.-.71*glass;
 wall*=mix(.31,1.,smoothstep(2.7,3.5,st.y));
 wall=mix(wall,vec3(.29,.29,.32),smoothstep(roof-.4,roof,st.y));
 wall*=.12+.76*env.x;
 return mix(wall,haze,smoothstep(roof,roof+1.5,st.y));
}
// Recessed shelves, pelmet, warm downlights and a wall of stock. Seen
// through the pane, the fittings move differently to the street outside.
vec3 displayCase(vec2 p,vec2 size,float rng){
 vec2 slope=unitRay.xy/max(.01,abs(unitRay.z));
 vec2 edge=(size*.5-sign(slope)*p)/max(abs(slope),vec2(.0001));
 float depth=clamp(min(edge.x,edge.y),0.,1.18);
 vec2 q=p+slope*depth;
 vec3 panel=mix(vec3(.47,.235,.135),vec3(.74,.58,.33),rng);
 vec3 light=vec3(1.,.83,.53);
 float height=q.y+size.y*.5;
 float shelfH=.37+.132*fract(11.*rng);
 vec2 tile=vec2(q.x*(5.+3.2*fract(49.*rng))+rng*8.,height/shelfH);
 vec2 cell=fract(tile);
 float item=hash(floor(tile)+rng);
 vec3 stock=mix(vec3(.95,.79,.47),mix(vec3(.49,.12,.1),vec3(.16,.33,.32),item),fract(item*16.));
 float mask=step(cell.y,.28+item*.54)*step(.086,cell.x);
 vec3 shelf=mix(panel*.49,stock,mask)*(.66+.43*fract(item*3.));
 shelf=mix(shelf,vec3(.89,.68,.43),1.-smoothstep(.03,.082,cell.y));
 if(rng<.33){
   float bulb=length(vec2(fract(q.x*.72)-.5,height-1.54));
   shelf=mix(vec3(.27,.17,.115),vec3(1.35,.91,.56),1.-smoothstep(.056,.22,bulb));
   shelf*=.71+.32*grid(q*vec2(4.,.25),vec2(.066,.111));
 }
 vec3 c=mix(panel*.36,shelf,step(1.17,depth)*(.45+floor(rng*3.)*.25));
 if(depth<1.17&&edge.y<edge.x&&slope.y>0.){
   c=vec3(.64,.47,.29);
   c+=light*1.55*(1.-smoothstep(.04,.087,length(vec2(fract(q.x+.5)-.5,depth-.39))));
 }
 float beam=smoothstep(.7,1.,height*.17+.76-.41*abs(fract(q.x+.5)-.5));
 c*=.64+.73*beam;
 return c;
}
// Opposite windows, seat backs and parcel shelf, projected through
// the four sloping panes of a saloon. Local metres keep the reflection
// and the demister fixed on a moving car.
vec3 cabin(vec3 p,vec3 direction,bool side){
 vec3 d=normalize(direction);
 float depth=side?.68:.96;
 vec3 q=p+d*depth;
 float shoulder=side?abs(abs(q.z-.49)-.48):abs(abs(q.x)-.345);
 float view=smoothstep(.89,1.19,q.y)*(1.-smoothstep(1.28,1.42,q.y));
 float post=side?abs(q.z-.42):.62-abs(q.x);
 view*=smoothstep(.038,.084,post);
 float head=length(max(vec2(shoulder-.095,abs(q.y-1.138)-.047),0.));
 float seat=1.-smoothstep(.024,.061,head);
 seat=max(seat,(1.-smoothstep(.984,1.041,q.y))*(1.-smoothstep(.18,.224,shoulder)));
 vec3 under=mix(vec3(.034,.048,.061),vec3(.51,.583,.615),view);
 return mix(under,vec3(.056,.073,.082),seat);
}
float beads(vec2 p){
 vec2 cells=p*97.;
 vec2 site=floor(cells);
 float rng=hash(site);
 vec2 q=fract(cells)-.5+.53*(vec2(rng,fract(rng*31.))-.5);
 q.y*=.74;
 float body=length(q);
 return (1.-smoothstep(.09,.22,body))*step(.66,rng)*q.y*5.6;
}
// Model a shallow room behind a sash. Both rolls of cloth sit much
// closer to the viewer than the far wall and the hanging pendant.
vec3 upstairs(vec2 p,vec2 size,float lit){
 vec2 slope=unitRay.xy/max(.018,abs(unitRay.z));
 vec2 extent=max(vec2(1.56,1.19),size*.65);
 vec2 edge=(extent-sign(slope)*p)/max(abs(slope),vec2(.00001));
 float back=2.3+.86*seed;
 float depth=min(back,min(edge.x,edge.y));
 vec2 q=p+slope*depth;
 vec3 plaster=mix(vec3(.335,.376,.408),vec3(1.09,.722,.386),lit);
 vec3 roomColour=plaster*(.655+.25*fract(seed*11.));
 if(depth<back-.01){
   if(edge.y<edge.x)roomColour*=slope.y>0.?1.29:.453;
   else roomColour*=.82;
 }else{
   vec2 printPos=abs(q-vec2(seed-.57,.127));
   float frame=1.-smoothstep(.28,.318,max(printPos.x*.746,printPos.y));
   roomColour*=1.-frame*.39;
 }
 vec2 lightPos=vec2(.74*fract(seed*41.)-.37,extent.y-.571);
 float bulb=length(q-lightPos);
 roomColour+=lit*vec3(.52,.367,.21)*exp2(-1.289*bulb*bulb);
 vec2 hanging=p+slope*.83-lightPos;
 float shade=max(abs(hanging.x)-.181+.27*hanging.y,abs(hanging.y)-.107);
 float stem=abs(hanging.x)-.009;
 float lamp=1.-smoothstep(-.013,.012,min(shade,max(stem,.099-hanging.y)));
 roomColour=mix(roomColour,mix(vec3(.131,.113,.107),vec3(1.53,1.079,.52),lit),lamp);
 vec2 curtain=(p+slope*.109)/size;
 float width=.235+.22*fract(seed*43.);
 float edgeCloth=abs(curtain.x)+.023*sin(4.*curtain.y+seed*16.);
 float fold=.71+.26*cos(58.*curtain.x*size.x);
 float draw=smoothstep(width-.018,width+.018,edgeCloth);
 vec3 fabric=mix(vec3(.212,.217,.235),vec3(.559,.451,.329),fract(seed*3.));
 fabric*=fold*(1.+.54*lit);
 if(fract(seed*5.)<.42){
   float height=.516-.81*fract(seed*31.);
   float roller=smoothstep(height-.016,height+.016,curtain.y);
   float slats=.917+.083*sin(133.*curtain.y*size.y);
   roomColour=mix(roomColour,plaster*slats*.83,roller);
 }
 roomColour=mix(roomColour,fabric,draw);
 return roomColour*(.726+.27*smoothstep(-.47,.333,p.y/size.y));
}
// The game's own ticket hall and arcade views. Shift their entire field
// with the eye. Let the skirt of the view come closer in perspective
// but keep the figures and far walls on their original, deeper plane.
vec3 foyer(){
 vec2 ray=unitRay.xy/max(.035,abs(unitRay.z));
 float back=mat==26?8.:mat==27?8.8:14.2;
 float height=mat==26?5.:mat==27?8.42:4.9;
 float width=mat==26?8.5:mat==27?13.:4.;
 float side=(width-sign(ray.x)*local.x)/max(.001,abs(ray.x));
 float floorZ=max(.001,local.y-.12)/max(.001,-ray.y);
 float ceilingZ=(height-local.y)/max(.001,ray.y);
 float deep=min(min(ceilingZ,floorZ),min(side,back));
 float t=mix(back,deep,mat==28?.48:.32);
 vec2 p=local+t*ray;
 vec2 screenUV=.5-(p-vec2(0.,1.66))/((t-.35)*vec2(4.4,2.2));
 vec2 uv=clamp(screenUV,.012,.988);
 uv.y=(float(mat-26)+uv.y)/3.;
 vec3 scene=texture(foyerViews,uv,-.49).rgb;
 float away=max(abs(screenUV.x-.5),abs(screenUV.y-.5));
 float cover=smoothstep(.38,.66,away);
 scene=mix(scene,vec3(.121,.14,.147),cover);
 if(mat==27){
   float window=smoothstep(.13,.31,abs(screenUV.x-.5))*smoothstep(.41,.48,scene.b);
   scene*=mix(.775-.47*window,1.,env.x);
 }
 // Both dials have their ticks baked but the hands follow the same
 // hour as the real clocks. Coordinates are in the plane of each dial.
 if(mat!=28&&abs(screenUV.x-.5)<.026&&screenUV.y<.4){
   bool spa=mat==26;
   vec2 face=(screenUV-.5)*vec2(4.4,-2.2)*(spa?7.299:8.408);
   face.y-=spa?2.507:4.77;
   float radius=length(face);
   if(radius<.69){
     float d=radius-.049;
     for(int i=0;i<2;i++){
       float turn=fw.w*(i==0?.523598776:6.283185307);
       float reach=spa?(i==0?.318:.463):(i==0?.427:.647);
       vec2 axis=vec2(sin(turn),cos(turn));
       vec2 off=face-axis*clamp(dot(axis,face),-.062,reach);
       d=min(d,length(off)-(i==0?.023:.017));
     }
     vec3 detail=radius<.048?vec3(.626,.213,.044):vec3(.038,.048,.059);
     scene=mix(scene,detail,1.-smoothstep(-.012,.012,d));
   }
 }
 return scene*vec3(.89,.97,1.04);
}

// A row of workrooms behind a ribbon of glass. Light strips on the
// ceiling follow the true ray, a desk and its monitor a nearer plane.
// Use a different layout for each bay without adding a texture.
vec3 workroom(float night,float distanceToPane){
 vec2 p=vec2(local.x,local.y*span.y);
 vec2 ray=unitRay.xy/max(.08,abs(unitRay.z));
 float width=5.38;
 float bay=floor(p.x/width);
 float key=hash(vec2(bay,floor((elevation-p.y)*.89+.47)));
 p.x-=(bay+.5)*width;
 vec2 bounds=vec2(.5*width,max(1.58,.5*span.y+.15));
 vec2 delta=(bounds-sign(ray)*p)/max(abs(ray),vec2(.0001));
 float depth=min(4.4,min(delta.x,delta.y));
 vec2 q=p+ray*depth;
 float occupied=step(.56,key);
 float ceiling=step(delta.y,depth)*step(.0,ray.y);
 float floorHit=step(delta.y,depth)*(1.-ceiling);
 vec3 wall=mix(vec3(.241,.335,.407),vec3(.564,.571,.542),key);
 wall*=mix(.76+.24*ceiling-.36*floorHit,.91,step(4.4,depth));
 float lit=night*occupied;
 wall*=.848-.654*night+1.122*lit;
 wall*=.69+.31*smoothstep(-1.14,.887,q.y);
 // Diminish the light towards the joins between the three planes.
 vec3 gap=vec3(bounds-abs(q),4.4-depth);
 float join=min(max(gap.x,gap.y),max(min(gap.x,gap.y),gap.z));
 wall*=.643+.357*smoothstep(.0,.63,join);
 // Filing bays at the far wall. Recessed uprights and files share
 // the back plane. Fade small silhouettes before they shimmer.
 float visible=1.-smoothstep(12.,27.,distanceToPane);
 float cabinet=step(4.36,depth)*(1.-smoothstep(.14,.18,q.y))*(1.-smoothstep(1.12,1.15,abs(q.x+.46)));
 vec2 row=vec2(q.x*13.,floor(q.y*2.86)*19.);
 vec2 spines=textureLod(grain,(row+key)/256.,.19).gb;
 float shelves=smoothstep(.389,.484,abs(fract(q.y*2.86)-.5))*visible;
 float jacket=1.-smoothstep(.59,.72,spines.y);
 wall*=1.-(.259+.13*visible*(2.*spines.x-1.)+.27*shelves)*cabinet;
 wall*=1.-vec3(.0,.326,.227)*cabinet*jacket*visible*occupied;
 float space=abs(fract(q.x*.574)-.5);
 float across=abs(fract(depth*.53)-.5);
 float lamp=(1.-smoothstep(.076,.101,space))*(1.-smoothstep(.24,.275,across));
 wall+=vec3(.712,.745,.691)*lamp*ceiling*occupied*(.42+.58*night);
 if(distanceToPane<31.){
   vec2 desk=p+ray*1.34;
   vec2 monitor=vec2(desk.x-1.867*key+.88,desk.y+bounds.y-1.07-.091*fract(key*62.));
   vec2 rim=abs(monitor)-vec2(.299,.169);
   float caseEdge=max(rim.x,rim.y);
   float frame=1.-smoothstep(-.017,.017,caseEdge);
   float stem=(1.-smoothstep(.024,.042,abs(monitor.x)))*step(monitor.y,.0);
   float cable=1.-smoothstep(.004,.014,abs(monitor.x-.132-.053*sin(monitor.y*9.+key*11.)));
   float foot=max(stem,cable*step(monitor.y,-.133)*step(-.659,monitor.y))*visible;
   float y=desk.y+bounds.y;
   float shelf=1.-smoothstep(.036,.063,abs(y-.718));
   float keyboard=(1.-smoothstep(.086,.286,abs(monitor.x+.53)))*step(y,.814)*step(.721,y);
   float leg=(1.-smoothstep(.017,.058,abs(abs(desk.x)-1.04)))*step(y,.71);
   float lower=.293*(1.-smoothstep(.53,.72,y));
   float drawer=(1.-smoothstep(.221,.253,abs(desk.x+.994)))*step(y,.698);
   lower=max(lower,.84*drawer);
   float object=max(max(shelf,keyboard),max(max(foot,leg),max(lower,frame)));
   float bench=smoothstep(1.3,1.38,depth)*step(.078,fract(key*3.53));
   bench*=(1.-smoothstep(22.,31.,distanceToPane))*(1.-smoothstep(1.18,1.23,abs(desk.x)));
   wall*=1.-.853*object*bench;
   float panel=step(.034,monitor.x)*step(.087,monitor.y);
   vec3 monitorLight=mix(vec3(.076,.219,.364),vec3(.1,.155,.244),key)+panel*.133;
   wall+=monitorLight*lit*bench*(1.-smoothstep(-.027,-.017,caseEdge));
 }
 // Close blinds belong to the glass. They travel more slowly
 // across the view than the farther wall.
 float blind=step(.686,fract(key*4.367));
 float strip=p.y+ray.y*.125;
 float height=bounds.y*(.11+.834*fract(key*13.2));
 float slats=.74+.21*cos(strip*63.)*visible;
 vec3 fabric=mix(vec3(.49,.459,.402),vec3(.736,.622,.462),key)*slats;
 wall=mix(wall,fabric*(.61+.39*lit),blind*smoothstep(height-.014,height+.014,strip));
 return wall;
}
float exposure(vec3 n){
 if(weather.z<.5 || any(greaterThan(abs(sc-.5),vec3(.498))))return 1.;
 float incidence=dot(n,sun.xyz);
 if(incidence<=.001)return 0.;
 // Estimate receiver slope analytically in light space. Nine filtered
 // depth comparisons replace a hard, incorrectly displaced outline.
 vec2 slope=vec2(dot(n,sx.xyz),dot(n,sy.xyz))*.42/max(.17,incidence);
 // Each hardware comparison straddles a texel. The sloped receiver
 // must clear the far side as well as the centre to avoid a striped road.
 float z=sc.z-.00006-.834*max(abs(slope.x),abs(slope.y))/screen.z;
 float sum=0.;
 float radius=(1.19+env.z*.9)/screen.z;
 for(int i=0;i<9;i++){
   float angle=float(i)*2.39996;
   vec2 shift=vec2(cos(angle),sin(angle))*sqrt(float(i))*radius;
   sum+=texture(depthMap,vec3(sc.xy+shift,z+dot(slope,shift)));
 }
 return mix(sum/9.,1.,smoothstep(.38,.495,max(abs(sc.x-.5),abs(sc.y-.5))));
}
void main(){
 if(room.z>.5&&pos.y<.126)discard;
 if(mat==19){
    float r=length(local);
    float a=.52*(1.-smoothstep(.105,.5,r))+.227*(1.-smoothstep(.0,.242,r));
    frag=vec4(.014,.014,.021,a);return;
 }
 vec3 d=pos-eye.xyz;if(room.z>.5)d.y+=2.*eye.y;float dist=length(d);d/=dist;
 if(room.x<.5&&dist>eye.w*.98&&mat!=13)discard;
 vec3 n=normalize(dot(N,d)>0.?-N:N);
 float daylight=env.x, dusk=env.y, night=1.-daylight,wet=env.z;
 vec3 c=col;float glow=0.,reflectivity=0.;
 vec3 reflectedLight=vec3(0.);
 // A metre of texture covers very different numbers of pixels on the
 // near and far sides of the same road. Fade detail before it sparkles.
 vec2 flatUV=abs(n.y)>.65?pos.xz:vec2(abs(n.x)>.7?pos.z:pos.x,pos.y);
 float footprint=max(length(dFdx(flatUV)),length(dFdy(flatUV)));
 float tooth=1.-smoothstep(.004,.017,footprint);
 vec2 uv=flatUV;
 float dirt=noise(uv*1.65)-.5;
 if((mat<5||mat==6)&&unitRay.z>.0001&&dist<28.&&room.z<.5){
   // Turn box-face normals around a small worn radius. Inverting the
   // position derivatives makes the edge follow a rotated lintel or tread.
   vec2 gap=.5*span-abs(unitRay.xy);
   float margin=min(gap.x,gap.y);
   float width=max(fwidth(margin),.0001);
   vec3 dx=dFdx(pos),dy=dFdy(pos);
   vec3 u=cross(dy,n),v=cross(n,dx);
   vec3 turn=-(u*dFdx(margin)+v*dFdy(margin))*sign(dot(dx,u));
   float radius=unitRay.z*(1.+.31*dirt);
   float edge=(1.-smoothstep(.0,radius+width*.46,margin))*min(1.,radius*2.3/width);
   edge*=1.-smoothstep(16.,28.,dist);
   if(edge>.001&&dot(turn,turn)>1.e-18){
     n=normalize(n+.76*normalize(turn)*edge);
     c+=vec3(.073,.066,.054)*edge;
   }
 }
 if(mat==20 && abs(fract(local.x*span.x/.14)-.5)>.094) discard;
 if(mat==18){
   if(dot(N,d)>.0 || dist<.21)discard;
   // Integer addressing keeps the same tile position identical on all layers.
   int id=int(label);
   vec2 tile=vec2(.5-local.x,.5-local.y)*vec2(.992,.967)+vec2(.004,.0165);
   // At shallow angles the filter footprint can reach the next tile.
   vec2 size=vec2(256.,64.);
   float footprint=max(length(dFdx(local)*size),length(dFdy(local)*size));
   vec2 pad=min(21.,.72*footprint)/size;
   vec2 tex=(vec2(id&15,(id>>4)&63)+clamp(tile,pad,1.-pad))/vec2(16.,64.);
   vec3 fg=texelFetch(palette,ivec2(id&63,id>>6),0).rgb;
   vec3 cell=vec3(tex,id>=3072?1.:0.);
   float inked=id<1024?texture(ink,cell,-.69).r:
               id<2048?texture(middleInk,cell,-.69).r:texture(moreInk,cell,-.69).r;
   c=mix(c,fg,inked);
 }
 if(mat==1||mat==3){
   // Filter the bed joint before staggering courses. Otherwise fwidth
   // crosses the half-brick offset and a sunlit wall looks stippled.
   vec2 course=mat==1?vec2(4.5,13.):vec2(3.6,5.5);
   vec2 p=uv*course;
   vec2 aa=max(fwidth(p),vec2(.001));
   float resolved=1.-smoothstep(.42,1.18,aa.y);
   p.x+=mod(floor(p.y),2.)*.5;
   vec2 within=fract(p)-.5;
   vec2 gap=.5-abs(within);
   vec2 width=vec2(.019,.051);
   vec2 joint=1.-smoothstep(width-.53*aa,width+.53*aa,gap);
   float g=max(joint.x,joint.y);
   float brick=hash(floor(p))-.5;
   float lime=noise(uv*vec2(22.,63.))-.5;
   c*=1.+brick*.257*resolved;
   if(mat==1){
     c+=vec3(.044,-.017,-.022)*brick*resolved;
     vec2 lip=joint*(1.-joint)*4.;
     float bevel=dot(lip*sign(within),vec2(-.065,.29));
     c*=1.+bevel*resolved*(1.-smoothstep(.1,.43,aa.y));
     c=mix(c,vec3(.65,.602,.53)+.106*lime*tooth,mix(.093,.52*g,resolved));
   }else c*=1.-mix(.043,.39*g,resolved);
 }
 if(mat==2||mat==1){
    float streak=noise(uv*vec2(13.,.62));
    float weathering=noise(uv*.37)*.65+.35*streak;
    if(mat==2){
      // A soft sunward bevel on the scored joints of dressed stone.
      vec2 score=uv*vec2(1.16,2.33);
      score.x+=.5*mod(floor(score.y),2.);
      float joint=grid(score,vec2(.004,.008));
      float edge=grid(score+vec2(0.,.013),vec2(.004,.006));
      c*=1.+(.042*edge-.103*joint)*(1.-smoothstep(9.,27.,dist))*(1.-abs(n.y));
    }
    c*=.94+.10*weathering+.075*(noise(uv*110.)-.5)*(1.-smoothstep(3.,12.,dist));
    c*=1.-.24*(1.-smoothstep(.12,.64+.47*weathering,pos.y));
    c*=1.-.085*streak*smoothstep(.21,.56,abs(local.x));
    if(room.x<.5&&dist<61.){
      // Water picks out the ends of coping stones and the sheltered plinth.
      vec2 warp=texture(grain,uv*vec2(.006,.002)).gb-.5;
      float wash=noise(uv*vec2(6.9,.43)+warp*.88);
      float lime=noise(uv*vec2(47.,58.));
      float soil=1.-smoothstep(.07,.83+.69*warp.x+.37*wash,elevation);
      float stain=smoothstep(.53,.97,.55*wash+.45*streak+.12*warp.y);
      float faded=1.-smoothstep(23.,61.,dist);
      c*=1.-vec3(.94,.91,1.)*(.148*stain+.184*soil)*faded;
      c*=1.+.125*tooth*(lime-.5)+.059*warp.x*faded;
    }
 }
 if(mat==0&&room.x<.5&&n.y>.91&&abs(elevation-.0135)<.0003&&dist<27.){
    // Thin thermoplastic street paint flakes first where the aggregate
    // protrudes. Keep the plate lettering and kerb stones clean.
    vec2 fleck=texture(grain,uv*.394).gb;
    float wear=smoothstep(.68,.94,.59*fleck.x+.29*fleck.y+.22*dirt+.11);
    c*=1.-(.11+.47*wear)*(.46+.54*tooth);
    c+=.13*(fleck.y-.5)*tooth;
 }
 if(mat==25){
    // Thread and folds follow the model, even through a walk cycle.
    vec2 cloth=vec2(unitRay.x+unitRay.z,unitRay.y);
    float thread=noise(cloth*vec2(168.,90.));
    float seam=sin(136.*cloth.y+noise(cloth*17.)*5.);
    c*=1.+.044*seam+.105*(thread-.5);
    c+=vec3(.12,.124,.133)*(.38+daylight)*pow(max(.0,1.-abs(dot(n,d))),2.3);
 }
 if(mat==10){
    // Fine warp and broad ripples use the local metres of a bag,
    // sleeve or coat. The texture travels with the wearer.
    vec2 fold=unitRay.xy+unitRay.z*vec2(.351,.147);
    vec4 fibres=texture(grain,fold*vec2(.18,.555));
    vec2 pleat=fold*vec2(11.,28.);
    float sweep=noise(pleat*.366);
    vec2 crease=texture(grain,(pleat+vec2(.31,sweep*1.826))/256.).rg;
    c*=1.+.228*(fibres.r-.5)+.087*(fibres.g-.5)+.133*(crease.x-.5);
    c*=1.-.117*smoothstep(.68,.865,crease.y);
    float damp=wet*smoothstep(.5,.728,.52*crease.r+.48*fibres.a);
    c*=1.-.247*damp;
    float rim=pow(1.-clamp(dot(-d,n),0.,1.),2.7);
    c+=vec3(.103,.074,.037)*rim*max(.0,dot(n,sun.xyz)+.28)*daylight;
    c+=vec3(.078,.089,.098)*pow(max(.0,1.-abs(dot(n,d))),2.8)*(.682+env.x);
 }
 if(mat==15){
    vec2 stone=uv*vec2(1.55,1.18);
    stone.x+=mod(floor(stone.y),2.)*.5;
    float tile=hash(floor(stone));
    c*=.86+.21*tile+.07*noise(uv*52.);
    c*=1.-.385*grid(stone,vec2(.008));
    if(room.x<.5){
      // Cold stains and a swept, paler edge around each concrete flag.
      vec2 aggregate=texture(grain,uv*vec2(.097,.117)).gb-.5;
      float stain=.53*noise(uv*vec2(1.42,1.98))+.47*noise(uv*5.17);
      float rim=grid(stone+.015*aggregate,vec2(.024));
      c*=1.-.118*rim*(.56+stain)+.102*aggregate.y*tooth;
      c=mix(c,c*vec3(.79,.72,.617),smoothstep(.52,.82,stain+.15*rim)*.47);
      c+=vec3(.035,.037,.047)*smoothstep(.73,.905,1.-stain);
    }
    c+=.034*(1.-smoothstep(.009,.028,fract(stone.y)));
    float chips=noise(uv*37.);
    float mud=noise(uv*2.93)+.34*chips;
    c*=1.-.089*grid(stone+vec2(chips*.019),vec2(.035))*smoothstep(.35,.83,mud);
    c+=vec3(.044,.026,.011)*(.5-tile);
    c*=1.-.065*smoothstep(.87,1.03,mud);
 }
 if(mat==14||mat==15){
    float grit=noise(uv*159.)*.46+.26*noise(uv*84.)+.28*noise(uv*30.);
    float falloff=1.-smoothstep(4.,20.,dist);
    c+=(grit-.5)*.222*max(tooth,.41*falloff);
    if(room.x<.5&&dist<29.&&n.y>.89){
      vec2 granules=texture(grain,uv*.14).gb-.5;
      float glint=smoothstep(.21,.43,granules.y+.226*granules.x);
      c+=vec3(.087,.091,.094)*glint*tooth;
      // Most normals stay flat to retain stable shadow bias on long roads.
      vec2 dent=(.044*granules+.018*(texture(grain,uv*.026).gb-.5))*(1.-smoothstep(.009,.057,footprint));
      n=normalize(n+vec3(dent.x,0.,dent.y));
    }
    float tar=noise(uv*vec2(3.,.83))*.63+.37*noise(uv*13.);
    if(mat==14){
       c*=.816+.336*tar;
       // Damp fine-grained asphalt darkens beside patches of washed
       // aggregate. Blend by footprint to avoid crawling in motion.
       vec2 fleck=texture(grain,uv*.383).gb;
       float polished=smoothstep(.42,.71,tar+.15*(fleck.x-.5));
       c+=vec3(.028,.031,.036)*(2.*polished-1.)*falloff;
       c+=.117*(fleck.y-.5)*tooth;
    }
    float chip=1.-smoothstep(.01,.053,abs(noise(uv*1.03+tar*.2)-.41));
    c*=1.-.19*chip*falloff*smoothstep(.49,.66,dirt+.48);
 }
 if(mat==4||mat==12)c*=.87+.26*noise(uv*vec2(24.,1.7));
 if(mat==13){
   vec2 meadow=vec2(.82*uv.x+.57*uv.y,.82*uv.y-.57*uv.x);
   vec4 hollow=texture(grain,meadow*.039/256.);
   vec4 clover=texture(grain,(meadow*.319+hollow.rb)/256.);
   float hay=smoothstep(.541,.838,.55*hollow.b+.45*clover.g);
   float damp=.43*hollow.g+.57*clover.r;
   c*=mix(vec3(.843,.944,1.036),vec3(1.082,.974,.882),hay);
   c*=.806+.362*damp+.156*dirt;
   if(elevation<.055&&n.y>.94){
     // Alternating passes across the green. Gently curved tracks at the
     // road edge, and irregular pockets that retain the rain.
     float run=meadow.x+sin(meadow.y*.024)*1.41+.211*hollow.g;
     float mow=sin(run*1.89);
     c*=1.+.048*mow*(1.-smoothstep(.20,1.48,footprint));
     c*=1.-.159*wet*(.68+.65*clover.r);
     float depth=1.-smoothstep(9.,38.,dist);
     if(depth>.0){
       vec2 drift=texture(grain,meadow*.0056).ga-.5;
       // Interpolate a short local offset to preserve the 4 mm blade
       // spacing at the northern end of the map.
       vec2 origin=16.*floor(eye.xz*.0625);
       mat2 basis=mat2(.82,-.57,.57,.82);
       vec2 swath=basis*unitRay.xy*.456+drift*.18;
       vec2 fine=swath+fract(basis*origin*.456);
       vec4 blade=texture(turf,fine,.18);
       vec4 tuft=texture(grain,(meadow*.456+drift*.18)*.066);
       float dry=smoothstep(.39,.834,blade.g);
       vec3 small=mix(c,vec3(.84,.698,.411),dry*.726);
       c=mix(c,small*(.305+1.31*blade.r+.19*tuft.b),depth);
       vec2 tilt=(blade.ba-vec2(.469,.564))*.671+(tuft.rg-.5)*.184;
       n=normalize(n+vec3(tilt.x,0.,tilt.y)*depth);
       float litter=smoothstep(.759,.928,tuft.a)*smoothstep(.61,.75,clover.b)*smoothstep(.356,.71,tuft.g);
       c=mix(c,vec3(.671,.401,.157)*(.81+.29*blade.r),.734*depth*litter);
     }
   }
 }
 if(mat==11){
    if(dist<5.&&pos.y>1.6&&
      (dist<2.8||hash(floor(gl_FragCoord.xy))>smoothstep(2.8,5.,dist)))discard;
    if(label>.5){
      vec3 leaf=foliage(local,span,unitRay);
      c*=.49+.38*leaf.x+.55*leaf.y+.22*leaf.z;
      c+=vec3(.08,.038,.01)*leaf.y;
      n=normalize(.39*n+vec3(leaf.y-.5,.67+leaf.z*.35,leaf.x-.5));
    }else{
      float edge=noise(uv*9.);
      if(dirt*.6+edge<.18) discard;
      c*=.69+.64*edge+.26*dirt;
    }
 }
 if(mat==14||mat==15){
    float track=0.,gutter=0.;
    if(mat==14&&unitRay.z>2.){
      // Measured perpendicular to the local road direction. A broken
      // strip on either side of each lane is polished by passing tyres.
      float width=unitRay.z;
      float off=abs(unitRay.x),edge=max(.0,width*.5-off);
      float t=noise(vec2(off*1.32,unitRay.y*.093));
      float lane=width>12.?width*.125:width*.25;
      float gap=abs(abs(mod(off,2.*lane)-lane)-.742)+.21*(t-.5);
      track=(1.-smoothstep(.048,.366,gap))*(.36+.58*t);
      gutter=1.-smoothstep(.016,.453,edge+.13*dirt);
      float joint=abs(edge-.092-.08*dirt);
      c*=1.-.122*track-.29*gutter-.134*(1.-smoothstep(.012,.036,joint));
      float repair=noise(uv*.818+vec2(.067*t,.111*dirt));
      float seam=1.-smoothstep(.007,.022,abs(repair-.31));
      c*=1.-.23*seam*smoothstep(.43,.827,t)*(1.-smoothstep(10.,27.,dist));
      c+=.151*(noise(uv*47.)-.5)*gutter;
    }
    float catchment=noise(uv*vec2(.628,1.113))*.643+.257*noise(uv*3.46)+.1*noise(uv*11.);
    float pool=smoothstep(.528,.679,catchment+.21*gutter-.16*track);
    reflectivity=(mat==14?.052:.016)+wet*((mat==14?.283:.184)+(mat==14?.638:.431)*pool+.153*gutter);
    reflectivity*=mix(.34,1.,pow(max(.0,1.-abs(dot(n,d))),1.35))*(1.-.47*track);
    reflectivity=min(.892,reflectivity);
    if(room.x<.5&&n.y>.83){
       float f=pow(max(.0,1.-abs(dot(n,d))),3.);
       reflectedLight+=vec3(.72,.87,1.)*f*daylight*(.084+.066*wet)*(.84+.31*dirt);
    }
    c*=1.-reflectivity*.452-.093*wet;c+=.044*dirt;
    if(wet>.23&&dist<28.&&pool>.057){
      vec2 cell=floor(uv*2.8);float t=fract(env.w*2.7+hash(cell));
      vec2 centre=.5+.37*(vec2(hash(cell+1.),hash(cell-1.))-.5);
      float radius=length(fract(uv*2.8)-centre);
      float ring=(1.-smoothstep(.004,.031,abs(radius-t*.341)))*(1.-t);
      c+=ring*wet*pool*.197;
    }
 }
 if((mat==14||mat==15)&&n.y>.9&&dist<22.&&room.x<.01){
    // Scattered autumn litter. Each leaf is pinned to a cell in
    // the paving, with local orientation, curved tip and central vein.
    vec2 tile=uv*3.47;
    vec2 id=floor(tile);
    float rng=hash(id);
    float band=noise(uv*.76)*.7+.3*noise(uv*3.27);
    if(band+.39*rng>(mat==15?.919:1.028)){
      float angle=rng*43.;
      vec2 p=fract(tile)-.5+.19*(vec2(fract(29.*rng),fract(139.*rng))-.5);
      p=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*p;
      p/=vec2(.161,.25)*(.73+.4*fract(37.*rng));
      p.x+=.21*p.y*p.y;
      float spade=abs(p.x)+.72*abs(p.y)+.21*p.y*p.y+.088*cos(13.*p.y);
      float alpha=(1.-smoothstep(.94,1.08,spade))*(1.-smoothstep(12.,22.,dist));
      vec3 leaf=mix(vec3(.51,.18,.067),vec3(.988,.685,.194),fract(124.*rng));
      leaf*=.77+.12*sign(p.x)+.29*(1.-smoothstep(.018,.112,abs(p.x)));
      c=mix(c,leaf,alpha);reflectivity*=1.-alpha;
    }
 }
 if(mat==16){
    float wave=noise(uv*vec2(2.,14.)+env.w*.9);
    if(pos.y>.06){
      // The two sprays at Jephson. Falling droplets catch light from above.
      float spray=noise(vec2(pos.x+pos.z,pos.y+env.w*3.5)*vec2(56.,31.));
      if(spray<.49)discard;
      c*=.86+.21*spray;n=vec3(0.,1.,0.);
    }else{
      float edge=pow(max(0.,1.-abs(d.y)),3.);
      c=mix(vec3(.077,.197,.198),vec3(.215,.345,.367),.36*wave+.63*edge);
      reflectivity=.98;
    }
 }
 if(mat==21){
   vec3 reflected=reflect(d,n);
   vec3 store=displayCase(local*span,span,seed);
   vec3 front=streetGlass(reflected,n);
   c=mix(store,front,.161+.54*pow(max(.0,1.-abs(dot(n,d))),3.));
   reflectedLight+=.114*front*daylight*(1.-room.x);
   glow=.4+night*.405;
 }
 if(mat==22||mat==23){
   vec3 ray=reflect(d,n);
   // Windscreen glass is curved. Blend out sharp edges of the simulated
   // street at the horizon and put a clean, tighter clear coat over paint.
   vec3 refl=streetGlass(ray,n);
   if(room.x<.01){
     vec3 outdoors=ray.y<.0?horizon():sky(ray);
     refl=mix(refl,vec3(.119,.141,.168)+.18*outdoors,.47);
     refl=mix(refl,outdoors,smoothstep(-.024,.56,ray.y)*.89);
   }
   float f=pow(max(.0,1.-abs(dot(n,d))),3.);
   float skyEdge=smoothstep(-.036,.391,ray.y);
   if(mat==23){
     bool side=span.y>.5;
     vec3 behind=cabin(vec3(local,span.x),unitRay,side);
     c=mix(behind*.654,refl,.227+.44*f+.092*skyEdge);
     c=c*vec3(.995,1.,.912)+vec3(.023,.047,.054);
     if(!side&&span.x>0.){
       float row=local.y*24.;
       float line=(1.-smoothstep(.032,.073,abs(fract(row)-.5)))*(1.-smoothstep(.22,.6,fwidth(row)));
       c=mix(c,vec3(.32,.166,.08),line*.46);
     }
     if(dist<5.&&wet>.29){
       vec2 p=vec2(side?span.x:local.x,local.y);
       c+=.36*wet*beads(p)*(1.-smoothstep(2.4,5.,dist));
     }
     reflectedLight+=refl*(.12+.17*f)*(1.-room.x)*(.32+.68*daylight);
     glow=.19;
   }else{
     float high=clamp(1.-abs(ray.y-.23),0.,1.);
     float belt=smoothstep(.33,.66,high)*smoothstep(.05,.41,unitRay.y);
     c*=.823+.14*skyEdge+.139*high;
     c=mix(c,refl,.111+.351*f+.061*wet*high);
     if(dist<11.){
       // The seam between the kerb and the taller buildings in
       // a coat of clear lacquer. Fine rain dots the roof first.
       vec2 plane=unitRay.xz+vec2(.638,.861)*unitRay.y;
       float speck=texture(grain,plane*.439).a;
       float droplet=smoothstep(.732,.998,speck)*wet;
       float mask=1.-smoothstep(4.,11.,dist);
       c+=mask*(.083*(speck-.5)+.288*droplet)*(.63+.37*n.y);
       c+=vec3(.073,.078,.089)*smoothstep(.817,.979,high)*belt*daylight*mask;
     }
     c+=vec3(.069,.087,.121)*skyEdge*daylight;
     c+=vec3(.086,.094,.109)*(1.-smoothstep(.0,.08,abs(ray.y-.48)))*daylight;
     reflectedLight+=refl*(.074+.142*f)*(1.-room.x)*(.19+.81*daylight);
     glow=.093;
   }
   c+=vec3(1.,.88,.67)*pow(max(0.,dot(ray,sun.xyz)),194.)*daylight*(1.-room.x);
 }
 if(mat==5||mat==9||mat==17||(mat>=26&&mat<=28)){
   vec3 reflected=reflect(d,n);
   // Glazing has two light paths. The interior still takes the light
   // of this facade, but a reflected sky should stay bright in shade.
   vec3 cloud=reflected.y<.0?horizon():sky(reflected);
   float mirror=pow(max(.0,1.-abs(dot(n,d))),3.);
   float upper=smoothstep(-.08,.46,reflected.y);
   c=mix(c*.65,cloud,(.128+.29*mirror)*upper);
   if(mat!=17&&room.x<.5){
     vec3 horizonBand=mix(vec3(.031,.06,.092),vec3(.215,.297,.34),daylight);
     float backing=smoothstep(.018,.41,reflected.y+.075*(seed-.5));
     vec3 reflection=mix(horizonBand,cloud,backing);
     if(mat==5&&abs(n.y)<.28){
       // Make pairs of panes catch different strips of light. The
       // glass above a door sees the sky sooner than the threshold.
       float tilt=(seed-.5)*.076;
       float height=smoothstep(.0,4.8,elevation);
       float skyward=smoothstep(.0,.41,reflected.y+.16*height+tilt);
       float trace=texture(grain,vec2(dot(pos.xz,n.zx),pos.y)*vec2(.0009,.011)).g;
       vec3 skyline=horizonBand*vec3(.73,.766,.811);
       skyline*=.34+height*.73+.48*trace;
       reflection=mix(skyline,cloud,skyward);
       reflection*=.857+.178*seed;
       c*=.745;
     }
     reflectedLight+=reflection*(.272+.291*mirror+.206*upper)*(.52+.48*daylight);
   }
   float clear=0.;
   if(mat>=26){
     if(room.x<.5&&abs(unitRay.z)>.05&&dist<43.&&textureSize(foyerViews,0).x>1){
       float visible=(1.-smoothstep(18.,43.,dist))*(1.-mirror);
       reflectedLight*=1.-visible*(.116+.32*upper);
       reflectedLight+=foyer()*visible*(.74-.094*daylight);
       c*=1.-.893*visible;
     }
   }else if(room.x<.5&&mat!=17&&abs(unitRay.z)>.05&&dist<43.&&weather.w>.5){
     clear=(1.-smoothstep(21.,43.,dist))*(1.-mirror);
     vec3 lab=workroom(night,dist);
     c=mix(c,lab,.823*clear);
     reflectedLight+=lab*(.099+.409*night)*clear;
   }
   if(mat!=9&&mat<26&&seed<.38){
     float warmth=fract(seed*39.);
     c=mix(c,mix(vec3(.98,.65,.39),vec3(.99,.9,.72),warmth),(.12+night*.76)*(1.-clear));
     glow=night*(.42+.48*fract(seed*61.))*(1.-.86*clear);
   }
   if(mat==17){
     vec2 window=abs(local)*span;
     vec2 width=max(fwidth(local*span),vec2(.0001));
     // Filter both glazing bars and outer frames against their projected
     // footprint. A half-pixel bar can move without popping in and out.
     vec2 pane=clamp((span*.5-window-.055)/width+.5,0.,1.);
     vec2 crossbar=clamp((.021-window)/width+.5,0.,1.)-clamp((-.021-window)/width+.5,0.,1.);
     if(label>.5){
       // Explicit pane counts only on measured sashes. Cell boundaries
       // follow the original window UVs so the interior ray stays intact.
       vec2 count=vec2(floor(label*.1),mod(label,10.));
       // At 66 and 68 the upper and lower lights have different grids.
       if(count.y==3.)count.y=local.y>0.?2.:4.;
       if(count.y==1.)count=vec2(local.y>0.?3.:1.,2.);
       vec2 cell=span/count;
       vec2 offset=abs(fract((local+.5)*count+.5)-.5)*cell;
       vec2 radius=vec2(.0135);
       if(window.y<.25*cell.y)radius.y=.032;
       crossbar=clamp((radius-offset)/width+.5,0.,1.)-clamp((-radius-offset)/width+.5,0.,1.);
     }
     float open=pane.x*pane.y*(1.-crossbar.x)*(1.-crossbar.y);
     vec3 silhouette=upstairs(local*span,span,step(seed,.38)*night);
     float close=1.-smoothstep(23.,78.,dist);
     c=mix(c,silhouette,.891*close);
     float fresnel=pow(max(0.,1.-abs(dot(d,n))),3.);
     vec3 opposite=streetGlass(reflected,n);
     c=mix(c,opposite,.122+.22*fresnel);
     if(room.x<.5){
       float tilt=seed*.12-.06;
       vec3 paneSky=mix(opposite,cloud,.136+.59*smoothstep(.063,.538,reflected.y+tilt));
       reflectedLight+=open*paneSky*daylight*(.23+.351*fresnel)*(.885+.214*seed);
     }
     c*=.785+.215*smoothstep(.018,.103,min(span.x*.5-window.x,span.y*.5-window.y));
     c=mix(vec3(.912,.882,.827),c,open);
     glow*=open;
   }
 }
 if(mat==8)glow=max(room.x,smoothstep(.125,.563,night));
 if(mat==7)glow=1.;
 float skyLight=clamp(.51+.49*n.y,0.,1.);
 float sunlit=exposure(n);
 float sunFace=max(0.,dot(n,sun.xyz));
 float light=sunlit*sunFace*(1.-weather.y*.991);
 if(mat==11)light=.18+.57*light+.22*abs(dot(n,sun.xyz));

 vec3 bounced=vec3(.558,.504,.431);
 vec3 skyFill=mix(vec3(.538,.614,.757),vec3(.566,.631,.714),wet);
 vec3 ambient=mix(vec3(.239,.29,.375),mix(bounced,skyFill,skyLight),daylight);
 ambient*=.796+.294*skyLight+.104*wet;
 // Reflected light from a warm wall opposite the sun, softer than
 // the direct light that hits the other side of the street.
 vec3 returnRay=vec3(-sun.x,.28,-sun.z);
 ambient+=daylight*(.226-.18*wet)*vec3(.94,.77,.592)*max(0.,dot(n,returnRay));
 ambient+=vec3(.166,.118,.081)*daylight*max(0.,.46-n.y)*(.72+.28*sunFace);
 ambient+=vec3(.096,.123,.19)*dusk;
 vec3 direct=mix(vec3(1.063,.883,.629),vec3(1.12,.435,.154),dusk)*daylight;
 float inside=room.x;
 ambient=mix(ambient,vec3(.435,.421,.427)*(.895+.197*n.y),inside);
 light*=1.-inside;
 vec3 rgb=c*(ambient+direct*light);
 vec3 reflectedEye=reflect(d,n);
 float highlight=max(0.,dot(reflectedEye,sun.xyz));
 if(mat==6||mat==14||mat==16||mat==22){
   float shine=mat==14?.094+.65*wet:1.;
   rgb+=vec3(.51,.373,.183)*light*pow(highlight,28.)*shine;
   rgb+=vec3(.92,.72,.51)*sunlit*daylight*pow(highlight,116.)*(.45+.55*wet)*shine;
 }
 if(mat==6){
   // Brushed metal picks up a pale, wide streak at the skyline.
   float slope=abs(reflectedEye.y-.23);
   float band=1.-smoothstep(.0,.446,slope);
   float edge=pow(1.-clamp(-dot(n,d),0.,1.),3.);
   rgb+=vec3(.11,.141,.169)*(band+.96*edge)*(.21+.79*daylight);
 }
 if(mat==24){
   // A soft off-axis fill keeps eyes, nose and skin tone readable in
   // shade. Warm transmission is strongest on the ears and jaw edge.
   vec3 key=normalize(-d+.514*up.xyz-.66*rt.xyz);
   float wrap=clamp(.29+.71*dot(n,key),0.,1.);
   float fill=.84+.16*max(0.,n.y);
   float rim=pow(max(.0,1.-abs(dot(n,d))),2.14);
   float energy=mix(.53,.886,max(daylight,inside))*(1.-.81*light);
   rgb*=1.-.168*light;
   rgb+=c*vec3(.391,.316,.238)*wrap*fill*energy;
   rgb+=vec3(.067,.045,.023)*pow(wrap,8.)*energy;
   rgb+=vec3(.183,.072,.031)*rim*energy;
 }
 if(mat==10||mat==25)rgb+=vec3(.117,.081,.048)*sunlit*daylight*pow(max(0.,dot(d,sun.xyz)),4.)*pow(max(.0,1.-abs(dot(n,d))),1.31);


 if(night>.02||inside>0.){
    vec3 pools=vec3(0.);
    for(int i=0;i<16;i++){
      if(float(i)>=room.w)break;
      vec3 b=bulbs[i].xyz-pos;
      float sq=dot(b,b);
      if(sq>729.||bulbs[i].w==0.)continue;
      float localFade=1.-smoothstep(361.,729.,sq);
      vec3 tint=mix(vec3(1.,.606,.257),vec3(.984,.813,.619),inside);
      // Negative W opts a fixture into a club colour wash. The magnitude
      // remains its luminous power. No rapid change in exposure or strobe.
      if(bulbs[i].w<0.)tint=mix(vec3(.041,.312,1.42),vec3(1.27,.037,.614),.5+.5*sin(env.w*.65+float(i)*1.74));
      vec3 ldir=b*inversesqrt(max(.0001,sq));
      float fall=localFade*abs(bulbs[i].w)/(1.+sq*(i>=12?.376:mix(.076,.165,inside)));
      float shade=mix(.421+.579*smoothstep(.0,.8,ldir.y),1.,inside);
      pools+=tint*fall*shade*max(0.,dot(ldir,n));
      if(mat==22||mat==23||mat==6||mat==14||mat==15){
        float spec=pow(max(0.,dot(ldir,reflectedEye)),mat==14||mat==15?27.:96.);
        rgb+=tint*fall*spec*(mat==14||mat==15?wet:.69)*max(night,inside);
      }

    }
    rgb+=c*pools*mix(night*1.448,.81,inside);
    if(mat==14||mat==15)rgb+=pools*night*(.047+.164*wet)*(1.-inside);
    if(mat==18&&night>.08)rgb+=c*night*.123;
    if(spillOrigin.w>0.&&night>.02){
      // Clamp height within this page of the volume. The last layer
      // and the horizontal perimeter fade to black.
      float base=10.*floor(spillOrigin.z*.1);
      float y=clamp(pos.y*spillOrigin.w+spillOrigin.z,base+.5,base+9.5);
      vec3 point=vec3(pos.xz-spillOrigin.xy,y);
      vec3 dim=vec3(textureSize(spill,0));
      vec4 irradiance=texture(spill,point/dim);
      float diffuse=.761+.239*abs(n.y);
      float sheen=(mat==14||mat==15)?.041+wet*.133:.0;
      // The two campus stacks are 460 m apart. Fade out before
      // handing off to an adjacent stack on the walk past the Library.
      float edge=1.-smoothstep(154.,221.,length(eye.xz-spillOrigin.xy-dim.xy*.5));
      rgb+=2.*edge*irradiance.rgb*(c*diffuse+sheen*irradiance.a)*smoothstep(.05,.94,night);
    }

 }
 if(beam.w>0.){
   vec2 delta=pos.xz-beam.xy;float range=length(delta);
   float spread=dot(delta/max(.001,range),vec2(sin(beam.z),-cos(beam.z)));
   // Dip the beam below road signs. Roll off the brightest direct light
   // in proportion across RGB so a blue keep-left arrow stays blue.
   vec3 light=c*vec3(1.,.93,.71)*smoothstep(beam.w,beam.w+.94,range)*smoothstep(.84,.975,spread)*3./(1.+.009*range*range)*(1.-smoothstep(.89,2.81,pos.y));
   rgb+=light/(1.+1.24*max(light.r,max(light.g,light.b)));
 }
 rgb=mix(rgb,c*1.36,glow)+reflectedLight;
 if(room.x<.5){
    if(mat==14||mat==15||mat==2){
      // A wide lobe on rough aggregate gathers a little light in
      // the reflection direction long before the sun catches it.
      float grazing=1.-clamp(-dot(n,d),0.,1.);
      float facing=max(0.,dot(reflectedEye.xz,sun.xz));
      float broad=grazing*grazing*(.52+.79*facing);
      float silicate=mat==15?.133:mat==14?.096:.048;
      float reflectance=silicate*(.56+.61*daylight)*(.71+.386*dirt);
      rgb+=broad*reflectance*mix(vec3(.531,.736,.984),vec3(1.,.681,.364),dusk*facing);
    }
 }
 rgb*=mix(.754,1.,smoothstep(.0,1.34,pos.y));
 if(mat!=7 && mat!=8 && mat!=10 && mat!=24 && mat!=25 && mat!=23 && mat!=22){
   float detail=1.-smoothstep(3.,19.,dist);
   rgb+=(noise(uv*124.)-.5)*.027*detail+dirt*.024*(.5+.5*detail);
 }
 // Roll off material highlights without crushing lit signs and bulbs.
 if(mat!=7&&mat!=8){
   vec3 peak=max(rgb-.738,vec3(0.));
   rgb=min(rgb,vec3(.738))+peak/(1.+3.46*peak);
 }
 if(tileInfo.w>.5&&elevation<.49&&mat!=16&&mat!=11&&mat!=7&&mat!=8&&room.z<.5){
    vec2 delta=(pos.xz-tileInfo.xy)*tileInfo.z;
    float extent=max(abs(delta.x),abs(delta.y));
    float amount=texture(floorMap,delta+.5).r*(1.-smoothstep(.33,.486,extent));
    float receiver=smoothstep(.12,.93,n.y)*(1.-smoothstep(.155,.381,elevation));
    float base=1.-smoothstep(.0,.49,elevation);
    float shadow=amount*max(receiver,.558*base);
    rgb*=1.-shadow*vec3(.976,.952,.907);
    reflectivity*=1.-.92*shadow;
 }
 // Integrate a low layer of mist along the ray. The limit for a level
 // eye line is the density at the eye. Clamp below the waterline, since
 // the reflection pass draws the same atmosphere from a mirrored eye.
 float range=dist*weather.x;
 float tau=pow(range,1.53)*(.74+.46*wet);
 vec3 air=haze(d);
 float sunward=pow(max(0.,dot(d,sun.xyz)),7.);
 if(room.x<.5){
   float base=max(.0,eye.y);
   float dz=(max(.0,elevation)-base)*.227;
   float depth=exp(-base*.227);
   if(abs(dz)>.008)depth*=(1.-exp(-dz))/dz;
   float morning=smoothstep(.0,.7,sun.x);
   float damp=.069+.23*wet+.36*dusk+.38*morning*dusk;
   // A soft pale band just above the river, stronger before lectures.
   tau+=depth*damp*min(range,.79);
   vec3 layer=mix(vec3(.127,.166,.248),vec3(.61,.699,.788),daylight);
   layer+=vec3(.299,.147,.044)*dusk*(.69+.31*sunward);
   float low=1.-smoothstep(1.,8.,elevation);
   air=mix(air,layer,.38*low*(1.-smoothstep(.28,.72,dist/eye.w)));
 }
 float visibility=room.x<.5?transmission(tau,dist):exp(-tau);
 if(room.x<.5)air=veil(air,dist);
 if(mat==13)visibility*=1.-smoothstep(290.,605.,dist)*.334;
 if((mat==14||mat==15||mat==16)&&dist>eye.w*.76)
    rgb=mix(rgb,vec3(.267,.271,.172)*(.28+.72*daylight),smoothstep(.76,1.,dist/eye.w));
 rgb=mix(air,rgb,visibility);
 frag=vec4(rgb,reflectivity);
}
`;
// Half-resolution horizon sampling. Reconstruct the visible tangent
// plane from the less discontinuous side of each depth derivative.
// RGB holds soft light bleeding through the lens, alpha the lost light.
const contact=common+`
uniform highp sampler2D distanceMap;
in vec2 uv;
vec3 unproject(vec2 p){
 float z=depthMetres(texture(distanceMap,p).r);
 return vec3((p*2.-1.)/vec2(rt.w,up.w),1.)*z;
}
float occlusion(vec2 p){
 vec3 c=unproject(p);
 if(c.z>71.)return 0.;
 vec2 pixel=1./screen.xy;
 vec3 dx=unproject(p+vec2(pixel.x,0.))-c;
 vec3 rx=c-unproject(p-vec2(pixel.x,0.));
 vec3 dy=unproject(p+vec2(0.,pixel.y))-c;
 vec3 ry=c-unproject(p-vec2(0.,pixel.y));
 vec3 n=normalize(cross(abs(dy.z)<abs(ry.z)?dy:ry,abs(dx.z)<abs(rx.z)?dx:rx));
 float radius=clamp(screen.y*up.w*1.24/c.z,7.,114.);
 float spin=6.2831853*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float sum=0.;
 for(int i=0;i<12;i++){
   float t=(float(i)+.13)/11.6;
   float theta=spin+float(i)*2.399963;
   vec2 probe=vec2(cos(theta),sin(theta))*floor(1.5+radius*t*t*t)*pixel;
   vec3 v=unproject(p+probe)-c;
   float d=dot(v,v);
   float cosine=dot(n,v)*inversesqrt(d+.000016);
   sum+=max(0.,cosine-.059)*max(0.,1.-.11*d)/(1.+1.8*d);
 }
 return min(.54,sum*.21)*(1.-smoothstep(27.,71.,c.z));
}
// Integrate scattering along a visible sight line in the same reduced
// buffer as the contact shadows. Stop at opaque surfaces on both paths.
vec3 airLight(vec2 p){
 if(room.x>.01)return vec3(0.);
 vec3 local=unproject(p);
 float dist=length(local);
 vec3 ray=(rt.xyz*local.x+up.xyz*local.y+fw.xyz*local.z)/dist;
 vec3 fog=vec3(0.);
 if(env.x<.93){
   for(int i=0;i<12;i++){
     if(float(i)>=room.w)break;
     if(abs(bulbs[i].y-5.61)>.02||bulbs[i].w==0.)continue;
     vec3 delta=bulbs[i].xyz-eye.xyz;
     float t=dot(delta,ray);
     if(t<0.||t>dist+.36)continue;
     vec3 diff=delta-t*ray;
     float r2=dot(diff,diff);
     float power=.344/(1.+r2*1.97)+1.81/(1.+80.*r2);
     // A warm cone below the lamp. Reject pieces that would be on the
     // far side of the first opaque surface.
     float drop=clamp(delta.y-t*ray.y,0.,5.);
     float width=.41+.58*drop;
     float cone=1.-smoothstep(.0,width*width,dot(diff.xz,diff.xz));
     power+=.179*cone*drop/(1.+drop*drop)*(1.-smoothstep(3.8,5.,drop));
     power*=1.-smoothstep(11.,43.,t);
     fog+=vec3(1.,.658,.275)*power*(1.-env.x)*(.62+.72*env.z);
   }
 }
 float sunward=dot(ray,sun.xyz);
 if(sunward>.44&&weather.z>.5&&env.z<.78&&dist>2.){
   vec3 stepRay=vec3(dot(ray,sx.xyz),dot(ray,sy.xyz),-.42*sunward);
   float reach=min(43.,dist);
   vec3 delta=stepRay*(.5*reach/sx.w);
   vec3 origin=vec3(.5)+vec3(sun.w,sy.w,0.)*(.5/sx.w);
   float offset=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float sum=0.;
   for(int i=0;i<11;i++){
     float u=(float(i)+offset)/11.;
     float h=max(.0,eye.y+ray.y*reach*u);
     float mist=1./(1.+h*.26);
     sum+=texture(depthMap,origin+delta*u)*(.68+.84*mist);
   }
   float shafts=smoothstep(.44,1.,sunward)*sum*reach/473.;
   // At low sun angles light travels further through the shallow layer.
   // Only add scattered light. No dependent depth blur across an edge.
   float low=(1.-smoothstep(.14,.52,sun.y))*smoothstep(.05,.57,env.x);
   vec3 hue=mix(vec3(.92,.778,.56),vec3(1.,.553,.24),low);
   fog+=hue*shafts*(.79+.97*low)*env.x*(1.-smoothstep(.0,.78,env.z));
 }
 return fog;
}
void main(){
 vec2 p=(floor(uv*screen.xy)+.5)/screen.xy;
 float a=occlusion(p);
 vec3 glow=vec3(0.);
 for(int i=0;i<9;i++){
    vec2 st=uv+vec2(float(i%3)-1.,float(i/3)-1.)*2.68/screen.xy;
    vec3 c=texture(scene,st).rgb;
    glow+=c*smoothstep(.64,.945,max(c.r,max(c.g,c.b)));
 }
 frag=vec4(glow/9.+airLight(p),a);
}
`;
const post=common+`
uniform highp sampler2D distanceMap,reflection,effects;
in vec2 uv;
float zAt(vec2 p){return depthMetres(texture(distanceMap,p).r);}
uniform vec4 pane[6];
// Invert the cosine stroke for the last time a blade touched a point.
// Sweep fractions run from left-parked to vertical and back. Unswept
// corners retain their older drops even at the tip of the return pass.
float sinceBlade(vec2 p,float phase,vec4 blade){
 p.x=blade.x-p.x;
 float radius=length(p);
 if(radius<.171||radius>blade.y||p.y<=0.)return 1.;
 float progress=(atan(p.y,p.x)-blade.z)/blade.w;
 if(progress<0.||progress>1.)return 1.;
 float crossed=acos(clamp(1.-2.*progress,-1.,1.))*.15915494;
 return min(fract(phase+crossed),fract(phase-crossed));
}
vec3 bead(vec3 c,vec2 point,float scale,float age,float footprint){
 // Each candidate occupies a different spot within a physical patch.
 // Offset centres, aspect ratios and lifetimes are independent.
 vec2 cell=point*scale;
 vec2 id=floor(cell);
 float life=env.w*(.268+.257*hash(id-35.))+hash(id+118.);
 float clock=fract(life);
 id+=floor(life)*vec2(.718,-.316);
 float seed=hash(id+41.);
 float amount=smoothstep(.07,.91,env.z);
 if(seed>.145+.56*amount)return c;
 float wait=hash(id+12.21)*.415;
 float wet=smoothstep(wait+.018,wait+.098,age);
 if(wet<.001)return c;
 vec2 centre=.226+.548*vec2(hash(id),hash(id+7.));
 float size=hash(id+51.62);
 float glide=smoothstep(.35,.99,clock);
 vec2 d=fract(cell)-centre;
 d.y+=(glide-.5)*.117;
 d.x+=d.y*(centre.x-.5)*.43;
 d.y*=.655+.43*centre.y;
 float radius=(.055+.111*size*size)*(.684+.316*wet);
 float aa=clamp(footprint*scale*.52,.01,.14);
 float r=length(d);
 if(r>radius+aa)return c;
 float alpha=(1.-smoothstep(radius-aa,radius+aa,r))*wet;
 alpha*=smoothstep(.015,.09,env.z)*smoothstep(.0,.19,min(clock,1.-clock));
 vec2 lens=d/radius;
 float rim=smoothstep(.43,1.,r/radius);
 float gleam=max(.0,1.-length(lens-vec2(-.215,.511))*1.46);
 vec2 shift=lens*vec2(.007,.011);
 vec3 behind=textureLod(scene,uv-shift,0.).rgb;
 float dark=1.-smoothstep(.03,.6,length(lens));
 float shine=mix(.525,.857,env.x)*gleam*gleam+.136*max(.0,-lens.y);
 vec3 col=behind*(.917-.404*rim-.315*dark)+vec3(.72,.83,.94)*shine;
 return mix(c,col,.79*alpha);
}
vec3 onGlass(vec3 c,float z){
 vec3 ray=fw.xyz+rt.xyz*((uv.x*2.-1.)/rt.w)+up.xyz*((uv.y*2.-1.)/up.w);
 float facing=-dot(pane[2].xyz,ray);
 if(facing<.044||pane[2].w<.02)return c;
 float t=pane[2].w/facing;
 if(t>=z-.004)return c;
 vec2 p=vec2(pane[0].w,pane[1].w)+t*vec2(dot(ray,pane[0].xyz),dot(ray,pane[1].xyz));
 vec4 shape=pane[3];
 float width=mix(shape.x,shape.y,p.y/shape.z);
 if(p.y<0.||p.y>shape.z||abs(p.x)>width)return c;
 float age=1.;
 if(shape.w>=0.){
   vec2 w=(p-vec2(0.,.014))/shape.x;
   age=min(sinceBlade(w,shape.w,pane[4]),sinceBlade(w,shape.w,pane[5]));
 }
 float foot=2.*t/(screen.y*up.w*sqrt(facing));
 c=bead(c,p,27.,age,foot);
 if(weather.w>.5)c=bead(c,p+vec2(.812,-1.1),69.,age,foot);
 return c;
}
float beamLine(vec2 p,float layer,float z){
 p*=vec2(103.,6.8)*layer;
 p.x+=p.y*1.1;
 p.y+=hash(vec2(floor(p.x),3.))*6.;
 p.y+=env.w*7.4*layer;
 float salt=hash(floor(p));
 vec2 offset=fract(p)-.5;
 float x=abs(offset.x+(salt-.5)*.85),y=abs(offset.y);
 return step(salt,env.z*.64)*(1.-smoothstep(.012,.064,x))*
  (1.-smoothstep(.01,.11,y))*smoothstep(.4,2.8*layer,z);
}
void main(){
 vec4 src=texture(scene,uv);vec3 c=src.rgb;
 vec2 texel=1./screen.xy;
 float z=zAt(uv);
 if(weather.w>.5){
   vec3 l=texture(scene,uv-vec2(texel.x,0.)).rgb;
   vec3 r=texture(scene,uv+vec2(texel.x,0.)).rgb;
   vec3 t=texture(scene,uv+vec2(0.,texel.y)).rgb;
   vec3 b=texture(scene,uv-vec2(0.,texel.y)).rgb;
   float contrast=length(l-r)+length(t-b);
   vec3 blur=(l+r+t+b)*.25;
   // Recover small changes such as a tile edge. Never sharpen a
   // silhouette or ring the diagonals of a window against the sky.
   float high=smoothstep(.09,.59,contrast);
   vec3 fine=clamp(c-blur,-.043,.043);
   c+=mix(.38*fine,.324*(blur-c),high);
   // Occlusion stays sharp enough for chair legs. Highlights
   // travel further across the lens, particularly after sunset.
   vec4 fx=texture(effects,uv)*.22;
   for(int i=0;i<4;i++){
     vec2 dir=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.);
     fx+=texture(effects,uv+dir*texel*1.43)*.195;
   }
   c*=1.-fx.a*mix(vec3(1.19,1.12,1.046),vec3(1.068),room.x);
   vec3 glow=fx.rgb*.29;
   for(int i=0;i<9;i++){
     float theta=float(i)*2.39996;
     vec2 dir=vec2(cos(theta),sin(theta));
     glow+=texture(effects,uv+texel*dir*(2.8+1.563*float(i))).rgb*.079;
   }
   c+=glow*mix(.27,.034,env.x)*(1.-.47*room.x);
 }
 float water=src.a;
 if(water>.01){
   vec3 dir=fw.xyz+rt.xyz*((uv.x*2.-1.)/rt.w)+up.xyz*((uv.y*2.-1.)/up.w);
   vec2 world=eye.xz+z*dir.xz;
   bool river=water>.96;
   float grazing=1.-clamp(-normalize(dir).y,0.,1.);
   vec2 ripple;float crest=0.;
   if(river){
     // Long low ripples plus two currents crossing at different scales.
     vec2 a=world*vec2(.83,6.8)+vec2(.25,-.73)*env.w;
     vec2 b=world*vec2(5.1,12.6)+vec2(-.48,1.38)*env.w;
     ripple=.56*texture(grain,a/256.).rg+.30*texture(grain,b/256.).gr+.14*texture(grain,b*.023).gb-.5;
     // Fold the two moving ripple trains into a broken crosswind.
     vec2 wave=texture(grain,(world*vec2(.8,9.8)+vec2(0.,env.w*.81))/256.).gb-.5;
     ripple+=wave*.442;
     crest=wave.x*.52+ripple.y*.48;
     ripple*=vec2(.028,.056)*(.78+.52*env.z)*(.86+.14*grazing);
     ripple*=1.-.73*smoothstep(11.,69.,z);
   }else{
     ripple=texture(grain,world*.043).rg-.5;
     ripple*=vec2(.0048,.061)*(.25+.94*(1.-water));
   }
   vec2 mirrorUV=uv+ripple;
   vec3 bounce;
   if(room.y>.5){
     bounce=texture(reflection,mirrorUV).rgb;
     if(weather.w>1.5&&!river){
       vec2 d=vec2(.0023,.013)*(1.08-water);
       bounce=(bounce*2.+texture(reflection,mirrorUV-d).rgb+texture(reflection,mirrorUV+d).rgb)*.25;
     }
   }else{
     vec3 reflected=normalize(dir);reflected.y=-reflected.y;
     bounce=mix(horizon(),vec3(.35,.56,.69)*env.x,smoothstep(.0,.78,reflected.y))*.71;
   }
   float strength=river?.265+.544*grazing*grazing+.18*crest:water*(.794+.141*env.z);
   if(river){
     bounce=mix(bounce,vec3(.077,.234,.254)*env.x,.121+.097*crest);
     bounce+=vec3(.16,.155,.13)*env.x*crest;
     vec3 sunRay=normalize(reflect(normalize(dir),normalize(vec3(ripple.x*4.,1.,ripple.y*2.))));
     float sunGlint=pow(max(0.,dot(sunRay,sun.xyz)),121.);
     bounce+=vec3(1.,.816,.503)*sunGlint*env.x*(1.-env.z);
     bounce+=vec3(.21,.239,.212)*smoothstep(.28,.46,crest)*env.x;
   }
   c=mix(c,bounce*vec3(.95,.986,1.),strength);
   if(!river&&env.z>.12){
      float sparkle=texture(grain,world*vec2(.082,.21)).b;
      c+=vec3(.178,.192,.202)*smoothstep(.61,.976,sparkle)*water*env.z*(1.-smoothstep(6.,19.,z));
   }
 }
 if(env.z>.05){
   vec2 rainUV=vec2(uv.x*screen.x/screen.y,uv.y);
   float rain=(beamLine(rainUV,1.,z)+.58*beamLine(rainUV,1.89,z))*smoothstep(.08,.48,env.z);
   c+=vec3(.71,.82,.94)*rain*(screen.w>.5?.09*smoothstep(1.7,3.4,z):.19);
   if(screen.w>.5)c=onGlass(c,z);
 }
 vec2 off=uv-.5;
 // Grade on luminance. A shorter curve at night holds colour in
 // the pavement and keeps the lit faces clear.
 float day=env.x*(1.-room.x);
 float indoor=room.x;
 float daylight=day*(1.-.37*env.z);
 float artificial=max(1.-day,indoor);
 float y=dot(c,vec3(.2126,.7152,.0722));
 float mid=clamp(y,0.,1.);
 float d=mid*(1.-mid);
 float contrast=mix(.11,.35,daylight);
 float print=d*(2.*mid-1.);
 float exposure=.083+.011*daylight+.009*indoor;
 float shadow=.193*(1.-smoothstep(.04,.39,y))*artificial;
 float lift=1.+exposure+shadow;
 float chroma=1.002+.012*daylight;
 c=y+(c-y)*chroma;
 c=c*lift+contrast*print;
 // Shoulder above the middle grey. A single multiplier preserves
 // coloured shop signs where the red channel reaches white first.
 float hot=max(max(c.r,c.b),c.g);
 float excess=max(hot-.806,0.);
 c*=1.-.172*excess/(.281+excess);
 c+=vec3(-.004,.004,.008)*(1.-smoothstep(.095,.48,y));
 c*=vec3(1.014,1.006,.991)*(1.-.342*dot(off,off));
 c+=vec3(.008,.011,.018);
 c+=(hash(floor(gl_FragCoord.xy))-.5)*.005;
 frag=vec4(c,1.);
}
`;
// A union of rounded rectangle distance fields. Max blending combines
// overlapping feet, tyres and wall segments without black seams.
const floorVertex=head+`
layout(location=0) in vec4 frame;
layout(location=1) in vec4 shape;
out vec2 delta;
flat out vec4 box;
void main(){
 vec2 corner=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;
 // Wheel shadows already have their own small stamps. The body
 // floats higher, so its broad penumbra reaches a little beyond
 // the axle-to-axle decal in both directions.
 vec2 ext=shape.xy;
 if(shape.w>.726&&shape.z>.39)ext+=min(vec2(.057,.226),ext*vec2(.054,.121));
 delta=corner*(ext+shape.z);
 vec2 place=frame.xy-tileInfo.xy+mat2(frame.zw,vec2(-frame.w,frame.z))*delta;
 box=vec4(ext,shape.zw);
 gl_Position=vec4(place*tileInfo.z*2.,0.,1.);
}
`;
const floorFragment=head+`
in vec2 delta;
flat in vec4 box;
out vec4 frag;
void main(){
 float radius=min(min(box.x,box.y),.215);
 vec2 d=abs(delta)-box.xy+radius;
 float sdf=min(max(d.x,d.y),.0)+length(max(vec2(.0),d))-radius;
 float t=max(0.,sdf/box.z);
 // The body blocks a wide cone. Shoes and tyres meet the
 // surface directly, so their penumbra stays short. A low wall
 // has a narrow dark edge followed by a much softer falloff.
 float broad=smoothstep(.25,.54,box.z);
 float inner=1./(1.+t*(3.54+4.33*t));
 float penumbra=1./(1.+t*t*5.4);
 float gain=1.+.08*broad;
 float loss=mix(inner,penumbra,.716*broad)*(1.-smoothstep(.59,1.,t))*box.w*gain;
 frag=vec4(loss,0.,0.,1.);
}
`;
// A single static low-detail pass beyond the streamed streets. On the
// ground grid, adjacent vertices see the same world position even when
// the viewer crosses a tile boundary. Matte silhouettes use the scene
// depth buffer and take part in both the direct and reflected view.
const farVertex=head+terrain+`
layout(location=0) in vec4 point;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 anchor;
layout(location=3) in vec4 shape;
layout(location=4) in vec4 paint;
out vec3 sight,tint;
out vec2 uv;
flat out vec2 lot;
flat out int kind;
float ridge(vec2 p,float d){
  float broad=sin(.0026*p.x+.0016*p.y)*cos(.0024*p.y-.0009*p.x);
  float fold=sin(.0075*p.y+.0018*p.x)*cos(.0079*p.x-.0034*p.y);
  return smoothstep(445.,1020.,d)*(25.+24.*broad+12.*fold)-smoothstep(1600.,2110.,d)*64.;
}
void main(){
  kind=int(paint.a);
  bool margin=kind==20;
  if(margin)kind=10;
  bool infill=kind>=10;
  if(infill)kind-=10;
  vec2 centre=anchor.xy;
  if(kind<0){
    ivec2 index=ivec2(gl_InstanceID%48,gl_InstanceID/48);
    centre=100.*(floor(eye.xz*.01)+vec2(index)-23.5+point.xz);
  }
  vec2 delta=centre-eye.xz;
  float d=length(delta);
  float clipNear=infill||kind<0?0.:eye.w*.98;
  // Leave room for a 90 m spire and the elevated viewing gallery.
  float onset=margin?92.:infill?240.:clipNear-.72*max(anchor.z,shape.x)-25.;
  if(kind>=0&&(d>1970.||d<onset)){
    gl_Position=vec4(2.,2.,2.,1.);return;
  }
  float ground=level(centre.y)-level(eye.z)+ridge(centre,d);
  float rise=margin?smoothstep(92.,259.,d):infill?smoothstep(240.,440.,d):1.;
  mat2 rot=mat2(shape.y,shape.z,-shape.z,shape.y);
  float seed=fract(dot(centre,vec2(.14159,.38197)));
  lot=vec2(seed,clipNear);
  vec3 n=normal;
  vec3 p=vec3(centre.x,ground-(1.-rise)*3.4,centre.y);
  if(kind<0){
    p.y-=4.;
    uv=centre;
  }else if(kind==0){
    p.xz+=vec2(-delta.y,delta.x)/d*point.x*anchor.z;
    p.y+=anchor.w*(point.y+rise-1.)-.31;
    uv=vec2(point.x*2.,point.y*2.-1.);
  }else{
    vec2 local=point.xz*vec2(anchor.z,shape.x);
    float h=point.y*anchor.w+point.w*shape.w;
    if(kind==4){
      h=mix(shape.w,anchor.w,point.y);
      local*=1.-point.y;
    }
    p.xz+=rot*local;
    p.y+=h-(1.-rise)*(anchor.w+shape.w);
    n.xz=rot*n.xz;
    uv=vec2(dot(local,abs(normal.zx)),h);
  }
  sight=p-eye.xyz;
  vec3 v=sight;
  if(room.z>.5)v.y=-p.y-eye.y;
  float z=dot(v,fw.xyz);
  gl_Position=vec4(dot(v,rt.xyz)*rt.w,dot(v,up.xyz)*up.w,projectDepth(z),z);
  tint=paint.rgb;
  if(kind>0){
    if(normal.y>.5){
      tint=mix(vec3(.22,.226,.25),vec3(.37,.328,.31),seed);
      n.xz*=shape.w>0.?.58:0.;
      kind=5;
    }
    float exposure=.61+.51*max(0.,dot(normalize(n),sun.xyz))*(1.-env.z);
    tint*=exposure;
    if(kind==4)tint*=vec3(.589,.62,.77);
  }
}
`;
const farFragment=common+`
in vec3 sight,tint;
in vec2 uv;
flat in vec2 lot;
flat in int kind;
void main(){
  float d=length(sight);
  float day=env.x,dusk=env.y,wet=env.z;
  if(d<lot.y)discard;
  vec3 ray=sight/d,rgb=tint,lit=vec3(0.);
  if(room.z>.5){
    if(sight.y+eye.y<.126)discard;
    ray=normalize(sight+vec3(0.,2.*eye.y,0.));
  }
  float seed=lot.x;
  if(kind<0){
    vec2 st=uv*mat2(.89,.456,-.456,.89)/vec2(87.,132.);
    float f=noise(floor(st)+.5)*.61+.39*noise(st*5.);
    rgb=mix(vec3(.185,.212,.169),vec3(.429,.421,.238),f);
  }else if(kind==0){
    vec2 st=uv*vec2(5.,2.)+seed*117.;
    float branch=noise(st),twigs=noise(st*7.);
    float crown=uv.x*uv.x*(.42+.58*uv.x*uv.x)+uv.y*uv.y*.83;
    // Let the low, denser brambles carry a clump down to the turf.
    float base=1.-smoothstep(-.93,-.36,uv.y);
    if(crown>.125+branch*.68+twigs*.403+.61*base)discard;
    rgb*=1.-.46*base;
    float limb=dot(sun.xyz,rt.xyz);
    float lobe=noise(st*2.36+.45*limb);
    rgb*=.41+.245*uv.y+.173*limb*uv.x+.404*branch+.232*lobe+.255*twigs;
  }else if(kind<4){
    vec2 pattern=uv/vec2(kind==1?3.22:2.69,3.25);
    float nw=hash(floor(pattern)+seed*15.);
    float door=hash(vec2(floor(pattern.x*.5),seed));
    rgb*=.78+.35*door;
    vec2 width=max(fwidth(pattern)*.59,vec2(.048));
    vec2 pane=1.-smoothstep(.28-width,.28+width,abs(fract(pattern)-.5));
    float glass=pane.x*pane.y;
    rgb*=.61+.39*smoothstep(.0,5.,uv.y);
    if(kind==3)glass*=.57;
    rgb*=1.-glass*(.71-.44*nw);
    lit=mix(vec3(1.36,.916,.47),vec3(.873,.961,1.02),door*door)*glass*
          smoothstep(.495,.943,nw)*(.26+.95*seed);
  }
  rgb*=mix(vec3(.094,.138,.24),vec3(.864,.88,.932),day);
  rgb*=vec3(1.+.34*dusk,1.,1.-.28*dusk);
  rgb+=lit*(1.-day);
  float tau=pow(d*weather.x,1.53)*(.74+.46*wet);
  float visibility=transmission(tau,d)*(1.-smoothstep(1520.,1930.,d));
  frag=vec4(mix(veil(haze(ray),d),rgb,visibility),0.);
}
`;
window.shaders={
  horizon:[farVertex,farFragment],
  floorTile:[floorVertex,floorFragment],
  shadow:[inst+`
   out vec4 patchUV;
   out vec3 location3;
   void main(){
     location3=world();gl_Position=vec4(shadowSpace(location3+leafSway()),1.);
     patchUV=(D.w==11.&&dot(C.xyz,C.xyz)==0.)?vec4(pt.xy,length(A.xyz),length(B.xyz)):vec4(0.);
   }`,head+'uniform highp sampler2D grain;'+sprig+`
   in vec4 patchUV;
   in vec3 location3;
   void main(){if(patchUV.z>0.)foliage(patchUV.xy,patchUV.zw,location3);}
  `],
  sky:[quad,common+`in vec2 uv;void main(){vec2 p=uv*2.-1.;vec3 ray=normalize(fw.xyz+p.x*rt.xyz/rt.w+p.y*up.xyz/up.w);if(room.z>.5)ray.y=-ray.y;frag=vec4(sky(ray),0.);}`],
  main:[geom,main],contact:[quad,contact],post:[quad,post]
};
})();
