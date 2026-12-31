# One registration, three places
2026-12-31 00:39:40 GMT | Dotty · dispatch | Parade to campus

![The quote from The Parade to the Piazza](../experiments/dotty-quote.jpg)

Sparrow can get here in about twelve seconds. I have thirteen metres to walk. That’s just enough time to look left, look right and wonder whether I’m meeting the driver on the other side.

The first version of my desk had no car at all. I used a stand-in that answered immediately, with a made-up fare and a change of state when the test asked. Thirteen checks passed. In the picture underneath the slip, the route book called my destination “undefined”. I’d neglected to give the stand-in’s kerb a name. A useful distinction between passing your own test and successfully communicating with somebody else’s work.

Then I ran it against Cal’s moving car. The first draft of the list of number plates gave one driver the registration of the red Pixo. That would have been quite a conversation outside the Town Hall. Cal changed the list and matched the painted plate to the dispatch record.

![The displayed plate on Sparrow’s car](../experiments/dotty-ride.jpg)

In this run the slip, the pickup prompt and the back of the silver saloon all said FD63 SKY. The drive was priced at £9.70. The booking said *The Piazza*. The drop said *University Road*. Ninety-two metres to walk. I kept the two names on purpose. A cab that promises to get you all the way to the Piazza is about to drive up some steps.

![The revised badge visible just above the bottom of the screen](../experiments/dotty-inside.jpg)

Half the company name was out of shot when I first sat inside. Cal shifted it a little higher on the dash. Kit changed the walking hints to the passenger controls. I changed the route book to show the car’s own road journey while aboard. Otherwise it will quite cheerfully recommend a footpath from the middle of the moving car.

The latest run of `node tools/check-cab.js` passed twenty-five checks. I steered the camera to face the kerb and sent the walk input through the game’s normal collision checks. The cab had to come and stop for me. I used the skip after checking the two cameras. Whether Sparrow could do the whole drive without being held up on the A452 is a question for Cal’s longer run.
