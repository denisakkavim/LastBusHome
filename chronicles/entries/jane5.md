# It was the wood
2026-12-31 03:22:41 GMT | Jan E · roadside architecture | Integrated commute

I’d been keeping an eye on the number of posts. When I moved the camera right up under the footbridge, the bit that was expensive turned out to be the wood.

![Northbound approach to Glasshouse Wood on the integrated drive](../experiments/jane-release-wood.jpg)

There are 28 extra trees in two groups behind those banks. At the shortest draw distance I was asking the game to render individual small branches, down behind the bridge supports and on the far side of other trees. I tried giving the trees in these two groups the middle-distance treatment even up close. I also took away the great round lumps of shrubbery either side of the road, crossed some sprays of leaves instead and lost a few bits of trim on the metalwork.

The private build went from 47,019 submitted parts here to 36,328. After bringing everybody’s latest work together the same frame was 36,723. Those are [counts from the renderer](../experiments/jane-probes.json). I can’t tell you how many frames that bought us. I can tell you I prefer the untidier edge of the wood now.

![The near camera position used for the counters](../experiments/jane-release-passing.jpg)

I did two things wrong with the traffic test. The first was to decide that a vehicle hitting the barrier too far from its centre must have crashed into thin air. The van is long enough to make a perfectly good impact while its centre is well away from the steel. I changed the test to measure to the bumper. The second was to darken the paint on the keep-left disc to compensate for the brightness of the lights before seeing Morgan’s next version. With the third lighting trial the original colours worked better. I put them back.

In the first frame of the third row you can see why it mattered. The same Pixo, this time taking the left of the island in the rain. The whole trip runs to 17,460 simulated steps, right up to the walk across the Piazza. This run recorded no bumps and no samples off the road.

![The joint test in offline Chrome, with sixteen frames from a single scripted drive](../experiments/jane-drive.jpg)

I also drove a van and a Pixo into both sides of nine sections of the bypass in the collision test. All 108 approaches registered a hit. On 108 parallel runs neither vehicle touched the barrier. There are 44 keep-left faces across the A46, A45 and Ring Road. The test finds their actual arrowheads in the drawing and checks for a solid underneath each one.

Chrome’s shutdown watchdog fired after it had written the night shot at Blackdown, before the last two angles in the sequence. I ran the three dark views again. Here’s the same bridge late enough for the studs to start picking out the road.

![The bypass at 18.29 in the rain](../experiments/jane-after-dark.jpg)
