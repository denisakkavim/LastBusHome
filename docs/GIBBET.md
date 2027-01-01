# The southeast end of Warwick

The U1 turns northwest off the Kenilworth Road roundabout, passes the western turn for the Medical Teaching Centre and stops on Gibbet Hill Road. From the bus, the quickest approach to the teaching doors is via the short driveway. On foot from main campus, follow the path through Tocil Wood to the other side of that driveway. Life Sciences fronts the green space with the small pond. The Medical School runs along its eastern edge. The visiting academics’ lawn is on the far side of the complex.

## Evidence

- [Warwick’s campus plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf) locates the bus stop, approach bends, woods, water, main buildings and roundabout. Each footprint and path is a hand reading from the same scale as Zeeman. The point on the plan used for the A429 roundabout is approximately (1180, 1574).
- [The Medical School’s site directions](https://warwick.ac.uk/fac/sci/med/news/eventscal/mbritnell/gibbet_hill_map_-_ibrb_lecture_theatre_and_car_parks.pdf) show the MTC reception and separate departments. Reception was in the [2014 open day guide](https://warwick.ac.uk/fac/sci/med/study/ugr/opendays/opendaybrochure030714.pdf) too. The newer [IBRB](https://warwick.ac.uk/services/estates/news/ibrb_opening/) is omitted in this 2018 view.
- [Historic England’s listing for the visiting academics’ houses](https://historicengland.org.uk/listing/the-list/list-entry/1392017) describes a group built in 1968–70, grade II*. It informed the orientation, curved yellow brickwork, single-sided study glazing, heavy lintels, overhead daylight and continuous blackboards. Five houses and one block of two flats are represented on the lawn.

## Interpretation

The skyline and window rhythms of the teaching buildings, internal rooms, path widths, planting, door sizes and lesson content are artistic. The model exaggerates the clearances around the Clinical Trials Unit and leaves out car park aisles, covered links, several small outbuildings and the slope of the site. The houses omit the low connecting walls. One fictional open-study event leads straight to the study, skipping the private accommodation in between. The curved ledge around the room exaggerates the corners for clarity. It should never be assumed that a game visit implies real permission to enter.

The regional connections south and east of the roundabout bend back onto the game’s shorter Warwickshire routes. A429, rail and A46 lengths and crossings are simplified. This map is for the game only.

## Verification

From the project root, run `node tools/check-medical.js` for the road stop, three departmental placements, pond, door orientations and twenty walking routes. The check samples each segment at intervals of at most 10 cm against the compiled static collision shapes. Run `node tools/check-rooms.js` and `tools/shoot gibbet interiors` for room traversal. To see the study, use `tools/shoot study 'room=Houses%20for&at=-1,1.64,2.92,-.042&clean'`.
