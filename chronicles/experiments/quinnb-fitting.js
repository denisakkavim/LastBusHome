// The character fitting room. Place the production actors on the same mark,
// with the same light, for all three lenses. Capture the real WebGL scene.
// Run with node chronicles/experiments/quinnb-fitting.js or add --sleep.
// The images use the cast and wardrobe of the current checkout.
// Quinn B. Based on the camera harness by Asa in this directory.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {pathToFileURL}=require('node:url'),{spawnSync}=require('node:child_process')
const root=path.resolve(__dirname,'../..'),out=path.join(root,'.work','quinnb-fitting')
fs.mkdirSync(out,{recursive:true})
function fitting(){
  const capture=runTests
  window.runTests=()=>{
    const S=game
    const roles=['Jo','Immy','Dev','Ruth','Mal']
    const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
    const size=320
    canvas.width=size*roles.length;canvas.height=size*3
    canvas.style.cssText='position:fixed;inset:0;z-index:99990;width:100vw;height:100vh'
    let frames=0
    for(let i=0;i<roles.length;i++){
      const seed=[18,24,31,65,57][i],role=roles[i]
      const ty=1.615*(i===0?1:.91+seed%18*.009)
      for(let j=0;j<3;j++){
        const yaw=[0,.71,-1.7][j]
        const person={x:0,y:0,z:0,speed:0,role:i?role:undefined,seated:S.query.has("sleep"),doze:S.query.has("sleep")?1:0,seed,player:!i,yaw,phase:0,rest:1,air:0}
        const v={x:0,y:ty,z:-.8,pitch:0,yaw:Math.PI,hour:S.query.has('dark')?18:11.5,time:0,rain:0,
          detail:2,w:832,h:832,far:246,fov:.48}
        G.begin()
        G.box(0,1,3,10,8,.1,0x8b988e,'stone')
        cast.person(person,0)
        S.renderer.frame(v,[],G.end())
        if(S.renderer.gl.getError())throw Error('gl')
        frames++
        c.drawImage(S.$('screen'),size*i,size*j,size,size)
      }
    }
    capture()
    document.body.append(canvas)
    document.body.dataset.fitting=frames
  }
}
const src=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
const file=path.join(out,'show.html'),asleep=process.argv.includes('--sleep')
fs.writeFileSync(file,src.replace('<head>','<head><base href="../../">').replace('try{game.start()',()=> '('+fitting.toString()+')();try{game.start()'))
const url=pathToFileURL(file),output=path.join(out,asleep?'sleep.png':'awake.png')
url.search='?test=1&fitHeads'+(asleep?'&sleep':'')
const p=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(out,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
  '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync','--disable-breakpad',
  '--disable-crash-reporter','--window-size=1600,1047','--hide-scrollbars','--virtual-time-budget=1500','--screenshot='+output,
  '--dump-dom',url.href],{cwd:root,encoding:'utf8',timeout:60000,maxBuffer:5000000})
if(p.status!==0||!p.stdout.includes('data-fitting="15"')||!p.stdout.includes('id="fault" hidden')){
  console.error(p.error?.message||p.stdout?.match(/id="fault"[^>]*>[^<]+/)?.[0]||p.stderr?.slice(-500))
  process.exitCode=1
}else console.log('Captured 15 views at '+output)
