// node tools/check-windscreen.js [--bench] [--wide]
// An offline, isolated launch. Compare the very same street frame with
// the post pass repeated without drops, preserving moving traffic and sky.
'use strict'
function inspect(){
 const S=game,g=S.renderer.gl,PI=Math.PI,report=[]
 const dry=new Float32Array(24)
 const {sin,cos,min,abs,hypot,atan2,acos,floor}=Math
 const fract=x=>x-floor(x)
 function check(ok,msg){if(!ok)throw Error(msg)}
 function read(){
   const w=g.drawingBufferWidth,h=g.drawingBufferHeight,bytes=new Uint8Array(w*h*4)
   g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,bytes)
   return bytes
 }
 // Copy the actual opaque depth from the just-completed scene. WebGL 2
 // has no portable depth readPixels, so encode it in tenths of a mm.
 const depth=g.createProgram()
 for(const [type,source] of [[g.VERTEX_SHADER,
    'void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.); }'],
    [g.FRAGMENT_SHADER,'uniform sampler2D d;out vec4 c;void main(){float z=texelFetch(d,ivec2(gl_FragCoord.xy),0).r;float p=min(65535.,round(1000.05/(1.00005-z)));c=vec4(mod(p,256.),floor(p/256.),0.,255.)/255.;}']]){
    const sh=g.createShader(type)
    g.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+source)
    g.compileShader(sh)
    check(g.getShaderParameter(sh,g.COMPILE_STATUS),g.getShaderInfoLog(sh))
    g.attachShader(depth,sh)
 }
 g.linkProgram(depth)
 check(g.getProgramParameter(depth,g.LINK_STATUS),g.getProgramInfoLog(depth))
 function compare(name,expect=true){
   const v=S.view,p=v.pane
   const program=g.getParameter(g.CURRENT_PROGRAM),loc=g.getUniformLocation(program,'pane[0]')
   check(loc&&p&&p.length===24&&p.every(Number.isFinite),'No pane for '+name)
   const w=g.drawingBufferWidth,h=g.drawingBufferHeight
   const wet=read()
   g.uniform4fv(loc,dry);g.drawArrays(g.TRIANGLES,0,3)
   const clear=read()
   g.useProgram(depth)
   g.uniform1i(g.getUniformLocation(depth,'d'),g.getUniform(program,g.getUniformLocation(program,'distanceMap')))
   g.drawArrays(g.TRIANGLES,0,3)
   const raw=read()
   g.useProgram(program)
   g.uniform4fv(loc,p)
   g.drawArrays(g.TRIANGLES,0,3)
   check(!g.getError()&&!g.isContextLost(),'WebGL error '+name)
   const cp=cos(v.pitch),sp=sin(v.pitch),cy=cos(v.yaw),sy=sin(v.yaw),t=Math.tan(v.fov/2)
   let beads=0,corners=0,near=0,miss=0,fresh=0,rewet=0
   for(let i=0;i<wet.length;i+=4){
     if(wet[i]===clear[i]&&wet[i+1]===clear[i+1]&&wet[i+2]===clear[i+2])continue
     beads++
     const x=(2*((i/4)%w)+1-w)*t/h,y=(2*floor(i/4/w)+1-h)*t/h
     const X=x*cy+sy*(cp-sp*y),Y=sp+y*cp,Z=x*sy-cy*(cp-sp*y)
     const dot=n=>p[n]*X+p[n+1]*Y+p[n+2]*Z
     const distance=-p[11]/dot(8)
     const u=p[3]+distance*dot(0),r=p[7]+distance*dot(4)
     if(distance<0||r<-.0001||r>p[14]+.0001||abs(u)>p[12]+(p[13]-p[12])*r/p[14]+.0001)miss++
     if(distance>(raw[i]+raw[i+1]*256)*.0001)near++
     if(p[15]<0)continue
     // From both pivots recover the most recent crossing time.
     let age=1
     for(let j of [16,20]){
       const dx=p[j]-u/p[12],dy=(r-.014)/p[12]
       const a=(atan2(dy,dx)-p[j+2])/p[j+3]
       if(dy<=0||a<0||a>1||hypot(dx,dy)<.171||hypot(dx,dy)>p[j+1])continue
       const cross=acos(1-2*a)/(2*PI)
       age=min(age,fract(p[15]+cross),fract(p[15]-cross))
     }
     if(age<.013)fresh++
     else if(age<1)rewet++
     else corners++
   }
   check(!miss&&!near&&!fresh,'Outside glass / in front of blades / freshly swept '+name+' '+[miss,near,fresh])
   check(expect?beads>15:beads===0,name+' changed pixels '+beads)
   report.push({name,w,h,beads,corners,rewet})
 }
 const pixo=world.parked[0]
 function stage(type,hour,rain,ticks,yaw=0,pitch=-.045,detail=1,parade=false){
   const q=parade?atlas.pixo:{x:961.58086,z:-5786.09761,yaw:1.00018}
   S.warp(q,q.yaw)
   const c=pixo
   Object.assign(c,{...q,type,speed:0,steer:0,running:true,parked:false,lights:true})
   Object.assign(S,{car:c,hour,rain,autoRain:false,rainTarget:rain,first:true,yaw:c.yaw+yaw,pitch,detail,look:100})
   for(let i=0;i<ticks;i++)S.update(1/60)
   S.render()
 }
 const take=S.query.get('plate')
 if(S.query.has('bench')){
   const frame=S.renderer.frame,pixel=new Uint8Array(4)
   let glass=true
   S.renderer.frame=(v,...args)=>{
     if(!glass)v.pane=null
     return frame(v,...args)
   }
   function timed(enabled){
     glass=enabled
     const t=performance.now()
     S.render()
     g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,pixel)
     return +(performance.now()-t).toFixed(4)
   }
   for(let detail of [0,1,2]){
     stage('pixo',18.42,1,18,0,-.045,detail)
     const pairs=[]
     for(let i=-12;i<36;i++){
       const pair=i%2?[timed(true),timed(false)].reverse():[timed(false),timed(true)]
       if(i>=0)pairs.push(pair)
     }
     const median=values=>values.sort((a,b)=>a-b)[values.length>>1]
     check(!g.getError()&&median(pairs.map(p=>p[0]))>0,'Timing or GL error')
     report.push({detail,w:g.drawingBufferWidth,h:g.drawingBufferHeight,
       clear:median(pairs.map(p=>p[0])),glass:median(pairs.map(p=>p[1])),
       delta:+median(pairs.map(p=>p[1]-p[0])).toFixed(2),pairs})
   }
   S.renderer.frame=frame
 }else if(take){
   if(take==='day')stage('pixo',15.2,1,42,0,-.045,1,true)
   else if(take==='side')stage('pixo',18.42,1,18,1.15,-.16)
   else if(take==='van')stage('van',18.42,1,18)
   else stage('pixo',18.42,1,18)
   S.$('hud').hidden=true
   report.push({name:take,gl:g.getError()})
 }else{
   stage('pixo',18.42,1,18);compare('Albany Road')
   stage('pixo',15.2,1,42,0,-.045,1,true);compare('Parade')
   stage('pixo',18.42,1,12,1.15,-.16);compare('Side pillar')
   stage('pixo',18.42,1,2,PI);compare('Rear',false)
   stage('pixo',18.42,1,12,0,-1.18);compare('Floor',false)
   stage('pixo',15.2,0,8);compare('Dry',false)
   stage('van',16,.7,25,.18,0,2);compare('Van')
   stage('taxi',19,.53,13,-.25,-.03,1,true);compare('Taxi')
   stage('estate',15,.43,10,-.28,-.02,0);compare('Estate')
   for(let seed of [0,256]){
     pixo.seed=seed
     stage('hatch',15,.88,23,.27,.04)
     Object.assign(pixo,{roll:.054,pitch:-.028,swerve:.021,bounce:.021})
     S.render();compare(seed?'Short hatch':'Hatch')
   }
   S.warp(atlas.start)
   S.board(bus.platforms.find(s=>s.name==='Pool Meadow'),'University Interchange')
   check(S.passenger?.boarded,'Board bus')
   S.first=true;S.pitch=0;S.look=5;S.update(.001);S.render();compare('Upper deck')
   check(S.view.pane[15]<0,'No upstairs wiper')
   check(report[0].rewet>100&&report[1].rewet>100,'Glass never wets again')
 }
 document.body.dataset.glass=JSON.stringify(report)
}
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..'),home=path.join(root,'.work','windscreen'),file=path.join(home,'test.html')
fs.mkdirSync(home,{recursive:true})
const launch=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
  .replace('try{game.start()}',()=>'window.runTests='+inspect+';try{game.start()}')
fs.writeFileSync(file,launch)
const plate=process.argv.find(v=>/^--(night|day|side|van)$/.test(v))?.slice(2),wide=process.argv.includes('--wide')
const timing=process.argv.includes('--bench')
const result=require('node:child_process').spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(home,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
  '--disable-background-networking','--disable-component-update','--disable-extensions','--no-first-run',
  '--no-default-browser-check','--disable-sync','--disable-breakpad','--disable-crash-reporter',
  '--disable-features=OptimizationHints,MediaRouter','--window-size='+(wide?'1760,784':(plate||timing)?'1280,800':'960,640'),
  ...(plate?['--screenshot='+path.join(home,plate+'.png')]:[]),
  ...(timing?[]:['--virtual-time-budget=1600']),'--dump-dom',pathToFileURL(file).href+'?test=1&clean'+(plate?'&plate='+plate:timing?'&bench':'')
],{encoding:'utf8',timeout:90000,maxBuffer:4*1024*1024})
if(result.error)throw result.error
const evidence=result.stdout.match(/data-glass="([^"]+)"/)?.[1]
if(!evidence||result.status||!result.stdout.includes('id="fault" hidden'))
  throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-450))
console.log(evidence.replaceAll('&quot;','"'))
