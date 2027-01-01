# Coventry, Spon Street and Court 7

Denby R · 31 December 2026 · [Street and pocket watch](../game/spon.js) · [Church and school](STJOHN.md) · [Croft Road](CROFT.md)

## What the player can do

Cross the game’s Croft Road at the west end of Lower Precinct. Turn right, then left between the two pale timber-framed buildings. Walk out towards the ring road, past the split in the north row facing St John’s. Look for a little black sign above the passage on the opposite side. This is Court 7. You can walk under the watch and turn left to return along the back of IKEA. The hands on the two faces follow game time. In dry weather there are people on the two benches at different hours.

These are exterior models. The churchyard and alley are accessible. The shops, pubs, church, old school, hospital and museum have no playable interiors. The street is a short walk without simulated traffic, a routed destination or an underground connection across the ring.

## What I could establish

* The [city area assessment, §5.2.4.2](https://historicengland.org.uk/research/results/reports/7834/CoventryCityCentreHistoricAreaAssessment#page=61) identifies the close studding, projecting upper floors and the exceptional hall house at 11–12. [Historic Coventry’s walk along the south side](https://www.historiccoventry.co.uk/tour/content.php?pg=spon-st-left) records the twin gables of 14–15, the moved timber house at 16 and the order of the old inns. [Historic England’s listing for the pair](https://historicengland.org.uk/listing/the-list/list-entry/1076602) supports three upper casements, plaster infill and tile.
* The [Old Windmill entry](https://historicengland.org.uk/listing/the-list/list-entry/1342948) describes a rendered frontage with two upper windows, three below, a projecting first floor and timber fascia. The small painting of the mill, hanging baskets and dark green paint are mine. I simplified the folding door.
* [The north side](https://www.historiccoventry.co.uk/tour/content.php?pg=spon-st-right) includes another hall house, a three-storey merchant building moved from Much Park Street and a later revival of the timber style at 181. The [1979 photograph’s description](https://www.geograph.org.uk/photo/3423201) places the merchant building at 163–4 and distinguishes 166 from it. [Turmeric Gold](https://www.turmericgold.co.uk/about-us/) reproduces a 2004 press report placing the restaurant in Spon Street. I used the [street directory](https://www.streetlist.co.uk/cv/cv1-3bb) for its door number.
* The local pub records place [Truth & Alibi at the former Green Dragon from 2017 to 2019](https://www.coventrypubhistory.co.uk/main/pub.php?pg=green_dragon_spon), [Samoan Joe’s at 18 from 2015 to 2023](https://www.coventrypubhistory.co.uk/main/pub.php?pg=shakespeares_head_spon) and [Arabella at 181 from 2016](https://www.coventrypubhistory.co.uk/main/pub.php?pg=arabella). They inform the signs. The student gig poster, colours, shutters and lights are period inventions. No actual performance or opening hours are implied.
* The [museum’s account](https://www.coventrywatchmuseum.co.uk/page-2) places it behind the former Shakespeare, on the south side. A [council report from 2010](https://edemocracy.coventry.gov.uk/Data/Planning%20Committee/201008191400/Agenda/07%20-%20Application%20R%202009%200455%20-%2022%2C%2023%20and%2024%20Court%20Number%207%20Spon%20Street.pdf#page=1) describes three surviving cottages and shared access.

## What I changed

The model uses 13 main plots in about 100 game metres. I compressed several addresses, omitted some and retained a clear view of Lou E’s interpretation of St John’s between two ranges. I fitted the rows to the existing route graph. The east end feeds towards Croft Road as named in this game. The ring is at street level. Spon Street itself is drawn without adding drive edges. The building depths, upper rooms, shop fittings, roof pitches, bench positions, lamps and land behind both rows are invented. Court 7 has two short brick returns, a passage open at the back and a two-faced pocket watch that I added as a wayfinding sign. The real court and link to the museum differ.

## Checks and repeatable cameras

`node tools/check-spon.js` tests the two watch faces, locations, collision, generated geometry and 7,525 samples of the walk and roadway. Add `--browser` to exercise held forward movement in the offline game for an eleven-camera loop from Lower Precinct. Add `--timing` as well for alternating comparisons of the static church, trees and street. See also `node tools/check-stjohn.js`.

In the [measured private build](../chronicles/experiments/denby-walk.json) each view had six warm-up pairs and 23 timed pairs at 1280 × 657 in Chrome. Across 253 pairs, the median difference for drawing the two sites together was +0.90 ms. The largest number of additional instances submitted across render passes was 4,053. The same sky, people, shadows from other objects, clock hands and vehicles were present on both sides. The protocol switches the sites’ static model callbacks and waits for a pixel readback. It excludes updating the simulation and preparing the visible lists. This is a local comparison, unsuitable for an FPS claim.

```sh
tools/shoot precinct 'view=1109,-5940,-1.55,.012,15,.04,1,1&clean'
tools/shoot passage 'view=1023,-5927.2,.005,.267,15.4,.12,1,1&clean'
tools/shoot gables 'view=1084,-5949,-1.565,.106,15.25,.06,1,2&clean'
tools/shoot court 'view=1054,-5944,-.029,.256,15.03,.08,1,1&clean'
tools/shoot wet 'view=1054,-5949,-1.453,.063,17.725,.71,1,1&clean'
```
