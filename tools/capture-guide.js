'use strict'
// Run this file with Node from the root of Last Bus Home.
// Only the output directory receives files. The tests use a separate offline
// browser profile. Game save/load callbacks are disabled for the whole session.
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=process.cwd(),destination=path.join(root,'.work','akiv-guide')
const home=process.argv.includes('--trial')?path.join(destination,'trial'):destination,launcher=path.join(home,'proof.html')
fs.mkdirSync(home,{recursive:true})
// Local X and Z, heading relative to the room, pitch in radians, game hour.
const overrides={
 3:{"x":0.64,"z":5.92,"yaw":3.21,"pitch":-0.019,"hour":14.6},
 10:{"x":0.1,"z":7,"yaw":3.155,"pitch":0.04,"hour":21.46},
 11:{"x":0,"z":6.98,"yaw":3.04,"pitch":-0.17,"hour":14.6},
 12:{"x":-2.18,"z":4.401,"yaw":-1.53,"pitch":-0.205,"hour":14.6},
 13:{"x":3.17,"z":7.22,"yaw":3.925,"pitch":-0.15,"hour":14.6},
 14:{"x":-2.52,"z":4.61,"yaw":-1.484,"pitch":-0.16,"hour":14.6},
 15:{"x":-3.54,"z":7.34,"yaw":2.39,"pitch":-0.17,"hour":14.6},
 16:{"x":-1.92,"z":4.69,"yaw":-1.716,"pitch":-0.24,"hour":16.26},
 17:{"x":2.05,"z":4.86,"yaw":1.65,"pitch":-0.33,"hour":14.6},
 18:{"x":1.65,"z":4.67,"yaw":1.53,"pitch":-0.15,"hour":14.6},
 19:{"x":0,"z":3.26,"yaw":3.1416,"pitch":0.038,"hour":14.6},
 20:{"x":0.27,"z":7.13,"yaw":3.33,"pitch":-0.11,"hour":16.24},
 21:{"x":1.63,"z":4.58,"yaw":1.477,"pitch":-0.198,"hour":16.67},
 22:{"x":2.95,"z":7.54,"yaw":3.91,"pitch":-0.19,"hour":14.6},
 23:{"x":2.25,"z":4,"yaw":3.22,"pitch":0.22,"hour":14.6},
 29:{"x":-24.64,"z":37.67,"yaw":1.684,"pitch":-0.153,"hour":14.6},
 34:{"x":-3.16,"z":8.1,"yaw":2.35,"pitch":-0.098,"hour":14.6},
 38:{"x":-1.99,"z":4.2,"yaw":2.687,"pitch":-0.099,"hour":14.6},
 40:{"x":2.52,"z":6.25,"yaw":3.48,"pitch":-0.12,"hour":14.6},
 41:{"x":0,"z":4.69,"yaw":3.141592653589793,"pitch":-0.145,"hour":14.6},
 42:{"x":-3.5,"z":2.877,"yaw":2.83,"pitch":-0.09,"hour":14.6},
 43:{"x":-6.47,"z":3.04,"yaw":2.677,"pitch":-0.106,"hour":14.6},
 44:{"x":-1.61,"z":4.4,"yaw":2.86,"pitch":-0.13,"hour":14.6},
 45:{"x":3.17,"z":2.22,"yaw":3.456,"pitch":-0.089,"hour":14.6},
 47:{"x":1.1,"z":1.38,"yaw":2.756,"pitch":0.028,"hour":14.6},
 49:{"x":0.39,"z":8.52,"yaw":3.17,"pitch":-0.024,"hour":14.6},
 50:{"x":-0.49,"z":4.5,"yaw":3.023,"pitch":-0.089,"hour":14.6},
 51:{"x":4.08,"z":4.6062,"yaw":3.69,"pitch":-0.079,"hour":14.6},
 52:{"x":0.23,"z":4.13,"yaw":3.18,"pitch":-0.084,"hour":14.6},
 53:{"x":0.18,"z":3.45,"yaw":3.08,"pitch":-0.04,"hour":14.6},
 54:{"x":-2.36,"z":11.35,"yaw":1.57,"pitch":0.077,"hour":14.6},
 55:{"x":-0.96,"z":10.07,"yaw":3.88,"pitch":-0.107,"hour":14.6},
 56:{"x":-1.77,"z":4.03,"yaw":2.905,"pitch":-0.107,"hour":14.6},
 57:{"x":-0.08,"z":1.11,"yaw":3.39,"pitch":-0.058,"hour":14.6},
 64:{"x":-3,"z":17,"yaw":3.04,"pitch":0.115,"hour":14.6},
 66:{"x":0.29,"z":6.08,"yaw":3.26,"pitch":-0.165,"hour":14.6},
 67:{"x":-2.33,"z":4.91,"yaw":2.831,"pitch":-0.097,"hour":18.8},
 69:{"x":1.12,"z":1.16,"yaw":3.868,"pitch":0.02,"hour":18.33},
 70:{"x":1.68,"z":3.6,"yaw":2.64,"pitch":-0.089,"hour":14.6},
 71:{"x":0.0966,"z":10.2059,"yaw":3.14,"pitch":-0.044,"hour":14.6}
}
function capture(shots){
 const S=game
 S.save=S.load=()=>{}
 window.runTests=function take(){
  const {atlasImage,gl}=S.renderer
  if(atlasImage&&!atlasImage.complete){
   atlasImage.addEventListener('load',take,{once:true})
   atlasImage.addEventListener('error',take,{once:true})
   return
  }
  const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
  const thumb=canvas(480,300),ctx=thumb.getContext('2d',{alpha:false,willReadFrequently:true})
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high'
  const rows=Math.ceil(rooms.all.length/6),sheet=canvas(6*242,rows*173),K=sheet.getContext('2d')
  K.fillStyle='#121e24';K.fillRect(0,0,sheet.width,sheet.height)
  K.fillStyle='#f6e6cd';K.font='600 12px sans-serif';K.imageSmoothingQuality='high'
  const records=[]
  function add(id,content){
   const f=document.createElement('textarea')
   f.id='photo'+id
   f.textContent=content;document.body.appendChild(f)
  }
  const advance=()=>S.update(1/60)
  for(const [id,a] of rooms.all.entries()){
   const o=shots[id]||{},record={id,name:a.name,file:id+'.jpg'}
   const g=rooms.gates.filter(e=>e.room===a)[o.gate||0]
   try{
    const hour=o.hour??([6,7,8,9,10,72].includes(id)?21.4:[1,5,65,68,69].includes(id)?16.38:14.6)
    S.panel=null;S.autoRain=false;S.rain=S.rainTarget=.07;S.hour=hour;S.detail=2
    S.warp(rooms.worldPoint(g,0,-1.9),g.yaw+Math.PI);advance()
    if(S.nearDoor!==g)throw Error('No gate '+(S.nearDoor?.name||''))
    S.first=true;S.use()
    if(S.room!==a)throw Error('Room mismatch')
    if(o.x!==undefined)Object.assign(S.p,rooms.worldPoint(a,o.x,o.z),{y:a.floor(o.x,o.z)})
    if(o.yaw!==undefined)S.yaw=a.yaw+o.yaw
    S.pitch=o.pitch??([0,3,4,23,24,25,29,41,56,58,59,60,61,62,64,71].includes(id)?.083:-.04)
    S.p.yaw=S.p.bearing=S.yaw
    advance();advance()
    if(S.room!==a)throw Error('Room exited')
    S.render()
    if(gl.getError()||gl.isContextLost()||!S.stats.parts)throw Error('GPU error')
    ctx.drawImage(gl.canvas,0,0,thumb.width,thumb.height)
    const src=thumb.toDataURL('image/jpeg',.888).split(',')[1]
    if(!src)throw Error('No image')
    add(id,src)
    const eye=rooms.local(a,S.view)
    Object.assign(record,{gate:g.name,hour,first:S.first,detail:S.detail,width:480,height:300,frame:[gl.canvas.width,gl.canvas.height],instances:S.stats.parts,pose:[eye.x,S.view.y,eye.z,S.view.yaw-a.yaw,S.view.pitch,S.view.fov].map(x=>+x.toFixed(5))})
    const X=(id%6)*242,Y=Math.floor(id/6)*173
    K.drawImage(thumb,X+3,Y+3,236,147.5)
    K.fillText(id+'   '+a.name,X+5,Y+166,232)
   }catch(err){record.error=err.message}
   records.push(record)
  }
  add('sheet',sheet.toDataURL('image/jpeg',.875).split(',')[1])
  add('index',encodeURIComponent(JSON.stringify(records)))
 }
 S.start()
}
const html=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
 .replace('<head>','<head><base href="'+pathToFileURL(root)+'/">')
 .replace('try{game.start()}','try{('+capture.toString()+')('+JSON.stringify(overrides)+')}')
