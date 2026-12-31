// The 2018 campus, in the game's own metres. See CAMPUS.md for source notes.
// Keep the five regional joins stable while reworking the pedestrian core.
(() => {
'use strict'
const A=window.atlas,pi=Math.PI,N=0,E=pi/2,S=pi,W=-pi/2
let seed=181018
const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
const lot=(type,name,x,z,w,d,h,yaw=S,solid=true)=>{
  const b={type,name,x,z,w,d,h,yaw,solid,seed:Math.floor(1e8*rand())}
  A.buildings.push(b)
  return b
}
function point(name,x,z,kind='place'){
  const p=A.pois.find(q=>q.name===name)
  if(p)Object.assign(p,{x,z})
  else A.pois.push({name,x,z,kind,area:'Warwick'})
}
function stop(name,x,z){Object.assign(A.stops.find(s=>s.name===name),{x,z})}
function road(name,points,width=7,kind='street'){A.roads.push({name,points,width,kind})}
function path(name,points,width=3.5){road(name,points,width,'path')}
function oval(x,z,w,h,n=24,irregular=0){
  return Array.from({length:n},(_,i)=>{
    const a=i*2*pi/n,r=1+irregular*Math.cos(3*a+.16)
    return [+(x+w*Math.cos(a)*r).toFixed(2),+(z+h*Math.sin(a)*r).toFixed(2)]
  })
}
function island(name,x,z,r){
  const points=oval(x,z,r,r,16);points.push(points[0])
  road(name+' roundabout',points,7,'roundabout')
  A.parks.push({name:name+' island',points:oval(x,z,r-3.5,r-3.5),trees:.2})
  return {n:points[12],s:points[4],e:points[0],w:points[8]}
}
function trees(ps){for(const [x,z,h] of ps)A.trees.push([x,z,h||7+5*rand()])}
const oldRoads=A.roads.findIndex(o=>o.name==='University roundabout')
const lastRoad=A.roads.findIndex(o=>o.name==='Arthur Vick Walk')
if(oldRoads<0||lastRoad<oldRoads)throw Error('Campus joins changed in atlas.js')
const keep=new Set(['Kirby Corner roundabout','Kenilworth Road','Stoneleigh Road','Medical School Road','Westwood Heath Road'])
const unchanged=A.roads.slice(oldRoads,lastRoad+1).filter(r=>keep.has(r.name))
A.roads.splice(oldRoads,lastRoad-oldRoads+1,...unchanged)
A.signals=A.signals.filter(([,z])=>z>-4100||z< -4800)
A.trees=A.trees.filter(([,z])=>z>-4100||z< -4800)
A.parks=A.parks.filter(p=>!['University island','Warwick Green','Tocil Wood','Lakeside','Cryfield'].includes(p.name))
A.water=A.water.filter(o=>!['Lakeside','Bluebell lake','Tocil lake','Jack Martin pool'].includes(o.name))
A.buildings=A.buildings.filter(b=>!(b.x< -540&&b.x> -1530&&b.z< -4100&&b.z> -4970))
const artsGate=island('Arts Centre',-1135,-4422,13)
const westGate=island('Scarman',-1281,-4571,17)
const westwoodGate=island('Westwood Heath',-1302,-4715,16)
const cryfield=island('Cryfield',-1119,-4201,15)
road('Gibbet Hill Road',[[-583,-3916],[-687,-3962],[-772,-4011],[-848,-4067],[-931,-4110],[-1007,-4158],cryfield.e],9)
road('Gibbet Hill Road',[cryfield.w,[-1182,-4253],[-1210,-4313],[-1230,-4383],[-1255,-4475],westGate.s],9)
road('Gibbet Hill Road',[westGate.n,[-1295,-4637],westwoodGate.s],9)
road('University Road',[cryfield.n,[-1135,-4278],[-1135,-4317],[-1135,-4350],[-1135,-4385],artsGate.s],10)
road('Bus Interchange',[[-1210,-4313],[-1135,-4317]],8)
road('Arts Centre approach',[[-1230,-4383],[-1135,-4385]],8)
road('Library Road',[artsGate.n,[-1135,-4487],[-1135,-4550],[-1135,-4571]],7)
road('University Road',[artsGate.e,[-1077,-4422],[-1014,-4422],[-958,-4422],[-918,-4462],[-898,-4529],[-898,-4571],[-898,-4605],[-924,-4670],[-1007,-4698]],8)
road('Scarman Road',[[-1501,-4571],[-1415,-4571],[-1334,-4571],westGate.w],7)
road('University Road',[westGate.e,[-1196,-4571],[-1135,-4571],[-1077,-4571],[-1053,-4571],[-1014,-4571],[-987,-4571],[-938,-4571],[-898,-4571]],8)
road('Kirby Corner Road',[westwoodGate.e,[-1241,-4715],[-1196,-4715],[-1113,-4713],[-1007,-4698],[-929,-4705],[-860,-4715]],8)
road('Westwood Heath Road',[westwoodGate.w,[-1396,-4715]],8)
road('Westwood Way',[westwoodGate.n,[-1294,-4780],[-1282,-4906],[-1241,-4971]],8)
road('Millburn Hill Road',[[-1113,-4713],[-1113,-4814],[-1113,-4889],[-1113,-4971]],7)
road('Avon Road',[[-1430,-4814],[-1294,-4780],[-1196,-4814],[-1113,-4814]],7)
road('University Science Park',[[-1241,-4971],[-1113,-4971],[-1007,-4971]],7)
road('Lynchgate Road',[[-826,-4715],[-751,-4715],[-657,-4715],[-541,-4663],[-541,-4575]],8)
road('Lynchgate Road',[[-918,-4462],[-890,-4463],[-723,-4468],[-708,-4590],[-657,-4715]],8)
road('Scarman approach',[[-1230,-4383],[-1310,-4383],[-1340,-4479],[-1334,-4571]],7)
road('Lakeside',[[-1340,-4479],[-1414,-4497],[-1478,-4513],[-1501,-4571]],7)
road('Cryfield Road',[cryfield.s,[-1121,-4124],[-1193,-4101],[-1299,-4123],[-1360,-4194],[-1353,-4272]],7)
road('Rootes',[[-1135,-4278],[-1072,-4278],[-1021,-4278]],6)
road('Health Centre Road',[[-1021,-4278],[-972,-4278],[-928,-4302],[-889,-4311],[-822,-4305],[-757,-4355]],6)
path('Arthur Vick path',[[-757,-4355],[-723,-4468]])
A.signals.push([-918,-4462],[-1196,-4715],[-1135,-4571])
stop('University Interchange',-1135,-4350)
// The last pair used to be centred on the bus road's junction at z=-4317.
// Keep lights, queues and shelters on the same kerb when adjusting a bay.
A.interchangeBays=[-24,20,42]
A.piazzaBenches=[-1114,-1081,-1006]
stop('University House',-1196,-4715)
stop('Westwood',-1113,-4889)
stop('Cannon Park',-657,-4715)
point('University Interchange',-1128,-4350,'bus')
path('The Piazza',[[-1135,-4350],[-1104,-4350],[-1084,-4350],[-1050,-4350],[-1011,-4350]],12)
path('Arts Centre steps',[[-1084,-4350],[-1084,-4364]],7)
path('Union steps',[[-1050,-4350],[-1050,-4334]],4)
path('University Walk',[[-1011,-4350],[-975,-4350],[-937,-4350],[-898,-4350],[-849,-4350],[-810,-4378],[-757,-4355]],5)
path('Senate House Walk',[[-1011,-4350],[-1014,-4392],[-1014,-4422],[-1014,-4457],[-1014,-4487],[-1014,-4522],[-1014,-4554],[-1014,-4571],[-1014,-4585]],5)
path('Library Walk',[[-1077,-4422],[-1077,-4432],[-1027,-4432],[-1027,-4487],[-1077,-4487],[-1077,-4522],[-1077,-4554],[-1077,-4571]],5)
path('Library bridge',[[-1135,-4487],[-1077,-4487],[-1027,-4487],[-1014,-4487],[-962,-4487],[-918,-4462]],4)
path('Academic Walk',[[-1014,-4522],[-962,-4522],[-898,-4529]],4)
// Academic Square. Keep the MSB alley between IMC and Computer Science.
// The low walk at x=-987 crosses the pond. The high glazed link is separate.
path('Library Walk',[[-1135,-4550],[-1077,-4554],[-1014,-4554],[-987,-4554],[-958,-4554]],4)
path('The Spine',[[-1077,-4571],[-1077,-4576],[-1104,-4576],[-1104,-4629],[-1113,-4713]],4)
path('Statistics Walk',[[-1053,-4571],[-1053,-4585],[-1053,-4629]],5)
path('Computer Science',[[-1053,-4585],[-1025,-4585],[-1014,-4585],[-997.5,-4585],[-987,-4582]],4)
path('Computer Science',[[-997.5,-4585],[-997.5,-4629]],2.8)
path('Zeeman Walk',[[-1104,-4629],[-1053,-4629],[-1046,-4629],[-997.5,-4629],[-987,-4629],[-984,-4629],[-944,-4629],[-928,-4620],[-898,-4605]],4.8)
path('Academic Square',[[-987,-4554],[-987,-4571],[-987,-4582]],4)
path('Zeeman Approach',[[-1014,-4554],[-987,-4571]],3.4)
path('Maths footbridge',[[-987,-4582],[-987,-4624]],3.8)
path('Academic Square',[[-987,-4624],[-987,-4629]],4)
path('Academic Square',[[-987,-4582],[-972,-4578],[-938,-4578],[-914,-4582],[-912,-4605],[-928,-4620]],3.1)
path('Academic Square',[[-938,-4578],[-938,-4571],[-938,-4561]],3.1)
path('Digital Laboratory',[[-958,-4554],[-958,-4561],[-938,-4561]],3.4)
path('Social Sciences',[[-1255,-4475],[-1194,-4487],[-1135,-4487]])
path('Rootes Walk',[[-1135,-4278],[-1166,-4278],[-1210,-4313]])
path('Westwood Path',[[-1113,-4814],[-1064,-4814],[-1008,-4814],[-1011,-4860],[-1007,-4971]])
path('Bluebell Way',[[-972,-4278],[-972,-4259],[-972,-4221],[-1007,-4158]])
path('Bluebell Walk',[[-1021,-4278],[-1024,-4241],[-1026,-4221],[-972,-4221],[-923,-4218],[-888,-4263],[-889,-4311]],4)
path('Rootes Square',[[-1072,-4278],[-1072,-4241],[-1024,-4241]])
path('University Avenue',[[-975,-4350],[-972,-4278]])
path('Jack Martin Walk',[[-898,-4350],[-889,-4311]])
path('Arthur Vick Walk',[[-810,-4378],[-804,-4405],[-796,-4458]])
path('Claycroft Walk',[[-708,-4590],[-755,-4578],[-786,-4575],[-867,-4575],[-890,-4506]],3.1)
path('Tocil Flats',[[-796,-4458],[-857,-4459],[-890,-4463],[-890,-4506],[-898,-4529]])
path('Tocil Walk',[[-937,-4350],[-937,-4386],[-937,-4422],[-958,-4422]],4)
path('Tocil Wood',[[-889,-4311],[-843,-4224],[-848,-4166],[-862,-4120],[-848,-4067],[-883,-3932],[-881,-3894]],3.4)
path('Lakeside Walk',[[-1230,-4383],[-1310,-4383],[-1349,-4373],[-1392,-4399],[-1466,-4418],[-1478,-4513]])
path('Heron Walk',[[-1353,-4272],[-1411,-4313],[-1466,-4418]])
path('Lakeside Court',[[-1340,-4479],[-1394,-4479],[-1414,-4497]])
path('Cannon Park Walk',[[-751,-4715],[-751,-4750],[-687,-4750],[-657,-4715]])
path('The Meadows',[[-1121,-4124],[-1144,-4071],[-1202,-4033],[-1299,-4123]])
path('Health Centre Walk',[[-1021,-4278],[-1005,-4328],[-1011,-4350]])
path('Warwick Business School',[[-1196,-4571],[-1196,-4637],[-1196,-4715]])
function park(name,points,trees){A.parks.push({name,points,trees})}
function water(name,x,z,w,h){A.water.push({name,points:oval(x,z,w,h,30,.12)})}
water('Lakeside',-1394,-4407,58,45)
water('Bluebell lake',-927,-4188,47,32)
water('Tocil lake',-818,-4258,32,21)
// The 2014 Economics Society guide places the little footbridge here.
// This shoreline is a compressed hand-drawn outline, not a surveyed bank.
A.water.push({name:'Maths Pond',points:[
  [-995.25,-4601.3],[-994.95,-4604.7],[-993.5,-4607.8],[-991.7,-4609.4],[-987,-4610],
  [-982,-4611],[-977,-4613],[-970,-4616],[-964,-4618],[-957,-4619],
  [-950,-4619.5],[-943,-4618.8],[-936,-4617.3],[-930,-4615.1],[-926,-4612.7],
  [-923,-4609.6],[-920,-4605.8],[-918.5,-4600.8],[-918.6,-4596],[-920.4,-4592],
  [-923,-4588.8],[-927,-4586.7],[-933,-4585.5],[-944,-4584.3],[-961,-4583.4],
  [-969,-4583.9],[-974,-4585],[-978.4,-4587.4],[-982,-4589.5],[-987,-4591],
  [-991,-4592.2],[-993.3,-4594.7],[-994.65,-4597.9]
]})
park('Tocil Wood',[[-949,-4181],[-922,-4254],[-831,-4273],[-730,-4209],[-723,-4088],[-791,-4044],[-894,-4014]],.61)
park('Warwick Green',[[-1289,-4431],[-1229,-4375],[-1184,-4231],[-1293,-4220],[-1327,-4315]],.25)
park('Lakeside',[[-1548,-4546],[-1396,-4539],[-1336,-4480],[-1341,-4323],[-1514,-4349]],.45)
park('Cryfield',[[-1473,-4287],[-1345,-4285],[-1217,-4185],[-1213,-3997],[-1396,-3978]],.25)
park('Tocil field',[[-884,-4453],[-810,-4435],[-787,-4372],[-876,-4347]],.27)
park('Heronbank',[[-1543,-4423],[-1484,-4423],[-1336,-4345],[-1326,-4291],[-1509,-4303]],.29)
// Three sides of the central square. Keep the SU where the venue team expect it.
lot('arts','Warwick Arts Centre',-1073,-4390,69,43,12,S)
lot('su','Students’ Union',-1054,-4313,65,35,9,N)
lot('library','Library',-1077,-4457,82,38,21,S)
lot('oculus','The Oculus',-967,-4383,48,37,12,S)
lot('maths','Zeeman Building',-984,-4652,52,28,16,S)
lot('dcs','Computer Science',-1025,-4606,46,23,13,S)
lot('msb','Mathematical Sciences',-1046,-4656,46,34,21,S)
lot('rootes','Rootes',-1097,-4252,42,17,11,N)
lot('jack','Jack Martin',-865,-4371,47,20,11,S)
lot('arthur','Arthur Vick',-776,-4388,30,17,10,W)
lot('bluebell','Bluebell',-948,-4234,37,17,16,N)
lot('lakeside','Lakeside',-1393,-4465,48,17,9,N)
lot('westwood','Westwood',-1056,-4838,51,20,10,S)
lot('uni','University House',-1241,-4677,67,36,12,N)
lot('cannon','Cannon Park',-688,-4797,123,68,9,S)
point('Warwick Arts Centre',-1084,-4364)
point('The Library',-1077,-4429)
point('The Oculus',-969,-4358)
point('Mathematics',-984,-4634)
point('Computer Science',-1025,-4591)
point('Maths Pond',-987,-4582,'water')
point('Academic Square',-981,-4627,'garden')
point('Rootes',-1100,-4266)
point('Jack Martin',-864,-4355)
point('Arthur Vick',-788,-4379)
point('Bluebell',-948,-4251)
point('Lakeside',-1394,-4478)
point('Westwood',-1056,-4822)
point('University House',-1241,-4704)
point('Cannon Park Shopping Centre',-687,-4750)
point('Campus lakes',-1349,-4373)
point('Mathematical Sciences Building',-1046,-4636,'study')
point('Rootes Grocery Store',-1102,-4343,'shopping')
point('Senate House',-1019,-4392,'study')
point('Warwick Business School',-1205,-4635,'study')
point('Tocil',-857,-4459,'halls')
const study=(name,x,z,w,d,h,yaw)=>lot('campus',name,x,z,w,d,h,yaw)
study('Rootes Building',-1103,-4311,25,39,10,N)
study('Senate House',-1027,-4391,33,14,14,E)
study('Humanities',-979,-4458,48,33,15,W)
study('Social Sciences',-1173,-4456,52,37,15,E)
study('Ramphal',-1177,-4531,56,41,15,E)
study('Warwick Business School',-1238,-4626,55,39,17,E)
study('Warwick Business School',-1170,-4616,54,26,15,W)
study('Physics',-1102,-4519,35,39,19,E)
study('Engineering',-1047,-4518,42,44,14,W)
study('Sciences',-974,-4504,38,17,13,S)
study('IMC',-1077,-4592,35,23,14,S)
study('International Digital Laboratory',-938,-4545,34,19,13,N)
study('Sports Centre',-893,-4408,51,30,12,S)
study('Health Centre',-948,-4327,26,16,7,S)
study('Millburn House',-1165,-4754,52,28,13,N)
study('The Slate',-1376,-4537,61,24,7,S)
study('Scarman',-1419,-4617,63,31,10,S)
study('Radcliffe',-1341,-4618,42,36,11,S)
const hall=(name,x,z,w,d,h,yaw=N)=>lot('halls',name,x,z,w,d,h,yaw)
hall('Rootes',-1094,-4229,29,13,11)
hall('Rootes',-1048,-4257,34,18,11)
hall('Rootes',-1052,-4222,32,16,11)
hall('Whitefields',-990,-4311,21,26,7,E)
hall('Whitefields',-993,-4263,21,15,7,E)
hall('Whitefields',-994,-4237,18,15,7,E)
hall('Jack Martin',-870,-4332,22,16,9)
hall('Jack Martin',-834,-4329,29,15,9)
hall('Arthur Vick',-766,-4426,31,18,9,W)
hall('Arthur Vick',-822,-4429,30,16,10,E)
hall('Tocil',-854,-4439,43,17,9)
hall('Tocil',-865,-4488,41,19,9,S)
hall('Tocil',-827,-4484,18,17,10,S)
hall('Tocil',-841,-4528,35,19,10,S)
hall('Claycroft',-786,-4562,37,16,9)
hall('Claycroft',-820,-4613,46,18,9,S)
hall('Claycroft',-774,-4663,43,17,9,S)
hall('Heronbank',-1443,-4462,39,20,10)
hall('Heronbank',-1501,-4454,41,18,10)
hall('Cryfield',-1191,-4204,40,19,8)
hall('Cryfield',-1223,-4171,49,17,8)
hall('Cryfield',-1239,-4209,32,17,8)
for(let i=0;i<3;i++)hall('Westwood',-1257+i*52,-4866,41,23,9,S)
for(let i=0;i<3;i++)hall('Westwood',-1224+i*38,-4938,30,19,12,S)
for(let i=0;i<2;i++)hall('Westwood',-1067,-4928+i*48,39,18,12,W)
for(let i=0;i<2;i++)lot('bluebell','Bluebell',-943+i*31,-4268-i*18,29,17,14,S)
trees([[-1093,-4335,7],[-1022,-4365,7],[-1107,-4365,6],[-1032,-4364,7],[-1002,-4358,6],[-1123,-4373,8]])
for(let i=0;i<6;i++)trees([[-1124,-4441-20*i],[-1023,-4448-23*i],[-927,-4334+20*i]])
for(let i=0;i<7;i++)trees([[-849,-4500-12*i],[-1108,-4293+10*i],[-1315,-4576-18*i]])
// Sherbourne's double courts, west of Lakeside. The middle path runs
// between the red brick faces and back to the north end of the lake.
path('Sherbourne Walk',[[-1478,-4513],[-1517,-4509],[-1546,-4509],[-1592,-4509],[-1638,-4509],[-1678,-4509]])
path('Sherbourne Green',[[-1517,-4509],[-1517,-4571],[-1501,-4571]])
path('Sherbourne Court',[[-1678,-4509],[-1678,-4571],[-1638,-4571],[-1592,-4571],[-1546,-4571],[-1517,-4571]])
park('Sherbourne Green',[[-1697,-4620],[-1512,-4620],[-1512,-4478],[-1697,-4453]],.09)
for(let i=0;i<9;i++){
  const line=Math.floor(i/3),x=-1546-(i%3)*46,z=[-4487,-4537,-4594][line]
  const b=hall('Sherbourne',x,z,38,16,12.85,line?S:N)
  b.sher=i+1
}
point('Sherbourne',-1546,-4499,'halls')
// Extra street elevations and forecourt furniture, rendered in world space.
// The operating stop is supplied by bus.js; these give it its adjacent bays.
const standard=window.building
window.building=function(b,lod){
  const {box:B,cyl:C,sign:L}=G, dark=0x343f46,glass=0x43616c,ivory=0xf2eedf,plum=0x512c60
  if(b.sher){
    G.push(b.x,0,b.z,b.yaw)
    B(0,7.97,0,38,9.77,16,b.sher>6?0x964d38:0xab5e48,'brick')
    B(0,1.55,0,38,3.1,16,0x454556,'brick')
    B(0,12.92,0,38.35,.19,16.31,dark,'metal')
    if(lod<2){
      for(let k of [-1,1]){
        B(0,6.52,8.18*k,4.7,12.83,.53,dark,'metal')
        for(let j=0;j<4;j++){
          let y=1.62+j*3.21
          B(0,y,k*8.49,4.44,2.94,.11,0x648594,'darkglass')
          for(let i=0;i<12;i++){
            let x=(i-5.5)*2.66+(i<6?-1.83:1.83)
            B(x,y,k*8.04,1.77,2.23,.16,dark,'metal')
            B(x,y+.03,k*8.15,1.59,2.04,.11,0x536c7a,'glass')
            if(!lod){
              B(x+.43,y,k*8.22,.069,2.09,.078,ivory)
              B(x,y-.99,k*8.221,1.86,.08,.22,0x9b9fa2)
              if(!(i%5))B(x,y+1.02,k*8.22,1.76,.23,.091,0xbb8457,'wood')
            }
          }
        }
        for(let i=-2;i<=2;i++)B(i*.98,6.45,k*8.6,.091,12.8,.074,0x9b9fa2)
      }
      B(0,2.93,-9.13,5,.18,2.41,dark)
      L(0,3.38,-9.97,4.78,.77,'SHERBOURNE   '+b.sher,plum,ivory)
      for(let k of [-1,1]){
        B(.714*k,1.46,-8.85,1.42,2.79,.17,dark)
        B(.714*k,1.5,-8.97,1.31,2.48,.067,glass,'darkglass')
        B(.147*k,1.46,-9.05,.061,.63,.051,ivory)
        B(2.26*k,1.46,-9.77,.104,2.82,.11,0x9b9fa2)
      }
      B(0,.024,-9.83,5.15,.167,3.75,0xb2aca2,'paving')
    }
    G.pop();return
  }
  if(b.type==='msb'){
    B(b.x,10.5,b.z,46,21,34,0xc7c0b4,'brick')
    B(b.x+15,10.65,b.z,6.5,21.3,34.6,0xa35942,'brick')
    for(const s of [-1,1])for(let i=0;i<6;i++){
      B(b.x-5.5,2+i*3.45,b.z+s*17,33,i?1.9:3.45,.22,glass,'darkglass')
      if(lod===0)for(let j=0;j<12;j++)B(b.x-22+j*3,2+i*3.45,b.z+s*17.14,.15,i?2:3.6,.34,i?dark:0x9e734d,'metal')
    }
    if(lod<2)L(b.x-6,4,b.z+17.42,14,1,'MATHEMATICAL SCIENCES',plum,ivory,S)
    return
  }
  standard?.(b,lod)
  if(lod===2)return
  if(b.type==='arts'){
    // A slice of the 20:20 site, leaving box office and Piazza walk clear.
    for(let i=0;i<9;i++){
      const x=-1105.5+2.5*i
      B(x,1.22,-4365,2.48,2.48,.19,i%3===0?0xdeb84d:plum,'metal')
      B(x,2.49,-4365,2.51,.09,.21,ivory)
      if(!lod&&i%3!==0)L(x,1.49,-4364.88,2.28,.59,i%3===1?'20:20':'ARTS CENTRE',plum,ivory,S)
    }
    for(const side of [-1,1])for(const t of A.interchangeBays){
      const x=-1135+side*6.51,z=-4350+t
      G.push(x,0,z,side<0?E:W)
      B(0,2.53,0,6.1,.132,1.65,dark,'metal')
      B(0,2.35,-.74,6.01,.26,.15,plum,'metal')
      B(0,.58,.31,4.8,.13,.42,0x8b7560,'wood')
      for(let j=-3;j<=3;j++)C(j,1.28,.58,.066,2.49,.066,dark,'metal')
      B(0,1.3,.63,5.94,.18,.04,0xafe1dd,'glass')
      if(!lod)L(0,2.33,-.839,5.53,.25,'UNIVERSITY OF WARWICK    /    UW'+(1+(side<0?0:3)+A.interchangeBays.indexOf(t)),plum,ivory)
      G.pop()
    }
    for(const x of A.piazzaBenches)for(const z of [-4359,-4341]){
      B(x,.46,z,3.1,.18,.79,0x84604b,'wood')
      for(const i of [-1,1])B(x+i,.24,z,.25,.49,.72,dark,'metal')
    }
  }
  if(b.name==='Rootes Building'){
    B(-1103,2,-4330.55,23,3.62,.34,glass,'glass')
    B(-1103,4.34,-4330.67,23,1.05,.45,plum)
    L(-1103,4.34,-4330.94,15,.85,'Rootes Grocery Store',plum,ivory)
    for(let i=-5;i<=5;i++)B(-1103+i*2,2,-4330.82,.105,3.69,.13,dark,'metal')
  }
}
})()
