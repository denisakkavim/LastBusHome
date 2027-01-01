/* The title is another camera on the real Parade. No story time elapses
   here. The unattended window must never write a new save over an old one. */
(() => {
'use strict'
const S=game,{$}=S;
const touch=()=>!!S.touch?.active;
let root,record,rows=[],selected=0,page='home',age=0;
const clock=t=>[Math.floor(t),Math.floor(t*60)%60].map(n=>String(n).padStart(2,'0')).join('.');
function view(v){
  // Keep the parked Pixo inside the narrower horizontal field on a phone.
  const offset=touch()?Math.max(0,.9-v.w/v.h)*.53:0;
  return {...v,x:-69.46+.24*Math.sin(age*.094),z:-177.66-.39*Math.sin(age*.072),y:1.19,
    yaw:offset-.008+.018*Math.sin(age*.061),pitch:-.013,fov:.942,hour:16.41,rain:.42,time:age}
}
function start(mode){
  if(!S.menu)return;
  S.audio.unlock();S.audio.click();
  S.menu=false;S.panel=null;S.keys.clear();root.remove();$('hud').hidden=false;
  if(mode==='resume'||mode==='roam'&&record)S.load();
  if(mode==='roam')S.story.free();
  if(mode==='new'){
    S.story.resume();S.say(touch()?'Follow the gold marker to Immy':'Follow the gold marker   ·   M for map and fast travel',5)
  }
  S.update(.001);S.render();S.save();
}
function choose(i,play=false){
  const list=[...root.querySelectorAll('button')];
  selected=(i+list.length)%list.length;
  list.forEach((b,j)=>{b.classList.toggle('chosen',j===selected);b.tabIndex=j===selected?0:-1});
  $('openingDesc').textContent=touch()&&page==='replace'?'Starting again replaces your current journey.':rows[selected][1];
  if(play)S.audio.click()
}
function show(which='home',index=0,files){
  if(which!=='files')S.vault?.cancel();
  page=which;
  const stage=record?.stage||0;
  rows=[];
  if(page==='files')rows=files;
  else if(page==='home'){
    if(record)rows.push(['Continue',S.area(record.p)+'   /   '+clock(record.hour)+'   /   '+(record.free?'Free roam':stage===9?'After the broadcast':'Chapter '+(stage+1)+' of 9'),()=>start('resume')]);
    rows.push(['New game','Start Jo’s story on the Parade in Leamington Spa.',()=>record?show('replace'):start('new')],
      ['Free roam',record?'Explore your saved world with the story on hold.':touch()?'Start the story later from your field book.':'Explore at your own pace. Start the story later with J.',()=>start('roam')],
      ['Settings','Sound, graphics, camera and journey files.',()=>show('settings')])
  }else if(page==='replace'){
    rows=[['Keep my journey','Return without changing your save.',()=>show()],
      ['Replace save','Start from the beginning. Your current journey will be lost.',()=>start('new')]]
  }else{
    const cycle=(key,opts)=>()=>{S[key]=opts[(opts.indexOf(S[key])+1)%opts.length];S.options?.();show('settings',selected)};
    rows=[['Graphics   ·   '+['Economy','Balanced','Fine'][S.detail],'Select the resolution and shadow quality.',cycle('detail',[0,1,2])],
      ['Sound   ·   '+Math.round(100*S.volume)+'%','Set the volume of traffic, weather and other sounds.',cycle('volume',[0,.25,.55,.8,1])],
      [(touch()?'Look':'Mouse')+'   ·   '+(S.sensitivity||1)+'×',touch()?'Swipe to look around. Tap to change sensitivity.':'Move the mouse to look around. No dragging needed.',cycle('sensitivity',[.5,1,1.5,2])],
      ['Frame cap   ·   '+(S.limit?'30':'Display'),'Use the lower cap for a lighter workload.',cycle('limit',[false,true])],
      ['Resolution   ·   '+(S.adaptive?'Adaptive':'Fixed'),'Adaptive trims resolution when play slows. The 30 fps cap and photo mode always use fixed resolution.',cycle('adaptive',[false,true])],
      ...(S.vault?[['Journey files','Export or load a journey on this device.',()=>S.vault.open(()=>show('settings',5),items=>show('files',0,items))]]:[]),
      ['Back','Return to the title screen.',()=>show()]]
  }
  let nav=$('openingList');nav.replaceChildren();
  for(let [j,[label,,action]] of rows.entries()){
    let b=document.createElement('button');b.textContent=label;b.type='button';
    b.onpointermove=e=>{if(e.pointerType!=='touch'&&j!==selected)choose(j)};
    b.onfocus=()=>choose(j);
    b.onclick=()=>{S.audio.unlock();choose(j,true);action()};nav.append(b)
  }
  root.classList.toggle('subPage',page!=='home');
  root.dataset.page=page;
  choose(index)
}
function key(e){
  if(!S.menu)return;
  if(e.altKey||e.metaKey||e.ctrlKey)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(e.repeat)return;
  S.audio.unlock();
  if(['ArrowDown','KeyS','Tab'].includes(e.code))choose(selected+(e.shiftKey?-1:1),true);
  if(['ArrowUp','KeyW'].includes(e.code))choose(selected-1,true);
  if(['Enter','Space','NumpadEnter'].includes(e.code))rows[selected][2]();
  if(e.code==='Escape')show()
}
function open(){
  S.menu=true;S.panel='title';$('hud').hidden=true;record=S.readSave();
  S.readOptions();root=document.createElement('main');root.id='opening';
  root.innerHTML=`<div class="depart"><svg width="43" height="24" viewBox="0 0 43 24" fill="none" stroke="currentColor" stroke-width="3.6"><path d="M1 21V4l10 10L21 4v17M21 4l10 10L41 4v17"/></svg>MILL WEIR &nbsp; STUDIO</div>
    <div class="destination"><div class="busline"><span>U1</span><i></i> LEAMINGTON SPA</div>
    <h1>LAST BUS<br><em>HOME</em></h1>
    <nav id="openingList" aria-label="Main menu"></nav>
    <div id="openingDesc" aria-live="polite"></div></div>
    <footer><span>↑ ↓ &nbsp; SELECT &nbsp; &nbsp; ↵ &nbsp; CONFIRM</span><span class="touchGuide">Stick to move · Swipe to look</span><span>WARWICKSHIRE &nbsp; / &nbsp; OCT 2018</span></footer>`;
  if(touch()&&window.previewBuild){
    const label=document.createElement('span');
    label.className='buildStamp';label.textContent='Preview '+window.previewBuild;
    root.querySelector('.touchGuide').after(label)
  }
  document.body.append(root);show();document.addEventListener('keydown',key,true)
}
function back(){if(S.save())location.reload()}
S.title={open,view,back,tick(dt){age+=dt}};
})();
