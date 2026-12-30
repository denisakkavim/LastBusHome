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
row('industrial',N,300,12,163);
lot('industrial','',-52,313,59,23,8,S);
water('River Leam',[[-624,-132],[-494,-75],[-463,-5],[-365,-7],[-283,-47],[-204,-60],[-143,-34],[-102,-21],[-55,-12],[0,-11],[79,-4],[160,12],[219,19],[257,26],[373,-2],[488,4],[625,48],[619,65],[484,22],[376,14],[258,45],[219,37],[158,32],[73,14],[0,11],[-57,9],[-108,-4],[-151,-16],[-204,-40],[-279,-26],[-366,15],[-479,16],[-507,-60],[-635,-119]]);
water('Jephson lake',oval(103,-33,24,11,24,.13));
park('Royal Pump Room Gardens',[[-270,-65],[-51,-65],[-51,-17],[-94,-23],[-144,-36],[-204,-62],[-265,-49]],.43);
park('Jephson Gardens',[[10,-66],[247,-66],[247,21],[160,8],[73,-8],[10,-15]],.9);
park('Victoria Park',[[-476,-145],[-294,-155],[-294,-54],[-369,-13],[-450,-10],[-484,-77]],.54);
park('Mill Gardens',[[10,16],[79,20],[160,39],[245,52],[245,77],[74,76],[74,46],[10,41]],.58);
path('Pump Room Walk',[[0,-74],[-53,-55],[-111,-47],[-136,-53],[-185,-74]]);
path('Jephson Walk',[[0,-74],[21,-53],[65,-27],[102,-13],[159,-22],[203,-10],[233,-20],[257,-74]],3.5);
path('Lakeside Walk',[[65,-27],[76,-47],[105,-54],[134,-45],[159,-22]]);
path('The Promenade',[[-282,-74],[-319,-92],[-393,-66],[-439,-74],[-405,-128],[-319,-92]],4);
path('Mill Bridge',[[203,-10],[205,12],[205,42],[173,59],[91,56],[0,56]]);
for(const z of [-378,-328,-297,-250,-217,-171,-140,-89]) for(const x of [-8,8]) A.trees.push([x,z,7.1+rand()*2]);
for(const x of [21,43,67,91,120,148,174,193,230]) A.trees.push([x,-64,8+rand()*5]);

})();
