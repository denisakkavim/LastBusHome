# The stretch after the pubs

The two businesses are real. The people, transactions and housemates’ messages are fiction.

- **Sicilian Pizza** at 37 High Street, also indexed under Sicilian Pizza & Kebab. The [takeaway’s website](https://sicilianleamingtonspa.co.uk/) supplies the number and current two-for-one offer. [Warwick’s student paper in March 2013](https://theboar.org/2013/03/leamington-takeaway-investigated-fraud/) places Sicilian Pizza on High Street. The local namesake [company record](https://find-and-update.company-information.service.gov.uk/company/11313895) spans part of 2018–19. The company name on its own cannot establish the shop’s operator.
- **Spicy Bites** at 14 Clemens Street. [The shop](https://spicybites-cv31.co.uk/contact) and [local authority register](https://ratings.food.gov.uk/business/242488) agree on the address. [The Boar in March 2019](https://theboar.org/2019/03/spicy-bites-pizzeria-in-leamington-spa-charged-with-hygiene-offences/) locates the business on Clemens Street and refers to visits in 2018.

The game includes the offer as a story device. Prices, recipes, floor plans, characters and opening times are not a factual account of either business in October 2018. Streets are compressed and the specific shop thresholds are approximate.

## Which side?

[Warwick District Council’s conservation guide, pp. 9–10](https://leamingtonsociety.org/wp-content/uploads/2020/07/UrbanConservationArea_LEAMINGTON.pdf) describes the scale and styles of both streets. It identifies work by William Thomas on the north side of High Street, including numbers 21–27. That prompted a check of nearby postcodes.

- [The street directory](https://www.leamingtonspa.org.uk/street/High_Street/) places odd numbers, including 37, in [CV31 1LN](https://www.getthedata.com/postcode/CV31-1LN), centred north of even [CV31 1LW](https://www.ukpostcodecheck.com/postcode/cv31-1lw). We moved Sicilian to the north side, facing south.
- [14 Clemens Street](https://www.ukpostcodecheck.com/address/7a9289e2/14-clemens-street_leamington-spa_cv31-2dl) is in CV31 2DL, centred west of [13, 15–17, 19 and 21–23](https://www.ukpostcodecheck.com/postcode/cv31-2dw) in [CV31 2DW](https://www.getthedata.com/postcode/CV31-2DW). Spicy Bites faces east.

The two sides are strong inferences. A postcode centre cannot locate an individual doorway. The upper storeys use the guide's information about scale, sash windows and render. Fascias, colours, lettering, adjoining businesses and interiors are original reconstructions without verified 2018 photographs. All geometry and lettering are generated locally.

## Play and verification

Use M to find Sicilian Pizza. Walk in, use F at the till and F again at the collection shelf. Check the house chat at the grill in Spicy Bites, pick up the chips and take them to the window ledge. The order at the other shop affects the conversation. Dressing three portions correctly unlocks a housemate’s reply.

Both shops use the standard entrance, room, map, audio and save systems. Kitchen doors and the area behind each counter are inaccessible. South Leam lot dimensions are in `game/south.js`. Shop geometry and the four activities live in `game/takeaways.js`. The actions use `jobs.supper`, with a separate record of the extra pizza, unfinished cartons and completed orders.

`node tools/check-supper.js` launches a private file-based session in the Mac’s installed Chrome. The test uses fast travel for the two street arrivals, walks through both doors with the game keys, orders at the tills, checks the second shop remembers the first, verifies a partial order reached the saved data, and plays the sauce puzzle with both correct and incorrect choices. The test does not prove a manual route through town or a save across processes.

Repeat the stills with `tools/shoot sicilian 'view=85,230,5.936,.198,16.46,.36,1,2&clean'`, `tools/shoot spicy 'view=10,285,-2.111,.132,16.46,.36,1,2&clean'` and `tools/shoot grill 'room=Spicy&clean'`.
