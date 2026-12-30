// node tools/check-buildings.js — record every current lot at each distance.
// This deliberately includes sites which cannot all be on screen at the same time.
'use strict'
global.window = global
require('../game/geometry.js')
for(const f of ['geometry','atlas','buildings','town','campus','venues'])require('../game/'+f+'.js');
require('../game/buildings.js')
const totals = {}
const seen = new Set()
const assert = require('node:assert/strict')
const capture = () => {
  for(const b of atlas.buildings) {
    const row = totals[b.type] ??= {lots:0, near:0, middle:0, far:0}
    row.lots++
    for (let lod=0;lod<3;lod++) {
      G.begin()
      building(b,lod)
      const batch=G.end()
      const label=b.type+' at '+b.x+', '+b.z+' lod '+lod
      assert.ok(Object.keys(batch).length>0,'Empty '+label)
      // Cells regenerate after a sufficiently long trip away. A revisit
      // must preserve every transform, material and lettering index.
      G.begin()
      building(b,lod)
      assert.deepStrictEqual(G.end(),batch,'Changed on revisit '+label)
      for(const [shape,data] of Object.entries(batch)) {
        assert.ok(G.meshes[shape],'Unknown '+shape)
        assert.ok(data.every(Number.isFinite),'Non-finite transform '+label)
        for(let i=0;i<data.length;i+=16) {
          if(shape==='tri'){
            const [x,y,z,,a,b,c]=data.subarray(i,i+7)
            assert.ok(Math.hypot(y*c-z*b,z*a-x*c,x*b-y*a)>.00001,'Flat triangle '+label)
            continue
          }
          for(let j=0;j<12;j+=4) {
            const size=Math.hypot(...data.subarray(i+j,i+j+3))
            assert.ok(size>.0001&&size<300,'Unexpected '+shape+' axis '+size+' in '+label)
          }
        }
        row[['near','middle','far'][lod]]+=data.length/16
        seen.add(shape)
      }
    }
  }
}
capture()
for (const row of Object.values(totals)) {
  for (const key of ['near','middle','far']) row[key]=Math.round(row[key]/row.lots)
}
console.log('Mean instances per lot, including labels')
console.table(totals)
console.log(atlas.buildings.length,'lots;', G.labels.length,'distinct labels;',seen.size,'mesh types')
assert.ok(G.labels.length<1024,'Architecture exhausted the label atlas')
