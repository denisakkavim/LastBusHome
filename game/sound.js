/* Mill Weir · a field recorder made out of noise and moving filters.
   One gesture starts the graph. All effects share a master mute. */
(() => {
'use strict'
const S=game,{min,max,abs,sin,cos,hypot}=Math,rng=G.rand(429);
const clamp=(n,a=0,b=1)=>min(b,max(a,n));
const upshift=[7,13,20,28],downshift=[0,5.7,11.4,18.3,25.4];
const volume=()=>clamp(S.volume??.55)*.72;
let ac,out,street,buffer,wide,bank,unfocused=false,live=false;
const bed={},motors=[],passing=[],lastValue=new WeakMap();
let foot=0,lastRide=null,lastHold=false,lastRoom=null,wipe=0;
let ambience=.65,drip=.37,chatter=.38,rail=0,locationAge=1,previousHour;
let venue=0,previousZone,blink=0,gear=0;
const scene={x:0,z:0};
function gain(value,dest=out){
  const node=ac.createGain();node.gain.value=value;node.connect(dest);return node
}
function change(param,v,t=.105){
  const last=lastValue.get(param);
  if(v===last||v&&last&&abs(last-v)<abs(v)*.003)return;
  lastValue.set(param,v);param.setTargetAtTime(v,ac.currentTime,t)
}
function level(){
  if(!ac)return;
  const v=unfocused?0:volume();
  if(!v&&lastValue.get(out.gain)!==0){out.gain.cancelScheduledValues(ac.currentTime);out.gain.setValueAtTime(0,ac.currentTime);lastValue.set(out.gain,0)}
  else change(out.gain,v,.026)
}
function filter(f,type,dest,q=.6){
  const b=ac.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;b.connect(dest);return b
}
function pan(x,dest){
  if(!ac.createStereoPanner)return dest;
  const p=ac.createStereoPanner();p.pan.value=x;p.connect(dest);return p
}
function hiss(f,stereo=false,dest=street,type='lowpass'){
  const src=ac.createBufferSource(),g=gain(0,dest);
  src.buffer=stereo?wide:buffer;src.loop=true;src.playbackRate.value=.91+.17*rng();
  src.connect(filter(f,type,g));src.start(0,rng()*2);
  return g.gain
}
function rotor(freq,type,dest=street,cut=340){
  const b=ac.createOscillator(),g=gain(0,dest);
  b.type=type;b.connect(filter(cut,'lowpass',g));b.frequency.value=freq;b.start();
  return {set(f,v){change(b.frequency,f,.073);change(g.gain,v,.048)}}
}
function makeNoise(channels,sec){
  const b=ac.createBuffer(channels,Math.floor(ac.sampleRate*sec),ac.sampleRate);
  for(let j=0;j<channels;j++){
    const d=b.getChannelData(j);
    for(let i=0;i<d.length;i++)d[i]=rng()*2-1
  }
  return b
}
function wake(){
  if(live&&(ac.state==='suspended'||ac.state==='interrupted'))ac.resume().catch(()=>{});
  // On the title screen the settings action runs immediately after unlock.
  // There are no simulation ticks there to pick up its volume change.
  if(S.menu){
    const before=volume();
    queueMicrotask(()=>{
      if(S.menu&&before!==volume()){
        level();
        if(!before)pulse(1260,1120,.097,.062)
      }
    })
  }
}
function unlock(offline){
  if(ac){wake();level();return}
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!offline&&!Audio)return;
  try{ac=offline||new Audio()}catch{return}
  // Preserve quiet events. Rein in peaks when the player piles effects up.
  const limiter=ac.createWaveShaper();
  limiter.curve=Float32Array.from({length:2049},(_,i)=>{
    const x=i/1024-1,d=abs(x);
    return d<.65?x:Math.sign(x)*(.65+.3*Math.tanh((d-.65)/.3))
  });
  limiter.connect(ac.destination);
  out=gain(volume(),limiter);street=gain(S.menu?0:1,out);
  buffer=makeNoise(1,3.767);wide=makeNoise(2,4.087);
  bed.air=hiss(510,true);bed.city=hiss(180,true);bed.rain=hiss(5090,true);
  bank=pan(0,street);
  bed.roof=hiss(820,true,street,'bandpass');bed.water=hiss(1170,true,bank,'bandpass');
  bed.hall=hiss(148,true);bed.voices=hiss(465,true,street,'bandpass');
  bed.tyres=hiss(2220,true,street,'bandpass');bed.train=hiss(360,true,street,'bandpass');
  bed.heater=hiss(467,true);bed.grill=hiss(3664,true,street,'bandpass');
  motors.push(rotor(30,'sawtooth'),rotor(60,'triangle'),rotor(120,'triangle',street,760));
  for(let j=0;j<2;j++){
    const pos=pan(0,street);
    passing.push({pos,engine:rotor(63,'sawtooth',pos,254),wash:hiss(1270,false,pos,'bandpass')})
  }
  live=!offline;
  wake();
  if(live){
    window.addEventListener('blur',()=>{unfocused=true;level()});
    window.addEventListener('focus',()=>{unfocused=false;level()});
    document.addEventListener('visibilitychange',()=>{unfocused=document.hidden;level()});
  }
}
// The public six arguments still serve the field book, collision and pool cues.
// Optional pan and attack let a distant event have a softer leading edge.
function pulse(f,end,len,vol,type='sine',delay=0,x=0,rise=.008,hold=0){
  if(!ac||unfocused||vol<=0||volume()===0)return;
  const t=ac.currentTime+delay,pos=x?pan(clamp(x,-1,1),out):out,g=gain(0,pos);
  const noise=type==='noise',b=noise?ac.createBufferSource():ac.createOscillator();
  if(noise){
    b.buffer=buffer;b.connect(filter(f,'bandpass',g,.8));
  }else{
    b.type=type;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(end,t+len);b.connect(g)
  }
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+min(len*.35,rise));
  if(hold>rise&&hold<len)g.gain.linearRampToValueAtTime(vol*.67,t+hold);
  g.gain.exponentialRampToValueAtTime(.0001,t+len);
  if(noise)b.start(t,rng()*1.37);else b.start(t);
  b.stop(t+len+.03);b.onended=()=>{g.disconnect();b.disconnect();if(pos!==out)pos.disconnect()}
}
// Handle, rubber seal, outer panel and loose bits of glass and trim.
// The door is on the driver's right. A hire passenger boards at the kerb.
function carDoor(enter,taxi){
  const x=(taxi?-1:1)*(enter?.46:.29),at=enter?.165:.274;
  pulse(3670,1,.062,.268,'noise',0,x,.002);
  pulse(1065,604,.079,.094,'triangle',.032,x,.003);
  pulse(1630,1,.214,.112,'noise',.041,x,.059);
  pulse(423,1,.218,.401,'noise',at,x,.003);
  pulse(taxi?104:134,66,.337,.198,'sine',at,x*.61,.005);
  pulse(206,169,.255,.092,'sine',at+.009,x,.004);
  pulse(2581,1,.094,.27,'noise',at+.019,x,.002);
  pulse(669,628,.108,.058,'triangle',at+.042,x,.002);
  pulse(3211,1,.078,.145,'noise',at+.079,x,.002);
  if(taxi&&enter){
    // Coat on the rear seat, then a little squelch from the cab radio.
    pulse(932,1,.43,.127,'noise',.26,-.62,.105);
    pulse(2012,1,.241,.092,'noise',.67,.36,.023,.091);
    pulse(712,279,.048,.049,'triangle',.791,.32)
  }
}
function start(fail,offset=0){
  // The first key turn arrives before the first update in the car.
  // Leave room for that door. Later attempts and archive clips fire directly.
  if(S.car&&S.car!==lastRide){
    if(S.car.type!=='pixo'){
      pulse(1971,1,.099,.193,'noise',offset+.262,-.19);
      pulse(93,126,.228,.104,'triangle',offset+.291);
      return
    }
    offset+=.409
  }
  keyTurn(fail,offset,pulse)
}
// A weak battery, a small starter driving a toothed ring and three
// unequal compressions every two turns. Synthesis for the first two
// seconds only. The continuous vehicle motor takes over in the street.
const keysounds={}
function ignition(fail){
  if(keysounds[+fail])return keysounds[+fail]
  const rate=24000,len=fail?.87:1.46,data=new Float32Array(len*rate)
  const random=G.rand(fail?73:121),tau=2*Math.PI
  const {exp,floor}=Math
  let shaft=0,gear=0,dust=0,low=0,body=0,prev=0,pedal=0,tail=0,drive=0,breath=0
  let event=-1,age=1,amp=0
  const contacts=[[.012,2520,.048],[.042,3630,.023],[.095,676,.098],[fail?.56:.69,1080,.052],[fail?.68:.81,3360,.029]]
  for(let i=0;i<data.length;i++){
    const t=i/rate,w=random()*2-1
    dust+=.51*(w-dust)
    low+=.122*(dust-low)
    body+=.042*(low-body)
    breath+=.011*(w-breath)
    const air=dust-low,metal=w-dust
    const a=t-.107
    let y=0
    // Two key contacts and the solenoid engaging in the engine bay.
    for(const [on,hz,g] of contacts){
      const u=t-on
      if(u>=0&&u<.161)y+=g*(exp(-u*93)*(air+metal*1.42+sin(u*hz*tau)*.38)+exp(-u*49)*sin(u*hz*.237*tau)*.7)
    }
    if(a>0){
      const spun=fail?0:clamp((a-.486)/.162)
      const run=fail?clamp((.49-a)/.13):1
      const cranking=min(run,1-spun)*clamp(a*39)
      const speed=clamp(.41+a/.036)*(fail?3.78-1.55*a:4.45+.84*a)*run
      const size=spun*spun*(3-2*spun)
      // The rotor slows under each compression, then winds up again.
      const squeeze=sin(shaft*1.5*tau-.43)
      const revs=speed*(1-size)*(1-.122*squeeze)+size*(16.8+9.7*exp(-max(a-.69,0)*4.5)+.37*sin(a*21))
      shaft+=revs/rate
      gear+=max(0,revs*(1-size)*84+3*breath)/rate
      const turns=1.5*shaft
      if(floor(turns)!==event){event=floor(turns);age=0;amp=(.82+.24*random())*[1,.84,.94][event%3]}
      const click=amp*exp(-age*(44+size*45))
      age+=1/rate
      const load=cranking*(.65-.24*squeeze+breath*.35)
      // Pinion whine, brush friction, then combustion impulses coupled to
      // two damped resonances. The release comes from the cylinder clock.
      y+=load*(.013*sin(tau*gear)+.008*sin(tau*gear*2.01)+.004*sin(tau*gear*3.009)+.054*air+.174*body)
      y+=click*(.065*air+.098*low)*run
      const impulse=amp*exp(-age*(100+size*124))*run*(.4+.65*size)
      const piston=impulse*(.89+low*.6)+body*(.57*cranking+size*.65)
      const next=1.9828*pedal-.9834*prev+piston
      prev=pedal;pedal=next
      const step=1.9724*drive-.974*tail+impulse+air*.39*run
      tail=drive;drive=step
      y+=.083*Math.tanh(pedal*.006)+.046*Math.tanh(drive*.021)
      y+=size*(.245*body+.018*air+.017*sin(tau*shaft*3)+.021*sin(tau*turns*3)+.014*sin(13.5*tau*shaft))
      y*=min(1,(len-t)/(fail?.24:.34))
    }
    data[i]=(y+(i>257?.23*data[i-257]:0)+(i>611?.18*data[i-611]:0))*min(1,(len-t)*63)*.54
  }
  return keysounds[+fail]=data
}
pulse.wave=(samples,delay)=>{
  if(!ac||unfocused||!volume())return
  const buffer=ac.createBuffer(1,samples.length,24000)
  buffer.getChannelData(0).set(samples)
  const node=ac.createBufferSource()
  node.buffer=buffer;node.connect(out)
  node.onended=()=>node.disconnect()
  node.start(ac.currentTime+delay)
}
function keyTurn(fail,offset,pulse){
  pulse.wave(ignition(fail),offset)
}
// Use the same cue description to make the field book and the mono
// aircheck. The latter never draws random numbers from the live world.
function snippet(kind){cue(kind,pulse,rng,true)}
function cue(kind,pulse,rng,live=false){
  if(kind==='car'){keyTurn(true,0,pulse);keyTurn(false,1.01,pulse)}
  if(kind==='mug'){
    if(live&&S.room?.spots?.some(o=>o.title==='The kettle')){
      // A switch trips, the stream hits the cup and air leaves the spout.
      pulse(1696,1,.062,.161,'noise',0,.41,.002);
      pulse(743,1,.957,.182,'noise',.067,.37,.095,.586);
      for(let j=0;j<8;j++){
        const f=369+j*37+77*rng();
        pulse(f,f*1.19,.116,.042,'sine',.129+j*.067,.25-j*.021,.006)
      }
      pulse(2234,1,.239,.135,'noise',.663,.09,.019)
    }
    pulse(723,560,.103,.19,'noise');pulse(1291,1234,.292,.052,'sine');
    pulse(2110,2099,.144,.041,'sine',.062);pulse(140,93,.123,.105,'sine')
  }
  if(kind==='bell')for(let f of [815,1207,1820,2503])pulse(f,f-4,1.85,.06,'sine');
  if(kind==='queue'){
    // Outside the Copper Rooms. A short shuffle in line, a quicker
    // pair passing behind it and the scuff of a trainer dragging to rest.
    pulse(433,1,1.358,.056,'noise',.003,.16,.046,1.083);
    pulse(956,1,.679,.045,'noise',0,-.31,.132,.381);
    pulse(2122,1,.658,.028,'noise',.516,.43,.162,.426);
    for(const [at,side,w] of [[.051,-.62,.82],[.276,.72,.24],[.426,-.24,1],[.672,.21,.41],[.912,.11,.83]]){
      const t=at+.018*rng();
      pulse(365+161*rng(),1,.153,.253*w,'noise',t,side,.003);
      pulse(96+32*rng(),54,.158,.086*w,'sine',t,side,.004);
      pulse(1234+562*rng(),1,.142,.117*w,'noise',t+.041+rng()*.022,side,.012)
    }
    pulse(921,1,.322,.081,'noise',1.037,.16,.068,.153);
    pulse(2325,1,.204,.068,'noise',1.149,.22,.035);
    pulse(634,912,.096,.027,'triangle',1.18,.23,.022)
  }
  if(kind==='water'){
    // The Leam below the road. Carry a steady low current between
    // irregular, overlapping eddies. Only a few bubbles break the surface.
    pulse(264,1,2.025,.119,'noise',0,-.12,.147,1.742);
    pulse(627,1,1.987,.066,'noise',.042,.17,.169,1.729);
    pulse(2470,1,1.864,.018,'noise',.039,.12,.333,1.518);
    for(const [t,x] of [[.024,-.52],[.337,-.28],[.804,.21],[1.145,.58]]){
      pulse(599+327*rng(),1,.782,.081,'noise',t,x,.143+.094*rng(),.383);
      pulse(1643+999*rng(),1,.583,.032,'noise',t+.115,x,.106,.275)
    }
    for(const at of [.192,.249,.495,.736,.819,1.114,1.269,1.368,1.587]){
      const t=at+.065*rng(),x=rng()*1.25-.625,f=218+475*rng();
      pulse(890+1196*rng(),1,.173,.045,'noise',t,x,.028);
      pulse(f,f*(1.57+.71*rng()),.103,.032+.023*rng(),'sine',t+.019,x,.009)
    }
  }
  if(kind==='bus'){
    // The engine is already idling. Air brake, valve, two leaves
    // pulling apart on their seals, then a shudder at the stops.
    pulse(59,53,1.914,.029,'triangle',0,-.28,.077,1.713);
    pulse(123,110,1.879,.017,'sine',.016,-.21,.058,1.721);
    pulse(273,1,1.88,.047,'noise',.02,-.16,.139,1.636);
    pulse(1394,1,.494,.086,'noise',.031,.32,.048,.172);
    pulse(4584,1,.692,.067,'noise',.066,.39,.097,.217);
    pulse(646,1,.143,.144,'noise',.451,.24,.003);
    pulse(2722,1,.071,.089,'noise',.471,.21,.002);
    pulse(2201,1,.715,.048,'noise',.489,.13,.068,.438);
    pulse(694,1,.873,.084,'noise',.557,-.09,.119,.596);
    pulse(162,241,.477,.027,'triangle',.686,-.13,.086,.262);
    pulse(965,716,.174,.017,'sine',.759,-.07,.038,.091);
    pulse(411,575,.279,.016,'triangle',1.008,-.22,.019);
    pulse(1808,1,.523,.043,'noise',.839,-.25,.11,.311);
    for(const [t,x,w] of [[1.323,-.45,1],[1.377,.42,.46]]){
      pulse(414,1,.296,.277*w,'noise',t,x,.004);
      pulse(153,67,.24,.103*w,'sine',t+.011,x);
      pulse(3128,1,.089,.169*w,'noise',t+.034,x,.003);
      pulse(637,428,.122,.028*w,'triangle',t+.068,x)
    }
    pulse(823,609,.087,.026,'triangle',1.461,.17,.007);
    pulse(1791,1,.344,.054,'noise',1.529,-.26,.027,.079);
    pulse(349,1,.178,.133,'noise',1.577,.26,.014)
  }
  if(kind==='shutter'){
    // The roller drags along one side and the bottom rail lands twice.
    pulse(321,120,1.16,.027,'triangle',0,-.34,.125,.62)
    pulse(931,1,1.27,.143,'noise',0,-.41,.127,.81)
    pulse(2572,1,1.12,.063,'noise',.037,.37,.15,.71)
    pulse(1714,1190,.361,.014,'sine',.47,.36,.11,.22)
    let t=.016
    for(let i=0;i<17;i++){
      const pan=.45-.9*i/17
      pulse(660+830*rng(),1,.157,.055+.078*rng(),'noise',t,pan,.015)
      pulse(256+64*rng(),192,.098,.019,'triangle',t+.011,pan)
      t+=.069-.0018*i+.008*rng()
    }
    for(const t of [.992,1.061]){
      pulse(918,1,.209,t<1?.282:.137,'noise',t,.31)
      pulse(142,57,.222,.09,'sine',t+.005,.1)
      pulse(1389,1385,.273,.021,'sine',t+.007,-.13)
    }
  }
  if(kind==='room'){pulse(310,1,2.1,.24,'noise');pulse(183,158,.215,.13,'triangle',.87)}
}
// Distance to the nearest bank. Pin distance alone made every garden a river.
function surroundings(a){
  scene.x=a.x;scene.z=a.z;scene.lake=scene.maths=false;
  scene.bankX=a.x;scene.bankZ=a.z;
  let best=60*60;
  for(const w of atlas.water){
    const points=w.points;
    for(let i=0,k=points.length-1;i<points.length;k=i++){
      const [x,z]=points[k],[X,Z]=points[i],u=X-x,v=Z-z;
      const t=clamp(((a.x-x)*u+(a.z-z)*v)/(u*u+v*v||1));
      const d=(a.x-x-u*t)**2+(a.z-z-v*t)**2;
      if(d<best){
        best=d;scene.maths=w.name==='Maths Pond';scene.lake=!w.name.toLowerCase().includes('river');
        scene.bankX=x+u*t;scene.bankZ=z+v*t
      }
    }
  }
  scene.water=1-Math.sqrt(best)/60;
  scene.garden=0;scene.night=0;scene.station=0;scene.square=0;
  scene.clock=null;scene.bell=0;
  for(const p of atlas.pois){
    if(p.kind==='garden')scene.garden=max(scene.garden,1-world.dist(a,p)/105);
    if(p.kind==='club'||p.kind==='pub')scene.night=max(scene.night,1-world.dist(a,p)/29);
    if(p.kind==='rail'||p.kind==='bus')scene.station=max(scene.station,1-world.dist(a,p)/54);
    if(p.kind==='square'||p.kind==='shopping')scene.square=max(scene.square,1-world.dist(a,p)/73);
    if(p.name==='All Saints Church'||p.name==='Broadgate'){
      const strength=1-world.dist(a,p)/(p.name==='Broadgate'?49:139);
      if(strength>scene.bell){scene.clock=p;scene.bell=strength}
    }
  }
  scene.rural=+['rural','motorway'].includes(world.nearestRoad(a.x,a.z,false).road?.road.kind);
  let n=0;
  for(const p of cast.people)if((p.x-a.x)**2+(p.z-a.z)**2<177)n++;
  scene.crowd=clamp((n-2)/14)
}
function bearing(a,x,z){
  const dx=x-a.x,dz=z-a.z;
  return clamp((dx*cos(S.yaw)+dz*sin(S.yaw))/max(4,hypot(dx,dz)),-1,1)
}
// The two aerators at Maths Pond make separate, narrow sources. A quiet
// wash underneath belongs to the bank. The nearer jet should move across
// the image as you turn, even if you never come closer to the shoreline.
const jets=[];
function aerator(i){
  const src=ac.createBufferSource(),pos=pan(0,street);
  function band(f){
    const g=gain(0,pos);
    src.connect(filter(f,'bandpass',g,.8));
    return g.gain
  }
  const jet={src,pos,body:band(471+64*i),mist:band(2690+346*i),next:.167+.052*i};
  src.buffer=buffer;src.loop=true;src.playbackRate.value=.97+.04*i;
  src.onended=()=>src.disconnect();
  src.start(ac.currentTime,.918*i);
  return jet
}
function spray(a,dt,transfer){
  const outlets=window.pond?.outlets;
  if(!scene.maths||!outlets){
    // Fade a fast travel cut and release the loops far from campus.
    for(const jet of jets)if(jet){
      change(jet.body,0,.032);change(jet.mist,0,.032);
      jet.src.stop(ac.currentTime+.23)
    }
    jets.length=0;
    return
  }
  for(let i=0;i<outlets.length;i++){
    const [x,z]=outlets[i],d=hypot(a.x-x,a.z-z);
    const k=transfer*clamp((42-d)/16)/(1+.026*d*d);
    let jet=jets[i];
    if(!jet){
      if(!k)continue;
      jet=jets[i]=aerator(i)
    }
    if(!k){change(jet.body,0);change(jet.mist,0);continue}
    const side=.89*bearing(a,x,z),t=S.time+i*2.33;
    if(jet.pos.pan)change(jet.pos.pan,side,.082);
    change(jet.body,k*(.114+.011*sin(t*3.1)+.009*sin(t*1.12)));
    change(jet.mist,k*(.042+.008*cos(t*1.7)+.006*sin(t*3.3)));
    if(k>.069&&(jet.next-=dt)<0){
      jet.next=.114+.316*rng();
      pulse(1227+781*rng(),1,.148,.112*k,'noise',0,side,.025);
      pulse(2320+1205*rng(),1,.098,.086*k,'noise',.052,side,.019);
      if(rng()<.48){
        const f=521+383*rng();
        pulse(f,f*1.51,.079,.033*k,'sine',.023,side,.004)
      }
    }
  }
}
// Six grazing geese already turn towards a visitor. Only the nearest one
// objects. Walking round the same group mustn't restart the call.
let alerted=false,cool=0;
function flock(a,dt,open){
  cool=max(0,cool-dt);
  if(!open||!scene.maths||!window.pond?.flock){alerted=false;return}
  let bird,d=8;
  for(const p of pond.flock){
    const r=hypot(a.x-p[0],a.z-p[1]);
    if(r<d){bird=p;d=r}
  }
  if(!bird){alerted=false;return}
  if(alerted||d>3.66)return;
  alerted=true;
  if(cool||unfocused||!volume())return;
  cool=12;
  const side=bearing(a,...bird),now=ac.currentTime+.073;
  pulse(1532,1,.144,.125,'noise',0,side,.029);
  pulse(473,1,.253,.115,'noise',.106,side,.033);
  pulse(986,1,.245,.123,'noise',.072,side,.032,.114);
  // A short, rough-edged reed source through two narrow resonances.
  const src=ac.createOscillator(),g=gain(0,pan(side,out));
  src.type='sawtooth';
  src.connect(filter(624,'bandpass',g,2.9));
  src.connect(filter(1430,'bandpass',g,3.7));
  // Add a little irregular air to the reed.
  const air=ac.createBufferSource(),depth=gain(99,src.detune);
  air.buffer=buffer;air.connect(filter(138,'lowpass',depth));
  air.start(now,.732);air.stop(now+.32);
  src.frequency.setValueAtTime(174,now);
  for(const [t,f] of [[.043,309],[.071,264],[.092,279],[.116,249],[.139,273],
    [.168,284],[.188,305],[.219,261],[.291,163]])src.frequency.linearRampToValueAtTime(f,now+t);
  g.gain.setValueAtTime(0,now);
  g.gain.linearRampToValueAtTime(.161,now+.045);
  g.gain.linearRampToValueAtTime(.121,now+.176);
  g.gain.exponentialRampToValueAtTime(.0001,now+.312);
  src.start(now);src.stop(now+.32);
  src.onended=()=>{air.disconnect();depth.disconnect();src.disconnect();g.disconnect()}
}
// Track two vehicle bodies independently, retaining a slot when distances cross.
// X is east and Z south, so right is (cos yaw, sin yaw).
function traffic(a,transfer,rain){
  let b1=null,b2=null,first=0,second=0;
  const fleets=[cast.traffic,bus.cars];
  if(S.hire?.car)fleets.push([S.hire.car]);
  for(const list of fleets)for(const o of list){
    if(o===a)continue;
    const r2=(o.x-a.x)**2+(o.z-a.z)**2;
    if(r2>44*44)continue;
    const n=(o.type==='bus'?1.49:1)*(1+min(13,abs(o.speed||0))*.055)/(18+r2);
    if(n>first){b2=b1;second=first;b1=o;first=n}else if(n>second){b2=o;second=n}
  }
  if(b1&&passing[1].last===b1||b2&&passing[0].last===b2)[b1,b2]=[b2,b1];
  for(let j=0;j<2;j++){
    const track=passing[j],o=j?b2:b1;
    if(!o||!transfer){track.engine.set(60,0);change(track.wash,0);track.last=null;continue}
    const dx=o.x-a.x,dz=o.z-a.z,d=max(.01,hypot(dx,dz)),k=clamp((44-d)/(35+d*d*.51))*transfer;
    const speed=abs(o.speed||0),large=o.type==='bus',scale=large?1.15:.82;
    const approach=((sin(a.yaw)*(a.speed||0)-sin(o.yaw||0)*(o.speed||0))*dx-
                    (cos(a.yaw)*(a.speed||0)-cos(o.yaw||0)*(o.speed||0))*dz)/d;
    const frequency=(large?42:57)+min(speed,21)*(large?2.32:3.17);
    const side=.91*clamp((dx*cos(S.yaw)+dz*sin(S.yaw))/d,-1,1);
    if(track.pos.pan)change(track.pos.pan,side,.042);
    track.engine.set(frequency*(1+clamp(approach/343,-.14,.14)),k*scale*(.056+.002*min(speed,18)));
    change(track.wash,k*scale*min(22,speed)*(.0068+.007*rain),.079);
    if(large&&o.hold>0&&(track.last!==o||!track.held)&&d<20)
      pulse(3230,1,.61,.18*k,'noise',.01,side,.06);
    track.last=o;track.held=o.hold>0
  }
}
// Gear drops, three-cylinder idle, spray, and the two halves of the blade sweep.
// These are speed-derived sound cues. The driving model has no tachometer.
function propulsion(ride,v,t,r){
  const diesel=ride?.type==='bus'||ride?.type==='van',pixo=ride?.type==='pixo';
  const running=ride&&(ride.running||S.passenger),cab=!!ride&&S.first;
  const load=running&&!ride.brake&&(S.keys.has('KeyW')||S.keys.has('KeyS')||ride!==S.car&&v>0);
  // Allow overlap so cruising near a shift speed does not hunt between gears.
  if(ride!==lastRide)gear=0;
  while(gear<upshift.length&&v>upshift[gear])gear++;
  while(gear&&v<downshift[gear])gear--;
  const wobble=sin(t*11.9+.28*sin(t*4.5))+sin(t*6.4)*.7;
  const rpm=(diesel?645:855)+min(4350,v*[480,276,183,135,108][gear])*(diesel?.55:1)
    +(load?173:0)+wobble*(pixo?31:13);
  const firing=rpm*(pixo?1.5:diesel?2.5:2)/60;
  const amp=running?(.047+.0013*min(22,v)+(load?.026:0))*(cab?.76:1):0;
  motors[0].set(firing,amp);
  motors[1].set(firing*2.003,amp*(diesel?.69:.89));
  motors[2].set(firing*3.01,amp*(pixo?.63:.41)*(cab?.73:1));
  const skid=ride?clamp(abs(ride.slip||0)*2+(ride.handbrake?.72:0)):0;
  change(bed.tyres,ride?min(1,v/24)*(.098+r*.095+skid*.15+(ride.offroad?.035:0))*(cab?.45:1):0);
  change(bed.heater,cab&&running?.052+r*.035:0);
  if(ride!==lastRide){
    if(ride?.type==='bus'||lastRide?.type==='bus'){
      pulse(3630,1,.78,.116,'noise',0,-.39,.1);
      pulse(390,124,.25,.124,'noise',.4,-.31)
    }else carDoor(!!ride,(ride||lastRide).type==='taxi');
    lastRide=ride
  }
  const indicator=cab&&ride.blink||0;
  if(indicator!==blink){
    pulse(indicator?1181:756,436,.067,.039,'triangle',0,.25,.002);
    pulse(2181,1,.061,.076,'noise',.002,.21,.002);blink=indicator
  }
  const held=!!(S.passenger&&ride.hold>0);
  if(held&&!lastHold)pulse(2958,1,.77,.126,'noise',.07,-.5,.078);
  lastHold=held;
  const blade=cab&&ride.type!=='bus'&&r>.17?Math.floor(t*(.72+r*.56)*2):-1;
  if(blade!==wipe&&blade>=0){
    const x=blade%2?.28:-.27;
    pulse(957,1,.282,.057,'noise',0,x,.073);
    pulse(228,116,.112,.021,'triangle',.065,x)
  }
  wipe=blade
}
// Face the sound stage the same way as the camera. The foot that lifts
// when Jo walks backwards should change ears on a turn through 180°.
const ear=(p,side)=>.18*side*cos((p.yaw||0)-(S.yaw||0));
// One call for each accepted wet footprint. pond.js owns its exact time,
// side, moisture and clearance. Never start another clock for the socks.
function wetHeel(wet,side){
  if(!ac||unfocused||!volume())return;
  const x=ear(S.p,side),release=.065+.031*rng(),f=239+81*rng()+43*side;
  pulse(472,1,.122,.149*wet,'noise',.002,x,.005);
  pulse(1332+241*rng(),1,.156,.201*wet,'noise',.022,x,.016,.048);
  // Pressure builds under the sole. A narrow, rising, noisy resonance
  // breaks as the toe peels free. Vary the two shoes independently.
  const src=ac.createBufferSource(),g=gain(0,pan(x,out)),now=ac.currentTime+release;
  const b=filter(f,'bandpass',g,3.3),tail=now+.094+.031*wet;
  src.buffer=buffer;src.connect(b);
  b.frequency.setValueAtTime(f,now);b.frequency.exponentialRampToValueAtTime(f*5.93,tail);
  g.gain.setValueAtTime(0,now);
  g.gain.linearRampToValueAtTime(.421*wet,now+.036);
  g.gain.linearRampToValueAtTime(.254*wet,now+.072);
  g.gain.exponentialRampToValueAtTime(.0001,tail);
  src.start(now,1.756*rng());src.stop(tail+.02);
  src.onended=()=>{g.disconnect();src.disconnect()};
  pulse(522+82*side+71*rng(),982+118*rng(),.078,.055*wet,'sine',release+.013,x,.014);
  if(wet>.31)pulse(3210,1,.047,.111*wet,'noise',release+.084,x,.003)
}
// Land on the same half-cycle as the animated trainer.
function steps(a,inside,zone,r){
  const n=Math.floor(((a.phase||0)+.52*Math.PI)/Math.PI);
  if(foot===n)return;
  foot=n;
  if(S.wading||a.air||a.speed<.5)return;
  const x=ear(a,n%2?-1:1),ground=inside||a.onBridge?0:world.surface(a.x,a.z);
  const leaves=ground<0,soft=leaves||zone==='quiet',effort=min(1,.5+a.speed*.105);
  if(a.onBridge){
    // The Library span is a concrete deck above the road. A hollow
    // knock, then a diffuse bounce from the two glazed landings.
    const thump=effort*(.85+.24*rng());
    pulse(384,1,.139,.286*thump,'noise',0,x,.004);
    pulse(128+rng()*17,71,.169,.096*thump,'sine',0,x,.002);
    pulse(1276,1,.072,.114*thump,'noise',.038,x,.011);
    pulse(291,1,.225,.129*thump,'noise',.066,-x*2,.014);
    pulse(532,1,.243,.073*thump,'noise',.093,x*3,.02)
  }else if(!inside&&scene.maths&&scene.water>.34){
    if(leaves){
      // Flatten the wet grass, roll over the toe, lift the blades.
      pulse(312+64*rng(),1,.172,.206*effort,'noise',.003,x,.012);
      pulse(99,46,.119,.061*effort,'sine',0,x,.013);
      pulse(1642+341*rng(),1,.173,.135*effort,'noise',.034,x,.036);
      pulse(2741,1,.119,.084*effort,'noise',.112+.023*rng(),x,.023)
    }else{
      pulse(405+83*rng(),1,.106,.334*effort,'noise',0,x,.002);
      pulse(122,51,.125,.095*effort,'sine',0,x);
      pulse(2034+88*rng(),1,.093,.149*effort,'noise',.046,x,.008)
    }
  }else{
    pulse(soft?572:345,1,soft?.215:.137,(soft?.15:.27)*effort,'noise',0,x);
    pulse(97+7*rng(),51,.127,effort*(soft?.041:.086),'sine',0,x);
    pulse(leaves?2120:1430,1,.108,effort*(leaves?.104:.053),'noise',.053,x)
  }
  if(inside&&zone==='hall'){
    pulse(492,1,.39,.081*effort,'noise',.063,-x*3);
    pulse(391,1,.55,.048*effort,'noise',.139,x*2);
    if(S.zone?.name==='Turkish baths'||S.room.name==='Coventry Cathedral'){
      // A third diffuse bounce off the tiles or the nave.
      pulse(713,1,.72,.061*effort,'noise',.11,-x*2,.077);
      pulse(273,1,1.41,.047*effort,'noise',.153,x*3,.14)
    }
  }else if(!inside&&r>.11)pulse(3341,1,.17,r*.146,'noise',.034,x)
}
// Diffuse activity is separate from speech. Nobody says recognisable words.
function people(dt,inside,packed,zone,night){
  const active=inside?(packed?(S.zone?.name?.endsWith(' kitchen')?.23:1):0):max(scene.crowd*.44,night?scene.night*.72:scene.square*.44,scene.station*(night?.14:.37));
  change(bed.voices,active*(zone==='club'?.247:.197));
  if((chatter-=dt)>0)return;
  const side=(rng()-.5)*1.68;
  if(active>.14){
    chatter=(.43+.83*rng())/active;
    const f=109+95*rng();
    for(let i=0;i<3;i++){
      const d=i*.146;
      pulse(f*(1+rng()*.136),f*(.93+rng()*.094),.25,.027*active,'triangle',d,side,.069);
      pulse(670+452*rng(),1,.26,.071*active,'noise',d,side,.062)
    }
    if(!inside)return;
    if(zone==='club'){
      pulse(78,42,.39,.103,'sine',.07,-side,.045);
      pulse(275,1,.39,.152,'noise',.147,-side)
    }else if(rng()<.4){
      pulse(1569,1552,.26,.034,'sine',.05,-side);
      pulse(2410,2394,.26,.014,'sine',.074,-side)
    }
  }else{
    chatter=1.03+2.3*rng();
    if(inside){
      pulse(1896,1,.437,.06,'noise',0,side,.093);
      pulse(951,1,.24,.047,'noise',.14,side)
    }
  }
}
function roomSounds(dt,room){
  const place=room&&(S.zone?.name||room.name);
  if(room!==lastRoom){
    // Soft closer and latch, with a hinge rubbing in the older buildings.
    const name=(room||lastRoom).name;
    pulse(920,1,.148,.092,'noise',.082,-.26);
    if(name==='Royal Pump Rooms'||name==="Kelsey's"||name==='The Benjamin Satchwell'){
      pulse(518,418,.327,.023,'triangle',.067,-.42,.054,.188);
      pulse(1362,1085,.244,.015,'sine',.118,-.42,.043)
    }
    pulse(131,61,.284,.076,'triangle',.255,-.36);
    pulse(328,1,.346,.153,'noise',.266,-.4);
    pulse(2534,1,.088,.123,'noise',.294,-.42,.002);lastRoom=room
  }
  const takeaway=place==="Vialli's"||place==='Gourmet Food Kitchen';
  change(bed.grill,takeaway?.046+.012*sin(S.time*1.46):0);
  if(place!==previousZone){venue=1.23;previousZone=place}
  if(!place||(venue-=dt)>0)return;
  venue=6+rng()*8;
  if(room?.venueSound)return room.venueSound(pulse);
  if(takeaway){
    venue=1+rng()*2;
    for(let i=0;i<4;i++)pulse(2770+rng()*1253,1,.073,.071,'noise',i*.117+rng()*.14,.51-rng(),.003)
  }else if(place.endsWith(' kitchen')){
    pulse(432,1,1.51,.114,'noise',0,.46,.319,.713);
    pulse(2204,1,.073,.112,'noise',.789,.41,.002);
    pulse(716,352,.082,.038,'triangle',.822,.39,.003)
  }else if(place==="Kelsey's"){
    for(const [d,x] of [[0,.39],[.128,.13],[.181,-.19]]){
      pulse(1409,657,.089,.045,'triangle',d,x,.002);
      pulse(1974,1,.104,.094,'noise',d+.002,x,.002)
    }
  }else if(place==='The Library'){
    pulse(1841,1,.377,.083,'noise',0,-.6,.086,.14);
    pulse(2916,1,.179,.059,'noise',.158,-.42,.032);
    pulse(241,1,.262,.132,'noise',.516,-.36,.018)
  }
}
function railPass(dt,transfer){
  const covered=/station/i.test(S.room?.name||'');
  const train=clamp(1-(S.trainDistance??500)/96)*(covered?.49:transfer);
  change(bed.train,train*.298);
  if(train<.15||(rail-=dt)>0)return;
  // Two bogies per 18.93 m carriage in county.js, moving at 19 m/s.
  rail=18.93/19;
  for(const at of [0,.718]){
    pulse(240,1,.23,.287*train,'noise',at);
    pulse(621,1,.18,.244*train,'noise',at+.093);
    pulse(117,79,.31,.064*train,'sine',at+.102)
  }
}
// A single strike near All Saints. A winding mechanism near Broadgate.
// Cross the hour naturally so a time skip never queues a volley of bells.
function clocks(a,transfer){
  const now=S.hour,was=previousHour;
  previousHour=now;
  if(!scene.clock||!transfer||!was||now<8||now>19.01||now-was>.01||
    Math.floor(now)===Math.floor(was))return;
  const x=.78*bearing(a,scene.clock.x,scene.clock.z),k=scene.bell*transfer;
  if(scene.clock.name==='Broadgate'){
    pulse(247,1,1.37,.22*k,'noise',0,x,.19);
    for(let j=0;j<7;j++){
      pulse(1064,1,.17,.182*k,'noise',.1+j*.138,x);
      pulse(266,102,.09,.051*k,'triangle',.142+j*.138,x)
    }
  }else{
    for(const f of [283,567,684,1149,1722])pulse(f,f*.996,3.2,.042*k,'sine',0,x);
    pulse(621,1,.35,.19*k,'noise',0,x)
  }
}
function update(dt){
  if(!ac)return;
  level();change(street.gain,S.panel?.16:1,.066);
  const a=S.focus(),ride=S.car||S.passenger||S.hire?.riding||null,v=abs(a.speed||0),t=S.time,r=S.rain;
  const inside=!!S.room&&!S.room.openAir,cab=!!ride&&S.first,night=S.hour>18||S.hour<6;
  const zone=S.zone?.sound||S.room?.sound,packed=['cafe','club','pub'].includes(zone);
  if((locationAge+=dt)>.34||hypot(a.x-scene.x,a.z-scene.z)>31){
    surroundings(a);locationAge=0
  }
  const transfer=inside?0:cab?.32:1;
  clocks(a,transfer);
  traffic(a,transfer,r);
  change(bed.air,(.054+.036*sin(t*.19)**2+v*.002+scene.rural*.035)*transfer);
  const urban=1-.56*max(scene.garden,scene.rural);
  change(bed.city,inside?.016:.144*urban*(night?.65:1)*(cab?.44:1));
  change(bed.rain,(inside?.008:cab?.032:.153)*r*r);
  change(bed.roof,r*(inside?.021:cab?.093:a.umbrella?.062:0));
  if(bank.pan&&scene.water)change(bank.pan,.53*bearing(a,scene.bankX,scene.bankZ),.19);
  change(bed.water,scene.water*(scene.maths?.018:scene.lake?.083:.164)*transfer);
  if(scene.maths||jets.length)spray(a,dt,transfer);
  flock(a,dt,!ride&&!inside&&a===S.p);
  change(bed.hall,inside?(packed?.228:.119):0);
  people(dt,inside,packed,zone,night);
  railPass(dt,transfer);
  if(r>.17&&(drip-=dt)<=0){
    drip=(.086+rng()*.207)/r;
    const shelter=inside||cab||a.umbrella,x=rng()*1.87-.93;
    pulse(shelter?1342:3257,1,.126,r*(inside?.053:shelter?.137:.1),'noise',0,x);
    if(cab){
      const f=307+rng()*416;
      pulse(f,f*.87,.123,r*.044,'sine',0,x,.002);
      pulse(1731+rng()*1768,1,.085,r*.113,'noise',rng()*.097,-x,.002)
    }
  }
  if((ambience-=dt)<=0){
    ambience=7.2+rng()*15;
    if(!ride&&!inside&&scene.station>.47){
      // Small suitcase wheels passing across a run of slab joints.
      const dir=rng()<.5?-1:1;
      for(let i=0;i<6;i++){
        const x=dir*(i*.27-.69),at=i*.189,k=(1-abs(x)*.75)*scene.station;
        pulse(630,1,.31,.109*k,'noise',at,x,.028);
        pulse(1201,1,.112,.073*k,'noise',at+.053,x)
      }
    }else if(!ride&&!inside&&!night&&r<.46&&max(scene.water,scene.garden)>.36){
      const x=rng()*1.75-.875,f=1954+rng()*837;
      pulse(f,f*1.24,.14,.019,'sine',0,x,.043);
      pulse(f*1.17,f*.91,.21,.016,'sine',.181,x,.046)
    }
  }
  roomSounds(dt,inside?S.room:null);
  propulsion(ride,v,t,r);
  if(!ride)steps(a,inside,zone,r)
}
S.audio={unlock,update,start,snippet,pulse,cue,wetHeel,
  // Student radio desk. A generated mono take uses the same master level,
  // mute, limiter and audio clock as the street. The desk owns transport.
  listen(samples,rate){
    if(!ac||!samples.length)return;
    wake();level();
    const take=ac.createBuffer(1,samples.length,rate);
    take.getChannelData(0).set(samples);
    const source=ac.createBufferSource(),t=ac.currentTime;
    source.buffer=take;source.connect(out);source.start(t);
    source.onended=()=>source.disconnect();
    return {elapsed:()=>ac.currentTime-t,stop:()=>source.stop()}
  },
  horn(){pulse(371,366,.31,.11,'sawtooth');pulse(477,472,.33,.082,'triangle')},
  bump(){pulse(429,1,.33,.56,'noise');pulse(93,31,.311,.24,'triangle')},
  pause(){if(ac){level();change(street.gain,.13)}},
  click(){level();pulse(1260,1120,.097,.062,'sine')}}
})();
