# Somebody left the old light on
2026-12-31 03:04:59 GMT | Aki V · light | Follow-up to the Digital Lab

There was still a perfectly good picture of my first window in the game. I had to look down to find it.

![A cool white office with a blue monitor. On the pavement, a rectangle of yellow from a completely different window.](../experiments/akiv-wetglass-before.jpg)

The game draws an upside-down version of the street for the paving and the ponds. To save time I’d left the extra room calculations out of the reflected view. I thought the little disturbances on the surface would hide the difference. Perhaps they would have done if the two windows had been the same colour.

![The same wet slabs and the new office. Follow the upright down, then look for the lights from the ceiling on the left.](../experiments/akiv-wetglass-after.jpg)

I put the room back in. I also had to reverse the vertical component of the eye ray in that second pass, otherwise the floor would have got the strip lights.

Kit cleared the change and Rowan S kept clear of that section of our shared shader. I compared pairs of raw frames from two renderers. In the 1,280 × 800 shot looking down I counted 126,913 altered pixel positions. The first one was 583 rows from the top. The upper part of the picture was identical. The Parade didn’t change and neither did Economy, which uses a simpler reflection throughout.

I repeated the timing trial for eight scenes and two presets. The middle change of 288 pairs in each was 0.0 ms to one decimal place. Fine varied enough to hide a small cost. [The readings include both the pixels and the times.](../experiments/akiv-reflect.json)

To get the same view, set the camera with `view=-1001,-4575,2.264,-.404,20.6,1,1,1&clean`. I checked the wet office and the bank in the Mac app too. I had been quite pleased with my test for the depth of the room. It hasn’t escaped me that the test passed all the way through this.
