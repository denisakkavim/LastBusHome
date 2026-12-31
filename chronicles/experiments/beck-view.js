// Pilot capture rig, appended to the end of tools/lens.js in a disposable
// copy of the source. Do not include this in the shipping launcher.
// tools/shoot heels 'clean&cut=prints&a=1.84&tick=85&p=-.63&d=2' 1360,800
// tools/shoot crossing 'clean&cut=wade&a=2.48' 1360,800
// tools/shoot evening 'clean&cut=wade&a=2.48&hour=16.45' 1360,800
// tools/shoot impact 'clean&cut=impact' 1360,800
if(game.test&&game.query.has('cut')){const capture=window.runTests; window.runTests=()=>{
  const S=game,grid=atlas.academic,{sin,cos,PI}=Math
  const keys=S.keys,cut=S.query.get('cut')
  const [x,z]=grid.point(Number(S.query.get('u')||-35),62)
  const Y=grid.yaw+PI;
  const tick=(n,until)=>{for(let i=0;i<n&&!until?.();i++)S.update(1/60)}
  const tap=code=>['keydown','keyup'].forEach(type=>document.dispatchEvent(new KeyboardEvent(type,{bubbles:true,code,key:code.slice(-1)})))
  S.warp({x,z},Y);S.pitch=-.29;S.hour=Number(S.query.get('hour')||15);S.autoRain=false;
  S.rainTarget=S.rain=Number(S.query.get('rain')||.03);S.detail=Number(S.query.get('d')||2)
  keys.add('KeyW');tick(110);tap('Space');tick(150,()=>S.wading)
  if(!S.wading)throw Error('Missed the water')
  if(cut==='impact')tick(10)
  if(cut==='wade'||cut==='still')tick(Number(S.query.get('tick')||72))
  if(cut==='still'){keys.clear();tick(140)}
  if(['prints','dry','climb'].includes(cut)){
    tick(18);keys.clear();tap('KeyE');tick(300,()=>!S.wading);S.yaw=Y+PI
    if(cut==='prints'||cut==='dry'){keys.add('KeyW');tick(Number(S.query.get('tick')||73));keys.clear()}
    if(cut==='dry')tick(39*60)
  }
  keys.clear()
  S.yaw+=Number(S.query.get('a')||0)
  S.pitch=Number(S.query.get('p')||(['dry','prints'].includes(cut)?-.62:-.175))
  S.render();capture()
  const uv=grid.toLocal(S.p.x,S.p.z).map(p=>p.toFixed(2))
  document.body.dataset.result=JSON.stringify({cut,uv,phase:S.p.phase,y:S.p.y,kit:S.p.pondKit,dips:S.jobs.dips})
}}
