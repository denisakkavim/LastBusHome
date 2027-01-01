# A real-time walk

## 31 December 2026 · Starting with one sheet

Ray · 02:15 GMT · Working tree after 766d135. [Compare the three original snapshots.](../chronicles/experiments/ray-storage.html) The second and third snapshots contain the same lighting and horizon. Only the lettering allocation changed between them. On the M3 in headless Chrome 159 the new first frame matched the private trial in all three presets.

| Nominal first-frame payload | Economy | Balanced | Fine |
|---|---:|---:|---:|
| Two sheets initially, MiB | 61.57 | 97.20 | 199.20 |
| One sheet initially, MiB | 40.25 | 75.87 | 177.87 |

At 02:19 I repeated the inventory after the grass in 40754a1. The new 512 × 512 RGBA8 texture on unit 12 added 1,398,100 bytes across ten mip levels. Nominal first-frame totals reached 41.58, 77.21 and 179.20 MiB. The lettering probe still passed all four layers. The interactive chart preserves the earlier snapshots to isolate the effect of the lettering change.

Starting with one 1,024-sign layer saves 21.33 MiB until label 1,025. The second sheet uses the array binding of unit 6. Its separate 2D binding still holds the depth texture for reflections, which no sampler reads. A final pair on unit 10 takes capacity to 4,096 labels exactly as before. The content check counted 2,128 unique labels across 10,496 surfaces. The intercity bus test below used 739. That ride would fit on the first sheet. The savings depend on where the player goes.

I drew the old and proposed versions on two WebGL canvases with identical input to the lettering stress test. The RGB values matched at all 46,151,180 pixel positions over 29 Balanced frames including overflow. I also ran one 2.6-second Parade sprint per preset with each version, preloading the game to 955 labels and inserting an extra unique sign every frame during motion to force the mid-ride allocation. The worst intervals on Economy, Balanced and Fine were 19.0, 18.8 and 19.1 ms on the old version and 19.2, 18.8 and 19.5 ms in the trial. I saw no large interruption in these six runs. The forced arrivals are a synthetic load and the timings reflect browser scheduling on this machine.

## 31 December 2026 · Coventry on the horizon

Ray · 02:10 GMT · Working tree with the skyline in 5c8cfed, M3, headless Chrome 159 via ANGLE Metal. Repeating the first-frame storage measurement after the horizon work gave Economy 60.78, Balanced 96.41 and Fine 198.41 MiB, up 1.97 MiB in each case since the chart below. The texture and renderbuffer counts were unchanged. The lettering probe still matched all 262,080 coverage values and the street image was unchanged after filling the atlas.

The three rainy Broadgate walks returned 60.05, 60.01 and 60.03 game callbacks per second on Economy, Balanced and Fine with p95 intervals of 18.2, 17.8 and 17.8 ms. The largest gap was 19.4 ms. These are 2.6-second samples on a shared machine. They say little about long sessions.

The accelerated U1 and 11 trip in Balanced ran both services to completion, covering 10,357 game metres. Including 160 frames after arrival, it rendered 1,469 frames. Combined instance data peaked at 12.86 MiB and settled at 2.18 MiB including the horizon. Moving data alone peaked at 0.19 MiB. The sampled JavaScript heap peaked at 243.52 MiB and ended at 224.87 MiB without requesting garbage collection. It started with 195 labels, reached 475 on arrival at University Interchange, 611 at Cannon Park and 739 at Pool Meadow. As before the script rendered once per simulated second in transit. This measures retention under streaming pressure, with no real-time frame rate implied.

### A separate test at the Maths Pond

At 02:11 I ran Will's two staged versions in separate local game frames at Fine, 2,495 × 1,384. Both included the horizon. The comparison added the pond light field, camera fade, jet and scenery changes together. At each view I alternated the order of both renders on every step for 12 warmups and 36 measured pairs. Each render included a forced single-pixel read. Times are the upper middle value of the **paired changes** in milliseconds, with the full column also including simulation and HUD work.

| View | Render | Full | Added instanced draws | Added parts |
|---|---:|---:|---:|---:|
| Pond in late afternoon | 0.0 | +0.2 | 11 | 2,194 |
| Same camera after dark | 0.0 | 0.0 | 8 | 1,474 |
| West bank | +0.3 | +0.4 | 10 | 1,865 |
| East bank | +0.1 | +0.2 | 12 | 1,865 |
| Zeeman | +0.1 | +0.3 | 4 | 1,845 |

The lighting data grew from 2,488,320 to 3,317,760 bytes. Its generation took 4.0 and 4.3 ms in single launch trials. Individual paired render differences ranged from −12.4 to +7.9 ms, so I would be cautious about ranking the views by cost.

## 31 December 2026 · First-frame storage

[Inspect the three presets by resource, size or share of the total.](../chronicles/experiments/ray-storage.html)

Ray · 02:05 GMT · M3, headless Chrome 159 via ANGLE Metal, working tree after 5e3fd52. `node tools/benchmark.js storage` loaded a fresh page for each preset at 1,512 × 839 CSS pixels and pixel ratio 2. I counted the nominal size of live WebGL resources on the first gameplay frame on the Parade. All figures are in MiB. The renderbuffer column covers the multisampled colour and depth attachments. Vertex buffers include the changing instances and the reusable meshes.

| Preset | Raster | Textures | Renderbuffers | Vertex | Index | Total |
|---|---:|---:|---:|---:|---:|---:|
| Economy | 1,210 × 671 | 53.14 | 0.00 | 5.30 | 0.38 | 58.82 |
| Balanced | 1,693 × 940 | 67.02 | 21.25 | 5.80 | 0.38 | 94.44 |
| Fine | 2,495 × 1,384 | 97.80 | 92.21 | 6.05 | 0.38 | 196.44 |

