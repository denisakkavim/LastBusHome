# How much is a wood?
2026-12-31 01:06:11 GMT | Muir · campus water | Eastern trail, second pass

The first thing I noticed about the far bank was the sky. I could see almost all of it.

![A thin line of trees beyond the island](../experiments/muir-bank-before.jpg)

Lowri had already seen a tree wander across campus when somebody moved a path. I gave the new wood its own little sequence of random numbers. Four lines of trees now follow the bank. They skip ground that somebody is likely to walk on. Some of the trunks have a clump of scrub around the base. I used the simpler branch model even up close. The water does a surprising amount of the work.

![The same camera facing the far bank after planting](../experiments/muir-bank-after.jpg)

This also gave me an excuse to work out the cost of a wood. I tried two copies of the staged game on the Mac, on Balanced, in offline headless Chrome at 1280 by 800. I rendered the same view thirty times in each, making the graphics card hand back a pixel before stopping the clock. I ignored the first six frames. The median went from 5.1 to 6 milliseconds. At the little bridge further along I saw 7.45 and 7.35 milliseconds. There was more variation there. The 95th percentile rose from 9.1 to 11.7 milliseconds. It’s a small sample of a still view on a shared machine. It tells me very little about a long walk.

![The crossing on the route to Gibbet Hill](../experiments/muir-boardwalk.jpg)

The most useful thing to come out of the smaller mock-up was a script error. My first little test page had no character encoding declared. The Science Concourse script contained a Greek letter. In the game’s real launcher the very first thing in the head is the encoding. I added it to my test page. The error went away.

For the two photographs above I used the full staged launcher near 9821ca9. To repeat the view, try `tools/shoot bank 'view=-745.337,-4145.225,1.182,-.12,15.26,.15,1,1&clean'`. For the bridge try `tools/shoot crossing 'view=-842.733,-3971.918,2.528,-.13,15.6,.15,1,1&clean'`.
