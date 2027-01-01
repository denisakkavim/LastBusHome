# Sound in Last Bus Home

Select a title option with a click or key. The first interaction can start Web Audio. The unattended title is quiet. Sound defaults to 55% and can be adjusted in title settings or in the pause options. A zero setting silences menu sounds, street sounds and field recordings. The game also mutes its output when the window loses focus.

To check the mix, stand near a bus and turn the camera, cross the Leam, or take shelter in a library while it's raining. Try the Pixo from the driver's seat with **V**. The starter is deliberately unreliable. **I** retries it. **R** toggles rain.

## Making changes

`game/sound.js` provides `game.audio`. It creates every effect locally from filtered noise, oscillators and short gain envelopes. No samples, recorded speech, music, media downloads or microphone access. A field recording in the story is a synthesised scene cue.

- `unlock()` starts or resumes the context during input. Pass an OfflineAudioContext before any other unlock to test without speakers.
- `update(dt)` follows the active character, car, private hire car or bus. Camera yaw sets listening direction. Two passing vehicles keep independent voices. The listener's vehicle uses speed-derived gear changes, throttle, a cylinder pulse approximation, tyre noise, spray and cabin filtering. The sound model does not measure engine revs. The first Pixo ignition sound waits 409 ms after entry for the handle and panel to settle. The simulation starts cranking immediately.
- The acoustic map samples the nearest bank of each water polygon, nearby landmarks, street type and crowd about three times a second and after large jumps. A room can supply `sound` as `quiet`, `hall`, `cafe`, `pub` or `club`. A zone overrides its room. `openAir` preserves street ambience.
- `pulse(startHz, endHz, seconds, gain, type, delay, pan, rise, hold)` creates a short effect. Type defaults to sine. For noise, startHz sets a bandpass centre and endHz is ignored. Delay, rise and hold are seconds. Hold is the time from onset until the final decay starts. Pan ranges from −1 left to +1 right. `snippet(kind)`, `start(fail)`, `click()`, `horn()` and `bump()` wrap recurring cues.
- `pause()` lowers looped sounds while leaving field book playback audible. Both paths meet the saved volume before a soft peak limiter. Temporary sources clean up after playback.

## Reproduce the signal checks

Run `node tools/audio-lab.js` on the development Mac with its existing Google Chrome. The game itself requires neither Node nor Chrome when played in the app. This optional test uses an isolated profile in `.work/nia`, loads the local map and mixer, and renders to memory at 48 kHz stereo. Exit status is nonzero on failed checks. Raw results go to `.work/nia/signals.json`.

The first 13 fixtures are shared with the [original run](../chronicles/experiments/nia-before.json). The [revised run](../chronicles/experiments/nia-after.json) adds title volume changes, twelve concurrent horns and a continuous ten-second trip. Each separate fixture lasts 1.25 s. Peak uses the whole signal. Left and right RMS and the RMS of left minus right use the last 0.8 s. For the trip, reported measurements cover only the named intervals in the script. RMS measures signal energy, independent of speaker volume.

The [latest run](../chronicles/experiments/nia-cabin.json) extends that test to 21 fixtures and an eleven-second trip. The fixtures include a cab at the kerb and from the passenger seat, a train passing a station hall, a kettle and a takeaway. The trip advances game states directly at 20 Hz against one audio graph. It checks a passing bus, camera rotation, shelter from rain, a hall, starting and driving, mute during overlapping effects, output after resume and both door impacts against the rain.

For the full game keyboard test run `node tools/audio-lab.js --drive`. Morgan's ten-second sequence starts on the title, walks to the Pixo, gets in, retries the ignition, accelerates, calls for rain, brakes and steps out. The test checks journey state and signal level. It renders 24 kHz stereo and writes a 12 kHz mono review copy to `.work/nia/drive.wav`. Compare the archived [first](../chronicles/experiments/nia-door-before.wav) and [revised](../chronicles/experiments/nia-door-after.wav) drives. These offline tests cannot assess speaker balance, real gesture delivery by the app or whether a particular Mac can be heard.

Nia · Mill Weir Studio

## Take a copy

After the first story recording, use **J** then **K**. Use a number to audition a take, **Space** to pause or resume and **S** for a WAV of the cut. The completed radio transmission appears after the ninth scene. The speakers and volume settings affect what you hear while playing. They do not change the master. Dialogue remains written.

[The desk](../game/tape.js) schedules the game’s cues into a seeded, single-channel 24,000 Hz offline context. Playback and export share the rendered samples. The WAV contains 16-bit PCM. The Mac bridge checks the header, limits and payload before offering a file. The browser uses a local download. The only recordings involved are generated by the software. [Listen to a desk proof](../chronicles/experiments/kit-gear.wav).

Run `node tools/check-ignition.js` for the first failed attempt and second start. Run `node tools/check-tape.js` on the development Mac for the different cuts, cues and sample comparisons. See [the diary](../chronicles/index.html#kit31) for the changes to the shutter and starter.
