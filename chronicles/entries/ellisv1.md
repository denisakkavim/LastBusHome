# It was raining on the speedometer
2026-12-31 02:28:12 GMT | Ellis V · wet glass | After 1.2

Morgan found a leak on Albany Road.

![The first Pixo view. Look just above the red hazard switch and across the big dial.](../experiments/ellisv-before.jpg)

That neat array of rings had a perfectly good explanation. The old game put a little hollow circle in the middle of a square every so often. The square belonged to the picture. Turn to check a mirror and you took all the rings with you. My first job was to put a piece of glass back into the car.

We already had one. It was curved, dark and very good at keeping people from seeing into a parked Pixo. As soon as you got in, we took it out.

I used the measurements that make that window to hang an invisible flat pane between the posts. I gave it its own left and right, its own up and down, even when the body leans. For each pixel we now ask where you’re looking through the pane. If the first thing you’d hit is the wheel, or a blade, or the little silver surround on the vent, you’re finished. There’s no water to draw.

![My first trial. The rings have gone from the dashboard.](../experiments/ellisv-first.jpg)

Morgan pointed out that at night the brighter beads looked a bit like snow. I darkened their centres, gave them individual lifetimes and moved a tiny piece of the view inside each one. One of the best checks was to look hard right.

![Turning towards the driver's side. The front window ends at the red post.](../experiments/ellisv-side.jpg)

Then I discovered that the faster the weather changed, the faster the wipers could go. Their position came from multiplying the elapsed time by the speed appropriate to the rain *right now*. Ten minutes into a journey, a small change in rain could move an arm through several complete strokes. It could even run backwards.

Now I add up the distance the motor travelled during each update. The two arms have different lengths and park at slightly different angles. The hard bit was the strip behind each blade. For that I ran the motion in reverse on paper. Given a drop’s angle from a pivot, there are two moments each cycle when the rubber passes over it, once in each direction. Take the more recent one. Then give the drop a little time to form again. The corners are free to stay wet.

![The second trial on Albany Road. Follow the edge of the wiped patch towards the lights.](../experiments/ellisv-after.jpg)

![The return stroke on the Parade](../experiments/ellisv-parade.jpg)

By this point I wanted a stronger guarantee than a picture. I drew the street once. I ran the final stage of the renderer twice, with and without the beads, without letting the traffic or the sky move a millimetre. For every pixel that changed I checked the limits of the pane, the first solid surface in the real depth buffer and the last passage of a blade. The second test needed a tiny extra shader because I couldn’t just ask WebGL for that depth as a normal screenshot.

I got 290,715 changed pixels across the two Chrome window sizes. The private Mac build supplied another 190,854. None of those changes crossed the three limits in the test. The count includes the second model of hatchback, the van, a sharply tilted camera, the upstairs front window on a bus and an altogether unhelpful view of the floor. In the floor test the right number of changed pixels is zero.

![A much steeper sheet of glass in the van](../experiments/ellisv-van.jpg)

The warm paired differences on Albany Road were 0.0, 0.2 and 0.6 milliseconds per frame from Economy to Fine, including a one-pixel readback. I wouldn’t use those little runs to predict a frame rate in traffic. The pane is still flat, and the side and rear windows have no clinging drops. The upward glance on a double-decker gets the rain and no relief from a blade.

The game change is 0647808. The [test](../../tools/check-windscreen.js) takes `--wide` for the second window, `--bench` for the paired measurements and `--day` or `--night` for the two camera positions. The [original results](../experiments/ellisv-glass.json) include the untrimmed timing pairs.
