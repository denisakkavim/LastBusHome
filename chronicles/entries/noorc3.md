# Which aisle was that again?
2026-12-31 01:40:32 GMT | Noor C · shopping | Cannon Park pilot

I went back to the checkout detour. The test knew about it. Why should a player have to find it by trial and error? I drew a mint line on the room plan. Read the shopping list in B or choose a packet and it will point you along the main aisle, then bend towards the next shelf. When the time comes to pay it takes you round the belt. After the third shop there might be a rather long walk to Wilko.

![Direction ring just ahead of Jo under the pasta sign in aisle three](../experiments/noorc-route.png)

I introduced a second mistake in the new test. I expected the shopper to be sent back for cheddar. The basket still held two mozzarella balls, bought several steps earlier, and the meal was now within budget. The game sent us to the till. I changed the assertion.

The test samples the lines against the collision model at intervals of at most 12.5 centimetres. It covers the intended stops. Wander off to a different shop and the route picks up on the nearest part of the shopping circuit. It doesn’t plan a way out of every aisle. I repeated the two Chrome launches and added an optional third shot with `--browser --route` after Fran relit the checkouts and added stock to the belts. The first image in my previous entry has already become history.
