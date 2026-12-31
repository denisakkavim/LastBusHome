// From the U1 stop to Gibbet Hill. Coordinates use the same survey frame as
// the rest of campus. The 2018 walk predates the IBRB. See GIBBET.md.
;(()=>{
'use strict'
const A=atlas,{p,move,road,path,pin,park,stop,tree,water,lot}=A.fit
const N=0,S=Math.PI,E=S/2,W=-E
const place=ps=>ps.map(q=>p(...q))
const find=name=>A.roads.find(r=>r.name===name)
A.roads=A.roads.filter(r=>!['Medical School Road','Gibbet Hill roundabout'].includes(r.name))
A.parks=A.parks.filter(r=>!['Gibbet Hill Wood','Gibbet Hill island'].includes(r.name))
A.buildings=A.buildings.filter(b=>!(b.type==='campus'&&!b.name&&b.z>-4000&&b.z< -3800&&b.x< -675&&b.x> -950))
// The first plot lies by the pond on the south face of the quadrangle.
// Split the stepped school into wings so the open courts are really open.
Object.assign(move('Gibbet Hill',1105,1298,S),{w:49.4,d:15.4,h:13.26})
function wing(name,x,z,w,d,h,yaw=N){
  const b=lot('campus',name,x,z,w*2.75/1.92,d*2.75/1.92,h,yaw)
  b.med=true
  return b
}
wing('Medical Teaching Centre',1059,1319,17.8,12,9.3,W)
wing('',1076.3,1322,21.6,11.4,9.3,S)
wing('',1081,1289,51,12,14.3,W)
wing('',1105,1272,34.5,9,13.26)
wing('',1093,1284.5,15,10,13.26,W)
wing('',1118,1284.5,15,8,13.26,E)
wing('Warwick Medical School',1139,1316,42,21.5,10.7,S)
wing('',1144,1273,42,9,10.7)
wing('',1132,1291,26.8,11,10.7,W)
wing('',1151.5,1292,26,25,10.7,E)
wing('',1171.2,1300,25.5,12.6,10.7,E)
wing('Biotechnology',1101,1252,44,10.8,11.2,S)
wing('',1119,1236,20.5,10.7,11.2,W)
wing('',1132,1241,32,10,11.2,E)
wing('',1074,1240,16,11.2,11.2,-.83)
wing('Clinical Trials Unit',1079,1351,21.6,13.6,8.25,S)
wing('',1079,1335.6,8,12.3,8.25,W)
wing('',1024,1322,18.7,10,5.4,-.75)
water('Gibbet Hill pool',[[1099,1327],[1103,1326],[1110,1330],[1113,1337],[1112,1344],[1106,1345],[1102,1342],[1098,1335]])
// Put the A429 junction southeast of the school. The original short
// Kenilworth leg ran through the new main building.
const ring=Array.from({length:16},(_,i)=>[1180+10.9*Math.cos(i*S/8),1574+10.9*Math.sin(i*S/8)])
road('Gibbet Hill roundabout',[...ring,ring[0]],7,'roundabout')
park('Gibbet Hill island',ring.map(([x,y])=>[1180+.73*(x-1180),1574+.73*(y-1574)]),0)
const ken=A.roads.find(r=>r.name==='Kenilworth Road'&&r.points[0][0]===-706)
ken.points=[ken.points[0],...place([[1010,1625],[1076,1627],[1133,1633],[1154,1616],ring[5]])]
const cov=find('A429 • Kenilworth Road')
cov.points=[...place([ring[13],[1208,1528],[1244,1467],[1274,1373],[1274,1237],[1261,1162],[1223,1064]]),...cov.points.slice(3)]
const stoney=A.roads.find(r=>r.name==='Stoneleigh Road'&&r.points[0][0]===-706)
// Join the four approaches once. Leaving the old spur in place made
// drivers double back over 130 degrees on the exit from the A46.
const lane=find('Dalehouse Lane'),join=p(1248,1657)
stoney.points.splice(-1,1,join,lane.points.at(-1))
lane.points.splice(-2,2,join)
road('Stoneleigh Road',[ring[2],[1220,1608],[1248,1657]],7,'rural')
const approach=[[893,1290],[930,1308],[978,1326],[1002,1335],[1022,1347],[1038,1359],[1070,1382],[1093,1406],[1109,1432],[1123,1472],[1142,1526],[1155,1549],ring[10]]
road('Gibbet Hill Road',approach.slice(0,3),9,'rural')
road('Gibbet Hill Road',approach.slice(2,7),9)
road('Gibbet Hill Road',approach.slice(6),9,'rural')
stop('Gibbet Hill',1002,1335)
road('Medical School Road',[[1038,1359],[1044,1345],[1047,1318],[1047,1308],[1030,1304],[1019,1297],[1012,1275]],6)
path('Tocil Wood',[[1048,1247],[1038,1258],[1031,1277],[1030,1304]],3.3)
path('Medical Teaching Centre',[[1047,1318],[1052,1318]])
path('Life Sciences',[[1047,1308],[1072,1308],[1072,1282],[1072,1262],[1077,1262],[1101,1262],[1139,1262],[1183,1262],[1183,1310],[1163,1331],[1139,1331],[1123,1331],[1115,1330],[1113,1310],[1105,1310],[1093,1310],[1093,1323],[1093,1363],[1078,1367],[1044,1345]],3.5)
path('Gibbet Hill pool',[[1093,1363],[1123,1331]],3.2)
pin('Gibbet Hill',1105,1310,N)
park('Gibbet Hill Wood',[[734,1231],[868,1297],[972,1338],[1061,1397],[1036,1422],[928,1358],[834,1311],[741,1265]],.93)
park('Gibbet Hill Spinney',[[891,1248],[1025,1248],[1001,1293],[984,1316],[920,1295]],.77)
park('Wainbody Wood',[[1087,1210],[1211,1237],[1235,1353],[1210,1512],[1161,1539],[1128,1430],[1102,1370],[1199,1310],[1190,1243]],.8)
const rand=G.rand(18789)
for(const [a,b] of [[[711,1218],[907,1310]],[[901,1309],[1043,1376]],[[920,1291],[990,1319]],[[1045,1363],[1089,1396]],[[1090,1384],[1158,1339]],[[1078,1240],[1022,1262]]]){
  const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/7)
  for(let i=0;i<n;i++)tree(a[0]+(b[0]-a[0])*i/n+rand()*4,a[1]+(b[1]-a[1])*i/n+rand()*4,7+rand()*6)
}
// The six spokes at the edge of the university plan are the 1968–70
// houses for visiting mathematicians. Each study looks clockwise.
const home='Houses for Visiting Mathematicians',X=1162,Y=1250
const {sin,cos,PI}=Math
for(let i=0;i<6;i++){
  const a=(-92+43*i)*PI/180,r=i===5?10.55:10.95
  const b=lot('campus','',X+sin(a)*r,Y-cos(a)*r,6.56,i===5?9.8:14,6.3,a+PI)
  b.scholarHouse=i+1
}
const circle=Array.from({length:20},(_,i)=>[X+4.6*cos(i*PI/10),Y+4.6*sin(i*PI/10)])
path('Mathematics Research Centre',[[1139,1262],[1151,1262],[1156,1255],circle[8]],2.3)
path('Visiting Mathematicians',[...circle,circle[0]],2.15)
pin(home,...circle[8],.96)
const {push:T,pop:P,box:B,cyl:C,sign:L,ball:E0}=G
const old=window.building,metal=0x545961,lintel=0xc5ba9e,glass=0x355161,frame=0x573a23,
  buff=0xb59763,cream=0xf0e4cb,dark=0x162e36,teal=0x235862
function softBlock(z,w,d,h,lod){
  const r=.665
  if(lod===2)B(0,h/2,z,w,h,d,buff,'brick')
  else {
    B(0,h/2,z,w-2*r,h,d,buff,'brick')
    B(0,h/2,z,w,h-.011,d-2*r,buff,'brick')
    for(const k of [-1,1])for(const t of [-1,1])
      C(k*(w/2-r),h/2,z+t*(d/2-r),2*r,h-.023,2*r,buff,'brick')
  }
  B(0,h+.041,z,w-.04,.099,d-.04,metal)
}
function scholar(b,lod){
  const flat=b.scholarHouse===6
  T(b.x,0,b.z,b.yaw)
  // The study units sit further from the lawn than the stair.
  const mid=flat?1.45:-1.05
  softBlock(mid,6.46,6.65,6.31,lod)
  softBlock(mid-4.11,5.79,3.22,2.69,lod)
  if(!flat){
    B(0,1.248,2.89,2.98,2.45,1.55,buff,'brick')
    softBlock(5.12,3.69,3.64,3.19,lod)
    E0(0,3.21,5.12,1.27,.54,1.27,cream)
  }
  if(lod!==2){
    const z=mid-5.76
    B(0,1.13,z,1.21,2.32,.24,dark)
    B(0,1.083,z-.17,1.07,2.18,.14,frame,'wood')
    B(0,2.397,z-.05,1.86,.34,.72,lintel)
    B(0,1.03,z-.259,.791,.124,.044,metal)
    if(!lod)L(.82,1.64,z-.02,.267,.32,''+b.scholarHouse,metal,cream)
    for(const [x,y,u,w,h] of [[-3.23,1.54,mid-1.24,2.54,1.82],[-3.23,4.6,mid+1.05,2.61,1.59],
      [-2.89,1.42,mid-4.12,1.47,1.72],[3.23,4.43,mid-.68,.68,.74],...flat?[]:[[-1.84,1.52,5.12,2.23,1.61]]]){
      B(x,y,u,.31,h,w,frame,'wood')
      B(x+Math.sign(x)*.174,y,u,.14,h-.21,w-.23,glass,'glass')
      if(!lod)B(x+Math.sign(x)*.261,y,u,.08,h,.085,frame,'wood')
    }
    E0(0,6.41,mid+.76,1.41,.41,1.41,cream)
  }
  P()
}
function teaching(b,lod){
  const {w,d,h}=b
  const mtc=b.name==='Medical Teaching Centre',life=b.type==='gibbet'
  const brick=life?0x9f7559:mtc?0x99513a:0xa47356,roof=0x58616a
  T(b.x,0,b.z,b.yaw)
  B(0,h/2,0,w,h,d,brick,'brick')
  B(0,h,0,w+.28,.33,d+.28,roof,'metal')
  B(0,h+.61,d*.16,w*.53,1.03,d*.44,0x798185,'metal')
  // The shaded projecting porch and lightweight ribbon glazing contrast
  // with the long, uninterrupted brickwork of the older blocks.
  const bands=life?4:3,dy=h/bands
  for(let j=0;j<4;j++){
    const W=j%2?d:w,D=j%2?w:d,n=Math.floor(W/2.82)
    T(0,0,0,PI*j/2)
    for(let i=0;i<bands;i++){
      const y=(i+.536)*dy
      B(0,y,-D/2,W-1.4,dy*.59,.197,dark,'darkglass')
      if(lod>1)continue
      B(0,y-.312*dy,-D/2-.07,W-1.25,.14,.32,lintel)
      const width=(W-1.58)/n
      for(let bay=0;bay<n;bay++){
        const x=(bay+.5-n/2)*width
        B(x,y,-D/2-.124,width-.13,dy*.512,.13,((i*11+bay+j*2)%6)?glass:0x657479,'glass')
        B(x-width*.5,y,-D/2-.13,.118,dy*.597,.195,metal,'metal')
        if(!lod){
          B(x+width*.174,y,-D/2-.216,.055,dy*.55,.072,metal)
          B(x,y+.124*dy,-D/2-.216,width,.069,.071,metal)
        }
      }
    }
    P()
  }
  T(0,0,-d/2)
  const title=life?'SCHOOL OF LIFE SCIENCES':mtc?'MEDICAL TEACHING CENTRE':'WARWICK MEDICAL SCHOOL'
  const ink=life?teal:mtc?0x364155:0x683d5c
  B(0,1.79,-.29,10.47,3.61,.79,metal,'metal')
  B(0,3.29,-1.18,11.24,.253,2.63,roof,'metal')
  B(0,3.61,-2.41,11.26,.663,.172,ink)
  L(0,3.61,-2.513,9.43,.517,title,ink,cream)
  if(lod!==2){
    for(const s of [-1,1]){
      for(let k=0;k<3;k++)B(s*(.762+1.632*k),1.592,-.699,1.476,2.916,.123,k?glass:0x223746,'darkglass')
      B(s*2.467,1.482,-.772,4.83,.064,.028,cream)
      B(s*.173,1.372,-.865,.047,.68,.066,cream,'metal')
      B(s*4.87,3.03,-1.218,.119,.081,2.26,cream,'lit')
    }
    L(2.86,1.978,-.779,2.32,.34,mtc?'RECEPTION':'WARWICK',ink,cream)
  }
  P();P()
}
window.building=(b,lod)=>{
  if(b.scholarHouse)return scholar(b,lod)
  if(b.type==='gibbet'||b.med&&['Medical Teaching Centre','Warwick Medical School'].includes(b.name))return teaching(b,lod)
  old(b,lod)
}
})()
