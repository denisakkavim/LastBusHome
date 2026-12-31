/* Mill Weir • an instancing renderer for local WebGL 2 */
(() => {
'use strict'
const clamp=x=>Math.min(1,Math.max(0,x)),{sin,cos,PI}=Math;
function indexMesh(data){
  const n=data.length/6;
  if(!n||n>65535)return {data}; // 0xffff is reserved for primitive restart
  // Compare all six words, including the normals, without converting
  // floats to text. Keep the first occurrence of every distinct vertex.
  const words=new Uint32Array(data.buffer,data.byteOffset,data.length);
  const packed=new Uint32Array(words.length),refs=new Uint16Array(n);
  const slots=new Uint16Array(2<<Math.ceil(Math.log2(n))),mask=slots.length-1;
  let count=0;
  for(let j=0;j<n;j++){
    const start=j*6;
    let key=0;
    for(let k=0;k<6;k++)key=Math.imul(key^(key>>>16)^words[start+k],0x9e3779b1);
    let at=(key^(key>>>16))&mask;
    // Zero marks an empty slot. A hash collision only costs another probe.
    while(slots[at]){
      const base=(slots[at]-1)*6;
      let k=0;
      while(k<6&&packed[base+k]===words[start+k])k++;
      if(k===6)break;
      at=(at+1)&mask
    }
    if(!slots[at]){
      for(let k=0;k<6;k++)packed[count*6+k]=words[start+k];
      slots[at]=++count
    }
    refs[j]=slots[at]-1
  }
  return count===n?{data}:{data:new Float32Array(packed.buffer,0,count*6),refs}
}
// Decode our own entrance views while the remaining game modules load.
const atlasImage=typeof Image==='function'&&window.foyerAtlas?new Image():null;
if(atlasImage)atlasImage.src=window.foyerAtlas;
window.createRenderer=canvas=>{
  const g=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});
  if(!g)throw Error('WebGL 2 unavailable. Open this file in Safari or Chrome with hardware acceleration enabled.');
  const tex=g.TEXTURE_2D,fb=g.FRAMEBUFFER,buf=g.ARRAY_BUFFER;
  // Queue all links before asking the driver for results. Shader
  // diagnostics are still available on the attached stages if a link fails.
  const programs={},pending=[];
  for(const [name,[vs,fs]] of Object.entries(shaders)){
    let p=g.createProgram();
    for(let [type,src] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){
      let s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);
      g.attachShader(p,s);g.deleteShader(s)
    }
    g.linkProgram(p);pending.push({name,p})
  }
  for(let {name,p} of pending){
    if(!g.getProgramParameter(p,g.LINK_STATUS)){
      const logs=g.getAttachedShaders(p).map(s=>g.getShaderInfoLog(s)).filter(Boolean);
      throw Error(name+' '+[...logs,g.getProgramInfoLog(p)].join(' '))
    }
    g.useProgram(p);
    ['ink','depthMap','grain','scene','distanceMap','reflection','middleInk','effects','palette','floorMap','moreInk','spill','turf','foyerViews'].forEach((k,i)=>g.uniform1i(g.getUniformLocation(p,k),i));
    const uniforms=['eye','rt','up','fw','sun','sx','sy','env','weather','screen','beam','bulbs[0]','room','tileInfo','spillOrigin','pane[0]'];
    programs[name]={p,loc:uniforms.map(n=>g.getUniformLocation(p,n))}
  }
  function texture(unit,w,h,depth=false,data=null,repeat=false){
    let t=g.createTexture();g.activeTexture(g.TEXTURE0+unit);g.bindTexture(tex,t);
    g.texImage2D(tex,0,depth?g.DEPTH_COMPONENT24:g.RGBA8,w,h,0,depth?g.DEPTH_COMPONENT:g.RGBA,depth?g.UNSIGNED_INT:g.UNSIGNED_BYTE,data);
    g.texParameteri(tex,g.TEXTURE_MIN_FILTER,depth?g.NEAREST:g.LINEAR);
    g.texParameteri(tex,g.TEXTURE_MAG_FILTER,depth?g.NEAREST:g.LINEAR);
    if(!repeat)for(let k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(tex,k,g.CLAMP_TO_EDGE);
    return t
  }
  // The room atlas decodes off the startup path. Until it arrives,
  // the one-pixel texture leaves the weathered door glass intact.
  const foyer=texture(13,1,1);
  function uploadRooms(){
    g.activeTexture(g.TEXTURE13);g.bindTexture(tex,foyer);
    g.texImage2D(tex,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,atlasImage);
    g.generateMipmap(tex);g.texParameteri(tex,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
  }
  if(atlasImage?.naturalWidth)uploadRooms();
  else atlasImage?.addEventListener('load',uploadRooms,{once:true});
  // One layer holds 16 × 64 labels at 256 × 64 pixels. Start with one,
  // then allocate one and finally two more without copying existing pages.
  const atlas=g.TEXTURE_2D_ARRAY,pigment=new Uint8Array(G.labelCapacity*4);
  const anisotropic=g.getExtension('EXT_texture_filter_anisotropic');
  let nextLabel=0,middle,extra;
  function pages(layers){
    const t=g.createTexture();g.bindTexture(atlas,t);
    g.texStorage3D(atlas,6,g.R8,4096,4096,layers);
    g.texParameteri(atlas,g.TEXTURE_MAX_LEVEL,5);
    g.texParameteri(atlas,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
    g.texParameteri(atlas,g.TEXTURE_MAG_FILTER,g.LINEAR);
    for(let k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(atlas,k,g.CLAMP_TO_EDGE);
    if(anisotropic)g.texParameterf(atlas,anisotropic.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(anisotropic.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    return t
  }
  g.activeTexture(g.TEXTURE0);
  const ink=pages(1);
  // Bind the first page to both reserve samplers until they fill. Unit 6
  // also holds an unsampled 2D depth target, separate from the array.
  g.activeTexture(g.TEXTURE6);g.bindTexture(atlas,ink);
  g.activeTexture(g.TEXTURE10);g.bindTexture(atlas,ink);

  const label=document.createElement('canvas');label.width=256;label.height=64;
  const ctx=label.getContext('2d',{willReadFrequently:true});
  const mip=new Uint8Array(256*64),palette=texture(8,64,G.labelCapacity/64);
  const noise=new Uint8Array(256*256*4),rand=G.rand(182018);
  for(let i=0;i<noise.length;i++)noise[i]=rand()*256;
  texture(2,256,256,false,noise,true);
  g.generateMipmap(tex);g.texParameteri(tex,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
  // One seamless patch of cut grass. Each texel carries brightness,
  // a straw tint and two components of the normal. Wrap all four
  // brush samples so that blades can curve across the tile edges.
  function lawn(){
    const size=512,data=new Uint8Array(size*size*4),r=G.rand(270918)
    data.fill(92)
    for(let i=0;i<23600;i++){
      let x=r()*size,y=r()*size
      const a=.65+sin(x*PI/32)+.71*cos(y*PI/16)+2.68*(r()-.5)+(r()<.17?PI:0)
      const dx=cos(a),dy=sin(a),len=5+Math.floor(r()*14)
      const hue=r()<.067?230:34+r()*88,light=117+r()*104
      const bend=(r()-.5)*.075
      for(let j=0;j<len;j++){
        const u=j/len
        const px=x+j*(dx-dy*bend*j),py=y+j*(dy+dx*bend*j)
        const ix=Math.floor(px),iy=Math.floor(py),sx=px-ix,sy=py-iy
        const value=light*(.42+.62*u),tip=Math.min(1,(1.-u)*2.31)
        for(let k=0;k<4;k++){
          const q=((((iy+(k>>1))&511)*512)+((ix+(k&1))&511))*4
          const w=tip*Math.min(1,1.64*(k&1?sx:1-sx)*(k&2?sy:1-sy))
          data[q]+=w*(value-data[q])
          data[q+1]+=w*(hue-data[q+1])
          data[q+2]+=w*(128-84*dy-data[q+2])
          data[q+3]+=w*(128+84*dx-data[q+3])
        }
      }
    }
    texture(12,size,size,false,data,true)
    g.generateMipmap(tex);g.texParameteri(tex,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)
    if(anisotropic)g.texParameterf(tex,anisotropic.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(anisotropic.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
  }
  lawn()
  // A trilinear local light field. One texel per metre and ten layers
  // per area, generated once per renderer from actual fixtures.
  const spill=g.createTexture(),volume=g.TEXTURE_3D;
  const {size,layers,data}=window.evening?.bake()||{size:1,layers:1,data:null};
  g.activeTexture(g.TEXTURE11);g.bindTexture(volume,spill);
  g.texImage3D(volume,0,g.RGBA8,size,size,layers,0,g.RGBA,g.UNSIGNED_BYTE,data);
  for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T,g.TEXTURE_WRAP_R])g.texParameteri(volume,k,g.CLAMP_TO_EDGE);
  for(const k of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(volume,k,g.LINEAR);
  function uploadTile(slot){
      // Reduce only the new sign, in-place, so a passing number plate
      // doesn't trigger a rebuild of the whole atlas.
      for(let level=0;level<6;level++){
        const w=256>>level,h=64>>level;
        if(level){
          let i=0;
          for(let y=0;y<h;y++)for(let x=0;x<w;x++){
            const t=y*4*w+2*x;
            mip[i++]=(mip[t]+mip[t+1]+mip[t+2*w]+mip[t+2*w+1]+2)>>2
          }
        }
        g.texSubImage3D(atlas,level,(slot%16)*w,((slot>>4)%64)*h,slot>=3072?1:0,w,h,1,g.RED,g.UNSIGNED_BYTE,mip)
      }
  }
  // A single developed contact print can change without any new labels.
  // Turn luminance into black ink on the existing warm paper material.
  let printed
  function refreshPrint(){
    const pic=G.print
    if(!pic||pic===printed||pic.slot>=nextLabel)return
    const {slot,src}=pic
    ctx.drawImage(src,0,0,256,64)
    const data=ctx.getImageData(0,0,256,64).data
    for(let i=0;i<mip.length;i++){
      const j=4*i
      mip[i]=255-((54*data[j]+183*data[j+1]+19*data[j+2])>>8)
    }
    g.activeTexture(slot<1024?g.TEXTURE0:slot<2048?g.TEXTURE6:g.TEXTURE10)
    g.bindTexture(atlas,slot<1024?ink:slot<2048?middle:extra)
    uploadTile(slot)
    printed=pic
  }
  function uploadSigns(){
    if(nextLabel===G.labels.length)return;
    const first=nextLabel>>6;
    g.activeTexture(extra?g.TEXTURE10:middle?g.TEXTURE6:g.TEXTURE0);g.bindTexture(atlas,extra||middle||ink);
    for(;nextLabel<G.labels.length;nextLabel++){
      if(nextLabel===1024){g.activeTexture(g.TEXTURE6);middle=pages(1)}
      if(nextLabel===2048){g.activeTexture(g.TEXTURE10);extra=pages(2)}
      let [s,bg,fg]=G.labels[nextLabel];
      pigment.set([fg>>16,(fg>>8)&255,fg&255,255],nextLabel*4);
      ctx.clearRect(0,0,256,64);
      ctx.font=G.labelTypeface?.(s,bg,fg)||(s.length>11?'600 43px ':'bold 47px ')+'Arial, sans-serif';
      ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(s,128,34,239);
      const src=ctx.getImageData(0,0,256,64).data;
      for(let i=0;i<mip.length;i++)mip[i]=src[4*i+3];
      uploadTile(nextLabel)
    }
    g.activeTexture(g.TEXTURE8);g.bindTexture(tex,palette);
    const end=Math.ceil(nextLabel/64);
    g.texSubImage2D(tex,0,0,first,64,end-first,g.RGBA,g.UNSIGNED_BYTE,pigment.subarray(first*256,end*256))
  }
  let fx=g.createFramebuffer(),fxColour,fxW,fxH;
  let W=0,H=0,S=0,M=0,N=0,mirrorColour,mirrorDepth,mirror=g.createFramebuffer(),color,depth,shadow,scene=g.createFramebuffer(),light=g.createFramebuffer();
  // Rendering into a texture means the canvas antialias switch alone
  // cannot smooth geometry. Resolve colour AND depth for the contact pass.
  const ms=g.createFramebuffer(),rb=g.RENDERBUFFER;
  const depthModes=g.getInternalformatParameter(rb,g.DEPTH_COMPONENT24,g.SAMPLES);
  const modes=Array.from(g.getInternalformatParameter(rb,g.RGBA8,g.SAMPLES))
    .filter(n=>n>1&&n<=4&&depthModes.includes(n)).sort((a,b)=>a-b);
  let samples=0,targets=[];
  function resize(w,h,s){
    const count=s===1?0:(s>1600?modes[modes.length-1]:modes[0])||0;
    if(W!==w||H!==h||S!==s){
      g.bindFramebuffer(fb,ms);
      for(const t of targets)g.deleteRenderbuffer(t);
      targets=[];samples=count;
      if(samples){
        for(let [format,point] of [[g.RGBA8,g.COLOR_ATTACHMENT0],[g.DEPTH_COMPONENT24,g.DEPTH_ATTACHMENT]]){
          let b=g.createRenderbuffer();targets.push(b);
          g.bindRenderbuffer(rb,b);
          g.renderbufferStorageMultisample(rb,samples,format,w,h);
          g.framebufferRenderbuffer(fb,point,rb,b)
        }
        g.bindRenderbuffer(rb,null);
        if(g.checkFramebufferStatus(fb)!==g.FRAMEBUFFER_COMPLETE)samples=0
      }
    }
    if(W!==w||H!==h){
      canvas.width=W=w;canvas.height=H=h;
      if(color){g.deleteTexture(color);g.deleteTexture(depth)}
      if(fxColour)g.deleteTexture(fxColour);
      g.bindFramebuffer(fb,fx);
      fxColour=texture(7,fxW=Math.ceil(w*.5),fxH=Math.ceil(h*.5));
      g.framebufferTexture2D(fb,g.COLOR_ATTACHMENT0,tex,fxColour,0);
      g.bindFramebuffer(fb,scene);color=texture(3,w,h);
      g.framebufferTexture2D(fb,g.COLOR_ATTACHMENT0,tex,color,0);
      depth=texture(4,w,h,true);
      g.framebufferTexture2D(fb,g.DEPTH_ATTACHMENT,tex,depth,0)
    }
    // Share one world-space plane at street level. Half size on Fine,
    // third size on Balanced. Keep the texture complete on Economy.
    const mw=s===1?1:Math.ceil(w/(s>1600?2:3)),mh=s===1?1:Math.ceil(h/(s>1600?2:3));
    if(M!==mw||N!==mh){
      M=mw;N=mh;
      if(mirrorColour){g.deleteTexture(mirrorColour);g.deleteTexture(mirrorDepth)}
      g.bindFramebuffer(fb,mirror);mirrorColour=texture(5,M,N);
      g.framebufferTexture2D(fb,g.COLOR_ATTACHMENT0,tex,mirrorColour,0);
      mirrorDepth=texture(6,M,N,true);
      g.framebufferTexture2D(fb,g.DEPTH_ATTACHMENT,tex,mirrorDepth,0);
    }
    if(S!==s){
      S=s;g.bindFramebuffer(fb,light);if(shadow)g.deleteTexture(shadow);shadow=texture(1,s,s,true);
      g.texParameteri(tex,g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE);
      g.texParameteri(tex,g.TEXTURE_COMPARE_FUNC,g.LEQUAL);
      g.texParameteri(tex,g.TEXTURE_MIN_FILTER,g.LINEAR);
      g.texParameteri(tex,g.TEXTURE_MAG_FILTER,g.LINEAR);
      g.framebufferTexture2D(fb,g.DEPTH_ATTACHMENT,tex,shadow,0);
      g.drawBuffers([g.NONE]);g.readBuffer(g.NONE)
    }
  }
  // World-space contact masks live in a single two-dimensional tile.
  // Reprojecting onto the ground keeps shadows attached across the kerb,
  // on sloping roads, and on either side of the reflection boundary.
  const floorFbo=g.createFramebuffer(),floorTexture=g.createTexture(),floorVA=g.createVertexArray(),floorBuffer=g.createBuffer();
  const gridSize=1280,metres=56;
  g.bindFramebuffer(fb,floorFbo);g.activeTexture(g.TEXTURE9);g.bindTexture(tex,floorTexture);
  g.texStorage2D(tex,1,g.R8,gridSize,gridSize);
  for(const k of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(tex,k,g.LINEAR);
  for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(tex,k,g.CLAMP_TO_EDGE);
  g.framebufferTexture2D(fb,g.COLOR_ATTACHMENT0,tex,floorTexture,0);
  const floorReady=g.checkFramebufferStatus(fb)===g.FRAMEBUFFER_COMPLETE;
  g.bindVertexArray(floorVA);g.bindBuffer(buf,floorBuffer);
  for(let i=0;i<2;i++){
    g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,32,i*16);g.vertexAttribDivisor(i,1)
  }
  g.bindVertexArray(null);
  let inked=new Float32Array(1024*8);
  // Record the footprint of low walls, steps, shop counters and posts
  // once per cell. Rebuild just the moving footprints on subsequent frames.
  function footprints(k,ar,dynamic){
    if(dynamic?k!=='trainer'&&k!=='road_rubber'&&k!=='shade':k!=='box'&&k!=='cyl'&&k!=='shade')return;
    const list=[];
    for(let i=0;i<ar.length;i+=16){
      let x=ar[i+12],y=ar[i+13],z=ar[i+14],id=ar[i+15];
      let ax=ar[i],az=ar[i+2],w=Math.hypot(ax,az);
      if(w<.0001)continue;
      ax/=w;az/=w;
      let d=Math.hypot(ar[i+8],ar[i+10]);
      let halfW,halfD,fade,strength;
      if(k==='trainer'){
        if(ar[i+5]>.53||y>.45)continue;
        const lift=clamp((y-.14)/.31);
        x+=az*.045;z-=ax*.045;
        halfW=.063;halfD=.108;fade=.118+.179*lift;strength=.846*(1.-lift)
      }else if(k==='road_rubber'){
        halfW=.117;halfD=.121;fade=.248;strength=.921
      }else if(k==='shade'){
        if(d>1.48*w&&dynamic){ // body, excluding the broad axle decals
          halfW=w*.3;halfD=d*.31;fade=.576;strength=.785
        }else if(w>.69&&w<.77&&d>.68&&d<.75){ // soft bounce under a walker
          halfW=.052;halfD=.06;fade=.461;strength=.397
        }else if(dynamic&&Math.abs(y-.032)<.002)continue;
        else{
          halfW=.076*w;halfD=.076*d;fade=Math.min(w,d)*.48;strength=.418
        }
      }else{
        let h=Math.abs(ar[i+5]),bottom=y-.5*h;
        if(h<.224||bottom>.249||y+.5*h<.16||d<.042||w<.042||Math.abs(ar[i+1])+Math.abs(ar[i+9])>.074)continue;
        if(id===13||id===14||id===15||id===16||id===11||id===5||id===9||id===17)continue;
        let mass=Math.min(1.,Math.sqrt(w*d)*.9,h*.577);
        halfW=w*.49;halfD=d*.49;fade=.177+.855*mass;strength=.43+.126*mass
      }
      list.push(x,z,ax,az,halfW,halfD,fade,strength)
    }
    return list.length?new Float32Array(list):null
  }
  function drawFloor(all,center){
    let n=0;
    for(const e of all){
      const t=e.footprints;
      if(!t||!e.shadow)continue;
      for(let i=0;i<t.length;i+=8){
        const r=metres*.5+t[i+4]+t[i+5]+t[i+6];
        if(Math.abs(t[i]-center[0])>r||Math.abs(t[i+1]-center[1])>r)continue;
        if(n+8>inked.length){let old=inked;inked=new Float32Array(inked.length*2);inked.set(old)}
        for(let j=0;j<8;j++)inked[n++]=t[i+j]
      }
    }
    g.bindFramebuffer(fb,floorFbo);g.viewport(0,0,gridSize,gridSize);
    g.disable(g.DEPTH_TEST);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendEquation(g.MAX);
    g.bindVertexArray(floorVA);g.bindBuffer(buf,floorBuffer);
    if(n){
      g.bufferData(buf,inked,g.STREAM_DRAW,0,n);
      g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n/8);calls++;parts+=n/8
    }
    g.bindVertexArray(null);g.blendEquation(g.FUNC_ADD);g.disable(g.BLEND)
  }
  const meshes={},indices={},reach={};
  for(const [name,source] of Object.entries(G.meshes)){
    const {data,refs}=indexMesh(source);
    const b=g.createBuffer();g.bindBuffer(buf,b);g.bufferData(buf,data,g.STATIC_DRAW);meshes[name]=b;
    let m=.53;
    for(let j=0;j<data.length;j+=6)m=Math.max(m,Math.abs(data[j]),Math.abs(data[j+1]),Math.abs(data[j+2]));
    reach[name]=m;
    if(!refs)continue;
    indices[name]=g.createBuffer();
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,indices[name]);g.bufferData(g.ELEMENT_ARRAY_BUFFER,refs,g.STATIC_DRAW)
  }
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,null);
  let serial=0,calls=0,parts=0,bytes=0,movingBytes=0;
  const horizon=skyline.build(g);bytes+=horizon.bytes;
  const records=new Map(),moving=new Map();
  function batch(data,dynamic=false){
    const list=[];
    for(let k in data){
      let ar=data[k];if(!ar.length)continue;
      // One streaming buffer and VAO per moving mesh. Replace the instance
      // data every frame, retaining the layout and the shared index binding.
      const cached=dynamic&&moving.get(k);
      if(cached){
        g.bindBuffer(buf,cached.b);g.bufferData(buf,ar,g.STREAM_DRAW);
        movingBytes+=ar.byteLength-cached.n*64;
        cached.n=ar.length/16;cached.footprints=footprints(k,ar,true);
        list.push(cached);continue
      }
      const vao=g.createVertexArray(),b=g.createBuffer();
      g.bindVertexArray(vao);g.bindBuffer(buf,meshes[k]);
      if(indices[k])g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,indices[k]);
      for(let i=0;i<2;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,24,i*12)}
      g.bindBuffer(buf,b);g.bufferData(buf,ar,dynamic?g.STREAM_DRAW:g.STATIC_DRAW);
      for(let i=2;i<6;i++){
        g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,64,(i-2)*16);g.vertexAttribDivisor(i,1)
      }
      // A conservative box for every static mesh batch. Used to avoid
      // drawing the back of the street in both the direct and reflected view.
      let bounds,water=false,shops,lanterns;
      if(!dynamic){
        let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity,top=-Infinity;
        for(let i=0;i<ar.length;i+=16){
          const a=Math.abs;
          if(ar[i+15]===16)water=true;
          if(ar[i+15]===8&&Math.abs(ar[i+13]-5.61)<.025)
            (lanterns||(lanterns=[])).push([ar[i+12],ar[i+13],ar[i+14],1.8]);
          if(ar[i+15]===21){
            // Exitant light from a lit display, just outside the glass.
            // Keep the data on the static batch, never scan it per pixel.
            let sx=ar[i+8],sz=ar[i+10],step=1.22/(Math.hypot(sx,sz)||1);
            (shops||(shops=[])).push([ar[i+12]-sx*step,1.95,ar[i+14]-sz*step,.94])
          }
          let cx=ar[i+12],cz=ar[i+14],m=reach[k];
          let rx=m*(a(ar[i])+a(ar[i+4])+a(ar[i+8])),rz=m*(a(ar[i+2])+a(ar[i+6])+a(ar[i+10]));
          x0=Math.min(x0,cx-rx);x1=Math.max(x1,cx+rx);
          z0=Math.min(z0,cz-rz);z1=Math.max(z1,cz+rz);
          top=Math.max(top,ar[i+13]+m*(a(ar[i+1])+a(ar[i+5])+a(ar[i+9])))
        }
        bounds={x:(x0+x1)*.5,z:(z0+z1)*.5,r:Math.hypot(x1-x0,z1-z0)*.5,top}
      }
      const item={k,vao,b,n:ar.length/16,verts:G.meshes[k].length/6,bounds,water,shops,lanterns,footprints:footprints(k,ar,dynamic)};
      if(dynamic){moving.set(k,item);movingBytes+=ar.byteLength}
      else bytes+=ar.byteLength;
      list.push(item)
    }
    return {list,last:serial}
  }
  function release(record){
    for(let e of record.list){g.deleteVertexArray(e.vao);g.deleteBuffer(e.b);bytes-=e.n*64}
  }
  const dryPane=new Float32Array(24);
  function frame(view,groups,dynamic){
    const {x,y,z,yaw,pitch,hour,rain,time,far,detail,w,h,lights=[],headlights}=view;
    serial++;calls=parts=0;
    resize(w,h,[1,1536,2560][detail]);
    let all=[];
    for(let group of groups){
      let rec=records.get(group);
      if(!rec){rec=batch(group);records.set(group,rec)}
      rec.last=serial;all.push(...rec.list)
    }
    const dyn=batch(dynamic,true);all.push(...dyn.list);
    if(serial%40===1)for(const [key,r] of records)if(serial-r.last>100){release(r);records.delete(key)}
    uploadSigns();refreshPrint();
    let day=clamp(Math.min(hour-6.4,17.6-hour)/1.84);
    let sunAngle=PI*(hour-7)/10,sy=Math.max(.09,sin(sunAngle)*.67);
    let az=PI/2+PI*clamp((hour-7)/10),cx=cos(az),sz=sin(az),r=Math.sqrt(1-sy*sy);
    let f=1/Math.tan((view.fov||1.04)/2);
    let bulbs=new Float32Array(64);
    // Place the halo on the lantern head, offset from its pavement pole.
    const lanterns=[];
    if(!view.indoor&&lights.length)for(let e of all)if(e.lanterns)lanterns.push(...e.lanterns);
    lights.slice(0,12).forEach((v,i)=>{
      const head=v[1]===5.5&&lanterns.find(o=>(o[0]-v[0])**2+(o[2]-v[2])**2<1);
      bulbs.set(head||v,i*4)
    });
    let cloud=clamp(.17+rain*.79),enable=detail&&day>.06&&view.indoor!==1;
    // Horizontal culling remains conservative with pitch. A single
    // polyline of tarmac may be much larger than its containing cell.
    const dx=sin(yaw),dz=-cos(yaw),tanW=w/(f*h),tanH=1/f;
    const side=cos(pitch)-tanH*Math.abs(sin(pitch));
    const limit=Math.hypot(tanW,side),span=54;
    let nearWater=false;
    for(const e of all){
      const b=e.bounds;
      if(!b){e.visible=e.shadow=e.casts=e.mirror=true;continue}
      const u=b.x-x,v=b.z-z;
      const ahead=u*dx+v*dz,across=Math.abs(u*dz-v*dx);
      const dist=Math.hypot(u,v)-b.r;
      e.visible=side<=0||ahead>-b.r&&across*side<ahead*tanW+b.r*limit;
      e.shadow=dist<158;
      // Project into the horizontal axis of the sun map. Allow for texel
      // snapping and leave the ground contact pass independent of the sun.
      e.casts=e.shadow&&Math.abs(u*cx+v*sz)<=span+.2+b.r;
      e.mirror=e.visible&&b.top>.12&&dist<204;
      if(e.k==='tri'&&dist<120&&e.visible&&e.water)nearWater=true
    }
    let count=Math.min(12,lights.length);
    if(detail&&day<.966&&!view.indoor){
      const candidates=[],chosen=[];
      for(let e of all)if(e.shops&&e.visible)for(let l of e.shops){
        let d=(l[0]-x)**2+(l[2]-z)**2;
        if(d<1156)candidates.push([d,l])
      }
      candidates.sort((a,b)=>a[0]-b[0]);
      for(let [d,l] of candidates){
        if(chosen.some(m=>(m[0]-l[0])**2+(m[2]-l[2])**2<14))continue;
        chosen.push(l);
        bulbs.set(l,16*3+4*(chosen.length-1));
        if(chosen.length===4)break
      }
      if(chosen.length)count=12+chosen.length
    }
    const reflect=detail>0&&!view.indoor&&y>.19&&(rain>.18||nearWater);
    const texelSize=2*span/S;
    // Quantise the sunlight origin on its own texel grid, otherwise
    // detailed shadows shimmer while the player moves past a railing.
    let snap=t=>t-Math.round(t/texelSize)*texelSize;
    const useFloor=floorReady&&detail>0&&!view.indoor;
    const quantise=value=>Math.round(value*gridSize/metres)*metres/gridSize;
    const patch=[quantise(x),quantise(z),1/metres,useFloor?1:0];
    const room=[view.indoor||0,reflect?1:0,0,count];
    let uni=[
      [x,y,z,far],[cos(yaw),0,sin(yaw),f*h/w],
      [-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch),f],
      [sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch),hour],
      [sz*r,sy,-cx*r,snap(cx*x+sz*z)],[cx,0,sz,span],[-sz*sy,r,cx*sy,snap(-sz*sy*x+r*y+cx*sy*z)],
      [day,clamp(1.21-Math.abs(day-.52)*2.12)*clamp(1-rain*.46)*clamp(day*5.),rain,time],
      [(2.05+rain*.98)/far,cloud,enable?1:0,detail],[w,h,S,view.interior?1:0],
      headlights||[0,0,0,0],bulbs,room,patch,window.evening?.origin(view)||[0,0,0,0],view.pane||dryPane
    ];
    function use(name){
      let {p,loc}=programs[name];g.useProgram(p);loc.forEach((l,i)=>{if(l)g.uniform4fv(l,uni[i])})
    }
    function draw(e){
      g.bindVertexArray(e.vao);
      if(indices[e.k])g.drawElementsInstanced(g.TRIANGLES,e.verts,g.UNSIGNED_SHORT,0,e.n);
      else g.drawArraysInstanced(g.TRIANGLES,0,e.verts,e.n);
      calls++;parts+=e.n
    }
    function backdrop(){
      if(!view.indoor){
        use('horizon')
        horizon.draw(draw,x,z,dx,dz,side,tanW,limit)
      }
      g.bindVertexArray(null);use('sky');g.drawArrays(g.TRIANGLES,0,3)
    }
    if(useFloor){use('floorTile');drawFloor(all,patch)}
    if(enable){
      g.bindFramebuffer(fb,light);g.viewport(0,0,S,S);g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);
      use('shadow');for(const e of all)if(e.casts&&e.k!=='shade'&&e.k!=='sign')draw(e)
    }
    if(reflect){
      room[2]=1;
      g.bindFramebuffer(fb,mirror);g.viewport(0,0,M,N);
      // Only the lower view can contribute to ground reflections. Leave
      // a guard band above the horizon for ripples and crests in roads.
      g.enable(g.SCISSOR_TEST);g.scissor(0,0,M,Math.ceil(N*clamp(.647-Math.tan(pitch)*f*.5)));
      g.clear(g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);use('main');
      for(const e of all)if(e.mirror&&e.k!=='shade')draw(e);
      backdrop();
      g.disable(g.SCISSOR_TEST);
      g.invalidateFramebuffer(fb,[g.DEPTH_ATTACHMENT]);
      room[2]=0;
    }
    g.bindFramebuffer(fb,samples?ms:scene);g.viewport(0,0,w,h);g.clear(g.DEPTH_BUFFER_BIT);
    g.enable(g.DEPTH_TEST);use('main');
    for(const e of all)if(e.visible&&e.k!=='shade')draw(e);
    // Shade clouds only where opaque geometry left a gap.
    backdrop();use('main');
    if(!useFloor){
      g.enable(g.BLEND);g.depthMask(false);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ZERO,g.ONE_MINUS_SRC_ALPHA);
      for(const e of all)if(e.visible&&e.k==='shade')draw(e);
      g.depthMask(true);g.disable(g.BLEND);g.bindVertexArray(null)
    }
    g.disable(g.DEPTH_TEST);
    if(samples){
      g.bindFramebuffer(g.DRAW_FRAMEBUFFER,scene);
      g.blitFramebuffer(0,0,w,h,0,0,w,h,g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT,g.NEAREST);
      g.invalidateFramebuffer(g.READ_FRAMEBUFFER,[g.COLOR_ATTACHMENT0,g.DEPTH_ATTACHMENT])
    }
    if(detail){
      g.bindFramebuffer(fb,fx);g.viewport(0,0,fxW,fxH);
      use('contact');g.drawArrays(g.TRIANGLES,0,3);
      g.viewport(0,0,w,h)
    }
    g.bindFramebuffer(fb,null);use('post');g.drawArrays(g.TRIANGLES,0,3);
    return {calls,parts,bytes,movingBytes,movingMeshes:moving.size,labels:nextLabel,samples}
  }
  return {frame,gl:g,atlasImage}
}
window.createRenderer.indexMesh=indexMesh;
})();
