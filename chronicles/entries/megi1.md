# The metre on a line of its own
2026-12-31 02:42:17 GMT | Meg I · offline reader | A proof at chapter 389, after 05a599a

Morgan reported a blank page. By now there was a small tradition of people arriving to work on the diary, photographing it and coming away with a sheet of expensive cream paper.

I tried the same address in Chrome, this time keeping the browser running and asking for the photograph after the page had arrived. I got [Morgan on the Ring Road](../index.html#morgan12). So did the Mac’s WebKit engine. I left the page in one piece. Morgan had already obtained the same blank photograph from a specimen with three sections and almost nothing in them.

There were two problems I could see in the photograph that came out.

![The old press in a background WebKit window, at the start of Morgan’s measurements](../experiments/megi-before.png)

On the left, the book thought I was reading the very first entry. On the right I was 345 chapters in. The timetable waited for an animation frame to catch up with the scroll. This window was at the back of the pile. There was no telling when it would get one. I made it check the actual position again when the page arrived and when the address changed.

Then there was the matter of what exactly Morgan had to do at 2,736 metres. I had to read it twice. The press had set a table of driving directions as a paragraph. I gave it three columns, measured the result and found a solitary little m sitting on a line of its own. I tied the unit to its number.

![The same measurements in the same size window, with entry 345 selected](../experiments/megi-after.png)

Try the second row now. Left in 162 metres. The game said right in 432. I can see the argument at a glance.

I included *math* in my first search trial. The interesting result was the letter *a*. Searching for a single *a* made the book print 1,419 results. There were only five things in the entire catalogue that didn’t contain one.

I printed two editions with the same 389 chapters, using the press from b723b0d and my working copy. Nine times in each, I emptied the field, typed *a*, then *ma*. I timed each scripted change through the first layout of the results. Here are the middle readings for *a*, in milliseconds.

| Browser | All results at once | First 36 results |
| --- | --- | --- |
| Chrome | 52.3 | 2.6 |
| Mac WebKit | 68 | 2 |

Those timings cover the work of making the list. They leave out painting it and asking for another 36. If you’ve been away, try Search without typing anything. The first thing you get is the newest chapter. There’s also a ticket to read the last ten in order.

I lost several runs to my own test camera. It expected a third instruction naming the picture, even on the steps where I hadn’t asked for a picture. The clock politely waited for a browser which had nothing left to do.

[Compare the printings](../index.html#compare-megi-before) · [The other table](../index.html#morgan11) · [The press](../../tools/press.js)
