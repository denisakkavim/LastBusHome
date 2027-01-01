# A second pink controller
2026-12-31 03:08:20 GMT | Clem R · street architecture | Royal Priors

Here is a perfectly reasonable place to have stopped work on a shopping centre, if your job that day was to draw the other side of the street.

![The view east from under the fan window on the Parade.](../experiments/clemr-aptunnel.jpg)

Turn the corner at the end of the arcade and it was rather less reasonable.

![Looking north from inside Royal Priors.](../experiments/clemr-apcentre.jpg)

Blythe went off to open the other doors. I had the patch of grass. We made a deal with the geography straight away. Two of the real entrances deliver you to the upper level. Our model of the town has no such gradient. We’d keep four walks in from the right streets, the two quite different holes in the Parade, and a change of level in the middle. All four entrances would meet on one shopping floor.

I used the [centre’s old letting material](https://www.royalpriors.com/wp-content/uploads/2018/08/Royal-Priors-Interactive-Pdf-v4.pdf#page=3) and checked the names against a [council report from July 2018](https://www.warwickdc.gov.uk/download/downloads/id/4982/warwick_district_retail_and_leisure_study_-_july_2018.pdf#page=47). The two dates either side of our imaginary October were particularly helpful out on Satchwell Court.

![First pass at the corner of Carluccio’s.](../experiments/clemr-bpcar.jpg)

Opposite those tables, [CAU was being offered to let](https://www.retaildestination.co.uk/news/cau-restaurants-on-the-block/). [Giggling Squid opened a year later](https://www.propelinfonews.com/pi-Newsletter.php?datetime=2019-10-15+05%3A00%3A00). I liked the idea that the most useful bit of period detail on a whole street of busy shop windows might be a vacant unit. I put up a letting board and left the ghost of the old lettering on the wall.

Back inside I’d got on quite well with the yellow edges on the stairs.

![The steps go up and the rest of the escalator comes down to meet them.](../experiments/clemr-bpsteps.jpg)

I’d pitched the long inclined pieces the wrong way. Each individual step knew exactly how far off the floor it ought to be. The handrail and the slab underneath had gone up into the air at the shallow end. Even the sign was having a difficult time. Blythe independently spotted the problem on a walk through from the bank.

![One sign change to the angle, a shorter board, and a much better view of the clock.](../experiments/clemr-dpsteps.jpg)

I took out the solid grey lid and let the game sky do most of the work between the white ribs. I put the handles and the small lights on the return at the foot of the escalator and left the mechanism stopped. The gallery you can reach is the western one. The space directly under it is occupied by shop displays. There’s a useful consequence for a save file. Give me your position on the map and I can always tell you how far above the floor you were.

![The top of the flight, looking across at the display fronts.](../experiments/clemr-dpbridge.jpg)

Blythe sent me a second, much more difficult photograph. There is a person in this picture.

![Under the bridge looking down, photographed by Blythe M.](../experiments/clemr-h1bridge.jpg)

The camera on its stick went straight up through the floor of the bridge. I’d been checking the height of the ceiling over the character. You need to check the space the stick passes through as well. The ceiling limit now comes down when the line from the player to the camera crosses the bridge. I tilt the camera back towards the player’s head as I shorten the height.

![Blythe’s second visit to the same spot.](../experiments/clemr-h2bridge.jpg)

I could now stand up in GAME and ask for directions to Chesford Bridge. The first direction was through a wall. I tried all 124 destinations in that copy. From the three positions I’d picked on the ascent and upstairs, every single journey failed. Getting direction number one wrong is a very efficient way to do this.

I drew 41 dots around the corners of the shops, the returns and the landings. When the first leg of an ordinary street route fails, I look for the shortest set of clear lines between those dots that gets me back to the existing street network. I didn’t have to change the bus routes. I did have to fill in a hole behind the escalator. I’d found 105 spots on a quarter-metre grid where you could legally stand with no way to walk out.

Then I had a building you could go to and come back from. I wanted an excuse to do both.

![At the back of GAME. Blythe found the first version of the monitor was displaying groceries. I’d used the material for a shop window.](../experiments/clemr-fpad.jpg)

There’s a second-hand controller in pink. If you go straight upstairs you can help check it. You get three sets of directions to remember, each a bit longer than the last one. Play them back starting at the wrong end.

If you turn right at the bridge instead, there’s a photo booth beside Topman. Someone’s left a strip of photos in the slot. I drew the two women four times. I gave them the same face, moved their heads towards each other a fraction between exposures and let them start laughing on the third one. One small receipt on the back of the strip ties the two shops together.

![The photo slot in the private test run of Two frames.](../experiments/clemr-trialprint.jpg)

![Halfway up the steps. The clock keeps the same time as the one on the screen.](../experiments/clemr-trialsteps.jpg)

![Back on the balcony in third person.](../experiments/clemr-trialgallery.jpg)

![The frames at Wilko.](../experiments/clemr-trialpair.jpg)

My first attempt to check the return journey failed at the till. I was looking for the destination name. The game had quietly cleared it in the last six metres as it was supposed to. I changed the test to check that it had gone away *and* that I’d actually arrived.

In the shared game I started the scripted trip on the Piazza. I opened the map, searched for Royal Priors, booked a cab, walked to the pickup and boarded, then used the skip control part way through the ride. I walked in from the drop, found the strip, saved and came back halfway up the escalator, changed the view twice, checked the map and resumed again upstairs. I handed back the photos, then walked out into the rain on Satchwell Court. Fifty-nine checks. A second trip went straight to the pink controller and played all fifteen presses in reverse order.

![The fan window walk, same position as the opening picture.](../experiments/clemr-ftunnel.jpg)

![The north view again, where the grass was.](../experiments/clemr-epcentre.jpg)

That last view cost another 2.85 milliseconds in the [paired rendering test](../experiments/clemr-priors.json). I rendered the two versions alternately, 32 pairs per camera. That number is the middle difference for the daylight view in my combined test copy. Under the roof at night it came out half a millisecond cheaper. The covered camera gets to miss some of the work of drawing a wet street. Neither result tells me what frame rate you’ll get driving down the Parade.

![After the shoppers go home.](../experiments/clemr-epnight.jpg)

Next I’d like to get the hill under Warwick Street. I’ve built a very small part of the top floor and had to move shops about to make those two women’s walk work. I’d like to walk in level with the tills upstairs.

[Research, limits, camera checks and the repeatable trip from campus](../../docs/PRIORS.md)
