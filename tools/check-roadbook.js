// Test a bound copy in a temporary local Chrome profile. Leave the original
// byte-for-byte intact. No gameplay saves are touched.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const filename='kit-roadbook.html',base=path.resolve(__dirname,'..')
const dir=path.join(base,'.work','proof-drive')
const input=path.join(base,'chronicles','experiments',filename)
fs.mkdirSync(dir,{recursive:true})
function test(){
 let tests=0
 const check=(v,n)=>{if(!v)throw Error(n); tests++}
 const key=key=>document.dispatchEvent(new KeyboardEvent('keydown',{key}))
 try{
   check(innerWidth>=document.documentElement.scrollWidth,'width '+document.documentElement.scrollWidth)
   for(const el of document.querySelectorAll('#jump button')){el.click();check(el.hasAttribute('aria-current'),el.textContent)}
   check(current===67,'end')
   key('ArrowLeft');check(current===66,'left')
   key('ArrowRight');check(current===67,'right')
   $('bigger').click();check($('screen').open&&$('photo').src===frames[67].image,'enlarge');$('back').click();check($('photo').src===frames[66].image,'switch');$('close').click();check(!$('screen').open,'close');key('Home');check(current===0,'home')
   key('End');check(current===67,'end')
   for(let i=0;i<68;i++){
     $('scrub').value=i;$('scrub').dispatchEvent(new Event('input'))
     check(current===i&&$('picture').src===frames[i].image,'frame '+i)
     check(+$('ring').getAttribute('cx')===frames[i].x&&+$('pin').getAttribute('cy')===frames[i].z,'map '+i)
     check(document.querySelectorAll('[aria-current]').length===1,'hop '+i)
   }
   $('play').click()
   setTimeout(()=>{
      try{
        check(current===1,'autoplay')
        $('play').click()
        check(!timer,'pause')
        select(+location.hash.slice(1)||0)
        document.body.dataset.results='PASS '+tests
      }catch(e){document.body.dataset.results=e.message}
   },2200)
 }catch(e){document.body.dataset.results=e.message}
}
const dest=path.join(dir,'proof.html')
fs.writeFileSync(dest,fs.readFileSync(input,'utf8').replace('</body>',()=>'<script>('+test+')()</script></body>'))
const result=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
 '--headless','--user-data-dir='+path.join(dir,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
 '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
 '--disable-extensions','--disable-sync','--disable-crash-reporter','--disable-breakpad','--hide-scrollbars','--window-size=1280,930',
 '--virtual-time-budget=5000','--dump-dom','--screenshot='+path.join(dir,'index.png'),pathToFileURL(dest).href
],{encoding:'utf8',timeout:35000,maxBuffer:64*1024*1024})
const message=result.stdout?.match(/data-results="(.*?)"/)?.[1]
if(result.error||result.status||!/^PASS 223$/.test(message))throw Error(result.error||message||result.stderr?.slice(-200))
console.log('Road book · '+message)
