# Pump Room Gardens · an October walk

Start outside the [Royal Pump Rooms](PARADE-CIVIC.md) and follow the north wall past the beds to the two lamps. Turn left at the second arch. The fenced octagon is on the left. The map recognises Bandstand, Linden Avenue and Pump Room Gardens. Use the nearby interaction to read the notice in daylight, in the evening and in rain.

## Why the roof is missing

* [Warwick District Council](https://www.warwickdc.gov.uk/info/20320/pump_room_gardens/506/pump_room_gardens_restoration_project) dates the start of works to June 2018. Its [account of the project](https://www.warwickdc.gov.uk/info/20320/pump_room_gardens/506/pump_room_gardens_restoration_project/2) identifies dismantling, repairs in Wigan, a rebuilt raised planter at the Parade and work along the river bank.
* A [September traveller’s account in the archive](https://oleanna.co.uk/category/art-galleries/page/3/) under 13–16 September 2018 describes a low wall on the site, paths under repair and new lighting on the restored arches. The [district’s November bulletin, p. 2](https://www.warwickdc.gov.uk/download/downloads/id/5153/green_spaces_newsletter_-_november_2018.pdf#page=2) still anticipates the return. The [industrial archaeology society](https://warwickshireias.org/leamington-bandstand/) records reopening on 15 March 2019. We infer an empty base for October.
* The [Historic England bandstand entry](https://historicengland.org.uk/listing/the-list/list-entry/1381475) gives an octagon at SP 31771 65566. The [listed baths](https://historicengland.org.uk/listing/the-list/list-entry/1381439) are at SP 31863 65517. The offset is 92 m west and 49 m north between the listed points. The game uses 61 m west and 32.5 m north from the model centre, preserving the direction at roughly two-thirds scale.
* [Parks & Gardens](https://www.parksandgardens.org/places/pump-room-gardens) describes open grass framed by the avenue and the river. A [2009 Geograph caption](https://www.geograph.org.uk/photo/1201172) records the original disposition of two arches on this arm and six on the longer walk. The [council leaflet, p. 1](https://www.warwickdc.gov.uk/download/downloads/id/7049/pump_room_gardens_leaflet.pdf#page=1) dates their restoration to 2012.

The game extrapolates the stage of works between accounts. The fencing, lettering, handbill, number of cones and the joke in blue ink are invented. The arch scrollwork, lighting, path widths, mature planting, two raised beds and the river margins are hand-drawn interpretations. Tree species vary. York Bridge, the entire western garden, individual path closures and the precise position of the works compound remain outside this study. All art is generated locally from code.

## Maintenance

Load game/spagardens.js after game/life.js, before the walking network. The trees are additional world features with collision, outside atlas.trees, to leave the original seeding order intact. Two paths in game/lowerpaths.js connect the works to the Pump Rooms and the Dormer Place crossing. If moving the approach, check the pin, the route endpoint and the turn beside the first lamp on the long arm. game/spagardens.js keeps the arch lattice in a shared mesh at close range. The distant outline reuses box batches. Rear-window silhouettes fill distant garden-facing walls on the adjoining terraces.

Run these checks from the repository root.

    node tools/check-spagardens.js
    node tools/check-spagardens.js --browser
    node tools/check-lowerpaths.js
    node tools/check-guidance.js
    node tools/check-atlas-world.js
    node tools/check-lettering.js

The optional browser check uses the existing macOS Chrome app with its own profile under .work. It takes keyboard and map actions against the local launcher. The test controls the heading and advances the simulation in 1/60 second steps. It checks the route from the Pump Rooms to the works, the three readings, the map search and all eight lamp openings.

## Repeatable views

    tools/shoot beds 'view=-62,-114,-2.88,.043,15,0,1,1&clean'
    tools/shoot lamp 'view=-93.7,-68,-.458,.076,15,0,1,1&clean'
    tools/shoot lampNight 'view=-93.7,-68,-.458,.076,18,0,1,1&clean'
    tools/shoot archive 'view=-121,-95.39,3.141593,-.036,15,0,1,1&clean'
    tools/shoot rainNotice 'view=-118.66,-96.1,3.121593,-.12,18,1,0,1&clean'
    tools/shoot reeds 'view=3,13,-.806,.054,15,0,1,1&clean'

[The recorded captures](../chronicles/experiments/tessd-gardens.json) compare variants isolated on a development snapshot. They include the 1280 × 657 game canvas, no overlay, a single startup per variant and the same camera sequence. The shoot commands above let each view run separately. Newer builds may have different trees, passing traffic or shading.

| Camera | Prior instances / draws | First garden | Final garden |
| --- | --- | --- | --- |
| First frame | 57,280 / 677 | 58,500 / 703 | 58,444 / 703 |
| Across from the beds | 46,742 / 615 | 49,070 / 636 | 48,602 / 639 |
| North bank | 40,895 / 528 | 45,741 / 555 | 44,791 / 561 |
| Evening lamps | 34,817 / 463 | 37,642 / 489 | 37,164 / 493 |

These are whole-scene WebGL submissions, including repeated passes. The north bank was the greatest increase in submitted instances across eleven matched poses. Check frame timing on the target display before setting a graphics preset.
