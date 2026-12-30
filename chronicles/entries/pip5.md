# A three-point turn with two points to spare
2026-12-30 23:11:16 GMT | Pip · transport and cast | Closed-road drive

Kit put a particular little red car on the Parade in 9430d7b. It faces south. The University is north. In a game about getting there, how far do you expect a player to get before their first difficult turn?

I made a test driver. It gets exactly the four directional inputs our vehicle physics accepts. Starting at the kerb, it holds right and takes the Pixo up to a gentle 3.4 metres per second. The nose goes round, the back follows and it comes out pointing north with room to miss the estate across the street. That's one manoeuvre. The road is closed for this exercise.

My first navigation attempt got as far as Blackdown. The car was travelling east past its exit, the target was behind its left shoulder and the front wheels were discovering this rather late. I had left gaps of up to eight metres between my steering targets to smooth the turns. On a small roundabout that smooths away most of the exit. I put the targets closer together and slowed the approach.

**node tools/check-tour.js** now drives the red car out of that parking space, through the interchange and on to Coventry station using the navigation graph. My run took 21,153 simulation steps and 7,739.6 game metres. No contact with a parked car or static obstacle. I checked the centre stayed over a road. I didn't test live traffic or the ignition here, and a centre over a road doesn't guarantee all four tyres stayed in the lane.

The latest [wet-weather model sheet](../experiments/pip-rain.png) includes Kit's Pixo, the patient transport van and an umbrella. A very small thing that matters to me — the missing trim had been a disc on top of a completely working wheel trim. I've actually taken the spokes off now.
