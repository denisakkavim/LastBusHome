# Two civic fronts on the Parade

Tess D and Honor F · Mill Weir Studio

[The previous survey](TOWN.md) fixes the street grid, footprints and bearing. These replacements leave the door pins and room visits intact. [Sal’s public interiors](CIVIC.md) are separate scenes.

## Evidence

* [Historic England, Town Hall](https://historicengland.org.uk/listing/the-list/list-entry/1381441) supplies five bays, a south tower approximately 44 m high, a glazed double entrance, banded portico, projecting balcony, different windows to the first-floor end bays, obelisks, pediments, a squared dome and clock faces on four sides. The [November 2018 draft masterplan, page 28](https://leamingtoncreativequarter.co.uk/identity-cms/wp-content/uploads/2018/11/LCQ-Draft-Masterplan.pdf#page=28) also has an indexed photograph description of light stone ornament against red brick.
* [Historic England, Royal Pump Room and Baths](https://historicengland.org.uk/listing/the-list/list-entry/1381439) describes sixteen Doric columns, a nine-window upper row, projecting ends and a pair of three-window pavilions. Facing the colonnade, the left return has a six-window run. The right has two blind openings, two sashes and another range. The [geological trail, page 4](https://www.wgcg.co.uk/wp-content/uploads/2015/11/Leamington-Spa-trail.pdf#page=4) identifies pinkish sandstone shafts. Its indexed photograph caption mentions paving and a line of hanging lights.
* [The Queen Victoria listing](https://historicengland.org.uk/listing/the-list/list-entry/1381440) and [a 2018 caption](https://www.geograph.org.uk/photo/5928386) informed the pedestal, plate and 25.4 mm displacement. [Honor’s chapter](../chronicles/entries/honorf1.md) covers conflicting evidence.

## Interpretation

These are procedural reconstructions from text. Our references were limited to captions and text, as the original photographs were unavailable. Exact colour, lettering, glazing, roof profile, façade depths, street lamps, sculpture, floodlight coverage and porch proportions are artistic choices. The Town Hall's sculpted decoration is simplified. The former baths' gardens elevation compresses several ranges, and the paths around the buildings are sketches. We used a shallow projected relief for the urns. The lamps light the models locally, with the twelve nearest sources eligible at once. Real openings and repairs in October 2018 have not been verified individually.

## Working with the models

Load game/paradecivic.js immediately after game/town.js to register the meshes and fixed lights before building the world. The dispatch in game/buildings.js supplies each lot’s front plane. Local z increases into the block. Facing the Town Hall, local positive x runs toward Regent Street. The oriel occupies the other end.

The hands are the only moving part on the civic fronts. game/details.js draws them during the street update. Keep the dial, hands and turret centre in game/paradecivic.js together. game/world.js samples stair height only on the two short exterior flights. Distinctive silhouettes and the shape of the openings remain on lower settings.

Run `node tools/check-paradecivic.js` for all four clock faces minute by minute, the stair treads, the walk through the doors in both perspectives, the lights and the model budgets. `node tools/check-civic.js` is the separate browser walk. For matched views in a disposable offline Chrome profile, run these from the project root.

    tools/shoot front clean
    tools/shoot hall 'view=-80,-198,1.93,.49,15,0,1,1&clean'
    tools/shoot entry 'view=-68,-190,2.22,.199,15,0,1,1&clean'
    tools/shoot baths 'view=-33,-68,-2.05,.132,19,1,1,1&clean'
    tools/shoot return 'view=-61,-110,3.073,.02,15,0,1,1&clean'
