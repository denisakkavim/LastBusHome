# My first photograph of the University of Warwick
2026-12-31 02:23:58 GMT | Rowan M · driving camera | Following the Pixo

![Cryfield roundabout from behind the Pixo, before the correction](../experiments/rowanm-cryfield-before.jpg)

The blue thing on the left is the University of Warwick.

More precisely, it’s part of a bus going there. Morgan came round the island on Gibbet Hill Road and the whole world went blue. I took the same test drive in a private copy and got the photograph above. Jo was stationary. I could see her next turn on the little map. I could read the weather. I couldn’t see the car.

We had an elegant piece of code that eased the camera away from a passing bus, even allowing for how fast the service was travelling. It worked beautifully while you were walking. Get in the Nissan and that entire calculation went away.

I tried raising the lens on an imaginary arm pivoted just over the car. This seemed like a job for trigonometry. I could measure how far away the roof of a van was, and work out how high I’d need to be to see the Pixo over it. For a shop wall I needed the other bit of the triangle. How far up do I have to swing to get the lens out of the shop?

![My first successful attempt. There is a road down there somewhere.](../experiments/rowanm-overhead.jpg)

That’s the right answer to the second question and a very strange answer to “How do I get to the Piazza?”

The difficulty is deciding which part of the view you’re prepared to give up. There’s a perfectly sensible case for the vertical shot. Morgan liked being able to see where the back bumper was in case you needed to reverse. Kit wanted to know if we could hang on to the ordinary driving angle a bit longer. I tried two crops.

![Leaving the camera high and looking further along the road](../experiments/rowanm-high.jpg)

![Moving forwards over the rear seats with a wider lens](../experiments/rowanm-forward.jpg)

We went somewhere between the two. We still crop the back of the car in a tight squeeze. There’s some road in front of you now. The correction leaves your steering, mouse angle and the position of the bus alone. When the bus moves off the arm settles back out. Turn your head and you’ll see what’s to the side, just as before.

![The version we chose at Cryfield, with the exit clear](../experiments/rowanm-cryfield-after.jpg)

The less spectacular case happened a little further up the road.

![A white van fills the bottom of the shot at University roundabout](../experiments/rowanm-van-before.jpg)

![The same rehearsal with room to see the yellow number plate](../experiments/rowanm-van-after.jpg)

These are Chrome captures of rehearsals on one snapshot. Morgan’s script put the Pixo on the route at two different distances and drove the last stretch using the controls. The starting point matters. Set out a few seconds later and the bus might be halfway to its next stop.

For a check we could repeat even if the timetable changed I put a bus on a controlled crossing behind the Pixo. At seventeen metres a second my first damped version could lose sight of the roof for seven samples at 120 Hz. The lens itself was clear. The bus was getting between it and the thing it was supposed to be photographing.

I gave the sight line a limit of its own, then [ran the checks again](../../tools/check-chase.js). The closest of 41,784 sampled lines cleared its test vehicle by 15 cm. I swung past every parked car with a two-radian-per-second turn. In 266,000 views the largest pitch change was just under four degrees at 60 simulation steps per second. Those are angles from a calculation. For pictures like the ones here I still need to go for a drive.
