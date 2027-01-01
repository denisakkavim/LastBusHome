# Hillfields · the walk to Kasbah

From the 11 terminus at **Pool Meadow**, head north under the concrete deck. White Street bends right past Swanswell Pool on the left and the bus garage on the right. Continue through the lights to **Primrose Hill Street**. Look left opposite the academy. The illuminated sign and two lanterns identify the former cinema. The evening queue has a physical barrier. Walk around its end to the door.

The map also accepts **Kasbah**, **Colly** and **Colosseum**. The approach connects to the Ring Road from both White Street and the compressed Vine Street return. [Inside the club](KASBAH-INSIDE.md) covers the playable rooms.

## Evidence

- The [venue](https://www.kasbahnightclub.com/) gives the street address. [Cinema Treasures](https://cinematreasures.org/theaters/15738) identifies the Globe on Primrose Hill Street. The design uses its pilasters, pediment and stepped upper profile. Min compared a [day view](https://www.pinterest.com/pin/kasbah--567453621781193761/) with a [lit view](https://www.skiddle.com/whats-on/Coventry/Kasbah/Day-Fever/41235612/). Neither proves precisely which sign was up in October 2018.
- [Walking directions to the Vine Street archive](https://www.s-r-s.org.uk/archives.php/Downloads/membsubs.php?colourset=srscolour2) supply the order of the viaduct, pool, garage, lights, academy and traffic calming. [Streetlist](https://www.streetlist.co.uk/cv/cv1-5/primrose-hill-street) places Primrose Hill Street between White Street and the Victoria Street and Vine Street end. The [street inventory](https://streetinfo.co.uk/coventry/coventry/primrose-hill-street) estimates its length at about 142 metres. [Mapcarta](https://mapcarta.com/W209355096) places the club east of the park and northeast of the cathedral.
- [Coventry City Council](https://www.coventry.gov.uk/swanswellpark) describes the old mill site and the garage by the pool. Its [2012 regeneration report](https://www.coventry.gov.uk/downloads/file/4763/citivision_march_2012.pdf#page=10) dates the new academy to 2011. A [December 2018 student account](https://thetab.com/2018/12/08/lets-be-real-the-kasbah-refurb-is-utter-shit-warwick-31774) describes the refurbished venue. The [roof terrace](https://theboar.org/2023/10/kasbah-set-to-open-new-roof-terrace/) came later and is omitted.

## Interpretation

`game/primrose.js` extends the hand-drawn graph with a 145-game-metre Primrose Hill Street. The queue appears from 19.00 to 04.00, with its longest line from 21.00 to 01.00. These times, the side streets, simplified bend of the Vine Street return, surrounding buildings, garage doors, speed cushions, planted island and shoreline are artistic choices. The raised deck is scenery. Drive on the existing at-grade Ring Road circuit. Speed cushions are road markings and shallow models only. The academy and garage are exteriors. The club has a level forecourt for play.

`game/colly-front.js` uses an original procedural model with the earlier lanterns and a hybrid blue and white sign. Neither the site nor this characterisation of student nightlife is a survey. Reference pictures are absent from the game.

## Regression views

Run `node tools/check-primrose.js` after changes to the road graph, entrance or barrier. Check full route, interior and vehicle integration with `tools/verify data`. Revisit the approach with these local cameras.

```sh
tools/shoot viaduct 'view=1587,-6223,-.06,.02,16.4,.17,1,1&clean'
tools/shoot poolside 'view=1610,-6324,.88,.025,16.4,.17,1,1&clean'
tools/shoot primrose 'view=1720,-6377,1.4,.07,16.4,.17,1,1&clean'
tools/shoot line 'view=1757,-6394,.44,.18,21.2,.37,1,1&clean'
```
