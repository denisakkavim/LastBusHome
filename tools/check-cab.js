// Local Chrome, no server. Optional --quote, --pickup, --ride or --inside
// stops the real route at that frame for a screenshot in .work/dispatch.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=path.join(__dirname,'..'),work=path.join(root,'.work','dispatch')
fs.mkdirSync(work,{recursive:true})
const page=path.join(root,'Last Bus Home.html')
const stage=['quote','pickup','ride','inside'].find(n=>process.argv.includes('--'+n))||'full'
// The final assertion intentionally enters a timed shift at the drop-off.
// Each test query has a separate save slot. Keep the real load/save path
// active without carrying a past run's position or work shift into this trip.
const launch=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
  '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
  '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync',
  '--disable-breakpad','--disable-crash-reporter','--disable-features=OptimizationHints,MediaRouter','--window-size=1280,920',
  '--virtual-time-budget=1500','--hide-scrollbars','--screenshot='+path.join(work,stage+'.png'),'--dump-dom',
  pathToFileURL(page).href+'?test=1&cabDesk='+stage+'&pass='+Date.now().toString(36)
],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024})
if(launch.error)throw launch.error
const passed=Number(launch.stdout.match(/data-dispatch="(\d+)"/)?.[1])
if(!passed||launch.status||!launch.stdout.includes('id="fault" hidden'))
  throw Error(launch.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||launch.stderr.slice(-300))
console.log('Meter & Meteor ·',stage,'·',passed,'checks passed')
