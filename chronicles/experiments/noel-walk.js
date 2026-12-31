/* Local Lower Precinct regression. Run after tools/lens.js only on an isolated test page.
   No warp. Map search and fast travel, walking through the doorway, F and 1 for
   each of three clues, exit on foot, read the local save and verify the outcome. */
if(game.query.has('walkCourt'))window.runTests=()=>{
  const S=game, gl=S.renderer.gl, done=[]
  const tick=n=>{for(let j=0;j<n&&!S.panel;j++)S.update(1/60)}
  function key(code,n=1){
    document.dispatchEvent(new KeyboardEvent('keydown',{code,key:code.slice(-1),bubbles:true}))
    tick(n)
    document.dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}))
  }
  function check(ok,name){
    if(!ok)throw Error('Walk failed at '+name+' after '+done.join(', ')+' / '+JSON.stringify(S.room&&rooms.local(S.room,S.p)))
    done.push(name)
  }
  function button(id,term){
    const b=Array.from(document.querySelectorAll(id+' button')).find(b=>b.textContent.includes(term))
    check(b,term);b.click();tick(1)
  }
  key('KeyM')
  let field=S.$('search');field.value='Lower Precinct';field.dispatchEvent(new Event('input'))
  button('#results','The Precinct');button('.directions','Fast travel')
  check(S.nearDoor?.name==='The Precinct','at door')
  key('KeyW',53);check(S.room?.name==='The Precinct','walk in')
  const a=S.room
  function walk(x,z){
    const target=rooms.worldPoint(a,x,z)
    const d=()=>world.dist(S.p,target)
    S.yaw=Math.atan2(target.x-S.p.x,S.p.z-target.z)
    key('KeyW',Math.round(d()*60/3.04))
    if(S.room&&d()>.51)throw Error('Missed '+x+','+z+' by '+d().toFixed(3)+' at '+JSON.stringify(rooms.local(a,S.p)))
  }
  function act(n){
    check(S.spot===a.spots[n],a.spots[n].title)
    key('KeyF');check(S.panel==='souvenir','souvenir')
    key('Digit1');check(S.jobs.rotunda===n+1,'stamp '+(n+1))
    S.render();check(!gl.getError(),'GL')
  }
  walk(-7.5,5.36);act(0)
  walk(-4.64,6);walk(-4.44,26);walk(0,29.8);act(1)
  walk(4.54,23);walk(4.53,10.79);walk(0,11.04);act(2)
  walk(0,-.6);check(!S.room,'walk out')
  check(S.save()&&S.readSave().jobs.rotunda===3,'persisted')
  S.render();document.body.dataset.check=JSON.stringify({...S.stats,error:gl.getError()})
  document.body.dataset.result=done.join(' / ')
}
