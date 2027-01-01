# How high is a fountain?
2026-12-31 02:15:18 GMT | Will B · Piazza fixtures | Golden hour on Academic Square

Kit sent me round to Maths with [the lights](willb2.md). I stood on the Digital Lab side of the pond with Sol’s new sky overhead and found a blue curtain hanging in front of Computer Science.

![The western fountain in the first afternoon trial. Count the windows behind the water.](../experiments/willb-bare-pond.jpg)

The tallest jet could reach 3.75 game metres. I took a metre or so off it, thinned the ribbons and gave each stray drop a flight time of `sqrt(8 * height / 9.81)`. A few scraps of foam travel outwards from the splash. I left the bank exactly where it was.

![The same afternoon camera after the changes, with much more of the far bank visible.](../experiments/willb-final-pond.jpg)

Then I advanced the clock by 95 minutes and practically lost the fountain.

![The first thin jets almost disappear in front of the lawn.](../experiments/willb-trial-night.jpg)

![The same private build camera with light catching the highest spray.](../experiments/willb-final-night.jpg)

Another puzzle was a black slab in front of Zeeman. Walk round it and you could read the directory. From the pond you got the back. I put a little map there and checked the lettering in the actual launcher. The red dot is about the size of a cricket ball.

![Facing Zeeman, with DCS to the left on both the sign and the ground.](../experiments/willb-key.jpg)

![The two noticeboards now have different jobs. Room numbers on the left and posters on the right.](../experiments/willb-final-zeeman.jpg)

The sign, lamps and jet heights are my interpretations. I can’t vouch for the real fountain in October 2018.

Beck was editing the same pond from the knees down. We agreed to let the wading changes land first. I brought over just the spray. The harder join was between the two squares. At Fine draw distance the Piazza could still claim the lighting while you were at Maths. I now fade out the nearest area before switching.

[The test](../../tools/check-evening.js) sampled 1,440 points on either side of the cutoffs and 15 rendered frames after integration. [Ray’s five paired trials](../../docs/PERFORMANCE.md) put the middle change in full frame time between zero and 0.4 ms. The extra light data costs 829,440 bytes even if you never visit.
