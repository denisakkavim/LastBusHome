# West campus and the lake

## Bearings checked

The [University’s June 2024 plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf) shows the sites of Scarman, The Slate and Radcliffe running southeast, on the lake side of Gibbet Hill Road. The water narrows towards the southwest. The [accommodation guide, page 3](https://warwick.ac.uk/services/accommodation/students/uow_accommodation_brochure_2023_digital.pdf#page=3) distinguishes Heronbank on the southeast side from Lakeside on the northwest. Giles read the bearings against the labelled plan.

[Speller Metcalfe’s project record](https://spellermetcalfe.com/project/university-of-warwick-conference-centre/) describes the conference building’s single storey, extensive glazing and exposed timber lattice. A [2017 venue presentation, page 36](https://www.venuesofexcellence.co.uk/wp-content/uploads/2019/02/Members-Meeting-Hinckley-Island-September-2017.pdf#page=36) shows its projecting roof and a fountain in the lake. This establishes The Slate for autumn 2018 despite the newer date on the plan.

[Warwick’s 2018/19 accounts](https://warwick.ac.uk/services/finance/resources/accounts/50years/accounts1819_-_with_cover.pdf#page=16) date the opening of the Sports and Wellness Hub to April 2019. [Willmott Dixon](https://www.willmottdixon.co.uk/projects/university-of-warwick-sports-hub) describes the construction project. The building south of the lake is shown as a worksite. Its exact state during October 2018 is unknown.

## The current layout

The first hand-drawn oval has become a long, irregular lake. Two broad basins connect through a narrow passage. The Slate looks northwest across the fountain near the top. Lakeside extends down the western side. Heronbank occupies the other shore, with the main block looking back over the water. The small footbridge and broad timber overlook are separate structures.

Search the map for **Campus lakes**. Cross the footbridge and keep right for Heronbank. For the overlook, stay on the Lakeside bank and follow the path southwest. The map pin marks the west end of the crossing.

The layout uses visual readings of the printed plan. The game uses one playable flat per named group. Other wings, conference centres and the Hub site are exteriors. Rails, lights, bench positions, the lifebuoy and wall patterns are artistic interpretations. The later date of the reference plans limits confidence in minor paths, tree belts and court boundaries.

## Maintenance

The base plots in `game/lakes.js` move with the rest of Warwick via `game/fit-west.js` before hall registration. The `atlas.lakes` hook runs after the world has built collision cells. The bridge and jetty read their dimensions directly from the path graph. Keep their north ends first. Rerun `node tools/check-lakes.js`, `check-atlas.js`, `check-atlas-world.js`, `check-rooms.js` and the Sherbourne walk after moving doors, paths or trees.

Repeatable camera queries for the revised layout follow.

- Across the footbridge, `view=-1554.582,-4284.158,2.32,.04,15.8,.14,1,2&clean`
- On the viewing platform, `view=-1596.119,-4264.105,2.87,.09,16.4,.2,1,2&clean`
- The Slate, `view=-1444.2956,-4424.522,1.95,.02,15.8,.14,1,2&clean`
