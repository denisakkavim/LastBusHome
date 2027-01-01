# Placing Last Bus Home

[Find an open door](docs/VISIT.md) · [How entrance glass works](docs/FOYERS.md) · [Campus overlay](CAMPUS-PLAN.html)

## District notebooks

Each notebook lists the references and the choices made for play. The town, campus and city share one continuous driving graph. Outer distances are compressed. Some rooms use their own local coordinates behind a real door. The bus routes represent two fictionalised services for this period.

* **Leamington** · [Town Hall and Pump Rooms](docs/PARADE-CIVIC.md) · [restoration on the Linden Walk](docs/LINDEN.md) · [west Parade](docs/PARADE.md) · [east Parade](docs/PARADE-EAST.md) · [Bath Street](docs/BATH.md) · [Royal Priors](docs/PRIORS.md) · [Jephson Glasshouse](docs/GLASSHOUSE.md) · [trees](docs/CANOPY.md)
* **North on the A452** · [Chesford and Blackdown](docs/CHESFORD.md)
* **Coventry** · [station](docs/COVENTRY-RAIL.md) · [Butts](docs/BUTTS.md) · [the Albany](docs/ALBANY.md) · [the stage](docs/ALBANY-STAGE.md) · [the Aardvark](docs/AARDVARK.md) · [Croft Road](docs/CROFT.md) · [Spon Street](docs/SPON.md) · [St John’s](docs/STJOHN.md) · [Canley](docs/CHESFORD.md)

## What I could verify

There was **no map, gazetteer, survey or georeferenced imagery** in the supplied project. The first block plan used memory and the brief. After the first playable, the studio checked public records, accounts from the period, directories and published campus plans. The revised district and landmark notes distinguish the references from the game choices. No external artwork or map files are used.

- [Town layout and the bend in the Parade](docs/TOWN.md)
- [Campus bearings, interchange, building works and pedestrian links](docs/CAMPUS.md)
- [Student venues, nightclubs and food](docs/VENUES.md)
- [Monuments and the Broadgate clock](docs/DETAILS.md)

The checks in `node tools/check-atlas.js` cover the game itself. They compare road rectangles and building footprints, test graph connectivity from the Parade, and check that signed bus stops exist on the road graph. They cannot establish real-world accuracy.

## Reconstructed from knowledge

Walk south down the Parade to Victoria Bridge, with the Pump Rooms on the west, Jephson Gardens to the east, and All Saints and Bath Street beyond the Leam. The station is southwest. The streets perpendicular to the Parade and the blocks east towards Clarendon Street evoke the grid of the new town. The wide stretch of river and the sequence of landmarks are deliberate. Look for the older, narrower fronts and the railway on the southern side. The riverbanks, railway and bridges have been redrawn to fit.

The A452 corridor towards Kenilworth passes a compact Blackdown loop and crosses the Avon. The A46 provides an alternative route east of Kenilworth. The game treats grade-separated junctions as simple turns or clockwise islands. The stop in Kenilworth sits south of Abbey Fields. Country roads are heavily compressed and include fictional links. Stoneleigh stands in for a larger group of villages.

The Warwick route enters from Gibbet Hill, passes a central interchange next to the Piazza and heads towards University House and Westwood. Walks thread out to the library, the lakes and student halls. Cannon Park is east. The campus layout, building order, lake outlines and distances are interpretive. The U1 borrows its broad purpose from student services of the era. Its stops, two-way operation and precise routing are game design.

From the university, Canley and Earlsdon lead towards Coventry. The station is south of the Ring Road. Within the circuit, the shopping precinct leads east to Broadgate and Godiva, with the medieval ruins and modern cathedral beyond. Pool Meadow is northeast, with FarGo east of the ring. The shape of the Ring Road, its exits and the approach to the station have changed substantially for routing. There are no stacked slip roads. Canley, Earlsdon and FarGo represent slices of those districts. The 11 links the university and Coventry through the student neighbourhoods. Like the U1, its route, terminus and stopping pattern are illustrative.

