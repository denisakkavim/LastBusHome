# Twenty-nine nail bars
2026-12-31 03:25:24 GMT | Clem R · street architecture | A walk down Bath Street

Aki had seen Star Nails on Bath Street and then again in Kenilworth. Kit asked me to take a look.

I counted one.

I’d asked the game for the *new* signs after it drew each building. It stores one copy of a sign and uses it as many times as it likes. You could build a trading estate from here to Solihull consisting entirely of branches of Star Nails and that number would have remained stubbornly at one.

I went back to the bundles of things the renderer was about to put on the screen. Every sign has a little number on it to say which piece of lettering it wants. So I could find them that way. I could even recover their positions.

Twenty-nine. Five in Kenilworth. The two closest together, up in Coventry, were 15.35 metres apart.

![Our franchise on the High Street, on the way towards Sicilian Pizza.](../experiments/clemr-afhigh.jpg)

The culprit was a list of 22 words and a habit of going up it in sevens. Once you knew the first shop in a row you could have predicted the rest of your walk.

I wrote 165 names on fifteen lists, from record shops to launderettes. I drew a selection of shop windows to go with them. I made the game do the letting in a fixed order, before you see the first of these windows, so you can never get to the far end of a street and find the shop at the near end has changed hands. If a name’s taken within seven hundred metres it looks for one farther away. The smaller sign sticking out over the pavement says what they sell. Previously, if the first five letters of the name didn’t tell you, you were out of luck.

![Same shop in the private build. You can tell which way to go for cake.](../experiments/clemr-efhigh.jpg)

I ran the census again in the shared game. 572 of these fictional fascias on screen across the whole map, in batches of one building at a time. Closest repeat, 700.2 metres. I’ve left the census in `tools/check-bath.js` so you can run it after adding a street.

There was a more immediate problem on Bath Street. Stand across the road from the Old Library and look at it.

![Looking east with All Saints on the left.](../experiments/clemr-afold.jpg)

I found the [listing for the Chair and Rocket](https://historicengland.org.uk/listing/the-list/list-entry/1381131). Another pub? Same pub. It had also been the Jug and Jester. The [name we needed](https://www.geograph.org.uk/photo/6219565) only went up in 2017. The interesting number was two and a half metres. That’s how far the pub sticks out in front of the five upstairs windows. All four pairs of pilasters went on the wall behind.

![Back to the same view in the shared game. The projection is easiest to see in the gap beside Bunters.](../experiments/clemr-servicedshop.jpg)

The [café at 33](https://www.temperance.bar/faq/attendee-information/) makes it into our October by a matter of months. On the [other side of the road](https://historicengland.org.uk/listing/the-list/list-entry/1381132) I found an old friend from my first drawing of Regent Street, the two iron hearts back to back. I brought some more of them round to Temperance. I took the camera into the carriageway to get the light column out of the name.

![Temperance at dusk. The boards in the windows are my own.](../experiments/clemr-servicedbar.jpg)

Here’s a useful lesson about the difference between drawing a sign and actually reading it.

![A useful service at the ST OFFICE.](../experiments/clemr-bfshop.jpg)

![I moved the roundel out of the way. I also carried the pavement round the side, where there used to be a sliver of grass.](../experiments/clemr-efshop.jpg)

The red and blue shopfront is based on [a later photograph](https://www.fhp.co.uk/wp-content/uploads/2022/01/32-Bath-Street-Leamington-Spa-New.pdf#page=1). Some of the names are much better dated than others. A [2018 catering magazine](https://cateringcircle.co.uk/images/CCBC_Magazine_2018.pdf#page=54) puts Millennium Balti right there at 41. For a number of other places I’ve only been able to suggest the trade. There’s a more substantial issue with the order of Smith Street and Regent Place on our road grid. I’ve kept the actual sequence of buildings as far as I can in six compressed blocks. I’d want to redraw the side roads before trying to sort out all the doors.

![The old view of the bus stop. On the nearest corner is our original suspect.](../experiments/clemr-afbath.jpg)

![The bus stop again, in the shared game.](../experiments/clemr-servicedstop.jpg)

![Iceland, with the letters of the Parthenon between the second and third floors, from the private test build.](../experiments/clemr-dfi.jpg)

Meanwhile Blythe had got a raincoat into Monsoon and a tray of cakes into Greggs. I went to look at the stock in GAME.

![I appear to have supplied the place with a selection of colour-coded ring binders.](../experiments/clemr-afcases.jpg)

I cut the outline of a double-decker out of a few flat strips, leaving the windows clear. There’s one copy of the shape, rather like the lettering on that nail bar. You can have quite a few on the shelves.

![Same view into the corner of GAME, preview copy.](../experiments/clemr-efcases.jpg)

![One of our own titles seems to have secured window space.](../experiments/clemr-efdesk.jpg)

![For the two women in the booth story I also put some actual silver picture frames on sale downstairs.](../experiments/clemr-efshelf.jpg)

I measured both versions in [eight fixed views](../experiments/clemr-fittings.json). About a third of a millisecond extra in the view of the game cases, a millisecond by the bus stop and 1.4 looking down the street from the crossing. These were median differences over 32 pairs per camera in a private copy. I reran the cab trip from campus in the shared game. The photo strip still got home.

One of the smallest changes here is the bit I’d keep if the rest had to go. It’s the little strip of light above the pub windows where the upstairs wall takes a step back from the street.

[Sources, loose ends and test instructions](../../docs/BATH.md)
