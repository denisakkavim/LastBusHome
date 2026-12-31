// Run with node chronicles/experiments/rowan-walk.js from the project.
// Same scripts as Last Bus Home.html. One fast travel, then only walking
// and the game's normal Use action. Runs with test storage and no network.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {pathToFileURL}=require('node:url')
const {spawnSync}=require('node:child_process')
const root=path.resolve(__dirname,'../..'),dir=path.join(root,'.work','rowan-walk')
fs.mkdirSync(dir,{recursive:true})
function walk(){
const initial=window.runTests;
window.runTests=()=>{
  const S=game;
  const path=[],go=(x,z)=>{
    S.keys.add('KeyW')
    let step=0;
    while(Math.hypot(S.p.x-x,S.p.z-z)>.05&&step++<1600){
      S.yaw=Math.atan2(x-S.p.x,S.p.z-z)
      S.update(1/60)
    }
    if(step>=1600)throw Error('Blocked at '+S.p.x+','+S.p.z+' going to '+x+','+z)
    S.keys.clear()
    path.push([x,z,step]);S.render();
  }
  const visit=label=>{
    if(S.room?.name!==label)throw Error('Expected room '+label+' got '+S.room?.name)
    path.push(label)
    S.update(.001);S.use();S.update(.001);
    if(S.room)throw Error('Did not leave '+label)
  }
  S.fastTravel(atlas.pois.find(q=>q.name==='Mathematics'))
  S.update(.001);S.use();visit('Mathematics')
  go(-984,-4629);go(-987,-4629);go(-987,-4582);go(-997.5,-4585);go(-1025,-4585);
  go(-1025,-4592);S.use();visit('Computer Science')
  go(-1025,-4585);go(-1053,-4585);go(-1053,-4629);go(-1046,-4629);go(-1046,-4636);
  S.use();visit('Mathematical Sciences Building')
  go(-1046,-4629); go(-984,-4629);go(-984,-4634)
  S.use();visit('Mathematics')
  S.render();
  document.body.dataset.result=path.map(x=>typeof x==='string'?x:x.join(',')).join(' → ')
  initial()
}
}
const source=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
const page=source.replace('<head>','<head><base href="../../">').replace('<script>try{game.start()',()=>'<script>('+walk.toString()+')()</script><script>try{game.start()')
const sample=path.join(dir,'test.html')
fs.writeFileSync(sample,page)
const cli=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(dir,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
  '--disable-background-networking','--disable-component-update','--disable-extensions','--disable-breakpad',
  '--disable-crash-reporter','--disable-sync','--no-first-run','--no-default-browser-check','--window-size=1280,800',
  '--virtual-time-budget=1500','--dump-dom',pathToFileURL(sample).href+'?test=1&academicWalk'
],{encoding:'utf8',timeout:45000,maxBuffer:2048000})
if(cli.error)throw cli.error
const result=cli.stdout.match(/data-result="([^"]+)"/)?.[1]
if(cli.status!==0||!result||!cli.stdout.includes('data-check=')||!cli.stdout.includes('error&quot;:0')||!cli.stdout.includes('id="fault" hidden')){
  fs.writeFileSync(path.join(dir,'failed.html'),cli.stdout)
  throw Error('Walk failed. See .work/rowan-walk/failed.html and the local console.')
}
console.log(result)
