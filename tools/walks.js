// Bind a portable visitor's guide to the actual room and bus registries.
// The published guide also holds its own photographic originals and tips.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const base=path.join(__dirname,'..'),file=path.join(base,'chronicles','experiments','kit-walks.html')
require('./test-world')
cast.init(atlas,world.nodes);bus.init(world.nodes,world.route);life.init()
const {round,abs,cos,sin,ceil}=Math
const metres=world.dist
let samples=0
function walk(start,p){
 const route=[start,...world.footRoute(start,p),p]
 let length=0
 for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i],d=metres(a,b),n=ceil(d/.115)
  length+=d
  for(let j=0;j<=n;j++){
   const t=n?j/n:1,q={x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t}
   samples++
   if(world.blocked(q.x,q.z,.25))return
   for(const car of world.parked){
    if(abs(q.x-car.x)>6||abs(q.z-car.z)>6)continue
    const {x,z}=rooms.local(car,q),[w,l]=cast.size(car.type)
    if(abs(x)<w/2+.25&&abs(z)<l/2+.25)return
   }
  }
 }
 const points=route.map(q=>pair([q.x,q.z]))
 return {lines:start.lines,stop:start.name,points,length:round(length)}
}
function pair(pt){assert(pt.every(Number.isFinite));return pt.map(n=>round(n*100)/100)}
const pins=atlas.pois.filter(p=>p.entry)
const walks=pins.map(p=>{
 const candidates=bus.platforms.slice().sort((a,b)=>metres(p,a)-metres(p,b))
 const choices={}
 const services={Leamington:['U1'],Kenilworth:['U1'],Warwick:['11','U1'],Coventry:['11']}[p.area]
 for(const s of candidates){
  const available=s.lines.filter(line=>services.includes(line)&&(!choices[line]||metres(s,p)<=choices[line].length+1))
  if(!available.length)continue
  const next=walk(s,p)
  if(next)for(const line of available)if(!choices[line]||next.length<choices[line].length)choices[line]=next
 }
 for(const service of services)assert(choices[service],service+' at '+p.name)
 const best=Object.values(choices).sort((a,b)=>a.length-b.length)[0]
 const gate=rooms.gates.find(g=>g.pin===p)
 if(!best)console.warn('No clear route',p.name)
 return {id:rooms.all.indexOf(gate.room),name:p.name,town:p.area,path:best,choices,aliases:gate.room.aliases||[],spots:gate.room.spots.map(s=>s.title)}
}).sort((a,b)=>a.name.replace(/^The /,'').localeCompare(b.name.replace(/^The /,''),'en'))
assert.equal(new Set(walks.map(p=>p.id)).size,rooms.all.length)
assert(walks.every(k=>k.id>=0&&k.path))
const blocks=atlas.buildings.map(o=>{
 const c=cos(o.yaw),s=sin(o.yaw)
 const rect=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[o.x+(i*o.w*c-j*o.d*s)/2,o.z+(i*o.w*s+j*o.d*c)/2])
 return (o.outline||rect).map(pair)
})
const roads=atlas.roads.map(o=>[o.kind,o.width,o.points.map(pair)])
const ponds=atlas.water.map(o=>o.points.map(pair)),green=atlas.parks.map(o=>o.points.map(pair))
const total=walks.reduce((t,p)=>t+p.path.length,0)
console.log('Checked',walks.length,'routes through',samples,'walking samples,',total,'game metres')
console.log('Including service-specific choices',walks.reduce((n,p)=>n+Object.keys(p.choices).length,0))
if(!process.argv.includes('--routes')){
 const old=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8').split('<!--PLATES-->')[1]):null
 const from=process.argv.indexOf('--photos')
 const directory=from<0?null:process.argv[from+1]
 const notes=directory?JSON.parse(fs.readFileSync(path.join(directory,'index.json'))):old?.plates.map(({src,...o})=>o)
 const plates=rooms.all.map((room,i)=>{
   const record=notes.find(n=>n.id===i)
   assert.equal(record.name,room.name)
   const src=directory?'data:image/jpeg;base64,'+fs.readFileSync(path.join(directory,i+'.jpg')).toString('base64'):old.plates[i].src
   assert(src.startsWith('data:image/jpeg;base64,/9j/')&&src.length>7000)
   return {...record,src}
 })
 const tips=process.argv.includes('--tips')?JSON.parse(fs.readFileSync(process.argv[process.argv.indexOf('--tips')+1],'utf8')):old?.tips
 assert(tips.length===plates.length&&tips.every(x=>typeof x==='string'&&x.length>10))
 const json=o=>JSON.stringify(o).replaceAll('<','\\u003c')
 const page=fs.readFileSync(path.join(__dirname,'walks.html'),'utf8')
  .replace('PLATE_DATA',()=>json({plates,tips})).replace('ATLAS_DATA',()=>json({walks,blocks,ponds,green,roads}))
 if(process.argv.includes('--check'))assert(page===fs.readFileSync(file,'utf8'),'Regenerate the walk-in guide')
 else fs.writeFileSync(file,page)
}
