/* Mill Weir • an instancing renderer for local WebGL 2 */
(() => {
'use strict'
const clamp=x=>Math.min(1,Math.max(0,x)),{sin,cos,PI}=Math;
window.createRenderer=canvas=>{
  const g=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});
  if(!g)throw Error('WebGL 2 unavailable. Open this file in Safari or Chrome with hardware acceleration enabled.');
  const tex=g.TEXTURE_2D,fb=g.FRAMEBUFFER,buf=g.ARRAY_BUFFER;
  const programs={};
  for(const [name,[vs,fs]] of Object.entries(shaders)){
    let p=g.createProgram();
    for(let [type,src] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){
      let s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);
      if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(name+' '+g.getShaderInfoLog(s));
      g.attachShader(p,s);g.deleteShader(s)
    }
    g.linkProgram(p);
    if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(name+' '+g.getProgramInfoLog(p));
    g.useProgram(p);
    ['ink','depthMap','grain','scene'].forEach((k,i)=>g.uniform1i(g.getUniformLocation(p,k),i));
    const uniforms=['eye','rt','up','fw','sun','sx','sy','env','weather','screen','beam','bulbs[0]'];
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
  let ink=texture(0,4096,4096),nextLabel=0;
  const noise=new Uint8Array(256*256*4),rand=G.rand(182018);
  for(let i=0;i<noise.length;i++)noise[i]=rand()*256;
  texture(2,256,256,false,noise,true);
  const label=document.createElement('canvas');label.width=256;label.height=64;
  const ctx=label.getContext('2d'),hex=n=>'#'+n.toString(16).padStart(6,'0');
  function uploadSigns(){
    g.activeTexture(g.TEXTURE0);g.bindTexture(tex,ink);
    for(;nextLabel<G.labels.length;nextLabel++){
      let [s,bg,fg]=G.labels[nextLabel];
      ctx.fillStyle=hex(bg);ctx.fillRect(0,0,256,64);
      ctx.font=(s.length>11?'600 43px ':'bold 47px ')+'Arial, sans-serif';
      ctx.fillStyle=hex(fg);ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(s,128,34,239);
      g.texSubImage2D(tex,0,(nextLabel%16)*256,(nextLabel>>4)*64,g.RGBA,g.UNSIGNED_BYTE,label)
    }
  }
  let W=0,H=0,S=0,color,depth,shadow,scene=g.createFramebuffer(),light=g.createFramebuffer();
  function resize(w,h,s){
    if(W!==w||H!==h){
      canvas.width=W=w;canvas.height=H=h;
      if(color){g.deleteTexture(color);g.deleteRenderbuffer(depth)}
      g.bindFramebuffer(fb,scene);color=texture(3,w,h);
      g.framebufferTexture2D(fb,g.COLOR_ATTACHMENT0,tex,color,0);
      depth=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,depth);
      g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT24,w,h);
      g.framebufferRenderbuffer(fb,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,depth)
    }
    if(S!==s){
      S=s;g.bindFramebuffer(fb,light);if(shadow)g.deleteTexture(shadow);shadow=texture(1,s,s,true);
      g.framebufferTexture2D(fb,g.DEPTH_ATTACHMENT,tex,shadow,0);
      g.drawBuffers([g.NONE]);g.readBuffer(g.NONE)
    }
  }
  const meshes={};
  for(const [name,data] of Object.entries(G.meshes)){
    const b=g.createBuffer();g.bindBuffer(buf,b);g.bufferData(buf,data,g.STATIC_DRAW);meshes[name]=b
  }
  let serial=0,calls=0,parts=0,bytes=0;
  const records=new Map();
  function batch(data,dynamic=false){
    const list=[];
    for(let k in data){
      let ar=data[k];if(!ar.length)continue;
      const vao=g.createVertexArray(),b=g.createBuffer();
      g.bindVertexArray(vao);g.bindBuffer(buf,meshes[k]);
      for(let i=0;i<2;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,24,i*12)}
      g.bindBuffer(buf,b);g.bufferData(buf,ar,dynamic?g.STREAM_DRAW:g.STATIC_DRAW);
      for(let i=2;i<6;i++){
        g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,64,(i-2)*16);g.vertexAttribDivisor(i,1)
      }
      bytes+=ar.byteLength;list.push({k,vao,b,n:ar.length/16,verts:G.meshes[k].length/6})
    }
    return {list,last:serial}
  }
  function release(record){
    for(let e of record.list){g.deleteVertexArray(e.vao);g.deleteBuffer(e.b);bytes-=e.n*64}
  }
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
    uploadSigns();
    let day=clamp(Math.min(hour-6.4,17.6-hour)/1.6);
    let sunAngle=PI*(hour-7)/10,sy=Math.max(.24,sin(sunAngle)*.81);
    let az=PI/2+PI*clamp((hour-7)/10),cx=cos(az),sz=sin(az),r=Math.sqrt(1-sy*sy);
    let f=1/Math.tan((view.fov||1.04)/2);
    let bulbs=new Float32Array(48);
    lights.slice(0,12).forEach((v,i)=>bulbs.set(v,i*4));
    let cloud=clamp(.17+rain*.79),enable=detail&&day>.06;
    let uni=[
      [x,y,z,far],[cos(yaw),0,sin(yaw),f*h/w],
      [-sin(yaw)*sin(pitch),cos(pitch),cos(yaw)*sin(pitch),f],
      [sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch),0],
      [sz*r,sy,-cx*r,0],[cx,0,sz,68],[-sz*sy,r,cx*sy,0],
      [day,(1-Math.abs(day-.51)*1.96)*clamp(1-rain),rain,time],
      [(2.05+rain*.98)/far,cloud,enable?1:0,0],[w,h,S,0],
      headlights||[0,0,0,0],bulbs
    ];
    function use(name){
      let {p,loc}=programs[name];g.useProgram(p);loc.forEach((l,i)=>{if(l)g.uniform4fv(l,uni[i])})
    }
    function draw(e){
      g.bindVertexArray(e.vao);g.drawArraysInstanced(g.TRIANGLES,0,e.verts,e.n);calls++;parts+=e.n
    }
    if(enable){
      g.bindFramebuffer(fb,light);g.viewport(0,0,S,S);g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);
      use('shadow');for(const e of all)if(e.k!=='shade'&&e.k!=='sign')draw(e)
    }
    g.bindFramebuffer(fb,scene);g.viewport(0,0,w,h);g.clear(g.DEPTH_BUFFER_BIT);
    g.disable(g.DEPTH_TEST);g.bindVertexArray(null);use('sky');g.drawArrays(g.TRIANGLES,0,3);
    g.enable(g.DEPTH_TEST);use('main');
    for(const e of all)if(e.k!=='shade')draw(e);
    g.enable(g.BLEND);g.depthMask(false);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ZERO,g.ONE);
    for(const e of all)if(e.k==='shade')draw(e);
    g.depthMask(true);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.bindVertexArray(null);
    g.bindFramebuffer(fb,null);use('post');g.drawArrays(g.TRIANGLES,0,3);
    release(dyn);
    return {calls,parts,bytes,labels:nextLabel}
  }
  return {frame,gl:g}
}
})();
