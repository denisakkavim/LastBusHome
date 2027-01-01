// Serve only the staged files under the same path as the GitHub project site.
'use strict'
const http=require('node:http'), path=require('node:path'), fs=require('node:fs')
const {spawn}=require('node:child_process')
const root=path.resolve('.work/pages')
const prefix='/LastBusHome/'
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'}
const server=http.createServer((req,res)=>{
  const url=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
  const file=path.resolve(root,url.slice(prefix.length)+(url.endsWith('/')?'index.html':''))
  if(!url.startsWith(prefix)||!file.startsWith(root+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){
    res.writeHead(404).end()
    return
  }
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream')
  fs.createReadStream(file).pipe(res)
})
server.listen(0,'127.0.0.1',()=>{
  const url='http://127.0.0.1:'+server.address().port+prefix+'play/'
  const child=spawn(process.execPath,['tools/ci-browser.js','--site',url],{stdio:'inherit'})
  child.on('exit',code=>{server.close();process.exitCode=code??1})
})
