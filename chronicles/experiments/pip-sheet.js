// Orthographic CPU diagnostic for the actual instanced meshes. No game
// shaders, alpha, shadows or label textures. Run at project root with
// node chronicles/experiments/pip-sheet.js after creating .work.
'use strict';
const {deflateSync,crc32}=require('node:zlib');
global.window=global;
require('../../game/geometry.js');require('../../game/cast.js');
const W=1440,H=1170;
const zbuf=new Float32Array(W*H).fill(1e8), rgb=Buffer.alloc(H*(3*W+1),198);
for(let y=0;y<H;y++)rgb[y*(3*W+1)]=0;
function render(slot,height,scale,fn){
 G.begin();fn();const batch=G.end();
 for(const [shape,buf] of Object.entries(batch)){
  const mesh=G.meshes[shape];
  if(shape==='shade') continue;
  for(let k=0;k<buf.length;k+=16){
   const m=buf.subarray(k,k+16);
   for(let i=0;i<mesh.length;i+=18){
    const p=[];
    for(let j=i;j<i+18;j+=6){
     const x=m[0]*mesh[j]+m[4]*mesh[j+1]+m[8]*mesh[j+2]+m[12],
           y=m[1]*mesh[j]+m[5]*mesh[j+1]+m[9]*mesh[j+2]+m[13],
           z=m[2]*mesh[j]+m[6]*mesh[j+1]+m[10]*mesh[j+2]+m[14];
     p.push([slot*480+240+scale*x,height-scale*(y-.194*z),-z-.194*y]);
    }
    let [[a,b,c],[X,Y,Z],[U,V,R]]=p;
    X-=a;Y-=b;Z-=c;U-=a;V-=b;R-=c;
    const A=Y*R-Z*V,B=Z*U-X*R,C=X*V-Y*U;
    if(Math.abs(C)<1e-6)continue;
    const light=.55+.54*Math.max(0,(.4*A-.7*B-.4*C/scale)*(-Math.sign(C))/Math.hypot(A,B,C/scale));
    const minX=Math.max(0,Math.floor(a+Math.min(0,X,U))),maxX=Math.min(W-1,Math.ceil(a+Math.max(0,X,U)));
    const minY=Math.max(0,Math.floor(b+Math.min(0,Y,V))),maxY=Math.min(H-1,Math.ceil(b+Math.max(0,Y,V)));
    for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
      const q=((x-a)*V-(y-b)*U)/C,r=(X*(y-b)-Y*(x-a))/C;
      if(q<0||r<0||q+r>1)continue;
      const z=c+q*Z+r*R;
      if(z>=zbuf[y*W+x])continue;
      zbuf[y*W+x]=z;
      for(let j=0;j<3;j++)rgb[1+y*(3*W+1)+x*3+j]=Math.min(255,255*light*m[3+j*4]);
    }
   }
  }
 }
}
const rain=process.argv.includes('--rain');
for(let j=0;j<3;j++){
 render(j,338,rain?145:170,()=>cast.person({x:0,z:0,y:0,yaw:[3.54,-.25,1.64][j],phase:[2,3.8,.72][j],speed:[1.4,3,6][j],seed:9123,player:true,umbrella:rain}));
 render(j,638,[96,92,80][j],()=>cast.car({type:(rain?['pixo','pixo','van']:['hatch','taxi','van'])[j],color:rain&&j<2?0xdf2726:undefined,service:rain?'medical':'',x:0,z:0,yaw:[4.19,-.68,2.41][j],lights:true,seed:617}));
 render(j,1098,[68,159,177][j],()=>j===0?cast.car({type:'bus',x:0,z:0,yaw:3.527,lights:true}):cast.person({x:0,z:0,y:0,yaw:2.641,phase:2,speed:1.4,seed:76152+j,umbrella:j===1}));
}
function int(x){const b=Buffer.alloc(4);b.writeUInt32BE(x);return b}
function block(k,data){const t=Buffer.concat([Buffer.from(k),data]);return Buffer.concat([int(data.length),t,int(crc32(t))])}
require('node:fs').writeFileSync('.work/cast-diagnostic.png',Buffer.concat([
 Buffer.from('89504e470d0a1a0a','hex'),block('IHDR',Buffer.concat([int(W),int(H),Buffer.from([8,2,0,0,0])])),
 block('IDAT',deflateSync(rgb)),block('IEND',Buffer.alloc(0))]));
