// node tools/check-parallax.js --browser [--mirror]
// Treat the new virtual room as a physical target. Track four vertical
// edges without asking the shader where the two monitor edges should be.
'use strict'
const path=require('node:path'),fs=require('node:fs')
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
const root=path.resolve(__dirname,'..'),home=path.join(root,'.work','parallax')
require('./test-world')
function locate(){
  const plot=atlas.buildings.find(p=>p.name==='International Digital Laboratory')
  assert(plot,'Digital Lab not found')
  const x=-1001,z=-4575,dir=2.264
  const points=[]
  for(const cell of world.cells.values())for(const model of cell.models){
    if(model.plot!==plot)continue
    G.begin();model(0)
    const boxes=G.end().box||[]
    for(let i=0;i<boxes.length;i+=16){
      const [ax,ay,az,,,h,,,bx,by,bz,,cx,cy,cz,m]=boxes.subarray(i,i+16)
      if(m!==5&&m!==9||cy>4||h<1.44||h>3.71)continue
      const w=Math.hypot(ax,ay,az),d=Math.hypot(bx,by,bz)
      if(Math.max(w,d)<1.48||Math.min(w,d)<.05||Math.min(w,d)>.2)continue
      const u=w>d?ax/w:bx/d,v=w>d?az/w:bz/d
      let nx=-v,nz=u
      if(nx*Math.sin(dir)-nz*Math.cos(dir)>0){nx=-nx;nz=-nz}
      const px=cx+nx*Math.min(w,d)*.5,pz=cz+nz*Math.min(w,d)*.5
      const dist=(x-px)*nx+(z-pz)*nz,shift=(px-x)*u+(pz-z)*v
      if(dist>0&&dist<9)points.push({dist,shift,u,v,nx,nz,x:px,z:pz,y:cy})
    }
  }
  const p=points.sort((a,b)=>Math.abs(a.shift)-Math.abs(b.shift))[0]
  assert(p&&Math.abs(p.dist-2.282)<.02,'Surveyed bank has moved')
  return p
}
function track(panel,reflection){
  const S=game
  S.save=()=>false
  S.load=()=>{}
  window.runTests=()=>{
    const gl=S.renderer.gl,out=[]
    const yaw=Math.atan2(-panel.nx,panel.nz),fov=1.019
    S.warp({x:-1001,z:-4575},yaw)
    Object.assign(S,{first:true,hour:20.6,pitch:0,rain:0,rainTarget:0,autoRain:false})
    S.update(.001)
    function scan(w,h){
      // Nine rows across the centre of the monitor, parallel to
      // the desk. Full width, with no prediction of its X position.
      const y=Math.round(.385*h),pixels=new Uint8Array(w*9*4),runs=[]
      gl.readPixels(0,y-4,w,9,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
      if(!S.$('fault').hidden||gl.getError()||gl.isContextLost())throw Error('Readback failed')
      let moment=0,mass=0,n=0
      for(let x=0;x<w;x++){
        let sum=0
        for(let row=0;row<9;row++){
          const j=4*(row*w+x)
          sum+=.2126*pixels[j]+.7152*pixels[j+1]+.0722*pixels[j+2]
        }
        const b=Math.round(sum/9)
        if(b<60){
          mass+=59.5-b;moment+=(59.5-b)*x;n++
        }else if(n){
          runs.push([moment/mass,n/w]);moment=mass=n=0
        }
      }
      for(let i=3;i<runs.length;i++){
        const [a,b,c,d]=runs.slice(i-3,i+1)
        if(a[1]>.011&&b[1]<.006&&c[1]<.006&&d[1]>.011)
          return [a[0],(b[0]+c[0])*.5,d[0]]
      }
      throw Error('Expected a display between the two uprights. Check the pose and the glazing.')
    }
    function reflectedMonitor(detail){
      // Look at the mirrored lab before the ripple and paving passes.
      // From further back the ray sees the monitor above the sill.
      const distance=10.2,y=panel.y,fov=.43,reach=distance+1.34
      S.portrait={x:panel.x+distance*panel.nx,z:panel.z+distance*panel.nz,y,yaw,
        pitch:-Math.atan2(y+1.218,reach),fov}
      S.rain=S.rainTarget=1
      S.render()
      const old=gl.getParameter(gl.ACTIVE_TEXTURE)
      gl.activeTexture(gl.TEXTURE5)
      const map=gl.getParameter(gl.TEXTURE_BINDING_2D)
      gl.activeTexture(old)
      const fb=gl.createFramebuffer()
      gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
      try{
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,map,0)
        if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)
          throw Error('Missing reflection texture on unit 5')
        // Match the mirror ratio in render.js, with a camera aimed at the monitor.
        const ratio=detail===1?3:2
        const w=Math.ceil(gl.drawingBufferWidth/ratio),h=Math.ceil(gl.drawingBufferHeight/ratio)
        const scale=h*.5/Math.tan(.5*fov)/Math.hypot(y+1.218,reach)
        function colour(u){
          const sample=new Uint8Array(36)
          gl.readPixels(Math.round(w*.5-u*scale)-1,Math.floor(h*.5)-1,3,3,gl.RGBA,gl.UNSIGNED_BYTE,sample)
          if(gl.getError())throw Error('Reflection readback failed')
          return [0,1,2].map(k=>{
            let sum=0
            for(let j=k;j<36;j+=4)sum+=sample[j]
            return Math.round(sum/9)
          })
        }
        return [colour(.723),colour(.283)]
      }finally{
        gl.bindFramebuffer(gl.FRAMEBUFFER,null)
        gl.deleteFramebuffer(fb)
        S.rain=S.rainTarget=0
      }
    }
    const wet=[]
    for(const detail of [1,2]){
      S.detail=detail
      const samples=[]
      for(let i=0;i<=32;i++){
        const offset=-.501+i*.633/32
        const x=panel.x+panel.nx*panel.dist+panel.u*offset
        const z=panel.z+panel.nz*panel.dist+panel.v*offset
        S.portrait={fov,yaw,pitch:0,x,z,y:panel.y}
        S.render()
        samples.push([offset,...scan(gl.drawingBufferWidth,gl.drawingBufferHeight)])
      }
      out.push(samples)
      if(reflection)wet.push(reflectedMonitor(detail))
    }
    document.body.dataset.sweep=JSON.stringify([out,wet])
  }
  S.start()
}
function test(panel,reflection){
  fs.mkdirSync(home,{recursive:true})
  const casefile=path.join(home,'motion.html')
  const page=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>','<head><base href="../../">')
    .replace('try{game.start()}','try{('+track.toString()+')('+JSON.stringify(panel)+','+reflection+')}')
  assert(page.includes('dataset.sweep'),'Launcher changed')
  fs.writeFileSync(casefile,page)
  const cmd=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(home,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run',
    '--no-default-browser-check','--disable-extensions','--disable-sync','--disable-breakpad',
    '--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter',
    '--window-size=1280,943','--force-device-scale-factor=1','--hide-scrollbars',
    '--virtual-time-budget=2000','--dump-dom',pathToFileURL(casefile)+'?test'
  ],{cwd:root,encoding:'utf8',timeout:75000,maxBuffer:8*1024*1024})
  if(cmd.error)throw cmd.error
  const json=cmd.stdout.match(/data-sweep="([^"]+)"/)?.[1]
  if(cmd.status||!json)throw Error(cmd.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||cmd.stderr.slice(-180))
  const [data,wet]=JSON.parse(json)
  assert.equal(data.length,2)
  for(const [index,samples] of data.entries()){
    assert.equal(samples.length,33)
    const mean=k=>samples.reduce((n,r)=>n+r[k],0)/samples.length
    const centre=mean(0)
    function fit(k){
      const y=mean(k)
      let cov=0,variance=0
      for(const r of samples){cov+=(r[k]-y)*(r[0]-centre);variance+=(r[0]-centre)**2}
      const slope=cov/variance
      const residual=Math.max(...samples.map(r=>Math.abs(r[k]-(y+(r[0]-centre)*slope))))
      assert(residual<1,'Target moved unexpectedly by '+residual+' pixels')
      return slope
    }
    const depth=panel.dist*((fit(1)+fit(3))*.5/fit(2)-1)
    assert(Math.abs(depth-1.34)<.02,'Apparent workroom depth '+depth+' m')
    if(reflection){
      const [monitor,wall]=wet[index]
      assert(monitor[2]-monitor[0]>12&&wall[1]-monitor[1]>28,
        'Expected a blue display beside a lighter wall in the wet reflection. Got '+JSON.stringify(wet[index]))
      console.log('Reflected monitor and wall',monitor,wall)
    }
    console.log(['Balanced','Fine'][index],samples.length,'frames, apparent depth',depth.toFixed(3),'m')
  }
}
const panel=locate()
const mirror=process.argv.includes('--mirror')
if(process.argv.includes('--browser')||mirror)test(panel,mirror)
else console.log('Digital Lab · glass at '+panel.dist.toFixed(3)+' m · use --browser for the 66-frame sweep')
