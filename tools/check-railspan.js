// Keep motorway beams and their edge paint out of the crossing streets.
// Read the generated mesh so a caller that ignores railSpan fails too.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {abs,hypot}=Math

// Separating axes of a guardrail and either a crossing's carriageway or
// its paved stretch. Include the short extension of tarmac past a node.
function overlaps(b,t,lo,hi,w){
  if(hi<=lo)return false
  const p=world.point(t,0,(lo+hi)*.5),l=(hi-lo)*.5
  const x=p.x-b.x,z=p.z-b.z
  const c=abs(t.cos*b.c+t.sin*b.s),s=abs(t.sin*b.c-t.cos*b.s)
  return abs(x*b.c+z*b.s)<b.w+c*w+s*l&&abs(z*b.c-x*b.s)<b.d+s*w+c*l&&
         abs(x*t.cos+z*t.sin)<w+c*b.w+s*b.d&&abs(z*t.cos-x*t.sin)<l+s*b.w+c*b.d
}
const highways=world.segments.filter(s=>s.road.kind==='motorway')
const crossings=world.segments.filter(s=>!s.path&&!s.rail&&s.road.kind!=='motorway')
let pieces=0,open=0,closed=0,croft=0
for(const s of highways){
  const near=crossings.filter(t=>world.dist(s,t)<.5*(s.l+t.l+s.w+t.w)+6)
  const junction=n=>n.edges.some(e=>!['motorway','path'].includes(e.road.kind))
  const width={inner:.33,outer:s.w*.5+.31,line:s.w*.5-.26}
  for(const k of [-1,1]){
    for(const r of [width.inner,width.outer]){
      const {lo,hi}=worldArt.railSpan(s,k,r)
      assert(hi-lo>s.l*.5,'Lost most of a continuous barrier')
      for(const [node,gap] of [[s.a,s.l*.5-hi],[s.b,s.l*.5+lo]]){
        if(junction(node)){
          assert(gap>=node.trim-.001,'Narrow turning')
          if(node.edges.some(e=>e.road.name==='Croft Road'))croft=Math.max(croft,gap)
          open++
        }else if(node.edges.length===1){
          if(r===width.inner)assert(gap>6,'No U-turn at the world boundary')
        }else{
          const t=highways.find(t=>s!==t&&(t.a===node||t.b===node))
          const j=t.a===s.b||t.b===s.a?k:-k
          const next=worldArt.railSpan(t,j,r)
          const p=world.point(s,k*r,node===s.a?hi:lo)
          const q=world.point(t,j*r,node===t.a?next.hi:next.lo)
          assert(world.dist(p,q)<.001,'Gap between the ends of a bend')
          closed++
        }
      }
    }
  }
  for(const lod of [0,1,2]){
    G.begin();worldArt.street(s,lod)
    const data=G.end().box,totals={}
    for(let i=0;i<data.length;i+=16){
      const y=data[i+13],h=data[i+5],type=abs(y-.62)<.001&&abs(h-.47)<.001?'outer':
        abs(y-.36)<.001&&abs(h-.71)<.001?'inner':abs(y-.013)<.001&&abs(h-.01)<.001?'line':null
      if(!type)continue
      const b={x:data[i+12],z:data[i+14],c:s.cos,s:s.sin,w:.5*hypot(data[i],data[i+2]),d:.5*hypot(data[i+8],data[i+10])}
      const u=rooms.local(s,b).x,key=type+Math.sign(u)
      assert(abs(abs(u)-width[type])<.002)
      totals[key]=(totals[key]||0)+b.d*2-.001
      for(const t of near){
        const end=t.l*.5+(t.paved?.09:.7)
        const where=s.road.name+' × '+t.road.name+' · '+type+' at '+[b.x,b.z]
        assert(!overlaps(b,t,-end,end,t.w*.5),where+' over the road')
        if(t.paved)assert(!overlaps(b,t,t.b.trim-t.l*.5,t.l*.5-t.a.trim,t.w*.5+2.72),where+' over the footway')
      }
      pieces++
    }
    for(const k of [-1,1])for(const type in width){
      const {lo,hi}=worldArt.railSpan(s,k,width[type==='line'?'outer':type])
      assert(abs(totals[type+k]-(hi-lo))<.003,'Beam or verge paint missing')
    }
  }
}
assert(croft>15,'The diagonal mouth of Croft Road needs more than a half-width trim')
assert(open>0&&closed>0&&pieces>0)
console.log('Junctions · '+highways.length+' carriageways · '+pieces+' rendered sections · '+open+' setbacks · '+closed+' continuous rail ends · longest Croft Road cut '+croft.toFixed(2)+' m')