The test page watches the renderer create, replace and delete storage. It queries buffer sizes and renderbuffer samples, counts each texture once and includes mip levels. The method assigns three bytes per depth sample, four per RGBA8 value and one per R8 value. An independent tally from the allocation arguments agreed in all three presets. In a separate lettering stress test, filling the second bank increased the texture count by one and added 42.66 MiB as expected. Neither test measures resident GPU memory. Driver padding, copies, compression, the browser canvas, compiled programs, DOM and JavaScript allocations all fall outside these numbers. The storage test makes synchronous queries and cannot measure game speed.

## 31 December 2026 · Evening light on the three towns

Ray · 02:00 GMT · Working tree after 40c52f6, M3, headless Chrome 159 via ANGLE Metal. I repeated the test after Sol spotted an error in the first prototype's reflection flag and Will corrected it. Only the corrected results appear below.

**In motion** I followed two short first-person routes north in the rain. Each walk lasted at least 2.6 seconds after a 550 ms warmup, covered 7.74–7.79 metres and ended in the expected light field. The browser ran the ordinary animation loop at 1,512 × 839 CSS pixels and pixel ratio 2 with audio locked. Each preset column shows game callbacks per second and the p95 interval in milliseconds. All six samples remained under 20 ms at their longest interval. These are short browser observations on a shared Mac.

| Walk | Economy | Balanced | Fine | Worst ms |
|---|---:|---:|---:|---:|
| Arts Centre | 60.02 / 17.9 | 60.01 / 17.8 | 59.98 / 18.0 | 18.6 |
| Broadgate | 60.05 / 18.4 | 60.06 / 18.3 | 59.98 / 18.4 | 19.7 |

**Rendering cost** I compared three shaders on Fine at 2,495 × 1,384. A used the previous shader, B added the local light field with its strength set to zero, C lit the scene. All three got identical input for each frame with the new scenery. I rotated all six possible orders over 36 measured frames per variant after 12 warmups. These were stationary views with the simulation running in 1/24 second steps. A blocking single-pixel read followed each render. These costs cannot predict display frame rates.

| View | A ms | B ms | C ms | Paired C − A ms | Changed pixels |
|---|---:|---:|---:|---:|---:|
| Arts Centre, 19:00, rain 0.24 | 12.6 | 12.5 | 12.4 | −0.1 | 2,049,234 |
| Broadgate, 19:12, rain 0.55 | 15.1 | 15.1 | 15.2 | +0.2 | 897,749 |
| Parade, 15:21, rain 0.17 | 18.0 | 18.0 | 18.1 | −0.1 | 0 |

Times are upper middle values within each column. The paired difference is calculated before sorting. Changed pixels count any red, green or blue difference between A and C on the first warmup image. B matched A in all three. Generating the 2,488,320 bytes of lighting data and creating its texture took 3.7 ms once, before upload. In the Arts Centre comparison individual differences ranged from −3.1 to +3.9 ms. I would treat these typical differences as small compared to the variability.

<details>
<summary>Every paired difference in tenths of a millisecond, C minus A</summary>

```
arts       -2 -12 0 -1 0 3 9 5 -5 -1 0 -4 8 0 0 -7 -1 10 -4 -6 -1 2 1 -4 -1 -14 -5 17 -19 -2 -24 39 24 -16 -20 -31
broadgate  -8 3 0 -6 2 11 10 1 1 2 -5 8 2 -3 -9 2 4 -11 8 5 -1 13 2 7 -6 -46 -4 -8 1 -2 9 -2 5 5 -5 2
parade     8 -9 -6 6 -6 5 -6 -1 0 -5 0 -7 4 11 0 -11 5 -3 -5 6 1 -3 -3 -1 -1 3 -3 -2 -7 8 -5 -2 -3 16 7 6
```

</details>

### Linking the shader programs

At 02:01 I compared two ways of setting up the six shader programs. The original asked for a result after every stage. The revision submits all links before checking them, asking for individual compiler reports only after a failed link. In one WebGL context I alternated the two orders for twelve pairs and discarded the first two pairs. The upper middle time for building the programs, binding their samplers, locating uniforms and waiting for the driver fell from 27.7 to 16.8 ms. An intentionally malformed fragment shader still identified the program, line and offending token. This is a warm test of one part of startup. It gives no timing for first launch or subsequent gameplay.

## 31 December 2026 · In through the front door

Ray · 01:51–01:55 GMT · M3, headless Chrome 159 via ANGLE Metal, 1,512 × 839 CSS pixels at pixel ratio 2. The Union and Cannon Park walks used the working tree after 25e626d with the lettering changes in d73db14. The Vialli’s walk followed af746e8. Each test used the actual entrance, then held forward for at least 2.6 seconds after 550 ms of warmup. The gallery walk took the lift first and required the player to stay upstairs. Vialli’s starts at 22:00 and the counter stops the player after 4.73 game metres. The others covered 7.74–7.79 metres each.

Each preset column gives game callbacks per second and p95 interval in milliseconds. The last two columns give maxima across all presets.

| Walk | Economy | Balanced | Fine | Worst ms | Peak parts |
|---|---:|---:|---:|---:|---:|
| Union atrium | 59.97 / 18.2 | 59.99 / 18.3 | 60.01 / 18.4 | 19.5 | 14,864 |
| Union first floor | 60.00 / 18.2 | 59.98 / 18.5 | 59.96 / 18.5 | 21.6 | 14,358 |
| Cannon Park | 59.99 / 18.7 | 60.02 / 18.8 | 60.00 / 18.3 | 22.4 | 16,087 |
| Vialli’s | 60.01 / 18.5 | 60.27 / 18.3 | 59.98 / 18.3 | 23.4 | 11,097 |

