/* Last Bus Home • an original radio play made by the player. */
(() => {
'use strict'
const S=game,{$}=S,{sin,cos,PI,hypot,min,max,atan2,abs}=Math;
const place=name=>atlas.pois.find(o=>o.name===name);
const castNames={Immy:24,Dev:31,Ruth:65,Mal:57};
const options=(...x)=>x, body=(...ps)=>ps.map(p=>'<p>'+p+'</p>').join('');
const credits='Mill Weir Studio   /   Last Bus Home';
const alt=()=>S.choices.copy===1;
const starter='Nissan Pixo/Second try';
const ownTape=()=>S.finds?.includes(starter);
const story=[
  {name:'Royal Pump Rooms',title:'The quiet bit',who:'Immy',clip:'water',tape:'The Leam under the traffic',air:'the river',task:'Find Immy outside the Pump Rooms.',
   scene:()=>body('“Hold still, Jo. You’re doing that thing with your keys.”',
    'Immy has the student radio recorder on the end of a mop handle. Her headphones are held together with the green tape you used to mark your shelf in the fridge.',
    '“I’ve got ninety seconds after the news. I want people to know exactly where they are with their eyes shut. Stand here and listen. You can hear the river in the gaps between cars.”',
    'There’s a fresh strip of tape on the recorder. Written on it in biro is your postcode.'),
   answers:()=>options('“Do we get expenses for the mop?”','“Why’s our address on it?”'),key:'mop'},
  {name:'River Leam',title:'Both banks',clip:'bell',tape:'A bell and a loose paving slab',air:'the bell across the river',task:'Walk out onto Victoria Bridge.',
   scene:()=>body(S.choices.mop?'“It’s where you return it if you find it on a bus,” she says. She won’t look at you.':'“The mop’s on a better contract than either of us.” She hands it over.',
     'The railings are cold enough to make your wrists ache. A bell sounds across the river. You let it die completely before you touch the recorder.',
     'There’s a second file. DEV_HALL_FINAL_FINAL_3. Your housemate, at your kitchen table. “Actually, I don’t think I’ll be back after Christmas.”',
     'Seven seconds of kettle. End of file.'),
   answers:()=>options('Leave the file alone','Make a private copy to ask Dev about'),key:'copy'},
  {name:"Vialli's",title:'Salt on the mic',who:'Dev',clip:'shutter',tape:'Shutters on the Parade’s other side',air:'the shutter at Vialli’s',task:'Catch Dev outside Vialli’s.',
   scene:()=>body('Dev is shaking salt into the corner of a paper bag. The vinegar is already out the bottom.',
     alt()?'You tell him about the copy. “Oh, excellent. In stereo, was it?” He watches you delete it. You can’t quite meet his eye.':'You pass him the recorder. He finds his file straight away. “Thanks for leaving that where it was.”',
     '“Mum’s got me work in Coventry. I’m taking a year out. I did tell Immy I’d talk about it on air. Then the kettle went off and when it stopped I’d changed my mind.”',
     'There goes the ending of Immy’s piece. There goes a third of the rent.'),
   answers:()=>options('“We’ll find somebody for the room.”','“I’ll ask about picking up more shifts.”'),key:'rent'},
  {name:()=>S.choices.rent?"Kelsey's":'The Library',title:'Small ads',who:'Ruth',clip:'room',tape:'A chair across a hard floor',air:'a chair scraping the floor',task:'Meet Ruth about the rent.',
   scene:()=>S.choices.rent?
    body('Ruth has been working on a rota on the back of a beer mat. Three late finishes. A morning lecture after every one.',
     '“Look, I can get you the hours. But if you do all of those, when are you going to do your degree?”',
     'You settle on one shift. She draws a star by your name. It’s the first star you’ve had all term.'):
    body('A single room near the station. Bills extra. No smokers. No musical instruments. You get as far as “no” for the third time and Ruth takes the pen off you.',
      '“You’re trying to replace Dev with somebody who isn’t going to disturb his room.”',
      'She writes “The kitchen gets the morning sun” and pins it up. Somebody tears a slip off before you get to the door.'),
   answers:()=>options(S.choices.rent?'Pocket the beer mat':'Tear off a slip for Dev')},
  {name:'The Piazza',title:'Outside broadcast',who:'Immy',clip:'bus',tape:'Brakes at the interchange',air:'the hiss of the bus',task:'Meet Immy in the Piazza on campus.',
   scene:()=>body('A bus exhales. Two hundred people pour past you with soup. Immy stands perfectly still in the middle of it, holding up one finger.',
    '“There. That’s the sound of being late to a lecture you could have watched in bed.”',
    'You tell her about Dev. She takes the headphones off. “I thought if I could make the house sound good enough, he’d stay.”',
    'An email from the producer. They need an ending and a title.'),
   answers:()=>options('“Call it Last Bus Home.”','“Call it Bills Extra.”'),key:'title'},
  {name:'The Copper Rooms',title:'One of the regulars',who:'Mal',clip:'queue',tape:'Footsteps in the Union queue',air:'the queue',task:'Find Mal by the Copper Rooms.',
   scene:()=>body('Mal is turning a box of left-behind things into a surprisingly good drum kit. Wallet. Keys. One very hard satsuma.',
    '“Can’t put the kitchen bit in if he doesn’t want you to. Put this in.” He retrieves a dented travel mug. It has the name of your street on it.',
    '“You lot have been bringing this in every Wednesday and losing it every Wednesday. I’d got quite attached.”',
    'There’s a folded rail ticket in the bottom. Coventry to somewhere a long way south. A single.'),
   answers:()=>options('Text Dev about the ticket','Put the ticket back'),key:'ticket'},
  {name:'Gourmet Food Kitchen',title:'For one night only',who:'Dev',clip:'shutter',tape:'Roller doors at FarGo',air:'the roller doors at FarGo',task:'Follow Dev to FarGo Village, Coventry.',
   scene:()=>body(S.choices.ticket?'Dev’s at FarGo with two takeaway cups. “Immy’s got her ticket back. Mal says next time she’s to lose it in something with a lid.”':'“Before you ask, the ticket’s Immy’s.” Dev slides a takeaway cup across the table.',
    '“She’s got an interview at a proper station. Going down tomorrow. She didn’t want us doing that thing where we’re all really supportive and then make it very hard to go.”',
    alt()?'He takes the recorder from you, checks that it’s off, and says, “For what it’s worth, you did tell me about the copy.”':'He hands you a short new recording. A mug being put on the table. “That one’s for the radio. That’s what I sound like coming home.”',
    'Immy has gone to the old cathedral for some quiet.'),
   answers:()=>options('Head for the ruins')},
  {name:'Cathedral ruins',title:'Room tone',who:'Immy',clip:'room',tape:'Ten seconds of sky',air:'the quiet in the ruins',task:'Meet Immy by the old cathedral.',
   scene:()=>body((S.choices.ticket?'Immy’s folding the ticket along its orange stripe.':'You give her the ticket.')+
     ' There’s no roof over the nave and you can hear a delivery trolley three streets away.',
     '“If I get it, I’ll have to go. If I don’t get it, I’ll have to come back and tell everybody I didn’t.”',
     'Room for one last sound. You cue up '+(alt()?'the pause after the bell.':'Dev’s mug hitting the table.'),
     ownTape()?'You play her your tape of the Pixo. “Leave in the bit where you’re waiting for it to start.”':
       '“I’ve still got this from last winter.” Immy plays you the Pixo starting on the second try.'),
   answers:()=>options(alt()?'End with the pause':'End with Dev’s mug','End with the Pixo'),key:'ending'},
  {name:'Royal Leamington Spa station',title:'The other platform',who:'Immy',task:'Return to Leamington station for the broadcast.',
   scene:()=>body('A tinny little radio propped against a suitcase. The title comes through. <em>'+(S.choices.title?'Bills Extra':'Last Bus Home')+'</em>. Then '+runningOrder().map(t=>t.air).join(', then ')+'.',
      S.choices.ending?'The Pixo attempts to start. From the bench behind you a stranger says, with real feeling, “Go on, mate.” The second time it catches.':alt()?'The bell dies away. Somewhere in the silence you hear Immy draw breath, about to say something. Then the news.':'A mug touches Formica. A text arrives from Dev. “I’m on the radio.” Then another. “Technically.”',
      S.choices.rent?'You set an alarm for your first shift. Dev has left his good shoes by the door for you.':'Ruth’s advert has worked. The new tenant has a cello. Immy laughs so hard she has to sit down.',
      '“Send us a tape of the new place,” you say. “How long?”',
      '“Just the quiet bit.”'),
   answers:()=>options('Stay a little longer')}
];
const afterDark=['Smack','Neon',"Kelsey's",'Shades','The Copper Rooms','The Dirty Duck','Kasbah'];
const notes={
  Smack:'A queue forming in two directions. Somebody is trying to negotiate the return of a coat with a photo of a similar coat.',
  Neon:'The ink on your wrist is still legible in the light above the door. Your last bus has stopped being a realistic proposition.',
  "Vialli's":'The walk home, measured in chips. The bag will be empty by the railway bridge.',
  "Kelsey's":'For sale on the noticeboard, one graduation gown. “Used once. Hope that’s it.”',
  Kasbah:'The queue turns the corner. A lad in front is trying to get everyone to call it the Colly. He has been in Coventry for three weeks.',
  Shades:'Down this end of town you can hear the railway long before you see it. A cab waits with its engine running.',
  'The Dirty Duck':'You can identify six different societies by the backs of their hoodies. A seventh has had a spelling accident.',
  'The Copper Rooms':'Somebody’s drawn a circle in biro on the back of a receipt and put everybody’s initials round the edge.',
  'Gourmet Food Kitchen':'The smell of something browning gets as far as the courtyard gate. A chalked-out special is still just legible.',
  Rootes:'A lost key on a lanyard. Two washing machines thumping slightly out of time.',
  'Jack Martin':'Someone has made an advent calendar out of takeaway menus. It’s October.',
  Bluebell:'A neat row of umbrellas drying in a window. One has turned completely inside out.',
  'The Library':'Three floors up, a line of people bend over their laptops as one. It could be a rehearsal.',
  'Jephson Gardens':'A child runs along the path, carefully missing every leaf. Their dad goes back for a dropped mitten.',
  'Mill Bridge':'The weir drowns out the Parade. You can still hear the loose change in the pocket of someone coming the other way.',
  'Leam Boat Centre':'Four boats tied up for the afternoon. In the window, a sign that says BOAT HIRE. Behind the sign, a kettle.',
  'Davis Clock Tower':'Someone’s knitted a scarf for the clock. It stops halfway up, where the tallest of them could reach.',
  'Lady Godiva':'A pigeon wins a long and entirely one-sided argument with a bronze horse.',
  'Victoria Park':'A single white jack on the green. The bowls pavilion is shut up tight.',
  'Pool Meadow':'Your ticket is warm from the machine. There’s a faint half-print of the previous destination on it.',
  'The Oculus':'Someone is conducting a very serious conversation with a vending machine.',
  'Cannon Park Shopping Centre':'A packet of pasta has burst in a tote bag. There is a trail all the way to the crossing.'
};
const name=s=>typeof s.name==='function'?s.name():s.name;
function current(){return S.free?null:story[S.stage]}
function dest(){let scene=current();return scene&&place(name(scene))}
function here(){
  const target=dest()
  return !S.p.onBridge&&!S.hire?.riding&&target&&world.dist(S.p,target)<11&&!S.car&&!S.passenger&&
    (!current().who||!cast.fallen({streetId:'story:'+current().who}))
}
// The station and the tape library use one running order. A starred
// interchange replaces the usual bus cue. Save the last bell for the pause.
function runningOrder(){
  let list=(S.mix||[]).map(i=>story[i]).filter(t=>t?.clip)
  if(!list.length)list=[story[0],story[5]]
  if(alt()&&!S.choices.ending)list=list.filter(t=>t.clip!=='bell')
  if(!list.some(t=>t.clip==='bus'))list.push(story[4])
  return list
}
function resume(){
  S.free=false;S.navigate(place(S.jobs.run)||dest());S.save?.()
}
function free(){
  S.free=true;S.navigate(place(S.jobs.run)||null);S.say(S.stage<story.length?'Free roam  ·  Press J to return to the story':'Free roam  ·  J for the tape library');S.save?.()
}
function interaction(){
  if(S.car||S.passenger||S.hire?.riding)return;
  if(here()){
    const s=current();
    if(s.clip&&!S.recorded){
      S.say('Hold Space to record the sound here.',2);return
    }
    const page=s.scene();S.portrait=portrait();
    S.ui.card('chapter','SIDE '+(S.stage<5?'A':'B')+'  /  '+String(S.stage+1).padStart(2,'0')+'   •   '+name(s),s.title,page,
      s.answers().map((title,i)=>[title,()=>{
        S.journal.push({title:s.title,answer:title,page,clip:s.clip,tape:s.tape,name:name(s)});
        if(s.key)S.choices[s.key]=i;
        S.audio?.click();S.stage++;S.recorded=false;S.take=0;
        S.navigate(dest());S.save?.();
        if(!current()){
          S.ui.card('final',credits,'End of side B',body('The broadcast is over. Your recordings are in the field book. There’s still a shift to do, if you fancy it.'),
            [['Play the edit',play],['Keep exploring',free],...(S.postscript?.entry()||[])])
        }else S.say('Side '+(S.stage<5?'A':'B')+'  /  '+current().title+'<br>'+current().task,4)
      }])
    );
    if(s.key==='ending')S.audio?.snippet('car');
    S.render();return
  }
  const p=S.near;
  if(!p)return;
  if(window.housing?.interact())return;
  const actions=[['Keep walking']];

  if(afterDark.includes(p.name)){
    if(S.hour>=19||S.hour<3)actions.unshift(['Punch the night card',()=>{
      const previous=S.jobs.stamps||[]
      S.jobs.stamps=[...new Set([...previous,p.name])];S.say('Night card  ·  '+S.jobs.stamps.length+' / '+afterDark.length);S.save?.()
      if(!previous.includes(p.name)&&S.nightCard?.complete())S.nightCard.open()
    }]);else actions.unshift(['Wait until 7 pm',()=>{S.hour=19.1;interaction()}])
  }
  if(["Vialli's",'Gourmet Food Kitchen','The Dirty Duck'].includes(p.name)&&!S.jobs.run){
    const target=p.name==="Vialli's"?'Victoria Park':p.name==='The Dirty Duck'?'Lakeside':'Pool Meadow';
    actions.unshift(['Take a delivery to '+target,()=>{
      S.jobs.run=target;S.jobs.left=210;S.delivery?.start();S.navigate(place(target));S.say('Reach '+target+' in 3½ minutes.',4)
    }])
  }
  S.ui.card('place',p.area+'   /   '+p.kind,p.name,body(p.entryNote?.()||notes[p.name]||'You mark the spot in your notebook. '+S.discovered.length+' places found so far.'),actions)
}
let nextCue
// The desk can copy only material already in Jo’s field book. Finished
// stories take the same route as the station broadcast, including its tail.
function programme(){
  const title=S.choices.title?'Bills Extra':'Last Bus Home'
  const final=S.stage>=story.length
  if(!final){
    const collected=story.slice(0,S.stage).filter(s=>s.clip)
    const marked=(S.mix||[]).map(i=>story[i]).filter(s=>collected.includes(s))
    return {list:marked.length?marked:collected.slice(-3),title:'Field notes',final}
  }
  const list=runningOrder()
  list.push(S.choices.ending?{clip:'car',air:'the Pixo'}:alt()?{clip:'bell',air:'the pause after the bell'}:{clip:'mug',air:'Dev’s mug'})
  return {list,title,final}
}
const gap=clip=>({water:2100,bell:1970,room:2200,bus:1990}[clip]||1450)
function play(){
  clearTimeout(nextCue)
  const {list,title}=programme()
  function playNext(){
    if(S.panel||S.menu||S.episode||document.hidden)return
    const take=list.shift()
    S.audio?.snippet(take.clip)
    S.say('On air   /   '+title+'<br>'+take.air,list.length?2.35:3)
    if(list.length)nextCue=setTimeout(playNext,gap(take.clip))
  }
  playNext()
}
function journal(selected=0){
  clearTimeout(nextCue);
  const scene=current(),loc=dest();
  const hint=scene?.clip&&!S.recorded?'Hold Space by the gold marker to record.':'Press F by the gold marker on foot.';
  let head=scene?body('<strong>'+scene.task+'</strong> '+hint):S.stage>=story.length?body('The broadcast is complete.'):body('You’re off the clock.');
  if(S.journal.length)head+=body('Open a recording and mark up to three favourites to put in the final edit.');
  head='<div class="bookIntro">'+head+'</div><div class="bookCuts">'
  if(S.stage&&S.tape)head+='<button class="radioCopy" data-shortcut="K">'+(S.stage>=story.length?'Keep the broadcast':'Copy field recordings')+'<span>WAV &nbsp; ↗</span></button>'
  let content=head+'<div class="journalRows"></div></div><div class="bookNotes"><p>'+S.discovered.length+' of '+atlas.pois.length+' places &nbsp; · &nbsp; '+(S.jobs.stamps?.length||0)+' of '+afterDark.length+' night stamps<br>£'+(S.jobs.pay||0)+' earned &nbsp; · &nbsp; '+(S.miles||0).toFixed(1)+' mi driven</p>'+
    '<p>Take deliveries from Vialli’s, the Dirty Duck or Gourmet Food Kitchen. Collect stamps after 7 pm outside '+afterDark.join(', ')+'. Use F at a place.</p></div>';
  const actions=[['Close'],['Map',S.ui.map],['Find the Pixo',()=>S.navigate(world.parked[0])]];
  if(scene)actions.push(['Follow story',resume],['Free roam',free]);
  else if(S.stage<story.length)actions.push(['Resume story',resume]);
  else actions.push(['Play the edit',play],...(S.postscript?.entry()||[]));
  if(window.homeTable)actions.push(['Home  ·  Lower Avenue',homeTable.findHome]);
  S.ui.card('journal','JO’S FIELD BOOK   /   '+(loc?.name||'OCTOBER 2018'),scene?.title||'Tape library',content,actions);
  if(S.stage&&S.tape)document.querySelector('#sheet .radioCopy').onclick=()=>{
    S.ui.close();S.tape.open(programme(),gap)
  }
  if(ownTape()||S.stage>=8){
    const row=document.createElement('button');
    row.textContent='Play   /   '+(ownTape()?'Your Pixo tape':'Immy’s Pixo tape')+'    ·    Second try';
    row.onclick=()=>S.audio?.snippet('car');
    document.querySelector('.journalRows').append(row)
  }
  for(let [i,r] of S.journal.entries()){
    let row=document.createElement('button');row.dataset.take=i+1;row.textContent=((S.mix||[]).includes(i)?'★ ':'')+(i+1)+'   /   '+r.title+'    ·    '+r.name;
    // Reopening the station after changing a favourite should describe the
    // same edit as Continue, which rebuilds the journal from the choices.
    const page=i===story.length-1?story[i].scene():r.page;
    row.onclick=()=>S.ui.card('review',r.name,r.title,page+body('<em>'+r.answer+'</em>'),[...(r.clip?[[r.tape,()=>S.audio?.snippet(r.clip)],[(S.mix||[]).includes(i)?'Remove from edit':'Use in edit',()=>{
      S.mix=S.mix||[];S.mix=S.mix.includes(i)?S.mix.filter(q=>q!==i):[...S.mix.slice(-2),i];S.save();journal(i+1)
    }]]:[]),['Back',()=>journal(i+1)]]);
    document.querySelector('.journalRows').append(row)
  }
  const paper=document.querySelector('#sheet .paper');
  // The action list is made before the takes. Select the first visible
  // button only after the complete journal is on the page.
  S.ui.mark(paper.querySelector('[data-take="'+Number(selected)+'"]')||paper.querySelector('button'))
}
function update(dt){
  const a=S.focus();
  // The first key turn fails. Remember the take when the retry finishes.
  // Finds reload before the journal, unlike the live vehicle. Once Immy has
  // offered her recording, a later drive must not change the broadcast.
  const pixo=world.parked[0];
  if(S.stage<8&&S.car===pixo&&pixo.running&&pixo.attempt>=2&&!ownTape()){
    (S.finds??=[]).push(starter);
    S.say('There we go.   ·   J to hear the Pixo tape',3)
  }
  let nearest=null,d=10;
  for(let q of atlas.pois){let r=world.dist(q,a);if(r<d){nearest=q;d=r}}
  if(S.room||S.p.onBridge)nearest=null;
  S.near=nearest;
  if(nearest&&!S.discovered.includes(nearest.name)){
    S.discovered.push(nearest.name);if(S.time>1)S.say(nearest.name+' &nbsp;·&nbsp; '+S.discovered.length+' / '+atlas.pois.length,2)
  }
  S.delivery?.tick(dt);
  if(S.jobs.run){
    S.jobs.left-=dt;
    if(!S.p.onBridge&&!S.room&&world.dist(a,place(S.jobs.run))<14||S.jobs.left<=0){
      const won=S.jobs.left>0;if(won)S.jobs.pay=(S.jobs.pay||0)+9;
      if(S.delivery)S.delivery.finish(won);
      else S.say(won?'Still hot. You earned £9.':'Missed the delivery. Try another shift.',4);
      S.jobs.run=null;S.navigate(dest());S.save?.()
    }
  }
  S.canRecord=!S.room&&here()&&current().clip&&!S.recorded;
  if(S.canRecord&&S.down('Space')){
    if(!S.take)S.audio?.snippet(current().clip);
    S.take=(S.take||0)+dt;
    if(S.take>=1.9){S.recorded=true;S.take=0;S.canRecord=false;S.audio?.click();interaction()}
  }else S.take=0;
  if(S.goal&&S.goal!==dest()&&!S.jobs.run&&world.dist(a,S.goal)<6)S.navigate(null);
}
// The map pin is the doorway approach. A friend waits beside it.
function speaker(q){
  if(S.portrait?.subject)return S.portrait.subject;
  const base={...q,yaw:q.yaw??0};
  // Leave a strip of daylight between the characters and the entrance.
  const marks={
    'The Piazza':[[.6,-2.7]],'The Library':[[2.2,1.7]],
    'The Copper Rooms':[[1.36,.65]],"Vialli's":[[1.9,.49]],
    "Kelsey's":[[3.56,.68]],'Gourmet Food Kitchen':[[-1.09,.93]],
    'Royal Leamington Spa station':[[-1.35,8],[-1.35,5.4],[-1.35,1.73]]
  }[q.name]||[];
  for(const [u,v] of [...marks,[1.67,0],[-1.67,0],[1.12,0],[-1.12,0]]){
    const o=rooms.worldPoint(base,u,v);
    if(!world.blocked(o.x,o.z,.36)&&world.nearestRoad(o.x,o.z,false).gap>.23)return o
  }
  return q
}
function portrait(){
  const target=dest();
  // Nobody is speaking to camera here. Look along the water from the
  // eastern parapet of Victoria Bridge, as the bell dies away.
  if(target.name==='River Leam')return {
    x:target.x+.85,z:target.z,y:1.87,yaw:1.88,pitch:-.19,fov:.924,
    lights:[[15,3.1,-3,1.31],[24,3.52,10,1.74],[18,4.16,-13,1.41]]
  };
  // Cut past the west tower to the real, open nave mesh. This floor is
  // part of the exterior model. Jo stays at the threshold in simulation.
  const nave=target.name==='Cathedral ruins'&&atlas.buildings.find(b=>b.type==='ruins');
  const q=nave?{...rooms.worldPoint(nave,0,nave.d*.173),y:.53}:speaker(target);
  // Subject-to-camera bearing, eye height, distance, vertical field of view,
  // target height and the speaker’s slight turn towards or away from Jo.
  // Individual lens distances keep the offered objects in the foreground
  // with room for the shop names, clock and cathedral cross.
  const shots={
    'Royal Pump Rooms':[1.982,1.438,1.54,.909,1.444,-.107],
    "Vialli's":[.452,1.291,1.477,.912,1.422,-.139],
    'The Library':[2.29+(atlas.central?atlas.academic.yaw:0)+(atlas.central?.library?PI:0),1.063,1.695,1.047,1.411,.095],
    "Kelsey's":[2.25,1.566,1.679,.974,1.435,.06],
    'The Piazza':[2.74,1.28,1.548,.952,1.43,.131],
    'The Copper Rooms':[4.2,1.24,1.534,.931,1.43,-.086],
    'Gourmet Food Kitchen':[3.594,1.379,1.671,.951,1.427,.117],
    'Cathedral ruins':[4.528,1.231,1.428,.92,1.364,-.157],
    'Royal Leamington Spa station':[.173,1.016,1.891,.929,1.332,.109]
  };
  const [best,height,r,fov,look=1.226,glance=0]=shots[target.name]||[atan2(S.p.x-q.x,q.z-S.p.z),1.5,2.14,.83];
  for(const turn of [0,.12,-.12,.25,-.25,.68,-.68,1.5,-1.5,2.2,-2.2,PI]){
    const a=best+turn,x=q.x+sin(a)*r,z=q.z-cos(a)*r;
    if(!nave){
      if(world.blocked(x,z,.26)||world.blocked((x+q.x)*.5,(z+q.z)*.5,.15))continue;
      const inShot=o=>{
        const dx=o.x-x,dz=o.z-z,t=dz*cos(a)-dx*sin(a);
        return t>-.1&&t<r&&abs(dx*cos(a)+dz*sin(a))<.44
      };
      if(cast.people.some(inShot))continue;
      if(S.blocked(x,z,.14,true))continue
    }
    const floor=q.y??world.surface(q.x,q.z);
    // Give Immy a little more space on the microphone side.
    const boom=target.name==='Royal Pump Rooms'||target.name==='The Piazza'
    const pan=boom?.346:.414
    const camera={x,z,y:floor+height,facing:a+glance,yaw:a+PI+Math.atan(pan*innerWidth/innerHeight*Math.tan(fov*.5)),
      pitch:atan2(look-height,r),fov,subject:q};
    if(S.hour>15.75||S.hour<8.25){
      // Preserve background lights but avoid doubling the key with a
      // sodium lamp just above the actor. Two low-power lamps replace it.
      const lamp=(angle,d,y,power)=>[q.x+sin(angle)*d,floor+y,q.z-cos(angle)*d,power];
      const dist=l=>(q.x-l[0])**2+(q.z-l[2])**2;
      // The Coventry floodlights now pick up the altar and cross. At
      // Leamington keep the running clock above the canopy after dark.
      const back=[];
      if(nave)back.push([q.x+10,4.3,q.z+1,2.19],[q.x+8,5,q.z-8,1.44],[q.x+12,7.4,q.z,2.2]);
      if(target.name==='Royal Leamington Spa station')back.push([target.x,9.1,target.z,1.56]);
      if(target.name==='The Piazza'&&atlas.piazzaArt){
        const arts=atlas.piazzaArt.arts;
        for(const u of [-16,0,16]){
          const o=rooms.worldPoint(arts,u,-4);
          back.push([o.x,5.4,o.z,3.07])
        }
      }
      camera.lights=[lamp(a+.59,2.3,2.81,target.name==='The Copper Rooms'?1.4:.88),lamp(a-2.01,1.6,2.28,.57),
        ...back,
        ...world.lights.filter(l=>dist(l)>100&&dist(l)<5400).sort((l,r)=>dist(l)-dist(r)).slice(0,10-back.length)]
    }
    return camera
  }
}
const props={
  'The Library':'notice',"Kelsey's":'rota','The Copper Rooms':'flask',
  'Gourmet Food Kitchen':'cups','Cathedral ruins':'ticket','Royal Leamington Spa station':'suitcase'
};
function friend(){
  const who=current()?.who,target=who&&dest();
  if(!target||world.dist(S.focus(),target)>=130)return null
  const q=speaker(target)
  return {streetId:'story:'+who,x:q.x,z:q.z,y:q.y??world.surface(q.x,q.z),seed:castNames[who],role:who,
    prop:props[target.name],social:true,rest:2,phase:S.time*1.14,speed:0,
    yaw:S.portrait?.facing??atan2(S.p.x-q.x,q.z-S.p.z),lens:S.portrait?.subject ? S.portrait : null,
    // At the Library she stands 3.6 m from the entrance under the
    // metal canopy (3.862 m from the wall). At Kelsey's she's outside.
    umbrella:S.rain>.45&&who==='Ruth'&&target.name!=='The Library'}
}
function draw(){
  S.delivery?.draw();
  const p=friend()
  if(p&&world.dist(S.focus(),p)<115)cast.person(p,0)
}
function insideHint(s,q){
  if(!s?.who||S.jobs.run||S.gate?.pin!==q&&!S.room.anchors.some(g=>g.pin===q))return '';
  const where=q.name==='The Copper Rooms'?'outside the Piazza doors':
    S.gate?.upper?'outside at street level':'outside';
  return '<small>'+s.title+'</small>Meet '+s.who+' '+where+'.'
}
function paint(){
  const s=current(),q=dest(),press=$('prompt'),t=$('task'),mark=$('target');
  t.innerHTML=S.jobs.run?'<small>Paid shift  /  '+Math.ceil(S.jobs.left)+' s</small><br>'+S.jobs.run:s?
    '<small>0'+(S.stage+1)+' / 09 &nbsp; '+s.title+'</small><br>'+s.task+'<br><b>J</b> Field book &nbsp; <b>M</b> Map':'';
  const meter=$('meter');
  if(meter){
    meter.hidden=!S.take;
    if(S.take){
      let scale=1-.057*world.dist(S.p,q);
      meter.innerHTML='<small>● &nbsp; REC &nbsp; / &nbsp; '+s.tape+'</small><div>'+Array.from({length:33},(_,i)=>'<i style="height:'+Math.round(4+scale*(20+16*sin(i*1.5+S.time*14))*abs(sin(S.time*3+i*.4)))+'px;background:'+(i/33<S.take/1.9?'#ffc65a':'#638984')+'"></i>').join('')+'</div>'
    }
  }
  const receipt=S.delivery?.receipt();
  if(S.room){t.innerHTML=receipt||insideHint(s,q);mark.hidden=true;return}
  if(here()){
    press.innerHTML=S.canRecord?'<b>Hold Space</b> &nbsp; Record here'+(S.take?' &nbsp; '+Math.round(S.take/1.9*100)+'%':''):'<b>F</b> &nbsp; '+(s.who?'Talk to '+s.who:'Listen')
  }else if(S.near&&!S.car&&!S.passenger&&!S.hire?.riding&&!press.innerHTML)press.innerHTML='<b>F</b> &nbsp; '+S.near.name;
  if(!S.episode)window.housing?.paint(t,press);
  if(receipt)t.innerHTML=receipt;
  mark.hidden=true;
  let target=S.goal||q;
  if(receipt&&target===q)return;
  if(!target)return;
  const marker=target===q&&s.who?speaker(q):target;
  let v=S.view,dx=marker.x-v.x,dz=marker.z-v.z,dy=2.6-v.y;
  let along=dx*sin(v.yaw)-dz*cos(v.yaw),depth=along*cos(v.pitch)+dy*sin(v.pitch);
  let f=innerHeight*.5/Math.tan(v.fov*.5),h=innerHeight*.5-(dy*cos(v.pitch)-along*sin(v.pitch))*f/depth,w=innerWidth*.5+(dx*cos(v.yaw)+dz*sin(v.yaw))*f/depth;
  if(depth<3||depth>475||w<40||w>innerWidth-40||h<60||h>innerHeight-80)return;
  mark.style.left=w+'px';mark.style.top=h+'px';mark.hidden=false;
  mark.innerHTML='<span>'+(target===q&&s.who?s.who:target.name||'Pixo')+' · '+S.ui.fmt(world.dist(marker,S.focus()))+'</span><i></i>'
}
function init(){if(!S.free&&dest())S.navigate(dest())}
S.story={afterDark,init,update,draw,paint,journal,free,resume,current,dest,friend,here,interact:interaction,story}
})();
