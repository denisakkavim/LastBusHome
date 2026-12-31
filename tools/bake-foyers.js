'use strict'
// Rebuild the three through-glass views from our own live room models.
// This developer tool is local to Chrome on macOS. Playing needs only
// the atlas script. No source image or browser cache is packaged.
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','foyers'),launcher=path.join(root,'.work','foyers.html')
fs.mkdirSync(work,{recursive:true})
function capture(){
 const S=game
 S.load=S.save=()=>{}
 window.runTests=()=>{
  const names=['Royal Leamington Spa station','Coventry railway station','Cannon Park Shopping Centre']
  const sheet=document.createElement('canvas'),w=1280,h=640
  sheet.width=w;sheet.height=3*h
  const ctx=sheet.getContext('2d',{alpha:false}),renderer=S.renderer,frame=renderer.frame
  for(const [i,name] of names.entries()){
   if(S.room)rooms.reset(S)
   const g=rooms.gates.find(g=>g.name===name)
   S.panel=null;S.autoRain=false;S.hour=15;S.first=true;S.rain=S.rainTarget=.07
   S.warp(g,g.yaw+Math.PI);S.nearDoor=g;rooms.use(S)
   if(!S.room)throw Error('Failed to enter '+name)
   // Capture the shell before the room builds its first geometry batch.
   // Omit all actors and moving clock hands. Include destinations without
   // baking a departure time into the glass.
   const room=S.room
   if(i===0){
    const bookingHall=room.draw
    room.draw=lod=>bookingHall(lod,true)
   }
   room.animate=i===1?()=>coventryRail.timetable(false):null
   S.first=true;S.update(.001)
   renderer.frame=(v,...scene)=>{
    Object.assign(v,rooms.worldPoint(S.room,0,.35),{yaw:g.yaw+Math.PI,y:1.66,pitch:0,fov:2*Math.atan(1.1),detail:2,w:w*2,h:h*2})
    const stats=frame(v,...scene)
    const gl=renderer.gl
    if(gl.getError())throw Error('Failed to draw '+name)
    ctx.drawImage(gl.canvas,0,h*i,w,h)
    return stats
   }
   S.render()
  }
  const node=document.createElement('textarea')
  node.id='foyers';node.textContent=sheet.toDataURL('image/webp',.826);document.body.appendChild(node)
 }
 S.start()
}
const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8').replace('<head>','<head><base href="../">')
 .replace('<script src="game/foyers.js"></script>','')
 .replace('<script src="game/cast.js"></script>','<script src="game/cast.js"></script><script>cast.person=()=>{}</script>')
 .replace('game.start()','('+capture.toString()+')()')
fs.writeFileSync(launcher,html)
const flags=['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1536,911','--force-device-scale-factor=1','--hide-scrollbars','--virtual-time-budget=4000','--dump-dom',pathToFileURL(launcher)+'?test']
const run=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',flags,{encoding:'utf8',timeout:90000,maxBuffer:16*1024*1024})
if(run.error)throw run.error
const proof=run.stdout.match(/<textarea id="foyers">(data:image\/webp;base64,[A-Za-z0-9+/=]+)<\/textarea>/)
if(!proof)throw Error('No room atlas. '+run.stderr.slice(-500)+' '+run.stdout.slice(-300))
const result="// Mill Weir. Generated from our three rooms by node tools/bake-foyers.js\nwindow.foyerAtlas='"+proof[1]+"'\n"
fs.writeFileSync(path.join(work,'proof.webp'),Buffer.from(proof[1].split(',')[1],'base64'))
fs.writeFileSync(path.join(root,'game','foyers.js'),result)
console.log('Three foyer views, '+result.length+' bytes in game/foyers.js')
