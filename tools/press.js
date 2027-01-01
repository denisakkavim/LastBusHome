#!/usr/bin/env node
/* Mill Weir Studio · editorial build. Run with node tools/press.js.
   Use --preview to build .work/otis/chronicles/index.html and proof.html.
   Open proof.html for an offline interaction test with a visible verdict.
   The reader itself uses only the generated file and neighbouring images. */
'use strict';
const fs=require('node:fs'), path=require('node:path'), cp=require('node:child_process');
const root=path.resolve(__dirname,'..'), books=path.join(root,'chronicles');
const preview=process.argv.includes('--preview');
if(process.argv.slice(2).some(x=>x!=='--preview'))throw Error('Usage: node tools/press.js [--preview]');
const out=preview?path.join(root,'.work','otis'):root;
function proof(){
  // Keep fragment links in this exact edition. A <base> tag would redirect
  // #chapter to the live book. Use only internal project paths in our mirror.
  const pages=path.join(out,'chronicles');
  fs.mkdirSync(pages,{recursive:true});
  for(const name of ['entries','retrospectives','experiments','contributors','screenshots'].map(n=>'chronicles/'+n).concat(
     fs.readdirSync(root).filter(n=>/\.md$/.test(n)&&n!=='CHRONICLES.md'),['docs','game','tools','Last Bus Home.html','CAMPUS-PLAN.html'])){
    const dst=path.join(out,name);
    if(fs.existsSync(path.join(root,name))&&!fs.existsSync(dst))fs.symlinkSync(path.relative(path.dirname(dst),path.join(root,name)),dst)
  }
}

const read=p=>fs.readFileSync(path.join(root,p),'utf8').trim();
const list=(folder,re)=>fs.readdirSync(path.join(books,folder)).filter(f=>re.test(f))
  .sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(f=>folder+'/'+f);
