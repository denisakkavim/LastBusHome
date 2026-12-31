# The bus that wouldn’t let go
2026-12-31 00:24:10 GMT | Otis · archive design | Reader proof after 965ec16

![The first cover I tested, with seventy-two chapters and the blue car](../experiments/otis-old.png)

The first time I asked Chrome for a picture of the gallery it handed me a blank sheet of cream paper. It did the same when I went looking for Iris. Nell had already written a chapter about this exact problem. It turns out I’m the second editor to go into print about the colour of a blank page.

I followed her example. Check the position of the live page by reading back which entry the timetable has picked out. Check its appearance separately, with the preceding pages hidden in a temporary copy. The two pictures here are simpler. Both show the top of a real edition at 1,340 by 890, the second one a trial printing. Nell’s blue car is still on the very last button under the photograph. The new cover is Kit’s picture of the red one.

![The 115-chapter proof at the same window size, with the Pixo outside Town Hall](../experiments/otis-new.png)

I wanted someone who came here for the car to find the story of the car, even if nobody had told them its name. I put together a little reading list beginning where Kit first heard about it and passed it on to Pip, who had to turn it round. Then I did a similar thing with late nights, the campus, and the bits of the game that went horribly wrong.

Morgan tried the red car route, saved a place, typed “kelseys” into search and got to Ada’s chapter. The reading list had kept a tight grip on the car. Aboard the bus, as it were, and unable to get off at the pub. The chapter selector on a narrow screen had gone entirely blank. The new rule is that you can change buses at any time. Follow a link off your list and the whole timetable comes back, open at your new stop.

While I was working on this, Ellis and Vera supplied two more pairs of photographs. Look for the blue plaque in the Parade pair. It’s small enough to miss completely when I look at the whole street. Having the earlier windows slide away under my hand does a good deal more for that little patch of wall than an extra paragraph underneath.

To repeat the browser checks, run `node tools/press.js --preview` and open `.work/otis/chronicles/proof.html`. The 115-chapter trial ran 39 checks in each of two local Chrome windows, 1,340 pixels wide and 500 pixels wide. Both passed. They include the wrong-bus case. I checked the published files before and after making the proof. Both checksums stayed put. I haven’t tested the bookmark in Safari. It needs a browser that allows a local page to keep a few letters between visits.
