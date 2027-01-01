# From Gas Hill to Charlotte Street

Fran sets the street axes, lots and map pins in `game/south.js`. Mina’s `game/charlotte.js` replaces the generic elevations on 33 tagged plots, fitting the verandahs and yards to those plot edges. These are exterior models. Mae’s housing story uses the board outside on the pavement.

## Evidence

- Warwick District Council describes the contrast between big early houses and later, much smaller terraces in its [conservation area guide, p. 8](https://www.warwickdc.gov.uk/download/downloads/id/3081/leamington_-_guide_to_conservation_areas.pdf#page=8). The Streetlist [Charlotte Street record](https://www.streetlist.co.uk/cv/cv31/cv31-3/charlotte-street) links the two ends with Tachbrook Road and Brunswick Street and identifies the Claremont Road junction.
- Historic England’s north-side coordinates give a useful independent check. From the centre of [11 and 13](https://historicengland.org.uk/listing/the-list/list-entry/1381211) at SP 31959 64812 to [19](https://historicengland.org.uk/listing/the-list/list-entry/1381213) at SP 31990 64828 is 31 m east and 16 m north. The game uses 2 east per 1 north. This confirms the direction of that stretch only. Street lengths, junctions and lot boundaries remain a compressed interpretation.
- The real [7](https://historicengland.org.uk/listing/the-list/list-entry/1381199) and [9](https://historicengland.org.uk/listing/the-list/list-entry/1381200) gave us five upper bays each, columned entrances, a difference of one step and the knocker. [15 and 17](https://historicengland.org.uk/listing/the-list/list-entry/1381212) change roof height and break one long balcony into separate baskets. On the opposite side [46](https://historicengland.org.uk/listing/the-list/list-entry/1381214) is a lower house beside the [taller conversion at 48](https://www.thewrennreport.co.uk/building/E60000129-584f3c82-abca-4132-b48a-5b4dedd97ae9/48-charlotte-street). The iron scrolls are original geometry. Door colours, glazing divisions and window heights vary from the listings.
- The [county’s June 2017 transport paper](https://warwickshire.moderngov.co.uk/Data/Portfolio%20Holder%20-%20Transport%20%26%20Environment%20%28May%202017%20-%20May%202018%29/201706161200/Agenda/r2fKnbLJrmrEoXDBG1XDoaUqFbMr3.pdf#page=1) puts a convenience shop by St George’s Road. The [FSA listing](https://ratings.food.gov.uk/business/241819) confirms the name and 111–113 Tachbrook Road address in 2024. The green fascia, shelving, opening notice and precise frontage position are an interpretation for 2018. [The Leamington History Group](https://leamingtonhistory.co.uk/the-shops-on-the-hill-tachbrook-road-gas-hill/) records earlier shops reverting to houses.
- Detached details such as TV dishes, lines, washing, satellite brackets, bins, contents of shops and letting boards are invented. The advertised single room, rent and conversation are fiction. No claim is made about actual residents, prices or lettings at any real house. Street gradients and gaps between houses are simplified. Parked cars are sparse on this narrower street.

## Repeatable views

Use `tools/shoot name 'view=…&clean'` with one of the following camera strings.

| Point | Camera |
|---|---|
| Charlotte Street from opposite 19, late rain | `-27,494,-1.3,.132,16.91,.68,1,2` |
| The door knocker at 7 | `-78,516,-.58,.285,15.72,.1,1,2` |
| Letting board opposite Claremont Road | `-58,506,-.747,.235,15.35,.17,1,2` |
| Corner shop and telephone wires | `-123,612,2.062,.063,16.89,.37,1,2` |
| Claremont Road wall lettering | `-61,515.5,-2.03,.31,14,.14,1,2` |

Archive frames 041 and 042 were rendered in private copies of the launcher with the same South Leam survey, simulation and local camera. The first omits the custom elevation script. The second enables it. The WebGL error flag was zero on both captures. Use `node tools/check-buildings.js` to test deterministic regeneration and `node tools/check-atlas-world.js` to check pin and lane clearance after editing lots.
