# Jephson Glasshouse

Edie M · 31 December 2026 · [Building and room](../game/glasshouse.js)

## Visiting

Search for **Temperate House** or **Jephson Glasshouse**, or follow the path from the Parade between the flowerbeds. The entrance is on the long side facing the river. Walk in or press **E**. The pond is straight ahead, the hive to the right. Use **F** near each, then visit the headphones on the table. Either order of collection works. The two takes live with Jo's souvenirs, separate from the radio programme. A save indoors returns you to the door with both takes still available.

## Evidence

- [Warwick District Council](https://www.warwickdc.gov.uk/info/20312/jephson_gardens/704/the_glasshouse) dates the opening to 2003. The council describes banana plants, pink powder puff, bird of paradise, a pond with goldfish, the observation beehive, slate sculpture and school visits. The [2019–2024 park plan, page 52](https://www.warwickdc.gov.uk/download/downloads/id/7707/jephson_gardens_and_mill_gardens_management_plan_2019-2024.pdf#page=52) also places the observation hive here. I could not establish an exact installation date for it.
- [ArchitecturePLB](https://www.architectureplb.com/sectors/civic-and-cultural/leamington-temperate-house) describes the structural glazing, gull-wing spines, upper ventilation lights, teaching block and restaurant over the river. The [heritage statement for W/24/1430, page 4](https://docs.planning.org.uk/20241119/63/_WARWI_DCAPR_96661/sen1z2p8x1mej1ez.pdf#page=4) identifies white painted steelwork, louvres, render below the glass, folding doors and the semicircular flat-roofed restaurant. I used the indexed descriptions. Requests to inspect the photographs themselves failed. The later heating proposal is excluded.

## Interpretation

The 46 × 18 metre plot at (62, −47) is retained for route and collision compatibility. The actual building runs from the studio in the north to the restaurant in the south. Here it turns almost a quarter turn to fit the gardens and puts the restaurant at the western end. The game path and lawn separate it from the water. The real riverside overhang is missing. The number of roof wings, dimensions, footprint subdivisions, door positions, lettering, plantings and visitor routes are artistic choices. The restaurant terrace and studio are exteriors. Only the exhibition nave is walkable. No opening hours are enforced.

There is no surveyed interior plan. The abstract stack of slate, nine fish, exhibition case, signs and school material are original designs. The listening table and its dialogue belong to the fiction. Both sounds come from the game’s synthesiser. The pond uses a dark reflecting floor with articulated fish and small surface rings. It has no swimming action or water volume. Outside, planting sits in front of reflective backing glass. Inside, an open steel frame looks out onto a cached selection of the actual neighbouring models. The foreground trees and distant skyline may differ from a view in the park. There are no passing actors in that view.

## Repeating the checks

Load the script after game/rooms.js. Run `node tools/check-glasshouse.js` for the approach, geometry, mesh stability and local solid checks. Add `--browser` for the map, camera toggle, movement, both recordings, first mix, Continue, second mix and exit in two isolated offline Chrome launches. Run `node tools/check-glasshouse-audio.js` to export two 24 kHz mono review files to the ignored .work/temperate-audio folder. This separate test invokes the room's actual controls directly and measures the Web Audio output before it reaches a speaker.

The exterior cost rose from 88, 88 and 5 instances at the three detail levels to 1,254, 524 and 123. The corresponding triangle counts rose from 1,052, 1,052 and 56 to 17,274, 5,698 and 772. This is one plot. In a private browser pair looking from (21, −52) toward the restaurant, recorded render submissions rose from 676 to 684 calls and total instance submissions from 81,288 to 84,775 across passes. Inside, 1,650 static instances and 450 moving instances contribute 35,630 and 4,353 triangles respectively, plus surrounding scenery and the player. These counts do not measure frame rate.

| Rehearsal | Reproduce with tools/shoot |
|---|---|
| Flowerbed | `'view=21,-52,2.1,-.15,14.37,.13,1,2&clean'` |
| Door approach | `'view=54,-24,.38,.095,14.6,.04,1,2&clean'` |
| Arrival | `'room=Jephson&third&clean'` |
| Goldfish | `'room=Jephson&at=5.61,8.29,3.14,-.38&clean'` |
| Hive | `'room=Jephson&at=-10.14,8.63,3.14159,-.12&clean'` |
