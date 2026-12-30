# Notes from the pavement

The decorative pass is in `game/details.js`. It runs after the district models and world compiler. The new stonework, metalwork, figures, shops and mechanical display use the same game geometry as the rest of the town. I worked from written architectural records and descriptions, with the in-game camera to check scale. No external media are required.

## Leamington

- [Queen Victoria](https://historicengland.org.uk/listing/the-list/list-entry/1381440) holds an orb and sceptre above a red granite pedestal. The figures of four metres below and three above guided the proportions. The game shifts the marble horizontally by 25.4 mm in reference to the 1940 blast recorded on the plaque. The direction of the displacement is artistic.
- The [war memorial](https://historicengland.org.uk/listing/the-list/list-entry/1381443) guided the model of a bronze soldier with bowed head over a rifle. The bronze panels have symbolic strokes. I did not invent a roll of names. Wreaths are artistic dressing.
- [Historic England’s garden account](https://historicengland.org.uk/listing/the-list/list-entry/1000498) and the [Leamington History Group](https://leamingtonhistory.co.uk/jephson-gardens-buildings/) describe the pair of classical lodges opposite the Pump Rooms and the domed memorial to Dr Jephson. I left the gates open. The [Hitchman Fountain](https://historicengland.org.uk/listing/the-list/list-entry/1381322) supplied the two quatrefoil basins and buttresses. Its location is compressed along the Parade.
- The [Regent Hotel listing](https://historicengland.org.uk/listing/the-list/list-entry/1381422) supplied seven front bays, the wider outer bays, pilasters, division of floors and central entrance. A [Royal Geographical Society walk, page 32](https://www.discoveringbritain.org/content/discoveringbritain/walk%20booklets/Leamington%20Spa%20walk%20-%20written%20guide.pdf#page=32) describes a photograph with both names on the restored frontage. Typography and lighting are mine.
- The [Royal Priors brochure, pages 1–3](https://www.royalpriors.com/wp-content/uploads/2018/08/Royal-Priors-Interactive-Pdf-v4.pdf#page=3) supplied the idea of a coloured fan of glass and a vaulted arcade. The game borrows these features for the Parade opening and a walkable section inside. The entrances, tenant positions and mall length remain simplified.

## Coventry

[Historic England’s Broadgate House entry](https://historicengland.org.uk/listing/the-list/list-entry/1399994) describes the yellow doors, clock markers, kiosk, bell canopy and eight bays of bridge. [Coventry Society](https://www.coventrysociety.org.uk/public-art-in-coventry/godiva-clock/) describes the procession and its direction. The doors open for a 16-second game sequence each hour. The rider, horse, onlooker and ornament are original simplified geometry. There is no bell sound in this model. The south block has been shortened and an undercroft left open intentionally so the town graph still works.

## Checks

The contact sheet at `chronicles/experiments/sid-sheet.png` was drawn from the local game's WebGL canvas at hour 16.0222 in headless Chrome, with a ninth third-person shot following eight first-person ones. The hand-placed colliders and pins were tested with the same sampler as `tools/check-atlas-world.js` with details loaded immediately after the world. That run checked 134,882 positions and 72 places. It samples paths and lanes, not every railing, passing pedestrian or possible camera angle.

| Subject | x | z | yaw | pitch |
|---|---:|---:|---:|---:|
| Victoria | -72 | -178 | 1.71 | .22 |
| War memorial | -60 | -121 | 1.763 | .112 |
| Lodges | -30 | -55.8 | 1.18 | .197 |
| Fountain | -39 | -73 | 1.13 | .237 |
| Priors | -80 | -352 | 1.565 | .24 |
| Regent Hotel | -79 | -247 | 1.957 | .264 |
| Godiva Clock | 1412 | -5924 | 3.14159 | .31 |
| Temple | 110 | -58 | 2.43 | .172 |
| Parade | -65.3 | -189 | 3.325 | -.14 |
