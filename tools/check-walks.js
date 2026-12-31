// The book is a single HTML file. Work on a copy, in a disposable profile.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const base=path.resolve(__dirname,'..'),dir=path.join(base,'.work','guide-proof')
const input=path.join(base,'chronicles','experiments','kit-walks.html')
fs.mkdirSync(dir,{recursive:true})
function test(){
 let n=0
 function check(v,k){if(!v)throw Error(k);n++}
 try{
  check(all.length===76&&plates.length===73,'Counts')
  check(new Set(all.map(p=>p.slug)).size===all.length,'Unique links')
  check(current.name==='Mathematics','Deep link')
  check(document.documentElement.scrollWidth<=innerWidth,'Width')
  const hashes=new Set()
  for(const p of all){
   openPin(p)
   check($('room').src===plates[p.id].src&&$('name').textContent===p.name&&$('tip').textContent.length>10,'Caption '+p.name)
   check($('list').querySelectorAll('[aria-current]').length===1,'Button '+p.name)
   check(surface.width>0&&surface.height>0,'Map '+p.name)
   check(location.hash==='#'+p.slug,'Address '+p.name)
   hashes.add(surface.toDataURL('image/jpeg',.42).slice(-2140))
  }
  check(hashes.size>60,'Distinct charts '+hashes.size)
  function query(value){$('query').value=value;$('query').dispatchEvent(new Event('input'))}
  query('zeeman');check(current.name==='Mathematics','Zeeman alias')
  for(const l of ['U1','11']){
   $('line').value=l;$('line').dispatchEvent(new Event('change'))
   check(current.name==='Mathematics'&&current.path.lines.includes(l),'Maths '+l)
  }
  $('reset').click()
  query('pub');check(subset.some(p=>p.name.includes('Satchwell')),'Pub')
  query('zzzzzz');check(!$('empty').hidden,'No results')
  $('reset').click();$('area').value='Coventry';$('line').value='11';$('line').dispatchEvent(new Event('change'))
  check(subset.length>5&&subset.every(p=>p.town==='Coventry'&&p.path.lines.includes('11')),'Bus filter')
  const before=current
  $('next').click();check(current!==before,'Next');$('previous').click();check(current===before,'Back')
  $('reset').click();$('list').querySelector('[data-i="'+all.find(o=>o.id===1).key+'"]').click()
  check(current.id===1,'Selection')
  openPin(all.find(p=>p.id===window.startId))
  document.body.dataset.result='PASS '+n
 }catch(e){document.body.dataset.result=e.message}
}
const dest=path.join(dir,'proof.html')
const id=Number(process.argv[2]||1)
fs.writeFileSync(dest,fs.readFileSync(input,'utf8').replace('</body>',()=>'<script>window.startId='+id+';('+test+')()</script></body>'))
const result=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
 '--headless','--user-data-dir='+path.join(dir,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
 '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
 '--disable-extensions','--disable-sync','--disable-crash-reporter','--disable-breakpad','--hide-scrollbars','--window-size=1320,910',
 '--virtual-time-budget=4600','--dump-dom','--screenshot='+path.join(dir,'page-'+id+'.png'),pathToFileURL(dest).href+'#mathematics'
],{encoding:'utf8',timeout:45000,maxBuffer:64*1024*1024})
const status=result.stdout?.match(/data-result="(.*?)"/)?.[1]
if(result.error||result.status||!/^PASS [0-9]+$/.test(status))throw Error(result.error||status||result.stderr?.slice(-200))
console.log('Visitor guide · '+status)
