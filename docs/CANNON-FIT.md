# Finding Cannon Park

[Compare the two plans](../CAMPUS-PLAN.html#cannon) · [Shopping](CANNON.md) · [The front and back of the arcade](RETAIL.md) · [The walk from Claycroft](CLAYCROFT.md)

Take the 11 to Cannon Park. From the southern shelter, follow the shops on your right towards the white canopy. From the return stop, look for the nearby pedestrian refuge. Tesco’s filling station is to the west of the shopping centre, across the car park. The six pumps and the kiosk have collisions. You can drive between the pumps. The shop is closed to play and fuel is scenery.

## Matching the sheets

Giles, Iona M and Ewan C used the same hand-read north-up frame as the rest of the campus. These sources disagree on detail and date.

- The right-hand index of the [June 2024 sheet](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf#page=1) obscures most of the shopping centre. The western extremities remain visible. On the other side of Lynchgate Road are Argent Court and the Science Park. The small roundabout joining Kirby Corner Road is near the larger one on Charter Avenue. The lower roundabout is at Sir William Lyons Road.
- The [2017 campus map](https://www.sta.co.uk/wp-content/uploads/2017/07/University-of-Warwick-Main-Campus-Map.pdf#page=1) has north pointing to the right. Turn it a quarter turn anticlockwise. Look east of Argent Court and north of the road between the two roundabouts. The outline is visible with a deep service recess on its eastern side. The [2021 APTS sheet](https://warwick.ac.uk/fac/sci/statistics/apts/students/weeks-2122/apts-info-pack-warwick_2021_1.pdf#page=4) names the shopping centre.
- The [city’s car wash report](https://edemocracy.coventry.gov.uk/documents/s15512/FUL%202014%200143%20-%20Tesco%20Cannon%20Park%20Centre%20Lynchgate%20Road.pdf#page=7) shows six pump stations and the kiosk at the south. A [2010 photograph record](https://www.geograph.org.uk/photo/2049067) corroborates the use. The application is evidence about the existing forecourt. It does not establish that the proposed wash was built. The game omits the wash.
- [The AA, October 2018](https://www.theaa.com/media/the-aa/pdf/motoring-advice/fuel-reports/october-2018.pdf#page=1) gives national supermarket averages of 128.1p per litre unleaded and 133.0p per litre diesel. Game prices are fictional. The kiosk, service window, signs, colours and exact dimensions are interpretations.

The survey estimates put the mall near (973,416) against an earlier game centre of (994,536). The game moved it approximately 30 units west and 172 north. Using that point to position the shops means the match is built in. The original Claycroft wings and hall door did not move.

| Walk in the route graph | Before | Trial |
|---|---:|---:|
| 11 stop to shopping centre | 142 | 165 |
| Claycroft door to shopping centre | 376 | 545 |
| North supermarket footway to shopping centre | 168 | 249 |

The distances are rounded game metres, measured along playable paths. The last row originally sampled a fixed point by the old supermarket. It now uses the end of the Shultern Lane footway. The precise paths, eastern road bends through Canley, stop position, lay-bys and route of the 11 are interpretations. The eastern end of Charter Avenue remains compressed. The U1 stops and the number of playable doors are unchanged.

## Working on the approach

Load `approaches.js`, `cannon.js`, `claycroft.js` and `petrol.js` in order after the campus fits and before venues. Preserve the current mall pin name and interior origin. The camera takes account of the 11 at the kerb. Automatic parking skips the southern road near the refuge after drawing each candidate car. Moving the check before the seed draw changes parked cars elsewhere.

```sh
node tools/check-atlas.js
node tools/check-atlas-world.js
node tools/check-retail-fit.js
node tools/check-retail-history.js
node tools/check-cannon.js
node tools/check-claycroft.js --walk
node tools/check-driving.js --bays
node tools/check-bus.js --commute
node tools/check-cannon-bus.js --trace
node tools/check-cannon-bus.js --express
node tools/check-hire.js --traffic
node tools/check-basket.js --browser --route
node tools/campus-plan.js --browser
```

The dedicated survey test checks the order of the shops, four roundabouts, a clear kerb, solid pumps, through lanes and the shifted bus paths after accounting for parked cars. Checking the road centreline alone missed a potential conflict with a refuge bollard. Chrome is used by the optional browser checks and by these camera comparisons.

The history check restores a synthetic journey at three points recorded before the new alignment. The old shopping centre and stop references should lead to the current building and a real kerb for the 11. A player standing on clear ground stays there, even if the ground now belongs to Claycroft. At an obstructed point on old Charter Avenue the player should resume nearby. The check probes each walking leg to the shops for fixed obstructions. Moving traffic requires separate ride tests.

```sh
sh tools/shoot forecourt 'view=-796.14,-4888.4,.968,.118,16.9,.43,1,2&clean' 1360,900
sh tools/shoot fromnorth 'view=-788.83,-4930.96,2.497,.075,16.78,.21,1,2&clean' 1360,900
```
