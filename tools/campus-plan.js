// Rebuild with node tools/campus-plan.js. Test with --check from any directory.
// Giles, Mill Weir Studio. No network requests. Only the launcher supplies game data.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
require('./test-world.js')
const root=path.resolve(__dirname,'..'),target=path.join(root,'CAMPUS-PLAN.html')
const round=n=>Math.round(n*10)/10,pair=p=>[round(p[0]),round(p[1])]
// Plan units match the 0.64x north-up full sheet including Westwood,
// the westernmost Sherbourne block and the A429 approach beyond Gibbet Hill.
const scale=2.75/1.92
const fixed=atlas.fit?.p||((x,y)=>[-995+(x-753.69)*scale,-4680+(y-646.63)*scale])
const [west,north]=fixed(4,108),[east,south]=fixed(1230,1610)
const inside=([x,z])=>x>west&&x<east&&z>north&&z<south
const mean=pts=>pair([0,1].map(i=>pts.reduce((sum,p)=>sum+p[i],0)/pts.length))
const xy=o=>[o.x,o.z]
const buildings=atlas.buildings.filter(b=>inside(xy(b)))
const water=atlas.water.filter(o=>o.points.some(inside))
const places=[]
const centre=(...names)=>buildings.filter(b=>names.includes(b.name)).map(xy)
const point=name=>atlas.pois.filter(p=>p.name===name).map(xy)
const stop=name=>atlas.stops.filter(p=>p.name===name).map(xy)
const edges=pts=>[0,1].map(i=>{const a=pts.map(p=>p[i]);return (Math.min(...a)+Math.max(...a))/2})
const pond=name=>[edges(water.find(o=>o.name===name).points)]
const circle=(...names)=>{
  const r=atlas.roads.find(r=>names.some(name=>r.name===name+' roundabout'))
  return r?[edges(r.points)]:[]
}
const groups=['Academic Square','Library Road','The Piazza','Halls','West & north','Approaches']
// Visual observations of Warwick's June 2024 PDF p1. A common frame in screen
// units. Origin (0,60) in PDF points from top left, 0.64 units per point.
// Halls identified with Warwick Accommodation's 2023 diagram spread, pp4–5.
let group=0
function add(name,x,y,from,note='',pts=centre(name),kind='block'){
  places.push({name,group,plan:[x,y],fixed:pair(fixed(x,y)),from,note,game:pts.length?mean(pts):null,kind})
}
add('Zeeman Building',754,646,'Computer Science','The big lecture theatres are in Zeeman. Mathematical Sciences is the separate Statistics block.')
add('Mathematical Sciences',712,659,'Computer Science','Look for MSB across the narrow gap behind Computing.')
add('Computer Science',731,679,'IMC','Follow the front row from Manufacturing towards Zeeman.')
add('Maths Pond',769,697,'Computer Science','Water between the lawn and the long face of the Digital Laboratory.',pond('Maths Pond'),'water')
add('International Digital Laboratory',778,709,'Maths Pond','Look along the narrow pool from the Digital Laboratory.')
add('IMC',703,709,'Library','International Manufacturing Centre, on the approach from Library Road.')
add('IIPSI',790,660,'Zeeman Building','The compact partner building by the east end of Zeeman.')
add('MEC',829,674,'IIPSI','Materials Engineering Centre by the curve of the perimeter road.')
add('IINM',812,649,'IIPSI','International Institute for Nanocomposites Manufacturing.')
add('Phytobiology Facility',829,708,'International Digital Laboratory')
add('AMMC',810,729,'International Digital Laboratory','Advanced Materials Manufacturing Centre.')
group++
add('Library',672,830,'Warwick Arts Centre','Main block and lobby on the east side of Library Road.',centre('Library','Library main block'))
add('Humanities',722,805,'Library','Includes the seminar wings.',centre('Humanities','Humanities wing','Humanities seminar rooms','Humanities seminars'))
add('Sciences',633,792,'Library','One sample inside the combined science complex. The plan groups several departments here.')
add('Physics',595,790,'Sciences','Approximate western part of the science complex.',centre('Physics'),'area')
add('Engineering',666,765,'Sciences')
add('Ramphal',587,831,'Social Sciences')
add('Social Sciences',632,886,'Library','The sample now averages twelve joined wings around the courts. The entrance lies a little to the northwest.',buildings.filter(b=>b.social===1||b.social===2).map(xy))
add('Modern Records Centre',686,848,'Library','The long wing to the southeast of the main stacks.')
add('WBS teaching rooms',541,847,'Warwick Business School','The southern face of WBS on the west side of the road. The WBS Teaching Centre is a separate wing at Radcliffe.')
add('Library Road bridge',652,811,'Library','The covered link from the Library to Sciences, over the carriageway.',[atlas.central.bridge.slice(0,2)],'bridge')
// Endpoints of a playable street are easy to mistake for building doors.
// Compare only the extremes along the northeast axis.
const roadEnds=atlas.roads.filter(r=>r.name==='Library Road'&&r.kind!=='path').flatMap(r=>r.points).filter(inside).sort(([a,b],[c,d])=>(a-b)-(c-d))
assert(roadEnds.length>=2,'Check the playable limits of Library Road')
add('Library Road south',581,870,'Library Road north','The plan reaches Gibbet Hill Road at the southwest end. The marks compare the main road axis and omit footpath spurs.',[roadEnds[0]],'road end')
add('Library Road north',699,770,'Library Road south','The northern sample sits between Engineering and the Humanities approach.',[roadEnds.at(-1)],'road end')
add('Warwick Business School',525,809,'Ramphal','The plan puts WBS on the other side of Gibbet Hill Road.')
group++
add('Warwick Arts Centre',686,948,'University Interchange','The lot centres include Butterworth Hall and the eastern studio.',centre('Warwick Arts Centre','Butterworth Hall','Arts Centre East'))
add('Senate House',711,904,'Warwick Arts Centre','A connected group with offices facing the square.',centre('Senate House','Student services','Senate offices'))
add('The Oculus',804,930,'Warwick Arts Centre','Check how far east the roof appears from the main square.')
// A closer inset separates the former bus lane, the triangular canopy,
// the player's meeting point and the screen on the Rootes frontage.
const piazza=atlas.roads.find(r=>r.name==='The Piazza')
add('Piazza approach',695,991,'Warwick Arts Centre','The northern pedestrian lane where the path to the screen begins.',[piazza.points[0]],'path')
add('The Piazza',679,1017,'Piazza approach','Canopy area outside Rootes. The game marker is a meeting point partway to the big screen.',point('The Piazza'),'area')
add('Piazza screen',687,1040,'The Piazza','Estimated frontage of Rootes facing the canopy. The game marker uses the screen itself.',[xy(atlas.piazzaArt.screen)],'screen')
add('Students’ Union',736,982,'Warwick Arts Centre','Northern wing by the former bus lane. The Dirty Duck and Copper Rooms have separate access points.')
add('Union South',731,1018,'Students’ Union','South wing by the Rootes steps.')
add('Rootes Building',697,1048,'Students’ Union','This is the building on the square. See Halls for the residences.')
add('Health Centre',850,1011,'Students’ Union')
add('Sports Centre',817,837,'Humanities','Approximate site comparison with the Junction on the later plan. The 2018 game keeps the earlier use.',centre('Sports Centre'),'area')
group++
for(const [name,x,y,from,note] of [
  ['Rootes',720,1091,'Rootes Building','The long runs south and east of Rootes Building.'],
  ['Whitefields',778,996,'Students’ Union'],['Bluebell',799,1110,'Rootes'],
  ['Jack Martin',876,968,'Whitefields'],['Arthur Vick',924,892,'Jack Martin'],
  ['Tocil',885,835,'Arthur Vick'],['Claycroft',916,704,'Tocil'],
  ['Cryfield',555,1126,'Rootes','Broad area only. Three earlier blocks represent Cryfield. The game omits the later townhouses.'],
  ['Sherbourne',204,847,'Lakeside','Northwest of the other two groups.'],
  ['Lakeside',303,900,'Western lake','The residences on the west side of the long lake.'],
  ['Heronbank',354,995,'Lakeside','The long arm of residences running up the southeast shore.'],
  ['Westwood',636,319,'University House','Several distinct courts on the full plan.']
])add(name,x,y,from,note,centre(name),'hall')
group++
add('Scarman',436,756,'Warwick Business School','The centre of five game lots, compared with the main court on the plan.')
add('The Slate',469,851,'Scarman')
add('Radcliffe',521,909,'The Slate','The game marker averages five lots around the court.')
add('WBS Teaching Centre',563,910,'Radcliffe','On the plan this is part of the Radcliffe complex. The game marker uses its easternmost wing.',[centre('Radcliffe').sort((a,b)=>b[0]-a[0])[0]],'area')
add('Western lake',378,932,'The Slate','A single point stands for a long lake with a pronounced bend.',pond('Lakeside'),'water')
add('University House',550,554,'Zeeman Building')
add('Millburn House',662,463,'University House')
add('National Automotive Innovation Centre',622,606,'University House','Site of the Prof. Lord Bhattacharyya Building on the later plan.')
add('Sports and Wellness Hub works',283,1111,'Heronbank','Shown as a building site in October 2018.')
add('Riley Court',756,589,'Zeeman Building')
add('DAC site',819,598,'Riley Court','Site of the later Degree Apprenticeship Centre. The game shows construction hoardings.')
add('Westwood House',636,381,'Westwood')
add('Centre for Lifelong Learning',674,212,'Westwood House')
add('Westwood Music Centre',800,276,'Westwood Teaching Centre')
add('Tennis Centre',528,369,'Arden','Mark on the indoor building. I previously measured the outdoor courts to the west.')
add('Westwood Teaching Centre',767,257,'Westwood','The long teaching range on the north edge of Avon.')
add('EMB',630,395,'Westwood House','Engineering Management Building. The teaching wing has a dogleg facing Kirby Corner Road. The game marker uses the wing by the door.',centre('Engineering Management Building'))
add('Argent Court',867,395,'Millburn House')
add('Avon',749,293,'Westwood Teaching Centre')
add('Arden',585,391,'EMB','Hotel and conference centre in 2018. The 2017 plan names it just east of the Tennis Centre. Purple on the later plan. The game marker is the entrance wing.')
add('WMG Academy',268,313,'Tennis Centre','Across Westwood Way, beyond the playing fields. Distinct from the university’s own WMG teaching and research sites.')
add('The Beehive',34,451,'WMG Academy','On the far west edge of the plan. A future extension beyond the playing fields.')
group++
add('University Interchange',634,974,'Warwick Arts Centre','One playable bus stop stands for the interchange.',stop('University Interchange'),'stop')
add('University roundabout',625,1003,'University Interchange','Across from the south end of the interchange.',circle('University'),'junction')
add('Cryfield roundabout',671,1183,'University roundabout','The turn towards the sports grounds.',circle('Cryfield'),'junction')
add('Cryfield Sports Pavilion',495,1236,'Cryfield roundabout','South of Leighfield Road. The marker represents the site of the pavilion.')
add('Lakeside roundabout',267,1052,'Heronbank','The little island at the turn for Leighfield Road.',circle('Lakeside'),'junction')
add('Gibbet Hill stop',1002,1334,'Gibbet Hill','The roadside stop on the approach from Kenilworth.',stop('Gibbet Hill'),'stop')
add('University House stop',524,516,'University House','The bus calls on Kirby Corner Road.',stop('University House'),'stop')
add('Westwood stop',651,419,'EMB','Near the crossing to Westwood. The game has a single stop for both directions.',stop('Westwood'),'stop')
add('Westwood Heath Road',413,604,'University House','Roundabout at the northwest approach.',circle('Westwood Heath'),'junction')
add('Scarman Road',520,742,'Westwood Heath Road','Gibbet Hill Road junction near WBS.',circle('Scarman'),'junction')
add('Lynchgate Road',893,530,'Zeeman Building','Western roundabout on the southern side of the retail site, by Sir William Lyons Road.',circle('Lynchgate'),'junction')
add('Gibbet Hill',1111,1281,'University Interchange','Life Sciences around the main court. The game marker picks out its entrance wing.',centre('Gibbet Hill'),'area')
add('Medical Teaching Centre',1063,1312,'Gibbet Hill')
add('Warwick Medical School',1150,1304,'Gibbet Hill')
add('Clinical Trials Unit',1082,1354,'Medical Teaching Centre')
add('Biotechnology',1100,1250,'Gibbet Hill','The north range of the Life Sciences site. Department boundaries are approximate.',centre('Biotechnology'),'area')
add('Gibbet Hill pool',1107,1335,'Gibbet Hill','South of the main court.',pond('Gibbet Hill pool'),'water')
add('Kenilworth Road',1179,1572,'Gibbet Hill','A429 roundabout beyond the medical campus.',circle('Gibbet Hill'),'junction')
group++
groups.push('Water & walks')
add('Tocil lake',921,1060,'Arthur Vick','Long curve below Arthur Vick and beside the woods.',pond('Tocil lake'),'water')
add('Bluebell lake',805,1172,'Bluebell','The irregular body of water beyond the residence groups.',pond('Bluebell lake'),'water')
add('Heron footbridge',374,925,'Heronbank','The cross-lake path towards the teaching buildings. Approximate crossing point.',atlas.roads.find(r=>r.name==='Heron footbridge').points,'bridge')
group++
groups.push('Cannon Park')
add('Cannon Park',973,416,'Argent Court','The 2024 index obscures the shops. The 2017 and 2021 maps put the wings east of Argent Court. The game uses this anchor directly. The original arcade is shorter than the complete set of wings.',centre('Cannon Park'),'area')
add('Kirby Corner Road',922,269,'Charter Avenue','Northern roundabout by Westwood, where Lynchgate Road branches off.',circle('Kirby Corner'),'junction')
add('Charter Avenue',957,214,'Kirby Corner Road','Large island northeast of the last Westwood teaching blocks.',circle('Charter Avenue'),'junction')
add('De Montfort Way',1005,509,'Cannon Park','Estimated from the east side of the earlier plan. The 2024 index covers this junction.',circle('De Montfort Way'),'junction')
add('Lynchgate Car Park',856,630,'Claycroft','The angled car park at the end of the spur beside the stream.')
add('Tesco petrol station',913,504,'Lynchgate Road','Compare the little building nearest the road with the kiosk in the game. Six dispensers stand between it and the car park.')
add('Aldi',971,293,'Cannon Park','Broad site by Shultern Lane, estimated from the footprint on the 2021 sheet. The door faces its own car park.',centre('Aldi'),'area')
const model={
  places,groups,
  lots:buildings.map(o=>{
    const c=Math.cos(o.yaw),s=Math.sin(o.yaw)
    const corners=([[-1,-1],[1,-1],[1,1],[-1,1]]).map(([i,j])=>[o.x+(i*o.w*c-j*o.d*s)/2,o.z+(i*o.w*s+j*o.d*c)/2])
    const footprint=o.outline||corners
    assert(footprint.length>=3&&footprint.every(pt=>pt.length===2&&pt.every(Number.isFinite)),o.name+' outline')
    const role=o.west?(['emb','bend','glazing'].includes(o.west)?'EMB':o.west==='house'?'Westwood House':'Arden'):
      o.social===1||o.social===2?'Social Sciences':o.name
    return [o.name||role||'',footprint.map(pair),o.outline?1:0,role||'']
  }),
  roads:atlas.roads.filter(r=>r.points.some(inside)).map(r=>[r.name,r.kind==='path',r.width,r.points.map(pair)]),
  gates:rooms.gates.filter(g=>inside(xy(g))).map(g=>[...pair(xy(g)),g.name]),
  water:water.map(w=>w.points.map(pair))
}
assert.equal(new Set(places.map(p=>p.name)).size,places.length)
for(const p of places){
  assert(places.some(q=>q.name===p.from),'No comparison partner for '+p.name)
  assert(p.plan.every(Number.isFinite)&&(!p.game||p.game.every(Number.isFinite)),p.name)
  if(!['WMG Academy','The Beehive','Cryfield Sports Pavilion'].includes(p.name))assert(p.game,'Missing '+p.name)
}
const data=JSON.stringify(model).replace(/</g,'\\u003c')
const page=String.raw`<!doctype html>
<html lang="en-GB">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>A walk across Warwick · Comparative plans</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f5f2e8;color:#183c3b;font:15px/1.48 -apple-system,BlinkMacSystemFont,sans-serif}
main,header,footer{max-width:1460px;margin:auto;padding:0 4vw}
header{display:flex;align-items:end;justify-content:space-between;gap:1em;margin:26px auto 18px}
h1,h2,h3,p{margin:0}h1,h2,h3{font:normal 2rem/1.11 Georgia,serif;letter-spacing:-.03em}
h1{font-size:clamp(30px,4.8vw,64px)}h3{font-size:1.45rem}small,.k{font:600 11px/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
a{color:inherit;text-decoration-thickness:1px;text-underline-offset:3px}
.layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(276px,25%);column-gap:24px}
nav{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 0;border-top:2px solid;border-bottom:1px solid;margin-bottom:14px}
label{display:flex;gap:8px;align-items:center;font-size:13px}
button,input,select{color:inherit;background:transparent;border:1px solid #97a6a1;border-radius:3px;padding:7px;font:inherit}
button,select{cursor:pointer}button:hover{background:#dbe3d6}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #dd7e4b}
input{width:100%}
figure{margin:0;position:relative;background:#e5e9dc;border:1px solid #a3b1a8;height:clamp(410px,58vh,780px)}
#map{width:100%;height:100%;display:block;overflow:hidden}
#map .spot{cursor:pointer}#map .spot:hover .dot{stroke-width:4}
#compass{position:absolute;top:14px;right:16px;text-align:center;line-height:1.1;pointer-events:none}
#tip{font-weight:600;max-width:88%;position:absolute;pointer-events:none;background:#113b39;color:#fff6e6;padding:5px 10px;font-size:13px;transform:translate(-50%,-120%);text-align:center;border-radius:4px}
#legend{display:flex;gap:14px;flex-wrap:wrap;align-items:center;font-size:13px;padding:6px 0 14px}
i{display:inline-block;width:10px;height:10px;margin-right:5px;background:#145d55;border-radius:50%}.ring{border:2px solid #af3c1b;background:#fff3db}.door{width:8px;height:8px;background:#fff;border:1px solid #274c4c;border-radius:1px}
#rail{display:flex;flex-direction:column;gap:8px}
#list{height:clamp(275px,50vh,714px);overflow:auto;border-block:1px solid #a3b1a8;padding-right:5px}
#list button{display:flex;align-items:center;justify-content:space-between;text-align:left;gap:7px;width:100%;border:0;border-radius:0;font-size:14px;line-height:1.3;padding:8px;border-bottom:1px solid #dddcd0}
#list button[aria-current=true]{background:#145d55;color:white}
#list button span{font:12px ui-monospace,monospace;text-align:right;flex-shrink:0}
#list button:focus-visible{outline-offset:-3px}
#meta{display:flex;align-items:center;justify-content:space-between}
#caption{padding:16px 20px;background:#123e3c;color:#faf4e7;display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px}
#caption h2{margin:4px 0 9px}#caption p{font-size:14px;max-width:60ch}
#stats{border-left:1px solid #82a7a3;padding-left:20px;min-width:175px;font-size:13px}
#stats b{display:block;font-size:17px;color:#ffcd96}
footer{margin-top:22px;margin-bottom:28px}details{border-block:1px solid #9ead9c;padding:12px 0}
summary{cursor:pointer}details p{margin:.8em 0;max-width:95ch}
#byline{display:flex;justify-content:space-between;gap:1em;margin-top:16px;flex-wrap:wrap}
@media(max-width:850px){.layout{display:block}figure{height:50vh;min-height:320px}header{align-items:start;flex-direction:column}nav{gap:6px}
#rail{margin-top:15px}#list{height:245px}h2{font-size:1.5rem}#caption{grid-template-columns:1fr}#stats{padding:7px 0 0;border:0;border-top:1px solid #82a7a3}#stats b{display:inline;margin-left:.5em;font-size:14px}label{flex-wrap:wrap}select{max-width:88vw}}
</style>
<header><div><small>Mill Weir Studio / Field notes &nbsp; 01</small><h1>A walk across Warwick</h1></div><p>October 2018 in the game<br>June 2024 on paper</p></header>
<main>
<nav>
<label>Show <select id="area" aria-label="Area"><option value="-1">All campus</option></select></label>
<label>Scale <select id="scale"><option>Fixed campus grid</option><option>Arts Centre to Zeeman</option><option>Computing to Zeeman</option><option>Arts Centre to Westwood</option><option>Arts Centre to Sherbourne</option></select></label>
<label>Layers <select id="mode"><option>Compare</option><option>Game</option><option>Plan points</option></select></label>
<button id="focus">Zoom to pair</button>
</nav>
<div class="layout">
<section>
<figure>
<svg id="map" role="img" aria-label="North-up comparison of the campus in the game and estimated plan points"></svg>
<small id="compass">N<br>↑</small><div id="tip" hidden></div>
</figure>
<div id="legend"><span><i class="ring"></i>Plan estimate</span><span><i></i>Game centre</span><span><i class="door"></i>Playable door</span><span>Dashed lines join estimates to game centres.</span></div>
<div id="caption" aria-live="polite"><div><small id="kind"></small><h2 id="place"></h2><p id="desc"></p></div><div id="stats"></div></div>
</section>
<aside id="rail">
<div id="meta"><h3>Gazetteer</h3><span id="count" class="k"></span></div>
<input id="search" type="search" placeholder="Search the survey" aria-label="Search places in view">
<label>Order <select id="sort"><option>By neighbourhood</option><option>Largest gap</option><option>Alphabetical</option><option>Plan only</option></select></label>
<div id="list" aria-label="Choose a place"></div>
<p style="font-size:13px">Numbers give the gap between markers in game units, rounded to five. Select a place to compare bearings. Choose Plan only to see sites still missing.</p>
</aside>
</div>
</main>
<footer>
<details><summary>How to read this sheet &nbsp;·&nbsp; evidence and limits</summary>
<p>Giles, comparative cartography. I estimated individual points by eye on the University’s <a href="https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf#page=1">June 2024 campus plan</a>. I checked the purple residential groups against the labels in its <a href="https://warwick.ac.uk/services/accommodation/students/uow_accommodation_brochure_2023_digital.pdf#page=3">2023 accommodation guide</a>. The online references are optional. The drawings here are generated locally. The sheet contains no source artwork.</p>
<p>For Westwood I compared the <a href="https://www.sta.co.uk/wp-content/uploads/2017/07/University-of-Warwick-Main-Campus-Map.pdf#page=1">2017 sheet with Arden labelled</a> and the directory on Warwick’s <a href="https://warwick.ac.uk/fac/sci/statistics/research/crism/workshops/sparse-regression/sparse-regression-booklet.pdf#page=17">2016 statistics workshop map</a>. Turn the 2017 map a quarter turn anticlockwise. It also shows the shopping centre footprint beyond Argent Court. The <a href="https://warwick.ac.uk/fac/sci/statistics/apts/students/weeks-2122/apts-info-pack-warwick_2021_1.pdf#page=4">2021 APTS plan</a> names Cannon Park. Its shopping symbol and the building beside it are different points. I use the approximate middle of the building. The retail site and its northern street now share the campus grid. The walk from Claycroft is interpreted. Matching marks can arise because the game was built from the same plan.</p>
<p>The game layer comes from the launcher. Dark edges are custom building outlines. Other lots use their oriented rectangles. The sheet also shows paths, roads, water and active entry points. Fine architecture and collisions are omitted. A group of lots shares one marker at its average centre. A water body uses the midpoint of its bounding box. Neither point necessarily lands on a usable surface. “Plan only” means this comparison did not find a matching named lot.</p>
<p>North stays at the top. The fixed campus grid applies one scale across all districts with its origin near Zeeman. The other options are experiments. The first place in each pair pins both sheets together. The straight line to the second sets a uniform scale. I leave their angles alone. The second pair can therefore still miss. Switch baselines to see where local stretching or compression changes the comparison. The bearing readout is independent of that scale. A large gap may follow from distant districts being compressed for play.</p>
<p>I checked local building initials against <a href="https://warwick.ac.uk/fac/sci/wmg/about/location-facilities/">WMG’s facilities directory</a>. The Piazza and Benefactors Place sit by the Union and Rootes, as described in <a href="https://warwick.ac.uk/services/foodgroup/about/spaces/">Warwick’s outdoor bookings guide</a>. The screen mark is an interpretation of the Rootes frontage. The dates differ. This sample excludes later construction such as the Faculty of Arts. The eyes of a person arriving by bus, the bearing to the next building and the side of a lake matter more than a numerical score. The plan marks are rough, especially for large groups, and unsuitable for navigation on the real campus.</p>
<p>Regenerate with <code>node tools/campus-plan.js</code>. Check against the present world with <code>node tools/campus-plan.js --check</code>. For the local Chrome controls test on a Mac with Chrome already installed, run <code>node tools/campus-plan.js --browser</code> after regeneration.</p>
</details>
<div id="byline"><small id="totals"></small><small>Last Bus Home &nbsp; / &nbsp; Warwick field sheet</small></div>
</footer>
<script>
'use strict'
const {places,groups,lots,roads,gates,water}=${data}
const $=id=>document.getElementById(id),svg=$('map'),lookup=n=>places.find(p=>p.name===n)
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const degree=(a,b)=>(Math.atan2(b[0]-a[0],a[1]-b[1])*180/Math.PI+360)%360
const bearing=(a,b)=>{if(!a||!b)return '—'
  const d=degree(a,b),words='N NE E SE S SW W NW'.split(' ')
  return words[Math.round(d/45)%8]+' · '+Math.round(d/5)*5%360+'°'
}
groups.forEach((g,i)=>$('area').add(new Option(g,i)))
places.forEach((p,i)=>{p.id=i})
let chosen=places[0],scale,ref,closeUp=false
const subset=()=>places.filter(p=>+$('area').value<0||p.group===+$('area').value)
const gapLabel=p=>!p.game?'Plan only':p===ref?'Anchor':p.gap<2.5?'< 5':String(Math.round(p.gap/5)*5)
$('totals').textContent=places.length+' places sampled · '+places.filter(p=>p.game).length+' paired · '+lots.filter(b=>b[2]).length+' custom outlines · '+gates.length+' doors shown'
function project(){
  const mode=$('scale').selectedIndex-1
  if(mode<0){
    ref=null
    for(const p of places){
      p.at=p.fixed
      p.gap=p.game?distance(p.at,p.game):Infinity
    }
    return
  }
  ref=lookup(mode===1?'Computer Science':'Warwick Arts Centre')
  const second=lookup(['Zeeman Building','Zeeman Building','Westwood','Sherbourne'][mode])
  scale=distance(ref.game,second.game)/distance(ref.plan,second.plan)
  for(const p of places){
    p.at=p.plan.map((v,j)=>ref.game[j]+(v-ref.plan[j])*scale)
    p.gap=p.game?distance(p.at,p.game):Infinity
  }
}
function fillList(){
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
  const alias={'Zeeman Building':'maths mathematics ms01 ms02','Computer Science':'DCS CS','Mathematical Sciences':'MSB stats statistics','Warwick Business School':'WBS','International Digital Laboratory':'IDL','IMC':'WMG manufacturing','Students’ Union':'SU','University Interchange':'bus','EMB':'Engineering Management Building WMG','Arden':'Westwood conference centre hotel','Cannon Park':'shopping centre tesco'}
  const query=norm($('search').value)
  const entries=subset().filter(p=>($('sort').selectedIndex!==3||!p.game)&&norm(p.name+' '+(alias[p.name]||'')).includes(query))
  if($('sort').selectedIndex===1)entries.sort((a,b)=>b.gap-a.gap)
  if($('sort').selectedIndex===2)entries.sort((a,b)=>a.name.localeCompare(b.name))
  $('count').textContent=entries.length+' places'
  $('list').replaceChildren()
  if(!entries.length)$('list').textContent='No matches. Try All campus, change the order or shorten the name.'
  for(const p of entries){
    const b=document.createElement('button'),gap=document.createElement('span')
    b.textContent=p.name;gap.textContent=gapLabel(p);b.append(gap)
    b.dataset.id=p.id;b.setAttribute('aria-current',p===chosen)
    b.onclick=()=>choose(p)
    $('list').append(b)
  }
}
function choose(p){
  if(!subset().includes(p)){$('area').value=-1;$('search').value='';fillList()}
  chosen=p
  for(const b of $('list').children)b.setAttribute('aria-current',+b.dataset.id===p.id)
  const b=$('list').querySelector('[aria-current=true]')
  if(b&&(b.offsetTop-$('list').offsetTop<$('list').scrollTop||b.offsetTop-$('list').offsetTop+b.offsetHeight>$('list').scrollTop+$('list').clientHeight))$('list').scrollTop=b.offsetTop-$('list').offsetTop-100
  draw()
}
function draw(){
  $('tip').hidden=true
  const p=chosen,q=lookup(p.from),layer=$('mode').selectedIndex,showPlan=layer!==1,showGame=layer!==2
  const visible=closeUp?[p,q]:subset(),focus=visible.flatMap(d=>[d.at,d.game].filter(Boolean))
  const width=svg.clientWidth,height=svg.clientHeight
  if(!width||!height)return
  const extent=j=>{const v=focus.map(c=>c[j]);return [Math.min(...v),Math.max(...v)]}
  const [[l,r],[t,b]]=[extent(0),extent(1)],margin=closeUp?36:38
  const k=Math.min(width/(r-l+margin*2),height/(b-t+margin*2),5.5)
  const pos=([x,z])=>[(x-(l+r)/2)*k+width/2,(z-(t+b)/2)*k+height/2]
  const poly=(type,coords,attrs)=>'<'+type+' points="'+coords.map(pos).join(' ')+'" '+attrs+'/>'
  let html='<defs><pattern id="grid" width="'+50*k+'" height="'+50*k+'" patternUnits="userSpaceOnUse" x="'+pos([0,0])[0]+'" y="'+pos([0,0])[1]+'"><path d="M0 '+50*k+' V0 H'+50*k+'" stroke="#c7d3c9" stroke-width="1" fill="none"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid)"/>'
  if(showGame){
    for(const w of water)html+=poly('polygon',w,'fill="#acd5dc" stroke="#6ca7ac"')
    html+='<g fill="none" stroke-linejoin="round" stroke-linecap="round">'
    for(const [name,foot,w,points] of roads){
      const color=name==='Library Road'&&p.kind==='road end'?'#a7c3b1':foot?'#fcfaec':'#fff'
      html+='<g><title>'+escape(name)+'</title>'+poly('polyline',points,'stroke="'+color+'" stroke-width="'+Math.max(1,w*k)+'"')+'</g>'
    }
    html+='</g>'
    for(const [n,coords,custom,role] of lots){
      const style='fill="'+(role===p.name?'#84bbae':'#c0ccc3')+'" stroke="'+(custom?'#54796e':'#93a49f')+'" stroke-width="'+(custom?'1.15':'.65')+'"'
      html+='<g><title>'+escape(n)+'</title>'+poly('polygon',coords,style)+'</g>'
    }
    for(const [x,z,n] of gates){
      const [a,b]=pos([x,z]),size=Math.min(8,Math.max(3,k*2.8))
      html+='<rect x="'+(a-size/2)+'" y="'+(b-size/2)+'" width="'+size+'" height="'+size+'" stroke="#365b53" fill="white"><title>Door · '+escape(n)+'</title></rect>'
    }
  }
  const line=(a,b,c,dash,w)=>poly('polyline',[a,b],'stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"')
  if(closeUp){
    if(showGame&&p.game&&q.game)html+=line(p.game,q.game,'#145d55','2 3',2)
    if(showPlan)html+=line(p.at,q.at,'#a73b21','2 3',2)
  }
  const markers=visible.filter(v=>v!==p).concat(p)
  if(showGame&&showPlan)for(const v of markers)if(v.game)html+=line(v.at,v.game,v===p?'#aa3b1a':'#7c7c6b','4 3',v===p?2.5:1)
  const circle=(point,plan,active)=>{
    const [a,b]=pos(point),size=active?7:4.5
    return '<circle cx="'+a+'" cy="'+b+'" r="10" fill="transparent"/><circle class="dot" cx="'+a+'" cy="'+b+'" r="'+(size+(plan?1:0))+'" fill="'+(plan?'#fff4db':'#145d55')+'" stroke="'+(plan?'#af3c1b':'#eff9ee')+'" stroke-width="'+(plan?2:1.2)+'"/>'
  }
  for(const v of markers){
    html+='<g class="spot" data-id="'+v.id+'">'
    if(showPlan)html+=circle(v.at,true,v===p)
    if(showGame&&v.game)html+=circle(v.game,false,v===p)
    html+='</g>'
  }
  const label=v=>{
    if(!showPlan&&!v.game)return ''
    const [x,y]=pos(showGame&&v.game?v.game:v.at),m=Math.min(width/2,6+v.name.length*3.5)
    return '<text fill="'+(v===p?'#133b39':'#715648')+'" stroke="#f5f2e8" stroke-width="4" stroke-linejoin="round" paint-order="stroke" font-size="13" font-weight="bold" x="'+Math.max(m,Math.min(width-m,x))+'" y="'+(y<26?y+24:y-14)+'" text-anchor="middle" pointer-events="none">'+escape(v.name)+'</text>'
  }
  if(closeUp)html+=label(q)
  html+=label(p)
  const span=k*50>width*.22?10:k*50<32?100:50
  html+='<g transform="translate(14 '+(height-14)+')"><rect x="-6" y="-23" width="'+Math.max(84,span*k+12)+'" height="30" fill="#f5f2e8"/><path d="M0 -4V0H'+(span*k)+'V-4" stroke="#174844" stroke-width="1.5" fill="none"/><text fill="#173e3b" y="-9" font-size="10">'+span+' game units</text></g>'
  svg.innerHTML=html
  $('focus').textContent=closeUp?'Back to area':'Zoom to pair'
  $('kind').textContent=groups[p.group]+' · '+(p.game?(p.kind==='hall'?'Residence group':p.kind):'Plan only')
  $('place').textContent=p.name
  $('desc').textContent=p.note||'See the bearing from '+p.from+' and compare the spacing on both sheets.'
  $('stats').innerHTML='From '+escape(q.name)+'<b>Plan '+bearing(q.plan,p.plan)+'</b><b>Game '+bearing(q.game,p.game)+'</b>'+(p.game?'Centre at '+p.game.map(Math.round).join(', '):'No matching lot')
}
svg.addEventListener('pointermove',e=>{
  const marker=e.target.closest('.spot')
  if(!marker){$('tip').hidden=true;return}
  const p=places[+marker.dataset.id],box=svg.getBoundingClientRect()
  const tip=$('tip')
  tip.textContent=p.name+' · '+gapLabel(p);tip.hidden=false
  tip.style.left=Math.max(tip.offsetWidth/2,Math.min(box.width-tip.offsetWidth/2,e.clientX-box.left))+'px'
  tip.style.top=Math.max(tip.offsetHeight*1.2,e.clientY-box.top-4)+'px'
})
svg.onpointerleave=()=>{$('tip').hidden=true}
svg.onclick=e=>{const marker=e.target.closest('.spot');if(marker)choose(places[+marker.dataset.id])}
$('scale').onchange=()=>{project();fillList();choose(chosen)}
$('mode').onchange=draw
$('area').onchange=()=>{closeUp=false;$('search').value='';fillList();choose(subset()[0])}
$('focus').onclick=()=>{closeUp=!closeUp;draw()}
$('search').oninput=fillList
$('search').onkeydown=e=>{if(e.key==='Enter')$('list').firstElementChild?.click()}
$('sort').onchange=()=>{
  fillList()
  if($('sort').selectedIndex===3)$('list').querySelector('button')?.click()
}
if(location.hash==='#maths'){
  $('area').value=0;chosen=lookup('Computer Science')
}
if(location.hash==='#arden'||location.hash==='#emb'){
  chosen=lookup(location.hash==='#arden'?'Arden':'EMB')
  $('area').value=chosen.group;closeUp=true
}
if(location.hash==='#cannon'){
  chosen=lookup('Cannon Park')
  $('area').value=chosen.group
}
project();fillList();choose(chosen)
new ResizeObserver(draw).observe(svg)
</script>
</html>
`
new Function(page.split('<script>')[1].split('</script>')[0])
if(process.argv.includes('--check')||process.argv.includes('--browser'))assert(fs.readFileSync(target,'utf8')===page,'Campus changed. Run node tools/campus-plan.js')
else fs.writeFileSync(target,page)
console.log(places.length+' locations, '+places.filter(p=>p.game).length+' paired, '+model.lots.length+' lots, '+model.lots.filter(b=>b[2]).length+' custom outlines, '+model.gates.length+' gates')
for(const p of places.filter(p=>!p.game))console.log('Plan only · '+p.name)

