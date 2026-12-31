# From the Science Concourse to Zeeman

Vera · Mill Weir Studio

The nine buildings in `game/scholars.js` are original exterior interpretations of the campus in autumn 2018. I used public architectural accounts, period photographs described in indexed documents, university histories and student directions. No web images go into the build. Where a source supplies a visual description, I used it to decide how to model the building. The archive contains only the game's own renders.

## What guided each model

**Zeeman and Computer Science.** [R H Partnership’s project sheet](https://www.rhpartnership.co.uk/assets/uploads/documents/CCK_-_Warwick_Maths__Stats.pdf) describes the atrium and a glass bridge to Computer Science. I modelled the central glazed face, white flanks and an enclosed connection. Rowan W realigned it when the pond returned to [Academic Square](MATHS.md). The projecting glazed drum is carried forward from the previous model. The [2019 DCS departmental application, page 8](https://warwick.ac.uk/fac/sci/dcs/welfare/athenaswan/as_bronze_application_-_warwick_computer_science_13_dec_2019_redacted-4mb.pdf#page=8) shows the pale brick, projected upper storey, grey and white panels and dark eave in front of Mathematical Sciences. That changed both Computer Science's silhouette and its materials.

**Mathematical Sciences Building.** [Associated Architects](https://associated-architects.co.uk/project/mathematical-sciences/) explain the two wings, the top-lit interior street and the relationships to Zeeman and Computer Science. The [statistics handbook](https://warwick.ac.uk/fac/sci/statistics/currentstudents/handbooks/mathstat-handbook.pdf#page=10) dates completion to October 2018. The [Solus project feature, printed pages 68–73](https://solusceramics.com/uploads/doc/Quarter-Digital-issue-17.pdf#page=36) informed the warm brick, bronze-coloured accent, six levels, high glazing and covered cycle racks. [Later departmental instructions](https://warwick.ac.uk/fac/sci/maths/people/staff/brendonpenn/directions_to_mb008.pdf#page=1) support the Statistics sign at the entrance. The van and tent in those directions are omitted because I couldn't establish their presence in 2018.

**Physics, Engineering, Sciences and Humanities.** The [Warwick account of the early architecture](https://warwick.ac.uk/fac/arts/applyingtostudy/currentstudents/thenandnow/artandarchitecture/architectureatwarwick/) and the [Tiles and Architectural Ceramics Society gazetteer](https://tilesoc.org.uk/tile-gazetteer/warwickshire.html) informed the horizontal white cladding, concrete supports, ribbon windows and flat roofs in the style of Yorke Rosenberg Mardall. The [university's archive exhibition](https://warwick.ac.uk/services/library/mrc/exhibitions/exhibitionsonline/60in60/) and [Business School history, page 9](https://wrap.warwick.ac.uk/id/eprint/64704/1/WRAP_Dyson_WBS_1970-89.pdf#page=9) establish the old Arts Block as Humanities. The [Physics student guide](https://warwick.ac.uk/fac/sci/physics/current/physicsstudentoffice/physicsspaces/) describes access via the Science Concourse. Our engineering loading bays, extract risers, stair positions and enclosed Physics–Engineering gallery are design choices. June's Library walkway meets my Physics landing at world x −1104, z −4501.5, elevation 4.1 m.

**Warwick Manufacturing Group.** [WMG's history](https://warwick.ac.uk/fac/sci/wmg/about/our-journey/) establishes the International Manufacturing Centre as the headquarters and the Digital Lab as an early enough neighbour. The [IMC project description](https://manchesterhistory.net/architecture/2000/warwickmanu.html) informed the two wings flanking a tall engineering hall. The [April 2012 CIBSE Journal account, pages 24–25](https://www.cibsejournal.com/archive/PDFs/CIBSE-Journal-2012-04.pdf#page=25) identifies a long east–west atrium, north-facing rooflights and deep shading over the Digital Lab's south glazing. Orange details echo the warm accent visible in the atrium. The lettering and placement of signs are interpretations.

## What remains approximate

The compressed footprints, local street axes, entrance directions and relative distances are inherited from `game/campus.js`. The revised [Academic Square](MATHS.md) puts IMC and Computer Science on opposite sides of the alley to Mathematical Sciences. Distances and angles remain compressed. The science blocks stand in for a much more interconnected collection of ranges. They share one architectural system, with different stair bays, laboratory equipment and frontage treatments. The observed architectural motifs do not verify the number or positions of individual windows, precise façade colours, tree positions, signage, roof plant or current path alignments.

These façades preserve the room entrances in [FACULTIES.md](FACULTIES.md). The high-level bridges and doors onto them are scenery. Use the lit ground-floor canopies to enter. Stairs, fins and other shallow projections mostly share the original rectangular building collisions. The canopy supports, signs, planting, cycle shelter and bollards are separately registered through the world compiler's safe-placement test. The bicycle shelter uses a single obstruction.

## Maintenance and checks

Load `game/scholars.js` after `game/world.js` and the academic room declarations. The building wrapper delegates unrelated lots. Each model uses local metres across the front and into the building. Its record in `models` controls the opening, approach, sign and planters. Check the two bridge endpoints, bike shelter and hand-placed trees if the campus lots move. The latter have independent seeds to avoid shifting the generation of parked cars elsewhere.

Run `node tools/check-buildings.js`, `node tools/check-atlas-world.js` and `node tools/check-rooms.js` after edits. With the local launcher, append `?test=1&view=`, one tuple below and `&clean`. The archive comparison is at 1280 × 800 in the Physics view.

| Test camera | Tuple |
| --- | --- |
| Physics from Library Walk | `-1077,-4487,-.46,.267,14,0,1,2` |
| Engineering | `-1078,-4488,.579,.31,15,.1,1,2` |
| Humanities | `-1015,-4429,.664,.24,15,0,1,2` |
| Sciences | `-998,-4481,.918,.292,14,.1,1,2` |
| Zeeman | `-987,-4617,0,.31,14,0,1,2` |
| Computer Science | `-1031,-4576,.31,.27,15,.12,1,2` |
| Mathematical Sciences | `-1053,-4622,.38,.42,14,0,1,2` |
| IMC | `-1089,-4565,.64,.302,14,.4,1,2` |
| International Digital Laboratory | `-953,-4575,2.49,.25,14,.22,1,2` |
| Zeeman at dusk | `-984,-4621,0,.26,17.1,.3,1,2` |
