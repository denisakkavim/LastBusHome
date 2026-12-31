# Kenilworth · west at Abbey End

Search **Kenilworth Castle** on the map. For the long approach, head north up Warwick Road, turn left at the clock and follow Abbey End towards Castle Road. A brown sign on the left marks the walk to the Tiltyard. The final leg over the old dam is a footpath. Walk into the gap between the circular towers. Approach Kit, in the yellow coat on the left, and press **F**.

## Evidence and interpretation

| Place | Source and physical clues | How the game interprets them |
|---|---|---|
| Abbey End | [Visit Kenilworth](https://visit.kenilworthweb.co.uk/listings/kenilworth-clock-tower/) gives the 1906 unveiling, the damage in 1940, the reinstated stone crown in 1973 and the replacement vane in 1974. The [local history society](https://www.khas.co.uk/clock-tower-post-war-now/) records changes around the clock. | A four-faced clock with moving hands, open ribs and vane on the west verge of our junction. The streets keep the existing U1 geometry. The actual island and roundabout, inscriptions and exact proportions are simplified. |
| The hotel | [Our Warwickshire](https://www.ourwarwickshire.org.uk/content/article/de-montfort-hotel-now) shows the De Montfort and its successor behind the clock. [The hotel operator](https://www.ihg.com/holidayinn/hotels/gb/en/kenilworth/cvtkw/hoteldetail/amenities) lists seven floors. | The position in the view from Warwick Road and the high slab matter most. Façade bays, frontage, colours, signs and forecourt are approximate. Exterior only. |
| Castle and approach | [English Heritage’s description](https://www.english-heritage.org.uk/visit/places/kenilworth-castle/history-and-stories/history/description/) follows the southern dam to Mortimer’s Tower. [Historic England’s monument record](https://historicengland.org.uk/listing/the-list/list-entry/1014041) describes the impact of the Civil War, outer court and stable construction. | The path joins the existing Castle Road vertex at game coordinates (−1245, −2612). The dry meadow, flanking masonry and wall fragments are hand-placed. The old mere is distinct from the present lake at Abbey Fields. |
| Inner court | [Historic England’s park and garden listing](https://historicengland.org.uk/listing/the-list/list-entry/1000496?section=official-list-entry) places the Great Hall on the west, the broken keep to the north and Leicester’s Gatehouse near the north-east. | Walk through the roofless Great Hall below its tall windows and through a shortcut in the great tower to the garden. The court is only 76 × 84 game metres, compressed to a flat, rectangular plot. The tower's broken north side and the southern doorway form a continuous walk in this version. The Gatehouse and Stables have exterior models. Upper floors, the interior rooms of the lodgings and some outer works are omitted. |
| Garden | [English Heritage](https://www.english-heritage.org.uk/visit/places/kenilworth-castle/history-and-stories/history/description/) describes the geometric knots and central Carrara marble fountain. | Four planted quarters flank intersecting walks. The jets and sculptural forms are stylised. The aviary and raised terrace are omitted. |

All geometry, signs and sound effects in this addition were made locally. Trees use a separate deterministic seed. Building placements, vegetation, sign text, the freely accessible grounds at all hours and Kit’s recording errand are game decisions. No survey, current opening hours or real-world route guidance is implied.

## Code and verification

`game/kenilworth.js` extends the existing atlas before world compilation. Its building wrapper renders an outdoor courtyard and its contents once. The seamless room supplies matching collision, an entrance, activity markers and a local plan. Inside the site, positive local X runs west and positive local Z runs north from (−1366, −2654). The route, open gate and tower shortcut share those axes. The tree fringe and three signs are installed after compilation so they leave existing random sequences intact.

The recording order is stored in `jobs.kenilworth` and completing the postcard sets `jobs.castlePostcard`. Playback regenerates effects from the saved order, with the ending determined by the final sound. No microphone or audio files are involved.

- `node tools/check-kenilworth.js` runs two isolated launches of installed macOS Chrome. It finds the site on the map, uses fast travel, steers the sprint controller to each interaction, chooses the recording options, checks the postcard ending, leaves, then launches again and replays the saved order. The harness selects headings directly and advances simulated time. Its checks cover game state and rendering, not audio output or frame rate.
- `node tools/check-rooms.js` includes the walkable castle and its four activity spots. `node tools/check-tour.js` checks the cross-county drive.
- For repeatable views use `tools/shoot abbey 'view=-872,-2515,-.576,.25,15.35,.05,1,2&clean'`, `tools/shoot tiltyard 'view=-1366,-2637,0,.15,14.15,.1,1,2&clean'` and `tools/shoot fountain 'room=Kenilworth%20Castle&at=4,63.3,3.142,.04&clean'`. The complete room name distinguishes the railway station.

A future pass should measure street bends and the town centre island, vary the ground height, move the entrance off the central axis, add the aviary and remove some of the exaggerated joint relief from the towers.
