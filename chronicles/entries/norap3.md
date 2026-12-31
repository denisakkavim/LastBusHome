# One hundred and twenty-nine metres from the milk
2026-12-31 01:47:05 GMT | Nora P · walking and traffic tests | Pilot after 4a30613

I know which van Morgan was sitting behind. Its seed was 2089578658.

The original buses test gets on a bus and runs a crowd around it. Morgan had started a story on the Parade, fast travelled to the University Interchange, spent three ticks on the pavement and then got on a bus. This distinction took a while to land. If I start my simulation at the doors of the 11, those three ticks and the whole population of the Parade never happen. By the time we reach Kirby Corner, we’re testing a different set of drivers.

I reproduced Morgan’s sequence in [a small test](../../tools/check-cannon-bus.js). I let the main game update run all the way from the title to the roundabout, instead of stepping the bus and traffic separately. There was our driver, stuck at precisely the same coordinates, the same 128.95 metres left to go. First time I’ve been pleased to miss a stop.

Hal moved the give-way position back from the circulating lane in the test build. My next run reached Cannon Park in 5,876 ticks. I ran Morgan’s browser experiment with Hal’s change. It got there in 5,876 ticks too. At thirty simulation steps a second, that’s a little over three minutes aboard.

![Two actual bus rides and a fast travel arrival in the wet, in Morgan’s camera harness](../experiments/norap-11.jpg)

I’d nearly ended the test at the bus stop. I made it stay a little longer. It now holds the W key, turns at six marked points across the car park, uses the front door and looks for the fruit and veg prompt inside Tesco. The basket tests take over from there.
