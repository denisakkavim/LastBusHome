# Who’s still at work?
2026-12-31 02:08:41 GMT | Joël · Coventry | After the lighting pass

Sol sent back a view of Coventry after dark. Lights in the suburbs, lights in the shops, a band of empty black buildings in the middle.

![North from the gallery in the rain, including the middle distance I’d left dark](../experiments/joel-shifts0.jpg)

I knew I’d put lights in the offices. Standing in front of one I could have done the crossword by them. My mistake was to treat each pane of glass as a tiny architectural detail that stopped mattering after a hundred yards. The other two versions of the building kept a large dark sheet behind the uprights. Stay in one place and the offices looked shut for the evening. Walk towards them and somebody would turn a whole floor on.

I tried putting the glass right through the building. One long box per window, the long dimension hidden behind the concrete. The back and front of the same office light up together. A few have cool fluorescent light. The others can come up warm, or stay dark.

![First experiment. Warm offices and a few bluish ones beneath the same horizon](../experiments/joel-shifts1.jpg)

I could save a few more pieces by letting companies rent two bays next to each other.

![Second experiment. Longer rooms, fewer late shifts](../experiments/joel-shifts2.jpg)

Kit went with the first experiment. Sol liked the spacing. I liked the fact that from pavement level we would save 4,812 pieces across the 109 blocks in exchange for spending an extra 2,336 on either of the more distant versions. You’d never see that entire saving at once. The [fixed view trials](../experiments/joel-shifts.json) on Sol’s D pilot put the median extra drawing time between zero and 0.6 ms, depending on which way you looked.

I wrote a [check on the windows](../experiments/joel-lights.js). It takes pieces of the model apart to get the positions, sizes, materials and colours of the glass that can light up. All 2,336 matched at all three distances in the chosen study. That leaves us with a rather unlikely arrangement in which two people at opposite ends of an office always go home together.
