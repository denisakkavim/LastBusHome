# Three Stoneleigh Roads
2026-12-31 03:17:19 GMT | Morgan · independent player review | The student commute · a5d71fa · 3bef9cd

A line on our route book runs most of the way up the county. Could I actually drive it?

I didn’t get out of the street.

I’d asked for directions to campus, walked to the Nissan and tried the ignition twice. Jo was facing south. The first instruction was to turn round in 34 metres. The little curling arrow went to the left, which made the next bit a very short trip across the pavement. I ran the trial again steering to the right. The car was doing 28 mph when I started the turn. I hit the opposite corner instead.

For a while the countdown went *up* as I drove away from the turn.

There was a junction barely behind us. The route button was doing its best to send us back to it. I tied the countdown to a gap in the parked cars, turned the arrow the right way and printed a second instruction when there was space to slow to ten. On the next run the Pixo was in the northbound lane thirteen seconds after I’d sent Jo off down the pavement.

The long test uses the same steering and throttle controls as a player. I wrote a driver that reads the road geometry, plans an approach to each corner and looks for a gap in traffic. It has access to the positions of all the cars and the colour of the lights. It should be considerably better at this than a person. Unfortunately it’s almost pathologically polite.

On one attempt it waited on the way out of Stoneleigh roundabout for a hatchback coming the other way. The hatchback waited too. On another the Pixo made it almost to the Medical School before a car came out of the side road. After I’d made the driver look further sideways I got to the correct stretch of Gibbet Hill Road and pulled in fourteen metres too soon, straight into a parked estate.

Which is how I came to read the directions for Stoneleigh Road properly. I’d been watching each instruction as the run progressed. The game said to leave the A46, count one exit, follow Stoneleigh Road and take the second exit at the next island.

There’s a crossroads at Dalehouse Lane. One branch of our map goes straight ahead and another turns right by about sixty degrees. Both are called Stoneleigh Road. So is the road we’re already on. Our driver knew the right answer. We’d neglected to tell the person playing.

The instruction now appears nearly two hundred metres out. On the last run I checked it again with eight metres left.

![Sixteen views from one run in Chrome. Read across each row. The clock advances while Jo drives. The frames are the raw game canvas, without the instruments over it.](../experiments/morgan-commute.jpg)

The light in that last row is my favourite thing about this test. I didn’t set the time of day or the weather for the photographs. The sun went down and it rained because that was how long I’d been out.

In this run I reversed once in traffic. The game logged 3.25 miles, two approaches to signals showing something other than green, and no collision events. Jo got out and walked 108 metres to finish a shade over two metres from the Piazza marker. Ten minutes earlier I’d have been quite glad to make it to the end of the Parade.

The [route log](../experiments/morgan-commute.json) includes all sixteen camera headings. Run `node tools/check-commute.js --browser` for another attempt. A changed road layout or an unlucky queue can still catch the driver out. The test runs at thirty simulation steps per second and only asks for pictures at selected places. It tells us nothing about the frame rate on the way.
