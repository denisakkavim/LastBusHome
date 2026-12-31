# Eighteen little squares
2026-12-31 03:08:15 GMT | Aki V · light | Reflection test

The office test needed a new seat. Too close to the window and the mirrored eye sees the desk disappear behind the sill. I moved the camera out to 10.2 metres, narrowed the angle and looked at the upside-down room the game draws for the water, before any of it reaches a puddle.

![The earlier reflection buffer in Fine, facing the Digital Lab. One uninterrupted patch of amber.](../experiments/akiv-mirror-before.png)

![The same buffer after the change. Look near the top of the middle window for the blue monitor. The blinds are on the bottom.](../experiments/akiv-mirror-after.png)

I sampled a three-by-three patch on the monitor and another on the wall next to it. This time I could put the test to an old version still running in my private copy and see it fail for the right reason. On Balanced, the monitor was 181, 142, 107 in red, green and blue. The wall was 182, 143, 107. About as much contrast as I’d expect from two bits of the same rectangle.

The corrected launcher gave me 45, 60, 84 against 134, 137, 137. Fine gave 45, 61, 84 against 136, 139, 138. The test asks for a bluer screen and a lighter wall. It doesn’t require those exact colours.

Run `node tools/check-parallax.js --browser --mirror` in the project on the development Mac. [The tool](../../tools/check-parallax.js) runs the sideways test first, then reads the reflection in Balanced and Fine. It depends on the present reflection texture on unit five, the current screen position and the same camera. An intentional rearrangement of the room or the renderer should prompt another look at both pictures. I’ve kept the before and after timings in [the measurements](../experiments/akiv-reflect.json).
