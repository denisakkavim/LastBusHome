/* Mill Weir • shared GLSL ES 3.00. Render sequence: sun depth, horizon,
   surfaces & transparent foot shadows, wet-road lookup and film response. */
(() => {
'use strict';
const head=`#version 300 es
precision highp float;
precision highp int;
uniform vec4 eye,rt,up,fw,sun,sx,sy,env,weather,screen,beam,bulbs[12];
`;
const inst=head+`
layout(location=0) in vec3 pt;
layout(location=1) in vec3 norm;
layout(location=2) in vec4 A;
layout(location=3) in vec4 B;
layout(location=4) in vec4 C;
layout(location=5) in vec4 D;
vec3 world(){return A.xyz*pt.x+B.xyz*pt.y+C.xyz*pt.z+D.xyz;}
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
 seed=fract(dot(floor(D.xyz*3.),vec3(.13173,.0131,.7347)));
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
 if(mat==13)c*=.75+.37*noise(uv*.25)+.21*dirt;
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
 }
 if(mat==16){
    float wave=noise(uv*vec2(2.,14.)+env.w*.9);
    c=mix(c,horizon(),.23*wave);reflectivity=.95;
 }
 if(mat==5||mat==9||mat==17){
   vec2 window=abs(local)*span;
   bool frame=mat==17&&(any(lessThan(span*.5-window,vec2(.055))) || any(lessThan(window,vec2(.021))));
   if(frame)c=vec3(.93,.90,.84);
   else {
      vec3 reflected=reflect(d,n);
      c=mix(c*.65,sky(reflected),(.18+.38*pow(1.-abs(dot(n,d)),3.))*smoothstep(-.15,.46,reflected.y));
      if(mat!=9&&seed<.38){
        c=mix(c,vec3(.98,.66+.18*seed,.38),.19+night*.8);
        glow=night*.9;
      }
      if(mat==17)c*=.86+.14*smoothstep(.22,.38,.5-abs(local.x));
   }
 }
 if(mat==8)glow=smoothstep(.2,.76,night);
 if(mat==7)glow=1.;
 float light=exposure(n)*max(0.,dot(n,sun.xyz))*(1.-weather.y*.76);
 vec3 ambient=mix(vec3(.2,.239,.34),vec3(.63,.71,.805),daylight);
 ambient*=.87+.17*n.y+.08*weather.y;
 vec3 direct=mix(vec3(.63,.54,.40),vec3(.81,.38,.145),dusk)*daylight;
 vec3 rgb=c*(ambient+direct*light);
 if(mat==6||mat==14||mat==16)rgb+=vec3(.4,.32,.23)*light*pow(max(0.,dot(reflect(d,n),sun.xyz)),24.);
 if(night>.02){
    vec3 pools=vec3(0.);
    for(int i=0;i<12;i++){
      vec3 b=bulbs[i].xyz-pos;
      pools+=vec3(1.,.606,.257)*bulbs[i].w*max(0.,dot(normalize(b),n))/(1.+dot(b,b)*.052);
    }
    rgb+=c*pools*night;
 }
 if(beam.w>0.){
   vec2 delta=pos.xz-beam.xy;float range=length(delta);
   float spread=dot(delta/max(.001,range),vec2(sin(beam.z),-cos(beam.z)));
   rgb+=c*vec3(1.,.93,.71)*smoothstep(.84,.975,spread)*3./(1.+.009*range*range)*(1.-smoothstep(1.2,3.4,pos.y));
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
in vec2 uv;
void main(){
 vec4 src=texture(scene,uv);vec3 c=src.rgb;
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
 c+=bloom*.084;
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
