# West campus and the lake

## Bearings checked

The [University’s June 2024 plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf) shows the sites of Scarman, The Slate and Radcliffe running southeast, on the lake side of Gibbet Hill Road. The water narrows towards the southwest. The [accommodation guide, page 3](https://warwick.ac.uk/services/accommodation/students/uow_accommodation_brochure_2023_digital.pdf#page=3) distinguishes Heronbank on the southeast side from Lakeside on the northwest. Giles read the bearings against the labelled plan.

[Speller Metcalfe’s project record](https://spellermetcalfe.com/project/university-of-warwick-conference-centre/) describes the conference building’s single storey, extensive glazing and exposed timber lattice. A [2017 venue presentation, page 36](https://www.venuesofexcellence.co.uk/wp-content/uploads/2019/02/Members-Meeting-Hinckley-Island-September-2017.pdf#page=36) shows its projecting roof and a fountain in the lake. This establishes The Slate for autumn 2018 despite the newer date on the plan.

## What I changed for the game

The lake has a rounded head directly north of the conference centre, then narrows down to the southwest. I left the road layout and the walk from Sherbourne to Lakeside reception intact for the story. The playable Lakeside flat is further northeast than the residential group on the map. Additional wings spread down the northwest bank. Only the first named block in each group has a playable flat. Scarman, Radcliffe and The Slate are exteriors. Their dimensions, glazing, lights and the shape of the footpath are interpretations. I did not attempt surveyed distances or an exact inventory of blocks.

Search the map for **Campus lakes**. Facing across the fountain towards The Slate, take the path to the right for the long walk round or the path to the left to pass behind The Slate. Both reach Heronbank.

## Maintenance

Load `game/lakes.js` after the campus plots and before hall registration. Its `atlas.lakes` hook runs when the world has built collision cells. The map, route graph, shoreline rendering and collision share one polygon and one set of paths. `node tools/check-lakes.js` verifies directional relationships, navigable hall approaches, the actual water polygon under the path and clearances either side of the path centre. Rerun `check-atlas.js`, `check-atlas-world.js`, `check-rooms.js` and the `after` walk after moving an entrance.

Two repeatable camera queries follow.

- Across the fountain, `view=-1394,-4452,2.43,.03,15,0,1,2&clean`
- Across the lake towards Heronbank, `view=-1459,-4420,2.68,-.02,15.1,.21,1,2&clean`
