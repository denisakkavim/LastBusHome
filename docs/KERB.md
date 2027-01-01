# Clarendon Avenue and the first walk

`game/kerb.js` fits eight solid props, four overhead direction boards and crossing details to the Leamington streets. The hand-authored positions are in metres in the compressed grid in [town.js](../game/town.js). [Town survey notes](TOWN.md) describe the alignment.

## What I could place

- [Historic England, list 1381227](https://historicengland.org.uk/listing/the-list/list-entry/1381227) places three K6 kiosks on the north side of Clarendon Avenue, SP 31704 66271. The entry describes the ironwork, crown, roof and glazing. [Ell Brown’s photograph record, May 2016](https://www.flickr.com/photos/ell-r-brown/27280366876/) gives a period cross-check. [Town Council minutes](https://www.leamingtonspatowncouncil.gov.uk/wp-content/uploads/sites/115/2025/03/PR_17.03.22_Agenda.pdf#page=6) link this group to Christchurch Gardens.
- [Council report 10, 3 February 2022, §3.3](https://www.leamingtonspatowncouncil.gov.uk/wp-content/uploads/sites/115/2025/03/PR_03.02.22_Agenda.pdf#page=28) dates the Defibrillator header to 2017. Art Box was still a proposal in that report. Hence the pair of Telephone headers in our October 2018 scene. The order, intervals, orientation, payphone and cabinet details are interpretations. None of the three is interactive.
- [Warwick District Council’s cycle parking map](https://www.warwickdc.gov.uk/download/downloads/id/5702/cycle_parking_locations_in_royal_leamington_spa.pdf) identifies Sheffield stands in central Leamington. [Its 2022 notice](https://www.warwickdc.gov.uk/news/article/910/new_permanent_cycle_parking_in_leamington) distinguishes existing parking on Parade and Warwick Street from new facilities. The stand locations, bikes, locks and shopping bag are inventions. I could read the map legend online but could not verify the individual stand locations in 2018.
- The [town centres study, §6.46](https://www.southwarwickshire.org.uk/doc/212531/name/Town%20Centres%20Study%20VOLUME%201%20FINAL.pdf#page=73) describes tactile paving on the Parade. The game uses red tiles near the main crossings. The design, buttons and placement are approximate and the buttons are cosmetic. The two green-and-gold direction boards on each of two lamp columns are a route cue of our own. I left out the [later Commonwealth Games signage](https://www.warwickdc.gov.uk/news/article/856/new_signage_in_leamington_helping_visitors_find_their_way).

## How to revisit

The town objects are batched by `world.feature`. Each bike and kiosk has a `world.furniture` footprint. Rejected footprints skip the art too. Lettering and the fine mesh of the kiosk panes, the spokes, crossing studs and pushbutton faceplates drop out at medium detail. Nothing here requires per-frame simulation.

To verify a street edit, run the following from the project root.

```sh
node tools/check-atlas-world.js
node tools/check-rooms.js
node tools/check-tour.js
tools/shoot firstwalk smoke
tools/shoot kiosks 'view=-52,-488.92,-.04,-.09,15.2,.16,1,2&clean'
tools/shoot basket 'view=-64.21,-170.31,-2.365,-.351,16.29,.14,1,2&clean'
tools/shoot sign 'view=-65.26,-149.8,3.14,.008,16.2,.07,1,2&clean'
tools/shoot corner 'view=-65.41,-138.5,3.96,-.55,15.2,.3,1,2&clean'
tools/shoot across 'view=-63.27,-105,2.51,-.09,16.2,.22,1,2&clean'
```

The first footway runs south past the Town Hall and crosses towards the west side at the lights. This collision probe uses the actual launcher order, loaded scenery and static obstacles. It omits moving actors, parked vehicles and timing at the lights.

```sh
node - <<'JS'
require('./tools/test-world')
const assert = require('node:assert/strict')
for (const [kind,count] of [['kiosk',3],['bicycle',5]]) {
  const items = world.fittings.filter(f => f.kind === kind && f.z > -500 && f.z < -160)
  assert.equal(items.length,count,kind)
  for (const p of items) assert(world.blocked(p.x,p.z,0))
}
const route = [[-65.3,-189],[-65.3,-135.02],[-77.87,-135.02],[-77.87,-126.1],[-55,-84.55],[-44,-62.7]]
let samples=0
for(let i=1;i<route.length;i++){
  const [x,z]=route[i-1],[u,v]=route[i],n=Math.ceil(Math.hypot(u-x,v-z)*10)
  for(let j=0;j<=n;j++){
    const a=x+(u-x)*j/n,b=z+(v-z)*j/n
    assert(!world.blocked(a,b,.35),'Walk blocked at '+a+','+b)
    samples++
  }
}
console.log(samples+' clear samples')
JS
```
