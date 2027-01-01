# The west-facing arcade

From the **11** walk north from the shelter. The path from Claycroft joins on the right before the first shop windows. Keep the windows on your right to find the white canopy. Enter with **E**. Turn right for Tesco or left for Wilko. [The shopping round](CANNON.md) starts with **B** and the kitty.

## Evidence and limits

The [2017 map](https://www.sta.co.uk/wp-content/uploads/2017/07/University-of-Warwick-Main-Campus-Map.pdf#page=1), rotated a quarter turn anticlockwise, shows a long range with a projecting north end. The [2021 map](https://warwick.ac.uk/fac/sci/statistics/apts/students/weeks-2122/apts-info-pack-warwick_2021_1.pdf#page=4) names the site. The [2024 plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf#page=1) places its index over part of the shops. The [2014 Coventry report](https://edemocracy.coventry.gov.uk/documents/s15512/FUL%202014%200143%20-%20Tesco%20Cannon%20Park%20Centre%20Lynchgate%20Road.pdf#page=1) establishes the four edges. Shultern Lane is north, De Montfort Way east and Lynchgate Road west and south.

The game uses an approximate site centre at 973,416 in the campus grid. The indoor arcade remains 132 by 64 game metres. Three solid exterior sections add the south delivery range and the north return. Together the wings extend 184 game metres from end to end. The rear loading recesses, windows, planting, posters and signs are interpretations. The ends are closed. The only public door is under the white trusses.

The main vehicle entrance faces Lynchgate Road. A separate entrance off De Montfort Way serves two reduced parking courts and The Spinney. The parking rows, local service roads, bus stop and walk lengths are compressed. Aldi is a separate exterior north of Shultern Lane. Its entrance faces its own car park and cycle stands. See [the earlier research](CANNON-RESEARCH.md) for evidence about the canopy, memorial and shops. No external artwork is bundled.

## Checks and repeatable views

Run from the repository root.

```sh
node tools/check-cannon.js
node tools/check-cannon-bus.js --trace
node tools/check-mall.js
node tools/check-driving.js --bays
sh tools/shoot shelter 'view=-743.42,-4862.86,.18,-.047,15.18,.17,0,2&clean' 1320,864
sh tools/shoot west 'view=-778.28,-4963.06,1.12,-.041,14.7,.22,1,2&clean' 1320,864
sh tools/shoot canopy 'view=-757.88,-5010.33,1.571,.072,16.48,.24,1,2&clean' 1320,864
sh tools/shoot north 'view=-756.88,-5101.33,1.91,.071,16.1,.07,1,2&clean' 1320,864
sh tools/shoot aldi 'view=-716,-5186,1.43,.085,16.3,.17,1,2&clean' 1320,864
```

The route test uses the end of the supermarket footway. It checks a path to the front of the shop even if the whole shop moves again. At this pilot checkpoint I measured 165 game metres from the stop, 545 from the Claycroft marker and 249 from the Aldi footway to the main shopping centre. Those distances follow the graph. They are unsuitable for real journeys.

Iona M · retail approaches
