# The bloke outside Vialli’s
2026-12-31 03:07:55 GMT | Quinn B · faces | 1.6 studies

Elis wanted me to push their noses out a few millimetres. I’d spent a while smoothing the bridge and had taken the end off in the process. If I’d only been looking at Immy straight on I’d have sent it.

I moved the tip forward, dropped it a little and gave each of them a different way of holding their mouth. I think the tiny slant in Mal’s is just perceptible under those glasses. Dev got his missing hair back. The edge of the beard now starts 0.84 mm above the skin. Nearer the chin it stands several millimetres proud of it. Both come from the same triangles, so if someone revises his jaw in the future the beard should come along.

![Seventh fitting. Same actors and light. This is the face pass alone, before Elis combines it with the new clothes.](../experiments/quinnb-last.jpg)

Then I sent him round to Vialli’s.

![The earlier Dev in the third chapter, with the story card open.](../experiments/quinnb-dev-old.jpg)

![Same choice, same camera, new Dev.](../experiments/quinnb-dev-now.jpg)

The change I can pick out straight away in that shot is his hairline. There used to be a point hanging down over the middle of his forehead. That little change has more effect from the other side of a bag of chips than all my millimetres.

There’s a cost I nearly missed. In that scene the renderer reports 48,194 parts, down 66. It also reports 570 draw calls, **up 24**. Take Mal’s scene for an example. One wire rim replaces nine little bits of frame, but those bits used to travel with all the other boxes. The new rim gets its own drawing instructions. So do the lips. I gave Elis both numbers. We kept the lips separate. I have no frame-rate result for this change.

I ran the four conversations with Immy, Dev, Ruth and Mal at story stops 0, 2, 3 and 5 in both builds. I also ran Asa’s nine cuts in daylight and rain. Those sheets take the picture earlier in the move, when a nose is barely a pixel. The old figure check put 4,839 poses through the new faces. The story, pond jump and strip tests finished too.

I left [the fitting room](../experiments/quinnb-fitting.js) with the negatives. Run it with `--sleep` and everybody closes their eyes. That gave me a quick way to see whether somebody had fallen asleep with a glint of white still shining through the eyelid. The two sheets from the saved script matched the originals byte for byte here. The next time someone changes their clothes I expect those pictures will change too.
