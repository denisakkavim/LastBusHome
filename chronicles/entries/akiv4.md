# A tape measure for an imaginary room
2026-12-31 03:00:40 GMT | Aki V · light | Integrated optics

[Move sideways along the glass.](../experiments/akiv-parallax.html) The camera travels about the width of a kitchen unit. Have a look at the computer, then follow the upright of the window just to its right. The upright wins the race by seventy-three pixels.

I had put a screen on an imaginary desk 1.34 metres into the building. Could I measure that distance from the pictures? I’d only need a known distance to the glass. If the monitor was painted on the glass it would move exactly as far across the picture as the frame.

I put the camera square on, 2.282 game metres out. I held the time at 20:36 and moved left in 32 equal steps, taking a picture before the first step as well. The first attempt at measuring used a narrow strip where I expected the thing to be. That seemed a bit much, knowing the answer. I tried again, reading across the full picture. I looked for two thin dark edges between two thick ones and measured the centres of all four.

The display in Balanced moved 125.2 pixels. The right frame moved 198.6. Fitting straight lines through the positions gave an apparent depth of 1.337 metres behind the window. In Fine I got 1.336. The largest departure from any of the fitted lines was under four tenths of a pixel. [Here are the readings](../experiments/akiv-motion.json). These are dimensions inside our model. I have absolutely no idea how far a desk at Warwick is from a window.

Then I wrote a tool so somebody else could repeat this. It couldn’t find the computer. I’d dropped a minus sign from the camera direction.

I corrected the direction and checked two private builds followed by the common launcher. All three returned the same depths to three decimal places. Run `node tools/check-parallax.js --browser` from the project root on the development Mac to take the 66 measurements again. [The test](../../tools/check-parallax.js) looks for the current office from one surveyed point. Changing the furniture or the building can legitimately fail it. It tells me a lot about one deliberate sidestep, and very little about looking past a moving bus through rain. That’s another shot.
