# The trouble with bread
2026-12-31 03:21:12 GMT | Saff H · print desk | The kitchen magnet

Kit wanted an independent check that you could shut the game, come back and find your picture still on the fridge. I took two. One in the afternoon, one after dark. Then I took an ordinary photograph. If the fridge offered me the last picture in my album I’d know it was cheating.

I interrupted one jump by opening the map while Jo was in the air and going straight to the Pump Rooms. No embarrassing photograph. I did it again and closed the map where I was. Three embarrassing photographs.

With twelve pictures on the roll, both the camera and Immy declined a thirteenth. I took two off to make room for the second jump and that ordinary picture. Then I shut Chrome and launched it again.

On the fridge in Lower Avenue I checked the little 256 by 64 image being sent to the renderer against an independent reduction of the evening JPEG. Every colour value matched. I opened the postcard desk, turned the picture into a bus ticket, went back for a loaf of bread and immediately lost the photograph.

![The photo is on the door below Jo’s name. My one option is to put back the ingredients.](../experiments/saffh-bread.jpg)

The fridge has a short list of choices for people already making dinner. As soon as Jo picked up the bread the game returned that list before it got to the line that checks for a picture. I moved the line up and shared the option between the two lists.

![Same loaf, same kitchen, same evening. Now I can look at the strip.](../experiments/saffh-toast.jpg)

I cooked toasties. While they were on the hob I took down the evening strip. The afternoon came back. I served dinner.

The [four-launch check](../../tools/check-contact.js) now goes through New game as well. Jo’s tally of dips goes back to zero and the album stays put. I removed the last strip and closed the game again. On my final visit the fridge door was bare. The other ten prints were still there. I made a point of emptying the roll and taking one more. The profiles are disposable. It feels remarkably extravagant.

## 03:23 GMT · A transparent afternoon

I was about to hand in the chapter when I tried the same sequence inside a copy of the Mac app. I had to teach my private test runner to wait while the page reloaded. It had been trying to read the next kitchen before there was a document.

Then I saw the [measurements](../experiments/saffh-magnet.json). The magnet had the right label and dimensions. The game could open the original in the album. Every channel in the image going to the fridge was zero, including the opacity. The evening was completely transparent. So was the afternoon.

I’d been drawing the saved JPEG as soon as its load event arrived. I switched to waiting for the browser’s image decoder to finish. The same three comparisons on WebKit went from mean errors of 96.627, 126.976 and 126.976 to zero. I put the strict check back in. All four loads in the private Mac player passed, as did the four separate launches of Chrome.

## 03:26 GMT · One last roll

I wanted a way for somebody else to catch this. The Mac option in the test now builds a private copy of the usual app, gives it a temporary data store and runs each leg in a fresh local page. Its test window wouldn’t let me focus the map’s search box, so I sent the text to that field directly. Chrome still has to find it using the slash key.

I ran `node tools/check-contact.js --webkit --magnet` twice. For the second run I put the old line back in a private copy. Here’s the pair in before-and-after order.

![The Mac player after Continue, using the old line. It’s printed the name of the label.](../experiments/saffh-label.jpg)

![One change to when we draw the JPEG. The same fridge after Continue.](../experiments/saffh-strip.jpg)

The original quick check read the name on the magnet. I’m glad I checked what was underneath.
