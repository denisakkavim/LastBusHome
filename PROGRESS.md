# Integration checkpoint · 31 December 2026

**Playable baseline** — v1.2, 1d9c11a, completed both suites. The double-click application was promoted from that export. The HTML launcher follows newer source. The app and the three 1.2 archives are from the same verified commit. Each edition keeps a separate save. [Run and play](README.md) · [Diary](chronicles/index.html) · [Checks](TESTING.md) · [Transfer](SHARE.md).

The 1.2 game includes 72 entrances, nine story scenes, free roam, photographs, field recordings, jobs, the U1 and 11, trains, minicabs, both floors of the Union and the Cannon Park arcade, the Coventry tower walk, the radio postscript and portable saves. The regional map shortens distances deliberately. The [campus survey](CAMPUS-PLAN.html) uses a single projection, anchored in the academic square. References, interpreted spaces and remaining mismatches are in [Geography](GEOGRAPHY.md).

Ahead of the app are two more Westwood interiors, a new horizon, the longer step on leaving the pond, navigation work and lighting in Academic Square. Run another frozen checkpoint before promoting.

## How to pick this up

1. Check the normal repository with `git status -sb`, `git log -6 --oneline` and `git describe --tags`. Double-click the app, or use the HTML launcher for unbuilt source. See [the architecture](ARCHITECTURE.md) before changing script order. All development scratch belongs under ignored `.work/`.
2. Run `tools/verify data` after a location change. Inspect the rendered destination in both perspectives. For Warwick, run `node tools/campus-plan.js --check` and regenerate with `node tools/campus-plan.js` if needed. Check any orphaned map pins and the entire journey.
3. Write dated chapters, commit manuscripts, run `node tools/press.js`, and commit the reader and index. Keep the original capture and coordinates with each significant visual change.
4. Build the player with `tools/build-app VERSION`. Run `tools/verify` and `tools/verify browser` in sequence. Check the logs for the first failing step. Use an annotated tag only once the checkpoint is playable. Package matching local sources with `tools/package`.