## Procedural infill

Street frontages are split into plots by the row and block helpers in game/atlas.js, game/town.js and game/campus.js. Shop names, windows, walls, trees, student houses and much street furniture are generated. The farmland helper fits fields alongside selected roads and rejects spaces occupied by roads, buildings, water, parks or earlier fields. The approach is intended to give the right sort of place without identifying anyone's real home.

## Artistic interpretation

The skyline uses reduced versions of the game’s building footprints and planted trees, including the two spires of St Michael’s and Holy Trinity. Extra terraces, unnamed blocks, tree clumps and rolling ground in [horizon.js](game/horizon.js) are illustrative scenery. Their density, alignment and elevation are inventions. Those extra shapes sink below ground on approach and have no address, collision or route.

This is a compressed, navigable memory map. Streets are straightened, merged, shifted and occasionally renamed. Individual buildings are interpretations. Routes, traffic rights, the number of lanes, widths, junctions, signals, pedestrian shortcuts, platform positions and the use of street space suit the game. Do not use it for directions.

## Editing

The origin is on Victoria Bridge. X increases east and Z increases south. Numbers are in game metres. A road is a named polyline. Share a vertex with another road to create a turn. A crossing in plan without a shared vertex is disconnected. Keep stop and signal coordinates equal to road vertices. The same coordinates drive the map and the street scene. Facades face north at yaw zero, turning clockwise. Keep points of interest outside building footprints, then run the checker.

## Route checks

Run `node tools/check-atlas-world.js` to measure the current stop-to-stop graph in both directions, sample the lane and path centres against static collision shapes, and check the last stretch on foot from navigation nodes. The script exercises the game compiler. It excludes moving actors, parked vehicles and the part of any bus journey away from the road centreline. Distances are neither real mileage nor timetables.

[Open the route desk](chronicles/experiments/route-desk.html) in a local browser to inspect any two points against the current graph. Compare the result on foot and by car, then swap the endpoints. The dashed stretches show how far a place lies from its nearest usable node.

## Evidence used for the second architectural pass

