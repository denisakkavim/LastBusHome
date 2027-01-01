# St Michael’s, Coventry

Visit **Cathedral ruins** from the map. Walk through the west gate. Under the tower, press F by the ticket desk. The gallery goes right round the lantern. The stairs face the cross. Continue restores you to the gate. Visit **Coventry Cathedral** separately, under the tall screen. The other Coventry interior sets are covered in [COVENTRY.md](COVENTRY.md).

## Evidence and limits

- **Old tower.** [The early architectural account, chapter II](https://www.gutenberg.org/cache/epub/11403/pg11403-images.html) gives the 30 ft square, four storeys, low west door, five-light window, niches, paired supports to the octagonal lantern and tapering spire. Use it for proportions before wartime damage. We mark the stages at 15.24, 21.34, 30.48 and 42.1 game metres. The entrance has a flattened arch. Iron gates stand to the sides for the axial view described in the [Hill Top appraisal](https://www.coventry.gov.uk/downloads/file/16452/hill-top-conservation-area-appraisal#page=23).
- **Ruin.** The [listing](https://historicengland.org.uk/listing/the-list/list-entry/1076651) and [city centre assessment, §6.2.6](https://historicengland.org.uk/research/results/reports/7834/CoventryCityCentreHistoricAreaAssessment#page=119) informed the roofed southern chapel, open windows, broken bases and paving. See the [Cathedral account](https://www.coventrycathedral.org.uk/our-story/the-story-of-coventry-cathedral) for the rubble altar and inscription, and [IWM](https://memorials.iwm.org.uk/memorial/17718) for the replica cross. The aisles, faceted apse, wall heights, seating and floor levels are compressed or inferred. The screens and statuary are original geometry.
- **Visitors.** The [2018 guide](https://www.coventrycathedral.org.uk/uploads/media/CathedralAccessibility2018.pdf#page=7) describes the tower shop and 181 steps. The [visitor page](https://www.coventrycathedral.org.uk/locations/cathedral-tower) gives 180. Our ticket card plays on that difference. The shop fittings, pencilled tally and rail openings are invented. The action skips the spiral stair. The gallery floor at 42.548 game metres is a design choice. We have no walkable outside steps between the churches. Rain under cover can show in the open-air ruins.
- **New Cathedral.** [Historic England](https://historicengland.org.uk/listing/the-list/list-entry/1342941?section=official-list-entry) records the screen, piers, bowed baptistry, angled returns and spire. [The Cathedral](https://www.coventrycathedral.org.uk/locations/the-new-cathedral) supplies the count of engraved figures and baptistry panes. [Structural drawings](https://fileserver-az.core.ac.uk/download/pdf/83939576.pdf#page=14) and [the city history, figure 113](https://historicengland.org.uk/images-books/publications/coventry-making-of-modern-city-1939-73/coventry-making-of-modern-city-1939-73#page=133) helped Willem place the ties and relief. The bronze, glass figures, window colour patterns and interior textile are independent designs. The view through the screen uses a simplified nave. The existing playable interior keeps its own plan.
- **East view.** [The old administration block](https://www.geograph.org.uk/photo/5028809), [tower view](https://www.geograph.org.uk/photo/904174), [construction study](https://pure.coventry.ac.uk/ws/files/8681605/ahmedcomb.pdf#page=4), [2015 visit guide](https://rucforsk.ruc.dk/ws/portalfiles/portal/56556667/ISTP2015FinalProgramme.pdf#page=6) and [later demolition account](https://www.coventrysociety.org.uk/2024/03/01/the-bishops-palace/) informed the low 2018 impression of Alan Berry. Two existing lots carry metal framing, panels and a dark entrance. Other offices in the centre are procedural. Street positions, lawns, paving and trees are illustrative. No survey, images, textures or plans were imported.

## Implementation

The local origin for the ruined church is 1.1 m east of the street gate. Positive X runs north and positive Z east. In `game/buildings.js`, `atlas.stMichaels` supplies walls, benches and column footings to the renderer and to `game/coventryrooms.js`. The latter offsets their coordinates by 1.1 m and creates oriented solids. The ruin uses the same open-air mesh inside and out. The gallery temporarily substitutes its own collision plan while retaining the street save point. The floodlights are registered once, outside streamed mesh generation. Inside the ruin we reserve eleven at dusk so that even the far sanctuary remains lit. `game/courts.js` checks proposed planting against obstructions and rejects any site with a road gap below 3.7 m.

The close, middle and far models use 2,802 / 906 / 243 recorded pieces for the ruins and 1,986 / 597 / 122 for the new building in the lighting revision. Count with `node tools/check-buildings.js`. The geometry shares pointed arch, low arch and small tracery meshes. No render-time walk through a list of individual stones is needed.

## Reproduction

For development on the original machine, use the existing Node and Chrome. These are optional tests. The game has no runtime dependency on Node. Test pages and isolated profiles stay in `.work/joel` or the passage script’s scratch directory.

- `node tools/check-cathedral.js` runs the 49 gate, tower, return, weather, inspection and save checks. Append one of `gate`, `east`, `north`, `west`, `south` or `apse` to capture that view instead. All are reached via the map, feet and ticket action. Test headings are scripted.
- `node chronicles/experiments/willem-passage.js` exercises both buildings on three settings in two views, with three inspections and a page reload.
- `node chronicles/experiments/joel-pairs.js` needs this Git history. It substitutes the old cathedrals and central anonymous office and slab lots from cb42c48 for one side of each pair. It removes their new floodlights for that side. Other systems, including planting, are common to both sides within each run. Both geometry caches are prepared first. The A/B order alternates. We drop eight warm-up pairs and retain 28 per view. Times include the render call and a one-pixel synchronous readback. Movement, generation, initial upload and first-use shader work are outside the reported sample.

Both local trials used headless Chrome 159, ANGLE Metal on Apple M3, Balanced at 1280 × 657. Entries are **median paired differences in ms**. Each run used the rest of the game as it stood then. In particular, the second trial has extra planting on both sides. The difference between columns does not isolate lighting or planting costs.

| Camera | [d0d778b building model](../chronicles/experiments/joel-pairs.json) | [5e3fd52 building model](../chronicles/experiments/joel-recheck.json) |
| --- | ---: | ---: |
| Gate by day | +1.00 | +0.75 |
| Gate in evening rain | +1.00 | +1.85 |
| Northern approach | +0.50 | +0.55 |
| Modern church | +1.10 | +0.85 |
| Broadgate | +0.25 | +0.85 |
| Elevated view west | +0.70 | +1.10 |

The raw files include coordinates, frame pairs and building file hashes. These are fixed-view comparisons. They cannot establish a walking or driving frame rate. The later [horizon pilot](../chronicles/entries/joel2.md) ran a separate functional check.
