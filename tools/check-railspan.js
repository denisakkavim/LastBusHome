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
        }else{
          assert(abs(gap)<.001,'Break in a through section')
          closed++
        }
      }
    }
  }
  for(const lod of [0,1,2]){
    G.begin();worldArt.street(s,lod)
    const data=G.end().box,totals={}
    for(let i=0;i<data.length;i+=16){
      const y=data[i+13],type=abs(y-.62)<.001?'outer':abs(y-.36)<.001?'inner':abs(y-.013)<.001?'line':null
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
