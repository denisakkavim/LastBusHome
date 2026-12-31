/* Mill Weir • geometry recorder. All transforms column major. */
(() => {
'use strict'
const sin=Math.sin,cos=Math.cos,pi=Math.PI;
const materials='plain brick stone slate wood glass metal lit lamp darkglass cloth leaf bark grass road paving water sash sign shade rail display lacquer vehicle skin wool booking concourse arcade'.split(' ');
const ids=Object.fromEntries(materials.map((m,i)=>[m,i]));
const meshes={};
let mesh;
function vertex(p,n){mesh.push(...p,...n)}
function face(a,b,c,d){
  let [x,y,z]=b.map((v,i)=>v-a[i]), [u,v,w]=c.map((v,i)=>v-a[i]);
  let n=[y*w-z*v,z*u-x*w,x*v-y*u],len=Math.hypot(...n)||1;
  n=n.map(k=>k/len);
  for(const p of d?[a,b,c,a,c,d]:[a,b,c])vertex(p,n);
}
const corners=Array.from({length:8},(_,i)=>[(i&1)-.5,(i>>1&1)-.5,(i>>2&1)-.5]);
mesh=meshes.box=[];
for(const f of [[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4]])face(...f.map(i=>corners[i]));
mesh=meshes.roof=[];
let l=[-.5,.5,0],r=[.5,.5,0], [a,b,,,c,d]=corners;
face(a,b,d,c);face(a,l,r,b);face(c,d,r,l);face(a,c,l);face(b,r,d);
mesh=meshes.tri=[];
face([0,0,0],[1,0,0],[0,1,0]);
mesh=meshes.sign=[];
face(corners[0].slice(0,2).concat(0),[-.5,.5,0],[.5,.5,0],[.5,-.5,0]);
mesh=meshes.shade=[];face([-.5,0,-.5],[-.5,0,.5],[.5,0,.5],[.5,0,-.5]);
for(let shape of ['cyl','cone','ball']){
  mesh=meshes[shape]=[];
  const slices=shape==='ball'?8:10;
  for(let i=0;i<slices;i++){
    function point(k,y,r=.5){let a=k*2*pi/slices;return [cos(a)*r,y,sin(a)*r]}
    const p=point(i,-.5),q=point(i+1,-.5),u=point(i,.5),v=point(i+1,.5);
    if(shape==='ball'){
      const pt=(k,j)=>point(k,-.5*cos(pi*j/5),.5*sin(pi*j/5));
      for(let j=0;j<5;j++){
        const f=[pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)];
        if(!j)face(f[0],f[1],f[2]);else if(j===4)face(f[0],f[1],f[3]);else face(...f)
      }
    } else {
      face([0,-.5,0],p,q);
      if(shape==='cone')face(p,[0,.5,0],q);
      else {face([0,.5,0],v,u);face(p,u,v,q)}
    }
  }
}
// Interpolate radial normals on round forms. Keep the top and bottom
// of each cylinder flat so its silhouette still has a distinct rim.
for(let name of ['ball','cyl']){
  const m=meshes[name];
  for(let i=0;i<m.length;i+=6){
    if(name==='cyl'&&Math.abs(m[i+4])>.7)continue;
    for(let j=0;j<3;j++)m[i+3+j]=j===1&&name==='cyl'?0:2*m[i+j]
  }
}
for(const k in meshes)meshes[k]=new Float32Array(meshes[k]);
const ident=[1,0,0,0,1,0,0,0,1,0,0,0],stack=[];
let m=ident, batch=null;
function transform(x,y,z,Y=0,P=0,R=0){
  const a=cos(Y),b=sin(Y),c=cos(P),d=sin(P),e=cos(R),f=sin(R);
  const n=[a*e-b*d*f,c*f,b*e+a*d*f,-a*f-b*d*e,c*e,-b*f+a*d*e,-b*c,-d,a*c,x,y,z];
  if(m!==ident)for(let i=0;i<12;i+=3){
    let u=n[i],v=n[i+1],w=n[i+2];
    for(let j=0;j<3;j++)n[i+j]=m[j]*u+m[j+3]*v+m[j+6]*w+(i===9?m[9+j]:0);
  }
  return n
}
const rgb=c=>typeof c==='string'?parseInt(c.replace('#',''),16):c;
function put(type,n,w,h,d,col,material,idx=0){
  const t=batch[type]||(batch[type]=[]),color=rgb(col);
  t.push(n[0]*w,n[1]*w,n[2]*w,(color>>16&255)/255,
    n[3]*h,n[4]*h,n[5]*h,(color>>8&255)/255,
    n[6]*d,n[7]*d,n[8]*d,(color&255)/255,
    n[9],n[10],n[11],(ids[material]||0)+idx*32);
}
const labels=[],keys=new Map(),labelCapacity=4096;
const G=window.G={
  meshes,labels,labelCapacity,rand:seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),
  // Register a reusable position / normal triangle list before createRenderer.
  define(name,vertices){
    if(name in G||!vertices.length||vertices.length%18||!vertices.every(Number.isFinite))throw Error('Invalid mesh: '+name);
    meshes[name]=new Float32Array(vertices);
    G[name]=(x,y,z,w,h,d,col,mat,yaw,pitch,roll)=>put(name,transform(x,y,z,yaw,pitch,roll),w,h,d,col,mat)
  },
  // Door panes share the entrance's horizontal origin. Tag each pane
  // centre in millimetres so the room continues across the uprights.
  foyer(x,y,z,w,h,d,col,site){
    put('box',transform(x,y,z),w,h,d,col,site,12000+Math.round(x*1000))
  },
  push(...args){stack.push(m);m=transform(...args)},pop(){m=stack.pop()},
  begin(){batch={};m=ident;stack.length=0},
  end(){
    if(stack.length||m!==ident)throw Error('Unbalanced model transform');
    for(const k in batch)batch[k]=new Float32Array(batch[k]);
    return batch
  },
  // Flat surface on an existing wall. Reuse the indexed sign quad and
  // its no-shadow batch while retaining the requested material.
  panel(x,y,z,w,h,col,material,yaw,pitch,roll){
    put('sign',transform(x,y,z,yaw,pitch,roll),w,h,1,col,material)
  },
  // A flat glazed opening. Encode glazing bars in the otherwise unused
  // sash payload (3 x 4 for a six-over-six window). No atlas slot.
  sash(x,y,z,w,h,cols,rows,col,yaw=0){
    put('sign',transform(x,y,z,yaw),w,h,1,col,'sash',10*cols+rows)
  },
  labelRequests:0,
  sign(x,y,z,w,h,text,bg,fg,yaw=0){
    ++G.labelRequests;
    const key=text+'|'+bg+'|'+fg;
    if(!keys.has(key)&&labels.length<labelCapacity){
      keys.set(key,labels.length);labels.push([String(text),rgb(bg),rgb(fg)])
    }
    const id=keys.get(key);
    put('sign',transform(x,y,z,yaw),w,h,1,bg,id===undefined?'plain':'sign',id||0);return id
  },
  tri(a,b,c,col,mat){
    let p=transform(...a), q=transform(...b), r=transform(...c);
    for(let i=0;i<3;i++){p[i]=q[i+9]-p[i+9];p[i+3]=r[i+9]-p[i+9];p[i+6]=0}
    put('tri',p,1,1,1,col,mat)
  },
  shadow(x,y,z,w,d,yaw=0){put('shade',transform(x,y,z,yaw),w,1,d,0,'shade')}
};
for(const type of ['box','cyl','cone','ball','roof'])G[type]=(x,y,z,w,h,d,col,mat,yaw,pitch,roll)=>{
  put(type,transform(x,y,z,yaw,pitch,roll),w,h,d,col,mat)
};
})();