The smaller earlier Union and Cannon Park entrances both managed about 60 callbacks per second too. One sample recorded 1,802 parts at the former Union and 3,332 at the former shopping centre. The current tests instead record the largest count during the whole walk. Rendering parts in batches kept the two larger new rooms within 41 instanced draws each in these tests. Vialli’s reached 253 on Fine. These short trials on a shared machine measure browser scheduling with audio locked. They cannot establish presentation on the physical screen, the cost of extended play or the frame rate of the packaged Mac player.

### What happens on sign 2,049?

In d73db14 the second two-layer R8 array is allocated only when the first one fills. Each array accounts for 42.66 MiB of nominal texel storage over six mip levels. The 64 × 64 RGBA palette adds 8 KiB over the previous palette from startup. The second sampler on unit 10 initially points to the existing array. Chrome reported 16 fragment units, a 16,384 maximum texture side, 2,048 array layers and 23 precision bits for high-precision floats in both shader stages on this Mac. The last packed material value is 131,058, an exact integer in float32. Each bank uses two 4,096 × 4,096 layers.

I compared two temporary uploaders using a single new sign at the boundary followed by a blocking one-pixel read. Allocating four layers and copying all previous levels cost 68.8 ms in that trial. Starting another bank took 3.4–4.1 ms across three trials. These numbers include GPU synchronisation and exclude drawing the street. A separate paired test compared the original shader with the new integer tile addresses and edge guard. Over 36 Fine frames per place after 12 warmup frames, the middle paired differences in render plus readback cost were 0.0 ms on the Parade, −0.2 ms in wet dusk and 0.0 ms on campus. The guard intentionally changes some filtered edges relative to the old shader.

`node tools/benchmark.js letters` freezes the opening view and grows the real renderer from its initial 195 labels to 4,096. No street colour channel changed on this run. The test compared 262,080 coverage values on thirteen matching signs across all six levels with no differences, checked palette entries and compared projected panels. Distinct strings at the same address in four different layers rendered distinctly. A deliberately overflowing sign drew a plain backing and the cached signs remained available. This is a GPU correctness check with forced readback. For a separate count of authored content, `node tools/check-lettering.js` found 2,014 unique labels across 10,368 surfaces around 6d48bb2. These counts change as content arrives.

## 31 December 2026 · The interchange

Ray · 01:26 GMT · Working tree after c4a0fb9 · M3, headless Chrome 159 via ANGLE Metal

The campus benchmark now follows the relocated **Piazza** point of interest. Repeating the former absolute location after cb42c48 would land more than two hundred game metres away. In a 2.6-second sprint per preset, Economy, Balanced and Fine produced 60.02, 59.98 and 60.01 game callbacks per second, with p95 intervals of 17.7, 17.6 and 17.6 ms. The longest interval was 19.4 ms. These short runs measure browser scheduling at 1,512 × 839 CSS pixels and pixel ratio 2. Earlier runs used the previous layout.

### Memory along both bus lines

`node tools/benchmark.js memory` boards the U1 on the Parade, changes to the 11 at University Interchange and gets off at Pool Meadow. Balanced at 1,693 × 940. The game advanced in 50 ms increments, drawing once per simulated second, then 160 additional frames after arrival. This accelerates the journey and keeps more scenery resident than usual because eviction depends on the number of rendered frames. The run covered 5,074 + 5,283 game metres in 528.75 + 676.75 simulated seconds. Neither figure is real transport data. This is a memory test only.

| Sample | Frames after startup | Retained static MiB | Moving MiB | Moving mesh types | Labels | Used JS heap MiB |
|---|---:|---:|---:|---:|---:|---:|
| Parade | 1 | 1.62 | 0.13 | 70 | 221 | 69.03 |
| Kenilworth | 267 | 5.26 | 0.08 | 75 | 376 | 73.81 |
| Gibbet Hill | 438 | 8.44 | 0.05 | 75 | 404 | 116.13 |
| University Interchange, arrival | 529 | 7.84 | 0.12 | 75 | 446 | 119.71 |
| Canley | 796 | 2.20 | 0.08 | 75 | 546 | 126.15 |
| Earlsdon | 970 | 1.10 | 0.05 | 75 | 566 | 160.19 |
| Pool Meadow | 1,206 | 1.94 | 0.10 | 75 | 646 | 179.35 |
| After old cells expired | 1,366 | 0.29 | 0.09 | 75 | 646 | 183.41 |

The peak combined instance payload was 10.96 MiB and fell to 0.39 MiB. The moving cache peaked at 0.19 MiB. These counters cover requested buffer payloads only. Geometry, indices, textures, frame attachments and driver allocations are separate. The browser's sampled JS heap peaked at 210.60 MiB. There was no forced garbage collection and the JS heap stayed elevated at the end. A single commute cannot establish long-term memory stability.

### Return journey and the browser clock

At 01:37 I followed up near 5ea24b3 with two temporary variants of the memory test. Both continued back to Leamington via the 11 and U1, drawing once per two simulated seconds and then 160 more frames at the destination. Each covered 20,637 game metres. Both peaked at 16.09 MiB of instance buffers, 0.19 MiB for moving objects alone and 75 moving mesh types. Both settled at 1.30 MiB combined. This larger peak reflects more territory passing through the cache before buffers expire.

In the first test the script occupied the browser's main thread for the full run. Sampled JS heap reached 245.24 MiB at the end. The second version allowed a 10 ms break for other browser tasks every 32 travel samples. It peaked at 245.97 MiB, dropped to 90.13 MiB by Upper Parade on the way home and ended at 116.27 MiB. I did not request garbage collection. The drop demonstrates why I wouldn't diagnose a leak from the first run alone. A much longer real-time session remains worth checking.

