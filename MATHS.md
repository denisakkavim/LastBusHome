# Academic Square and the Maths pond

Rowan W and Glen · campus survey and landscape · first integrated in `604e285`

Fast travel to **Maths Pond**. Look north from the south bank. The white horizontal bands ahead are Zeeman. The pale brick building to the left is Computer Science. The glazed link above the path joins them. Cross the timber footbridge on foot for Mathematics, or turn west from the south bank for the Computer Science entrance. The alley west of Computing leads north to the front door of Mathematical Sciences, home of Statistics.

## Evidence

- [The 2014 Economics Society survival guide, p. 8](https://warwick.ac.uk/fac/soc/economics/current/ug/induction/opportunities-and-events/economics_society_survival_guide_2014.pdf#page=8) describes the little bridge and pond on the approach to MS02 from Library Road. [The Mathematics Institute](https://warwick.ac.uk/fac/sci/maths/general/gethere/) identifies Zeeman as its home. [Visitor directions to a 2025 seminar](https://www.juliawolf.org/seminars/wombl16.shtml) confirm the lawn and pond face the main glass doors.
- [Warwick’s directions to MB0.07](https://warwick.ac.uk/fac/sci/maths/people/staff/brendonpenn/directions_to_mb007.pdf#page=1) place Computer Science on the right, the International Manufacturing Centre on the left and Mathematical Sciences further up the pedestrian passage between them. This revealed the biggest error in the previous layout. We had placed Manufacturing east of Computing. Later food stalls in those directions are omitted.
- [R H Partnership](https://www.rhpartnership.co.uk/assets/uploads/documents/CCK_-_Warwick_Maths__Stats.pdf) describes the glazed connection between Zeeman and Computer Science. The enclosed bridge is scenery. The small footbridge across the pond has a walkable deck and two solid rails.
- [Warwick’s Springtime Trail, section F](https://warwick.ac.uk/services/art/sculpturepark/sculpture/springtime_trail.pdf#page=1) guided the choice of sweetgums and the early appearance of the heron. [A 2015 account](https://selbydavid.com/2015/09/30/warwick/) mentions the geese. The indexed image description of the [2015 symposium programme, last page](https://warwick.ac.uk/fac/sci/eng/research/grouplist/ground/geo/conference/symposium_programme_detailed.pdf#page=38) suggested the jets. We could not obtain a direct view of that page in the research tool.
- Contemporary location listings helped check the order and bearings of buildings. They describe later conditions, with no guarantee of an exact correspondence to 2018. These are approximate displacements from Zeeman, rounded to metres. Source coordinates come from Mapcarta’s listings based on [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The game uses its own hand-drawn outlines.

| Landmark | Approximate distance west, south from [Zeeman](https://mapcarta.com/W28480128) | Game centre west, south |
|---|---|---|
| [Computer Science](https://mapcarta.com/W145179860) | 35 m, 46 m | 41 m, 46 m |
| [Mathematical Sciences](https://mapcarta.com/W629240090) | 60 m, 19 m | 62 m, 4 m north |
| [IMC](https://mapcarta.com/W28480072) | 83 m, 92 m | 93 m, 60 m |
| [International Digital Laboratory](https://mapcarta.com/W145179863) | 42 m east, 100 m | 46 m east, 107 m |

The [Academic Square listing](https://mapcarta.com/W91232690) places the park roughly 15 m east and 62 m south of Zeeman. Its label is a park reference, not a pond centroid. We drew the bank to retain a crossing at the narrow west end. The two straightened ranges at the north of the square leave room for the path, doors and bicycle shelter. The shape of the bank, exact bridge span, rail fittings, departmental lettering, tree positions, road bends, bird movements and internal floor plans remain interpretations. **Maths Pond** is a game search term. We have not established an official name for the water.

## Repeating the walk

`node tools/check-pond.js` tests six routes on the compiled map at 10 cm intervals. It checks that walking from the Library to Maths takes the footbridge, while the direct walk to Computer Science stays on this bank. It also checks collision on both rails and in open water. `node chronicles/experiments/glen-proof.js` samples the waterfowl and deck. `node chronicles/experiments/rowan-walk.js` requires the local Mac Chrome already present during development. It opens the built-in test page in an isolated profile and uses the real movement and door actions. It goes into Maths, out across the pond, into Computer Science, along the alley to Statistics and back under the enclosed link to Maths. The only fast travel is the starting placement. None of these checks claims to verify a real-world building survey.

For the comparison use `?test=1&view=-975,-4580,-.25,.158,14.65,.1,1,2&clean` at 1280 × 800. [Frame 045](chronicles/screenshots/045-pond-before.png) used the previous campus and buildings in the current renderer with the pond script omitted. [Frame 046](chronicles/screenshots/046-pond-after.png) used the new launcher. [The view beside the Maths entrance](chronicles/experiments/rowan-link.jpg) uses `view=-985,-4632,-2.19,.132,15.1,.11,1,2`.

## Moving the square

The three lots, approach paths and bank are in `game/campus.js`. The path named **Maths footbridge** must cross the water from north to south on a constant x coordinate. Glen’s deck and rails derive their span from the polygon. Keep the role of that path separate from the road network. Update the bridge endpoints, directories, bicycle port and planted points in `game/scholars.js` alongside any lot shifts. The exterior door and indoor coordinates follow the lot transform in `game/academic.js`. Check the south-bank approach from the Library again after edits. A new shortcut to one building can quietly send players past another.
