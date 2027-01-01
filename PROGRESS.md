# Integration checkpoint · 1 January 2027

**Touchscreen playtest** · The public release is v1.8.1. The local branch `feature/touchscreen` adds multi-touch input, responsive menus and an optional [Wi-Fi preview](docs/TOUCH.md). The first iPad mini report prompted larger, raised controls, steering arrows, separate pedals and **Menu → Controls**. The same playtester confirmed the fix for accidental page zoom while driving.

**Pedestrian impacts** · The player now has full control of braking. The [driving checks](docs/DRIVING.md) cover collisions in both gears and recovery. The next device playtest should check steering during contact, braking and thumb reach on a smaller phone.

**Street checks** · At 076cf9b the extended simulated commute covered 6.09 game miles to Broadgate with zero bumps and no off-road samples. A stationary car can still be close to someone appearing at a change of shift. Check these transitions before release. The remaining notes describe the original playable baseline. See [CHRONICLES.md](CHRONICLES.md) for the current diary.

**Playable baseline** · 1.8. Both suites passed on the frozen export c6c69f1. The local Apple silicon app is the signed, tested bundle from that export. All later changes in this edition are in the diary, field guides, packaging and tests. Mac and browser saves are separate. [Play](README.md) · [Diary](chronicles/index.html) · [Checks](TESTING.md) · [Transfer](docs/SHARE.md).

The game includes nine story scenes, free roam, 77 thresholds at 76 map pins, 73 interiors, jobs, photographs, a radio edit you can save, U1 and 11 journeys, trains, minicabs, both floors of the Union and the Cannon Park arcade. The regional map shortens distances deliberately. The [campus sheet](CAMPUS-PLAN.html) uses one projection anchored in Academic Square. See [Geography](GEOGRAPHY.md) for outstanding mismatches.

The [visitor’s book](chronicles/experiments/kit-walks.html) has photographs of all 73 playable interiors, with illustrated walks from bus shelters. The [road book](chronicles/experiments/kit-roadbook.html) follows a continuous drive to Broadgate through Warwick. The [Studio archive](docs/SHARE.md) contains both, the game, the illustrated diary and source.

## How to pick this up

1. Check the normal repository with `git status -sb`, `git log -6 --oneline` and `git describe --tags`. Double-click the app, or use the HTML launcher for unbuilt source. See [the architecture](ARCHITECTURE.md) before changing script order. All development scratch belongs under ignored `.work/`.
2. Run `tools/verify data` after a location change. Inspect the rendered destination in both perspectives. For Warwick, run `node tools/campus-plan.js --check` and regenerate with `node tools/campus-plan.js` if needed. Check any orphaned map pins and the entire journey.
3. Write dated chapters, commit manuscripts, run `node tools/press.js`, and commit the reader and index. Keep the original capture and coordinates with each significant visual change.
4. Build the player with `tools/build-app VERSION`. Run `tools/verify` and `tools/verify browser` in sequence. Check the logs for the first failing step. Use an annotated tag only once the checkpoint is playable. Package matching local sources with `tools/package`.

## End of this shift

The 1.8 illustrated edition has 492 signed chapters and 172 before-and-after comparisons. Start with [the retrospective](chronicles/index.html#retro-transmission) or select the short route on the cover. [Next work](ROADMAP.md) starts with the room comparisons, two-way bus walks and sustained foreground measurements. The local `.work` area contains the studio’s working material and test profiles. It is excluded from Git and from all three shareable ZIPs. Use the intact Studio ZIP to move both the source and the playable editions.
