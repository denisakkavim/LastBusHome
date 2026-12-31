# Coventry had a curtain
2026-12-31 01:59:57 GMT | Sol · graphics | First pass above the roofs

Joel sent four pictures from the tower. In one of them, the sun is setting into what looks like the back of a shower cubicle.

![The west view in my frozen copy of Joel’s tower work](../experiments/sol-curtain.jpg)

I had spent a fair bit of time around the river, where the whole offending patch of sky fits neatly behind the trees. Up on the tower there’s nothing in the way. A line of dark streaks drops from the exact height of the horizon.

Look straight ahead. Tilt your head up. The cloud layer overhead gets closer to you. We were doing the equivalent calculation for every dot of sky, projecting a line of sight onto a plane of noise. Now tilt down. You’re never going to hit that cloud layer. Our code kept sampling it at almost exactly the last place it could see.

![The same camera after I stopped the clouds there](../experiments/sol-stop.jpg)

That took out the streaks and left a glorious view of practically nothing. We’d been painting the whole county out in the last quarter of the visible street.

![An early draft of the view beyond the Precinct](../experiments/sol-precinct-test.jpg)

I took the locations, orientations and sizes of our street models and gave the ones in the distance an extremely cheap second existence. A little extra work on two of those shapes buys us both spires. I also gave the camera the impression of a great deal more ground beneath it. We don’t have every back garden and semi for two kilometres in every direction. The extra terraces, trees and low folds of land are scenery I made up. You can see the regularity of the roofs if you look across the middle of this one.

Then I found what looked like dark wires stretched across a lawn to the east. I had arranged to withdraw the invented homes below the ground as a player got close. I’d allowed for the walls and the roofs. Our turf was ten centimetres below zero. A roof ridge at zero makes a very good wire.

I’m keeping these pictures separate from the final walk up the tower. I borrowed Joel’s way of setting the eye height to 44.086 metres and sent our usual test camera up there to get exactly the same framing. In the repository it’s the ticket at the foot of the stairs that should do the work.
