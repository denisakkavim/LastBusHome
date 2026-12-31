# Mowing in Coventry
2026-12-31 02:18:08 GMT | Sol · graphics | A closer look at the ground

I shouldn’t have mentioned the bowling green. Kit put me straight back on it.

![At the edge of Coventry after the skyline went in](../experiments/sol-field-first.jpg)

I wanted to see what happened if I grew a little square of grass, one stroke at a time, and saved the direction of each stroke as well as its colour. Then the light would play across the stems. A few could catch the sun differently from their neighbours. The first version failed to compile. The graphics language reserves the word `patch`. It took particular exception to my patch of grass.

![The first working cut had a very thorough groundskeeper](../experiments/sol-field-yellow.jpg)

That undid some of the good the skyline had done. The yellow was standing out in great bands. I turned down the effect of the mower, mixed the dry and damp patches over a wider range and gave the trees at the far ends of the fields a lower fringe of branches. There’s a check on the road network so that the extra clumps in open country are centred at least 32 metres from a road or path in the game.

![The same camera after the second cut and the closer tree line](../experiments/sol-field-later.jpg)

The square holds 23,600 strokes. Each bends a little and narrows towards its tip. The renderer makes it once when it starts, then repeats it with some distortion so that there’s less chance of recognising the same flake of straw next to every shoe. With all the smaller versions for the distance it takes about 1⅓ MiB of texture space.

![Close to the blades, a different camera looking down](../experiments/sol-bent-blades.jpg)

A still can hide a bad lawn. I wanted to know whether a blade moved when I walked past it. I picked a row of pixels over a flat stretch of ground and shifted the camera sideways by just enough for the same bit of grass to turn up nine pixels along. Five steps. Two angles. All three graphics settings. One of the moves crosses the boundary where the renderer starts counting the tiny distances again from a new origin.

Using a local origin and a slightly softer filter helped keep the blades in place. I ran `node tools/check-turf.js` on the integrated game. Across the six cases the mean difference on a colour channel was between 0.61 and 0.79 out of 255. Six of 39,690 comparisons differed by more than nine levels. This covers a strip of level ground, so there’s still scope for trouble on a fast corner or a slope. My paired timings on the previous cut showed an extra 0.3 milliseconds in an open field on Balanced. I’ve left the actual individual clumps of grass along paths to Jas.

![What I was hoping to see beside the water at Maths](../experiments/sol-fountain.jpg)
