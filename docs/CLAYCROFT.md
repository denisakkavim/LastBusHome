# Claycroft and the walk for milk

From the open Claycroft doorway, go south out of the court, east and then north past the long block. Keep on the signposted walk through the trees to Cannon Park. The turn towards the west takes you over a small timber bridge to Lynchgate and the academic loop. The car park access road ends at a shuttered entrance. Drivers must return to the roundabout.

## What the plans show

The [Warwick master plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf#page=1) gives the orientation of the hall, car park, adjacent pond, tree belt and stream. The north end of the court is closed. Some white lines seem to continue across the west wing. We have no independent evidence that a shortcut was open and kept the way round the south end of the range. The ten wings and door pin are unchanged.

The [2014 local planning report, pages 2–3](https://edemocracy.coventry.gov.uk/documents/s17911/FUL%202014%201161%20-%20Warwick%20Uni%20l%20Land%20NE%20of%20Academic%20Square.pdf#page=2) describes a six-level car park with perforated screens, corner stairs and vehicle access from the new roundabout. The report also shows a shared pedestrian and cyclist connection to the academic loop, a culvert and the purpose of the little balancing pond. These are proposals. [University minutes from April 2016](https://warwick.ac.uk/services/gov/committees/bcm/minutes/20160418_uec_open_minutes_april.pdf#page=2) describe the intended construction schedule. [Student reporting in January 2017](https://thetab.com/2017/01/18/plans-new-multi-storey-car-park-next-university-house-warwick-19258) puts opening in November 2016. The [campus planning document, page 9](https://coventrycitycouncil.inconsult.uk/gf2.ti/f/1625186/207405637.1/PDF/-/UoW%20Supplementary%20Planning%20Document%20Accessible%20Version%20Final.pdf#page=9) informed the varied vertical panels.

[The Boar’s July 2016 report](https://theboar.org/2016/07/safety-measures-cannon-park/) describes pedestrian refuges and a wider path on Lynchgate Road. [A local cyclist’s 2012 account](https://coventrycyclist.blogspot.com/2012/07/) places pedestrians on the way to Tesco near the university entrance. The refuge in the game interprets these arrangements. The exact crossing position, bollards and tactile paving are invented. The road is widened in play to clear buses on the bend. There is no claim that a modern pedestrian crossing existed there in 2018.

The [2018 student guide](https://theboar.org/2018/08/hall-wars/) gives a much shorter walk to the shops than [the centre’s walking estimate](https://cannonparkshopping.co.uk/visit/). The route in the pilot measures 545 game metres from the chosen door through the woods to the mall entrance. The road, walk and stream use one common plan scale. Individual paths, footbridges, the two branches through the copse, barriers and names on signs are interpreted. The stray trolley is a fictional detail prompted by a [later student account](https://theboar.org/2025/05/wheely-bad-ideas-and-the-folly-of-the-trolley-just-how-high-could-a-human-get-a-trolley-in-the-fab/).

## Repeating the pilot checks

`game/claycroft.js` runs after `game/cannon.js`. Run `node tools/check-claycroft.js` for the refuge, rails, decks, six public walks, the southern access and the parking structure at each detail level. Add `--walk` to hold W through the usual movement controller and steer between route nodes from the hall entrance to the shops, enter the mall and walk home into the hall. That step count measures fixed simulation updates. It says nothing about frame rate.

These screenshots used the private pilot launcher and existing Chrome offline. The trolley capture came before final paint adjustments at the barrier and crossing. The deck and crossing captures came after them.

```sh
sh tools/shoot ewan-deck 'view=-808.3581,-4666.5794,-1.5708,-.09,14.76,.35,1,2&clean' 1280,832
sh tools/shoot ewan-crossing 'view=-717.8372,-4882.1393,2.6737,-.078,15.72,.32,1,2&clean' 1280,832
sh tools/shoot ewan-receipt 'view=-729.582,-4689.4961,-.1419,.005,16.46,.35,1,2&clean' 1280,832
```

Ewan C, Claycroft and the walk for milk