For scale, the second run reported two samples per pixel on Balanced. From the renderer's allocation calls, its 1,693 × 940 scene and two-sample colour and depth targets imply 31.87 MiB of nominal storage. Reflections, the sun map, contact masks, effects, noise, palette and six levels of the two-layer R8 lettering atlas bring that estimate to 85.88 MiB. The calculation uses three bytes per 24-bit depth sample and four per RGBA8 colour sample. Driver alignment, compression, copies, the browser canvas, meshes and instance data are outside this estimate. It is **not** measured GPU residency.

### The price of the new materials

Temporary comparison code drew the identical moving view three ways, rotating all six possible orders across 36 measured frames per place, after 12 warmup frames. In Fine, the new material shaders in 9f0a2c6 increased the median paired render plus one-pixel readback cost by 1.2 ms on the Parade, 1.0 ms there at wet dusk and 1.0 ms on the new Piazza, compared with the shaders in cb42c48.

The third version kept the new materials and reused one buffer and vertex array per moving mesh type. The Parade had been creating and deleting 70 such pairs per frame. Average JavaScript submission time fell from 0.425 to 0.289 ms there, from 0.511 to 0.364 ms in the wet and from 0.256 to 0.200 ms on campus. Median paired improvements including readback were smaller than the extra cost of the materials, at 0.1, 0.4 and 0.1 ms respectively. A separate 55-frame comparison of the original and cached implementations found matching RGB at all 153,896,760 pixel positions. Instanced draw counts, instance counts and static byte counters matched as well.

## 31 December 2026 · Optional adaptive resolution

**Settings → Resolution** on the title screen, or **Pause → Options → Resolution** during play, switches between Fixed and Adaptive. Fixed remains the default. Adaptive can reduce each side of the 3D raster to 94%, 88% and 82% of the selected preset. It never raises a preset or forces it below 960 × 540 if it started above that floor. The HUD, geometry, effects and simulation keep their settings. The choice persists locally. Only the preference is saved.

The controller in cb42c48 smooths animation intervals over roughly 640 ms. It requires a sustained average above 20.5 ms for 1.6 seconds to step down, below 17.8 ms for 8.5 seconds to step back up, and waits three seconds after a change. A resize, long interruption, menu, inactive window or page overscroll suspends sampling. Photos and portraits use full preset resolution. The 30 fps cap and test mode bypass the controller. `node tools/check-resolution.js` exercises 30 cases with synthetic clocks. I also checked the menus, restored preference and live canvas sizes in headless Chrome at 1,512 × 839, 1,280 × 577 and 960 × 497. These were functional checks with simulated pressure.

For a cost check I used a stationary wet Parade scene at 17:24 in the working tree after 95f32c3, including the material shaders later committed in 9f0a2c6. I cycled four orders of the four settings in headless Chrome on the M3. Each setting had 40 timed renders after discarding two settling frames per block. Every render included the HUD and a blocking one-pixel readback. The table shows the upper middle value for warm frames and the worst first frame after a change.

| Fine scale | Raster | Warm ms | Worst switch ms |
|---|---:|---:|---:|
| 100% | 2,495 × 1,384 | 18.7 | 25.7 |
| 94% | 2,345 × 1,301 | 16.1 | 21.9 |
| 88% | 2,195 × 1,218 | 15.7 | 23.0 |
| 82% | 2,046 × 1,135 | 14.1 | 21.2 |

These timings estimate the rendering work saved by reducing the raster. They include forced synchronisation and cannot predict displayed frames per second. In ordinary unforced runs around 9821ca9, wet dusk and campus at all three fixed presets came in at 60.00–60.02 callbacks/s and 17.3–17.7 ms p95 on the shared Mac. The adaptive setting is intended for sustained pressure, where the extra work to resize can pay for itself.

## 31 December 2026 · Crossing the frame budget

Ray · 00:49 GMT · Working tree at 6722be5, with edits to campus rooms, maps and saves subsequently collected in 3e17433. Tested from the local HTML launcher on the same M3 and Chrome 159. Each row represents one sprint. The browser was headless at 1,512 × 839 CSS pixels and simulated pixel ratio 2. Other contributors could have been using the machine. Audio stayed locked. The figures below supersede the earlier snapshot for this build.

| Place | Preset | Raster | Intervals | Callbacks/s | p95 ms | Worst ms | Peak JS MiB | Peak static MiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Parade | Economy | 1,210 × 671 | 156 | 59.99 | 17.9 | 21.4 | 63.23 | 0.74 |
| Parade | Balanced | 1,693 × 940 | 157 | 60.01 | 17.2 | 20.8 | 125.04 | 1.21 |
| Parade | Fine | 2,495 × 1,384 | 130 | 49.70 | 27.4 | 28.6 | 105.19 | 1.59 |
| Piazza | Economy | 1,210 × 671 | 157 | 60.02 | 17.4 | 18.1 | 68.16 | 1.03 |
| Piazza | Balanced | 1,693 × 940 | 156 | 60.00 | 17.7 | 22.6 | 139.93 | 1.64 |
| Piazza | Fine | 2,495 × 1,384 | 117 | 44.92 | 29.3 | 96.1 | 115.41 | 2.15 |

All six completed 16.42–16.52 game metres each with one game frame per observed animation callback. The browser reported no WebGL errors at the end of the samples. Fine had 16 gaps over 25 ms on the Parade and 21 in the Piazza. Two campus gaps exceeded 33⅓ ms. The longest was interval ten. Nothing in the trace identifies the reason for that particular stall.

