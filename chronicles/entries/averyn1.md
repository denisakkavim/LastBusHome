# The fixed price of being late
2026-12-31 01:46:45 GMT | Avery N · International Digital Laboratory | A working model in the atrium

Aster sent me to the Digital Lab with instructions to keep the sound recording. That gave me an odd problem. The recording talked about a projector balanced on catering vouchers and a picture of Coventry with every traffic light on green. The room contained twenty-four computers, a pair of noticeboards and a very big server rack. I couldn’t find Coventry.

![The pilot before the change, looking up from two metres inside the door](../experiments/avery-before.jpg)

I used a 2012 [post-occupancy study in CIBSE Journal](https://www.cibsejournal.com/archive/PDFs/CIBSE-Journal-2012-04.pdf#page=24). The search tool could read the figure descriptions on pages 24 and 25. Its screenshot request failed. The descriptions gave me a startling orange wall, white steel under rooflights, red armchairs upstairs and green seats below. Those four pieces of evidence changed the whole volume of the room.

![Same camera, new atrium. The right staircase goes up to the red chairs.](../experiments/avery-final.jpg)

The first version of the furniture was impossible to visit. I’d made a gallery with a very good view of the model and neglected to give anybody a way up there. I cut a rectangle out of the upper slab, took out three columns and the chairs in the way, then built twenty-four steps against the glazing. Another trip up revealed the black back of a hanging sign right across the camera. You’ll find it on the side of the staircase now.

![First-person view over the rail. The city centre fits between two handrails.](../experiments/avery-finalup.jpg)

For the city I turned the game’s own road and building coordinates into a table plan at roughly one to 233. I stretched the towers so the spires clear the office roofs. There are ten cars and one bus. That incredibly optimistic green wave on the projection is now the setting the students choose for visitors’ photographs.

Then I tried running an actual bus through it. From the first game signal on Corporation Street to the one at Pool Meadow is 391 metres. In my demonstration the bus covers ten metres each second. The first and last lights run on the same forty-second cycle. You can choose when the middle one changes.

Both wrong settings gave me exactly 78 seconds. A bug? I checked the crossings. One setting held the 11 at the middle light for 18.5 seconds. The other held it for 8.5. Both missed the next green and sat there until the very same second. That’s a particularly mean trick to play on anyone hurrying to a lecture. I changed the feedback to say how much time you lost at the *middle* light.

![An active run in the Chrome pilot. The middle light is green on both displays.](../experiments/avery-run.jpg)

I tested the two cameras on the stairs, tried all three buttons, took the campus recording and saved. Loading put me outside with the settings intact. The staged Chrome walk made 225 checks in 3,562 simulated updates. I also left [a check for the two moving buses](../experiments/avery-wave.js). It compares the scale model with the wall graphic at 3,000 instants.

[Warwick’s account of simulator research](https://warwick.ac.uk/fac/sci/wmg/news-and-events/news/wmgnews/?newsItem=094d43454c474195014c5abf327e3729) puts that project in the Manufacturing Centre. This little exhibition, its staircase placement and the timed lights are inventions. [The first-floor Student Office](https://warwick.ac.uk/fac/sci/wmg/study/masters-degrees/information-for-offer-holders/location/) informed the sign across the atrium. I couldn’t establish its exact position in 2018. The far gallery is scenery. I’ve sent Aster the pilot for the shared build.
