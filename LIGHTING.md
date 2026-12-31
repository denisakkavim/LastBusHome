# Lighting and surfaces

This describes the late December renderer. Follow the code in `game/geometry.js`, `game/render.js` and `game/shaders.js`. The browser entry and Mac wrapper use the same classic scripts. No generated textures need shipping.

## What one frame costs

```
static cell batches + live models
       |         |           |
       |         |           +-- daylight --> sun depth with leaf cutouts
       |         +-- wet or near water ----> mirrored camera colour/depth
       +-- direct camera --> opaque surfaces --> sky through gaps --> ground shadows
                                                    |
                                         resolve colour + depth
                                           |               |
                                      contact and air      |
                                           |               |
                                           +-- wet surface lookup --> lens response
```

The camera looks down negative Z. Eye height and transforms use metres. A cell caches one vertex array per mesh type. Its static bounds drive horizontal frustum culling, a smaller reflected set and a separate sun set. The 64-byte instance packs three scaled axes, position, colour and a material code. Five low bits carry the material index and upper bits carry a label index. Keep old material numbers stable. `G.define` takes position/normal triangle lists. A custom static mesh extending outside the unit box needs appropriate bounds if used at long range. All live models bypass that culler.

| Path | Economy | Balanced | Fine |
| --- | --- | --- | --- |
| Dynamic sunlight shadow | off | 1536² | 2560² |
| Wet reflection | horizon estimate | one third per axis | half per axis |
| Contact occlusion and diffused highlights | off | half per axis | half per axis |
| Geometry samples on tested Chrome / Metal | 1 | 2 | 4 |

Sampling uses the intersection of RGBA8 and depth24 modes reported by the driver, up to four samples. If no mode fits, the direct texture path remains available. Balanced and Fine also filter high contrast edges in the final pass. The current screen-size policy belongs to `game/core.js`. The framebuffer sizes in this table describe auxiliary passes. The `bytes` field of frame statistics counts resident instance buffers only. It cannot measure whole-process or unified memory use.

## Materials and lights

- `skin` adds broad bounced light to the face and a warm rim. `wool` follows model-local coordinates. `vehicle` expects a saloon windscreen in local metres, front toward negative Z. The cabin is a parallax approximation. `lacquer` supplies clearcoat reflections. Car glass sees ceiling strips while inside.
- `sash` filters its glazing bars by projected width. `display` projects an inset shop interior. The four nearest separate displays can add light near a shop at dusk. Up to twelve other lights come from the world and vehicle systems. Lamp head geometry corrects the approximate pole positions. Only the sun casts full geometry shadows. Window and lamp light can leak through solid objects.
- The atmosphere uses noise at several scales, two drift speeds, a horizon tint, night lamp scatter and shadow-map samples along a ray facing the sun. The camera depth gives the stop point. The shadow map follows the camera on a fixed light-space texel grid.
- Reflections use one horizontal plane at the street datum. The camera clips away objects below 0.126 m. A guard band above the horizon accounts for ripple distortion. Wet hills, raised kerbs, the shoreline and close tyres can show a height mismatch. Glass on vertical façades uses a synthetic opposite street.
- For signs, each tile is 256 × 64 with six levels. Two 4096² R8 layers hold 2,048 alpha masks. Their exact texture payload is 44,728,320 bytes plus an 8,192-byte foreground palette. Background colour comes from the instance. A new sign builds only its own mip chain. `G.labelTypeface?.(text,background,foreground)` can supply a Canvas font shorthand. Repeated text and colours share the same label for the entire session. The capacity is fixed. Signs above that limit fall back to an unlettered board.

## Reproducible camera checks

Run from this project using the installed Chrome test helper. Each capture writes to the ignored project work directory. Compare like resolutions, FOVs, weather, time and geometry revisions. The walking test forces one pixel back from the GPU each frame. Timings include the game update and render overhead. That measurement differs from requestAnimationFrame cadence and from display presentation.

