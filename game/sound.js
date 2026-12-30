/* Place-specific Web Audio. No samples or network. */
(() => {
'use strict'
const S=game, {min,max,abs,hypot,sin}=Math;
let murmur,roomTone,chatter=.3;
let ac,out,buffer,beds={},engine,rev,noise,water,tyres,foot=0,chirp=1,city,other,wind;
const rng=G.rand(429);
function gain(value,dest=out){
  let g=ac.createGain();g.gain.value=value;g.connect(dest);return g
}
function change(p,v,t=.12){p.setTargetAtTime(v,ac.currentTime,t)}
function filter(f,type,dest){
  let b=ac.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=.55;b.connect(dest);return b
}
function hiss(f,value,dest=out,type='lowpass'){
  let b=ac.createBufferSource(),g=gain(value,dest);b.buffer=buffer;b.loop=true;
  b.connect(filter(f,type,g));b.start(0,rng()*2);return g
}
function motor(freq,type,value){
  let b=ac.createOscillator(),g=gain(value);b.type=type;
  b.connect(filter(295,'lowpass',g));b.frequency.value=freq;b.start();return [b.frequency,g.gain]
}
function unlock(offline){
  if(ac){if(ac.state==='suspended')ac.resume();return}
  const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
  ac=offline||new Audio();out=gain(.38,ac.destination);
  buffer=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);
  let data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=rng()*2-1;
  murmur=hiss(490,0,out,'bandpass');roomTone=hiss(105,0);wind=hiss(470,.045);city=hiss(152,.075);noise=hiss(4600,0);
  water=hiss(1190,0,out,'bandpass');tyres=hiss(2100,0,out,'bandpass');
  engine=motor(40,'sawtooth',0);rev=motor(87,'triangle',0);other=motor(54,'triangle',0);
  if(!offline)ac.resume()
}
function pulse(f,end,len,vol,type='sine',delay=0){
  if(!ac)return;
  let t=ac.currentTime+delay,g=gain(0),b;
  if(type==='noise'){
    b=ac.createBufferSource();b.buffer=buffer;
    b.connect(filter(f,'bandpass',g))
  }else{
    b=ac.createOscillator();b.type=type;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(end,t+len);b.connect(g)
  }
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);
  g.gain.exponentialRampToValueAtTime(.0001,t+len);
  b.start(t);b.stop(t+len+.03);b.onended=()=>{g.disconnect();b.disconnect()}
}
function start(fail){
  pulse(1800,1,.11,.31,'noise');
  for(let i=0;i<(fail?4:6);i++){
    pulse(105+i*6,48,.19,.15,'triangle',i*.108);
    pulse(691,1,.115,.21,'noise',i*.108+.04)
  }
  if(!fail)pulse(48,103,.63,.118,'sawtooth',.54)
}
function snippet(kind){
  if(kind==='car'){start(true);setTimeout(()=>start(false),1010)}
  if(kind==='mug'){
    pulse(723,560,.103,.19,'noise');pulse(1291,1234,.292,.052,'sine');
    pulse(2110,2099,.144,.041,'sine',.062);pulse(140,93,.123,.105,'sine')
  }
  if(kind==='bell')for(let f of [815,1207,1820,2503])pulse(f,f-4,1.85,.06,'sine');
  if(kind==='queue')for(let j=0;j<7;j++)pulse(410+345*rng(),1,.23,.24,'noise',j*.143);
  if(kind==='water')for(let j=0;j<20;j++)pulse(450+rng()*1410,1,.48,.18,'noise',j*.08);
  if(kind==='bus'){pulse(4800,1,.84,.19,'noise');pulse(89,48,1.63,.103,'triangle',.26);pulse(1380,1380,.24,.08,'sine',.71)}
  if(kind==='shutter'){pulse(79,43,.44,.14,'sawtooth');for(let i=0;i<11;i++)pulse(1440,1,.16,.29,'noise',i*.066)}
  if(kind==='room'){pulse(310,1,2.1,.24,'noise');pulse(183,158,.215,.13,'triangle',.87)}
}
function update(dt){
  if(!ac)return;
  let a=S.focus(),c=S.car||S.passenger,v=abs(a.speed||0),r=S.rain;
  change(out.gain,S.volume*(S.panel?.24:.74),.09);
  let wet=atlas.pois.filter(p=>p.kind==='river'||p.kind==='garden').reduce((n,p)=>min(n,world.dist(a,p)),300);
  const zone=S.zone?.sound||S.room?.sound,inside=!!S.room&&!S.room.openAir;
  const packed=['cafe','club','pub'].includes(zone), club=zone==='club';
  change(murmur.gain,packed?(club?.31:.213):0);change(roomTone.gain,inside?(packed?.25:.07):0);
  if(inside&&(chatter-=dt)<0){
    chatter=packed?.28+rng()*.6:2+rng()*6;
    if(packed){
      let f=95+rng()*115;
      for(let j=0;j<4;j++)pulse(f*(1+.14*rng()),f*(.92+.18*rng()),.255,.023,'triangle',.127*j);
      if(club){pulse(91,42,.28,.17,'sine');pulse(1074,1,.112,.12,'noise',.153)}
      else if(rng()<.42){pulse(1552,1548,.26,.043);pulse(2410,2408,.21,.019,'sine',.053)}
    }else pulse(1396,1,.294,.054,'noise')
  }
  if(inside)r=0;
  change(noise.gain,.005+r*r*(S.first&&c?.073:.18));
  change(wind.gain,inside?0:.044+.002*v+.033*sin(S.time*.312)**2);
  change(water.gain,inside?0:.152*max(0,1-wet/62));
  let on=c&&(c.running||S.passenger),rpm=on?26+min(53,v*5%(51))+min(v,10)*2:36;
  change(engine[0],rpm,.075);change(engine[1],on?.043+.002*v:0,.04);
  change(rev[0],rpm*2.018);change(rev[1],on?.038+.002*v:0);
  change(tyres.gain,c?v*.0031*(.53+r):0);
  let nearest=40,s=0;
  for(let vehicle of cast.traffic.concat(bus.cars)){
    if(vehicle===a)continue;
    let d=world.dist(a,vehicle);if(d<nearest){nearest=d;s=vehicle.speed}
  }
  change(other[0],50+abs(s)*2.7);change(other[1],inside?.001:.079*(1-nearest/40));
  change(city.gain,inside?.02:.05+.23*(1-nearest/40)+max(0,1-(S.trainDistance||500)/93)*.38);
  if(!c&&v>.5){
    foot+=dt*v;
    if(foot>.8+v*.086){
      foot=0;pulse(276,1,.115,.24,'noise');pulse(101,52,.088,.083,'sine');
      if(inside&&!packed)pulse(304,1,.28,.056,'noise',.074);
      if(r>.1)pulse(3140,1,.135,r*.168,'noise',.033)
    }
  }
  if(!inside&&(chirp-=dt)<0){
    chirp=3+rng()*9;
    if(wet<120&&S.hour>6&&S.hour<17&&r<.48){
      pulse(2897,3673,.11,.031,'sine');pulse(3210,2140,.164,.035,'sine',.125)
    }else if(r>.4)pulse(2990,1,.21,.145,'noise')
  }
}
S.audio={unlock,update,start,snippet,pulse,horn(){pulse(371,366,.31,.11,'sawtooth');pulse(477,472,.33,.082,'triangle')},
  bump(){pulse(429,1,.33,.56,'noise');pulse(93,31,.311,.24,'triangle')},
  pause(){if(ac)change(out.gain,S.volume*.14)},click(){pulse(1260,1120,.097,.062,'sine')}}
})();
