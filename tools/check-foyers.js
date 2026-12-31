// node tools/check-foyers.js [--browser]
// Three entrance probes and the direction of the hour hands at both stations.
'use strict'
const assert=require('node:assert/strict')
const path=require('node:path'),fs=require('node:fs'),{spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','check-foyers')
require('./test-world')
const names=['Royal Leamington Spa station','Coventry railway station','Cannon Park Shopping Centre']
assert.match(window.foyerAtlas,/^data:image\/webp;base64,UklGR/)
const atlasData=Buffer.from(window.foyerAtlas.split(',')[1],'base64')
assert.equal(atlasData.readUInt32LE(4)+8,atlasData.length)
for(const name of names){
 const g=rooms.gates.find(g=>g.name===name)
 assert(g?.pin?.entry,name)
 G.begin()
 G.push(g.room.x,0,g.room.z,g.room.yaw)
 g.room.draw(0)
 G.pop()
 const {box}=G.end()
 for(let i=15;i<box.length;i+=16)assert((box[i]%32)<26,'An exterior probe reached '+name+' inside')
}
console.log('WebP '+atlasData.length+' bytes, three unmodified interior scenes')
function inspect(names){
 const S=game
 S.save=S.load=()=>{}
 window.runTests=function run(){
  const {gl,atlasImage:image}=S.renderer
  if(image&&!image.complete){
   image.addEventListener('load',run,{once:true})
   image.addEventListener('error',run,{once:true})
   return
  }
  function check(ok,msg){if(!ok)throw Error('Foyer · '+msg)}
  check(image?.naturalWidth===1280&&image.naturalHeight===1920,'atlas dimensions')
  const out=[gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS)]
  check(out[0]>=14,'sampler budget')
  function render(){
   S.render()
   check(!gl.getError()&&!gl.isContextLost()&&S.stats.parts>100,'frame rejected')
  }
  // Move only time. Compare the two horizontal arms of the dial on
  // a dark street so the sun cannot be the source of the difference.
  function dial(x,y){
   function read(hour){
    S.hour=hour
    render()
    const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
    const u=Math.round(w*x),v=Math.round(h*(1-y))
    const l=Math.round(h*.009),r=Math.round(h*.020),b=Math.round(h*.009)
    const pixels=new Uint8Array((r-l)*2*b*4)
    return [u-r,u+l].map(a=>{
     gl.readPixels(a,v-b,r-l,2*b,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
     let sum=0
     for(let j=1;j<pixels.length;j+=4)sum+=pixels[j]
     return 4*sum/pixels.length
    })
   }
   const three=read(3),nine=read(21)
   out.push(Math.round(three[0]-nine[0]),Math.round(nine[1]-three[1]))
  }
  S.autoRain=false;S.rain=S.rainTarget=.13;S.detail=1
  for(const [i,name] of names.entries()){
   const g=rooms.gates.find(g=>g.name===name)
   check(S.fastTravel(g.pin),'fast travel to '+name)
   S.hour=15;S.update(.001);render()
   check(S.nearDoor===g,'arrival '+name)
   S.first=true;S.walkView=true
   if(i<2){
    Object.assign(S.p,rooms.worldPoint(g,i===0?-.76:-.18,-1.9))
    S.pitch=i===0?.254:.393
    dial(i===0?.466:.491,i===0?.5:.474)
   }
   S.hour=15
   S.use();S.update(.001);render()
   check(S.first&&S.room===g.room,'entry '+name)
   if(i<2){
    Object.assign(S.p,rooms.worldPoint(g.room,0,.84))
    S.yaw=g.yaw+Math.PI;S.pitch=i===0?.324:.473
    S.update(.001)
    dial(.5,i===0?.487:.453)
   }
   S.hour=15;S.use();S.update(.001);render()
   check(S.first&&!S.room,'exit '+name)
  }
  document.body.dataset.foyerTest=JSON.stringify(out)
 }
 S.start()
}
if(process.argv.includes('--browser')){
 fs.mkdirSync(work,{recursive:true})
 const source=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8').replace('<head>','<head><base href="../../">')
 for(const degraded of [false,true]){
  const page=degraded?source.replace('<script src="game/foyers.js"></script>','<script>window.foyerAtlas="data:image/webp;base64,AA=="</script>'):
   source.replace('try{game.start()}','try{('+inspect.toString()+')('+JSON.stringify(names)+')}')
  const file=path.join(work,degraded?'fallback.html':'clocks.html')
  fs.writeFileSync(file,page)
  const cmd=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
   '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
   '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync','--disable-breakpad',
   '--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,943','--force-device-scale-factor=1',
   '--hide-scrollbars','--virtual-time-budget=2500','--dump-dom',pathToFileURL(file)+'?test'+(degraded?'&view=-156.036,198.04,3.461,.02,15,.18,1,1':'')
  ],{cwd:root,encoding:'utf8',timeout:80000,maxBuffer:8*1024*1024})
  if(cmd.error)throw cmd.error
  const json=cmd.stdout.match(/data-foyer-test="([^"]+)"/)?.[1]
  if(cmd.status||!cmd.stdout.includes('id="fault" hidden')||(!degraded&&!json))throw Error(cmd.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||cmd.stderr.slice(-300))
  if(degraded){
   assert(cmd.stdout.includes('data-foyer="degraded"')&&cmd.stdout.includes('error&quot;:0'),'Broken image did not fall back to plain glazing')
   console.log('Damaged WebP detected, fallback rendered without GL errors')
  }else{
   const [units,...delta]=JSON.parse(json)
   console.log(units+' fragment samplers, three fast travel and entry/exit pairs')
   console.log('03:00 ↔ 21:00 hand contrast, both sides inside and out',delta.join(', '))
   assert.equal(delta.length,8)
   assert(delta.every(d=>d>10),'Hand missing or reversed')
  }
 }
}
