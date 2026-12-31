// Walk all eligible lots on every detail setting and ensure the same glass
// and fluorescent panes survive. A changing transform can change the shader's
// colour or cause a window to blink as the player approaches.
'use strict'
const assert=require('node:assert/strict')
require('../../tools/test-world.js')
const lots=atlas.buildings.filter(b=>
  (b.type==='office'||b.type==='slab')&&!b.name&&
  b.z< -5560&&b.z> -6390&&b.x>1050&&b.x<1685&&
  !(b.type==='office'&&b.z===-5943&&b.x>1529&&b.x<1582))
const parts=[0,0,0],windows=[0,0,0]
for(const b of lots){
  const frames=[]
  for(let level=0;level<3;level++){
    G.begin()
    building(b,level)
    const panes=[]
    for(const buffer of Object.values(G.end())){
      parts[level]+=buffer.length/16
      for(let j=0;j<buffer.length;j+=16){
        const mat=buffer[j+15]
        if(mat!==5&&mat!==8)continue
        const depth=Math.hypot(buffer[j+8],buffer[j+9],buffer[j+10])
        if(Math.abs(depth-(b.d-.118))>.001)continue
        windows[level]++
        panes.push(...buffer.slice(j,j+16))
      }
    }
    frames.push(panes)
  }
  for(const frame of frames.slice(1))
    assert.deepEqual(frame,frames[0],'Office lights change at '+b.x+', '+b.z)
}
assert(lots.length>80&&windows[0]>1000,'No central office blocks or lighting found')
console.log({lots:lots.length,parts,windows})
