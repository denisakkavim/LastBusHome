// Mill Weir / central Leamington survey pass. Local game metres, bridge at (0,0).
// See TOWN.md. Replace this district without disturbing outlying generation seeds.
(() => {
'use strict'
const A=window.atlas, {PI,cos,sin,hypot,atan2}=Math,N=0,E=PI/2,S=PI,W=-E;
let state=181021;
const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
A.roads=A.roads.filter(r=>!r.points.every(p=>p[1]>=-585));
A.buildings=A.buildings.filter(b=>b.z< -600);
A.parks=A.parks.filter(r=>r.points[0][1]<-585);
A.water=A.water.filter(r=>r.points[0][1]<-585);
A.trees=A.trees.filter(p=>p[1]<-600);
A.fields=A.fields.filter(r=>r.points.every(p=>p[1]<-553));
A.pois=A.pois.filter(p=>p.area!=='Leamington');
A.signals=A.signals.filter(p=>p[1]<-585);
A.start={x:-65.3,z:-189};A.pixo={x:-67.58,z:-184};A.estate={x:-76.42,z:-183};
function road(name,points,width=7.3,kind='street'){A.roads.push({name,points,width,kind})}
function ns(name,x,z,w){road(name,z.map(v=>[x,v]),w)}
function ew(name,z,x,w){road(name,x.map(v=>[v,z]),w)}
function walk(name,p,w=3){road(name,p,w,'path')}
function bridge(name,p,w=9){road(name,p,w,'bridge')}
function park(name,points,trees=.4){A.parks.push({name,points,trees})}
function poi(name,x,z,kind='street'){A.pois.push({x,z,name,area:'Leamington',kind})}
function stop(name,x,z){Object.assign(A.stops.find(q=>q.name===name),{x,z})}
function lot(type,name,x,z,w,d,h,yaw=N,extra={}){
  const b={x,z,w,d,h,name,type,yaw,seed:random()*1e9|0,...extra};
  A.buildings.push(b);return b
}
const sizes={terrace:[32,10,6],shops:[32,14,12],highstreet:[27,12,8],regency:[35,14,11],industrial:[45,19,7],office:[34,17,12]};
function row(type,yaw,k,a,b,d=sizes[type][1],height=sizes[type][2]){
  if(b<a+5)return;
  const count=Math.max(1,Math.round((b-a)/sizes[type][0])),len=(b-a)/count;
  for(let j=0;j<count;j++){
    const q=a+len*(j+.5),v=k+((yaw===W||yaw===N)?1:-1)*d*.5;
    lot(type,'',yaw===W||yaw===E?v:q,yaw===W||yaw===E?q:v,len-.075,d,height+random()*1.9,yaw)
  }
}
function block(type,x1,z1,x2,z2,horizontal=false,margin=8){
  const d=sizes[type][1],a=x1+margin,b=x2-margin,c=z1+margin,e=z2-margin;
  if(horizontal){
    row(type,N,c,a,b);if(e-c>=d*2)row(type,S,e,a,b);
    if(b-a<2*d)return;
    row(type,W,a,c+d,e-d);row(type,E,b,c+d,e-d)
  }else{
    row(type,W,a,c,e);if(b-a>=d*2)row(type,E,b,c,e);
    if(e-c<2*d)return;
    row(type,N,c,a+d,b-d);row(type,S,e,a+d,b-d)
  }
}
function tenant(name,side,k,a,b,d,h){
  const mid=(a+b)/2, axis=k+((side===W||side===N)?1:-1)*d*.5;
  lot('highstreet',name,side===W||side===E?axis:mid,side===W||side===E?mid:axis,b-a,d,h,side,{venue:name})
}
// New Town, from the theatre and shopping arcades up to Top Park.
const old=A.roads.find(r=>r.name==='Old Milverton Lane');
old.points[old.points.length-1]=[-340,-486];
const east=A.roads.find(r=>r.name==='Bericote Road');
east.points[east.points.length-1]=[252,-399];
road('Kenilworth Road',[[0,-585],[-48,-565],[-72,-547],[-72,-486]],10);
ew('Beauchamp Avenue',-547,[-340,-221,-149,-72,1,59,114,193,252],8);
ew('Clarendon Avenue',-486,[-340,-275,-221,-149,-72,1,59,114,193,252],9.5);
ew('Warwick Street',-399,[-340,-275,-221,-149,-72,1,59,114,193,252],9);
ew('Regent Street',-298,[-340,-275,-221,-149,-72,-32,1,59,114],8);
ns('The Parade',-72,[-486,-443,-399,-352,-298,-258,-218,-161,-129],10.6);
road('The Parade',[[-72,-129],[-49,-88],[-9,-17]],10.6);
bridge('Victoria Bridge',[[-9,-17],[9,17]],10.6);
ns('Clarendon Square',-340,[-547,-486],8);
ns('Clarendon Place',-340,[-486,-399],9);
ns('Dale Street',-340,[-399,-298,-239],9);
road('Portland Place West',[[-340,-239],[-359,-197],[-361,-174]],8);
road('Portland Place East',[[-221,-214],[-275,-203],[-361,-174]],8);
road('Dormer Place',[[-361,-174],[-257,-148],[-149,-129],[-72,-129]],8);
ns('Portland Street',-221,[-399,-298,-214]);
ns('Guy Street',-275,[-486,-399]);
ns('Augusta Place',-275,[-298,-203],6.1);
ns('Tavistock Street',-149,[-486,-444,-399],8.4);
ns('Bedford Street',-149,[-399,-298,-218,-129],8);
ew('John Street',-218,[-221,-149],6);
ns('Chandos Street',1,[-486,-399]);
ns('Park Street',1,[-399,-298],6.4);
ns('Oxford Street',59,[-486,-399]);
ns('Kenilworth Street',59,[-399,-298],6.8);
ns('Clarendon Street',193,[-547,-486,-399,-351,-310],8);
ns('Russell Street',114,[-547,-486]);
ns('Leicester Street',252,[-547,-486]);
ns('Beauchamp Road',1,[-547,-486]);
road('Regent Grove',[[-72,-218],[-6,-218],[55,-244],[114,-298],[153,-307],[193,-310]],8.1);
ns('Hamilton Terrace',-6,[-298,-218],6.5);
ns('Euston Place',-6,[-218,-129],6.2);
ns('Newbold Street',55,[-244,-132],7.1);
road('Newbold Terrace',[[-72,-129],[-6,-129],[55,-132],[132,-155],[205,-171],[326,-201]],8.5);
road('Holly Walk',[[193,-310],[239,-305],[285,-300]],8.2);
road('Willes Road',[[193,-351],[252,-399],[268,-351],[285,-300],[326,-201],[337,-180]],8.4);
bridge('Willes Bridge',[[337,-180],[360,-140]],8.4);
road('Willes Road',[[360,-140],[367,-117],[383,-58],[401,23],[423,110],[430,204]],8.5);
walk('Regent Court',[[-72,-258],[-32,-258],[-32,-298]],5);
walk('Royal Priors',[[-72,-352],[-36,-352],[-36,-309],[1,-298]],5);
walk('Christchurch Gardens',[[-72,-486],[-43,-515],[-5,-526],[1,-547]],3.5);
park('Christchurch Gardens',[[-64,-538],[-7,-538],[-7,-494],[-64,-494]],.46);
stop('Parade',-72,-258);stop('Upper Parade',-72,-443);
A.signals.push([-72,-486],[-72,-399],[-72,-298],[-72,-129],[-340,-399],[-149,-399],[193,-399]);
for(const [u,v] of [[-340,-221],[-221,-149],[-149,-72],[1,59],[59,114],[114,193],[193,252]]){
  block('regency',u,-547,v,-486,false,9);
  if(u< -149||u>1)row('regency',S,-555,u+10,v-10)
}
for(const [u,v] of [[-340,-275],[-275,-221],[-221,-149],[-72,1],[1,59],[59,114],[114,193],[193,252]]){
  if(u===-72){
    row('shops',W,-62.1,-476,-409);
    row('regency',E,-7,-476,-409);
    row('shops',N,-476,-48,-21);row('shops',S,-409,-48,-21)
  }else block(u>100?'regency':'highstreet',u,-486,v,-399,true)
}
row('shops',E,-81.9,-476,-409);
tenant('Smack',W,-140,-455,-432,22,8.7);
lot('office','',-129,-465.7,21,22,17,W);
lot('shops','',-129,-420.2,23.3,22,12.2,W);
row('regency',N,-476,-118,-96);row('shops',S,-409,-118,-96);
for(const [u,v] of [[-340,-221],[-221,-149],[1,59],[59,114],[114,193]]){
  if(u===114){block('highstreet',114,-399,193,-340,true);continue}
  block(u===-340?'regency':'shops',u,-399,v,-298,true)
}
row('shops',E,-81.9,-389,-308);
row('highstreet',W,-141,-389,-308);
row('shops',N,-390,-128,-96);row('shops',S,-307,-128,-96);
row('shops',W,-62.1,-389,-357);row('shops',W,-62.1,-347,-308);
row('shops',E,-7,-389,-315);
row('shops',N,-390,-48,-21);
lot('shops','',-18,-271,36,8,11,E);
lot('regency','Regent Hotel',-51.25,-239,25,21,14,W,{decoration:'hotel'});
row('shops',W,-62,-289,-264);
row('regency',E,-14,-249,-226,12);
row('shops',E,-81.9,-288,-139);
row('regency',W,-141,-289,-228);
row('regency',W,-141,-208,-138);
row('shops',S,-207,-127,-96);row('regency',N,-289,-127,-96);
row('regency',N,-289,2,49);
row('regency',W,2,-274,-232);
row('regency',E,47,-274,-254);
row('regency',N,-289,66,87,9);
block('regency',-340,-298,-275,-239,true);
block('regency',-275,-298,-221,-218,false);
block('regency',-221,-298,-149,-218,false);
row('regency',E,-157,-209,-147);
row('regency',W,-213,-209,-165);
row('regency',N,-209,-198,-172);
row('terrace',N,-194,-270,-232);
row('regency',N,-226,-332,-285);
lot('townhall','Town Hall',-46.5,-184,37,25,15,W);
row('regency',W,-60,-164,-139,24);
row('regency',E,-14,-208,-139,12);
row('regency',W,2,-207,-139);
row('regency',E,47,-220,-141);
row('regency',W,63,-235,-145);
row('terrace',N,-284,137,182);
row('regency',N,-293,210,265);
row('regency',E,183,-268,-195);
row('regency',W,201,-264,-189);
row('terrace',E,264,-268,-202);
for(const z of [-473,-454,-421,-384,-365,-338,-315,-276,-236,-202,-162,-141])for(const x of [-80.1,-63.9])A.trees.push([x,z,7+random()*2]);
poi('The Parade',A.start.x,A.start.z);poi('Regent Street',-105,-293);
poi('Warwick Street',-102,-393);poi('Clarendon Street',187,-385);
poi('Town Hall',-62,-184,'culture');poi('Royal Priors',-48,-352,'shopping');
poi('Regent Court',-36,-258,'shopping');poi('Christchurch Gardens',-43,-515,'garden');
// The river turns north below Willes Bridge. The east end of Jephson
// Gardens is a tapering wedge, with a narrower public walk across Mill Bridge.
A.water.push({name:'River Leam',points:[[-624,-132],[-494,-103],[-414,-78],[-361,-96],[-265,-92],[-165,-49],[-97,-22],[-42,-21],[-4,-11],[55,-12],[112,-27],[188,-49],[245,-89],[293,-142],[323,-160],[351,-171],[392,-167],[492,-202],[639,-189],[637,-166],[492,-178],[393,-145],[352,-149],[324,-138],[306,-123],[262,-71],[202,-31],[117,-8],[58,9],[4,11],[-48,-3],[-94,-2],[-169,-28],[-265,-71],[-361,-72],[-414,-56],[-494,-81],[-625,-110]]});
const lake=Array.from({length:28},(_,i)=>[141+cos(i*PI/14)*46,-97+sin(i*PI/14)*17+cos(i*PI/14)*-9]);
A.water.push({name:'Jephson lake',points:lake});
park('Jephson Gardens',[[-58,-120],[49,-123],[128,-145],[217,-165],[320,-191],[332,-168],[289,-150],[240,-95],[188,-52],[112,-31],[51,-17],[4,-17]],.72);
park('Mill Gardens',[[24,16],[100,3],[187,-23],[243,-50],[254,-27],[154,16],[74,33],[24,36]],.48);
park('Royal Pump Room Gardens',[[-351,-163],[-261,-138],[-155,-121],[-80,-121],[-97,-40],[-167,-52],[-265,-96],[-351,-101]],.4);
park('Victoria Park',[[-530,-52],[-415,-49],[-369,-62],[-370,52],[-436,80],[-555,51]],.37);
lot('pump','Royal Pump Rooms',-60,-54,53,31,9,E-.503);
lot('pavilion','Jephson Glasshouse',62,-47,46,18,8,S-.15);
walk('Pump Room Walk',[[-149,-129],[-107,-96],[-93,-67],[-151,-83],[-192,-103],[-257,-119],[-257,-148]]);
walk('Pump Room Gardens',[[-72,-129],[-107,-96],[-188,-115],[-257,-119],[-361,-174]]);
walk('Jephson Walk',[[-72,-129],[-45,-106],[-12,-66],[22,-51],[38,-30],[55,-27],[88,-33],[111,-55],[170,-66],[221,-99],[265,-138],[326,-201]],3.5);
walk('Lakeside Walk',[[22,-51],[49,-90],[102,-119],[169,-136],[203,-126],[221,-99]]);
walk('Mill Bridge',[[111,-55],[120,-25],[125,3],[130,28],[82,40],[22,36],[9,58]],3);
for(const x of [22,43,67,92,120,146,173,193,230])A.trees.push([x,-113-x*.18,8+random()*5]);
poi('Royal Pump Rooms',-44,-62.7,'culture');poi('Jephson Gardens',22,-51,'garden');poi('Jephson Glasshouse',59,-33,'garden');
poi('River Leam',5.8,-3.2,'river');poi('Victoria Park',-435,2,'garden');
// Old Town. The spine changes names twice. The A425 crosses it south of
// the church and joins Old Warwick Road by Lower Avenue near the station.
ns('Victoria Terrace',9,[17,58,104],10);
ns('Bath Street',9,[104,146,182,228],9);
ns('Clemens Street',9,[228,314,355,405],8);
ew('Spencer Street',104,[-73,-39,9],8);
road('Avenue Road',[[-361,83],[-216,96],[-73,104]],8);
ns('Lower Avenue',-73,[104,228],8);
ns('Tachbrook Road',-73,[228,314,355,405],9);
ew('High Street',228,[-73,-37,9,60,127,178,225],9.3);
road('Old Warwick Road',[[-450,121],[-361,137],[-259,157],[-152,182],[-73,228]],9.8);
road('Radford Road',[[225,228],[297,199],[378,147],[423,110]],9);
// Keep our compressed return behind the church with the same road.
ns('Gloucester Street',81,[104,146],7);
ew('Gloucester Street',146,[9,81,127],7);
ew('Regent Place',182,[9,81,127],6.3);
ns('Court Street',60,[228,314],7);
ns('Althorpe Street',127,[228,314],7);
ew('Althorpe Street',314,[60,127],7);
ns('Church Street',127,[104,146,182,228],7);
ns('Wise Street',-37,[228,257],6);
ew('Smith Street',146,[-37,9],6.3);
road('Leam Terrace',[[81,104],[127,104],[225,62],[309,14],[383,-58]],7);
road('Mill Road',[[127,104],[154,42],[221,4],[367,-117]],6.4);
road('Russell Terrace',[[225,228],[282,155],[348,92],[401,23]],7.6);
ns('Adelaide Road',-361,[-174,-107],8.5);
bridge('Adelaide Bridge',[[-361,-107],[-361,-59]],8.5);
ns('Adelaide Road',-361,[-59,26,83,137],8.5);
road('York Road',[[-361,26],[-268,20],[-216,96]]);
walk('The Promenade',[[-361,-59],[-416,-34],[-435,2],[-491,38],[-522,-25],[-416,-34]],4);
walk('Victoria Park',[[-435,2],[-402,52],[-361,83]]);
A.signals.push([9,104],[9,228],[-73,228],[-361,-174],[-361,83]);
stop('Railway Station',-152,182);stop('Bath Street',9,146);
road('Leamington line',[[-680,239],[-360,280],[-230,241],[-132,243],[-88,263],[-7,273],[141,273],[318,233],[540,171]],5,'rail');
A.water.push({name:'Grand Union Canal',points:[[-573,165],[-448,209],[-356,302],[-252,331],[-61,336],[66,352],[281,363],[514,340],[514,352],[282,375],[65,364],[-62,348],[-253,343],[-363,314],[-456,221],[-577,177]]});
ew('Ranelagh Terrace',405,[-187,-73,9,102,207],7.5);
ns('Brunswick Street',-187,[405,478,566],7.8);
ns('Clemens Street',9,[405,478],7.8);
road('Tachbrook Road',[[-73,405],[-80,478],[-94,566]],8);
ew('Tachbrook Street',478,[-187,-80,9,102,207],7);
road('Radcliffe Gardens',[[207,405],[207,478]],7);
ns('Shrubland Street',102,[405,478],7.2);
lot('saints','All Saints Church',55,75,32,54,19,W);
lot('station','Leamington Spa',-160,210,66,19,8,N+.32);
row('shops',E,-.5,27,56,15);
tenant("Vialli's",E,-.5,87.1,95.1,15,10.5);
row('shops',E,-.5,56.1,87,15);
row('regency',S,93,-141,-23);
row('regency',S,85,-190,-142);
row('regency',N,116,-200,-87);
row('terrace',N,107,-342,-252);
row('terrace',S,71,-341,-254);
row('regency',E,-235,8,40);
row('regency',W,-180,2,69);
row('terrace',W,-93,34,75);
row('terrace',E,-126,10,74);
row('regency',S,91,96,121,12);
row('terrace',N,116,90,118,10);
row('terrace',W,138,104,191,12);
row('terrace',E,211,85,217,10);
row('terrace',W,235,69,194,11);
row('terrace',E,298,38,120,11);
row('terrace',E,177,207,216,12);
row('terrace',N,240,141,218,11);
row('terrace',N,240,74,115,11);
row('highstreet',E,-.1,113,137,13);
row('highstreet',E,-.1,155,205,13);
row('highstreet',W,18,113,137,13);
row('highstreet',W,18,155,173,13);
row('highstreet',W,18,191,219,13);
row('highstreet',N,113,-63,-46.1,12);
tenant('Neon',N,113,-46,-32,19,8.4);
row('highstreet',N,113,-31.9,-13.2,12);
row('terrace',W,-64,127,207);
row('highstreet',S,219,-64,-17);
tenant('Shades',S,219,-16.9,-10.9,11,8.2);
row('highstreet',S,219,-10.8,-.1,11);
row('highstreet',S,219,32,119);
row('terrace',N,155,38,116,12);
row('terrace',N,191,38,116,11);
row('regency',N,114,35,73,12);
row('highstreet',N,237,-64,-44);
tenant("Kelsey's",N,237,-27,-13,15,8.5);
row('highstreet',N,237,-12.9,-.1);
row('highstreet',N,237,18,51);
row('industrial',N,284,70,115);
row('industrial',N,284,138,210);
row('terrace',E,0,282,325);
row('terrace',W,18,283,324);
row('terrace',N,362,-57,-1,10);
for(let [x,u] of [[-187,-93],[-65,9],[9,102],[102,207]])block('terrace',x,405,u,478,true);
poi('All Saints Church',21,72,'culture');poi('Royal Leamington Spa station',-156,196,'rail');
poi('Old Town',-30,222,'district');poi('Bath Street',3,157);
poi('Grand Union Canal',14,351,'river');
})();
