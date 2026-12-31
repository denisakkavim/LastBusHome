# Warwick · the walk to a nine o’clock

The Piazza sits between the Union and Warwick Arts Centre. Walk west for the buses, east for the Oculus, north round the Arts Centre for the Library. The buildings and their positions **in game** live in [campus.js](game/campus.js) and [central.js](game/central.js). They are a compressed interpretation of the area. These research notes cover details I could pin to the period and where I took liberties. No outside imagery, sound, models or fonts are part of this work.

## Reading the square

- The student paper [placed the Big Screen on Rootes in August 2018](https://theboar.org/2018/08/tv-at-warwick-uni-the-big-screen/). The installation supplier describes both [17.5 square metres and a 6.5 × 3 m wall](https://www.vtlgroup.co.uk/warwick.html). The numbers don't quite agree. I modelled a 5.58 × 3.11 m luminous panel with an additional bezel, close to 17.5 square metres in widescreen format. The [SU policy on the screen](https://democracy-files.warwicksu.com/council/Policy/Policy/Development%20and%20Environment%20Zone/115%20-%20A%20Better%20Piazza%20-%20Changes%20to%20the%20Big%20Screen.pdf) suggested a repeated ad. The 28-second loop, radio and club graphics and their timings are original.
- [Pre-repaint pictures of the Union](https://www.keim.com/fileadmin/content/Documents/Additional_brochures/EN-EN/Case_studies/Students__Union_Building__University_of_Warwick__Coventry__KEIM_Soldalit-ME_onto_painted_blockwork_.pdf#page=2) guided the white lettered tower, tiled strip, dark-framed café glazing and pale terrace rails. The contrast between concrete and copper follows [the architects’ project history](https://mail.e-architect.com/england/warwick-students-union). The seating, arcs in the paving and circulation gaps are scaled to our square. I kept the earlier game's saddle canopy as an interpretation of an event day. I couldn't verify a permanent installation in October 2018.
- [The 2018 undergraduate SU welcome guide](https://www.warwicksu.com/pageassets/your-union/how-the-su-works/publications-reports/UGWelcome-guide-2018-cropped.pdf#page=2) puts the grocery store under SU HQ. Our room and door are grouped with Rootes, a deliberate compression. The outside cafés are visual details. Curiositea and Costa do not have their own enterable rooms. [News of Costa's replacement](https://theboar.org/2019/08/pret-costa-piazza-cafe/) came in 2019.
- The [Arts Centre’s 2018–19 report, page 6](https://www.warwickartscentre.co.uk/download/file/NlFFb2lOUWtDSGhyM1RSVWVFbjNkUT09/Document-Annual-Review-Cover-Annual-Reports-2018-2019/#page=6) and [Estates project page](https://warwick.ac.uk/services/estates/our-campus/developments/arts-centre/) tell the story of 20:20. The green crane, scaffold, graphic panels and open box office evoke that transition. The precise stage of the steelwork in October is uncertain. The graphics are invented. The [White Koan had already left](https://theboar.org/2017/08/86364/).
- [The Oculus project account](https://www.neccontract.com/projects/the-oculus-university-of-warwick-uk), [the University's gallery](https://warwick.ac.uk/services/conferences/gallery/central-campus-venues/) and a [contemporary case study, page 29](https://pure.strath.ac.uk/ws/portalfiles/portal/113991159/The_Place_FBC_EC_17Jan17_FINAL.pdf#page=29) informed the stone flanks, glazed central face and curved timber grid. The model projects the existing roof profile over a new family of cross-braced ribs. The grid is a visual approximation.
- The Library grid develops the existing model of a 1960s block. See [the campus archive](https://warwick.ac.uk/services/library/mrc/exhibitions/exhibitionsonline/60th/). The [new bridge](CENTRAL.md) spans 25.5 game metres from the Library to Sciences. Its dimensions and detailing are interpretations. The route runs **under** it at ground level. You cannot walk on the elevated deck. [Committee minutes from February 2018, page 3](https://warwick.ac.uk/services/gov/committees/uhsec/safc/minutes/uhsc_minutes_1st_feb_18_confirmed.pdf#page=3) gave me the detail of the no-smoking notice.
- [A shelter supplier](https://www.externalworksindex.co.uk/entry/132163/Environmental-Street-Furniture/Shelters-and-cycle-parking-for-university-redevelopment/) describes five Regio bus shelters and a long cycle shelter. We kept our six signed bays around the existing playable bus stop. The bay numbers, spacing, bike positions and road geometry are approximations.

## Maintenance and tests

The launcher loads [piazza.js](game/piazza.js) after the world compiler. Geometry goes into the static cell cache via `world.feature`. Register solids once with `world.furniture` outside the detail callback. The screen draws from `game.time` with nine fixed label tiles and an eye distance cutoff. Passenger queues and timetables use `atlas.interchangeBays`. Any bench move needs a corresponding edit to the seated figures in [life.js](game/life.js).

Run `node tools/check-piazza.js` to sample the final approach to seven doors every ten centimetres, verify bay clearance and the animated screen, and regenerate central cells twice per detail setting. The wider checks are `node tools/check-rooms.js` and `node tools/check-atlas-world.js`.

Append one of these queries to the local HTML launcher for a repeatable first-person comparison.

| View | Query |
| --- | --- |
| Union | `?test=1&view=-1079,-4353,2.54,.20,14.2,.05,1,2&clean` |
| Rootes | `?test=1&view=-1091.1,-4352.4,3.61,.14,14.2,.05,1,2&clean` |
| Library | `?test=1&view=-1045.37,-4466.62,-1.21555,.13,15.2,.24,1,2&clean` |
| Library bridge | `?test=1&view=-1139.69,-4476.055,.855,.105,15.2,.24,1,2&clean` |
| Oculus | `?test=1&view=-972,-4339,.11,.205,14.2,.05,1,2&clean` |
| Arts Centre | `?test=1&view=-1116,-4341,.63,.325,15.39,.06,1,2&clean` |
| Bus road | `?test=1&view=-1137,-4305,.002,.12,14.2,.05,1,2&clean` |
