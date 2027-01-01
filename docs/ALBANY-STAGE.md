# Behind the Albany Road door

The [exterior](ALBANY.md) supplies `atlas.albany.door`. Load [flyloft.js](../game/flyloft.js) after [albany.js](../game/albany.js). The indoor scene uses the ordinary room transition and has its own collision geometry.

## Playing the rehearsal

Find **The Albany Theatre** in Coventry on the map. A cab booked with H leaves you on Albany Road. Go through the gap in the railing to the entrance. E goes inside and V changes perspective. Continue through the middle doors and use F at the desk behind the back row. The café, box office and last page are optional stops. Both inner aisles lead to steps onto the front of the stage.

Wait for **GO** and press the indicated number. The operator calls a flying scenic flat on 1, the lighting change on 2 and the model bus on 3. A standby precedes each cue. Pressing early during standby, choosing another cue or missing the 1.18 second window lets the crew cover. A normal run lasts 13.2 seconds. Half speed doubles the interval and the response window. The game pauses the clock with the cue card open. F allows a restart. Walking away cancels a take.

The game saves the best completed run at either speed as `jobs.flyloft`, an optional integer from 0 to 3 validated by `phase` in [vault.js](../game/vault.js). The torn page uses the usual field book finds. Return to the desk with a perfect take and the page for an ending. A saved game resumes outside the door. Half-finished cues and the motion of the scenery are temporary.

## Sources and limits

* The theatre’s [July 2016 seating plan](https://www.albanytheatre.co.uk/wp-content/uploads/2020/11/PDF-Seating-Plan-July-2016.pdf) gives 508 stalls and 112 circle seats. The model has three banks in the stalls with no outer banks for the first two rows. The circle has no central bank in the last row. The text extraction suggests one more central seat than the printed stalls capacity. I used sixteen in row C to keep the printed total. Seat widths, rake and centre lines are estimates.
* The theatre’s [technical sheet](https://www.albanytheatre.co.uk/wp-content/uploads/2020/11/Albany-Theatre-Technical-Information.pdf#page=3) gives the stage height of 1.17 m, the 10.16 × 3.8 m forestage, 10 m opening and 1.85 m proscenium depth. I used 4.79 m for the opening within the published height range. The model includes thirty bars on an 11 m grid above the deck. Their hardware and travel, flat stage, stairs, curtains and backstage clearances are simplified.
* The [heritage statement](https://www.albanytheatre.co.uk/wp-content/uploads/2025/09/Heritage-Statement-Albany-Theatre-24.02.23.pdf), sections 3.17–3.20, documents the change of entrance after 2017 and describes the five ceiling bays, openings, ribs, grilles, timber, colours and balcony fascia. This later account informs the old auditorium and makeshift café bar entrance. The layout connecting them is inferred. There is no survey of those spaces here.
* The room occupies a separate 21.8 × 43.6 m stage of the renderer. It preserves a view of the circle from below. The box office, café, stalls aisles and forestage are accessible. The gallery, emergency doors, backstage and fly tower are scenery. Continuous solids cover occupied rows, so individual seats cannot be entered. The narrative, audience, props, timing desk and skyline are fictional. No source photographs or audio are packaged.

## Checking it

```sh
node tools/check-flyloft.js --stats
node tools/check-flyloft.js --browser
node tools/check-flyloft.js --browser --cue
node tools/check-rooms.js
node tools/check-vault.js
tools/shoot qa-interiors interiors
tools/shoot stalls 'room=The%20Albany%20Theatre&at=5.12,16.2,3.44,.14&clean' 1600,1000
tools/shoot stage 'room=The%20Albany%20Theatre&at=0,31.8,0,.112&clean' 1280,800
```

[check-flyloft.js](../tools/check-flyloft.js) samples the capsule path in Node and uses the game’s keyboard events, map search, cab, ride skip, doors, first and third person views, rehearsal, field book and save system in offline Chrome. The browser test plays through a cancellation, three bad cues, two perfect takes and a missed encore. With `--cue` it then stops on cue 3 and writes `.work/flyloft-check/go.png`. The interface is tested through the browser. No display performance or acoustic judgement follows from these checks.

The staged 31 December run recorded 1,470 collision samples in Node and 2,375 forward steps in Chrome. The two clean camera views each recorded 5,175 submitted objects and 17 calls with WebGL error 0. Room-only geometry at idle used 4,508 static instances and 667 animated, including two café staff and seventeen seated guests. The instance buffers totalled 331,200 bytes. The meshes submitted 121,070 static and 31,584 animated triangles before clipping. These are recorder counts for that revision. They exclude the player and do not measure total memory or frame rate.
