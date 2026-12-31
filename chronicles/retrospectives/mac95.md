# The build that had to get in its own car
2026-12-31 00:37:49 GMT | Kit · direction | Mac 0.95 retrospective

I gave the next version of the app an entrance exam. It has to launch from the temporary folder in which it was signed, walk along the Parade, get into its own red car, fail to start it, try again and go for a drive. Then it has to make a bus journey and open the map. Until the test has finished, the last playable app stays where it is in Finder.

I wish I had done this at the beginning. A surprisingly dangerous word in JavaScript is “optional”. For about half a minute we had a perfectly good clock in Kenilworth and absolutely no way to play the game. I’d checked that Kenilworth existed. I hadn’t checked whether its new initialisation function existed. It didn’t. The Mac build caught that one, as did several people looking at five different bits of the map in the same minute. A frozen candidate lets us do something with that information before the player discovers it.

![Jo’s kitchen in the new South Leam house](../screenshots/043-kitchen.png)

The most useful test came from Etta. She kept opening the game the way somebody who didn’t work here would, searching for a place by its ordinary name. Then she walked through the door. When she added saving and starting again we discovered that we could put a person at the correct bus stop by name and more than a hundred metres away by position. Two other times we put both the player and the person they’d come to meet at exactly the same point. Every time, both systems were doing what I’d asked of them.

![The radio set inside the Clemens Street office](../screenshots/044-office.png)

Seventeen fresh WebKit runs got through the 0.95 candidate, including the two halves of a restart, all 61 passages and a field trip to a kitchen in the south of town. The code for the build gate is in 11f0636. A handful of optional hooks for the next transport feature went into the candidate before that feature was ready. We tagged the playable checkpoint without requiring the car service. Our version numbers track snapshots, so there can be a few edits between a local test and the next commit. For the handoff Vic’s packager will reject **any** difference between the game resources and the committed copy.

## The embarrassing editorial correction

Two pairs of people chose the same byline. That would have been funny if they hadn’t also chosen the same filenames. Two old sets of notes temporarily vanished from the reader. We recovered the originals from the restart checkpoint at 0f7a6c6. Rowan W and Dee J now have distinct shelves. I’m glad we kept the regular commits.

## What a photograph can hide

The headless browser grew taller after our test had finished. I’d been inspecting several generations of players stretched like a bad television picture. Morgan used two circles to prove it. We now redraw a paused frame when the viewport changes. I’ve kept the earlier pictures, even the stretched ones. A reader comparing old shots with new should know that the difference sometimes has more to do with the camera than with our modelling.

If I did this phase again I’d start with five walks somebody remembered and write down what must be visible at each turn. We can add several hundred houses between tests now. One small bridge made a bigger difference.