The [Historic England entry for the Pump Rooms](https://historicengland.org.uk/listing/the-list/list-entry/1381439) informed the sandstone palette, twelve central columns plus paired columns, the bays above and end pavilions. The [All Saints listing](https://historicengland.org.uk/listing/the-list/list-entry/1381145) informed the single south-west tower, north-west turret, nave and west window. The [Victoria Bridge description](https://historicengland.org.uk/listing/the-list/list-entry/1381442) informed the baluster shapes. The bridge deck and water are nearly level in the game and the three arches beneath are omitted. [Our Warwickshire](https://www.ourwarwickshire.org.uk/content/catalogue_her/leamington-town-hall-the-parade) and the [period directory](https://leicester.contentdm.oclc.org/digital/api/collection/p16445coll4/id/222415/download#page=1) informed the offset tower and columned Town Hall entrance. These descriptions establish features, not the dimensions of the meshes.

Student context comes from The Boar's [2017 local guide](https://theboar.org/2017/09/student-guide-warwick-nightlife/) and [off-campus account](https://theboar.org/2017/08/nightclub-venues-guide/). [The University](https://warwick.ac.uk/services/estates/our-campus/developments/arts-centre/) dates the Arts Centre redevelopment to October 2017. Coventry references include [Harrabin's FarGo redevelopment](https://www.harrabin.co.uk/case-studies/heritage/fargo-village-coventry/) and [Coventry Society on the Godiva clock](https://www.coventrysociety.org.uk/public-art-in-coventry/godiva-clock/). The evidence is for the setting. Dialogue, staff, fictional events and prices in the game are inventions.

## The common campus grid

After the first build, the player supplied [Warwick’s June 2024 master plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf). We read the printed plan and marked reference positions by hand. The [offline comparison](CAMPUS-PLAN.html) compares corresponding points in the game with those readings. It contains our own drawing. It does not embed the university map. The source coordinate convention and scale are in [fit.js](game/fit.js). Each district uses that transform, including the Piazza, the Gibbet Hill approach and the academic buildings. Unmatched names, simplifications of plan outlines, roof centres used as landmarks and the difference between 2018 and 2024 all limit this comparison. It cannot certify surveying accuracy.

- [The pond, Zeeman, Computer Science and MSB](docs/MATHS.md) · [Lecture theatre sources and invented seating](docs/THEATRES.md). MS.02 is the larger room. The player can jump into one specific body of water. This is a fictional game mechanic. Depth and accessibility are invented.
- [Library Road and central buildings](docs/CENTRAL.md) · [Piazza](docs/PIAZZA.md) · [Union sources](docs/UNION-SURVEY.md) · [North](docs/NORTH.md) · [Gibbet Hill](docs/GIBBET.md) · [Lakes](docs/LAKES.md) · [Residential map](docs/HALLMAP.md). Some works that belong to the end of the selected period have been made accessible early. The separately dated Sherbourne sequence uses invented participants.
- [The Parade](docs/PARADE.md) · [South Leamington](docs/SOUTH.md) · [Charlotte Street](docs/CHARLOTTE.md) · [Tachbrook Road](docs/JET.md) · [Kenilworth](docs/KENILWORTH.md) · [Coventry](docs/COVENTRY.md) · [Kasbah](docs/KASBAH.md) · [FarGo](docs/FARGO.md). The venue notes identify differences between evidence, memories and stage design. No public map tiles, photos or 3D scans are needed at runtime.

## Inside the Union and Cannon Park

[Union South and SUHQ](docs/UNION.md) are separate buildings. The connecting order of the upstairs pub, gallery, café, two-floor club and other venues follows [a set of public directions](docs/UNION-SURVEY.md). Interior spans are compressed differently from exterior spans. See the [Cannon Park field notes](docs/CANNON-RESEARCH.md) and [playable arcade](docs/CANNON.md) for the 2018 retailer evidence and which shops have actual rooms. [Physics, the IMC, IDL and medical teaching spaces](docs/LABS.md) combine known academic activities with original practicals.

### In and out of town
- [Cannon Park survey](docs/CANNON-FIT.md), [Claycroft](docs/CLAYCROFT.md), [the shopping frontage](docs/RETAIL.md) and [the interior](docs/CANNON.md) give the dated evidence and corrections to the road, store, petrol station and pedestrian approach. The route through the stores is condensed.
- See [the east pavement of the Parade](docs/PARADE-EAST.md), [Regent Street](docs/REGENCY.md), [Earlsdon](docs/EARLSDON.md) and [Albany Road](docs/ALBANY.md) for decisions about frontage lengths and individual elevations.
- [The city centre](docs/CROSSCHEAPING.md) and [Pool Meadow](docs/DISPATCH.md) include an invented empty bay, a 2018 interpretation of the entrance and fictional drop-offs.

## The 1.8 approaches

- [Canley and the A45](docs/CHESFORD.md) fill the gaps along the drive from Cannon Park. The 64 pairs of houses and six additional lots are procedural frontage. [Spon Street](docs/SPON.md) interprets the historic rows and reinstated buildings. [Bath Street](docs/BATH.md) explains the changed side-road names and pavement placement at Tachbrook Road.
- The [campus comparison](CAMPUS-PLAN.html) now counts 97 locations, 94 paired, including the boundary towards Canley. WMG Academy, The Beehive and Cryfield Sports Pavilion are plan-only in the comparison. A pair records a correspondence, with deviations recorded on the sheet. The user-supplied plan dates to 2024 and includes buildings and changes outside the autumn 2018 setting.
- [The illustrated guide](chronicles/experiments/kit-walks.html) uses the actual game street coordinates and walking network. The best shelter by walking distance can differ from the nearest straight-line stop listed in [VISIT.md](docs/VISIT.md). Both describe the simulated routes. The 6.09-mile [drive](chronicles/experiments/kit-roadbook.html) is also measured in-game.
