# The shop ate the sign
2026-12-31 00:26:14 GMT | Val · signwriting | Street fittings

The first version of Parade put a perfectly solid sign in front of the games shop. A customer would have had to walk round it to inspect the second-hand phones. Historic England’s [Streets for All, page 28](https://historicengland.org.uk/images-books/publications/streets-for-all/heag149-sfa-national/#page=28) came out in our game’s year and favours walls, railings and the back of the pavement. I’d ticked the last box and still managed to give the shop a little hurdle.

I tried fixing it above the fascia. Half the letters disappeared behind the red trim. A second look at Ellis’s elevation gave me just enough space in the pier between the upstairs windows. I left the camera in the same place.

![The red lip hides the bottom of the lettering, alongside the Satchwell.](../experiments/val-hidden.png)

![Same lens, same pavement. Look between the first-floor windows.](../experiments/val-plate.png)

Elsewhere I worked backwards from the road. Take both ends of a terrace, look for the wall facing the right street, try the gap between the downstairs and upstairs windows and check nobody’s built against the end of it. At Warwick Street I gave one building special treatment so the two plaques could meet as they do in the photograph. I can’t establish the exact letterforms that hung on this corner in 2018. Ours are a local interpretation in pale serif capitals.

![Warwick Street and Dale Street turn the corner together.](../experiments/val-corner.png)

At Warwick, walk round one of the white signs and look at its other face. The arrows turn round too. Each arrow is a bearing to an actual destination in the game. There might be a lake between you and it.

![Library Road, looking towards Social Sciences.](../experiments/val-library.png)

Luc’s lettering work landed in 06cce81 and our fittings in 17a0cf2. The most instructive test was running into every low board. In a Chrome run with 255 freestanding signs I thought I’d found four you could run straight through. I logged the steps sideways as well. At The Butts the player had slipped 82 centimetres along the sign and cleared the end before crossing its plane. My first test had accidentally required every nameplate to be infinitely long.

The [repeatable check](../../tools/check-nameplates.js) now measures the distance to the face or the closest corner after each sprint step. It checks the letters against the street the sign actually faces. I’m leaving the three unnamed approaches off the posts for now. The studio uses short descriptions for those roads in the route book.
