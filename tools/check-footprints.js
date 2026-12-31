// Inspect actual map pixels, then exercise the route book with the live launcher.
// A disposable local page under .work supplies the probes after game startup.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','footprints')
fs.mkdirSync(work,{recursive:true})
function probes(){
  let count=0
  function check(ok,label){if(!ok)throw Error(label);count++}
  check(game.test&&game.frames>0,'No game frame')
  // A quiet field southwest of the campus. World outlines are already rotated.
  const x=-1810,z=-1050,o={x,z},canvas=document.createElement('canvas')
  canvas.width=canvas.height=396
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  const corner={x:x-13,z,w:24,d:24,yaw:Math.PI/2,
    outline:[[-25,-12],[-1,-12],[-1,0],[-13,0],[-13,12],[-25,12]].map(([u,v])=>[x+u,z+v])}
  const plain={x:x+18,z,w:9,d:20,yaw:Math.PI/2}
  for(const [mini,heading,k] of [[false,0,3],[true,.57,2.6],[true,-1.27,1.45]]){
    const mode=mini?'Mini '+heading:'Plan'
    function sample(u,v){
      const c=Math.cos(heading),s=Math.sin(heading)
      const i=canvas.width/2+k*(u*c+v*s),j=canvas.height/2+k*(v*c-u*s)
      return ctx.getImageData(Math.floor(i),Math.floor(j),1,1).data.join(',')
    }
    function map(){
      game.ui.plot(ctx,o,k,heading,mini)
      return [sample(25,0),sample(18,7),sample(-19,-6),sample(-7,-6),sample(-19,6),sample(-7,6)]
    }
    const base=map()
    ctx.save();ctx.scale(2,2)
    check(game.ui.insideLot(ctx,corner,{x:x-19,z:z+6}),mode+' missed clickable wing')
    check(!game.ui.insideLot(ctx,corner,{x:x-7,z:z+6}),mode+' courtyard clickable')
    check(game.ui.insideLot(ctx,plain,{x:x+25,z}),mode+' rotated body unclickable')
    ctx.restore()
    atlas.buildings.push(corner,plain)
    try{
      const pixels=map(),paint=pixels[0]
      check(paint!==base[0]&&pixels[1]===base[1],mode+' rotated rectangular fallback')
      for(const i of [2,3,4])check(pixels[i]===paint&&pixels[i]!==base[i],mode+' missing inside pixel '+i)
      check(pixels[5]===base[5],mode+' painted over the L-shaped courtyard')
    }finally{
      atlas.buildings.pop();atlas.buildings.pop()
    }
  }
  game.ui.map()
  const search=document.querySelector('#search')
  check(game.panel==='map'&&search,'Route book did not open')
  for(const [query,destination] of [
    ['MS01','Mathematics'],['MS.01','Mathematics'],['MS02','Mathematics'],['MS.02','Mathematics'],
    ['MSB','Mathematical Sciences Building'],['WBS','Warwick Business School'],
    ['IDL','International Digital Laboratory'],['MEC','Materials Engineering Centre'],
    ['AMMC','Advanced Materials Manufacturing Centre'],['cs','Computer Science'],['Maths Pond','Maths Pond']
  ]){
    search.focus();search.value=query;search.dispatchEvent(new Event('input',{bubbles:true}))
    for(const type of ['keydown','keyup'])search.dispatchEvent(new KeyboardEvent(type,{code:'Enter',key:'Enter',bubbles:true,cancelable:true}))
    const result=document.querySelector('#pin h2')?.textContent
    check(result===destination,query+' led to '+result+', expected '+destination)
    const active=document.querySelector('#results button.active')
    check(active&&active.classList.contains('doorRow')===(destination!=='Maths Pond'),query+' door availability')
    if(query==='cs'){
      // Selecting Computing gives a deterministic 1.51 px per game unit.
      // Simulated mouse events have no hardware pointer for capture.
      const plan=document.querySelector('#plan')
      const b=atlas.buildings.find(o=>o.name==='Zeeman Building'),c=atlas.pois.find(o=>o.name===destination)
      const offsetX=plan.clientWidth/2+(b.x-c.x)*1.51,offsetY=plan.clientHeight/2+(b.z-c.z)*1.51
      const e={clientX:offsetX,clientY:offsetY,offsetX,offsetY}
      check(offsetX>0&&offsetX<plan.clientWidth&&offsetY>0&&offsetY<plan.clientHeight,'Zeeman is outside the plan')
      plan.setPointerCapture=()=>{}
      try{plan.onpointerdown(e);plan.onpointerup(e)}finally{delete plan.setPointerCapture}
      check(document.querySelector('#pin h2')?.textContent==='Mathematics','Clicking the Zeeman roof failed to select its door')
    }
  }
  document.querySelector('#pin .setRoute').click()
  check(!game.panel&&game.goal===atlas.pois.find(p=>p.name==='Maths Pond')&&game.path.length,'Final pin failed to set a route')
  check(game.renderer.gl.getError()===0,'WebGL error')
  document.body.dataset.footprints=count
}
const page=path.join(work,'check.html')
const launcher=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
fs.writeFileSync(page,launcher
  .replace('<head>',()=>'<head><base href="'+pathToFileURL(root+path.sep).href+'">')
  .replace('</body>',()=>'<script>('+probes+')()</script></body>'))
const run=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
  '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
  '--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,920',
  '--virtual-time-budget=1500','--hide-scrollbars','--dump-dom',pathToFileURL(page).href+'?test=1&footprints'
],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024})
if(run.error)throw run.error
const passed=run.stdout.match(/data-footprints="(\d+)"/)?.[1]
if(!passed||run.status||!run.stdout.includes('id="fault" hidden'))
  throw Error(run.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||run.stderr.slice(-350))
console.log('Footprints ·',passed,'checks passed across full map, rotating minimap and eleven campus searches')
