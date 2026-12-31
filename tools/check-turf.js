// node tools/check-turf.js
// Scan the same ground coordinates at two sight angles on every preset.
// The view moves nine pixels sideways at the measured row each time,
// including a crossing of the 16 m local texture origin.
'use strict'
function inspect(){
 const S=game,g=S.renderer.gl
 const report=[]
 function verify(x,z,detail,pitch){
  S.warp({x,z},0)
  Object.assign(S,{pitch,first:true,hour:14,rain:.04,rainTarget:.04,autoRain:false,detail})
  const fov=1.,base=1.64
  S.portrait={fov,y:base,x,yaw:0,pitch,z}
  S.update(.001)
  function capture(){
    S.render()
    if(!S.$('fault').hidden||g.getError())throw Error('WebGL')
    const p=new Uint8Array(g.drawingBufferWidth*4)
    g.readPixels(0,Math.floor(.395*g.drawingBufferHeight),g.drawingBufferWidth,1,g.RGBA,g.UNSIGNED_BYTE,p)
    return p
  }
  const a=capture(),w=g.drawingBufferWidth,h=g.drawingBufferHeight
  const step=9,row=Math.floor(.395*h)
  const dy=Math.sin(pitch)+Math.cos(pitch)*(2*(row+.5)/h-1)*Math.tan(fov/2)
  const zEye=(base+.108)/-dy
  const dx=2*step*Math.tan(fov/2)*zEye/h
  let peak=0,count=0,total=0,out=0
  for(let k=1;k<=5;k++){
    S.portrait.x=x+dx*k
    const b=capture()
    for(let col=Math.floor(w*.27);col<w*.7;col++){
      for(let channel=0;channel<3;channel++){
        const i=col*4+channel
        const d=Math.abs(b[i]-a[i+4*step*k])
        if(d>9)out++
        count++;total+=d;peak=Math.max(peak,d)
      }
    }
  }
  if(total/count>2||out>count*.025)throw Error('Grass moved at '+[x,z,detail,pitch,total/count,peak,out])
  report.push([detail,pitch,count,+(total/count).toFixed(2),peak,out])
 }
 for(let i of [0,1,2]){
   verify(1407.966,-4977,i,-1.27)
   verify(1400,-4977,i,-.335)
 }
 document.body.dataset.turf=JSON.stringify(report)
}
{
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),home=path.join(root,'.work','turf'),file=path.join(home,'test.html')
  fs.mkdirSync(home,{recursive:true})
  const launch=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
    .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+'/').href+'">')
    .replace('try{game.start()}',()=>'window.runTests='+inspect+';try{game.start()}')
  fs.writeFileSync(file,launch)
  const result=require('node:child_process').spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(home,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--disable-extensions','--no-first-run',
    '--no-default-browser-check','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--disable-features=OptimizationHints,MediaRouter','--window-size=960,600','--virtual-time-budget=1400',
    '--dump-dom',pathToFileURL(file).href+'?test=1&clean'
  ],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024})
  if(result.error)throw result.error
  const evidence=result.stdout.match(/data-turf="([^"]+)"/)?.[1]
  if(!evidence||result.status||!result.stdout.includes('id="fault" hidden'))
    throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500))
  console.log(evidence)
}
