// Offline handoff check. Runs in a source ZIP as well as in a checkout.
// These patterns cover this project's inline Markdown links and static HTML.
'use strict'
const fs=require('node:fs'), path=require('node:path').posix
const root=require('node:path').resolve(__dirname,'..')
const read=file=>fs.readFileSync(root+'/'+file,'utf8')
const files=new Set(),errors=new Set()
for(const dir of ['', 'LICENSES','docs','tools','game','native','chronicles','chronicles/entries',
 'chronicles/contributors','chronicles/retrospectives','chronicles/experiments','chronicles/screenshots']){
 for(const entry of fs.readdirSync(root+'/'+dir,{withFileTypes:true}))
   if(entry.isFile())files.add(path.join(dir,entry.name))
}
// The Studio source bundle also includes the workflow referenced by the guides.
const workflow='.github/workflows/game.yml'
if(fs.existsSync(root+'/'+workflow))files.add(workflow)
const diary='chronicles/index.html',index='docs/README.md',launcher='Last Bus Home.html'
const page=read(diary).split('<script>')[0]
const ids=new Set([...page.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]))
const covers=new Set(),launchFiles=new Set()
let links=0
function check(source,url){
 if(/^https?:/i.test(url)&&source!==launcher)return
 if(url.startsWith('data:')&&source!==launcher)return
 if(/^(?:[a-z]+:|[/\\])/i.test(url)){
   errors.add(source+' has a nonlocal reference '+url.slice(0,100));return
 }
 const [raw,fragment]=url.split('#')
 const target=raw?path.join(path.dirname(source),decodeURIComponent(raw.split('?')[0])):source
 links++
 if(!files.has(target))errors.add(source+' refers to missing '+target)
 if(target===diary&&fragment&&!ids.has(decodeURIComponent(fragment)))errors.add(source+' refers to missing #'+fragment)
 if(source===index)covers.add(target)
 if(source===launcher)launchFiles.add(target)
}
for(const f of files){
 if(f.endsWith('.md')){
   for(const [,url] of read(f).matchAll(/\]\(([^)\s]+)\)/g))check(f,url)
 }else if(f===diary||f===launcher||f.startsWith('chronicles/experiments/')&&f.endsWith('.html')){
   const body=f===diary?page:read(f).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
   for(const [,url] of body.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi))check(f,url)
   if(f===launcher)for(const [,src] of read(f).matchAll(/<script\b[^>]*?\bsrc=["']([^"']+)["']/gi))check(f,src)
 }
}
const guides=[...files].filter(f=>f.startsWith('docs/')&&f.endsWith('.md')&&f!==index)
for(const file of guides)if(!covers.has(file))errors.add(index+' omits '+file)
for(const file of ['README.md','CONTRIBUTING.md','CHRONICLES.md',index,diary,launcher,'CAMPUS-PLAN.html'])
 if(!files.has(file))errors.add('Missing '+file)
for(const file of ['tools/lens.js','game/core.js','game/style.css'])
 if(!launchFiles.has(file))errors.add(launcher+' omits '+file)
if(errors.size){
 console.error([...errors].slice(0,25).join('\n'))
 throw Error(errors.size+' handoff problems')
}
console.log(links+' local references, '+guides.length+' indexed guides, '+launchFiles.size+' launcher dependencies')
