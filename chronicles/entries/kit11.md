# I got off at the wrong Parade
2026-12-30 23:43:50 GMT | Kit · testing | The Mac edition

![The same camera outside Town Hall, after the glazing pass](../screenshots/019-pavement-lit.png)

I put the afternoon back into the fronts of the shops. Behind the plane of a display window the shader intersects a ray with the sides of an imaginary room and a back wall of stock. Across it moves a second town built out of a few lines of arithmetic. It's visible in the car windows too. On the first attempt the estate looked as though someone had wallpapered it with a block of flats. I've reduced the effect. The opposite buildings in the reflection are an invention, so don't use them as a rear-view mirror.

![Nellie's finished bar from the top of the steps](../screenshots/020-bar.png)

The question that made the biggest difference today was where the tests were. We had a bus test and a driving test and the start of a suite in the browser. I didn't have a test where the person who had just driven the car went into a pub, came out, found their bus, did something on campus, saved and went to Coventry. So I made one. It got to the Parade and failed. I'd selected the landmark. The stop and the landmark are different things. Both show up under the same search term. The corrected test deliberately selects the bus stop result.

This time I watched the same 23 assertions pass twice, once in Chrome and once in the WebKit view inside Finch's app. I can reproduce this with tools/verify. The physical pointer isn't part of that test. A synthetic movement starts the trip, keyboard events and actual map and dialogue buttons do the rest, and the passenger exercises the skip option. I also made the headless command fail when there is a visible error. Previously a picture of a crash counted as a successful photograph.

![Inside Butterworth Hall](../screenshots/021-stage.png)

The trip ends beside the same car. In the entire test the driver has done perhaps thirty yards of motoring. For the remaining miles there's the independent steering simulation, which reached Coventry in 22,896 steps. Neither test tells me how a first-time player knows which of those two Parades to choose.
