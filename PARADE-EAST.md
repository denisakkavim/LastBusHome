# The east pavement in autumn 2018

Walking south from Clarendon Avenue, look left. Five original anonymous shop plots now carry the east Parade from the northern terrace to Regent Court. The code lives in [parade-east.js](game/parade-east.js). The [west pavement](PARADE.md), named landmarks, Royal Priors interior approach and Regent Street have separate models. These five plots are scenery. A light in a shop window does not indicate an entrance or a usable cash machine.

## Evidence, north to south

- **1–17.** [Historic England](https://historicengland.org.uk/listing/the-list/list-entry/1381406) describes the tall pilasters, porches at 1, 3 and 5, and at 9 a shop beside an older fanlight. The [15 April 2018 discussion of a Leamington gig, post 978](https://halfmanhalfbiscuit.uk/more-pre-gig-chat/) puts Oriental Star in town and [its licence listing](https://onlicence.uk/premises/oriental-star-restaurant-cv32-28f4e1bf7a) puts it at 9. See the [local directory](https://www.leamingtonspa.org.uk/street/Parade/), the [Edinburgh Woollen Mill address](https://royal-leamington-spa.co.uk/directory/shopping/children/the-edinburgh-woollen-mill/) and [The Old Post Office](https://tasteleamington.com/project/the-old-post-office/). The café listing dates from October 2019. Its inclusion here one year earlier is tentative.
- **19–31.** The same Historic England account dates much of the rebuilding to the 1970s. I used larger units with a continuation of the upper detail. [Poundland](https://hygieneratings.uk/564568-poundland-royal-leamington-spa) and [Greggs](https://vinsights.co.uk/Business/241862) both give 19–21. Their split and order are estimates. The [Millets listing](https://www.locallife.co.uk/warwick/camping-caravaning.asp) has a broad address range. [NHS Christmas 2018 opening times, page 2](https://www.england.nhs.uk/mids-east/wp-content/uploads/sites/7/2018/12/Christmas-2018-Pharmacy-Opening-Times-Coventry-Warwickshire.pdf#page=2) place Boots at 31.
- **33–47.** Count [the 25 window positions](https://historicengland.org.uk/listing/the-list/list-entry/1381408) from Warwick Street in groups of 3, 7, 6, 6 and 3. On the first floor windows 8–16 have blind boxes. The sixth opening on the second floor is blocked. At 33 the [December 2018 sale particulars](https://www.apinvestment.co.uk/sales/33-the-parade-leamington-spa-cv32-4bl/) name East as leaseholder. [Hotel Chocolat was inspected here on 7 November](https://hygieneratings.uk/1086640-hotel-chocolat-royal-leamington-spa). The papered window and advance notice are an interpretation of the handover. [Later photographs at 35–37](https://www.fhp.co.uk/wp-content/uploads/2020/07/The-Parade-35-37-Leamington-Spa-CV32-4BL-1.pdf#page=1) and [a 2019 retail plan on page 4](https://www.sampsonmoore.co.uk/images/123_Regent-Street_Oct_2020_Letting_details.pdf#page=4) inform the neighbouring shop order.
- **49–71.** Historic England records [six columns for a shared porch](https://historicengland.org.uk/listing/the-list/list-entry/1381410), [the next three addresses](https://historicengland.org.uk/listing/the-list/list-entry/1381411), the lower eaves at [63](https://historicengland.org.uk/listing/the-list/list-entry/1381414) and [71](https://historicengland.org.uk/listing/the-list/list-entry/1381418). See [Gohil + Grey at 53](https://find-open.co.uk/leamington-spa/gohil-grey-opticians-1874406) and the [1 February 2019 plan, page 2](https://www.greenandpartners.co.uk/UserFiles/Properties/687/particulars/Leamington_Spa_77_The_Parade.pdf#page=2) for names. Two later plans disagree about some plot numbers.
- **73–87.** [The bank listing](https://historicengland.org.uk/listing/the-list/list-entry/1381419) and [the local history group](https://leamingtonhistory.co.uk/lloyds-bank-no-73-parade/) informed Lloyds' five bays and its second frontage on Regent Street. The February plan places Clarks next to Nationwide. [The Regent Street Project](https://regentstreetproject.wordpress.com/key-to-numbering/) gives Timpson at 66–68 Regent Street beside L’Occitane at 70. The 2019 retail plan also places Timpson at 75 Parade.

## Where it bends

The old frontage widths must fit a shorter game street. The surviving portico between 45 and 47 sits just south of both shop signs in this version. NatWest appears at street level instead of above a separate Lower Arcade. The smaller intermediate units, rear wings, steps, attics, columns, glazing patterns, fascia colours and exact dates of trading are approximate. The bottle displays, cash machines, sale copy, coats, keys, signs, lettering and balcony castings are drawn in code. No picture, map or font file was imported.

## Maintenance

Keep the script directly after `game/world.js` so it can register the protruding steps, porch and railings before the first view. The standard building dispatcher looks up the model when the plot is drawn. The plot keys use the centre z of each unnamed, west-facing shop row at x = −55 or −55.1 with a depth of 14. Each tuple is an address, relative width, name, paint and optional ink. Within a plot local positive x points north and negative z goes out towards the Parade. Relative widths also position the stair collisions. If a road moves, update these five keys and the test points.

```sh
node tools/check-parade-east.js
sh tools/shoot east-warwick 'view=-79,-386,1.86,.197,15.6,.16,1,2&clean'
sh tools/shoot east-regent 'view=-61,-302,2.626,.176,15.45,.05,1,2&clean'
sh tools/shoot east-lloyds 'view=-75,-296,.88,.188,15.35,.2,1,2&clean'
sh tools/shoot east-buffet 'view=-70,-458,1.447,.125,15.88,.11,1,2&clean'
sh tools/shoot east-rain 'view=-77,-388,1.99,.156,18.17,.64,1,2&clean'
```

The test records each lot twice per detail level, counts instances and triangles, checks seven solid projections and samples two continuous 212 m walking lines every 5 cm. These check fixed obstacles. Traffic at crossings is live. The screenshot tool uses the Mac's existing Chrome installation and writes to .work.
