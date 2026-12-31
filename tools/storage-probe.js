// Browser side of "node tools/benchmark.js storage". Count the payloads
// requested on the game's WebGL context up to the first frame. Querying GL
// bindings is intentionally slow. This probe never runs during cadence tests.
'use strict';
(()=>{
window.measureStorage=function(start){
  const canvas=document.getElementById('screen'),get=canvas.getContext;
  let report;
  canvas.getContext=function(...args){
    const gl=get.apply(this,args);
    if(gl&&args[0]==='webgl2'&&!report)report=observe(gl);
    return gl
  };
  try{start()}finally{delete canvas.getContext}
  if(!report)throw Error('Missing game WebGL context');
  return report()
};
function observe(g){
  const live=new Map(),methods=[];
  function after(name,observeCall){
    methods.push(name);
    const native=g[name].bind(g);
    g[name]=(...args)=>{const result=native(...args);observeCall(...args);return result}
  }
  function reserve(object,kind,bytes,shape){
    if(!object||!Number.isSafeInteger(bytes)||bytes<0)throw Error('Unknown allocation '+kind);
    live.set(object,{kind,bytes,shape})
  }
  const stride=fmt=>fmt===g.DEPTH_COMPONENT24?3:fmt===g.R8?1:fmt===g.RGBA8?4:NaN;
  const binding=new Map([[g.TEXTURE_2D,g.TEXTURE_BINDING_2D],[g.TEXTURE_2D_ARRAY,g.TEXTURE_BINDING_2D_ARRAY],
    [g.TEXTURE_3D,g.TEXTURE_BINDING_3D],[g.ARRAY_BUFFER,g.ARRAY_BUFFER_BINDING],
    [g.ELEMENT_ARRAY_BUFFER,g.ELEMENT_ARRAY_BUFFER_BINDING],[g.RENDERBUFFER,g.RENDERBUFFER_BINDING]]);
  const bound=target=>g.getParameter(binding.get(target));
  for(const name of ['deleteBuffer','deleteTexture','deleteRenderbuffer'])after(name,object=>live.delete(object));
  after('bufferData',target=>reserve(bound(target),target===g.ELEMENT_ARRAY_BUFFER?'index':'vertex',
    g.getBufferParameter(target,g.BUFFER_SIZE)));
  after('renderbufferStorageMultisample',(target,_requested,fmt,w,h)=>{
    const samples=g.getRenderbufferParameter(target,g.RENDERBUFFER_SAMPLES);
    reserve(bound(target),'renderbuffers',w*h*Math.max(1,samples)*stride(fmt),{w,h,samples,fmt})
  });
  function texture(target,levels,fmt,w,h,d=1){
    let n=0;
    for(let l=0;l<levels;l++){
      const layers=target===g.TEXTURE_3D?Math.max(1,d>>l):d;
      n+=Math.max(1,w>>l)*Math.max(1,h>>l)*layers
    }
    const unit=g.getParameter(g.ACTIVE_TEXTURE)-g.TEXTURE0;
    reserve(bound(target),'textures',n*stride(fmt),{unit,w,h,d,levels,fmt})
  }
  after('texStorage2D',texture);after('texStorage3D',texture);
  for(const name of ['texImage2D','texImage3D'])after(name,(target,level,fmt,w,h,d)=>{
    if(level)throw Error('Unexpected individual mip upload');
    texture(target,1,fmt,w,h,name==='texImage2D'?1:d)
  });
  after('generateMipmap',target=>{
    const {w,h,d,fmt}=live.get(bound(target)).shape;
    texture(target,1+Math.floor(Math.log2(Math.max(w,h,target===g.TEXTURE_3D?d:1))),fmt,w,h,d)
  });
  return ()=>{
    for(const name of methods)delete g[name];
    if(g.isContextLost()||g.getError())throw Error('Storage probe WebGL fault');
    const bytes={textures:0,renderbuffers:0,vertex:0,index:0,total:0},images=[];
    for(const entry of live.values()){
      bytes[entry.kind]+=entry.bytes;bytes.total+=entry.bytes;
      if(entry.shape)images.push(entry)
    }
    if(!bytes.textures||!bytes.vertex||!bytes.index)throw Error('Incomplete storage snapshot');
    const nominalMiB=Object.fromEntries(Object.entries(bytes).map(([k,v])=>[k,+(v/1048576).toFixed(4)]));
    return {count:live.size,nominalMiB,images}
  }
}
})();
