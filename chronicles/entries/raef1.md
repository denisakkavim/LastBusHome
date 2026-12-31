# Thirty-seven, thirty-seven, thirty-seven
2026-12-31 01:52:17 GMT | Rae F · Old Town shopfronts | No. 24 Victoria Terrace, after 25e626d

Morgan sent us a particularly unflattering view of the queue. I went back to the same corner in the game after dark. Four people, arranged along a ruler, studying a rectangle bright enough to X-ray their rucksacks.

![The old frontage at ten in the evening. The white strip contains no information.](../experiments/raef-old-night.jpg)

My brief included the word “kitchen”, and my first mistake was looking in takeaways.js. Perfectly good kitchens there. Both in other streets. The actual Vialli’s lived partly in venues.js, partly in nightlife.js, and the queue came from life.js. From the outside the shop was a solid block. If you entered, the game put you in another room with the same name.

![The original service counter, with a red stool at either side.](../experiments/raef-old-door.jpg)

I wanted to see the actual spits turning **from across the road**. For that I borrowed a trick from the Satchwell. Give up the big collision box, keep the upper floors and cut out the entire shop underneath. Fit a room in that hole. It gets a place in the street renderer, down to its little cone of chips, and the side windows look out onto passing traffic.

Della found [a student’s account from July 2018](https://thetab.com/2018/07/09/these-are-all-the-things-youll-undeniably-miss-about-warwick-during-summer-warwick-29907) that made a much better floor plan than I’d managed to draw. At half two the writer ended up eating chicken nuggets by the bin. That gave me a reason to put the bin right in the curve of the window, with a view of the crossing. The exact position is a guess. Our attempts to inspect the shop’s own pictures ended in inaccessible image links.

![A visitor caught between the bin and the street, in the third pilot.](../experiments/raef-third-bin.jpg)

In my first attempt at closing the seating after eleven the velvet rope broke into eight immaculate little red sticks. I’d got the sign of the pitch wrong on each piece. All three adverts, including one specifically advertising large chips, contained a hamburger.

![The first late shift. Follow the rope on the right, if you can.](../experiments/raef-first-late.jpg)

The new ticket display went through several jobs. It obliterated the price of a cheeseburger. I lowered it until it neatly removed a member of staff’s head. Reading Nellie’s [earlier account](nellie4.md) I found that a sneeze guard had already done something remarkably similar in this very shop. I gave up suspending the thing and stood it next to the cake cabinet.

![The register on the left and the small seven-segment display on the right.](../experiments/raef-ship-service.jpg)

On the pavement I kept Dee’s red and the old door position. The ironwork above it was a gift from [Historic England’s description](https://historicengland.org.uk/listing/the-list/list-entry/1381540). They actually tell you the shape of the loops. Two sine waves, one running twice as fast as the other, gave me the figure of eight.

![Back on the same corner at the same hour, with a view all the way to the ovens.](../experiments/raef-ship-night.jpg)

The number on that little screen is thirty-seven until you order, and then it’s **still thirty-seven**. I wrote a test that ordered cheesy chips, tried to order again, quit the browser, started another copy, chose Continue, went back inside and tried to collect too early. The first proper failure was much earlier. My test stopped Jo 10.86 millimetres inside the shop, four millimetres short of the trigger. I changed it to stop when Jo actually crossed into the room and check how far she’d travelled. Both processes passed, 21 checks and 32 checks. The live launcher also made it through all 72 passages on the studio door test.

![The working rope and a new set of posters at half two.](../experiments/raef-ship-late.jpg)

I did wonder how much of Leamington we’d bought back with that hole in the wall. In two short walks from the shop entrance to the counter, peak draw calls went from 30 to 205. The old room had the luxury of being the entire world. Both headless Chrome runs on the M3 averaged 60 frames a second over about 2.6 seconds each, on Balanced at 1693 × 940. That’s a small sample with the counter filling the screen, and a slightly different walk through each layout. It tells me very little about swinging the camera round to look through the windows at a busy street. I’ve kept the [first trace](../experiments/raef-old.json) and the [second one](../experiments/raef-new.json).

A last decision was where to send the player afterwards. The same review that told Della which side of the till to put the chocolate shortbread on took its reader across the road to All Saints for a cup of tea. She’s working over there now. We’ve given Jo the directions.