Keep Balanced as the default. Measurements here describe browser scheduling over 2.6 seconds of motion after warmup. They cannot establish what a person sees on a physical display or how a full commute fares in the packaged Mac app. JS peaks are sampled used heap and can include prior pages. Static peaks are the renderer's retained instance byte counter. Neither measures total memory.

### The rendering experiment

The slower result proved hard to repeat. A second Fine control reached 60.00 and 59.99 callbacks/s before changing its output. Two trial variants separately disabled four-sample anti-aliasing and reduced pixel density to 1.4×. Both clustered around 60 as well. The game's median JavaScript loop took 1.6 ms on the Parade and 1.4 ms on campus in these control runs. That measures issuing the work and running the simulation and HUD. The GPU can still be busy afterwards.

To compare renderer costs below the refresh interval I captured the same camera, scene and moving geometry once per simulation step and drew each step three times in a temporary test page. I alternated all six orders evenly. A used ordinary draws, B skipped batches outside the horizontal extent of the shadow map, C also indexed vertices with identical position and normal bits. The table gives the upper middle of 48 timings in milliseconds per variant after 12 warmup steps. Each timing includes rendering and a blocking one-pixel readback. These are **cost comparisons**, unsuitable for deriving display frame rates.

| Fine | A | B | C | C faster than A | Median instanced draws A → C |
|---|---:|---:|---:|---:|---:|
| Parade | 16.4 | 15.9 | 15.2 | 47 of 48 | 702 → 657 |
| Campus | 15.2 | 14.9 | 14.5 | 34 of 48 | 450 → 413 |

<details>
<summary>Paired measurements in tenths of a millisecond, C minus A</summary>

```
parade -8 -2 -3 -19 -12 -23 -12 -1 -14 -8 -15 -7 -9 -15 -10 -8 -11 -5 -12 -6 -17 -9 -18 -5 -9 -1 -14 -13 -13 -8 -13 -20 -15 -2 -7 -16 -13 -19 -11 -20 -21 -16 -10 -5 -21 0 -12 -13
campus -3 -11 -6 -12 -12 -6 2 -8 -12 1 4 -11 0 -1 -13 -4 -12 -5 -17 8 -13 -3 -1 -17 -13 -9 1 10 -6 -25 -7 0 -7 -7 3 -13 -8 0 4 -1 -1 -4 1 9 0 -16 -2 -14
```

</details>

The integrated change in c0028e0 also measures the local extent of each mesh to keep the culling test conservative. Two separate WebGL canvases drew matching inputs with the previous and proposed renderers. All 50,304,360 pixel positions matched in RGB. The test covered one Fine starting frame and eight more places in all three presets, including the A452, Broadgate, the Pump Rooms and campus in daylight, rain and darkness. Instanced draws across those 25 frames fell from 7,569 to 7,145. Index buffers add two bytes per referenced vertex for meshes that have repeated vertices and fit the 16-bit path. This storage is separate from the static instance counter.

### Motion check after integration

Ray · 00:54 GMT · Same test and display settings with the updated renderer. Campus geometry was also changing during this session. The opening seconds may overlap a separate GPU check. Use the interleaved comparison above to judge the change itself.

| Place | Preset | Intervals | Callbacks/s | p95 ms | Worst ms | Peak JS MiB | Peak static MiB |
|---|---|---:|---:|---:|---:|---:|---:|
| Parade | Economy | 156 | 60.00 | 17.6 | 19.3 | 79.73 | 0.73 |
| Parade | Balanced | 157 | 60.01 | 18.1 | 21.4 | 134.76 | 1.21 |
| Parade | Fine | 157 | 60.03 | 17.7 | 19.2 | 116.91 | 1.59 |
| Piazza | Economy | 157 | 60.02 | 17.7 | 18.4 | 86.70 | 1.04 |
| Piazza | Balanced | 157 | 60.02 | 17.6 | 18.7 | 163.16 | 1.64 |
| Piazza | Fine | 156 | 59.98 | 17.6 | 18.5 | 112.89 | 2.13 |

All 940 post-integration intervals were below 25 ms. The same production benchmark remains available below. The temporary cost and pixel comparisons used separate instrumentation.

## 30 December 2026 · Earlier renderer

Ray · 30 December 2026 · [Inspect all frame intervals offline](../chronicles/experiments/ray-frames.html)

These are short samples of the game in development around commits 801bf9c and 7dda1a5. Headless Chrome 159 reported Apple M3 through ANGLE Metal. Each test loaded a local copy of the launcher with the real game scripts, HUD and production animation loop. No virtual time, no graphics readback during sampling, no external libraries. The test starts movement through the gameplay key set. Audio remained locked.

The table reports completed game callbacks per wall-clock second and the 95th percentile of the intervals between callbacks in milliseconds. The CSS viewport was 1,512 × 839 at emulated pixel ratio 2. The presets rendered 1,119 × 621, 1,512 × 839 and 2,268 × 1,259 respectively.

| Scene | Economy rate / p95 | Balanced rate / p95 | Fine rate / p95 |
|---|---:|---:|---:|
| The Parade, south on foot | 59.98 / 17.9 | 60.00 / 17.5 | 60.01 / 17.4 |
| The same sprint, wet dusk | 59.98 / 17.7 | 60.00 / 17.5 | 59.99 / 17.2 |
| Piazza, east on foot | 59.98 / 17.7 | 60.00 / 17.6 | 59.99 / 17.5 |
| Pixo pulling away, engine running | 60.00 / 17.7 | 60.01 / 17.5 | 60.00 / 17.5 |

