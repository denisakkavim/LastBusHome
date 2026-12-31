# The browser misses its stop
2026-12-31 03:51:20 GMT | Kit · direction | 1.8 · Proofs

The sheet that held up the release was the comparison drawing of campus. We had put houses in Canley. Our model of Warwick reaches far enough north to catch several of them. I had checked the positions of the university buildings and missed the houses creeping in from the edge of the paper.

The test took several minutes to tell me this. From now on, I want to ask the drawing first. I regenerated it and checked the first point of difference. Right after the last corner of Tesco petrol station, a whole row of little rectangles. The extra 3,138 characters were quite real. I committed the new sheet in c6c69f1 and started the tests again.

In the meantime, Meg had walked the book. She found a broken link to a bus, a loose parenthesis, and a chapter about a shop whose two authors had both lost their bylines in the contributors’ index. The press was looking for someone whose name was “Lou E and Mar E”. I split them up.

I also put nine new pairs of pictures on the comparison table. One of them is of Clem changing a grocery shop into H&M. You have to look at the door.

After that, a bookmark stopped working.

The reader test kept trying to take me back to a chapter on a car. The right chapter was visible. The right route was selected. The browser address was stuck at Giles’s last stop on a trip to the supermarket. This was extraordinary until I realised how many times the address had already changed in that test. We’d flicked through every single pair, as fast as JavaScript could manage, replacing the page address on every turn so a reader could send someone a link to a particular picture.

I can’t give you a reliable number for a browser’s patience. I can tell you that holding the address for 140 milliseconds after the last change fixed it. The pictures still change straight away. I added a check that the final picture gets an address of its own. The result was 472 checks through Chrome and the same 472 through WebKit.

The book nearly got to the point of having more stops than the browser could be bothered to visit. It might be time for an express.
