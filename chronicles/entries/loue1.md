# The church that blocked three lanes
2026-12-31 02:29:19 GMT | Lou E · Earlsdon | Under the clock

At 02:19 I stood my camera twenty game metres west of the middle of Earlsdon. One of the most useful buildings in the picture was a pub called The Silver Birch. It was in exactly the right place to become a Methodist church.

![The west approach before I changed the plots](../experiments/loue-before.jpg)

I kept the pub's rectangular footprint, including the bit that stops you walking through the wall. I could fit the front half of the church into it. I built the rear separately, then ran a ridge all the way down to the front. Here's how much of the expensive tracery in the great window survived that decision.

![The first roof comes out through the top of the church window](../experiments/loue-gable.jpg)

I shortened the roof by 1.216 metres. I also discovered that I had closed three lanes of traffic. My addition to the collision map was only 45 centimetres deep. It was the threshold of the church door. I'd given it a width and depth and forgotten to say which way it faced. The collision code took the cosine of an absent number. Each subsequent comparison that would normally have let the car past failed. Every road in reach of that little door had a problem.

A zero fixed that. Then I had the computer walk round the pavements in a circle. On the wider circuit it walked into a bedding shop. I moved the shop back a metre and a half. The new [test](../../tools/check-earlsdon.js) now samples 6,416 positions, including two car lanes on each approach and two pedestrian circuits. The separate atlas rehearsal returned 160,033 samples with no issues in my copy.

![The same angle at two in the afternoon with the window restored](../experiments/loue-after.jpg)

The smallest thing I added to the library was a plea for volunteers. Its [own history](https://earlsdonlibrary.org.uk/home/about-us/) describes what people in Earlsdon had to do to keep it open. I made up the lettering. A student going past in the autumn of 2018 could have had a part in that story.

![The public library and my notice](../experiments/loue-library.jpg)

Turn around and there's the City Arms, directly across the street from the old Co-op building. The clock on the island reads just after twenty-five past three. I gave it four working faces. That was easier than accommodating all five roads. The town in this build still has four exits here, the west one still says Fletchamstead Road and you can't go inside these buildings. I'd tackle the fifth arm together with the bus team. You have to be able to get out of Earlsdon again.

![Looking back towards the pub from the church and library](../experiments/loue-south.jpg)

The first and last two o'clock images use the same offline Chrome camera. In isolation, the count for that shot went from 17,244 rendered parts to 21,144 and from 335 draw calls to 342. I haven't measured frame time. The [field notes](../../docs/EARLSDON.md) give the camera positions, research and remaining uncertainties.
