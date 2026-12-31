/* Lower Avenue. The kitchen gets the morning sun. */
(() => {
'use strict';
const {box:B,ball:E,cyl:C,push:T,pop:P,sign:L,shadow:A}=G,pi=Math.PI;
const teal=0x226861,red=0xa0332d,gold=0xe6a331,ink=0x292939,paper=0xfff4dd,
  cream=0xe3d4b7,oak=0x986039,steel=0xa6a8ab,dark=0x3b312b,green=0x688441;
// Same five units and alternating doors as houses() in buildings.js.
const lot=atlas.buildings.find(b=>b.type==='terrace'&&!b.name&&Math.abs(b.x+59)<.01&&Math.abs(b.z-193.6667)<.02);
if(!lot)throw Error('Lower Avenue terrace missing');
const door=lot.w/Math.round(lot.w/5.54)*.288,front=rooms.worldPoint(lot,0,-lot.d/2-1.05);
const name='Jo’s house',kitchen=()=>game.jobs.house??={plates:0,saved:0,recipes:0};
const progress=h=>[1,2,4].filter(bit=>bit&h.recipes).length+' / 3 recipes in the binder';
const next=h=>!h.food?'Start at the fridge by the kitchen door.':!h.ready?'Take the ingredients to the hob opposite.':'Take the pan to the table.';
const note=h=>[
  'Dev’s got a nine tomorrow. “Anything as long as I can eat it on the bus.”',
  'Immy’s got a two-hour edit. “Soup? You can drink it one-handed.”',
  'Jo’s cooking tonight. The rule is that whoever cooks gets the crispy bits off the bottom.'
][h.plates%3];
const recipes=[
  {food:'Bread',options:['Toasties','Tea and toast'],dish:['cheese toasties','buttered toast'],choice:0,
   line:'Dev, mouth full. “My mum used to put a whole one in my blazer pocket on the way out. Kept your hand warm right up to the gate.”'},
  {food:'Red lentils',options:['Dal and rice','Soup in a flask'],dish:['dal','lentil soup'],choice:1,
   line:'Immy sends a picture from the studio. The flask is on the desk. A little square of green tape on the lid says MIC 3.'},
  {food:'Potatoes',options:['Bubble and squeak','Mash and beans'],dish:['bubble and squeak','mash'],choice:0,
   line:'You stand at the sink with the pan on your hip. It comes off in one piece, all lace at the edges. You have the whole thing to yourself.'}
];
function set(update,msg,sound){
  Object.assign(kitchen(),update);
  game.audio?.snippet(sound);game.say(msg,3.6);game.save?.()
}
function serve(save){
  const h=kitchen(),i=h.food-1,r=recipes[i],hit=i===h.plates%3&&r.choice===h.side;
  const who=h.plates%3===0?'Dev':h.plates%3===1?'Immy':'Jo';
  const line=hit?r.line:'Lovely '+r.dish[h.side]+'. “Right,” says '+(who==='Immy'?'Dev':'Immy')+'. “Who’s going to tell '+who+' we didn’t read the note?”';
  const saved=save?h.saved+1:h.saved;
  const detail=save?['You divide it three ways and put the last portion in a tub. The only lid that fits says FLOOR TWO • BLUEBELL.',
    'There’s a reply on the last empty tub. “I do come home for these, you know.”',
    'Dev leaves an extra portion on your shelf. “Now you can come home late as well.”'][Math.min(saved-1,2)]:
    'Three forks. One pan. The shoulders of the washing-up gloves sag a little with relief.';
  set({plates:h.plates+1,saved,recipes:h.recipes|(hit?1<<i:0),food:0,ready:false,side:0,last:save},'',save?'mug':'room');
  game.ui.card('souvenir',name+'   /   '+progress(h),save?'For later':'One pan',
    '<p>'+line+'</p><p>'+detail+'</p><p>'+(h.recipes===7?'A new recording is waiting at the front desk.':'Next up at the fridge • '+note(h))+'</p>',[['Wash up']])
}
// A short domestic recording. Three people dragging chairs in, kettle and switch.
function play(){
  const a=game.audio;
  a?.snippet('room');
  for(const delay of [.16,.58,1.25]){
    a?.pulse(420,124,.26,.14,'noise',delay);
    a?.pulse(282,226,.14,.063,'triangle',delay+.09)
  }
  a?.pulse(1350,3570,3.6,.22,'noise',1.76);
  a?.pulse(273,70,.1,.14,'triangle',4.82);
  a?.pulse(2515,421,.11,.19,'noise',4.81);
  game.say('HOUSE_03   /   Everybody’s in',5)
}
// A piece of student radio fiction. The speaking shop windows are played
// by the students. The windows and the entire play are fictional.
const agency='Tara & Co StudentHomes',board='Charlotte Street';
const place=title=>atlas.pois.find(p=>p.name===title);
const act=()=>game.jobs.letting||{},target=h=>[name,agency,board,name][h.scene||0];
const seconds=h=>Math.max(0,Math.ceil(h.end-game.time));
function recognised(h){
  if(!h.scene||game.car||game.passenger)return false;
  if(target(h)===name)return game.room?.name===name;
  if(target(h)===agency&&game.room?.name===agency)return true;
  const p=place(target(h));
  return !!p&&!game.room&&world.dist(game.p,p)<10
}
const outcomes={
  shift:['The early edition','You move the programme to six. Four sets of keys land on Formica. Bea comes down from the night bus to find her room absolutely silent. You do the links from the Pixo on Lower Avenue, in a woolly hat.'],
  dusk:['The quiet hour','Bea pulls her chair up to the desk. “You don’t need to cut it. Give me thirty seconds.” The new bulletin opens with the sound of the town going to bed, reported by the one person still up. Four keys, £98 each.'],
  split:['Two roads over','The windows get to split you up. Your new room costs £98. There’s a neat circle on the wall where a clock used to be. On the first Sunday Dev turns up at eight with three plates and the toaster. “Couldn’t find your doorbell.”'],
  rebel:['The windows go dark','You tear the two-bed advert into three strips and write ROOM WANTED on each. There’s no key for you when the show ends. When the red light goes off, Immy gets the blue marker out. “Could write the next part ourselves.”'],
  late:['LET AGREED','The cards turn over in unison. Your bit of the programme ends with the three of you in different kitchens, each boiling enough water for the others. Nobody in the studio laughs.']
};
function page(title,lines,buttons){
  game.ui.card('activities','STUDENT RADIO   /   FICTIONAL SATIRE',title,lines.map(s=>'<p>'+s+'</p>').join(''),buttons)
}
function plan(h){
  const p=place(target(h));if(!p)return;
  if(!game.jobs.run)game.navigate(p);
  game.say((game.room?'Leave through the front door  ·  ':'')+p.name+'  ·  F on foot',4);
  game.save?.()
}
function go(values){
  const h=game.jobs.letting={...act(),...values};
  game.audio?.snippet('shutter');plan(h)
}
function finish(result){
  const h=act();
  if(!game.jobs.run&&(!game.goal||game.goal===place(target(h))))game.navigate(game.story.dest());
  game.jobs.letting={scene:0,result,attempts:h.attempts,route:h.route,choice:h.choice};
  game.audio?.snippet(result==='late'?'shutter':'mug');game.save?.();openHunt()
}
function openHunt(){
  const h=act(),n=h.scene,here=game.room?.name===name;
  if(n&&!seconds(h))return finish('late');
  if(!n){
    const actions=[];
    if(game.jobs.run)actions.push(['Finish the delivery first']);
    else if(here)actions.push([h.result?'Record another take':'Start the clock  ·  4 minutes',()=>{
      go({scene:1,end:game.time+240,route:null,choice:null,result:null,attempts:(h.attempts||0)+1})
    }]);
    else actions.push(['Route to Jo’s house',()=>plan(h)],['Fast travel to Lower Avenue',()=>game.fastTravel(place(name))]);
    actions.push(['Leave it']);
    const brief='Start inside Jo’s house. Four minutes of play to reach two signs and get back to the hall board. Press F at each stop. B reopens the hunt.';
    if(h.result){
      const [title,line]=outcomes[h.result];
      return page(title,[line,game.stage>=4?(game.choices.rent?
        'You turn Ruth’s beer mat over. That star beside your name looks different now.':
        'Ruth’s ad is still up in the Library. You keep thinking about the bit she took the pen off you for.'):
        '“Leave it in,” says Dev. “Even if you can hear me turning the page.”',brief],actions)
    }
    return page('The Letting Game',[
      'Immy’s written a radio horror for three voices. Outside Tara & Co StudentHomes on Clemens Street, two windows come to life. The villains, listings and events are all made up.',
      'Dev rattles the keys. “I’m Keyhole & Kettle. I take perfectly good friendships and divide them by the number of bedrooms.”',
      '“I’m Six Weeks Up Front,” says Immy through the fan in the kitchen. “I’ll be playing the clock.”',
      game.stage>=3?'“In this version I get to stay,” says Dev. Nobody asks him to do a second take.':'Three students. £105 a week each. One kitchen if you can manage it.',brief],actions)
  }
  const title=target(h),resume=[['Follow the route',()=>plan(h)],['Close']];
  if(!recognised(h)){
    return page('The Letting Game',['<strong>'+seconds(h)+' seconds left</strong> · '+title,
      ['','Find the double act in the windows of Tara & Co StudentHomes, 21 Clemens Street.','Find the TO LET board on Charlotte Street.', 'Return to Jo’s noticeboard on Lower Avenue.'][n]+' Use F on foot.',
      game.jobs.run?'You’ve got a delivery on. The clock is still running.':'Three friends. £315 a week between you.'],resume)
  }
  if(n===1)return page('Divide by bedrooms',[
    'The cards in the window turn like the numbers on a fruit machine. Three beds. Three beds. Two.',
    'KEYHOLE & KETTLE • “Two at £105 each. Pick your favourite friend.”',
    'SIX WEEKS UP FRONT • “Or four at £98. That’s £392 a week for three of you. Unless you can find somebody else.”',
    'Dev, off mic. “I hate this bit.” Which card do you take to Charlotte Street?'
  ],[['Four. Find a fourth.',()=>go({scene:2,route:'four'})],['Two. I’ll go spare.',()=>go({scene:2,route:'two'})],['Think about it']]);
  if(n===2){
    if(h.route==='four')return page('Room for a fourth',[
      'There’s a note taped to the post. Bea, night porter. Needs a quiet room from seven in the morning. That’s your entire breakfast show.',
      'SIX WEEKS UP FRONT • “Tick the box for professional sharer. Tick the box for student sharer. You may tick one box.”',
      'Immy, into her sleeve. “I could do evenings.”'
    ],[['Take the show outside at six',()=>go({scene:3,choice:'shift'})],['Let Bea host at night',()=>go({scene:3,choice:'dusk'})],['Wait']]);
    return page('Spare',[
      'A card under the board offers a single on Charlotte Street at £98. A room for you, two for the others. The figures finally add up.',
      'KEYHOLE & KETTLE • “Lovely. You can wave to each other on the way to the bus.”',
      'Dev can’t manage the last word in character. “Jo, you could say no.”'
    ],[['Take the single on Charlotte Street',()=>go({scene:3,choice:'split'})],['Turn both cards down',()=>go({scene:3,choice:'rebel'})],['Wait']])
  }
  return page('One line left',[
    '“And that concludes another successful letting season.” Immy clicks off the fan.',
    '“Is that honestly how you want it to end, Jo?”'
  ],[['Read your ending',()=>finish(h.choice)],['Take the microphone away from the signs',()=>finish('rebel')]])
}
function huntPrompt(){
  const h=act();
  if(!h.scene)return 'House hunt  ·  '+(h.result?outcomes[h.result][0]:'The Letting Game');
  return 'House hunt  ·  '+(seconds(h)?seconds(h)+' s  ·  '+target(h):'Time’s up')
}
window.housing={
  open:openHunt,status:huntPrompt,
  interact(){
    const h=act();
    if(!recognised(h)&&game.near?.name!==agency&&game.near?.name!==name)return false;
    openHunt();return true
  },
  paint(task,press){
    const h=act();
    if(!h.scene||game.jobs.run||game.story.here()||game.time-h.end>10)return;
    task.innerHTML='<small>STUDENT RADIO  /  FICTION  ·  '+seconds(h)+' s</small><br>'+
      (seconds(h)?target(h):'Time’s up')+'<br><b>B</b> House hunt';
    if(recognised(h))press.innerHTML='<b>F</b> &nbsp; House hunt';
    else if(h.scene===3&&game.nearDoor?.room.name===name)press.innerHTML='<b>E</b> &nbsp; Return to the hall board'
  }
};

const spots=[
  {x:2.71,z:1.76,title:'Six notes and a drawing pin',
   get text(){
     const s=game.stage,shifts=game.choices.rent;
     return ['JO • Rent £105 each a week. Bills on top. Can whoever keeps paying exactly £104.99 please explain.',
       'DEV • The penny is a test to see if you check.',
       'IMMY • My week for the grey wheelie. Red box next week. Jo, yours.',
       'JO • Anyone seen the green tape?',
       s>=4?(shifts?'DEV • Ruth rang about that shift. Borrow my shoes.':'DEV • One of the people for the room wants to know if we’ve got somewhere dry for a bike.'):'DEV • Green tape’s on the headphones.',
       s>=9?(shifts?'IMMY • I’ve set my alarm too. Give the door two knocks when you get in.':'IMMY • We’re going to need another chair. For the cello.'):'IMMY • Leave the kitchen blind up. I like the light in there first thing.'
     ].join('</p><p>')
   },
   get actions(){return [[huntPrompt(),openHunt],['Leave the notes']] }},
  {x:-.8,z:.59,title:'Ring binder',
   get text(){
     const h=kitchen();
     const list=recipes.map((r,i)=>h.recipes&(1<<i)?r.options[r.choice]:'____').join('   /   ');
     return 'The letters on the spine say ECONOMICS. You open it to a plastic wallet full of recipes. '+progress(h)+'.</p><p>'+list+
       '</p><p>'+(h.recipes===7?'Immy’s slipped a sound card inside. A piece for three chairs and a kettle. Just for the house.':
         'Make each person the dish they’ve asked for to fill the binder and hear Immy’s home recording. '+next(h))+
       (game.stage>=5?'</p><p>Underneath, a draft running order for <em>'+(game.choices.title?'Bills Extra':'Last Bus Home')+'</em>.':'')
   },
   get actions(){return kitchen().recipes===7?[['Play the home recording',play],['Close binder']]:[['Close binder']]}},
  {x:-2.16,z:3.49,title:'Sleep on the sofa',
   get text(){return game.jobs.run?'The delivery’s getting cold. Finish it before you put your feet up.':
     'The bit where the cushions meet swallows one more pound coin. When do you want the alarm?'},
   get actions(){return game.jobs.run?[['Get up']]:[
     ...[[8,'Morning'],[18,'Dusk'],[23,'Late bus']].map(([hour,tag])=>[tag+'   /   '+String(hour).padStart(2,'0')+'∶00',()=>{
       if(game.jobs.run)return;
       game.hour=hour;game.audio?.pulse(670,670,.14,.1,'sine');game.save?.();game.say('Lower Avenue  ·  '+tag)
     }]),['Stay awake']]}},
  {x:2.43,z:6.65,title:'Fridge • cook for three',
   get text(){
     const h=kitchen();
     return 'On the green strip of tape. '+note(h)+'</p><p>'+(h.food?next(h):'Choose something to take to the hob opposite.')+
       (h.plates&&h.last?'</p><p>There’s a tub on your shelf. Washed, dried and put back.':'')
   },
   get actions(){
     const h=kitchen();
     const print=game.darkroom?.latestStrip?.();
     const picture=print?[['Look at the photo strip',()=>game.darkroom.album(print)]]:[];
     if(h.food)return [[h.ready?'Leave it on the hob':'Put the ingredients back',h.ready?undefined:()=>set({food:0},'Back on the shelf','room')],...picture];
     return [...recipes.map((r,i)=>[r.food,()=>set({food:i+1},'Now take the '+r.food.toLowerCase()+' to the hob','room')]),
       ...picture,['Close the fridge']]
   }},
  {x:-2.39,z:7.66,title:'Hob',
   get text(){const h=kitchen();return h.food&&!h.ready?recipes[h.food-1].food+' for three. '+note(h):next(h)},
   get actions(){
     const h=kitchen();
     return h.food&&!h.ready?[...recipes[h.food-1].options.map((s,i)=>[s,()=>set({side:i,ready:true},'Ready  ·  Serve at the table','mug')]),['Wait']]:
       [['Make a brew',()=>{game.audio?.pulse(1902,3377,1.74,.17,'noise');set({teas:(h.teas||0)+1},'Three in the pot. Milk in last.','mug')}],['Leave']]
   }},
  {x:.142,z:9.204,title:'Kitchen table',
   get text(){
     const h=kitchen();
     const line=h.ready?'There’s enough '+recipes[h.food-1].dish[h.side]+' for three. Eat together or put a portion by for whoever gets in last?':
       game.stage>=7?(game.choices.copy?'Dev turns the recorder over. “Batteries are out. Good.”':'Dev puts his mug down very carefully. “Want another take?”'):
       'The veneer’s coming off where Dev picks at it with his thumbnail.';
     return line+'</p><p>'+progress(h)+'   ·   '+h.plates+' meals, '+h.saved+' saved portions.'+(h.ready?'':' '+next(h))
   },
   get actions(){return kitchen().ready?[['Pass the pan round',()=>serve(false)],['Keep a portion back',()=>serve(true)],['Wait']]:[['Get up']]}}
];

function mug(x,y,z,col,yaw=0){
  T(x,y,z,yaw);A(0,.002,0,.17,.19);C(0,.052,0,.104,.103,.104,col);
  C(0,.105,0,.089,.005,.089,0x945732);
  for(const q of [.024,.087])B(.067,q,0,.04,.014,.015,col);
  C(.085,.056,0,.014,.068,.014,col);P()
}
function books(x,y,z,n){
  for(let i=0;i<n;i++){
    const h=.264+(i%4)*.023,xx=x+i*.071;
    B(xx,y+h/2,z,.068,h,.251,[teal,red,ink,gold,teal][i%5]);
    B(xx,y+h*.67,z+.127,.055,.112,.006,paper);
    C(xx,y+.06,z+.131,.021,.006,.021,dark,'metal',0,pi/2)
  }
}
function pendant(x,z,col){
  C(x,2.94,z,.021,.63,.021,dark);
  G.cone(x,2.68,z,.52,.29,.52,col,'metal');C(x,2.532,z,.48,.016,.48,0xffe4a1,'lit');
  E(x,2.526,z,.126,.144,.126,paper,'lit')
}
function sash(x,z,yaw,w){
  T(x,0,z,yaw);
  for(const dx of [-w*.5,0,w*.5])B(dx,1.89,0,.068,1.68,.16,paper,'wood');
  for(const y of [1.08,1.84,1.91,2.71])B(0,y,0,w+.1,.06,.17,paper,'wood');
  B(0,1.07,-.08,w+.22,.069,.34,cream,'wood');
  for(const x of [-w*.25,w*.25])for(const y of [1.47,2.30]){
    B(x,y,0,.029,.744,.04,cream);B(x,y,0,w*.49,.029,.04,cream)
  }
  for(let i=0;i<14;i++)B(0,2.8-i*.018,-.16,w+.08,.018,.054,i%2?oak:dark,'wood');
  C(w*.48,2.16,-.15,.011,.87,.011,paper);
  E(w*.48,1.74,-.15,.035,.066,.035,oak);
  P()
}
function frame(x,y,z,yaw,w,h,col,art=0){
  T(x,y,z,yaw);B(0,0,0,w,h,.045,dark,'wood');B(0,0,-.025,w*.925,h*.931,.01,paper);
  B(0,0,-.034,w*.76,h*.76,.01,col);C(-w*.185,h*.18,-.044,w*.22,.013,w*.22,gold,'plain',0,pi/2);
  if(art===1){
    // The Viaduct. Framed blocks leave the sky showing through each span.
    B(0,-h*.049,-.043,w*.76,.064,.01,dark);
    for(const dx of [-.319,0,.319])B(dx*w,-h*.213,-.044,w*.081,h*.341,.01,cream)
  }else if(art===2){
    // Two hills cut from coloured paper.
    B(-w*.074,-h*.169,-.046,w*.48,h*.18,.011,0x778447,'plain',0,0,.23);
    B(w*.068,-h*.22,-.053,w*.512,h*.167,.011,0x497560,'plain',0,0,-.19)
  }else if(art===3){
    for(let i=0;i<13;i++)B(w*(i-6)*.05,-.025,-.045,w*.033,(.051+Math.sin(i*.85)**2*.381)*h,.01,paper)
  }else for(let i=0;i<7;i++){
    const height=h*(.12+Math.abs(Math.sin(i*1.54))*.15);
    B((i-3)*w*.105,-h*.38+height/2,-.046,w*.102,height,.012,i%2?dark:red,'brick')
  }
  P()
}
function plant(x,y,z,size){
  const s=size;
  A(x,y+.001,z,s*1.4,s*1.38);C(x,y+s*.34,z,s*.67,s*.68,s*.67,0xac5437);C(x,y+s*.66,z,s*.74,s*.144,s*.74,0xc56842);C(x,y+s*.732,z,s*.658,.01,s*.658,dark);
  for(let i=0;i<10;i++){
    T(x,y+s*.68,z,i*2.39);E(0,s*(.43+.14*Math.cos(i*3)),s*.206,s*.218,s*1.31,s*.132,i%2?green:0x345843,'leaf',0,.27+.61*Math.sin(i));P()
  }
}
function living(){
  // Front bay, three folds of each curtain caught on the lining.
  T(-.78,0,.05,pi);sash(0,0,0,2.11);
  B(0,1.86,.041,2.26,1.78,.036,0x849291,'glass');
  for(const s of [-1,1])for(let i=0;i<8;i++){
    const x=s*(1.03+i*.046);
    C(x,1.59,-.205,.089,2.58,.131,i%2?0x995337:0xb56748,'cloth');
    for(const y of [.48,.551,2.54])C(x,y,-.205,.092,.035,.134,0xe5b862,'cloth')
  }P();
  // Student radio editing desk, with the recorder's green tape.
  const dx=-.78;A(dx,.127,.57,2.63,1.23);
  B(dx,.884,.59,2.08,.078,.67,oak,'wood');B(dx- .71,.52,.61,.47,.74,.57,oak,'wood');
  for(let i=0;i<3;i++){
    B(dx-.71,.31+i*.23,.918,.45,.208,.051,0xab7548,'wood');B(dx-.71,.31+i*.23,.95,.147,.03,.047,dark)
  }
  for(const dz of [.34,.86])B(dx+.91,.5,dz,.068,.753,.068,dark);
  books(dx-.84,.923,.595,5);mug(dx+.716,.923,.75,red,.57);
  T(dx+.03,.923,.61,.16);B(0,.013,.107,.443,.024,.27,steel,'metal');B(0,.027,.077,.411,.007,.148,ink);
  B(0,.158,-.03,.444,.291,.022,ink,'plain',0,-.145);
  B(0,.155,-.013,.416,.251,.013,0x243248,'display',0,-.145);
  for(let i=0;i<39;i++)B((i-19)*.01,.15,.006,.008,.007+Math.sin(i*97)**4*.121,.006,0x49c2ac,'lit');
  P();B(dx+.443,.96,.64,.127,.072,.214,ink);B(dx+.443,.969,.612,.13,.072,.038,0x4eac58);
  for(const x of [-.03,.03])E(dx+.443+x,.96,.772,.056,.061,.086,steel,'metal');
  // Worn corduroy settee, one tartan throw, a low table.
  A(-2.18,.128,3.43,1.41,3.21);B(-2.19,.357,3.4,1.04,.419,2.43,teal,'cloth');
  for(let i=0;i<3;i++){
    const z=2.705+.695*i;
    B(-2.518,.856,z,.34,.77,.681,0x336c67,'cloth',0,0,.13);
    B(-2.055,.596,z,.778,.193,.685,0x426f6a,'cloth');
    B(-1.661,.607,z,.018,.02,.641,0x8eaaaa,'cloth')
  }
  for(const s of [-1,1]){
    B(-2.19,.668,3.405+s*1.14,1.047,.504,.22,teal,'cloth');
    B(-2.138,.905,3.4+s*.817,.226,.487,.471,s===1?gold:red,'cloth',-.25*s,.3*s,.18)
  }
  B(-2.019,.709,3.69,.783,.03,.59,0x93382e,'cloth');B(-1.627,.509,3.69,.033,.425,.59,0x93382e,'cloth');
  for(let j=0;j<5;j++){
    B(-2.022,.726,3.44+j*.126,.79,.013,.024,cream,'cloth');
    B(-1.608,.509,3.44+j*.126,.008,.425,.024,cream,'cloth')
  }
  frame(-2.746,1.996,3.36,pi/2,1.34,.913,0x526c75);
  for(let i=0;i<4;i++)B(-.488,.126+i*.004,3.432,2.58-i*.147,.01,3.37-i*.147,[dark,red,cream,0x944033][i],'cloth');
  for(let j=-3;j<=3;j++)for(let i=-2;i<=2;i++){
    B(-.488+i*.382,.147,3.432+j*.377,.183,.006,.183,(i+j)%2?0xc18353:teal,'cloth',pi/4);
    B(-.488+i*.382,.152,3.432+j*.377,.085,.006,.085,cream,'cloth',pi/4)
  }
  A(-.685,.157,3.318,.97,1.639);
  for(const x of [-.875,-.495])for(const z of [2.86,3.817])B(x,.325,z,.053,.399,.053,dark,'wood');
  B(-.685,.54,3.334,.57,.052,1.152,oak,'wood');
  for(let i=0;i<4;i++)B(-.676,.583+i*.039,3.618,.269,.035,.38,[ink,cream,red,paper][i],'plain',.278-i*.133);
  mug(-.653,.566,3.05,0xffdf8a,.83);
  // Carpeted stair return above a knee wall. Upstairs is closed off.
  for(let i=0;i<12;i++){
    const h=.234*(i+1),z=2.896+i*.234;
    B(2.193,.12+h*.5,z,1.144,h,.236,0x79605a,'cloth');
    B(2.193,.12+h,z-.103,1.146,.036,.043,dark,'wood');
    C(1.633,.519+h,z,.041,.834,.041,cream,'wood')
  }
  B(1.634,2.465,4.181,.09,.084,3.896,oak,'wood',0,-pi/4);
  B(1.63,.696,2.802,.131,1.19,.131,paper,'wood');E(1.63,1.283,2.802,.165,.17,.165,oak,'wood');
  // Kitchen arch, dado rail and noticeboard.
  for(const s of [-1,1]){
    B(s*1.789,1.571,5.657,2.01,3.17,.145,cream);
    B(s*.784,1.318,5.657,.108,2.399,.257,paper,'wood')
  }
  B(0,2.811,5.657,1.58,.678,.161,cream);B(0,2.49,5.657,1.699,.123,.265,paper,'wood');
  T(2.746,1.697,1.76,-pi/2);B(0,0,0,1.386,.901,.05,dark);B(0,0,-.021,1.331,.862,.031,0xa16c43,'wood');
  for(let i=0;i<6;i++){
    const col=[paper,0xc2d296,0xf7cf69][i%3];
    T((i%3-1)*.399,i<3?.205:-.177,-.046,0,0,.091*Math.cos(2*i));
    B(0,0,0,.346,.299,.015,col);L(0,.01,-.011,.289,.088,['£105','DEV','BINS','JO','MILK','IMMY'][i],col,dark);
    E(.003,.132,-.018,.032,.031,.031,red);P()
  }P();
  B(2.706,.728,1.738,.141,.694,1.279,cream,'metal');
  for(let i=0;i<21;i++)B(2.621,.729,1.144+i*.059,.04,.639,.035,paper,'metal');
  B(door,1.312,.077,1.21,2.385,.156,0x255459,'wood');
  for(const s of [-1,1])for(const y of [.773,1.86])B(door+s*.258,y,.16,.42,.881,.045,y>1?'#93b0b0':teal,y>1?'glass':'wood');
  B(door,1.204,.185,.358,.097,.037,gold,'metal');E(door-.45,1.122,.22,.09,.09,.115,gold,'metal');
  L(door,2.665,.15,.6,.172,'EXIT',0x246c49,paper,pi);
  B(door,.13,.683,1.168,.014,.662,0x956438,'cloth');
  plant(-2.284,.12,1.178,.58);plant(-2.325,.12,5.152,.453);
  pendant(-.32,3.113,red)
}
function counter(x,z,n,yaw){
  T(x,0,z,yaw);const w=.63*n;
  B(0,.554,0,w,.835,.616,dark,'wood');
  B(0,1.016,-.019,w+.027,.067,.682,0x46413a,'stone');
  for(let i=0;i<n;i++){
    const u=(i-(n-1)/2)*.63;
    B(u,.552,-.31,.616,.767,.046,0xc69a68,'wood');B(u,.538,-.336,.529,.604,.032,0xa87646,'wood');
    B(u,.854,-.367,.174,.026,.063,steel,'metal')
  }
  P()
}
function chair(x,z,yaw){
  T(x,0,z,yaw);A(0,.129,0,.755,.752);
  B(0,.566,0,.486,.074,.451,oak,'wood');
  for(const s of [-1,1]){
    B(s*.198,.352,-.181,.053,.465,.057,oak,'wood');
    B(s*.198,.612,.177,.053,.986,.057,oak,'wood')
  }
  for(const y of [.779,.91,1.042])B(0,y,.177,.39,.071,.046,oak,'wood');
  P()
}
function yard(){
  // The only opening is behind the sink. The yard sits in the indoor scene.
  B(0,1,16.57,11,2,.28,0x834b3d,'brick');B(0,2.08,16.57,11,.157,.334,0x978778,'stone');
  B(0,.05,14.5,11,.1,6,0x8b7d76,'paving');
  for(const s of [-1,1])B(s*3,.939,14.28,.174,1.876,5.69,0x693f39,'brick');
  for(const x of [-4,0,4]){
    B(x,3.196,20.486,4,6.392,3,0x92563e,'brick');G.roof(x,7.151,20.486,4.09,1.541,3.26,dark,'slate');
    B(x+1.59,7.09,20.379,.596,2.218,.68,0x744835,'brick');
    for(const u of [-1,1])for(const y of [1.62,4.684]){
      B(x+u,y,18.935,1.29,1.892,.156,cream);B(x+u,y,18.844,1.156,1.762,.074,0x566976,'glass');
      B(x+u,y,18.786,.042,1.76,.058,paper);B(x+u,y,18.786,1.189,.048,.058,paper)
    }
  }
  for(const x of [-2.18,2.376]){
    C(x,2.51,15.39,.238,5.14,.226,oak,'bark');
    for(let i=0;i<11;i++)E(x+Math.sin(i*2)*.95,3.9+.25*i,15.39+Math.cos(i)*.84,1.76,1.59,1.632,i%2?0xd3882e:0xb74e22,'leaf')
  }
  B(0,2.549,14.649,6,.013,.013,ink);
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.863,col=[paper,red,teal,ink][i];
    B(x,2.167,14.641,.62,.782,.032,col,'cloth');B(x,1.883,14.614,.62,.034,.028,i?cream:gold,'cloth');
    for(const s of [-1,1])B(x+s*.248,2.548,14.621,.045,.146,.051,oak,'wood',0,0,s*.21)
  }
  B(-1.295,.553,13.54,.573,1.052,.559,0x4c5051);
  B(-1.295,1.1,13.54,.639,.09,.628,0x383a3a);
  B(-.497,.25,13.538,.601,.4,.549,red)
}
function cookery(){
  // Checkerboard lino and a strip of narrowly grouted square tiles.
  for(let i=0;i<12;i++)for(let j=0;j<13;j++)B((i-5.5)*.472,.116,5.862+.456*j,.47,.014,.453,(i+j)%2?0xdbceb6:0x766b59);
  for(const s of [-1,1])B(s*2.769,.844,8.719,.079,1.498,6.003,0x698883,'wood');
  for(let i=0;i<19;i++)for(let j=0;j<5;j++)B(-2.721,1.143+j*.16,7.164+i*.162,.047,.154,.156,(i+j*3)%17?cream:teal);
  B(0,.514,11.8,5.78,1.077,.177,cream);B(0,2.948,11.8,5.78,.51,.177,cream);
  for(const s of [-1,1])B(s*2.165,1.883,11.8,1.414,1.7,.177,cream);
  sash(0,11.8,0,2.96);yard();
  counter(0,11.362,8,0);counter(-2.39,9.428,4,pi/2);
  B(0,1.052,11.354,1.386,.022,.536,steel,'metal');B(-.286,1.066,11.34,.721,.016,.434,ink,'metal');
  for(let i=0;i<10;i++)B(.142+i*.051,1.068,11.354,.014,.02,.412,paper,'metal');
  C(-.28,1.23,11.577,.046,.395,.046,steel,'metal');
  B(-.28,1.424,11.475,.046,.039,.249,steel,'metal');C(-.28,1.397,11.363,.051,.073,.051,steel,'metal');
  plant(1.99,1.052,11.27,.34);plant(-1.045,1.052,11.359,.258);
  for(let i=0;i<8;i++)C(1.08,1.066+i*.018,11.255,.302,.019,.302,i%2?cream:paper);
  C(1.38,1.177,11.286,.095,.24,.095,teal);C(1.38,1.333,11.286,.043,.095,.043,red);
  
  // Forgotten washing. Socks trapped between the door and the glass.
  T(-2.347,0,8.489,pi/2);
  B(0,.553,-.048,.616,.816,.678,0xd3d5ca,'metal');
  C(0,.504,-.405,.449,.047,.449,steel,'metal',0,pi/2);
  C(0,.504,-.441,.363,.028,.363,0x424456,'darkglass',0,pi/2);
  C(-.216,.88,-.41,.09,.039,.09,dark,'metal',0,pi/2);
  B(.107,.871,-.402,.271,.086,.021,ink);
  E(.077,.402,-.463,.132,.074,.014,0x8e6b5a,'cloth');
  P();
  // Open wire drainer. A tea towel hanging through a drawer pull.
  B(.38,1.111,11.314,.56,.041,.361,steel,'metal');
  for(let i=0;i<5;i++){
    const x=.21+i*.082;
    C(x,1.251,11.301,.277,.019,.277,i?paper:0x638c98,'plain',0,0,pi/2-.093);
    for(const z of [11.166,11.439])C(x-.036,1.162,z,.012,.15,.012,steel,'metal')
  }
  B(1.578,.671,10.928,.308,.49,.033,cream,'cloth');
  for(const y of [.457,.499,.829,.862])B(1.578,y,10.907,.311,.023,.006,red,'cloth');
  // Freestanding cooker, kettle, cooker hood and jars.
  T(-2.39,0,7.688,pi/2);
  B(0,.586,0,.852,.925,.652,paper);B(0,.529,-.343,.767,.596,.063,ink);
  B(0,.524,-.379,.63,.398,.055,dark,'darkglass');
  B(0,.792,-.404,.682,.035,.092,steel,'metal');
  for(let i=0;i<5;i++)C(-.293+i*.147,.936,-.367,.064,.082,.064,dark,'metal',0,pi/2);
  for(const x of [-.186,.19])for(const z of [-.147,.147]){
    C(x,1.06,z,.266,.025,.266,ink,'metal');C(x,1.079,z,.168,.047,.168,dark,'metal')
  }
  B(0,2.018,.022,.961,.161,.621,0x996246,'metal');B(0,2.337,.126,.612,.55,.366,steel,'metal');
  B(0,1.935,0,.645,.02,.085,paper,'lit');
  C(.187,1.184,-.149,.283,.183,.283,red,'metal');C(.187,1.283,-.149,.293,.031,.293,steel,'metal');
  E(.187,1.307,-.149,.076,.054,.076,ink);B(.389,1.217,-.153,.185,.045,.041,ink);
  for(const x of [-1.132,1.053,1.838]){
    B(x,2.291,.104,.759,.781,.423,oak,'wood');
    for(const s of [-1,1]){
      B(x+s*.187,2.291,-.107,.358,.738,.046,0xbd8b57,'wood');C(x+s*.041,2.067,-.147,.028,.164,.028,steel,'metal')
    }
  }
  P();
  counter(-2.39,6.547,2,pi/2);
  for(let i=0;i<6;i++){
    C(-2.516,1.146,8.525+i*.169,.133,.192,.133,[paper,gold,teal][i%3]);
    C(-2.516,1.259,8.525+i*.169,.145,.047,.145,dark)
  }
  T(-2.362,1.049,9.983,pi/2);
  E(0,.152,0,.245,.36,.245,paper);C(0,.052,0,.212,.101,.212,dark,'metal');
  C(0,.301,0,.162,.074,.162,ink);
  G.cone(-.118,.228,0,.121,.194,.121,cream,'metal',0,0,.549);
  B(.158,.174,0,.035,.157,.059,ink);B(.12,.273,0,.102,.052,.059,ink);
  P();
  // Fridge. One torn strip of tape across the handle.
  T(2.356,0,6.709,-pi/2);
  B(0,1.133,0,.756,1.966,.651,0xb7b0a7,'metal');
  for(const y of [.469,1.49])B(0,y,-.35,.752,y<1?.67:1.31,.104,paper);
  B(-.278,1.286,-.426,.054,.63,.074,steel,'metal');
  B(-.278,1.181,-.429,.063,.109,.081,green);
  for(let i=0;i<3;i++){
    const y=1.874-.311*i,x=i%2?.19:-.037,c=[0xfadd86,paper,green][i];
    B(x,y,-.411,.282,.245,.016,c);E(x,y+.083,-.434,.064,.058,.026,red);
    L(x,y-.018,-.424,.234,.08,['£105','U1','JO'][i],c,ink)
  }P();
  // A Formica table with three matching chairs and a borrowed fourth saucer.
  const tx=.436,tz=9.284;
  chair(tx-.225,tz-.765,pi+.118);chair(tx+.28,tz+.777,-.18);chair(tx+1.128,tz,-pi/2+.069);
  A(tx,.127,tz,2.265,1.513);
  for(const x of [-.672,.672])for(const z of [-.39,.39])C(tx+x,.506,tz+z,.059,.764,.059,steel,'metal');
  B(tx,.873,tz,1.586,.08,.993,dark);B(tx,.91,tz,1.597,.024,.999,0xd8b478);
  for(const [x,z] of [[tx-.226,tz-.305],[tx+.283,tz+.306],[tx+.59,tz]]){
    C(x,.934,z,.295,.02,.295,teal);C(x,.948,z,.271,.022,.271,paper);
    B(x-.188,.934,z,.029,.018,.213,steel,'metal')
  }
  mug(tx-.559,.922,tz+.246,gold);mug(tx+.146,.922,tz-.316,red,-1);
  C(tx-.43,.961,tz-.029,.312,.067,.319,0x517c89);
  for(let i=0;i<5;i++)E(tx-.434+.083*Math.sin(i*2),1.011+(i===4?.072:0),tz-.026+.075*Math.cos(i*2),.108,.108,.108,i%2?red:gold);
  frame(2.738,2,9.603,-pi/2,.938,.735,teal);
  pendant(.433,9.249,0x27635c)
}
// Left of the toaster. The same worn board comes out for all three meals.
function choppingBoard(food){
  T(-2.316,1.05,6.557,pi/2-.069);
  A(0,.001,0,.421,.299);
  B(0,.01,0,.354,.019,.233,0xbd8d57,'wood');
  for(const s of [-1,1])B(0,.011,s*.106,.354,.019,.009,0x89542c,'wood');
  A(-.06,.02,0,.209,.219);A(.084,.02,-.017,.168,.181);
  if(food===1){
    // Separate the heel and slices, so the crust leaves a stripe at each cut.
    function slice(x,y,z,yaw,flat){
      T(x,y,z,yaw,flat?pi/2:0);
      const crust=0xb36326;
      B(0,.052,0,.12,.104,.016,crust);
      C(0,.104,0,.134,.016,.063,0xcd772f,'plain',0,pi/2);
      B(0,.054,-.009,.11,.098,.003,0xffeabe);
      C(0,.103,-.0091,.121,.0036,.054,0xffeabe,'plain',0,pi/2);
      for(let i=0;i<5;i++)C(.042*Math.sin(i*3.8),.023+i*.021,-.011,.007,.001,.005,0xdab17d,'plain',0,pi/2);
      P()
    }
    T(-.079,.02,-.009,-.155);
    for(let i=0;i<6;i++){
      B(0,.052,.076-.018*i,.12,.104,.017,0xb36326);
      C(0,.104,.076-.018*i,.134,.017,.063,0xcd772f,'plain',0,pi/2)
    }
    slice(0,0,-.032,0,false);P();
    slice(.08,.028,-.083,.04,true);
    slice(.056,.047,-.062,-.254,true);
    for(let i=0;i<6;i++)B(-.086+.046*Math.cos(i*2),.022,-.074+.018*Math.sin(i),.006,.004,.005,i%2?paper:cream,'plain',i)
  }else if(food===2){
    // Dry red lentils in a jam jar. The lid doubles as a measure.
    T(-.062,.02,.006,.14);
    C(0,.079,0,.128,.157,.128,0xd36c23);
    E(0,.15,0,.128,.068,.128,0xe9873d);
    for(const y of [.006,.17,.181])C(0,y,0,y<.02?.136:.107,.009,y<.02?.136:.107,0xc8d3ce,'metal');
    C(0,.182,0,.094,.008,.094,0x8c4525);
    for(let i=0;i<9;i++)C(.033*Math.cos(2.4*i),.186,.018*Math.sin(2.4*i),.011,.003,.012,i%2?0xb74d19:0xc67634);
    C(0,.08,0,.132,.055,.132,paper);
    L(0,.08,-.067,.089,.033,'LENTILS',paper,red);P();
    C(.086,.032,.023,.115,.024,.115,red,'metal');
    C(.086,.046,.023,.106,.005,.106,0xe87924);
    for(let i=0;i<23;i++){
      const a=2.399*i,d=.01*Math.sqrt(i);
      C(.086+d*Math.cos(a),.049,.023+d*Math.sin(a),.011,.003,.01,i%2?0xb94d19:0xfdb253)
    }
    for(let i=0;i<4;i++)C(.036+i*.024,.022,-.064-.012*Math.sin(2*i),.011,.004,.009,0xe85a1b)
  }else{
    // A chipped enamel bowl and half a potato, cut side up.
    T(-.054,.02,0);
    C(0,.018,0,.137,.034,.137,teal);
    E(0,.059,0,.19,.105,.19,teal);
    C(0,.081,0,.187,.017,.187,paper);
    C(0,.09,0,.176,.012,.176,dark);
    E(-.025,.079,-.088,.014,.009,.006,dark);
    for(let i=0;i<5;i++){
      const d=i===4?0:.05;
      T(d*Math.cos(i*1.57),i===4?.151:.113,d*Math.sin(i*1.57),1.66*i+.83);
      E(0,0,0,.096,.066,.067,i%2?0xdeae69:0xbe8948,'plain',0,.1,.17);
      E(.026,.014,.004,.049,.045,.051,i%2?0xdeae69:0xbe8948);
      B(-.013,.013,-.027,.007,.004,.003,0x734c32,'plain',0,.3,.5);
      for(const s of [-1,1])B(.022*s,.027+s*.004,-.011,.005,.004,.004,0x734c32,'plain',s,0,.26);
      P()
    }
    P();
    T(.099,.02,-.031,.43);
    E(0,.025,0,.113,.05,.086,0xac743c);
    C(0,.043,0,.105,.013,.079,0xb9844c);
    C(0,.05,0,.097,.004,.073,0xffe5ac);P()
  }
  P()
}
function animate(t){
  const s=window.game;
  if(!s)return;
  s.contact?.fridge();
  const h=s.jobs.house||{},supper=h.takeaway===1||s.portrait?.atHome
  if(supper||h.food||s.hour>=7&&s.hour<23)
    cast.person({x:2.187,z:8.177,y:.12,seed:31,role:'Dev',yaw:-1.953,speed:0,phase:t,rest:1,social:true},0)
  if(supper||h.food||s.hour>=12&&s.hour<23)
    cast.person({x:1.742,z:10.526,y:.12,seed:24,role:'Immy',prop:'home',yaw:-.98,speed:0,phase:t+.43,rest:1,social:true},0)
  if(h.food){
    const col=[cream,0xe47e2a,0xefd488][h.food-1];
    if(!h.ready)choppingBoard(h.food);
    else{
      C(-2.252,1.191,7.491,.293,.176,.293,steel,'metal');
      C(-2.252,1.284,7.491,.273,.012,.273,col);
      for(let i=0;i<6;i++)E(-2.252+.081*Math.sin(i+t*2),1.321+.158*((t+i/6)%1),7.491+.074*Math.cos(i),.015,.025,.012,paper)
    }
  }
  if(h.saved)B(2.118,2.167,6.817,.197,.099,.316,0x899fac);
  if(h.teas)mug(-2.285,1.05,9.624,teal);
  if(s.jobs.letting?.result){
    const win=['shift','dusk'].includes(s.jobs.letting.result);
    for(let i=0;i<(win?4:1);i++){
      C(1.278+i*.162,1.238,5.511,.061,.021,.062,gold,'metal',0,pi/2);
      B(1.278+i*.162,1.166,5.511,.019,.129,.02,gold,'metal');
      B(1.254+i*.162,1.115,5.511,.059,.041,.02,gold,'metal')
    }
  }
  if(s.stage>=6){
    C(1.105,1.023,9.596,.103,.201,.103,steel,'metal');C(1.105,1.129,9.596,.119,.039,.119,dark)
  }
  if(s.stage>=9&&s.choices.rent){
    for(const x of [.528,.714]){
      E(x,.188,.437,.167,.149,.326,dark);B(x,.221,.371,.131,.116,.127,ink)
    }
  }
}
// Address from Warwick SU's March 2018 list. The listings and colour scheme
// are drawn for the radio play. The same pin also opens an invented studio set.
const office={name:agency,type:'shop',x:23.5,z:304,h:9.96,d:11,w:9,yaw:-pi/2,seed:573344};
atlas.buildings.push(office);
// Indoors is the students' invented radio set. The exterior F interaction
// stays on the pavement for people taking the timed route.
const propNames=['Desk bell','Photocopier','Key board'];
const collected=()=>game.jobs.foley||[];
function effect(i,delay=0){
  const a=game.audio;if(!a)return;
  const pulse=(f,to,len,v,wave,t)=>a.pulse(f,to,len,v,wave,t+delay);
  if(!i){
    pulse(2700,143,.035,.19,'noise',0);
    pulse(1721,1719,.74,.09,'sine',.014);pulse(2544,2542,.37,.019,'sine',.013)
  }else if(i===1){
    pulse(78,157,.39,.08,'triangle',0);pulse(347,651,.431,.18,'noise',.08);
    pulse(613,182,.418,.188,'noise',.532);pulse(1771,318,.192,.199,'noise',.862)
  }else for(let j=0;j<7;j++){
    const f=[4834,3381,2146][j%3];
    pulse(f,f-31,.088,.031,'sine',j*.065);
    pulse(2710,1200,.07,.121,'noise',j*.065)
  }
}
function take(i){
  const cue=game.jobs.foley??=[];
  if(!cue.includes(i))cue.push(i);
  game.say(cue.length===3?'Take complete  ·  Play the cues at the desk':propNames[i]+'  ·  '+cue.length+' / 3',3);
  game.save?.();effect(i)
}
function mix(){
  collected().forEach((i,j)=>effect(i,1.18*j));
  game.say('21 Clemens Street  ·  '+collected().map(i=>propNames[i]).join('  /  '),4)
}
function prop(i){
  return {x:[0,3.718,-4.148][i],z:[3.458,3.594,4.21][i],title:propNames[i],
    get text(){
      const cues=collected();
      const line=['“Do the bell after the bad news,” says Immy. “It sounds so pleased with itself.”',
        'One copy of the script goes face down on the glass. The machine makes a noise like a bus pulling away. Then it gives you twelve copies of your hand.',
        '“The jangly bit’s easy. It’s getting the keys off the board quietly between takes.”'][i];
      return line+'</p><p>Student radio • fictional set. Capture the bell, copier and keys for a three-part sound effect. '+cues.length+' / 3 in the bag.'
    },
    get actions(){
      const a=[[(collected().includes(i)?'Listen again':'Record sound'),()=>take(i)]];
      if(!i){
        a.unshift([huntPrompt(),openHunt]);
        if(collected().length===3)a.push(['Play the three cues',mix],['Start a fresh take',()=>{game.jobs.foley=[];game.save?.()}])
      }
      return [...a,['Step away']]
    }}
}
function keyRack(){
  T(-4.196,1.77,4.21,pi/2);
  B(0,0,0,2.084,1.658,.135,dark,'wood');B(0,0,-.079,1.966,1.533,.074,0x886040,'wood');
  L(0,.626,-.134,1.496,.183,'KEY RETURN',0x282e43,paper);
  for(let i=0;i<8;i++)for(let j=0;j<4;j++){
    const x=(i-3.5)*.224,y=.393-j*.298;
    B(x,y+.067,-.119,.129,.044,.015,paper);
    C(x,y,-.168,.028,.104,.028,steel,'metal',0,pi/2);
    if((i+2*j)%5===2)continue;
    C(x,y-.014,-.218,.06,.012,.063,steel,'metal',0,pi/2);
    B(x,y-.09,-.216,.019,.123,.018,gold,'metal');B(x-.018,y-.141,-.217,.048,.024,.023,gold,'metal');
    B(x+.052,y-.087,-.211,.054,.126,.018,[red,teal,gold][(i+j)%3],'plain',0,0,.34)
  }
  P()
}
function photocopier(){
  T(3.662,0,3.57,-pi/2);
  A(0,.128,0,1.329,1.243);
  B(0,.66,0,.876,1.021,.74,0xd6d4c5);
  for(let j=0;j<3;j++){
    B(0,.31+j*.199,-.369,.828,.172,.041,0xb8b9b0);
    B(0,.337+j*.199,-.394,.243,.057,.046,ink)
  }
  B(0,.961,-.084,.772,.245,.601,dark);B(.051,.875,-.22,.467,.057,.43,paper,'plain',-.088);
  B(0,1.177,-.029,.915,.146,.798,paper);B(0,1.264,.141,.821,.118,.393,0xb1b4ac);
  B(.193,1.26,-.425,.38,.094,.265,ink,'plain',0,.32);
  B(.124,1.303,-.436,.179,.022,.179,0x559597,'lit',0,.32);
  for(let i=0;i<3;i++)C(.299,1.288+.021*i,-.495+.067*i,.049,.025,.047,[red,cream,green][i],'plain',0,.32);
  B(-.577,1.039,0,.35,.028,.448,ink,'plain',0,0,-.161);B(-.601,1.071,0,.26,.042,.377,paper,'plain',0,0,-.161);
  P()
}
function mapBoard(){
  T(4.217,1.782,6.167,-pi/2);
  B(0,0,0,2.682,1.942,.082,dark,'wood');B(0,0,-.049,2.593,1.868,.041,cream);
  // Plot actual simulation road segments onto the framed plan of South Leam.
  const xy=([x,z])=>[(x+15)*.0046,(368-z)*.0036];
  for(const road of atlas.roads){
    const rail=road.kind==='rail';
    for(let i=1;i<road.points.length;i++){
      const [x,y]=xy(road.points[i-1]),[u,v]=xy(road.points[i]);
      if(Math.max(Math.abs(x),Math.abs(u))>1.233||Math.max(Math.abs(y),Math.abs(v))>.756)continue;
      B((x+u)/2,(y+v)/2,-.077,Math.hypot(u-x,v-y),rail?.028:.016,.009,rail?dark:0x7e9188,'plain',0,0,Math.atan2(v-y,u-x))
    }
  }
  for(const [title,col] of [[agency,red],[board,gold],[name,teal]]){
    const p=place(title);if(!p)continue;
    const [x,y]=xy([p.x,p.z]);
    E(x,y,-.107,.082,.083,.057,col)
  }
  L(-.601,.817,-.087,1.184,.134,'SOUTH LEAMINGTON',cream,ink);
  P()
}
function officeSet(){
  const blue=0x242e48,wall=0xe2d9c5;
  B(0,.053,5.214,8.861,.134,10.451,0x45505e,'cloth');
  B(0,3.417,5.212,8.864,.113,10.456,paper);
  B(0,1.696,10.434,8.871,3.432,.144,wall);
  B(0,1.696,.031,8.871,3.432,.126,blue);
  B(0,1.392,.156,1.282,2.613,.148,0x61929b,'glass');
  for(const s of [-1,1]){
    B(s*.658,1.394,.229,.091,2.603,.198,paper);
    B(s*4.361,1.699,5.234,.162,3.417,10.521,wall);
    B(s*4.253,.227,5.261,.096,.221,10.483,blue);
    B(s*2.423,1.742,.144,3.182,2.397,.099,0x91a7ac,'glass');
    for(let i=0;i<4;i++){
      const x=s*(1.243+.785*i);
      C(x,1.733,.27,.011,2.43,.01,steel,'metal');
      for(let j=0;j<3;j++){
        B(x,.977+j*.657,.251,.621,.509,.032,cream);
        B(x,.977+j*.657,.276,.573,.433,.029,wall)
      }
    }
    B(s*2.086,3.361,5.208,.035,.019,10.411,steel);
    for(let j=0;j<4;j++){
      B(s*2.083,3.308,1.342+j*2.481,.596,.109,1.312,steel);
      for(const dx of [-.143,.143])B(s*2.083+dx,3.239,1.342+j*2.481,.165,.048,1.164,0xfff2db,'lit')
    }
    plant(s*3.714,.12,1.152,.612)
  }
  B(.499,1.297,.297,.042,.633,.086,steel,'metal');
  L(0,2.912,.14,.681,.216,'EXIT',0x246c49,paper,pi);
  B(0,.128,.963,1.75,.016,1.185,ink,'cloth');
  // Backlit reception wall and return desk.
  B(0,1.691,6.941,4.973,3.419,.184,blue);
  L(0,2.804,6.801,2.816,.427,'Keyhole & Kettle',blue,paper);
  L(0,2.358,6.801,2.512,.312,'Six Weeks Up Front',blue,0xffd569);
  B(0,2.138,6.807,2.865,.018,.02,gold,'lamp');
  for(const s of [-1,1])for(let i=0;i<7;i++)B(s*(1.642+.118*i),1.707,6.805,.065,3.296,.099,oak,'wood');
  A(0,.125,4.641,5.002,1.583);
  B(0,.571,4.641,4.244,.946,.846,blue);
  for(let i=-21;i<=21;i++)B(i*.098,.592,4.197,.074,.864,.056,i%3?oak:0xad744d,'wood');
  B(0,1.055,4.641,4.457,.134,1.051,wall,'stone');
  B(0,.22,4.144,4.163,.024,.034,gold,'lamp');
  B(0,.723,4.126,2.118,.382,.077,blue);
  L(0,.723,4.072,1.876,.251,'STUDENT RADIO   /   SET 01',blue,paper);
  C(.003,1.15,4.368,.243,.059,.243,ink);
  E(.003,1.212,4.368,.204,.155,.204,steel,'metal');C(.003,1.303,4.368,.053,.048,.053,ink);
  for(let i=0;i<5;i++)B(-1.743,1.141+i*.037,4.523,.308,.038,.419,i%2?cream:paper,'plain',i*.059);
  B(1.127,1.149,4.652,.414,.049,.193,ink);B(1.127,1.303,4.652,.081,.297,.079,steel,'metal');
  B(1.127,1.522,4.652,.733,.434,.079,ink,'plain',-.327,-.113);
  B(1.127,1.51,4.716,.661,.372,.027,0x63b4ad,'display',-.327,-.113);
  plant(1.845,1.125,4.419,.296);mug(-1.179,1.122,4.727,gold);
  B(-.651,1.166,4.498,.135,.084,.244,ink);B(-.651,1.189,4.498,.138,.059,.044,green);
  for(const s of [-1,1])C(-.651+s*.031,1.188,4.361,.047,.086,.047,steel,'metal',0,pi/2);
  photocopier();keyRack();mapBoard();
  for(let i=0;i<5;i++){
    T(-3.854,0,5.991+i*.778,pi/2);
    A(0,.129,0,.839,.809);
    for(const s of [-1,1])for(const t of [-1,1])C(s*.217,.365,t*.206,.046,.486,.046,steel,'metal');
    B(0,.556,0,.55,.14,.543,blue,'cloth');B(0,.836,.223,.55,.556,.106,blue,'cloth',0,.106);
    P()
  }
  for(const s of [-1,1]){
    B(s*2.831,1.162,9.972,1.351,2.089,.587,oak,'wood');
    for(let j=0;j<5;j++){
      B(s*2.831,.339+j*.402,9.698,1.293,.349,.124,steel,'metal');
      B(s*2.831,.339+j*.402,9.616,.248,.061,.096,ink);
      B(s*2.434,.379+j*.402,9.614,.221,.105,.039,paper)
    }
  }
  B(0,1.481,10.273,3.428,2.731,.164,0x55736c,'wood');
  L(0,2.407,10.173,1.678,.24,'THE LETTING GAME',0x55736c,paper);
  for(let i=0;i<6;i++){
    T((i%3-1)*.766,i<3?1.81:1.031,10.139,0,0,Math.sin(i)*.103);
    B(0,0,0,.479,.661,.036,paper);E(0,.277,-.022,.049,.049,.049,red);
    for(let j=0;j<6;j++)B(0,.154-.061*j,-.023,j%2?.362:.329,.018,.01,ink);
    P()
  }
  C(0,1.648,7.058,.758,.054,.758,paper,'plain',0,pi/2);
  for(let i=0;i<12;i++)B(.319*Math.sin(i*pi/6),1.648+.319*Math.cos(i*pi/6),7.096,.025,.065,.031,ink,'plain',0,0,-i*pi/6);
}
function officeScene(t){
  const s=window.game;
  if(!s)return;
  cast.person({x:-.671,z:5.778,y:.12,role:'Immy',seed:24,yaw:-.017,phase:t,rest:1,social:true,speed:0},0);
  for(const [a,r] of [[s.hour*pi/6,.112],[s.hour*2*pi,.151]]){
    B(-r*Math.sin(a),1.648+r*Math.cos(a),7.131,.017,r*2,.019,red,'plain',0,0,a)
  }
}
rooms.add({name:agency,x:17,z:304,yaw:-pi/2,w:8.736,d:10.4,door:1.374,sound:'quiet',
  // The address belongs to the street. The two speaking windows are
  // characters in the students' play, as seen on the set inside.
  aliases:['Keyhole and Kettle','Six Weeks Up Front','21 Clemens Street','Letting Game',
    'Tara & Co','Tara and Co','StudentHomes','Student Homes'],
  spots:[0,1,2].map(prop),
  lights:[[0,2.936,3.974,1.23],[-3.194,2.828,3.73,1.09],[3.36,2.781,4.31,1.13],[.184,2.955,8.47,1.27]],
  blocks:[[0,4.637,4.46,1.061],[0,6.94,4.993,.192],[-.671,5.778,.598,.6],
    [3.655,3.57,.976,1.198],[-4.139,4.21,.255,2.101],[-3.843,7.561,.657,3.738],
    ...[-1,1].flatMap(s=>[[s*3.714,1.152,.501,.501],[s*2.831,9.942,1.349,.712]])],
  draw:officeSet,animate:officeScene
});

const base=window.building;
window.building=(b,lod)=>{
  if(b!==office){
    base(b,lod);
    if(lod||b!==lot)return;
    // Pick out Jo's bay with the same curtains and a plant on the sill.
    T(b.x,0,b.z,b.yaw);T(-b.w/5*.136,0,-b.d/2);
    B(0,.752,-.853,2.083,.096,.269,paper,'stone');
    for(const s of [-1,1])for(let i=0;i<4;i++){
      C(s*(.842-i*.043),1.673,-.855,.065,1.63,.059,i%2?0xab5c42:0xb6704c,'cloth')
    }
    plant(.433,.802,-.917,.236);
    P();T(door,0,-b.d/2);C(-.388,1.271,-.225,.089,.086,.077,gold,'metal',0,pi/2);
    B(-.416,1.239,-.28,.156,.028,.034,gold,'metal');
    B(.631,1.461,-.174,.081,.146,.08,ink);E(.631,1.467,-.217,.052,.052,.038,paper);
    P();P();return
  }
  const navy=0x222947,lemon=0xe9c24b,clay=0x97523c;
  T(b.x,0,b.z,b.yaw);B(0,4.97,0,9,9.94,11,clay,'brick');G.roof(0,10.932,0,9.22,2.08,11.24,ink,'slate');
  T(0,0,-5.5);
  // Continue the paving under the small join of the two road segments.
  B(0,.054,-2.495,9.111,.121,4.99,0xaca398,'paving');
  B(0,1.93,-.051,9,3.875,.169,navy);
  if(lod!==2){
    for(const y of [5.331,8.211])for(const x of [-3.229,-1.087,1.087,3.229]){
      B(x,y,-.078,1.294,1.874,.136,0x526573,'sash');
      if(!lod){
        for(const s of [-1,1]){
          B(x+s*.647,y,-.136,.063,1.89,.052,cream);
          B(x,y+s*.953,-.139,1.518,.156,.272,cream,'stone')
        }
        B(x,y,-.156,1.298,.066,.043,paper)
      }
    }
    B(0,9.875,-.093,9.12,.206,.339,cream,'stone');B(0,3.902,-.16,9,.156,.453,paper);
    for(const s of [-1,1]){
      const x=s*2.42;
      B(x,1.685,-.178,3.456,2.432,.135,0x465361,'darkglass');
      L(x,3.451,-.221,3.781,.539,s===1?'Tara & Co':'StudentHomes',navy,s===1?paper:lemon);
      if(!lod){
        for(const u of [-1,1])B(x+u*1.773,1.627,-.23,.137,2.987,.247,paper);
        for(const u of [-1.5,-.5,.5,1.5]){
          const a=x+u*.806;
          B(a,1.67,-.273,.015,2.379,.02,steel,'metal');
          for(const y of [.968,1.635,2.302]){
            B(a,y,-.292,.659,.499,.031,paper,'lamp');
            const col=[clay,0x8f7d5f,cream][Math.round(y)];
            B(a,y+.058,-.316,.535,.275,.026,col,'brick');
            for(const v of [-1,0,1])B(a+v*.152,y+.079,-.333,.093,.128,.019,0x34414b);
            B(a,y-.132,-.335,.453,.025,.024,navy);B(a,y-.183,-.335,.348,.019,.024,navy)
          }
        }
        B(x,2.896,-.273,3.385,.064,.101,lemon,'lamp')
      }
    }
    B(0,1.518,-.197,1.062,2.527,.107,0x56757b,'glass');
    C(.392,1.186,-.294,.051,.586,.051,steel,'metal');
    L(0,2.949,-.288,.493,.249,'21',navy,lemon);
    for(const x of [-4.331,4.331]){
      B(x,8.721,5.491,.612,6.624,.974,clay,'brick');
      for(const z of [5.255,5.72])C(x,12.255,z,.281,.633,.281,0x9d5c39,'brick')
    }
  }
  P();P()
};

rooms.add({name,...front,yaw:lot.yaw,w:5.64,d:11.8,door:1.28,doors:[door],sound:'quiet',
  aliases:['Home','Lower Avenue','Student house','Cooking'],
  zones:[{x:0,z:8.937,r:3.397,name:'Back kitchen',sound:'quiet'}],spots,
  blocks:[[-.78,.569,2.125,.796],[-2.157,3.392,1.117,2.524],[-.685,3.328,.575,1.146],
    [-2.291,1.214,.447,.459],[-2.325,5.152,.383,.383],[2.198,4.173,1.195,2.722],
    [-1.784,5.657,2.086,.214],[1.784,5.657,2.086,.214],[2.655,1.738,.2,1.317],
    [-2.39,8.136,.714,4.678],[0,11.37,5.064,.753],[2.356,6.709,.848,.792],
    [.436,9.284,1.609,1.01],[.211,8.519,.47,.484],[.716,10.061,.484,.461],[1.564,9.284,.494,.45],
    [2.187,8.177,.477,.481],[1.742,10.526,.455,.451]],
  lights:[[-.32,2.437,3.113,1.018],[.433,2.426,9.249,1.163],[-2.19,1.876,7.671,.56],
    [-.771,1.895,.598,.635],[.094,2.126,11.36,.655]],
  draw(){
    B(0,.051,5.91,5.646,.138,11.82,oak,'wood');
    // A cut-out over the last run of stairs, with the landing in shadow.
    B(-.654,3.231,5.91,4.504,.135,12,cream);
    B(2.25,3.231,1.618,1.304,.135,3.416,cream);
    B(2.25,3.231,8.762,1.304,.135,6.296,cream);
    B(2.25,5.395,4.464,1.42,.14,2.762,dark);
    for(const x of [1.572,2.795])B(x,4.179,4.464,.096,2.15,2.762,cream);
    for(const z of [3.29,5.629])B(2.25,4.179,z,1.396,2.15,.094,cream);
    frame(2.189,3.939,5.541,0,.534,.686,0x527258,2);
    frame(1.314,1.792,5.534,0,.601,.864,0x48705e,1);
    frame(-1.657,1.969,5.534,0,.816,1.136,0x71414b);
    frame(-2.399,2.08,5.534,0,.401,.592,0x427074,2);
    frame(-2.399,1.552,5.534,0,.296,.321,0x143549,3);
    for(let i=-13;i<=13;i++)B(i*.207,.12,2.856,.202,.006,5.652,i%3?0x9f6d44:0xb57c49,'wood');
    for(const s of [-1,1]){
      B(s*2.82,1.593,5.91,.14,3.216,11.967,0xe5d9be);
      B(s*2.73,.218,5.883,.081,.191,11.773,paper,'wood');
      B(s*2.731,3.111,5.92,.1,.118,11.801,paper)
    }
    B(0,1.59,-.096,5.768,3.233,.142,cream);
    living();cookery()
  },animate
})
})();
