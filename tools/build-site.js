// Build the public site from a verified, extracted Browser release and tracked diary.
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const [tag,extracted]=process.argv.slice(2)
assert(/^v\d+\.\d+(\.\d+)?$/.test(tag),'Expected a release tag')
const player=path.join(extracted,'Last Bus Home '+tag.slice(1)+' Browser')
const repo='https://github.com/denisakkavim/LastBusHome'
const asset=repo+'/releases/download/'+tag+'/Last-Bus-Home-'+tag+'-'
const out='.work/pages'
fs.mkdirSync(out,{recursive:true})
assert.equal(fs.readdirSync(out).length,0,'Use an empty .work/pages directory')
const write=(f,data)=>{
  const file=path.join(out,f)
  fs.mkdirSync(path.dirname(file),{recursive:true})
  fs.writeFileSync(file,data)
}
const text=f=>fs.readFileSync(f,'utf8')
const read=f=>fs.readFileSync(f)
for(const name of ['parade.jpg','site.css','mark.svg'])write(name,read('site/'+name))
write('index.html',text('site/index.html').replaceAll('{{tag}}',tag).replaceAll('{{repo}}',repo).replaceAll('{{asset}}',asset))
const launcher=text(path.join(player,'Last Bus Home.html'))
write('play/index.html',launcher)
for(const [,name] of launcher.matchAll(/(?:src|href)="([^"]+)"/g)){
  assert(/^(game|tools)\/[\w.-]+\.(css|js)$/.test(name),name)
  write('play/'+name,read(path.join(player,name)))
}
for(const name of ['LICENSE.md','LICENSES/PolyForm-Noncommercial-1.0.0.txt','LICENSES/CC-BY-NC-4.0.txt'])
  write('play/'+name,read(path.join(player,name)))
const archive=execFileSync('git',['ls-files','-z','chronicles','CAMPUS-PLAN.html'],{encoding:'utf8'}).split('\0').filter(Boolean)
for(const file of archive){
  if(!file.endsWith('.html')){write(file,read(file));continue}
  const html=text(file).replace(/href="(\.\.\/[^"]+)"/g,(link,ref)=>{
    const dest=path.normalize(path.join(path.dirname(file),ref.split('#')[0]))
    if(dest==='Last%20Bus%20Home.html')return 'href="../play/"'
    if(dest.startsWith('chronicles/')||dest==='CAMPUS-PLAN.html')return link
    return 'href="'+repo+'/blob/main/'+dest+'"'
  })
  write(file,html)
}
let bytes=0,links=0
for(const name of fs.readdirSync(out,{recursive:true})){
  const file=path.join(out,name)
  bytes+=fs.statSync(file).size
  if(!file.endsWith('.html'))continue
  const html=text(file).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
  for(const [,ref] of html.matchAll(/\b(?:href|src|data-image)=["']([^"']+)["']/gi)){
    if(/^(https?:|data:|#)/.test(ref))continue
    const dest=path.join(path.dirname(file),decodeURIComponent(ref.split('#')[0]))
    assert(!ref.startsWith('/') && fs.existsSync(dest),name+' → '+ref)
    links++
  }
}
assert(bytes<1e9,'Pages site exceeds 1 GB')
console.log(tag,links,'local links checked,',bytes,'bytes')
