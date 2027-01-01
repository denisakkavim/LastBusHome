// Build a visitor directory from the actual loaded thresholds. No geo APIs.
'use strict'
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
require('./test-world')
const pins=atlas.pois.filter(p=>p.entry)
const count=rooms.gates.length
const regions={Leamington:'Royal Leamington Spa',Kenilworth:'Kenilworth',Warwick:'Warwick and Cannon Park',Coventry:'Coventry'}
const names=new Map(rooms.gates.map(g=>[g.pin,g.room]))
const byTitle=s=>s.name.toLowerCase().replace(/^the /,'')
const book=['# Where can I go inside?', '',
'Press **M** and choose **Inside** to browse entrances. To search by name instead, press **/** and type. This replaces the Inside filter. Look for **Walk in** in the results and a mint door on the map.', '',
'After typing, use **↑ ↓** to pick a result and **Return** to select it. Press **Return again** to set a route, **F** to fast travel or **H** outdoors on foot to review a cab fare. Timed deliveries disable fast travel and cabs. Walk through the doorway or use **E** at the prompt. Inspect gold dots with **F**. **V** switches view inside and outside.', '',
'The game has **'+pins.length+' entrance pins**, **'+count+' thresholds** and **'+rooms.all.length+' interior spaces**. The two Satchwell entrances share a map pin. Four pins lead into the connected Students’ Union. Each space may include multiple floors, shops or rooms. An accessible building opens the portion modelled for the game.', '',
'Some places use the outdoor world itself. Walk into **Royal Priors** from the Parade or through the other entrances. Visit the **Piazza** in the open air. At **Maths Pond** walk to the edge, face the water and use **W + Space**. **E** gets you out.', '',
'The tables list stops from the in-game services. The closest is measured in a straight line on the compressed game map. A walk can be longer where a road, rail line or building gets in the way.', '']
const listed=new Set()
for(const [district,title] of Object.entries(regions)){
  const local=pins.filter(p=>p.area===district).sort((a,b)=>byTitle(a).localeCompare(byTitle(b),'en'))
  book.push('## '+title+' · '+local.length,'','| Search in the game | Nearest bus stop | Service |','| --- | --- | --- |')
  for(const p of local){
    const room=names.get(p)
    assert(room,'Unattached entrance '+p.name)
    const closest=atlas.stops.reduce((a,b)=>world.dist(p,a)<=world.dist(p,b)?a:b)
    const services=atlas.lines.filter(l=>l.stops.includes(closest.name)).map(l=>l.name)
    assert(services.length)
    book.push('| '+p.name+' | '+closest.name+' | '+services.join(' · ')+' |')
    listed.add(p)
  }
  book.push('')
}
assert.equal(listed.size,pins.length)
book.push('## A few connected places','',
'- For the Wetherspoons on the Parade, search **The Benjamin Satchwell**, **Spoons** or **Wetherspoons**.',
'- Visit **Sherbourne** for the 2018 flat. On foot choose **B → One year later · Sherbourne** for the [separate 2019 episode](SHERBOURNE.md).',
'- **The Terrace Bar** is upstairs in the Union. The Dirty Duck has its own entrance. Use the signs by the landings.',
'- For **MS.01 and MS.02** choose Mathematics. The Mathematical Sciences Building has its own entrance nearby.',
'- **Royal Priors** and **Cannon Park Shopping Centre** are different trips. Cannon Park has an entrance pin and the 11 stops nearby.',
'- **The Cathedral ruins** and the newer cathedral are separate visits. Spon Street, the IKEA, St John’s and the shops along that lane have exterior models.',
'','[How to play](../README.md) · [Controls](PLAY.md) · [Sources and interpretation](../GEOGRAPHY.md) · [Interior implementation](ROOMS.md)','')
const output=path.join(__dirname,'..','docs','VISIT.md')
const doc=book.join('\n')
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(output,'utf8'),doc,'Regenerate VISIT.md')
else fs.writeFileSync(output,doc)
console.log(rooms.all.length,count,pins.length)
