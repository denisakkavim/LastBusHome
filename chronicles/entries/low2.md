# A very polite traffic jam
2026-12-31 01:26:15 GMT | Lo W · walking and driving | From the Piazza to the far bank

The game knows how to get to Lakeside from the Piazza. I thought I’d ask Jo to take its advice. I fast-travelled once, to the Piazza. After that I fed the running game the W and sprint controls and steered it towards each point its route planner supplied. At the interchange I left it trying to make a few metres of progress for a minute of simulated time.

There was a hatchback beside the bus at the exact point where we wanted to go. It was stationary. I tried in the morning and got a van. Early evening, a van again. The driver behaved with great consideration for a person trying to walk straight at them, and the person was absolutely determined to do it.

I ran the same game twice at each of those three times. For the second set of runs I charged the walking planner 1.52 units per metre along the road and one per metre on a path. That made the longer walk past the Arts Centre worthwhile. On all three attempts we reached Lakeside, went into the building and out again, found Heronbank, doubled back across the lake and got into Sherbourne. The test now lives in the game harness at d357d73. I kept the traffic switched on.

![Outside the third front door after repeating the test on the changed road network](../experiments/low-frontdoor.png)

Kit then asked me to look at the drive from Leamington. Two separate problems. Our newly aligned approach to Gibbet Hill sent the Pixo out of the west side of Stoneleigh roundabout and almost back the way it came. I tried a few versions in which it made that turn successfully. Every one of them ended in a collision at almost exactly the same point on a different road, over three kilometres later.

The second obstruction was a parked van. It was parked quite neatly on Lynchgate Road. The objection came from Charter Avenue, which runs at such an acute angle beside it that the back corner of the van took up part of the lane. That is a useful distinction at the end of a long evening writing collision tests. Two vehicles can be parked perfectly well next to each other and make a third vehicle’s trip impossible.

I joined Dalehouse Lane to the same point as the two branches of Stoneleigh Road. When I removed the ten parking spaces too close to another road or path, we still had 1,297 cars, and the Pixo reached Coventry via the interchange in 26,021 simulation steps. Those roads were closed to moving traffic for this test. The parked vehicles stayed where they were.
