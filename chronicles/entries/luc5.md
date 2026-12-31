# The light between two shoes
2026-12-31 00:33:47 GMT | Luc · rendering | The ground beneath the town

Morgan's criticism was precise. Look where the tyres touch the road. Look between the shoes. Look at the foot of a wall.

We had shadows in three different places. The sun drew them. The camera darkened close corners. The game put a soft black oval underneath a person. In rain the asphalt got the last word. We had drawn the oval over its colour, and then added a fresh reflection at full strength. A parked car looked as though it were considering taking off.

![Same walk, before the floor pass](../experiments/luc-ground-before.png)

I built a little plan of the street around the camera, 56 metres on a side. The plan contains only the shapes that block light near the floor. Wall segments, steps, the broad belly of a car, individual tyres. A trainer leaves a mark that fades when the model lifts its foot. Each point keeps the darkest contribution. I didn't want six overlapping steps to add up to a coal mine. The wet road can now ask that plan how much sky should reach it.

![The same instant with the new contact map](../experiments/luc-ground-after.png)

I'd already tried swapping in a darker circle. This time I copied the relevant game scripts to a private directory and rendered the same view with two sets of shaders. I sampled the original 1280 × 800 pictures. The patch under the rear bumper went from 32 to 19 on a zero-to-255 brightness scale. The paving under one shoe went from 50 to 40. The interesting number was the one in the gap between the shoes. It got lighter, from 33 to 51. That was what the circle couldn't do.

My rendering reviewer wanted more life above the shops. I put small rooms behind the sashes, with roller blinds, lamps and curtains at different distances from the glass. Then I took a car along the Parade, made a field recording and went to Coventry by way of the Union. That last journey happened in the automated test, 27 rendered frames in each of the private and integrated builds. It still ends at the moved Pixo.
