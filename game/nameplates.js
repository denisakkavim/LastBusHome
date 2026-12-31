// Lettering is laid out once, in game metres. A cell can disappear and come
// back at another LOD without changing the location of a post or its collider.
;(() => {
'use strict'
const {sin,cos,abs,min,max,PI,round}=Math
const {box:B,cyl:C,sign:S,push:T,pop:P}=G
const H=PI/2, plates=[]
const styles={
  cast:   {face:0x282b2a,ink:0xf6ecd8,rim:0x171c1c,h:.265,em:.115},
  enamel: {face:0xe7e3d8,ink:0x20272e,rim:0x282d2d,h:.23,em:.106},
  roads:  {face:0xf4f3e9,ink:0x161d21,rim:0x687171,h:.215,em:.1},
  city:   {face:0xf1f1e8,ink:0x1e2631,rim:0x38424a,h:.265,em:.106},
  campus: {face:0xf4f2ed,ink:0x422b5e,rim:0x54545e,h:1.96,em:.086}
}
const {cast,enamel,city,campus}=styles
G.labelTypeface=(text,bg,fg)=>{
  if(bg===0x1b6153&&fg===0xe1dfc1)return '42px "Chalkboard SE", "Comic Sans MS", cursive'
  if(bg===cast.face&&fg===cast.ink)return 'bold 47px Georgia, serif'
  if(bg===campus.face&&fg===campus.ink)return '600 45px "Helvetica Neue", Arial, sans-serif'
  if(bg===enamel.face&&fg===enamel.ink)return 'bold 47px "Arial Narrow", Arial, sans-serif'
  return G.paradeTypeface?.(text,bg,fg)
}
function width(text,style){
  if(style===campus)return 1.26
  let units=0
  for(const c of text)units+='I .'.includes(c)?.4:'MW'.includes(c)?1.28:.92
  return max(.88,.2+units*style.em)
}
// Tangents of actual blank side walls and front cornices near terrace ends.
// Exclude named landmarks and custom shop models with different floor heights.
const mounts=[]
for(const b of atlas.buildings){
  if(b.venue||b.name||!['regency','highstreet','shops','terrace'].includes(b.type))continue
  const ct=cos(b.yaw),st=sin(b.yaw)
  if(abs(b.x+88.9)<.01&&b.z> -362&&b.z< -138){
    // The projecting fascia above No. 116 hides its string course.
    // Mount in the first-floor pier between the two sashes instead.
    if(abs(b.z+213.5)<.01)mounts.push({x:b.x+b.d*.5,z:b.z-b.w*(.5-.109),
      yaw:b.yaw,dx:0,dz:0,offset:.008,y:4.83,limit:1.62})
    continue
  }
  for(const k of [-1,1]){
    const corner={x:b.x+k*b.w*.5*ct+b.d*.5*st,z:b.z+k*b.w*.5*st-b.d*.5*ct}
    mounts.push({...corner,yaw:b.yaw+k*H,dx:-st,dz:ct,offset:.008,y:3.025,limit:b.d})
    if(b.type!=='terrace')mounts.push({...corner,yaw:b.yaw,dx:-k*ct,dz:-k*st,offset:.468,y:3.706,limit:b.w})
  }
}
function corner(s,n,away,w){
  let best=null,cost=Infinity
  for(const m of mounts){
    if(abs(m.x-n.x)>26||abs(m.z-n.z)>26||m.limit<w+.6)continue
    const c=cos(m.yaw),t=sin(m.yaw)
    const x=m.x+m.dx*(w*.5+.38)+t*m.offset,z=m.z+m.dz*(w*.5+.38)-c*m.offset
    const lateral=(x-n.x)*s.cos+(z-n.z)*s.sin
    if(abs(lateral)<s.w*.5+1.28||abs(lateral)>s.w*.5+7)continue
    if((t*s.cos-c*s.sin)*Math.sign(lateral)>-.985)continue
    const along=((x-n.x)*s.sin-(z-n.z)*s.cos)*away
    if(along<n.trim+w*.5-.25||along>min(s.l*.5,19))continue
    // At Clarence Terrace the Warwick Street plate shares a corner with Dale Street.
    const terrace=s.road.name==='Warwick Street'&&n.x===-340&&z>n.z
    const score=along+abs(lateral)*.45-(terrace?6:0)
    if(score>=cost||plates.some(p=>world.dist(p,{x,z})<1.13))continue
    // A return wall of one building may butt directly into the next lot.
    if([-.5,0,.5].some(i=>world.blocked(x+c*w*i+t*.34,z+t*w*i-c*.34,.12)))continue
    best={x,z,y:m.y,yaw:m.yaw,wall:true};cost=score
  }
  return best
}
const onCampus=/^(University Road|Library Road|Bus Interchange|Scarman Road|Health Centre Road|Lakeside|Rootes|Cryfield Road|Medical School Road|University Science Park)$/
const landmarks=new Set(['The Piazza','The Library','The Oculus','Westwood','Mathematics','Computer Science','Physics','Senate House','Rootes','Sherbourne','Bluebell','Lakeside','Jack Martin','Arthur Vick','Gibbet Hill','University House','Engineering','Tocil','Humanities','Students’ Union','Social Sciences'])
function block(p,lod){
  const {w,label,yaw,x,z}=p,{face,ink,rim,h}=campus
  B(0,.18,0,w-.12,.24,.145,rim,'metal')
  B(0,.3+h*.5,0,w,h,.128,face,'metal')
  B(0,.35,0,w+.005,.036,.133,ink)
  if(lod)return
  for(let i=0;i<2;i++){
    const th=yaw+i*PI
    T(0,0,0,i*PI)
    B(0,1.84,-.067,w-.135,.012,.007,ink)
    S(0,2.02,-.073,min(w-.095,.097*label.length),.235,label,face,ink)
    for(let j=0;j<p.directions.length;j++){
      const d=p.directions[j],dx=d.x-x,dz=d.z-z,y=1.63-j*.248
      // The viewer looks along local +Z. Their right is local -X. Arrows
      // indicate relative bearings on each face, not step-by-step routes.
      const a=round(Math.atan2(-dx*cos(th)-dz*sin(th),-dx*sin(th)+dz*cos(th))/(PI/4))*PI/4
      const span=min(.88,max(.493,.069*d.name.length))
      S(.328-span/2,y,-.073,span,.16,d.name,face,ink)
      T(.452,y,-.075,0,0,a)
      B(0,0,0,.017,.108,.008,ink)
      for(const k of [-1,1])B(k*.019,.032,0,.016,.071,.008,ink,'plain',0,0,k*.812)
      P()
    }
    P()
  }
}
function draw(p,lod){
  if(lod===2)return
  const {x,z,y,yaw,label,w,style,wall}=p
  const {ink,face,rim,h}=style
  T(x,0,z,yaw)
  if(style===campus){block(p,lod);P();return}
  const metal=style===enamel?0x373e3e:0x90989a
  if(!wall)for(const k of [-1,1]){
    const u=k*(w*.5-.121)
    if(style===city)B(u,y*.5+.025,.051,.064,y+.064,.064,metal,'metal')
    else C(u,y*.5+.024,.054,.052,y+.057,.052,metal,'metal')
    if(!lod){
      if(style===enamel){
        C(u,.279,.054,.087,.348,.087,rim,'metal')
        C(u,.465,.054,.105,.038,.105,rim,'metal')
      }else C(u,.176,.054,.095,.138,.095,0x666968,'metal')
      B(u,y,.055,.121,.044,.071,rim,'metal')
    }
  }
  B(0,y,-.012,w,h,.043,rim,'metal')
  if(lod){
    B(0,y,-.037,w-.021,h-.023,.008,face);P();return
  }
  B(0,y,-.039,w-.017,h-.017,.013,face)
  if(style===cast||style===city){
    for(const k of [-1,1]){
      B(0,y+k*(h/2-.024),-.049,w-.043,.009,.009,ink,'metal')
      B(k*(w/2-.024),y,-.049,.009,h-.043,.009,ink,'metal')
    }
  }
  const inset=(style===cast||style===city) ? .063 : .035
  S(0,y,-.05,w-.112,h-inset,label,face,ink)
  for(const k of [-1,1])C(k*(w*.5-.048),y,-.054,.018,.012,.018,metal,'metal',0,H)
  P()
}
function install(p,label,style,w){
  Object.assign(p,{label,style,w})
  if(style===campus)p.directions=atlas.pois.filter(q=>landmarks.has(q.name)&&q.name!==label&&world.dist(p,q)>12)
    .sort((a,b)=>world.dist(p,a)-world.dist(p,b)).slice(0,4)
  plates.push(p)
  world.feature(p.x,p.z,2.7,lod=>draw(p,lod))
}
function at(s,n,away){
  if(!n.edges.some(e=>e.road.kind!=='path'&&e.road.kind!=='bridge'&&e.road.name!==s.road.name))return
  if(s.l-s.a.trim-s.b.trim<7)return
  const spa=n.z> -630,cov=n.z< -3350,middle=spa&&n.z<0&&n.z> -550
  const university=cov&&n.x< -600&&onCampus.test(s.road.name)
  const name=s.road.name==='The Parade'?'Parade':s.road.name
  const label=university?name:name.toUpperCase()
  if(plates.some(p=>p.label===label&&world.dist(n,p)<(university?125:77)))return
  let style=middle?cast:cov?city:enamel,w=width(label,style)
  if(!university){
    const wall=corner(s,n,away,w)
    if(wall)return install(wall,label,style,w)
  }
  style=university?campus:cov?city:middle||!spa?enamel:styles.roads
  w=width(label,style)
  const k=(n.id&1)?1:-1
  for(const extra of [1.8,3.6,5.4,8.4,12.8])for(const side of [k,-k]){
    if(n.trim+extra>s.l*.5)continue
    const p=world.point(s,side*(s.w*.5+2.32),away*(s.l*.5-n.trim-extra))
    const yaw=s.yaw-side*H
    if(world.nearestRoad(p.x,p.z).gap<1.93||plates.some(o=>world.dist(o,p)<3.8))continue
    if(atlas.stops.some(o=>world.dist(o,p)<10)||atlas.pois.some(o=>world.dist(o,p)<2.8))continue
    if([-.5,0,.5].some(i=>world.blocked(p.x+i*w*cos(yaw),p.z+i*w*sin(yaw),.27)))continue
    if(!world.furniture('nameplate',p.x,p.z,w,.19,yaw))continue
    const y=style===city ? .94 : style===enamel ? 1.035 : .858
    return install({...p,y,yaw},label,style,w)
  }
}
for(const s of world.segments){
  if(s.road.kind!=='street'||/approach$/i.test(s.road.name))continue
  at(s,s.a,1);at(s,s.b,-1)
}
world.nameplates=plates
})()
