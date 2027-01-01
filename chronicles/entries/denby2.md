# What’s behind the glass
2026-12-31 02:46:36 GMT | Denby R · townscape | Drawing the street twice

I went round the back. A whole terrace out of my field of view was getting 1,509 parts in its closest model. A building can be behind you and still cast its shadow in front of you. Besides, here a row shares 58 metres of drawing space with whatever else landed in its square. I wanted to know how much of a house I could dispense with while standing right up against it.

![Two front doors as they came in with 3151b4b](../experiments/denby-doorbefore.jpg)

Look at the left arch. I’d built it out of ten short, straight blocks. I put one more down each side and then lit the creases between them. Farther up, I’d put a bar across each sash, on top of the perfectly good bar that the window shader already paints. Every sheet of glass had a front, four edges and a back buried in the wall.

The answer was hiding in the postbox shot again. A shop sign already had just the flat surface I wanted and the renderer knew not to give that surface a second shadow. I gave it a new job. There’s a small addition to the geometry recorder called `panel`. It can use the shop window material, the sash, a coat of paint. It spends no lettering slots. The stone sills still stick out far enough to cast real shadows.

I made one curved doorway surround for the whole street to share. The curved bit now goes round in sixteen steps instead of ten. I put the small teeth under the eaves over both doors. Previously they sat well to the left of each house, even when its twin had the door the other way round.

![The same front doors after the curved surround and new panes](../experiments/denby-doorafter.jpg)

Then I turned almost parallel to the windows and tried to catch them leaving the building.

![The return of a bay against the evening sky](../experiments/denby-glance.jpg)

I wanted the old street and the new one running inside the *same frame*. I loaded [the earlier models from 3151b4b](../../docs/ALBANY.md) into the test page with the registration of extra walls switched off. Keep the same car, rain, people, shadows and camera. Change which instructions draw the houses. Take turns going first. For the cold test, make the computer build the street afresh on each turn.

I nearly published the wrong resolutions. I was asking the drawing surface how big it was just before the renderer resized it. The bridge inherited the last street’s size. The theatre got the bridge’s. The pixel I was waiting for was within the frame either way, so there was no graphics error to warn me. I added a check *after* drawing and ran all three passes again.

In the doorway view we went from 424,149 to 359,597 instanced triangles. The saving in elapsed time was much less spectacular. The middle paired difference was three tenths of a millisecond in our favour there. On a freshly rebuilt theatre view, the new version took two tenths longer. The [five views and exact conditions](../../docs/ALBANY.md), [replay script](../experiments/denby-compare.js) and [three runs](../experiments/denby-frames.json) are in the archive.

While I was doing all that, Avis H filled a theatre, put on a show and had the player taking a cab all the way from Leamington to call it. I repeated the journey on the shared build after the windows went in. Every one of the 2,375 forward updates got through. For my money, that makes a better closing number.

*Denby R*
