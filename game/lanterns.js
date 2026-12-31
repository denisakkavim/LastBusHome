// A family of path lights and two-sided direction signs between the
// Interchange and Zeeman. All positions use Warwick's campus survey frames.
;(()=>{
'use strict'
const {push:T,pop:P,box:B,cyl:C,ball:E}=G
const {PI,sin,cos,atan2}=Math
const {point:g,yaw:a}=atlas.academic,{p}=atlas.fit
const ink=0x3b4148,rim=0x63696d,warm=0xffe0a7,steel=0x888e94
const lights=[],signs=[]
const heading=(p,q)=>atan2(q[0]-p[0],p[1]-q[1])
function shift([x,z],yaw,right,ahead){
  return [x+cos(yaw)*right+sin(yaw)*ahead,z+sin(yaw)*right-cos(yaw)*ahead]
}
function lantern(lod,low){
  // Narrow crown, louvred lens and service door. The low version marks
  // the last turn beside the Digital Lab and the approach to the lawn.
  if(low){
    C(0,.324,0,.195,.982,.195,ink,'metal')
    C(0,.838,0,.185,.127,.185,warm,'lamp')
    C(0,.925,0,.196,.076,.196,ink,'metal')
    if(!lod){
      E(0,.963,0,.195,.044,.195,ink,'metal')
      C(0,.011,0,.236,.303,.236,rim,'metal')
      C(0,.711,0,.202,.046,.202,steel,'metal')
    }
    return
  }
  C(0,2.092,0,.117,4.503,.117,ink,'metal')
  C(0,4.412,0,.337,.202,.337,0xffedce,'lamp')
  C(0,4.544,0,.639,.068,.639,ink,'metal')
  if(lod===2)return
  C(0,.484,0,.168,1.291,.168,ink,'metal')
  G.cone(0,4.288,0,.397,.086,.397,rim,'metal')
  E(0,4.584,0,.641,.149,.641,ink,'metal')
  if(lod)return
  C(0,-.023,0,.234,.26,.234,ink,'metal')
  C(0,1.139,0,.186,.036,.186,steel,'metal')
  B(0,.617,-.084,.089,.388,.022,rim,'metal')
  B(0,.747,-.097,.063,.027,.008,0xefc343)
  for(let i=0;i<3;i++)C(0,4.368+i*.051,0,.367,.014,.367,rim,'metal')
}
function light([x,z],yaw=a,low=false,energy=1.88){
  const w=low?.242:.235
  if(!world.furniture(low?'path bollard':'lamp',x,z,w,w,yaw))return
  const source=[x,low?.823:4.399,z,low?.67:energy]
  lights.push({x,z,yaw,low,source})
  world.lights.push(source)
  world.feature(x,z,low?1.23:4.73,lod=>{
    T(x,0,z,yaw)
    lantern(lod,low)
    P()
  })
}
function site([cx,cz],yaw,side,ahead,labels,angle=0){
  const junction=world.nearest({x:cx,z:cz},false)
  const [x,z]=shift([cx,cz],yaw,side,ahead)
  yaw+=PI+angle
  // Follow each walking route beyond the kerb. A short step to the
  // road centre would otherwise give every destination the same arrow.
  const rows=labels.map(([name,text=name])=>{
    const goal=atlas.pois.find(p=>p.name===name)
    const leg=goal&&world.route(junction,goal,false).find(n=>world.dist(n,junction)>6)
    return leg&&{name,text,heading:atan2(leg.x-junction.x,junction.z-leg.z)}
  }).filter(Boolean)
  if(!rows.length||!world.furniture('campus directions',x,z,1.93,.20,yaw))return
  const entry={x,z,yaw,junction,rows}
  signs.push(entry)
  world.feature(x,z,3,lod=>guide(entry,lod))
}
const corner=p(627,923),start=p(622,950),turn=heading(start,corner)
const forward=a+PI/2,level=g(-152,136),bend=g(-152,192)
const [near,across]=atlas.pavements.find(p=>p.name==='University Road').points
const interchange=['University Interchange','Bus Interchange'],maths=['Mathematics']
site(corner,turn,-3.88,-2.7,[
  ['Social Sciences'],maths,['Warwick Arts Centre','Arts Centre'],interchange
],.092)
site(g(-303,189),forward,3.43,-4.2,[
  ['The Library','Library'],maths,['Senate House'],interchange
],-.13)
site(near,heading(g(-220,189),bend),3.51,-4.8,[
  maths,['Computer Science'],['The Piazza','Piazza'],['Humanities']
],-.156)
site(across,a,-2.82,-3.4,[
  ['Engineering'],maths,['International Digital Laboratory','Digital Lab'],['Senate House']
],.139)
const fork=g(-84,111),approach=heading(g(-112,130),fork)
site(fork,approach,1.84,5.21,[
  ['Mathematics','Maths (Zeeman)'],['Computer Science'],['Tocil'],interchange
])
// Keep each lamp slightly up the path from its board. Existing street
// lights serve the University Road pavement between the two junctions.
light(shift(start,turn,2.86,-13.8),turn-PI/2)
light(shift(start,turn,2.93,6.57),turn-PI/2)
light(shift(corner,turn,-5.22,-5.86),turn+PI/2)
light(shift(corner,heading(corner,g(-373,189)),2.54,12.51),a)
for(const [u,v] of [[-369,186.38],[-350,191.47],[-330,186.52],[-310.17,193.97],[-289,186.44],[-268,191.41],[-247,186.56],[-225,191.51],[-205,187.13],[-184,193.11],[-165.5,196.51]]){
  light(g(u,v),v>189?a:a+PI)
}
light(g(-161.95,142.8),forward)
light(g(-143.4,131.89),a+PI)
light(g(-122.7,134.08),a)
light(shift(fork,approach,-2.54,-24),approach+PI/2)
light(g(-81.35,107.36),a+PI)
light(g(-86.61,94),forward)
light(g(-78.78,75.91),forward)
light(g(-78.76,56.2),forward,false,1.49)
for(const [u,v] of [[-81.01,85.66],[-73.51,69.6],[-78.76,44.37]]){
  light(g(u,v),a,true)
}
// The footpath meets University Road here. Keep the carriageway open,
// with buff blister paving on both sides at the informal crossing.
const [cx,cz]=level
world.feature(cx,cz,8,lod=>{
  T(cx,0,cz,a)
  for(const side of [-1,1]){
    // Bridge the 28 cm join between two rendered pavement sections.
    B(side*4.86,-.04,0,2.72,.30,.281,0xa7a099,'paving')
    B(side*3.583,.06,0,.165,.123,.281,0xbfb9a9,'stone')
    B(side*4.091,.11,0,.814,.013,2.414,0x947651)
    if(!lod)for(const j of [-1,1])for(let i=-2.5;i<3;i++){
      const x=side*(4.091+j*.201),z=i*.4
      B(x,.117,z,.393,.012,.392,(i+j+.5)%3?0xcaa96d:0xd6b475,'stone')
      G.blisters(x,.123,z,1,1,1,0xe3c389,'stone')
    }
  }
  P()
})
world.pathSigns={lights,signs}
// Wayfinding at eye level. Each row gets the same reflective finish across
// its full width, including the margin beside short names at night.
function guide(p,lod){
  const {box:B,sign:S,push:T,pop:P}=G
  const {PI,round,min,max}=Math
  const paper=0xf4f2ed,ink=0x422b5e,rail=0x454753,trim=0x85818b
  const height=p.rows.length*.37
  T(p.x,0,p.z,p.yaw)
  for(const k of [-1,1]){
    // Feet continue below grass at -.124 and the taller kerbs.
    B(k*.906,1.161,0,.087,2.641,.124,rail,'metal')
    if(!lod){
      B(k*.906,.048,0,.117,.387,.168,rail,'metal')
      B(k*.906,2.474,0,.094,.033,.14,trim,'metal')
    }
  }
  B(0,2.396-height/2,0,1.75,height+.021,.079,rail,'metal')
  B(0,2.446,0,1.736,.095,.113,ink)
  if(lod===2)B(0,2.392-height/2,0,1.727,height,.115,paper)
  else for(let i=0;i<p.rows.length;i++){
    const {text,heading}=p.rows[i],y=2.21-i*.37
    B(0,y,0,1.726,.357,.115,paper)
    // On the near face, the viewer faces yaw + PI. Their right is
    // local -X. Quantise once so the back is exactly opposite.
    const turn=round((heading-p.yaw-PI)/(PI/4))*PI/4
    // G.sign centres each name in 256 pixels. The 45 px campus type
    // is condensed at 239 px. Keep short lines flush with long ones.
    let em=0
    for(const ch of text)em+=' ilIj'.includes(ch)?.26:'frt'.includes(ch)?.35:'MWmw'.includes(ch)?.86:.571
    const width=min(1.42,max(.87,em*.164))
    const left=min(.852,.533+width*(.5-min(239,45*em)/512))
    for(const side of [0,PI]){
      T(0,0,0,side)
      S(0,y,-.061,1.718,.352,'',paper,ink)
      S(left-width/2,y,-.068,width,.303,text,paper,ink)
      T(.712,y,-.075,0,0,turn-side)
      B(0,-.007,0,.043,.188,.009,ink)
      for(const k of [-1,1])B(k*.044,.048,0,.042,.13,.009,ink,'plain',0,0,k*PI/4)
      P()
      P()
    }
  }
  P()
}
})()