// Inert copy inside .work. Exercise the emitted document, not a mock DOM.
function test(){
  let checked=0
  function check(ok,msg){
    if(!ok)throw Error(msg)
    checked++
  }
  const result=t=>document.body.setAttribute('data-status',t)
  try{
    check($('list').childElementCount===places.length,'wrong gazetteer')
    for(const group of [-1,...groups.keys()]){
      $('area').value=group;$('area').onchange()
      check(subset().length===$('list').childElementCount,'group')
      for(const p of subset()){
        $('list').querySelector('[data-id="'+p.id+'"]').click()
        check($('place').textContent===p.name,p.name)
        $('focus').click()
        check(svg.querySelectorAll('.spot').length===2,'pair')
        for(let i=0;i<$('scale').length;i++){
          $('scale').selectedIndex=i;$('scale').onchange()
          check(!svg.innerHTML.includes('NaN'),'non-finite')
        }
        $('focus').click()
      }
    }
    $('area').value=-1;$('area').onchange()
    for(const [query,count] of [['MS02',1],['msb',1],['WMG',3],['engineering management',1],['Tesco',2],['Unknown',0]]){
      $('search').value=query;$('search').oninput();check($('list').childElementCount===count,'query '+query)
    }
    $('search').value=''
    $('sort').selectedIndex=3;$('sort').onchange()
    check(!chosen.game&&$('list').childElementCount===places.filter(p=>!p.game).length,'unpaired')
    $('sort').selectedIndex=0;$('sort').onchange()
    $('area').value=0;$('area').onchange()
    $('scale').selectedIndex=0;$('scale').onchange()
    svg.querySelector('[data-id="2"] circle').dispatchEvent(new MouseEvent('click',{bubbles:true}))
    check(chosen.name==='Computer Science','click map')
    check(places.every(p=>p.at===p.fixed),'fixed grid')
    check(svg.querySelectorAll('polygon').length===lots.length+water.length,'polygons drawn')
    for(const i of [1,2,0]){
      $('mode').selectedIndex=i;$('mode').onchange()
      check(svg.querySelectorAll('.dot').length>0,'mode')
    }
    check(document.documentElement.scrollWidth===innerWidth,'overflow')
    result(checked+' checks')
  }catch(e){result(e.message)}
}

if(process.argv.includes('--browser')){
  const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
  const work=path.join(root,'.work','campus-survey'),file=path.join(work,'check.html')
  fs.mkdirSync(work,{recursive:true})
  fs.writeFileSync(file,page.replace('</html>','<script>('+test+')()</script></html>'))
  const run=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',[
    '--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-crash-reporter','--hide-scrollbars','--window-size=1280,900',
    '--screenshot='+path.join(work,'comparison.png'),'--dump-dom',pathToFileURL(file).href
  ],{encoding:'utf8',timeout:45000,maxBuffer:4096*1024})
  if(run.error)throw run.error
  const status=run.stdout.match(/<body data-status="([^"]+)"/)?.[1]
  assert(run.status===0&&/^\d+ checks$/.test(status),status||run.stderr.slice(-200))
  console.log('Campus survey · '+status+' passed')
}
