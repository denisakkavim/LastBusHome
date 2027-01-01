# A walk along the Leam

Aoife · Mill Weir Studio · autumn 2018 reconstruction

Leave the Parade through the Jephson lodges. Follow the paths past the glasshouse to Mill Bridge. Look upstream for the hire boats and downstream for the weir. From the bridge, the main path through the gardens continues east to the clock and café. The Victoria Colonnade arcade is on the opposite bank from the Pump Rooms. Victoria Park and the greens are farther west.

## What the records establish

| Place | Evidence | Interpretation in the game |
| --- | --- | --- |
| Mill Bridge | [Warwickshire HER](https://timetrail.warwickshire.gov.uk/detail.aspx?monuid=WA1856) describes tapered ironwork, 19 ft towers and suspension rods supporting the deck at its thirds. [Historic England](https://historicengland.org.uk/listing/the-list/list-entry/1381325) describes round arches, hanging lights, pointed finials, retaining walls and a span of roughly 26 m. | A 26 m crossing on the existing bend. The HER gives a longer 100 ft span. [The Boat Centre's directions](https://leamboatcentre.com/find-us) identify the blue bridge. Cream railing colour follows a [later photograph](https://www.oddfellows.co.uk/umbraco/surface/BranchFinderSurface/DownloadNewsletter/?id=d3780b73-88a5-45fc-a18f-5e667df307ca#page=1). Truss widths, wall lengths and finish are estimates. |
| Leam Boat Centre | [The operator's 2014 account](https://leamboatcentre.wordpress.com/about-us/) records the 2001 restoration. [Warwick District Council, compartments 8–10](https://www.warwickdc.gov.uk/download/downloads/id/7707/jephson_gardens_and_mill_gardens_management_plan_2019-2024.pdf#page=31) describes the boat house, hires, pond and mill walk. | South bank, east of Mill Bridge. The hire hatch, building, moorings and fleet are invented from the activity, with four rowing boats and a kayak rack. The play area remains absent. Boats are moored scenery. |
| Mill Gardens boating pond | [Historic England](https://historicengland.org.uk/listing/the-list/list-entry/1000498) gives an 80 m boating pool. [Boat hire information](https://leamboatcentre.com/boat-hire/info) describes an enclosed shallow lake for younger visitors. | About 46 × 12 m here, with clipped corners, a narrow walk, benches, retaining wall and three tethered pedalos. Its precise outline, equipment and autumn availability are unverified. |
| Victoria Colonnade | [Historic England](https://historicengland.org.uk/listing/the-list/list-entry/1381540) counts 14 Doric columns and eight first-floor windows on the return. The [council colour schedule](https://www.warwickdc.gov.uk/download/downloads/id/456/painting_buildings_in_leamington_spa_conservation_area.pdf) prescribes cream stucco, pale frames and black iron. [November 2018 draft plan, page 15](https://leamingtoncreativequarter.co.uk/identity-cms/wp-content/uploads/2018/12/LSCQ_Area_Plan_v4_1.pdf#page=15) describes the corner pub as for sale. | Fourteen columns line a walkable arcade. Eight French windows, sashes, end pilasters, a high parapet, a sale board and a service strip face the river. The paint scheme is a prescription, the sign invented. The corner is squared off. Ironwork, mouldings and the first Victoria Terrace shopfront are simplified. |
| Jephson Gardens | [Garden register](https://historicengland.org.uk/listing/the-list/list-entry/1000498), [Willes Obelisk](https://historicengland.org.uk/listing/the-list/list-entry/1381328) and [Aviary](https://historicengland.org.uk/listing/the-list/list-entry/1381320) identify the granite monument on three steps, the slate roof and balustraded portico with arched openings. [Council plan, compartment 5](https://www.warwickdc.gov.uk/download/downloads/id/7707/jephson_gardens_and_mill_gardens_management_plan_2019-2024.pdf#page=27) places the clock in a paved area near the Aviary Café. | Relative positions follow the current compressed park. Clock material follows a [later account](https://www.geograph.org.uk/photo/8369485). The lodge notice, clock faces, scarf, café colours, seating and dimensions are interpretations. The café portico can be walked under. Indoor service is absent. |
| Waterfowl | [Geese standing on the weir](https://www.geograph.org.uk/photo/2982939) and [council habitat notes](https://www.warwickdc.gov.uk/download/downloads/id/7707/jephson_gardens_and_mill_gardens_management_plan_2019-2024.pdf#page=48) on swans and geese. | Small groups, individual poses and swimming loops are procedural. Exact counts and positions are fictional. The weir has a foamy lip at river level because the world has one water height. |
| Victoria Park | [Historic England, front elevation](https://historicengland.org.uk/images-books/photos/item/PLA01/06/0029) documents the club and five greens. [November 2018 account](https://www.geograph.org.uk/photo/5981159) and [Green C in 2018](https://www.geograph.org.uk/photo/5690475). | The green count is preserved. Their size, letter order, pavilion geometry, name board, markers and the jack are artistic choices. Each playing surface is compressed to about 18 m across to fit inside the Promenade loop. The pavilion is closed. |

Only local code draws these scenes. Source links are for research. Nothing is loaded from the links at runtime.

## Maintenance and checks

`game/leam.js` comes after `game/details.js`. Static features use the same world cells, instance batches, visibility and collision grid as the rest of the town. The map footprints of four buildings and the pond are appended after normal building generation. Keep those footprints, the pond collision strips and their visible models together. Small exclusions in `game/world.js` clear trees from the greens, pond and structures. Another in `game/foliage.js` clears the hire jetty. Both draw their seeds before skipping the plants.

`leam.draw(S)` adds local waterfowl, tethered hulls and clock hands inside the outdoor pass. The clock uses game hours. The bird loops use game seconds and the heading is the tangent to each ellipse. Recheck the loops after changing the bank polygons.

Run `node tools/check-leam.js`, `node tools/check-atlas.js` and `node tools/check-atlas-world.js`. The first samples three tracks along the crossing, the two sides of the pond wall, both swan loops, clock rates, boat motion, routes, footprints, static batches at all three levels of detail and distance culling. The other two check the whole map. Screenshots remain necessary for alignment, legibility, colour and art quality.

Repeatable launcher cameras at 1280 × 800 with `?test=1&clean&view=` followed by a row below.

| Place | Camera |
| --- | --- |
| Mill Bridge from Jephson | `114,-41,2.94,.14,15.32,.16,1,2` |
| The weir | `102.19,-24.96,1.974,.038,15.62,.08,1,2` |
| Pond and boathouse | `172.54,-.9,-1.01,-.098,15.64,.021,1,2` |
| Clock, south side | `216.481,-92.01,-.54,.171,15.37,.072,1,2` |
| Aviary veranda | `206.35,-94.05,2.571,.057,15.62,.11,1,2` |
| Lower Parade approach | `-31,-70,2.62959,-.12,15.47,0,0,1` |
| Victoria Park | `-436,-8,-.906,-.024,15.9,0,0,2` |