const git=(...args)=>cp.execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:8*1024*1024,
  env:{...process.env,GIT_ALLOW_PROTOCOL:'',GIT_NO_LAZY_FETCH:'1',GIT_OPTIONAL_LOCKS:'0'}}).trim();
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad=n=>(''+n).padStart(3,'0');
const pretty=s=>s.split('/').pop().replace(/\.[^.]+$/,'').replace(/^\d+[-_]/,'').replace(/[-_]/g,' ').replace(/^\w/,v=>v.toUpperCase());
const pictures=list('screenshots',/\.(png|jpe?g|webp)$/i).map((src,id)=>({id,src,alt:pretty(src)}));
const ideaFiles=list('experiments',/^[^\.]/), firstIn={}, commits=[];
// Keep the numbered contact sheet separate from the studies, diagrams and
// diagnostic images. Both can be enlarged or compared from the manuscripts.
const studies=ideaFiles.filter(src=>/\.(png|jpe?g|webp)$/i.test(src)).map((src,i)=>({
  src,id:pictures.length+i,study:true,alt:pretty(src),key:'study-'+path.parse(src).name
}));
const plates=pictures.concat(studies);
const plateBySrc=new Map(plates.map(p=>[p.src,p]));
let tags=[];
try {
  // A Studio ZIP may be unpacked inside an unrelated checkout. Never use
  // its parent repository to replace the published commit book.
  if(!fs.existsSync(path.join(root,'.git'))||fs.realpathSync(git('rev-parse','--show-toplevel'))!==fs.realpathSync(root))
    throw Error('This directory is missing its own Git checkout.');
  if(git('rev-parse','--is-shallow-repository')!=='false')throw Error('The checkout is shallow.');
  const log=git('log','--reverse','--date=iso','--format=!%H%x09%h%x09%ad%x09%s','--name-status');
  for(const line of log.split('\n')){
    const [op,src,date,title]=line.split('\t');
    if(op.startsWith('!')) commits.push({full:op.slice(1),id:src,date:date.slice(0,19),title});
    else if(op[0]==='A' && src.startsWith('chronicles/')) firstIn[src.slice(11)]=commits.at(-1).id;
  }
  if(!Object.keys(firstIn).some(p=>p.startsWith('entries/')))throw Error('No diary entries were found in the project history.');
  tags=git('tag','--sort=creatordate','--format=%(refname:strip=2)%09%(subject)').split('\n').filter(Boolean)
    .flatMap(line=>{
      const [name,title]=line.split('\t'),full=git('rev-parse','refs/tags/'+name+'^{}');
      const commit=commits.find(c=>c.full===full);
      return commit?[{name,title,id:commit.id,full}]:[]
    });
  // Use the previous edition as the baseline. Short hashes can grow as a
  // repository grows, and either published index may be rebuilt on its own.
  const prior=p=>fs.existsSync(path.join(root,p))?read(p):'';
  const ledger=prior('CHRONICLES.md'), reader=prior('chronicles/index.html');
  const recorded=new Set();
  for(const [,id] of reader.matchAll(/\bid="git-([0-9a-f]+)"/g))recorded.add(id);
  for(const [,id] of ledger.matchAll(/^\| \d+ \| .* \| ([0-9a-f]+) \|$/gm))recorded.add(id);
  for(const id of recorded)if(!commits.some(c=>c.full.startsWith(id)))
    throw Error('The published history includes missing commit '+id+'.');
  for(const [,name,id] of ledger.matchAll(/^- \*\*(.+?)\*\* · .* · ([0-9a-f]+)$/gm))
    if(!tags.some(t=>t.name===name&&t.full.startsWith(id)))throw Error('Published release '+name+' is missing or has changed.');
} catch(err){
  if(!preview){
    console.error('Publication stopped. '+err.message+' Use the full project history and release tags, or run node tools/press.js --preview for a separate copy.');
    process.exit(1)
  }
  console.warn('Preview without project history. '+err.message);
  tags=[];commits.length=0;
  for(const p of Object.keys(firstIn))delete firstIn[p]
}
function link(src){
  if(/^https:\/\//i.test(src))return src;
  if(/^\.\.\/index\.html#[a-z0-9-]+$/i.test(src))return src.slice(src.indexOf('#'));
  if(/^https?:|^data:|^javascript:|^\//i.test(src))return '#';
  return esc(path.posix.normalize('entries/'+src));
}
const bylineDate=/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d (?:GMT|BST|UTC)$/;
const notes=[...list('entries',/\.md$/),...list('retrospectives',/\.md$/)].map(src=>{
  const [h,line,...rest]=read('chronicles/'+src).split(/\r?\n/);
  const [date,who,stage]=line.split(/\s*\|\s*/);
  if(!stage||!bylineDate.test(date))console.warn('Check byline',src,line);
  const [author,role]=(who||'Studio').split(/\s+[·•]\s+/);
  const title=h.replace(/^#+\s*(\d+\s*[·–-]\s*)?/,'');
  const body=(stage?rest:[line,...rest]).join('\n').trim();
  return {date,author,role,stage,title,body,src,commit:firstIn[src],retro:src.startsWith('retro')};
}).sort((a,b)=>Number(bylineDate.test(b.date))-Number(bylineDate.test(a.date))||a.date.localeCompare(b.date));
notes.forEach((n,i)=>{
  n.num=pad(i+1); n.key=(n.retro?'retro-':'')+n.src.split('/')[1].slice(0,-3);
  for(const [,alt,src] of n.body.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)){
    const p=plateBySrc.get(link(src));
    if(p&&!p.note){p.alt=alt;p.note=n}
  }
});
const people=list('contributors',/\.md$/).map(src=>{
  const [h,...rest]=read('chronicles/'+src).split(/\r?\n/);
  const [name,role]=h.replace(/^#+\s*/,'').split(/\s+[·•]\s+/);
  const chapters=notes.filter(n=>n.author.split(' and ').includes(name));
  return {name,role:role||chapters[0]?.role,chapters,body:rest.join('\n').trim(),src}
});
const sign=a=>a.toLowerCase().replace(/\W/g,'-');
// Reserve the space for each lazy plate. A new chapter shouldn't jump away
// from its anchor while the browser decodes pictures earlier in the book.
const dims=new Map();
function dimensions(src){
  if(dims.has(src))return dims.get(src);
  let w,h,fd;
  try {
    fd=fs.openSync(path.join(books,src),'r');
    const data=Buffer.alloc(8192);
    const n=fs.readSync(fd,data);
    if(data.readUInt32BE(0)===0x89504e47){
      w=data.readUInt32BE(16);h=data.readUInt32BE(20);
    } else if(data.readUInt16BE(0)===0xffd8) {
      for(let p=2;p<n-9 && data[p]===255;p+=2+data.readUInt16BE(p+2)){
        if([192,193,194].includes(data[p+1])){h=data.readUInt16BE(p+5);w=data.readUInt16BE(p+7);break}
      }
    }
  } catch(e){console.warn('Unavailable image',src)} finally{if(fd!==undefined)fs.closeSync(fd)}
  const attr=w&&h?' width="'+w+'" height="'+h+'"':'';
  dims.set(src,attr);return attr;
}
function inline(s){
  return esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g,'<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,caption,src)=>src.endsWith(".wav")?`<strong>${caption}</strong> <audio aria-label="${caption}" controls preload="none" src="${link(src)}"></audio>`:`<a href="${link(src)}">${caption}</a>`);
}
const book=new Map(notes.map(n=>[n.key,n]));
const frame=name=>plates.find(p=>path.parse(p.src).name.replace(/^\d+-/,'')===name);
// The editors choose pairs by reading the authors’ descriptions. Do not
// automatically align two studies merely because their filenames are similar.
const series=[
 ['On the way into town',[
  ['First and last','parade','homeward','The first and last views towards the Leam. The street plan and camera changed as well as the buildings.'],
  ['The wrong door','clemr-awhm','clemr-bwhm','There is still something to eat at H&M. Look at the door.'],
  ['The meeting rail','clemr-abmount','clemr-fbmount','Look past the grab rail to the shop windows.'],
  ['Ironwork','clemr-abcamp','clemr-fbcamp','Watch for the third heart.'],
  ['Upper floors','clemr-abill','clemr-fbill','Compare the tops of the windows at 134 and 136.'],
  ['Canley','jane-canley-before','jane-canley-after','Follow the light in the windows along Sir Henry Parkes Road.'],
  ['Towards Spon Street','denby-sponbefore','denby-sponafter','Look down the length of the street.'],
  ['From the city','denby-sponebefore','denby-sponeafter','Watch the paving at the corner.'],
  ['Wet evening','denby-spevebefore','denby-speveafter','Follow the lamps on the pavement.'],
  ['Seventeen buttons','morgan-journal-before','morgan-journal-after','Can you reach the last line of the field book?']
 ]],
 ['A day return',[
  ['The student paper','ballpoint','single','Both sides of the same four tickets. Read the destinations on the fronts.'],
  ['Front row','nellyp-before-deck','nellyp-tidy-deck','Sit by the bell. Which stop is next?'],
  ['On the window side','nellyp-before-window','nellyp-tidy-window','The joint between the seat and the rail.'],
  ['At the armrest','elisb-ask-before','elisb-ask-after','Compare the folds at the wrist.'],
  ['An order at Vialli’s','elisb-chips-then','elisb-chips-now','The print, the gusset and the grip.'],
  ['Travel mug','elisb-mug-then','elisb-mug-now','Look at the label on the flask.'],
  ['New neighbours','clemr-afhigh','clemr-efhigh','One nail salon gives up its franchise.'],
  ['Bath Street','clemr-afbath','clemr-servicedstop','Look up beyond the shops at the row of windows.'],
  ['At the traffic island','denby-islandbefore','denby-islandafter','A metal beam used to cross the lane.'],
  ['The west side','denby-beitbefore','denby-beitafter','Look ahead along the traffic lanes.'],
  ['A furniture run','loue-croft-before','loue-croft-after','This was a useful building to a student, once.'],
  ['Over the Avon','jane-before-bridge','jane-pilot-bridge','Look at the stonework and the hotel behind it.'],
  ['Glasshouse Wood','jane-woodlandBefore-wood','jane-release-wood','Watch what happens above the red hatchback.'],
  ['Thickthorn','jane-sleeve-median1','jane-caps-median1','Follow the painted arrow at the end of the barrier.'],
  ['Dipped beam','morgan-dip-before','morgan-dip-after','Can you read the destination under the headlights?'],
  ['The fork','rowans-straight','rowans-bent','Follow the branch in from the lower right.'],
  ['Back at Maths','pips-bare','pips-air','The game going on in the background.'],
  ['Past Computer Science','pips-before','pips-approach','Faces on the way to Zeeman.'],
  ['Occupied','pips-vacant','pips-computing','What has the bench become?'],
  ['The other side','pips-spray','pips-move','Look past the spray for a wave.'],
  ['Walking past IDL','orlaj-wall','orlaj-clear','The lens used to get in behind the glass.'],
  ['After Continue','saffh-label','saffh-strip','Read the type beneath the magnet.'],
  ['Supper time','saffh-bread','saffh-toast','Which jobs can you do with your hands full?'],
  ['Leamington station','akiv-station-before','akiv-station-after','Find the stairs from outside.'],
  ['Coventry station','akiv-coventry-before','akiv-coventry-after','The game looks through the glass at a picture of itself.'],
  ['Cannon Park','akiv-cannon-before','akiv-cannon-after','Can you see which shops face the doors?'],
  ['Clockwise','akiv-clock-before','akiv-clock-after','Check the hour hands against the time of day.']
 ]],
 ['Four singles',[
  ['Looking across the aisle','aisle','window-seat','The first proof assumed the reading panel was on the left. Find the cuff.'],
  ['Your seat','window-seat','boar','Nelly put Ruth’s student newspaper in the gap beside the glass.'],
  ['In the water','elisb-old-strip','elisb-real-strip','Look at the posture across Immy’s three exposures.'],
  ['Faces','quinnb-first','quinnb-last','Look at the light across the brow and the nose.'],
  ['A bigger negative','saffh-small','saffh-full','Read the caption across the bottom.'],
  ['The postcard','orlaj-before','orlaj-after','Orla tried to break a postcard before it could go out.'],
  ['Front door','finlay-pub-before','finlay-pub-after','Which direction is the door?'],
  ['The starter','finlay-tape-before','finlay-tape-after','Check whose recording went into the edit.'],
  ['Which side?','morgan-lane','morgan-pavement','Where is Jo in relation to the driver’s door?'],
  ['A western approach','denby-westbefore','denby-westafter','A street takes shape behind the theatre.'],
  ['Coventry skyline','denby-skybefore','denby-skyafter','Watch the horizon towards the Butts.'],
  ['Evening arrival','willp-night-rank-before','willp-night-rank-after','The rank outside Coventry station.'],
  ['Through the pane','akiv-wetglass-before','akiv-wetglass-after','Follow the reflected image on the pavement.'],
  ['Inside the arcade','blythe-lodbefore','blythe-lodafter','Where did the wall end up over the mat?'],
  ['The Linden arches','tessd-firstbench','tessd-eightlamps','Follow the path past the building.'],
  ['The garden','tessd-barelawn','tessd-planted','The foot of the Pump Rooms.'],
  ['Trees at the gate','rowans-gate','rowans-gate-grown','Where does each tree divide?'],
  ['Taper','rowans-pipe','rowans-collar','The joint between limb and trunk.'],
  ['Wind in Jephson Gardens','rowans-wind-627','rowans-wind-791','The red sprays shift against the fork. Both frames use the Mac shader, 1.64 seconds apart.'],
  ['Under glass','ediem-before','ediem-after','The end wall beyond the first bed.'],
  ['Daylight','ediem-tunnel','ediem-sun','Look at the ceiling inside the Glasshouse.'],
  ['Flying fish','ediem-sky','ediem-fish','How high is the water?']
 ]],
 ['Door to door',[
  ['Laboratory','akiv-lab-before','akiv-lab-after','Follow the line of desks from one window to the next.'],
  ['Paving in rain','akiv-paving-before','akiv-paving-after','Look at the wet stone immediately beside the kerb.'],
  ['Under the red car','akiv-red-before','akiv-red-after','At the wheels and along the shadow below the bumper.'],
  ['Campus in evening light','akiv-piazza-before','akiv-piazza-after','Compare the light reaching the floor.'],
  ['The odometer','backwards','clockface','The counter has to be legible from the driver’s seat.'],
  ['The wipers','ellisv-before','ellisv-after','Watch the arcs in the windscreen.'],
  ['At the start','approach','town-hall','Look beyond the portico to the windows across the green.'],
  ['Town Hall','tessd-oldentrance','tessd-aentrance','The full depth of the portico.'],
  ['Victoria','honorf-rough','honorf-crown','An exercise in stone drapery.'],
  ['Regent Court','clemr-acourt','clemr-fcourt','New balconies and the entrance arch.'],
  ['East Parade','blythe-oldcorner','blythe-dcorner','Which window was bricked up?'],
  ['A new key','blythe-atimpson','blythe-dtimpson','Look through the blue shopfront.'],
  ['Stop for the 11','ionam-stop','ionam-stopd','Two passes on the stop opposite Tesco.'],
  ['The supermarket','giles-fcold','giles-fc4','The same place in the world before and after moving the centre.'],
  ['The other side','giles-fcold6','giles-fc6','Look for the petrol canopy.'],
  ['Dusk on campus','willb-dusk-out','willb-dusk-home','Walk from the interchange towards Maths.'],
  ['Around the corner','willb-turn-out','willb-turn-home','Keep an eye on the wall by the pond.'],
  ['Albany Road','denby-before','denby-after','Cross the tracks.'],
  ['A college stage','avish-gap','avish-stage','The rehearsal beyond the theatre doors.'],
  ['Glass on Albany','denby-doorbefore','denby-doorafter','How many faces does a window need?'],
  ['Clarendon Square','clemr-asqentry','clemr-dsqentry','Four terraces and a garden.'],
  ['Earlsdon','loue-before','loue-after','Pick out the clock and the corner.'],
  ['Pool Meadow','willp-meadow-before','willp-meadow-after','Read the name as you cross the forecourt.'],
  ['Neon','veel-neon-before','veel-neon-after','What does a club do with its afternoons?'],
  ['One slice','pipn-cube','pipn-bread','A change of diet on Lower Avenue.']
 ]],
 ['Town & country',[
  ['Victoria Bridge','tamsinp-bridge-old','tamsinp-bridge-new','Keep an eye on the second tower, just left of the rose.'],
  ['Priory Terrace','tamsinp-north-old','tamsinp-north-new','Find the smaller clock. It takes its time from Jo.'],
  ['Past the Pump Rooms','tamsinp-parade-old','tamsinp-parade-new','Look over the Pixo at the windows beyond the trees.'],
  ['Driving into Coventry','wynnr-approach-before','wynnr-approach-after','Check the turn instruction below the radar.'],
  ['Where to park','wynnr-end-before','wynnr-end-after','The distance to walk now matters.'],
  ['Road lettering','leigh-town-before','leigh-town-after','Follow Regent Street across the Parade.'],
  ['The region','leigh-counties-before','leigh-counties-after','Look below the ticket for the Leamington label.'],
  ['Cryfield','rowanm-cryfield-before','rowanm-cryfield-after','Find the Pixo under a double-decker.'],
  ['Waiting van','rowanm-van-before','rowanm-van-after','Watch the foreground.'],
  ['Jephson Gardens','iris-before','iris-after','Look through the branches at the sky. Iris cut holes in the leaves.'],
  ['Town Hall','pavement','pavement-lit','Watch the row of windows opposite the steps. What’s behind the glass?'],
  ['The Pixo','pixo-before','pixo-after','Start at a headlamp and follow the curve of the bonnet.'],
  ['At the wheel','dash-before','dash-after','Count the dials. Then look through the windscreen at the view past the pillar.'],
  ['The Parade','parade-before','parade-after','Find Planet Bong, then follow the row of windows above it. Which neighbours changed?'],
  ['The Precinct','precinct-before','precinct-after','Follow the shopfronts down the hill to the spire.'],
  ['Charlotte Street','charlotte-before','charlotte-after','Count the iron balconies. Then find the porch at number 19.'],
  ['Mill Bridge','aoife-bridge-before','aoife-bridge-after','Follow the footpath across the water towards the boathouse.'],
  ['Clemens Street','fran-before','fran-after','A little ivy and a few passers-by change the view beside the canal.'],
  ['Brunswick Street','dee-street','dee-street2','Look above the shop windows for new paint and brickwork.'],
  ['Country lane','dot-lane-before','dot-lane-after','Find the new way into the field on the right.']
 ]],
 ['Warwick campus',[
  ['Dusk over Maths','willb-bare-pond','willb-final-pond','Compare the fountain with the light in the Computing lobby.'],
  ['On location','quinn-scenes-before','quinn-scenes-after','Nine conversations viewed side by side. Which landmarks survive the framing?'],
  ['Leaving the bank','edie-bank','edie-leap','Release the key mid-jump and watch the other bank.'],
  ['Arden','priyaw-before','priyaw-after','Find the change to the hot water button.'],
  ['Academic Square','pond-before','pond-after','Which way would you walk to the Maths entrance?'],
  ['The plan','giles-before','giles-after','Giles pinned both drawings through Computing. See which other buildings move.'],
  ['Sherbourne','sherbourne-before','sherbourne-after','Watch the ground at the base of the block.'],
  ['Science Concourse','science-before','science-after','Look at the shutters on the right, then follow the new gallery over Library Walk.'],
  ['Library Road','mona-span-before','mona-span-after','Look for the tree on the left of the crossing.'],
  ['Library sign','mona-library-before','mona-library-after','A change to the sign made the building easier to spot from the path.'],
  ['Zeeman','cass-plainmath','cass-livemath','Look through the slats beyond the fountain.'],
  ['WMG','cass-plainimc','cass-liveimc','Watch the grey shutter below the lettering.'],
  ['Humanities','cass-plainarts','cass-livearts','Look for the offices on the right.'],
  ['The lake','muir-bank-before','muir-bank-after','A thin line of trees becomes a wood.']
 ]],
 ['Across the threshold',[
  ['Digital Lab','avery-before','avery-final','Turn towards the orange wall, then trace the staircase up to the armchairs.'],
  ['Medical School','finchl-med-old','finchl-med-final','The new hall has a queue. Can you spot the signs for the lecture theatre?'],
  ['Life Sciences','finchl-life-old','finchl-life-final','Finch stood in the same doorway on both visits.'],
  ['Coventry ruins','joel-close-old','joel-close-stage3','Look through the west gate from six metres away.'],
  ['Cathedral glass','willem-west-before','willem-west-after','Find the light behind the screen of the new cathedral.'],
  ['Bronze','willem-column','willem-exposed','Watch the corner on the approach from Priory Street.'],
  ['The old well','oriel-plate','oriel-correct','How much of the inscription can you see below the blue steel?'],
  ['The 11','morgan-cannon-before','morgan-cannon-after','The camera used to go through the bus to see the shops.'],
  ['Shultern Lane','norap-7','norap-9','Which way does Aldi face?']
 ]],
 ['The Union & shops',[
  ['Terrace Bar','terrace-before','terrace-after','Look past the sofas for the white sail. Then count the diamonds on the glass.'],
  ['The Piazza','willb-sail-before','willb-sail-after','Look up at the canopy from underneath.'],
  ['The Atrium','cyh-first','cyh-later','The first sign for the pub hid the pub. Follow the top of the staircase.'],
  ['The queue','ferna-early','ferna-late','Follow the turn in the queue outside the Copper Rooms.'],
  ['Copper Rooms 1','lenm-first','lenm-door','Behind the bar on the right, somebody has finally started work.'],
  ['Copper Rooms 2','lenm-first-two','lenm-second','Can you see the person behind the decks?'],
  ['The Dirty Duck','bessr-entry-before','bessr-entry-after','Look down before going out of the first-floor door.'],
  ['Whitefields','bessr-balcony-before','bessr-balcony-after','Bess found a view of the halls from the balcony. Look at their windows.'],
  ['Rootes Grocery','ren-glass-before','ren-glass-after','Study the gap between the handles on the automatic doors.'],
  ['Cannon Park','norap-3','norap-4','Try to see the entrance to the shopping centre from the bus stop.']
 ]],
 ['People & places',[
  ['Immy','simi-immy-before','simi-immy-after','Look at Immy’s face and the lighting behind her. Both changed in this interval.'],
  ['Students','simi-stats-before','simi-stats-after','The second student now carries a shoulder bag.'],
  ['The cast','quinn-compare-before','quinn-compare-after','Compare the hands and silhouettes of the leads.'],
  ['The Pump Rooms','quinn-story-before','quinn-story-after','Move the divider across the face in the foreground.'],
  ['Assembly','sal-assembly-before','sal-assembly-after','How much of the room did the vault take up?'],
  ['Kasbah','pipc-Kasbahpre','pipc-Kasbahpost','Look at the sleeves on the dance floor.'],
  ['Smack','pipc-Smackpre','pipc-Smackpost','See how far the light from the bulbs reaches.'],
  ['Neon','pipc-Neonpre','pipc-Neonpost','Watch the dancers and the glow behind them.'],
  ['FarGo','cy-before','cy-after','Look at the diners beside the kitchen exit, then follow the path through the yard.']
 ]],
 ['New rooms',[
  ['Physics','aster-physics-before','aster-physics-final','Watch what happens to a familiar classroom at the Physics doorway.'],
  ['IMC','aster-imc-before','aster-imc-final','Compare the welcome into the manufacturing centre.'],
  ['Teaching Centre','aster-mtc-before','aster-mtc-final','Follow the changes at the reception desk.'],
  ['RaW','sorrel-brick','sorrel-repair','Look at the table where the exterior wall has come indoors.'],
  ['Whitefields stairs','zeph-descent','zeph-descentclear','A concrete step looked perfectly fine from above. Try coming down.'],
  ['The lettering','zeph-close','zeph-closefinal','Look closely at the curves on the sign.'],
  ['Rootes aisle','ren-shop-old','ren-shop-current','The walk through the front door now leads to lunch.'],
  ['Vialli’s','raef-old-night','raef-ship-night','The same street corner at ten. See how far into the shop you can look.']
 ]],
 ['Light & detail',[
  ['Wet road','luc-mirror-before','luc-mirror-after','Start with the cars reflected in the Parade.'],
  ['The river','luc-river-before','luc-river-after','Watch the surface of the Leam as the wind crosses it.'],
  ['Glazing bars','luc-edge-before','luc-edge-after','Look for the finest white lines at the Town Hall camera.'],
  ['Foot shadows','luc-ground-before','luc-ground-after','Check the pavement just under the shoes.'],
  ['Shop glass','sol-shop-before','sol-shop-after','Slide between the two versions of the same panes.'],
  ['Flower beds','jas-walk-before','jas-walk-new','Look closely at the petals on the edge of the border.'],
  ['Verge','jas-green-before','jas-green-new','See where the planting starts alongside the pavement.']
 ]],
 ['What went wrong',[
  ['The fringe','simi-hair','simi-repair','Those dark blades came from the back of somebody’s head.'],
  ['Bus shelter','morgan-interchange-before','morgan-interchange-after','Look for a pair of feet under the shelter.'],
  ['Umbrella','morgan-brolly-before','morgan-brolly-after','How much of the cathedral can you see behind Jo?'],
  ['Tocil','morgan-tocil-before','morgan-tocil-after','The camera lost Jo at the turn into the kitchen.'],
  ['The fifth wall','morgan-sherbourne-before','morgan-sherbourne-after','See how the camera behaves when you look down.'],
  ['Title screen','morgan-title-before','morgan-title-after','Compare the proportions of the circles.'],
  ['Site entrance','felix-site-tree','felix-site-clear','The lorry driver would like to know where the tree went.'],
  ['A return ticket','megi-count-before','megi-count-after','Check the number of entries beside Timetable against the route just below.'],
  ['Morgan’s notebook','megi-before','megi-after','Read the 2,736 metre row, then check which chapter is lit on the left.'],
  ['The diary','otis-old','otis-new','Two earlier editions of this diary at the same window size.'],
  ['Reading routes','merrin-before','merrin-after','Look below the title and along the film strip.']
 ]]
];
const pairs=series.flatMap(([group,sets])=>sets.map(([name,a,b,hint])=>({
  group,name,left:frame(a),right:frame(b),hint,key:'compare-'+a
}))).filter(p=>p.left&&p.right&&(p.left.note||p.right.note));
function compareLink(p){
  const i=pairs.findIndex(a=>a.left===p||a.right===p);
  return i<0?'':`<a class="compare-link" href="#${pairs[i].key}" data-pair="${i}">Compare ↔</a>`
}
function pic(p,cls='',lazy=true){
  return `<a class="image ${cls}" href="${esc(p.src)}" data-plate="${p.id}" aria-label="Enlarge ${esc(p.alt)}"><img${dimensions(p.src)} ${lazy?'loading="lazy"':''} src="${esc(p.src)}" alt="${esc(p.alt)}"></a>`
}
// Field notes use simple, pipe-delimited tables. Only claim a block with a
// separator row and matching cells throughout, so prose stays intact.
function measurements(block){
  const lines=block.trim().split('\n').map(s=>s.trim());
  if(lines.length<3||!lines.every(s=>s.startsWith('|')&&s.endsWith('|')))return '';
  const [cols,rule,...rows]=lines.map(s=>s.slice(1,-1).split('|').map(x=>x.trim()));
  if(cols.length<2||rule.length!==cols.length||!rule.every(s=>/^:?-{3,}:?$/.test(s))||rows.some(r=>r.length!==cols.length))return '';
  const head=cols.map(c=>'<th scope="col">'+inline(c)+'</th>').join('');
  const body=rows.map(row=>'<tr>'+row.map(v=>'<td>'+inline(v.replace(/(\d) (m|km|s|ms|mph)\b/g,'$1\u00a0$2'))+'</td>').join('')+'</tr>').join('');
  return '<table><thead><tr>'+head+'</tr></thead><tbody>'+body+'</tbody></table>'
}
function prose(body){
  return body.split(/\n\s*\n/).map(block=>{
    if(block.startsWith('|')){const table=measurements(block);if(table)return table}
    if(block.startsWith('```'))return '<pre>'+esc(block.split('\n').slice(1,-1).join('\n'))+'</pre>';
    if(block.startsWith('##'))return '<h4>'+inline(block.replace(/^#+\s*/,''))+'</h4>';
    if(block.startsWith('- '))return '<ul>'+block.split(/\n- /).map(x=>'<li>'+inline(x.replace(/^- /,''))+'</li>').join('')+'</ul>';
    return block.split(/(!\[[^\]]*\]\([^)]+\))/).filter(x=>x.trim()).map(part=>{
      const m=part.match(/^!\[(.*?)\]\((.*?)\)$/);
      if(!m)return '<p>'+inline(part)+'</p>';
      const src=link(m[2]),p=plateBySrc.get(src);
      return `<figure>${p?pic(p):'<img'+dimensions(src)+' loading="lazy" src="'+src+'" alt="'+esc(m[1])+'">'}<figcaption>${esc(m[1])} ${p?compareLink(p):''}</figcaption></figure>`;
    }).join('');
  }).join('')
}
function hash(id){
  return id?`<a class="hash" href="#git-${id}">${id}</a>`:'';
}
function by(n){
  const nameLink=a=>people.some(p=>p.name===a)?'<a href="#writer-'+sign(a)+'"><b>'+esc(a)+'</b></a>':'<b>'+esc(a)+'</b>';
  return '<span>'+n.author.split(' and ').map(nameLink).join(' and ')+' · '+esc(n.role)+'</span>';
}
function chip(n){return `<a href="#${n.key}" class="chip" title="${esc(n.title)}" aria-label="Chapter ${n.num}, ${esc(n.title)}">${n.num}</a>`}
function chapter(n,i){
  const prev=notes[i-1],next=notes[i+1];
  return `<article id="${n.key}" class="chapter" tabindex="-1" data-author="${esc(n.author)}">
  <header>
   <div class="serial"><span class="code">${n.num}</span> ${esc(n.stage)} ${n.retro?' / Retrospective':''}</div>
   <h3>${esc(n.title)}</h3>
   <div class="info">${by(n)} <time>${esc(n.date)}</time> <button class="keep" aria-pressed="false" aria-label="Save chapter ${n.num} as reading place">Save place</button></div>
  </header>
  <div class="reading" hidden></div>
  <div class="copy">${prose(n.body)}</div>
  <footer><span><a href="${n.src}">Manuscript</a> ${n.commit?' · First filed '+hash(n.commit):''}</span>
    <span>${prev?'<a href="#'+prev.key+'">← Previous</a>':''} <a href="${next?'#'+next.key:'#plates'}">${next?'Next':'Gallery'} →</a></span></footer>
  </article>`;
}
const textCount=notes.reduce((sum,n)=>sum+(n.body.replace(/\]\([^)]+\)/g,']').replace(/!\[/g,'[').match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)||[]).length,0);
const plateText=p=>{
  const pair=pairs.find(a=>a.left===p||a.right===p);
  return [p.src,p.note?.title,p.note?.stage,pair?.name].filter(Boolean).join(' · ')
}
const catalog=[...notes.map(n=>[n.key,n.num+' · '+n.title,n.author+' · '+n.stage+' · '+n.date,n.body.replace(/\]\([^)]+\)/g,']').replace(/[`\[\]*]/g,'')+' '+(n.commit||'')]),
  ...people.map(p=>['writer-'+sign(p.name),p.name,'Studio · '+p.role,p.body]),
  ...tags.map(t=>['git-'+t.id,t.name+' · '+t.title,'Release · '+t.id,'']),
  ...commits.map(c=>['git-'+c.id,c.title,'Commit '+c.id+' · '+c.date,'']),
  ...pairs.map(p=>[p.key,p.name,'Comparison · '+p.group,p.hint]),
  ...pictures.map(p=>['p'+p.id,p.alt,'Screenshot '+pad(p.id+1),plateText(p)]),
  ...studies.map(p=>[p.key,p.alt,'Study'+(p.note?' · '+p.note.author+' · '+p.note.num:''),plateText(p)])];
// Reading routes are small selections, distinct from the full chronology.
const routes=[
  ['The red car',['kit6','pip5','rex1','rex2','kit11','kit23','kit24','kit25','kit31','kit32']],
  ['The short route',['kit5','kit6','rowan1','rex2','simi3','kit17','kit19','kit20','retro-release','norap1','barlow2','joel1','kit22','kit24','kit26','kit27','kit31','kit32','retro-transmission']],
  ['Where the map went wrong',['rowanw1','kit17','rowanw3','giles2','mona3','kit19','kit20']],
  ['A night at the Union',['alip1','lenm1','bessr1','barlow1','lenm2','cyh2','ren1','bessr3','barlow2','barlow3','ren2','kit21','zeph2']],
  ['The weekly shop',['noorc1','franc1','stephc1','noorc3','franc2','norap1','morgan11','norap2','norap3','halw3','giles7','ionam3','ewanc1','giles8']],
  ['Leamington on foot',['rowan1','nellie1','luc1','vera1','mae1','morgan2','joyce2','fran2','fran3','oriel2','raef1']],
  ['An hour in Kenilworth',['idris1','idris2','idris3','idris4']],
  ['Across Coventry',['cora2','noel1','fernley1','cy2','noel2','jem1','jem3','pipc3','joel1','willem1','loue3','jane6','kit32']],
  ['Our first streets',['moss1','fern2','kit5','retro-first','rowan1','rowan2']],
  ['After hours',['dee1','dee2','nellie1','kit10','nellie3','nellie4','wyn1','wyn2','jem1','pipc3']],
  ['Behind the doors',['tess3','fen3','mona4','averyn1','finchl2','ren2','kit21','aster2','akiv10','kit34']],
  ['A walk across campus',['mo1','mo2','tess2','tess3','tess4','kit12','kit13','fen2','mona4','vera4']],
  ['Inside the story',['kit6','ada1','retro-actors','cora3','wyn2','asa1']],
  ['What went wrong',['kit2','moss1','kit8','iris2','ray2','rex2','kit14','simi3','morgan7','morgan10','kit23','kit24','kit25','megi1','kit33','morgan20']],
  ['Making the light',['iris1','luc1','luc3','luc4','luc5','sol1','sol2','sol3','ray4']],
  ['From the pond to row four',['kit22','edie3','beck1','beck2','willb3','retro-bank','willb4','kit26']],
  ['The top deck',['kit28','nellyp1','nellyp2','nellyp3','nellyp4','elisb2','elisb5','retro-singles','kit29']],
  ['A tape to take home',['finlay1','veel3','maef1','maef2','kit30','veel4','kit31']],
  ['A walk across Academic Square',['orlaj2','pips1','pips2','pips3','saffh3']],
  ['Most recent chapters',notes.slice(-10).map(n=>n.key)],
  ['Retrospectives',notes.filter(n=>n.retro).map(n=>n.key)],
  ['Illustrated chapters',notes.filter(n=>n.body.includes('![')).map(n=>n.key)]
].map(([name,keys])=>({name,stops:notes.filter(n=>keys.includes(n.key))})).filter(r=>r.stops.length);
function ticket(name,cls,text){
  const i=routes.findIndex(r=>r.name===name);
  if(i<0)return '';
  const r=routes[i];
  return `<a class="${cls}" data-route="${i}" href="#${r.stops[0].key}">${text(r)}</a>`;
}
const short=ticket('The short route','read',r=>'Read '+r.stops.length+' highlights <span>↓</span>');
const guides=[
  ['Where the map went wrong','square','A pond goes missing. A bridge passes every test. Then a map arrives.'],
  ['A night at the Union','terrace-sunset','Find the way from the Copper Rooms to the bar overlooking the Piazza.'],
  ['The weekly shop','norap-5','A receipt, a car park and a very convincing picture of the wrong supermarket.']
].map(([name,photo,copy])=>{
  const p=frame(photo);
  if(!p)return '';
  return ticket(name,'feature',r=>`<img src="${p.src}" alt="" loading="lazy"><div><small class="mini">${r.stops.length} chapters &nbsp; ↗</small><h3>${esc(name)}</h3><p>${esc(copy)}</p></div>`)
}).join('');
const routeMenu=routes.map((r,i)=>`<option value="${i}">${esc(r.name)} · ${r.stops.length}</option>`).join('');
const seats=[['Royal Leamington Spa','Leamington on foot'],['Kenilworth','An hour in Kenilworth'],['University of Warwick','A walk across campus'],['Coventry','Across Coventry']];
const covers=['homeward','immersion','terrace-sunset','ms02','three','pavement-lit'].map(frame).filter(Boolean);
if(!covers.length&&pictures.length)covers.push(pictures[0]);
function jacket(p,i){
  return `<figure class="cover"${i?' hidden':''}>${pic(p,'',false)}<span class="jacket">Frame ${pad(p.id+1)}</span>
  <figcaption>${esc(p.alt)} ${p.note?'<a href="#'+p.note.key+'">Read '+p.note.num+' ↗</a>':''}${hash(firstIn[p.src])}</figcaption></figure>`
}
function card(c){
  const ink=notes.filter(n=>n.commit===c.id), prints=pictures.filter(p=>firstIn[p.src]===c.id);
  return `<li id="git-${c.id}">${hash(c.id)}<time>${esc(c.date)}</time><div>${esc(c.title)}
  ${ink.length?'<div class="tally">Entries '+ink.map(chip).join('')+'</div>':''}
  ${prints.length?'<div class="tally">Frames '+prints.map(p=>'<a href="#p'+p.id+'" class="chip" title="'+esc(p.alt)+'">'+pad(p.id+1)+'</a>').join('')+'</div>':''}</div></li>`
}
const experiments=ideaFiles.filter(src=>!plateBySrc.has(src)).map(src=>
  `<a class="test" href="${esc(src)}"><span>${esc(path.basename(src))}<b>↗</b></span></a>`
).join('');
const studyGrid=studies.map(p=>`<figure id="${esc(p.key)}">${pic(p)}
 <figcaption>${esc(p.alt)}<span>${p.note?'<a href="#'+p.note.key+'">Read '+p.note.num+' ↗</a>':''} ${compareLink(p)} ${hash(firstIn[p.src])}</span></figcaption></figure>`).join('');
// Match the launcher's pre-core registration order so later extensions
// to the atlas and the room register also appear on the printed plans.
const scope=require('node:vm').createContext({});
scope.window=scope;
const order=[...read('Last Bus Home.html').matchAll(/<script src="(game\/[^"]+)"/g)].map(m=>m[1]);
if(!order.includes('game/core.js'))throw Error('Game script order unavailable');
for(const file of order){
  if(file==='game/core.js')break;
  require('node:vm').runInContext(read(file),scope,{filename:file,timeout:4000})
}
const {atlas,rooms}=scope;
function plan(name,x,z){
  const d=390;
  // Retain long stretches of road that cross the view between vertices.
  const near=pts=>pts.some(([a])=>a>x-d*1.6)&&pts.some(([a])=>a<x+d*1.6)
    &&pts.some(([,b])=>b>z-d*1.6)&&pts.some(([,b])=>b<z+d*1.6);
  const pt=([a,b])=>Math.round(a-x)+','+Math.round(b-z);
  const fill=(pl,c)=>pl.filter(f=>near(f.points)).map(f=>`<polygon points="${f.points.map(pt).join(' ')}" fill="${c}"/>`).join('');
  const roads=atlas.roads.filter(f=>near(f.points)).map(f=>`<polyline points="${f.points.map(pt).join(' ')}" fill="none" stroke="${f.kind==='rail'?'#927d64':f.kind==='path'?'#fff8df':'#fffef4'}" stroke-width="${f.width+1}"/>`).join('');
  const bld=atlas.buildings.filter(b=>near(b.outline||[[b.x,b.z]])).map(b=>{
    const fill=b.name?'#a93921':'#365b55',tip=b.name?'<title>'+esc(b.name)+'</title>':'';
    if(b.outline?.length>=3)return `<polygon points="${b.outline.map(pt).join(' ')}" fill="${fill}">${tip}</polygon>`;
    return `<rect x="${Math.round(b.x-x-b.w/2)}" y="${Math.round(b.z-z-b.d/2)}" width="${Math.round(b.w)}" height="${Math.round(b.d)}" fill="${fill}" transform="rotate(${Math.round(b.yaw*180/Math.PI)} ${pt([b.x,b.z])})">${tip}</rect>`
  }).join('');
  const gates=rooms.gates.filter(g=>near([[g.x,g.z]])).map(g=>`<circle cx="${Math.round(g.x-x)}" cy="${Math.round(g.z-z)}" r="6" fill="#efbb54" stroke="#133b38" stroke-width="2.5"><title>${esc(g.name)}</title></circle>`).join('');
  return `<figure><svg viewBox="-390 -390 780 780" role="img" aria-label="Game plan of ${name}"><rect x="-390" y="-390" width="780" height="780" fill="#ddd8c6"/>${fill(atlas.parks,'#a4b68e')}${fill(atlas.water,'#71a4b4')}${roads}${bld}${gates}</svg><figcaption>${name}</figcaption></figure>`
}
const plans=[['Royal Leamington Spa',0,-65],['University of Warwick',-1050,-4350],['Coventry',1400,-5940]].map(v=>plan(...v)).join('');
const diagram=fs.existsSync(path.join(root,'CAMPUS-PLAN.html'))?'<a href="../CAMPUS-PLAN.html">Check the Warwick plan against the game ↗</a>':'';
const archiveMD=[
  '# Last Bus Home · development journal','',
  '[Open the illustrated edition](chronicles/index.html) · [Frames](chronicles/index.html#plates) · [Compare views](chronicles/index.html#compare) · [Studio](chronicles/index.html#studio) · [Workshop](chronicles/index.html#workshop)','',
  'The sequence follows the times on the bylines. Each hash identifies the commit that first added the manuscript. Run `node tools/press.js` to refresh both indexes.','',
  '| No. | Chapter | Byline | Written | Milestone | First filed |','|---|---|---|---|---|---|',
  ...notes.map(n=>`| ${n.num} | [${n.title}](chronicles/${n.src}) | ${n.author} | ${n.date} | ${n.stage} | ${n.commit||'—'} |`),
  ...(tags.length?['','## Releases','',...tags.map(t=>'- **'+t.name+'** · '+t.title+' · '+t.id)]:[]),
  '','## Contributors','',...people.map(p=>'- ['+p.name+'](chronicles/'+p.src+') · '+p.role),
  '','## Screenshots','',...pictures.map(p=>'- ['+p.alt+'](chronicles/'+p.src+')'),
  '','## Experiments','',...ideaFiles.map(p=>'- ['+p.slice(12)+'](chronicles/'+p+')'),''].join('\n');

const styles=`
:root{--paper:#f6f3ea;--ink:#133b38;--copy:#293631;--soft:#5b665e;--edge:#c4c6b8;--red:#ab3b25;--m:ui-monospace,"SF Mono",Menlo,Monaco,monospace;--s:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;--book:Georgia,"Times New Roman",serif}
*{box-sizing:border-box}[hidden]{display:none!important}
html{scroll-padding-top:94px;background:var(--paper);color:var(--ink);font-family:var(--s);-webkit-font-smoothing:antialiased}
body,h1,h2,h3,h4,figure,p,ul{margin:0}a,button{color:inherit;text-underline-offset:3px}a{text-decoration:none}button,select,input{font:inherit}
button{border:none;background:none;cursor:pointer;padding:0}img,svg{display:block;max-width:100%}img{width:100%}::selection{background:#f4c364;color:#1d3835}
:is(a,button):hover{color:var(--red)}:focus-visible{outline:3px solid #c6822e;outline-offset:4px}
audio{display:block;max-width:100%;margin:.5em 0}
.wrap{width:min(1340px,90vw);margin-inline:auto}
.sr{clip-path:inset(100%);position:absolute;overflow:hidden;width:1px;height:1px}
#mast{position:sticky;top:0;z-index:4;background:var(--paper);border-top:5px solid var(--ink);border-bottom:1px solid var(--edge)}
.mast,.logo,nav,nav button,.row,.info,.chapter footer,.read,.stop,.bar,.actions,.stops,.chapter footer>span:last-child{display:flex;align-items:center}
.mast,.row,.info,.chapter footer,.bar,.actions,.stops{justify-content:space-between}
.mast{min-height:70px;gap:20px}
.logo{gap:12px;font-weight:780;font-size:18px;letter-spacing:-.65px}
.logo svg{width:42px}
nav{gap:clamp(12px,2.5vw,45px);font-size:14px;font-weight:580}
nav button{gap:8px}
nav svg{width:18px}
kbd{border:1px solid var(--edge);border-radius:3px;padding:2px 6px;font:12px var(--m);color:var(--soft)}
#prog{position:absolute;bottom:-2px;height:2px;background:var(--red);width:0}
.night{background:#103632;color:var(--paper);--red:#f0bf71;--soft:#cad6ca}
.hero{display:grid;grid-template-columns:41% minmax(0,54%);justify-content:space-between;align-items:center;padding-block:clamp(36px,4.2vw,66px)}
.night .deck{color:#dce5d9}
.night .eyebrow{color:var(--red)}
.eyebrow,.serial,.read,.stop,.info time,.hash,.chip,.meta,.code,.stat small,figcaption,.mini,.log time,.bar,.jacket,.topline{
font:600 11px/1.45 var(--m);text-transform:uppercase;letter-spacing:1.1px}
.eyebrow,.serial,.topline{color:var(--red)}
.eyebrow{display:flex;align-items:center;gap:12px}
.eyebrow:before{content:"";width:26px;border-bottom:2px solid}
h1,h2,h3{font-family:var(--book);font-weight:400}
h1{font-size:clamp(68px,9.4vw,148px);line-height:.87;letter-spacing:-.045em;margin:.18em 0 .17em -.045em}
h1 i{font-weight:400;letter-spacing:-.047em}
h1 em{color:var(--red)}
.deck{font:clamp(17px,1.52vw,24px)/1.46 var(--book);max-width:33ch;letter-spacing:-.018em;color:var(--copy)}
.tickets{display:flex;align-items:center;gap:12px 16px;flex-wrap:wrap;margin-top:clamp(25px,2.4vw,36px)}
.reading-links{display:flex;align-items:center;gap:inherit;flex-basis:100%;flex-wrap:wrap}
.read{font-size:12px;gap:14px;background:var(--red);color:#162f28;padding:14px 15px}
.read:hover{background:#ffe0a7;color:#162f28}
.read span{font:22px/.9 var(--s)}
.late,.resume{font:bold 14px/1.4 var(--s);border-bottom:1px solid}
.tickets .late,.tickets .resume{font-size:13px;white-space:nowrap}
.tickets .resume{color:var(--red)}
@media(max-width:980px){
  .tickets{column-gap:12px}
  .tickets .read{padding-inline:12px;gap:9px;font-size:11px}
}
@media(max-width:370px),(min-width:781px) and (max-width:840px){
  .tickets{column-gap:8px}
  .tickets .read{padding-inline:8px;gap:7px;letter-spacing:.3px}
  .tickets .late,.tickets .resume{font-size:12px;letter-spacing:-.25px}
}
.film{min-width:0}
.strip{display:flex;gap:9px}
.strip button{flex:1;overflow:hidden;opacity:.72;position:relative}
.strip button:hover,.strip button[aria-pressed=true]{opacity:1}
.strip button[aria-pressed=true]:after{content:"";position:absolute;inset:0;border:2px solid var(--red)}
.strip img{aspect-ratio:1.84;object-fit:cover}
.image{display:block;position:relative;cursor:zoom-in;background:#d0d8cc;overflow:hidden}.image img{height:auto}
.image:after{content:"+";font:26px/1 var(--s);position:absolute;bottom:12px;right:12px;background:var(--ink);color:white;padding:4px 10px 7px;border-radius:50%;opacity:0;transition:opacity .15s}
.image:is(:hover,:focus-visible):after{opacity:1}
.cover{position:relative}
.cover img{aspect-ratio:1.60;object-fit:cover}
.jacket{background:#ab3b25;color:#fff8e8;position:absolute;top:0;left:0;padding:8px 13px;pointer-events:none}
figcaption,.mini,.info time{font-size:11px;color:var(--soft);font-weight:500;letter-spacing:.5px}
figcaption{padding-top:10px;line-height:1.55;text-transform:none}
.cover figcaption{display:flex;align-items:baseline;gap:15px;padding:12px 0;min-height:56px;line-height:1.3}.cover figcaption a{margin-left:auto;flex:none}.cover figcaption .hash{margin-left:0}
.cover figcaption span{white-space:nowrap;text-transform:uppercase}
.stops{position:relative;margin:0;padding:26px 0;border-bottom:1px solid var(--ink)}
.stops:before{position:absolute;content:"";background:var(--red);height:2px;left:0;right:0}
.stop{position:relative;background:var(--paper);gap:12px;padding:0 17px;font-size:11px;letter-spacing:.8px}
.stop:hover:before{background:var(--red)}.stop:first-child{padding-left:0}.stop:last-child{padding-right:0}
.stop:before{width:10px;height:10px;border:3px solid var(--red);border-radius:50%;content:""}
.stop:first-child:before,.stop:last-child:before{background:var(--red)}
#guide{border-bottom:1px solid var(--ink);padding:26px 0 30px}
#guide .row{gap:10px;flex-wrap:wrap;padding-bottom:18px}
#guide h2{font-family:var(--m)}
#guide .late{font-size:13px}
.features{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2.2vw,36px)}
.feature{display:grid;grid-template-rows:auto 1fr;gap:12px}
.feature img{aspect-ratio:2.36;object-fit:cover}
.feature h3{font-size:clamp(24px,2.1vw,31px);line-height:1.09;letter-spacing:-.038em;margin:7px 0}
.feature p{font:16px/1.42 var(--book);color:var(--copy);max-width:42ch}
.feature:hover h3{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
.feature small{font-weight:600;letter-spacing:1px;color:var(--red)}
.section{padding-top:68px;margin-top:20px}
#journal{display:grid;grid-template-columns:minmax(250px,29%) minmax(0,690px);gap:clamp(40px,8vw,132px);align-items:start;padding-top:46px;margin-bottom:40px}
aside{position:sticky;top:100px;display:flex;flex-direction:column;max-height:calc(100vh - 128px)}
#route{width:100%;font-size:14px;padding:11px;max-width:none;margin-bottom:14px;background:#ebe8db;border:none}
aside h2{font-size:38px;letter-spacing:-1.3px;line-height:1.12}
aside .row{padding-bottom:16px;gap:8px}
#contents{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--edge) transparent;border-block:1px solid var(--edge)}
#contents a{display:flex;gap:17px;align-items:baseline;padding:12px 9px;border-bottom:1px solid var(--edge);position:relative}
#contents a:last-child{border-bottom:0}
#contents small{font:11px var(--m)}
#contents strong{font-size:15px;line-height:1.36;letter-spacing:-.2px;font-weight:550}
#contents a span{display:block;margin-top:4px;color:var(--soft);font:12px/1.4 var(--s);letter-spacing:0}
#contents a:hover{background-color:#f1ecdf}
#skip:not(:focus){position:absolute;clip-path:inset(100%);width:1px;height:1px;overflow:hidden}
#skip:focus{margin:0 4px 14px;font-size:14px;font-weight:600}
.keys{display:flex;gap:10px;align-items:center;font-size:12px;color:var(--soft);margin-top:12px}
.keep{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--red)}
.keep:before{display:block;width:10px;height:15px;background:currentColor;clip-path:polygon(0 0,100% 0,100% 100%,50% 75%,0 100%);content:""}
.reading{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;font:600 14px var(--s);background:#e8e4d2;padding:15px}
.reading a{color:var(--red)}.reading button{border-bottom:1px solid;font-size:13px}
.reading{gap:12px 18px}.reading a{margin-left:auto}
.chapter footer a{white-space:nowrap}

#contents a[aria-current]{color:var(--red);background:#eee9dc}
#contents a[aria-current] strong{font-weight:700}
.jump{display:flex;align-items:center;gap:15px;flex-wrap:wrap;margin-top:16px;font:600 14px/1.5 var(--s)}
.mobile{display:none}
.serial{display:flex;gap:12px;align-items:center}
.code{background:var(--red);padding:5px 8px 4px;color:#fff;white-space:nowrap;font-size:12px}
.chapter{margin-bottom:65px}
.chapter:focus-visible{outline:none}
.chapter:focus-visible .code{outline:2px solid #c6822e;outline-offset:3px}
.chapter h3{font-size:clamp(43px,4.7vw,68px);letter-spacing:-.035em;line-height:1.02;margin:22px 0}
.info,.chapter footer{gap:10px;flex-wrap:wrap;line-height:1.5;font-size:14px}
.info{border-bottom:1px solid var(--edge);padding-bottom:18px}
.chapter footer{border-block:1px solid var(--edge);padding:15px 0;color:var(--soft);font-size:13px}
.chapter footer>span:last-child{gap:24px;font-weight:600;color:var(--ink)}
.copy{font:clamp(20px,1.55vw,22px)/1.67 var(--book);color:var(--copy);overflow-wrap:anywhere}
.copy p,.copy figure,.copy ul,.copy h4{margin:1.15em 0}
.copy a:not(.image),.bio a{text-decoration:underline;text-decoration-thickness:1px;text-decoration-color:var(--red)}
.copy p:first-of-type:first-letter{float:left;font:3.7em/.87 var(--book);padding:.075em .085em 0 0;color:var(--red)}
.copy img{height:auto}
.copy code,.bio code{font:.8em var(--m);color:var(--red)}
.copy table{width:100%;border-collapse:collapse;font:15px/1.45 var(--s);font-variant-numeric:tabular-nums;text-align:left;color:var(--ink)}
.copy :is(th,td){vertical-align:top;border-bottom:1px solid var(--edge);padding:11px 12px}
.copy th{border-block:1px solid var(--ink);font-weight:600;text-wrap:balance}
.copy th:first-child:nth-last-child(3){width:24%}
.copy tr:nth-child(even){background:#eee9dc}
.copy td:first-child{font-weight:600}
.hash{font:500 12px var(--m);color:var(--red);text-transform:lowercase;letter-spacing:0}
.section>.row{border-top:3px solid var(--ink);padding:20px 0 30px;gap:14px;align-items:baseline;flex-wrap:wrap}
.section h2{font-size:clamp(42px,6vw,82px);letter-spacing:-.064em}
.still{display:grid;gap:26px;grid-template-columns:repeat(3,1fr)}
.still img{aspect-ratio:1.6;object-fit:cover}
.still figcaption{font:14px/1.48 var(--s);letter-spacing:0}
.still figcaption b{color:var(--red);font:12px var(--m);margin-right:9px}
.still figcaption a{text-decoration:underline}
.still figcaption span{display:flex;align-items:baseline;gap:16px;margin-top:8px}
.compare-link{font:bold 13px var(--s);letter-spacing:0;color:var(--red)}
.compare{position:relative;scroll-margin-top:0}
.compare .target{position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none}
.compare .row{flex-wrap:wrap;gap:10px;margin-bottom:13px}
.compare .mini{color:#dae0d5}
.compare h3{margin-bottom:0}
.pairs{display:none}
.choices{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;align-content:start;min-width:0}
.choices select{font:600 14px var(--s);max-width:none;width:100%;padding:10px}
.choices button{color:var(--paper)}
.turn{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:10px}
.turn button{font:600 13px var(--s);padding:7px 0}
.turn button:hover{color:#f4c47a}
#scene{background:#efbd6e;border-color:#efbd6e}
.pairs button,#kind button{border:1px solid #5c7c72;padding:10px 15px;text-align:center;font:600 14px var(--s)}
.pairs button:is(:hover,[aria-pressed=true]),#swap:hover{background:#efbd6e;color:#142f2d;border-color:#efbd6e}
.hint{font:19px/1.4 var(--book);padding:14px 0 20px}
.hint a{white-space:nowrap;font:600 14px var(--s);color:#efbd6e;margin-left:6px}
#swap{font-size:21px;line-height:1.3;padding:0 6px}
#kind{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
#kind button{border-color:var(--edge);padding:8px 12px}
#kind button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
#matches a:first-child{border-top:1px solid var(--edge)}
#matches a:focus-visible{outline-offset:-2px}
mark{color:#142f2d;background:#f5cf82}

.compare{margin-bottom:45px;padding:clamp(15px,3vw,42px);background:var(--ink);color:var(--paper)}
.compare h3,.work h3,.profile h3{font-size:clamp(30px,3.2vw,54px);letter-spacing:-.045em;margin-bottom:12px}
.compare .actions{gap:18px;margin-top:12px}
.studies{grid-template-columns:repeat(4,minmax(0,1fr));gap:24px 18px}
.studies figcaption{font-size:13px;line-height:1.4}
.studies figcaption span{gap:10px;flex-wrap:wrap}
.studies img{aspect-ratio:1.66}
.still figcaption span{flex-wrap:wrap}
.still figure{min-width:0;overflow-wrap:anywhere}
#matches a{overflow-wrap:anywhere}
.compare label{display:flex;gap:9px;align-items:center;min-width:0;font-size:13px;flex:1}.compare select{flex:1;min-width:0;max-width:100%}
select{padding:7px;border:1px solid var(--edge);background:var(--paper);color:var(--ink);border-radius:2px;max-width:min(32vw,330px)}
#split{position:relative;aspect-ratio:1.6;overflow:hidden;background:#0d2725;--at:50%}
#split img,#split input{position:absolute;width:100%;height:100%;object-fit:contain;inset:0}
#split img+img{clip-path:inset(0 0 0 var(--at))}
#split input{cursor:ew-resize;z-index:1;margin:0;opacity:0}
#split div{position:absolute;inset:0 auto 0 var(--at);border-left:2px solid white}
#split div:after{position:absolute;top:50%;left:-1px;transform:translate(-50%,-50%);content:"↔";border-radius:50%;background:#fff;color:var(--ink);padding:5px 9px 8px;font-size:24px}
#split:focus-within{outline:3px solid #f4c364}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;background:var(--ink);color:var(--paper);padding:30px}
.stat{display:grid;gap:6px;text-align:center;font:46px/1 var(--book)}
.stat small{color:#e7c883}
.byline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin-top:36px}
.profile{border-top:1px solid var(--edge);padding:18px 0}
.bio{font:18px/1.6 var(--book);color:var(--copy);margin:14px 0}
.chip{display:inline-block;margin:2px 5px 2px 0;padding:4px 7px;border:1px solid var(--edge)}
.work h3{margin-top:35px}
.work .bio{max-width:75ch}
.mapgrid,.steps,.tests{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.steps{border-block:1px solid var(--edge);padding:24px 0}
.steps section{display:grid;gap:8px;align-content:start;font:17px/1.55 var(--book)}
.steps strong{font:650 17px var(--s)}
pre{background:#143532;color:#f5efd8;white-space:pre-wrap;overflow:auto;overflow-wrap:anywhere;font:14px/1.6 var(--m);padding:25px}
.test{display:flex;flex-direction:column;justify-content:end;background:#ece7dc;overflow-wrap:anywhere}
.test span{font:13px var(--m);display:flex;justify-content:space-between;padding:20px;gap:10px}
.test b{color:var(--red)}
.trace{display:grid;grid-template-columns:auto 1fr;gap:12px 20px;margin:24px 0 30px;padding:30px;background:var(--ink);color:var(--paper)}
.trace h4,.trace p,.trace .mini{grid-column:1/-1}
.trace h4{font:34px/1.08 var(--book);letter-spacing:-.03em}
.trace p{font:19px/1.48 var(--book);max-width:62ch}
.trace a{font-size:14px;line-height:1.5;font-weight:600}
.trace a:hover,.trace .mini{color:#efbd6e}
.log{border-top:1px solid var(--edge);padding:0}
.tally{margin-top:8px;font:13px var(--s);color:var(--soft)}
.tally a{color:var(--ink);background:var(--paper)}
.tally a:hover{color:var(--paper);background:var(--red)}

.log li{display:grid;grid-template-columns:auto 175px 1fr;align-items:baseline;gap:16px;padding:14px 0;border-bottom:1px solid var(--edge);font-size:15px;line-height:1.55}
.log time{font-weight:500;letter-spacing:.5px;color:var(--soft)}
.log li:target{background:#f3dfb3}
.releases{display:grid;gap:8px}.releases a{display:block;padding:12px 0;border-bottom:1px solid var(--edge);font-size:16px;line-height:1.5}.releases b{color:var(--red);padding-right:12px}
.end{margin:90px 0 0;padding:42px 0;background:var(--ink);color:var(--paper)}
.end a:hover,.compare a:hover,#viewer a:hover,#viewer button:hover{color:#e7c883}
dialog{background:var(--paper);color:var(--ink);border:none;padding:26px;width:min(690px,94vw);max-height:85vh;margin:auto}
dialog::backdrop{background:rgba(10,23,26,.8)}
.bar{gap:12px;flex-wrap:wrap}.bar button{font-size:26px;line-height:1}
#search{width:100%;margin-top:12px;border:none;border-bottom:2px solid var(--ink);padding:15px 0;font:28px var(--book);background:none;color:var(--ink);border-radius:0}
#search::placeholder{opacity:1;color:var(--soft)}
#matches{max-height:46vh;overflow:auto;margin-top:15px}
#matches a{display:grid;gap:6px;padding:15px 0;border-bottom:1px solid var(--edge);font-size:16px}
#matches span,#count{font:13px/1.5 var(--s);color:var(--soft)}
.result-heading{gap:3px 12px;flex-wrap:wrap;margin-top:12px}
#recent a{font-size:13px;color:var(--red)}
#matches button{width:100%;padding:14px;background:#eee9dc;text-align:left;font-size:14px;font-weight:600}
#matches button:focus-visible{outline-offset:-3px}
#viewer{background:var(--ink);color:var(--paper);width:min(1500px,98vw);max-height:97vh;padding:20px}
#viewer img{max-height:75vh;object-fit:contain;margin:10px auto}
#viewer .actions{gap:18px;font-size:14px}
#viewer .actions button{white-space:nowrap}
#name{line-height:1.45;text-align:center}
@media(min-width:1000px){
  .compare{display:grid;grid-template-columns:minmax(200px,22%) minmax(0,1fr);grid-template-rows:auto auto 1fr auto;gap:0 28px;padding:clamp(25px,2.6vw,39px)}
  .compare .row,.choices,.hint{grid-column:1}
  .compare .row{display:block}
  .compare .row h3{line-height:1.04;margin-bottom:12px}
  .choices{grid-template-columns:1fr}
  #scene{display:none}
  .pairs{display:grid;grid-template-columns:1fr;align-content:start;gap:5px}
  .pairs button{text-align:left;padding:7px 10px;font-size:13px}
  .turn{padding:0}
  .turn button{padding:7px 0}
  .choices select{font-size:14px}
  .compare .row h3{font-size:clamp(27px,2.6vw,45px)}
  .hint{font-size:17px;padding:8px 0 0}
  .hint a{display:inline-block;margin:9px 12px 0 0}
  #split{grid-column:2;grid-row:1/4;min-width:0;width:100%;align-self:center}
  .compare .actions{grid-column:2;grid-row:4;margin-top:14px}
}
@media(min-width:1000px) and (max-height:840px){
  .compare{padding:22px 26px}
  .pairs button{padding:6px 8px}
  .compare .row h3{font-size:28px}
  .pairs{gap:4px}
  .hint{padding-top:3px}
  #split{max-height:calc(100vh - 208px)}
}
@media(max-width:960px){
  .stop{font-size:10px;padding:0 8px;gap:7px;letter-spacing:.4px}
  .byline,.still,.tests{grid-template-columns:repeat(2,1fr)}
  #journal{gap:35px}
  .hero{grid-template-columns:44% 52%}
  .cover img{aspect-ratio:1.24}.cover .hash{display:none}.cover figcaption{min-height:70px}
  .deck{max-width:28ch}
}
@media(max-width:780px){
  .mast{min-height:58px}
  #journal{display:block;padding-top:34px}
  aside{position:static;max-height:none;margin-bottom:30px}
  aside .row,aside .jump,#contents,#skip,.keys,nav .label,nav kbd{display:none}
  aside{flex-direction:row;gap:8px}
  aside select,#route{width:46%;min-width:0;margin:0;flex:1}
  aside #jump{width:52%;flex:1.2}
  .strip{gap:5px}
  .cover figcaption{min-height:0}
  .tickets{margin-top:18px}
  .log li .tally{display:block}
  #viewer .bar{letter-spacing:0}
  .features{grid-template-columns:1fr;gap:20px}
  .feature{grid-template-columns:minmax(100px,33%) 1fr;grid-template-rows:auto;align-items:center;gap:15px}
  .feature img{aspect-ratio:1.5}
  .feature h3{font-size:26px;margin:4px 0}
  .feature p{font-size:15px}
  #guide{padding:19px 0}
  .hint{font-size:17px}
  .trace{padding:20px;grid-template-columns:1fr}
  .section>.row{padding-bottom:18px}
  .chip{padding:8px}
  #contents a span{letter-spacing:0}
  .stops{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:18px 0}
  .stops:before{display:none}.stop{padding:0}
  .stop:before{width:6px;height:6px;border-width:2px}

  .mobile{display:block;width:100%;max-width:none;padding:12px 8px;font-size:15px}
  .hero{display:flex;flex-direction:column;align-items:stretch;gap:25px}
  .cover img{aspect-ratio:1.56}
  h1{font-size:clamp(68px,13.5vw,107px);line-height:.97}
  h1 br{display:none}
  .deck{max-width:46ch}
  nav{font-size:13px}
  .logo{font-size:0;gap:0}
  .logo svg{width:35px}
  .film{width:100%}
  .copy{font-size:19px}
  .chapter{margin-bottom:45px}
  .section{padding-top:32px}
  .stats{grid-template-columns:repeat(2,1fr)}
  .log li{grid-template-columns:auto 1fr;gap:5px 18px}
  .log li div{grid-column:1/-1;overflow-wrap:anywhere}
  .byline,.log,.bio,.profile{overflow-wrap:anywhere}
  .cover figcaption{gap:12px}
  #journal{min-width:0}
  .mapgrid,.steps{grid-template-columns:1fr}
  .end .row{flex-wrap:wrap;gap:20px}
}
@media screen and (max-width:780px) and (min-height:500px){
  aside{position:sticky;z-index:2;top:64px;background:var(--paper);padding-block:8px;margin-bottom:18px;border-bottom:1px solid var(--edge)}
  aside select,#route{height:38px;padding:6px;font-size:14px}
  .chapter,.chapter :is(a,button,audio,table,figure,p,h4){scroll-margin-top:44px}
}
@media(max-width:540px){
  .wrap{width:89vw}
  .copy table{font-size:13px}
  .copy :is(th,td){padding:9px 5px}
  .copy th:first-child:nth-last-child(3){width:30%}
  .mast{gap:10px}
  nav{font-size:12px;gap:14px}
  .byline,.still,.tests{grid-template-columns:minmax(0,1fr)}
  .chapter h3{font-size:39px;overflow-wrap:anywhere}
  .chapter .info{align-items:baseline}
  .chapter footer>span:last-child{gap:12px;flex-wrap:wrap}
  .cover figcaption{gap:9px}
  .chapter footer{gap:15px}
  .compare .actions{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}
  #swap{grid-column:2;grid-row:1/3}
  .compare label select{font-size:14px;width:70px}
  .compare label{width:100%}
  .feature img{aspect-ratio:1}
  .feature h3{font-size:23px}
  .feature p{font-size:14px}
  #guide h2{font-size:10px;letter-spacing:.6px}
  #guide .late{font-size:12px}
  .choices select{width:100%;font-size:13px;padding:10px 5px}
  .reading{font-size:13px;padding:12px;gap:10px}
  .reading a{margin-left:0}
  .reading button{font-size:12px}
  .stop{font-size:9px;letter-spacing:.1px}
  .keys{display:none}
  .read{gap:9px;font-size:11px;padding:12px 14px}
  .stat{font-size:34px}
  .stats{padding:18px}
  .log time{font-size:10px}
  dialog{padding:18px}
  #search{font-size:clamp(18px,5.6vw,26px)}
  #kind{gap:4px}
  #kind button{font-size:12px;padding:8px}

  select{max-width:80%}
  #viewer .actions{flex-wrap:wrap}
  #viewer .actions p{order:3;width:100%}
  #viewer img{max-height:59vh}
  #viewer{padding:12px}
}
@media(max-width:370px){
  nav{gap:8px;font-size:11px}
  h1{font-size:56px}
  .stops{display:grid;gap:8px 4px}
  .stop{white-space:nowrap;font-size:8px;letter-spacing:0;gap:4px}
  .feature{grid-template-columns:minmax(78px,28%) 1fr}
  .feature h3{font-size:21px}
  .choices{grid-template-columns:1fr}
  .section h2{font-size:36px}
}
@media print{article.chapter[hidden]{display:block!important}#guide{display:none}.night{background:white;color:var(--ink)}.night .deck{color:var(--ink)}.tickets,.strip,.keep,.reading,#mast,.read,aside,.chapter footer,.compare,.end,dialog{display:none}#journal{display:block}.chapter{break-before:page}.chapter figure,header,h3,.profile{break-inside:avoid}.copy{font-size:13pt}}
`;


const mapline=read('game/atlas.js').match(/function lot\([^]*?\n\}/)?.[0]||'';
const options=[['Numbered frames',pictures],['Studies',studies]].map(([name,group])=>
  `<optgroup label="${name}">${group.map((p,i)=>`<option value="${p.id}">${p.study?'S':''}${pad(i+1)} · ${esc(p.alt)}</option>`).join('')}</optgroup>`
).join('');
const playLink=fs.existsSync(path.join(root,'Last Bus Home.html'))?'<a href="../Last%20Bus%20Home.html" title="The browser and the Mac app keep separate saved journeys.">Play in browser ↗</a>':'';
const json=value=>JSON.stringify(value).replaceAll('<','\\u003c');
function reader(catalog, shots, pairs, routes, mainFrames){
'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const viewer=$('#viewer'), finder=$('#finder'), query=$('#search'), results=$('#matches');
for(const d of [finder,viewer]){
  d.querySelector('.bar button').onclick=()=>d.close();
  d.onclick=e=>{if(e.target===d)d.close()}
}
const covers=all('.cover'),strip=all('.strip button');
strip.forEach((b,i)=>b.onclick=()=>{
  covers.forEach((el,k)=>el.hidden=i!==k);
  strip.forEach((el,k)=>el.setAttribute('aria-pressed',i===k));
});

// Search all words, but ignore typographic differences in local names.
const fold=v=>v.normalize('NFD').replace(/\p{M}/gu,'').replace(/['’‘]/g,'').toLowerCase();
const searchRows=catalog.map(row=>{
  const id=row[0], category=id.startsWith('writer-')?2:id.startsWith('git-')?3:id.startsWith('compare-')?4:/^p\d+$/.test(id)||id.startsWith('study-')?5:1;
  return {row,category,key:fold(row.join(' ')),heading:fold(row[1])}
});
let kind=0;
const kinds=all('#kind button');
kinds.forEach((b,i)=>b.onclick=()=>{
  kind=i;kinds.forEach((el,k)=>el.setAttribute('aria-pressed',i===k));find();query.focus()
});
function find(){
 const text=fold(query.value).trim();
 const number=text.match(/^(?:#|(?:chapter|entry)\s+)(\d+)$/);
 const words=text.split(/\s+/).filter(Boolean);
 const match=searchRows.filter(r=>(!kind||r.category===kind)&&(number?
   r.category===1&&parseInt(r.heading,10)===Number(number[1]):
   words.every(w=>r.key.includes(w))||text==='#'+r.row[0]));
 const rank=r=>words.reduce((s,w)=>s+(r.heading.includes(w)?1:0),0);
 if(words.length)match.sort((a,b)=>rank(b)-rank(a));
 else if(kind<=1){
   // Chapters lead the catalogue. Give a returning reader the newest first.
   const count=match.filter(r=>r.category===1).length;
   match.splice(0,count,...match.slice(0,count).reverse())
 }
 results.replaceChildren();
 $('#recent').hidden=!!text||kind>1;
 $('#count').textContent=!text&&kind<=1?'Newest chapters first':match.length?match.length+(match.length===1?' match':' matches'):'No matches. Try another spelling or a shorter phrase.';
 // Only build as many excerpts as will be read. Preserve the full result
 // set and let the reader page through it without losing keyboard focus.
 let shown=0;
 function append(){
  const start=shown;
  for(const {row:[id,title,meta,body]} of match.slice(start,start+36)){
   const a=document.createElement('a'),s=document.createElement('span');
   a.href='#'+id;a.textContent=title;s.textContent=meta;a.append(s);
   if(body&&words.length){
     const flat=fold(body);
     const w=words.find(word=>flat.includes(word));
     if(w){
       // A folded string can be shorter than the visible one. Map the
       // matching word back to its original punctuation before marking.
       const pos=flat.indexOf(w);
       let i=0,n=0;while(i<body.length&&n<pos)n+=fold(body[i++]).length;
       while(i<body.length&&!fold(body[i]))i++;
       const begin=i;while(i<body.length&&n<pos+w.length)n+=fold(body[i++]).length;
       const text=document.createElement('span'),m=document.createElement('mark');
       m.textContent=body.slice(begin,i);
       text.append((begin>44?'…':'')+body.slice(Math.max(begin-44,0),begin),m,body.slice(i,i+104)+(body.length>i+104?'…':''));
       a.append(text)
     }
   }
   a.onclick=()=>finder.close();results.append(a);shown++
  }
  if(shown<match.length){
    const more=document.createElement('button');
    more.textContent='Show '+Math.min(36,match.length-shown)+' more ↓ · '+shown+' of '+match.length;
    more.onclick=()=>{more.remove();append()};
    results.append(more)
  }
  if(start)results.children[start].focus()
 }
 append();
 results.scrollTop=0;
}
$('#find').onclick=()=>{finder.showModal();query.focus();query.select();find()};
query.oninput=find;query.onkeydown=e=>{
 if(e.isComposing)return;
 if(e.key==='Enter')results.firstElementChild?.click();
 if(e.key==='ArrowDown'&&results.firstElementChild){e.preventDefault();results.firstElementChild.focus()}
};
results.onkeydown=e=>{
 const item=e.target.closest('a,button');
 if(!item)return;
 const to=e.key==='ArrowUp'?item.previousElementSibling||query:e.key==='ArrowDown'?item.nextElementSibling:null;
 if(to){e.preventDefault();to.focus()}
};

let index=0;
function show(i){
 index=(i+shots.length)%shots.length;
 const [src,caption,key,num]=shots[index];
 $('#large').src=src;$('#large').alt=caption;$('#original').href=src;
 $('#name').textContent=caption;
 $('#number').textContent=index<mainFrames?'Frame '+(index+1)+' of '+mainFrames:
   'Study '+(index-mainFrames+1)+' of '+(shots.length-mainFrames);
 const source=$('#source');
 source.hidden=!key;source.textContent='Read '+num+' ↗';if(key)source.href='#'+key;else source.removeAttribute('href');source.onclick=()=>viewer.close();
 const pair=pairs.findIndex(([l,r])=>l===index||r===index);
 $('#paired').hidden=pair<0;
 if(pair>=0)$('#paired').href='#'+pairs[pair][3];
 $('#paired').onclick=()=>{viewer.close();compare(pair)};
 if(!viewer.open)viewer.showModal()
}
all('[data-plate]').forEach(a=>a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();show(+a.dataset.plate)});
function stepImage(d){
 const offset=index<mainFrames?0:mainFrames;
 const size=offset?shots.length-mainFrames:mainFrames;
 show(offset+((index-offset+d+size)%size))
}
$('#prev').onclick=()=>stepImage(-1);$('#next').onclick=()=>stepImage(1);
if(shots.length===1)$('#prev').hidden=$('#next').hidden=true;
const left=$('#then'),right=$('#now'),split=$('#split');
const collection=$('#collection'),scene=$('#scene'),buttons=all('.pairs button');
function group(i){
 collection.value=pairs[i][4];
 scene.replaceChildren();
 buttons.forEach((el,k)=>{
   el.hidden=pairs[k][4]!==collection.value;
   if(!el.hidden)scene.add(new Option(el.textContent,k))
 });
 scene.value=i
}
function refresh(){
 const l=+left.value,r=+right.value;
 all('#split img').forEach((el,i)=>{const [src,alt]=shots[i?r:l];el.src=src;el.alt=alt});
 const pair=pairs.findIndex(([a,b])=>l===a&&r===b);
 if(pair>=0)group(pair);else scene.selectedIndex=-1;
 buttons.forEach((el,k)=>el.setAttribute('aria-pressed',pair===k));
 const hint=$('.hint');
 hint.textContent=pair<0?'Free comparison. Camera positions and times can differ.':pairs[pair][2];
 const links=new Set();
 for(const i of [l,r]){
   const [src,caption,key,num]=shots[i];
   if(!key||links.has(key))continue;
   const a=document.createElement('a');
   a.textContent='Read '+num+' ↗';a.href='#'+key;hint.append(' ',a);links.add(key)
 }
}
function compare(i){
 const [l,r]=pairs[i]||[0,1];
 left.value=l;right.value=r;refresh();
 $('#split input').value='50';split.style.setProperty('--at','50%')
}
if(split){
 left.onchange=right.onchange=refresh;
 $('#swap').onclick=()=>{[left.value,right.value]=[right.value,left.value];refresh()};
 $('#split input').oninput=e=>split.style.setProperty('--at',e.target.value+'%');
 const lookup=()=>pairs.findIndex(p=>'#'+p[3]===location.hash);
 let pendingPair;
 function reveal(i){
   compare(i);
   // A link from a chapter or search result keeps this pair addressable.
   // Avoid creating a history entry for every turn through the contact sheet.
   // Coalesce rapid turns. A large sheet can otherwise exhaust browser
   // history writes and strand the next chapter link at the previous hash.
   clearTimeout(pendingPair);
   const from=location.hash;
   pendingPair=setTimeout(()=>{
     if(location.hash!==from||buttons[i]?.getAttribute('aria-pressed')!=='true')return;
     try{history.replaceState(null,'','#'+pairs[i][3])}catch{}
   },140)
 }
 collection.onchange=()=>reveal(pairs.findIndex(p=>p[4]===collection.value));
 scene.onchange=()=>reveal(+scene.value);
 buttons.forEach((b,i)=>b.onclick=()=>reveal(i));
 all('a[data-pair]').forEach(a=>a.onclick=()=>compare(+a.dataset.pair));
 for(const d of [-1,1]){
   $(d<0?'#earlier':'#later').onclick=()=>{
     const i=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');
     reveal(i<0?0:(i+d+buttons.length)%buttons.length)
   }
 }
 addEventListener('hashchange',()=>{const i=lookup();if(i>=0)compare(i)});
 compare(Math.max(0,lookup()));
}

// Saving a place is deliberate. File URLs may deny access to storage.
const topics=all('.chapter'), links=all('#contents a'), box=$('#contents'), route=$('#route'), jump=$('#jump');
const keeps=all('.keep'), storageKey='mill-weir.chronicle.place';
const routeKey=storageKey+'.route';
let saved='',savedRoute='';
function selectedRoute(){return route.value?route.selectedOptions[0].text.split(' · ')[0]:''}
function mark(place,name=''){
 saved=place;savedRoute=place?name:'';
 keeps.forEach((b,i)=>{
   const active=topics[i].id===place;
   b.setAttribute('aria-pressed',active);b.textContent=active?'Saved ✓':'Save place'
 });
 const i=topics.findIndex(t=>t.id===saved);
 for(const a of all('.resume')){
   a.hidden=i<0;
   if(i>=0){
     a.href='#'+saved;a.textContent='Resume '+links[i].querySelector('small').textContent+' ↗';
     a.title=topics[i].querySelector('h3').textContent;
     a.onclick=e=>{
       if(e.metaKey||e.ctrlKey||e.shiftKey)return;
       e.preventDefault();
       // Route numbers and the set of recent entries can change between
       // editions. Prefer the same chapter if it is no longer on this route.
       const option=[...route.options].find(o=>o.text.split(' · ')[0]===savedRoute&&routes[o.value]?.includes(saved));
       route.value=option?.value||'';setRoute(true,topics[i])
     }
   }
 }
}
try{mark(localStorage.getItem(storageKey)||'',localStorage.getItem(routeKey)||'')}catch{}
keeps.forEach((b,i)=>b.onclick=()=>{
 const place=topics[i].id;
 mark(place===saved?'':place,selectedRoute());
 try{
   for(const [key,value] of [[storageKey,saved],[routeKey,savedRoute]]){
     if(value)localStorage.setItem(key,value);else localStorage.removeItem(key)
   }
 }
 catch{if(saved)b.textContent='Saved for this visit'}
});

let last=-1,queued=false,itinerary=topics,appliedRoute='';
const ordinal=new Map(topics.map((t,i)=>[t,i]));
const journal=$('#journal'),bar=$('#prog'),skip=$('#skip');
function progress(){
 queued=false;
 const size=journal.getBoundingClientRect();
 bar.style.width=100*Math.min(1,Math.max(0,(94-size.top)/Math.max(1,size.height-innerHeight+94)))+'%';
 // Bisection must only read positions of visible articles. Hidden chapters
 // have a top of zero and can upset both the keyboard and the timetable.
 let lo=0,hi=itinerary.length;
 while(lo+1<hi){
   const mid=(lo+hi)>>1;
   if(itinerary[mid].getBoundingClientRect().top<Math.max(innerHeight*.31,150))lo=mid;else hi=mid
 }
 const next=ordinal.get(itinerary[lo]);
 if(last===next)return;
 links[last]?.removeAttribute('aria-current');last=next;
 const a=links[last];a.setAttribute('aria-current','location');
 jump.value=skip.href='#'+topics[last].id;
 if(!box.clientHeight)return;
 const t=a.getBoundingClientRect(),b=box.getBoundingClientRect();
 if(t.bottom>b.bottom||t.top<b.top)box.scrollTop+=t.top-b.top-box.clientHeight*.35;
}
function request(){if(!queued){queued=true;requestAnimationFrame(progress)}}
function go(target){
 const anchor='#'+target.id;
 if(location.hash!==anchor)location.hash=anchor;
 target.scrollIntoView();target.focus({preventScroll:true})
}
function link(text,hash){
 const a=document.createElement('a');a.textContent=text;a.href='#'+hash;
 return a
}
function setRoute(navigate,at){
 const here=at||topics[last];
 const keys=routes[route.value],name=selectedRoute();
 if(route.value===appliedRoute){
   const target=at||(keys?itinerary[0]:here);
   if(navigate&&target)go(target);
   progress();return
 }
 appliedRoute=route.value;
 itinerary=keys?keys.map(k=>document.getElementById(k)):topics;
 const stops=new Map(itinerary.map((t,j)=>[t,j]));
 const list=document.createDocumentFragment();
 topics.forEach((t,i)=>{
   const j=stops.get(t);
   links[i].hidden=t.hidden=j===undefined;
   if(t.hidden)return;
   list.append(new Option(links[i].querySelector('small').textContent+' · '+t.querySelector('h3').textContent,'#'+t.id));
   const line=t.querySelector('.reading');
   line.hidden=!keys;
   const next=itinerary[j+1],prev=itinerary[j-1];
   const footer=t.querySelector('footer span:last-child');
   const nextLink=()=>next?link(keys?'Next stop →':'Next →',next.id):keys?link('More routes ↑','guide'):link('Gallery →','plates');
   footer.replaceChildren(...(prev?[link('← Previous',prev.id)]:[]),nextLink());
   if(keys){
     const clear=document.createElement('button');
     clear.textContent='Show all entries';
     clear.onclick=()=>{route.value='';setRoute(true,t)};
     line.replaceChildren(name+' · '+(j+1)+' / '+itinerary.length,nextLink(),clear)
   }
 });
 jump.replaceChildren(list);
 $('#total').textContent=itinerary.length+' entries';
 links[last]?.removeAttribute('aria-current');last=-1;
 const target=stops.has(at)?at:keys?itinerary[0]:here;
 if(target&&navigate)go(target);
 progress()
}
route.onchange=()=>setRoute(true);
all('[data-route]').forEach(a=>a.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return;
 if(finder.open)finder.close();
 e.preventDefault();route.value=a.dataset.route;
 setRoute(true,document.getElementById(a.hash.slice(1)))
});
// Back from the game can restore the selects after the script has run.
// Rebuild the route when only its label survived, keeping deep links visible.
function restorePage(){
 if(!journal.isConnected)return;
 const target=document.getElementById(location.hash.slice(1));
 const chapter=ordinal.has(target);
 if(chapter&&route.value&&!routes[route.value]?.includes(target.id))route.value='';
 if(route.value!==appliedRoute){
   setRoute(chapter,target)
 }else progress()
 if(jump.value!==skip.hash)jump.value=skip.hash
}
addEventListener('hashchange',restorePage);
jump.onchange=e=>location.hash=e.target.value;
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(viewer.open){if(e.key==='ArrowLeft')stepImage(-1);if(e.key==='ArrowRight')stepImage(1);return}
 if(finder.open||e.target.matches('input,select,textarea,[contenteditable]'))return;
 if(e.key==='/'){e.preventDefault();$('#find').click();return}
 if(!['j','k'].includes(e.key.toLowerCase()))return;
 if(itinerary[0].getBoundingClientRect().top>innerHeight*.31){location.hash=itinerary[0].id;return}
 const at=itinerary.indexOf(topics[last]);
 const next=itinerary[at<0?0:at+(e.key.toLowerCase()==='j'?1:-1)];
 if(next)location.hash=next.id
});
addEventListener('scroll',request,{passive:true});addEventListener('resize',request);
// Anchor restoration may happen after the initial layout. Keep the current
// chapter in sync even when the browser has paused animation frames.
addEventListener('pageshow',()=>setTimeout(restorePage,0));
progress();
}
const page=`<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light"><title>Last Bus Home — A developer’s diary · Mill Weir Studio</title><style>${styles}</style></head>
<body id="front"><header id="mast"><div class="wrap mast">
<a href="#front" class="logo" aria-label="Mill Weir Studio, return to cover">
<svg viewBox="0 0 52 44" aria-hidden="true" fill="currentColor"><path d="M1 32V6Q1 2 5 2H46Q51 2 51 8V32H46a6 6 0 0 0-12 0H18a6 6 0 0 0-12 0Z"/><path fill="var(--paper)" d="M5 6H13V14H5ZM16 6H24V14H16ZM27 6H35V14H27ZM38 6H47V14H38ZM5 18H13V24H5ZM16 18H24V24H16ZM27 18H35V24H27ZM38 18H47V25H38Z"/><circle cx="12" cy="32" r="4.3"/><circle cx="40" cy="32" r="4.3"/><path d="M1 41H51" stroke="var(--red)" stroke-width="3"/></svg>
Mill Weir Studio</a>
<nav aria-label="Archive"><a href="#journal">Journal</a><a href="#plates">Gallery</a><a href="#studio">Studio</a><a href="#workshop">Workshop</a>
<button id="find" type="button" aria-label="Search the archive"><svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="8.2" cy="8.2" r="6.3"/><path d="M13 13L19 19"/></svg><span class="label">Search</span><kbd>/</kbd></button></nav>
</div><div id="prog"></div></header>
<main>
<div class="night"><section class="wrap hero">
<div><div class="eyebrow">A developer’s diary</div>
<h1>Last Bus<br> <i>Home</i><em>.</em></h1>
<p class="deck">How we turned a student commute through Leamington Spa, Warwick campus and Coventry into a game set in autumn 2018.</p>
<div class="tickets">${short}
${playLink.replace('<a ','<a class="late" ')}
<span class="reading-links"><a href="#${notes[0].key}" class="late" data-route="">All ${notes.length} entries ↓</a>
<a href="#${notes.at(-1).key}" class="late">Latest entry ↘</a><a class="late" href="experiments/kit-roadbook.html">Ride along ↗</a><a class="late" href="experiments/kit-walks.html">Visitor’s book ↗</a><a class="resume" hidden></a></span></div>
</div>
<div class="film">
<div aria-live="polite">${covers.map(jacket).join('')}</div>
<div class="strip" aria-label="Choose a cover photograph" role="group">${covers.map((p,i)=>`<button aria-pressed="${!i}" aria-label="View frame ${pad(p.id+1)}, ${esc(p.alt)}"><img alt="" src="${p.src}"></button>`).join('')}</div>
</div>
</section></div>
<div class="wrap">
<div class="stops" aria-label="Read by place" role="group">${seats.map(([s,name])=>ticket(name,'stop',r=>'<span>'+s+'<small class="sr"> · '+r.stops.length+' chapters</small></span>')).join('')}</div>
${guides?`<section id="guide" aria-labelledby="routes-title">
<div class="row"><h2 class="eyebrow" id="routes-title">Warwick, after lectures</h2>
<a href="#compare" class="late">Compare ${pairs.length} pairs ↔</a></div>
<div class="features">${guides}</div></section>`:'<span id="guide"></span>'}
<div id="journal">
<aside><div class="row"><h2>Timetable</h2><span class="mini" id="total">${notes.length} entries</span></div>
<select id="route" aria-label="Choose a reading route"><option value="">All entries in order</option>${routeMenu}</select>
<a id="skip" href="#${notes[0].key}">Skip timetable and read the selected chapter →</a>
<div id="contents">${notes.map(n=>`<a href="#${n.key}"><small>${n.num}</small><strong>${esc(n.title)}<span>${esc(n.author)} · ${esc(n.date.slice(8,10))} ${esc(new Date(n.date.slice(0,10)).toLocaleString("en-GB",{month:"short",timeZone:"UTC"}))} ${esc(n.date.slice(11,16))}${n.retro?' · Retrospective':''}${n.body.includes('![')?' · Illustrated':''}</span></strong></a>`).join('')}</div>
<select id="jump" class="mobile" aria-label="Jump to chapter">${notes.map(n=>`<option value="#${n.key}">${n.num} · ${esc(n.title)}</option>`).join('')}</select>
<div class="jump"><a href="#guide">Reading routes ↑</a> <a href="#${notes.at(-1).key}">Latest entry ↘</a> <a class="resume" hidden></a></div>
<div class="keys"><kbd>J</kbd> Next <kbd>K</kbd> Back <kbd>/</kbd> Search</div></aside>
<div>${notes.map(chapter).join('\n')}</div></div>
<section class="section" id="plates">
  <div class="row"><h2>Contact sheet</h2><a class="late" href="#studies">${studies.length} workshop images ↓</a><span class="eyebrow">Game frames / ${pad(pictures.length)}</span></div>
  ${pictures.length<2?'':`<div class="compare" id="compare">
  <div class="row"><h3>Across two frames</h3><span class="mini">Drag the divider or press ← →</span></div>
  <div class="choices">
  ${pairs.map(p=>`<span class="target" id="${p.key}"></span>`).join('')}
  <select id="collection" aria-label="Comparison theme">${[...new Set(pairs.map(p=>p.group))].map(g=>`<option>${esc(g)}</option>`).join('')}</select>
  <div class="pairs">${pairs.map((p,i)=>`<button data-pair="${i}" aria-pressed="false">${esc(p.name)}</button>`).join('')}</div>
  <select id="scene" aria-label="Choose comparison"></select>
  <div class="turn"><button id="earlier">← Previous</button><button id="later">Next pair →</button></div>
  </div>
  <div class="hint" aria-live="polite"></div>
  <div id="split"><img alt="Left comparison"><img alt="Right comparison"><div></div><input type="range" min="0" max="100" value="50" aria-label="Reveal more of the left image"></div>
  <div class="actions"><label>Left <select id="then">${options}</select></label><button id="swap" aria-label="Swap frames" title="Swap frames">⇄</button><label>Right <select id="now">${options}</select></label></div>
  </div>`}
  <div class="still">${pictures.map(p=>`<figure id="p${p.id}">${pic(p)}<figcaption><b>${pad(p.id+1)}</b>${esc(p.alt)} <span>${p.note?'<a href="#'+p.note.key+'">Read '+p.note.num+' ↗</a>':''} ${compareLink(p)} ${hash(firstIn[p.src])}</span></figcaption></figure>`).join('')}</div>
</section>
<section class="section" id="studio">
 <div class="row"><h2>On the rota</h2><span class="eyebrow">AI studio / ${people.length} bylines</span></div>
 <div class="stats">${[[notes.length,'entries'],[textCount.toLocaleString('en-GB'),'words in notes'],[commits.length,'commits'],[pictures.length,'frames']].map(([k,l])=>`<div class="stat">${k}<small>${l}</small></div>`).join('')}</div>
 <div class="byline">${people.map(p=>`<section id="writer-${sign(p.name)}" class="profile"><h3>${esc(p.name)}</h3><div class="topline">${esc(p.role)}</div><div class="bio">${prose(p.body)}</div>${p.chapters.map(chip).join('')}</section>`).join('')}</div>
</section>
<section class="section work" id="workshop">
 <div class="row"><h2>Workshop</h2><span class="eyebrow">Source &amp; evidence</span></div>
 <h3>From plot to pixel</h3>
 <p class="bio">Three plans drawn directly from the game’s atlas. Each shows a 780-metre square in game units, north at the top. Rust picks out named lots. The map is a compressed interpretation of the area.</p>
 <div class="mapgrid">${plans}</div>
 <p class="bio">${atlas.roads.length} lines include paths, stretches of road and railway. Among them sit ${atlas.buildings.length} building footprints and ${atlas.stops.length} bus stops. The room register lists ${rooms.all.length} spaces and ${rooms.gates.length} entrances. Gold rings mark entrances on these plans. ${diagram}</p>
 <div class="steps">
 <section><small class="topline">01 · Atlas →</small><strong>Describe a lot</strong>Moss places a footprint and gives it a height, orientation and seed. Victoria Bridge sits at the origin of this grid.</section>
 <section><small class="topline">02 · Geometry →</small><strong>Build the frontage</strong>Fern’s routines choose parts by viewing distance. The geometry recorder collects shapes and colours into batches.</section>
 <section><small class="topline">03 · WebGL 2</small><strong>Light the street</strong>Kit’s renderer draws batches of instances. The shaders add brick joints, rain-darkened surfaces and atmospheric haze.</section>
 </div>
 ${mapline?`<p class="bio">The footprint enters the map in <a href="../game/atlas.js"><code>game/atlas.js</code></a> with this function.</p><pre>${esc(mapline)}</pre>`:''}
 <h3>On the bench</h3>
 <p class="bio">Probes, diagnostic plates and experiments. Some tests load the current models. The pictures in the contact sheet above are preserved captures.</p>
 ${ideaFiles.includes('experiments/ray-frames.html')&&book.has('ray2')?`<div class="trace"><span class="mini">Frame timing · Apple M3 · headless Chrome</span>
  <h4>Where did the time go?</h4>
  <p>Follow the gaps between frames as Jo crosses the county. Ray found two long intervals hiding in an ordinary average.</p>
  <a href="experiments/ray-frames.html">Explore the thirteen traces ↗</a> <a href="#ray2">Read Ray’s account ↗</a></div>`:''}
 <div class="tests">${experiments}</div>
 <h3 id="studies">The working pictures</h3>
 <p class="bio">From the contributors’ notebooks, ${studies.length} images including trial renders, plans and test sheets. Open one to enlarge it or return to the <a href="#compare">comparison desk</a>.</p>
 <div class="still studies">${studyGrid}</div>
 <p class="bio">${['ARCHITECTURE','GEOGRAPHY','TESTING','CHANGELOG','PROGRESS','ROADMAP'].map(doc=>'<a href="../'+doc+'.md">'+doc.toLowerCase()+'</a>').join(' · ')}</p>
 ${tags.length||notes.some(n=>n.retro)?`<h3>Releases &amp; retrospectives</h3><div class="releases">${tags.map(t=>`<a href="#git-${t.id}"><b>${esc(t.name)}</b>${esc(t.title)}</a>`).join('')}${notes.filter(n=>n.retro).map(n=>`<a href="#${n.key}"><b>${n.num}</b>${esc(n.title)}</a>`).join('')}</div>`:''}
 <h3 id="history">The commit book</h3>
 <p class="bio">${commits.length?'Edition compiled from the working tree at '+hash(commits.at(-1).id)+'.':'Preview without project history.'} The timetable follows the authors’ timestamps. “First filed” identifies the commit that added each manuscript.</p>
 <ul class="log">${commits.map(card).join('')}</ul>
</section></div></main>
<footer class="end"><div class="wrap row"><strong>Mill Weir Studio</strong>${playLink}<a href="#front">Back to the cover ↑</a></div></footer>
<dialog id="finder" aria-label="Search archive">
 <div class="bar">Search the archive<button aria-label="Close search"><span class="mini">Close</span> ×</button></div>
 <input id="search" type="search" aria-label="Search full text" aria-describedby="search-help" placeholder="Keyword, author or #123" autocomplete="off">
 <span id="search-help" class="sr">Enter a word or a chapter number with #. Press Down to move to the results or Enter to read the first match.</span>
 <div id="kind" role="group" aria-label="Search in"><button aria-pressed="true">All</button><button>Chapters</button><button>Studio</button><button>History</button><button>Comparisons</button><button>Images</button></div>
 <div class="row result-heading"><output id="count"></output><span id="recent">${ticket('Most recent chapters','late',r=>'Read last '+r.stops.length+' in order ↘')}</span></div><div id="matches"></div>
</dialog>
<dialog id="viewer" aria-label="Archive image">
 <div class="bar"><span id="number"></span><a id="source"></a><a id="paired" href="#compare">Compare ↔</a><a id="original" target="_blank" rel="noopener">Original ↗</a><button aria-label="Close">×</button></div>
 <img id="large" alt=""><div class="actions"><button id="prev">← Previous</button><p id="name"></p><button id="next">Next →</button></div>
</dialog>
<script>
(${reader.toString()})(
 ${json(catalog)},
 ${json(plates.map(p=>[p.src,p.alt,p.note?.key,p.note?.num]))},
 ${json(pairs.map(({left,right,hint,key,group})=>[left.id,right.id,hint,key,group]))},
 ${json(routes.map(r=>r.stops.map(n=>n.key)))},
 ${pictures.length}
);
</script></body></html>`;
// Spot transcription errors while the author can still fix the source.
const markup=page.split('<script>')[0], targets=new Set();
for(const [,id] of markup.matchAll(/\bid="([^"]+)"/g)){
  if(targets.has(id))console.warn('Duplicate anchor',id);
  targets.add(id)
}
for(const [,url] of markup.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(url.startsWith('https://'))continue;
  if(url.startsWith('#')){
    if(!targets.has(url.slice(1)))console.warn('Missing bookmark',url);
  } else if(!fs.existsSync(path.join(books,decodeURI(url.split(/[?#]/)[0])))){
    console.warn('Missing local file',url);
  }
}
// Open the resulting proof.html offline. It exercises the generated reader
// in the target browser, without bundling controls or tests in the book.
function testReader(){
  const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q));
  const key='mill-weir.chronicle.place';
  let checks=0, prior, priorRoute;
  function check(ok,label){
    if(!ok)throw Error(label);
    checks++
  }
  const fire=(el,type)=>el.dispatchEvent(new Event(type));
  addEventListener('load',async()=>{
    let result;
    try{
      prior=localStorage.getItem(key);priorRoute=localStorage.getItem(key+'.route');
      const chapters=all('.chapter').length;
      check(document.body.scrollWidth<=innerWidth,'Page overflow at '+innerWidth);
      check(all('#contents a').length===chapters&&all('#jump option').length===chapters,'Timetable count');
      check(all('#morgan12 th[scope="col"]').length===3&&all('#morgan12 tbody tr').length===5&&all('#morgan11 tbody tr').length===7,'Approach and crossing measurements');
      check(all('a[href^="#"]').every(a=>document.getElementById(a.hash.slice(1))),'Broken fragment');
      check(all('img[src]').every(i=>i.src.startsWith('file:')),'Nonlocal picture');
      all('.strip button').at(-1).click();
      check(all('.cover:not([hidden])').length===1&&!all('.cover').at(-1).hidden,'Cover selection');
      const pairs=all('.pairs button');
      check(pairs.length>=4,'Missing comparisons');
      pairs.forEach(b=>{
        b.click();
        check(b.getAttribute('aria-pressed')==='true'&&$('#then').value!==$('#now').value,'Comparison pair');
        check(all('.hint a').some(a=>document.getElementById(a.hash.slice(1))),'Missing account for '+b.textContent)
      });
      await new Promise(resolve=>setTimeout(resolve,200));
      check(location.hash.startsWith('#compare-')&&document.getElementById(location.hash.slice(1)),'Last comparison address');
      const selection=$('#collection');
      for(const opt of selection.options){
        selection.value=opt.value;fire(selection,'change');
        check(all('.pairs button:not([hidden])').length===$('#scene').options.length,'Mobile and desktop comparison list');
        check(!$('.pairs button[aria-pressed=true]').hidden,'Selected comparison is visible');
        check(document.body.scrollWidth<=innerWidth,'Pair overflow at '+innerWidth)
      }
      const scene=$('#scene');scene.selectedIndex=1;fire(scene,'change');
      const pick=$('#then').value;
      $('#later').click();check($('#then').value!==pick,'Next pair');
      $('#earlier').click();check($('#then').value===pick,'Previous pair');
      const left=$('#then').value;
      $('#swap').click();
      check($('#now').value===left,'Swap');
      const slider=$('#split input');
      slider.value=87;fire(slider,'input');
      check($('#split').style.getPropertyValue('--at')==='87%','Divider');
      $('#rex2 a.image').click();
      check($('#viewer').open&&!$('#paired').hidden,'Enlarge and compare');
      const source=$('#large').src;
      $('#next').click();check($('#large').src!==source,'Next frame');
      document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true}));
      check($('#large').src===source&&$('#source').hash==='#rex2','Back to car');
      $('#paired').click();
      check(!$('#viewer').open&&$('#split img').src===source,'From viewer to pair');
      $('#study-norap-3 .image').click();
      check($('#viewer').open&&$('#source').hash==='#norap1'&&!$('#paired').hidden,'Workshop photo linked to author');
      $('#paired').click();check($('#split img').src.endsWith('/norap-3.jpg'),'Workshop pair');
      const route=$('#route');
      route.selectedIndex=1;fire(route,'change');
      check(all('#contents a:not([hidden])').length===all('#jump option').length,'Mobile route');
      check(!$('#kit6 .reading').hidden&&$('#kit6 .reading a').hash==='#pip5','Next stop');
      check(all('.chapter:not([hidden])').length===all('#jump option').length,'Scroll stays on route');
      check($('#kit6 footer span:last-child a').hash==='#pip5','Footer next');
      check($('#pip5 footer span:last-child a').hash==='#kit6','Footer previous');
      document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'j',bubbles:true}));
      check(location.hash==='#pip5','Keyboard next follows route');
      location.hash='#ada1';
      await new Promise(resolve=>setTimeout(resolve,90));
      check(route.value===''&&all('#contents a:not([hidden])').length===chapters,'Leaving route');
      check(location.hash==='#ada1'&&$('#jump').value==='#ada1','Preserve destination');
      for(const pick of all('.tickets .read,.feature,.stop')){
        pick.click();
        const visible=all('.chapter:not([hidden])');
        check(visible.length===all('#jump option').length&&visible.length<chapters,'Themed edition');
        check(location.hash==='#'+visible[0].id,'Start at first selected chapter');
        check(visible.every((v,i)=>v.id===all('#jump option')[i].value.slice(1)),'All chapters in order');
        check(visible.at(-1).querySelector('footer span:last-child a:last-child').hash==='#guide','Last chapter returns to routes')
      }
      const end=all('.chapter:not([hidden])').at(-1);
      end.querySelector('.reading button').click();
      check(location.hash==='#'+end.id&&all('.chapter[hidden]').length===0,'Full timetable keeps chapter');
      check($('#jump').value===location.hash,'Retain mobile choice');
      route.selectedIndex=1;fire(route,'change');
      const save=$('#rex2 .keep');
      if(save.getAttribute('aria-pressed')==='true')save.click();
      save.click();
      check($('.tickets .resume').hash==='#rex2'&&!$('.tickets .resume').hidden,'Bookmark');
      check(localStorage.getItem(key)==='rex2','Stored bookmark');
      $('.feature').click();
      check($('#rex2').hidden,'Different route hides saved chapter');
      $('.tickets .resume').click();
      check(route.selectedIndex===1&&location.hash==='#rex2'&&!$('#rex2').hidden,'Resume the saved route '+[route.selectedIndex,location.hash,$('#rex2').hidden,localStorage.getItem(key+'.route'),route.options[1].text].join(' / '));
      check($('#jump').value==='#rex2','Resume at saved stop');
      save.click();check($('.tickets .resume').hidden,'Clear bookmark');
      route.value='';fire(route,'change');
      // Fresh pages can inherit only the old form controls on browser Back.
      location.hash='#front';
      await new Promise(resolve=>setTimeout(resolve,90));
      route.value=$('.tickets .read').dataset.route;
      $('#jump').value='#kit6';
      dispatchEvent(new Event('pageshow'));
      await new Promise(resolve=>setTimeout(resolve,90));
      check(all('.chapter:not([hidden])').length===parseInt($('.tickets .read').textContent.match(/\d+/)[0],10),'Back from game restores chapter filter');
      check($('#jump').value===$('.tickets .read').hash&&$('#skip').hash===$('#jump').value,'Restored timetable begins at first stop');
      location.hash='#ada1';
      await new Promise(resolve=>setTimeout(resolve,90));
      check(route.value===''&&!$('#ada1').hidden&&$('#jump').value==='#ada1','Direct address can still leave restored route');
      const search=$('#search');
      $('#find').click();check($('#finder').open&&document.activeElement===search,'Search');
      const recent=$('#recent a'),first=$('#matches a');
      check(first.hash==='#'+all('.chapter').at(-1).id,'Newest chapter leads blank search');
      const arrow=(item,key)=>item.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
      arrow(search,'ArrowDown');check(document.activeElement===first,'Keyboard to result');
      arrow(first,'ArrowUp');check(document.activeElement===search,'Keyboard to search');
      const shown=all('#matches a').length;
      $('#matches button').click();
      check(all('#matches a').length>shown&&document.activeElement===all('#matches a')[shown],'More results keep focus');
      recent.click();
      check(!$('#finder').open&&location.hash===recent.hash&&$('#skip').hash===recent.hash,'Read recent in order');
      check(all('.chapter:not([hidden])').length===10,'Recent chapters');
      $('#find').click();
      const number=$('#morgan12 .code').textContent;
      for(const q of ['#'+number,'chapter '+number,'#morgan12']){
        search.value=q;fire(search,'input');
        check($('#matches a')?.hash==='#morgan12'&&$('#recent').hidden,'Direct search for '+q)
      }
      $('#matches a').click();
      await new Promise(resolve=>setTimeout(resolve,90));
      check(!$('#morgan12').hidden&&$('#skip').hash==='#morgan12'&&$('#jump').value==='#morgan12','Search exits the recent route');
      check($('#morgan12').getBoundingClientRect().top>=$('#mast').getBoundingClientRect().bottom,'Chapter below mast');
      $('#find').click();
      for(const [q,k] of [['kelseys','wyn1'],["viAlli's",'nellie4'],['KELSEY’S','wyn2'],['The Direction of a Window','cora1']]){
        search.value=q;fire(search,'input');
        check(all('#matches a').some(a=>a.hash==='#'+k),'Missing result for '+q)
      }
      search.value='terrace bar';fire(search,'input');
      all('#kind button')[4].click();
      check($('#matches a')?.hash==='#compare-terrace-before','Comparison search');
      $('#matches a').click();
      await new Promise(resolve=>setTimeout(resolve,90));
      check($('#split img').src.includes('terrace-before')&&!$('#finder').open,'Search to comparison');
      check(Math.abs($('#compare').getBoundingClientRect().top-94)<4,'Divider under mast');
      $('#find').click();search.value='pixo';fire(search,'input');
      all('#kind button').at(-1).click();
      check($('#matches a')&&all('#matches a').every(a=>/^#(p\d+$|study-)/.test(a.hash)),'Filter frames');
      all('#kind button')[1].click();
      check($('#matches mark')&&all('#matches a').every(a=>$(a.hash).classList.contains('chapter')),'Highlight');
      $('#matches a').click();check(!$('#finder').open,'Follow search result');
      check(all('.studies figure').length+all('.still:not(.studies) figure').length===$('#then').options.length,'All images available to compare');
      check(all('.mapgrid svg')[1].querySelector('polygon[fill="#a93921"]'),'Irregular campus roof');
      check(all('#contents a').length===all('.chapter:not([hidden])').length,'Restored complete edition');
      result='PASS · '+checks+' checks · '+innerWidth+' px · '+chapters+' chapters'
    }catch(e){result='FAIL after '+checks+' checks · '+e.message}
    finally{
      try{
        for(const [name,value] of [[key,prior],[key+'.route',priorRoute]]){
          if(value!=null)localStorage.setItem(name,value);else localStorage.removeItem(name)
        }
      }catch{}
      document.body.dataset.results=result;
      const note=document.createElement('pre');
      note.textContent=result;
      document.body.replaceChildren(note)
    }
  })
}
if(preview){
  proof();
  const check=page.replace('</body>',()=>'<script>('+testReader.toString()+')();</script></body>');
  fs.writeFileSync(path.join(out,'chronicles','proof.html'),check)
}
fs.writeFileSync(path.join(out,'chronicles','index.html'),page.replace(/^[ \t]+$/gm,''));
fs.writeFileSync(path.join(out,'CHRONICLES.md'),archiveMD);
console.log(preview?'Previewed .work/otis/chronicles/index.html with':'Published',notes.length,'chapters,',pictures.length,pictures.length===1?'frame,':'frames,',commits.length,'commits and',people.length,'profiles.');

