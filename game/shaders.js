/* Mill Weir • shared GLSL ES 3.00. Render sequence: sun depth, horizon,
   surfaces & transparent foot shadows, wet-road lookup and film response. */
(() => {
'use strict';
const head=`#version 300 es
precision highp float;
precision highp int;
uniform vec4 eye,rt,up,fw,sun,sx,sy,env,weather,screen,beam,bulbs[12],room;
`;
const inst=head+`
layout(location=0) in vec3 pt;
layout(location=1) in vec3 norm;
layout(location=2) in vec4 A;
layout(location=3) in vec4 B;
layout(location=4) in vec4 C;
layout(location=5) in vec4 D;
float level(float z){
  if(z> -690.||z< -3810.)return 0.;
  float t=z> -1600.?clamp((-z-690.)/776.,0.,1.):z> -2700.?clamp((-z-1780.)/519.,0.,1.):clamp((-z-2970.)/840.,0.,1.);
  float a=sin(t*3.14159265);
  return a*a*(z> -1600.?9.:z> -2700.?5.6:9.8);
}
vec3 world(){
  vec3 p=A.xyz*pt.x+B.xyz*pt.y+C.xyz*pt.z+D.xyz;
  p.y+=level(p.z)-level(eye.z);
  return p;
}
vec3 shadowSpace(vec3 p){
 vec3 d=p-eye.xyz;
 return vec3(dot(d,sx.xyz),dot(d,sy.xyz),-dot(d,sun.xyz)*.42)/sx.w;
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
flat out int mat;
flat out float label,seed;
`;
const geom=inst+v+`
void main(){
 pos=world(); vec3 d=pos-eye.xyz;
 float z=dot(d,fw.xyz);
 gl_Position=vec4(dot(d,rt.xyz)*rt.w,dot(d,up.xyz)*up.w,1.00036*z-.200036,z);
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
}
`;
const common=head+`
uniform highp sampler2D ink,depthMap,grain,scene;
out vec4 frag;
float noise(vec2 p){return texture(grain,p/256.).r;}
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 horizon(){
 vec3 c=mix(vec3(.105,.135,.21),vec3(.85,.865,.85),env.x);
 return mix(c,vec3(1.,.625,.39),env.y*.75);
}
vec3 sky(vec3 dir){
 float t=pow(max(0.,dir.y),.55);
 vec3 c=mix(horizon(),mix(vec3(.015,.031,.087),vec3(.27,.53,.725),env.x),t);
 vec2 q=dir.xz/(max(.01,dir.y)+.14)*2.5+env.w*.009;
 float n=noise(q)*.5+noise(q*2.5)*.25+noise(q*6.)*.16+noise(q*14.)*.09;
 c=mix(c,mix(vec3(.98,.95,.90),vec3(.44,.52,.61),weather.y)*(.18+.87*env.x),
       smoothstep(.43-weather.y*.5,.65,n)*.89);
 float s=max(0.,dot(dir,sun.xyz));
 c+=vec3(1.,.62,.28)*(pow(s,16.)*.32+pow(s,340.)*.45+smoothstep(.9995,.99992,s))*(1.-weather.y)*env.x;
 return c;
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
float exposure(vec3 n){
 if(weather.z<.5 || any(greaterThan(abs(sc-.5),vec3(.498))))return 1.;
 float z=sc.z-.00045-.0007*(1.-max(0.,dot(n,sun.xyz)));
 float sum=0.;
 for(int i=0;i<4;i++){
   vec2 shift=(vec2(float(i%2),float(i/2))-.5)*1.45/screen.z;
   sum+=step(z,texture(depthMap,sc.xy+shift).r);
 }
 return mix(sum*.25,1.,smoothstep(.4,.495,max(abs(sc.x-.5),abs(sc.y-.5))));
}
void main(){
 if(mat==19){frag=vec4(.018,.014,.027,.54*(1.-smoothstep(.095,.5,length(local))));return;}
 vec3 d=pos-eye.xyz;float dist=length(d);d/=dist;
 vec3 n=dot(N,d)>0.?-N:N;
 float daylight=env.x, dusk=env.y, night=1.-daylight,wet=env.z;
 vec3 c=col;float glow=0.,reflectivity=0.;
 vec2 uv=abs(n.y)>.65?pos.xz:vec2(abs(n.x)>.7?pos.z:pos.x,pos.y);
 float dirt=noise(uv*1.65)-.5;
 if(mat==20 && abs(fract(local.x*span.x/.14)-.5)>.094) discard;
 if(mat==18){
   if(dot(N,d)>.0 || dist<.21)discard;
   vec2 tex=(vec2(mod(label,16.),floor(label/16.))+vec2(.5-local.x,.5-local.y)*vec2(.992,.967)+vec2(.004,.0165))/vec2(16.,64.);
   c=texture(ink,tex).rgb;
 }
 if(mat==1||mat==3){
   vec2 p=uv*(mat==1?vec2(4.5,13.):vec2(3.6,5.5));
   p.x+=mod(floor(p.y),2.)*.5;
   float g=grid(p,vec2(.023,.053));
   c*=.88+hash(floor(p))*.22;
   c=mix(c,mat==1?vec3(.70,.65,.56):c*.4,g*.65);
 }
 if(mat==15)c*=1.-.32*grid(uv*vec2(1.55,1.18),vec2(.01));
 if(mat==4||mat==12)c*=.87+.26*noise(uv*vec2(24.,1.7));
 if(mat==13){
    vec2 meadow=vec2(.82*uv.x+.57*uv.y,.82*uv.y-.57*uv.x);
    float cut=noise(meadow*vec2(42.,18.));
    float patchiness=noise(meadow*.33)*.60+noise(meadow*.079)*.40;
    c*=.63+.5*patchiness+.18*dirt+.22*cut;
    c=mix(c,vec3(.71,.48,.19),.38*smoothstep(.67,.91,patchiness));
    // Wet grass catches a fine silver edge and occasional fallen leaves.
    c+=vec3(.11,.13,.09)*smoothstep(.75,.96,cut)*(1.-smoothstep(7.,26.,dist));
    float litter=noise(uv*vec2(11.,19.));
    if(litter>.87&&dirt>.07&&dist<30.)
      c=mix(c,vec3(.72,.395,.107),(.55+.32*cut)*(1.-smoothstep(12.,30.,dist)));
 }
 if(mat==11){
    if(dist<5.&&pos.y>1.6&&
      (dist<2.8||hash(floor(gl_FragCoord.xy))>smoothstep(2.8,5.,dist)))discard;
    if(label>.5){
      vec3 leaf=foliage(local,span,pos);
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
    float pool=smoothstep(.38,.75,noise(uv*vec2(.4,.85))*.7+.3*noise(uv*3.));
    reflectivity=(mat==14?.19:.05)+wet*(.24+.57*pool);
    c*=1.-reflectivity*.42;c+=.05*dirt;
    if(wet>.23&&dist<28.){
      vec2 cell=floor(uv*2.8);float t=fract(env.w*2.7+hash(cell));
      float radius=length(fract(uv*2.8)-vec2(.5));
      float ring=(1.-smoothstep(.004,.031,abs(radius-t*.48)))*(1.-t);
      c+=ring*wet*.19;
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
      c=mix(c,horizon(),.23*wave);reflectivity=.95;
    }
 }
 if(mat==5||mat==9||mat==17){
   vec2 window=abs(local)*span;
   bool frame=mat==17&&(any(lessThan(span*.5-window,vec2(.055))) || any(lessThan(window,vec2(.021))));
   if(frame)c=vec3(.93,.90,.84);
   else {
      vec3 reflected=reflect(d,n);
      c=mix(c*.65,sky(reflected),(.18+.38*pow(1.-abs(dot(n,d)),3.))*smoothstep(-.15,.46,reflected.y));
      if(mat!=9&&seed<.38){
        float warmth=fract(seed*39.);
        c=mix(c,mix(vec3(.98,.65,.39),vec3(.99,.9,.72),warmth),.12+night*.76);
        glow=night*(.42+.48*fract(seed*61.));
      }
      if(mat==17){
        float x=abs(local.x+.018*d.x);
        float blind=step(.51-seed*.49,local.y);
        float fabric=smoothstep(.31,.43,x+sin(local.y*4.)*.019);
        float pleat=.5+.5*cos(x*151.);
        c=mix(c,c*vec3(.86,.77,.72)+.063,blind*.67);
        c*=1.-fabric*(.18+pleat*.28);
        c*=.8+.23*smoothstep(-.48,.36,local.y);
      }
   }
 }
 if(mat==8)glow=max(room.x,smoothstep(.2,.76,night));
 if(mat==7)glow=1.;
 float light=exposure(n)*max(0.,dot(n,sun.xyz))*(1.-weather.y*.76);
 vec3 ambient=mix(vec3(.245,.28,.393),vec3(.63,.71,.805),daylight);
 ambient*=.87+.17*n.y+.08*weather.y;
 vec3 direct=mix(vec3(.63,.54,.40),vec3(.81,.38,.145),dusk)*daylight;
 float inside=room.x;
 ambient=mix(ambient,vec3(.47,.436,.396)*(.92+.14*n.y),inside);
 light*=1.-inside;
 vec3 rgb=c*(ambient+direct*light);
 if(mat==6||mat==14||mat==16)rgb+=vec3(.4,.32,.23)*light*pow(max(0.,dot(reflect(d,n),sun.xyz)),24.);
 if(night>.02||inside>0.){
    vec3 pools=vec3(0.);
    for(int i=0;i<12;i++){
      vec3 b=bulbs[i].xyz-pos;
      vec3 tint=mix(vec3(1.,.606,.257),vec3(.98,.75,.51),inside);
      pools+=tint*bulbs[i].w*max(0.,dot(normalize(b),n))/(1.+dot(b,b)*mix(.052,.165,inside));
    }
    rgb+=c*pools*mix(night,.71,inside);
 }
 if(beam.w>0.){
   vec2 delta=pos.xz-beam.xy;float range=length(delta);
   float spread=dot(delta/max(.001,range),vec2(sin(beam.z),-cos(beam.z)));
   rgb+=c*vec3(1.,.93,.71)*smoothstep(beam.w,beam.w+.94,range)*smoothstep(.84,.975,spread)*3./(1.+.009*range*range)*(1.-smoothstep(1.2,3.4,pos.y));
 }
 rgb=mix(rgb,c*1.36,glow);
 rgb*=mix(.77,1.,smoothstep(0.,1.8,pos.y)+.0)*.99+.01;
 if(mat!=7 && mat!=8)rgb+=(noise(uv*124.)-.5)*.05+dirt*.047;
 float fog=1.-exp(-pow(dist*weather.x,1.42));
 rgb=mix(rgb,horizon(),min(1.,fog+smoothstep(eye.w*.72,eye.w,dist)));
 frag=vec4(rgb,reflectivity);
}
`;
const post=common+`
uniform highp sampler2D distanceMap;
in vec2 uv;
float zAt(vec2 p){return .100018/(1.00018-texture(distanceMap,p).r);}
float beamLine(vec2 p,float layer,float z){
 p*=vec2(103.,6.8)*layer;
 p.x+=p.y*1.1;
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
   c=mix(c,(l+r+t+b)*.25,.34*smoothstep(.1,.66,contrast));
   if(z<80.){
     float ao=0.;
     for(int i=0;i<4;i++){
        float k=float(i)*2.4;
        vec2 v=vec2(cos(k),sin(k))*texel*clamp((.067+.077*float(i))*screen.y/z,1.5,20.);
        float a=z-zAt(uv+v),b=z-zAt(uv-v);
        float slope=min(abs(a),abs(b));
        float delta=max(a,b)-slope;
        ao+=smoothstep(.016,.16,delta)*(1.-smoothstep(.27,1.23,max(a,b)));
     }
     c*=1.-ao*.082;
   }
 }
 float water=src.a;
 if(water>.01){
   vec2 ripple=texture(grain,uv*vec2(2.,8.)+env.w*.003*weather.y).rg-.5;
   float h=.5+.5*up.w*(-fw.y)/max(.4,up.y);
   vec2 p=vec2(uv.x,clamp(2.*h-uv.y-.07,uv.y,1.))+ripple*vec2(.009,.052)*water;
   vec3 bounce=texture(scene,p).rgb;
   c=mix(c,bounce,water*(.39+.1*env.z));
 }
 vec2 px=1./screen.xy;
 vec3 bloom=vec3(0.);
 for(int i=0;i<8;i++){
  vec2 dir=vec2(cos(float(i)*2.4),sin(float(i)*2.4));
  vec3 s=texture(scene,uv+px*dir*(1.+float(i)*1.53)).rgb;
  bloom+=max(vec3(0.),s-.77);
 }
 c+=bloom*mix(.17,.071,env.x);
 if(env.z>.05){
   vec2 rainUV=vec2(uv.x*screen.x/screen.y,uv.y);
   float rain=(beamLine(rainUV,1.,z)+.58*beamLine(rainUV,1.89,z))*smoothstep(.08,.48,env.z);
   c+=vec3(.71,.82,.94)*rain*.19*(1.-screen.w*.63);
   if(screen.w>.5){
     vec2 a=rainUV*vec2(33.,24.);
     float q=hash(floor(a));
     float radial=length(fract(a)-.5);
     float wet=step(q,.33*env.z)*smoothstep(.075,.123,radial)*(1.-smoothstep(.11,.17,radial));
     c+=wet*vec3(.11,.14,.17)*fract(q*133.+env.w*.31);
   }
 }
 vec2 off=uv-.5;
 c=(c-.39)*1.075+.395;
 c*=vec3(1.034,1.007,.98)*(1.-.36*dot(off,off));
 c+=vec3(.004,.009,.021);
 c+=(hash(floor(gl_FragCoord.xy))-.5)*.018;
 frag=vec4(c,1.);
}
`;
window.shaders={
  shadow:[inst+`
   out vec4 patchUV;
   out vec3 location3;
   void main(){
     location3=world();gl_Position=vec4(shadowSpace(location3),1.);
     patchUV=(D.w==11.&&dot(C.xyz,C.xyz)==0.)?vec4(pt.xy,length(A.xyz),length(B.xyz)):vec4(0.);
   }`,head+'uniform highp sampler2D grain;'+sprig+`
   in vec4 patchUV;
   in vec3 location3;
   void main(){if(patchUV.z>0.)foliage(patchUV.xy,patchUV.zw,location3);}
  `],
  sky:[quad,common+`in vec2 uv;void main(){vec2 p=uv*2.-1.;frag=vec4(sky(normalize(fw.xyz+p.x*rt.xyz/rt.w+p.y*up.xyz/up.w)),0.);}`],
  main:[geom,main],post:[quad,post]
};
})();
