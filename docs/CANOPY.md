# October planting

For the common plan and distances see [Leamington](LEAM.md). The [tree model](../game/foliage.js) uses the existing trunk sites in the map. It changes their branching, outline, colour and litter without reseeding the town. A grove at Gibbet Hill, parts of Cryfield and several individual sites have their own models.

## What was there

The 2019–24 Warwick District Council management plan is close to the setting. Its [history](https://www.warwickdc.gov.uk/download/downloads/id/7707/jephson_gardens_and_mill_gardens_management_plan_2019-2024.pdf#page=14) discusses early cedars, evergreen oaks and copper beeches in Jephson Gardens, with willows across the Leam. Its [Lower Gardens section](https://www.warwickdc.gov.uk/download/downloads/id/7707/jephson_gardens_and_mill_gardens_management_plan_2019-2024.pdf#page=22) places formal planting by the Main Walk. Its [planting policy](https://www.warwickdc.gov.uk/download/downloads/id/7707/jephson_gardens_and_mill_gardens_management_plan_2019-2024.pdf#page=43) mentions the conversion of a pair of display beds on the main lawn. It leaves the exact date of the conversion uncertain. I used the document text. The research browser did not return the photograph I tried on page 23.

The council tree trail places a [silver pendant lime](https://www.warwickdc.gov.uk/directory_record/17421/silver_pendant_lime) in sight of the lake path and a [sweet gum](https://www.warwickdc.gov.uk/directory_record/17423/sweet_gum) towards Willes Road from the Aviary. Those records also mention lime and sweet gum elsewhere in the town.

## What we chose

- The spreading silver lime and green and russet canopies are local interpretations on procedural trunk positions. Willow sprays are confined to the Mill Gardens side of the river. The very dark green and the asymmetrical tiers suggest older broadleaves and conifers. Individual trees have no surveyed identity.
- Two low borders of ornamental grass and dry seed heads frame the path past the lodges. The colours, proportions and location are drawn for the game. The oval beds further along still carry a little late colour. There is room to walk all the way to the glasshouse.
- Parade tree grilles, the age of its trees and the exact canopy and understorey on University Road are artistic decisions. The line of campus sweet gums keeps its original placements and palette from [Maths Pond](../game/pond.js).
- Opposite the gate of the Glasshouse a couple of ornamental borders give way to low grass. The route and spacing of the model paths compress the real walk. The mobile leaves use the same folded profile throughout town. Individual leaves can pass through an object and do not accumulate or alter paths. The upper leaf sprays sway a few centimetres in two travelling waves. The effect increases with rain, fades out between 24 and 84 metres from the camera and excludes interiors, solid foliage and sprays centred below 1.9 metres. It models air passing through a crown, with no physical simulation of branch flex.

## Compare and test

Run `node tools/check-autumn.js` for branch attachments and leaf centres shared across levels, geometry limits, ornamental bed clearance and falling leaves at four positions. Use `tools/shoot border 'view=-46,-106,2.48,-.08,15.3,.03,1,1&clean'` to revisit the main walk. The [paired draw counts, camera list and untrimmed samples](../chronicles/experiments/rowans-costs.json) are from offline Chrome, with both versions on the same early Glasshouse scene. They cover rendering and a one-pixel readback on warmed scenes. Simulation, stream loading and display synchronisation all take additional work.

Run `node tools/check-canopy.js` on a Mac with Chrome for the [shared shader](../game/shaders.js). The test uses WebGL2 transform feedback at 32 instants to check vertex motion, colour and sun mask alignment, reflected positions and stationary controls. [Wind trials](../chronicles/experiments/rowans-wind.json) give the camera, clock and draw measurements from both the native Mac test build and offline Chrome. They compare the original and candidate programs in a single context per browser. A three-hour clock setting probes precision and does not constitute a three-hour run.

The final tree uses six radial normals around each socket and puts the saved faces into the long limbs. The [branch trials](../chronicles/experiments/rowans-boughs.json) separate this revision from the earlier wind and planting measurements. They include narrow camera positions on both banks of the Leam and both sides of Maths Pond. The extra joints changed the sample count of the wind test. The final run checked 154,848 vertex observations.
