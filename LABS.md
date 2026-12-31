# An afternoon of practicals

Six commissioned interiors replace the default academic layouts. All six retain their doors, map references and recordings from [the campus reel](FACULTIES.md). Go through the entrance in either view and follow the gold marks with F. Registration and recording ownership remain in `game/academic.js`. The later scripts replace the room's drawing, lights, collision list, height function as needed, and activities before `rooms.setup()`. Each static model is recorded on first visit. Moving equipment uses the same game clock as the player. The position of any apparatus and every teaching conversation are imaginary.

## Manufacturing and practical physics

- The [2016 WMG presentation, slide 10](https://technologyscotland.scot/wp-content/uploads/2016/05/Andy-Sellars-CSAC-TechScot-4.5.16.pdf#page=10) informed the IMC hall's green enclosed machines, high glazing and yellow floor lines. An [earlier manufacturing talk, p. 13](https://epc.ac.uk/uploads/2013/05/Dick-Elsy.pdf#page=13) depicts a car inspection. For both, the accessible evidence was the search index's description of the photograph. [Warwick's facility guide](https://warwick.ac.uk/fac/sci/wmg/about/location-facilities/international-manufacturing-centre/) identifies metrology and the Engineering Hall. The gantry load sign, robot sweep, roof profile, estate car and panel-gap tolerance are fictional.
- [Physics Spaces](https://warwick.ac.uk/fac/sci/physics/current/physicsstudentoffice/physicsspaces/) links the department to the Library bridge and locates the PLT at P3.35. [The first-year module list](https://warwick.ac.uk/fac/sci/physics/prospective/undergraduate_study/physics_courses/firstyrmodules/) names PX152. Both are later guides. The practical room is an interpretation. We couldn't establish which apparatus was in the laboratory during autumn 2018.
- F at the pendulums releases the wave or holds its half-way pattern. A small-angle model gives 12 through 26 oscillations per 36 seconds. It omits damping. The rear projector takes two signals in quadrature, with three selectable frequency pairs. The screen represents one second of trace.
- The real Digital Lab had an orange wall, glazed galleries, rooflights and colourful chairs, according to the figure descriptions in the [2012 CIBSE study, pp. 24–25](https://www.cibsejournal.com/archive/PDFs/CIBSE-Journal-2012-04.pdf#page=24). The [Student Office](https://warwick.ac.uk/fac/sci/wmg/study/masters-degrees/information-for-offer-holders/location/) is upstairs today. The route through the gallery and the tabletop model are original. The trial uses the game's Corporation Street signal locations. Its bus and light timings are fictional.

## Medical Teaching Centre

The [2014 open-day brochure, pp. 5–8](https://warwick.ac.uk/fac/sci/med/study/ugr/opendays/opendaybrochure030714.pdf#page=5) places reception, registration, a ground-floor theatre and an upstairs common room in the MTC. The lecture photograph's description guided the blue upholstery, stepped banks, timber treatment and ceiling projection. [The 2015 event, p. 6](https://warwick.ac.uk/fac/sci/med/study/ugr/opendays/22.06.15_open_day_brochure_-_interactive.pdf#page=6) describes the welcome team's yellow shirts, the Big Screen meeting point, the 12-minute walk up the hill and a cup of tea. [Warwick's room list](https://warwick.ac.uk/services/academicoffice/centraltimetabling/roominformation/vacationrooms/) identifies MD0.01.

The model has 120 places. I could not establish the historical capacity. The route through reception and up twelve steps to the back row is compressed. The upper common room is signposted scenery. A visitor in the back row has a question. F in the centre aisle changes the projection. There is no medical content in that exercise.

## Gibbet Hill ground floors

- The [Life Sciences induction guide](https://warwick.ac.uk/fac/sci/lifesci/study/pgt/induction/find/) names SLS main reception, its atrium, lower GLT2, GLT3, the café and BioMed Grid. It is a later guide. I omitted IBRB and used the lecture-theatre doors as scenery.
- [The Medical School’s spring 2006 newsletter, p. 4](https://warwick.ac.uk/fac/sci/med/research/ctu/news/news/newsletters/lwms06.pdf#page=4) describes the new BioMed Grid, including leather sofas, books, large screens and computers. [Its 2010 prospectus, p. 42](https://warwick.ac.uk/fac/sci/med/study/cpd/applying/prospectus/wms_cpd_bro_2010.pdf#page=43) places it on the ground floor. The study court is an interpretation of the landscaping proposed in 2006.
- [The café archive](https://warwick.ac.uk/services/foodgroup/eat-drink/cafe-gibbet-hill-archive-2/) locates Café Gibbet Hill on the ground floor of the Medical School. [The student handbook for 2014, p. 24](https://warwick.ac.uk/fac/soc/philosophy/intranets/postgraduate/induction/student_handbook_2014_-_student_life_at_warwick.pdf#page=24) names that café and a free tenth hot drink. The specific offer in October 2018 is uncertain. Try F at the coffee counter.
- [Warwick's art and nature walk, p. 8](https://warwick.ac.uk/services/art/sculpturepark/familyfun/art_and_nature_trail_2003.pdf#page=8) describes oak and ash, the muddy paths and the lakeside route into Tocil Wood. I invented the print workshop in the Life Sciences atrium. Use F by the stencils to print on the centre sheet. The choice, like the loyalty card, survives a save.
- Both rooms preserve the campus recording and noticeboard positions. The interior floor plans, dimensions, finishes, lighting and exhibits are artistic reconstructions. The balconies and courts are visible scenery only.

## Checks and camera marks

- `node tools/check-labs.js` checks the two robot link lengths in 240 poses, the release and half-way patterns, the projector choices, finite geometry for all six rooms and continuity of the MTC aisle.
- `node tools/check-labs.js --browser` opens the local launcher in installed Chrome with an isolated profile. It uses game fast travel between entrances, E for doors, a scripted walk inside each building, F and the numbered choices. It saves after leaving the last building and reads back all six entries. Append `--car`, `--walk`, `--wave`, `--trace` or `--factory` for an intermediate image in `.work/lab-walk`.
- `node chronicles/experiments/avery-wave.js` checks the position of the projected and tabletop buses at 3,000 instants. `node chronicles/experiments/finchl-walk.js` covers both outcomes in each of the two Gibbet buildings.
- The arrival photos use `tools/shoot entry 'room=WMG&at=0,2.05,3.14159,.09&clean'`. For Physics and Medical%20Teaching repeat with .02 instead of .09.
- `node chronicles/experiments/aster-bench.js` records four launches in the order original, revised, revised, original. The comparison omits the three new room scripts from two diagnostic copies of the launcher. No changes to the actual launcher or main save. See [the readings](chronicles/experiments/aster-doorways.json).

At 1280 × 657, Balanced, first person, each launch discarded seven warmup frames and timed 21 stationary renders per room with a one-pixel synchronising WebGL readback. Two medians per variant in milliseconds follow. This measures a render call and readback. It excludes updates, first entry, travel, frame pacing, app overhead and the display. Concurrent load varied, particularly in the back half. The results do not demonstrate a sustained frame rate.

| Door | Original parts | Revised parts | Original ms | Revised ms |
|---|---:|---:|---:|---:|
| IMC | 942 | 1,288 | 3.9 / 3.5 | 4.2 / 4.1 |
| Physics | 883 | 2,110 | 4.1 / 3.6 | 4.4 / 4.8 |
| Medical Teaching Centre | 901 | 1,698 | 3.3 / 4.2 | 4.4 / 4.9 |
| Digital Lab | 1,373 | 2,239 | 2.8 / 4.8 | 7.0 / 6.5 |
| Medical School | 901 | 1,635 | 2.7 / 7.6 | 5.4 / 6.3 |
| Life Sciences | 901 | 1,972 | 2.8 / 3.6 | 5.7 / 8.6 |

Further measurements should focus on Life Sciences and the Digital Lab over longer runs under quieter conditions.
