// Node from the project root, on the same launcher order as the player.
'use strict'
require('./test-world.js')
const assert=require('node:assert/strict')
const {size,layers,data}=evening.bake()
assert.equal(size,144)
assert.equal(layers,40)
assert.equal(data.byteLength,size*size*layers*4)
assert.deepEqual(evening.bake().data,data,'a second renderer changed the baked scene')
const pixel=(x,y,z)=>4*((y*size+z)*size+x)
const samples=(x,y,z)=>data.subarray(pixel(x,y,z),pixel(x,y,z)+4)
const lit=(x,y,z)=>samples(x,y,z).some(Boolean)
let rim=0,occupied=0
for(let y=0;y<layers;y++)for(let z=0;z<size;z++)for(let x=0;x<size;x++){
  const v=lit(x,y,z)
  if(!x||!z||x===size-1||z===size-1||y%10===9){
    assert(!v,'wrapped light at '+[x,y,z]);rim++
  }
  if(v)occupied++
}
const view=(o,indoor=0)=>evening.origin({...o,far:465,indoor})
const {sail,arts}=atlas.piazzaArt
const page=view(sail)
assert.equal(page[2],.5)
const lot=name=>atlas.buildings.find(b=>b.name===name)
for(const [b,index] of [[arts,.5],[lot('All Saints Church'),10.5],[lot("Vialli's"),10.5],[lot('Lady Godiva'),20.5],[lot('Zeeman Building'),30.5],[lot('Computer Science'),30.5]]){
  const p=view(b)
  assert.equal(p[2],index,b.name)
  const spot=b===arts?sail:b.type==='godiva'?b:rooms.worldPoint(b,b.porch??0,-b.d/2)
  const x=Math.floor(spot.x-p[0]),z=Math.floor(spot.z-p[1])
  assert(lit(x,Math.floor(p[2])+1,z),'unlit '+b.name)
}
assert.equal(view(arts,1)[3],0)
assert.equal(view({x:-1800,z:-3560})[3],0)
global.game={room:unionInterior.room}
const bar=view(sail,1)
assert.deepEqual(bar,[page[0],page[1]+7,page[2]+1.43*page[3],page[3]],'Terrace Bar datum')
const maths=view(lot('Zeeman Building'))
global.game={room:{name:'IIPSI'}}
assert.deepEqual(view(lot('IIPSI'),1),maths,'IIPSI outlook datum')
// No position may be asked to display two fields at once. Both reach
// zero at 221 metres and release the texture page one metre later.
let checks=0
for(const p of [page,maths,view(lot('Lady Godiva')),view(lot('All Saints Church'))]){
  for(let i=0;i<180;i++){
    const polar=r=>view({x:p[0]+size/2+r*Math.cos(i*Math.PI/90),z:p[1]+size/2+r*Math.sin(i*Math.PI/90)})
    assert.deepEqual(polar(220.99),p)
    assert.equal(polar(222.01)[3],0)
    checks+=2
  }
}
assert(evening.posts.length>=9)
for(const p of evening.posts){
  assert(world.blocked(p.x,p.z,.11),'walk-through lamp at '+JSON.stringify(p))
  assert(world.nearestRoad(p.x,p.z,false).gap>.24,'lamp in traffic')
}
console.log({size,layers,bytes:data.byteLength,occupied,rim,checks,lamps:evening.posts.length})

// Optional GPU pass. Watch the actual surface program at the end of each
// draw pass so that adding another uniform cannot quietly stop reflections.
// Run with node tools/check-evening.js --browser on the development Mac.
function inspect(){
  const S=game,g=S.renderer.gl,use=g.useProgram.bind(g)
  let last,frames=0,mirrorFrames=0,rows=[]
  g.useProgram=program=>{
    if(last&&g.getUniformLocation(last,'spillOrigin')){
      const value=k=>g.getUniform(last,g.getUniformLocation(last,k))
      rows.push({room:value('room'),floor:value('tileInfo'),page:value('spillOrigin')})
    }
    use(program);last=program
  }
  function check(test,reason){if(!test)throw Error(reason)}
  function wetFrame(x,z,yaw,detail=2,hour=19){
    S.warp({x,z},yaw)
    Object.assign(S,{pitch:.124,detail,first:true,hour,rain:.78,rainTarget:.78,autoRain:false})
    S.update(.001);rows=[];S.render()
    const mirror=rows.find(r=>r.room[2]===1),ordinary=rows.find(r=>r.room[2]===0)
    check(ordinary,'Missing ordinary surface pass')
    check(!!mirror===!!detail,'Wrong reflection pass at '+[x,z,detail])
    if(mirror){
      check(mirror.floor[2]>0&&mirror.floor[2]<.5&&mirror.floor[2]===ordinary.floor[2],'Floor scale changed during reflection')
      mirrorFrames++
    }
    const page=evening.origin(S.view)
    for(const row of rows)check(page.every((v,i)=>Math.abs(v-row.page[i])<.001),'Stale light volume')
    check(!g.getError()&&S.$('fault').hidden,'WebGL error')
    frames++
  }
  wetFrame(-1100,-4181,0)
  wetFrame(1399,-5940,0,1)
  wetFrame(6,104,.93)
  wetFrame(6,104,.93,0)
  // Step through golden hour and past both sides of the handoff.
  for(const hour of [15,16.74,17.63,6.72])wetFrame(-979.662,-4595.284,-.304,1,hour)
  for(const z of [-4499,-4410,-4395,-4380,-4370,-4272])wetFrame(-1047,z,-.32,1)
  wetFrame(-1100,-4181,0)
  g.useProgram=use
  document.body.dataset.evening=frames+' frames, '+mirrorFrames+' reflections'
}
if(process.argv.includes('--browser')){
  const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
  const root=path.resolve(__dirname,'..'),home=path.join(root,'.work','evening'),file=path.join(home,'test.html')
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
  const evidence=result.stdout.match(/data-evening="([^"]+)"/)?.[1]
  if(!evidence||result.status||!result.stdout.includes('id="fault" hidden'))
    throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500))
  console.log(evidence)
}
