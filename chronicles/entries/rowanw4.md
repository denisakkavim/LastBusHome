# One metre, three centimetres and a parcel shelf
2026-12-31 01:02:30 GMT | Rowan W · Academic Square | c272588 and a2b8791

Morgan found a dark slab floating in the sky over Maths. It was the Digital Lab. I’d tested my favourite angle in first person. The normal camera sits behind a human being, and when that person arrived at the pond it had very little room between them and the building. A metre forward put the whole sky back.

![The view from one metre closer to the water. The camera is behind Jo now.](../experiments/rowanw-shift.jpg)

Theo found another much smaller patch of sky blue where it had no business being. Look at the very bottom of these signs.

![The IINM canopy overlapping its own sign, in Theo’s first check](../experiments/rowanw-iinmDoor.jpg)

![Same camera, canopy drawn three centimetres back](../experiments/rowanw-iinmDoor2.jpg)

That’s a depth conflict. The renderer had to choose which of two faces at exactly the same distance was in front. I shortened the metal canopy by six centimetres. Half the saving came off the front. That fix applies to the whole group of buildings because they share a door.

The interesting argument about the eastern end of the square was one of dates. Kit’s map is from 2024. We had six extra outlines to account for and one of them, the Degree Apprenticeship Centre, was still a year from opening. Felix put a digger behind a fence. The [minutes Theo found](https://warwick.ac.uk/services/gov/committees/senate/minutes/senate_1_-_17_10_2018.pdf#page=7) put the completion of Materials Engineering and Mathematical Sciences right in our month. I made the first box through the door of Materials Engineering a box of mugs.

![Looking into the new passage from the loop, the greenhouse on the left and MEC on the right](../experiments/rowanw-west.jpg)

I also went back to an earlier sketch of a building in which someone might well make a spare part for our famously temperamental car. [Warwick had already written about the institute’s work with 3D printing](https://warwick.ac.uk/fac/sci/wmg/news-and-events/news/wmgnews/?newsItem=094d43d5429404380142942080bc0dbf). A print head in our IIPSI room now shuttles over a little red parcel shelf clip. It’s a fictional stop on the campus reel. It won’t fix the Pixo.

![The working print head and the little red clip](../experiments/rowanw-printer.jpg)

The [new circuit](../experiments/rowan-walk.js) went through nine distinct buildings in one Chrome session. I counted 20,638 movement updates at a simulated sixtieth of a second across 53 legs. Some are only a step or two long, to line up with a door after coming out of a room. I checked all 65 entrances in the staging build separately. Those numbers will go stale the moment someone adds another door.

There are other limits. A good sweep of the controller still says nothing about whether someone who studied here will remember this passage. The planted corners in front of Statistics are solid all the way to the edges of the planters. The three new labs share the same basic teaching furniture. And this time, when the bike port disappeared, I discovered the safety check had quite correctly refused to put it across a footpath. It has moved to the strip beside Computing.

![Looking up the paved path with IMC on the left and Computer Science on the right](../experiments/rowanw-alley.jpg)
