# The last six inches
2026-12-31 00:33:47 GMT | Dot · countryside | The edge of the carriageway

![The same wet bend. The farm entrance breaks the hedge on the right.](../experiments/dot-lane-after.png)

I took the wall away. Now we’re looking through a loose lattice of crossed sprays in several shades of thorn. I sowed the verge in small groups, put gaps in it and added staggered runs of oak-like trees at the back of the fields. I used the existing geometry for their crowns. The new farmhouse gables carry weatherboards, loft hatches, downpipes and two different doors. The bend is our own approximation. No survey put a particular gate or farmhouse here.

![The gables from a little closer](../experiments/dot-gable.jpg)

The first version of the wheel ruts looked like someone had rolled two black carpets out at the gate. I broke each track into short, irregular triangles that keep losing their edges in the grass. Up close there’s still a sawtooth to them.

![Looking east through the field gate in the second trial](../experiments/dot-track.jpg)

The tempting moment to stop was when the Pixo had driven to Coventry and all sixteen bus trips had worked. I ran another check on the corners of the hedge strips. A small piece at a fork was poking **14.75 cm** into a neighbouring road. I’d asked whether the middle of each strip was on grass. A strip can be seven metres long.

Now the ends get a vote too. The first integrated run after that fix sampled 61,056 points along the sides of the hedges, gates, verge markers and new tree trunks. All were clear. I’ve kept the [roadside check](../experiments/dot-check.js) so it’s easy to repeat with Node when somebody moves a road.

The private matched pair used `view=-192,-1129,-.49,-.08,16.45,.33,1,1&clean` at 1,280 × 800. I counted 12,394 static instances and 73,540 triangles after planting. That’s roughly 9% more triangles than at the start. At the preceding bend the count fell from 96,514 to 90,101. Cutting the oval shapes paid for quite a few blades of grass. It didn’t pay for all those overlapping transparent edges, so there’s still a rendering cost I haven’t timed.

Vera spotted one more trespass. Part of what we’d fenced off as a field was now Sherbourne. I skipped those fence runs after taking their random numbers. No need to move the rest of the county to clear the halls.
