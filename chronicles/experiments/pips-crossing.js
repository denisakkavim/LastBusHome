// node chronicles/experiments/pips-crossing.js
// An optional Chrome replay on the development Mac. Give the private copy
// of the offline game its own profile. Leave the three screenshots there.
'use strict'
const fs=require('node:fs'), path=require('node:path')
const assert=require('node:assert/strict'), {execFileSync}=require('node:child_process')
const root=path.resolve(__dirname,'../..'), scratch=path.join(root,'.work')
fs.mkdirSync(scratch,{recursive:true})
const copy=fs.mkdtempSync(path.join(scratch,'pips-crossing-'))
for(const file of ['game','Last Bus Home.html','tools/lens.js','tools/shoot']){
  fs.cpSync(path.join(root,file),path.join(copy,file),{recursive:true})
}
function crossing(){
  const capture=runTests
  window.runTests=()=>{
    const S=game,{point:g,yaw,toLocal}=atlas.academic,p=S.p
    const [x,z]=g(-29.5,58.4), wanted=S.query.get('square')
    S.warp({x,z},yaw)
    if(!S.first)S.key({code:'KeyV',preventDefault(){}})
    S.pitch=-.09
    const move=down=>document.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code:'KeyW',bubbles:true}))
    const actors=[],real=cast.person
    cast.person=(q,...args)=>{
      if(q.customer&&!q.customer.parcel)actors.push(q)
      return real(q,...args)
    }
    function step(n){
      for(let i=0;i<n;i++){
        S.update(1/30)
        if(i%5===0||i===n-1){
          actors.length=0
          S.render()
        }
      }
    }
    function mark(tag){
      if(wanted!==tag)return false
      capture()
      document.body.dataset.result=JSON.stringify({
        tag,t:S.time,uv:toLocal(p.x,p.z),grip:actors.some(a=>a.grip),wave:actors.some(a=>a.hail>.1)
      })
      return true
    }
    function check(ok,label){if(!ok)throw Error('Academic Square / '+label)}
    move(true);step(50);move(false);step(6)
    S.yaw=yaw+1.73;step(4)
    const [u,v]=toLocal(p.x,p.z)
    check(u< -29&&u> -30&&v<54&&v>52,'Walk onto grass')
    check(actors.length===2&&actors.some(o=>o.grip),'Hold for crossing')
    if(mark('wait'))return
    step(117)
    check(actors.some(o=>o.grip)&&actors.every(o=>!o.hail),'Still in hand beside Jo')
    if(mark('stay'))return
    S.yaw=yaw;move(true);step(55);move(false);step(12)
    S.yaw=yaw+2.39
    let change=false
    for(let j=0;j<16;j++){
      step(5)
      if(actors.length===2&&!actors.some(o=>o.grip)){change=true;break}
    }
    check(change,'Throw resumes')
    step(7)
    mark('resume')
  }
}
fs.appendFileSync(path.join(copy,'tools/lens.js'),'\n;('+crossing.toString()+')()\n')
for(const tag of ['wait','stay','resume']){
  const name='lane-'+tag
  execFileSync('sh',['tools/shoot',name,'square='+tag+'&clean'],{cwd:copy,timeout:90000})
  const html=fs.readFileSync(path.join(copy,'.work',name+'.html'),'utf8')
  const result=JSON.parse(html.match(/data-result="([^"]+)"/)[1].replaceAll('&quot;','"'))
  assert.equal(result.tag,tag)
  assert.equal(result.grip,tag!=='resume')
  assert.equal(result.wave,tag==='wait')
  console.log(tag,'at',result.t.toFixed(3),'s',result.uv.map(v=>v.toFixed(2)).join(', '))
}
console.log('Frames in',path.relative(root,path.join(copy,'.work')))