```sh
tools/shoot town 'view=-65.3,-189,3.14159,-.12,15.35,.17,0,2&clean'
tools/shoot lawn 'view=-66,-156,3.5,.045,8.3,.15,1,2&clean'
tools/shoot rain 'view=-69,-178,-1.6,.04,15.35,.91,1,2&clean'
tools/shoot lamps 'view=-69,-178,-1.6,.04,19.5,.945,1,2&clean'
tools/shoot river 'view=5.8,-3.2,1.3,-.125,14,0,1,2&clean'
tools/shoot hall 'room=WMG&at=0,6.6,3.14,.06&clean'
tools/shoot walk 'bench=60&quality=1'
tools/shoot fine 'bench=65&quality=2'
```

## Checkpoint measurements

31 December 2026 GMT, 00.22, headless Chrome 159 on ANGLE Metal, Apple M3. The walking tests used a 1280 × 800 outer window. A higher internal scale on Fine was active. Other local work was running.

| Preset | Pixels | Measured steps | Median ms | 95th percentile ms | Last mesh draws |
| --- | --- | --- | --- | --- | --- |
| Balanced | 1280 × 657 | 60 | 10.8 | 14.3 | 507 |
| Fine | 1792 × 920 | 65 | 13.9 | 18.1 | 608 |

The integrated smoke run went from the Parade through driving, walking, campus and city routing, bus use and opening the map with no reported GL error. A separate local staging launcher preallocated 1,024 inert labels before startup. The Town Hall scene still had readable plates, shop signs and bus destination with 1,226 records. Both image checks reported four samples and zero GL errors.

Two earlier short, independent wet walking runs used the regular animation callbacks, a 1512 × 839 CSS viewport at a scale factor of two, the title bypassed, HUD enabled, and isolated browser storage. The earlier Fine sample at 2268 × 1259 returned 37.44 callbacks per second. A later Fine sample at 2495 × 1384 returned 60.03 after a renderer and content change. These 2.6-second snapshots are sensitive to machine load and do not establish sustainable performance. Raw intervals for both are in `chronicles/experiments/luc-wet-*.json`. Repeat current tests with `node tools/benchmark.js wet` for a newer short sample. Recheck the Mac wrapper separately.

## Floor and window pass, 31 December 00.33 GMT

Outdoors on Balanced and Fine, a camera-centred R8 tile holds contact strength over 56 × 56 metres. Its 1280² samples use 1,638,400 bytes before driver overhead. Static cells cache the footprints of the low walls and steps. Live batches submit sole, wheel and car shapes. MAX blending preserves the strongest darkening. The shader attenuates colour and reflected light together. This estimate cannot distinguish stacked floors or resolve the exact shape of a shadow from an object above the tile. Isolated interiors and Economy retain projected shadow decals. The façade improvements are parallax effects. The rooms simulated behind sashes do not change the explorable floor plans.

The tile was sampled in a frozen copy of the launcher with matching source data. In the two unscaled walk frames, sample mean brightness as 0.2126R + 0.7152G + 0.0722B in stored 8-bit RGB, using half-open pixel ranges from the upper left. This is an image comparison, not a physical luminance measurement.

| Screen patch | X | Y | Earlier | New |
| --- | --- | --- | --- | --- |
| Pixo rear bumper shadow | 788–853 | 497–505 | 32.18 | 19.18 |
| Foot of steps | 75–137 | 562–573 | 68.24 | 59.45 |
| Right sole | 644–660 | 659–665 | 49.63 | 40.07 |
| Between shoes | 635–642 | 649–659 | 32.81 | 50.59 |

Camera command `tools/shoot ground 'view=-65.3,-188.5,3.184,-.22,14,0,0,1&clean'`. Eighteen private runs included Economy, Balanced, Fine, title, street, campus, pub and WMG, a story portrait, smoke and journey. The integrated 27-frame journey and title also reported GL error zero in Chrome. Forced-sync M3 results in milliseconds for the older and newer renderer in the frozen launcher were 11.1/19.9 vs 9.1/12.8 median/p95 on Balanced, and 15.5/19.5 vs 15.0/16.9 on Fine. Other concurrent jobs varied across runs.
