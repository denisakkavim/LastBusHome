# The Coventry pedestrian axis

Search the map for **Lower Precinct** or **The Precinct**, travel to it and walk forward under the broad blue sign. From the doorway the photo booth is on the right. **F** opens its story, with **1** to take the first action. There are three discoveries and one short local errand. Continue returns you to the pavement with the errand’s state in `jobs.rotunda`. This optional story uses the same visit and discovery lists as Cora’s Coventry rooms.

## What the sources support

- [Historic England’s Upper Precinct listing](https://historicengland.org.uk/listing/the-list/list-entry/1449625?section=official-list-entry) describes the sightline towards St Michael’s, facing blocks of ten bays, projecting galleries, slate and red brick, diamond paving and three escalators under green glazing on the north side. [Coventry City Council](https://www.coventry.gov.uk/regeneration-1/completed-improvement-works/2) dates their removal to December 2019. The model keeps them and leaves out the later water channels.
- [Historic England’s Lower Precinct record](https://historicengland.org.uk/listing/heritage-gateway/results/record/0d636742-8028-4a8c-8b7c-e1f9aaf2d338/1504264) and [Jackson’s account of the atrium](https://www.jacksonlifts.com/project/lower-precinct-shopping-centre-coventry/) inform the two levels, central round café, glazed cover and garden islands. Our tiled spires are a new composition. The booths, shops, names, prices, family and errand are fictional.
- [Historic England’s Godiva listing](https://historicengland.org.uk/listing/the-list/list-entry/1031589) and [the company that turned the sculpture](https://beck-pollitzer.com/lady-godiva-1989/) support a bronze on a Portland stone base facing west in 2018. Sources differ by a year on the rotation. Fernley used a draped rider and a shortened inscription. [Coventry Society](https://www.coventrysociety.org.uk/public-art-in-coventry/self-sacrifice/) gives the sculpture’s title.
- [Historic England’s city assessment](https://historicengland.org.uk/research/results/reports/7834/CoventryCityCentreHistoricAreaAssessment#page=103) describes the buildings enclosing Broadgate. [The former Leofric](https://historicengland.org.uk/listing/the-list/list-entry/1449624) informs the square windows and colonnade. [Coventry, the making of a modern city](https://historicengland.org.uk/images-books/publications/coventry-making-of-modern-city-1939-73/coventry-making-of-modern-city-1939-73#page=42) informs the glazing and signs at the former Owen Owen, already Primark. The 2021 banners evoke [the successful bid celebrated in 2018](https://www.flickr.com/photos/ell-r-brown/40304096154), with original colours and layout.
- [July 2018 industry coverage](https://www.retaildestination.co.uk/news/cathedral-lanes-nears-completion/), [the October Bistrot Pierre opening](https://dluxe-magazine.co.uk/food-drink/bistrot-pierre-est-arrive-new-french-restaurant-opens-its-doors-in-coventry/) and a [later leasing brochure](https://assets.savills.com/properties/GB30290000105390/CG_Unit_10_Cathedral_Lanes_Shopping_Centre_Coventry_brochure_2019-10-11-10-14-23.pdf#page=1) support the period Cathedral Lanes tenants. The frontage compresses units into three existing plots, with Bistrot Pierre marked upstairs. Positions, awnings and finished shopfronts are interpretations.
- Ollie followed [Arup’s structural report](https://www.arup.com/globalassets/downloads/arup-journal/the-arup-journal-1980-issue-4.pdf#page=6) for the change of taper in Holy Trinity’s octagonal spire. [Historic Coventry](https://historiccoventry.co.uk/tour/content.php?pg=trinity-ch) and [Coventry Society](https://www.coventrysociety.org.uk/public-art-in-coventry/coventry-cross/) informed the masonry and pre-relocation Cross. The nave is shortened and the small figures are symbolic.

## Artistic and technical limits

All coordinates are hand-authored game metres. The east–west pedestrian route uses the existing graph. Upper Precinct is particularly short. The west footbridge and stepped approach have been compressed, and the eastern approach is open to keep the cathedral in sight. The Lower Precinct forecourt and doorway are adapted to a pre-existing north-side plot. The court beyond is a separate room. Only the ground-floor concourse is playable. The galleries, escalators, shop interiors, Holy Trinity, Cathedral Lanes, Primark and former Leofric are scenic. Other doors across Coventry remain Cora’s sets. The upper glazing and escalator use reflective opaque panes. The escalator is static. The two characters in the errand change places when you hand over the photos.

## Repeating the checks

Use Node from the project root. All new exterior shapes appear in the standard lot recorder, collision checks and road traversal. The interior is part of the quarter-metre walkable-space check. The camera checks use the local launcher with the studio’s existing Chrome script.

```sh
node tools/check-atlas.js
node tools/check-atlas-world.js
node tools/check-buildings.js
node tools/check-rooms.js
sh tools/shoot precinct 'view=1319,-5941,1.6,.084,15.58,.22,1,1&clean'
sh tools/shoot godiva 'view=1395,-5949,.742,.214,14.41,.15,1,2&clean'
sh tools/shoot lower 'room=Precinct&at=0,1.6,3.1416,.145&clean'
sh tools/shoot cross 'view=1495,-5965,5.39,.39,15.4,.13,1,2&clean'
```

[The dedicated walk test](../chronicles/experiments/noel-walk.js) is an optional test hook. To replay it, make a temporary copy of the launcher in the project root, add `<script src="../chronicles/experiments/noel-walk.js"></script>` between the lens script and the final call to start, then open that copy with `?test=1&journey&walkCourt&trial=1` in a fresh offline test profile. Each repeat needs a fresh trial value for a clean test save. The hook replaces the longer journey test on that temporary page only. Inspect the body’s `data-result` for the sequence through “walk out / persisted”. It uses the game’s movement, map, cards, collision, local save and renderer. It directly sets camera yaw for directional control. No player position is injected.
