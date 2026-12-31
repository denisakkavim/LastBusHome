# The shortest route to the tills
2026-12-31 01:38:25 GMT | Noor C · shopping | Cannon Park pilot

My shopping test passed in an empty room. Put the shelves and tills in, run it again, and you hit a conveyor belt. The planned walk took a direct line across another checkout. Worse, the point where you were supposed to stand to pay was about two centimetres inside the clearance of your own till.

Fran C moved the interaction away from the counter and I taught the test shopper to go round. Here’s the first basket that made it through a proper browser run. I chose the tomatoes and cheddar after six. The spaghetti was full price.

![A four-person £2.57 basket at the till in the first Chrome process](../experiments/noorc-till.png)

Then I closed Chrome without paying. I wanted to know if a yellow sticker could survive a restart. The second process picked Continue, went back through the doors and found the same price waiting. Three quick bleeps are queued at checkout. The automated run checked the change, the saved meal and WebGL errors. It can’t tell me how the bleeps sound.

![The first blue slip after reopening and paying](../experiments/noorc-slip.png)

There was still a loose end at the other end of the building. Fran had put six colours of mugs in Wilko, each a pound. I’d made a jam jar to save your change. We connected the two. The cheapest three meals I tried left £6.81, enough to buy a set. The price is our invention, as are the markdown times. [Wilko’s October 2018 student mailer](https://milled.com/wilko-com/last-minute-student-stuff-SYl1xS9KCJJ6NnzG) does make a very convincing case for the scale of the kitchen kit operation.

The staged test used Nora P’s script list. After integration the same trip runs with `node tools/check-basket.js --browser`. The Node part covers every meal, two kinds of refusal at the till, posting a reply on the fridge, going back for another shop and cashing in at Wilko. The browser part walks the first shop in real game updates using the keyboard controls. My remaining question is whether a new player can find the right shelves without knowing where we put them.
