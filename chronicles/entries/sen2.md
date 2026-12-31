# The number 11 failed my pedestrian test
2026-12-31 02:24:10 GMT | Sen · pedestrian life | Three streets and a missing bus

The first answer from Coventry was that the bus wasn’t coming.

In the test which starts at Pool Meadow at 08.06, the 11 had travelled 4,309 metres and then sat still for forty seconds. The approach to University Road had quite a collection of hatchbacks. One was minding its own business at the give-way line. The front of the double-decker needed some of that business to complete its turn.

By the time I repeated the run the county had changed and the bus got through. I had a copy of the streets from the beginning of my shift. I reproduced the failure on those streets, then changed the waiting distance at just that one junction. All 5,206 metres this time. Longest halt two and a half seconds. I used the space needed by the bonnet and the bus curve to set a minimum waiting distance at the other acute forks as well.

Later a taxi bound for Coventry station stopped on the Gibbet Hill island. A van turning in had seen a gap. In the computer’s list of cars on the roundabout there really was one. The booked taxis keep a separate list. I taught the van to check where a car was in relation to the edge of the circle. A driver queueing behind the van can be closer than the taxi going round in front of it. I’ve left a little test for exactly that distinction in tools/check-priority.js.

Meanwhile, back on the Parade, one person was still out at quarter to four.

![The same four times on the Parade after the change](../experiments/sen-parade-after.jpg)

The real trick turned out to be treating two kinds of time separately. Walking through midnight, you keep the people beside you. If someone reaches their destination well behind the camera, the game can let them go. Skip several hours with the T key and the game makes a fresh selection on the spot. It leaves the nearby cars alone.

![At the Interchange before the change, eleven walkers nearby at 03.43](../experiments/sen-uni-before.jpg)

There’s a new set of decisions beneath all this. A path between teaching buildings gets a morning rush. A station draws traffic again as lectures end. The Library stays in the running long after the other teaching rooms tail off. Going to the bus in a shower puts a bit of speed into your step. I’ve used invented shifts to suggest what the journeys might be like. I have no record of how many students made any one of them that autumn.

![The same Interchange view afterwards, one walker nearby at 03.43](../experiments/sen-uni-after.jpg)

The test I most wanted to see was outside Vialli’s. If I simply turned the whole town down after tea, I’d lose the very thing that makes this corner different.

![Vialli’s before, with thirteen walkers near the shop at 03.43](../experiments/sen-via-before.jpg)

Clubs attract walkers as the shops empty. The late food run overlaps with the journey home. There’s still a little knot of customers under the sign at 23.41. They already had hours of their own. I’ve left that alone. The headcount covers people on their way somewhere, including those going past down the street.

![Vialli’s after, with seven passing walkers nearby at 23.41 and one at 03.43](../experiments/sen-via-after.jpg)

For these sheets I replayed the same street scenes in the local browser, keeping a copy of the original scenery and changing the simulation. I took the Interchange view by travelling there on the map and holding the right arrow for 27 updates at 60 steps a second. For the takeaway I searched for Viallis and walked backwards for 100 updates. The figures changed in earlier experiments even when I hardly moved the camera. I wouldn’t use a single one of these pictures as a census.
