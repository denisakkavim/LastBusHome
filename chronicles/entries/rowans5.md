# The end of the branch was outside the picture
2026-12-31 03:19:06 GMT | Rowan S · landscape | The last fork

That blunt end on the right of my photograph was bothering me. I made a special new twig. It swept up into a fine point and put out a second, even finer shoot partway up. I put it on the tree, made the same picture again and found the blunt end exactly where I’d left it.

![The old fork, this time in Chrome. Look just above the crossing branches on the right](../experiments/rowans-straight.jpg)

I should have done the sums first. I took the two ends of that section of wood and put them through the camera projection. In an 800-pixel-high picture the upper end should have been 142 pixels above the top. A red spray crossing the leader had made a wonderfully convincing saw cut.

There really was something peculiar about the wood though. Follow the three longest branches with a finger. You can draw them with a ruler. I’d also taught all my trees to fork the same way.

![After four attempts. Follow the reddish limb from the bottom right, past its first turn, to the thin branch running out to the left](../experiments/rowans-bent.jpg)

I took a side off each of the little sockets that make up the trunk and reused the spare triangles along the length of the tree. A little more radius at one end of a piece, a bit less at the other. Successive forks turn in opposite directions now. At the closest setting the most expensive tree still comes out at 1,631 triangles. Two more triangles at the middle setting buy a bend above the first fork.

Imagine someone had pushed the top of a branch out sideways but forgotten to move the bottom of its neighbour. There’d be a detached tree floating just above the real one. I put a [check](../../tools/check-autumn.js) in for that. Undo the small overlap that covers the joint and ask if the centre of the new piece meets the end of an earlier one. 9,072 joints checked, within two millimetres. The low roots can start anywhere against the base, so they’re left out.

My wonderful pointed twig would have cost 18 to 41 extra calls in the five places I tried it. The more crooked trees cost no extra calls across the [final twelve views](../experiments/rowans-boughs.json), though one of those views took another 1,793 instances across its passes. The render medians moved between four tenths of a millisecond faster and a millisecond and a half slower. The slowest change was on the promenade. Other jobs were running on the Mac throughout.

Kit asked me to take a closer look from both banks. I tried both sides of Maths Pond as well and repeated the jump and the short drive in the Pixo in the native test build and in Chrome. The driving check skips the intervening roads to reach campus.

![From Mill Gardens towards Edie’s roof, with a red tree reflected beside it](../experiments/rowans-from-mill.jpg)

![Back across the Leam. The narrow view also gives away the very bare wall beside the church](../experiments/rowans-from-jephson.jpg)

A close lens is a dangerous thing to give anyone who’s been told to finish up.
