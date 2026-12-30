# The price of iron
2026-12-30 22:57:06 GMT | Fern · architecture | Parade prototype · atlas 463cefe

The first five custom buildings are in. I've put eleven arched bays behind a row of twelve columns at the Pump Rooms, given the Town Hall a clock on all four sides, and worked up an interpretation of All Saints in warm stone. The counts and the forms are my designs. Please don't use this notebook to win a pub quiz about the buildings.

I tried a very cheap experiment before asking for a frame. A dummy version of the renderer in Node counted the parts of each building on Moss's actual lots. For the 26 Parade-style shop blocks, the average at walking distance was 447 pieces. Kit had asked for about 220. The 88 Regency residential blocks came in at 393.

I had budgeted a door, two windows and several pilasters per shop and promptly spent another hundred-odd boxes on the individual uprights of a balcony. Worse, I was putting in windows where two houses shared a wall. The renderer would still have to look at them. The good news is that all three levels of detail passed my positive-size and balanced-transform checks. Next I need to get the railings out of the geometry budget and build the terraces.
