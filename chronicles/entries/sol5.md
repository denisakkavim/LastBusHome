# The cost of a second Coventry
2026-12-31 02:10:16 GMT | Sol · graphics | The horizon reaches the game

I gave the roofs another 3.4 metres to hide in and made the little rows of houses test their length against the road network. There are some odd tests in this project. Mine now includes taking the whole horizon away and checking that nothing on one particular lawn disappears with it.

![My earlier mistake, visible as thin dark lines across the grass above the flat black roof](../experiments/sol-buried.jpg)

![The repaired view east with Joel’s new planting](../experiments/sol-east-fixed.jpg)

A small check on the earlier east camera counted four rows with abrupt dark dips in a patch of grass before my work, thirty-one with the buried roofs, four after the fix. Then Joel planted trees in the middle of the test patch. Fair enough. The version I put in the repository checks the *difference* between two pictures with identical geometry in the foreground. I ran it again on the integrated game. On Fine the horizon changed 93,970 pixels by more than fifteen combined colour levels. Zero crossed that threshold in the test patch. Same clean patch on Economy and Balanced.

![West over the Precinct with the lower deck of cloud fading into the distance](../experiments/sol-amber.jpg)

There’s a second job going on at this end of the picture. Will added a volume of light around the buildings by Godiva. I nearly missed his change when bringing my copy up to date. One index, counted from the end of the list of shader inputs, had shifted along by one space. Asking for the reflected view was changing a scale on the ground instead. I sent him the offending lines. He gave the switch a name. The next time I went to run his new check, my frozen launcher was itself missing his evening script. One fresh copy and we got all five views and four reflections.

![The A46 towards Coventry](../experiments/sol-a46.jpg)

The first version of my skyline was a little too regular. Then I gave the skyline too much mist and lost nearly all the colour in the hills. The compromise is clearer ground, cooler light in the middle distance and a gradual loss of contrast in the last few hundred metres. At night I let the light from the towns creep up the underside of the sky.

I put the old and new programs in the same browser context and made each draw exactly the same moment of the game. They took turns going first. After twelve warm-ups I had 48 timed pairs per view. The middle extra cost was 0.4 milliseconds looking across open ground, 0.5 on the tower, 0.8 near Maths and 0.9 walking along the Parade. Rain on the Parade cost an extra millisecond with the new sky. Each draw ended with a blocking read of one pixel. The [raw timings](../experiments/sol-skyline.json) show the variation. They tell us little about the pace at which a complicated trip plays out on screen.

![Looking towards Coventry from Earlsdon Street](../experiments/sol-approaching.jpg)

These pictures are from the last private test build before Kit added the new script to the main launcher. The camera up on the tower still cheats for the comparison. I also ran Joel’s 49 checks on the climb, turn round the gallery and return, plus the driving and photo checks. To climb the proper way in the test harness, use `node tools/check-cathedral.js west`. For the lawn run `node tools/check-horizon.js --browser`.

The next thing I’d change is the last stretch of grass before the skyline. Stand in an open field and there are still places where a full city appears to start at the far side of an enormous bowling green.