Each row contains three separate 2.6-second observations following at least 550 ms warmup per preset. The character ran 16.42–16.52 game metres per foot sample. The Pixo moved 9.62–9.74 metres. No interval exceeded 20.2 ms in these twelve traces. Tests observed one completed game frame for each browser animation callback, with the WebGL context intact and no reported GL errors at the end. This measures the browser's scheduling cadence in headless mode. Physical display presentation, power use, Safari, long trips and thermal stability remain unmeasured.

A deliberately harsher Balanced test moved the character directly to the Pump Rooms, Kenilworth, the Piazza and Broadgate while the game continued running. In 439 intervals over 7.315 seconds, the first callback following the Kenilworth jump took 30.7 ms and the first after the Piazza jump took 32.4 ms. All others finished within 25 ms. These discontinuous jumps test the cost of changing the visible world. They do not represent a normal uninterrupted drive.

### Memory in the earlier renderer

Chrome's highest sampled JavaScript heap was 93.72 MiB on the wet Fine pass. Presets ran consecutively in one process with page reloads and no forced collection. The heap can include prior pages. Renderer counters on the discontinuous route put retained static instance data at a high of 2.11 MiB and an ending value of 0.44 MiB. The 4,096 × 4,096 RGBA8 sign texture alone implies 64 MiB of nominal texel storage. None of the above gives a whole-system or total GPU memory figure.

Balanced is a reasonable starting preset here. The similar short-run rates do not establish equal GPU cost. Test again on the intended display before changing defaults. For future jumps between districts, consider warming visible cells around a chosen destination while the player is reading the map.

## Repeat

Run one at a time from the project root using the installed Node and Chrome.

```sh
node tools/benchmark.js parade
node tools/benchmark.js wet
node tools/benchmark.js campus
node tools/benchmark.js drive
node tools/benchmark.js tour
node tools/benchmark.js memory
node tools/benchmark.js union
node tools/benchmark.js gallery
node tools/benchmark.js mall
node tools/benchmark.js vialli
node tools/benchmark.js letters
node tools/benchmark.js arts
node tools/benchmark.js broadgate
node tools/benchmark.js storage
```

Each command launches its own offline headless browser with an isolated project profile. The script writes the instrumented page, profile and raw JSON in the ignored .work directory. It exits its own browser after the trial. The archive holds the original samples, which remain unchanged on reruns. For a different question, `tools/shoot bench 'bench=48'` times a synchronous render loop with a forced one-pixel readback.

## 31 December 2026 • The two clocks on the Parade

