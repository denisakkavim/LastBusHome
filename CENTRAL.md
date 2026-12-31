# Central Campus on foot

From the Interchange follow the west edge of Arts. Cross the road behind Arts and pass the Coffee Bar. The Library is to your left. Keep going for Humanities, then turn towards the covered link at Engineering for the route into Academic Square. From the opposite side of campus, turn off Gibbet Hill Road into Library Road and walk north-east. Look for the bridge between Sciences and the Library.

## Evidence

- The University’s [June 2024 master plan, first sheet](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf) is the source for the diagonal alignment and the groupings on each side. WBS belongs on the west side of Gibbet Hill Road. Ramphal and Social Sciences sit to the east on opposite sides of the Library Road approach.
- The [University safety committee minutes of 1 February 2018](https://warwick.ac.uk/services/gov/committees/uhsec/safc/minutes/uhsc_minutes_1st_feb_18_confirmed.pdf) mention people taking shelter under the Library bridge in rain. The [study spaces guide](https://warwick.ac.uk/students/academic-essentials/lectures-to-labs/study-spaces/) locates the first-floor entrance across from the Science Concourse in Chemistry. These support the existence and endpoints of the bridge. Its height, structure and span here come from the game.
- The Library and Social Sciences order is consistent with today’s [Modern Records Centre approach from the north](https://warwick.ac.uk/services/library/mrc/using/location/). Its delivery instructions also illustrate the limits of this reconstruction. Vehicle through access at the north end and loading yards are simplified away.

## Interpretation and limits

The centre is compressed against the existing Piazza and interchange. Library Road is 197 game metres long. It ends at a pedestrian link to the IMC. The eastbound connection behind Arts serves the 11 in the game. The Gibbet Hill bends, WBS wings, room entrances, pavements, service courts and silhouettes are hand arranged. The Science Concourse and Library can be entered separately from the ground. The upper link and the Engineering gallery are overhead scenery. Neither opens as an elevated route. The 2018 setting keeps the earlier arts and sports provision. No geographic survey precision is implied.

## Maintenance

`game/central.js` runs after `game/campus.js` and before interiors. It preserves the main interchange and academic joins. Science plots and paths share the coordinates in `atlas.academic` from `game/square.js`. Along Library Road the first coordinate increases north-east and the second stays 59. Keep the junction and the two bridge landings on this grid. Library front details and physical supports in `game/piazza.js`, its threshold in `game/campusrooms.js` and the Library conversation in `game/story.js` all use its new orientation.

Run `node tools/check-central.js` to check the two road alignments, the walk between the bus and the Library, routes from four origins to the main study buildings, actual bridge meshes, entrance fittings and tree clearance. Follow with `node tools/check-pond.js`, `node tools/check-piazza.js` and `tools/verify data`. The [campus comparison](CAMPUS-PLAN.html) provides a wider view of the remaining errors.

Mona's [bridge and entrance diary](chronicles/entries/mona2.md) includes camera positions and paired renders.
