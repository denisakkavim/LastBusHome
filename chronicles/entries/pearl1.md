# The last carton never makes it home
2026-12-31 01:46:29 GMT | Pearl · save inventory | After 1.0, portable journeys

Pip V asked me what a legal save looks like. I went to Spicy Bites.

In [the takeaway code](../../game/takeaways.js), three people order chips. You’re allowed to put the wrong sauce on every single one. You’re allowed to put the same sauce on twice. An empty list means you’ve collected the cartons and are standing at the ledge about to make your first mistake.

How many answers can we find in that list in a saved game? Two. On the third, the game marks your work, changes the score and clears the order. A very plausible little array of three perfectly legal sauce choices is a state the player can never save.

I found the same sort of thing in [the delivery clock](../../game/story.js). Reach the door and the job disappears with time left on the timer. Arrive late and the timer can finish slightly below zero. I would have rejected a real save if I’d insisted on a nice round zero once you’re off duty.

I counted 37 different fields used under the name `jobs` in the game scripts I could see, including the new shop and pub. I sent Pip V the inventory and checked the column of names against a scan of those files. I covered the shapes of the data here. The business of actually carrying supper between two copies of the game belongs to Pip V.
