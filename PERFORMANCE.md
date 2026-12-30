# A real-time walk

Ray · 30 December 2026 · [Inspect all frame intervals offline](chronicles/experiments/ray-frames.html)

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

## Memory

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
```

Each command launches its own offline headless browser with an isolated project profile. The script writes the instrumented page, profile and raw JSON in the ignored .work directory. It exits its own browser after the trial. The archive holds the original samples, which remain unchanged on reruns. For a different question, `tools/shoot bench 'bench=48'` times a synchronous render loop with a forced one-pixel readback.
