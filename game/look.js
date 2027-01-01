/* Free look. Raw deltas in the Mac app, pointer lock when requested in
   browsers, unbuttoned movement on the canvas when lock is unavailable. */
(() => {
'use strict'
const S=game,canvas=S.$('screen'),bridge=window.webkit?.messageHandlers?.capture;
let active=false,focused=true;
function turn(dx,dy){
  if(!focused||S.panel||!Number.isFinite(dx+dy))return;
  const rate=.00345*(S.sensitivity||1);
  S.yaw+=Math.max(-.65,Math.min(.65,dx*rate));
  S.pitch=Math.min(.91,Math.max(-1.21,S.pitch-dy*rate));
  S.look=2.2
}
window.nativeLook=(dx,dy)=>{if(active)turn(dx,dy)};
window.nativeRelease=()=>{active=false};
function capture(){
  if(active||S.test||S.panel||S.touch?.active||!focused)return;
  if(bridge){active=true;bridge.postMessage(true)}
  else if(canvas.requestPointerLock){
    try{canvas.requestPointerLock()?.catch(()=>{})}catch{}
  }
}
function release(){
  if(active&&bridge)bridge.postMessage(false);
  active=false;
  if(document.pointerLockElement===canvas)document.exitPointerLock()
}
document.addEventListener('pointerlockchange',()=>{active=document.pointerLockElement===canvas});
window.addEventListener('blur',()=>{focused=false;release();S.audio?.pause()});
window.addEventListener('focus',()=>{focused=true});
canvas.addEventListener('pointerdown',e=>{
  if(e.button===0){
    focused=true;S.audio?.unlock();
    if(e.pointerType!=='touch'&&!S.touch?.active)capture()
  }
});
canvas.addEventListener('pointermove',e=>{
  if((!bridge||!active)&&e.pointerType!=='touch'&&!S.touch?.dragging)turn(e.movementX,e.movementY)
});
document.addEventListener('keydown',e=>{
  if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat&&!S.panel&&/^Key[WASD]$/.test(e.code))capture()
});
S.pointer={release,capture,turn};
})();
