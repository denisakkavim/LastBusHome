# The trees beyond the sail

From the Terrace Bar, look west past the steps of the Piazza. The treeline on the other side of the road is the eastern fringe of Windmill Hill. The trunks and hawthorn are also present at street level. Walk round the crossing and into the trees to find the other side of that view.

## Reading the landscape

- The [University’s June 2024 plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf) shows a broad wedge of trees between Windmill Hill and Gibbet Hill Road. It narrows by Radcliffe and turns south-west along Cryfield. The small stands by the Library, Senate House, Whitefields, Rootes and Scarman are also read from that plan. An individual tree symbol gives little evidence for the location or age of a particular trunk.
- The [Estates site report](https://warwick.ac.uk/services/estates/h_and_s/externalhazardreports/windmill_hill.pdf#page=3) mentions hedges on the north and east boundaries and a gap used from Cryfield. The first issue dates from 2018. The copy consulted includes a 2023 revision. The [University location guide](https://warwick.ac.uk/about/filming-locations/explore/) describes the open hill. Its slope and distant views remain compressed in the game.
- [Coventry’s planning report](https://edemocracy.coventry.gov.uk/documents/s14948/RMM%202013%202454%20-%20Warwick%20University%20Gibbet%20Hill.pdf) discusses mature oaks by the proposed roundabout and tree losses at the new interchange. The 2015 [student account of crossing Gibbet Hill Road](https://theboar.org/2015/11/security-personnel-placed-by-gibbet-hill-road/) describes people walking across it from several directions. We kept the bus approaches and principal crossing lines clear.
- The [University sculpture trail](https://warwick.ac.uk/services/art/sculpturepark/sculpture/springtime_trail.pdf) describes hawthorn hedges running across the verges around Scarman and Bluebell and white-stemmed birches past the Business School. These informed the short rows at right angles to the road and a few paler trunks by WBS. The contemporary trail cannot date those particular plants to autumn 2018.

## Changing the planting

[avenues.js](../game/avenues.js) runs after [piazza.js](../game/piazza.js). All stands, lines and hedges use the north-up frame from [fit.js](../game/fit.js). The three numbers in each stand row give north-to-south position, western extent and eastern extent in that frame. A seed controls spacing and height. Move the boundary or change the seed to adjust the stand. Rejected positions leave holes for the path network, stops, prior fixtures and door approaches. Individual placements, branch form, foliage density, colours and bracken are interpretations. No external maps or imagery are packaged.

A tree must pass the usual street-furniture checks. We then register its solid base as a tree so the follow camera also collides. Hedge cores are solid but soft leaves can brush through the character. Three levels of detail range from jointed stems with forks and curled ground foliage down to five sprays and a simplified trunk. Both outdoor streaming and the Union windows use the same cells. The room retains a shorter view distance and a small positional adjustment for the glazing.

Run `node chronicles/experiments/jas-canopy.js` for placement, collision and detail checks. See [the timing study](../chronicles/experiments/jas-canopy.json) and [Jas’s diary](../chronicles/entries/jas2.md) for measurements, limitations and the abandoned hedge height.

## Repeatable camera positions

Append a query to the local HTML launcher. Use the same window size and settings for comparisons.

| View | Query |
| --- | --- |
| Terrace Bar | `?test=1&room=Students&at=-14.5,2.18,-.22,-.014&up&clean&hour=16.4` |
| Terrace towards Arts | `?test=1&room=Students&at=-8.25,2.6,.38,-.21&up&clean&hour=14.3` |
| Curiositea | `?test=1&room=Curiositea&at=-12.5,4.6,0,-.08&clean&hour=15` |
| Piazza | `?test=1&view=-1100,-4129,-1.15,-.055,16.35,.07,0,1&clean` |
| Interchange looking west | `?test=1&view=-1176,-4183,-1.61,.115,15.1,.08,1,1&clean` |
| Hawthorn at camera height | `?test=1&view=-1223,-4177,-1.27,.01,14.3,.04,0,1&clean` |
| Windmill Hill | `?test=1&view=-1324,-4204,1.39,-.07,15.9,.17,0,1&clean` |
| Scarman | `?test=1&view=-1342,-4492,.11,-.063,14.62,.07,0,1&clean` |
