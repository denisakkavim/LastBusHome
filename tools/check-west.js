// Render the west side of the Parade at the same three levels as the
// player. The packed sash payload must not allocate or mask a shop label.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const rows=atlas.buildings.filter(b=>Math.abs(b.x+88.9)<.01&&b.type==='shops'&&b.yaw===Math.PI/2&&!b.name&&!b.venue&&b.d===14&&b.z> -360&&b.z< -148)
assert.equal(rows.length,7)
function total(data){return Object.values(data).reduce((n,a)=>n+a.length/16,0)}
const oldCount=G.labels.length
G.begin()
G.panel(0,0,0,1,1,0x886642,'sash')
G.sash(0,0,0,1,1,3,4,0x886642)
const demo=G.end().sign,sash=demo[15]
assert.equal(demo[31],sash+34*32)
assert.equal(G.labels.length,oldCount)
G.begin()
G.sign(0,0,0,1,1,'test fascia',0x225533,0xffffff)
const words=G.end().sign[15]%32
const names=new Set()
const counts=[]
for(let lod=0;lod<3;lod++){
  G.begin()
  for(const b of rows)building(b,lod)
  const batch=G.end(),sign=batch.sign||[],types={}
  for(let i=15;i<sign.length;i+=16){
    const material=sign[i]%32,payload=Math.floor(sign[i]/32)
    if(material===words){
      assert(G.labels[payload])
      names.add(G.labels[payload][0])
    }
    if(material!==sash||!payload)continue
    assert([12,24,31,32,33,34,36].includes(payload),'Bad window dimensions')
    const x=sign[i-3],y=sign[i-2]
    assert(y>4&&x< -81&&x> -82,'Detached upper window')
    types[payload]=(types[payload]||0)+1
  }
  if(lod<2){
    assert(types[34]>35&&types[36]===2&&types[31]===2&&types[33]===2)
    assert(types[12]===4&&types[32]>19)
  }else assert.equal(Object.keys(types).length,0)
  if(lod===0)assert(batch.anthemion?.length>200,'Missing ironwork')
  counts.push({lod,parts:total(batch),sashes:Object.values(types).reduce((n,m)=>n+m,0)})
}
assert(counts[0].parts>counts[1].parts&&counts[1].parts>counts[2].parts)
for(const title of ['H & M','WHITE STUFF','M&S  FOOD','MARKS & SPENCER','PAVERS','HOUSE OF FRASER','Superdrug','Ryman','Co-op Travel','MOUNTAIN WAREHOUSE','TRESPASS','Nationwide','TAKING SHAPE','CeX','Planet Bong','BETFRED','HALIFAX','LEATHER','WELLIES','WOOL','SAVINGS','WINTER SUN'])assert(names.has(title),'Missing '+title)
console.table(counts)
console.log(rows.length+' west Parade rows, '+names.size+' distinct signs. Sash profiles and text payloads separate.')
