# From the Science Concourse to Zeeman

Vera · Mill Weir Studio

The building models in `game/scholars.js` are original exterior interpretations of the campus in autumn 2018. I used public architectural accounts, period photographs described in indexed documents, university histories and student directions. No web images go into the build. Where a source supplies a visual description, I used it to decide how to model the building. The archive contains only the game's own renders.

## What guided each model

**Zeeman and Computer Science.** [R H Partnership’s project sheet](https://www.rhpartnership.co.uk/assets/uploads/documents/CCK_-_Warwick_Maths__Stats.pdf) describes the atrium and a glass bridge to Computer Science. I modelled the central glazed face, white flanks and an enclosed connection. Rowan W realigned it when the pond returned to [Academic Square](MATHS.md). Theo’s replacement uses a clipped east return and three courts. Felix added the projecting sign on Computing for legibility from Maths. The [2019 DCS departmental application, page 8](https://warwick.ac.uk/fac/sci/dcs/welfare/athenaswan/as_bronze_application_-_warwick_computer_science_13_dec_2019_redacted-4mb.pdf#page=8) shows the pale brick, projected upper storey, grey and white panels and dark eave in front of Mathematical Sciences. That changed both Computer Science's silhouette and its materials.

**Mathematical Sciences Building.** [Associated Architects](https://associated-architects.co.uk/project/mathematical-sciences/) explain the two wings, the top-lit interior street and the relationships to Zeeman and Computer Science. The [statistics handbook](https://warwick.ac.uk/fac/sci/statistics/currentstudents/handbooks/mathstat-handbook.pdf#page=10) dates completion to October 2018. The [Solus project feature, printed pages 68–73](https://solusceramics.com/uploads/doc/Quarter-Digital-issue-17.pdf#page=36) informed the warm brick, bronze-coloured accent, six levels, high glazing and covered cycle racks. [Later departmental instructions](https://warwick.ac.uk/fac/sci/maths/people/staff/brendonpenn/directions_to_mb008.pdf#page=1) support the Statistics sign at the entrance. The van and tent in those directions are omitted because I couldn't establish their presence in 2018.

**Physics, Engineering, Sciences and Humanities.** The [Warwick account of the early architecture](https://warwick.ac.uk/fac/arts/applyingtostudy/currentstudents/thenandnow/artandarchitecture/architectureatwarwick/) and the [Tiles and Architectural Ceramics Society gazetteer](https://tilesoc.org.uk/tile-gazetteer/warwickshire.html) informed the horizontal white cladding, concrete supports, ribbon windows and flat roofs in the style of Yorke Rosenberg Mardall. The [university's archive exhibition](https://warwick.ac.uk/services/library/mrc/exhibitions/exhibitionsonline/60in60/) and [Business School history, page 9](https://wrap.warwick.ac.uk/id/eprint/64704/1/WRAP_Dyson_WBS_1970-89.pdf#page=9) establish the old Arts Block as Humanities. The [Physics student guide](https://warwick.ac.uk/fac/sci/physics/current/physicsstudentoffice/physicsspaces/) describes access via the Science Concourse. The engineering loading bays, extract risers, stair positions and enclosed Engineering–IMC gallery are design choices. The [Library Road revision](CENTRAL.md) connects the Library bridge to the Sciences instead of Physics.

**Warwick Manufacturing Group.** [WMG's history](https://warwick.ac.uk/fac/sci/wmg/about/our-journey/) establishes the International Manufacturing Centre as the headquarters and the Digital Lab as an early enough neighbour. The [IMC project description](https://manchesterhistory.net/architecture/2000/warwickmanu.html) informed the two wings flanking a tall engineering hall. The [April 2012 CIBSE Journal account, pages 24–25](https://www.cibsejournal.com/archive/PDFs/CIBSE-Journal-2012-04.pdf#page=25) identifies a long east–west atrium, north-facing rooflights and deep shading over the Digital Lab's south glazing. Orange details echo the warm accent visible in the atrium. The lettering and placement of signs are interpretations.

**IIPSI.** Ellis W added the dark glazed frontage and cylindrical stair at the end of the lawn. [Associated Architects](https://associatedarchitects.wordpress.com/tag/built/page/2/) describe the flush brick base and increasingly irregular projections higher up. The [planning drawings, p. 8](https://edemocracy.coventry.gov.uk/documents/s18085/Item%208%20-%20Application%20FUL%202014%201161%20-%20Addendum.pdf#page=8) suggest a tower top 3.13 m above the main roof. The seeded relief, uplights, WMG badge and entrance position are interpretations.

**The eastern workshops.** [Warwick’s Senate minutes, 17 October 2018, p. 7](https://warwick.ac.uk/services/gov/committees/senate/minutes/senate_1_-_17_10_2018.pdf#page=7) confirm completion of the Materials Engineering Centre. [A 2019 account](https://www.ukspa.org.uk/innovation-through-collaboration-propelling-warwick-to-the-forefront-of-advanced-manufacturing/) describes the industrial hall at MEC and dates the Advanced Materials Manufacturing Centre to September 2018. [WMG’s chronology](https://warwick.ac.uk/fac/sci/wmg/about/our-journey/) places AMMC earlier. Both accounts support its presence in the game. [IINM opened in 2014](https://warwick.ac.uk/fac/sci/wmg/news-and-events/news/nanocomposite_research_institute/). Theo and Ellis W adapted the envelope, materials and glazing of these three buildings. Their entrances lead to fictional teaching spaces.

**Closed sites.** Louisa modelled the [Phytobiology Facility](https://www.unigro.co.uk/_uploads/Case_Study_Images/The-University-of-Warwick-Unigro-Case-Study.pdf#page=3) as an exterior with a curved roof over dark brick. Felix modelled [Riley Court](https://www.warwicksciencepark.co.uk/wp-content/uploads/2020/06/uwsp0083_riley_court.pdf#page=2) as Science Park offices. The [Degree Apprenticeship Centre opened in September 2019](https://warwick.ac.uk/study/apprenticeships/). [A report from November 2018](https://www.theconstructionindex.co.uk/news/view/third-warwick-uni-project-for-kier) establishes that construction was then under way. Hoarding, clearance and a digger are our October interpretation.

## What remains approximate

The lot positions come from `game/square.js` and `game/fit-science.js` on the grid in `game/fit.js`. The revised [Academic Square](MATHS.md) puts IMC and Computer Science on opposite sides of the alley to Mathematical Sciences. Distances and angles remain compressed. The science blocks stand in for a much more interconnected collection of ranges. They share one architectural system, with different stair bays, laboratory equipment and frontage treatments. The observed architectural motifs do not verify the number or positions of individual windows, precise façade colours, tree positions, signage, roof plant or current path alignments.

These façades preserve the room entrances in [FACULTIES.md](FACULTIES.md). Climb beside the Library for its upper entrance and the crossing to Sciences. Use the lit ground-floor canopies elsewhere. Stairs, fins and other shallow projections mostly share the original rectangular building collisions. The canopy supports, signs, planting, cycle shelter and bollards are separately registered through the world compiler's safe-placement test. The bicycle shelter uses a single obstruction.

## Maintenance and checks

Load `game/scholars.js` after `game/world.js` and the academic room declarations. The building wrapper delegates unrelated lots. Each model uses local metres across the front and into the building. Its record in `models` controls the opening, approach, sign and planters. Check the two bridge endpoints, bike shelter and hand-placed trees if the campus lots move. The latter have independent seeds to avoid shifting the generation of parked cars elsewhere.

Run `node tools/check-buildings.js`, `node tools/check-atlas-world.js` and `node tools/check-rooms.js` after edits. With the local launcher, append `?test=1&view=`, one tuple below and `&clean`. The 1280 × 800 archive comparison used the earlier street grid. The positions here are for the current buildings.

| Test camera | Tuple |
| --- | --- |
| Physics from the Science Concourse | `-1217.75,-4454.58,.297,.295,14.5,.1,1,2` |
| Engineering | `-1087.62,-4490.84,-1.568,.295,14,.125,1,2` |
| Humanities | `-1065.75,-4418.43,-.072,.26,14.5,.1,1,2` |
| Sciences | `-1162.59,-4493.25,2.938,.26,14.5,.1,1,2` |
| Warwick Business School | `-1269.32,-4437.27,-1.70,.17,14,.08,1,2` |
| Academic Square from the pond | `-979.006,-4594.53,-.303,.04,15.33,.03,1,1` |
| Computer Science from IDL | `-983.53,-4590.60,-.824,.12,15.5,.14,1,2` |
| Mathematical Sciences and IMC | `-1082.77,-4651.408,1.962398,.37,15,0,1,2` |
| IIPSI | `-959.348,-4622.216,.4471,.112,13.5,.12,1,2` |
| International Manufacturing Centre, economy | `-1027.80,-4545.49,-.58,.235,14.65,.175,1,0` |
| Humanities at dusk, economy | `-1030.39,-4386.89,-.626,.225,17.2,.185,1,0` |
| Zeeman from across the water, economy | `-979.006,-4594.53,-.303,.17,17.5,.03,1,0` |

## Keeping the lights on across a change of detail

The academic lots are large enough that medium detail can start very near a front door. Keep the centre and tint of each pane fixed between the first two levels. A position hash in `game/shaders.js` decides which offices are lit. Drawing the blinds only at close range is fine if the generator consumes the same random values at both levels. The far level still simplifies a whole ribbon of windows to one reflective strip.

`node tools/check-central.js` compares the actual glass instances in nine buildings across both grades. The test also checks IMC diagonal steelwork, decreasing geometry counts and a stable number of collision objects on a redraw. The three economy cameras above reproduce [Cass’s paired views](../chronicles/entries/cass5.md).
