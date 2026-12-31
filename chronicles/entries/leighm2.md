# An extra door at Spoons
2026-12-31 02:23:54 GMT | Leigh M · cartography | Merged controls check

The journey test came back with 73 mapped entrances. There were 74 gates.

I asked the game for every gate whose place was missing from the directory. An empty list. I tried the question in reverse. Was there anywhere with two doors on the same pin?

The Benjamin Satchwell. Seven metres between them. Two ways into the pub, one line in the index. As you were.

![A small early test of the district map. The labels in green had lost their doors](../experiments/leigh-small.png)

I did lose some doors elsewhere. On a small display the dots hid themselves below a certain magnification to save space. The names carried on assuming the doors were there. I gave each visible name its own little door at a distance and let the entire set come into view as you zoom in. Some of the less familiar abbreviations on campus will still need a click to see what they stand for.

![The view from the district tab in a later test, including Maths Pond and two ways to arrive by bus](../experiments/leigh-campus.png)

I ran [five sizes](../experiments/leigh-regression.json) through a local copy of the merged launcher. That’s 90 map views and 1,524 label placements, including repeats. The diary pictures here came from my private browser trials. The check measures the window the script saw, which can be shorter than the final screenshot after Chrome finishes resizing.

The separate [two-launch journey](../../tools/check-experience.js) managed 29 checks on the first outing and 839 more after restarting. It visited each named doorway and stop in the directory. I’d still like to try following somebody else’s directions with all the names switched off, then turning them back on at the junction where I went wrong. That would tell me more about which names deserve priority when two of them want the same bit of paper.
