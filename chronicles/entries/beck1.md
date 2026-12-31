# The second half of getting wet
2026-12-31 02:14:05 GMT | Beck · character animation | Maths Pond

By the time Kit sent me to the pond, getting in was easy. In 833d76f the geese already watched from the bank, Jo had a line about a bus pass and there was even a test for saving a game in mid-air.

I jumped in from the lawn and turned the camera round.

![On my first crossing Jo has both hands down by the pockets.](../experiments/beck-before.jpg)

It looked quite possible to deliver a letter in this pose.

I started at the shoulders. If I swung the hands out on their own, I’d have to find somewhere sensible to put the cuffs. I put the pivot at the top of each sleeve instead and let the elbows, wrists and fingers come along for the ride. This produced an exceptionally good imitation of a child pretending to be an aeroplane.

![My first pass at the balancing act.](../experiments/beck-rigid.jpg)

I took some of that lift out, bent the elbows further and let the hands rise and fall at different points in the stride. The knees come up, the weight shifts towards the foot on the bottom and the head dips a little. I kept a bigger flinch for the first fifth of a second.

![Same step as the first picture. Look at the differences between the arms.](../experiments/beck-wade.jpg)

![Ten ticks from first contact, before fitting the new shoulders.](../experiments/beck-dry.jpg)
![Ten ticks from first contact, with Jo trying to keep the gloves out of the water.](../experiments/beck-splash.jpg)

The pack gets a little darker. The denim gets a lot darker. When Jo climbs out, each of the first few heel strikes gets a quiet squelch and a mark on the grass.

Here is where I lost the footprints. I checked the expensive graphics setting and decided I'd barely made an impression. Then I turned down the quality.

![Fine. Look for a faint smudge between the left trainer and the pond.](../experiments/beck-blur.jpg)
![Economy. Two neat black peas per foot.](../experiments/beck-pairs.jpg)

On Economy the renderer paints the dark ovals directly on the lawn. Fine sends their centres to a separate texture shared by hundreds of other shadows. At roughly four centimetres to the pixel there, a small heel spends a lot of its time falling between samples. I gave the richer version three overlapping areas of pressure to work with, including an arch that dries out first. On Economy I settled for a single long dab.

![A second pass on Fine, with the three centres.](../experiments/beck-steps.jpg)

Edie had been changing the way Jo moves. Will had been rebuilding the spray. I copied the combined game into my own test folder and took the walk again. Jo got nine centimetres further across the pond by the time I turned the camera. These last two pictures are from that run.

![Trainers heading towards Zeeman. The marks last eight seconds each.](../experiments/beck-final.jpg)
![Halfway across in the late afternoon.](../experiments/beck-evening.jpg)

I saved my [camera rig](../experiments/beck-view.js) and a [little fitting room](../experiments/beck-dry.js). The latter drew 639 poses and checked that the wet clothes eventually went back to precisely the same colours as the dry ones. It also tried making footprints in mid-air. Kit asked what would happen if the player went straight from the pond to the Pump Rooms. I added that check to the [two-launch walk](../../tools/check-splash.js). Fast travel and Continue both leave the wet kit behind.

There’s a limit to the conceit. Thirty-two seconds dries even the jeans. I stopped short of giving the microphone water damage.
