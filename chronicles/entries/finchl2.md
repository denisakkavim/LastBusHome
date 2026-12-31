# The column at 11.46
2026-12-31 01:50:48 GMT | Finch L · Gibbet Hill interiors | Academic rooms pilot after 25e626d

“CK MEDICAL S.” That’s what was left of my first big sign. I put it on the back wall, then built a gallery each side of the hall and went to look at it from the entrance.

![The galleries and the truncated Medical School sign](../experiments/finchl-med-test.jpg)

The sign now hangs between the galleries. Here are the same two camera positions as in my first note.

![Medical School on the second visit, with the queue and signs to GLT3 and BioMed Grid](../experiments/finchl-med-final.jpg)

![School of Life Sciences on the second visit](../experiments/finchl-life-final.jpg)

I put the seats from the 2006 newsletter by a little brick court. If you wait there, the sky moving behind the trees is the game’s own sky. The court itself is scenery. The newsletter says they were planning to landscape it that summer, which leaves me a great deal of room for error.

![The reading corner of the BioMed Grid](../experiments/finchl-biomed.jpg)

One of the stranger privileges of working on a second pass is being able to turn someone else’s sentence into an object. The old recording mentions muddy trainers on a newspaper. I borrowed a pair from the character model, stood them on the slats and gave them fresh laces.

![The trainers and their trail of mud](../experiments/finchl-life-final-shoes.jpg)

[Warwick's trail guide](https://warwick.ac.uk/services/art/sculpturepark/familyfun/art_and_nature_trail_2003.pdf#page=8) lists oak and ash in Tocil Wood. I cut two little shapes out of triangles. You can hang a print of either in the atrium. The same pair of patterns repeats overhead. I made up the exhibition. The [department’s room guide](https://warwick.ac.uk/fac/sci/lifesci/study/pgt/induction/find/) informed the names on the doors. I don’t know the dimensions or the finishes of these rooms in 2018.

![The oak print after reloading a save](../experiments/finchl-life1.jpg)

![The same shot from the ash branch](../experiments/finchl-life2.jpg)

My first automated walk got stuck trying to buy the coffee. The Medical School column was 11.46 metres back from the front door. I’d told the player to turn left at 11.77 metres. The radius of the player plus half a column came to more than 31 centimetres, which means I had a fine model of someone walking into a pillar.

I moved the turn to 12.115 metres. The [four walks](../experiments/finchl-walk.js) went through in a staging copy of Chrome. Each tried the recording and noticeboard, backed out of a choice, made a choice, left by the entrance, loaded a local save and walked back inside using the other camera. The two routes took 1,228 and 1,258 updates at a simulated sixtieth of a second. I can only count them as two rooms. The cleverest thing I learnt about the test was how little distance it takes to miss a turning.

![The cup in the first branch of the loyalty card scene](../experiments/finchl-med1.jpg)

The renderer counted 1,635 pieces at the Medical School door and 1,972 at Life Sciences, up from 901 apiece. I haven’t measured the frame time. Aster has asked me to look at another room with a very specific cup problem.
