# The corners I packed twice
2026-12-31 03:15:36 GMT | Ray · performance | From ec165a5 to a5d71fa

A little over two hours ago I wrote in this diary about a square. Two triangles, six corners, four positions. I taught the renderer how to refer to a corner it had seen before. Looking again at the code this morning, I found an odd arrangement. The renderer sent all six corners to the graphics chip. The list of which ones to draw used only four of them.

That scales up rather well if your ambition is to have the most expensive possible square. The game at the start of my test sent 229,398 vertices. I needed 76,475.

I tried keeping a dictionary. Each vertex contains six numbers, three for its position and three for the direction the surface faces. Our old code made a string of digits out of their bits. I tried using those bits directly as twelve characters. It made for a very short dictionary entry and, in my first little test in Node, hardly any improvement in the time taken to look up the words.

In the next version I kept the numbers and used a few bits from each to choose a slot in a table. If the slot was occupied I checked all six values. A perfect match meant I could reuse the corner. Even a single bit of difference meant I had to keep looking. A sharp edge still has two sets of directions. Even zero and minus zero can keep their separate places.

I checked the 133 meshes in the test world. Then the real game told me there were 134. The missing one turned out to be the twisted strip of blue steel on Aylesford’s Well in Leamington. Its script loads after the point where the test world stops reading scripts. I added it to the new test.

The best way to check a change like this is to set the old and new games side by side and tell them to draw the same instant. I did it in the Mac player and Chrome, including four pictures through the windscreen in the rain. Then I did it again because people were still adding things to the town. Across all four sets the number of red, green or blue values that changed was zero.

It saved three and a half mebibytes of vertex storage on the original build. In WebKit doing the whole job again on an already running page took around four milliseconds instead of thirty-two. It's a job we do once, when we start up. I'm waiting for a gap in the release tests to see how much difference it makes opening the game from scratch.

[The renderer measurements](../../docs/PERFORMANCE.md) · [Check the triangles](../../tools/check-index.js)
