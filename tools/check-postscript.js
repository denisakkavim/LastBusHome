// Run from the repository root using installed Chrome. Each path uses the
// real title, map, nine story scenes and reply editor, then quits the
// browser and checks Continue. No coordinates or story stages are written.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=process.cwd(),work=path.join(root,'.work','qa','postscript')
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const input=process.argv.slice(2)
const launch=path.join(root,'Last Bus Home.html')
const screen=input.find(s=>/^--(desk|ruth|message|editor|review|sent|reply)$/.test(s))?.slice(2)
const route=input.find(s=>/^--(mug|pause|pixo)$/.test(s))?.slice(2)||'mug'
const size=input.find(s=>/^--[0-9]+,[0-9]+$/.test(s))?.slice(2)||'1360,860'
fs.mkdirSync(work,{recursive:true})
for(const name of input.includes('--all')?['mug','pixo','pause']:[route]){
  for(const mode of ['seedJourney','resumeJourney']){
    const url=pathToFileURL(launch).href+'?test=1&seven&'+mode+'&path='+name+'&stop='+(screen||'')
    const result=spawnSync(chrome,['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
       '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
       '--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size='+size,'--hide-scrollbars',
       '--virtual-time-budget=1500','--screenshot='+path.join(work,name+'-'+(screen||mode)+'.png'),'--dump-dom',url],
       {encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024})
    if(result.error)throw result.error
    const raw=result.stdout.match(/data-postscript="([^"]+)"/)?.[1]
    if(!raw||result.status||!result.stdout.includes('id="fault" hidden'))throw Error(result.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||result.stderr.slice(-500))
    const d=JSON.parse(decodeURIComponent(raw))
    console.log(name,mode,d.n,d.stage)
    if(d.error)throw Error(d.error)
    if(d.stage===screen)break
  }
}