// Check the collision map along each piece of visible steel. A pedestrian
// may come up to a barrier, the driving camera may pass over it.
let samples=0,contacts=0,passes=0
for(const s of highways)for(const k of [-1,1]){
  for(const r of [0,.33,s.w*.5+.31]){
    const {lo,hi}=worldArt.railSpan(s,k,r)
    for(let v=lo+.15;v<hi;v+=.47){
      const {x,z}=world.point(s,k*r,v)
      assert(world.blocked(x,z,.17),'Ghost barrier '+[x,z])
      assert(!world.blocked(x,z,.17,true),'Blocked camera '+[x,z])
      samples++
    }
  }
  // Use the production chassis on the shortest stretch too.
  for(const hz of [30,60,120])for(const type of ['pixo','van']){
    const pose=(u,v,yaw)=>({...world.point(s,k*u,v),type,yaw,speed:20,wet:hz===60?1:0})
    for(const dir of [-1,1]){
      const hit=pose(s.w*.25,0,s.yaw+k*dir*Math.PI/2)
      for(let i=0;i<hz&&!hit.bump;i++)cast.drive(hit,{gas:true},1/hz,world.blocked)
      assert(hit.bump,'Missed rail '+[s.a.x,k,type,hz,dir])
      const edge=k*rooms.local(s,hit).x+dir*cast.size(type)[1]/2
      assert(dir<0?edge>.11:edge<s.w*.5+.54,'Penetration '+[s.a.x,k,type,hz,edge])
      contacts++
    }
    const pass=pose(s.w*.365,-k*17,s.yaw+(k>0?Math.PI:0))
    for(let i=0;i<hz*1.6;i++){
      cast.drive(pass,{},1/hz,world.blocked)
      assert(!pass.bump,'Shoulder collision '+[s.a.x,k,type,hz])
    }
    assert(k*rooms.local(s,pass).z>9,'Vehicle stalled')
    passes++
  }
}
console.log('Armco · '+samples+' foot and camera samples · '+contacts+' Pixo and van impacts · '+passes+' dry and wet passes')

// Opt in to the long run. Let real traffic approach each end, bend and
// junction. Check the oriented body of each live car at 10 Hz. This also
// catches the U-turns that drivers make at the last node on the A45.
if(process.argv.includes('--traffic')){
  const points=world.nodes.filter(n=>n.edges.some(e=>e.road.kind==='motorway'))
  const rails=world.fittings.filter(o=>o.kind==='guardrail')
  let positions=0
  for(const center of points){
    const {x,z}=center
    const near=rails.filter(o=>world.dist(o,center)<o.d+40)
    cast.init(atlas,world.nodes)
    const ctx={x,z,hour:16.5,rain:.2,nearby:world.parked.filter(c=>world.dist(c,center)<260),blocked:world.blocked}
    for(let tick=0;tick<30*50;tick++){
      cast.update(1/30,ctx)
      if(tick%3)continue
      for(const car of cast.traffic){
        if(abs(car.x-x)>25||abs(car.z-z)>25)continue
        positions++
        const [w,d]=cast.size(car.type),c=Math.cos(car.yaw),s=Math.sin(car.yaw)
        const t={x:car.x,z:car.z,cos:c,sin:s}
        for(const o of near){
          if(!overlaps(o,t,-d*.5,d*.5,w*.5))continue
          assert.fail(car.type+' hit a rail by '+[x,z]+' · '+car.e.road.name+' to '+car.next.road.name)
        }
      }
    }
  }
  assert(positions>10000)
  console.log('Moving traffic · '+positions+' vehicle poses around '+points.length+' nodes')
}

// Continue a pre-barrier journey saved in every section of the new steel.
// A distant field may have no stop or mapped path within 150 metres.
global.game={query:new URLSearchParams()}
global.addEventListener=()=>{}
require('../game/save')
let recovered=0
for(const rail of world.fittings.filter(o=>o.kind==='guardrail')){
  for(const u of [-.97,0,.97]){
    const p={x:rail.x-u*rail.d*rail.s,z:rail.z+u*rail.d*rail.c,yaw:.27}
    const state=game.journeyStore.prepare({p,stage:4,moves:[],choices:{},jobs:{flyloft:2},discovered:[],hour:16})
    assert(state?.recovered&&state.car===-1&&state.stage===4&&state.jobs.flyloft===2,'Lost prior journey '+[p.x,p.z])
    assert(!world.blocked(state.p.x,state.p.z,.35)&&world.dist(state.p,p)<150,'Unsafe refuge')
    assert(!game.journeyStore.prepare({...state,recovered:false}).recovered,'Repeated relocation')
    recovered++
  }
}
assert(recovered===highways.length*9)
console.log('Continue · '+recovered+' old saves in new barrier footprints recovered on foot')
