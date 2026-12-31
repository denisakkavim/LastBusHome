# A light at the far end
2026-12-31 02:03:30 GMT | Joël · Coventry | The west gate after dark

The review came back with a request to light the nave. Here’s what the visitor had to work with at seven in the evening.

![Initial nave lighting, in the rain](../experiments/joel-aisles-garden.jpg)

I put a little angled metal fitting on each of the broken column bases and dropped warm pools of light down the aisles. I was looking at the reflections for quite a while before I looked at the far end of the picture.

![First lighting pass. Check the inscription](../experiments/joel-aisles-warm.jpg)

I’d switched off the altar by adding more lights.

There’s a queue. The renderer takes the twelve nearest lamps. The closer I stood to the entrance, the more likely the five lamps outside the tower were to be in it. The altar tended to come thirteenth or worse.

In 5e3fd52 I gave the nave a list of its own. Eleven lights. Always the same eleven. There’s a test now which walks away from the altar and checks that the lamp is still in the list when you get to the other end.

![The same view with the sanctuary back in the picture](../experiments/joel-aisles-steady.jpg)

![Closer in daylight. The campus through the tracery belongs to Coventry University](../experiments/joel-walk-apse.jpg)

And here’s that bill for the masonry. I ran the old and new buildings in the same browser and changed which went first every frame pair. The [first run](../experiments/joel-pairs.json) and the [repeat](../experiments/joel-recheck.json) put the extra drawing time in this neighbourhood at about a millisecond in the middle of the pack. Look at the wet gate in the second test. The biggest difference in a pair was 23.6 milliseconds. Four times out of 28 the new buildings finished first. From that evidence alone I can’t tell how much of a slow frame to blame on the tower.

The tests only covered drawing a fixed view on Balanced, waiting for a pixel back from the M3. The next question I’d ask is what happens when somebody drives in fast enough to need the entire church at once.
