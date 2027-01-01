# Seven seconds

An optional postscript to the nine October scenes. At the end of Side B, pick Seven seconds or come back to it later through **J**. Face the Atrium stairs in the Students’ Union. Turn left on the ground floor to find Ruth at the RaW table. Press **F**. Both the original sign-up sheet and the lift still work.

Play the message and agree to make a private reply. Use **F** at the ground-floor lift or on the first-floor landing towards Terrace Bar. A ten-second take opens. Select seven seconds with **←** or **→** in tenths, hold **Shift** for halves, or click the centre of your selection. **Home** and **End** take you to the limits. **Space** plays or stops the cut. Save it and go back to Ruth for a final listen. Change the cut, try the other spot, or reply. You can replay both messages through **J**. No microphone, network or real messages are involved.

## For the next person on the desk

Three mono sources are synthesised locally at 24 kHz on demand. The waveform, moving subtitles and playback share the same source and offset. The amber portion of either reply runs from 8.18 to 8.88 s. A window starting at 1.1 s leaves it out, 1.2 s includes the very first clink and 1.9 s keeps the lot. Public playback uses only the original journal. The four saved fields in `jobs.postscript` are `source` (0 uncut, 1 lift or 2 gallery), `start` (an integer from 0 to 30 in tenths), `keys` (start ≥ 12) and `sent`. Returning from an indoor save puts Jo by the outside door as usual.

The [October 2018 radio society description in the Boar](https://theboar.org/2018/10/warwick-music-appreciation-societies-part-1/) informed the training and fortnightly slot. The desk placement, people, events and sound design are original fiction.

## Repeatable checks

From the project root on the development Mac, with the existing Node and Chrome installations, run

```sh
node tools/check-postscript.js --all
node tools/check-postscript.js --pixo --editor --1100,680
node chronicles/experiments/sorrel-listen.js
```

The first command drives the title, map, nine scenes, public ending and private edit in each of three routes. It reopens the browser to verify Continue. It checks portable-file encoding in memory before, during and after editing. Frames and a disposable browser profile go into `.work/qa/postscript/`. The second command stops at the editor. Other stops are `--desk`, `--ruth`, `--message`, `--review`, `--sent`, `--reply`. The last command renders through the master in an offline audio context and checks levels, tail, mute and cancellation.

The built app can follow each route in a temporary WebKit data store. This covers the new-game journey and saving, without a cross-process Continue check.

```sh
for ending in mug pixo pause; do
    'Last Bus Home.app/Contents/MacOS/LastBusHome' --self-test "seedJourney&seven&path=$ending"
done
```
