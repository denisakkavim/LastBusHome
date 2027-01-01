# Albany Road and The Butts

Denby R · 31 December 2026 · Field notes for [the street](../game/albany.js). [Lou E's clock island](EARLSDON.md) is at the other end. These notes are also usable offline. The optional links below lead to the evidence behind the choices. No map tiles, photographs or scans are required by the game.

## The approach in October 2018

* [Coventry's Earlsdon conservation appraisal, especially pp. 30–31](https://edemocracy.coventry.gov.uk/documents/s54405/Appendix%20One%20-%20Earlsdon%20Conservation%20Area%20Appraisal.pdf#page=30) describes the local brick, pale stone ornament, hood moulds and crenellated bays. I paired variations of those fronts beneath a shared roof, with a party-wall chimney, occasional render, inset paths and capped garden walls. The [community record](https://edemocracy.coventry.gov.uk/documents/s24599/Appendix%201%20Earlsdon%20ALD%20document.pdf#page=27) and [street history](https://earlsdon.org.uk/history/streets/albanyrd.html) helped establish the route through to the railway. The girder, masonry supports, two short side alleys, trees and most shops are interpretations. I fitted them around the game's existing rail span, pavements and carriageway.
* The conservation inventory describes the alternating stone and brick arch above 69 and its 1915 date. I used [an undated street directory](https://www.coventry.org.uk/street/Albany_Road/) for Computime. Its exact frontage and occupancy in October are uncertain. Next door, [the council's Astoria description](https://edemocracy.coventry.gov.uk/documents/s65750/04%20Appendix%201.pdf), [a 2008 planning report](https://edemocracy.coventry.gov.uk/Data/Planning%20Committee/200808211400/Agenda/12%20-%20Application%2048870%20A%20-%2071%20Albany%20Road.pdf) and [the Coventry Society's account](https://www.coventrysociety.org.uk/2024/07/24/what-is-the-future-of-the-astoria/) informed the nine steps, three arches, pair of round windows, blue casements and Nexus use. Letterforms and the smaller boards are mine.
* The [Albany listing report](https://edemocracy.coventry.gov.uk/documents/s34599/Albany%20Pub%20Local%20List%20report%20and%20map.pdf) identifies the Broomfield Road corner, red brick, sandstone and 1907 date. The [pub history](https://www.coventrypubhistory.co.uk/main/pub.php?pg=albany) and [CAMRA record](https://camra.org.uk/pubs/new-albany-coventry-140757) put the New Albany's reopening in November 2018. I gave the earlier pub dark windows and made up a paper notice on its doors. This building is closed in the game.
* The [former Telecom House](https://www.geograph.org.uk/photo/2931160) is now the Ramada. I used 58 metres from a [2017 planning comparison, p. 27](https://edemocracy.coventry.gov.uk/documents/g11194/Public%20reports%20pack%2013th-Apr-2017%2014.00%20Planning%20Committee.pdf#page=27) to anchor the skyline. Its floor spacing, ribs, board and exact position are estimated.
* The [theatre's heritage statement, §§3.2–3.11 and 3.16](https://www.albanytheatre.co.uk/wp-content/uploads/2025/09/Heritage-Statement-Albany-Theatre-24.02.23.pdf) describes the former Technical College. Count 27 bays on the Butts face, 19 around the corner and four pairs of Doric columns. I placed the theatre entrance in bay 16 on the shorter face, with the metal access ramp introduced in 2017. The [2016 Warwick study, p. 20](https://wrap.warwick.ac.uk/id/eprint/103944/7/WRAP-Albany-Theatre-development-culture-Coventry-Vickery-2016.pdf#page=20) confirms the Premier Inn occupied the upper floors by then. The three roundels stand in for carvings. I simplified the rear wings, hotel rooms, courts, drive, parking, railing fragments and temporary entrance. The apron is level. The ramp is scenery and its foot is the approach to the door. The other plots on this street have exterior models only.

These are procedural elevations from documentary evidence, fitted by eye. I used text and captions where image previews were unavailable. No property boundary, camera pose or building alignment here is a survey measurement.

## Rebuilding the map in a future pass

The existing graph folds the approach into Earlsdon Avenue North. It picks up Albany Road at (704, −5668), bends at (847, −5711) and goes straight to the ring. The real Albany Road is a separate arm of the clock island. It crosses under the railway and meets The Butts before the ring. The game preserves their visual sequence, with the college at the city end, at a much smaller scale. Broomfield Road here is only a short pedestrian cut. The broad paved forecourt stands in for the space outside the former college. Room remains beyond that and behind the tower for a later pass.

To restore the fifth arm, first survey the angle of Earlsdon Street south-west of the clock and lay out the separate approach along Albany Road. Set the railway crossing and Butts junction before retargeting the named road segments in `axis`. The local coordinate `u` runs along each segment towards town, `v` to the right. Move the college and its `atlas.albany.door` together. Keep the theatre pin, all existing stops, taxi drop-offs and saved player positions accessible. Then drive the 11 through in each direction and repeat the routing, clearance and guidance checks. The present work leaves road topology, moving traffic and buses unchanged.

## Checking the models

Load the scripts after game/leam.js in this order, game/earlsdon.js then game/albany.js. Run `node tools/check-albany.js` for the plots, neighbouring buildings, lane and foot clearances, theatre gate and repeatable generation across three distance levels. The optional `--browser` mode exercises four real WebGL views in local Chrome. Add `--bench` for warmed alternating draws with and without the Albany static model callbacks in those same cells. The timings include a synchronous one-pixel readback and exclude the game update. They cannot be converted into gameplay frame rates. See [the first readings](../chronicles/experiments/denby-timing.json).

The fixed views in [my diary](../chronicles/entries/denby1.md) can be checked with the installed capture tool.

```sh
tools/shoot approach 'view=849,-5714,1.082,-.155,15.35,.17,1,1&clean'
tools/shoot bridge 'view=650,-5540,.395,-.07,16.2,.14,1,1&clean'
tools/shoot cinema 'view=827.45,-5712.42,2.849,.213,15.94,.017,1,1&clean'
tools/shoot corner 'view=907,-5740,-.588,.138,15.41,.087,1,1&clean'
tools/shoot ramp 'view=937,-5771,2.101,.067,16.8,.121,1,1&clean'
tools/shoot college 'view=1011,-5746,4.143,.29,15.2,.076,1,1&clean'
```

## Timing correction and the second set of windows

The first `denby-timing.json` is preserved as recorded. I read the drawing buffer dimensions *before* resizing on a detail change. Its bridge and theatre size fields are stale. Both centres landed inside the frame and no GL error fired. The current [Albany probe](../tools/check-albany.js) now asserts the actual dimensions after drawing. Those early readings compare the old street with the same world minus its Albany callbacks. Do not use them to judge the window change.

For the [second pass](../chronicles/entries/denby2.md), I compared the static model callbacks from `3151b4b` against the new panes, drawn with the same launcher, simulation state, trees and lighting. I used three offline, headless Chrome launches with the previous house models loaded as a second set of drawing instructions. Each view had 10 discarded warm pairs then 32 measured pairs, plus two discarded and eight measured pairs that regenerated the affected cells. The latter includes the rest of each rebuilt cell. Both sides draw once and wait for a one-pixel readback. The first version to draw alternates every pair. This measures neither startup nor the whole game loop.

| Camera | Drawing buffer | Instanced triangles before → after | Calls before → after | Warm Δ ms | Rebuilt Δ ms |
|---|---|---:|---:|---:|---:|
| Afternoon | 1280 × 657 | 434,916 → 372,114 | 322 → 333 | −0.15 | −0.50 |
| Evening rain | 1280 × 657 | 444,461 → 394,545 | 352 → 364 | −0.30 | −0.50 |
| Bridge | 1024 × 526 | 136,316 → 123,990 | 137 → 148 | −0.10 | +0.05 |
| Theatre | 1792 × 920 | 501,442 → 463,928 | 396 → 400 | 0.00 | +0.20 |
| Paired doors | 1280 × 657 | 424,149 → 359,597 | 267 → 275 | −0.30 | −0.10 |

The table uses the conventional median of all paired differences, pooling the three runs. Negative favours the new model. The number of triangle submissions fell in all five scenes but the calls rose. Time varied considerably with background work on the Mac. Treat the small deltas cautiously. The glow behind the panes still uses the sash shader, the actual sills stay solid in the image, and the town behind you can still cast a shadow.

To repeat the experiment, put the original `game/albany.js` from commit `3151b4b` in `.work/albany/original.js` and run `node chronicles/experiments/denby-compare.js` from the project. Each run writes `.work/albany/pair.json`. In the [archived three passes](../chronicles/experiments/denby-frames.json), row order follows the table. Within each row, subtract the corresponding elements of `times[0]` from `times[1]` in both `warm` and `cold`. Per-pass summaries in the raw file use the upper middle element. The recipe assumes the same ordering of the 32 model callbacks. The in-game front-door captures use `tools/shoot doors 'view=862,-5726,5.76,.21,14.881,.12,1,1&clean'` in a separate copy for the visual comparison.

The [Butts pass](BUTTS.md) moved the Ramada to the opposite side of the road. The recorded comparisons above describe the earlier street. Replaying on the current game also changes the view of that site.
