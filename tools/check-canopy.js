// node tools/check-canopy.js
// Read actual main and shadow vertex varyings through WebGL transform feedback.
// The game is local and the browser profile belongs to this single check.
'use strict'
function probe(){
  const g=document.createElement('canvas').getContext('webgl2')
  function assert(ok,msg){if(!ok)throw Error(msg)}
  assert(g,'WebGL2 required')
  assert(shaders.main[1].includes('foliage(local,span,unitRay)')&&
    shaders.shadow[1].includes('foliage(patchUV.xy,patchUV.zw,location3)'),'Wrong leaf coordinates')
  const quad='#version 300 es\nprecision highp float; out vec4 color; void main(){color=vec4(1.);}'
  function build(name,variables){
    const program=g.createProgram()
    const vs=shaders[name][0].replace('void main(){','void actual(){')+'\nout vec4 projected;\nvoid main(){actual();projected=gl_Position;}'
    for(const [type,source] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,quad]]){
      const sh=g.createShader(type)
      g.shaderSource(sh,source);g.compileShader(sh)
      assert(g.getShaderParameter(sh,g.COMPILE_STATUS),g.getShaderInfoLog(sh))
      g.attachShader(program,sh)
    }
    g.transformFeedbackVaryings(program,variables,g.INTERLEAVED_ATTRIBS)
    g.linkProgram(program)
    assert(g.getProgramParameter(program,g.LINK_STATUS),g.getProgramInfoLog(program))
    return program
  }
  const p=build('main',['pos','sc','unitRay','projected']),q=build('shadow',['location3','projected'])
  G.begin()
  worldArt.tree(-63.9,-162,8.43,98344,0)
  worldArt.tree(-75,-168,12.77,242399,0)
  // A low shrub and a high solid crown must stay still, even outdoors.
  G.tri([-66,1,-155],[-65,1,-154],[-67,2,-155],0x005500,'leaf')
  G.ball(-66,10,-155,3,3,3,0x006600,'leaf')
  const sample=G.end()
  let N=0
  const vertexInstance=[]
  const bind=(array,start,n,size,stride,divisor)=>{
    const b=g.createBuffer()
    g.bindBuffer(g.ARRAY_BUFFER,b)
    g.bufferData(g.ARRAY_BUFFER,array,g.STATIC_DRAW)
    for(let j=0;j<n;j++){
      const idx=start+j
      g.enableVertexAttribArray(idx)
      g.vertexAttribPointer(idx,size,g.FLOAT,false,stride,4*size*j)
      g.vertexAttribDivisor(idx,divisor)
    }
  }
  const chunks=['tri','knuckle','ball'].map(key=>{
    const vao=g.createVertexArray();g.bindVertexArray(vao)
    bind(G.meshes[key],0,2,3,24,0)
    bind(sample[key],2,4,4,64,1)
    const count=G.meshes[key].length/6,instances=sample[key].length/16
    N+=count*instances
    for(let i=0;i<instances;i++){
      const D=sample[key].subarray(i*16,i*16+16)
      const item={key,mat:D[15],h:D[13]+(D[1]+D[5])/3}
      for(let j=0;j<count;j++)vertexInstance.push(item)
    }
    return {vao,count,instances}
  })
  const buf=g.createBuffer();g.bindBuffer(g.TRANSFORM_FEEDBACK_BUFFER,buf)
  g.bufferData(g.TRANSFORM_FEEDBACK_BUFFER,N*13*4,g.STREAM_READ)
  const tf=g.createTransformFeedback()
  g.bindTransformFeedback(g.TRANSFORM_FEEDBACK,tf)
  g.bindBufferBase(g.TRANSFORM_FEEDBACK_BUFFER,0,buf)
  g.enable(g.RASTERIZER_DISCARD)
  function draw(program,t,w,mirror=0,inside=0,far=0){
    g.useProgram(program)
    for(const [key,values] of Object.entries({
     eye:[-64+far,1.54,-148,334],rt:[1,0,0,1.25],up:[0,1,0,1.57],fw:[0,0,-1,0],
     sun:[.28,.77,.56,0],sx:[.894,0,-.447,64],sy:[-.34,.618,-.688,0],
     env:[.7,.4,w,t],room:[inside,1,mirror,0]
    }))g.uniform4fv(g.getUniformLocation(program,key),values)
    const out=new Float32Array(N*(program===p?13:7))
    g.beginTransformFeedback(g.POINTS)
    for(const chunk of chunks){
      g.bindVertexArray(chunk.vao)
      g.drawArraysInstanced(g.POINTS,0,chunk.count,chunk.instances)
    }
    g.endTransformFeedback()
    g.getBufferSubData(g.TRANSFORM_FEEDBACK_BUFFER,0,out)
    assert(!g.getError()&&out.every(Number.isFinite),'GL output error')
    return out
  }
  const still=draw(p,0,0,0,1),distant=draw(p,0,0,0,0,147)
  let vertices=0,moved=0,maskOffsets=0,high=0,shade=0,wood=0,mirror=0,far=0,low=0,offset=0
  let step=0,rigid=0
  for(let j=0;j<32;j++){
    const t=j<24?j*.227:[6.27,6.50,7.12,7.91,99.1,600.234,3600,10800][j-24],wet=j%2
    const world=draw(p,t,wet),reflection=draw(p,t,wet,1),shadow=draw(q,t,wet)
    const next=draw(p,t+1/60,wet)
    for(let i=0;i<N;i++){
      const {key,mat,h}=vertexInstance[i],m=i*13,s=i*7
      const delta=Math.hypot(world[m]-still[m],world[m+1]-still[m+1],world[m+2]-still[m+2])
      step=Math.max(step,Math.hypot(next[m]-world[m],next[m+1]-world[m+1],next[m+2]-world[m+2]))
      // A spray can translate. All three corners must get the same offset.
      if(key==='tri'&&i%3)for(let k=0;k<3;k++)
        rigid=Math.max(rigid,Math.abs((world[m+k]-still[m+k])-(world[m+k-13]-still[m+k-13])))
      if(key!=='tri'||mat!==11)wood=Math.max(wood,delta)
      if(h<=1.9)low=Math.max(low,delta)
      if(delta>.0005)moved++
      high=Math.max(high,delta);vertices++
      for(let k=0;k<3;k++){
        if(mat===11)maskOffsets=Math.max(maskOffsets,Math.abs(world[m+6+k]-shadow[s+k]))
        offset=Math.max(offset,Math.abs(still[m+k]-shadow[s+k]))
        far=Math.max(far,Math.abs((distant[m+k]-still[m+k])))
        mirror=Math.max(mirror,Math.abs(reflection[m+k]-world[m+k]))
        shade=Math.max(shade,Math.abs(world[m+3+k]-(shadow[s+3+k]*.5+.5)))
      }
    }
  }
  assert(step>.0002&&step<.0045&&rigid<.00003,'Leaf shear or jump '+step+' '+rigid)
  assert(high>.04&&high<.1&&moved>1000,'No foliage motion or excessive movement')
  assert(Math.max(maskOffsets,low,wood,mirror,shade,far,offset)<.00003,'Pass mismatch '+JSON.stringify({maskOffsets,low,wood,mirror,shade,far,offset}))
  document.body.dataset.canopy=encodeURIComponent(JSON.stringify({
    vertices,moved,high,step,rigid,maskOffsets,low,wood,mirror,shade,far,offset
  }))
}
{
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),home=path.join(root,'.work','canopy'),file=path.join(home,'test.html')
  fs.mkdirSync(home,{recursive:true})
  const launch=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
    .replace('try{game.start()}',()=>'window.runTests='+probe+';try{game.start()}')
  fs.writeFileSync(file,launch)
  const result=require('node:child_process').spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(home,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--disable-extensions','--no-first-run',
    '--no-default-browser-check','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--disable-features=OptimizationHints,MediaRouter','--window-size=960,600','--virtual-time-budget=1400',
    '--dump-dom',pathToFileURL(file).href+'?test=1&clean'
  ],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024})
  if(result.error)throw result.error
  const evidence=result.stdout.match(/data-canopy="([^"]+)"/)?.[1]
  if(!evidence||result.status||!result.stdout.includes('id="fault" hidden'))
    throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500))
  console.log('Canopy',JSON.parse(decodeURIComponent(evidence)))
}