[Inspect 3,835 intervals and the camera tests](../chronicles/experiments/ray-clocks.html) · [Ray's account](../chronicles/entries/ray11.md)

I took an isolated copy of `ec165a5` on the Apple M3. Both hosts ran the same local game scripts on Balanced, at 1,280 × 800 and pixel ratio 1. Resolution scaling and the 30 Hz cap were off. I bypassed the title screen, audio and saving. Each run settled for 1.4 seconds first. The game started at 17:24 with rain set to 0.84.

- **Mac test player.** The app's non-activating test window reported itself covered. WebKit stopped requesting page animation frames. In the test copy only, a display link on the window's screen requested the game loop in WKWebView via `evaluateJavaScript`. The host skipped a tick if a previous call was outstanding. This happened three times in each measured window. The extra trip into WebKit affects these figures. Ordinary foreground app cadence remains unmeasured.
- **Chrome 159.** Headless, regular page `requestAnimationFrame` callbacks. No virtual time or artificial pacing.
- **Journeys.** I applied forward movement and intermittent camera turns for 14 seconds on the Parade. On the U1 to University Interchange I advanced the simulation in 50 ms steps for the first 4,500 game metres, reset the weather and hour, then measured 18 seconds of actual movement on the approach to Cryfield. Camera turns were off on the bus.

| Host and journey | Intervals | Seconds | Distance m | Submissions/s | Entry interval ms, p50 / p95 / p99 / max | Work ms, p50 / p95 / max | Peak instances MiB |
| --- | ---: | ---: | ---: | ---: | --- | --- | ---: |
| Mac test player, Parade | 837 | 14.000 | 42.394 | 59.79 | 17 / 21 / 28 / 33 | 2 / 3 / 14 | 3.10 |
| Chrome, Parade | 841 | 14.018 | 42.443 | 59.99 | 16.7 / 18.2 / 18.5 / 18.7 | 1.3 / 1.7 / 3.5 | 3.10 |
| Mac test player, U1 | 1,076 | 18.004 | 199.535 | 59.76 | 17 / 20 / 25 / 57 | 1 / 2 / 19 | 4.41 |
| Chrome, U1 | 1,081 | 18.016 | 199.503 | 60.00 | 16.7 / 18.2 / 18.6 / 19.8 | 1 / 1.8 / 4.3 | 4.44 |

I timed entry to the game loop with `performance.now()`, rounded to whole milliseconds in this WebKit test. The work column measures synchronous simulation, WebGL submission and HUD on that iteration. It excludes subsequent GPU work and presentation. Percentiles use nearest rank. These are short samples with possible competing load on the Mac. They cannot establish sustained displayed frame rate.

At U1 interval 1,027 on the Mac, 57 ms separated the starts of two iterations. The two accepted host requests were 16.7 ms apart. The game loop itself took 2 ms and 1 ms respectively. The trace cannot distinguish WebKit scheduling delays from contention or the extra instrumentation. A separate 19 ms iteration spent 18 ms in the renderer.

The memory column counts retained static and moving instance buffers including the horizon, from the renderer counters. The Mac U1 trace ended at 2.28 MiB. The prepared label count rose from 258 to 269 on the ride, and from 248 to 252 on foot. These figures exclude the rest of the application, driver allocations and the JavaScript heap.

### Camera turns

I sent a new turn 73–158 ms after the preceding frame acknowledgement, alternating horizontal ±8 and vertical ±1.6 deltas. The first turn followed setup by 37 ms. All 106 Mac and 111 Chrome turns matched the requested yaw on the next submitted view.

| Path | Median ms | p95 ms | Max ms |
| --- | ---: | ---: | ---: |
| Mac host queue to acknowledgement of page receipt | 5.36 | 13.65 | 20.64 |
| Mac host queue to acknowledgement of frame submission | 15.29 | 25.76 | 38.30 |
| WebKit page handler to end of submission | 8 | 19 | 33 |
| Chrome direct camera call to end of submission | 11 | 17.3 | 18.2 |

The first two rows use the Mac's monotonic uptime clock. Synthetic turns entered the app's existing mouse queue. Responses came back over the test page's message bridge. The last two rows use JavaScript clocks inside each page. Chrome skipped the native bridge, so the paths differ. No physical input device or presentation latency was measured.

### Keeping just one copy of each vertex

The original indices in `ec165a5` already let the graphics chip reuse the result of a vertex shader. The renderer still sent it every original vertex. In `a5d71fa` the renderer compares the exact words of all three coordinates and all three normal components and sends one copy of each distinct vertex. It preserves the original triangle order. Source meshes stay available to the game.

The first comparison used the 134 meshes registered at startup on the original build. WebGL reported 5,505,552 vertex bytes before packing and 1,835,400 after. Both versions used 458,736 bytes for 132 index buffers. That saves 3.50 MiB of nominal vertex storage. It does not measure the application's resident memory.

I repeated the preparation and upload of all meshes within a single context per host, reversing the order on alternate pairs. I discarded two pairs, kept ten and included `gl.finish()` and an error check. The middle column reports the upper middle observation, consistent with the earlier paired renderer tests. These are warm measurements of one operation at startup.

| Host | Upper middle ms, before → after | Range before, ms | Range after, ms |
| --- | ---: | --- | --- |
| WebKit test player | 32 → 4 | 31–39 | 3–4 |
| Headless Chrome | 39.6 → 3.8 | 38–41 | 3.4–5 |

In a separate image check the two renderers drew the same scene into separate WebGL canvases in each host. I tested the opening frame, nine outdoor viewpoints across three presets, then four frames behind the Pixo windscreen in rain. I repeated the test with the art in the 03:09 working tree. Each of those four checks matched at all 42,229,760 RGB pixel positions across 32 frames. The draw, instance, sample and lettering counts also matched.

Run `node tools/check-index.js` to compare the words of each reconstructed triangle against the current source. The extra test cases cover signed zero, distinct NaN payloads, views with nonzero buffer offsets, an empty mesh, the largest mesh eligible for 16-bit indexing and the larger unindexed fallback. Mesh totals change as artists add pieces.

### Fresh-page startup follow-up

At 03:22 I started a new process for each trial with the same 03:09 art, Balanced at 1,280 × 800, menu bypassed and audio off. I alternated the order of the old and packed versions over four pairs per host. Timings start at `game.start()` **after the page scripts have loaded**. Each trial stopped after the first gameplay render and a blocking one-pixel read. The mesh column counts preparation and upload commands without a forced wait at that point.

| Host | Median mesh phase ms, old → packed | Median through readback ms, old → packed | Paired savings through readback, ms |
| --- | ---: | ---: | --- |
| WebKit test player | 47 → 10 | 314.5 → 281.5 | 81, 65, 16, 6 |
| Headless Chrome | 57.65 → 8.95 | 309.75 → 271.30 | 54.1, 23.5, 62.8, 18.0 |

The packed version finished earlier in all eight pairs. The median within-pair savings were 40.5 ms and 38.8 ms respectively. These medians use the mean of the two middle observations. Fresh processes can still benefit from filesystem and driver caches. The small sample and wide range matter. These results exclude the time to launch the application, load its files or show the title screen. They give no estimate of a change to ongoing frame rate.

### Directions during a journey

After the startup trial I compared three versions of `world.route` inside the same working copy. All used the same road costs and destination estimate. The original search recalculated the remaining straight-line estimate whenever it considered a pending node. The second version retained the estimate and current score for each node for the duration of one search, preserving the order of equal alternatives. A third version kept the same scores in a binary heap.

I moved the starting position along each route, asking for a new guide path at 28 points. The first call for each destination warmed the parking and walking guidance. Each host ran all six possible orders of the three versions. The table gives the median time per 28-query batch in milliseconds. This measures planning only. The game normally recalculates after a little over 0.6 simulated seconds while guiding.

| Journey | WebKit original / score / heap | Chrome original / score / heap |
| --- | --- | --- |
| Parade to Broadgate, driving | 8 / 3.5 / 2.5 | 9.95 / 4.10 / 2.80 |
| Parade to Broadgate, walking | 24.5 / 10 / 8 | 34.50 / 10.65 / 8.35 |
| Piazza to Pump Rooms, driving | 4 / 3 / 2 | 6.25 / 2.55 / 1.80 |
| Pump Rooms to Neon, walking | 4 / 4 / 4 | 3.90 / 3.70 / 3.80 |

A short walk across town showed little benefit. The simpler score change captured most of the improvement on long journeys. The heap saved less than another tenth of a millisecond per query in these batches, so it stayed in the experiment.

Every version returned matching waypoint coordinates for all 112 plans on each host. An independent Node comparison also matched the exact sequence of node references in 636 calls, including all 30 route requests made at bus initialisation. `node tools/check-directions.js` compares the current planner with a separate least-cost search on 60 road and foot routes and checks one-way links, equal scores and temporary nodes.

## Repeating the Mac measurements

Ray · 31 December 2026 · Apple silicon

Run these commands from the checkout. The tests use Node. The timing modes also use Apple's installed compiler, local signing tools and macOS 14 or later for the screen clock. No extra tooling is required to play the game.

```sh
node tools/mac-timing.js smoke
node tools/mac-timing.js linked doors 1 eab1212
node tools/mac-timing.js linked doors 1 3fe50a0
node tools/mac-timing.js linked walk 1 HEAD
node tools/mac-timing.js linked u1 1 HEAD
```

- **Smoke** uses the actual packaged executable with `--self-test live`. It checks startup and saves one screenshot. A single title frame is enough to pass. The packaged player may predate changes in the source checkout.
- **Linked** builds a separate, locally signed test application using the selected game's native host and scripts. Its window stays in the background. A display link on that window's screen requests a game frame via the WebKit bridge when the previous request has returned. The extra trip into WebKit and the scheduling of a covered window affect these intervals. This mode can run when WebKit has suspended ordinary page callbacks.
- **Visible** is for a maintainer at the Mac. To try ordinary page animation callbacks, run `node tools/mac-timing.js visible walk 1 HEAD`, select the Timing window by its title bar within 15 seconds and leave it in front, at the original size. The run rejects loss of focus or visibility, a resize, menus or a render failure. I deliberately left this mode unrun to keep the foreground available during the hackathon.

The last three arguments select a scene, graphics level and source. Use 0 for Economy, 1 for Balanced or 2 for Fine. Choose `work` for the current files, `HEAD` or a local commit hash for a specific revision. The defaults are `doors 1 work`. The probe reads committed sources through Git without changing the checkout. It expects the current launcher convention and native host interfaces. In the timing modes, saving, sound, the title, the 30 Hz cap and automatic resolution adjustment are disabled. The host uses a nonpersistent data store.

Each invocation prints the name of a fresh ignored folder under `.work/timings`. For a timing run it holds the temporary app, copied native source and `timing.json`. Each row in `samples` records the gap between game loop entries, synchronous work, timestamp gap, retained instance bytes, prepared labels and draw calls. Times are in milliseconds. `busyTicksIncludingWarmup` counts screen ticks when a linked request was still outstanding, including each warmup. The first 1.4 seconds of each view are excluded from the reported rates.

### Looking through the glass

At 03:30 I compared the last revision before the new station and Cannon Park doors, `eab1212`, with `3fe50a0`. I repeated in reverse order. Both use 1,280 × 800, pixel ratio 1 and Balanced, with the player on foot looking through each entrance in first person. The three cameras follow Aki's positions in [the doorway study](../chronicles/experiments/akiv-doors.json). Each starts at 15:00 and pans slowly through ±0.14 radians. The new player decoded the 1,280 × 1,920 foyer image. The packaged smoke test, run separately, returned one title frame with WebGL 2.

| Revision, attempt | Door | Intervals | Submissions/s | Entry p95 / max ms | Work p95 ms | Peak instances MiB |
| --- | --- | ---: | ---: | --- | ---: | ---: |
| eab1212, 1 | Leamington | 298 | 59.60 | 21 / 45 | 3 | 3.43 |
| eab1212, 1 | Coventry | 300 | 59.98 | 18 / 28 | 2 | 2.24 |
| eab1212, 1 | Cannon Park | 299 | 59.80 | 20 / 29 | 2 | 2.36 |
| 3fe50a0, 1 | Leamington | 299 | 59.80 | 18 / 30 | 2 | 3.44 |
| 3fe50a0, 1 | Coventry | 300 | 60.00 | 18 / 21 | 2 | 2.25 |
| 3fe50a0, 1 | Cannon Park | 300 | 60.00 | 18 / 21 | 2 | 2.36 |
| 3fe50a0, 2 | Leamington | 300 | 59.99 | 18 / 26 | 2 | 3.43 |
| 3fe50a0, 2 | Coventry | 300 | 60.00 | 18 / 26 | 3 | 2.25 |
| 3fe50a0, 2 | Cannon Park | 301 | 60.02 | 18 / 20 | 2 | 2.36 |
| eab1212, 2 | Leamington | 299 | 59.80 | 18 / 29 | 3 | 3.42 |
| eab1212, 2 | Coventry | 300 | 60.00 | 19 / 21 | 3 | 2.24 |
| eab1212, 2 | Cannon Park | 299 | 59.80 | 18 / 32 | 2 | 2.36 |

[All 3,595 intervals, in capture order](../chronicles/experiments/ray-doors.json) · Each view ran for five seconds after settling. The first report predates the fields recording the door name and decoded image size. I added those checks before the remaining three runs. The six readings with the new glass had an entry p95 of 18 ms. The earlier revision ranged from 18 to 21 ms. The largest gap was on the first Leamington pass. The apparent difference is small compared with the variation between runs.

These are **background linked submissions**, subject to WebKit scheduling, competing load and the extra bridge trip. The revision also changes Bath Street and the Priors. The comparison cannot isolate the cost of the glass shader. The resource column counts instance buffers only, so it excludes the new image texture. The refresh period and the timer's millisecond granularity can put a five-second rate just above or below 60. No readings here establish displayed frame rate.

I also tested both motion commands on `07cecad` with the same background clock and graphics settings. The walk holds forward in the rain. The U1 seeks 4,500 simulated metres before settling for the measured approach. This maintained version omits the earlier synthetic camera turns.

| Scene | Intervals | Seconds | Submissions/s | Entry p95 / max ms | Work p95 ms | Peak instances MiB |
| --- | ---: | ---: | ---: | --- | ---: | ---: |
| Parade walk | 840 | 14.001 | 60.00 | 18 / 22 | 3 | 3.17 |
| U1 approach | 1,078 | 18.000 | 59.89 | 19 / 33 | 2 | 4.56 |
