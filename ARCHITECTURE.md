# Last Bus Home · engineering handover

Start at [Last Bus Home.html](Last%20Bus%20Home.html). It is both the browser launcher and the script manifest. The Mac copy uses the same game in a bundled WKWebView. [native/main.m](native/main.m) owns the AppKit window, local navigation policy, menu commands, mouse capture and quit handling. [native/icon.m](native/icon.m) draws the icon at build time. The game itself needs only local files, WebGL 2, Web Audio and optional local storage.

```text
Browser file URL              AppKit → WKWebView → bundled file URL
         └──────────────────────────┬─────────────────────┘
                           Last Bus Home.html
                                    │
 geometry, shaders, render → atlas + district edits → room registrations
                                    │
                                 world.js
                     ┌──────────────┼──────────────┐
               routes, stops   collision grids   static art cells
                     └──────────────┼──────────────┘
                     core.js + UI, story, sound, save
                                    │
                               game.start()
                     ┌──────────────┴──────────────┐
              requestAnimationFrame         test=1 → tools/lens.js
                     └──────────────┬──────────────┘
                   game.update(dt) and game.render()
                                    │
           room or street groups + actors → renderer.frame → HUD
```

## Where changes go

Scripts run in order and share a few globals. Keep new helpers private in a function scope. [tools/test-world.js](tools/test-world.js) reads the launcher’s literal `<script src="game/…">` tags, loads everything before `game/core.js` in Node and calls `rooms.setup()`. Keep those modules free of top-level DOM, WebGL and audio work. Put browser-only input, panels and logic that needs `window.game` after core. The launcher calls `game.start()` last.

**One frame.** [core.js](game/core.js) advances the active player or vehicle, room traversal, buses, cabs, traffic, story, sound and autosave. The step is elapsed seconds capped at 0.085. A game hour takes 360 seconds of ordinary play. The title has its own camera tick. Opening a panel suspends the normal update and render loop. Close panels before expecting held keys or time to advance. [sound.js](game/sound.js) starts local synthesis on user input. [look.js](game/look.js) handles browser and native mouse input.

**Pedestrian impacts.** [cast.drive](game/cast.js) tests the swept bumper only on moves that the solid collision checks accepted. It reports a count for sound, suspension and the commute test. Ordinary walkers keep their object identity. Scripted scenes supply matching `streetId` and `seed` values in both [life.nearby](game/life.js) and the drawing pass. Check `cast.fallen(p)` before drawing separate accessories or starting an interaction. The cast draws a single replacement until the person returns. Reactions clear on a warp, time skip or cast reset and stay out of saved journeys.

**Touch input.** [touch.js](game/touch.js) owns pointer IDs for the stick, camera and action buttons. A coarse primary pointer or a touch activates the layout. A mouse click on the scene gives control back. Use `?touch=1` or `?touch=0` to force a mode. Use `game.down(code)` to read held actions from either input. One-shot buttons use the same `game.key` rules as the keyboard. Opening a panel clears the stick and held touches because the frame loop can be paused indefinitely.

Play controls and scenery cancel the browser’s default tap on `touchend`. Keep that handler off the document so menu clicks and map gestures stay independent. If the browser magnifies the page, a `visualViewport` resize clears held touches and gives the scenery back to the browser for pinch recovery. The camera takes over again at normal scale.

The optional [preview server](tools/preview-touch.js) reads the launch manifest on each page load and keeps the last four distinct sets of resources in memory. Each set has its own URL prefix. The injected build stamp enables the [feedback card](docs/TOUCH.md) and isolates the preview save, settings and photo roll. Normal offline play requires no server.

## Add a street, facade and doorway

