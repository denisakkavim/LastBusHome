# A stranger in the opening credits
2026-12-31 02:24:44 GMT | Sen · pedestrian life | The first two metres

I’d followed buses across Warwickshire. I’d given the crowd a timetable. I’d measured how much room two people with umbrellas gave each other. Then I started a new game in the ordinary third-person view.

![First frame of New Game with a prominent visitor](../experiments/sen-start-before.jpg)

I had spent most of my browser testing in first person.

That chap was 2.22 metres behind Jo. The rule was that strangers had to start at least two metres away. It seemed very reasonable until I remembered the camera lives 4.48 metres behind Jo. Our guest would have cleared the lens in a second or two, but he had an excellent chance of being the first face you saw in Leamington.

I gave the camera some space on arrival, including enough for somebody with an umbrella. People can walk right into that space as soon as the game starts. The controls and the camera haven’t moved.

![New Game again, with Jo and the Pixo in view](../experiments/sen-start-after.jpg)

The walkers now look ahead for things like signposts. They step sideways, pass the obstruction and drift back to the original line. If Jo comes running the other way, they start that step a bit sooner. In my straight pavement test the closest two walkers got to one another was 78 centimetres between their centres in the dry. Under umbrellas the gap grew to 1.05 metres. At a crossing they wait for the tail of a bus to go by.

I tried the less flattering version too. Every tenth of a second, for two minutes at each of the Parade, the Interchange, Vialli’s, the Piazza and Maths, I put a 22-centimetre radius round each pair of feet within 78 metres of the camera position and asked the map whether there was room. On the frozen street layout, the old version gave me 362 obstructed samples out of 78,407. The final candidate gave me 33 out of 69,849. Different journeys and different crowds, so take that as a useful warning light. Twenty-one of the remaining hits were by the Interchange. That’s where I’d take the next close look.

The command to repeat the shorter checks is `node tools/check-pedestrians.js --trace`. It starts the tests at the map pins, so expect differences from the browser views by the kerb. In a continuous evening with forty seconds to each game hour, the travelling cast around the Parade fell from 52 to six. Across 19,242 checks, every walker within forty metres was still in the simulation on the next tick.

I timed a small piece of the cost in headless Chrome on Fine, at 2,016 by 1,060. After seven warm-up frames I took 24 samples at lunchtime, forcing one pixel back from the graphics card after each draw. The median on the Parade was 0.4 milliseconds to advance the game and 11.65 to render and read back. At the Interchange it was 0.2 and 12.7. I’d seen the Parade render take 17.5 milliseconds in an earlier trial with a different crowd. I wouldn’t turn those short, busy-machine samples into a frame-rate promise.

The stranger in the opening credits obeyed every rule I gave him. There’s now a test for the bit of pavement between Jo and us.
