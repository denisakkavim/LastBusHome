// Browser side of "node tools/benchmark.js letters". This destructive fixture
// uses a private test page, never the player's session or a live animation loop.
'use strict';
window.probeLettering=function(S){
  const {gl,frame}=S.renderer,T=gl.READ_FRAMEBUFFER,A=gl.COLOR_ATTACHMENT0;
  const limits={side:gl.getParameter(gl.MAX_TEXTURE_SIZE),layers:gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS),
    units:gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS),
    vertex:gl.getShaderPrecisionFormat(gl.VERTEX_SHADER,gl.HIGH_FLOAT).precision,
    fragment:gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT).precision};
  const check=()=>{const err=gl.getError();if(err||gl.isContextLost())throw Error('WebGL fault '+err)};
  const binding=(unit,target)=>{gl.activeTexture(gl.TEXTURE0+unit);return gl.getParameter(target)};
  const pages=unit=>binding(unit,gl.TEXTURE_BINDING_2D_ARRAY);
  const read=(x,y,w,h)=>{
    const p=new Uint8Array(w*h*4);
    gl.readPixels(x,y,w,h,gl.RGBA,gl.UNSIGNED_BYTE,p);check();return p
  };
  const difference=(a,b)=>{let n=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])n++;return n};

  // Replay the same street, including the same moving instances and clock.
  let recorded;
  S.renderer.frame=(...args)=>{recorded=args;return frame(...args)};
  try{S.render()}finally{S.renderer.frame=frame}
  const street=()=>{frame(...recorded);return read(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight)};
  const start=G.labels.length,before=street(),first=pages(0),palette=binding(8,gl.TEXTURE_BINDING_2D);
  if(!first||pages(6)!==first||pages(10)!==first)throw Error('Expected one bank at startup');
  const probes=[512,1023,1024,1025,2046,2047,2048,2049,3071,3072,3073,4094,4095];
  const markers=[768,1792,2816,3840];
  if(start>probes[0])throw Error('Choose test slots after the initial '+start+' labels');
  function sign(id){
    // Unique background keys avoid deduplication. Normalise the geometry's
    // background colour so only the lettering can change the readback.
    const text=markers.includes(id)?String(markers.indexOf(id)).repeat(4):probes.includes(id)?'RAY / 18':'BUS 44';
    G.begin();G.sign(0,1.5,-3.1,3.2,.8,text,id,probes.includes(id)?0xd24e6a:0x238a99,Math.PI);
    const b=G.end().sign;
    if(b[15]!== (id<4096?18+32*id:0))throw Error('Wrong packed material for slot '+id);
    b[3]=.04;b[7]=.06;b[11]=.055;
    return b
  }
  // Cross each bank boundary in the middle of a single batch.
  for(const end of [1023,1025,2047,2049,2050,3074,4096]){
    for(let i=G.labels.length;i<end;i++)sign(i);
    const stats=frame(...recorded);check();
    if(stats.labels!==end||(pages(6)===first)!==(end<=1024)||
       (pages(10)===first)!==(end<=2048)||pages(0)!==first)
      throw Error('Unexpected bank at '+end+' labels')
  }
  const blank=sign(4096);
  if(G.labels.length!==4096)throw Error('Broken overflow guard');
  const streetDiff=difference(before,street());
  if(streetDiff)throw Error('New neighbours changed '+streetDiff+' street channels');

  // Raw R8 coverage, including the 8 by 2 final mip, and the colour lookup.
  const fb=gl.createFramebuffer(),refs=[];
  let compared=0;
  gl.bindFramebuffer(T,fb);
  for(const id of probes){
    for(let level=0;level<6;level++){
      gl.framebufferTextureLayer(T,A,pages(id>=2048?10:id>=1024?6:0),level,id>=3072?1:0);
      if(gl.checkFramebufferStatus(T)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Incomplete layer at '+id);
      const w=256>>level,h=64>>level,data=read((id%16)*w,((id>>4)%64)*h,w,h);
      if(!refs[level]){
        if(!data.some((v,i)=>i%4===0&&v))throw Error('No coverage at mip '+level);
        refs[level]=data
      }else for(let i=0;i<data.length;i+=4){
        compared++;
        if(data[i]!==refs[level][i])throw Error('Different coverage at '+id+' on mip '+level)
      }
    }
    gl.framebufferTexture2D(T,A,gl.TEXTURE_2D,palette,0);
    if(read(id%64,id>>6,1,1).join()!=='210,78,106,255')throw Error('Wrong palette at '+id)
  }
  gl.bindFramebuffer(T,null);gl.deleteFramebuffer(fb);

  // Render the actual panels. Identical glyphs must agree at the same tile
  // position across layers. Four different strings must remain distinct.
  const view={...S.view,x:0,y:1.5,z:0,yaw:0,pitch:0,indoor:1,lights:[],rain:0};
  function panel(sign){
    frame(view,[],{sign});return read((view.w-512)>>1,(view.h-256)>>1,512,256)
  }
  const byTile=new Map();
  for(const id of probes){
    const p=panel(sign(id)),xy=id%1024;
    if(byTile.has(xy)&&difference(byTile.get(xy),p))throw Error('Layer shift at '+id);
    byTile.set(xy,p)
  }
  const panels=markers.map(id=>panel(sign(id)));
  for(let i=0;i<panels.length;i++)for(let j=0;j<i;j++)
    if(!difference(panels[i],panels[j]))throw Error('Aliased layers '+i+' and '+j);
  const visible=difference(panel(blank),byTile.get(512));
  if(visible<100)throw Error('Letters missing from projected panel');
  return {limits,start,labels:G.labels.length,compared,streetDiff,visible,distinctLayers:panels.length}
};
