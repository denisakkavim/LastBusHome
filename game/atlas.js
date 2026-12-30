/* Mill Weir Studio · the hand-drawn atlas. East is +X, south is +Z.
   Features are in game metres, never lat/lon. See GEOGRAPHY.md. */
(() => {
'use strict';
const A = window.atlas = {roads:[],signals:[],buildings:[],water:[],parks:[],fields:[],trees:[],pois:[],stops:[],lines:[]};
const N=0,E=Math.PI/2,S=Math.PI,W=-E;
let area='Leamington', state=182018;
function rand() {state=(Math.imul(1664525,state)+1013904223)>>>0; return state/4294967296}
function road(name,points,width=8,kind='street'){
  A.roads.push({name,points,width,kind});
}
function ns(name,x,zs,width,kind){road(name,zs.map(z=>[x,z]),width,kind)}
function ew(name,z,xs,width,kind){road(name,xs.map(x=>[x,z]),width,kind)}
function path(name,points,width=2.8){road(name,points,width,'path')}
function stop(name,x,z){A.stops.push({name,x,z})}
function poi(name,x,z,kind='place'){A.pois.push({name,x,z,area,kind})}
function lot(type,name,x,z,w,d,h,yaw=N){
  A.buildings.push({type,name,x,z,w,d,h,yaw,seed:(rand()*1e9)|0});
}
function park(name,points,trees=.6){A.parks.push({name,points,trees})}
function water(name,points){A.water.push({name,points})}
function oval(x,z,rx,rz,n=24,shake=0){
  return Array.from({length:n},(_,i)=>{
    const a=2*Math.PI*i/n, r=1+shake*Math.sin(3*a+.7);
    return [x+r*rx*Math.cos(a),z+r*rz*Math.sin(a)];
  });
}
const shape={
  // nominal maximum frontage length, building depth, height to eaves, height variance
  shops:[34,15,13,3], regency:[38,15,11,3], highstreet:[26,12,8,3],
  terrace:[33,11,6,1.3], slab:[33,14,13,11], halls:[40,13,10,4],
  office:[31,18,16,12], campus:[35,19,11,7], industrial:[38,24,7,5],
  cottage:[14,10,5,1.5], farm:[17,12,5,3]
};
// A frontage lies along x for N/S and z for E/W. Position the *front* at k.
function row(type,face,k,lo,hi,depth=0){
  const [span,d,h,delta]=shape[type], v=face===E||face===W;
  const parts=Math.max(1, Math.round((hi-lo)/span)), w=(hi-lo)/parts;
  for(let i=0;i<parts;i++){
    const mid=lo+w*(i+.5), t=depth||d, side=k+(face===W||face===N?1:-1)*t*.5;
    lot(type,'',v?side:mid,v?mid:side,w-.06,t,h+rand()*delta,face);
  }
}
// Infill in a street rectangle, with the continuous facades on the long axis.
function block(type,x1,z1,x2,z2,across=true,margin=9){
  const d=shape[type][1], a=x1+margin,b=z1+margin,c=x2-margin,e=z2-margin;
  if(across){
    row(type,N,b,a,c); row(type,S,e,a,c);
    if(e-b>2*d+9&&c-a>2*d){
      row(type,W,a,b+d+1,e-d-1);row(type,E,c,b+d+1,e-d-1);
    }
  } else {
    row(type,W,a,b,e); row(type,E,c,b,e);
    if(c-a>2*d+9&&e-b>2*d){
      row(type,N,b,a+d+1,c-d-1);row(type,S,e,a+d+1,c-d-1);
    }
  }
}
function circle(name,x,z,r=16,width=7){
  const loop=oval(x,z,r,r,16).map(([a,b])=>[+a.toFixed(2),+b.toFixed(2)]);
  loop.push(loop[0]); road(name+' roundabout',loop,width,'roundabout');
  park(name+' island',oval(x,z,r-width*.5,r-width*.5),.14);
  return {e:loop[0],s:loop[4],w:loop[8],n:loop[12]};
}

// Royal Leamington Spa. Victoria Bridge is the origin of our whole world.
ns('The Parade',0,[-394,-353,-314,-234,-191,-154,-74,-17],10.6);
ns('Victoria Bridge',0,[-17,17],10.6,'bridge');
ns('Victoria Terrace',0,[17,56,110],10);
ns('Bath Street',0,[110,169,205,255],9);
ns('Clemens Street',0,[255,335,415],8);
ew('Clarendon Avenue',-394,[-282,-185,-91,0,87,172,257],10);
ew('Warwick Street',-314,[-282,-185,-91,0,87,172,257],9);
ew('Regent Street',-234,[-282,-185,-91,0,87,172],8);
ew('Regent Grove',-234,[172,257],8);
ew('Portland Street',-154,[-282,-185,-91,0],8);
ew('Hamilton Terrace',-154,[0,87,172,257],7);
ew('Dormer Place',-74,[-282,-185,-91,0],8);
ew('Newbold Terrace',-74,[0,87,172,257,345],8);
ns('Dale Street',-282,[-394,-314,-234,-154,-74],8);
ns('Portland Place',-185,[-394,-314,-234,-154,-74],7);
ns('Bedford Street',-91,[-394,-314,-234,-154,-74],7);
ns('Regent Court',87,[-394,-314,-234,-154,-74],5,'path');
ns('Clarendon Street',172,[-394,-314,-234,-154,-74],8);
ns('Willes Road',257,[-394,-314,-234,-154,-74,13],8);
ns('Willes Bridge',257,[13,61],8,'bridge');
road('Willes Road',[[257,61],[257,110],[257,205],[257,255]]);
ns('Adelaide Bridge',-282,[-74,4],8,'bridge');
road('Avenue Road',[[-282,4],[-282,56],[-282,110],[-282,205],[-282,255]]);
ew('Spencer Street',110,[-282,-182,-91,0],8);
ew('Radford Road',110,[0,91,173,257],8);
ew('High Street',205,[-282,-182,-91,0,91,173,257],8);
ew('Old Warwick Road',255,[-282,-182,-120,-91,0],9);
ew('Tachbrook Road',255,[0,91,173,257],8);
ns('Lower Avenue',-182,[110,205,255],7);
ns('Regent Place',-91,[110,205,255],7);
ns('Grove Street',91,[110,205,255,335,415],7);
ns('Brunswick Street',173,[110,205,255,335,415],7);
ew('Althorpe Street',335,[-91,0,91,173],7);
ew('Tachbrook Street',415,[-91,0,91,173],7);
ns('Court Street',-91,[335,415],7);
road('Leamington line',[[-680,239],[-360,280],[-158,293],[-60,290],[45,286],[213,274],[380,247],[510,215]],5,'rail');
A.signals.push([0,-394],[0,-314],[0,-234],[0,-74],[0,110],[0,205],[-282,-74],[172,-234]);
stop('Railway Station',-120,255); stop('Bath Street',0,169); stop('Parade',0,-191); stop('Upper Parade',0,-353);
poi('The Parade',6.6,-132,'street'); poi('Regent Street',-29,-229,'street');
poi('Warwick Street',-69,-308,'street'); poi('Clarendon Street',166,-192,'street');
poi('Old Town',-34,211,'district'); poi('Bath Street',6,169,'street');

for (const [i,z] of [-394,-314,-234,-154].entries()){
  for(const [x,x2] of [[-282,-185],[-185,-91],[87,172],[172,257]]){
    block(Math.abs(x)>175 && i<3?'terrace':'regency',x,z,x2,z+80,i!==3,8);
  }
  for(const side of [-1,1]){
    const b=z+10,e=z+70, f=side<0?E:W, back=side<0?W:E;
    if(i===3&&side===1){
      lot('townhall','Town Hall',23,-104,37,25,15,W);
      row('regency',W,10,-144,-124,24);
    } else {
      row(i===0&&side===1?'regency':'shops',f,9.6*side,b,e);
    }
    row(i===1?'highstreet':'regency',back,78*side,b,e);
    for (const [yaw,k] of [[N,b],[S,e]]) {
      row(i<3?'shops':'regency',yaw,k,side<0?-62:side===1&&i===3?37:26,side<0?-26:62);
    }
  }
}
lot('pump','Royal Pump Rooms',-25,-43,43,28,9,E);
lot('pavilion','Jephson Glasshouse',160,-33,44,19,8,S);
lot('saints','All Saints Church',41,72,32,47,19,W);
lot('station','Leamington Spa',-125,276,62,19,8,N);
poi('Royal Pump Rooms',-8,-43,'culture'); poi('All Saints Church',14,72,'culture');
poi('Royal Leamington Spa station',-120,264,'rail');
poi('Jephson Gardens',65,-27,'garden'); poi('Jephson Glasshouse',159,-22,'garden');
poi('Victoria Park',-393,-66,'garden'); poi('River Leam',6.7,0,'river');
poi('Town Hall',8,-104,'culture');
row('shops',E,-9.5,25,100); row('regency',S,101,-97,-26); row('regency',S,100,-250,-119);
row('regency',S,99,75,230); row('terrace',E,-265,19,100);
for (const [x,x2] of [[-282,-182],[-182,-91],[-91,0],[0,91],[91,173],[173,257]]){
  block(Math.abs(x)<100?'highstreet':'terrace',x,110,x2,205,false);
  if(x!==-91) block('highstreet',x,205,x2,255);
  if(x>=-91&&x<173) block('terrace',x,335,x2,415);
}
lot('pub','The Third Bell',-18,229,24,17,8,E);
row('highstreet',N,214,-82,-28);row('highstreet',S,246,-82,-28);
row('industrial',N,300,12,81);row('industrial',N,300,101,163);
lot('industrial','',-52,313,59,23,8,S);
water('River Leam',[[-624,-132],[-494,-75],[-463,-5],[-365,-7],[-283,-47],[-204,-60],[-143,-34],[-102,-21],[-55,-12],[0,-11],[79,-4],[160,12],[219,19],[257,26],[373,-2],[488,4],[625,48],[619,65],[484,22],[376,14],[258,45],[219,37],[158,32],[73,14],[0,11],[-57,9],[-108,-4],[-151,-16],[-204,-40],[-279,-26],[-366,15],[-479,16],[-507,-60],[-635,-119]]);
water('Jephson lake',oval(103,-33,24,11,24,.13));
park('Royal Pump Room Gardens',[[-270,-65],[-51,-65],[-51,-17],[-94,-23],[-144,-36],[-204,-62],[-265,-49]],.43);
park('Jephson Gardens',[[10,-66],[247,-66],[247,21],[160,8],[73,-8],[10,-15]],.9);
park('Victoria Park',[[-476,-145],[-294,-155],[-294,-54],[-369,-13],[-450,-10],[-484,-77]],.54);
park('Mill Gardens',[[10,16],[79,20],[160,39],[245,52],[245,77],[74,76],[74,46],[10,41]],.58);
path('Pump Room Walk',[[-91,-74],[-53,-55],[-111,-47],[-136,-53],[-185,-74]]);
path('Jephson Walk',[[0,-74],[21,-53],[65,-27],[102,-13],[159,-19],[203,-10],[233,-20],[257,-74]],3.5);
path('Lakeside Walk',[[65,-27],[76,-47],[105,-54],[131,-18],[159,-19]]);
path('The Promenade',[[-282,-74],[-319,-92],[-393,-66],[-439,-74],[-405,-128],[-319,-92]],4);
path('Mill Bridge',[[203,-10],[205,12],[205,42],[173,59],[91,56],[74,42],[14,44],[0,56]]);
for(const z of [-378,-328,-297,-250,-217,-171,-140,-89]) for(const x of [-8,8]) A.trees.push([x,z,7.1+rand()*2]);
for(const x of [21,43,67,91,120,148,174,193,230]) A.trees.push([x,-64,8+rand()*5]);

// The route north. Clockwise mini-circuits join the long roads at exact vertices.
ns('Kenilworth Road',0,[-394,-486,-585],10);
ew('Beauchamp Avenue',-486,[-282,-185,-91,0,87,172,257],8);
for(const [i,x] of [-282,-185,-91,87,172,257].entries()){
  ns(['Dale Street','Portland Place','Bedford Street','Clarendon Square','Clarendon Street','Lillington Avenue'][i],x,[-486,-394],7);
}
for(const [x,y] of [[-282,-185],[-185,-91],[-91,0],[0,87],[87,172],[172,257]]){
  block(x===-91||x===0?'regency':'terrace',x,-486,y,-394,false,10);
  row('regency',S,-496,x+12,y-12);
}
for (let i=0;i<10;i++){
  for(const dir of [-1,1]){
    const x=dir*(21+rand()*9), z=-525-i*21;
    lot(i<5?'regency':'cottage','',x-35*Math.max(0,(i-3)/6),z,13,12,i<5?9:6,dir===1?W:E);
    A.trees.push([x-35*Math.max(0,(i-3)/6),z+10,7+rand()*5]);
  }
}
area='Warwickshire';
const blackdown=circle('Blackdown',-60,-823,19);
road('Kenilworth Road',[[0,-585],[-10,-641],[-25,-692],[-52,-758],blackdown.s],9);
road('Bericote Road',[blackdown.e,[95,-840],[212,-825],[329,-758],[368,-670],[361,-551],[334,-467],[257,-394]],7,'rural');
road('Old Milverton Lane',[blackdown.w,[-242,-811],[-358,-741],[-414,-634],[-411,-529],[-381,-456],[-282,-394]],7,'rural');
const thickthorn=circle('Thickthorn',-600,-1820,24,9);
road('A452 • Kenilworth Road',[blackdown.n,[-73,-950],[-129,-1058],[-192,-1129],[-255,-1246],[-328,-1345],[-355,-1420],[-365,-1518]],9,'rural');
water('River Avon',[[-742,-1755],[-513,-1697],[-458,-1603],[-401,-1564],[-261,-1554],[-108,-1595],[78,-1699],[242,-1726],[245,-1709],[84,-1680],[-99,-1573],[-252,-1537],[-405,-1547],[-474,-1585],[-528,-1680],[-747,-1739]]);
road('Chesford Bridge',[[-365,-1518],[-371,-1581]],9,'bridge');
road('A452 • Chesford',[[-371,-1581],[-404,-1640],[-448,-1690],[-534,-1755],thickthorn.s],9,'rural');
const stoneleigh=circle('Stoneleigh',-72,-3240,21,9);
road('A46 • Warwick Bypass',[[-1700,-985],[-1443,-1266],[-1288,-1444],[-1099,-1620],[-885,-1759],[-741,-1805],thickthorn.w],14,'motorway');
road('A46 • Kenilworth Bypass',[thickthorn.e,[-461,-1846],[-381,-1911],[-292,-2072],[-196,-2298],[-159,-2440],[-129,-2664],[-133,-2921],[-110,-3092],stoneleigh.s],14,'motorway');
road('Stoneleigh Road',[stoneleigh.e,[45,-3263],[209,-3210],[302,-3101],[347,-2900],[321,-2652],[234,-2472],[165,-2267],[-38,-2046],[-267,-1892],[-381,-1911]],7,'rural');
road('A46 • Coventry',[stoneleigh.n,[-31,-3502],[32,-3670],[91,-3944],[141,-4081],[220,-4203],[373,-4381],[402,-4500]],14,'motorway');
poi('Chesford Bridge',-380,-1513,'river');poi('Stoneleigh',332,-2901,'village');
lot('pub','The Green Man',-104,-901,16,13,7,E);
lot('farm','',-214,-1206,16,12,6,E-.47);
lot('farm','',-278,-1214,20,14,6,E-.47);
lot('cottage','',-342,-1501,12,10,7,W);lot('pub','The Waterline',-402,-1603,17,14,7,E);
lot('industrial','',-693,-1857,54,36,9,N);
for(const [x,z] of [[347,-2900],[-449,-647],[-421,-734],[197,-775],[206,-884]]){
  for (let i=0;i<5;i++){
    lot('cottage','',x>300?x-34:x,z+i*17-29,12,11,5+rand()*2,x>300?E:W);
  }
}
lot('pub','The Two Crows',383,-2902,18,12,8,W);
park('Blackdown Spinney',[[-306,-946],[-109,-916],[-159,-1079],[-268,-1090]],.72);
park('Chesford Wood',[[-302,-1491],[-245,-1304],[-151,-1412],[-150,-1524]],.83);
park('Kenilworth Common',[[-704,-3062],[-543,-2966],[-554,-2784],[-682,-2692],[-734,-2853]],.78);

area='Kenilworth';
road('A452 • Leamington Road',[thickthorn.n,[-611,-1953],[-682,-2070],[-787,-2196],[-848,-2252],[-870,-2310]],9,'rural');
ns('Warwick Road',-870,[-2310,-2390,-2450,-2520],9);
ew('Abbey End',-2520,[-1040,-956,-870,-790,-704],8);
ew('Station Road',-2390,[-1040,-956,-870,-790,-704],8);
ew('Priory Road',-2310,[-1040,-956,-870,-790,-704],8);
ns('Barrow Road',-1040,[-2310,-2390,-2520],7);
ns('The Square',-956,[-2310,-2390,-2520],7);
ns('Bertie Road',-790,[-2310,-2390,-2520],7);
ns('Southbank Road',-704,[-2310,-2390,-2520],7);
for(const [x,y] of [[-1040,-956],[-956,-870],[-870,-790],[-790,-704]]) {
  block(x===-870||x===-956?'highstreet':'terrace',x,-2390,y,-2310,false);
  block(x===-870||x===-956?'highstreet':'terrace',x,-2520,y,-2390,false);
}
road('Castle Road',[[-1040,-2520],[-1133,-2540],[-1245,-2612],[-1288,-2680],[-1251,-2736],[-1089,-2741],[-971,-2731],[-875,-2683]]);
road('Abbey Hill',[[-870,-2520],[-882,-2589],[-875,-2683],[-843,-2760],[-819,-2846]]);
road('Coventry Road',[[-819,-2846],[-814,-3005],[-776,-3131],[-706,-3240]],9,'rural');
road('Dalehouse Lane',[[-704,-2520],[-592,-2541],[-498,-2593],[-384,-2711],[-287,-2855],[-195,-3103],stoneleigh.w],7,'rural');
A.signals.push([-870,-2390],[-870,-2520]);
stop('Kenilworth',-870,-2450);
poi('Kenilworth',-876,-2450,'high street');poi('Abbey Fields',-975,-2654,'garden');
water('Abbey Fields lake',oval(-1065,-2659,67,24,21,.12));
park('Abbey Fields',[[-965,-2534],[-1115,-2555],[-1221,-2618],[-1243,-2706],[-1095,-2725],[-892,-2680],[-899,-2550]],.51);
path('Abbey Fields Walk',[[-956,-2520],[-1024,-2588],[-975,-2654],[-971,-2731]]);
row('terrace',E,-1060,-2499,-2324);row('terrace',S,-2535,-825,-710);
lot('pub','The Turnpike',-849,-2543,16,15,8,W);
for (let i=0;i<9;i++){
  lot('cottage','',-915+i*5,-2735-i*21,14,12,5+2*rand(),E+.23);
  lot('cottage','',-854+i*5,-2650-i*21,13,12,5+2*rand(),W+.23);
}
for (let i=0;i<5;i++){
  lot('terrace','',-834+i*24,-2221+i*26,33,12,7,W-.75);
  lot('terrace','',-807+i*24,-2258+i*26,33,12,7,E-.75);
}

// University of Warwick. A car can approach the interchange, then paths fan
// out from the paved Piazza. The lake paths and woodland link are walkable.
area='Warwick';
const hill=circle('Gibbet Hill',-567,-3916,16);
const mainGate=circle('University',-838,-4140,15);
const northGate=circle('Kirby Corner',-843,-4715,17);
road('Kenilworth Road',[[-706,-3240],[-652,-3366],[-605,-3544],[-594,-3765],hill.s],9,'rural');
road('Stoneleigh Road',[[-706,-3240],[-577,-3210],[-424,-3230],[-195,-3103]],7,'rural');
road('Gibbet Hill Road',[hill.w,[-687,-3962],[-772,-4011],[-808,-4064],mainGate.s],8);
road('Gibbet Hill Road',[mainGate.n,[-822,-4231],[-809,-4350],[-811,-4478],[-830,-4624],northGate.s],8);
road('University Road',[mainGate.w,[-921,-4147],[-964,-4179],[-1006,-4231],[-1006,-4292],[-1006,-4350],[-1006,-4422],[-1006,-4482],[-1006,-4540],[-1006,-4611],[-1006,-4715]],10);
ew('Kirby Corner Road',-4715,[-1396,-1254,-1154,-1006],8);
road('Kirby Corner Road',[[-1006,-4715],northGate.w],8);
ew('Library Road',-4422,[-1254,-1154,-1103,-1006],7);
ns('Library Road',-1154,[-4611,-4540,-4422],7);
ns('Lakeside Road',-1254,[-4715,-4611,-4550,-4422,-4350,-4273],7);
ew('Scarman Road',-4611,[-1478,-1396,-1254,-1154,-1006],7);
ew('University Road',-4540,[-1154,-1006,-947],7);
road('Lynchgate Road',[[-947,-4540],[-811,-4478],[-723,-4468],[-618,-4513],[-541,-4575],[-541,-4663],northGate.e],8);
ew('Cryfield Road',-4273,[-1254,-1116,-1072],7);
road('Health Centre Road',[[-1072,-4273],[-1006,-4292]],7);
road('Heronbank',[[-1254,-4550],[-1344,-4548],[-1445,-4495],[-1478,-4558],[-1478,-4611]],7);
ns('Westwood Way',-1396,[-4971,-4883,-4814,-4715,-4611],8);
ns('Millburn Hill Road',-1154,[-4971,-4883,-4814,-4715],7);
ew('Avon Road',-4883,[-1396,-1268,-1154],7);
ew('University Science Park',-4971,[-1396,-1268,-1154,-1007],7);
road('Westwood Heath Road',[[-1396,-4715],[-1529,-4698],[-1680,-4610],[-1821,-4503]],7,'rural');
road('Medical School Road',[[-687,-3962],[-733,-3919],[-815,-3878],[-881,-3894]],7);
A.signals.push([-1006,-4422],[-1006,-4715],[-811,-4478]);
stop('Gibbet Hill',-687,-3962); stop('University Interchange',-1006,-4350);
stop('University House',-1006,-4611); stop('Westwood',-1396,-4814);stop('Cannon Park',-618,-4513);

// The pedestrian spine links the forecourts, bridge over the lake and halls.
path('The Piazza',[[-1006,-4350],[-1050,-4350],[-1103,-4350]],22);
path('Arts Centre steps',[[-1050,-4350],[-1050,-4366]],9);
path('Union steps',[[-1050,-4350],[-1050,-4334]],9);
path('Library Walk',[[-1116,-4273],[-1116,-4304],[-1103,-4350],[-1103,-4422],[-1103,-4487],[-1103,-4540]],5);
path('Rootes Walk',[[-1103,-4350],[-1193,-4350],[-1254,-4350]],4);
path('University Walk',[[-1006,-4350],[-969,-4350],[-906,-4350],[-809,-4350]],5);
path('Senate House Walk',[[-906,-4350],[-905,-4414],[-928,-4482],[-947,-4540]],4);
path('Science Walk',[[-1006,-4482],[-969,-4482],[-928,-4482],[-876,-4497]],4);
path('Bluebell Way',[[-1006,-4292],[-963,-4267],[-939,-4222],[-913,-4191],[-921,-4147]],3.4);
path('Whitefields',[[-963,-4267],[-899,-4276],[-878,-4313],[-906,-4350]],3);
path('Tocil Wood',[[-899,-4276],[-885,-4219],[-838,-4125],[-901,-4035],[-883,-3932],[-865,-3882],[-815,-3878]],3);
path('Lakeside Walk',[[-1254,-4422],[-1315,-4425],[-1358,-4432],[-1442,-4438],[-1445,-4495]],3.6);
path('Heron Walk',[[-1254,-4350],[-1342,-4345],[-1455,-4372],[-1442,-4438]],3);
path('Westwood Path',[[-1396,-4814],[-1268,-4814],[-1154,-4814]],3);
path('The Meadows',[[-1254,-4273],[-1220,-4179],[-1148,-4095],[-1040,-4081],[-964,-4179]],3);
path('Arthur Vick Walk',[[-809,-4350],[-749,-4350],[-704,-4337],[-723,-4468]],3);
park('Cryfield',[[-1500,-4330],[-1267,-4341],[-1177,-4119],[-1270,-3967],[-1453,-4021]],.25);
park('Tocil Wood',[[-1030,-4187],[-908,-4120],[-846,-4041],[-862,-3949],[-1090,-3916],[-1180,-4009]],.94);
park('Gibbet Hill Wood',[[-590,-3825],[-634,-3472],[-801,-3542],[-887,-3805]],.85);
park('Warwick Green',[[-1238,-4260],[-1033,-4265],[-1029,-4161],[-1093,-4115],[-1184,-4159]],.27);
park('Lakeside',[[-1491,-4465],[-1259,-4511],[-1265,-4358],[-1461,-4338]],.48);
water('Lakeside',oval(-1359,-4412,58,59,31,.12));
water('Bluebell lake',oval(-1081,-4114,72,36,24,.16));
water('Tocil lake',oval(-967,-4038,52,32,24,.11));
water('Jack Martin pool',oval(-747,-4254,39,29));
lot('arts','Warwick Arts Centre',-1054,-4390,69,43,12,S);
lot('su',"Students’ Union",-1054,-4313,65,35,9,N);
lot('library','Library',-1066,-4453,55,38,21,S);
lot('oculus','The Oculus',-1127,-4386,34,35,11,S);
lot('maths','Mathematics',-894,-4547,46,30,15,S+.41);
lot('dcs','Computer Science',-957,-4593,58,24,12,S);
lot('rootes','Rootes',-1162,-4312,58,28,11,N);
lot('jack','Jack Martin',-758,-4397,46,21,12,S);
lot('arthur','Arthur Vick',-665,-4331,49,23,12,W);
lot('bluebell','Bluebell',-1109,-4197,61,24,16,N);
lot('lakeside','Lakeside',-1387,-4491,47,24,9,N);
lot('westwood','Westwood',-1316,-4845,54,22,9,S);
lot('gibbet','Gibbet Hill',-778,-3925,48,21,12,S-.45);
lot('uni','University House',-1081,-4650,78,34,12,S);
lot('cannon','Cannon Park',-637,-4587,113,68,9,S);
poi('The Piazza',-1050,-4350,'square');poi('Warwick Arts Centre',-1050,-4363,'culture');
poi("Students’ Union",-1050,-4334,'student');poi('The Library',-1066,-4430,'study');
poi('The Oculus',-1127,-4364,'study');poi('Mathematics',-903,-4526,'study');
poi('Computer Science',-958,-4572,'study');poi('Rootes',-1161,-4333,'halls');
poi('Jack Martin',-754,-4379,'halls');poi('Arthur Vick',-685,-4331,'halls');
poi('Bluebell',-1100,-4214,'halls');poi('Lakeside',-1378,-4509,'halls');
poi('Westwood',-1315,-4826,'halls');poi('Gibbet Hill',-753,-3916,'study');
poi('University House',-1082,-4627,'study');poi('Cannon Park Shopping Centre',-632,-4549,'shopping');
poi('Campus lakes',-1297,-4419,'garden');poi('University Interchange',-1012,-4350,'bus');
row('campus',S,-4371,-1234,-1151);row('campus',N,-4410,-1234,-1151);
row('campus',S,-4437,-1234,-1171);row('campus',E,-1170,-4587,-4472);
row('campus',N,-4529,-1089,-1026);row('campus',E,-1115,-4527,-4439);
row('campus',S,-4559,-1130,-1024);row('campus',W,-989,-4460,-4366);
row('campus',E,-837,-4459,-4371);row('campus',N,-4597,-899,-852);
row('campus',W,-981,-4694,-4620);row('campus',N,-4692,-960,-872);
row('campus',S,-4630,-1355,-1269);row('campus',S,-4630,-1239,-1177);row('campus',S,-4744,-1105,-1041);
row('halls',W,-1241,-4333,-4296);
row('halls',N,-4252,-1159,-1061);row('halls',E,-1194,-4253,-4185);
row('halls',W,-793,-4328,-4251);row('halls',N,-4427,-771,-719);
row('halls',S,-4367,-691,-652);row('halls',E,-859,-4282,-4219);
row('halls',S,-4295,-945,-903);row('halls',W,-931,-4253,-4228);
row('halls',W,-1459,-4593,-4564);
row('halls',E,-1280,-4520,-4440);row('halls',S,-4565,-1371,-1283);
row('halls',E,-1414,-4881,-4755);row('halls',S,-4827,-1256,-1189);
row('halls',N,-4799,-1375,-1178);row('halls',E,-1175,-4954,-4902);
row('campus',S,-4898,-1378,-1206);row('campus',N,-4940,-1378,-1206);
row('campus',E,-837,-3948,-3892);row('campus',N,-3861,-849,-730);
for(const x of [-1093,-1022])for(const z of [-4335,-4365])A.trees.push([x,z,7.7]);
for(const z of [-4712,-4667,-4634,-4583,-4557,-4501,-4461,-4435,-4404,-4370,-4322,-4306])
  A.trees.push([-1015,z,9+rand()*3]);
A.lines.push({name:'U1',stops:['Railway Station','Bath Street','Parade','Upper Parade','Kenilworth','Gibbet Hill','University Interchange','University House','Westwood']});
})();
