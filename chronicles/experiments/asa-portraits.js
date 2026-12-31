// Run from the project with node chronicles/experiments/asa-portraits.js.
// This private launcher reuses the local game and captures the WebGL layer
// during dialogue. It adds chapter names beneath each shot for inspection.
'use strict'
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'../..'),out=path.join(root,'.work','asa-portraits');
fs.mkdirSync(out,{recursive:true});
function shoot(){
  window.runTests=()=>{
    const S=game,wet=S.query.has('rain'),alternate=S.query.has('other');
    const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d');
    const w=520,h=Math.round(w*innerHeight/innerWidth),gap=38;
    sheet.width=w*3;sheet.height=(h+gap)*3;
    sheet.style.cssText='position:fixed;inset:0;width:100%;height:100%;background:#071015;z-index:9999';
    function press(code){
      for(const type of ['keydown','keyup'])
        (document.activeElement||document).dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true,cancelable:true}))
    }
    function check(flag,detail){if(!flag)throw Error(detail+' at chapter '+(S.stage+1))}
    S.hour=wet?18.35:15.35;
    S.autoRain=false;S.rain=S.rainTarget=wet?.83:.11;
    for(let i=0;i<9;i++){
      press('KeyM');press('KeyF');S.update(.02);S.update(.02);
      const {x,z}=S.p;
      const scene=S.story.current();
      if(scene.clip){
        S.keys.add('Space');
        for(let t=0;t<120&&!S.panel;t++)S.update(1/60);
        S.keys.clear()
      }else press('KeyF');
      check(S.panel==='chapter'&&S.portrait,'Expected a camera cut');
      S.render();
      const v=S.view;
      check(S.renderer.gl.getError()===0,'GL error');
      if(scene.who){
        const dx=v.subject.x-v.x,dz=v.subject.z-v.z;
        const a=dx*Math.sin(v.yaw)-dz*Math.cos(v.yaw);
        const b=dx*Math.cos(v.yaw)+dz*Math.sin(v.yaw);
        const u=.5+b*innerHeight/(2*a*innerWidth*Math.tan(v.fov/2));
        check(u>.19&&u<.39&&a>1,'Actor behind the card');
        if(wet)check(v.lights?.length>=2,'Missing night lamps')
      }
      const sx=(i%3)*w,sy=Math.floor(i/3)*(h+gap);
      ctx.drawImage(S.$('screen'),sx,sy,w,h);ctx.fillStyle='#fff';ctx.font='bold 18px Helvetica';
      ctx.fillText('0'+(i+1)+'    '+scene.title+'    '+(scene.who||''),sx+14,sy+h+24);
      if(alternate)press('ArrowDown');
      press('Enter');S.update(.02);
      check(S.stage===i+1&&!S.portrait&&S.p.x===x&&S.p.z===z,'Cut changed the journey')
    }
    check(S.journal.length===9&&S.panel==='final','Ending');
    document.body.append(sheet);
    document.body.dataset.cuts='9'
  }
}
const src=fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8');
const file=path.join(out,'show.html');
fs.writeFileSync(file,src.replace('<head>','<head><base href="../../">').replace('try{game.start()',()=> '('+shoot.toString()+')();try{game.start()'));
for(const name of ['day','rain','day-other','rain-other']){
  const url=pathToFileURL(file);url.search='?test=1'+(name.includes('rain')?'&rain':'')+(name.includes('other')?'&other':'');
  const p=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(out,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking',
    '--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-sync','--disable-breakpad',
    '--disable-crash-reporter','--window-size=1560,1020','--hide-scrollbars','--virtual-time-budget=1500','--screenshot='+path.join(out,name+'.png'),
    '--dump-dom',url.href],{cwd:root,encoding:'utf8',timeout:60000,maxBuffer:5000000});
  if(p.status!==0||!p.stdout.includes('data-cuts="9"')||!p.stdout.includes('id="fault" hidden')){
    console.error(p.stdout?.match(/id="fault"[^>]*>[^<]+/)?.[0]||p.stderr?.slice(-500));
    process.exitCode=1;break
  }
  console.log(name+' passed 9 camera cuts, each choice returned Jo to the same spot.')
}
