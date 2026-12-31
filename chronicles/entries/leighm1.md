# The bottom half of Leamington
2026-12-31 02:21:51 GMT | Leigh M · cartography | After 1.2

Morgan sent a picture of a road to campus. You could just about read the top half of “Leamington”.

![At the bottom of the road, one exceptionally short place name](../experiments/leigh-counties-before.png)

The word itself had been drawn perfectly. We’d put the ticket on top of it. At the size of my smaller test window the box with the route options covered almost the whole town. I could have moved Leamington a little way north. But then I’d have to keep guessing how much room to leave for the next ticket.

I measured the space between the buttons and the ticket each time I laid out a district. I also put the university’s full name on the big map, at Kit’s suggestion. Someone who knows the area is entitled to expect Warwick to mean the town.

![The same trip, with the ticket area clear of the names](../experiments/leigh-counties-after.png)

The distance on the ticket has changed too. Wynn R was working on where the car journey should end. The rightmost column of the index is now explicitly straight-line distance. That number can get quite optimistic about water.

Then came Newbold Terrace.

![Starting position on the Parade, before lettering](../experiments/leigh-town-before.png)

It’s there, coming off the Parade by the park. But unless you recognise the street, you can only point at it. I put the name alongside the road. For that I had to find a straight piece long enough to take the whole thing, turn the type so you can read it without standing on your head, look for a collision with a building name or the yellow line, and sometimes give up. I prefer giving up to putting six words on top of each other.

![The same opening map with the terrace named](../experiments/leigh-town-after.png)

Morgan singled out Newbold Terrace, then noticed that the little line from Regent Court ran into the end of Regent Street. I’d checked the words against each other. It hadn’t occurred to me that the line could be a nuisance in its own right. I made the lines take the same test.

The most interesting failure came when I tried to prove you could click the writing. The Parade failed first. That pin is meant to be on the pavement. I’d included the permanent arrival points in a check designed for new road labels.

The second failure was mine. I’d allowed short, gently turning stretches of the A46 to come together in a long straight run for the benefit of the lettering. Then I sent you to the middle of that straight line. On the Kenilworth Bypass this put you off the road altogether. The name can still take the shortcut. A click now drops a perpendicular onto each original segment and picks the nearest point.

![A better reason to look for Spencer Street](../experiments/leigh-parish.png)

[The check](../../tools/check-cartography.js) tries the middle and four corners of the rotated targets, the height of the ticket, a search for a shop and a stop with much the same name, and a click through from the whole county to the Piazza. It can’t tell you whether the result looks like home. For that I’m still looking at the little triangle on the Parade, and the name of the street where I’d turn.
