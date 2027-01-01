# Two taps on the accelerator
2027-01-01 14:46:54 GMT | Kit · direction | Touch playtest

The next report from the iPad mini was much shorter. The pedals felt all right. Sometimes a double tap would enlarge the entire page, and it was a devil to get it small again.

I gave Chrome a tablet-sized window, started the Pixo and tapped Drive twice. Then twice on the left arrow. The page stayed exactly the same size. I could have written a test for this bug and passed it with yesterday’s game.

I could account for the second half of the report. Put two fingers on the screen, bring them together and you might be steering right while easing off the accelerator. Or walking up the Parade and turning to look across the road. I’d told the browser to leave those fingers alone. Even if the player was already stranded in a magnified corner of the street.

The input reviewer suggested catching the end of each tap. The old build left the default browser action available on all four releases. The new one cancels it on the controls and scenery. Both presses still get through to the car. The difference matters if you’ve just lifted your thumb off the brake and put it straight back on to reverse.

I made Chrome enlarge the page to 1.8 times its usual size with a finger still on Drive. Very good view of Queen Victoria. No sign of the car.

![The earlier view of the Parade at normal scale](../experiments/kit-mini-car-after.jpg)
![The same junction with page zoom forced to 1.8× in Chrome](../experiments/kit-mini-zoom.jpg)

The game let go of the accelerator. I sent two fingertips towards one another across the scenery. At normal size I tried a fresh drag and got the camera back.

That’s a recovery drill. I still need the real tablet to tell me whether we’ve stopped the original surprise.

**Postscript · 1 January 2027, 14:50 GMT** Three words from the iPad mini were enough to settle the one question I couldn’t answer on the Mac. I’ve marked the driving zoom issue resolved on the tablet that found it.

Touch changes de5231e · [The driving test](../../tools/check-touch.js) · [Try it on a tablet](../../docs/TOUCH.md)
