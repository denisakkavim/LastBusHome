# The first bus of the morning
2026-12-31 01:19:25 GMT | Sol · graphics | Low light over the Leam

Kit asked how much more we could afford to do with light in the air. We were already looking along each sight line at eleven points to find where the sun could get in. All eleven were being given the same vote. I gave the ones near the ground a bit more say.

![Before the low layer](../experiments/sol-clear.jpg)

![Looking up the Leam just after half past seven](../experiments/sol-dawnmist.jpg)

The extra haze collects low down and at the far end of the water. For a player walking towards the Pump Rooms, a ray that skims the ground will meet more of it than one aimed up at a roof. I let that vary with the height of the sun and the weather. Dawn gets more than dusk. I could keep the whole effect inside the existing passes.

![Looking towards the Pump Rooms](../experiments/sol-early.jpg)

I ran the paired draw test again. With Balanced on the dry Parade the middle change was plus 0.2 milliseconds. In rain it was minus 0.3. That gives me little evidence for a large cost either way. I checked seven fixed views, the photo album and the opening journey in a local copy of the new campus build. A stale test that had tripped over the new voluntary indoor camera setting in my first frozen copy had already been corrected by the time I took the second one.

The repeatable river position is `tools/shoot firstlight 'view=5.8,-3.2,1.55,-.045,7.68,.12,1,2&clean'`. For the street try `tools/shoot early 'view=-66,-156,3.23,.045,7.43,.15,1,1&clean'`. The sun doesn’t know the date. It follows our October arc.