fs.writeFileSync(launcher,html)
const flags=['--headless','--user-data-dir='+path.join(home,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1056,803','--force-device-scale-factor=1','--hide-scrollbars','--virtual-time-budget=3000','--dump-dom',pathToFileURL(launcher)+'?test']
const run=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',flags,{encoding:'utf8',timeout:120000,maxBuffer:64*1024*1024,env:{...process.env,TMPDIR:home}})
if(run.error)throw run.error
const photos=[...run.stdout.matchAll(/<textarea id="photo(\d+|sheet|index)">([^<]*)<\/textarea>/g)]
if(!photos.length)throw Error(run.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||run.stderr.slice(-500))
const index=JSON.parse(decodeURIComponent(photos.find(([,id])=>id==='index')[2]))
if(!index.length||index.some((r,i)=>r.error||r.id!==i)||photos.length!==index.length+2)throw Error('Review '+JSON.stringify(index.filter(r=>r.error))+' before replacing the latest images.')
for(const [,id,src] of photos){
 if(id==='index'){
  const data=index
  console.log(data.length+' rooms, '+data.filter(a=>!a.error).length+' successful frames')
  for(const r of data)if(r.error)console.log(r)
  fs.writeFileSync(path.join(home,'index.json'),JSON.stringify(data,null,2)+'\n')
 }else fs.writeFileSync(path.join(home,id+'.jpg'),Buffer.from(src,'base64'))
}
