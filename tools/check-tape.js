// Chrome advances its virtual timer during an offline audio render. Give
// the mixer a real clock, and wait for the sample-by-sample test to finish.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {spawn}=require('node:child_process')
const work=path.join(__dirname,'../.work/aircheck')
fs.mkdirSync(work,{recursive:true})
const url=pathToFileURL(path.join(__dirname,'../Last Bus Home.html')).href
function check(mode){
  return new Promise((done,fail)=>{
    const child=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
      '--headless','--user-data-dir='+work,'--host-resolver-rules=MAP * ~NOTFOUND',
      '--disable-background-networking','--disable-component-update','--no-first-run','--disable-extensions',
      '--no-default-browser-check','--disable-sync','--disable-breakpad','--disable-crash-reporter',
      '--disable-features=OptimizationHints,MediaRouter','--enable-logging=stderr',url+'?test=1&clockTest&tape='+mode
    ],{stdio:['ignore','ignore','pipe']})
    let tail='',result
    function stop(o){
      if(result)return
      result=o
      clearTimeout(limit)
      if(child.exitCode==null)child.kill('SIGTERM')
    }
    const limit=setTimeout(()=>stop({error:'No aircheck '+tail.slice(-200)}),45000)
    child.stderr.on('data',chunk=>{
      tail=(tail+chunk).slice(-12000)
      const info=tail.match(/TAPE_RESULT (\{[^\n]*?\}) TAPE_END/)
      if(info)try{stop(JSON.parse(info[1]))}catch(e){stop({error:e.message})}
    })
    child.on('error',e=>stop({error:e.message}))
    child.on('close',()=>{
      clearTimeout(limit)
      if(!result||result.error||result.mode!==mode||result.count<16||result.seconds<5||
        result.expected!==(mode==='bills'?'car':mode))return fail(Error(JSON.stringify(result)||tail.slice(-200)))
      console.log(mode,'·',result.count,'checks including all PCM samples,',result.seconds,'s')
      done()
    })
  })
}
;(async()=>{for(const mode of ['bills','bell','mug'])await check(mode)})()
  .catch(e=>{console.error(e);process.exitCode=1})
