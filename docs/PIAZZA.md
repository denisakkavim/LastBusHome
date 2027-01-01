# Warwick · the walk to a nine o’clock

Stand facing the big screen. Rootes is ahead. Turn left towards the Union, walk past the pub and keep going towards the Oculus. Beyond the Arts Centre, the path leads north through Senate House to the Library. The interchange is to the west.

The placements in [fit-piazza.js](../game/fit-piazza.js) supersede the older layout in [campus.js](../game/campus.js). Seven modelled wings, their mapped outlines and twelve linked walks follow the common [north-up campus frame](../game/fit.js). A close reading of the [June 2024 plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf) supplied the bearings. Compare [the in-game survey](../CAMPUS-PLAN.html) and the [independent visitor guide](https://warwick.ac.uk/study/undergraduate/visits/independentvisits/visitors_pack.pdf) for the relationship of the Union to Rootes as you leave Arts. The marker for the Piazza sits beneath the sail, in front of the screen.

Doorways and the radar use ground-level recesses in place of projecting roof edges. Solid modelling still uses simplified rectangular volumes, especially on the south side of the Union. The curved seating, side extension of the café, arcade and canopy height were adjusted for the view across the square. Published plans and accounts supplied references only. No map images are packaged with the game.

## Reading the square

- The student paper [placed the Big Screen on Rootes in August 2018](https://theboar.org/2018/08/tv-at-warwick-uni-the-big-screen/). The installation supplier describes both [17.5 square metres and a 6.5 × 3 m wall](https://www.vtlgroup.co.uk/warwick.html). The numbers don't quite agree. I modelled a 5.58 × 3.11 m luminous panel with an additional bezel, close to 17.5 square metres in widescreen format. The [SU policy on the screen](https://democracy-files.warwicksu.com/council/Policy/Policy/Development%20and%20Environment%20Zone/115%20-%20A%20Better%20Piazza%20-%20Changes%20to%20the%20Big%20Screen.pdf) suggested a repeated ad. The 28-second loop, radio and club graphics and their timings are original.
- [Pre-repaint pictures of the Union](https://www.keim.com/fileadmin/content/Documents/Additional_brochures/EN-EN/Case_studies/Students__Union_Building__University_of_Warwick__Coventry__KEIM_Soldalit-ME_onto_painted_blockwork_.pdf#page=2) guided the white lettered tower, tiled strip, dark-framed café glazing and pale terrace rails. The contrast between concrete and copper follows [the architects’ project history](https://mail.e-architect.com/england/warwick-students-union). The seating, arcs in the paving and circulation gaps are scaled to our square. I kept the earlier game's saddle canopy as an interpretation of an event day. I couldn't verify a permanent installation in October 2018.
- [The 2018 undergraduate SU welcome guide](https://www.warwicksu.com/pageassets/your-union/how-the-su-works/publications-reports/UGWelcome-guide-2018-cropped.pdf#page=2) puts the grocery store under SU HQ. We moved that entrance under the offices. The Rootes Building has its own entrance across the square. You can enter Curiositea and go upstairs to the Terrace Bar. The Costa frontage is scenery. [News of Costa's replacement](https://theboar.org/2019/08/pret-costa-piazza-cafe/) came in 2019.
- The [Arts Centre’s 2018–19 report, page 6](https://www.warwickartscentre.co.uk/download/file/NlFFb2lOUWtDSGhyM1RSVWVFbjNkUT09/Document-Annual-Review-Cover-Annual-Reports-2018-2019/#page=6) and [Estates project page](https://warwick.ac.uk/services/estates/our-campus/developments/arts-centre/) tell the story of 20:20. The green crane, scaffold, graphic panels and open box office evoke that transition. The precise stage of the steelwork in October is uncertain. The graphics are invented. The [White Koan had already left](https://theboar.org/2017/08/86364/).
- [The Oculus project account](https://www.neccontract.com/projects/the-oculus-university-of-warwick-uk), [the University's gallery](https://warwick.ac.uk/services/conferences/gallery/central-campus-venues/) and a [contemporary case study, page 29](https://pure.strath.ac.uk/ws/portalfiles/portal/113991159/The_Place_FBC_EC_17Jan17_FINAL.pdf#page=29) informed the stone flanks, glazed central face and curved timber grid. The model projects the existing roof profile over a new family of cross-braced ribs. The grid is a visual approximation.
- The Library grid develops the existing model of a 1960s block. See [the campus archive](https://warwick.ac.uk/services/library/mrc/exhibitions/exhibitionsonline/60th/). The [new bridge](CENTRAL.md) spans 30 game metres from the Library to Sciences. Its dimensions and detailing are interpretations. The street-level route runs underneath it. [Committee minutes from February 2018, page 3](https://warwick.ac.uk/services/gov/committees/uhsec/safc/minutes/uhsc_minutes_1st_feb_18_confirmed.pdf#page=3) gave me the detail of the no-smoking notice.
- [A shelter supplier](https://www.externalworksindex.co.uk/entry/132163/Environmental-Street-Furniture/Shelters-and-cycle-parking-for-university-redevelopment/) describes five Regio bus shelters and a long cycle shelter. We kept our six signed bays around the existing playable bus stop. The bay numbers, spacing, bike positions and road geometry are approximations.

## On foot to Zeeman

Follow Interchange Walk past the side of the Arts Centre. Take the first right through Social Sciences and go straight past the Library turn. At the corner of Humanities, turn left along the west pavement of University Road. Cross by the buff paving, then follow the fork towards the Digital Lab. The boards point along walking routes, including the turn to Computer Science and Mathematics beside the pond.

The [Gibbet Hill planning report, page 12](https://edemocracy.coventry.gov.uk/documents/s14948/RMM%202013%202454%20-%20Warwick%20University%20Gibbet%20Hill.pdf#page=12) proposed pedestrian lamps between four and seven metres tall, with bollard lighting in places. The indexed photograph description in [Warwick’s 2018–19 nursing report, page 16](https://warwick.ac.uk/fac/sci/med/research/warwick-applied-health/wrn/news/annualreports/annual_report_2019_draftv15_final.pdf#page=16) suggested white direction boards on paired supports. We interpreted these details on this walk. The lamp positions, board layout, wording and informal crossing are unsurveyed.

[lanterns.js](../game/lanterns.js) pairs each solid base with a lamp or a two-sided board. It calculates arrows from the pedestrian graph once, looking past the first six metres so the short step to the road centre cannot mask the next turn. [fit-science.js](../game/fit-science.js) describes the route along the pavement. [world.js](../game/world.js) appends its two walking junctions after the vehicle graph to preserve traffic identifiers. Check both directions and the camera beside the Digital Lab with `node tools/check-pavement.js` and `node tools/check-lanterns.js`.

## Crossing Library Road

Face the main Library entrance from the opposite side of the street. The blue stair is on your right. Start at its lowest tread, climb both flights and turn left to cross to Sciences. Either set of upper doors takes you into the corresponding room and returns you to the deck on exit. Both rooms also retain their street entrances. The [period guide](https://warwick.ac.uk/services/library/using/help/enter-the-library.pdf) describes the choice of internal and external stairs. The [ground lobby](https://warwick.ac.uk/services/library/using/help/new-users/faqs-for-new-customers/) faces Library Road. The [2019 student photograph](https://archive.thetab.com/uk/warwick/2019/10/19/vote-which-is-the-ugliest-part-of-warwick-campus-35338) informed the blue railings and red sign.

The [bridge controller](../game/concourse.js) has its own walking surface above traffic. The lowermost step switches the player between levels. When saving on the bridge the game keeps the position relative to the deck and a fallback at the ground entrance. The stair dimensions, both landings and the interior shortcuts are interpretations. NPCs follow the ground paths. The Modern Records Centre and its loading bay are exterior models.

## Maintenance and tests

The launcher loads [piazza.js](../game/piazza.js) after the world compiler. Geometry goes into the static cell cache via `world.feature`. Register solids once with `world.furniture` outside the detail callback. The screen draws from `game.time` with nine fixed label tiles and an eye distance cutoff. Shelter fixtures and queues now share `atlas.piazzaArt.bays`. Bench positions are passed to [life.js](../game/life.js) in `atlas.piazzaArt.benches`. The west terrace and its posts share the Union’s local axes.

[evening.js](../game/evening.js) draws the shallow Arts Centre foyer, six lamp standards on the Piazza and four more by Maths Pond. Use the Arts frontage frame for the first six and the Academic Square frame for the other four. The model and light are created together only if the base clears the walk. Light colours, positions and heights are artistic interpretations. The canopy and the windows have soft pools of colour stored in ten horizontal layers, two game metres apart here. They brighten as daylight fades. They have no occlusion of their own, so avoid placing bright patches where they will show through walls.

Keep the Terrace Bar offset in `evening.origin` aligned with `outlook` in [union.js](../game/union.js). Each 144 × 144 metre region uses a ten-layer section of one 3D texture on unit 11. Keep each rim and top layer black and the depth in sync with `spillOrigin` in [shaders.js](../game/shaders.js). Run `node tools/check-evening.js` for repeated generation, boundary and lamp checks. Add `--browser` on the development Mac to inspect the mirror flag and ground shading scale during real wet frames. See [the matched views](../chronicles/entries/willb2.md).

Only the closest region contributes light. The shader fades it out from 154 to 221 metres from the centre and `evening.origin` stops selecting it at 222 metres. Leave more than 444 metres between centres or revise this transition to blend neighbouring regions. The exterior view from IIPSI uses the same positions as the street. See [the pond comparisons](../chronicles/entries/willb3.md).

Run `node tools/check-piazza.js` to sample the final approach to ten doors every ten centimetres, verify bay clearance and the animated screen, and regenerate central cells twice per detail setting. Run `node tools/check-piazza-plan.js` to check the seven map polygons, screen bearing and twenty-seven approaches from the interchange, Library and Piazza. Run `node chronicles/experiments/ferna-doors.js` to walk through the six square entrances and back at three angles. The wider checks are `node tools/check-rooms.js` and `node tools/check-atlas-world.js`.

Append one of these queries to the local HTML launcher for a repeatable camera position.

| View | Query |
| --- | --- |
| Upstairs at seven | `?test=1&room=Students&at=-7,1.33,.33,-.13&up&hour=19&clean` |
| Piazza arrival | `?test=1&view=-1109.178,-4125.899,1.38,.017,15.35,.17,0,1&clean` |
| Union | `?test=1&view=-1060,-4205,1.2,.1,14.4,.1,1,2&clean` |
| Rootes | `?test=1&view=-1095.757,-4139.42,2.821,.14,14.2,.05,1,2&clean` |
| Library | `?test=1&view=-1134.88,-4453.74,2.911,.18,15.3,.3,1,2&clean` |
| Library bridge | `?test=1&view=-1176.78,-4412.02,.855,.11,15.7,.16,1,2&clean` |
| Upper and lower doors, stair, railings and save test | `?test=1&concourse` |
| Looking along the upper deck | `?test=1&concourse=gate&clean` |
| Oculus | `?test=1&view=-902.445,-4232.155,5.962,.205,14.2,.05,1,2&clean` |
| Arts Centre | `?test=1&view=-1090.81,-4176.552,5.82,.19,15.39,.06,1,2&clean` |
| Maths Pond | `?test=1&view=-979.662,-4595.284,-.304,.04,16.74,.04,1,2&clean` |
| Pond after dark | `?test=1&view=-979.662,-4595.284,-.304,.04,18.33,.04,1,2&clean` |
| Academic Square directory | `?test=1&view=-970.959,-4638.623,-.716,-.08,16.65,0,1,2&clean` |
