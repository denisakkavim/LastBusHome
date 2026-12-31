/* Last Bus Home • October 2019. Fictional neighbours, separate from the 2018 save.
   The historical basis and the line between the two are in SHERBOURNE.md. */
(() => {
'use strict'
const S=game, {sin,cos,PI,abs,min,max,hypot,atan2}=Math;
const {box:B,cyl:C,ball:E,sign:L}=G;
const hall=rooms.all.find(o=>o.name==='Sherbourne');
// Keep the 2019 scene in a single local frame. The origin is the centre
// of Block 5, +z faces the court. Its old frame keeps legacy maps usable.
const site=atlas.courts,angle=site?.angle||0;
const at=site?.at||((u,v)=>({x:-1592+u,z:-4537+v}));
const local=site?.local||((x,z)=>({u:x+1592,v:z+4537}));
const origin=at(0,0);
const meeting=[
  {...at(3,28),name:'Your friend'},
  {...(site?.checkpoint||{x:-1517,z:-4509}),name:'The path to the lake'},
  {...(site?.end||{x:-1394,z:-4478}),name:'Lakeside'}
];
const title='23 October 2019   /   Sherbourne';
const note=(t,ps,actions)=>S.ui.card('after',title,t,ps.map(p=>'<p>'+p+'</p>').join(''),actions);
const people=[[0,0,59],[-2.4,.6,13],[-3.44,.36,86],[.73,-1.7,21],[2,-1.29,8],[2.55,-2,10]];
// An improvised shelter on the lawn between two paths. Keep the junction
// clear for the player and the companion. The queue exists in 2019 only.
const desk={x:meeting[2].x+6.45,z:meeting[2].z-2.26};
const queue=[[5.58,-1.45,15],[4.76,-1.04,46],[4.18,-.06,63],[3.46,1.18,29],
  [2.44,2.51,14],[1.77,3.21,34],[.93,3.73,45],[1.03,4.51,54],
  [.33,5.08,8],[.48,5.81,70],[-.27,6.23,51],[-.88,6.75,2]];
// A detour can begin in Maths Pond. Keep the wade with the in-memory
// pose. The ordinary Continue save still projects to a dry bank.
const saved=['wading','time','hour','rain','rainTarget','autoRain','yaw','pitch','look','free','first','room','gate','spot','nearDoor','zone','near','nearCar','nearStop','canRecord','take','goal','busGoal'];
let home,pose,chapter,choice,pal,minute;
function offer(){
  if(S.jobs.run||S.car||S.passenger||S.hire?.trip)return S.say('Finish your journey and start this chapter on foot.',4);
  note('One year later',[
    'A kitchen fire on the top floor of Block 5. Everyone has been evacuated safely. A friend asks whether you still work for the radio.',
    'An optional walk to Lakeside, inspired by a real evacuation. No one was hurt. The characters and their conversations are invented. The game will return you to this moment in 2018.'
  ],[[S.jobs.sherbourne?'Walk it again':'Go to Sherbourne',start],['Stay here']])
}
function start(){
  S.save();
  home=Object.fromEntries(saved.map(k=>[k,S[k]]));pose={...S.p};
  S.warp(at(0,29.5),angle-.075);
  Object.assign(S,{episode:true,free:true,hour:21.1,rain:.14,rainTarget:.22,autoRain:false,pitch:.176,
    take:0,canRecord:false,near:null,busGoal:null,nearCar:null,nearStop:null,until:0});
  choice=null;chapter=0;minute=0;pal=null;
  S.navigate(meeting[0]);S.audio?.pulse(494,456,.24,.043);
  S.render()
}
function finish(result){
  if(!S.episode)return;
  S.episode=false;
  S.warp(pose,home.yaw);Object.assign(S.p,pose);Object.assign(S,home);
  if(result)S.jobs.sherbourne={message:choice,kept:result};
  S.navigate(home.goal);S.keys.clear();S.redraw=true;
  S.say(result?'Lakeside   /   23 October 2019  ·  saved':'Back in October 2018');
  S.save();S.update(.001);S.render()
}
function next(answer){
  if(chapter===0){
    choice=answer;pal={...at(3,28),seed:59,phase:1,speed:0,social:true,yaw:angle+PI/2};
    S.hour=21.28;S.audio?.pulse(603,635,.085,.055)
  }else S.hour=21.61;
  chapter++;S.navigate(meeting[chapter]);
  const target=S.path.find(q=>world.dist(S.p,q)>4)||S.goal;
  S.yaw=atan2(target.x-S.p.x,S.p.z-target.z);S.pitch=-.12;
  S.say(chapter===1?'Walk east with your friend. Follow the gold line.':'Meet the others at Lakeside.',4)
}
function talk(){
  if(world.dist(S.p,meeting[chapter])>6){
    S.say('Follow the gold line to '+meeting[chapter].name,2);return
  }
  if(!chapter)return note('Half a pair',[
    'Your friend’s wearing a slipper and a trainer. Same foot. She’s carrying the trainer.',
    '“Everyone’s out. We’re going round to Lakeside. Somebody’s put a video on the group and my sister’s in it. She doesn’t live here. She’s in the group, I mean. Could you send her something?”',
    'Her phone is on two per cent.'
  ],[['Give her your phone',()=>next('call')],['Record a message together',()=>next('voice')]]);
  if(chapter===1)return note('One tick',[
    choice==='call'?'She talks all the way along the path. Halfway through an account of the slipper she passes you the phone. “Tell her I’m all right. She thinks that’s what I’d say anyway.”':
      'Your recording is six seconds long. “Hello, it’s me, I’m with Jo and I’m fine.” In the background someone says they’ve forgotten which bit of Lakeside is Lakeside.',
    'A message arrives from the station. <em>Any sound we can put out at ten?</em> Your friend sees the screen.',
    '“You’re not giving them my voice, are you?”'
  ],[['“No. We’ll get them the number for the desk.”',next]]);
  note('The spare sockets',[
    'There’s an extension lead on a chair at Lakeside. Twelve students have formed a queue to charge their phones. The lad at the front has agreed to stop at eight per cent.',
    choice==='call'?'Her sister texts you. <em>Make sure she gets a cup of tea.</em>':'Two ticks. Then a reply. <em>Have you still got that peppermint tea?</em>',
    'The bulletin goes out with the accommodation desk number. The kitchen fire is out. Much later, at about one, the residents can go back. Nobody was hurt.'
  ],[['Stay and put the kettle on',()=>finish('tea')],['Lend someone your charger',()=>finish('charger')]])
}
function pause(){
  note('On the way to Lakeside',['Your 2018 journey is saved. Leaving early lets you restart this walk later.'],
    [['Keep walking'],['Return to 2018',()=>finish()]])
}
function key(e){
  if(!S.episode||S.panel)return false;
  let k=e.code;
  if(k==='KeyF'||k==='KeyE'){if(!e.repeat)talk();return true}
  if(['KeyB','Escape','KeyM','KeyJ','Slash'].includes(k)){if(!e.repeat)pause();return true}
  return !/^(Arrow.*|Key[WASDZVQ]|Shift.*|Space)$/.test(k)
}
function blocked(x,z,r=0){
  if(site){
    if(abs(x-desk.x)<.49+r&&abs(z-desk.z)<1.52+r)return true;
    if(abs(abs(x-desk.x)-1.04)<.04+r&&abs(abs(z-desk.z)-1.69)<.04+r)return true;
    const {u,v}=local(x,z),[X,Y]=atlas.fit.inv(x,z);
    return (v<25.2&&u> -15&&u<31)||X<186||X>326||Y<811||Y>922
  }
  return z< -4511.8&&x< -1560||x< -1607||x> -1375||z> -4466||z< -4534
}
function update(dt){
  S.nearCar=S.nearStop=null;
  minute+=dt;
  S.hour=min(21.94,S.hour);
  if(pal){
    const dx=S.p.x-pal.x,dz=S.p.z-pal.z,d=hypot(dx,dz);
    pal.yaw=atan2(dx,-dz);pal.speed=min(7.1,max(0,(d-1.43)*5.6));
    const x=pal.x+sin(pal.yaw)*pal.speed*dt,z=pal.z-cos(pal.yaw)*pal.speed*dt;
    if(!world.blocked(x,pal.z,.23)&&!blocked(x,pal.z,.23))pal.x=x;
    if(!world.blocked(pal.x,z,.23)&&!blocked(pal.x,z,.23))pal.z=z;
    if(d>10){pal.x=S.p.x-1;pal.z=S.p.z}
    pal.y=world.surface(pal.x,pal.z);pal.phase+=pal.speed*dt*3.6
  }
}
function paint(){
  const near=world.dist(S.p,S.goal)<6;
  S.$('task').innerHTML='<small>SHERBOURNE   /   0'+(chapter+1)+' OF 03</small><br>'+[
    'Meet your friend near the cordon.','Walk together along Sherbourne Walk.','Follow the path to Lakeside.'
  ][chapter];
  S.$('prompt').innerHTML=near?'<b>F</b> &nbsp; '+['Talk to your friend','Check the phone','Join the others'][chapter]:''
}
function view(v){
  if(!S.episode)return;
  const t=minute;
  const lamp=(p,y,intensity)=>[p.x,y,p.z,intensity];
  v.lights=[lamp(at(-4,10),11,3.4+.28*sin(8*t)),lamp(at(-6,19),3,2.3),
    lamp(at(4,28),3.1,2.3),lamp(meeting[1],3,2.2),lamp(meeting[2],3,site?1.42:2),...(v.lights||[])].slice(0,12)
  if(site&&world.dist(S.p,desk)<45)v.lights[0]=[desk.x-.64,2.05,desk.z,1.81]
}
function sockets(d){
  const cream=0xede2ca,navy=0x352858,tin=0x8e9598,blue=0x217790,wire=0x222331;
  const side=[-1,1];
  G.push(desk.x,world.surface(desk.x,desk.z),desk.z,-PI/2);
  G.shadow(0,.018,0,4.4,2.88);
  // Folding event gazebo, clipped lamp and paper notice.
  for(const k of side){
    for(const j of side)B(k*1.69,1.2,j*1.04,.057,2.4,.057,tin,'metal');
    B(0,2.32,1.06*k,3.5,.265,.048,navy,'cloth');
    B(1.714*k,2.32,0,.046,.265,2.135,navy,'cloth');
    B(0,2.58,.542*k,3.5,.047,1.14,cream,'cloth',0,.286*k);
    B(-.194+.974*k,.405,0,.049,.79,.79,tin,'metal');
  }
  B(0,2.18,-.48,1.18,.056,.065,cream,'lit');
  L(0,2.32,-1.089,2.15,.201,'PHONE CHARGING',navy,cream);
  B(-.194,.817,0,2.366,.064,.87,cream);
  B(-.194,.603,-.396,2.357,.367,.042,navy,'cloth');
  L(.254,.613,-.42,1.21,.261,'8% each please!',cream,wire);
  for(const k of side){
    for(const j of side)B(1.28+.198*k,.219,j*.192,.029,.436,.031,tin,'metal');
    B(1.28+.198*k,.563,.189,.029,.625,.031,tin,'metal')
  }
  B(1.28,.461,0,.512,.064,.474,blue);
  B(1.28,.804,.189,.512,.226,.057,blue);
  B(1.28,.514,-.039,.384,.042,.103,cream);
  if(d<23){
    for(let i=0;i<4;i++){
      const x=1.151+i*.088,w=.823-i*.216,z=-.058+i*.027;
      B(x,.569,-.039,.067,.075,.05,0xf6f4ed);
      B((x+1.018)/2,.611,z,x-1.006,.012,.012,cream);
      B(1.018,.737,z,.012,.255,.012,cream);
      B((w+1.018)/2,.861,z,1.03-w,.012,.012,cream);
      B(w,.861,z-.071,.014,.013,.153,cream);
      B(w,.864,z-.212,.097,.02,.167,wire);
      B(w,.879,z-.212,.088,.012,.145,i===2?0x78bfba:0x789baf,'lit');
      C(-.75-.151*i,.926,-.12+i*.076,.118,.15,.118,cream);
      C(-.75-.151*i,1.002,-.12+i*.076,.103,.005,.103,0x844523)
    }
    C(-.53,1.014,.179,.198,.338,.198,blue,'metal');
    C(-.53,1.187,.179,.208,.043,.208,wire)
  }
  G.pop();
  for(const [dx,dz,seed] of queue){
    const x=meeting[2].x+dx,z=meeting[2].z+dz;
    cast.person({x,z,y:world.surface(x,z),seed,yaw:atan2(desk.x-x,z-desk.z),social:true,speed:0,rest:2},d>40?2:d>18?1:0)
  }
}
function pump(t){
  const red=0xb22922,metal=0x929494,ink=0x20282e,cream=0xece3cf;
  G.push(-7,.015,20,PI/2+.09);
  G.shadow(0,.02,0,3.7,8.1);
  B(0,.8,0,2.36,.51,7.2,ink);
  B(0,1.67,.06,2.38,1.59,7.06,red,'lacquer');
  B(0,2.06,-2.39,2.42,1.73,2.34,red,'lacquer');
  B(0,2.38,-3.52,2.3,.89,.15,ink,'darkglass',0,-.083);
  B(0,1.15,-3.56,1.72,.37,.106,ink,'metal');
  L(0,1.747,-3.58,1.88,.312,'F I R E',red,cream);
  for(const k of [-1,1]){
    B(k*1.215,2.33,-2.39,.068,.78,2.03,0x354655,'darkglass');
    B(k*1.22,2.32,-2.54,.082,.9,.081,ink);
    for(const v of [-2.38,2.26]){
      C(k*1.113,.521,v,1.04,.305,1.04,ink,'plain',0,0,PI/2);
      C(k*1.274,.521,v,.62,.028,.62,metal,'metal',0,0,PI/2);
      C(k*1.302,.521,v,.31,.028,.31,ink,'metal',0,0,PI/2)
    }
    for(let i=0;i<3;i++){
      B(k*1.2,1.86,-.37+1.55*i,.061,1.07,1.4,metal,'metal');
      for(let j=0;j<8;j++)B(k*1.235,1.404+.121*j,-.37+1.55*i,.017,.015,1.39,0x53595b);
    }
    for(let j=0;j<13;j++)B(k*1.232,1.179,-3.24+.536*j,.023,.26,.52,j%2?red:0xe9d743,'lamp');
    for(let j=0;j<8;j++)B(k*1.14,1.52,3.211-j*.64,.096,.037,.74,cream);
    B(k*.375,3.061,.04,.081,.136,6.56,metal,'metal');
    for(let j=0;j<4;j++)B(k*.55,1.12+.381*j,3.6,1.41,.272,.056,j%2?red:0xf3df59,'lamp',0,0,k*.49);
    B(k*.864,3,-2.81,.49,.219,.371,sin(t*2.1+k)>0?0x4caaff:0x134a92,'lit');
    E(k*.87,.97,-3.55,.49,.263,.21,cream,'lit')
  }
  for(let i=0;i<20;i++)B(0,3.054,-3+.315*i,.76,.037,.062,metal,'metal');
  G.pop()
}
function draw(){
  if(!S.episode)return;
  const t=minute;
  if(world.dist(S.p,origin)<110){
    G.push(origin.x,0,origin.z,angle);
    pump(t);
    for(const u of [-5.82,-3.16]){
      B(u,11.29,8.236,1.53,1.98,.024,0xa1320b,'lit');
      for(let i=0;i<7;i++){
        const h=.43+.33*sin(t*4+i)+.45*(1+sin(t*3.7+i*1.8));
        E(u-.57+.19*i,10.36+h*.38,8.277,.365,h,.078,i%2?0xff6921:0xea4513,'lit',0,0,.14*sin(t*6+i))
      }
      B(u-.43,11.25,8.34,.075,2.14,.052,0x2b2d30,'metal');
      B(u,10.26,8.34,1.73,.119,.23,0x555356);
    }
    for(let i=0;i<=(site?4:6);i++){
      C(-12+7*i,.53,24.86,.077,1,.077,0x9c9b83,'metal');
      if(i)for(let j=0;j<12;j++)B(-12+7*(i-1)+(j+.5)*7/12,.91-.076*sin(j/12*PI),24.86,.589,.086,.027,j%2?0xdd4b2a:0xe0dcd1,'lamp')
    }
    G.pop()
  }
  for(let [i,a] of [meeting[0],meeting[2]].entries())if(world.dist(S.p,a)<85){
    if(site&&i){sockets(world.dist(S.p,desk));continue}
    for(let [j,[x,z,seed]] of people.entries()){
      if((!i&&pal||i)&&!j)continue;
      if(i){x+=a.x;z+=a.z}
      else ({x,z}=at(x+3,z+28));
      cast.person({x,z,y:world.surface(x,z),seed:seed+9*i,phase:t+j,yaw:j?j*2.3:atan2(S.p.x-x,z-S.p.z),social:true,speed:0,rest:2},0)
    }
  }
  if(pal)cast.person(pal,0)
}
S.after={offer,key,draw,paint,view,update,blocked};
if(hall)hall.spots.push({x:2.8,z:3.72,title:'Next October',text:'A date in the margin. 23 October 2019.',actions:[['Read on',offer],['Put it back']]});
})();
