// Campus east and south. Survey notes and the coordinate frame are in HALLMAP.md.
// Each line runs from one end of a real wing to the other, so the angled
// courts, narrow stairs and service roads can be adjusted independently.
;(()=>{
'use strict'
const A=window.atlas,{p,inv,path,move,lot,pin,water,park,tree}=A.fit
// Higher magnification used for the halls only. Convert to our shared frame
// before placing anything, preserving exact vertex joins at the boundaries.
const pos=([u,v])=>[640+u/3,576+v/3]
const walk=(name,points,w)=>path(name,points.map(pos),w)
const stocks=new Map()
const heights={'Arthur Vick':10,'Jack Martin':10,Bluebell:15,Rootes:11,Tocil:9,Whitefields:7,Claycroft:10}
function wing(name,u,v,x,z,d=19,reverse=false){
 const [X,Y]=pos([(u+x)*.5,(v+z)*.5]),yaw=Math.atan2(z-v,x-u)+(reverse?Math.PI:0)
 const w=Math.hypot(x-u,z-v)*2.75/5.76
 const j=stocks.get(name)||0
 let b=A.buildings.filter(a=>a.name===name)[j]
 if(b)Object.assign(move(name,X,Y,yaw,j),{w,d:d*2.75/5.76})
 else b=lot(name==='Bluebell'?'bluebell':name==='Rootes'?'rootes':'halls',name,X,Y,w,d*2.75/5.76,heights[name],yaw)
 b.hallWing=j
 stocks.set(name,j+1)
 return b
}
function wings(name,strips){for(let b of strips)wing(name,...b)}
// Parallel south runs, stepped back around the river meadow.
wings('Rootes',[
 [98,1711,207,1621,20,true],[209,1619,312,1548,20],[42,1628,165,1538,19,true],
 [366,1450,498,1328,22,true],[444,1528,590,1400,22],[57,1546,91,1514,26,true]
])
// Whitefields fans from the service path behind the Union. These are linked
// low-rise houses with an individual landing rather than one large slab.
wings('Whitefields',[
 [391,1167,414,1192,18],[416,1194,436,1215,19,true],
 [440,1217,460,1238],[461,1240,484,1264],
 [375,1196,390,1207],[392,1226,375,1242],[391,1255,378,1274],
 [389,1285,378,1298],[392,1312,378,1330],
 [376,1362,400,1337,18,true],[403,1334,448,1290,18,true]
])
// Bluebell's four groups use pairs of offset arms beside the water.
for(const [x,y] of [[550,1558],[637,1466],[433,1646],[288,1773]]){
 wing('Bluebell',x-47,y-7,x-15,y+9,18,true)
 wing('Bluebell',x-14,y-43,x+18,y+44,20,true)
 wing('Bluebell',x+19,y-9,x+50,y+11,18)
}
// Double steps in red brick opening onto the landscaped common.
wings('Jack Martin',[
 [514,1193,565,1145,22,true],[576,1158,591,1174,19],[604,1172,632,1144,20],
 [656,1089,688,1122,20,true],[696,1115,722,1089,20,true],[735,1098,760,1130,18],
 [691,1250,732,1296,21],[740,1286,794,1233,21],[799,1228,837,1200,21],
 [799,1166,842,1129,20],[808,1174,824,1189,16]
])
wings('Arthur Vick',[
 [803,976,899,980,22,true],[805,989,805,1032],[813,1039,838,1064,22],[897,992,897,1024,22],
 [886,930,890,893,21,true],[894,885,954,832,21],[940,864,958,885,16],
 [900,1075,927,1104,22],[936,1096,957,1074,18],[957,1063,959,1011,17]
])
function cross(x,y,angle,long=57,depth=16){
 const c=Math.cos(angle),s=Math.sin(angle)
 for(const k of [1,-1])wing('Tocil',x-s*k*10,y+c*k*10,x-s*k*27,y+c*k*27,depth)
 wing('Tocil',x-long*c/2,y-long*s/2,x+long*c/2,y+long*s/2,depth,true)
}
cross(648,746,-.74);cross(681,686,-.74);cross(764,668,-.74)
cross(818,722,-.74);cross(765,776,-.74);cross(730,889,-.74)
cross(652,922,.8,103,19);cross(819,867,1.61,91)
wings('Claycroft',[
 [764,200,765,334,19],[777,198,853,199,20,true],[853,211,850,365,19],
 [813,419,873,418,19,true],[874,429,874,534,19,true],[886,538,979,537,21],
 [715,416,765,413,19,true],[768,425,769,530,19],[779,534,820,533,20],[822,545,822,587,18]
])
const h=pos([596,1286])
Object.assign(move('Health Centre',...h,2.372),{w:21,d:13})
// A service street on the university's plan. Pedestrian traffic has priority.
walk('Health Centre Road',[[375,1119],[425,1169],[476,1220],[555,1299],[603,1347]],7)
walk('Whitefields Court',[[555,1299],[516,1337],[466,1291],[432,1272],[395,1312]],2.8)
walk('Rootes Square',[[516,1337],[410,1448],[375,1485],[309,1426],[189,1485]])
walk('Rootes Path',[[375,1485],[438,1563]])
walk('Rootes Path',[[189,1485],[234,1531],[160,1582],[93,1639],[60,1653],[16,1650],[-6,1638]])
walk('Rootes Path',[[-21,1446],[3,1500],[24,1505],[52,1482],[107,1472],[163,1507],[189,1485]])
walk('Rootes Meadow',[[291,1653],[239,1662],[121,1754],[53,1711],[60,1653]])
walk('Bluebell Way',[[239,1662],[254,1708],[291,1711]])
walk('Bluebell Way',[[291,1653],[311,1687],[291,1711]])

walk('University Walk',[[564,1047],[635,1058],[687,1037],[753,1023],[778,961]])
walk('Jack Martin Walk',[[476,1220],[484,1159],[533,1124],[580,1107],[614,1088]])
walk('Jack Martin Court',[[476,1220],[543,1217],[553,1187],[573,1218],[583,1223],[641,1217],[708,1152],[754,1177],[835,1109],[883,1076],[914,1139],[942,1158]])
walk('Health Centre Walk',[[641,1217],[555,1299]])
walk('Jack Martin Green',[[635,1058],[614,1088],[667,1156],[641,1217]])
walk('Tocil Flats',[[561,900],[614,836],[636,821],[636,795],[683,808],[720,800],[778,845],[771,932],[778,961]])
walk('University Walk',[[778,961],[881,961],[944,953],[909,1047],[883,1076]])
walk('Arthur Vick Walk',[[835,1109],[862,1065],[857,1004],[830,996]])
walk('Arthur Vick Court',[[944,953],[931,948],[874,948],[834,937],[771,932]])
walk('Tocil East',[[720,800],[703,735],[725,689],[710,633],[768,617],[780,615]])
walk('Tocil West',[[474,624],[547,692],[606,715],[610,761],[636,795]])
walk('Claycroft Walk',[[474,624],[582,558],[641,466],[667,380],[709,374],[786,380],[886,380],[915,298],[888,210]],4)
walk('Claycroft Court',[[786,380],[797,471],[799,503]])
walk('Claycroft Walk',[[667,380],[669,517],[695,591],[710,633]])
walk('Claycroft Green',[[786,380],[788,267]])
walk('Claycroft Gardens',[[780,615],[840,601],[846,567]])

walk('Tocil Flats',[[683,808],[686,752]])
walk('Tocil Green',[[780,615],[860,606],[882,578]])
walk('Tocil Green',[[780,615],[774,633],[802,646],[834,651]])
walk('Rootes Path',[[239,1662],[204,1681],[166,1690]])
walk('Bluebell Way',[[603,1347],[549,1384],[528,1419]])
walk('Bluebell Way',[[438,1563],[465,1546],[489,1580]])
// Short paths complete the last few metres from a through route to each door.
for(const [name,u,v] of [
  ['Rootes',166,1690],['Claycroft',788,267],['Tocil',686,752],
  ['Bluebell',489,1580],['Arthur Vick',857,1004],['Whitefields',425,1169]
]){
  const b=A.buildings.find(b=>b.name===name),r=b.d/2+3.26
  path(name+' steps',[pos([u,v]),inv(b.x+r*Math.sin(b.yaw),b.z-r*Math.cos(b.yaw))],2.33)
}
// Retain a distinct line of trees along each of the radial paths. Place
// these after the regional scatter to leave parking seeds unchanged.
{
  const previous=A.lakes
  A.lakes=()=>{
    previous?.()
    for(const [i,[x,y]] of [
      [700,1092],[710,1104],[735,1098],[745,1090],[754,1084],[785,1068],
      [771,1000],[776,1020],[797,992],[789,981],[813,980],[822,991],
      [818,963],[831,945],[840,952],[854,950],[861,960],[863,943],
      [891,969],[901,951],[917,919],[905,902],[885,907],[883,946],
      [928,942],[942,925],[931,954],[950,945],[931,936],[914,950],
      [888,862],[871,853],[854,854],[865,856],[849,875],[851,883],
      [879,815],[867,800],[873,779],[889,820],[909,801],[923,829],
      [931,733],[917,739],[909,764],[901,778],[912,751],[831,784],
      [904,676],[909,659],[913,681],[918,693],[888,733],[916,702],
      [745,1143],[774,1126],[733,1164],[789,1159],[739,1138],[812,1130]
    ].entries()){
      const [X,Z]=p(x,y),h=6.5+i*7%6
      if(world.nearestRoad(X,Z).gap<2.1||world.blocked(X,Z,2.6))continue
      if(!world.furniture('Hall tree',X,Z,.37,.37))continue
      world.feature(X,Z,h,lod=>worldArt.tree(X,Z,h,731912+71*i,lod))
    }
  }
}
// The Warwick lake trail. Positions in master-plan units. Several short shore
// sections east of Tocil are obscured by the published map's index panel.
{
  // The bank behind Bluebell and the path from the SU cross the brook at
  // different points. The woodland cycle path leaves between the two lakes.
  path('Bluebell Walk',[[737,1127],[749,1116],[766,1107],[786,1097],[796,1107],[809,1117],[829,1126],[842,1131],[852,1127]],3.2)
  path('Health Centre Walk',[[841,1025],[852,1035],[882,1070],[888,1071],[900,1068]],3.6)
  path('Lake Trail',[[852,1127],[862,1121],[868,1109],[874,1102],[885,1091],[894,1078],[900,1068],[905,1064],[914,1049],[925,1024],[934,1007],[944,994],[952,979],[954,962],[961,943],[968,918],[973,889],[970,863],[965,841],[949,833],[931,820],[924,810],[918,793],[910,786],[900,781]],3.1)
  path('Tocil Wood',[[852,1127],[852,1135],[861,1143],[870,1156],[877,1169],[887,1182],[899,1191],[913,1197],[942,1200],[959,1203],[971,1208],[1008,1228],[1019,1237],[1025,1247],[1048,1247]],3.55)
  water('Bluebell lake',[[838,1141],[844,1145],[850,1151],[841,1156],[835,1157],[829,1163],[823,1165],[819,1170],[813,1173],[809,1179],[802,1181],[799,1186],[790,1188],[785,1194],[779,1197],[772,1196],[768,1199],[762,1196],[765,1192],[774,1189],[780,1186],[783,1181],[787,1178],[791,1177],[792,1171],[797,1168],[807,1164],[814,1160],[823,1158],[828,1155]])
  water('Tocil lake',[[964,984],[971,988],[974,1002],[968,1018],[962,1023],[951,1026],[942,1037],[938,1042],[932,1048],[924,1058],[923,1066],[916,1073],[909,1092],[905,1100],[902,1118],[895,1136],[888,1140],[881,1141],[876,1137],[868,1128],[866,1123],[869,1111],[877,1101],[885,1096],[893,1085],[901,1071],[905,1066],[916,1052],[923,1034],[928,1021],[938,1011],[944,1000],[949,991],[955,986]])
  water('Tocil pool',[[923,780],[927,779],[936,782],[941,781],[946,777],[949,768],[953,768],[953,778],[949,785],[945,795],[937,792],[932,789],[928,784]])
  water('Tocil backwater',[[944,808],[951,805],[962,806],[968,809],[980,823],[988,837],[989,858],[985,863],[981,851],[971,840],[960,833],[948,828],[944,820]])
  water('Canley Brook',[[878,1140],[868,1154],[847,1163],[840,1168],[837,1169],[844,1161],[866,1151],[876,1139]])
  // A short run of the north arm, separated from the southern pool by reeds.
  water('Canley Brook',[[941,793],[944,799],[950,806],[947,807],[942,800],[939,794]])
  park('Tocil Wood',[[855,1142],[861,1138],[873,1151],[903,1146],[937,1088],[959,1054],[996,1015],[1027,1057],[1037,1192],[1013,1224],[967,1201],[935,1196],[907,1192],[889,1181],[871,1160]],1.1)
  park('Tocil glades',[[785,1198],[807,1186],[848,1160],[863,1168],[881,1191],[902,1203],[938,1208],[920,1256],[897,1268],[849,1246],[817,1231],[774,1211]],.83)
  park('Tocil copse',[[964,736],[994,744],[995,981],[979,996],[960,976],[967,939],[978,895],[975,853],[950,827],[926,798],[956,760]],.78)
  park('Canley Brook',[[852,773],[886,781],[913,796],[924,816],[950,842],[941,851],[912,828],[891,794]],.56)
  park('Tocil avenue',[[894,1067],[882,1050],[896,1024],[927,991],[941,987],[914,1037]],.7)
  const fringe=[[785,1110],[797,1119],[807,1123],[820,1129],[828,1132],[837,1135],[841,1140],[853,1147],[859,1159],[868,1167],[877,1180],[886,1190],[903,1199],[948,1205],[969,1212],[986,1222],[1001,1230],[1011,1238],[1018,1247],[1031,1242],[1041,1242],[1032,1252],[977,1000],[976,1012],[930,1061],[925,1072],[914,1085],[911,1101],[906,1120],[901,1133],[891,1146],[875,1139],[856,1114],[862,1101],[878,1089],[889,1081],[898,1061],[905,1059],[914,1039],[924,1017],[933,1003],[948,980],[956,944],[966,902]]
  for(const [i,[x,y]] of fringe.entries())A.trees.push([...p(x,y),7+(i*13%17)*.32])
}
// The low islands are wildlife refuges. Their water collision remains
// continuous beneath the ground mesh. Their outline is illustrative.
{
  const previous=A.lakes
  A.lakes=()=>{
    previous?.()
    const {push:T,pop:P,box:B,ball:E,sign:L}=G
    const {sin,cos,PI}=Math
    const iron=0x415549, timber=0x856949
    for(const [px,py,w,d,yaw] of [[953.8,1009,18,46,.56],[884.8,1120,10.5,24,.29],[963,818,11,23,-.54]]){
      const [x,z]=p(px,py)
      world.feature(x,z,d*.56,lod=>{
        T(x,0,z,yaw)
        E(0,-.48,0,w,1.43,d,0x91854d,'grass')
        E(w*.14,-.29,d*.16,w*.78,1.22,d*.49,0x818943,'grass')
        const count=lod===2?5:lod===1?11:21
        for(let i=0;i<count;i++){
          const s=sin(2.4*i),c=cos(2.4*i)
          E(s*w*.28,.42,c*d*.28,w*.24,1.4+.59*c,d*.16,i%2?0x605c31:0x7e722f,'leaf')
          if(!lod)for(let r=-2;r<=2;r++){
            const h=1.1+.49*sin(r+7*i)
            B(w*.43*s+r*.106,h*.45,d*.446*c,.067,h,.048,0xb29552,'wood',.18*r,.18*s,.204*c)
          }
        }
        P()
      })
    }
    // Keep the wood a continuous silhouette behind the lake. A local seed
    // avoids displacing any street tree when this bank is adjusted.
    const roll=G.rand(161871)
    const belts=[
      [[984,973],[981,1007],[944,1048],[923,1082],[917,1118],[896,1147],[886,1150]],
      [[997,968],[999,1013],[972,1047],[948,1076],[943,1113],[921,1149]],
      [[998,1203],[970,1192],[922,1185],[905,1170],[894,1155]],
      [[933,1221],[904,1214],[882,1200],[864,1172],[850,1167],[818,1183],[786,1205]]
    ]
    for(const points of belts)for(let i=1;i<points.length;i++){
      const [u,v]=points[i-1],[a,b]=points[i],n=Math.ceil(Math.hypot(a-u,b-v)/5.4)
      for(let j=0;j<n;j++){
        const [x,z]=p(u+(a-u)*j/n+(roll()-.5)*6,v+(b-v)*j/n+(roll()-.5)*6)
        const h=9+roll()*9,seed=Math.floor(roll()*1e7)
        if(world.nearestRoad(x,z).gap<3||!world.furniture('Trail tree',x,z,.43,.43))continue
        world.feature(x,z,h,lod=>{
          worldArt.tree(x,z,h,seed,Math.max(1,lod))
          if(lod===2||seed%3===1)return
          for(let n=0;n<3;n++)E(x+cos(n*2.1),.77,z+sin(n*2.1),2.8,1.9+.32*n,2.3,seed%2?0x5b532a:0x505e26,'leaf')
        })
      }
    }
    for(const [u,v] of [[869,1111],[876,1102],[893,1085],[923,1034],[938,1011],[895,1136],[902,1118],[916,1073],[942,1037],[962,1023]]){
      const [x,z]=p(u,v)
      world.feature(x,z,3,lod=>{
        if(lod===2)return
        const random=G.rand(u*101+v)
        for(let j=0;j<(lod?9:27);j++){
          const a=x+random()*2.45-1.22,b=z+random()*2.45-1.22
          if(world.nearestRoad(a,b).gap<.72)continue
          const h=.3+random()*.78
          B(a,h*.43,b,.029,h,.037,j%3?0xac9149:0x7d8337,'grass',.51*j,.36*random(),random()-.5)
        }
      })
    }
    // One low planked crossing of the visible runnel towards Gibbet Hill.
    const [bx,bz]=p(867.1,1151.81),turn=-Math.atan2(9,13)
    world.feature(bx,bz,6,lod=>{
      T(bx,0,bz,turn)
      B(0,.042,0,3.48,.052,9.78,0x8e755b,'wood')
      if(!lod)for(let i=-24;i<=24;i++)B(0,.071,i*.199,3.38,.008,.017,0x5f4e3c,'wood')
      P()
    })
    for(let side of [-1,1]){
      const x=bx+side*1.565*cos(turn),z=bz+side*1.565*sin(turn)
      if(!world.furniture('Timber bridge',x,z,.14,9.7,turn))continue
      world.feature(x,z,6,lod=>{
        T(x,0,z,turn)
        for(let i=-3;i<=3;i++)B(0,.55,i*1.59,.113,1.22,.11,iron,'metal')
        for(let h of [.62,1.18])B(0,h,0,.14,.091,9.77,timber,'wood')
        if(!lod)for(let h of [.23,.404,.876])B(0,h,0,.023,.023,9.71,iron,'metal')
        P()
      })
    }
    // Trail markers use the same signed destinations as the map.
    for(const [X,Y,yaw,label] of [[849.8,1124.8,2.93,'GIBBET HILL'],[904,1062,2.1,'LAKE TRAIL'],[1026,1243,.53,'TOCIL WOOD']]){
      const [x,z]=p(X,Y)
      if(!world.furniture('Woodland sign',x,z,.99,.123,yaw))continue
      world.feature(x,z,2,lod=>{
        T(x,0,z,yaw)
        B(0,.64,0,.118,1.49,.111,timber,'wood')
        B(0,1.309,0,1.014,.208,.123,iron,'metal')
        if(!lod)for(const side of [-1,1])L(0,1.311,side*.064,.939,.149,label,iron,0xf9f6d8,side===1?PI:0)
        P()
      })
    }
  }
}
})()
