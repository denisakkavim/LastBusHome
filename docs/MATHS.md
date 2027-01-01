# Academic Square and the Maths pond

Fast travel to **Maths Pond** for [the view from the Digital Lab](../chronicles/experiments/rowanw-shift.jpg). Walk left along the bank, turn right at the end of the water and right again for **Computer Science**. Continue under the sightline of the high glazed link for the **Zeeman Building**. The entrance to **Statistics** is in the alley between Computing and the International Manufacturing Centre (IMC). On the far side of the lawn, IIPSI is the building with the round brick stair.

## Why we moved the whole square

The first pond in `604e285` had a footbridge over it. That interpretation has been withdrawn. The [2014 Economics Society guide, p. 8](https://warwick.ac.uk/fac/soc/economics/current/ug/induction/opportunities-and-events/economics_society_survival_guide_2014.pdf#page=8) describes crossing a small bridge from Library Road and seeing the pond. [The contractor](https://fitzgerald-uk.com/projects/university-of-warwick-academic-square-public-realm/) places the work at a stream on the approach to the square. The [2015 IMC assembly point leaflet](https://warwick.ac.uk/fac/sci/maths/currentstudents/currentpostgraduates/healthsafety/instruction_to_staff_regarding_relocation_of_ap_to_concourse_v2.pdf#page=1) helps distinguish that approach. The game now uses a broad pedestrian entrance. We haven’t established the exact 2018 date of the stream works.

The player supplied [Warwick’s June 2024 master map](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf). Kit inspected the map and identified corners. Rowan W used these to estimate the common axes, the main footprints, the rectangular perimeter walk, the lawn and the curved lip of the pond beside IDL. The game keeps the long axes of Computing and Maths about 41° north of east. The later map describes the arrangement of major structures. It does not establish the position of every tree, path or entrance in 2018.

## Other checks

- [Visitor directions to Zeeman](https://www.juliawolf.org/seminars/wombl16.shtml) place the grass and pond behind someone facing the double doors. [Steve Russ’s directions, 2021](https://www.bshm.ac.uk/sites/default/files/steverusstravetips2021_updated_7dec.pdf#page=1) put Computing opposite the water and Digital Lab. [Warwick’s directions to MB0.07](https://warwick.ac.uk/fac/sci/maths/people/staff/brendonpenn/directions_to_mb007.pdf#page=1) place Computing on the right, IMC on the left and Mathematical Sciences ahead. The later food stalls in those directions are omitted.
- [R H Partnership](https://www.rhpartnership.co.uk/assets/uploads/documents/CCK_-_Warwick_Maths__Stats.pdf) describes the multiple courtyards and glazed bridge from Zeeman to Computing. The [2010 second-floor plan](https://warwick.ac.uk/fac/sci/maths/currentstudents/induction/2nd_floor.pdf#page=1) locates the link. You can walk underneath it. The bridge interior is scenery. For the two accessible lecture rooms see [THEATRES.md](THEATRES.md).
- [Warwick’s Springtime Trail, section F](https://warwick.ac.uk/services/art/sculpturepark/sculpture/springtime_trail.pdf#page=1) guided Glen’s sweetgums and early heron. [A 2015 account](https://selbydavid.com/2015/09/30/warwick/) mentions the geese. The indexed image description of the [2015 symposium programme, last page](https://warwick.ac.uk/fac/sci/eng/research/grouplist/ground/geo/conference/symposium_programme_detailed.pdf#page=38) suggested the jets. We couldn’t inspect that page directly.
- Contemporary location listings provided an independent check on the order and bearings. The table compares approximate world-axis offsets of the listings with the playable lot centres, in metres from Zeeman. The listings come from Mapcarta, based on [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Plot centres and listing points differ even for the same footprint. An offset discrepancy is a reason to investigate, never proof of a positional error on its own.

| Landmark | Reference offset from [Zeeman](https://mapcarta.com/W28480128) | Game lot offset |
|---|---|---|
| [Computer Science](https://mapcarta.com/W145179860) | 35 W, 46 S | 30 W, 49 S |
| [Mathematical Sciences](https://mapcarta.com/W629240090) | 60 W, 19 S | 55 W, 20 S |
| [IMC](https://mapcarta.com/W28480072) | 83 W, 92 S | 72 W, 85 S |
| [International Digital Laboratory](https://mapcarta.com/W145179863) | 42 E, 100 S | 37 E, 90 S |

The [park label](https://mapcarta.com/W91232690) is about 15 m east and 62 m south of Zeeman. We distinguish this from the water’s centre. **Maths Pond** is a search term we chose. The official name of the pond remains uncertain. The square meets a compressed regional network. These offsets are local checks only. Heights, simplified corners, the clipped eastern end of Maths, exact door positions, brick patterns, signage, benches, vegetation, animal movement and interiors remain interpretations. See [SCHOLARS.md](SCHOLARS.md) and [FACULTIES.md](FACULTIES.md).

## Repeating the walk

- `node tools/check-pond.js` checks the bearings, lawn and water, the passage underneath the bridge and eleven walking routes from the Library at 10 cm intervals.
- `node chronicles/experiments/glen-proof.js` tests shoreline, waterfowl and the four surrounding paths.
- `node chronicles/experiments/rowan-walk.js` uses Chrome on the development Mac with a private test profile. After a single fast travel to Maths the normal walking and Use actions visit Computing, Statistics, IIPSI, IINM, MEC, IDL, AMMC and IMC, then return to Maths. The route goes underneath the enclosed link. The scripts test the game’s own relationships and collisions.
- For [the revised camera](../chronicles/experiments/rowanw-revision.jpg) use `?test=1&view=-979.006,-4594.53,-.303,.04,15.33,.03,1,1&clean` at 1280 × 800. [Frames 045](../chronicles/screenshots/045-pond-before.png) and [046](../chronicles/screenshots/046-pond-after.png) document the earlier, superseded version at `view=-975,-4580,-.25,.158,14.65,.1,1,2`. The second camera is now in a different place relative to the bank.

## Moving the square

Load `game/square.js` before `game/campus.js`. The latter calls the former in stages, preserving generation order. Local +u runs from Computing towards Maths. Local +v runs across the lawn towards IDL. Use `atlas.academic.point(u,v)` and `atlas.academic.toLocal(x,z)` for conversion. Exact shared points matter for graph joins. The map uses separate outline polygons for the clipped wings at Maths and Statistics and the round end of IIPSI. Keep them aligned when moving a lot. The raised beds at Statistics occupy the cut corners. The centre of the coordinate frame is close to the Zeeman label. `game/scholars.js` draws the buildings and registers collision along the angled Zeeman return. The bank and wildlife in `game/pond.js` follow the water polygon. Inside positions follow their lots through `game/academic.js`. Recheck the marker on the IDL side in third person after changing the canopies.