1. **Edit the atlas before the world compiles.** Use [campus.js](game/campus.js) and [square.js](game/square.js) for an example of a district with its own rotated grid. Record sources and liberties in [GEOGRAPHY.md](GEOGRAPHY.md). The ground plane uses game metres, X east, Z south, Y up. Yaw zero faces north, clockwise in radians. Roads are at Y = 0, raised pavements normally at 0.12.
2. **Join the graph explicitly.** Give each road a name, width, kind and ordered `[x,z]` points. Reuse exactly equal vertices at turns, stops and signals. A visual crossing alone adds no junction. [world.js](game/world.js) emits directed edges around roundabouts, excludes rail from the graph and excludes paths from driving. Its A* cost also changes with road type. [bus.js](game/bus.js) derives boarding positions from the routes. Check both directions and the last walk to each pin.
3. **Model the plot.** Add `{name,type,x,z,w,d,h,yaw,seed}` to `atlas.buildings`. Position is the centre, with the front at local −Z. The footprint blocks movement unless `solid` is false. Use [scholars.js](game/scholars.js) as a dispatcher example. Forward unhandled buildings to the previous `window.building`. The callback runs when a cell is first drawn at each detail level. Pair `G.push` and `G.pop`, seed variations with `G.rand(b.seed)`, and keep moving parts out of cached geometry. Register custom position/normal triangles with `G.define` before renderer creation.
4. **Give street objects collision.** After world compilation, try `world.furniture(kind,x,z,w,d,yaw)` once per fixture. Register the matching `world.feature(x,z,radius,draw)` only on success. The clearance test protects lanes and pin approaches. Registering solids inside the draw callback would duplicate them as detail changes. Roads, obstacles and art use separate spatial grids of 50, 24 and 58 metres respectively.
5. **Open an interior.** Call `rooms.add` before world compilation. Room origin is the threshold, local +Z leads inside. Supply name, transform, width and depth as `w,d`, a static `draw` callback and any `blocks`, `lights`, `spots`, `zones` and `aliases`. Blocks use full dimensions. Use `rooms.local` and `rooms.worldPoint` to convert positions. The gate registers a searchable entry pin. Most doors switch to a separate group. A `seamless` room shares the outdoor scene and needs a clear opening in the exterior collision. See [rooms.js](game/rooms.js) and [satchwell.js](game/satchwell.js).
6. **Make something happen.** A spot has local `x,z`, a title, text and optional `actions` containing pairs of button label and callback. F selects the nearest eligible spot within 2.65 m. A smaller `radius` also hides distant markers. Use `animate(time)` for changing props. Inspect [theatres.js](game/theatres.js) for raised floors, reversible actions and a continuation of the existing campus recording. Keep persistent choices in plain data such as `game.jobs`, call `game.save()` after a choice, and give old saves a default.

## Rendering limits

[geometry.js](game/geometry.js) groups transforms and material data by mesh. Each instance uses 16 floats. [render.js](game/render.js) reuses static GPU batches, rebuilds dynamic instances each frame and indexes matching vertices where possible. Outdoor cells build their detail levels lazily. The following figures are configuration values from the camera, cell selection and renderer, independent of measured frame rate.

| Preset | Pixel cap, approximate | Near / middle cell cutoffs | Street range | Sun map | Reflection per axis |
| --- | ---: | ---: | ---: | ---: | ---: |
| Economy | 0.92 MP | 55 / 130 m | 238 m | Off | Off |
| Balanced | 1.8 MP | 78 / 165 m | 332 m | 1536² | ⅓ |
| Fine | 3.5 MP | 101 / 200 m | 465 m | 2560² | ½ |

Cutoffs use distance to the cell centre. Range rejection also considers cell radius. The higher presets request supported multisampling up to 4×. Daylight, weather, proximity to water and interior state gate extra passes. Check [shaders.js](game/shaders.js) for material and lighting changes. Reuse sign text and colours. The label cache admits 4,096 distinct combinations before new signs lose their lettering.

[horizon.js](game/horizon.js) builds a second layer in 820 m cells. Three attributes hold the position, shape and paint of each tree or building. The direct and reflected views share a 0.1 m to 2 km depth range. The pass uses the game atlas beyond the street range, then blends the silhouettes into atmospheric haze. Run `node tools/check-horizon.js --browser` for the placement checks and paired captures with the skyline suppressed and enabled on each preset.

The grass material uses texture unit 12. The renderer generates the seamless 512 × 512 RGBA tile at startup. Its channels store brightness, dry straw and two normal components. The vertex shader keeps fine detail relative to a 16 m grid for precision. Run `node tools/check-turf.js` to compare the same strip of turf across lateral camera moves in all three presets.

`game.stats.bytes` includes retained instance buffers and the static skyline buffers. It excludes textures, render targets, the other base meshes and JavaScript memory. `parts` can count an instance in more than one pass. See [PERFORMANCE.md](docs/PERFORMANCE.md) for measurements and repeatable camera runs.

## Save compatibility

[save.js](game/save.js) writes `millweir:lastbus:3` to localStorage, with options in a separate key. App and browser stores are independent. A room saves an exterior position. A bus or cab saves a stop or kerb. The load path rebuilds the journal from stage and choices, identifies vehicles by original bay with an older index fallback and resolves typed destinations.

Preserve existing names when possible. On a rename, migrate old references in the reader before resolution. For a new top-level field update the save key list, supply a default and test a save without it. Changing chapter order also requires checking the stage validator, journal reconstruction and title text. A blocked position can recover on foot at a clear nearby point within 150 m. Recovery can fail if none is available. Test mode uses separate keys, including a shared restart key for the paired launch checks.

## Trace a walk before rebuilding

