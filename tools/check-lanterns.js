// Verify fixtures against the same launch manifest and path geometry the
// player uses. Sam's mesh check below inspects both faces, including arrows.
'use strict'
const assert=require('node:assert/strict')
require('./test-world.js')
const {point:g,yaw:a}=atlas.academic
const {signs,lights}=world.pathSigns
assert.equal(lights.length,26)
assert.equal(lights.filter(p=>p.low).length,3)
assert.equal(signs.length,5)
const models=[...world.cells.values()].flatMap(cell=>cell.models)
for(const p of [...lights,...signs]){
  assert(world.blocked(p.x,p.z,.01),'Walk-through furniture')
  assert(world.nearestRoad(p.x,p.z,false).gap>.4,'Furniture in traffic')
  const f=models.find(m=>m.location&&world.dist(m.location,p)<.001)
  assert(f,'Collider without a model')
  if(!p.source)continue
  assert(world.lights.includes(p.source)&&p.source[3]>0,'Missing bulb')
  for(const lod of [0,1,2]){
    G.begin();f(lod)
    const mesh=G.end()
    const bulb=mesh.cyl.findIndex((n,i)=>i%16===15&&n===8)
    assert(bulb>=15,'Dark lens')
    for(let i=0;i<3;i++)assert(Math.abs(mesh.cyl[bulb-3+i]-p.source[i])<.025,'Light off centre')
    assert(mesh.cyl[13]-mesh.cyl[5]/2<-.124,'Floating lamp base')
  }
}
let sightlines=0
for(const [index,p] of signs.entries()){
  const turns=[[1,1,2,4],[6,0,0,4],[6,6,2,4],[0,2,2,4],[7,7,1,4]]
  assert.deepEqual(p.rows.map(r=>(Math.round((r.heading-p.yaw-Math.PI)*4/Math.PI)+16)%8),turns[index])
  assert.equal(p.rows.length,4)
  assert(p.rows.some(r=>r.name==='Mathematics'))
  for(const side of [-.91,0,.91]){
    const edge=rooms.worldPoint(p,side,0)
    assert(world.blocked(edge.x,edge.z,.007),'Passable sign edge')
  }
  // Trace through the whole sign rather than just checking the lamp
  // base against the player. Four lamps hid the writing on approach.
  const travel=[Math.atan2(5,27),a+Math.PI/2,a+Math.PI/2+Math.atan2(3,68),a,a+Math.atan2(28,19)][index]
  const frame={...p.junction,yaw:travel},z=rooms.local(frame,p).z
  for(let d=5;d<=18;d+=.5){
    const eye=rooms.worldPoint(frame,0,z+d),length=world.dist(eye,p)
    const yaw=Math.atan2(p.x-eye.x,eye.z-p.z)
    for(const lamp of lights){
      const q=rooms.local({...eye,yaw},lamp)
      if(q.z<0&&q.z>-length)assert(Math.abs(q.x)>.11-.94*q.z/length,'Lamp obscures '+p.rows[0].text)
    }
    sightlines++
  }
}
// Swing the camera back from the pond turn toward the IDL corner. The
// projecting aluminium frame must stop the boom before the building line.
assert(world.blocked(...g(-76,77.44),.08,true),'Camera inside the Digital Lab corner')
assert(!world.blocked(...g(-76,75),.35),'Obstructed turn into Academic Square')
// The old corner test still passed when a camera could get behind the
// glass between two ribs. Check each bay and keep the outer pavement clear.
const lab=atlas.buildings.find(b=>b.name==='International Digital Laboratory')
for(const side of [-1,1])for(let i=0;i<6;i++){
  const x=side*(5.59+(i+.5)*(lab.w/2-5.59)/6)
  const inside=rooms.worldPoint(lab,x,-lab.d/2-.49)
  const street=rooms.worldPoint(lab,x,-lab.d/2-.92)
  assert(world.blocked(inside.x,inside.z,.04,true),'Camera inside an IDL sill')
  assert(!world.blocked(street.x,street.z,.22,true),'Lost pavement at IDL')
}
// Check the actual recorded meshes. Correct destination coordinates alone
// don't catch an upside-down or mirrored arrow on the back of a board.
function verifyGuides(){
  let arrows=0
  const models=[...world.cells.values()].flatMap(cell=>cell.models)
  for(const p of world.pathSigns.signs){
    const draw=models.find(m=>m.location&&world.dist(m.location,p)<.001)
    assert(draw,'Missing campus directions at '+p.x)
    const c=Math.cos(p.yaw),s=Math.sin(p.yaw)
    for(const lod of [0,1,2]){
      G.begin();draw(lod);const mesh=G.end()
      const records=data=>Array.from({length:data.length/16},(_,i)=>data.subarray(i*16,i*16+16))
      const boxes=records(mesh.box)
      for(const side of [-1,1]){
        const support=boxes.find(b=>side*((b[12]-p.x)*c+(b[14]-p.z)*s)>.8&&b[5]>2)
        assert(support&&support[13]-support[5]/2<-.124,'Floating sign support')
      }
      if(lod===2)continue
      const labels=records(mesh.sign).filter(b=>G.labels[b[15]>>5][0])
      assert.equal(labels.length,2*p.rows.length)
      for(const row of p.rows)for(const side of [-1,1]){
        const label=labels.find(b=>G.labels[b[15]>>5][0]===row.text&&side*(b[0]*c+b[2]*s)>0)
        assert(label,'Missing label for '+row.text)
        const u=side*c,v=side*s
        const shaft=boxes.find(b=>Math.abs(b[13]-label[13])<.025&&
          (b[12]-p.x)*u+(b[14]-p.z)*v>.6&&Math.hypot(b[4],b[5],b[6])>.17)
        assert(shaft,'Missing arrow for '+row.text)
        // Project the shaft's vertical component into the ground plane
        // along the viewer's forward direction. Nearest 45-degree turn.
        const x=shaft[4]-v*shaft[5],z=shaft[6]+u*shaft[5]
        assert(x*Math.sin(row.heading)-z*Math.cos(row.heading)>Math.hypot(x,z)*Math.cos(Math.PI/8+.0001),'Reversed arrow for '+row.text)
        arrows++
      }
    }
  }
  return arrows
}
console.log({lights:lights.length,signs:signs.length,sightlines,arrows:verifyGuides()})