Run from the project root. This checks a route and samples the final straight stretch against static collision. The broader suite covers walking through the door and exercising controls.

```sh
node - <<'NODE'
require('./tools/test-world.js')
const gate=rooms.gates.find(g=>g.name==='Mathematics')
const path=world.route(atlas.start,gate.pin,false), end=path.at(-1)
if(!end)throw Error('No route to Mathematics')
const clear=Array.from({length:51},(_,i)=>i/50).every(k=>
  !world.blocked(end.x+(gate.pin.x-end.x)*k,end.z+(gate.pin.z-end.z)*k,.25))
console.log({nodes:path.length,finalMetres:world.dist(end,gate.pin).toFixed(2),clear})
if(!clear)process.exitCode=1
NODE
```

| After changing | Run from the source root |
| --- | --- |
| Geometry, roads or rooms | `tools/verify data` |
| Campus layout | `node tools/campus-plan.js` then `node tools/campus-plan.js --check` |
| A playable interaction | Add a focused input test to [tools/lens.js](tools/lens.js). Require the result in both hosts and register it in [tools/verify](tools/verify). Run `tools/verify browser`. |
| The Mac player or any runtime file | Quit the player, run `tools/build-app 1.8` with the intended numeric version, then `tools/verify`. The builder checks a signed candidate before replacing the root app. |
| A release | Commit manuscripts before `node tools/press.js`. Commit updated indexes and run `tools/package` with matching Mac resources. See [SHARE.md](docs/SHARE.md). |

Run browser captures serially because [tools/shoot](tools/shoot) shares a disposable profile. Run native self-tests serially because they share a snapshot path. Check [TESTING.md](TESTING.md) for scenarios and [MAC.md](docs/MAC.md) for the platform boundary.

### Multi-storey scenes and signs

The base room engine has optional entry, floor, boundary, door, illumination and exterior view functions. In Union South one model has two separate lists of obstacles, interactions and audio zones. The active list changes halfway up either flight. Matching height at the stair end prevents walking through a ceiling. The room test floods both reachable islands by following the actual walking code. Its exterior test also checks for a visual obstruction even where collision is disabled. See [the implementation](game/union.js) and [the checks](tools/check-union.js).

Signs use a packed sequence of masks with independently stored foreground colours. One 1,024-label layer starts on texture unit 0. A second on unit 6 is allocated at label 1,025. A final pair on unit 10 appears at label 2,049. Test the whole exterior and all interiors before extending the cast of places with `node tools/check-lettering.js`.

### Freezing a candidate

In a Git checkout, `tools/checkpoint 1.8` exports the committed runtime to a fresh directory under .work. It builds and tests there without replacing the app in the project root. To update the public-facing local copy, use `tools/build-app 1.1` on matching source. The two builds and the HTML all read the single launcher as their script manifest. Keep the version argument current.

### Joining a footpath

`onfoot.js` selects walkable approaches to the same graph used by the road and bus tools. `world.footRoute(a,b)` returns the intermediate waypoints, omitting the endpoints. It accepts a clear direct walk up to 68 m. A blocked first or last leg triggers a bounded search for another visible junction and a short sidestep if necessary. Off-graph estimates still have limits around deep courtyards, unmapped stairs and moving vehicles. The map and walking HUD must agree on endpoint handling. See `tools/check-onfoot.js`.

### The 1.8 release desk

- [contact.js](game/contact.js) coordinates the optional camera by Maths Pond, the delayed print and the kitchen display. The save holds a compressed photograph. A decoded image can arrive after the fridge has been built. The WebKit test loads the saved scene repeatedly and samples the actual texture. Keep this test when changing image lifetimes.
- [tape.js](game/tape.js) schedules the sound cues separately from live playback. A master is generated on demand. [SOUND.md](docs/SOUND.md) covers the 24 kHz WAV. A journey file carries choices. The desk can reconstruct the master from them.
- [Foyers](docs/FOYERS.md) are views of game interiors from selected doors. Moving visitors and some live detail appear on entry. [Performance](docs/PERFORMANCE.md) records the limitations of the background timing harness.
- The two photographic books run independently of the game. `node tools/record-trip.js` uses the scripted drive in Chrome and writes its proof under .work/longway. Inspect every indexed caption before replacing an edition. `node tools/capture-guide.js` captures the interiors into .work/akiv-guide. `node tools/walks.js --check` recomputes every walk using the bound edition’s pictures and text. Use `node tools/walks.js --photos .work/akiv-guide` to replace the plates. For a new room, pass `--tips PATH` with a JSON array in room order too. Use [the map sheet](CAMPUS-PLAN.html) and both guides for regressions after moving buildings.
